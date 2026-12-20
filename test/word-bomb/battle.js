// Boss encounters, treasure and character powers. All persistent state is plain data.
const bossInfo={
 2:{key:'reader',name:'本食いオバケ',hp:3,ink:'#5af3ce',clue:'本食いオバケだ！　合言葉を作って、食べられたページを取り戻そう。',tip:'紫の列から\n離れよう！'},
 5:{key:'king',name:'からくりネズミ王',hp:4,ink:'#ffbb51',clue:'歯車が動いた！　からくりネズミ王が箱にかけた鍵を、合言葉で開けて！',tip:'歯車が来るよ\n紫の外へ！'},
 9:{key:'lord',name:'月影の大魔王',hp:5,ink:'#de91ff',clue:'影が集まって月影の大魔王に！　合言葉で本物の星を見つけよう！',tip:'分身の連鎖！\n紫の外へ！'}
};
const skills=['ファイアストーム','ムーンフリーズ'];
const dueling=()=>game?.boss?.phase==='duel';
const empowered=()=>game?.skillUntil>game?.time;
const frozen=()=>game?.player===1&&empowered();
const fireproof=()=>game?.player===0&&empowered();
function prepareBattles(){
 for(const [i,key] of ['reader','king','lord'].entries()){
  for(let j=0;j<3;j++)cut(key+j,'bosses',j*362,[0,361,730][i],361,[354,348,348][i])
 }
 cut('chest','bosses',7,1136,344,290);
 cut('treasure','bosses',382,1102,321,328);
 cut('gear','bosses',741,1105,326,325)
}
function newChallenge(g){
 const info=bossInfo[g.episode];
 g.boss=info&&!opts.peace?{phase:'sealed',hp:info.hp}:null;
 Object.assign(g,{duelStart:null,bonusTime:0,skillUsed:false,skillUntil:0,chain:0,chainUntil:0,bestChain:0});
 // Leave the initial fire upgrades on the main routes. One side passage hides the quiz.
 const p=Object.keys(g.items).map(Number).find(k=>dist(k,g.hero.p)===5&&g.items[k]==='extra');
 g.chest=null;
 if(p===undefined)return;
 const spare=g.grid.findIndex((v,i)=>v==='box'&&!g.items[i]&&i!==g.door);
 if(spare>=0)g.items[spare]=g.items[p];
 delete g.items[p];
 const pool=data.filter(w=>w.level===g.word.level&&w.id!==g.word.id&&w.ja!==g.word.ja);
 const focus=pool.filter(w=>opts.review[w.id]);
 const w=pick(focus.length?focus:pool.filter(w=>w.group===g.word.group));
 const answers=[w];
 for(const other of mix(pool)){
  if(!answers.some(a=>a.ja===other.ja))answers.push(other);
  if(answers.length===3)break
 }
 g.chest={p,id:w.id,choices:mix(answers.map(a=>a.id))}
}
function treasureReward(){
 const g=game;
 return opts.peace?(g.power.radius<4?'500 点 ＋ 火力アップ':'600 点'):
  g.lives<3?'500 点 ＋ ハート１個':!g.shield?'500 点 ＋ シールド':'650 点'
}
function treasurePrompt(w,picture,answer=false){
 const speech=`<div class="treasureAudio" role="group" aria-label="英単語の発音">
  <button class="minor" data-act="listen" data-i="${w.id}" aria-label="${w.en} の発音を聞く">${icon('sound')}<span>発音</span></button>
  <button class="minor" data-act="slow" data-i="${w.id}" aria-label="${w.en} をゆっくり聞く　0.75倍速">${icon('slow')}<span>ゆっくり</span></button>
 </div>`;
 return `<div class="treasurePrompt">${picture}<div>
  ${answer?'':'<div>この英語の意味は？</div>'}<strong>${w.en}</strong>${answer?'<div>'+w.ja+'</div>':''}
  ${speech}</div></div>`
}
function treasureQuiz(){
 const g=game,c=g?.chest;
 if(!c||popup||g.grid[c.p]||mode!=='play')return;
 const w=data[c.id];
 panel('treasure','宝箱クイズ',`${treasurePrompt(w,pic('chest'))}
 <div class="treasureOptions">${c.choices.map((id,k)=>btn('treasureAnswer','<b>'+(k+1)+'</b>'+data[id].ja,'minor',id)).join('')}</div>
 <div class="fine">正解で ${treasureReward()}</div>`);
 speak(w.id,0,false)
}
function answerTreasure(id){
 const g=game,c=g?.chest;
 if(popup!=='treasure'||!c||!c.choices.includes(id))return;
 const ok=id===c.id,w=data[c.id];
 g.chest=null;
 let reward='単語帳の「復習」に入れたよ';
 if(ok){
  delete opts.review[w.id];
  g.score+=500;
  if(opts.peace){
   if(g.power.radius<4){g.power.radius++;reward='＋500 点　火力アップ！'}
   else{g.score+=100;reward='火力は最大！　＋600 点'}
  }else if(g.lives<3){g.lives++;reward='＋500 点　ハートを１個回復！'}
  else if(!g.shield){g.shield=true;reward='＋500 点　シールド獲得！'}
  else{g.score+=150;reward='すでに元気いっぱい！　＋650 点'}
  burst(c.p,'#ffe06c',24);react('jump','cheer');chime([659,784,988,1318])
 }else{
  opts.review[w.id]=true;react('surprise','wave');tone(330,.23,'triangle',0,.05,220)
 }
 save();updateStats();notice(objective());draw();
 panel('treasureResult',ok?'大当たり！':'もう一度、聞いてみよう',`${treasurePrompt(w,ok?pic('treasure'):hero(1-g.player),true)}
 <div class="example treasureAudio"><div><div class="en">${emphasize(w)}</div><div class="jpLine">${w.meaning}</div></div>
 <button data-act="sentence" data-i="${w.id}" aria-label="${w.en} の例文を聞く" class="minor">${icon('sound')}<span>例文</span></button></div>
 <div class="prize">${reward}</div>${btn('close','迷路に戻る'+icon('play'),'primary')}`,false);
 checkpoint();speak(w.id,0,false)
}
function chainAward(p,letter=false){
 const g=game;
 g.chain=g.chainUntil>g.time?g.chain+1:1;
 g.bestChain=Math.max(g.bestChain||0,g.chain);
 g.chainUntil=g.time+5;
 const factor=Math.min(g.chain,5);
 if(factor>1){
  tone(440*Math.pow(2,factor/6),.19,'sine',.05,.055);
  if(!letter)popText(p,'×'+factor,'#ffdb5c')
 }
 syncCombo();return factor
}
function syncCombo(){
 const g=game,tag=$('#combo'),visible=g.chain>1&&g.time<g.chainUntil;
 if(!visible){tag.hidden=true;return}
 tag.hidden=false;
 const text=g.chain+' COMBO　×'+Math.min(5,g.chain);
 if(tag.textContent!==text)tag.textContent=text;
 const left=Math.min(100,Math.ceil(20*(g.chainUntil-g.time)))+'%';
 if(tag.style.getPropertyValue('--left')!==left)tag.style.setProperty('--left',left)
}
function syncSkill(){
 const g=game,el=$('#skill'),active=empowered(),show=completed()&&(!g.skillUsed||active);
 const seconds=Math.ceil(g.skillUntil-g.time),k=[g.player,show,active?seconds:0].join('.');
 const bar=$('#charge');
 const fill=Math.ceil((active?(g.skillUntil-g.time)/6:g.skillUsed?0:g.next/g.word.en.length)*100)+'%';
 if(bar.style.getPropertyValue('--fill')!==fill)bar.style.setProperty('--fill',fill);
 bar.classList.toggle('active',active);
 bar.classList.toggle('ice',g.player===1);
 if(k===el.dataset.state)return;
 el.dataset.state=k;el.hidden=!show;$('#jp').hidden=show;
 el.className=g.player?'ice':'solar';el.disabled=active;
 el.setAttribute('aria-label',skills[g.player]+(active?' 発動中':'を使う'));
 if(show)el.innerHTML=`<b>${active?(g.player?'時間停止 ':'爆風ガード ')+seconds+'秒':'必殺技'}</b><small>${skills[g.player]}</small>`
}
function useSkill(){
 const g=game;
 if(!g||popup||mode!=='play'||!completed()||g.skillUsed)return;
 g.skillUsed=true;g.skillUntil=g.time+6;g.running=true;
 react('jump','cheer');burst(g.hero.p,g.player?'#8ffbff':'#ffbd3e',22);
 if(g.player){
  chime([1568,1318,1174,988]);notice('６秒間ストップ！\n今がチャンス！')
 }else{
  // A free immediate cross, using the same wall and chain rules as a regular bomb.
  const b={p:g.hero.p,radius:Math.max(3,g.power.radius),t:0};
  g.bombs.push(b);explode(b);
  if(g.boss?.phase!=='won'){chime([392,523,659,988]);notice('６秒間は\n爆風に無敵！')}
 }
 syncSkill();syncEvade()
}
function updateChallenge(dt){
 const g=game;
 if(g.chain){if(g.time>=g.chainUntil)g.chain=0;syncCombo()}
 if(g.skillUntil){
  if(!empowered())g.skillUntil=0;
  syncSkill()
 }
 if(dueling()&&g.running)bossTick(dt)
}
// The upper three rows are a stage. Only the three lit tiles at the foot of
// the boss can be hit. Positions and warnings advance in simulation time.
function startDuel(){
 const g=game,b=g.boss;
 g.duelStart={score:g.score,shield:g.shield,remaining:g.remaining,bricks:g.bricks,bestChain:g.bestChain,
  chest:g.chest?{...g.chest}:null};
 releaseInputs();clearEffects();
 Object.assign(b,{phase:'duel',x:5,from:5,slide:0,hurt:0,turn:0,struck:false,counter:false,counters:0,growth:0,delay:2.1,attacks:[]});
 g.grid=Array.from({length:N},(_,p)=>p<33?'altar':'');
 for(const p of [46,52,68,74,81,83])g.grid[p]='stone';
 // Two open side lanes remain available even before any bricks are removed.
 const edges=[[67,75,78,86],[67,75,90,96],[79,85,90,96]][g.round];
 for(const p of [45,53,56,64,57,63,...edges])g.grid[p]='box';
 g.door=93;g.items={};g.hero=actor(82);g.hero.dir=0;
 if(g.chest){g.chest.p=88}
 g.items[56]='heart';g.items[64]='shield';
 g.bonusTime=Math.max(0,90-g.remaining);g.remaining+=g.bonusTime;
 Object.assign(g,{bombs:[],flames:[],particles:[],pops:[],inv:0,ouch:0,shake:0,running:false,
  skillUntil:0,skillUsed:false,chain:0,chainUntil:0,warnEscape:false});
 g.lives=Math.min(3,g.lives+1);
 restartTune();resetFloor();syncHelper();syncEvade();syncCombo();syncSkill();updateStats();updateBombButton();
 react('surprise','surprise');notice('弱点は星！\n「ボスへ」で接近',3.4);
 chime([294,392,494,587]);speak(g.word.id,0,false);
 checkpoint()
}
function retryDuel(){
 const g=game;
 if(popup!=='over'||!g?.duelStart)return;
 closePanel();
 Object.assign(g,g.duelStart,{lives:3,timeout:false,unlocked:false,boss:{hp:bossInfo[g.episode].hp}});
 startDuel();draw()
}
function bossZone(x=game.boss.x){return [21+x,22+x,23+x]}
function bossInRange(p){return dueling()&&blast(p).some(q=>bossZone().includes(q))}
function approachBoss(){
 const g=game,b=g.boss;
 if(!dueling()||g.flee)return;
 stopTrip();
 if(bossInRange(g.hero.p)){notice('ここでボム！\n星をねらおう',1.2);return}
 const danger=warningCells();
 const options=[];
 for(let row=3;row<=2+g.power.radius;row++){
  for(const x of [b.x,b.x-1,b.x+1]){
   const p=W*row+x;
   if(!free(p)||!bossInRange(p))continue;
   const path=pathTo(g.hero.p,p,false,danger);
   if(path)options.push({p,path,cost:path.length+(x===b.x?0:1)+path.filter(q=>danger.has(q)).length*10})
  }
 }
 const goal=options.sort((a,b)=>a.cost-b.cost)[0];
 if(!goal){notice('爆風が消えたら\nもう一度！',1);return}
 navigate(goal.p,true);
 if(g.trip)g.trip.boss=true;
 notice('星の下まで\n近づくよ！',1)
}
function hitBoss(cells){
 if(!dueling())return false;
 const g=game,b=g.boss;
 if(b.hurt>0||!cells.some(p=>bossZone().includes(p)))return false;
 const p=22+b.x;
 if(b.counter){
  b.counter=false;b.counters=(b.counters||0)+1;g.score+=200;
  popText(p+W,'+200','#81ffde');chime([659,988,1319])
 }
 b.hp--;b.hurt=.55;
 burst(p,'#ffed7a',24);chime([880,1175]);react('cheer','jump');
 if(!b.hp){
  b.phase='won';b.attacks=[];b.wonAt=g.time;g.score+=1000;
  popText(p,'+1000','#ffdb42');stopTrip();
  return true
 }
 b.from=b.x;b.x=[5,2,8,5,2][bossInfo[g.episode].hp-b.hp];b.slide=.55;
 if(!b.attacks.length)b.delay=Math.min(b.delay,.8);
 notice('命中！\nあと '+b.hp+' 回！',1);
 return true
}
function strikeCells(p){
 return [p,...dirs.map(d=>neighbor(p,d))].filter(k=>k>=33&&game.grid[k]!=='stone')
}
function warningCells(){
 const set=new Set();
 if(dueling())for(const a of game.boss.attacks)for(const p of a.cells)if(threatened(a,p))set.add(p);
 return set
}
function launchAttack(){
 const g=game,b=g.boss,target=g.hero.p,row=yof(target);
 b.turn++;b.struck=g.inv>0||fireproof();
 const add=(kind,p,cells,wait)=>b.attacks.push({kind,p,cells,wait,age:0});
 if(g.episode===2){
  const beam=Array.from({length:W},(_,x)=>row*W+x).filter(p=>g.grid[p]!=='stone');
  add('gust',target,beam,1.65)
 }else if(g.episode===5){
  // Roll from the far end of the open lane without passing through a wall.
  const lane=d=>{
   const path=[target];
   for(let p=neighbor(target,d);p>=33&&!g.grid[p];p=neighbor(p,d))path.unshift(p);
   return path
  };
  const route=dirs.map(lane).sort((a,b)=>b.length-a.length)[0];
  add('gear',target,[...new Set([...route,...strikeCells(target)])],1.2+route.length*.14);
  Object.assign(b.attacks[0],{route})
 }else{
  const side=xof(target)>5?-1:1;
  for(const [i,dx] of [0,2,4].entries()){
   const p=target+dx*side;
   add('shadow',p,strikeCells(p),1.35+i*.53);
   b.attacks.at(-1).order=i+1
  }
 }
 notice(bossInfo[g.episode].tip,1.4);tone(275,.38,'triangle',0,.085,412)
}
function bossTick(dt){
 const g=game,b=g.boss;
 b.hurt=Math.max(0,b.hurt-dt);
 b.slide=Math.max(0,b.slide-dt);
 if(frozen())return;
 if(fireproof()&&b.attacks.length)b.struck=true;
 if(!b.attacks.length){if((b.delay-=dt)<=0)launchAttack();return}
 for(const a of b.attacks){
  a.age+=dt;
  if(a.age<a.wait){
   if(!fireproof()&&a.kind==='gear'&&a.age>=1.2&&gearCell(a)===currentCell(g.hero))hurt();
   if(popup)return;
   continue
  }
  if(!a.fired){
   a.fired=true;
   if(a.kind==='gear')a.cells=strikeCells(a.p);
   if(a.kind==='gust'){
    const food=a.cells.find(p=>g.grid[p]==='box')??g.grid.findIndex(k=>k==='box');
    if(food>=0){
     g.grid[food]='';crumble(food);b.growth=Math.min(3,b.growth+1);resetFloor();
     a.food=food
    }
   }
   for(const p of a.cells)burst(p,'#e89aff',5);
   tone(215,.26,'triangle',0,.085,83)
  }
  if(!fireproof()&&a.cells.includes(currentCell(g.hero)))hurt();
  if(popup)return
 }
 b.attacks=b.attacks.filter(a=>a.age<a.wait+.42);
 if(!b.attacks.length)clearAttack()
}
function gearCell(a){
 return a.route[gearIndex(a)]
}

