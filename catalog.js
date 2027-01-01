(() => {
  'use strict';
  if (window.top !== window.self) return;
  const source = 'https://raw.githubusercontent.com/inup5884-afk/inup5884-afk.github.io/app-catalog/catalog.json';
  const contents = 'https://api.github.com/repos/inup5884-afk/inup5884-afk.github.io/contents/catalog.json?ref=app-catalog';
  const cache = 'hidamari.square.catalog.v1';
  const pinned = new Set([...document.querySelectorAll('.grid a[data-app]')].map(link => link.pathname));
  let last = '', pending = null, checked = 0, snapshot = null, nextComparison = 0;

  function local(path) {
    if (typeof path !== 'string' || !/^\/(?!\/)[A-Za-z0-9_.%/-]+$/.test(path)) return false;
    const url = new URL(path, location.origin);
    return url.origin === location.origin && url.pathname === path && !/%(2f|5c)/i.test(path);
  }
  function valid(app) {
    return app && /^auto_[a-f0-9]{20}$/.test(app.id) && local(app.path) &&
      (app.path.endsWith('/') || /\.html$/i.test(app.path)) &&
      ['study','play'].includes(app.category) &&
      typeof app.title === 'string' && app.title.trim() && app.title.length <= 80 &&
      typeof app.description === 'string' && app.description.length <= 100 &&
      typeof app.day === 'string' && /^\d{4}-\d\d-\d\d$/.test(app.day) &&
      (app.version === null || /^\d+(\.\d+){0,3}$/.test(app.version));
  }
  function makeCard(app) {
    const link = document.createElement('a');
    link.dataset.app = app.id;
    // 旧カタログで game のない既存2作品にも対応。
    link.dataset.game = String(app.game === true || (app.game === undefined &&
      ['/test/seven-days-island/', '/cat-run-play/'].includes(app.path)));
    link.href = app.path;
    const icon = document.createElement('span');
    icon.className = 'appicon automatic';
    icon.setAttribute('aria-hidden','true');
    const palette = ['#137f88','#5e60cf','#ca5743','#3376c1','#ac4b83','#22845a'];
    icon.style.setProperty('--color',palette[parseInt(app.id.slice(-2),16) % palette.length]);
    icon.textContent = Array.from(app.title)[0];
    if (local(app.icon) && /\.(png|webp|jpe?g|svg|ico)$/i.test(app.icon)) {
      const img = new Image();
      img.onload = () => {
        icon.style.backgroundImage = 'url("' + app.icon + '")';
        icon.classList.add('illustrated');
        document.dispatchEvent(new CustomEvent('hidamari:icon', {detail:app.id}));
      };
      img.src = app.icon;
    }
    const body = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = app.title;
    const desc = document.createElement('p');
    desc.textContent = app.description;
    body.append(title,desc);
    link.append(icon,body);
    return {link,icon};
  }
  function generation(data) {
    if (data?.schema !== 1 || !Array.isArray(data.apps)) return -1;
    if (data.generation === undefined) return 0; // Older, unnumbered listings.
    if (!Number.isSafeInteger(data.generation) || data.generation < 1 || !data.apps.every(valid) ||
        !data.releases || typeof data.releases !== 'object' || Array.isArray(data.releases)) return -1;
    return data.generation;
  }
  function savedCatalog() {
    try {
      const saved = JSON.parse(localStorage.getItem(cache));
      if (Number.isSafeInteger(saved?.checked) && generation(saved.data) >= 0) return saved;
    } catch { /* Browsing still works without storage. */ }
    return null;
  }
  function show(data, prior=snapshot) {
    const next = generation(data), current = generation(snapshot);
    if (next < 0 || next < current) throw Error('catalog');
    if (next > 0 && next === current) return;
    // 一覧の世代が進んでも、各作品の更新日時が古いことがある。
    // 保存後の再起動でも巻き戻さない。正式な差し戻しには新しい更新日時が付く。
    if(prior?.releases && data.releases) {
      const releases={...data.releases};
      for(const [id,item] of Object.entries(prior.releases)){
        const incoming=releases[id];
        if(incoming && Number.isSafeInteger(item?.updated) && item.updated>0 &&
           item.updated<=8640000000000000-86400000 && item.day===new Date(item.updated+9*3600000).toISOString().slice(0,10) &&
           (item.version===null || /^\d{1,5}(?:\.\d{1,5}){0,3}$/.test(item.version)) &&
           (!Number.isSafeInteger(incoming.updated) || item.updated>=incoming.updated)){
          releases[id]=item;
        }
      }
      data={...data,releases};
    }
    snapshot = data;
    // A release can change while the set of app cards stays identical.
    if (data.releases && typeof data.releases === 'object') {
      document.dispatchEvent(new CustomEvent('hidamari:releases', { detail:data.releases }));
    }
    const serial = JSON.stringify(data.apps);
    if (serial === last) return;
    const seen = new Set(pinned);
    const news = [];
    const links = [...document.querySelectorAll('.grid a[data-app]')];
    const previous = links.filter(link => link.dataset.app.startsWith('auto_'));
    const active = document.activeElement;
    const focused = active?.closest('.grid') && active.matches('a[data-app], .favorite');
    // A new study app also moves the original games below the study section.
    const top = document.querySelector('.filters').getBoundingClientRect().bottom;
    const anchor = focused ? active : window.scrollY > 0 && links.find(link => {
      const rect = link.getBoundingClientRect();
      return rect.bottom > top && rect.top < innerHeight;
    });
    const restore = anchor ? window.rememberHidamariPosition?.(anchor, !!focused) : null;
    previous.forEach(link => (link.closest('.tile') || link).remove());
    for (const app of data.apps) {
      if (!valid(app) || seen.has(app.path) || seen.has(app.id)) continue;
      seen.add(app.path);
      seen.add(app.id);
      const {link,icon} = makeCard(app);
      document.querySelector('.' + app.category + ' .grid').append(link);
      news.push({...app,icon});
    }
    last = serial;
    document.dispatchEvent(new CustomEvent('hidamari:catalog', {detail:news}));
    restore?.();
  }
  function report(current) {
    const detail = current ? 'current' : snapshot ? 'previous' : 'missing';
    document.dispatchEvent(new CustomEvent('hidamari:catalog-status', {detail}));
  }
  async function readCatalog(url, timeout, headers) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const r = await fetch(url, {credentials:'omit', referrerPolicy:'no-referrer',
        cache:'no-cache', headers, signal:controller.signal});
      return r.ok ? await r.json() : null;
    } catch { return null; }
    finally { clearTimeout(timer); }
  }
  async function loadCatalog(force, request) {
    try {
      const raw = await readCatalog(force ? source + '?check=' + Date.now() : source, 12000);
      const other = await request.comparison;
      const data = generation(other) > generation(raw) ? other : raw;
      // Another tab can publish a more recent result while this request is pending.
      const saved = savedCatalog();
      if (saved && generation(saved.data) > generation(data)) throw Error('stale catalog');
      show(data,saved && generation(saved.data)>generation(snapshot) ? saved.data : snapshot);
      checked = Date.now();
      try { localStorage.setItem(cache, JSON.stringify({checked,data:snapshot})); } catch {}
      report(true);
      return true;
    } catch {
      // Reuse an older snapshot only when the network could not confirm a new one.
      const saved = savedCatalog();
      if (saved && generation(saved.data) > generation(snapshot)) show(saved.data);
      report(false);
      return false;
    }
  }
  function refresh(force = false, manual = false) {
    if (pending && !manual) return pending.done;
    if (force !== true && (document.hidden || Date.now() - checked < 5 * 60 * 1000)) return;
    // The raw file can stay cached for several minutes after publication.
    // Only a deliberate reload checks the same public file via the Contents API.
    // Join an in-flight fetch and limit the extra request to once per two minutes.
    const request = pending || {};
    if (manual && !request.comparison && performance.now() >= nextComparison) {
      nextComparison = performance.now() + 120000;
      request.comparison = readCatalog(contents, 3500, {Accept:'application/vnd.github.raw+json'});
    }
    if (!pending) {
      pending = request;
      request.done = loadCatalog(force === true, request).finally(() => { pending = null; });
    }
    return request.done;
  }
  // A request from the previous connection may still be waiting for its timeout.
  window.refreshHidamariCatalog = (reconnected = false, manual = false) =>
    reconnected && pending ? pending.done.then(() => refresh(true)) : refresh(true,manual);
  const recent = savedCatalog();
  if (recent && Date.now() - recent.checked < 86400000) show(recent.data);
  window.addEventListener('storage', event => {
    if (event.key !== cache) return;
    const saved = savedCatalog();
    if (saved && generation(saved.data) > generation(snapshot)) {
      show(saved.data);
      report(true);
    }
  });
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 10 * 60 * 1000);
  if (window.checkHidamariUpdates) window.checkHidamariUpdates();
  else void refresh(true);
})();
