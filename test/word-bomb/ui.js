'use strict';
icons.volume=icons.sound;
icons.clock='<circle cx="16" cy="16" r="13" stroke="#ffd369" stroke-width="3"/><path d="M16 7v10l6 3" stroke="#fff" stroke-width="3"/>';
icons.flash='<path d="M17 2 5 18h9l-2 13L28 12H18l5-10z" fill="#ffdf54" stroke="#fff6ae" stroke-width="1.5"/>';
icons.rotate='<path d="M7 4h15q5 0 5 6m-4-3 4 4 4-4M4 17v10h20V17z" stroke="currentColor" stroke-width="2.7"/>';
icons.shrink='<path d="M5 11h6V5m10 0v6h6m0 10h-6v6M5 21h6v6" stroke="currentColor" stroke-width="3"/>';
const icon=k=>`<svg class="ico" viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
const hero=(i,role="panel")=>`<canvas class="hero p${i}" width="256" height="256" data-who="${i}" data-role="${role}" aria-hidden="true"></canvas>`;
const grades=['基礎','中１','中２','中３'];
const groups=[['どうぶつ','食べもの','学校','くらし','自然','動き'],['人・仕事','学校','まち','身の回り','動詞','様子・位置'],['日常','社会','行動','思考','形容詞','表現'],['社会','考え方','行動','課題','形容詞','表現']];
const data=LIST.map(([en,ja,phrase,meaning],id)=>({id,en,ja,phrase,meaning,level:id<120?0:1+Math.floor((id-120)/60),group:Math.floor(id/(id<120?20:10))%6}));
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const memory='sol-serena-word-bomb-1';
let opts={level:0,sound:true,music:true,guide:true,peace:false,words:{},review:{},best:[0,0,0,0],chapters:{},storyHero:0};
function restoreProgress(){
 const v=readLocalObject(memory);
 if(!v)return;
 const grade=n=>inRange(n,grades.length),count=n=>Number.isSafeInteger(n)&&n>=0;
 if(grade(v.level))opts.level=v.level;
 if(inRange(v.storyHero,2))opts.storyHero=v.storyHero;
 for(const k of ['sound','music','guide','peace'])if(typeof v[k]==='boolean')opts[k]=v[k];
 if(Array.isArray(v.best))opts.best=grades.map((_,i)=>count(v.best[i])?v.best[i]:0);
 for(const k of ['words','review','spelled']){
  if(!isRecord(v[k]))continue;
  opts[k]={};
  for(const {id} of data)if(k==='words'?count(v[k][id]):v[k][id]===true)opts[k][id]=v[k][id]
 }
 for(const k of ['tourBest','stageStars']){
  if(!isRecord(v[k]))continue;
  opts[k]={};
  for(const [key,n] of Object.entries(v[k])){
   const [level,index]=key.split('-').map(Number);
   if(key===level+'-'+index&&grade(level)&&inRange(index,stages.length)&&count(n))opts[k][key]=n
  }
 }
 if(isRecord(v.chapters))stories.forEach((_,i)=>{
  const c=v.chapters[i];
  if(!validMarks(c?.marks))return;
  const earned=Array.isArray(c.earned)?c.earned.filter(wordId):[];
  opts.chapters[i]={marks:c.marks,word:wordId(c.word)?c.word:null,earned}
 });
 const r=v.reading;
 if(isRecord(r)&&inRange(r.i,stories.length)&&count(r.page)&&grade(r.level)&&inRange(r.player,2)){
  const flag=k=>typeof r[k]==='boolean'?r[k]:opts[k];
  opts.reading={i:r.i,page:r.page,outro:r.outro===true,level:r.level,player:r.player,guide:flag('guide'),peace:flag('peace')}
 }
}
function save(){storeLocal(memory,opts)}
let saveToast;
function showSaveOK(){
 const el=$('#saveOK');el.hidden=false;
 clearTimeout(saveToast);saveToast=setTimeout(()=>el.hidden=true,1600)
}
function syncSaveNotice(retried=false){
 const maze=pendingWrites.has(saveKey),stats=pendingWrites.has(memory),failed=maze||stats;
 const panel=$('#panel'),pause=$('#pause');
 $('#app').classList.toggle('savePending',failed);
 $('#saveNotice').hidden=!failed;
 pause.setAttribute('aria-label',failed?'一時停止　未保存の記録があります':'一時停止');
 if(popup==='pause'){
  const home=panel.querySelector('[data-act=home]');
  if(home)home.textContent=maze?'タイトルへ':'保存してタイトルへ'
 }
 if(!failed){panel.removeAttribute('aria-owns');return}
 panel.setAttribute('aria-owns','saveNotice');
 $('#saveOK').hidden=true;
 const label=maze&&stats?'つづきと学習記録':maze?'つづき':'学習記録と設定';
 $('#saveStatus strong').textContent=label+(retried?'を再保存できません':'が未保存です')
}
let mode='home',game=null,popup='',from='',shelf=0,chapter=0,focusBefore=null;
let ac,voice=new Audio(),voiceButton=null,voiceRequest=0;
function resetVoiceButton(){
 voiceButton?.classList.remove('speaking');
 voiceButton=null
}
voice.addEventListener('ended',resetVoiceButton);
voice.addEventListener('pause',()=>{if(voice.paused)resetVoiceButton()});
function unlock(){
 try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}
}
function tone(hz,duration=.12,type='sine',delay=0,vol=.045,to=hz){
 if(!opts.sound||!ac)return;
 let t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(to,t+duration);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+duration+.03);
}
function chime(notes){notes.forEach((n,i)=>tone(n,.27,'triangle',i*.085,.095))}
function speak(id,part=0,manual=true,rate=1){
 if(!opts.sound&&!manual)return;
 const request=++voiceRequest;
 voice.pause();resetVoiceButton();
 const a=rate<1?'slow':part?'sentence':'listen';
 voiceButton=popup?$('#panel [data-act="'+a+'"][data-i="'+id+'"]'):$('#field [data-act=word]');
 const button=voiceButton;
 if(popup==='pause'||popup==='treasure'||popup==='treasureResult'){
  for(const failed of $$('#panel .audioFailed')){
   failed.setAttribute('aria-label',failed.dataset.normalLabel);
   failed.classList.remove('audioFailed');
   failed.querySelector('.retryVoice')?.remove()
  }
 }
 button?.classList.add('speaking');
 voice.src=VOICE[id][part];voice.volume=.93;voice.preservesPitch=true;voice.playbackRate=rate;
 voice.play().catch(error=>{
  if(error.name==='AbortError'||request!==voiceRequest||(button&&!button.isConnected))return;
  voice.pause();resetVoiceButton();
  if(button?.closest('.pauseAudio,.treasureAudio')){
   button.dataset.normalLabel=button.getAttribute('aria-label');
   button.classList.add('audioFailed');
   button.setAttribute('aria-label','再生できませんでした。もう一度'+button.dataset.normalLabel);
   button.insertAdjacentHTML('beforeend','<span class="retryVoice" role="status">音が出ないよ<br>もう一度</span>')
  }else if(popup==='listenQuiz')$('.quizLine p').textContent='もう一度押してね';
  else if(manual&&mode==='play'&&!popup)notice('もう一度押してね')
 });
}
function syncTools(){
 $('#sound').innerHTML=icon(opts.sound?'sound':'mute');
 $('#sound').setAttribute('aria-label',opts.sound?'音をオフにする':'音をオンにする');
 $('#expand').innerHTML=icon(document.fullscreenElement?'shrink':'full');
 $('#expand').setAttribute('aria-label',document.fullscreenElement?'全画面を終了':'全画面');
 $('#expand').hidden=mode==='play'||!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
 $('#pause').hidden=mode!=='play';
 $('#lens').hidden=mode!=='play'||!game||!stages[game.round]?.layout;
}
async function toggleScreen(){
 try{
 if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen)await document.exitFullscreen();else document.webkitExitFullscreen()}
 else{const el=document.documentElement;if(el.requestFullscreen)await el.requestFullscreen();else el.webkitRequestFullscreen();try{await screen.orientation.lock('landscape')}catch{}}
 }catch{}syncTools()
}
function updateMenu(){
 const c=$('[data-act=resume]'),rows=resumeChoices();c.hidden=!rows.length;
 $('.extras').classList.toggle('saved',!!rows.length);
 if(rows.length)c.innerHTML='つづき<small>'+(rows.length===1?rows[0].short:rows.length+' 件')+'</small>';
 $('.storyBtn').dataset.progress=clearedCount()?clearedCount()+' / 10':'全10話';
 const course=data.filter(w=>w.level===opts.level),count=course.filter(w=>opts.words[w.id]).length;
 const missed=course.filter(w=>opts.review[w.id]).length;
 $('.leveltitle').innerHTML='英語レベル'+(count?'<small>★ '+count+' / '+course.length+'</small>':'');
 const bookButton=$('.extras [data-act=book]');
 bookButton.querySelector('small')?.remove();
 if(missed)bookButton.insertAdjacentHTML('beforeend','<small>復習 '+missed+'</small>');
 $('#levels').innerHTML=grades.map((g,i)=>`<button data-act="level" data-i="${i}" aria-pressed="${opts.level===i}">${g}</button>`).join('');
 syncTools();
}
function home(){
 if(popup==='pause')checkpoint();
 closePanel();game=null;mode='home';voice.pause();$('#app').classList.remove('playing');$('#home').hidden=false;$('#field').hidden=true;updateMenu()
}
function panel(type,head,body,allow=true){
 releaseInputs();voice.pause();
 if(!popup)focusBefore=document.activeElement;
 popup=type;
 $('#layer').hidden=false;
 for(let e of [$('#field'),$('#home'),$('.tools')])e.inert=true;
 const p=$('#panel');p.className=type;
 p.innerHTML=`<h2 id="heading">${head}</h2>${allow?'<button data-act="close" class="circle close" aria-label="閉じる">'+icon('x')+'</button>':''}<div class="body">${body}</div>`;
 if(pendingWrites.size)syncSaveNotice();
 p.querySelectorAll('canvas[data-pic]').forEach(c=>drawMini(c,c.dataset.pic));
 const first=p.querySelector('button.primary,button.pick')||p.querySelector('button');if(first)first.focus({preventScroll:true});
}
function closePanel(){
 if(!popup)return;
 popup='';voice.pause();$('#layer').hidden=true;$('#panel').innerHTML='';
 for(let e of [$('#field'),$('#home'),$('.tools')])e.inert=false;
 if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});focusBefore=null;releaseInputs()
}
const pic=k=>`<canvas width="256" height="256" data-pic="${k}"></canvas>`;
const btn=(act,label,cls='minor',id='')=>`<button data-act="${act}" class="${cls}" data-i="${id}">${label}</button>`;
let choices=[],chosenDeck=null,bookScroll=0;
function setup(deck=null,index=0){
 chosenDeck=deck;startStage=index;
 panel('set','キャラを選んでスタート',`<div class="caption">${deck?'<b class="selectedDeck">'+deck.map(w=>w.en).join(' · ')+'</b>':grades[opts.level]+'　全12面 '+btn('stageSelect',(index+1)+'面から　面を選ぶ'+icon('right'),'stageLink')}　<span id="limit"></span></div>
 <div class="pickers">${names.map((name,i)=>`<button data-act="start" data-i="${i}" class="pick" style="--color:${colors[i]};--light:${colors[i]}76">${hero(i)}<b>${icon('paw')}${name}</b><small>${i?"アイテム発見・時間停止":"快足・爆風ガード"}</small><span class="go">${icon('play')}</span></button>`).join('')}</div>
 <div class="switches"><button data-act="guide">つづりガイド<b></b></button><button data-act="peace">れんしゅう<b></b></button></div>
 <p class="fine" id="settingnote"></p>${saves[0]?'<p class="replaceNote">キャラを選ぶと、通常コースの中断データを上書きします。</p>':''}`);toggles()
}
function toggles(){
 for(const k of ['guide','peace']){const el=$('[data-act="'+k+'"]');el.setAttribute('aria-pressed',String(opts[k]));el.querySelector('b').textContent=opts[k]?'ON':'OFF'}
 if(popup==='chapters'){
  $('#panel').classList.toggle('training',opts.peace);
  $('#settingnote').textContent=opts.peace?'れんしゅう中は敵も時間制限もないよ。':'第３・６・10話はボス戦！　名前を押すとキャラを替えられるよ。';
  return
 }
 const s=stages[startStage];
 $('#limit').textContent=opts.peace?'時間制限なし':chosenDeck?'各３分':s.seconds/60+'分・敵'+s.enemies+'匹';
 $('#settingnote').textContent=opts.peace?'敵なし・ダメージなし。単語を作って月の扉へ！':startStage?s.name+'　'+stageSize(s)+' マス　／　'+s.blocks+' 個のブロック':'英単語を作り、敵を全部倒して、隠れた月の扉へ！'
}
function help(){
 from=popup==='pause'?'pause':'home';
 const rows=[
 [hero(0),'文字をタップして集めよう','「ねこ」なら c → a → t の順。ガイド中は上のつづりを押しても進めるよ。なぞるか十字キーで手動に戻るよ。'],
 [pic('bomb'),'壁の前で「ボム」→「にげる」','緑のチェックを押してもにげられるよ。爆風が消えると選んだ文字へ出発！ 敵が道をふさぐと「Stop!」の合図で止まるよ。'],
 [pic('ghost'),'おばけとねずみを全部倒そう','敵を爆風に巻き込もう。自分は星の石に隠れると安全。れんしゅうは敵も時間制限もなし。'],
 [pic('royal'),'全12面！ ４面から大きな迷路へ','キャラ選択の「面を選ぶ」でどこからでも始められるよ。虫めがねか Z キーで全体と拡大を切り替えよう。遠くの文字や扉へは、画面の端の丸い目印をタップ！'],
 [pic('brick0'),'大きな迷路では一時停止で作戦マップ','地図をタップして行き先を選ぼう。黄色い点線が道順、ボム印は最初にこわす壁だよ。'],
 [icon('slow'),'一時停止して英語を聞き直そう','どの面でも、日本語を押すとふつうの速さ、カメの「ゆっくり」は0.75倍速。時間もボムも止まるから、何度でも聞けるよ。'],
 [hero(1),'相棒の英語に注目！','Watch out! は「気をつけて！」。近づく敵に赤い矢印がつくよ。Run! は「にげて！」、Dodge! は「よけて！」、Nice! は「いいね！」。'],
 [pic('chest'),'宝箱をタップして３択クイズ','金のカギ穴の壁をこわすと宝箱が出現。正解で得点やハートをゲット！ 間違えた言葉は単語帳の「復習」へ。'],
 [pic('open'),'単語を完成させて月の扉へ','「扉へ」で星印に近づこう。扉が見えたら「敵を探す」で敵に接近。ボムを置くと「起爆」に変わるよ。'],
 [hero(1),'単語ができたら上の「必殺技」！','ソルは６秒間、爆風に無敵。セレナは６秒間、敵の動きとボスの攻撃を止めるよ。'],
 [pic('lord2'),'第３・６・10話はボス戦！','合言葉で弱点が出現。「ボスへ」で近づいて、星に爆風を当てよう。紫の予告マスは「よける」で脱出。よけたあとの一撃は＋200点。'],
 [pic('fire'),'５秒以内につなぐとコンボ！','正しい文字を取るか、ボムでブロックや敵を倒すと得点が最大５倍に。']
 ];
 panel('help','遊び方',`<div class="helptext">${rows.map(([i,title,txt])=>`<div class="step">${i}<div><strong>${title}</strong><p>${txt}</p></div></div>`).join('')}</div><div class="fine">パソコンは矢印キーか WASD で移動、スペースでボム、F で必殺技、E で回避、T で宝箱、Esc で一時停止</div>`)
}
function wordRow(w,select=false,misses=null){
 const title=misses?[...w.en].map((c,k)=>misses.has(k)?'<span class="focusLetter">'+c+'</span>':c).join(''):
  w.en+(opts.words[w.id]?'<i class="learn">✓</i>':'');
 return `<div class="entry">${select===true?`<button class="choose" data-act="choose" data-i="${w.id}" aria-label="出題する単語　${w.en}"></button>`:''}<div class="info"><b>${title}</b><small>${w.ja}</small></div><button class="circle" data-act="listen" aria-label="${w.en} を聞く" data-i="${w.id}">${icon('sound')}</button><div class="enLine">${emphasize(w)}<small>${w.meaning}</small></div><button class="circle" data-act="sentence" aria-label="${w.en} の例文を聞く" data-i="${w.id}">${icon('sound')}</button></div>`
}
function shelfWords(){
 return data.filter(w=>w.level===shelf&&(chapter===-1?opts.review[w.id]:w.group===chapter))
}
function book(){
 const list=data.filter(w=>w.level===shelf),done=list.filter(w=>opts.words[w.id]).length;
 const missed=list.filter(w=>opts.review[w.id]).length;
 if(chapter===-1){
  choices=choices.filter(id=>opts.review[id]);
  if(!missed)chapter=0
 }
 const review=missed?btn('chapter','復習 '+missed,chapter===-1?'on review':'review',-1):'';
 panel('book','単語帳',`<div class="bookgrade">${grades.map((s,i)=>btn('shelf',s,i===shelf?'on':'',i)).join('')}${review}</div>
 <div class="tabs">${groups[shelf].map((s,i)=>btn('chapter',s,i===chapter?'on':'',i)).join('')}</div>
 <div class="entries">${shelfWords().map(w=>wordRow(w,true)).join('')}</div>
 <div class="tray"><div id="picks" aria-live="polite"></div><div class="studyBtns">${btn('quickQuiz',icon('sound')+'耳だめし')}${btn('bookSpelling',icon('swap')+'文字ならべ')}${btn('custom',icon('play')+'迷路へ','primary')}</div></div>`);
 $('#heading').insertAdjacentHTML('afterend',`<div class="readCount">${icon('book')} ${done} / ${list.length}</div>`);
 showPicks();
 $('.entries').scrollTop=bookScroll;
}
function showPicks(){
 for(const b of $$('.choose')){
  const i=choices.indexOf(+b.dataset.i);
  b.setAttribute('aria-pressed',String(i>=0));
  b.disabled=i<0&&choices.length===3;
  b.textContent=i<0?'＋':i+1;
  b.closest('.entry').classList.toggle('selected',i>=0)
 }
 const count=chapter===-1?Math.min(3,shelfWords().length):3;
 const tip=count<3?'復習 '+count+' 語と同じレベルの '+(3-count)+' 語を出題':'選ばないときはこのページから出題';
 $('#picks').innerHTML=choices.length
  ?choices.map(id=>btn('choose',data[id].en+icon('x'),'picked',id)).join('')+(choices.length<3?'<small>残りはおまかせ</small>':'')
  :'<div>＋ で３語まで選べるよ<small>'+tip+'</small></div>'
}
function chooseWord(id){
 const i=choices.indexOf(id);
 if(i>=0)choices.splice(i,1);
 else if(choices.length<3&&data[id]?.level===shelf)choices.push(id);
 showPicks()
}
function practiceSet(){
 bookScroll=$('.entries').scrollTop;
 const deck=choices.map(id=>data[id]);
 // Fill from the open topic first. A short review list can borrow words of the same grade.
 for(const w of [...mix(shelfWords()),...mix(data.filter(w=>w.level===shelf))]){
  if(deck.length===3)break;
  if(!deck.includes(w))deck.push(w)
 }
 return deck
}
// Keep the uncollected spelling hidden even when listening with the timer stopped.
function pauseAudio(g){
 const {id,ja,en}=g.word;
 return `<div class="pauseAudio" role="group" aria-label="単語の発音">
  <button class="mapListen minor" data-act="listen" data-i="${id}" aria-label="${ja}の英語を聞く　${en.length}文字のうち${g.next}文字を集めた">
   ${icon('sound')}<span>${ja}</span><b>${g.next} / ${en.length}</b>
  </button>
  <button class="slowListen minor" data-act="slow" data-i="${id}" aria-label="${ja}の英語をゆっくり聞く　0.75倍速" title="0.75倍速で聞く">
   ${icon('slow')}<span>ゆっくり</span>
  </button>
 </div>`
}
function pause(){
 if(!game||mode!=='play'||(popup&&popup!=='help'))return;
 checkpoint();
 if(loaded&&isTour(game)&&stages[game.round].layout)return showTactics();
 panel('pause','ひとやすみ',`<div>${grades[opts.level]}　${episodeLabel(game)}　${game.score} pt</div><div class="pausebtn">${pauseAudio(game)}${btn('close',icon('play')+'つづける','primary')}<div class="pauseTools">${btn('help',icon('help')+'遊び方')}${btn('music','BGM '+(opts.music?'ON':'OFF'))}</div>${btn('restart',isStory(game)?'この話の迷路をやり直す':isTour(game)?(game.first+1)+'面からやり直す':'同じ３問で最初から')}${btn('home','保存してタイトルへ')}</div>`)
}
function solved(){
 const g=game,w=g.word;
 const report=scoreStage();
 if(isStory(g)){
  clearCheckpoint();saveChapter(g,report)
 }else if(endOfSet(g)&&!opts.peace){
  const {best,key}=courseBest(g);
  best[key]=Math.max(g.score,best[key]||0)
 }
 recordStage(g,report);
 opts.words[w.id]=(opts.words[w.id]||0)+1;save();
 if(!isStory(g))checkpoint(true);
 chime([523,659,784,1047]);showClear()
}
function showClear(){
 const g=game,w=g.word,report=g.results[g.round];
 panel('solved',isStory(g)?chapterNo(g.episode)+' クリア！':(g.round+1)+'面 クリア！',`<div class="summary">${hero(g.player)}<div class="winWord"><h3>${w.en}</h3><div class="row">${w.ja}<button data-act="listen" aria-label="単語を聞く" data-i="${w.id}" class="listen">${icon('sound')}</button></div></div>${hero(1-g.player)}</div>
 ${medals(report.marks)}
 <div class="example"><div class="en">${emphasize(w)} <button data-act="sentence" data-i="${w.id}" aria-label="例文を聞く" class="listen">${icon('sound')}</button></div><div class="jpLine">${w.meaning}</div></div>
 <div class="btns${isStory(g)?'':' intermission'}"><div class="gain">+${report.points} pt<small>${g.bestChain>1?'最大 '+g.bestChain+' コンボ':'ブロック '+report.bricks+' 個'}</small></div>${isStory(g)?'':btn('home',icon('bookmark')+'ここで休む','minor rest')}${btn('next',(isStory(g)?'お話の続き':endOfSet(g)?'結果を見る':(g.round+2)+'面へ'+(!opts.peace?'　敵'+stages[g.round+1].enemies+'匹':''))+icon('play'),'primary')}</div>`,false);speak(w.id,0,false)
}
function courseBest(g){
 return isTour(g)?{best:opts.tourBest??={},key:stageKey(g.first||0)}:{best:opts.best,key:opts.level}
}
function finish(){
 const g=game;
 const words=tourWords(g),first=g.first||0,{best,key}=courseBest(g);
 if(hasClear(saves[0]))clearCheckpoint(false);
 chime([392,523,659,784,659,784,1047]);
 const stars=g.results.reduce((n,r)=>n+(r?.marks.filter(Boolean).length||0),0);
 const title=isTour(g)?(first?first===11?'12面':first+1+'〜12面':'全12面'):'３問';
 panel('finish',title+'クリア！',`<div class="price">${grades[opts.level]}　★ ${stars}/${words.length*3}　${g.score} pt　${opts.peace?'れんしゅう':'ベスト '+best[key]+' pt'}</div>
 <div class="reviewList">${words.map(w=>wordRow(w)).join('')}</div><div class="btns">${btn('home','タイトルへ')}${btn('again',isTour(g)?'もう一度':'次の３問')}${btn('quiz',icon('sound')+'耳だめし','primary')}</div>`,false)
}
function over(){
 clearCheckpoint();
 chime([395,332,260,196]);
 panel('over',game.timeout?'タイムアップ！':'ハートがなくなったよ',`<div class="summary">${hero(game.player)}<div><div>${game.word.ja} の答えは</div><div class="price">${game.word.en}</div></div></div>
 <div class="pausebtn">${game.duelStart?btn('retryBoss','ボス戦から再挑戦','primary'):btn('retry','この問題から再挑戦','primary')}${btn('home','タイトルへ')}</div>`,false)
}
function dismiss(){
 if(popup==='stageSelect')return setup(null,startStage);
 if(popup==='spellResult'||(popup==='sortWord'&&puzzle?.course)){
  puzzle=null;book();$('[data-act=bookSpelling]').focus({preventScroll:true});return
 }
 if(popup==='sortWord')return showAlbum();
 if(popup==='album')return album.ending?storyEnd():storyMap();
 if(popup==='tale'||popup==='ending')return storyMap();
 if(popup==='chapters'||popup==='saves'){closePanel();updateMenu();return}
 if(['listenQuiz','recap'].includes(popup))return quiz.study?book():finish();
 if(popup==='set'&&chosenDeck){chosenDeck=null;return book()}
 if(popup==='help'&&from==='pause')return pause();
 if(popup==='book'){closePanel();updateMenu();return}
 if(['treasure','treasureResult'].includes(popup)){closePanel();checkpoint();return}
 if(['set','pause','help'].includes(popup))closePanel()
}
function clickAction(a,i){
 unlock();if(!['listen','slow','word','sentence','sound','start','quickQuiz','quiz','replayQuiz','retryWrong','noteChime','pageTurn','placeLetter','shuffleWord','nextPuzzle','bookSpelling','nextSpelling','repeatSpelling','retrySpelling'].includes(a))tone(690,.09,'sine',0,.06,880);
 switch(a){
 case 'story':case 'mapBack':storyMap();break;
 case 'chapterStart':openChapter(i);break;
 case 'storyHero':opts.storyHero=1-opts.storyHero;storyHero();save();break;
 case 'pageTurn':turnPage();break;
 case 'pageBack':if(popup==='tale'&&scene.page>0){scene.page--;showScene()}break;
 case 'readEnd':openChapter(scene.i,true);break;
 case 'beginEpisode':beginEpisode();break;
 case 'noteChime':bellTone(i);break;
 case 'album':openAlbum();break;
 case 'leaf':album.i=i;showAlbum();break;
 case 'albumLevel':album.level=i;showAlbum();break;
 case 'shuffleWord':shuffleWord();break;
 case 'nextPuzzle':album.i=(album.i+1)%stories.length;shuffleWord();break;
 case 'placeLetter':placeLetter(i);break;
 case 'backAlbum':showAlbum();break;
 case 'level':opts.level=i;save();updateMenu();break;
 case 'set':setup();break;
 case 'stageSelect':stagePicker();break;
 case 'pickStage':setup(null,i);break;
 case 'zoom':toggleView();break;
 case 'resume':chooseSave();break;
 case 'openSave':openSave(i);break;
 case 'music':opts.music=!opts.music;save();$('[data-act=music]').textContent='BGM '+(opts.music?'ON':'OFF');if(opts.music&&!opts.sound){opts.sound=true;save();syncTools()}break;
 case 'quiz':quizStart();break;
 case 'replayQuiz':quizStart(quiz.full,quiz.study);break;
 case 'retryWrong':retryMissed();break;
 case 'quickQuiz':quizStart(practiceSet(),true);break;
 case 'bookSpelling':bookSpelling(practiceSet());break;
 case 'nextSpelling':nextSpelling();break;
 case 'retrySpelling':bookSpelling(puzzle.course.missed,puzzle.course.full);break;
 case 'repeatSpelling':bookSpelling(puzzle.course.full);break;
 case 'backBook':dismiss();break;
 case 'custom':setup(practiceSet());break;
 case 'choose':chooseWord(i);break;
 case 'answer':answerWord(i);break;
 case 'quizNext':nextWord();break;
 case 'result':dismiss();break;
 case 'peace':case 'guide':opts[a]=!opts[a];save();toggles();break;
 case 'start':
  if(chosenDeck){opts.level=shelf;save();start(i,chosenDeck);chosenDeck=null}
  else start(i,undefined,null,startStage);
  break;
 case 'sound':opts.sound=!opts.sound;if(!opts.sound)voice.pause();else chime([660,880]);save();syncTools();break;
 case 'full':toggleScreen();break;
 case 'book':shelf=opts.level;choices=[];bookScroll=chapter=0;book();break;
 case 'shelf':if(shelf!==i)choices=[];shelf=i;bookScroll=chapter=0;book();break;
 case 'chapter':if((chapter===-1)!==(i===-1))choices=[];chapter=i;bookScroll=0;book();break;
 case 'word':speak(game.word.id);break;
 case 'skill':useSkill();break;
 case 'evade':evade();break;
 case 'treasureAnswer':answerTreasure(i);break;
 case 'target':nextTarget();break;
 case 'slow':speak(i,0,true,.75);break;
 case 'listen':case 'sentence':speak(i,+(a==='sentence'));break;
 case 'help':help();break;
 case 'pause':pause();break;
 case 'close':dismiss();break;
 case 'home':home();break;
 case 'saveAgain':retryStorage();break;
 case 'again':start(game.player,plan(game.set.length),null,game.first);break;
 case 'restart':start(game.player,game.set,game.episode,game.first);break;
 case 'next':if(isStory(game))openChapter(game.episode,true);else if(endOfSet(game))finish();else{game.lives=Math.min(3,game.lives+1);newRound(game.round+1)}break;
 case 'retryBoss':retryDuel();break;
 case 'retry':game.lives=3;game.score=game.previous;game.power={...game.initial};newRound(game.round);break;
 case 'hint':hint();break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');
 if(b){clickAction(b.dataset.act,+b.dataset.i);return}
 if(popup==='tale'&&e.target.closest('.speech,.castLine,.landscape')){clickAction('pageTurn');return}
 if(e.target===$('#layer')&&popup!=='tale')dismiss();
});
document.addEventListener('fullscreenchange',syncTools);
document.addEventListener('webkitfullscreenchange',syncTools);
document.addEventListener('pointerdown',unlock,{passive:true});
// Chromium caps the size of CSS custom properties. Do not store a multi-MB
// offline data URI in one, or an entire chapter's illustrations can vanish.
function backgroundURL(src){
 if(!src.startsWith('data:')||src.length<950000)return src;
 const payload=atob(src.slice(src.indexOf(',')+1)),bytes=new Uint8Array(payload.length);
 for(let i=0;i<payload.length;i++)bytes[i]=payload.charCodeAt(i);
 return URL.createObjectURL(new Blob([bytes],{type:src.slice(5,src.indexOf(';'))}))
}
function initUI(){
 restoreProgress();restoreSaves();
 $('#art').src=ART.cover;$('#logo').src=ART.logo;
 for(const [key,name] of [['bg','cover'],['heroes','heroes'],['town','town'],['library','arena3'],['garden','arena5'],['chapter1','chapter1'],['chapter2','chapter2']])$('#app').style.setProperty('--'+key,'url("'+backgroundURL(ART[name])+'")');
 $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
 $('#sparkles').innerHTML=Array.from({length:22},(_,i)=>`<i style="top:${(i*47+13)%93}%;left:${(i*29+1)%97}%;--s:${1.1+i%4*.56};--d:-${i*.71}s"></i>`).join('');
 $('.drift').innerHTML=Array.from({length:13},(_,i)=>`<i style="left:${(i*7+6)%99}%;animation-delay:-${i*2.1}s;animation-duration:${9+i%6}s"></i>`).join('');
 updateMenu();$('#home').hidden=false;
}
