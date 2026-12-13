// The two installations have separate storage. Only the file the family
// chooses crosses that boundary. Never copy the launcher's analytics identity.
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const work=$('work'),status=$('status');
  const labels={study:'ひだまり学園',quiz:'クイズ対決'};
  const standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  $(standalone?'import':'export').classList.add('suggest');
  $('tip').textContent=standalone?'この画面はホーム画面版です。Safari で保存したファイルを選んでください。':'名前の残っている Safari で保存し、ホーム画面の広場を開いて読み込みます。';
  let busy=false,school=null,objectURL=null;
  const node=(tag,text,cls='')=>{
    const el=document.createElement(tag);
    el.className=cls;el.textContent=text;return el;
  };
  function add(tag,text,cls){
    const el=node(tag,text,cls);work.append(el);return el;
  }
  function page(title){
    if(objectURL)URL.revokeObjectURL(objectURL);
    objectURL=null;
    $('start').hidden=true;
    $('reset').hidden=work.hidden=false;
    status.textContent='';
    work.replaceChildren(node('h2',title));
  }
  function run(fn){
    return async()=>{
      if(busy)return;
      busy=true;
      status.textContent='';
      work.setAttribute('aria-busy','true');
      try{await fn()}
      catch(e){
        status.textContent=e.name==='QuotaExceededError'?'空き容量が足りません。元の記録を残して空き容量を確認してください。':e.message||'ファイルを確認してください。';
        status.scrollIntoView({block:'nearest'});
      }finally{busy=false;work.removeAttribute('aria-busy')}
    };
  }
  function action(label,fn,cls=''){
    const b=add('button',label,cls);b.onclick=run(fn);return b;
  }
  $('reset').onclick=()=>{if(!busy)location.reload()};
  const pin=$('verify'),panel=$('gate');
  let complete;
  function endPin(allowed=false){
    pin.close();
    complete?.(allowed===true);complete=null;
  }
  const gate=createParentGate({
    node,panel,home:()=>endPin(),report:()=>endPin(true),
    page:title=>panel.replaceChildren(node('h2','クイズ対決　'+title)),
    button:(txt,fn,cls)=>{const b=node('button',txt,cls);b.type='button';b.onclick=fn;return b}
  });
  $('cancelPin').onclick=()=>endPin();
  pin.oncancel=e=>{e.preventDefault();endPin()};
  async function getAPI(id){
    if(id==='quiz')return QuizTransfer;
    if(!school){
      const frame=document.createElement('iframe');
      frame.id='schoolBridge';frame.title='ひだまり学園の保護者確認';
      frame.src='/hidamari-study-lab/?transfer=1&release=2.8.1';
      document.body.append(frame);
      for(let i=0;i<200;i++){
        if(frame.contentWindow.StudyTransfer&&frame.contentWindow.__studyLab?.indexLoaded)break;
        await new Promise(r=>setTimeout(r,100));
      }
      if(!frame.contentWindow.StudyTransfer){
        frame.remove();throw Error('学園を読み込めません。通信を確認して、広場を開き直してください。');
      }
      school=frame;
    }
    return school.contentWindow.StudyTransfer;
  }
  async function verify(id){
    let ok;
    if(id==='study'){
      school.classList.add('active');
      try{ok=await school.contentWindow.ParentLock.unlock()}
      finally{school.classList.remove('active')}
    }else{
      ok=await new Promise(resolve=>{
        complete=resolve;pin.showModal();gate.open();
      });
      gate.close();
    }
    if(ok!==true)throw Error('保護者確認を中止しました。記録は変更していません。');
  }
  function chooseExport(){
    page('①　引き継ぐゲームを選ぶ');
    add('p','記録のあるゲームを選んでください。保護者確認はゲームごとに行います。');
    const inputs=[];
    for(const id of Object.keys(labels)){
      const label=add('label','');
      const box=node('input','');box.type='checkbox';box.value=id;
      box.checked=!!localStorage.getItem(id==='study'?'hidamari.study.unify.v1':'hidamari.quiz.players.v1');
      label.append(box,labels[id]);inputs.push(box);
    }
    if(!inputs.some(n=>n.checked))add('p','ここには記録が見つかりません。以前の名前が表示されるブラウザで広場を開いてください。','warn');
    action('記録を確認する',async()=>{
      const ids=inputs.filter(n=>n.checked).map(n=>n.value);
      if(!ids.length)throw Error('ゲームを選んでください。両方とも未選択なら、以前遊んだ Safari で開いてください。');
      const games={},info=[];
      for(const id of ids){
        status.textContent=labels[id]+'の記録を確認中…';
        const api=await getAPI(id);
        await verify(id);
        const data=await api.read();
        if(!data||!(await api.validate(data)))throw Error(labels[id]+'の記録を確認できません。以前遊んだ画面を確認してください。');
        if(id==='study')delete data.anonymousId;
        games[id]=data;
        info.push(labels[id]+'\n'+await api.summary(data)+(data.roomArchive?.omitted?'（画像を除く）':''));
      }
      const saved=new Date();
      const file=new File([JSON.stringify({format:'hidamari.transfer.1',created:saved.toISOString(),games})],
        'hidamari-'+saved.toISOString().replace(/[-:]/g,'').slice(0,15)+'.json',{type:'application/json'});
      if(file.size>100*1024*1024)throw Error('100MBを超えています。ゲームを一つずつ保存してください。');
      page('①　ファイルに保存');
      for(const line of info)add('p',line,'data');
      add('p','「ファイルに保存」を選ぶか、ダウンロードしてください。元の記録はそのまま残ります。');
      if(navigator.canShare?.({files:[file]})){
        action('共有メニューを開く',async()=>{
          try{await navigator.share({files:[file]})}
          catch(e){if(e.name!=='AbortError')throw Error('下のダウンロードをお試しください。')}
        },'primary');
      }
      const link=add('a','ダウンロード','save-file');
      link.href=objectURL=URL.createObjectURL(file);link.download=file.name;
      add('small',file.name);
      add('p','保存したら、ホーム画面の広場で「データ引き継ぎ」→「ファイルを読み込む」を選びます。');
    },'primary');
  }
  function chooseFile(){
    page('②　ファイルを読み込む');
    add('p','Safari で保存した hidamari のファイル、または学園の成績ファイルを選んでください。');
    const input=add('input','');input.type='file';input.hidden=true;
    input.accept='.json,application/json';
    input.onchange=run(async()=>{
      const file=input.files[0];input.value='';
      if(!file)return;
      if(file.size>100*1024*1024)throw Error('100MB以下のファイルを選んでください。');
      let parsed;
      try{parsed=JSON.parse(await file.text(),(k,v)=>{
        if(['__proto__','constructor','prototype'].includes(k))throw Error();
        return v;
      })}catch{throw Error('ファイルを読み取れません。保存したJSONファイルを選んでください。')}
      const games=parsed?.format==='hidamari.transfer.1'?parsed.games:
        parsed?.version===1&&parsed.records?{study:parsed}:null;
      const ids=Object.keys(labels).filter(id=>games?.[id]);
      if(!ids.length)throw Error('対象のゲームの記録がありません。');
      for(const id of ids){
        const api=await getAPI(id);
        if(!await api.validate(games[id])||(id==='quiz'&&!games[id].length))throw Error(labels[id]+'のデータに問題があります。記録は変更していません。');
      }
      const remaining=new Set(ids);
      function pick(){
        page('②　読み込むゲームを選ぶ');
        add('p',file.name);
        add('p','ゲームごとに確認して取り込みます。暗証番号はこの端末のものを使います。学園の初回は新しく設定します。');
        for(const id of remaining)action(labels[id],()=>preview(id,games[id],()=>{
          remaining.delete(id);
          if(remaining.size)action('もう一つのゲームを読み込む',pick,'primary');
        }));
      }
      pick();
    });
    action('ファイルを選ぶ',()=>input.click(),'primary');
  }
  async function preview(id,data,done){
    const api=await getAPI(id);
    await verify(id);
    const pinKey=id==='study'?'hidamari.study.parent-lock.v1':'hidamari.quiz.parents.v1';
    const pinAtCheck=localStorage.getItem(pinKey);
    const deadline=performance.now()+90000;
    const before=await api.read();
    if(id==='study'&&before===null&&localStorage.getItem('hidamari.study.unify.v1')!==null)throw Error('今の記録を確認できませんでした。やり直してください。');
    if(!data&&!await api.hasUndo())throw Error('戻せる記録がありません。');
    const previous=before?await api.summary(before):'記録なし';
    const incoming=data?await api.summary(data):'直前の読み込み前に戻します。';
    page(labels[id]);
    add('p','この端末の現在の記録\n'+previous,'data old');
    add('p',(data?'ファイルの記録\n':'')+incoming,'data');
    if(data&&id==="study"&&(!data.roomArchive||data.roomArchive.omitted))add("p","このファイルにはギャラリー画像がありません。","warn");
    if(before)add('p','現在の記録を入れ替えます。合算はされません。'+(data?'元に戻せるのは直前の1回分です。':'読み込み後に遊んだ分も失われます。'),'warn');
    action(data?(before?'確認して入れ替える':'この記録を読み込む'):'読み込み前に戻す',async()=>{
      if(performance.now()>deadline||localStorage.getItem(pinKey)!==pinAtCheck)await verify(id);
      if(data)await api.apply(data,before);
      else await api.undo(before);
      page(labels[id]+'の'+(data?'引き継ぎ':'復元')+'が完了しました');
      add('p','広場に戻り、ゲームを開いて名前と記録をご確認ください。','data');
      done?.();
      const back=add('a','広場に戻る','save-file');back.href='./';
    },before?'danger':'primary');
  }
  $('export').onclick=run(chooseExport);
  $('import').onclick=run(chooseFile);
  $('undo').onclick=()=>{
    page('読み込み前に戻す');
    for(const id of Object.keys(labels))action(labels[id],()=>preview(id,null));
  };
})();
