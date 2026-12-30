"""List live mobile apps. Only read public HTML, never run any app code."""
import base64
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone, timedelta
from hashlib import sha256
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
from subprocess import run
import time
from urllib.error import HTTPError
from urllib.parse import quote, unquote, urljoin, urlsplit
from urllib.request import Request, urlopen, build_opener, HTTPRedirectHandler
from release_info import sync_versions

OWNER = 'inup5884-afk'
HOME = OWNER + '.github.io'
ORIGIN = 'https://' + HOME
REPO = OWNER + '/' + HOME
BRANCH = 'app-catalog'
FILE = 'catalog.json'
JST = timezone(timedelta(hours=9))
# Historical duplicate of the one-tap quiz in /quiz/.
SKIP_SITES = {'neko-quiz-play'}
SKIP = re.compile(r'^(?:admin|private|internal|restricted|drafts?|archive|backup|staff|dev|demo-assets|assets?|static|vendor|lib|tool[s]?|debug|qa|preview|examples?|samples?|docs?|help|manual|reports?|terms|privacy|login|auth|account|saves?|icons?|share|shared|invite|secret|hidden|manage|dashboard|settings|setup|debugger|editor|export|import|transfer|verify|callback|motions?|test|tests|404|offline)(?:[-_.]|$)', re.I)
GROUPS = ('test', 'apps', 'games', 'play')
SEGMENT = re.compile(r'[\w][\w.-]{0,85}', re.UNICODE)
STUDY = re.compile(r'学習|勉強|暗記|英語|英単語|英会話|英検|単語帳|算数|計算|数学|国語|地理|漢字|理科|社会科|ひらがな|カタカナ|ドリル|九九|クイズ|(?:^|[ _-])(?:learn|study|english|math|quiz|word|vocab|kanji)(?:$|[ _-])', re.I)


def gh(path, body=None, missing=False):
    cmd = ['gh', 'api', path]
    if body is not None:
        cmd.extend(['--method', 'PUT', '--input', '-'])
    p = run(cmd, input=json.dumps(body).encode() if body is not None else None,
            capture_output=True, timeout=45)
    if p.returncode:
        if missing and b'HTTP 404' in p.stderr:
            return None
        raise RuntimeError('GitHub API unavailable for ' + path[:100])
    return json.loads(p.stdout)


def encode(path):
    return quote(unquote(path), safe='/-._~')


def clean(value, length=55):
    return ' '.join(re.sub(r'[\x00-\x1f\u202a-\u202e\u2066-\u2069]', ' ', value).split())[:length].strip()


def routes(path, project=False):
    """Return only app-shaped routes, never links to individual support pages."""
    if not path.lower().endswith('.html'):
        return []
    parts = path.split('/')
    if any(not SEGMENT.fullmatch(p) or p.startswith('_') for p in parts):
        return []
    leaf = parts[-1]
    folder = leaf == 'index.html'
    names = parts[:-1] if folder else [*parts[:-1], leaf[:-5]]
    if not names:
        return ['/'] if project else []
    in_group = names[0] in GROUPS
    if len(names) > (2 if in_group else 1) or not names[-1] or SKIP.search(names[-1]):
        return []
    if not folder and len(names) == 1 and project:
        return []
    return ['/' + encode(path[:-10] if folder else path)]


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ''
        self.icons = []
        self.meta = {}
        self.headline = False
        self.interactive = False
        self.blocked = False

    def handle_starttag(self, tag, pairs):
        attrs = {k: v or '' for k, v in pairs}
        if tag == 'title' and not self.title:
            self.headline = True
        if tag == 'meta':
            key = (attrs.get('name') or attrs.get('property') or attrs.get('http-equiv', '')).lower()
            self.meta[key] = attrs.get('content', '')
        if tag == 'link' and 'href' in attrs:
            rel = attrs.get('rel', '').lower()
            if 'apple-touch-icon' in rel:
                self.icons.insert(0, attrs['href'])
            elif 'icon' in rel.split():
                self.icons.append(attrs['href'])
        if tag == 'input' and attrs.get('type', '').lower() == 'password':
            self.blocked = True
        if tag in ('canvas', 'button', 'script', 'input', 'select', 'textarea'):
            self.interactive = True

    def handle_endtag(self, tag):
        if tag == 'title':
            self.headline = False

    def handle_data(self, data):
        if self.headline:
            self.title += data


