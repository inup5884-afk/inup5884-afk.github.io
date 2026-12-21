(() => {
  'use strict';
  if (window.top !== window.self) return;
  const url = 'https://script.google.com/macros/s/AKfycbwA1rxkEfixD_0AF4Hcv1NITmfIL-JByDQDl9HgH-Nev4wwdBGZXPezLQRmgC_WQ-5c/exec';
  const $ = id => document.getElementById('chat' + (id ? '-' + id : ''));
  const dialog = $(''), open = $('open'), form = $('form'), stream = $('stream');
  const style = getComputedStyle(dialog);
  if (!dialog.showModal || !style.getPropertyValue('--chat-ready') || !style.getPropertyValue('--ink')) return;
  const kinds = {bug:'バグ報告',wish:'こうしてほしい',other:'その他'};
  const prompts = {
    bug:'どこで、何をしたときに、どうなった？',
    wish:'どんな機能や遊び方がほしい？',
    other:'気づいたことや感想を教えてね。'
  };
  const dates = new Intl.DateTimeFormat('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const own = new Map(), drafts = new Map();
  const keyName = id => 'hidamari.chat.delete.v1.' + id;
  const find = id => rows.find(row => row.id === id);
  const apps = () => new Map([['square','広場全体'], ...Array.from(document.querySelectorAll('.grid a[data-app]'),
    a => [a.dataset.app,a.querySelector('h3').textContent])]);
  const visible = () => dialog.open && !document.hidden && form.hidden;
  let rows = [], loaded = false, writing = false, parent = 0, removing = 0;
  let generation = 0, timer, refresh, previous = '', retry = null;

  function node(tag, text, cls) {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function info(text, error = false) {
    $('info').classList.toggle('warn',error);
    $('info').textContent = text;
  }
  function deletionKey(id) {
    if (own.has(id)) return own.get(id);
    try { return localStorage.getItem(keyName(id)); } catch { return null; }
  }
  function remember(id,key) {
    if (key) own.set(id,key);
    else own.delete(id);
    try {
      if (key) localStorage.setItem(keyName(id),key);
      else localStorage.removeItem(keyName(id));
      return true;
    } catch { return false; }
  }
  function summary(m) {
    const chars = Array.from(m.text.replace(/\s+/g,' '));
    return (m.name || '匿名') + '「' + chars.slice(0,48).join('') + (chars.length > 48 ? '…' : '') + '」';
  }
  function item(m, labels) {
    const mine = !!deletionKey(m.id);
    const li = node('li',undefined,mine ? 'mine' : '');
    li.dataset.post = m.id;
    const by = node('div',undefined,'chat-by');
    const time = node('time',dates.format(m.at));
    time.dateTime = new Date(m.at).toISOString();
    by.append(node('strong',m.name || '匿名'));
    if (mine) by.append(node('small','自分'));
    by.append(time);
    const meta = node('div',undefined,'chat-meta');
    meta.append(node('span',kinds[m.kind],'chat-tag ' + m.kind),node('span',labels.get(m.app) || '掲載終了のアプリ'));
    li.append(by,meta);
    if (m.parent) {
      const source = find(m.parent);
      li.append(node('p',source ? '返信先　' + summary(source) : '返信先の投稿はありません','chat-quote'));
    }
    const tools = node('div',undefined,'chat-links');
    tools.append(node('span','No.' + m.id));
    function action(text, cls, fn) {
      const b = node('button',text,cls);
      b.type = 'button';
      b.setAttribute('aria-label','投稿 ' + m.id + (cls === 'chat-remove' ? ' を' : ' に') + text);
      b.onclick = () => {if (!writing && !removing) fn();};
      tools.append(b);
      return b;
    }
    if (mine) action('削除','chat-remove',() => confirmRemoval(m.id));
    const reply = action('返信','chat-reply',() => compose(m.id));
    const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use = document.createElementNS(icon.namespaceURI,'use');
    icon.setAttribute('aria-hidden','true');
    use.setAttribute('href','#reply');
    icon.append(use);
    reply.prepend(icon);
    li.append(node('p',m.text,'chat-body'),tools);
    return li;
  }
  function bottom() {
    stream.scrollTop = stream.scrollHeight;
    $('newer').hidden = true;
  }
  function render(list, forceBottom = false) {
    const labels = apps();
    const serial = JSON.stringify([list,[...labels]]);
    const follow = forceBottom || !loaded || stream.scrollHeight - stream.clientHeight - stream.scrollTop < 45;
    loaded = true;
    if (serial === previous) {
      if (forceBottom) bottom();
      return;
    }
    const latest = rows.at(-1)?.id || 0;
    const posts = $('posts');
    const active = posts.contains(document.activeElement) ? document.activeElement : null;
    const top = stream.getBoundingClientRect().top;
    const anchor = Array.from(posts.children).find(el => el.getBoundingClientRect().bottom > top);
    const oldY = anchor?.getBoundingClientRect().top;
    previous = serial;
    rows = list;
    $('blank').hidden = rows.length > 0;
    $('greeting').textContent = 'まだ投稿はありません';
    $('hint').textContent = 'バグや「こうしてほしい」を気軽に書いてね。名前は空欄でも大丈夫。';
    posts.replaceChildren(...rows.map(m => item(m,labels)));
    if (active) {
      const id = active.closest('li').dataset.post;
      const target = posts.querySelector('[data-post="' + id + '"] .' + active.className);
      (target || stream).focus({preventScroll:true});
    }
    if (follow && (!active || forceBottom)) bottom();
    else {
      const same = anchor && posts.querySelector('[data-post="' + anchor.dataset.post + '"]');
      if (same) stream.scrollTop += same.getBoundingClientRect().top - oldY;
      if (rows.at(-1)?.id > latest) $('newer').hidden = false;
    }
  }
  async function request(data, controller) {
    const timeout = setTimeout(() => controller.abort(),18000);
    try {
      const response = await fetch(url,{
        credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal,
        ...(data ? {method:'POST',body:JSON.stringify(data)} : {})
      });
      if (!response.ok) throw Error('network');
      const reply = await response.json();
      if (reply?.error) throw Error(reply.error);
      if (!reply?.ok || !Array.isArray(reply.messages) || reply.messages.length > 150 ||
          !reply.messages.every(m => m && Number.isSafeInteger(m.id) && m.id > 0 && Number.isSafeInteger(m.parent) &&
            Number.isFinite(new Date(m.at).getTime()) && typeof m.text === 'string' && typeof m.name === 'string' &&
            Object.hasOwn(kinds,m.kind) && typeof m.app === 'string')) throw Error('network');
      return reply;
    } finally {clearTimeout(timeout);}
  }
  function stop() {
    clearTimeout(timer);
    generation++;
    refresh?.abort();
    refresh = null;
    $('refresh').removeAttribute('aria-busy');
  }
  function schedule() {
    clearTimeout(timer);
    if (visible() && !writing && !removing) timer = setTimeout(() => load(false),45000);
  }
  async function load(manual) {
    if (!visible() || writing || removing || refresh) return;
    const turn = ++generation;
    refresh = new AbortController();
    $('refresh').setAttribute('aria-busy','true');
    if (manual && loaded) info('更新中…');
    try {
      const reply = await request(null,refresh);
      if (turn !== generation) return;
      render(reply.messages);
      info(manual ? '最新の投稿を確認しました' : '');
    } catch {
      if (turn !== generation) return;
      if (!loaded) {
        $('greeting').textContent = '投稿を読み込めませんでした';
        $('hint').textContent = '接続を確認して、右上の再読み込みを押してね。';
      }
      info('通信できません。右上のボタンで再読み込みできます。',true);
    } finally {
      if (turn === generation) {
        refresh = null;
        $('refresh').removeAttribute('aria-busy');
        schedule();
      }
    }
  }
  function updateForm() {
    $('count').textContent = $('text').value.length + ' / 300';
    $('text').placeholder = parent ? '返信を書いてね。' : prompts[form.elements.kind.value];
    $('submit').textContent = writing ? '送信中…' :
      ($('alias').value.trim() ? '名前を付けて' : '匿名で') + (parent ? '返信' : '投稿');
  }
  function saveDraft() {
    if (form.hidden) return;
    drafts.set(parent,{text:$('text').value,name:$('alias').value,kind:form.elements.kind.value,app:$('app').value});
  }
  function compose(id = 0) {
    stop();
    parent = id;
    const draft = drafts.get(id);
    $('text').value = draft?.text || '';
    $('alias').value = draft?.name || '';
    $('error').textContent = '';
    $('app').replaceChildren(...Array.from(apps(),([key,label]) => new Option(label,key)));
    $('app').value = draft?.app || 'square';
    if (!$('app').value) $('app').value = 'square';
    form.elements.kind.value = draft?.kind || 'bug';
    $('topic').hidden = !!id;
    $('to').hidden = !id;
    $('to').textContent = id ? '返信先　' + summary(find(id)) : '';
    $('title').textContent = id ? '返信を書く' : 'ご意見を書く';
    $('read').hidden = $('refresh').hidden = true;
    form.hidden = false;
    updateForm();
    form.scrollTop = 0;
    (id ? $('text') : $('back')).focus({preventScroll:true});
    fit();
  }
  function showList() {
    form.hidden = true;
    $('read').hidden = $('refresh').hidden = false;
    $('title').textContent = 'ご意見チャット';
    fit();
  }
  function confirmRemoval(id) {
    stop();
    removing = id;
    $('actions').hidden = !!id;
    $('delete').hidden = !id;
    $('question').textContent = id ? '投稿 No.' + id + ' を全員の画面から削除しますか？' : '';
    if (id) {
      info('');
      $('keep').focus();
    } else schedule();
  }
  function busy(value) {
    writing = value;
    for (const el of [...form.elements,$('confirm'),$('keep'),$('refresh'),$('write')]) el.disabled = value;
    updateForm();
  }
  const issues = {
    wait:'投稿が集中しています。少し待ってからもう一度お試しください。',
    invalid:'本文は300文字・12行以内で入力してください。',
    missing:'返信先の投稿が見つかりません。一覧を更新してください。',
    duplicate:'同じ投稿があります。一覧で確認してください。',
    owner:'このブラウザから削除できません。'
  };
  async function send(data) {
    stop();
    busy(true);
    const post = data.op === 'post';
    if (post) $('error').textContent = '';
    else info('削除中…');
    try {
      const result = await request(data,new AbortController());
      if (post && !result.messages.some(m => m.id === result.id)) throw Error('network');
      const saved = post ? remember(result.id,data.key) : remember(data.id,null);
      if (post) {
        drafts.delete(parent);
        form.reset();
        retry = null;
        showList();
      } else confirmRemoval(0);
      info(post ? (saved ? '投稿しました' : '投稿しました。削除できるのはこのページを閉じるまでです。') : '削除しました');
      render(result.messages,post);
      if (dialog.open) stream.focus({preventScroll:true});
    } catch (e) {
      const error = issues[e.message] || '送信結果を確認できません。内容はそのままで、もう一度お試しください。';
      if (post) $('error').textContent = error;
      else info(error,true);
    } finally {
      busy(false);
      if (!form.hidden && $('error').textContent) $('error').scrollIntoView({block:'nearest'});
      schedule();
    }
  }
  form.onsubmit = event => {
    event.preventDefault();
    if (writing) return;
    const text = $('text').value.trim(), name = $('alias').value.trim();
    if (!text || text.split('\n').length > 12) {
      $('error').textContent = !text ? 'メッセージを入力してね。' : issues.invalid;
      $('text').focus();
      return;
    }
    const message = {v:1,op:'post',parent,text,name,app:$('app').value,kind:form.elements.kind.value};
    const body = JSON.stringify(message);
    if (retry?.body !== body) {
      const key = Array.from(crypto.getRandomValues(new Uint8Array(24)),n => n.toString(16).padStart(2,'0')).join('');
      retry = {body,key};
    }
    send({...message,key:retry.key});
  };
  form.oninput = () => { $('error').textContent = ''; updateForm(); };
  // Finishing a name with the iPhone keyboard must not publish the message.
  $('alias').onkeydown = event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      $('alias').blur();
    }
  };
  $('confirm').onclick = () => {
    if (!writing && removing) send({v:1,op:'remove',id:removing,key:deletionKey(removing)});
  };
  $('keep').onclick = () => {confirmRemoval(0);stream.focus({preventScroll:true});};
  $('write').onclick = () => compose();
  $('back').onclick = () => {
    saveDraft();
    showList();
    const button = $('posts').querySelector('[data-post="' + parent + '"] .chat-reply');
    (button || $('write')).focus({preventScroll:true});
    load(false);
  };
  $('newer').onclick = bottom;
  stream.onscroll = () => {
    if (stream.scrollHeight - stream.clientHeight - stream.scrollTop < 40) $('newer').hidden = true;
  };
  $('refresh').onclick = () => load(true);
  $('close').onclick = () => dialog.close();
  open.onclick = () => {
    dialog.showModal();
    if (!writing) {
      showList();
      confirmRemoval(0);
      bottom();
      load(false);
    }
  };
  dialog.onclose = () => {
    stop();
    saveDraft();
    open.focus({preventScroll:true});
  };
  function fit() {
    const v = window.visualViewport;
    const small = !!v && !form.hidden && v.height < innerHeight - 90 && v.scale <= 1.05;
    dialog.classList.toggle('keyboard',small);
    if (!small) return;
    dialog.style.setProperty('--chat-y',v.offsetTop + 5 + 'px');
    dialog.style.setProperty('--chat-h',Math.max(100,v.height-10) + 'px');
    const field = document.activeElement;
    if (form.contains(field)) field.scrollIntoView({block:'nearest'});
  }
  window.visualViewport?.addEventListener('resize',() => {if (dialog.open) fit();});
  window.addEventListener('online',() => load(false));
  document.addEventListener('visibilitychange',() => document.hidden ? stop() : load(false));
  open.hidden = false;
})();
