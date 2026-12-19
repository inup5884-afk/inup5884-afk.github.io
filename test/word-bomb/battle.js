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
function treasureQuiz(){
 const g=game,c=g?.chest;
 if(!c||popup||g.grid[c.p]||mode!=='play')return;
 const w=data[c.id];
 panel('treasure','宝箱クイズ',`<div class="treasurePrompt">${pic('chest')}<div>
 <div>この英語の意味は？</div><strong>${w.en}</strong>
 ${btn('listen',icon('sound'),'circle',w.id)}</div></div>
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
 panel('treasureResult',ok?'大当たり！':'もう一度、聞いてみよう',`<div class="treasurePrompt">${ok?pic('treasure'):hero(1-g.player)}<div>
 <strong>${w.en}</strong>${btn('listen',icon('sound'),'circle',w.id)}<div>${w.ja}</div></div></div>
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
 bar.style.setProperty('--fill',(active?seconds/6:g.skillUsed?0:g.next/g.word.en.length)*100+'%');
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
  chime([392,523,659,988]);notice('６秒間は\n爆風に無敵！')
 }
 syncSkill()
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
 Object.assign(b,{phase:'duel',x:5,from:5,slide:0,hurt:0,turn:0,growth:0,delay:2.1,attacks:[]});
 g.grid=Array.from({length:N},(_,p)=>p<33?'altar':'');
 for(const p of [46,52,68,74,81,83])g.grid[p]='stone';
 for(const p of [44,54,56,64,66,76,78,86,89,97])g.grid[p]='box';
 g.door=93;g.items={};g.hero=actor(82);g.hero.dir=0;
 if(g.chest){g.chest.p=88}
 g.items[56]='heart';g.items[64]='shield';
 g.bonusTime=Math.max(0,90-g.remaining);g.remaining+=g.bonusTime;
 Object.assign(g,{bombs:[],flames:[],particles:[],pops:[],inv:0,ouch:0,shake:0,running:false,
  skillUntil:0,skillUsed:false,chain:0,chainUntil:0,warnEscape:false});
 g.lives=Math.min(3,g.lives+1);
 resetFloor();syncHelper();syncCombo();syncSkill();updateStats();updateBombButton();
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
 if(dueling())for(const a of game.boss.attacks)for(const p of a.cells)set.add(p);
 return set
}
function launchAttack(){
 const g=game,b=g.boss,target=g.hero.p,row=yof(target);
 b.turn++;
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
   add('shadow',p,strikeCells(p),1.35+i*.53)
  }
 }
 notice(bossInfo[g.episode].tip,1.4);tone(275,.38,'triangle',0,.085,412)
}
function bossTick(dt){
 const g=game,b=g.boss;
 b.hurt=Math.max(0,b.hurt-dt);
 b.slide=Math.max(0,b.slide-dt);
 if(frozen())return;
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
 if(!b.attacks.length)b.delay=g.episode===9?1.6:2.05
}
function gearCell(a){
 return a.route[Math.min(a.route.length-1,Math.max(0,Math.round((a.age-1.2)/.14)))]
}

