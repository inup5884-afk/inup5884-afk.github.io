// A browser-wide gate for parent screens. Player profiles do not contain credentials.
window.createParentGate = ({page,panel,node,button,home,report})=>{
  const KEY='hidamari.quiz.parents.v1';
  const initial={"salt":"4832d332253fff30558eeb59a69200f1","hash":"7fa72fde245aa163983624006297a16cc1a5a406ff70d777a730227dd2c8a20e"};
  const rounds=600000;
  let session=null;
  let timeout;
  const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  const salt=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
  async function hash(secret,nonce){
    const encode=s=>new TextEncoder().encode(s);
    const base=await crypto.subtle.importKey('raw',encode(secret),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encode(nonce),iterations:rounds},base,256);
    return hex(new Uint8Array(bits));
  }
  function read(){
    const raw=localStorage.getItem(KEY);
    if(raw===null)return initial;
    const data=JSON.parse(raw);
    if(data?.disabled===true)return data;
    if(!data?.salt||!data.hash)throw Error('Invalid parent settings');
    return data;
  }
  const status=()=>{
    const p=node('p','','pin-message');
    p.setAttribute('role','status');
    return p;
  };
  const input=(name,label,code=false)=>{
    const field=node('input','');
    Object.assign(field,{name,type:'password',inputMode:code?'text':'numeric',required:true,
      autoComplete:'off',maxLength:code?24:8,placeholder:label});
    field.setAttribute('aria-label',label);
    return field;
  };
  function close(){
    clearTimeout(timeout);
    session=null;
  }
  function expire(){
    if(session!==null)home();
  }
  function refresh(){
    clearTimeout(timeout);
    if(session!==null)timeout=setTimeout(expire,180000);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)expire();});
  window.addEventListener('pagehide',expire);
  window.addEventListener('storage',event=>{if(event.key===KEY||event.key===null)expire();});
  for(const event of ['pointerdown','keydown'])panel.addEventListener(event,refresh);
  function allow(){
    if(session===null)return false;
    try {
      if(JSON.stringify(read())===session)return true;
    }catch{}
    expire();
    return false;
  }
  function showReport(){
    if(!allow())return;
    report();
    const locked=!read().disabled;
    const bar=node('div','','pin-bar');
    bar.append(node('small',locked?'🔒 暗証番号あり':'🔓 暗証番号なし'),
      button(locked?'暗証番号の変更・解除':'暗証番号を設定',settings,'pin-settings'),
      button('閉じる',home,'pin-close'));
    panel.prepend(bar);
    refresh();
  }
  function displayError(){
    close();
    page('保護者向け');
    panel.append(node('p','暗証番号の設定を読み込めません。このブラウザでサイトデータの保存を許可してから開き直してください。'));
  }
  function open(recovery=false){
    close();
    let saved;
    try{saved=read();}catch{return displayError();}
    if(saved.disabled){session=JSON.stringify(saved);showReport();return;}
    const useRecovery=recovery===true&&saved.recovery;
    page(useRecovery?'復旧コードの入力':'保護者向け');
    const box=node('form','','pin-box');
    const entry=input('pin',useRecovery?'復旧コード':'暗証番号',!!useRecovery);
    const submit=node('button',useRecovery?'番号を再設定':'開く','primary');
    const message=status();
    box.append(node('div',useRecovery?'🔑':'🔒','pin-symbol'),
      node('h2',useRecovery?'保存した復旧コードを入力':'おうちの人が入力してください'),
      node('p',useRecovery?'変更時に控えたコードを使います。':'このブラウザで家族共通の数字4〜8桁です。'),
      entry,message,submit);
    if(useRecovery)box.append(button('暗証番号で開く',()=>open(),'quiet'));
    else if(saved.recovery)box.append(button('暗証番号を忘れたとき',()=>open(true),'quiet'));
    panel.append(box);
    entry.focus();
    box.onsubmit=async e=>{
      e.preventDefault();
      if(submit.disabled)return;
      const val=useRecovery?entry.value.replace(/[-\s]/g,'').toLowerCase():entry.value;
      entry.value='';
      if(!useRecovery&&!/^\d{4,8}$/.test(val)){message.textContent='数字4〜8桁で入力してください。';return;}
      submit.disabled=true;
      try{
        const check=await hash(val,saved.salt);
        if(!box.isConnected||!panel.contains(box)||document.querySelector('.duel').dataset.screen!=='hub')return;
        if(JSON.stringify(saved)!==JSON.stringify(read()))return open();
        if(check!==(useRecovery?saved.recovery:saved.hash)){
          message.textContent=useRecovery?'コードが違います。':'暗証番号が違います。もう一度入力してください。';
          entry.focus();
          return;
        }
        session=JSON.stringify(saved);
        if(useRecovery)settings(true);
        else showReport();
      }catch{message.textContent='番号を確認できません。最新版のブラウザで開き直してください。';}
      finally{submit.disabled=false;}
    };
  }
  function commit(value){
    if(!allow())return;
    const raw=JSON.stringify(value);
    localStorage.setItem(KEY,raw);
    session=raw;
    showReport();
  }
  function settings(recovery=false){
    if(!allow())return;
    page('暗証番号の設定',recovery===true?home:showReport);
    const form=node('form','','pin-box');
    const a=input('new-pin','新しい暗証番号');
    const b=input('repeat-pin','もう一度入力');
    const message=status();
    const submit=node('button','復旧コードを作る','primary');
    form.append(node('h2','このブラウザの家族全員に適用'),node('p','数字4〜8桁で設定します。他のサービスで使っている番号は避けてください。'),
      a,b,message,submit);
    if(!read().disabled&&recovery!==true)form.append(button('暗証番号を解除する',()=>{
      if(!window.confirm('このブラウザで、暗証番号なしで保護者画面を開けるようにしますか？'))return;
      try{commit({disabled:true});}catch{message.textContent='解除を保存できませんでした。';}
    },'quiet'));
    form.onsubmit=async e=>{
      e.preventDefault();
      if(submit.disabled||!allow())return;
      if(!/^\d{4,8}$/.test(a.value)){message.textContent='数字4〜8桁で入力してください。';return;}
      if(a.value!==b.value){message.textContent='入力した番号が一致しません。';return;}
      submit.disabled=true;
      const code=salt().slice(0,16),nonce=salt();
      try{
        const [digest,backup]=await Promise.all([hash(a.value,nonce),hash(code,nonce)]);
        if(!panel.contains(form)||!allow())return;
        form.replaceChildren(node('h2','復旧コードを控えてください'),
          node('p','番号を忘れたときに使います。保存すると前の復旧コードは使えなくなります。'),
          node('code',code.match(/.{4}/g).join('-'),'recovery-code'),message,
          button('控えたので保存する',()=>{
            try{commit({salt:nonce,hash:digest,recovery:backup});}
            catch{message.textContent='保存できませんでした。ブラウザの空き容量を確認してください。';}
          },'primary save-pin'));
        message.textContent='';
      }catch{message.textContent='設定を作れませんでした。';submit.disabled=false;}
    };
    panel.append(form);
    refresh();
  }
  return {open,allow,close,showReport};
};
