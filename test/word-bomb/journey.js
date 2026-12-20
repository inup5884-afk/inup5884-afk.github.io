// Local progress, synthesized music and end-of-stage activities.
const saveKey='word-bomb-checkpoint-v2';
// Keep both courses in one atomic record. The primary slot can still be read
// by the single-save version. Old records go into their original course.
const saves=[null,null];
let bookmark=null;
const isRecord=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const inRange=(n,length)=>Number.isInteger(n)&&n>=0&&n<length;
const wordId=id=>inRange(id,data.length);
const validMarks=v=>Array.isArray(v)&&v.length===3&&v.every(x=>typeof x==='boolean');
function readLocalObject(key){
 try{
  const v=JSON.parse(localStorage.getItem(key));
  return isRecord(v)?v:null
 }catch{return null}
}
function savedWord(entry){
 const id=entry?.id??entry;
 if(wordId(id))return data[id];
 return data.find(w=>w.en===entry?.en)
}
// A valid ID may still point to the wrong word. Compare both copies with
// the letters left on the board, counting repeated letters separately.
function savedRoundWord(g,index,backup){
 if(!Array.isArray(g.grid))return null;
 function letters(tiles){
  if(!isRecord(tiles))return null;
  const chars=[];
  for(const [key,c] of Object.entries(tiles)){
   const p=Number(key);
   if(!inRange(p,g.grid.length)||String(p)!==key||g.grid[p]&&g.grid[p]!=='box')return null;
   if(typeof c!=='string'||!/^[a-z]$/.test(c))return null;
   chars.push(c)
  }
  return chars.sort().join('')
 }
 const matches=(w,s)=>w&&inRange(g.next,w.en.length+1)&&[...w.en.slice(g.next)].sort().join('')===s;
 const votes=new Map();
 function add(w){if(w)votes.set(w,(votes.get(w)||0)+1)}
 for(const entry of [g.set[index],g.word]){
  const id=entry?.id??entry;
  if(wordId(id))add(data[id]);
  add(data.find(w=>w.en===entry?.en))
 }
 const copy=data.find(w=>w.en===backup?.en);
 const usable=matches(copy,letters(backup?.tiles))&&(!votes.size||votes.has(copy));
 if(usable)add(copy);
 const board=letters(g.tiles);
 let chosen=null;
 for(const [w,count] of votes){
  if(matches(w,board)&&count>(votes.get(chosen)||0))chosen=w
 }
 if(chosen)return chosen;
 // Only restore known positions from this checkpoint. Never invent a tile or advance the player.
 if(!usable)return null;
 g.tiles=backup.tiles;
 return copy
}
function playableState(g,s){
 const count=s.cols*s.rows,cell=p=>inRange(p,count),cells=list=>Array.isArray(list)&&list.every(cell);
 const actor=a=>cell(a?.p)&&cell(a.was)&&Number.isFinite(a.progress);
 const power=n=>Number.isInteger(n)&&n>0&&n<=count;
 if(!Array.isArray(g.grid)||g.grid.length!==count||!cell(g.door)||!actor(g.hero)||
    !isRecord(g.power)||!power(g.power.radius)||!power(g.power.capacity)||
    !isRecord(g.items)||
    !inRange(g.player,2)||!inRange(g.next,g.word.en.length+1)||
    ![g.score,g.lives,g.remaining,g.time].every(Number.isFinite)||g.lives<1)return false;
 if(!Array.isArray(g.mobs)||!g.mobs.every(actor)||
    !Array.isArray(g.bombs)||!g.bombs.every(b=>cell(b?.p)&&Number.isFinite(b.t)&&power(b.radius))||
    !Array.isArray(g.flames)||!g.flames.every(f=>cells(f?.cells)&&Number.isFinite(f.t)))return false;
 const b=g.boss;
 if(b&&(!bossInfo[g.episode]||!['sealed','duel','won'].includes(b.phase)))return false;
 if(b?.phase==='duel'&&(!Array.isArray(b.attacks)||!b.attacks.every(a=>cells(a?.cells)&&(a.kind!=='gear'||cells(a.route)))))return false;
 return true
}
function restoreSlot(trial){
 if(!isRecord(trial)||!isRecord(trial.state))return;
 const {other,...record}=trial,g=record.state,story=isStory(g);
 if((g.episode!=null&&!story)||!Array.isArray(g.set)||!inRange(g.round,stages.length))return;
 const validCourse=story?g.set.length===1&&g.round<3:
  (g.set.length===3||isTour(g))&&g.round<g.set.length;
 if(!validCourse)return;
 const i=story?0:g.round;
 const word=savedRoundWord(g,i,record.spelling);
 if(!word)return;
 g.set=g.set.map((v,k)=>k===i?word:savedWord(v));
 if(g.set.some(w=>!w))return;
 g.word=g.set[i];
 if(!playableState(g,stages[g.round]))return;
 if(!inRange(g.first,g.round+1))g.first=0;
 const report=r=>validMarks(r?.marks)&&Number.isFinite(r.points)&&Number.isFinite(r.bricks);
 g.results=Array.isArray(g.results)?g.results.map(r=>report(r)?r:null):[];
 if(record.cleared&&!hasClear(record))return;
 const c=g.chest;
 if(c&&(!inRange(c.p,g.grid.length)||!wordId(c.id)||!Array.isArray(c.choices)||
    c.choices.length!==3||!c.choices.every(wordId)||!c.choices.includes(c.id)))g.chest=null;
 Object.assign(g,{particles:[],pops:[],route:[],trip:null,flee:false,corner:null});
 if(!inRange(record.level,grades.length))record.level=g.word.level;
 for(const k of ['guide','peace'])if(typeof record[k]!=='boolean')record[k]=opts[k];
 if(typeof record.note!=='string')record.note=null;
 saves[+story]=record;bookmark=record
}
function restoreSaves(){
 // Run after the dictionary and story have loaded. Never rewrite storage on startup.
 const trial=readLocalObject(saveKey);
 restoreSlot(trial?.other);restoreSlot(trial)
}
// Only retry the latest change to each key. The checkpoint value already
// contains both courses, even after leaving the maze or switching modes.
const pendingWrites=new Map();
function storeLocal(key,value){
 const pending=pendingWrites.size;
 try{
  if(value===null)localStorage.removeItem(key);
  else localStorage.setItem(key,JSON.stringify(value));
  pendingWrites.delete(key)
 }catch{
  pendingWrites.set(key,value)
 }
 if(pending||pendingWrites.size)syncSaveNotice()
}
function retryStorage(){
 if(!pendingWrites.size)return;
 for(const [key,value] of [...pendingWrites])storeLocal(key,value);
 if(pendingWrites.size)syncSaveNotice(true);
 else showSaveOK()
}
function writeSlot(story,record){
 const index=Number(story),other=saves[1-index];
 saves[index]=record;bookmark=record||other;
 storeLocal(saveKey,bookmark?{...bookmark,other:record?other:null}:null)
}
function hasClear(record){
 const g=record?.state;
 return record?.cleared===true&&!isStory(g)&&g.results?.[g.round]?.marks?.[0]===true
}
function checkpoint(cleared=false){
 if(!game||mode!=='play'||!['','pause','help','treasure','treasureResult'].includes(popup))return;
 const state={...game,particles:[],pops:[],trip:null,flee:false,route:[],corner:null,blockGoal:false,marker:-1};
 const record={state,note:game.trip?null:$('#note').textContent,level:opts.level,guide:opts.guide,peace:opts.peace};
 // Keep a small independent copy of the remaining letters in the same atomic save.
 record.spelling={en:game.word.en,tiles:game.tiles};
 if(cleared)record.cleared=true;
 writeSlot(isStory(game),JSON.parse(JSON.stringify(record)))
}
function clearCheckpoint(story=isStory(game)){
 writeSlot(story,null)
}
function resume(record=bookmark){
 if(!record)return;
 closePanel();
 const {state,level,guide,peace}=record;
 Object.assign(opts,{level,guide,peace});
 if(isStory(state))opts.storyHero=state.player;
 save();scene=null;
 game=JSON.parse(JSON.stringify(state));mode='play';$('#app').classList.add('playing');
 $('#home').hidden=true;$('#field').hidden=false;
 syncTools();presentStage();$('#note').textContent=record.note||objective();draw();
 // Render the saved result directly. Crossing the exit again would award the time bonus twice.
 if(hasClear(record))showClear();else pause()
}
function updateBombButton(way){
 const g=game,left=g.power.capacity-g.bombs.length,el=$('#bomb');
 const freeSlot=left>0&&!hasBomb(g.hero.p);
 const canRun=!freeSlot&&!g.flee&&(way??safestRoute(blastTimes())).length>0;
 const action=freeSlot?'ready':canRun?'run':'wait';
 if(el.dataset.state!==action||el.dataset.left!==String(left)){
  el.dataset.state=action;el.dataset.left=left;
  el.classList.toggle('waiting',action==='wait');
  el.querySelector('span').textContent=freeSlot?'ボム':canRun?'にげる':'待機中';
  el.setAttribute('aria-label',freeSlot?'ボムを置く　残り'+left+'個':canRun?'にげる　緑のマスへ移動':'ボムの爆発待ち');
 }
 if(!freeSlot){
  const time=Math.min(...g.bombs.map(b=>b.t));
  const progress=Math.max(0,Math.round(100*time/2.1))+'%';
  if(el.style.getPropertyValue('--fuse')!==progress)el.style.setProperty('--fuse',progress)
 }
 if($('#stock').textContent!==String(g.power.capacity))$('#stock').textContent=g.power.capacity
}
let noise=null;
function thump(){
 if(!ac||!opts.sound)return;
 if(!noise){
  noise=ac.createBuffer(1,Math.floor(ac.sampleRate*.42),ac.sampleRate);
  const arr=noise.getChannelData(0);
  let phase=37;
  for(let i=0;i<arr.length;i++){phase=phase*16807%2147483647;arr[i]=phase/1073741824-1}
 }
 let s=ac.createBufferSource(),lp=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime;
 s.buffer=noise;lp.type='lowpass';lp.frequency.setValueAtTime(2500,t);lp.frequency.exponentialRampToValueAtTime(110,t+.36);
 v.gain.setValueAtTime(.24,t);v.gain.exponentialRampToValueAtTime(.0001,t+.4);
 s.connect(lp).connect(v).connect(ac.destination);s.start(t);
 tone(146,.36,'triangle',0,.18,29)
}
// Eight bars per location. Keep the voice above the accompaniment.
const songs=[
 [[48,55,57,53,52,50,55,55],[16,19,24,23,21,19,16,14,12,16,21,19,17,16,14,19]],
 [[45,48,50,52,45,41,43,40],[12,19,21,16,17,14,11,16,12,14,16,19,14,11,9,16]],
 [[50,55,52,57,54,47,52,57],[21,18,14,16,19,23,21,25,26,25,21,18,16,19,21,13]]
];
let beat=0,beatAt=0;
function restartTune(){beat=0;beatAt=0}
function playTune(){
 if(!opts.music||!opts.sound||!ac||ac.state!=='running'||!game.running)return;
 const t=ac.currentTime;if(t<beatAt)return;
 const k=themeOf(game),battle=dueling(),b=beat%64,offset=[0,-3,2][k];
 const [bass,melody]=battle?[[45,45,41,43,45,48,47,40],[9,12,16,21,17,16,14,19,21,24,23,21,19,17,16,11]]:songs[k];
 const hz=n=>440*2**((n-69)/12);
 const low=bass[b>>3],level=voice.paused?.029:.007;
 if(b%4===0)tone(hz(low+(b%8===4?7:0)),.39,'triangle',0,level);
 if(b%4===2)tone(hz(low+12),.22,'sine',0,level*.33);
 if([0,3,6].includes(b%8)){
  const n=melody[b>>2]+60+offset-(b%8===3?12:0);
  tone(hz(n),.31,'sine',0,level*.45);
  tone(hz(n+12),.15,'triangle',0,level*.13)
 }
 if(battle&&b%4===1)tone(hz(low+19),.1,'triangle',0,level*.42);
 beat++;beatAt=t+(battle?(frozen()?.235:game.boss.hp===1?.128:.149):[.18,.192,.166][k])
}
function medals(report){
 const labels=['脱出','ヒントなし','無傷'];
 return '<div class="medals">'+labels.map((label,i)=>`<div class="medal ${report[i]?'gold':''}" style="--delay:${i*.13}s">${icon('star')}<small>${label}</small></div>`).join('')+'</div>'
}
function scoreStage(){
 const g=game,marks=[true,!g.usedHint,!g.damage];
 g.results[g.round]={marks,bricks:g.bricks,points:g.score-g.previous,seconds:Math.ceil(stages[g.round].seconds+(g.bonusTime||0)-g.remaining)};
 return g.results[g.round]
}
function emphasize(w){
 const k=w.phrase.toLowerCase().indexOf(w.en);
 return k<0?w.phrase:w.phrase.slice(0,k)+'<mark>'+w.phrase.slice(k,k+w.en.length)+'</mark>'+w.phrase.slice(k+w.en.length)
}
let quiz=null;
function quizStart(words=tourWords(game),study=false,full=words){
 // Keep the first selection intact even when several practice rounds shrink to one word.
 quiz={study,full,deck:mix(words),title:words.length<full.length?'復習':'耳だめし',index:0,hits:0,wrong:[],answered:false};
 askWord()
}
function retryMissed(){
 if(popup!=='recap'||!quiz?.wrong.length||quiz.wrong.length>=quiz.full.length)return;
 quizStart(quiz.wrong,quiz.study,quiz.full)
}
// The question and its accessible labels must not reveal the spelling.
function quizAudio(w,answered=false){
 return `<button class="minor" data-act="listen" data-i="${w.id}" aria-label="単語をもう一度聞く">${icon('sound')}<span>もう一度</span></button>
 <button class="minor" data-act="slow" data-i="${w.id}" aria-label="単語をゆっくり聞く　0.75倍速">${icon('slow')}<span>ゆっくり</span></button>
 ${answered?`<button class="minor" data-act="sentence" data-i="${w.id}" aria-label="${w.en} の例文を聞く">${icon('sound')}<span>例文</span></button>`:''}`
}
function quizProgress(q){
 if(q.deck.length===1)return '';
 const label='ここまで正解 '+q.hits+'問、復習 '+q.wrong.length+'問';
 return `<div class="quizProgress" role="img" aria-label="${label}">${q.deck.map((w,i)=>{
  if(i===q.index)return '<span class="now">'+icon('sound')+'</span>';
  if(i>q.index)return '<span>'+icon('star')+'</span>';
  return q.wrong.includes(w)?'<span class="review">'+icon('book')+'</span>':'<span class="won">'+icon('star')+'</span>'
 }).join('')}</div>`
}
function askWord(){
 const q=quiz,w=q.deck[q.index];
 q.answered=false;
 const answers=[w];
 for(const other of [...mix(q.deck),...mix(data.filter(d=>d.level===w.level))]){
  if(!answers.some(x=>x.ja===other.ja))answers.push(other);
  if(answers.length===3)break
 }
 const variants=mix(answers);
 q.choices=variants.map(x=>x.id);
 panel('listenQuiz',q.title+'　'+(q.index+1)+' / '+q.deck.length,`<div class="quizLine">${hero(q.study?q.index%2:1-game.player)}<div><p role="status">どの意味かな？</p><div class="listenTools" role="group" aria-label="聞き直す">${quizAudio(w)}</div></div></div>
 <div class="choices">${variants.map((x,k)=>`<button class="choice" data-act="answer" data-i="${x.id}" aria-keyshortcuts="${k+1}"><b>${k+1}</b><span>${x.ja}</span></button>`).join('')}</div><div id="verdict" role="status">${quizProgress(q)}</div>`);
 speak(w.id,0,true)
}
function answerWord(id){
 const q=quiz;if(popup!=='listenQuiz'||!q||q.answered||!q.choices.includes(id))return;
 q.answered=true;const w=q.deck[q.index],ok=id===w.id;
 q.respondedAt=performance.now();q.lastOK=ok;
 if(ok){delete opts.review[w.id];q.hits++;chime([660,830,990])}
 else{opts.review[w.id]=true;q.wrong.push(w);tone(310,.25,'triangle',0,.07,195)}
 save();
 for(const el of $$('.choice')){
  const target=+el.dataset.i;el.disabled=true;
  if(target===w.id||target===id){
   const correct=target===w.id;
   el.classList.add(correct?'rightChoice':'wrongChoice');
   el.querySelector('b').innerHTML=icon(correct?'check':'x');
   el.setAttribute('aria-label',(correct?'正解　':'選んだ答え　')+data[target].ja)
  }
 }
 $('.quizLine p').innerHTML=`${ok?'正解！':'答えは'} <b lang="en">${w.en}</b><span>${w.ja}</span>`;
 // Retire the question buttons so a delayed audio failure cannot change the answer.
 $('.listenTools').innerHTML=quizAudio(w,true);
 $('#verdict').innerHTML=`<div class="example"><div class="en" lang="en">${emphasize(w)}</div><div class="jpLine">${w.meaning}</div></div>${btn('quizNext',q.index===q.deck.length-1?'結果を見る':'次の問題へ','primary')}`;
 $('#verdict button').focus({preventScroll:true})
}
function nextWord(){
 if(popup!=='listenQuiz'||!quiz?.answered)return;
 if(++quiz.index<quiz.deck.length){askWord();return}
 const q=quiz,missed=q.wrong.length,total=q.full.length;
 const focused=missed>0&&missed<total;
 const replay=focused||q.deck.length<total?'全'+total+'問に再挑戦':'もう一度挑戦';
 const caption=missed?'まちがえた'+missed+'語は単語帳の「復習」にあるよ':q.deck.length<total?'さっきの単語も聞き取れたね！':'全部聞き取れたね！';
 chime(!missed?[523,659,784,1047]:[523,784]);
 panel('recap',q.title+'　'+q.hits+'問正解！',`<div class="caption">${caption}</div>
 <div class="reviewList">${(missed?q.wrong:q.deck).map(w=>wordRow(w)).join('')}</div>
 <div class="btns${focused?' retryActions':''}">${btn('result',q.study?'単語帳に戻る':'結果に戻る')}
 ${btn('replayQuiz',replay,focused?'minor':'primary')}
 ${focused?btn('retryWrong',icon('sound')+missed+'問だけ復習','primary'):''}</div>`)
}