// Rendering never determines which cells are hit.
function paintChest(t){
 const g=game,p=g.chest.p,x=X(p),y=Y(p);
 if(g.grid[p]){
  oval(x,y,24,24,'#522534');oval(x,y,20,20,'#ffdf6f');
  oval(x,y-4,8,8,'#582541');rounded(x-4,y,8,12,2,'#582541');
  starburst(x+17,y-17,11+3*Math.sin(4*t),4,'#fffddd',0)
 }else{
  const lift=Math.sin(t*4)*4;
  ctx.save();ctx.shadowBlur=22;ctx.shadowColor='#ffde35';
  oval(x,y+27,38,10,'#392138bb');imageAt('chest',x,y+lift,92,78);ctx.restore();
  for(let k=0;k<3;k++)starburst(x+(k-1)*39,y-37+lift+(k%2?0:10),9,4,'#fff8ac',t+k)
 }
}
function frost(x,y,r){
 ctx.save();ctx.translate(x,y);
 rounded(-r,-r,r*2,r*2,16,'#72eaff69','#d1feff',5);
 ctx.lineWidth=5;ctx.strokeStyle='#baffff';ctx.lineCap='round';
 ctx.translate(.58*r,-r*.55);
 for(let k=0;k<6;k++){
  ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-16);ctx.stroke()
 }
 ctx.restore()
}
function powerAura(x,y,t){
 const color=game.player?'#83f8ff':'#ffbd46';
 oval(x,y,54,54,game.player?'#68fff74f':'#ffb83f5c');
 ctx.save();ctx.translate(x,y);ctx.rotate(t*2);
 ctx.strokeStyle=color;ctx.lineWidth=5;ctx.lineCap='round';
 for(let k=0;k<4;k++){
  ctx.rotate(Math.PI*.5);ctx.beginPath();ctx.arc(0,0,52,.08,1.24);ctx.stroke();
  starburst(52,0,13,4,'#fff9a8',t)
 }
 ctx.restore()
}
function paintAttack(a,t){
 const live=a.fired,color=live?'#fff5ca':frozen()?'#8cfaff':'#f898ff';
 ctx.save();
 for(const p of a.cells){
  const x=X(p),y=Y(p);
  rounded(x-46,y-46,92,92,12,live?'#b22effc9':frozen()?'#65eaff44':'#ba1bc671',color,5);
  if(live){
   starburst(x,y,46,8,'#ff8dff',-t);starburst(x,y,34,6,'#fffccd',t)
  }else{
   ctx.strokeStyle=color;ctx.lineWidth=6;ctx.beginPath();
   ctx.arc(x,y,32,-Math.PI/2,Math.PI*(2*a.age/a.wait-.5));ctx.stroke();
   rounded(x-5,y-18,10,22,4,'#fff0cf');oval(x,y+14,5,5,'#fff0cf')
  }
 }
 if(a.kind==='gear'&&!live){
  const travel=Math.max(0,(a.age-1.2)/.14),n=Math.min(a.route.length-1,Math.floor(travel)),p=a.route[n];
  const x=X(p)+(X(a.route[n+1]??p)-X(p))*(travel-n);
  const y=Y(p)+(Y(a.route[n+1]??p)-Y(p))*(travel-n);
  imageAt('gear',x,y,94,94,false,reduced.matches?0:travel*1.3)
 }
 if(a.food!=null&&!reduced.matches){
  const u=Math.min(1,(a.age-a.wait)/.4);
  imageAt('library0',X(a.food)*(1-u)+u*(game.boss.x*100+50),Y(a.food)*(1-u)+u*181,80-u*36,80-u*36,false,u*4)
 }
 ctx.restore()
}
function paintArena(t){
 const g=game,b=g.boss,info=bossInfo[g.episode],won=b.phase==='won';
 const shift=reduced.matches?0:Math.pow(b.slide/.55,2),x=50+100*(b.x+(b.from-b.x)*shift);
 const ink=info.ink,beat=Math.sin(t*3);
 ctx.save();
 const halo=ctx.createRadialGradient(x,208,5,x,208,720);
 halo.addColorStop(0,ink+'cf');halo.addColorStop(.27,['#235881','#874456','#653293'][g.round]);halo.addColorStop(1,'#0f0b35');
 ctx.fillStyle=halo;ctx.fillRect(0,0,1100,300);
 // The three arches mark the places the boss can land.
 for(const xx of [250,550,850]){
  ctx.save();ctx.translate(xx,255);
  ctx.lineWidth=5;ctx.strokeStyle=ink+'70';
  for(const r of [134,148]){
   ctx.beginPath();ctx.arc(0,0,r,Math.PI,2*Math.PI);ctx.lineTo(r,40);ctx.lineTo(-r,40);ctx.closePath();
   ctx.fillStyle='#15104144';ctx.fill();ctx.stroke()
  }
  for(let i=0;i<9;i++){
   const a=Math.PI*i/8;
   starburst(-141*Math.cos(a),-141*Math.sin(a),i===4?15:8,4,'#ffe298',a)
  }
  ctx.restore()
 }
 for(let n=0;n<34;n++){
  const sx=(n*887)%1090+5,sy=(n*23)%191+85;
  starburst(sx,sy,4+2*Math.cos(n+t*3),4,n%3?ink:'#ffea9a',0)
 }
 rounded(0,277,1100,23,0,'#171034','#c18665',4);
 for(let i=0;i<11;i++){
  const hot=!won&&Math.abs(i-b.x)<2;
  rounded(i*100+3,281,94,16,5,hot?'#ffd24f':'#635489',hot?'#fff8be':'#9288bb',2)
 }
 if(!won&&g.episode===9){
  for(const sx of [250,550,850]){
   if(Math.abs(sx-x)<190)continue;
   ctx.globalAlpha=b.attacks.length?.87:.42;
   imageAt('lord1',sx,201-Math.sin(t*3+sx)*5,145,141,false,.04*beat)
  }
  ctx.globalAlpha=1
 }
 const down=won?Math.min(1,(g.time-b.wonAt)/.8):0;
 if(down<1){
  const attack=b.attacks.length>0,pose=b.hurt>0||won?2:attack?1:0;
  const size=(220+(b.growth*12))*(1-down*.75),y=290-size*.5+(reduced.matches||frozen()?0:beat*6-52*shift*(1-shift));
  const tilt=reduced.matches||frozen()?0:b.hurt>0?Math.sin(t*41)*.095:Math.sin(t*2.4)*.035;
  ctx.save();ctx.globalAlpha=1-down;
  ctx.shadowColor=b.hurt>0?'#fff7d7':ink;ctx.shadowBlur=18;
  imageAt(info.key+pose,x,y,size*1.04,size,false,tilt+down*.8);
  ctx.restore();
  if(!won&&pose!==2){
   const cy=y+size*.175;
   starburst(x,cy,34,5,'#8c4017',-Math.PI/2);
   starburst(x,cy,29,5,'#ffde34',-Math.PI/2);
   starburst(x,cy,18+2*beat,5,'#fffede',-Math.PI/2)
  }
  if(frozen()&&!won)frost(x,y,96)
 }
 // Boss name and hit points stay entirely above the playable floor.
 rounded(0,0,1100,68,0,'#140c36eb','#b29473',3);
 rounded(14,10,141,48,12,won?'#1a9e9a':'#ae2052','#ffe69c',3);
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#fff0aa';ctx.font='34px Dela,sans-serif';
 ctx.fillText(won?'WIN':'BOSS',84,33);
 ctx.fillStyle='#fff5d4';ctx.textAlign='left';ctx.font='37px Dela,sans-serif';ctx.fillText(info.name,175,32,376);
 const width=417/info.hp;
 for(let k=0;k<info.hp;k++){
  const xx=560+k*width;
  rounded(xx,17,width-6,34,8,k<b.hp?ink:'#3a2851',k<b.hp?'#fff3d5':'#77668f',3);
  if(k<b.hp)rounded(xx+6,21,width-18,7,3,'#ffffff93')
 }
 ctx.fillStyle='#fff4d7';ctx.textAlign='right';ctx.font='32px Dela,sans-serif';ctx.fillText(b.hp+' / '+info.hp,1082,32);
 if(won&&down===1){
  ctx.textAlign='center';ctx.fillStyle='#fff3aa';ctx.font='56px Dela,sans-serif';ctx.fillText('ボス撃破！',550,186)
 }
 ctx.restore();
 if(!won){
  for(const a of b.attacks)paintAttack(a,t);
  if(!g.bombs.length){
   const y=348+5*beat;
   for(const p of bossZone())if(!g.boss.attacks.some(a=>a.cells.includes(p+W))){
    starburst(X(p),y,22,5,'#ffce44',-Math.PI/2);starburst(X(p),y,13,5,'#fffad6',-Math.PI/2)
   }
  }
 }
}
