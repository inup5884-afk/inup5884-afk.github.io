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
  window.openHidamariApp = (link, onClose, trigger = link) => {
    const page = document.querySelector('.page');
    const wrap = document.createElement('div');
    wrap.className = 'app-view';
    const back = document.createElement('button');
    back.innerHTML = '<svg aria-hidden="true"><use href="#go"/></svg>広場に戻る';
    const frame = document.createElement('iframe');
    frame.title = link.querySelector('h3').textContent;
    frame.allow = 'fullscreen; autoplay';
    frame.src = link.href;
    const loading = document.createElement('div');
    loading.className = 'app-loading';
    loading.setAttribute('role','status');
    loading.append(link.querySelector('.appicon').cloneNode(true), frame.title + ' を読み込んでいます…');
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
    window.addEventListener('popstate', pop);
    back.onclick = leave;
    frame.onload = () => {
      loading.remove();
      try { if (frame.contentWindow.location.pathname === '/') leave(); }
      catch { /* The back control remains outside the embedded app. */ }
    };
    wrap.append(back,frame,loading);
    page.hidden = true;
    document.body.append(wrap);
    back.focus();
  };
})();
