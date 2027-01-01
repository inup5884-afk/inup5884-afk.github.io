(() => {
  'use strict';
  // First visit without network access. A live catalog replaces this snapshot.
  const fallback = {
    beat: [null, '2026-12-21T07:10:54+09:00'],
    bell: ['1.0.0', '2026-12-21T07:14:02+09:00'],
    bomb: ['1.0.0', '2026-12-21T07:13:57+09:00'],
    books: ['1.30.0', '2026-12-21T07:15:20+09:00'],
    dash: ['0.23.0', '2026-12-20T23:59:36+09:00'],
    fish: [null, '2026-12-12T16:53:30+09:00'],
    island: [null, '2026-12-22T10:08:31+09:00'],
    jump: ['10.8', '2026-12-21T03:51:49+09:00'],
    mystery: ['2.22.0', '2026-12-21T03:56:37+09:00'],
    night: ['1.0.0', '2026-12-20T23:46:32+09:00'],
    quest: ['4.5.0', '2026-12-22T10:08:31+09:00'],
    quiz: ['2.9.1', '2026-12-13T10:04:23+09:00'],
    run: ['0.8.1', '2026-12-13T08:06:34+09:00'],
    study: ['2.11.9', '2026-12-21T07:14:18+09:00'],
    twins: [null, '2026-12-19T22:26:45+09:00'],
    types: ['2.16.6', '2026-12-21T03:56:01+09:00'],
    walk: ['0.4.43', '2026-12-23T17:32:10+09:00'],
  };
  const direct = {study:'version.json',dash:'version.json',books:'README.md',mystery:'README.md',types:'index.html'};
  const releases = Array.from(document.querySelectorAll('a[data-app]'), link => {
    const id = link.dataset.app;
    const [version, stamp] = fallback[id] || [null,''];
    return {id, version, file:direct[id], day:stamp.slice(0,10), updated:Date.parse(stamp) || 0,
      icon:link.querySelector('.appicon'), url:link.href, title:link.querySelector('h3').textContent};
  });
  const published = new Map();
  const previews = new Map();
  const validVersion = value => typeof value === 'string' && /^\d{1,5}(?:\.\d{1,5}){0,3}$/.test(value);
  const japan = ms => new Date(ms + 9*3600000).toISOString();
  function newerVersion(next, known) {
    const a = next.split('.').map(Number), b = known.split('.').map(Number);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const diff = (a[i] || 0) - (b[i] || 0);
      if (diff) return diff > 0;
    }
    return false;
  }
  // A site deployment can change Last-Modified even for an older file.
  // Only the verified catalog can announce a rollback.
  function advances(next, known) {
    if (next.day < known.day || (next.updated && next.updated <= known.updated)) return false;
    if (!next.updated && next.day === known.day && known.rollbackFrom &&
        !newerVersion(next.version, known.rollbackFrom)) return false;
    return !known.version || newerVersion(next.version, known.version);
  }
  document.addEventListener('hidamari:releases', event => {
    for (const [id, item] of Object.entries(event.detail)) {
      if (!item || (item.version !== null && !validVersion(item.version)) ||
          !Number.isSafeInteger(item.updated) || item.updated < 1 || item.updated > 8640000000000000 - 86400000 ||
          item.day !== japan(item.updated).slice(0,10)) continue;
      const prior = published.get(id);
      if (prior && prior.updated >= item.updated) continue;
      const info = {version:item.version,day:item.day,updated:item.updated};
      const preview = previews.get(id);
      // Do not replay a superseded date-only file after a confirmed rollback.
      if (prior?.version && item.version && newerVersion(prior.version, item.version)) {
        info.rollbackFrom = preview?.day === item.day ? preview.version : prior.version;
      } else if (prior?.day === item.day && prior.version === item.version) {
        info.rollbackFrom = prior.rollbackFrom;
      }
      published.set(id, info);
      if (preview && !advances(preview, info)) previews.delete(id);
    }
    show();
  });
  function current(entry) {
    const info = previews.get(entry.id) || published.get(entry.id);
    return info ? {...entry,...info} : entry;
  }
  const updates = document.getElementById('updates');
  const history = document.getElementById('history');
  const latest = document.getElementById('latest');
  const reload = document.getElementById('refresh-updates');
  const status = document.getElementById('update-status');
  const refreshing = () => reload.getAttribute('aria-disabled') === 'true';
  const more = document.querySelector('#expand .more');
  const seenKey = 'hidamari.square.seen-releases.v1';
  let seen = null;
  function readSeen() {
    try {
      const stamps = JSON.parse(localStorage.getItem(seenKey));
      if (stamps && typeof stamps === 'object' && !Array.isArray(stamps)) return stamps;
      const old = JSON.parse(localStorage.getItem('hidamari.square.catalog.v1'))?.data?.releases;
      if (old && Object.keys(old).length) return Object.fromEntries(Object.entries(old).map(([id,r])=>[id,r.updated]));
    } catch {}
    return null;
  }
  seen = readSeen();
  let confirmedOnce = false, currentEntries = [], unread = new Set();
  function updateSummary() {
    updates.classList.toggle('has-news', unread.size > 0);
    const comparing=!newerGame.hidden && navigator.onLine!==false && (refreshing() || checkingCatalog || requested);
    more.textContent = comparing ? '一覧を更新中' : refreshing() ? '確認中' : unread.size ? '新着' + unread.size + '件' :
      catalogNotice || !newerGame.hidden ? '再確認' : '一覧';
  }
  function acknowledge() {
    if (!confirmedOnce || !currentEntries.length) return;
    const saved = readSeen();
    const next = Object.create(null);
    for (const item of currentEntries) {
      next[item.id] = Math.max(Number(saved?.[item.id]) || 0, item.updated || 0);
    }
    seen = next;
    try { localStorage.setItem(seenKey, JSON.stringify(next)); } catch {}
  }
  function updateBadges() {
    unread.clear();
    for (const item of currentEntries) {
      if (!seen || !published.has(item.id) || !item.updated) continue;
      if (item.updated > (Number(seen[item.id]) || 0)) unread.add(item.id);
    }
    for (const link of history.querySelectorAll('[data-open-app]')) {
      const fresh = unread.has(link.dataset.openApp);
      link.classList.toggle('unread', fresh);
      const badge = link.querySelector('.release-new');
      if (fresh && !badge) link.querySelector('strong').prepend(el('span','release-new','新着'));
      if (!fresh) badge?.remove();
    }
    updateSummary();
  }
  window.addEventListener('storage', event => {
    if (event.key === seenKey) { seen = readSeen(); updateBadges(); }
  });
  let catalogNotice = '';
  let played='';
  const compared = new Set();
  let lastResult='', lastFetched=0;
  function previousCheck(){
    try {
      const at=lastFetched || JSON.parse(localStorage.getItem('hidamari.square.catalog.v1'))?.checked;
      if(Number.isSafeInteger(at) && at>0 && at<=Date.now())return '　最終確認 '+japan(at).slice(0,16).replace('T',' ');
    } catch {}
    return '';
  }
  const newerGame=document.createElement('p');
  newerGame.className='game-version-note';
  newerGame.hidden=true;
  newerGame.setAttribute('role','status');
  reload.parentElement.before(newerGame);
  function checkOpenedVersion(){
    const listed=currentEntries.find(item=>item.id==='walk')?.version;
    newerGame.hidden=!(played && validVersion(listed) && newerVersion(played,listed));
    const offline=navigator.onLine===false;
    const result=lastResult==='current'?'再確認しましたが、一覧は更新待ちです。':
      lastResult?'再確認できませんでした。前回の一覧を表示中です。':'一覧は更新待ちです。';
    newerGame.textContent=newerGame.hidden?'':'ねこ散歩は v'+played+' を開きました。一覧は v'+listed+'。'+
      (offline?'オフラインです。'+previousCheck():refreshing() || checkingCatalog || requested?'一覧を更新中…':result+previousCheck()+' 「再読み込み」で確認できます。');
    // 同じ公開版を開き直しても自動再照合は１回。接続復帰時は通常の再確認とまとめる。
    if(!newerGame.hidden && !offline && !refreshing() && !compared.has(played)){
      compared.add(played);
      void refreshAll(false,true);
    }
  }
  document.addEventListener('hidamari:walk-version',event=>{
    if(!validVersion(event.detail))return;
    if(played!==event.detail)lastResult='';
    played=event.detail;
    checkOpenedVersion();
    updateSummary();
  });
  document.addEventListener('hidamari:catalog-status', event => {
    lastResult=event.detail;
    if(event.detail==='current')lastFetched=Date.now();
    checkOpenedVersion();
    const prior = catalogNotice;
    catalogNotice = event.detail === 'previous' ? '前回の一覧を表示中' :
      event.detail === 'missing' ? '一覧を確認できませんでした' : '';
    if (event.detail === 'current' && published.size) {
      confirmedOnce = true;
      if (!seen) acknowledge();
    }
    updateBadges();
    if (!refreshing() && (catalogNotice || status.textContent === prior)) status.textContent = catalogNotice;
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
    link.dataset.stamp = item.updated || item.day;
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
  function readingPosition(entries) {
    const active = document.activeElement;
    const refocus = active?.dataset.openApp && window.rememberHidamariPosition?.(active);
    if (!updates.open || history.scrollTop <= 0) return refocus;
    // Touch scrolling can leave focus outside the visible list. Keep an
    // unchanged row near the middle in place when an app jumps to the top.
    const bounds = history.getBoundingClientRect();
    const top = Math.max(0,bounds.top), bottom = Math.min(innerHeight,bounds.bottom);
    if (top >= bottom) return refocus;
    const stamps = new Map(entries.map(item => [item.id,String(item.updated || item.day)]));
    let anchor, distance = Infinity;
    for (const link of history.querySelectorAll('[data-open-app]')) {
      const rect = link.getBoundingClientRect();
      if (rect.bottom <= top) continue;
      if (rect.top >= bottom) break;
      if (link === active) return refocus;
      if (link.dataset.stamp !== stamps.get(link.dataset.openApp)) continue;
      const diff = Math.abs(rect.top + rect.bottom - top - bottom);
      if (diff < distance) { anchor = link; distance = diff; }
    }
    if (!anchor) return refocus;
    const restore = window.rememberHidamariPosition?.(anchor,false);
    return () => { refocus?.(); restore?.(); };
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
    const restore = readingPosition(entries);
    const scroll = history.scrollTop;
    headline(entries[0]);
    history.replaceChildren(...Array.from(groups, ([day,items]) => dayGroup(day,items)));
    currentEntries = entries;
    updateBadges();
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
    const known = current(item);
    if (known.version === version) return true;
    const changed = Date.parse(r.headers.get('last-modified'));
    if (Number.isFinite(changed)) day = japan(changed).slice(0,10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
    const midnight = Date.parse(day + 'T00:00:00+09:00');
    if (!Number.isFinite(midnight) || japan(midnight).slice(0,10) !== day) return false;
    // Keep a date-only build untimed until its commit has been verified.
    const next = {version, day, updated:changed || 0};
    if (!advances(next, known) || !advances(next, published.get(item.id) || item)) return false;
    previews.set(item.id, next);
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
  // 戻った直後は広場の一覧だけを照合。プレイ中に届いた古い応答とは分け、
  // 閉じる操作と画面の復帰が重なっても新しい問い合わせは一度にまとめる。
  let requested=false,checkingCatalog=false,catalogTimer=0;
  function scheduleCatalog(){
    requested=true;
    updateSummary();
    if(document.hidden || navigator.onLine===false || refreshing() || checkingCatalog || catalogTimer)return;
    catalogTimer=setTimeout(async()=>{
      catalogTimer=0;
      if(!requested || document.hidden || navigator.onLine===false || refreshing())return;
      requested=false;
      checkingCatalog=true;
      updateSummary();
      try { await window.refreshHidamariCatalog?.(true); }
      finally {
        checkingCatalog=false;
        checkOpenedVersion();
        updateSummary();
        if(requested)scheduleCatalog();
      }
    },200);
  }
  document.addEventListener('hidamari:app-closed',scheduleCatalog);
  let reconnected = false;
  function resumeRefresh() {
    if (reconnected && !document.hidden && !refreshing()) void refreshAll();
  }
  let lastCheck = 0;
  async function refreshAll(onOpen = false, compare = false) {
    if (refreshing()) return;
    if(reconnected && played && !newerGame.hidden && !compared.has(played)){
      compared.add(played);
      compare=true;
    }
    const automatic = reconnected || onOpen || compare;
    requested=false;
    lastCheck = Date.now();
    reconnected = false;
    // Native disabled drops keyboard focus while the requests are pending.
    reload.setAttribute('aria-disabled','true');
    checkOpenedVersion();
    updateSummary();
    status.textContent = '更新を確認中…';
    const before = rendered;
    try {
      const [catalog, sites] = await Promise.all([
        window.refreshHidamariCatalog?.(automatic && !onOpen && !compare,compare || !automatic),
        automatic && pending ? pending.then(check) : check()
      ]);
      if (!catalog || !sites.all) {
        status.textContent = !catalog && !sites.any ? '確認できません。前回の情報を表示中' : '一部の更新を確認できませんでした';
      } else {
        status.textContent = '確認済み　' + japan(Date.now()).slice(11,16);
      }
      // A keyboard user may have moved back to a release during a slow check.
      if (!automatic && before !== rendered && !history.contains(document.activeElement)) history.scrollTop = 0;
    } catch {
      status.textContent = '前回の情報を表示中';
    } finally {
      reload.removeAttribute('aria-disabled');
      checkOpenedVersion();
      updateSummary();
      resumeRefresh();
      if(requested)scheduleCatalog();
    }
  }
  reload.addEventListener('click', () => void refreshAll());
  window.addEventListener('offline',checkOpenedVersion);
  window.addEventListener('online', () => {
    reconnected = true;
    resumeRefresh();
  });
  const rollover = () => {
    if (!document.hidden && today !== japan(Date.now()).slice(0,10)) show();
  };
  updates.addEventListener('toggle', () => {
    if (updates.open) { rollover(); history.scrollTop = 0; }
    else { acknowledge(); updateBadges(); }
  });
  window.addEventListener('pagehide', () => { if (updates.open) acknowledge(); });
  document.addEventListener('visibilitychange',rollover);
  setInterval(rollover,60000);
  show();
  window.checkHidamariUpdates = () => void refreshAll(true);
  let wasHidden=document.hidden;
  window.addEventListener('pageshow', event => {
    if(!event.persisted)return;
    wasHidden=false;
    if(refreshing() || document.hidden || navigator.onLine===false)scheduleCatalog();
    else window.checkHidamariUpdates();
  });
  document.addEventListener('visibilitychange', () => {
    if(document.hidden){wasHidden=true;return;}
    if(!wasHidden && !requested && !reconnected)return;
    wasHidden=false;
    if(navigator.onLine===false){requested=true;return;}
    if(reconnected){resumeRefresh();return;}
    if(Date.now()-lastCheck>=60000 && !refreshing())window.checkHidamariUpdates();
    else scheduleCatalog();
  });
  window.addEventListener('load', () => { if (!lastCheck) window.checkHidamariUpdates(); }, {once:true});
})();
