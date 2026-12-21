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
  const own = new Map(), drafts = new Map(), retries = new Map();
  const draftKey = 'hidamari.chat.drafts.v1';
  const keyName = id => 'hidamari.chat.delete.v1.' + id;
  const find = id => rows.find(row => row.id === id);
  function apps() {
    const labels = new Map([['square','広場全体']]);
    icons.clear();
    icons.set('square',document.querySelector('header .brand'));
    for (const card of document.querySelectorAll('.grid a[data-app]')) {
      labels.set(card.dataset.app,card.querySelector('h3').textContent);
      icons.set(card.dataset.app,card.querySelector('.appicon'));
    }
    return labels;
  }
  const icons = new Map();
  function icon(key) {
    const el = icons.get(key)?.cloneNode(true) || node('span');
    el.setAttribute('aria-hidden','true');
    return el;
  }
  const visible = () => dialog.open && !document.hidden && form.hidden;
  let rows = [], loaded = false, writing = false, parent = 0, removing = 0;
  let generation = 0, timer, refresh, previous = '', optionsKey = '';
  let jumpBack = 0, highlighted = 0, unread = 0, lastShown = 0;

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
    meta.append(icon(m.app),node('span',labels.get(m.app) || '掲載終了のアプリ'),
      node('span',kinds[m.kind],'chat-tag ' + m.kind));
    li.append(by,meta);
    if (m.parent) {
      const source = find(m.parent);
      const quote = node(source ? 'button' : 'p',source ? '↖ No.' + source.id + '　' + summary(source) : '返信先の投稿はありません','chat-quote');
      if (source) {
        quote.type = 'button';
        quote.title = '元の投稿を読む';
        quote.onclick = () => {if (!removing && !writing) jump(source.id,m.id);};
      }
      li.append(quote);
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
    const reply = action(drafts.has(m.id) ? '返信の続き' : '返信','chat-reply',() => compose(m.id));
    const arrow = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use = document.createElementNS(arrow.namespaceURI,'use');
    arrow.setAttribute('aria-hidden','true');
    use.setAttribute('href','#reply');
    arrow.append(use);
    reply.prepend(arrow);
    li.append(node('p',m.text,'chat-body'),tools);
    return li;
  }
  const entry = id => $('posts').querySelector('[data-post="' + id + '"]');
  const atBottom = () => stream.scrollHeight - stream.clientHeight - stream.scrollTop < 45;
  function navigation() {
    if (atBottom()) unread = 0;
    const button = $('newer');
    button.hidden = !jumpBack && !unread && stream.scrollHeight - stream.clientHeight - stream.scrollTop < 140;
    $('scope').hidden = !button.hidden;
    const text = jumpBack ? '返信に戻る ↓' : unread ? '新着 ' + unread + '件 ↓' : '最新へ ↓';
    if (button.textContent !== text) button.textContent = text;
  }
  function highlight(id) {
    entry(highlighted)?.classList.remove('chat-target');
    highlighted = id;
    entry(id)?.classList.add('chat-target');
  }
  function jump(id,back = 0) {
    const target = entry(id);
    if (!target) return bottom();
    jumpBack = back;
    highlight(id);
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    const box = target.getBoundingClientRect();
    stream.scrollTop += box.top - stream.getBoundingClientRect().top - Math.max(10,(stream.clientHeight-box.height)/2);
    navigation();
  }
  function bottom() {
    jumpBack = unread = 0;
    highlight(0);
    stream.scrollTop = stream.scrollHeight;
    navigation();
  }
  function updateOptions(labels) {
    const choices = new Map([['','全アプリ'],...labels]);
    for (const m of rows) if (!choices.has(m.app)) choices.set(m.app,'掲載終了のアプリ');
    const next = JSON.stringify([...choices]);
    if (optionsKey === next) return;
    optionsKey = next;
    const select = $('which'), current = select.value;
    select.replaceChildren(...Array.from(choices,([key,title]) => new Option(title,key)));
    if (choices.has(current)) select.value = current;
  }
  function render(list, forceBottom = false) {
    const labels = apps();
    const serial = JSON.stringify([list,[...labels],$('which').value,$('what').value,[...drafts.keys()]]);
    const follow = forceBottom || !loaded || (!jumpBack && atBottom());
    loaded = true;
    if (serial === previous) {
      if (forceBottom) bottom();
      return;
    }
    const latest = lastShown;
    const posts = $('posts');
    const active = posts.contains(document.activeElement) ? document.activeElement : null;
    const top = stream.getBoundingClientRect().top;
    const anchor = Array.from(posts.children).find(el => el.getBoundingClientRect().bottom > top);
    const oldY = anchor?.getBoundingClientRect().top - top;
    previous = serial;
    rows = list;
    updateOptions(labels);
    const app = $('which').value, kind = $('what').value;
    const filtered = !!(app || kind);
    const shown = rows.filter(m => (!app || m.app === app) && (!kind || m.kind === kind));
    lastShown = shown.at(-1)?.id || 0;
    $('filters').hidden = !rows.length && !filtered;
    $('clear').hidden = !filtered;
    $('scope').textContent = filtered ? '全員に公開・' + shown.length + '件' : '全員に公開・最新150件';
    $('blank').hidden = shown.length > 0;
    $('start').hidden = filtered || !!rows.length || drafts.has(0);
    $('greeting').textContent = filtered ? '該当する投稿はありません' : 'どんなことに気づいた？';
    $('hint').textContent = filtered ? '「解除」でほかの投稿も読めます。' : 'まだ投稿はありません。\n名前を入れずに投稿できます。';
    posts.replaceChildren(...shown.map(m => item(m,labels)));
    if (jumpBack && (!entry(jumpBack) || !entry(highlighted))) jumpBack = 0;
    if (highlighted) highlight(highlighted);
    if (active) {
      const id = active.closest('li').dataset.post;
      const target = active.matches('li') ? entry(id) : entry(id)?.querySelector('.' + active.classList[0]);
      if (target?.matches('li')) target.tabIndex = -1;
      (target || stream).focus({preventScroll:true});
    }
    if (follow && (!active || forceBottom)) bottom();
    else {
      const same = anchor && entry(anchor.dataset.post);
      if (same) stream.scrollTop += same.getBoundingClientRect().top - stream.getBoundingClientRect().top - oldY;
      unread += shown.filter(m => m.id > latest).length;
      navigation();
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
    const text = $('text').value;
    const lines = text.trim().split('\n').length;
    $('count').textContent = (lines >= 10 ? lines + ' / 12行　' : '') + text.length + ' / 300';
    $('count').classList.toggle('warn',lines > 12 || text.length >= 280);
    $('discard').hidden = !text && !$('alias').value;
    $('text').placeholder = parent ? '返信を書いてね。' : prompts[form.elements.kind.value];
    $('submit').textContent = writing ? '送信中…' :
      ($('alias').value.trim() ? '名前を付けて' : '匿名で') + (parent ? '返信' : '投稿');
  }
  // Only message text and topic survive a reload in this tab. No player identity.
  function restoreDrafts() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey) || '[]');
      if (!Array.isArray(saved)) return;
      for (const d of saved) {
        if (!d || !Number.isSafeInteger(d.id) || d.id < 0 || typeof d.text !== 'string' ||
            !d.text.trim() || d.text.length > 300 || !Object.hasOwn(kinds,d.kind) ||
            typeof d.app !== 'string' || !Number.isFinite(d.at) || Date.now()-d.at > 86400000) continue;
        drafts.set(d.id,{text:d.text,kind:d.kind,app:d.app,at:d.at});
      }
    } catch { /* Drafts can stay in memory when storage isn't available. */ }
  }
  function syncDrafts() {
    $('write').querySelector('span').textContent = drafts.has(0) ? '下書きの続き' : '書き込む';
    try {
      const list = Array.from(drafts,([id,{text,kind,app,at}]) => ({id,text,kind,app,at}));
      if (list.length) sessionStorage.setItem(draftKey,JSON.stringify(list));
      else sessionStorage.removeItem(draftKey);
      return true;
    } catch { return false; }
  }
  function saveDraft() {
    if (form.hidden || writing) return;
    const text = $('text').value;
    if (text.trim()) {
      drafts.set(parent,{text,name:$('alias').value,kind:form.elements.kind.value,app:$('app').value,at:Date.now()});
    } else drafts.delete(parent);
    const saved = syncDrafts();
    $('draft-note').hidden = !drafts.has(parent);
    $('draft-note').textContent = saved ? '本文をこのタブに下書き保存しました' : 'この画面を再読み込みすると下書きは消えます';
  }
  function updateIcon() {
    $('app-icon').replaceChildren(icon($('app').value));
  }
  function compose(id = 0, kind = '') {
    stop();
    parent = id;
    const draft = drafts.get(id);
    $('text').value = draft?.text || '';
    $('alias').value = draft?.name || '';
    $('error').textContent = '';
    $('app').replaceChildren(...Array.from(apps(),([key,label]) => new Option(label,key)));
    $('app').value = draft?.app || $('which').value || 'square';
    if (!$('app').value) $('app').value = 'square';
    updateIcon();
    form.elements.kind.value = draft?.kind || kind || $('what').value || 'bug';
    $('draft-note').hidden = !draft;
    $('draft-note').textContent = '下書きの続きです。投稿前に内容を確認してね。';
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
    $('title').replaceChildren(node('span','ご意見'),node('span','チャット'));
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
    for (const el of [...form.elements,$('confirm'),$('keep'),$('refresh'),$('write'),$('which'),$('what'),$('clear')]) el.disabled = value;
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
        syncDrafts();
        form.reset();
        retries.delete(parent);
        const added = result.messages.find(m => m.id === result.id);
        if ($('which').value && $('which').value !== added.app) $('which').value = '';
        if ($('what').value && $('what').value !== added.kind) $('what').value = '';
        showList();
      } else confirmRemoval(0);
      previous = '';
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
    if (retries.get(parent)?.body !== body) {
      const key = Array.from(crypto.getRandomValues(new Uint8Array(24)),n => n.toString(16).padStart(2,'0')).join('');
      retries.set(parent,{body,key});
    }
    send({...message,key:retries.get(parent).key});
  };
  form.oninput = () => { $('error').textContent = ''; updateForm(); saveDraft(); };
  $('app').onchange = updateIcon;
  $('discard').onclick = () => {
    if (!window.confirm('この下書きを消しますか？')) return;
    $('text').value = $('alias').value = $('error').textContent = '';
    retries.delete(parent);
    saveDraft();
    updateForm();
    $('text').focus();
  };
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
  $('start').onclick = event => {
    const button = event.target.closest('button');
    if (button) compose(0,button.dataset.kind);
  };
  function filter() {
    if (removing) confirmRemoval(0);
    if (!$('info').classList.contains('warn')) info('');
    render(rows,true);
  }
  $('which').onchange = $('what').onchange = filter;
  $('clear').onclick = () => {
    $('which').value = $('what').value = '';
    filter();
    $('which').focus({preventScroll:true});
  };
  $('back').onclick = () => {
    saveDraft();
    showList();
    if (loaded) render(rows);
    const button = $('posts').querySelector('[data-post="' + parent + '"] .chat-reply');
    (button || $('write')).focus({preventScroll:true});
    load(false);
  };
  $('newer').onclick = () => {
    if (jumpBack) jump(jumpBack);
    else {bottom();stream.focus({preventScroll:true});}
  };
  stream.onscroll = navigation;
  $('refresh').onclick = () => load(true);
  $('close').onclick = () => dialog.close();
  open.onclick = () => {
    dialog.showModal();
    if (!writing) {
      showList();
      confirmRemoval(0);
      if (loaded) render(rows);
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
  restoreDrafts();
  syncDrafts();
  open.hidden = false;
})();
