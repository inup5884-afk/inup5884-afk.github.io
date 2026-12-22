"use strict";
const $=s=>document.querySelector(s), app=$('#app'), scene=$('#scene'), pop=$('#pop');
const cast=['ソル','セレナ','エトワール','ミシェル','アイリス','ノワール','レオ','ミオ','ルオ','フィオナ','レン','リオ','シオン','アルカ','スミレ'];
const ep=['誰もいない音楽室','図書室の黒い手紙','鏡の中のもう一人','呪われた文化祭','消えた優勝トロフィー','未来を告げる時計','消えた生徒会の記録','誰にも言えない秘密','八枚目の足あと','七不思議の最後の謎'], pics=['music','library','mirror','loc0','loc1','loc2','loc3','loc4','loc5','loc6'];
const icons={map:'<path d="M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3ZM8 3v15M16 6v15"/>',family:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',paw:'<g fill="currentColor" stroke="none"><ellipse cx="3.4" cy="10" rx="2.2" ry="3.1"/><ellipse cx="9" cy="6" rx="2.3" ry="3.1"/><ellipse cx="15" cy="6" rx="2.3" ry="3.1"/><ellipse cx="20.6" cy="10" rx="2.2" ry="3.1"/><path d="M4 17Q12 4 20 17C24 25 14 21 12 21S0 25 4 17Z"/></g>',lens:'<circle cx="14" cy="9.5" r="7.5"/><path d="m9 15-7 7m5-6 2 2M11 7q1-2 4-2"/>',book:'<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1ZM12 5v16"/>',play:'<path d="M6 3 20 12 6 21Z"/>',heart:'<path d="M12 21Q-1 12 3 6 7 1 12 7 17 1 21 6 25 12 12 21Z"/>',home:'<path d="m2 11 10-9 10 9M5 9v12h14V9M10 20v-7h4v7"/>',menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',sound:'<path d="M4 9h4l5-5v16l-5-5H4ZM17 8q4 4 0 8M20 5q6 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6"/>'};
const icon=k=>k?`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`:'';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const face=n=>n===14?'<span class="face lead left sumire"></span>':n>=10?`<span class="face newer" style="background-position:${(n-10)%3*50}% ${n<13?0:100}%"></span>`:n<2?`<span class="face lead ${n?'left':''}" aria-hidden="true"></span>`:`<span class="face" aria-hidden="true" style="background-position:${[,,50,75,100,0,25,0,25,100][n]}% ${[5,6,9].includes(n)?100:0}%"></span>`;
const bt=(a,t,ic='',cl='btn',off=false)=>`<button type="button" class="${cl}" data-act="${a}" ${off?'disabled':''}>${icon(ic)}${t}</button>`;
const gold=(a,t,i,d)=>bt(a,t,i,'btn gold',d), chip=(a,t,i)=>bt(a,t,i,'chip');
const dots=()=>Array.from({length:18},(_,i)=>`<i class="glow" style="left:${(i*13)%96}%;top:${(i*87)%97}%;animation-delay:-${i*1.32}s"></i>`).join('');
function draw(pic,body,css='dusk'){
 Players.mount(null);
 scene.innerHTML='';scene.dataset.pic=pic||'';
 let track;
 if(view==='focus')track=Lens.complete()?'friends':'mystery';
 else if(view==='practice')track=Practice.track();
 else if(view==='clubhouse')track='friends';
 else if(view==='yard')track=Yard.track();
 else if(view==='press')track=PressDesk.track();
 else if(view==='chamber')track=Chamber.track();
 else if(view==='mentor')track=Mentor.track();
 else if(view==='another')track=({intro:'sunset',choose:'trial',end:'friends',bonus:'friends',investigate:'mystery',deduce:'mystery',practice:'mystery'})[sideGame?.phase]||'sunset';
 else if(view==='rain')track=Rain.track();
 else if(view==='love')track=Love.track();
 else if(Burrow.active())track=g.cellar.victory?'friends':g.cellar.fight?(Cellar.enemy(g.cellar).boss?'moonrise':'trial'):'mystery';
 else if(!g||['prologue','first','founding','hub'].includes(g.stage))track='sunset';
 else if(view==='play'&&g.stage==='battle'&&!g.walk&&(!g.heard||g.verify)){
  const phase=g.cross?.phase;
  track=phase==='linked'?'friends':['counter','strike','answer'].includes(phase)?'pursuit':'trial';
 }else if(g.stage==='battle'&&g.heard&&!g.objection)track='friends';
 else if(['battle','timeline','reason','rethink','hearing'].includes(g.stage))track='trial';
 else if(g.stage==='amends'||g.stage==='end'&&g.end==='BAD')track='mystery';
 else track=['end','after','final'].includes(g.stage)?'friends':'mystery';
 orchestra.score(track);
 if(pic?.startsWith('@')){scene.innerHTML=unpack(pic);pic=null}
 if(pic?.startsWith('chapter')){scene.innerHTML=chapterImage(Number(pic.slice(7)));pic=null}
 if(pic?.startsWith('loc')){
  const id=Number(pic.slice(3)),i=id===8?7:id;
  scene.innerHTML=`<div class="env" style="background-image:url(assets/${id===8?'env2':'field'+Math.floor(i/4)}.jpg);background-position:${i%2*100}% ${Math.floor(i%4/2)*100}%"></div>`;pic=null
 }
 if(pic==='evening'){scene.style.backgroundImage='url(assets/evening.webp)'}else scene.style.backgroundImage=pic?`url(assets/${pic}.jpg)`:'none'; scene.className=css;
 app.innerHTML=body; window.scrollTo(0,0);preload();Family.sync();
}
function modal(title,body){
 pop.innerHTML=`<div class="spread"><h2 id="heading">${title}</h2><button class="close" data-act="close" aria-label="閉じる"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4L14 14M14 4L4 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>`+body;
 if(!pop.open)pop.showModal(); pop.scrollTop=0;ArtLoader.popup(pop);
}
let toastTimer;
function toast(t){let el=$('#alert');el.textContent=t;el.className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.className='',3100)}
const tone=notes=>orchestra.phrase(notes||[587,880]);
const soundButton=()=>chip('sound','設定',orchestra.levels.some(n=>n>0)?'sound':'mute');
function mixer(){
 const names=['BGM','効果音'];
 modal('音量と挿絵の設定',orchestra.levels.map((v,i)=>`<label class="slider">${names[i]}<input type="range" data-volume="${i?'se':'bgm'}" value="${Math.round(v*100)}" min="0" max="100"><output>${Math.round(v*100)}%</output></label>`).join('')+`${ArtLoader.option()}<p class="dim">設定はこのブラウザに保存します。</p><div class="actions">${bt('quiet','すべて消音')}${gold('close','決定')}</div>`);
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='name'){$('#nameCount').textContent=el.value.length+' / 12文字';el.setCustomValidity('')}
 if(el.dataset.volume){orchestra.volume(el.dataset.volume,Number(el.value)/100);el.nextElementSibling.textContent=el.value+'%'}
});
document.addEventListener('change',e=>{
 if(e.target.dataset.volume==='se')orchestra.cue('clue');
 if(e.target.id==='ecoArt'){
  const ok=ArtLoader.economy(e.target.checked);
  if(!ok)$('#ecoHint').textContent='保存できないため、このページを開いている間だけ適用します。';
 }
});
pop.addEventListener('close',()=>{
 ArtLoader.close(pop);
 if(view==='rain'&&pop.querySelector('[data-volume]'))Rain.syncCaptions();
});
let g=null,slot=-1,draft={lead:0,name:''},view='',pending=null;
const key=n=>'afterschool.mystery.v1.'+n, slots=[0,1,2];
let activeCopy,displayedSlots=[],saveError='';
function inspectSlot(i){
 try{return Bookmarks.inspect(localStorage,key(i))}
 catch{return {record:{error:true}}}
}
function read(i){return inspectSlot(i).record}
function save(target=slot,previous=activeCopy){
 if(!g||target<0)return false;
 const now=Date.now();
 let result;
 try{result=Bookmarks.write(localStorage,key(target),previous,g,now)}
 catch{result={error:'storage'}}
 saveError=result.error||'';
 if(saveError){
  toast(saveError==='changed'?'記録が変わったため保存を止めました。メニューの「今すぐ保存」を開いてください。':'保存できません。ブラウザの保存設定と空き容量をご確認ください。');
  return false;
 }
 activeCopy=result.raw;g.time=now;slot=target;
 return true;
}
function manualSave(goHome=false){
 pop.close();
 if(save()){
  if(goHome)title();else toast(`記録 0${slot+1} に保存しました`);
 }else if(saveError==='changed')saveElsewhere();
}
function saveElsewhere(){
 const empty=slots.filter(i=>!read(i));
 modal('記録が変わりました',`<p>別の画面で記録 0${slot+1} が更新されたか、削除されました。この画面からの自動保存を止めています。</p>
 <p class="note">${empty.length?'今の続きは、空いているところに保存できます。':'空きがありません。ここでタイトルへ戻ると、この画面の未保存の進行が消えます。'}</p>
 <div class="actions">${empty.map(i=>gold('rescue:'+i,`記録 0${i+1} に保存`,'book')).join('')}${bt('close','ゲームに戻る')}${bt('leaveUnsaved','保存せずに終了','','chip')}</div>`);
}
const RELEASE='2.28.0';
function chapterImage(i){
 return `<div class="chapterArt" style="background-image:url(assets/key${Math.floor(i/2)}.jpg);background-position:center ${i%2?'bottom':'top'}"></div>`;
}
function titleChapter(record){
 if(!record||['first','prologue','founding'].includes(record.stage))return -1;
 if(record.stage==='final'&&record.results?.length<ep.length)return record.results.length;
 return Number.isInteger(record.c)&&ep[record.c]?record.c:-1;
}
function title(){
 sideGame=null;view='title';g=null;slot=-1;activeCopy=undefined;displayedSlots=[];saveError='';
 const unlocked=sideUnlocked();
 const records=slots.map(read),resume=records[Bookmarks.latest(records)];
 const c=titleChapter(resume);
 const caption=resume?chapterCaption(resume):'';
 draw(c<0?'evening':'chapter'+c,`${dots()}<div class="titletools">${chip('practice','練習','lens')}${chip('clOpen','部室','home')}${chip('garden','中庭さんぽ','map')}${soundButton()}${chip('help','遊び方','book')}${chip('parents','保護者','family')}</div>
 <div class="homebox arrive"><div class="brand20"><div class="brandOver">AFTER SCHOOL MYSTERY CLUB</div><h1 class="wordmark"><span>${icon('paw')}放課後</span>ミステリー<span>クラブ${icon('lens')}</span></h1><p class="tag">謎を解くたび、仲間が増える。</p></div>
 <div class="homeMenu">${caption?`<div class="currentCase">${caption}</div>`:''}
 ${resume?gold('load','つづきから','book')+bt('new','本編を始める','paw'):gold('new','本編を始める','paw')+bt('load','つづきから','book','btn',true)}
 ${ClubGuide.menu(unlocked)}</div></div>
 ${bt('version','本編 全10話　◆　Ver. '+RELEASE,'','colophon')}`,'home launch');
}
function releaseNotes(){
 modal('バージョン情報',`<div class="over">TEST PLAY　／　Ver. ${RELEASE}</div><h3>放課後ミステリークラブ</h3>
 <p class="leadline">全10話に各3通りの真相。登場人物と過ごした放課後を、事件図鑑に残せます。</p>
 <div class="list"><div class="item"><span><b>Ver. 2.28.0　／　廊下のだれか</b>第1～3話のあと、部室の扉に手紙が届きます。三枚を見比べて返事をすると、第4話のあとに、扉をはさんで「ようこそ」の合図を交わせます。</span></div><div class="item"><span><b>Ver. 2.27.0　／　推理のあとで</b>推理を外しても、そこで終わりではありません。傷つけた相手に会いに行き、食い違う記録を見つけて、もう一度推理できます。かける言葉で、相手の返事も変わります。</span></div><div class="item"><span><b>Ver. 2.26.0　／　割れるふたりの推理</b>推理の前に、ソルとセレナが別々の説を出します。確かめられるのは片方だけ。証拠を一つ選んで比べてみよう。ふたりとも外れていることもあります。</span></div><div class="item"><span><b>Ver. 2.25.1　／　証拠で確かめる</b>第６話からは、気持ちを聞けたあとも証拠で確かめてから推理に進みます。</span></div><div class="item"><span><b>Ver. 2.25.0　／　ふたつの道</b>証言対決で「証拠を示す」と「気持ちを聞く」が別々の道になりました。気持ちを聞けるのは一度だけ。しぐさを見て声をかけよう。詳しい事情は、推理のあとに本人が話してくれます。</span></div><div class="item"><span><b>Ver. 2.24.0　／　最後の放課後</b>終章に、過ごし方を選べる新しい場面を追加しました。これまでの関係と推理で、８つの結末に分かれます。終章まで進んだ記録でも、部室から始められます。</span></div><div class="item"><span><b>Ver. 2.23.0　／　仲間の証言</b>仲間が事件の関係者になったら、「信じて任せる」か「みんなと同じように聞く」かを選べます。人物か仕掛けのどちらか一方だけ合っていた推理は、伝える前に一度だけ選び直せます。</span></div><div class="item"><span><b>Ver. 2.22.0　／　部室の手紙</b>すれ違った相手や協力者から、後日手紙が届きます。返事を選んで部室へ誘ってみよう。入部した日のやりとりは、部員に話しかけると読み返せます。</span></div><div class="item"><span><b>Ver. 2.21.0　／　ふたりの答え合わせ</b>事件記録から相棒と証拠を見直せます。全30真相に人物と仕掛けの問いを用意。仲間を誘う会話と協力を頼んだときの返事も変わります。</span></div><div class="item"><span><b>Ver. 2.20.0　／　ひと目で調査</b>現場の「一覧」で、手がかりと聞き込み先を写真から選べます。数字の 1 ～ 6 と矢印で対象を選び、Enter で決定。調査を終えると選んだ場所に戻ります。</span></div><div class="item"><span><b>Ver. 2.19.0　／　挿絵の読み込み</b>今の場面を先に表示。挿絵の読込に失敗したときは、その場で取り直せます。通信量が気になるときは「設定」で先読みをオフにできます。</span></div><div class="item"><span><b>Ver. 2.18.0　／　放課後の道しるべ</b>タイトルの「番外編のつづき」に途中の話が集まります。挿絵つきの「遊び方」では、調査や対決で今やることを確かめられます。</span></div><div class="item"><span><b>Ver. 2.17.0　／　トキ先生の対局ノート</b>天秤・粒取り・つり橋の手順を一手ずつ再現。粒取りとつり橋では途中から別の手も試せます。全９局で相棒の助言と先生の返事を見直しました。</span></div><div class="item"><span><b>Ver. 2.16.0　／　生徒会の赤鉛筆</b>放課後審議室の各話に、事件後の新聞をめぐる対決が登場。誤報を見つけ、資料をそろえて訂正しよう。９号すべて校了で「十枚目の原稿」を読めます。</span></div><div class="item"><span><b>Ver. 2.15.0　／　三人の放課後</b>本編後のアナザーストーリーで、スミレの写真、エトワールの八拍、ミオの席に挑戦。６つの結末を写真帳にそろえると「写真の裏の約束」が読めます。</span></div><div class="item"><span><b>Ver. 2.14.0　／　ふたりで聞く依頼</b>全10話に、ソルとセレナで聞き分ける60通りの短い会話が加わりました。気になる相手から聞き込めます。調査中は手帳から依頼と導入を読み返せます。</span></div><div class="item"><span><b>Ver. 2.13.0　／　最初の手紙</b>空き教室の３か所をソルとセレナで調べよう。事件のあとに残る金の肉球を手帳でこすると、８人の小さな思い出と、もう一つのお話が見つかります。</span></div><div class="item"><span><b>Ver. 2.12.0　／　放課後のしおり</b>「つづきから」で前回の記録と次の行動を確認できます。上書きの前に名前と進み具合を見比べられます。</span></div><div class="item"><span><b>Ver. 2.11.0　／　１日のプレイ記録</b>保護者の手帳で日付を選ぶと、その日の遊び方別の時間、プレイした時間帯、活動ログが開きます。その日だけのCSVも保存できます。</span></div><div class="item"><span><b>Ver. 2.10.0　／　星祭りの握手帳</b>地下迷路で勝負した19種類のネズミと握手しよう。全員の証言から星祭りの出番を推理すると、各階の曲を聴けます。５曲そろうと大合奏へ。</span></div><div class="item"><span><b>Ver. 2.9.0　／　ひげの小事件</b>「猫の目探偵団」に、ソルとセレナの小さな秘密を解く５つの寄り道が登場。あの写真で別のしぐさを試すと、子猫だけの発見があるかも。</span></div><div class="item"><span><b>Ver. 2.8.0　／　放課後の待ち合わせ</b>学園マップの「行き先」から、証言を聞きたい子や部室を選べるようになりました。地図の青い「？」は事件の聞き込み、赤い「！」は四季の写真の依頼です。</span></div><div class="item"><span><b>Ver. 2.7.0　／　決め手を示せ</b>第6話からの反論では、証拠の中のどの言葉が決め手かまで選びます。相棒が選んだ箇所に合わせて考え直すきっかけをくれます。</span></div><div class="item"><span><b>Ver. 2.6.0　／　気になるひとこと</b>証言の下線を選んで、その言葉を聞き返そう。全10話の真相ごとに4つ、計120のやりとりを追加。聞き返した内容は手帳の「証言」に残ります。</span></div><div class="item"><span><b>Ver. 2.5.0　／　スミレの写真捜査</b>各話で一枚の写真から物を探し、気になる人に見せてみよう。真相ごとに違う証言と後日談は全部で30通り。練習に『ひとり足りない記念写真』も登場。</span></div><div class="item"><span><b>Ver. 2.4.0　／　ふたりの推理</b>タイトルの「練習」でベルの事件『赤い封筒の配達人』に挑めます。証拠を開いたまま証言を切り替え、気になる言葉を揺さぶれます。相棒の助言が変わり、第6話からは二つの証拠をつないで考える場面が加わります。</span></div><div class="item"><span><b>Ver. 2.3.0　／　動き出す放課後</b>中庭と学園マップで二人が歩き、ベルとふれあえます。タイトルの「部室」から模様替え、人物相関図、四季の謎や隠しイベント、12枚の写真帖を楽しめます。</span></div><div class="item"><span><b>Ver. 2.2.0　／　子猫の写真帳</b>猫の目探偵団の全５話を改稿。絵を調べて４つの手がかりを集め、音や光の仕掛けを解こう。相棒ごとの結末、写真帳、寄り道の小話と春の後日談を追加しました。本編では会話履歴から台詞を選んで読み直せます。</span></div><div class="item"><span><b>Ver. 2.1.0　／　猫の目探偵団と中庭さんぽ</b>青い首輪の子猫で遊ぶ特別編は全５話。中庭では生徒会との公開審議、怪盗の追跡、全国推理大会、仲間の相談、学園新聞、夜の七不思議とトキの記憶が待っています。</span></div><div class="item"><span><b>Ver. 2.0.0　／　二つの番外編</b>放課後審議室は全９話。事件の記録を開くと、読了した物語のテーマがわかります。顧問の挑戦状ではトキ先生と９番勝負。どの話からでも遊べます。</span></div><div class="item"><span><b>以前の特別編を遊んだ方へ</b>Ver. 1.8.0 の事件は「青い封筒の行方」、Ver. 1.9.0 の事件は「雨音の切れ目」から、同じブラウザで続きを遊べます。</span></div><div class="item"><span><b>Ver. 1.7.0　／　最後の拍手</b>学園と地下を小さなソルとセレナが歩きます。地下の通路でネズミとばったり！　勝負の後は移動を再開できます。装備の比較と大技の予告を強化。宝箱25個で秘密の後日談が開きます。</span></div><div class="item"><span><b>Ver. 1.6.1　／　金の宝箱</b>各階にひとつ、アクセサリーが入った金の宝箱を追加。武器と一緒に装備できます。クリアした階は「宝箱を探す」で再戦せずに探索できます。</span></div><div class="item"><span><b>Ver. 1.6.0　／　星降る庭の探検隊</b>地下が全５階に。部員とチームを組み、19種類のネズミに挑もう。階の主は第二形態に変身！　装備の特殊効果、呪文、専用曲を追加し、レベル上限を30に拡張しました。</span></div><div class="item"><span><b>Ver. 1.5.0　／　四季の学園マップ</b>部室や調査先から、六つの場所へ。生徒に話しかけて証言や後日談を聞き、中庭のスミレと四季の写真を集めよう。終章では好きな季節を歩けます。噴水の下には、ネズミたちの地下迷路が……？</span></div><div class="item"><span><b>Ver. 1.4.0　／　保護者の手帳</b>本編・短編のプレイ時間と進行履歴をこのブラウザに自動で記録。タイトルの「保護者」から日別・話別に確認できます。</span></div><div class="item"><span><b>Ver. 1.3.0　／　もうひとつの放課後</b>各話に追加の現場と聞き込み、真相ごとの一枚絵が登場。第7話では生徒会と公開審議へ。終章に着くと、別の人物で遊べる短編が開きます。</span></div><div class="item"><span><b>話ごとのタイトルイラスト</b>最後に保存した記録に合わせて絵が変わります。部室では次の話の絵になります。事件図鑑からも見返せます。</span></div>
 <div class="item"><span><b>証言と証拠の照合</b>証拠を選ぶと中身を確認できます。推理を伝える前に、選び直したい答えだけ修正できます。</span></div>
 <div class="item"><span><b>第6話からの時系列推理</b>手帳を頼りに出来事を並べましょう。第9話からは必要な手順も一つ増えます。</span></div></div>
 <div class="actions">${gold('close','閉じる')}</div>`);
}
function profile(){
 view='profile';
 draw('room',`<form class="panel paper center arrive" id="profile"><div class="over">AFTER SCHOOL MYSTERY CLUB</div>
 <h2>主人公を選ぼう</h2><p class="note">どちらを選んでも、二人でクラブを結成します。</p>
 <div class="pick">${[1,0].map(n=>`<button type="button" data-act="lead:${n}" aria-pressed="${n===draft.lead}">${face(n)}<b>${cast[n]}</b><small>${n?'相手の言葉をよく聴く':'細かな違いを見つける'}</small></button>`).join('')}</div>
 <div class="nameField"><div class="spread"><label for="name">プレイヤー名</label><small id="nameCount">${draft.name.length} / 12文字</small></div><input id="name" required maxlength="12" aria-describedby="nameCount nameNote" autocomplete="off" placeholder="好きな名前を入力" value="${esc(draft.name)}"><small id="nameNote">手帳とセーブ画面に表示します。</small></div>
 <div class="actions">${bt('title','戻る')}<button class="btn gold" type="submit">${icon('book')}保存先を選ぶ</button></div>
 </form>`);
}
function locationText(r){if(r.under&&r.cellar)return '地下'+((r.cellar?.floor??0)+1)+'階　'+Cellar.floor(r.cellar).name;if(r.walk&&['hub','final','explore','outpost'].includes(r.stage))return (Campus.seasons[r.walk.season]?.name||'春')+'の学園マップ　'+(Campus.places[r.walk.node]||'噴水の小道');return ['prologue','first','founding'].includes(r.stage)?'序章　クラブ結成':r.stage==='final'?'終章　放課後の部室':r.stage==='hub'?'部室　次は第'+(r.c+1)+'話':`第${r.c+1}話　${ep[r.c]}`}
function chapterCaption(r){
 if(r.stage==='final'&&r.results.length>=ep.length)return '終章　放課後の部室';
 const c=titleChapter(r);
 return c<0?'序章　放課後の小さな謎':`第${c+1}話　${ep[c]}`;
}
function bookmarkHint(r){
 if(Finale.active(r))return Finale.progress(r);
 if(Split.active(r))return '推理の前 ・ ふたりの説を確かめる';
 if(Heart.active(r))return '証言対決 ・ 相手の気持ちを聞く';
 return Bookmarks.progress(r,{
  location:locationText(r),area:fieldCases[r.c]?.map,
  witness:cast[cases[r.c]?.ids[r.witness]]||'相手'
 });
}
function bookmark(i,r,latest){
 const c=titleChapter(r);
 const picture=c<0?'<span class="bmDusk"></span>':chapterImage(c);
 return `<span class="bmScene" aria-hidden="true">${picture}</span>
 <span class="bmHeading"><b>0${i+1}</b>${latest?'<strong>前回</strong>':''}<small>${Bookmarks.stamp(r.time)}</small></span>
 <span class="bmPlayer"><bdi>${esc(r.name)}</bdi><small>${cast[r.lead]} ・ ${Number(r.round)||1}周目</small></span>
 <span class="bmCase">${chapterCaption(r)}</span><span class="bmHint">${icon('paw')}${esc(bookmarkHint(r))}</span>`;
}
function showSlots(newGame,notice=''){
 displayedSlots=slots.map(inspectSlot);
 const last=Bookmarks.latest(displayedSlots.map(s=>s.record));
 const list=displayedSlots.map(({record:r},i)=>{
  const action=(newGame?'create:':'resume:')+i;
  if(!r||r.error)return bt(action,`<b>0${i+1}</b>${r?'記録を読み込めません':newGame?'ここに保存する':'空きデータ'}`,'','bmEmpty',!!r||!newGame);
  return bt(action,bookmark(i,r,i===last),'','bmSlot'+(i===last?' bmRecent':''));
 }).join('');
 modal(newGame?'保存先を選ぶ':'つづきから',`${notice?`<p class="bmNotice" role="alert">${notice}</p>`:''}
 ${newGame?`<p class="bmDraft">${face(draft.lead)}<span><bdi>${esc(draft.name)}</bdi>　／　${cast[draft.lead]}</span></p>`:''}
 <div class="bmList">${list}</div><p class="bmNote">進み具合と時間は、このブラウザに自動保存します。別の端末とは同期しません。時間は「保護者」で確認できます。</p>`);
}
function selectedSlot(i,newGame){
 const entry=inspectSlot(i);
 if(entry.record?.error||entry.raw!==displayedSlots[i]?.raw){
  showSlots(newGame,'記録が変わりました。内容を確認して、もう一度選んでください。');
  return null;
 }
 return entry;
}
function create(i,allow=false){
 const entry=selectedSlot(i,true);
 if(!entry)return;
 if(entry.record&&!allow){
  modal('上書きの確認',`<div class="bmSlot">${bookmark(i,entry.record,false)}</div>
  <p class="bmDraft">${face(draft.lead)}<span><small>新しい記録 0${i+1}</small><bdi>${esc(draft.name)}</bdi>　／　${cast[draft.lead]}</span></p>
  <p class="bmNotice">上書きすると、以前の進行と事件図鑑は戻せません。</p>
  <div class="actions">${gold('choose','選び直す')}${bt('overwrite:'+i,'上書きする')}</div>`);
  return;
 }
 g={version:1,name:draft.name,lead:draft.lead,members:[0,1],friends:[],results:[],album:[],round:1,c:0,stage:'prologue',page:0,partner:null};
 if(!save(i,entry.raw)){
  g=null;slot=-1;showSlots(true,'保存できませんでした。保存先とブラウザの空き容量を確認してください。');return;
 }
 displayedSlots=[];pop.close();tone();render();toast('記録 0'+(slot+1)+' に保存しました');
}
function resumeGame(i){
 const entry=selectedSlot(i,false);
 if(!entry?.record)return;
 slot=i;g=entry.record;activeCopy=entry.raw;displayedSlots=[];pop.close();
 if(g.stage==='final'&&g.results.length<10){g.c=g.results.length;g.stage='hub'}
 if(g.stage==='intro'&&g.page>=intro().length)g.page=0;
 if(g.stage==='after'&&g.page>=afterLines().length)g.page=0;
 if(Finale.reading(g)&&g.page>=Finale.lines(g).length)g.page=0;
 // Saves from before 2.23.0 may have a suspect as the investigation partner.
 if(g.stage!=='hub'&&Bonds.involved(g.c,g.partner))g.partner=-1;
 save();render();
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='profile')return;
 e.preventDefault();const el=$('#name');draft.name=el.value.trim();
 if(!draft.name){el.setCustomValidity('名前を入力してください');el.reportValidity();return}
 showSlots(true);
});
function common(action,i){
 switch(action){
 case 'version':releaseNotes();break;
 case 'practice':Practice.run();break;
 case 'tryLead':Practice.begin(i);break;
 case 'parents':pop.close();Family.open();break;
 case 'title':pop.close();title();break;
 case 'help':ClubGuide.open();break;
 case 'guideTab':ClubGuide.open(i);break;
 case 'guideGo':ClubGuide.go(i);break;
 case 'guidePaused':ClubGuide.shelf(i);break;
 case 'guideResume':ClubGuide.jump(i);break;
 case 'sound':mixer();break;
 case 'quiet':orchestra.volume('bgm',0);orchestra.volume('se',0);mixer();break;
 case 'new':draft={lead:0,name:''};profile();break;
 case 'lead':
  draft.lead=i;
  document.querySelectorAll('#profile .pick button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.act==='lead:'+i)));
  break;
 case 'load':showSlots(false);break;
 case 'choose':showSlots(true);break;
 case 'create':case 'overwrite':create(i,action==='overwrite');break;
 case 'resume':resumeGame(i);break;
 case 'close':pop.close();document.querySelectorAll('[data-act=sound]').forEach(el=>el.outerHTML=soundButton());break;
 default:return false;
 }return true;
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-act]');if(!el||el.disabled)return;
 const [action,id]=el.dataset.act.split(':'),i=Number(id);
 FieldDesk.remember(el,e.detail===0);
 if(view==='rain'&&action==='sound')Rain.clearSound();
 if(!['rainPlay','blListen','blMove','sideNote','sidePlay','sideSong'].includes(action))orchestra.cue(['next','further','claim'].includes(action)?'paper':'click');
 if(!common(action,i)&&!Lens.act(action,i)&&!ClubRoom.act(action,i)&&!Yard.act(action,i)&&!PressDesk.act(action,i)&&!Chamber.act(action,i)&&!Mentor.act(action,i)&&!Rain.act(action,i)&&!Love.act(action,i)&&!Cross.act(action,i)&&!anotherAct(action,i)&&g&&view==='play')act(action,i);
})

