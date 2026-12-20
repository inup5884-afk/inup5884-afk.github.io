(() => {
  'use strict';
  if (window.top !== window.self) return;
  const source = 'https://raw.githubusercontent.com/inup5884-afk/inup5884-afk.github.io/app-catalog/catalog.json';
  const cache = 'hidamari.square.catalog.v1';
  const pinned = new Set([...document.querySelectorAll('.grid a[data-app]')].map(link => link.pathname));
  let last = '', pending = null, checked = 0;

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
  function show(data) {
    if (data?.schema !== 1 || !Array.isArray(data.apps)) throw Error('catalog');
    // A release can change while the set of app cards stays identical.
    if (data.releases && typeof data.releases === 'object') {
      document.dispatchEvent(new CustomEvent('hidamari:releases', { detail:data.releases }));
    }
    const serial = JSON.stringify(data.apps);
    if (serial === last) return;
    const seen = new Set(pinned);
    const news = [];
    const previous = [...document.querySelectorAll('.grid a[data-app^="auto_"]')];
    const active = document.activeElement;
    const focused = active?.closest('.grid') && active.matches('a[data-app], .favorite');
    const anchor = focused ? active : window.scrollY > 0 && previous.find(link => {
      const rect = link.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < innerHeight;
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
  async function loadCatalog(force) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const r = await fetch(force ? source + '?check=' + Date.now() : source, {credentials:'omit', referrerPolicy:'no-referrer',
        cache:'no-cache', signal:controller.signal});
      if (!r.ok) return false;
      const data = await r.json();
      show(data);
      checked = Date.now();
      try { localStorage.setItem(cache, JSON.stringify({checked,data})); } catch {}
      return true;
    } catch { return false; }
    finally { clearTimeout(timer); }
  }
  function refresh(force = false) {
    if (pending) return pending;
    if (force !== true && (document.hidden || Date.now() - checked < 5 * 60 * 1000)) return;
    pending = loadCatalog(force === true).finally(() => { pending = null; });
    return pending;
  }
  // A request from the previous connection may still be waiting for its timeout.
  window.refreshHidamariCatalog = (reconnected = false) =>
    reconnected && pending ? pending.then(() => refresh(true)) : refresh(true);
  try {
    const recent = JSON.parse(localStorage.getItem(cache));
    if (recent && Date.now() - recent.checked < 86400000) show(recent.data);
  } catch {}
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 10 * 60 * 1000);
  void refresh();
})();
