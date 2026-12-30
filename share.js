(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const dialog = byId('qr-dialog');
  if (top !== self || !dialog?.showModal || document.querySelector('.filters').hidden) return;
  const modes = [...dialog.querySelectorAll('[data-mode]')];
  const open = byId('qr-open'), picker = byId('qr-picker'), choices = byId('qr-choices');
  const save = byId('qr-save'), image = byId('qr-image'), link = byId('qr-link');
  const feedback = byId('qr-feedback'), wait = byId('qr-wait');
  const body = dialog.querySelector('.dialog-body');
  const apps = () => [...document.querySelectorAll('.grid a[data-app]')];
  const idOf = item => item.dataset.app;
  const selected = new Set();
  const limit = 1500;
  let mode = 'games', job = 0, file, shareFile;
  function count() {
    const n = selected.size;
    const long = [...selected].join(',').length + 6 > limit;
    byId('qr-show').disabled = !n || long;
    byId('qr-show').textContent = long ? '選ぶ数を減らしてください' :
      n ? n + '本のQRを表示' : 'アプリを選んでください';
    byId('qr-none').disabled = !n;
  }
  function list() {
    const entries = apps();
    const available = new Set(entries.map(idOf));
    for (const id of selected) if (!available.has(id)) selected.delete(id);
    const prior = choices.scrollTop;
    const focus = document.activeElement?.value;
    const stars = entries.filter(a => a.nextElementSibling?.getAttribute('aria-pressed') === 'true');
    const star = byId('qr-stars');
    star.disabled = !stars.length;
    star.onclick = () => {
      selected.clear();
      stars.forEach(a => selected.add(idOf(a)));
      list();
    };
    choices.replaceChildren(...entries.map(a => {
      const label = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.value = idOf(a);
      check.checked = selected.has(check.value);
      check.onchange = () => {
        if (check.checked) selected.add(check.value);
        else selected.delete(check.value);
        count();
      };
      const name = document.createElement('span');
      name.textContent = a.querySelector('h3').textContent.trim();
      const icon = a.querySelector('.appicon')?.cloneNode(true);
      if (icon) label.append(icon);
      label.append(name, check);
      return label;
    }));
    choices.scrollTop = prior;
    if (focus) [...choices.querySelectorAll('input')].find(c => c.value === focus)?.focus({preventScroll:true});
    count();
  }
  // 四辺に4セルの白い余白を残し、画面でも保存画像でもセルの境を整数にそろえる。
  function draw(make, url, title, names) {
    const code = make(0, 'M');
    code.addData(url, 'Byte');
    code.make();
    const n = code.getModuleCount(), unit = Math.ceil(900 / (n + 8));
    const canvas = document.createElement('canvas'), side = (n + 8) * unit;
    canvas.width = canvas.height = side;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,side,side);
    ctx.fillStyle = '#14293a';
    for (let row=0; row<n; row++) for (let col=0; col<n; col++) {
      if (code.isDark(row,col)) ctx.fillRect((col+4)*unit,(row+4)*unit,unit,unit);
    }
    image.alt = title + 'を開くQRコード';
    image.src = canvas.toDataURL('image/png');
    image.hidden = false;
    const card = document.createElement('canvas');
    card.width = side;
    card.height = side + (names ? 194 : 150);
    const paint = card.getContext('2d');
    paint.fillStyle = '#fff';
    paint.fillRect(0,0,side,card.height);
    paint.drawImage(canvas,0,110);
    paint.textAlign = 'center';
    paint.fillStyle = '#13776d';
    paint.font = '700 34px Maru, sans-serif';
    paint.fillText('ひだまりアプリ広場',side/2,53);
    paint.fillStyle = '#233952';
    paint.font = '700 45px Maru, sans-serif';
    paint.fillText(title,side/2,116,side-64);
    if (names) {
      paint.font = '600 32px Maru, sans-serif';
      paint.fillText(names, side/2, side+160, side-64);
    }
    return new Promise(resolve => card.toBlob(resolve,'image/png'));
  }
  async function show(value, edit = false) {
    const token = ++job;
    mode = value;
    modes.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    picker.hidden = !edit;
    byId('qr-result').hidden = edit;
    body.scrollTop = 0;
    if (edit) { list(); return; }
    const items = apps();
    const picked = items.filter(a => selected.has(idOf(a)));
    const title = mode === 'all' ? '広場全体' : mode === 'games' ? 'ゲーム一覧' :
      picked.length === 1 ? picked[0].querySelector('h3').textContent.trim() : '選んだアプリ ' + picked.length + '本';
    const hash = mode === 'games' ? '#games' : mode === 'pick' ? '#list=' + picked.map(idOf).join(',') : '';
    // 元のURLのクエリ、プレイヤー名、端末内の記録は一切引き継がない。
    link.value = 'https://inup5884-afk.github.io/' + hash;
    const first = picked.slice(0,2).map(el=>el.querySelector('h3').textContent.trim());
    const short = s => Array.from(s).length>13 ? Array.from(s).slice(0,12).join('')+'…' : s;
    const names = mode === 'pick' && picked.length>1 ?
      first.map(short).join('・') + (picked.length>2 ? ' ほか'+(picked.length-2)+'本' : '') : '';
    byId('qr-label').textContent = title;
    byId('qr-titles').textContent = names;
    byId('qr-edit').hidden = mode !== 'pick';
    link.hidden = image.hidden = save.disabled = true;
    file = null;
    feedback.textContent = '';
    wait.textContent = 'QRを準備しています…';
    try {
      const {default:make} = await import('./media/qrcode-generator.js?v=1');
      if (token !== job) return;
      const blob = await draw(make,link.value,title,names);
      if (token !== job) return;
      wait.textContent = '';
      if (!blob) throw new Error();
      const label = mode === 'pick' ? (names || title).replace(/[\\/:*?"<>|\x00-\x1f]/g,'_') : mode;
      file = new File([blob], 'ひだまり広場-' + label + '.png', {type:'image/png'});
      shareFile = !!(navigator.share && navigator.canShare?.({files:[file]}));
      save.querySelector('span').textContent = shareFile ? '保存・共有' : 'QR画像を保存';
      save.disabled = false;
    } catch {
      if (token === job) wait.textContent = image.hidden ?
        'QRを作れませんでした。リンクをコピーして渡せます。' : '画像を長押しして保存できます。';
    }
  }
  save.onclick = async () => {
    if (!file) return;
    const token = job;
    if (shareFile) {
      try { await navigator.share({files:[file]}); return; }
      catch (e) { if (e.name === 'AbortError' || token !== job) return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href),30000);
    feedback.textContent = '保存できないときはQR画像を長押ししてください。';
  };
  byId('qr-copy').onclick = async () => {
    const token = job;
    try {
      await navigator.clipboard.writeText(link.value);
      if (token === job) feedback.textContent = 'リンクをコピーしました。';
    } catch {
      if (token !== job) return;
      link.hidden = false;
      link.focus();
      link.select();
      feedback.textContent = 'リンクを選んでコピーしてください。';
    }
  };
  open.hidden = false;
  open.onclick = () => {
    dialog.showModal();
    selected.clear();
    const received = !byId('shared-list').hidden && location.hash.startsWith('#list=');
    if (received) {
      for (const item of apps()) if (!item.closest('.tile')?.hidden) selected.add(idOf(item));
    }
    if (received) {
      show('pick',!selected.size);
      if (selected.size && !byId('shared-info').hidden)
        feedback.textContent = 'いま表示できる作品だけを渡します。';
    } else show('games');
  };
  byId('qr-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    job++;
    selected.clear();
    choices.replaceChildren();
    link.value = '';
    file = null;
    image.removeAttribute('src');
    open.focus({preventScroll:true});
  });
  modes.forEach(b => b.onclick = () => show(b.dataset.mode,b.dataset.mode==='pick'));
  byId('qr-none').onclick = () => { selected.clear(); list(); };
  byId('qr-show').onclick = () => { show('pick'); byId('qr-edit').focus({preventScroll:true}); };
  byId('qr-edit').onclick = () => { show('pick',true); modes[2].focus({preventScroll:true}); };
  document.addEventListener('hidamari:catalog', () => {
    if (dialog.open && !picker.hidden) list();
  });
})();
