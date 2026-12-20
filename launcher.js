(() => {
  'use strict';
  if (window.top !== window.self) return;

  const byId = id => document.getElementById(id);
  const namespace = 'hidamari.square.v1.';
  const prefix = namespace + 'pending.';
  const appIds = new Set(Array.from(document.querySelectorAll('a[data-app]'), a => a.dataset.app));
  // A queued play can outlive this page and be retried before the catalog has arrived.
  const knownApp = id => appIds.has(id) || (typeof id === 'string' && /^auto_[a-f0-9]{20}$/.test(id));
  const valid = name => typeof name === 'string' && name.length <= 16 &&
    /^[\p{L}\p{N}ー][\p{L}\p{N}ー・_ -]*$/u.test(name);
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),
    n => n.toString(16).padStart(2, '0')).join('');
  const scratch = new Map();
  let temporary = false;
  function load(key) {
    try { return scratch.get(key) ?? localStorage.getItem(key); }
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
  function currentGuest() {
    const saved = load(guestKey);
    if (valid(saved)) return saved;
    const created = 'ゲスト・' + newId().slice(0, 7).toUpperCase();
    save(guestKey, created);
    return created;
  }
  const dialog = byId('profile');
  const input = byId('name');
  let guest, player;
  function showName() {
    guest = currentGuest();
    const saved = load(playerKey);
    const old = player;
    player = valid(saved) ? saved : guest;
    byId('player').textContent = player;
    byId('change').setAttribute('aria-label', 'プレイヤーを変更　現在は' + player);
    if (old !== player) document.dispatchEvent(new Event('hidamari:player'));
  }
  function choose(name) {
    save(playerKey, name === guest ? null : name);
    showName();
    dialog.close();
  }
  const form = byId('rename');
  const viewport = window.visualViewport;
  function revealInput() {
    const field = input.getBoundingClientRect();
    const box = form.getBoundingClientRect();
    if (field.top < box.top + 6 || field.bottom > box.bottom - 6) {
      form.scrollTop += field.top - box.top - 8;
    }
  }
  // iOS can shrink just the visible viewport while the keyboard is open.
  function fitKeyboard() {
    if (!dialog.open || !viewport) return;
    const raised = viewport.scale === 1 && viewport.height < innerHeight - 60;
    dialog.classList.toggle('keyboard', raised);
    if (raised) {
      dialog.style.setProperty('--visible-top', viewport.offsetTop + 'px');
      dialog.style.setProperty('--visible-height', viewport.height + 'px');
    }
    if (viewport.scale === 1 && document.activeElement === input) revealInput();
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    viewport?.removeEventListener('resize', fitKeyboard);
    viewport?.removeEventListener('scroll', fitKeyboard);
    dialog.classList.remove('keyboard');
  });
  byId('change').onclick = () => {
    byId('change').focus({preventScroll:true});
    input.value = player === guest ? '' : player;
    byId('warning').textContent = '';
    input.removeAttribute('aria-invalid');
    dialog.showModal();
    form.scrollTop = 0;
    input.focus({preventScroll:true});
    input.select();
    revealInput();
    viewport?.addEventListener('resize', fitKeyboard);
    viewport?.addEventListener('scroll', fitKeyboard);
    fitKeyboard();
  };
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    byId('warning').textContent = '';
  });
  byId('guest').onclick = () => choose(guest);
  byId('dismiss').onclick = () => dialog.close();
  form.onsubmit = event => {
    event.preventDefault();
    const name = input.value.normalize('NFKC').trim().replace(/\s+/gu, ' ');
    if (valid(name)) choose(name);
    else {
      byId('warning').textContent = '文字や数字で始まる16文字以内の名前にしてね。記号は「・」「_」「-」が使えます。';
      input.setAttribute('aria-invalid','true');
      input.focus({preventScroll:true});
      revealInput();
    }
  };
  showName();
  byId('change').hidden = byId('notice').hidden = false;

  // One storage key per activation prevents two tabs from overwriting a shared queue.
  let endpoint = '';
  const notice = byId('notice').querySelector('span');
  const activeNotice = Array.from(notice.childNodes);
  let busy = false, retryOnReturn = false;
  const phases = ['open', 'pause', 'end', 'external'];
  function validTime(e) {
    if (e.start === undefined) return e.at === undefined && e.seconds === undefined && e.phase === undefined;
    return Number.isSafeInteger(e.start) && Number.isSafeInteger(e.at) && e.start > 1577836800000 &&
      e.at >= e.start && e.at <= Date.now() + 86400000 && Number.isInteger(e.seconds) && e.seconds >= 0 &&
      e.seconds <= (e.at - e.start) / 1000 + 1 && phases.includes(e.phase) && (e.phase !== 'external' || !e.seconds);
  }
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
            valid(entry.name) && knownApp(entry.app) && entry.expires > Date.now() && validTime(entry)) {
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
      pending().length ? '未送信の記録があります。通信の復帰時や広場を開いたときに再送します。' : '';
  }
  // A stalled connection must not hold the queue across later online events.
  async function request(url, options, read) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(url, {...options,signal:controller.signal});
      if (!response.ok) throw Error('collector');
      return await read(response);
    } finally { clearTimeout(timer); }
  }
  async function send(events) {
    if (!endpoint || !events.length) return false;
    const batch = events.slice(0, 16);
    try {
      const reply = await request(endpoint, {
        method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(batch.map(({id,name,app,start,at,seconds,phase}) =>
          ({id,name,app,start,at,seconds,phase})))
      }, r => r.text());
      if (reply.trim() !== 'ok') return false;
      // An acknowledgement for an earlier checkpoint must not drop a later one.
      for (const e of batch) {
        if (load(prefix + e.id) === JSON.stringify(e)) save(prefix + e.id, null);
      }
      return true;
    } catch { return false; }
  }
  async function retry() {
    if (busy) return;
    busy = true;
    try {
      if (!endpoint) {
        const config = await request('collector.json', {cache:'no-store'}, r => r.json());
        if (/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(config.endpoint)) {
          endpoint = config.endpoint;
          notice.replaceChildren(...activeNotice);
        } else {
          notice.textContent = '集計は準備中です。表示名、アプリ名、日時、表示時間を最大7日間このブラウザに保存して再送します。';
        }
      }
      if (endpoint) {
        for (let n = 0; n < 4; n++) if (!await send(pending())) break;
      }
    } catch { /* Navigation always works, even when the collector is offline. */ }
    finally {
      busy = false;
      status();
      if (retryOnReturn) {
        retryOnReturn = false;
        void retry();
      }
    }
  }
  let session = null;
  function checkpoint(phase) {
    if (!session) return;
    const s = session;
    const now = performance.now();
    if (s.since !== null) s.ms += Math.max(0, now - s.since);
    s.phase = phase;
    s.since = phase === 'open' && s.ready ? now : null;
    s.at = Math.max(Date.now(), s.at + 1, s.start + Math.floor(s.ms));
    const entry = {id:s.id, name:s.name, app:s.app, start:s.start, at:s.at,
      seconds:Math.floor(s.ms / 1000), phase, expires:Date.now() + 7 * 86400000};
    if (phase === 'end' || phase === 'external') {
      clearInterval(s.timer);
      session = null;
    }
    save(prefix + entry.id, JSON.stringify(entry));
    // Send the last snapshot immediately even if an older request is still in flight.
    if (phase !== 'open' && endpoint) void send([entry]).then(status);
    else void retry();
  }
  function pause() {
    if (session?.phase === 'open') checkpoint('pause');
  }
  function resume() {
    if (document.hidden) return;
    // A suspended tab can miss storage events. Only the next play uses the new name.
    showName();
    if (session?.phase === 'pause') checkpoint('open');
    else void retry();
  }
  function record(event) {
    if (!event.isTrusted || event.defaultPrevented) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    const trigger = event.target.closest('a[data-app], #history a[data-open-app]');
    const id = trigger?.dataset.app || trigger?.dataset.openApp;
    if (!knownApp(id)) return;
    const link = document.querySelector('.grid a[data-app="' + CSS.escape(id) + '"]');
    if (!link) return;
    const embedded = event.type === 'click' && !event.metaKey && !event.ctrlKey &&
      !event.shiftKey && !event.altKey && typeof window.openHidamariApp === 'function';
    if (session) return;
    const start = Date.now();
    session = {id:newId(), name:player, app:link.dataset.app, start, at:start-1, ready:false, since:null, ms:0};
    if (!embedded) return checkpoint('external');
    // Count the tap immediately. Start the clock only when the app is visible,
    // even if loading took multiple attempts or finished in a background tab.
    const play = session;
    window.openHidamariApp(link, () => checkpoint('end'), trigger, () => {
      if (session !== play || play.ready) return;
      play.ready = true;
      if (play.phase === 'open' && !document.hidden) play.since = performance.now();
    });
    event.preventDefault();
    session.timer = setInterval(() => {
      if (!document.hidden && session && session.since !== null) checkpoint('open');
    }, 30000);
    checkpoint(document.hidden ? 'pause' : 'open');
  }
  document.addEventListener('click', record);
  document.addEventListener('auxclick', record);
  window.addEventListener('pageshow', resume);
  window.addEventListener('pagehide', event => {
    if (event.persisted) pause();
    else checkpoint('end');
  });
  document.addEventListener('freeze', pause);
  document.addEventListener('resume', resume);
  window.addEventListener('online', () => {
    if (busy) retryOnReturn = true;
    else void retry();
  });
  let statusTimer;
  window.addEventListener('storage', event => {
    if (event.key === playerKey || event.key === guestKey || event.key === null) showName();
    if (event.key === null || event.key.startsWith(prefix)) {
      // A different tab can acknowledge a whole batch. Refresh the notice once,
      // without triggering additional uploads in response to its writes.
      clearTimeout(statusTimer);
      statusTimer = setTimeout(status, 350);
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else resume();
  });
  setInterval(() => { if (!document.hidden && pending().length) void retry(); }, 60000);
  void retry();
})();