// Estimate danger at each step. The gear's trail is walkable once its teeth pass.
function gearIndex(a){
 return Math.min(a.route.length-1,Math.max(0,Math.round((a.age-1.2)/.14)))
}
function threatened(a,p){
 return a.cells.includes(p)&&(a.kind!=='gear'||a.fired||dist(p,a.p)<=1||a.route.indexOf(p)>=gearIndex(a))
}
function evadeRoute(){
 const g=game;
 if(!dueling()||!g.boss.attacks.length||g.flee||g.trip?.evade||empowered())return null;
 const start=g.hero.p,threat=warningCells();
 if(!threat.has(start))return null;
 const hot=new Set(g.flames.flatMap(f=>f.cells));
 for(const a of g.boss.attacks){
  if(a.fired)for(const p of a.cells)hot.add(p);
  if(a.kind==='gear'&&!a.fired&&a.age>=1.2)hot.add(gearCell(a))
 }
 const bombs=blastTimes(),seen=new Set([start]),queue=[[start]];
 // Prefer leaving the rolling gear's lane, even if following it is equally short.
 const rail=g.boss.attacks.find(a=>a.kind==='gear'&&!a.fired)?.route;
 const search=rail?.length>1&&xof(rail[0])===xof(rail[1])?[1,3,0,2]:[0,2,1,3];
 for(const route of queue){
  const p=route.at(-1);
  if(!threat.has(p)&&!bombs.has(p)&&p!==g.chest?.p)return route;
  if(route.length>=7)continue;
  for(const d of search){
   const q=neighbor(p,d);
   if(seen.has(q)||!free(q)||hot.has(q))continue;
   if(bombs.has(q)&&bombs.get(q)<.16*(route.length+1))continue;
   seen.add(q);queue.push([...route,q])
  }
 }
 return null
}
function syncEvade(){
 const route=evadeRoute(),el=$('#evade');
 const visible=!!route;
 if(el.hidden===visible){
  el.hidden=!visible;
  $('#coach').classList.toggle('evade',visible);
  if(route)el.querySelector('small').textContent=['本の波','歯車','連鎖爆発'][game.round]+'が来る！'
 }
 if(visible){
  // Time until the first hit on this square, including a passing gear.
  const p=game.hero.p;
  let left=Infinity,whole=1;
  for(const a of game.boss.attacks){
   if(!threatened(a,p))continue;
   const n=a.route?.indexOf(p)??-1;
   const impact=n<0||n<gearIndex(a)||a.fired?a.wait:1.2+Math.max(0,n-.5)*.14;
   if(impact-a.age<left){left=impact-a.age;whole=impact}
  }
  const fill=Math.max(0,Math.min(100,Math.ceil(100*left/whole)))+'%';
  if(el.style.getPropertyValue('--limit')!==fill)el.style.setProperty('--limit',fill);
  el.classList.toggle('urgent',left<.55)
 }
 return route
}
function evade(route=evadeRoute()){
 if(popup||!route)return;
 releaseInputs();
 const g=game;
 g.route=route.slice(1);g.trip={p:route.at(-1),phase:'walk',evade:true};
 g.running=true;syncEvade();
 tone(480,.2,'sine',0,.075,1120);notice('緑のマスへ！',.65)
}
function clearAttack(){
 const g=game,b=g.boss;
 b.delay=g.episode===9?1.6:2.05;
 if(!b.struck&&g.inv<=0&&!empowered()){
  b.counter=true;
  notice('反撃チャンス！\n次の命中 ＋200',1.65);
  react('smile','cheer');chime([740,988])
 }else if(!g.noteUntil||$('#note').textContent===bossInfo[g.episode].tip)notice(objective(),1)
}
function finishDuel(){
 const g=game;
 // The last blast is a victory effect. Do not lose a cleared encounter to the same blast.
 g.inv=Math.max(g.inv,.65);g.bombs=[];g.flee=false;stopTrip();g.skillUntil=0;g.skillUsed=true;
 syncSkill();syncEvade();restartTune();updateBombButton();syncHelper();
 react('jump','cheer');chime([523,659,784,1047,1318]);
 notice('ボス撃破！\n出口へ進もう',3)
}
