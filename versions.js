(() => {
  'use strict';
  // Local releases are bundled here. Five independent sites publish their own version markers.
  const releases = [
    ['beat',    null,     '2026-12-19'],
    ['quest',   null,     '2026-12-19'],
    ['island',  null,     '2026-12-19'],
    ['twins',   null,     '2026-12-19'],
    ['jump',    '8',      '2026-12-19'],
    ['bomb',    null,     '2026-12-19'],
    ['fish',    null,     '2026-12-12'],
    ['bell',    null,     '2026-12-19'],
    ['night',   '1.0.0',  '2026-12-19'],
    ['walk',    '0.3.6',  '2026-12-13'],
    ['run',     '0.8.1',  '2026-12-13'],
    ['quiz',    '2.9.1',  '2026-12-13'],
    ['study',   '2.11.4', '2026-12-19', 'version.json'],
    ['dash',    '0.18.0', '2026-12-13', 'version.json'],
    ['books',   '1.13.0', '2026-12-19', 'README.md'],
    ['types',   '2.6.2',  '2026-12-19', 'index.html'],
    ['mystery', '2.3.0',  '2026-12-19', 'README.md']
  ].map(([id, version, day, file]) => {
    const link = document.querySelector('a[data-app="'+id+'"]');
    return { version, day, file, icon:link.querySelector('.appicon'), url:link.href, title:link.querySelector('h3').textContent };
  });
  const updates = document.getElementById('updates');
  const history = document.getElementById('history');
  let added = [];
  document.addEventListener('hidamari:catalog', event => {
    added = event.detail;
    show();
  });
  document.addEventListener('hidamari:icon', event => {
    const item = added.find(a => a.id === event.detail);
    if (item) history.querySelector('[data-entry="' + item.id + '"] .appicon')?.replaceWith(item.icon.cloneNode(true));
  });
  function format(entry, target) {
    const date = document.createElement('time');
    date.dateTime = entry.day;
    date.textContent = entry.day.replaceAll('-', '/');
    const body = document.createElement('span');
    const version = document.createElement('strong');
    version.textContent = entry.version ? 'バージョン ' + entry.version : 'テスト版';
    body.append(entry.title + 'を',version,'に更新');
    target.replaceChildren(date, body);
  }
  function show() {
    const entries = [...added, ...releases].sort((a,b)=>b.day.localeCompare(a.day) || (b.updated||0)-(a.updated||0));
    format(entries[0],document.getElementById('latest'));
    history.replaceChildren(...entries.map(item=>{
      const row = document.createElement('li');
      if (item.id) row.dataset.entry = item.id;
      format(item,row);
      row.prepend(item.icon.cloneNode(true));
      return row;
    }));
    updates.hidden = false;
  }
  async function refresh(item) {
    const r = await fetch(new URL(item.file, item.url), {credentials:'omit',referrerPolicy:'no-referrer'});
    if (!r.ok) return;
    let day, version;
    if (item.file === 'version.json') {
      const data = await r.json();
      version = data.version;
      day = data.built;
    } else {
      const text = await r.text();
      if (item.file === 'README.md') {
        version = text.match(/^##\s+Ver\.?\s*(\d+\.\d+\.\d+)/im)?.[1];
      } else {
        const match = text.match(/\bversion:\s*["'](\d+\.\d+\.\d+)["'],\s*date:\s*["']([0-9-]+)["']/);
        version = match?.[1];
        day = match?.[2];
      }
    }
    if (!/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(version) || item.version === version) return;
    const changed = Date.parse(r.headers.get('last-modified'));
    if (!day && Number.isFinite(changed)) day = new Date(changed + 9*3600000).toISOString().slice(0,10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day < item.day) return;
    Object.assign(item, {version, day, updated:changed || 1});
  }
  show();
  const check = () => Promise.allSettled(releases.filter(a=>a.file).map(refresh)).then(show);
  window.addEventListener('load', check, {once:true});
  window.addEventListener('pageshow', event => { if (event.persisted) check(); });
})();
