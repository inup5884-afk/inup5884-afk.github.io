"use strict";
// The index is derived from the game's actual saves, with no second copy or player names.
const ClubGuide=(()=>{
 const groups=['すべて','猫の目探偵団','放課後審議室','顧問の挑戦状','アナザー'];
 const label={
  cat:{intro:'始まり',field:'中庭を歩く',search:'絵を調べる',found:'発見',meet:'二人に伝える',team:'相棒と一緒に',puzzle:'仕掛けを解く',solved:'ひらめき',proof:'証拠を示す',reply:'二人の返事',last:'最後の推理',reveal:'解決編'},
  room:{intro:'事件の始まり',survey:'現場の調査',trial:'証言対決',puzzle:'再現実験',reveal:'真相を確認',choice:'最後の提案',ending:'後日談',search:'資料の調査',question:'議長の質問',scene:'審議の続き',decision:'最後の提案',extra:'おまけ',pair:'証言を比べる',bridge:'二人の証言',tapeA:'録音の調査',tapeB:'録音の調査',first:'原稿の確認',second:'取材記録',files:'放送室の調査',hearing:'生徒会の判決'},
  teacher:{intro:'出題',board:'勝負の途中',proof:'先生の反論',win:'先生の返事'},
  press:{proof:'取材資料を選ぶ',edit:'訂正文を選ぶ'},
  side:{intro:'始まり',investigate:'手がかりを探す',deduce:'推理',practice:'実践',choose:'選択',end:'結末を読む'}
 };
 function summarize({cats=[],rooms=[],teachers=[],papers=[],sides=[],bonus}){
  const entries=[],counts={room:0,teacher:0,side:0};
  function add(kind,i,group,state){
   const phase=kind==='press'?state?.step:state?.phase;
   if(typeof phase!=='string'||!Object.hasOwn(label[kind],phase))return;
   if(kind==='side'&&((phase==='intro'&&!state.page)||(phase==='end'&&state.page)))return;
   if(kind==='cat'&&phase==='intro'&&!state.page)return;
   entries.push({kind,i,group,action:label[kind][phase],code:({cat:10,room:20,teacher:30,press:40,side:50})[kind]+i});
  }
  cats.forEach((r,i)=>add('cat',i,1,r));
  rooms.forEach((r,i)=>{
   add('room',i,2,r);
   if(r?.ends?.length){counts.room++;add('press',i,2,papers[i])}
  });
  teachers.forEach((r,i)=>{
   if(r?.won)counts.teacher++;
   add('teacher',i,3,r);
  });
  sides.forEach((r,i)=>{
   counts.side+=r?.ends?.length||0;
   add('side',i,4,r);
  });
  if(counts.side===6&&bonus)entries.push({kind:'bonus',i:0,group:4,code:60,action:'後日談の続き'});
  return {entries,counts};
 }
 function progress(unlocked){
  let cats=[],bonus=false;
  try{
   const yard=Yard.progress();
   cats=BellFiles.migrate(yard).files;
   if(!Array.isArray(cats))cats=[];
  }catch{}
  if(unlocked)try{
   const p=Number(localStorage.getItem(sideKey+'bonus'));
   bonus=Number.isInteger(p)&&p>0&&p<sideBonus.length-1;
  }catch{}
  const rooms=Chamber.slots.map((_,i)=>Chamber.load(i+1));
  return summarize({cats:cats.slice(0,5),rooms,
   papers:rooms.map((r,i)=>r?.ends?.length?PressDesk.load(i+1):null),
   teachers:Mentor.slots.map((_,i)=>Mentor.load(i+1)),
   sides:unlocked?perspectives.map((_,i)=>sideRead(i)):[],bonus});
 }
 function menu(unlocked){
  const {entries,counts}=progress(unlocked);
  const divider=entries.length?bt('guidePaused:0',`番外編のつづき　${entries.length}件 ›`,'book','gdPaused'):'番 外 編';
  const room=counts.room?'読了 '+counts.room+'/9':'全９話';
  const teacher=counts.teacher?'勝利 '+counts.teacher+'/9':'全９局';
  return `<div class="sideLine">${divider}</div>
   ${bt('kittens','<i class="kitIcon"></i>猫の目探偵団 <small>'+esc(Yard.caption())+'</small>','','btn sideEntry kitEntry')}
   ${bt('chamber','放課後審議室 <small>'+room+'</small>','book','btn sideEntry')}
   ${bt('mentor','顧問の挑戦状 <small>'+teacher+'</small>','lens','btn sideEntry teachEntry')}
   ${unlocked?bt('another','アナザーストーリー <small>結末 '+counts.side+'/6</small>','heart','chip sideEntry gdSide'):''}`;
 }
 function tab(a,k,name,picked){
  return `<button type="button" data-act="${a}:${k}" class="gdTab" aria-pressed="${picked===k}">${name}</button>`;
 }
 function art(file,n){
  if(n===undefined)return `<i class="gdPic" style="background-image:url(assets/${file})"></i>`;
  return `<i class="gdPic gdCell" style="background-image:url(assets/${file});background-position:${n%2*100}% ${n>1?100:0}%"></i>`;
 }
 function row({kind,i,action,code,group}){
  const n=i+1;
  let pic,name,sub=groups[group]+'　';
  if(kind==='cat'){
   pic='<i class="gdPic gdCat" style="background-image:url(assets/bellCase'+n+'.webp)"></i>';
   sub+='第'+n+'話';name=BellFiles.cases[i].title;
  }else if(kind==='room'||kind==='press'){
   pic=`<i class="gdPic fileArt" style="background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></i>`;
   sub+=kind==='press'?'校正 '+n+'号':'第'+n+'話';name=kind==='press'?Bulletins[n].title:Chamber.titles[i];
  }else if(kind==='teacher'){
   pic=art('mentor.webp',i%2);sub+='第'+n+'局';name=Mentor.rounds[i].title;
  }else{
   const bonus=kind==='bonus';
   pic=bonus?art('caseSun.webp',3):art(sideArt(i)+'.jpg',[0,1,1][i]);
   name=bonus?'写真の裏の約束':perspectives[i].title;
   sub+=bonus?'後日談':cast[perspectives[i].id]+'の視点';
  }
  return bt('guideResume:'+code,`${pic}<span><small>${sub}</small><b>${name}</b><em>${action}</em></span><i aria-hidden="true">›</i>`,'','gdBookmark');
 }
 function shelf(filter=0,warning=''){
  const {entries}=progress(sideUnlocked());
  const enabled=groups.map((_,i)=>!i||entries.some(e=>e.group===i));
  if(!enabled[filter])filter=0;
  const tabs=enabled.filter(Boolean).length>2?`<div class="gdTabs gdFilters">${groups.map((g,i)=>enabled[i]?tab('guidePaused',i,g,filter):'').join('')}</div>`:'';
  modal('番外編のつづき',`<section class="gdShelf">
   ${warning?`<p class="bmNotice" role="alert">${warning}</p>`:''}
   <p class="gdNote">${entries.length?'途中の話を選ぶと、記録した場面から再開します。':'中断中の話はありません。'}</p>${tabs}
   <div class="gdEntries">${entries.filter(e=>!filter||e.group===filter).map(row).join('')}</div>
   <div class="actions">${chip('close','タイトルに戻る','home')}</div></section>`);
  focusTab('guidePaused',filter);
 }
 function jump(code){
  const e=progress(sideUnlocked()).entries.find(v=>v.code===code);
  if(!e)return shelf(0,'記録が変わりました。もう一度選んでください。');
  const n=e.i+1;
  pop.close();
  switch(e.kind){
   case 'cat':Yard.start(true);Bell.act('ygKit',e.i);break;
   case 'room':Chamber.open(n);Chamber.act('dcResume');break;
   case 'teacher':Mentor.shelf();Mentor.act('mtOpen',n);break;
   case 'press':PressDesk.act('pdOpen',n);break;
   case 'side':sideList();anotherAct('side',e.i);break;
   case 'bonus':sideList();anotherAct('sideBonus');break;
  }
 }
 function focusTab(a,i){
  pop.querySelector(`[data-act="${a}:${i}"]`)?.focus({preventScroll:true});
 }
 const topics=[
  {
   tab:'はじめに',photo:['chapter0.jpg',0],title:'二人で、最初の謎へ',
   quote:'一枚の手紙を拾った日が、クラブの始まり。',who:1,
   points:[
    ['主人公と名前を決める','「本編を始める」でソルかセレナを選び、手帳に載せる名前を入力しよう。選ばなかった方が、最初の相棒になるよ。'],
    ['本編の記録は３つ','新しい物語には空いている記録を選ぼう。途中からなら「つづきから」。前回の場面には印がつくよ。'],
    ['操作を試したいとき','練習事件「赤い封筒の配達人」で証言対決を、「ひとり足りない記念写真」で写真捜査を試せるよ。練習の進行は保存されません。']
   ],links:[0,1]
  },{
   tab:'事件調査',photo:['chapter1.jpg',0],title:'何に困っているの？',
   quote:'依頼を見返すと、確かめたいことが見えてくるよ。',who:1,
   points:[
    ['依頼から聞き込みへ','人物を選び、ソルとセレナで質問を切り替えてみよう。調査中も調査手帳の「依頼を見返す」から、始まりの場面と質問を読み返せるよ。'],
    ['３か所と３人を調べる','絵の印か「一覧」から選ぼう。数字の 1 ～ 6 や矢印で選んで Enter でも決定できるよ。証言の下線は追加の質問。第４話からは別の場所でも調べて、もう一度聞こう。'],
    ['写真の中にも手がかりが','「写真捜査」で細部を確かめて、気になるものを人に見せてみよう。話は調査手帳の「追記」に残るよ。写真は後回しでも大丈夫。']
   ],links:[2]
  },{
   tab:'証言対決',photo:['rebuttal.webp',0],title:'言葉と証拠を比べよう',
   quote:'一つの食い違いだけで、誰かを犯人と決めないで。',who:0,
   points:[
    ['気になる証言を揺さぶる','三つの証言を左右に送り、詳しく聞こう。「証拠を示す」でも証言を切り替えられるよ。×は試した組み合わせ。「気持ちを聞く」は一度きり。しぐさをよく見て声をかけよう。第５話まではどちらの道でも推理に進めるよ。第６話からは、話を聞けたあとも証拠で確かめよう。'],
    ['反論に答える','本編の第６話からは別の証拠を開き、根拠になる下線を選んで提示しよう。印をつけ直しても説得力は減らないよ。'],
    ['真相を組み立てる','推理の前に、ソルとセレナの説が割れるよ。片方を選び、証拠を一つ使って確かめよう。相棒と証拠をつなぎ、出来事を古い順に整理しよう。人物・仕掛け・動機を推理して、最後に相手の話も聞こう。仲間が増えると調査の相談ができるよ。推理を外しても、相手に会いに行けば一度だけ調べ直せるよ。']
   ],links:[1]
  },{
   tab:'番外編',photo:['mentor.webp',0],title:'今日はどの話で遊ぶ？',
   quote:'１話ずつ別に保存されるから、気になるところからでいいよ。',who:1,
   points:[
    ['猫の目探偵団　全５話','子猫のベルになって、匂いと音とすき間を調べよう。迷ったら「肉球メモ」を開いてね。「ひげの小事件」は解決後も写真帳から挑戦できるよ。'],
    ['放課後審議室　全９話','事件の証拠を示して、最後に二人へ提案しよう。結末を一つ読むと、その事件の表紙から「生徒会の赤鉛筆」で新聞を校正できるよ。'],
    ['顧問の挑戦状　全９局','先生の反論に答えると勝利。第３・７・８局は「手順を見る」で振り返ろう。見るだけなら★は残るよ。粒取りとつり橋では途中から別の手も試せるよ。']
   ],links:[3,4,5]
  },{
   tab:'学園生活',photo:['caseSun.webp',3],title:'校舎の向こう、噴水の下',
   quote:'タイトルの中庭と、本編から行く中庭。地下への鍵は本編にあるよ。',who:0,
   points:[
    ['学園マップ','本編の部室や調査中の「マップ」から出発。建物を選ぶか、十字ボタン・矢印・WASDで移動しよう。「行き先」で相手を選ぶと歩いて会いに行けるよ。赤い「！」は四季の写真の依頼。'],
    ['中庭と地下の迷路','中庭で光る肉球を追ってみよう。地下へは、本編から訪れた中庭の噴水へ。ネズミと勝負して握手帳を集めると、各階で出番の順番を推理できるよ。'],
    ['放課後の部室','歩く二人やベルと話そう。模様替えで置いた家具にも小さな事件が隠れているよ。部室と写真帖は共通。相関図では本編の記録を切り替えられるよ。']
   ],links:[6,7]
  },{
   tab:'記録と操作',photo:['reasoning.webp',0],title:'大切な続きの残し方',
   quote:'同じ真相を解き直すときと、新しい周を始めるときの違いも確認してね。',who:1,
   points:[
    ['保存と再開','本編は自動保存。部員手帳から「今すぐ保存」もできるよ。番外編はタイトルの「番外編のつづき」から途中の話へ。保存先はこのブラウザ。別の端末とは同期しません。'],
    ['再挑戦と次の周','「同じ真相で再挑戦」なら事件の答えは変わらないよ。全10話を終えて次の周へ進むと、まだ見ていない真相が優先されます。'],
    ['操作と時間の記録','クリック・タップで操作。会話は Enter やスペースでも送れます。「保護者」ではこのブラウザの最近90日間の時間や活動を日別に確認できます。名前や入力内容は活動ログに残りません。']
   ],links:[8]
  }
 ];
 const buttons=['本編を始める','練習事件へ','写真捜査の練習','猫の目探偵団','放課後審議室','顧問の挑戦状','部室へ','中庭さんぽ','保護者の手帳','アナザーへ','つづきから'];
 function open(index){
  const home=view==='title',unlocked=sideUnlocked();
  if(!Number.isInteger(index))index=home?0:g?.walk||g?.under?4:
   ['intro','brief','explore','witness','question','outpost','snapshot','probe'].includes(g?.stage)?1:
   ['compare','battle','hearing','timeline','reason','rethink','amends'].includes(g?.stage)?2:['after','end','final'].includes(g?.stage)?5:0;
  const t=topics[index];if(!t)return;
  const points=t.points.slice(),links=t.links.slice();
  if(index===3&&unlocked){
   points.push(['アナザーストーリー','本編後は別の３人の視点で調査できるよ。６つの結末を集めて、思い出の写真帳を開こう。']);
   links.push(9);
  }
  if(index===0&&home&&Bookmarks.latest(slots.map(read))>=0)links[0]=10;
  const controls=home?links.map(id=>bt('guideGo:'+id,buttons[id],'','chip')).join(''):chip('menu','部員手帳へ','book')+gold('close','ゲームに戻る','play');
  const info=home?'':`<div class="gdNow"><b>${chapterCaption(g)}</b>　${esc(bookmarkHint(g))}</div>`;
  modal('遊び方',`<section class="gdBook">
   <nav class="gdTabs" aria-label="知りたいこと">${topics.map((p,n)=>tab('guideTab',n,p.tab,index)).join('')}</nav>
   ${info}<div class="gdPages"><div class="gdCover">${art(...t.photo)}<h3>${t.title}</h3>
   <div class="gdQuote">${Players.expression(t.who,t.quote,index===0?3:0)}<span><b>${cast[t.who]}</b>${t.quote}</span></div></div>
   <div class="gdText">${points.map(([name,text])=>`<h4>${name}</h4><p>${text}</p>`).join('')}</div></div>
   <div class="actions">${controls}</div></section>`);
  focusTab('guideTab',index);
 }
 function go(id){
  if(view!=='title')return;
  pop.close();
  switch(id){
   case 0:common('new');break;
   case 1:Practice.run();break;
   case 2:Lens.act('lfStart');break;
   case 3:Yard.start(true);break;
   case 4:Chamber.shelf();break;
   case 5:Mentor.shelf();break;
   case 6:ClubRoom.open('room');break;
   case 7:Yard.start();break;
   case 8:Family.open();break;
   case 9:sideList();break;
   case 10:showSlots(false);break;
  }
 }
 return {open,go,menu,shelf,jump,progress,summarize};
})();
if(typeof module!=='undefined')module.exports=ClubGuide;
