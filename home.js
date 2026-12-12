(() => {
  'use strict';
  if (window.top !== window.self) return;
  const guide = document.getElementById('steps');
  const install = document.getElementById('install');
  const report = document.getElementById('copied');
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!standalone) {
    install.hidden = false;
    install.onclick = () => { report.textContent = ''; guide.showModal(); };
    document.getElementById('exit-steps').onclick = () => guide.close();
    document.getElementById('copy').onclick = async () => {
      const url = location.origin + '/';
      try {
        await navigator.clipboard.writeText(url);
        report.textContent = 'コピーしました。Safariのアドレス欄に貼り付けてください。';
      } catch { report.textContent = url; }
    };
    return;
  }
  // A home-screen web app has no Safari toolbar. Keep a way back to the launcher.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-app]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const page = document.querySelector('.page');
    const wrap = document.createElement('div');
    wrap.className = 'app-view';
    const back = document.createElement('button');
    back.innerHTML = '<svg aria-hidden="true"><use href="#go"/></svg>広場に戻る';
    const frame = document.createElement('iframe');
    frame.title = link.querySelector('h3').textContent;
    frame.allow = 'fullscreen; autoplay';
    frame.src = link.href;
    function close() {
      if (!wrap.isConnected) return;
      // Drop large 3D render targets before another game is opened on a phone.
      try {
        if (['run', 'walk', 'dash'].includes(link.dataset.app)) {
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
      link.focus({preventScroll:true});
      window.scrollTo(0, topY);
    }
    const topY = window.scrollY;
    back.onclick = close;
    frame.onload = () => {
      try { if (frame.contentWindow.location.pathname === '/') close(); }
      catch { /* The back control remains outside the embedded app. */ }
    };
    wrap.append(back,frame);
    page.hidden = true;
    document.body.append(wrap);
    back.focus();
  });
})();
