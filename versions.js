(() => {
  'use strict';
  // First visit without network access. A live catalog replaces this snapshot.
  const fallback = {
    beat: [null, '2026-12-19T23:27:12+09:00'],
    bell: [null, '2026-12-20T08:19:59+09:00'],
    bomb: [null, '2026-12-19T23:29:37+09:00'],
    books: ['1.15.0', '2026-12-20T08:31:17+09:00'],
    dash: ['0.19.0', '2026-12-19T23:15:40+09:00'],
    fish: [null, '2026-12-12T16:53:30+09:00'],
    island: [null, '2026-12-19T22:26:45+09:00'],
    jump: ['8.1', '2026-12-19T23:26:21+09:00'],
    mystery: ['2.4.0', '2026-12-19T23:20:17+09:00'],
    night: ['1.0.0', '2026-12-20T08:20:59+09:00'],
    quest: [null, '2026-12-19T22:26:45+09:00'],
    quiz: ['2.9.1', '2026-12-13T10:04:23+09:00'],
    run: ['0.8.1', '2026-12-13T08:06:34+09:00'],
    study: ['2.11.7', '2026-12-20T08:52:58+09:00'],
    twins: [null, '2026-12-19T22:26:45+09:00'],
    types: ['2.8.0', '2026-12-19T23:29:04+09:00'],
    walk: ['0.4.7', '2026-12-20T15:05:46+09:00'],
  };
  const direct = {study:'version.json',dash:'version.json',books:'README.md',mystery:'README.md',types:'index.html'};
  const releases = Array.from(document.querySelectorAll('a[data-app]'), link => {
    const id = link.dataset.app;
    const [version, stamp] = fallback[id] || [null,''];
    return {id, version, file:direct[id], day:stamp.slice(0,10), updated:Date.parse(stamp) || 0,
      icon:link.querySelector('.appicon'), url:link.href, title:link.querySelector('h3').textContent};
  });
  const published = new Map();
  const validVersion = value => typeof value === 'string' && /^\d{1,5}(?:\.\d{1,5}){0,3}$/.test(value);
  const japan = ms => new Date(ms + 9*3600000).toISOString();
  document.addEventListener('hidamari:releases', event => {
    for (const [id, item] of Object.entries(event.detail)) {
      if (!item || (item.version !== null && !validVersion(item.version)) ||
          !Number.isSafeInteger(item.updated) || item.updated < 1 || item.updated > 8640000000000000 - 86400000 ||
          item.day !== japan(item.updated).slice(0,10)) continue;
      if ((published.get(id)?.updated || 0) > item.updated) continue;
      published.set(id, {version:item.version,day:item.day,updated:item.updated});
    }
    show();
  });
  function current(entry) {
    const info = published.get(entry.id);
    // The separate site can expose a new version before the scheduled catalog check.
    if (!info || (entry.updated > info.updated && entry.version !== info.version)) return entry;
    return {...entry,...info};
  }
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
    const time = entry.updated ? japan(entry.updated).slice(11,16) : '';
    date.dateTime = time ? entry.day + 'T' + time + '+09:00' : entry.day;
    date.textContent = entry.day.replaceAll('-', '/') + (time ? ' ' + time : '');
    const body = document.createElement('span');
    const version = document.createElement('strong');
    version.textContent = entry.version ? 'バージョン ' + entry.version : 'テスト版';
    const detail = document.createElement('span');
    detail.style.whiteSpace = 'nowrap';
    detail.append(version, 'に更新');
    body.append(entry.title + 'を',detail);
    target.replaceChildren(date, body);
  }
  function show() {
    const entries = [...added, ...releases].map(current).sort((a,b)=>b.day.localeCompare(a.day) || (b.updated||0)-(a.updated||0));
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
    if (!validVersion(version) || current(item).version === version) return;
    const changed = Date.parse(r.headers.get('last-modified'));
    if (Number.isFinite(changed)) day = japan(changed).slice(0,10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day < current(item).day) return;
    Object.assign(item, {version, day, updated:changed || Date.parse(day + 'T00:00:00+09:00')});
  }
  show();
  const check = () => Promise.allSettled(releases.filter(a=>a.file).map(refresh)).then(show);
  window.addEventListener('load', check, {once:true});
  window.addEventListener('pageshow', event => { if (event.persisted) check(); });
})();
