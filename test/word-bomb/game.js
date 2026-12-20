// All movement and damage use grid coordinates. Rendering interpolates between cells.
const dirs=[0,1,2,3],xof=p=>p%W,yof=p=>Math.floor(p/W);
function neighbor(p,d){let q=p+step[d];return q<0||q>=N||Math.abs(xof(q)-xof(p))>1?-1:q}
const dist=(a,b)=>Math.abs(xof(a)-xof(b))+Math.abs(yof(a)-yof(b));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function plan(count=3){
 const words=mix(data.filter(w=>w.level===opts.level)).sort((a,b)=>(opts.words[a.id]||0)-(opts.words[b.id]||0));
 const set=[];
 for(let i=0;i<count;i++){
  const max=(opts.level?[6,8,10]:[3,4,6])[Math.min(i,2)];
  const candidates=words.filter(w=>!set.includes(w));
  set.push(candidates.find(w=>w.en.length<=max&&(opts.words[w.id]||0)===(opts.words[candidates[0].id]||0))||candidates[0]);
 }
 return set
}
function start(player,set=plan(stages.length),episode=null,first=0){
 clearCheckpoint(Number.isInteger(episode));
 if(Number.isInteger(episode)){delete opts.reading;save()}
 game={player,set,episode,first,score:0,lives:3,results:[],power:{capacity:1,radius:1,boots:false}};
 if(isStory(game)){
  if(episode>=3)game.power.radius=2;
  if(episode>=5)game.power.capacity=2;
  if(episode>=7)game.power.boots=true
 }
 mode='play';$('#app').classList.add('playing');$('#home').hidden=true;$('#field').hidden=false;
 syncTools();newRound(isStory(game)?episode<3?0:episode<7?1:2:first)
}
function actor(p){return {p,was:p,dir:2,face:2,progress:1}}
function newRound(round){
 closePanel();releaseInputs();
 const g=game,w=g.set[isStory(g)?0:round],s=stages[round];
 setGeometry(round);
 Object.assign(g,{round,word:w,previous:g.score,hero:actor(0),time:0,next:0,grid:[],items:{},tiles:{},mobs:[],bombs:[],flames:[],particles:[],inv:0,shield:false,hint:0,route:[],noteUntil:0,shake:0,ouch:0,blockGoal:false,running:false,flashWrong:-1,wrongEnd:0});
 prepareEquipment(g,round);
 Object.assign(g,{remaining:s.seconds,reaction:null,timeout:false,initial:{...g.power},door:-1,unlocked:false,usedHint:false,damage:0,bricks:0,pops:[],marker:-1,markerUntil:0,corner:null});
 if(s.layout)buildLargeMaze(g,s);
 else buildCourtyard(g,w,round);
 if(isStory(g))arrangeEpisode(g);
 newChallenge(g);
 presentStage();
 notice(opts.guide?'金の文字を\nタップしよう！':'発音を聞いて\n文字を選ぼう',3.3);
 draw();speak(g.word.id,0,false);
 if(isTour(g)||(!isStory(g)&&round>0))checkpoint()
}
function buildCourtyard(g,w,round){
 const slots=[];
 for(let p=0;p<N;p++){
  const x=xof(p),y=yof(p);g.grid[p]=x%2&&y%2?'stone':'';
  if(!g.grid[p]&&(x>2||y>2))slots.push(p)
 }
 // Two rings surround the safe starting courtyard. No single blast cuts both.
 const inner=[3,25,33,35],outer=[5,27,49,55,57,59];
 for(const gate of [...inner,...outer])g.grid[gate]='box';
 const lanes=[[98,97,87,96],[10,9,21,32],[88,89,77,66],[50,39,51,61]].slice(0,2+round);
 const spawns=lanes.map(a=>a[0]);
 const keep=new Set(lanes.flat());
 const targets=round===0?[2,4]:round===1?[22,44]:pick([[24,46],[24,26],[22,46],[2,26]]);
 const pool=mix(slots.filter(p=>!g.grid[p]&&!targets.includes(p)&&!spawns.includes(p)));
 for(let i=2;i<w.en.length;i++){
  const near=pool.filter(p=>(i!==2||Math.max(xof(p),yof(p))>=6)&&dist(p,targets[i-1])>=3&&dist(p,targets[i-1])<=7&&targets.every(k=>dist(p,k)>1));
  const p=pick(near.length?near:pool);targets.push(p);pool.splice(pool.indexOf(p),1)
 }
 (opts.guide?targets:mix(targets)).slice(0,w.en.length).forEach((p,i)=>{g.tiles[p]=w.en[i];keep.add(p)});
 // Grow pockets of walkable floor instead of leaving single empty cells at random.
 const candidates=new Set(slots.filter(p=>!keep.has(p)&&!g.grid[p]));
 const count=36+4*round-inner.length-outer.length;
 while(candidates.size>count){
  const edges=[...candidates].filter(p=>dirs.some(d=>keep.has(neighbor(p,d))));
  const p=pick(edges.length?edges:[...candidates]);keep.add(p);candidates.delete(p)
 }
 for(const p of candidates)g.grid[p]='box';
 const far=[...candidates].filter(p=>dist(0,p)>=9&&dist(0,p)<=14);
 g.door=pick(far.length?far:outer);
 const stash=mix([...outer,...candidates].filter(p=>p!==g.door));
 // Reward the first opening and carry upgrades into the next word.
 for(const p of inner)g.items[p]=(p===3||p===33)?'fire':'extra';
 for(const [i,key] of ['extra','fire','boots','boots','heart','shield','heart','shield'].entries()){
  if(!opts.peace||i<4)g.items[stash[i]]=key
 }
 if(!opts.peace){
  for(const [i,p] of spawns.slice(0,2+round).entries())g.mobs.push({...actor(p),kind:i%2?'mouse':'ghost',face:i%2?3:1,wait:.5+i*.45});
 }
}
function presentStage(){
 const g=game,w=g.word,round=g.round;
 setGeometry(round);
 $('#field').dataset.stage=themeOf(g);
 $('#stageName').textContent=episodeLabel(g);
 const field=$('#field');
 const sceneIndex=isStory(g)?g.episode:stages[round].art;
 field.classList.toggle('storyField',sceneIndex!=null);
 field.style.cssText=sceneIndex!=null?sceneArt(sceneIndex):'';
 if(g.boss)loadHall(g.episode);
 setView(!!g.zoom);
 activeCall='';
 $('#buddy').removeAttribute('data-tone');
 $('#coach').classList.remove('near');
 $('#buddy').innerHTML=hero(1-g.player,'buddy')+'<span id="callout" hidden></span>';
 $('#buddy').style.setProperty('--accent',colors[1-g.player]);
 $('#buddy').setAttribute('aria-label',names[1-g.player]);
 $('#avatar').innerHTML=hero(g.player,'avatar');
 $('#avatar').style.borderColor=colors[g.player];
 $('#jp').textContent=w.ja;
 $('.clue .listen').setAttribute('aria-label','「'+w.ja+'」の英語を聞く');
 $('#grade').textContent=grades[opts.level];$('#count').textContent=isStory(g)?chapterNo(g.episode):(round+1)+' / '+g.set.length;
 syncHelper();
 restartTune();syncEvade();syncCombo();updateStats();updateSpelling();updateBombButton();resetFloor();clearEffects()
}
function showTime(){
 const s=Math.ceil(game.remaining);
 $('#clock').textContent=opts.peace?'∞':Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 $('#clock').classList.toggle('urgent',s<=30&&!opts.peace&&game.boss?.phase!=='won')
}
function updateStats(){
 const g=game;$('#score').innerHTML=icon('star')+String(g.score).padStart(5,'0');
 $('#foes').textContent=dueling()?g.boss.hp:g.mobs.length;
 const foePic=$('#foes').previousElementSibling,foeKey=dueling()?bossInfo[g.episode].key+'0':'ghost';
 if(foePic.dataset.pic!==foeKey){
  foePic.dataset.pic=foeKey;foePic.getContext('2d').clearRect(0,0,80,80);drawMini(foePic,foeKey);
  $('#foes').setAttribute('aria-label',dueling()?'ボスの残り体力':'残りの敵')
 }
 $('#stock').textContent=g.power.capacity;
 $('#power').textContent=g.power.radius;
 $('#quick').hidden=!g.power.boots;
 showTime();
 const lives=$('#lives');lives.innerHTML=[0,1,2].map(i=>`<canvas class="${g.lives<=i?'off':''}" width="100" height="100"></canvas>`).join('');lives.setAttribute('aria-label','残りハート '+g.lives);lives.querySelectorAll('canvas').forEach(c=>drawMini(c,'heart'))
}
function updateSpelling(){
 const g=game,n=g.word.en.length;
 syncSkill();
 const long=g.word.ja.length>7;
 $('#jp').style.setProperty('--jpSize',long?'.82em':'1em');
 $('#spell').classList.toggle('complete',completed());
 const canSelect=!completed()&&(opts.guide||g.hint>g.time);
 $('#spell').disabled=!canSelect;
 $('#spell').setAttribute('aria-label',canSelect?'次の文字 '+g.word.en[g.next]+' へ移動':completed()?g.word.en:'集めた文字 '+g.next+' / '+n);
 const s=$('#spell');s.style.setProperty('--slot',Math.min(1.02,(completed()?6.3:long?7.1:8)/n)+'em');s.innerHTML=[...g.word.en].map((c,i)=>`<span class="${i<g.next?'done':i===g.next?'next':''}">${i<g.next||opts.guide||(g.hint>g.time&&i===g.next)?c:'·'}</span>`).join('')
}
function react(main,buddy='wave'){
 game.reaction={main,buddy,at:game.time}
}
function notice(text,seconds=2.3){
 const el=$('#note');if(el.textContent!==text)el.textContent=text;
 game.noteUntil=game.time+seconds;game.warnEscape=false;game.blocked=-1;
}
function completed(){return game.next===game.word.en.length}
function objective(){
 const g=game;
 if(g.trip?.phase==='wall')return 'ここでボム！';
 if(g.trip?.phase==='wait')return '爆風が消えたら\n進むよ！';
 if(!completed()){
  if(!g.running&&opts.guide)return '金の文字を\nタップしよう！';
  if(opts.guide||g.hint>g.time)return '次の文字は\n「'+g.word.en[g.next]+'」だよ';
  return '発音を聞いて\nつづってみよう'
 }
 if(dueling()&&g.boss.attacks.length&&!empowered())return warningCells().has(g.hero.p)?bossInfo[g.episode].tip:'そこなら安心！\n紫の外で待とう';
 if(dueling()&&g.boss.counter)return bossInRange(g.hero.p)?'ここでボム！\n反撃 ＋200':'「ボスへ」で反撃\n命中で ＋200';
 if(dueling())return bossInRange(g.hero.p)?'星に当たるよ！\nここでボム！':'「ボスへ」で接近\n星に爆風を！';
 if(g.grid[g.door])return '「扉へ」で\n星印を目指そう';
 if(g.mobs.length)return 'あと '+g.mobs.length+' 匹！\n「敵を探す」で接近';
 return '扉が開いたよ\n出口へ！'
}
function syncHelper(){
 const g=game,b=$('#hint');
 const action=!completed()?'hint':g.bombs.length?'fire':dueling()?'boss':g.grid[g.door]?'door':g.mobs.length?'hunt':'exit';
 if(b.dataset.action===action)return;
 const [symbol,label]={hint:['bulb','ヒント'],fire:['flash','起爆'],door:['star','扉へ'],boss:['battle','ボスへ'],hunt:['paw','敵を探す'],exit:['right','出口へ']}[action];
 b.dataset.action=action;b.innerHTML=icon(symbol)+label;
 b.classList.toggle('remote',action==='fire');
 b.classList.toggle('guideTo',action==='door'||action==='exit'||action==='boss'||action==='hunt')
}
function enemyInRange(p){
 const cells=blast(p);
 return game.mobs.some(m=>cells.includes(currentCell(m)))
}
function approachEnemy(target){
 const g=game;
 if(g.flames.length){notice('爆風が消えるまで\n待とう',.65);return}
 // The paused map specifies a cell. A finger can be held on a moving enemy's badge.
 const foe=Number.isInteger(target)?g.mobs.find(m=>currentCell(m)===target):target;
 if(target!=null&&!g.mobs.includes(foe))return;
 const goal=routeToAny(foe?[currentCell(foe)]:g.mobs.map(currentCell));
 if(!goal){notice('道がふさがって\nいるよ');return}
 stopTrip();
 if(enemyInRange(g.hero.p)){notice('敵が近いよ！\nここでボム！',1);return}
 navigate(goal.p,true);
 // Stop at the first intervening wall or a square within range, even if the enemy moves.
 if(g.trip){
  // Only the sights follow the actor. Keep the chosen route and stopping point fixed.
  g.trip.hunt=true;
  g.trip.foe=foe||g.mobs.find(m=>currentCell(m)===goal.p);
  if(g.route.at(-1)===goal.p)g.route.pop();
  if(g.route.length)notice('敵の手前まで\n近づくよ',1.3)
 }
}
function checkExit(){
 const g=game;
 if(!completed()||g.grid[g.door]||g.mobs.length)return;
 if(g.boss?.phase==='sealed'){startDuel();return}
 if(dueling())return;
 if(!g.unlocked){
  g.unlocked=true;syncHelper();
  if(g.boss?.phase!=='won'){react('cheer','smile');chime([784,988,1175]);notice(objective(),4)}
 }
 if(g.hero.p===g.door&&g.hero.progress===1&&!popup){
  if(!opts.peace)g.score+=Math.ceil(g.remaining);
  updateStats();solved()
 }
}
function hint(){
 const g=game;if(!g||popup)return;
 if(completed()){
  if(g.bombs.length){
   if(!opts.peace&&!fireproof()){
    const danger=blastTimes();
    if(danger.has(currentCell(g.hero))||danger.has(g.hero.p)){
     notice('赤いマスから\n離れて起爆！',.9);return
    }
   }
   g.bombs[0].t=0;notice('起爆！',.55)
  }else if(dueling())approachBoss();
  else if(g.grid[g.door]||!g.mobs.length)selectDestination(g.door);
  else approachEnemy();
  return
 }
 react('idle','wave');g.usedHint=true;g.hint=g.time+5;updateSpelling();notice('次は「'+g.word.en[g.next]+'」',3);speak(g.word.id,0,false)
}
function hasBomb(p){return game.bombs.some(b=>b.p===p)}
function free(p){return p>=0&&!game.grid[p]&&!hasBomb(p)}
function pathTo(start,end,crates=false,avoid=null){
 return findPath(start,new Set([end]),crates,avoid)?.path??null
}
// A single search compares repeated letters or multiple enemies at the same cost.
function findPath(start,goals,crates,avoid,letters=null){
 if(!goals.size)return null;
 const scores=Array(N).fill(Infinity),prev=[],q=[start];scores[start]=0;
 // A tie on score, steps and walls also means the same number of danger
 // cells. Use only visible tile positions, never the hidden answer.
 const ties=[];
 if(letters)ties[start]={steps:0,walls:0,extra:0};
 const cleaner=(a,b)=>a.steps===b.steps&&a.walls===b.walls&&a.extra<b.extra;
 while(q.length){
  q.sort((a,b)=>scores[b]-scores[a]);let p=q.pop();
  if(goals.has(p)){
   // All equal-cost destinations have already been reached (positive edge costs).
   if(letters&&goals.size>1)for(const end of goals){
    if(scores[end]===scores[p]&&cleaner(ties[end],ties[p]))p=end
   }
   const path=[];for(let k=p;k!==start;k=prev[k])path.unshift(k);
   return {p,path}
  }
  for(const d of dirs){
   const k=neighbor(p,d);if(k<0||(!free(k)&&!(crates&&game.grid[k]==='box')))continue;
   const cost=scores[p]+(game.grid[k]?100:1)+(avoid?.has(k)?35:0);
   if(cost>scores[k])continue;
   if(letters){
    const a=ties[p],via={steps:a.steps+1,walls:a.walls+(game.grid[k]?1:0),
     extra:a.extra+(letters[k]&&!goals.has(k)?1:0)};
    if(cost===scores[k]&&!cleaner(via,ties[k]))continue;
    ties[k]=via
   }else if(cost===scores[k])continue;
   scores[k]=cost;prev[k]=p;if(!q.includes(k))q.push(k)
  }
 }
 return null
}
function travelRisk(){
 const g=game,risk=new Set(g.flames.flatMap(f=>f.cells));
 if(!opts.peace){
  for(const m of g.mobs){risk.add(m.p);risk.add(currentCell(m))}
  if(g.bombs.length)for(const q of blastTimes().keys())risk.add(q);
  if(dueling())for(const q of warningCells())risk.add(q)
 }
 return risk
}
function routeToAny(goals,risk=travelRisk()){
 const letters=goals.every(p=>game.tiles[p])?game.tiles:null;
 return findPath(game.hero.p,new Set(goals),true,risk,letters)
}
// Cache only the preview. Movement always checks the current board.
let guideMemo=null;
function guideRoute(){
 const g=game,spelling=!completed();
 if(spelling&&!opts.guide&&g.hint<=g.time)return null;
 const hunt=!spelling&&!g.grid[g.door]&&g.mobs.length>0;
 const tiles=spelling?Object.keys(g.tiles).map(Number):[];
 const goals=spelling?tiles.filter(p=>g.tiles[p]===g.word.en[g.next]):
             hunt?g.mobs.map(currentCell):[g.door];
 const risk=travelRisk(),key=[g.hero.p,g.bricks,goals.join(),tiles.join(),[...risk].join(),g.bombs.map(b=>b.p).join()].join('|');
 if(guideMemo?.grid===g.grid&&guideMemo.key===key)return guideMemo.route;
 const route=routeToAny(goals,risk);
 guideMemo={grid:g.grid,key,route};
 return route
}
function nextTarget(){
 const g=game;
 if(!g||popup||completed()||!(opts.guide||g.hint>g.time))return;
 const target=guideRoute();
 if(target)selectDestination(target.p);else notice('道がふさがって\nいるよ')
}
function selectDestination(p){
 const g=game;
 if(!g||popup||p<0)return;
 if(dueling()){
  const route=evadeRoute();
  if(route?.at(-1)===p){evade(route);return}
 }
 if(g.chest?.p===p&&!g.grid[p]){treasureQuiz();return}
 if(g.grid[p]==='altar'){
  if(dueling())approachBoss();else selectDestination(g.door);
  return
 }
 // Follow only an explicitly selected letter or revealed goal, never a hidden exit.
 const follow=!!g.tiles[p]||(completed()&&p===g.door);
 if(follow&&g.flee)return;
 // A tap to escape a live blast must remain responsive even inside the red zone.
 if(!follow&&(g.bombs.length||g.flames.length))navigate(p);
 else followTap(p,follow)
}
function followTap(p,follow){
 navigate(p,true);
 if(!game.trip)return;
 if(!follow)game.trip.waypoint=true;
 else if(game.tiles[p])game.trip.letter=game.tiles[p]
}
function stopTrip(){
 const g=game;
 g.trip=null;g.marker=-1;g.route=[];g.blockGoal=false
}
function navigate(p,follow=false){
 const g=game;if(p<0||!g||popup)return;
 stopTrip();g.flee=false;g.corner=null;
 if(g.grid[p]==='stone'||g.grid[p]==='altar'){notice('石の壁は\nこわせないよ');return}
 if(p===g.hero.p)return;
 // A plain move (for example a tap to leave the blast zone) doesn't
 // select a word. Keep it independent of the letter layout.
 const path=follow?routeToAny([p])?.path:pathTo(g.hero.p,p,true,travelRisk());
 if(!path){notice('道がふさがって\nいるよ');return}
 for(const k of path){
  if(g.grid[k]){g.marker=k;g.markerUntil=g.time+5;g.blockGoal=true;break}
  g.route.push(k)
 }
 if(follow)g.trip={p,phase:'walk'};
 if(!g.route.length&&g.blockGoal)atWall()
}
function atWall(){
 const g=game;
 g.blockGoal=false;
 if(g.trip)g.trip.phase='wall';
 notice(opts.peace?'ここでボム！':'ここでボム！\n置いたらにげよう',3)
}
function continueTrip(){
 const g=game,trip=g.trip;
 if(!trip||trip.phase!=='wait'||g.bombs.length||g.flames.length)return;
 if(!g.tiles[trip.p]&&trip.p!==g.door){stopTrip();return}
 followTap(trip.p,true);
 if(g.route.length)notice('道が開いたよ！',.9)
}
function beginMove(a,p,d){
 if(a===game.hero&&game.blocked>=0){
  game.blocked=-1;
  if(game.noteUntil>game.time){game.noteUntil=0;$('#note').textContent=objective()}
 }
 a.was=a.p;a.p=p;a.progress=0;a.dir=d;if(d===1||d===3)a.face=d
}
function safestRoute(danger){
 const g=game,start=g.hero.p;
 if(!danger.has(start)||opts.peace)return [];
 const risk=warningCells(),busy=new Set(g.mobs.flatMap(m=>[m.p,currentCell(m)]));
 const stepTime=heroStepTime(g),untilReady=(1-g.hero.progress)*stepTime;
 function search(detour){
  const seen=new Set([start]),queue=[[start]];
  let backup=[];
  for(let i=0;i<queue.length;i++){
   const route=queue[i],p=route.at(-1);
   if(!danger.has(p)){
    if(!risk.has(p))return route;
    if(!backup.length)backup=route
   }
   if(route.length>6)continue;
   if(detour&&danger.has(p)){
    // The hero leaves this cell halfway through the next step. Include
    // unfinished movement and allow a frame per step for rounding.
    const leave=untilReady+(route.length-.5)*stepTime+route.length/60;
    if(leave>=danger.get(p))continue
   }
   for(const d of dirs){
    const q=neighbor(p,d);
    if(seen.has(q)||!free(q)||busy.has(q)||g.flames.some(f=>f.cells.includes(q)))continue;
    if(detour&&p===start&&crossingFoe(q))continue;
    seen.add(q);queue.push([...route,q])
   }
  }
  return backup
 }
 const direct=search(false);
 if(!direct.length||!crossingFoe(direct[1]))return direct;
 // Recheck each step in walk(). Never lose the only exit or trade a
 // clear destination for one marked by a boss attack.
 const other=search(true);
 if(!other.length||(risk.has(other.at(-1))&&!risk.has(direct.at(-1))))return direct;
 return other
}
// Forecast the same chain reactions as tick(), including holes made by earlier blasts.
function blastTimes(){
 const seen=new Map(),grid=game.grid.slice(),bombs=game.bombs.map(b=>({...b}));
 while(bombs.length){
  const next=bombs.reduce((a,b)=>a.t<=b.t?a:b);
  bombs.splice(bombs.indexOf(next),1);
  for(const p of blast(next.p,next.radius,grid,bombs)){
   if(!seen.has(p))seen.set(p,next.t);
   if(grid[p]==='box')grid[p]='';
   const chained=bombs.find(b=>b.p===p);
   if(chained)chained.t=next.t
  }
 }
 return seen
}
function beginFlee(){
 releaseInputs(true);game.flee=true;
 tone(430,.15,'sine',0,.06,840);notice('緑のマスへ！',.6)
}
function pressBomb(){
 const g=game;
 if(!g||popup||mode!=='play')return;
 if(!hasBomb(g.hero.p)&&g.bombs.length<g.power.capacity){placeBomb();return}
 const way=safestRoute(blastTimes());
 if(way.length)beginFlee();
 else if(!opts.peace&&blastTimes().has(g.hero.p))notice('道がふさがって\nいるよ',.7)
 else notice('爆発を待とう',.7)
}
function placeBomb(){
 const g=game;if(popup||mode!=='play'||!g)return;
 const p=g.hero.p;
 if(hasBomb(p)||g.bombs.length>=g.power.capacity){notice(completed()?'離れて起爆！':'爆発を待とう',1);return}
 if(g.trip&&!g.trip.hunt&&!g.trip.waypoint&&g.marker>=0&&dist(p,g.marker)===1&&!g.route.length)g.trip.phase='wait';
 else g.trip=null;
 g.running=true;g.bombs.push({p,t:2.1,radius:g.power.radius});g.route=[];g.blockGoal=false;g.marker=-1;g.pops=[];g.flee=false;
 updateBombButton();syncHelper();
 react('place','surprise');tone(180,.18,'triangle',0,.13,420);
 if(opts.peace)notice('練習中は爆風も\nへっちゃら！',1.5);
 else{
  notice(safestRoute(blastTimes()).length?'もう一度押して\nにげよう！':'赤いマスから\nにげよう！',2.1);
  g.warnEscape=true
 }
}
function blast(p,radius=game.power.radius,grid=game.grid,bombs=game.bombs){
 const cells=[p];for(let d=0;d<4;d++){
  let q=p;for(let i=0;i<radius;i++){q=neighbor(q,d);if(q<0||grid[q]==='stone')break;cells.push(q);if(grid[q]==='box'||grid[q]==='altar'||bombs.some(b=>b.p===q))break}
 }return cells
}
function explode(b){
 const g=game,cells=blast(b.p,b.radius);
 g.bombs.splice(g.bombs.indexOf(b),1);
 const hit=hitBoss(cells),bricks=cells.filter(p=>g.grid[p]==='box').length;
 const factor=hit||bricks?chainAward(b.p):0;
 g.score+=(bricks*10+(hit?200:0))*factor;
 g.shake=.22;g.flames.push({cells,p:b.p,t:.46,factor});thump();updateBombButton();
 for(const p of cells){
  if(g.grid[p]==='box'){
   crumble(p);g.grid[p]='';g.bricks++;burst(p,'#ffa93a',6);resetFloor();
   if(p===g.chest?.p){notice('宝箱をタップ！\n３択クイズだよ');chime([784,988,1175])}
   if(p===g.door){notice('月の扉を発見！');chime([523,784])}
  }
  if(g.grid[p]!=='stone')burst(p,'#ffda61',4);
  for(const other of g.bombs)if(other.p===p)other.t=0
 }
 if(hit&&g.boss.phase==='won')finishDuel();
 updateStats();syncHelper();
}
function hurt(){
 const g=game;if(g.inv>0||opts.peace||popup)return;
 if(dueling())g.boss.struck=true;
 react('hurt','surprise');g.inv=2.8;
 if(g.shield){g.shield=false;react('hurt','cheer');notice('シールドで\nガード！');tone(900,.25,'triangle');return}
 stopTrip();g.flee=false;g.lives--;g.damage++;g.ouch=.42;g.shake=.26;updateStats();tone(422,.37,'triangle',0,.14,90);
 if(g.lives<=0){over();return}
 notice('少しの間\n無敵だよ')
}
function celebrateLetter(p,letter){
 if(reduced.matches||!loaded)return;
 const slots=$$('#spell span'),slot=slots[game.next-1];
 if(completed())slots.forEach((el,i)=>{el.style.setProperty('--delay',(.18+i*.048)+'s');el.classList.add('shimmer')});
 else slot.classList.add('earn');
 if(!slot.animate)return;
 const r=board.getBoundingClientRect(),dst=slot.getBoundingClientRect(),s=r.width/view.cols*.78;
 const x=r.x+(X(p)-view.x)*r.width/board.width-s/2,y=r.y+(Y(p)-view.y)*r.height/board.height-s/2;
 const dx=dst.x+dst.width/2-s/2-x,dy=dst.y+dst.height/2-s/2-y;
 const flying=document.createElement('i');
 flying.className='flyingLetter';flying.textContent=letter;flying.setAttribute('aria-hidden','true');
 flying.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;font-size:${s*.92}px`;
 $('#field').append(flying);
 const flight=flying.animate([
  {transform:'translate(0,0) scale(.7)',opacity:.85},
  {transform:`translate(${dx*.45}px,${dy*.6-s*.42}px) scale(.86)`,opacity:.94,offset:.45},
  {transform:`translate(${dx}px,${dy}px) scale(.6)`,opacity:0}
 ],{duration:370,easing:'ease-in-out'});
 flight.onfinish=flight.oncancel=()=>flying.remove()
}
function collect(p){
 const g=game,letter=g.tiles[p];
 if(g.items[p]&&!g.grid[p]){
  let item=g.items[p];delete g.items[p];g.score+=30;
  if(item==='heart'){g.lives=Math.min(3,g.lives+1);notice('ハート回復！')}
  else if(item==='shield'){g.shield=true;notice('シールド！')}
  else if(item==='fire'){g.power.radius=Math.min(4,g.power.radius+1);notice('火力 '+g.power.radius+' マス！')}
  else if(item==='extra'){g.power.capacity=Math.min(4,g.power.capacity+1);notice('同時に '+g.power.capacity+' 個\n置けるよ！')}
  else if(item==='boots'){g.power.boots=true;notice('スピードUP！')}
  react('wave','smile');chime([659,784]);updateStats();updateBombButton();popText(p,'+30','#ffe882');
 }
 if(p===g.chest?.p)notice('宝箱をタップ！\nクイズに挑戦');
 if(p===g.door&&!g.unlocked)notice(completed()?objective():'英単語を\n完成させよう');
 if(!letter)return;
 if(g.word.en[g.next]!==letter){
  react('surprise','surprise');g.flashWrong=p;g.chain=0;g.chainUntil=0;syncCombo();g.wrongEnd=g.time+.55;tone(250,.18,'triangle',0,.09,170);
  if(!g.route.length)notice(opts.guide?'次は「'+g.word.en[g.next]+'」':'順番が違うよ',1.3);return
 }
 delete g.tiles[p];g.next++;g.hint=0;
 const gain=100*chainAward(p,true);g.score+=gain;burst(p,'#65fff1',16);updateStats();updateSpelling();
 react(completed()?'jump':'smile',completed()?'cheer':'wave');
 popText(p,'+'+(gain+(completed()?300:0)),completed()?'#fff6a1':'#7bffdf');celebrateLetter(p,letter);
 tone(470*Math.pow(2,g.next/12),.25,'triangle',0,.15,695*Math.pow(2,g.next/12));
 if(completed()){
  g.score+=300;stopTrip();updateStats();chime([523,659,784]);
  syncHelper();
  notice('単語完成！\n'+(g.bombs.length?'起爆が使えるよ':'必殺技が使えるよ'),2.2);
  speak(g.word.id,0,false);return
 }
 if(finishLetterTap(letter)){
  if(!g.flee)notice('手前の「'+letter+'」を\n取ったよ！',1.2);
  return
 }
 if(g.next===1&&!g.bricks)notice('ボムで壁を\nこわそう！',3.6);else notice('いいね！',.7);
}
// A matching tile can be collected during travel or between finger down and up.
// Continue on a double letter only if the spelling is already visible.
function finishLetterTap(letter){
 const g=game,tap=inputs.swipe;
 if(opts.guide&&g.word.en[g.next]===letter)return false;
 const held=tap&&!tap.moved&&!tap.escape&&!tap.foe&&g.tiles[tap.p]===letter;
 const moving=g.trip?.letter===letter;
 if(held)tap.satisfied=true; // It can still turn into a drag.
 if(moving)stopTrip(); // Leave an active bomb escape running.
 return held||moving
}
function heroStepTime(g){
 return g.trip?.evade ? .10 : (g.power.boots?.125:.157)*(g.player?1:.88)
}
const patrolStepTime=m=>m.kind==='mouse'?.286:.56;
function patrolTurns(m){
 const exits=dirs.filter(d=>{
  const q=neighbor(m.p,d);
  return free(q)&&!game.mobs.some(n=>n!==m&&n.p===q)
 });
 return exits.length>1?exits.filter(d=>d!==(m.dir+2)%4):exits
}
// Only anticipate a turn if the actual patrol rule fixes its direction.
// Random branches are left to moveFoe. This query never consumes randomness.
function crossingFoe(q){
 const g=game;
 if(g.mobs.some(m=>m.p===q||currentCell(m)===q))return true;
 if(frozen()||g.inv>0)return false;
 for(const m of g.mobs){
  if(dist(m.p,q)!==1)continue;
  const arrives=(1-m.progress)*patrolStepTime(m)+Math.max(0,m.wait);
  if(arrives>heroStepTime(g))continue;
  const turns=patrolTurns(m);
  const next=m.kind==='mouse'&&turns.includes(m.dir)?m.dir:turns.length===1?turns[0]:null;
  if(next!=null&&neighbor(m.p,next)===q)return true
 }
 return false
}
function blockedCell(g){
 return g.blocked>=0&&g.noteUntil>g.time&&g.hero.progress===1?g.blocked:-1
}
function walk(dt){
 const g=game,a=g.hero;
 if(a.progress<1){
  a.progress=Math.min(1,a.progress+dt/heroStepTime(g));
  if(a.progress===1){
   a.arrived=g.time;
   if((g.warnEscape||g.flee)&&g.bombs.length&&!blastTimes().has(a.p)){
    notice('爆風の外だよ！',.95);react('smile','cheer')
   }
   if(g.trip?.p===a.p){if(g.trip.boss||g.trip.evade)notice(objective(),1.4);stopTrip()}
   collect(a.p);
   if(a.p===g.door&&g.unlocked){checkExit();return}
   if(!g.route.length&&g.blockGoal&&!popup)atWall();
  }
  if(a.progress<1||popup)return;
 }
 // Re-evaluate after every step so new enemies can block the intended escape.
 if(g.flee){
  const escape=safestRoute(blastTimes());
  if(escape.length){
   const q=escape[1];beginMove(a,q,step.indexOf(q-a.p));return
  }
  g.flee=false
 }
 continueTrip();
 if(g.trip?.hunt&&g.trip.phase==='walk'&&(enemyInRange(a.p)||!g.route.length)){
  stopTrip();notice(enemyInRange(a.p)?'敵が近いよ！\nここでボム！':'敵が移動したよ',1.2)
 }
 let d=heldDirection();
 if(g.corner!==null){
  if(d===undefined||d===g.corner)d=g.corner;
  g.corner=null;
 }
 if(d!==undefined){
  g.route=[];g.blockGoal=false;inputs.buffer=undefined;
  const next=neighbor(a.p,d);
  if(free(next)){beginMove(a,next,d);g.running=true}
  else if(a.was!==a.p&&a.dir%2!==d%2&&g.time-(a.arrived??-1)<.1&&
          free(neighbor(a.p,a.dir))&&free(neighbor(neighbor(a.p,a.dir),d))&&
          !g.flames.some(f=>f.cells.includes(neighbor(a.p,a.dir)))){
   // A turn requested just before a junction can be queued across one tile.
   g.corner=d;beginMove(a,neighbor(a.p,a.dir),a.dir)
  }
  else{a.dir=d;if(next>=0&&g.grid[next]==='box')notice('ボムで壁を\nこわそう！',1.6)}
 }else if(g.route.length){
  const q=g.route[0];d=step.indexOf(q-a.p);
  if(g.trip&&!g.trip.evade&&!opts.peace){
   if(crossingFoe(q)){
    const occupied=g.mobs.some(m=>currentCell(m)===q);
    stopTrip();notice(occupied?'敵がいるよ！\nボムで倒そう':'敵が通るよ！\n手前でストップ',1.25);
    g.blocked=q;return
   }
   const danger=blastTimes();
   if(g.flames.some(f=>f.cells.includes(q))||danger.has(q)){
    if(danger.has(a.p)){stopTrip();notice('先ににげよう！',1)}
    return
   }
  }
  if(d!==-1&&free(q)){g.route.shift();beginMove(a,q,d);g.running=true}else stopTrip()
 }
}
function locationOf(a){return [xof(a.was)+(xof(a.p)-xof(a.was))*a.progress,yof(a.was)+(yof(a.p)-yof(a.was))*a.progress]}
function currentCell(a){return a.progress>.5?a.p:a.was}
function moveFoe(m,dt){
 if(m.progress<1){m.progress=Math.min(1,m.progress+dt/patrolStepTime(m));return}
 if((m.wait-=dt)>0)return;
 const choices=patrolTurns(m);
 if(!choices.length){m.wait=.2;return}
 const ahead=choices.includes(m.dir);
 let d=pick(choices);
 if(m.kind==='mouse'){
  if(ahead)d=m.dir;else m.wait=.35;
 }else if(Math.random()<.62){
  let target=game.hero.p;
  choices.sort((a,b)=>dist(m.p+step[a],target)-dist(m.p+step[b],target));d=choices[0]
 }
 beginMove(m,m.p+step[d],d)
}
function tick(dt){
 const g=game;if(!g||popup)return;
 g.time+=dt;g.shake=Math.max(0,g.shake-dt);g.ouch=Math.max(0,g.ouch-dt);g.inv=Math.max(0,g.inv-dt);
 updateChallenge(dt);if(popup)return;
 if(g.hint&&g.time>=g.hint){g.hint=0;updateSpelling();notice(objective(),1)}
 if(g.noteUntil&&g.time>g.noteUntil){g.noteUntil=0;$('#note').textContent=objective()}
 walk(dt);if(popup)return;
 if(dueling())syncEvade();
 if(!g.running)return;
 if(!opts.peace&&g.boss?.phase!=='won'){
  const prev=Math.ceil(g.remaining);g.remaining=Math.max(0,g.remaining-dt);
  if(prev!==Math.ceil(g.remaining)){showTime();if(g.remaining<10)tone(440,.12)}
  if(!g.remaining){g.timeout=true;over();return}
 }
 for(const b of g.bombs){const before=b.t;b.t-=dt;if(Math.floor(before*3)!==Math.floor(b.t*3))tone(660,.04,'sine',0,.033)}
 let b;while((b=g.bombs.find(b=>b.t<=0)))explode(b);
 g.flames=g.flames.filter(f=>(f.t-=dt)>0);
 const fire=p=>g.flames.some(f=>f.cells.includes(p));
 if(!frozen())for(const m of g.mobs)moveFoe(m,dt);
 const before=g.mobs.length;
 g.mobs=g.mobs.filter(m=>{
  const p=currentCell(m),f=g.flames.find(f=>f.cells.includes(p));
  if(!f)return true;
  if(!f.factor)f.factor=chainAward(f.p);
  g.score+=150*f.factor;vanish(m);burst(p,'#ff9cee',12);popText(p,'+'+150*f.factor,'#fff5a5');return false
 });
 const hits=before-g.mobs.length;
 if(hits){
  if(g.trip?.foe&&!g.mobs.includes(g.trip.foe))stopTrip();
  react('cheer','wave');g.score+=100*(hits-1);updateStats();syncHelper();chime([620,932]);
  if(hits>1)notice(hits+' 匹まとめて\nボーナス！');
  else if(completed()&&!g.grid[g.door])notice(objective())
 }
 const [x,y]=locationOf(g.hero);
 if((!fireproof()&&fire(currentCell(g.hero)))||!frozen()&&g.mobs.some(m=>{const [u,v]=locationOf(m);return Math.hypot(x-u,y-v)<.64}))hurt();
 if(!popup)checkExit();
 for(const a of g.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=dt*7;a.life-=dt}
 g.particles=g.particles.filter(a=>a.life>0)
}