def parse(path, html, day):
    h = Head()
    h.feed(html)
    m = h.meta
    # A large standalone game can start with several MB of embedded fonts or art.
    embedded = '<style' in html and ';base64,' in html and len(html) > 230000
    # Existing test games can forbid search indexing but declare a mobile web app.
    mobile_game = (path.startswith(('/test/', '/games/')) and '<canvas' in html and
                   m.get('apple-mobile-web-app-capable','').lower() == 'yes')
    title = clean(m.get('hidamari:title') or m.get('apple-mobile-web-app-title') or
                  h.title or m.get('og:title', ''), 40)
    title = re.split(r'\s*[｜|]\s*(?:ソルとセレナ|ひだまりアプリ広場)', title)[0]
    if (not title or title.startswith(('=', '@', '+', '-')) or h.blocked or 'refresh' in m or
            re.search(r'非公開|限定公開|管理(画面|者用)|開発者用|要ログイン|招待専用|リンク限定|PC専用|パソコン専用|Windows専用|Page not found|^404\b', title, re.I) or
            ('noindex' in m.get('robots', '').lower() and not mobile_game) or
            m.get('hidamari:listing', '').lower() in ('off', 'false', 'hidden', 'private') or
            not re.search(r'width\s*=\s*device-width', m.get('viewport',''), re.I) or
            (not h.interactive and not embedded and not m.get('hidamari:category'))):
        return None
    desc = clean(m.get('hidamari:description') or m.get('description') or m.get('og:description', ''), 42)
    category = m.get('hidamari:category', '').strip().lower()
    stem = unquote(path.rstrip('/').split('/')[-1]).removesuffix('.html')
    study = (category in ('study','勉強用') if category else
             bool(STUDY.search(title + ' ' + stem + ' ' + desc) or 'ことば' in title))
    icon = ''
    for candidate in h.icons:
        url = urlsplit(urljoin(ORIGIN + path, candidate))
        if (url.scheme == 'https' and url.netloc == HOME and
                re.search(r'\.(png|webp|jpg|jpeg|svg|ico)$', url.path, re.I)):
            icon = encode(url.path)
            break
    version = re.sub(r'^(?:v|ver\.?)\s*', '', m.get('hidamari:version', '') or m.get('version', ''), flags=re.I)
    if not version:
        v = re.search(r'\bv(?:er\.?)?\s*(\d+(?:\.\d+){1,3})\b', title, re.I)
        if v:
            version = v[1]
            title = title[:v.start()].rstrip(' -｜|') or title
    if len(version) > 18 or not re.fullmatch(r'[0-9]+(?:\.[0-9]+){0,3}', version):
        version = None
    if not desc or desc == title:
        hints = [('英単語|英語|英会話|word|english', '英語のゲームに挑戦しよう'),
                 ('クイズ|quiz','クイズに答えて腕試し'),('漢字|国語','ことばの問題に挑戦しよう'),
                 ('計算|数学|算数|九九','数字の問題で腕試し'),('リズム|ビート|rhythm','音に合わせてリズムに乗ろう'),
                 ('レース|ラリー|racing','コースを走り抜けよう'),('冒険|探検|quest','冒険に出かけよう'),
                 ('パズル|puzzle','ひらめきでパズルを解こう')]
        desc = next((text for pat,text in hints if re.search(pat,title,re.I)),
                    'タップして学習を始めよう' if study else 'タップしてアプリを開こう')
    # 「その他」には道具や読み物もある。広場で遊べる作品だけをゲームのQRに載せる。
    game_tag = m.get('hidamari:game', '').strip().lower()
    game = (game_tag in ('true', 'yes', '1') if game_tag else
            mobile_game or category == 'game' or path in ('/test/seven-days-island/', '/cat-run-play/'))
    return dict(id='auto_' + sha256(path.encode()).hexdigest()[:20], path=path,
                title=title, game=game, category='study' if study else 'play', description=desc,
                icon=icon, version=version, day=day)


def fixed_links():
    fixed = Path('index.html').read_text('utf-8')
    return {key:urlsplit(urljoin(ORIGIN + '/', link)).path for key,link in
            re.findall(r'<a\s+data-app="([^"]+)"\s+href="([^"]+)"', fixed)}


def discover(trees=None):
    pinned = set(fixed_links().values())
    if not pinned:
        raise RuntimeError('Missing original launcher')
    projects = {}
    page = 1
    while True:
        repos = gh(f'users/{OWNER}/repos?type=owner&per_page=100&page={page}')
        for repo in repos:
            name = repo['name']
            if (repo['private'] or repo['fork'] or not repo['has_pages'] or
                    repo['owner']['login'].lower() != OWNER or name in SKIP_SITES):
                continue
            projects[name] = repo['default_branch']
        if len(repos) < 100:
            break
        page += 1
    if HOME not in projects:
        raise RuntimeError('No public Pages index')
    paths = set()
    for name, branch in projects.items():
        project = name != HOME
        prefix = '/' + name if project else ''
        if project and SKIP.search(name):
            continue
        if project:
            paths.add(prefix + '/')
        # Check public file names only. An app is added only after checking its live URL.
        tree = gh(f'repos/{OWNER}/{name}/git/trees/{quote(branch, safe="")}?recursive=1')
        if tree.get('truncated'):
            raise RuntimeError('Truncated repository listing')
        if trees is not None:
            trees[name] = {f['path']:f['sha'] for f in tree['tree'] if f['type'] == 'blob'}
        for node in tree['tree']:
            if node['type'] != 'blob':
                continue
            f = node['path'].removeprefix('docs/')
            for route in routes(f, project):
                paths.add(prefix + route)
    return paths - pinned - {'/'}


