(() => {
  'use strict';
  if (window.top !== window.self) return;
  const bar = document.querySelector('.filters');
  const tabs = [...bar.querySelectorAll('button')];
  const empty = document.getElementById('empty');
  const note = document.querySelector('.star-note');
  const announce = document.getElementById('star-status');
  const temporary = new Map();
  let filter = 'all', key, saved;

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
      // Apply the visible button's intended action to the latest set. Another
      // tab may have changed other stars before its storage event is delivered.
      saved = readStars(saved);
      if (remove) saved.delete(id);
      else saved.add(id);
      store();
      render(star);
      announce.textContent = title + (remove ? 'をお気に入りから外しました' : 'をお気に入りに追加しました');
    });
    link.replaceWith(card);
    card.append(link, star);
    return {card, star, id};
  }

  function render(anchor) {
    // Safari may leave focus on a previous control when a star is tapped.
    const tile = filter === 'stars' && anchor?.closest('.tile:not([hidden])');
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.filter === filter));
    let total = 0;
    for (const {section, items, count} of groups) {
      const visible = [];
      for (const {card, star, id} of items) {
        const isSaved = saved.has(id);
        star.setAttribute('aria-pressed', String(isSaved));
        card.hidden = filter === 'stars' && !isSaved;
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
    empty.hidden = total > 0;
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
    filter = value;
    render();
    // The sticky controls stay on screen even when the first row is far above it.
    if (pinned) {
      const first = document.querySelector('section:not([hidden])') || empty;
      window.scrollBy(0, first.getBoundingClientRect().top - bounds.bottom - 6);
    }
  }
  function showNote() {
    const failed = temporary.has(key);
    note.hidden = false;
    note.classList.toggle('warning', failed);
    note.lastChild.textContent = failed ? '保存できないため、今回だけのお気に入りです。' :
      'お気に入りはこのブラウザにプレイヤー別で保存します。';
  }
  function store() {
    try {
      if (saved.size) localStorage.setItem(key, JSON.stringify([...saved]));
      else localStorage.removeItem(key);
      temporary.delete(key);
    } catch { temporary.set(key, saved); }
    showNote();
  }
  function readStars(previous) {
    if (temporary.has(key)) return temporary.get(key);
    let list;
    try { list = JSON.parse(localStorage.getItem(key)); }
    catch { return previous || new Set(); }
    return new Set(Array.isArray(list) ? list : []);
  }
  function restore() {
    const oldKey = key;
    key = 'hidamari.square.v1.stars.' + document.getElementById('player').textContent;
    saved = readStars(oldKey === key ? saved : null);
    render(document.activeElement);
    showNote();
  }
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