function prologue(){
 return [[null,'放課後。空き教室の前で、二人の手が同じ封筒に伸びた。赤い肉球の封ろう。宛名は、ソルとセレナ。'],
 [g.lead,`「七つ目の不思議。${Letter.message}」……${g.lead?'あれ？　わたし、先生にしかここに来るって言ってないよ。':'僕のほかに、ここで謎を調べたい子がいたんだ。'}`],
 [null,'ドアの向こうで、重いものが床をこすった。二人はぴたりと耳を伏せた。','ガタンッ！'],
 [1,'ひゃっ！　……あ、ソルの耳、もう立ってる。'],
 [0,'怖いけど、それより気になる。開けるよ。いち、にの……'],
 [null,'昨日は一脚しかなかった椅子が、二脚。机の上には二つのカップ。なのに、部屋はしんと静まり返っている。','増えてる!?'],
 [1,'あのカップ、わたしが先生に貸したやつだ。……ねえ、まだ湯気が出てるよ。'],
 [0,'音がしたときから、僕らはずっと廊下にいた。出入り口はここだけだ。窓のほうは……あれ？'],
 [1-g.lead,g.lead?'セレナ、窓の鍵と、ガラスに映ってるもの。両方見てくれる？':'ソル、わたしたちのほかに、もう一人いる気がする。ちょっと一緒に調べてくれる？']];
}
function founding(){
 return [[null,'「見つかったか」。ドアの陰からトキ先生が、三つ目のカップを持って顔を出した。','先生！？'],
 [0,'先生、あの椅子を運んだの？　……じゃあ、この二つのカップは？'],
 [null,'「昨日、二人が別々にここへ来たね。謎を調べる場所がほしいって。一脚しかなかったら、どっちかが帰っちゃうだろう？」'],
 [1,'わたし、昨日も廊下で待ってたんだ。中に人がいたから、あきらめて帰ろうかと思って。'],
 [0,'それ、僕だ。……明日は隣を空けておくよ。二人でミステリークラブ、始めない？'],
 [14,'あっ、もう笑ってる。……間に合った！　写真係のスミレです。記念に一枚、いいかな？'],
 [1,'もちろん！　ねえ、スミレもこっちに来て。先生、シャッターお願いしてもいいですか？'],
 [null,'ちん、と二つのカップが鳴った。部員はソルとセレナの二人。手帳の最初のページには、赤い封ろうの手紙を挟んだ。','クラブ結成！']];
}
function reactionText(fx){
 if(!fx)return '';
 const gentle=/結成|入部|ありがとう|解決|解明|一緒/.test(fx);
 orchestra.cue(gentle?'join':fx.includes('ポーン')?'piano':'shock');
 return `<div class="impact ${gentle?'happy':''}" aria-live="polite"><strong>${fx}</strong><div>${[1,0].map(i=>`<span class="mini" style="--px:${(i===1?22.6:77.4)+(gentle?-10.6:0)}%"></span>`).join('')}</div></div>`;
}
function header(t){const map=['explore','outpost'].includes(g.stage)?chip('campMap','マップ','map'):'';return `<div class="top"><span class="label">${icon('paw')}${t}</span><div class="row">${map}${chip('book','手帳','book')}${chip('menu','メニュー','menu')}</div></div>`}
function story(lines,pic,t){
 const [id,line,fx]=lines[g.page],last=g.page===lines.length-1;
 pic=sceneFor(lines)||pic;
 const skip=g.stage==='prologue'?'推理へ':g.stage==='intro'?'依頼を確認':'場面を送る';
 draw(pic,header(t)+reactionText(fx)+`<div class="novel"><div class="spread"><div class="readPosition">${g.page?chip('readAt:'+(g.page-1),'‹ 前へ'):''}<span>${g.page+1} / ${lines.length}</span></div><div class="row">${pic.startsWith('@')?chip('hideArt','挿絵'):''}${chip('log','会話履歴')}${chip('skip',skip)}</div></div>
 <button class="line paper arrive" data-act="next">${Players.expression(id,line)}<span><b>${id==null?'放課後':cast[id]}</b>${line}</span><span class="advance">${last?'次へ':'▼'}</span></button></div>`,pic.startsWith('@')?'storyScene':'');
}
function forward(){
 switch(g.stage){
 case 'prologue':return commit({stage:'first',page:0});
 case 'founding':return commit({stage:'hub',page:0});
 case 'intro':return commit({stage:'brief',page:0});
 case 'after':return invitePrompt();
 case 'final':if(Finale.reading(g))Finale.forward();
 }
}
function render(){
 view='play';
 if(Burrow.active())return Burrow.show();
 if(Walk.shown())return Walk.show();
 if(g.stage==='prologue')story(prologue(),g.page<2?'titleFinal':'room','序章　小さな謎');
 else gameView();
}
function commit(changes={}){$('#alert').className='';Object.assign(g,changes);save();pop.close();render()}
function act(a,i){
 if(a.startsWith('rq'))return Requests.act(a,i);
 if(a.startsWith('seal'))return Letter.act(a,i);
 if(/^tr[A-Z]/.test(a))return Trail.act(a,i);
 if(a.startsWith('bur'))return Burrow.act(a,i);
 if(a.startsWith('camp'))return Walk.act(a,i);
 switch(a){
 case 'menu':modal('部員手帳',`<div class="item">${face(g.lead)}<span><b><bdi>${esc(g.name)}</bdi>　／　${cast[g.lead]}</b>記録 0${slot+1}　${chapterCaption(g)}<br><small>${esc(bookmarkHint(g))}</small></span></div><div class="actions">${soundButton()}${chip('help','遊び方')}${chip('album','事件図鑑')}${Letter.link()}${chip('lfAlbum','捜査写真帳','book')}${chip('clChart','相関図','heart')}${chip('version','Ver. '+RELEASE)}${chip('parents','保護者用管理','family')}</div><div class="actions">${bt('manual','今すぐ保存')}${gold('backhome','保存してタイトルへ','home')}</div>`);break;
 case 'manual':case 'backhome':manualSave(a==='backhome');break;
 case 'rescue':
  if(save(i,null)){pop.close();Family.sync();toast('記録 0'+(i+1)+' に保存しました。ここから自動保存を再開します。')}
  else if(saveError==='changed')saveElsewhere();
  break;
 case 'leaveUnsaved':modal('保存せずに終了する？',`この画面で保存できなかった進行が消えます。<div class="actions">${gold('close','ゲームに戻る')}${bt('title','保存せずにタイトルへ')}</div>`);break;
 case 'log':{
  const lines=getLines();
  modal('会話履歴',`<p class="dim">読み返したい台詞を選ぶと、その場面に戻ります。</p><div class="readHistory">${lines.slice(0,g.page+1).map(([id,l],j)=>bt('readAt:'+j,`<b>${j+1}　${cast[id]||'放課後'}</b>${l}`,'','historyLine'+(j===g.page?' current':''))).join('')}</div>`);
  pop.scrollTop=pop.scrollHeight;
  break;
 }
 case 'readAt':if(Number.isInteger(i)&&i>=0&&i<=g.page)commit({page:i});break;
 case 'skip':case 'next':if(a==='next'&&g.page<getLines().length-1)commit({page:g.page+1});else forward();break;
 default:gameAct(a,i);
 }
}
function getLines(){return g.stage==='prologue'?prologue():g.stage==='founding'?founding():g.stage==='after'?afterLines():Finale.reading(g)?Finale.lines(g):intro()}
document.addEventListener('keydown',e=>{
 if(FieldDesk.navigate(e))return;
 if(e.key==='ArrowLeft'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat&&!Family.visible()&&!pop.open){
  const back=$('.readPosition [data-act^="readAt:"],[data-act=sidePrev],[data-act=pdPrev],[data-act=blPrev],[data-act=clPrev]');
  if(back){e.preventDefault();back.click();return}
 }
 if(Walk.shown()||Family.visible()||!['Enter',' '].includes(e.key)||e.repeat||pop.open||document.activeElement!==document.body)return;
 const advance=$('[data-act=next],[data-act=sideNext],[data-act=further],[data-act=listen],[data-act=floor],[data-act=xNext],[data-act=loveNext],[data-act=rainNext],[data-act=ygNext],[data-act=blNext],[data-act=clNext],[data-act=dcNext],[data-act=pdNext],[data-act=mtNext],.finishLetter .btn[data-act^="mtPage:"]');
 if(advance){e.preventDefault();advance.click()}
});
const current=()=>cases[g.c], variant=()=>current().variants[g.v],anchor=()=>current().ids[0];
const skills=['観察','聞き取り','音の分析','記録の照合','矛盾の整理','聞き込み','現場検証','直感','状況整理','心情理解','機器の検証','足跡の確認','記録照会','実験'];
function castFor(c){return c===4?[6,11]:c===5?[10,13]:[cases[c].ids[0]]}
function members(){return [...g.members].sort((a,b)=>a===1?-1:b===1?1:a-b).map(n=>bt('chat:'+n,Players.expression(n,'',0)+`<span>${cast[n]}</span>`,'','person')).join('')}
function hub(final=false){
 if(final)sideUnlocked();
 const count=g.members.length;
 const note=count===2?'机を寄せた小さな部室。カップはまだ二つ。':count<4?'机の上に調査ノートが一冊増えた。':count<8?'調査ボードに、みんなの集めた手がかりが並ぶ。':'お菓子にソファ、壁一面の思い出。机を寄せて、次の謎を待とう。';
 const ending=count<4?'扉の向こうで、ためらいがちに床が鳴る。二人は黙って、椅子を一つ空けた。':count<10?'「もう一脚、借りてこようよ」あの日と同じ音に、今度はみんなが笑い出した。':'「ソルも早く！」セルフタイマーの前でセレナが手を振る。あの日の二脚を囲むのは、'+count+'人の仲間と、これから誰かが座る一脚。';
 const photo=[2,3,4].every(n=>g.members.includes(n));
 const board=g.members.length===3?'<aside class="board">'+g.results.slice(0,3).map((r,i)=>'<img alt="" src="assets/'+pics[r.c]+'.jpg" style="rotate:'+(i%2?-6:4)+'deg">').join('')+'</aside>':'';
 draw(count>=8?'loc8':count>=4?'loc7':'room',board+header(final?'終章　記念の一枚':'ミステリークラブ')+dots()+`<section class="club arrive ${count>5?'many':''}"><div class="kicker">${g.round} 周目　／　部員 ${count} 人</div>
 <h2>${final?'放課後は、ここで。':`<small>第 ${g.c+1} 話</small>${ep[g.c]}`}</h2>
 <p>${final?Finale.after(g)||ending:ClubRoom.description()||note}</p>
 <div class="people">${members()}</div><p class="hint">部員を選ぶと会話できます</p>
 <div class="campus">${chip('clOpen','部室で過ごす','home')}${chip('clChart','相関図','heart')}${chip('garden','中庭さんぽ','map')}${chip('chamber','放課後審議室','book')}${chip('mentor','顧問の挑戦状','lens')}${Cellar.allChests(g.cellar)?chip('burEncore:0','最後の拍手','book'):''}${g.starMedal?bt('burMedal',Burrow.portrait('medal')+'星祭りのメダル','','chip prizeChip'):''}${g.moonBell?bt('burPrize',Burrow.portrait('bell')+'月灯りの鈴','','chip prizeChip'):''}${chip('sumire','学園の友人　スミレ','heart')}${g.folio?.length?chip('lfAlbum','捜査写真帳　'+g.folio.length+'/30','book'):''}</div>${photo?chip('photo','最初の５人の写真','paw'):''}${Trail.entry()}${ClubPost.entry()}
 <div class="actions">${bt('campMap','学園マップ','map')}${final?Finale.entry()+bt('another','アナザーストーリー','heart')+bt('album','事件図鑑','book')+gold('loop','次の周へ','paw'):gold('depart','調査に出る','lens')}</div></section>`,'clubbg');
 ClubRoom.backdrop();
}
function supportMode(n){
 if([2,5,7,9].includes(n))return 0;
 if([4,8,10,13].includes(n))return 1;
 return 2;
}
function depart(){
 const known=Bonds.allies(g),allies=known.filter(n=>!Bonds.involved(g.c,n)),away=known.filter(n=>Bonds.involved(g.c,n));
 if(!allies.length){begin(-1);return}
 const benefit=['対決前に追加の証言を聞ける','現場検証で仮説を一つ除外','証言を確かめる証拠を手帳に追加'];
 modal('一緒に調べる相手を選ぶ',`<p class="note">現場で相談すると、得意な方法で力を貸してくれます。二人だけでも全ての結末に進めます。</p>${away.length?`<p class="note">${away.map(n=>cast[n]).join('・')}は今回の関係者。現場で話を聞こう。</p>`:''}<br><div class="list">${bt('party:-1','ソルとセレナだけで行く','','item')}${allies.map(n=>bt('party:'+n,face(n)+`<span><b>${cast[n]}　／　${skills[n]}${g.members.includes(n)?'':'　協力者'}</b>${benefit[supportMode(n)]}</span>`,'','item')).join('')}</div>`);
}
const shuffled=()=>{const a=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a};
function begin(partner,retry=false){
 const v=retry?g.v:chooseTruth(g.c,g.album);
 tone([392,494,587,740]);
 commit({stage:'intro',talkPick:null,talkLead:null,sealCount:Letter.earned(g),walk:null,cross:null,lens:null,words:[],word:null,verify:false,v,partner,page:0,got:[],asked:[],heard:false,method:'',answers:[],orders:[shuffled(),shuffled(),shuffled(),shuffled()],detail:false,hint:false,personal:[],inspected:[],followed:false,objection:false,pressed:false,verdict:false,mix:null,chain:[],rebuilt:false,edit:null,miss:false,bonds:{},cleared:null,rethink:null,heart:null,split:null,amends:null});
}
function intro(){
 const lines=[...current().lines];
 if(g.c===1&&g.members.includes(2))lines.push([0,'エトワール、今日は君にも聞きたい。部員同士でも、隠しごとはあるよね。']);
 if(g.c===9&&g.members.length>2)lines.splice(3,0,...g.members.slice(2).map(n=>[n,closing[n]]));
 return lines;
}
const closing=['','','あの夕方と同じ音。椅子の脚が床をこすったんだ。','古い記録の余白、八つの印を集める場所がある。','印は八つ、怪談は七つ。余る一つを見落とさないで。','みんな、扉の向こうで待ってるよ。','机に隠れた跡も見た。あの日、ここにあったのは二脚だけだ。','勝負はおあずけ。今日だけは、そっちの探偵の味方だよ。','最後の一行、一緒に読もう。','誰かが部屋に入ってくるのを、ずっと待っていたんだね。','廊下側にも音が届く。中にいた人からの合図だったのかもな。','椅子を運ぶなら任せて！','許可は取った。今日は最終下校まで、この部屋が使えるよ。','封ろうの左右、現物を並べたら一目でわかるよ。'];
function artwork(n){
 return `background-image:url(assets/panel${g.c}.jpg);background-position:${current().ids.indexOf(n)*50}% center;background-size:301% 100%`
}
function witness(){
 const cs=current(),v=variant(),i=g.witness,n=cs.ids[i],step=g.step;
 const line=[v.before[i],v.say[i],v.reaction[i]][step];
 draw(pics[g.c],header('聞き込み　'+cast[n])+`<section class="interview wtInterview${step===1?' wtStatement':''}">
 <div class="portrait" style="${artwork(n)}"></div><div class="answerbox">
 <div class="request">${cs.mainQuestion}</div>
 <div class="paper arrive"><div class="over">${step===0?'聞き込み':step===1?'証　言':'気づいたこと'}　／　${step+1} of 3</div><h2>${step===2?face(g.lead)+' '+cast[g.lead]:cast[n]}</h2>${step===1?`<div class="wtBody" aria-live="polite">${WordTalk.body(g,line)}</div>`:`<p class="leadline">${line}</p>`}${step===2?questions():''}
 <div class="actions">${step>0?chip('stepBack',step===2?'証言に戻る':'戻る'):''}${gold('further',step===2?'手帳に記録':'話を進める',step===2?'book':'play')}</div></div>
 </div></section>`);
}
function probe(){
 const v=variant(),p=v.probe;
 draw(pics[g.c],header('現場検証')+`<section class="panel paper arrive"><div class="over">手がかりをつなぐ</div><h2>${p[0]}</h2><br><div class="list">${g.orders[0].map(i=>bt('probe:'+i,(i===discarded()?'除外済み　':'')+p[1+i],'lens','item',i===discarded())).join('')}</div><div class="actions">${bt('investigate','現場に戻る')}${gold('book','証拠と証言を読む','book')}</div></section>`);
}
function compare(){
 const v=variant();draw(pics[g.c],header('対決の前に')+`<section class="panel paper arrive"><div class="over">検証成功</div><h2>つながった！</h2><p class="leadline">${v.probe[4]}</p><div class="item">${face(anchor())}<span><b>${cast[anchor()]}の証言</b>３つの発言を検証します。</span></div><p class="note">気になる証言を揺さぶって、食い違う証拠を同じ発言に提示しよう。何度質問しても説得力は減りません。</p><div class="actions">${bt('book','手帳を開く')}${gold('duel','証言対決へ')}</div></section>`);
}
function investigate(){
 const cs=current(),p=FieldDesk.progress(g),{ready}=p,finish=p.places+p.people===6,q=fieldCases[g.c];
 const must=g.c>=3&&!g.followed,list=FieldDesk.list(),swap=FieldDesk.switcher(p,list);
 const further=g.inspected?.includes(0)?q.map+'で'+cast[cs.ids[q.variants[g.v][1]]]+'にもう一度聞こう':q.map+'で手がかりを探し、もう一度聞こう';
 const instruction=!finish?[g.got.length<3?'あと'+(3-g.got.length)+'か所を調べよう':'',g.asked.length<3?'あと'+(3-g.asked.length)+'人に聞こう':''].filter(Boolean).join('　／　'):must?further:'証拠と証言がそろった。検証へ進もう';
 const targets=list?FieldDesk.cards(cs,swap):`<section class="search case${g.c}" style="--place:${placeStyle(g.c)}"><div class="task"><span>${cs.mainQuestion}</span>${swap}</div>
 ${cs.places.map(([t],i)=>bt('find:'+i,(g.got.includes(i)?'✓ ':'')+t,'lens','spot s'+i+(g.got.includes(i)?' found':''))).join('')}
 </section>`;
 const people=list?'':`<div class="people">${cs.ids.map((n,i)=>bt('ask:'+i,face(n)+`<span>${g.asked.includes(i)?'✓ ':''}${cast[n]}</span>`,'','person')).join('')}</div>`;
 draw(pics[g.c],header(`第${g.c+1}話　現場調査`)+targets+`<footer class="console${list?' fdConsole':''}">${people}
 <div class="center"><p class="hint" role="status">${instruction}</p>
 <div class="actions lfTools">${bt('lfOpen',(g.lens?.done?'✓ ':'')+'写真捜査','lens','chip lfPin')}${g.partner>=2?chip('assist',cast[g.partner]+'に相談','heart'):chip('sumireHint','ヒント','heart')}${bt('move',(g.followed?'✓ ':'')+q.map+'へ','','chip'+(must&&finish?' gold':''))}${gold('battle','検証へ','play',!ready)}</div></div></footer>`,'field');
 if(!list)cs.places.forEach(([,x,y],i)=>{const el=$('.s'+i);el.style.cssText=`left:${x}%;top:${y}%;--x:${x}%;--y:${y}%`});
 FieldDesk.attach();
}
function look(i,talk){
 if(talk){if(Bonds.due(g,i))return Bonds.ask(i);commit({stage:'witness',witness:i,word:null,step:g.asked.includes(i)?2:0,outside:false});return}
 const v=variant(),[heading,txt]=v.facts[i];
 const bag=g.got,fresh=!bag.includes(i);
 if(fresh){bag.push(i);tone();commit()}
 modal(heading,`<div class="item">${icon('lens')}<p>${txt}</p></div><p class="fdLogged" role="status">${icon('book')}${fresh?'手帳に記録！':'記録済み'}　${FieldDesk.totals()}</p><div class="actions">${g.c===0&&i===2?chip("music","曲のイメージを聴く","sound"):""}${gold('close','調査に戻る')}</div>`);
}
function consult(){
 // When a friend has already ruled out a hypothesis, the partner compares exhibits instead.
 const v=variant(),i=v.proof,skill=supportMode(g.partner),mode=skill===1&&g.cleared!=null?2:skill;
 g.hint=true;
 if(mode===0)g.detail=true;
 if(mode===2&&!g.got.includes(i))g.got.push(i);
 commit();
 const txt=mode===0?`${cast[anchor()]}、こんなことも言ってたよ。<br>「${v.detail}」`:mode===1?`仮説を一つ確かめたよ。「${v.probe[discarded()+1]}」だと、全部の記録とは合わないみたいだね。`:`「${v.facts[i][0]}」を${cast[anchor()]}の話と比べてみて。<br>${v.facts[i][1]}`;
 modal(skills[g.partner],`<div class="item">${face(g.partner)}<span><b>${cast[g.partner]}</b>${txt}</span></div><br>${['手帳に追加の証言を記録しました。','現場検証でこの仮説を除外します。','手帳に「'+v.facts[i][0]+'」を記録しました。'][mode]}`);
}
function discarded(){
 return g.hint&&supportMode(g.partner)===1||g.cleared!=null?g.orders[0].find(i=>i!==0):-1;
}
function placeStyle(c){
 if(c<3)return `url(assets/${pics[c]}.jpg) center/100% 100%`;
 const i=c-3;return `url(assets/field${Math.floor(i/4)}.jpg) ${i%2*100}% ${Math.floor(i%4/2)*100}%/200% 200%`
}
function notebook(tab=0){
 if(['prologue','first','founding'].includes(g.stage))return Letter.open();
 const cs=current(),v=variant();
 const evidence=['intro','brief','explore','snapshot','witness','outpost','question','hearing','probe','compare','battle','timeline','reason','rethink','amends','after','end'].includes(g.stage);
 let body='';
 if(evidence){
  const facts=g.got.map(i=>v.facts[i]);
  const voices=g.asked.map(i=>[cast[cs.ids[i]]+'の証言',v.say[i],cs.ids[i],i]);
  for(const {id,witness,term,ask,reply} of WordTalk.notes(g)){
   const n=cs.ids[witness];
   voices.push([cast[n]+'に聞く　／　'+term,'「'+ask+'」<br>'+reply,n,witness,id]);
  }
  if(g.cross?.pressed.length){
   const t=Cross.storyTrial(g.c,g.v,cs,fieldCases[g.c]);
   for(const id of g.cross.pressed)if(id!==0)voices.push(['揺さぶりで追加した証言',t.cards[id][1],anchor()]);
  }
  if(g.detail)voices.push(['詳しく聞いたこと',v.detail,anchor()]);
  if(g.heard)voices.push(['after','end'].includes(g.stage)?['本音',v.reveal,anchor()]:['対決で聞いた話',Heart.words(g,v),anchor()]);
  const more=[...Bonds.notes(),...extraNotes(),...Lens.notes()];
  if(g.cross?.mark&&['answer','reasoning','linked'].includes(g.cross.phase)){
   const trial=Cross.storyTrial(g.c,g.v,cs,fieldCases[g.c]);
   const part=Pinpoint.selected(g.cross,trial,trial.counter[1]);
   if(part)more.push(['反論の決め手　／　'+trial.facts[trial.counter[1]][0],trial.counter[0]+'<br><span class="xpText">「'+part[0]+'」</span>　'+trial.counter[2]]);
  }
  if(g.cross?.phase==='linked'){
   const task=Inquiry.puzzle(g.c,g.v);
   if(task)more.push(['ふたりの推理',task.question+'　→　'+task.options[0][0]]);
  }
  if(g.rebuilt)more.push(['時系列',g.chain.map(i=>sequenceFor(g.c,g.v)[i]).join(' → ')]);
  const lists=[[...facts,...voices,...more],facts,voices,more];
  const tabs=['全て','証拠','証言','追記'].map((s,i)=>bt('notes:'+i,s+(i?' '+lists[i].length:''),'','slip'+(i===tab?' selected':''))).join('');
  const rows=lists[tab].map(([h,t,n,witness,word])=>{
   const row=(n==null?'':face(n))+'<span><b>'+h+'</b>'+t+'</span>';
   return witness!=null&&(g.stage==='explore'||g.stage==='outpost'&&Walk.shown())?bt(word==null?'wtRead:'+witness:'wtReplay:'+word,row+'<small>'+(word==null?'聞き返す':'会話を見る')+'</small>','','item wtRead'):'<div class="item">'+row+'</div>';
  }).join('');
  body=`<div class="agenda"><small>${cs.goal}</small><p>${cs.mainQuestion}</p>${chip('rqReview:'+tab,'依頼を見返す','book')}</div><div class="slips notes">${tabs}</div><div class="list">${rows||['現場の印や人物を選ぶと、ここに記録が増えます。','現場で光る印を調べてみよう。','現場で人物を選び、証言を手帳に記録しよう。',fieldCases[g.c].map+'で調べたことや、追加で聞いた話を記録します。'][tab]}</div>`;
 }else body=`<br><div class="list">${g.members.map(n=>`<div class="item">${face(n)}${cast[n]}　／　${skills[n]}</div>`).join('')}</div>`;
 modal('調査手帳',`<p class="dim">${esc(g.name)}　／　${locationText(g)}</p>${body}<div class="actions">${Letter.link()}${chip('album','事件図鑑','book')}${gold('close','閉じる')}</div>`);
 pop.querySelectorAll('.slip').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('selected'))));
}
function reason(){
 const cs=current(),q=g.edit??g.answers.length,labels=[cs.ask,'使われた仕掛けは？','その理由は？'],opts=[cs.who,cs.how,cs.why];
 const chips=['人物','仕掛け','理由'].map((t,i)=>bt('revise:'+i,`<b>${t}</b><span>${g.answers[i]==null?'未選択':opts[i][g.answers[i]]}</span>`,'','piece'+(i===q?' selected':''),g.answers[i]==null||i===q)).join('');
 draw(pics[g.c],header('最終推理')+`<section class="panel paper arrive">
 <div class="over">DEDUCTION　／　${q===3?'最終確認':(q+1)+' OF 3'}</div><h2>${labels[q]||'この推理を伝える？'}</h2>
 <div class="pieces">${chips}</div>
 ${q===3?`<p class="note">${g.heard?'選んだ項目を押すと、その答えだけを直せます。':'まだ本音を聞いていません。入部に誘うには対決へ戻り、証拠を'+(Heart.available(g)?'示すか、気持ちを聞きましょう。':'示しましょう。')}</p>`:`<div class="list">${g.orders[q].map((i,k)=>bt('answer:'+i,`<b>0${k+1}</b>${opts[q][i]}`,'','item')).join('')}</div>`}
 ${Amends.memo()}${Split.memo()}<div class="actions">${bt('previous',g.edit!=null?'変更をやめる':q?'一つ戻る':'対決に戻る')}${q===3?gold('solve','推理を伝える','lens'):''}</div></section>`);
}
function afterLines(){
 const v=variant();
 const lines=[[null,v.truth,'真相解明！'],...Heart.after(g),...(g.heard?[[anchor(),v.reveal]]:[]),...Amends.after(g),...Split.after(g),...SecondLook.after(g),...Bonds.after(g),...v.epilogue];
 if(g.c<8)lines.push([null,Letter.found(g.c)]);
 lines.push([null,v.scene],...Lens.postscript());return lines;
}
function invitePrompt(){
 if(outcome(g.v,g.answers,g.heard)==='TRUE')return CaseReview.invite();
 finish('report');
}
function resolveAnswers(){
 const end=outcome(g.v,g.answers,g.heard),again=SecondLook.open(g.v,g.answers,g.rethink);
 if(again)return commit({stage:'rethink',rethink:again});
 if(end==='BAD')return finish();
 commit({stage:'after',page:0});
}
function finish(invite=false){
 const end=invite==='report'?'GOOD':outcome(g.v,g.answers,g.heard);
 if(end!=='BAD')Lens.collect();
 const entry={c:g.c,v:g.v,end};
 if(!g.album.some(r=>r.c===g.c&&r.v===g.v&&r.end===end))g.album.push(entry);
 orchestra.cue(end==='BAD'?'alert':end==='TRUE'?'join':'warm');commit({stage:'end',end});
}
function advance(){
 const n=anchor();if(g.end==='TRUE')g.members.push(...castFor(g.c));
 if(g.end==='GOOD')g.friends.push(n);
 g.results.push({c:g.c,v:g.v,end:g.end,seen:Trail.seen(g),...(Object.keys(g.bonds||{}).length?{bonds:g.bonds}:{})});
 commit({stage:g.c===9?'final':'hub',c:Math.min(9,g.c+1),page:0,finale:g.c===9?{step:'open'}:null});
}
function album(){
 const solved=g.album.filter(r=>r.end!=='BAD'),n=new Set(solved.map(r=>r.c+':'+r.v)).size;
 const rank=n===30?'名探偵':n>=3?'学園の探偵':'見習い探偵';
 modal('事件図鑑',`<p>${rank}　／　真相 ${n} / 30　結末 ${g.album.length} / 90${g.finales?.length?`　終章 ${Finale.seen(g).length} / ${Finale.endings.length}`:''}</p><br>${cases.map((cs,c)=>`<div class="spread galleryEntry"><h3>第${c+1}話　${ep[c]}</h3>${(titleChapter(g)>=c||g.album.some(r=>r.c===c))?chip('art:'+c,'挿絵'):''}</div>`+cs.variants.map((v,i)=>{
 const ends=g.album.filter(row=>row.c===c&&row.v===i).map(row=>row.end);
 return `<div class="spread entry"><span>${ends.some(s=>s!=='BAD')?v.title:'？？？'}</span><small>${['BAD','GOOD','TRUE'].map(s=>ends.includes(s)?'<b>'+s+'</b>':'―').join('　')}</small></div>`
 }).join('')+'<br>').join('')}<p class="dim">次の周では未体験の真相を優先します。再挑戦で見た結末も記録に残ります。</p>`);
}
const chats=['あの封筒、まだ持ってるよ。肉球の爪、片方だけ欠けてるんだ。手帳の最初のページ、今度一緒に見ようよ。','部室の合鍵、人数分お願いしておいたの。誰かが先に来て、明かりがついてるのって好きだから。','足音だけで誰が来たかわかるよ。ソルは扉の前で一度止まる。セレナはいつも、二歩目から小走り。','部員手帳にしおりを縫いつけたよ。使い込んで糸が切れたら、また持ってきてね。','最初に立てた仮説は、消さずに線を引いて残すの。前の自分と推理対決ができるでしょう？'];
function invitees(c){return castFor(c).map(n=>cast[n]).join('・')}
function gameView(){
 switch(g.stage){
 case 'first':return Letter.first();
 case 'founding':return story(founding(),'room','序章　クラブ結成');
 case 'brief':return Requests.brief();
 case 'witness':return witness();
 case 'probe':return probe();
 case 'compare':return compare();
 case 'after':return story(afterLines(),pics[g.c],'第'+(g.c+1)+'話　解決編');
 case 'hub':return hub();
 case 'intro':return story(intro(),g.page===0?'chapter'+g.c:g.c===0&&g.page<3?'rivals':pics[g.c],'第'+(g.c+1)+'話');
 case 'explore':return investigate();
 case 'snapshot':return Lens.show();
 case 'battle':return showdown();
 case 'outpost':return extraLocations();
 case 'question':return questionScreen();
 case 'hearing':return hearing();
 case 'timeline':return timeline();
 case 'reason':return Split.active(g)?Split.show():reason();
 case 'rethink':return SecondLook.show();
 case 'amends':return Amends.show();
 case 'end':return CaseReview.show();
 case 'final':return Finale.active(g)?Finale.show():hub(true);
 }
}
function gameAct(a,i){
 if(a.startsWith('bond'))return Bonds.act(a,i);
 if(a.startsWith('sl'))return SecondLook.act(a,i);
 if(a.startsWith('fn'))return Finale.act(a,i);
 if(/^am[A-Z]/.test(a))return Amends.act(a,i);
 if(/^sp[A-Z]/.test(a))return Split.act(a,i);
 if(a.startsWith('hr'))return Heart.act(a,i);
 if(a.startsWith('cr'))return CaseReview.act(a,i);
 switch(a){
 case 'fdView':FieldDesk.toggle();break;
 case 'book':notebook();break;
 case 'notes':{
  const keyFocus=document.activeElement?.matches(':focus-visible');notebook(i);
  if(keyFocus)pop.querySelector('[data-act="notes:'+i+'"]')?.focus();
  break;
 }
 case 'album':album();break;
 case 'art':viewGallery(i);break;
 case 'memory':viewEnding(i);break;
 case 'hideArt':if(scene.dataset.pic?.startsWith('@'))expandStill(scene.dataset.pic,locationText(g));break;
 case 'move':commit({stage:'outpost'});break;
 case 'checkSpot':checkSpot(i);break;
 case 'trace':recordQuestion(1,fieldCases[g.c].variants[g.v][1],true);break;
 case 'wtAsk':WordTalk.ask(i);break;
 case 'wtReplay':{
  const topic=WordTalk.notes(g).find(t=>t.id===i);
  if(topic&&Walk.shown())Walk.readAt(topic.witness,i);
  else if(g.stage==='explore'&&topic)commit({stage:'witness',witness:topic.witness,step:1,word:i,outside:false});
  break;
 }
 case 'wtRead':if(Walk.shown())Walk.readAt(i,null);
  else if(g.stage==='explore'&&g.asked.includes(i))commit({stage:'witness',witness:i,step:1,word:null,outside:false});break;
 case 'interview':recordQuestion(i);break;
 case 'questionBack':commit({stage:'witness',step:2});break;
 case 'returnField':commit({stage:'explore'});break;
 case 'listen':orchestra.cue('warm');commit({objection:false});break;
 case 'floor':floorChoice();break;
 case 'raise':raise(i);break;
 case 'music':orchestra.cue('piano');break;
 case 'chat':case 'remember':chatWith(i,a==='remember');break;
 case 'depart':depart();break;
 case 'party':begin(i);break;
 case 'recover':ClubPost.show(i);break;
 case 'postPick':ClubPost.pick(i);break;
 case 'join':ClubPost.join(i);break;
 case 'find':case 'ask':look(i,a==='ask');break;
 case 'first':Letter.deduce(i);break;
 case 'againIntro':commit({stage:'intro',page:0});break;
 case 'battle':commit({stage:'probe'});break;
 case 'probe':if(i===0){orchestra.cue('clue');commit({stage:'compare'})}else{orchestra.cue('alert');modal('その説だと……',`<p class="note">「${variant().probe[i+1]}」では、まだ説明できないことがあるよ。証拠と証言を照らし合わせよう。</p><div class="actions">${bt('book','手帳を見る')}${gold('close','考え直す')}</div>`)}break;
 case 'duel':orchestra.cue('clash');commit({stage:'battle',pressed:false,cross:g.cross||Cross.create(deal(3))});break;
 case 'further':if(g.step<2)commit({step:g.step+1,word:null});else{if(!g.asked.includes(g.witness))g.asked.push(g.witness);orchestra.cue('clue');commit({stage:'explore'});if(!saveError)toast(cast[current().ids[g.witness]]+'の証言を記録！　'+FieldDesk.totals())}break;
 case 'stepBack':commit({step:g.step-1,word:null});break;
 case 'photo':modal('最初の５人の写真','<img style="width:100%" alt="ソル、セレナ、エトワール、ミシェル、アイリス" src="assets/photo2.jpg">');break;
 case 'letters':ClubPost.showList();break;
 case 'sumire':modal('写真係のスミレ',`<div class="item">${face(14)}<span><b>学園の友人　／　写真の比較</b>「${g.c===0?'部室が二人だけのうちに、一枚撮らせて。いつかここがいっぱいになったら、同じ場所でもう一度撮りたいな。':'記録写真に残っていたもの、二人にも見せるね。調査中に呼んで。'}」</span></div><p class="note leadline">スミレは部室の外から二人を手伝います。現場で「写真捜査」を選ぶと、写真を手がかりに特別な話を聞けます。写真が集まったら、部室の「写真帳」へ。</p>`);break;
 case 'sumireHint':modal('スミレの記録写真',`<div class="item">${face(14)}<span><b>スミレ</b>「${current().places[variant().proof][0]}の写真、気になるところに印をつけたよ。これと、${cast[anchor()]}の話を比べてみて」</span></div><div class="actions">${gold('find:'+variant().proof,'写真の場所を調べる')}</div>`);break;
 case 'assist':consult();break;
 case 'investigate':commit({stage:'explore'});break;
 case 'evidence':commit({verify:true,cross:g.cross||Cross.create(deal(3))});break;
 case 'empathy':Heart.start();break;
 case 'reason':if(g.stage==='battle'&&Heart.needsProof(g))break;if(Split.pending(g))commit({stage:'reason',answers:[],edit:null,split:Split.begin(g,shuffled())});else toDeduction();break;
 case 'placeEvent':commit({chain:[...g.chain,i],miss:false});break;
 case 'removeEvent':commit({chain:g.chain.filter(id=>id!==i),miss:false});break;
 case 'undoEvent':commit({chain:g.chain.slice(0,-1),miss:false});break;
 case 'checkOrder':checkOrder();break;
 case 'revise':commit({edit:i});break;
 case 'answer':g.answers[g.edit??g.answers.length]=i;commit({edit:null});break;
 case 'previous':if(g.edit!=null)commit({edit:null});else if(g.answers.length){g.answers.pop();commit()}else commit({stage:'battle'});break;
 case 'solve':resolveAnswers();break;
 case 'report':case 'invite':finish(a);break;
 case 'retry':begin(g.partner,true);break;
 case 'advance':advance();break;
 case 'loop':modal('新しい周を始める',`事件図鑑とプレイヤー名は残し、また二人の部室から始めます。次の主人公を選んでください。<div class="actions">${bt('again:1','セレナ')}${bt('again:0','ソル')}</div>`);break;
 case 'again':commit({round:g.round+1,lead:i,stage:'prologue',firstLook:[],rubbed:[],sealCount:0,sealSolved:false,trail:null,finale:null,members:[0,1],friends:[],results:[],c:0,partner:null,page:0,edit:null,rebuilt:false,chain:[],mix:null});break;
 }
}
if(!window.clubLoadError){
 title();
 if(location.hash==='#parents')Family.open();
 else if(location.hash==='#love')Chamber.open(2);
 else if(location.hash==='#rain')Chamber.open(7);
 else if(location.hash==='#chamber')Chamber.shelf();
 else if(/^#file[1-9]$/.test(location.hash))Chamber.open(Number(location.hash.at(-1)));
 else if(location.hash==='#mentor')Mentor.shelf();
 else if(location.hash==='#garden')Yard.start();
 else if(location.hash==='#cat')Yard.act('kittens');
 else if(location.hash==='#focus')Lens.beginDemo();
 else if(location.hash==='#trial')Practice.run();
 else if(location.hash==='#club')ClubRoom.open('room');
 else if(location.hash==='#bonds')ClubRoom.open('links');
}
