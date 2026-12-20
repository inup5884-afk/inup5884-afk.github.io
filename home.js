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
    install.hidden = false;
    install.onclick = () => {
      if (menu.getAttribute('aria-expanded') === 'true') menu.focus();
      report.textContent = '';
      guide.showModal();
    };
    document.getElementById('exit-steps').onclick = () => guide.close();
    document.getElementById('copy').onclick = async () => {
      const url = location.origin + '/';
      try {
        await navigator.clipboard.writeText(url);
        report.textContent = 'コピーしました。Safariのアドレス欄に貼り付けてください。';
      } catch { report.textContent = url; }
    };
  }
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
    const name = document.createElement('strong');
    name.textContent = title;
    const message = document.createElement('p');
    message.setAttribute('role','status');
    const retry = document.createElement('button');
    retry.className = 'app-retry';
    retry.innerHTML = '<svg aria-hidden="true"><use href="#refresh"/></svg>再読み込み';
    loading.append(link.querySelector('.appicon').cloneNode(true),name,message);
    let frame, timer;
    const topY = window.scrollY;
    const list = trigger.closest('#history');
    const listY = list?.scrollTop;
    const marker = Date.now();
    let pushed = false;
    try {
      history.pushState({hidamariApp:marker}, '');
      pushed = true;
    } catch { /* The back button works even without session history. */ }
    function close() {
      if (!wrap.isConnected) return;
      clearTimeout(timer);
      window.removeEventListener('popstate', pop);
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
      const previous = trigger.isConnected ? trigger :
        list?.querySelector('[data-open-app="' + CSS.escape(link.dataset.app) + '"]') ||
        document.querySelector('#updates summary');
      if (list) list.scrollTop = listY;
      previous.focus({preventScroll:true});
      window.scrollTo(0, topY);
    }
    function pop() {
      if (history.state?.hidamariApp !== marker) close();
    }
    function leave() {
      close();
      if (pushed && history.state?.hidamariApp === marker) history.back();
    }
    function offerRetry(reason) {
      clearTimeout(timer);
      message.textContent = reason;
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
        offerRetry('アプリを開けませんでした。少し待ってから、もう一度お試しください。');
        return;
      }
      if (document.activeElement === retry) back.focus();
      loading.remove();
      frame.inert = false;
      // A browser error page and a cross-origin redirect can both be opaque.
      // Keep that content visible and offer a retry beside the back button.
      if (!doc || (!status && /^(?:[45]\d\d\b.*|(?:Service (?:Temporarily )?)?Unavailable|Bad Gateway|Gateway Timeout|Internal Server Error|Not Found)$/i.test(doc.title.trim()))) {
        bar.append(retry);
      } else {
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
