(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const namespace = 'hidamari.square.v1.';
  const prefix = namespace + 'pending.';
  const appIds = new Set(Array.from(document.querySelectorAll('a[data-app]'), a => a.dataset.app));
  const valid = name => typeof name === 'string' && name.length <= 16 &&
    /^[\p{L}\p{N}ー][\p{L}\p{N}ー・_ -]*$/u.test(name);
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),
    n => n.toString(16).padStart(2, '0')).join('');
  const scratch = new Map();
  let temporary = false;
  function load(key) {
    try { return localStorage.getItem(key) ?? scratch.get(key); }
    catch { temporary = true; return scratch.get(key); }
  }
  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      scratch.delete(key);
    } catch {
      temporary = true;
      if (value === null) scratch.delete(key);
      else scratch.set(key, value);
    }
  }
  const guestKey = namespace + 'guest';
  const playerKey = namespace + 'player';
  const guest = valid(load(guestKey)) ? load(guestKey) : 'ゲスト・' + newId().slice(0, 7).toUpperCase();
  save(guestKey, guest);
  const dialog = byId('profile');
  const input = byId('name');
  let player;
  function showName() {
    const saved = load(playerKey);
    player = valid(saved) ? saved : guest;
    byId('player').textContent = player;
    byId('change').setAttribute('aria-label', 'プレイヤーを変更　現在は' + player);
  }
  function choose(name) {
    save(playerKey, name === guest ? null : name);
    showName();
    dialog.close();
  }
  byId('change').onclick = () => {
    input.value = player === guest ? '' : player;
    byId('warning').textContent = '';
    dialog.showModal();
    input.focus();
    input.select();
  };
  byId('guest').onclick = () => choose(guest);
  byId('dismiss').onclick = () => dialog.close();
  byId('rename').onsubmit = event => {
    event.preventDefault();
    const name = input.value.normalize('NFKC').trim().replace(/\s+/gu, ' ');
    if (valid(name)) choose(name);
    else {
      byId('warning').textContent = '文字や数字で始まる16文字以内の名前にしてね。記号は「・」「_」「-」が使えます。';
      input.focus();
    }
  };
  showName();
  byId('change').hidden = byId('notice').hidden = false;

  // One storage key per activation prevents two tabs from overwriting a shared queue.
  let endpoint = '';
  const notice = byId('notice').querySelector('span');
  const activeNotice = notice.textContent;
  let busy = false;
  const inFlight = new Set();
  function pending() {
    const keys = new Set(scratch.keys());
    try { for (const key of Object.keys(localStorage)) if (key.startsWith(prefix)) keys.add(key); }
    catch { temporary = true; }
    const events = [];
    for (const key of keys) {
      if (!key.startsWith(prefix)) continue;
      try {
        const entry = JSON.parse(load(key));
        if (entry && key === prefix + entry.id && /^[a-f0-9]{32}$/.test(entry.id) &&
            valid(entry.name) && appIds.has(entry.app) && entry.expires > Date.now()) {
          events.push(entry);
          continue;
        }
      } catch { /* Discard corrupted records owned by this launcher. */ }
      save(key, null);
    }
    return events;
  }
  function status() {
    byId('sync').textContent = temporary ? 'このブラウザでは名前や送信待ちの記録が残らない場合があります。' :
      pending().length ? '未送信の記録があります。広場を開いたときに再送します。' : '';
  }
  async function send(events) {
    if (!endpoint || !events.length) return false;
    const batch = events.filter(e => !inFlight.has(e.id)).slice(0, 16);
    if (!batch.length) return false;
    batch.forEach(e => inFlight.add(e.id));
    try {
      const response = await fetch(endpoint, {
        method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(batch.map(({id, name, app}) => ({id, name, app})))
      });
      if (!response.ok || (await response.text()).trim() !== 'ok') return false;
      batch.forEach(e => save(prefix + e.id, null));
      return true;
    } catch { return false; }
    finally { batch.forEach(e => inFlight.delete(e.id)); }
  }
  async function retry() {
    if (busy) return;
    busy = true;
    try {
      if (!endpoint) {
        const r = await fetch('collector.json', {cache:'no-store'});
        const config = await r.json();
        if (/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(config.endpoint)) {
          endpoint = config.endpoint;
          notice.textContent = activeNotice;
        } else {
          notice.textContent = '集計は準備中です。表示名と開いたアプリを最大7日間このブラウザに保存し、接続後に広場から送信します。';
        }
      }
      if (endpoint) {
        for (let n = 0; n < 4; n++) if (!await send(pending())) break;
      }
    } catch { /* Navigation always works, even when the collector is offline. */ }
    finally { busy = false; status(); }
  }
  function record(event) {
    if (!event.isTrusted || event.defaultPrevented) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest('a[data-app]');
    if (!link || !appIds.has(link.dataset.app)) return;
    const entry = { id: newId(), name: player, app: link.dataset.app,
      expires: Date.now() + 7 * 86400000 };
    save(prefix + entry.id, JSON.stringify(entry));
    if (endpoint) void send([entry]).then(status);
    else void retry();
  }
  document.addEventListener('click', record);
  document.addEventListener('auxclick', record);
  window.addEventListener('pageshow', () => { showName(); void retry(); });
  window.addEventListener('online', retry);
  window.addEventListener('storage', event => {
    if (event.key === playerKey || event.key === null) showName();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void retry();
  });
  setInterval(() => { if (!document.hidden && pending().length) void retry(); }, 60000);
  void retry();
})();
