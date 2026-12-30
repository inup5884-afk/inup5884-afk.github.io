(() => {
  'use strict';
  // Do not save favorites under the placeholder name when launcher.js failed.
  if (window.top !== window.self || document.getElementById('change').hidden) return;
  const bar = document.querySelector('.filters');
  const tabs = [...bar.querySelectorAll('button')];
  const empty = document.getElementById('empty');
  const note = document.querySelector('.star-note');
  const announce = document.getElementById('star-status');
  const changes = new Map();
  let filter = 'all', key, saved, shared = null;
  const banner = document.getElementById('shared-list');
  const sharedTitle = document.getElementById('shared-title');
  let catalogState = 'loading', selectionKey = '';
  const status = document.getElementById('shared-info');
  const retry = document.getElementById('shared-retry');
  const chooser = document.getElementById('shared-stars');
  const choices = document.getElementById('shared-choices');
  const add = document.getElementById('shared-add');
  const done = document.getElementById('shared-done');
  function countChoices() {
    const n = choices.querySelectorAll('input:checked').length;
    add.disabled = !n;
    add.textContent = n ? n + '本をお気に入りに追加' : '追加する作品を選んでね';
  }
  function offerStars() {
    const list = shared ? groups.flatMap(g=>g.items).filter(v=>!v.card.hidden && !saved.has(v.id)) : [];
    chooser.hidden = !list.length;
    const stamp = JSON.stringify([key, location.hash, list.map(item=>[item.id,item.card.querySelector('h3').textContent])]);
    if (selectionKey === stamp) return;
    selectionKey = stamp;
    done.textContent = '';
    chooser.open = false;
    choices.replaceChildren(...list.map(({id,card})=>{
      const label = document.createElement('label'), check = document.createElement('input');
      check.type = 'checkbox';
      check.value = id;
      check.checked = true;
      label.append(check,card.querySelector('h3').textContent.trim());
      return label;
    }));
    countChoices();
  }
  choices.onchange = countChoices;
  add.onclick = () => {
    if (!shared || !chooser.open || chooser.hidden) return;
    const ids = [...choices.querySelectorAll('input:checked')].map(c=>c.value);
    if (!ids.length) return;
    if (!changes.has(key)) changes.set(key, new Map());
    ids.forEach(id=>changes.get(key).set(id, true));
    saved = syncStars(saved);
    showNote();
    render();
    done.textContent = changes.has(key) ? 'この画面だけに反映しました。保存できない状態です。' :
      ids.length + '本をお気に入りに追加しました。';
    document.getElementById('shared-clear').focus({preventScroll:true});
  };
  retry.onclick = async () => {
    catalogState = 'loading';
    render();
    if (!window.refreshHidamariCatalog) { location.reload(); return; }
    try { await window.refreshHidamariCatalog(false,true); }
    finally { if (catalogState === 'loading') { catalogState = 'missing'; render(); } }
  };
  document.addEventListener('hidamari:catalog-status', event => {
    catalogState = event.detail;
    if (shared) render();
  });
  function incoming() {
    const hash = location.hash;
    shared = hash === '#games' ? 'games' :
      /^#list=[a-z0-9_-]+(,[a-z0-9_-]+)*$/.test(hash) && hash.length <= 1500 ?
        new Set(hash.slice(6).split(',')) : null;
    if (shared) filter = 'all';
  }
  incoming();

  // The star and the launch link are siblings so a star can never start a session.
  const groups = [...document.querySelectorAll('main section')].map(section =>
    ({section, items:[], count:section.querySelector('h2 small')}));
  function scan() {
    for (const group of groups) {
      group.items = group.items.filter(item => item.card.isConnected);
      for (const link of group.section.querySelectorAll('.grid > a[data-app]')) {
        group.items.push(tile(link));
      }
    }
  }
  function tile(link) {
    const card = document.createElement('div');
    const star = document.createElement('button');
    const title = link.querySelector('h3').textContent;
    const id = link.dataset.app;
    card.className = 'tile';
    // Give unusually long catalog text a full row on smaller screens.
    if (id.startsWith('auto_') && (title.length > 18 || link.querySelector('p').textContent.length > 42)) {
      card.classList.add('long');
    }
    star.className = 'favorite';
    star.setAttribute('aria-label', title + 'のお気に入り');
    star.innerHTML = '<svg aria-hidden="true"><use href="#star"/></svg>';
    star.addEventListener('click', () => {
      const remove = saved.has(id);
      // Keep only this player's explicit choices, not a stale copy of all stars.
      if (!changes.has(key)) changes.set(key, new Map());
      changes.get(key).set(id, !remove);
      saved = syncStars(saved);
      showNote();
      render(star);
      announce.textContent = title + (remove ? 'をお気に入りから外しました' : 'をお気に入りに追加しました');
    });
    link.replaceWith(card);
    card.append(link, star);
    return {card, star, id, game:link.dataset.game === "true"};
  }

  function render(anchor) {
    // Safari may leave focus on a previous control when a star is tapped.
    const tile = filter === 'stars' && anchor?.closest('.tile:not([hidden])');
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(!shared && tab.dataset.filter === filter));
    let total = 0;
    for (const {section, items, count} of groups) {
      const visible = [];
      for (const {card, star, id, game} of items) {
        const isSaved = saved.has(id);
        star.setAttribute('aria-pressed', String(isSaved));
        card.hidden = shared === 'games' ? !game :
          shared ? !shared.has(id) : filter === 'stars' && !isSaved;
        card.classList.remove('wide', 'pair');
        if (!card.hidden) visible.push(card);
      }
      const n = visible.length;
      section.hidden = !n || !['all', 'stars', section.className].includes(filter);
      if (!section.hidden) total += n;
      count.textContent = n + '本';
      let unpaired;
      for (const card of visible) {
        if (card.classList.contains('long')) {
          unpaired?.classList.add('wide');
          card.classList.add('wide');
          unpaired = null;
        } else {
          unpaired = unpaired ? null : card;
        }
      }
      unpaired?.classList.add('wide');
      if (n % 3 === 2) visible.slice(-2).forEach(card => card.classList.add('pair'));
    }
    empty.hidden = total > 0 || !!shared;
    banner.hidden = !shared;
    if (shared) {
      const title = shared === 'games' ? 'ゲーム一覧' : '届いたアプリ';
      const partial = shared !== 'games' && total < shared.size;
      const loading = catalogState === 'loading';
      sharedTitle.textContent = total ? title + '　' + total + (partial ? ' / ' + shared.size : '') + '本' :
        loading ? '届いた一覧を確認中…' : 'この一覧のアプリは現在見つかりません。';
      status.hidden = !partial;
      if (partial) {
        status.firstElementChild.textContent = loading ? '最新の一覧を読み込んでいます。' :
          (shared.size-total) + '本を表示できません。' + (catalogState === 'current' ?
            '公開が終了したか、リンクが古い可能性があります。' : '通信を確かめて再読み込みしてください。');
        retry.hidden = loading;
      }
    }
    offerStars();
    if (tile?.hidden) {
      // Find a neighbor after applying all changes, including removals in another tab.
      const cards = [...document.querySelectorAll('.grid .tile')];
      const index = cards.indexOf(tile);
      const next = cards.slice(index + 1).find(card => !card.hidden) ||
        cards.slice(0, index).reverse().find(card => !card.hidden);
      const target = next?.querySelector(anchor.matches('a') ? 'a' : '.favorite') || document.getElementById('browse');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'nearest',inline:'nearest'});
    }
  }
  function select(value) {
    const bounds = bar.getBoundingClientRect();
    const pinned = bounds.top <= parseFloat(getComputedStyle(bar).top) + 1;
    if (shared) {
      shared = null;
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    filter = value;
    render();
    // The sticky controls stay on screen even when the first row is far above it.
    if (pinned) {
      const first = document.querySelector('section:not([hidden])') || empty;
      window.scrollBy(0, first.getBoundingClientRect().top - bounds.bottom - 6);
    }
  }
  function showNote() {
    const failed = changes.has(key);
    note.hidden = false;
    note.classList.toggle('warning', failed);
    note.lastChild.textContent = failed ? '今は保存できません。このまま閉じると今回だけの変更になります。' :
      'お気に入りはこのブラウザにプレイヤー別で保存します。';
  }
  function syncStars(previous) {
    const edits = changes.get(key);
    let readable = false, current;
    try {
      const raw = localStorage.getItem(key);
      readable = true;
      const list = JSON.parse(raw);
      current = new Set(Array.isArray(list) ? list : []);
    } catch { current = new Set(previous); }
    if (!edits) return current;
    for (const [id, add] of edits) {
      if (add) current.add(id);
      else current.delete(id);
    }
    // Never replace unread data. Merge again on the next tap, resume or storage event.
    if (readable) {
      try {
        if (current.size) localStorage.setItem(key, JSON.stringify([...current]));
        else localStorage.removeItem(key);
        changes.delete(key);
      } catch { /* Keep the choices available in this page. */ }
    }
    return current;
  }
  function restore() {
    const oldKey = key;
    key = 'hidamari.square.v1.stars.' + document.getElementById('player').textContent;
    saved = syncStars(oldKey === key ? saved : null);
    render(document.activeElement);
    showNote();
  }
  document.getElementById('shared-clear').onclick = () => { select('all'); tabs[0].focus(); };
  window.addEventListener('hashchange', () => { incoming(); render(); });
  tabs.forEach(tab => tab.onclick = () => select(tab.dataset.filter));
  document.getElementById('browse').onclick = () => { select('all'); tabs[0].focus(); };
  document.addEventListener('hidamari:player', restore);
  document.addEventListener('hidamari:catalog', () => { scan(); render(); });
  window.addEventListener('storage', e => { if (e.key === null || e.key === key) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) restore(); });
  scan();
  restore();
  bar.hidden = false;
})();
