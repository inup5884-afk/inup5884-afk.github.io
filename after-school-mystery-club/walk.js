"use strict";
const Walk=(()=>{
const {places,points,step,route,length,sites,seasons,sights,seasonFor}=Campus;
 const dirs=['上','左','下','右'];
 const shown=()=>view==='play'&&!g?.under&&g?.walk&&['hub','final','explore','outpost'].includes(g.stage);
 const investigating=()=>['explore','outpost'].includes(g.stage);
 const backName=()=>({hub:'部室',final:'終章',explore:'現場',outpost:'別棟'})[g.walk.origin||g.stage];
 const count=()=>g.photos?.filter(n=>n===4).length||0;
 const phase=()=>g.photos?.[g.walk.season]||0;
 const season=()=>seasons[g.walk.season];
 const castHere=()=>Campus.roster(g.c,current().ids,g.results.length?cases[g.results.at(-1).c].ids[0]:null,g.walk.season,g.round);
 const past=n=>g.results.find(r=>castFor(r.c).includes(n));
 const guest=()=>castHere()[g.walk.node];
 const destination=()=>places[g.walk.node]||'噴水の小道';
 const xy=i=>`left:${points[i][0]/10}%;top:${points[i][1]/6.25}%`;
 const banner=()=>g.stage==='final'?'終章':`第${g.c+1}話`;
 const labels=[[14,17],[50,15],[85,18],[15,55],[50,42],[85,57]];
 let inMotion=false,journey=0,reached=0;
 function hero(){
  return `<div class="walker" style="${xy(g.walk.node)}" aria-label="${cast[g.lead]}の現在地">${Players.figure(g.lead,'wave')}</div>`;
 }
 function goal(){
  const q=season();
  return ['中庭のスミレに話しかけよう',`${places[q.source]}で手がかりを聞こう`,['ピアノの音がする建物を調べよう','クラブの郵便受けを調べよう','貸出カウンターを調べよう','舞台のある建物を調べよう'][g.walk.season],`${q.item}を中庭のスミレへ`,count()===4?(g.photoEnding?'写真帳で記念写真を見返せます':'写真帳で四枚の謎を解こう'):'写真帳に一枚追加。生徒と話してみよう'][phase()];
 }
 const target=()=>[4,season().source,-1,4,-1][phase()];
 function marks(){
  return Campus.markers(castHere(),current().ids,investigating()?g.asked:null,target()).map(({person,witness,heard,photo},i)=>{
   const [x,y]=labels[i],place=places[i],here=g.walk.node===i;
   const tag=witness>=0?(heard?'証言を記録済み':'未確認の証言'):'';
   const marks=(photo?'<i class="pPhoto">！</i>':'')+(witness>=0?`<i class="${heard?'pHeard':'pSeek'}">${heard?'✓':'？'}</i>`:'');
   const label=[place,cast[person],tag,photo?'四季の写真の依頼':''].filter(Boolean).join('　');
   return `<button class="pin${here?' here':''}" type="button" data-act="campGo:${i}" style="left:${x}%;top:${y}%" data-caption="${label}" aria-label="${label}　${here?'話しかける':'ここへ歩く'}" aria-current="${here?'location':'false'}">
    ${face(person)}<span class="where"><b>${place}</b><small>${cast[person]}</small></span><span class="pinFlags" aria-hidden="true">${marks}</span></button>`;
  }).join('');
 }
 function dock(){
  const n=g.walk.node,id=guest(),atPlace=id!=null;
  const index=investigating()?current().ids.indexOf(id):-1;
  const first=index>=0&&!g.asked.includes(index);
  const ask=index>=0?(first?gold('campWitness','証言を聞く','book'):bt('campWitness','もう一度聞く','book')):'';
  const extras=n===4?bt('garden','中庭さんぽ','paw'):n===3?bt('campClub','部室に入る','home'):'';
  const label=n===target()?'写真の話':'話しかける';
  const talkBtn=first?bt('campTalk',label,'heart'):gold('campTalk',label,'heart');
  const cta=atPlace?ask+talkBtn+bt('campFind','調べる','lens')+extras:'';
  return `<div class="pad" aria-label="十字ボタン">${dirs.map((s,i)=>`<button aria-label="${s}へ歩く" class="pad-${i}" type="button" data-act="campStep:${i}" ${step(n,i)===n?'disabled':''}><svg width="20" height="20" viewBox="0 0 20 20"><path fill="currentColor" d="M2 14 10 5l8 9Z"/></svg></button>`).join('')}</div>
   <div class="campInfo" aria-live="polite"><strong>${atPlace?`${destination()}　／　${cast[id]}`:'噴水の小道'}</strong><span>${atPlace?interviewNote(id):'行き先を選ぶか、矢印で歩こう'}</span></div>
   <div class="campOps">${cta}</div>`;
 }
 function interviewNote(id){
  const n=g.walk.node;
  if(n===target())return phase()===3?season().item+'を渡そう':'四季の写真の話を聞けそう';
  if(n===4)return g.stair?'調べると地下迷路へ':'噴水の下から音がする……';
  if(investigating()&&current().ids.includes(id))return g.asked.includes(current().ids.indexOf(id))?'証言を記録済み':'事件について聞けそう';
  if(n===sites[g.c]&&g.stage!=='final')return `事件現場　${ep[g.c]}`;
  if(past(id))return 'この前の事件について話せます';
  return '気になる場所を調べてみよう';
 }
 function siteButton(){
  if(g.stage==='final')return chip('campSeasons','季節を選ぶ');
  const place=sites[g.c];
  const label=place!==g.walk.node?(investigating()?'現場　':'次の事件　')+places[place]+'へ歩く':investigating()?'現場に入る':banner()+'を始める';
  return chip('campSite',label,'lens');
 }
 function guide(){
  const ids=current().ids,people=castHere(),active=investigating(),site=places[sites[g.c]],final=g.stage==='final';
  const peopleList=active?ids.map((id,i)=>{
   const done=g.asked.includes(i),node=people.indexOf(id);
   return bt('campLead:'+i,`${face(id)}<span><b>${cast[id]}</b><small>${places[node]}${node===g.walk.node?'　現在地':''}</small></span><strong>${done?'✓ もう一度聞く':'証言を聞く'} ›</strong>`,'','cgLead'+(done?' done':''));
  }).join(''):'';
  const investigation=active?`<div class="cgTitle"><b>聞き込み　${g.asked.length} / 3</b>${chip('book','調査手帳','book')}</div>
   <div class="cgPeople">${peopleList}</div>
   <div class="cgPlaces cgDest">${bt('campVisit','現場　'+site,'lens','cgTrip')}${bt('campDetour',fieldCases[g.c].map,'book','cgTrip')}</div>`:
   final?gold('campSeasons','季節を選ぶ','play'):gold('campVisit',site+'で第'+(g.c+1)+'話を始める','lens');
  modal('行き先を選ぶ',`<div class="cgPanel${active?' cgActive':''}">
   <p class="cgFrom">${icon('map')} 現在地　${destination()}　／　${season().name}</p>
   <h3>${final?'終章　放課後の部室':banner()+'　'+ep[g.c]}</h3>
   ${investigation}
   <div class="cgPlaces cgVisits">${bt('campClub','部室で過ごす','home','cgTrip')}${bt('campCourtyard','中庭へ歩く','paw','cgTrip')}</div>
   <div class="cgPhoto"><b>四季の写真　${season().title}</b><p>${goal()}</p><div class="actions">${photoButton()}${chip('campBook','四季の写真帳','book')}</div></div>
   <p class="dim">行き先を選ぶと自動で歩きます。途中でやめるときは「移動を止める」。</p></div>
   <div class="actions">${bt('campHelp','操作方法')}${gold('close','マップへ戻る')}</div>`);
 }
 function photoButton(){
  const node=target();
  if(node<0)return '';
  return chip('campPhotoRoute',phase()===1?places[node]+'で聞く':phase()===3?'届けに行く':'スミレに会う','heart');
 }
 function atWitness(i,arrival){
  const node=castHere().indexOf(current().ids[i]);
  if(!investigating()||node<0)return;
  pop.close();travel(node,false,arrival);
 }
 function readAt(i,word){
  if(!shown()||!investigating()||!g.asked.includes(i))return;
  atWitness(i,()=>commit({stage:'witness',witness:i,step:1,word,outside:false}));
 }
 function visit(annex=false){
  if(g.stage==='final')return;
  pop.close();travel(sites[g.c],false,()=>{
   if(g.stage==='hub')depart();
   else commit({stage:annex?'outpost':'explore',walk:null});
  });
 }
 function show(){
  ++journey;inMotion=false;
  const w=g.walk,q=season(),album=`四季の写真 ${count()}/4`;
  const petals=Array.from({length:16},(_,i)=>`<i style="left:${(i*43+12)%100}%;animation-delay:-${i*1.65}s;animation-duration:${8+i%7}s"></i>`).join('');
  draw(null,`<section class="atlas time${w.season}">
   <header class="campHead"><div class="mapTitle"><span>${q.name}</span><h2>学園マップ</h2><small>${banner()}</small></div>
    <div class="row">${chip('campBook',album,'book')}${chip('menu','メニュー','menu')}${chip('campLeave',backName()+'に戻る','home')}</div>
   </header>
   <div class="boardwalk" tabindex="0" aria-label="行き先を選択。方向キーかWASDで歩く、決定キーで会話">
    <img src="assets/campus${w.season}.webp" alt="${q.name}の学園。中央の中庭から五つの校舎へ小道が伸びている" draggable="false">
    <div class="weather">${petals}</div>
    <svg viewBox="0 0 1000 625" class="trail" preserveAspectRatio="none" aria-hidden="true"><polyline/></svg>
    ${marks()}${hero()}
    <div class="compass">${siteButton()}</div>
    ${investigating()?chip('book','調査手帳','book'):chip('campHelp','操作方法')}
   </div>
   <div class="photoGoal">
    <button type="button" class="cgGuide" data-act="campGuide"><b>${icon('map')} 行き先 ›</b><span>${investigating()?'聞き込み '+g.asked.length+'/3':'部室・中庭'}</span></button>
    <button type="button" class="cgGoal" data-act="campBook"><b><i class="${phase()===4?'complete':''}">${phase()===4?'✓':'！'}</i>${q.title}</b><span>${goal()}</span></button>
   </div>
   <footer class="campDock">${dock()}</footer>
  </section>`,'grounds');
  const board=$('.boardwalk');Players.mount(board);
  board.addEventListener('click',e=>{
   if(e.target.closest('button')||inMotion)return;
   const box=board.getBoundingClientRect(),x=(e.clientX-box.left)*1000/box.width,y=(e.clientY-box.top)*625/box.height;
   let best=0,distance=Infinity;
   for(let i=0;i<6;i++){
    const [u,v]=points[i],d=Math.hypot(x-u,y-v+44);
    if(d<distance){best=i;distance=d}
   }
   travel(best);
  });
 }
 function land(node,manual){
  const old=g.walk.node;
  g.walk.node=node;save();
  document.querySelectorAll('.boardwalk .pin').forEach((el,i)=>{
   el.classList.toggle('here',i===node);el.setAttribute('aria-label',el.dataset.caption+(i===node?'　話しかける':'　ここへ歩く'));el.setAttribute('aria-current',i===node?'location':'false');
  });
  $('.compass').innerHTML=siteButton();
  $('.boardwalk').removeAttribute('aria-busy');
  $('.campDock').innerHTML=dock();
  if(!pop.open&&!Family.visible())$('.boardwalk').focus({preventScroll:true});
  if(old!==node&&node<6&&!Family.visible()){ClubTracker.update(null,`学園マップ・${places[node]}へ移動`);orchestra.cue('step')}
 }
 function stop(){
  if(!inMotion)return;
  ++journey;
  $('.walker')?.getAnimations().forEach(anim=>anim.cancel());
  g.walk.node=reached;save();show();
  $('.boardwalk').focus({preventScroll:true});
 }
 async function travel(to,manual=false,arrival=null){
  if(!shown()||inMotion||pop.open||Family.visible())return;
  const from=g.walk.node;
  if(to===from){if(arrival)arrival();else if(!manual&&to<6)talk();return}
  const id=++journey,walker=$('.walker'),line=$('.trail polyline'),dock=$('.campDock');
  const path=route(from,to);
  line.setAttribute('points',[from,...path].map(n=>points[n].join(',')).join(' '));
  inMotion=true;reached=from;walker.classList.add('moving');dock.classList.add('travelling');
  if(!manual){
   $('.boardwalk').setAttribute('aria-busy','true');
   dock.querySelector('.campInfo').innerHTML='<strong>'+places[to]+'へ移動中</strong><span>'+destination()+'　→　'+places[to]+'</span>';
   dock.querySelector('.campOps').innerHTML=bt('campStop','移動を止める','');
   dock.querySelector('[data-act=campStop]').focus({preventScroll:true});
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let n=from;
  for(const j of path){
   const [a,b]=points[j],ends={left:a/10+'%',top:b/6.25+'%'};
   const dx=a-points[n][0],dy=b-points[n][1];
   Players.pose(walker,manual?'walk':'run',Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));
   if(!reduced){
    const anim=walker.animate([{},ends],{duration:Math.max(125,length(n,j)*(manual?1.9:1.42)),easing:'linear'});
    await anim.finished.catch(()=>{});
   }
   if(id!==journey||!shown()||!walker.isConnected)return;
   Object.assign(walker.style,ends);n=j;reached=j;
  }
  Players.pose(walker,manual?'idle':'wave');walker.classList.remove('moving');line.removeAttribute('points');dock.classList.remove('travelling');
  inMotion=false;land(to,manual);
  if(arrival&&!pop.open&&!Family.visible())arrival();
 }
 function arrow(i){
  if(!shown()||inMotion)return;
  const to=step(g.walk.node,i);
  if(to!==g.walk.node)travel(to,true);
 }
 function open(){
  const node=investigating()?sites[g.c]:3;
  commit({walk:{node,origin:g.stage,season:g.stage==='final'?3:seasonFor(g.c)}});
 }
 function updatePhase(n){
  const photos=[0,1,2,3].map(i=>g.photos?.[i]||0);
  photos[g.walk.season]=n;
  commit({photos});
  orchestra.cue(n===4?'join':'clue');
  ClubTracker.update(null,n===4?'学園マップ・季節の写真を入手':'学園マップ・写真の依頼を進めた');
 }
 function speech(id,text,actions='',subtitle='放課後の会話'){
  modal(cast[id],`<div class="campVoice"><div>${face(id)}</div><div><div class="over">${subtitle}</div><p>${text}</p></div></div><div class="actions">${bt('close','マップへ')}${actions}</div>`);
 }
 function talk(){
  const id=guest();
  if(id==null)return;
  const q=season(),n=phase(),i=current().ids.indexOf(id),r=past(id);
  let dialogue=Campus.voices[id],options='',topic=season().name+'の'+destination();
  ClubTracker.update(null,`学園マップ・${cast[id]}と会話`);
  if(g.walk.node===4){
   if(n===0){dialogue=q.ask;options=gold('campAccept','一緒に探す','heart')}
   if(n===1)dialogue=q.ask;
   if(n===2)dialogue=`手がかりは「${q.hint}」。心当たりのあるところで「調べる」を試してみて！`;
   if(n===3){dialogue='あっ、その手に持ってるのは、もしかして……！';options=gold('campGive',q.item+'を渡す','heart')}
   if(n===4){dialogue=q.thanks;options=gold('campBook','写真帳を開く','book')}
  }else if(n===1&&g.walk.node===q.source){
   updatePhase(2);dialogue=q.hint;topic='写真の手がかり';
  }else if(n===2&&g.walk.node===q.source)dialogue=q.hint;
  if(r)options+=bt('campPast','あの事件のあと','heart');
  if(i>=0&&investigating())options+=gold('campWitness','事件のことを聞く','book');
  speech(id,dialogue,options,topic);
 }
 function historyTalk(){
  const id=guest(),r=past(id);
  if(!r)return;
  if(r.end==='BAD'&&g.members.includes(id))return speech(id,'あの手紙、出すまでに何度も書き直したんだ。今は部室の扉、迷わず開けられるよ。',ClubPost.profile(r),'部員になった日');
  if(r.end==='BAD')return speech(id,'あの時は言い合いになっちゃったね。今日は、ここで隣に座ってもいい？　……次は、最後まで話を聞いてほしいんだ。','','あの日のこと');
  const memory=id===11?'次の式の司会、兄ちゃんと二人でやるんだ。今度は交代でしゃべるよ。':id===13?'次の実験ノートには、みんなの印も描きたいな。':keepsakes[r.c][r.v];
  const feeling=g.members.includes(id)?'……部室でみんなに会えるの、実は毎朝ちょっと楽しみなんだ。':'……また困ったら、今度はこっちから声をかけてもいいかな。';
  modal(cast[id]+'の本音',`<div class="keyPrint">${frame('chapter'+(r.c+1),r.v+1)}</div><p class="leadline">「${memory}」</p><p class="leadline">「${feeling}」</p><div class="actions">${ClubPost.profile(r)}${gold('close','マップへ')}</div>`);
 }
 function witnessTalk(){
  const id=guest(),i=current().ids.indexOf(id);
  if(i<0||!investigating())return;
  if(g.asked.includes(i)){readAt(i,null);return}
  if(g.members.includes(id)&&!Bonds.due(g,i)){
   return speech(id,'部室ではあんなに話せたのに、いざ証言するとなると……。これを言ったら、仲間のことまで疑われるかな。',bt('campDirect','見たことだけでいいよ')+gold('campWait','話せるまで待つ','heart'),'言いかけて、目を伏せた');
  }
  look(i,true);
 }
 function find(){
  const q=season(),i=g.walk.node,n=phase();
  if(i>=6)return;
  ClubTracker.update(null,'学園マップ・'+places[i]+'を調べた');
  if(i===4){
   if(!g.stair){commit({stair:true});orchestra.cue('shock')}
   modal('噴水の下の隠し階段',`<p class="leadline">${sights[g.walk.season][4]}</p><p class="leadline">石の肉球を押すと、足元がごとりと鳴った。階段の奥から小さな声がする。「ちゅうもく！　猫の挑戦者が来たぞ！」</p><p class="dim">地下探検隊　／　全５階。${g.cellar?'地下'+((g.cellar.floor??0)+1)+'階の続きから遊べます。':'まずは星を３つ集めてマウス王に挑もう。'}いつでも地上に戻れます。</p><div class="actions">${bt('close','今は戻る')}${gold('burEnter',g.cellar?'地下迷路の続きへ':'階段を下りる','paw')}</div>`);return
  }
  if(n===2&&i===q.find){
   updatePhase(3);modal(q.item+'を発見！',`<p class="leadline">${q.scene}</p><div class="actions">${bt('close','戻る')}${gold('campYard','中庭へ届けに行く','paw')}</div>`);return;
  }
  const hint=n===2?'<p class="leadline">ここには見当たらない。写真帳で手がかりを読み返そう。</p>':'';
  modal(places[i]+'を調べる',`<p class="leadline">${sights[g.walk.season][i]}</p>${hint}<div class="actions">${bt('campBook','写真帳','book')}${gold('close','戻る')}</div>`);
 }
function photo(i){
  const q=seasons[i];
  if(g.photos?.[i]!==4)return;
  modal(q.name+'の写真　「'+q.word+'」',`<img class="memoryPic" src="assets/campus${i}.webp" alt="${q.name}の学園"><p class="leadline">${q.memo}</p><p class="leadline">スミレ「${q.thanks}」</p><div class="actions">${bt('close','マップへ')}${gold('campBook','写真帳を開く','book')}</div>`);
 }
 function book(){
  const rows=seasons.map((q,i)=>g.photos?.[i]===4?bt('campPhoto:'+i,`<img src="assets/campus${i}.webp" alt="">${q.name}「${q.word}」`,'','postcard'):`<div class="postcard blank">${q.name}　${['第1〜2話','第3〜5話','第6〜8話','第9〜10話'][i]}</div>`).join('');
  const text=phase()===2?season().hint:goal();
  modal('四季の写真帳　'+count()+' / 4',`<div class="postcards">${rows}</div><p class="leadline">${text}</p><p class="dim">写真を選ぶと裏のメモが読めます。終章で全ての季節を訪ね直せます。</p>
  <div class="actions">${bt('close','戻る')}${photoButton()}${g.stage==='final'?bt('campSeasons','季節を選ぶ'):''}${count()===4?gold(g.photoEnding?'campEnd':'campRiddle',g.photoEnding?'記念写真を見る':'四枚の謎を解く','paw'):''}</div>`);
 }
 function riddle(){
  modal('四枚の写真に足りないもの',`<p class="leadline">「いつも」「撮ってる」「きみが」「まんなか」</p>
    <p class="leadline">三脚から噴水までは走って十秒。ソルとセレナの間には、ひとりぶんの空きがある。次の写真、どうやって撮ろう？</p>
    <div class="list">${['いつものようにスミレに頼む','タイマーを使ってスミレを真ん中に呼ぶ','二人が離れて時計塔を真ん中に写す'].map((v,i)=>bt('campAnswer:'+i,v,'','item')).join('')}</div><div class="actions">${bt('campBook','写真帳を確認する')}</div>`);
 }
 function ending(){
  if(!g.photoEnding){
   commit({photoEnding:true});ClubTracker.update(null,'学園マップ・四季の謎を解決');
  }
  orchestra.cue('join');
  modal('五枚目の写真',`<img src="assets/snowPhoto.webp" class="memoryPic" alt="冬の噴水前。ソルとセレナの間でスミレが笑っている。">
   <p class="leadline">「十、九、八……」スミレがカメラから走ってくる。雪に滑りかけた両手を、ソルとセレナがつかんだ。</p>
   <p class="leadline">「春からずっと、わたしの場所、空けててくれたの？」<br>「うん。……あっ、もう撮れちゃった！」</p>
   <p class="leadline">五枚目の裏には、三人の字で「また、来年も」。</p><div class="actions">${bt('campBook','写真帳に戻る')}${gold('close','学園へ','heart')}</div>`);
 }
 function act(a,i){
  if(a==='campMap'){open();return}
  if(!shown())return;
  if(a==='campStop'){stop();return}
  if(inMotion&&a!=='campLeave')return;
  switch(a){
   case 'campLeave':commit({stage:g.walk.origin||g.stage,walk:null});break;
   case 'campGuide':guide();break;
   case 'campLead':atWitness(i,witnessTalk);break;
   case 'campClub':pop.close();travel(3,false,()=>ClubRoom.open('room',g.walk.season));break;
   case 'campCourtyard':pop.close();if(g.walk.node!==4)travel(4);break;
   case 'campPhotoRoute':if(target()>=0){pop.close();travel(target(),false,talk)}break;
   case 'campVisit':visit();break;
   case 'campDetour':if(investigating())visit(true);break;
   case 'campHelp':modal('学園の歩き方',`<p class="leadline">建物か生徒を選ぶと、そこまで歩きます。十字ボタン、矢印キー、WASDでも小道を一歩ずつ進めます。明るい矢印の方向へ進めます。</p><p class="leadline">到着したら「話しかける」か「調べる」。キーボードでは決定キーと X が使えます。赤の「！」は四季の写真、青の「？」は事件の証言、緑の「✓」は記録済みです。両方の印が付いた生徒には、それぞれの話を聞けます。</p><p>「行き先」で聞き込みたい生徒を選ぶと、歩いて会いに行きます。地図の「調査手帳」から以前の会話も聞き直せます。</p><p class="leadline">中庭では「中庭さんぽ」で噴水の周りを歩き、猫の事件にも挑戦できます。写真の依頼は寄り道です。いつでも右上から本編へ戻れます。中庭で「調べる」を選ぶと、地下迷路の入り口を発見できます。</p><div class="actions">${bt('campGuide','行き先を選ぶ')}${gold('close','歩いてみる')}</div>`);break;
   case 'campGo':travel(i);break;
   case 'campStep':arrow(i);break;
   case 'campSite':if(g.walk.node!==sites[g.c])travel(sites[g.c]);else visit();break;
   case 'campTalk':talk();break;
   case 'campPast':historyTalk();break;
   case 'campWitness':witnessTalk();break;
   case 'campWait':speech(guest(),'……ありがとう。決めつけずに聞いてくれるんだね。じゃあ、最初に見たところから話すよ。',gold('campDirect','うん、聞かせて','book'),'少しだけ、肩の力が抜けた');break;
   case 'campDirect':look(current().ids.indexOf(guest()),true);break;
   case 'campFind':find();break;
   case 'campAccept':updatePhase(1);break;
   case 'campYard':pop.close();travel(4);break;
   case 'campGive':updatePhase(4);photo(g.walk.season);break;
   case 'campPhoto':photo(i);break;
   case 'campBook':book();break;
   case 'campSeasons':if(g.stage==='final')modal('思い出の季節を歩く',`<div class="list">${seasons.map((q,j)=>bt('campTime:'+j,`${q.name}　${q.title}${g.photos?.[j]===4?'　✓':''}`,'','item')).join('')}</div>`);break;
   case 'campTime':if(g.stage==='final')commit({walk:{node:g.walk.node,season:i}});break;
   case 'campRiddle':if(count()===4)riddle();break;
   case 'campAnswer':
    if(count()!==4)break;
    if(i===1)ending();
    else speech(1,'いつも写真を撮ってくれる子が、自分のアルバムには一枚も写ってないんだ。十秒あったら、何ができるかな。',gold('campRiddle','もう一度考える'),'セレナのヒント');
    break;
   case 'campEnd':if(g.photoEnding)ending();break;
  }
 }
 document.addEventListener('keydown',e=>{
  if(!shown()||e.altKey||e.metaKey||e.ctrlKey||pop.open||Family.visible())return;
  const i=({ArrowUp:0,ArrowLeft:1,ArrowDown:2,ArrowRight:3,KeyW:0,KeyA:1,KeyS:2,KeyD:3})[e.code];
  if(i!=null){e.preventDefault();arrow(i);return}
  if(e.key==='Escape'&&inMotion){e.preventDefault();stop();return}
  if(e.repeat||inMotion)return;
  if(e.key==='Escape'){e.preventDefault();act('campLeave')}
  else if(e.code==='KeyX'){e.preventDefault();find()}
  else if(['Enter',' '].includes(e.key)&&!e.target.closest('button')){e.preventDefault();talk()}
 });
 return {shown,show,act,readAt};
})();
