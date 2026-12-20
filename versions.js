(() => {
  'use strict';
  // First visit without network access. A live catalog replaces this snapshot.
  const fallback = {
    beat: [null, '2026-12-20T23:19:29+09:00'],
    bell: [null, '2026-12-20T08:19:59+09:00'],
    bomb: [null, '2026-12-19T23:29:37+09:00'],
    books: ['1.15.0', '2026-12-20T08:31:17+09:00'],
    dash: ['0.19.0', '2026-12-19T23:15:40+09:00'],
    fish: [null, '2026-12-12T16:53:30+09:00'],
    island: [null, '2026-12-19T22:26:45+09:00'],
    jump: ['8.1', '2026-12-19T23:26:21+09:00'],
    mystery: ['2.4.0', '2026-12-19T23:20:17+09:00'],
    night: ['1.0.0', '2026-12-20T10:07:48+09:00'],
    quest: [null, '2026-12-19T22:26:45+09:00'],
    quiz: ['2.9.1', '2026-12-13T10:04:23+09:00'],
    run: ['0.8.1', '2026-12-13T08:06:34+09:00'],
    study: ['2.11.7', '2026-12-20T08:52:58+09:00'],
    twins: [null, '2026-12-19T22:26:45+09:00'],
    types: ['2.10.0', '2026-12-20T20:52:44+09:00'],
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
  const latest = document.getElementById('latest');
  const reload = document.getElementById('refresh-updates');
  const status = document.getElementById('update-status');
  let catalogNotice = '';
  document.addEventListener('hidamari:catalog-status', event => {
    const prior = catalogNotice;
    catalogNotice = event.detail === 'previous' ? '前回の一覧を表示中' :
      event.detail === 'missing' ? '一覧を確認できませんでした' : '';
    if (!reload.disabled && (catalogNotice || status.textContent === prior)) status.textContent = catalogNotice;
  });
  let added = [];
  let rendered = '', today = '';
  document.addEventListener('hidamari:catalog', event => {
    added = event.detail;
    rendered = '';
    show();
  });
  document.addEventListener('hidamari:icon', event => {
    const item = added.find(a => a.id === event.detail);
    if (!item) return;
    const selector = '[data-entry="' + CSS.escape(item.id) + '"] .appicon';
    updates.querySelectorAll(selector).forEach(icon => icon.replaceWith(item.icon.cloneNode(true)));
  });

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function dateName(day) {
    if (day === today) return '今日';
    if (day === japan(Date.now() - 86400000).slice(0,10)) return '昨日';
    return '';
  }
  function dateLabel(day) {
    const [y,m,d] = day.split('-');
    return (y === today.slice(0,4) ? '' : y + '年') + Number(m) + '月' + Number(d) + '日';
  }
  function timestamp(item, compact) {
    const hhmm = item.updated ? japan(item.updated).slice(11,16) : '';
    const prefix = compact ? dateName(item.day) || dateLabel(item.day) : '';
    const time = el('time', '', [prefix,hhmm].filter(Boolean).join(' '));
    time.dateTime = hhmm ? item.day + 'T' + hhmm + '+09:00' : item.day;
    time.title = item.day.replaceAll('-', '/') + ' ' + hhmm + '（日本時間）';
    return time;
  }
  function headline(item) {
    latest.dataset.entry = item.id;
    const line = el('span','headline');
    line.append(el('strong','',item.title), el('span','version',item.version ? 'v' + item.version : 'テスト版'));
    latest.replaceChildren(item.icon.cloneNode(true),line,timestamp(item,true));
  }
  function row(item) {
    const li = el('li');
    li.dataset.entry = item.id;
    const link = el('a','release-link');
    link.dataset.openApp = item.id;
    link.href = item.url || item.path;
    const label = el('span','release-label');
    const meta = el('span','release-meta');
    if (item.updated) meta.append(timestamp(item,false));
    const version = item.version ? 'バージョン ' + item.version : 'テスト版';
    meta.append(el('span','edition',version + 'に更新'));
    label.append(el('strong','',item.title),meta);
    const open = el('span','open-release');
    open.innerHTML = '開く<svg aria-hidden="true"><use href="#go"/></svg>';
    link.append(item.icon.cloneNode(true),label,open);
    li.append(link);
    return li;
  }
  function dayGroup(day, items) {
    const group = el('div','release-day');
    const heading = el('h3');
    const name = dateName(day);
    if (name) heading.append(el('strong',day === today ? 'today' : '',name));
    const weekday = '日月火水木金土'[new Date(day).getUTCDay()];
    heading.append(dateLabel(day) + '（' + weekday + '）',el('span','',items.length + '本'));
    const list = el('ul');
    list.append(...items.map(row));
    group.append(heading,list);
    return group;
  }
  function show() {
    today = japan(Date.now()).slice(0,10);
    const entries = [...added, ...releases].map(current).filter(a=>a.day)
      .sort((a,b)=>b.day.localeCompare(a.day) || (b.updated||0)-(a.updated||0));
    const key = today + JSON.stringify(entries.map(a => [a.id,a.updated,a.day,a.version]));
    if (key === rendered || !entries.length) return;
    rendered = key;
    const groups = new Map();
    for (const item of entries) {
      if (!groups.has(item.day)) groups.set(item.day,[]);
      groups.get(item.day).push(item);
      const card = item.icon.closest('a');
      if (card) card.classList.toggle('updated-today',item.day === today);
    }
    const active = document.activeElement;
    const restore = active?.dataset.openApp && window.rememberHidamariPosition?.(active);
    const scroll = history.scrollTop;
    headline(entries[0]);
    history.replaceChildren(...Array.from(groups, ([day,items]) => dayGroup(day,items)));
    history.scrollTop = scroll;
    updates.hidden = false;
    restore?.();
  }

  async function refresh(item, signal) {
    const r = await fetch(new URL(item.file, item.url), {credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache',signal});
    if (!r.ok) return false;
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
    if (!validVersion(version)) return false;
    if (current(item).version === version) return true;
    const changed = Date.parse(r.headers.get('last-modified'));
    if (Number.isFinite(changed)) day = japan(changed).slice(0,10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day < current(item).day) return false;
    Object.assign(item, {version, day, updated:changed || Date.parse(day + 'T00:00:00+09:00')});
    return true;
  }
  let pending;
  function check() {
    if (pending) return pending;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    pending = Promise.allSettled(releases.filter(a=>a.file).map(a=>refresh(a,controller.signal)))
      .then(results => {
        show();
        const confirmed = results.filter(r=>r.status === 'fulfilled' && r.value).length;
        return {any:confirmed > 0, all:confirmed === results.length};
      }).finally(() => { clearTimeout(timer); pending = null; });
    return pending;
  }
  let reconnected = false;
  function resumeRefresh() {
    if (reconnected && !document.hidden && !reload.disabled) void refreshAll();
  }
  async function refreshAll() {
    if (reload.disabled) return;
    const automatic = reconnected;
    reconnected = false;
    reload.disabled = true;
    status.textContent = '更新を確認中…';
    const before = rendered;
    try {
      const [catalog, sites] = await Promise.all([
        window.refreshHidamariCatalog?.(automatic),
        automatic && pending ? pending.then(check) : check()
      ]);
      if (!catalog || !sites.all) {
        status.textContent = !catalog && !sites.any ? '確認できません。前回の情報を表示中' : '一部の更新を確認できませんでした';
      } else {
        status.textContent = '確認済み　' + japan(Date.now()).slice(11,16);
      }
      if (!automatic && before !== rendered) history.scrollTop = 0;
    } catch {
      status.textContent = '前回の情報を表示中';
    } finally {
      reload.disabled = false;
      resumeRefresh();
    }
  }
  reload.addEventListener('click', () => void refreshAll());
  window.addEventListener('online', () => {
    reconnected = true;
    resumeRefresh();
  });
  document.addEventListener('visibilitychange',resumeRefresh);
  const rollover = () => {
    if (!document.hidden && today !== japan(Date.now()).slice(0,10)) show();
  };
  updates.addEventListener('toggle', () => {
    if (updates.open) { rollover(); history.scrollTop = 0; }
    else if (!reload.disabled) status.textContent = catalogNotice;
  });
  document.addEventListener('visibilitychange',rollover);
  setInterval(rollover,60000);
  show();
  window.addEventListener('load', check, {once:true});
  window.addEventListener('pageshow', event => { if (event.persisted) check(); });
})();
