(() => {
  'use strict';
  if (window.top !== window.self) return;
  const guide = document.getElementById('steps');
  const install = document.getElementById('install');
  const report = document.getElementById('copied');
  const menu = document.getElementById('menu');
  const options = menu.parentElement;
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;
  menu.onclick = () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => { if (!menu.contains(event.target)) closeMenu(); });
  document.addEventListener('focusin', event => { if (!options.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!standalone) {
    const body = guide.querySelector('.dialog-body');
    const opener = () => menu.offsetWidth ? menu : install;
    let attempt = 0;
    install.hidden = false;
    install.onclick = () => {
      opener().focus({preventScroll:true});
      attempt++;
      report.textContent = '';
      guide.showModal();
      body.scrollTop = 0;
    };
    guide.addEventListener('close', () => {
      // Rotation can hide the button that originally opened the dialog.
      const active = document.activeElement;
      if (!guide.open && (active === document.body || guide.contains(active))) opener().focus({preventScroll:true});
    });
    document.getElementById('exit-steps').onclick = () => guide.close();
    document.getElementById('copy').onclick = async () => {
      const url = location.origin + '/';
      const id = ++attempt;
      let copied = false;
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch { /* Offer a selectable URL when clipboard access is unavailable. */ }
      if (id !== attempt || !guide.open) return;
      if (copied) {
        report.textContent = 'コピーしました。Safariのアドレス欄に貼り付けてください。';
      } else {
        const address = document.createElement('span');
        address.textContent = url;
        report.replaceChildren('自動でコピーできませんでした。下のURLを選んでコピーしてください。', address);
      }
      if (report.getBoundingClientRect().bottom > body.getBoundingClientRect().bottom) body.scrollTop = body.scrollHeight;
    };
  }
  // A catalog refresh can replace a card or move a release while it has
  // focus, including while the launcher is hidden underneath a running app.
  window.rememberHidamariPosition = (trigger, focus = true) => {
    const list = trigger.closest('#history');
    const star = trigger.matches('.favorite');
    const id = star ? trigger.closest('.tile').querySelector('a').dataset.app :
      trigger.dataset.openApp || trigger.dataset.app;
    const selector = list ? '[data-open-app="' + CSS.escape(id) + '"]' :
      '.grid a[data-app="' + CSS.escape(id) + '"]';
    const topY = window.scrollY;
    const width = window.innerWidth;
    const listY = list?.scrollTop;
    const rect = trigger.getBoundingClientRect();
    const bounds = list?.getBoundingClientRect();
    const visible = rect.bottom > Math.max(bounds?.top || 0, 0) &&
      rect.top < Math.min(bounds?.bottom ?? innerHeight, innerHeight);
    return () => {
      const link = document.querySelector(selector);
      const next = star ? link?.closest('.tile')?.querySelector('.favorite') : link;
      if (!next?.getClientRects().length) {
        window.scrollTo(0,topY);
        if (!focus) return;
        const fallback = list ? document.querySelector('#updates summary') :
          document.querySelector('#empty:not([hidden]) #browse') || document.querySelector('.filters [aria-pressed=true]');
        fallback?.focus();
        return;
      }
      if (focus) next.focus({preventScroll:true});
      if (list) list.scrollTop = listY;
      if (list || !visible) window.scrollTo(0,topY);
      if (!visible) return;
      if (focus && (innerWidth !== width || rect.top >= innerHeight)) {
        next.scrollIntoView({block:'center'});
        return;
      }
      const shift = next.getBoundingClientRect().top - rect.top;
      if (list) list.scrollTop += shift;
      else window.scrollBy(0,shift);
    };
  };
  // Keep the launcher alive while the app is visible, including in Safari.
  window.openHidamariApp = (link, onClose, trigger = link, onReady = () => {}) => {
    const page = document.querySelector('.page');
    const wrap = document.createElement('div');
    wrap.className = 'app-view';
    const bar = document.createElement('div');
    bar.className = 'app-bar';
    const back = document.createElement('button');
    back.innerHTML = '<svg aria-hidden="true"><use href="#go"/></svg>広場に戻る';
    bar.append(back);
    const title = link.querySelector('h3').textContent;
    const loading = document.createElement('div');
    loading.className = 'app-loading';
    const heading = document.createElement('div');
    heading.className = 'loading-head';
    const name = document.createElement('strong');
    name.id = 'loading-title';
    name.textContent = title;
    loading.setAttribute('role','group');
    loading.setAttribute('aria-labelledby',name.id);
    const message = document.createElement('p');
    message.id = 'loading-message';
    message.setAttribute('role','status');
    const retry = document.createElement('button');
    retry.className = 'app-retry';
    retry.innerHTML = '<svg aria-hidden="true"><use href="#refresh"/></svg>再読み込み';
    heading.append(link.querySelector('.appicon').cloneNode(true),name);
    loading.append(heading,message);
    let frame, timer;
    const restore = window.rememberHidamariPosition(trigger);
    const marker = Date.now();
    const nav = window.navigation;
    const here = nav?.currentEntry;
    // Forward or reload can leave us on the previous launch's history entry.
    const prior = here && Number.isSafeInteger(history.state?.hidamariApp)
      ? nav.entries()[here.index - 1] : null;
    const reuse = prior?.sameDocument && prior.url === location.href;
    const origin = reuse ? prior : here;
    let pushed = false;
    try {
      if (reuse) history.replaceState({hidamariApp:marker}, '');
      else history.pushState({hidamariApp:marker}, '');
      pushed = true;
    } catch { /* The back button works even without session history. */ }
    function close() {
      if (!wrap.isConnected) return;
      clearTimeout(timer);
      onClose();
      // Drop large 3D render targets before another game is opened on a phone.
      try {
        if (['run', 'walk', 'dash', 'night'].includes(link.dataset.app)) {
          for (const canvas of frame.contentDocument.querySelectorAll('canvas')) {
            const gl = canvas.getContext('webgl2');
            gl?.getExtension('WEBGL_lose_context')?.loseContext();
          }
        }
      } catch { /* The frame can already have navigated away. */ }
      frame.onload = null;
      frame.src = 'about:blank';
      wrap.remove();
      page.hidden = false;
      restore();
      document.dispatchEvent(new CustomEvent('hidamari:app-closed',{detail:link.dataset.app}));
    }
    function unlisten() {
      window.removeEventListener('popstate', pop);
    }
    function pop() {
      if (history.state?.hidamariApp === marker) return;
      unlisten();
      close();
      // Browsers can apply an old numeric scroll offset after popstate.
      // Re-align the same card once the browser has restored its history entry.
      const active = document.activeElement;
      requestAnimationFrame(() => {
        if (!page.hidden && active === document.activeElement) restore();
      });
    }
    function leave() {
      close();
      if (!pushed || history.state?.hidamariApp !== marker) return unlisten();
      // Child navigations share history with the launcher. Target the launcher's
      // own entry instead of guessing how many pages the iframe has added.
      if (origin?.sameDocument && origin.url === location.href && origin.index >= 0 &&
          origin.index < nav.currentEntry.index && nav.traverseTo) {
        const trip = nav.traverseTo(origin.key);
        Promise.all([trip.committed, trip.finished]).catch(unlisten);
      } else {
        history.back();
        // Older browsers may consume a child entry without a parent popstate.
        setTimeout(unlisten, 1000);
      }
    }
    function offerRetry(reason) {
      clearTimeout(timer);
      message.textContent = reason;
      retry.setAttribute('aria-describedby',message.id);
      loading.append(retry);
    }
    function loaded() {
      if (this !== frame || !wrap.isConnected) return;
      const doc = frame.contentDocument;
      if (doc?.URL === 'about:blank') return;
      if (doc?.location.pathname === '/') return leave();
      if (!loading.isConnected) return;
      clearTimeout(timer);
      // WebKit does not always expose a navigation status. Recognize the Pages
      // error title without fetching a second copy of a potentially large game.
      const status = doc?.defaultView?.performance.getEntriesByType('navigation')[0]?.responseStatus;
      if (status >= 400 || /^(Page|Site) not found\s*·\s*GitHub Pages$/i.test(doc?.title || '')) {
        offerRetry('アプリを開けませんでした。少し待ってからお試しください。');
        return;
      }
      if (document.activeElement === retry) back.focus();
      loading.remove();
      frame.inert = false;
      // A browser error page and a cross-origin redirect can both be opaque.
      // Keep that content visible and offer a retry beside the back button.
      if (!doc || (!status && /^(?:[45]\d\d\b.*|(?:Service (?:Temporarily )?)?Unavailable|Bad Gateway|Gateway Timeout|Internal Server Error|Not Found)$/i.test(doc.title.trim()))) {
        retry.removeAttribute('aria-describedby');
        bar.append(retry);
      } else {
        // ねこ散歩の入力待ちを開始。ユーザーが別の場所へ移っていたら奪わない。
        if(link.dataset.app==="walk"){
          if(document.activeElement===back && !document.hidden)frame.focus({preventScroll:true});
          const version=doc.title.match(/^港町のねこ散歩 v(\d+\.\d+\.\d+)$/)?.[1];
          if(version)document.dispatchEvent(new CustomEvent("hidamari:walk-version",{detail:version}));
        }
        onReady();
      }
    }
    function start() {
      clearTimeout(timer);
      retry.remove();
      if (frame) {
        frame.onload = null;
        frame.remove();
      }
      message.textContent = '読み込んでいます…';
      frame = document.createElement('iframe');
      frame.title = title;
      frame.allow = 'fullscreen; autoplay';
      frame.inert = true;
      frame.onload = loaded;
      frame.src = link.href;
      timer = setTimeout(() => offerRetry(navigator.onLine
        ? '読み込みに時間がかかっています。このまま待つか、再読み込みできます。'
        : '通信が切れています。接続を確認して、再読み込みしてください。'),
        navigator.onLine ? 10000 : 1000);
      wrap.append(loading);
      loading.scrollTop = 0;
      wrap.insertBefore(frame, loading);
      back.focus();
    }
    window.addEventListener('popstate', pop);
    back.onclick = leave;
    // Retry only the embedded document, keeping one history entry and play ID.
    retry.onclick = start;
    wrap.append(bar);
    page.hidden = true;
    document.body.append(wrap);
    start();
  };
})();
