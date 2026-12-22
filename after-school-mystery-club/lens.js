"use strict";
const Lens=(()=>{
 const sheets=typeof module!=='undefined'?require('./prints.js'):Prints;
 function file(c,v=0){
  const [title,objects,rows]=sheets[c];
  const [target,who,riddle,question,replies,after]=rows[v];
  return {c,v,title,objects,target,who,riddle,question,replies,after};
 }
 function start(order){
  return {order,selected:null,speaker:null,marks:false,found:[],spoken:[],done:false};
 }
 function inspect(s,f,i){
  if(!Number.isInteger(i)||!f.objects[i])return false;
  s.selected=i;s.speaker=null;
  if(!s.found.includes(i))s.found.push(i);
  return true;
 }
 function ask(s,f,i){
  if(s.selected!==f.target||!Number.isInteger(i)||!f.replies[i])return false;
  s.speaker=i;
  if(!s.spoken.includes(i))s.spoken.push(i);
  if(i===f.who)s.done=true;
  return true;
 }
 const sample=()=>view==='focus';
 let demo;
 const lesson=()=>sample()?demo.s:g.lens;
 const subject=()=>sample()?file(demo.c):file(g.c,g.v);
 const people=()=>sample()?[0,14,1]:current().ids;
 const mug=(n,mood=0)=>Players.expression(n,'',mood);
 // The horizontal seam in the final sheet of four photos sits at 48.2%.
 const layer=c=>`--img:url(assets/lens${Math.floor(c/4)}.webp);--x:${c%2};--y:${c%4>1?1:0};--ratio:${c<4?1.5:c<8?2:1.025};--atlasH:${c<8?200:c<10?208:194}%`;
 const capture=f=>`<div class="lfFrame" style="${layer(f.c)}"><i class="lfShot"></i></div>`;
 function detail(f,i){
  const [,x,y]=f.objects[i];
  return `<div class="lfCrop" style="${layer(f.c)};--cx:${x};--cy:${y}"><i class="lfShot"></i></div>`;
 }
 const displayTitle=()=>sample()?`練習　${demo.c-9} / 2`:`第${g.c+1}話`;
 const exitBtn=()=>sample()?bt('lfStart','依頼に戻る'):bt('lfBack','現場に戻る');
 function top(t){
  return sample()?`<div class="top"><span class="label">${icon('paw')}${t}</span><div class="row">${soundButton()}${chip('title','タイトル','home')}</div></div>`:header(t);
 }
 // Only the lens follows the pointer. Hit regions are independent, focusable buttons.
 function glass(){
  const box=$('.lfBoard'),zoom=box.querySelector('.lfLoupe'),clear=()=>zoom.hidden=true;
  function move(clientX,clientY){
   const r=box.getBoundingClientRect();
   const x=(clientX-r.left)/r.width,y=(clientY-r.top)/r.height;
   if(x<0||x>1||y<0||y>1)return clear();
   zoom.hidden=false;
   const half=zoom.offsetWidth/2;
   zoom.style.left=Math.max(half,Math.min(r.width-half,x*r.width))+'px';
   zoom.style.top=Math.max(half,Math.min(r.height-half,y*r.height))+'px';
   zoom.style.setProperty('--cx',x*100);
   zoom.style.setProperty('--cy',y*100);
  }
  box.onpointermove=e=>{if(e.pointerType==='mouse')move(e.clientX,e.clientY)};
  box.onpointerleave=clear;
  box.onfocusin=e=>{
   if(!e.target.matches(':focus-visible'))return;
   const r=e.target.getBoundingClientRect();
   move(r.left+r.width/2,r.top+r.height/2);
  };
  box.onfocusout=clear;
  box.onclick=e=>{
   if(!e.target.closest('button')){
    move(e.clientX,e.clientY);
    const msg=$('.lfSearchTip');
    if(msg)msg.textContent='「目印」で調べられる所がわかるよ。';
   }
  };
 }
 function board(f,s){
  const buttons=f.objects.map(([name,x,y,w,h],i)=>{
   const look=s.found.includes(i),selected=s.selected===i;
   const cl=selected?' current':look?' seen':s.marks?' marked':'';
   return `<button type="button" data-act="lfObject:${i}" aria-label="${name}を調べる" aria-pressed="${selected}" class="lfHit${cl}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${look?i===f.target?'✓':'・':icon('lens')}</span></button>`;
  }).join('');
  return `<div class="lfPrint">
   <div class="lfFrame lfBoard" style="${layer(f.c)}"><i class="lfShot"></i>${buttons}
    <div hidden class="lfLoupe lfCrop"><i class="lfShot"></i></div>
   </div>
   <div class="lfCaption"><b>${f.title}</b>${bt('lfMarks',s.marks?'目印を消す':'目印を出す','lens','lfToggle')}</div></div>`;
 }
 function panel(f,s){
  const chosen=s.selected!=null,hit=s.selected===f.target;
  const instruction=chosen?'メモを読み直して、ほかの物を探そう。':'写真の中で気になる物に触れてみよう。';
  return `<aside class="lfPanel">
   <div class="lfKicker">${displayTitle()}　／　写真捜査</div>
   <div class="lfBy">${face(14)}<b>スミレのメモ</b></div>
   <p class="lfRiddle">${f.riddle}</p>
   ${chosen?`<div class="lfFinding" aria-live="polite">
    ${detail(f,s.selected)}
    <div><b>${hit?'発見　':''}${f.objects[s.selected][0]}</b><p>${f.objects[s.selected][5]}</p></div>
   </div>`:''}
   ${hit?`<p class="lfLead">${f.question}</p><div class="lfWho">${s.order.map(i=>{
    const n=people()[i];
    return bt('lfTell:'+i,mug(n)+`<span>${s.spoken.includes(i)?'✓ ':''}${cast[n]}</span>`,'','lfPortrait');
   }).join('')}</div>`:`<div class="lfCompanion">${Players.figure(sample()?0:1-g.lead,chosen?'surprise':'idle')}<span class="lfSearchTip" role="status">${instruction}</span></div>`}
   <div class="actions">${exitBtn()}${s.done&&!hit?gold('lfObject:'+f.target,'発見した写真へ','book'):''}</div>
  </aside>`;
 }
 const photoScene=done=>`<div class="lfEvent ${done?'lfHappy':''}" role="img" aria-label="${done?'藤棚の下で笑う三人とベル':'ソルとセレナに写真を見せるスミレ'}"></div>`;
 function reply(f,s){
  const i=s.speaker,n=people()[i],ok=f.who===i;
  const reward=sample()?(demo.c===10?'次の写真へ':'謎を解く'):'記録して現場へ';
  const art=sample()?photoScene(false):`<div class="portrait" style="${artwork(n)}"></div>`;
  return `<section class="lfReply ${sample()?'lfDemoReply':''}">${art}
   <div class="lfPanel">
    <div class="lfSubject">${detail(f,f.target)}<div><div class="lfKicker">写真を見せる</div><h3>${f.objects[f.target][0]}</h3></div></div>
    <div class="lfBy">${mug(n,ok?0:2)}<h2>${cast[n]}</h2></div>
    <p class="lfRiddle">${f.replies[i]}</p>
    <p class="lfStatus">${ok?sample()?'手がかりを発見！':'特別な証言を手帳に記録した。解決後に写真の続きが届くよ。':s.done?'ほかの話も手帳で確認できるよ。':'もう一人にも、話を聞いてみよう。'}</p>
    <div class="actions">${ok?bt('lfRevisit','写真に戻る')+gold('lfAccept',reward,'play'):gold('lfRevisit','ほかの人に聞く','heart')}</div>
   </div></section>`;
 }
 function show(){
  const s=lesson(),f=subject(),speaking=s.speaker!=null;
  draw(sample()?'room':pics[f.c],top(speaking?'写真で聞き込み':'スミレの写真')+(speaking?reply(f,s):`<section class="lfLayout">${board(f,s)}${panel(f,s)}</section>`),'dusk stand');
  if(!speaking){
   glass();
   Players.mount($('.lfCompanion'));
  }
 }
 const tasks=[
  ['ベルが戻った場所は？',['部室の机','藤棚のベンチ','時計台の下'],1,'オレンジの毛がどこに残っていたか、二枚目を思い出して。'],
  ['みんなで一枚に写るには？',['鈴をもう一つ鳴らす','ベルだけ先に撮っておく','タイマーを使い、スミレも座る'],2,'撮ったあとにだけ来る人がいるよね。その人を待っているのかも。']
 ];
 function lessonPage(){
  const end=demo.phase==='finish',quiz=demo.phase==='choice',task=tasks[demo.q];
  const title=end?'四人目の笑顔':quiz?'写真から推理しよう':'ひとり足りない記念写真';
  const intro=`<p>スミレ「三回も撮ったのに、毎回シャッターを押す直前にベルがいなくなるの。チリンって音だけ残して……」</p><p>写真を撮り終えると、スミレはいつも藤棚のベンチでひと休み。今日はそこにも、ベルの姿がない。</p>
   <div class="actions">${bt('practice','証言対決の練習')}${gold('lfBegin','写真２枚を調べる','lens')}</div><p class="dim">本編のセーブ枠を使わない練習事件です。</p>`;
  const decision=quiz?`<h3>${task[0]}</h3>
   <div class="lfChoices">${task[1].map((line,k)=>bt('lfChoose:'+k,line,'','item',demo.out.includes(k))).join('')}</div>
   <p class="lfStatus" role="status">${demo.out.length?task[3]:demo.q?'いつもカメラの向こうにいるのは誰？':'机に残った鈴と、青いマフラーについた毛が手がかりだ。'}</p>`:'';
  const finish=`<p>スミレがベンチに腰を下ろすと、背もたれの下から、ひょい。オレンジの頭が膝に飛び乗った。</p>
   <p>スミレ「そっか。わたしが写ってないの、ベルだけが気づいてくれたんだね」</p><p>「次はスミレも一緒に！」二人がタイマーを押して十秒後。四人そろった一枚で、金の鈴がきらっと笑った。</p>
   <div class="actions">${bt('title','タイトルへ','home')}${gold('practice','次の練習事件へ','play')}</div>`;
  draw('room',top('写真捜査　練習編')+`<section class="lfLesson">${photoScene(end)}<div class="lfPanel">
   <h2>${title}</h2>${end?finish:quiz?decision:intro}</div></section>`,'dusk stand');
 }
 function demoPage(){
  if(demo.phase==='search')show();else lessonPage();
 }
 function beginDemo(){
  pop.close();view='focus';demo={phase:'intro',c:10,q:0,out:[]};
  demoPage();warm('lens2.webp');
 }
 function advance(){
  if(!sample()){commit({stage:'explore'});return}
  if(demo.c===10){demo.c=11;demo.s=start(deal(3))}
  else demo.phase='choice';
  demoPage();
 }
 function notes(){
  const s=g.lens;
  if(!s?.spoken.length)return [];
  const f=subject();
  return s.spoken.map(i=>['写真　'+f.objects[f.target][0]+' ／ '+cast[people()[i]],f.replies[i],people()[i]]);
 }
 function postscript(){
  if(!g.lens?.done)return [];
  const f=subject();
  return [[people()[f.who],f.after,'写真の裏のひとこと']];
 }
 function collect(){
  if(!g.lens?.done)return;
  const id=g.c*3+g.v;
  if(!g.folio?.includes(id))(g.folio??=[]).push(id);
 }
 function album(){
  const records=g.folio||[];
  const items=Array.from({length:10},(_,c)=>{
   const ids=records.filter(n=>Math.floor(n/3)===c);
   const name=`第${c+1}話　${ep[c]}`;
   return `<div class="lfRow">${ids.length?capture(file(c)):`<div class="lfEmpty">${icon('lens')}</div>`}<div><b>${name}　${ids.length}/3</b>
    <div>${ids.length?ids.map(id=>chip('lfPage:'+id,cases[c].variants[id%3].title,'book')).join(''):'<small>未収録</small>'}</div></div></div>`;
  }).join('');
  modal('スミレの写真帳',`<p class="note">写真の証言を見つけて事件を解決すると、一言つきの写真が届きます。周回で集めた記録は引き継がれます。</p>
   <div class="lfTotal">${icon('paw')} 写真の裏のひとこと　${records.length} / 30</div>${items}<div class="actions">${gold('close','閉じる')}</div>`);
 }
 function page(id){
  if(!g.folio?.includes(id))return;
  const f=file(Math.floor(id/3),id%3),n=cases[f.c].ids[f.who];
  modal(f.title,`<div class="lfPage">${capture(f)}<div class="lfBy">${mug(n)}<b>${cast[n]}　／　${f.objects[f.target][0]}</b></div>
   <p>${f.replies[f.who]}</p><div class="lfBackNote"><b>写真の裏のひとこと</b><p>${f.after}</p></div>
   <div class="actions">${bt('lfAlbum','写真帳に戻る')}${gold('close','閉じる')}</div></div>`);
 }
 function act(a,i){
  if(!a.startsWith('lf'))return false;
  if(a==='lfStart'){beginDemo();return true}
  if(view==='play'&&g){
   if(a==='lfAlbum'){album();return true}
   if(a==='lfPage'){page(i);return true}
   if(a==='lfOpen'&&g.stage==='explore'){
    orchestra.cue('paper');commit({stage:'snapshot',lens:g.lens||start(deal(3))});return true;
   }
   if(g.stage!=='snapshot')return true;
   if(a==='lfBack'){commit({stage:'explore'});return true}
  }else if(sample()){
   if(a==='lfBegin'&&demo.phase==='intro'){
    demo.s=start(deal(3));demo.phase='search';demoPage();return true;
   }
   if(a==='lfChoose'&&demo.phase==='choice'){
    if(tasks[demo.q][2]===i){
     if(demo.q===1)demo.phase='finish';else demo.q++;
     demo.out=[];orchestra.cue(demo.phase==='finish'?'join':'clue');
    }else{demo.out.push(i);orchestra.cue('paper')}
    demoPage();return true;
   }
   if(demo.phase!=='search')return true;
  }else return true;
  const s=lesson(),f=subject(),keyboard=document.activeElement?.matches(':focus-visible');
  let focus;
  switch(a){
   case 'lfObject':
    if(!inspect(s,f,i))return true;
    orchestra.cue(i===f.target?'shutter':'paper');focus=i===f.target?'lfTell:'+s.order[0]:'lfObject:'+i;break;
   case 'lfMarks':s.marks=!s.marks;focus='lfMarks';break;
   case 'lfTell':
    if(!ask(s,f,i))return true;
    orchestra.cue(i===f.who?'clue':'paper');focus=i===f.who?'lfAccept':'lfRevisit';break;
   case 'lfRevisit':s.speaker=null;focus='lfTell:'+s.order[0];break;
   case 'lfAccept':
    if(s.done&&s.speaker===f.who){s.speaker=null;orchestra.cue('warm');advance()}
    return true;
   default:return true;
  }
  if(sample())show();else commit();
  if(focus&&keyboard)app.querySelector(`[data-act="${focus}"]`)?.focus();
  if(a==='lfObject'&&i===f.target&&!keyboard)app.querySelector('.lfWho')?.scrollIntoView({block:'nearest'});
  return true;
 }
 const snapshot=()=>({slot:'focus',chapter:0,round:0,stage:demo.phase+demo.c,label:demo.phase==='intro'?'写真の依頼':demo.phase==='search'?'写真捜査・'+(demo.c-9)+'枚目':demo.phase==='choice'?'写真で推理':'写真事件を解決'});
 return {file,start,inspect,ask,show,act,notes,postscript,collect,beginDemo,snapshot,complete:()=>demo?.phase==='finish'};
})();
if(typeof module!=='undefined')module.exports=Lens;