class LivePageOnly(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def check(path):
    try:
        req = Request(ORIGIN + path, headers={'Range': 'bytes=0-262143', 'User-Agent':'Hidamari-Pages-catalog'})
        with build_opener(LivePageOnly).open(req, timeout=15) as r:
            if (r.status not in (200,206) or r.geturl() != ORIGIN + path or
                    r.headers.get_content_type() != 'text/html' or
                    'noindex' in r.headers.get('X-Robots-Tag','').lower()):
                return None
            return parse(path, r.read(262144).decode('utf-8-sig','replace'), datetime.now(JST).date().isoformat())
    except HTTPError as e:
        if e.code in (301,302,303,307,308,401,403,404,410):
            return None
        raise


def merge(old, found):
    previous = {a['path']: a for a in old}
    seen = set()
    current = []
    for item in found:
        if not item:
            continue
        before = previous.get(item['path'])
        if before:
            if before['version'] == item['version']:
                item['day'] = before['day']
            # IDs and categories are stable when the display text changes.
            item['category'] = before['category']
        if item['id'] not in seen:
            seen.add(item['id'])
            current.append(item)
    return sorted(current, key=lambda a: (a['day'],a['id']), reverse=True)


def register(entries, verify=False):
    key = os.environ['SQUARE_CATALOG_KEY']
    endpoint = json.loads(Path('collector.json').read_text('utf8'))['endpoint']
    if not re.fullmatch(r'https://script\.google\.com/macros/s/[-\w]+/exec', endpoint):
        raise ValueError('Wrong collector URL')
    for i in range(0, max(len(entries),1), 8):
        payload = dict(catalog=1, key=key, verify=verify,
                       apps=[{k:a[k] for k in ('id','title','category')} for a in entries[i:i+8]])
        req = Request(endpoint, json.dumps(payload, ensure_ascii=False).encode(),
                      {'Content-Type':'text/plain;charset=UTF-8'})
        with urlopen(req, timeout=60) as r:
            if r.read(64).strip() != b'ok':
                raise RuntimeError('Collector did not confirm registration')


def next_catalog(prior, apps, releases):
    # A removal is a new publication even if the newest release disappears.
    generation = prior.get('generation', 0)
    if generation and prior['apps'] == apps and prior['releases'] == releases:
        return None
    return dict(schema=1, generation=generation + 1, apps=apps, releases=releases)


def main():
    trees = {}
    paths = discover(trees)
    api = f'repos/{REPO}/contents/{FILE}'
    info = gh(api + '?ref=' + BRANCH)
    published = base64.b64decode(info['content']).decode('utf8')
    prior = json.loads(published)
    old = prior['apps']
    if os.environ.get('GITHUB_EVENT_NAME') == 'page_build' and paths - {a['path'] for a in old}:
        # When GitHub starts a Pages build the new file may not be live yet.
        time.sleep(25)
    with ThreadPoolExecutor(4) as pool:
        apps = merge(old, list(pool.map(check, sorted(paths))))
    print(f'Confirmed {len(apps)} additional apps across public Pages.')
    links = fixed_links()
    links.update({a['id']:a['path'] for a in apps})
    releases = sync_versions(links, trees, prior.get('releases',{}), OWNER, HOME, gh,
                             attempts=3 if os.environ.get('GITHUB_EVENT_NAME') == 'page_build' else 1)
    catalog = next_catalog(prior, apps, releases)
    if os.environ.get('GITHUB_EVENT_NAME') == 'workflow_dispatch':
        register(apps, verify=True)
        print('Collector check passed.')
    if catalog is None:
        print('No catalog change.')
        return
    content = json.dumps(catalog, ensure_ascii=False, indent=2) + '\n'
    # Confirm that counting is ready before making any new tile visible.
    if apps and apps != old:
        register(apps)
    gh(api, dict(branch=BRANCH, sha=info['sha'], message='公開済みのアプリ一覧を同期',
                 content=base64.b64encode(content.encode()).decode()))
    print('Catalog published.')


if __name__ == '__main__':
    main()
