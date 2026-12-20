"""Resolve public release numbers and timestamps by app, not site-wide rebuild time."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from hashlib import sha1, sha256
from html.parser import HTMLParser
import json
import re
import time
from urllib.parse import quote, unquote, urlencode, urlsplit
from urllib.request import Request, urlopen

JST = timezone(timedelta(hours=9))
NUMBER = r'[0-9]{1,5}(?:\.[0-9]{1,5}){0,3}'


def number(value):
    if isinstance(value, (int, float)):
        value = str(value)
    if isinstance(value, str):
        match = re.fullmatch(r'(?:v(?:er\.?|ersion)?\s*)?(' + NUMBER + r')', value.strip(), re.I)
        if match and len(match[1]) <= 18:
            return match[1]
    return None


class Markers(HTMLParser):
    def __init__(self):
        super().__init__()
        self.assets, self.meta = [], {}
        self.title, self.in_title = '', False

    def handle_starttag(self, tag, attrs):
        a = {k:v or '' for k,v in attrs}
        if tag == 'title' and not self.title:
            self.in_title = True
        if tag == 'meta':
            self.meta[a.get('name','').lower()] = a.get('content','')
        if tag in ('link','script'):
            src = a.get('src') or a.get('href', '')
            if re.match(r'^[/.\w-]+\.(?:css|js)\?v=',src):
                self.assets.append(number(src.split('?v=')[1].split('&')[0]))

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def extract(key, html, metadata=None, readme=''):
    # Strict app-level markers. Never parse a library version or a font license.
    tags = Markers()
    tags.feed(html[:65536])
    for val in (tags.meta.get('hidamari:version'), (metadata or {}).get('version'), tags.meta.get('version')):
        if number(val):
            return number(val)
    if key == 'types':
        m = re.search(r'\bversion:\s*["\x27]([0-9.]+)["\x27],\s*date:\s*["\x27]\d{4}-\d\d-\d\d', html)
        if m:
            return number(m[1])
    if key == 'quiz':
        m = re.search(r'ひだまりクイズ対決\s*Ver\.?\s*([0-9.]+)', html, re.I)
        if m:
            return number(m[1])
    m = re.search(r'\bv(?:er\.?)?\s*(' + NUMBER + r')(?![\w.])', tags.title, re.I)
    if m:
        return number(m[1])
    if key == 'jump':
        # The playable HTML may have a newer patch number than the README link.
        if len(tags.assets) >= 2 and len(set(tags.assets)) == 1 and tags.assets[0]:
            return tags.assets[0]
        m = re.search(r'/test/word-jump/\?v=([0-9.]+)\)', readme)
        if m:
            return number(m[1])
    m = re.search(r'^##\s+Ver\.?\s*([0-9.]+)(?![\w.])', readme, re.M | re.I)
    return number(m[1]) if m else None


def app_files(links, trees, home):
    """Give a nested app its own files, e.g. neko-dash inside the study site."""
    apps = {}
    for key, path in links.items():
        first, _, rest = unquote(path).lstrip('/').partition('/')
        site = first if first in trees else home
        rel = rest if site == first else unquote(path).lstrip('/')
        root = rel if path.endswith('/') else None
        entry = rel + 'index.html' if root is not None else rel
        files = trees.get(site, {})
        prefix = 'docs/' if entry not in files and 'docs/' + entry in files else ''
        if prefix + entry in files:
            apps[key] = (site, prefix + entry, None if root is None else prefix + root)
    for key, (site, entry, root) in apps.items():
        children = [d if d is not None else e for k,(s,e,d) in apps.items()
                    if k != key and s == site and root is not None and e.startswith(root)]
        own = {}
        for file, oid in trees[site].items():
            if file == entry:
                own[file] = oid
            elif root is not None and file.startswith(root) and not file.startswith(tuple(children)):
                local = file[len(root):]
                if local.startswith('.') or '/.' in local or local.lower().endswith(('.txt','.map','.md')):
                    if local != 'README.md' or key not in ('books','mystery','jump'):
                        continue
                own[file] = oid
        yield key, site, entry, root, own


def read_live(url, oid, changed):
    # Verify the published file is the same Git blob as in the public tree.
    # A Pages rollout in progress must not pair a new date with the old HTML.
    req = Request(url, headers={'User-Agent':'Hidamari-release-check','Cache-Control':'no-cache'})
    with urlopen(req, timeout=35) as response:
        if response.status != 200 or response.geturl() != url:
            raise ValueError('not a direct Pages response')
        body = response.read(64 * 1024 * 1024)
        modified = response.headers.get('Last-Modified')
    if sha1(b'blob %d\0' % len(body) + body).hexdigest() != oid:
        raise ValueError('Pages has not published this file yet')
    if modified and parsedate_to_datetime(modified).timestamp() + 5 < changed.timestamp():
        raise ValueError('Pages is still on the previous publication')
    return body.decode('utf-8-sig', 'replace')


def sync_versions(links, trees, previous, owner, home, api, attempts=1):
    result = {key:value for key,value in previous.items() if key in links}
    def update(job):
        key, site, entry, root, files = job
        before = previous.get(key, {})
        revision = sha256(json.dumps(files,sort_keys=True).encode()).hexdigest()[:24]
        if before.get('revision') == revision:
            return key, before
        args = {'per_page':1}
        if root or root is None:
            args['path'] = root or entry
        commits = api(f'repos/{owner}/{site}/commits?' + urlencode(args))
        when = datetime.fromisoformat(commits[0]['commit']['committer']['date'].replace('Z','+00:00')).astimezone(JST)
        base = 'https://' + home + ('' if site == home else '/' + site) + '/'
        def fetch(file):
            return read_live(base + quote(file.removeprefix('docs/')), files[file], when)
        html = fetch(entry)
        meta, readme = None, ''
        if root is not None:
            if root + 'version.json' in files:
                meta = json.loads(fetch(root + 'version.json'))
            if root + 'README.md' in files:
                readme = fetch(root + 'README.md')
        version = extract(key, html, meta, readme)
        if not version and key == 'night':
            # Keep NIGHT RUN's last announced number until it publishes a new marker.
            version = before.get('version') or '1.0.0'
        return key, dict(version=version,day=when.date().isoformat(),
                         updated=int(when.timestamp()*1000),revision=revision)
    todo = list(app_files(links,trees,home))
    missing = set(links) - {job[0] for job in todo}
    for attempt in range(attempts):
        again = []
        with ThreadPoolExecutor(4) as pool:
            for job, future in [(j,pool.submit(update,j)) for j in todo]:
                try:
                    key, item = future.result()
                    result[key] = item
                except Exception as exc:
                    print(f'::warning::Deferred {job[0]} ({type(exc).__name__}). Keeping its previous release.')
                    again.append(job)
        if not again:
            break
        if attempt+1 < attempts:
            time.sleep(16)
            todo = again
    if missing:
        print('::warning::No published source for ' + ', '.join(sorted(missing)))
    print(f'Checked {len(links)} release entries, {len(again) + len(missing)} deferred.')
    return {key:result[key] for key in sorted(result)}
