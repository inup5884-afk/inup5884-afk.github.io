const inputs={keys:[],pad:null,swipe:null,buffer:undefined};
const pad=$('#pad'),bombBtn=$('#bomb');
const keyDir={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,KeyW:0,KeyD:1,KeyS:2,KeyA:3};
function releaseControls(){
 inputs.keys=[];inputs.pad=null;inputs.swipe=null;clearTurn();
 bombBtn.classList.remove('held');
 $$('#pad .held').forEach(e=>e.classList.remove('held'))
}
function releaseInputs(keepTrip=false){
 releaseControls();
 if(game){if(!keepTrip)game.trip=null;game.route=[];game.flee=false;game.blockGoal=false;game.marker=-1}
}
function heldDirection(){return inputs.pad?.dir??inputs.swipe?.dir??keyDir[inputs.keys.at(-1)]??inputs.buffer}
function setDir(d){
 if(d!==undefined){inputs.buffer=d;game.trip=null;game.route=[];game.flee=false;game.blockGoal=false;game.marker=-1}
 $$('#pad button').forEach(b=>b.classList.toggle('held',+b.dataset.dir===d));
}
function clearTurn(){
 inputs.buffer=undefined;
 if(game)game.corner=null
}
function dirAt(x,y,previous){
 // Keep the current axis through small deviations around 45 degrees.
 // Only bias the axis, never the sign, so reversing stays immediate.
 if(previous!==undefined){
  if(previous%2)x*=1.24;else y*=1.24
 }
 return Math.abs(x)>Math.abs(y)?(x<0?3:1):(y<0?0:2)
}
function capture(el,e){try{el.setPointerCapture(e.pointerId)}catch{}}
function dragPad(e){
 if(!inputs.pad||inputs.pad.id!==e.pointerId)return;
 const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
 const d=Math.hypot(x,y)<r.width*.1?undefined:dirAt(x,y,inputs.pad.dir);
 if(inputs.pad.dir!==d){inputs.pad.dir=d;setDir(d);if(d===undefined)clearTurn()}
}
pad.addEventListener('pointerdown',e=>{
 if(popup||!game||inputs.pad)return;e.preventDefault();capture(pad,e);inputs.pad={id:e.pointerId};dragPad(e)
});
pad.addEventListener('pointermove',dragPad);
function tapPoint(e){
 const r=board.getBoundingClientRect();let x=Math.floor((view.x+(e.clientX-r.left)/r.width*board.width)/100),y=Math.floor((view.y+(e.clientY-r.top)/r.height*board.height)/100);
 return x<0||x>=W||y<0||y>=H?-1:x+y*W
}
board.addEventListener('pointerdown',e=>{
 if(!game||popup||inputs.swipe||e.button!==0)return;
 e.preventDefault();capture(board,e);
 const marker=bearingAt(e),p=marker?.p??tapPoint(e);
 // A tap on the escape marker keeps the selected letter until the fire is gone.
 // Dragging instead still cancels it in setDir, just like a manual move.
 const escape=game.bombs.length&&$('#evade').hidden&&safestRoute(blastTimes()).at(-1)===p&&!warningCells().has(p);
 // Preserve the tolerance for taps. Once moving, keep the origin close
 // to the finger so turns don't require a long drag on zoomed-in boards.
 const range=Math.max(10,board.getBoundingClientRect().width/view.cols*.4);
 inputs.swipe={x:e.clientX,y:e.clientY,id:e.pointerId,p,moved:false,escape,foe:marker?.foe,
  slop:Math.min(10,range*.63),radius:Math.min(9,range*.54)};
 if(!escape){stopTrip();game.flee=false;game.corner=null}
});
board.addEventListener('pointermove',e=>{
 const o=inputs.swipe;if(!o||o.id!==e.pointerId)return;
 const dx=e.clientX-o.x,dy=e.clientY-o.y,r=Math.hypot(dx,dy);
 if(!o.moved&&r<o.slop)return;
 o.moved=true;
 if(r<o.radius*.46){o.dir=undefined;clearTurn();setDir();return}
 const d=dirAt(dx,dy,o.dir);
 if(o.dir!==d){o.dir=d;setDir(d)}
 if(r>o.radius){o.x=e.clientX-dx/r*o.radius;o.y=e.clientY-dy/r*o.radius}
});
for(const ev of ['pointerup','pointercancel','lostpointercapture']){
 board.addEventListener(ev,e=>{
  const o=inputs.swipe;if(!o||o.id!==e.pointerId)return;inputs.swipe=null;setDir();
  if(ev==='pointerup'&&!o.moved&&!o.satisfied){
   if(o.escape){
    // Recalculate when the finger lifts. A mouse may have entered the path.
    if(game.bombs.length&&safestRoute(blastTimes()).length)beginFlee()
   }else if(o.foe)approachEnemy(o.foe);
   else selectDestination(o.p)
  }
  if(ev!=='pointerup')clearTurn();
 });
 pad.addEventListener(ev,e=>{if(inputs.pad?.id===e.pointerId){inputs.pad=null;setDir();if(ev!=='pointerup')clearTurn()}});
 bombBtn.addEventListener(ev,()=>bombBtn.classList.remove('held'))
}
bombBtn.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();capture(bombBtn,e);pressBomb();bombBtn.classList.add('held')});
bombBtn.addEventListener('click',e=>{if(e.detail===0)pressBomb()});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==='Escape'||e.code==='KeyP'&&popup==='pause'){e.preventDefault();if(!popup)pause();else dismiss();return}
 if(popup==='tale'&&['ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault();if(!e.repeat)clickAction(e.code==='ArrowLeft'?'pageBack':'pageTurn');return
 }
 if(popup==='album'&&['ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault();if(!e.repeat)clickAction('leaf',(album.i+(e.code==='ArrowLeft'?9:1))%10);return
 }
 if((popup==='treasure'||popup==='listenQuiz')&&!e.shiftKey&&/^(Digit|Numpad)[1-3]$/.test(e.code)){
  e.preventDefault();
  const listening=popup==='listenQuiz',index=Number(e.code.at(-1))-1;
  const id=(listening?quiz:game.chest)?.choices[index];
  if(!e.repeat&&id!=null&&(!listening||!quiz.answered))clickAction(listening?'answer':'treasureAnswer',id);
  return
 }
 if(popup==='sortWord'&&/^Key[A-Z]$/.test(e.code)){
  e.preventDefault();if(!e.repeat&&!puzzle.done){
   const n=puzzle.letters.indexOf(e.code.slice(-1).toLowerCase());
   if(n>=0)clickAction('placeLetter',n)
  }
  return
 }
 if(popup)return;
 if(mode==='home'){
  if(e.code==='Enter'&&document.activeElement===document.body)setup();
  return
 }
 if(e.code in keyDir){
  e.preventDefault();if(!e.repeat){inputs.keys.push(e.code);setDir(keyDir[e.code])}
 }else if(e.code==='Space'){e.preventDefault();if(!e.repeat){unlock();pressBomb();bombBtn.classList.add('held')}}
 else if(e.code==='KeyZ'&&!e.repeat&&!$('#lens').hidden)toggleView();
 else if(e.code==='KeyE'&&!e.repeat){unlock();evade()}
 else if(e.code==='KeyF'&&!e.repeat){unlock();useSkill()}
 else if(e.code==='KeyT'&&!e.repeat){unlock();treasureQuiz()}
 else if(e.code==='KeyH'&&!e.repeat)hint();else if(e.code==='KeyP')pause()
});
document.addEventListener('keyup',e=>{
 if(e.code in keyDir){inputs.keys=inputs.keys.filter(k=>k!==e.code);if(!popup&&game)setDir(keyDir[inputs.keys.at(-1)])}
 if(e.code==='Space')bombBtn.classList.remove('held')
});
window.addEventListener('blur',()=>{releaseInputs();if(mode==='play'&&!popup)pause()});
window.addEventListener('pagehide',()=>checkpoint());
document.addEventListener('visibilitychange',()=>{if(document.hidden){voice.pause();if(mode==='play'&&!popup)pause()}});
// Browser toolbars can resize the viewport mid-step. Drop stale input, but
// keep routes and escapes, which are expressed in board cells.
window.addEventListener('resize',()=>{if(mode==='play')releaseControls()});
$('#field').addEventListener('contextmenu',e=>e.preventDefault());
initUI();
// Keep navigation playable on a slow connection while the extra poses load.
function loadSprite(key){
 return new Promise((resolve,reject)=>{
  const im=new Image();
  im.onload=()=>{images[key]=im;resolve()};
  im.onerror=()=>reject(new Error('Cannot load '+key));
  im.src=ART[key]
 })
}
async function prepareCast(){
 try{
  await Promise.all(['heroes','atlas','mice','bosses'].map(loadSprite));prepare();
 }catch{
  if(!loaded){
   $('#assetRetry').hidden=false;
   return
  }
 }
 await Promise.allSettled(['run','walk','emote','jump',...CastMotion.sheets].map(async key=>{
  await loadSprite(key);
  if(!CastMotion.sheets.includes(key))cast=SolSerena.create(images);
  if(key==='friends'||key==='powers')$$('canvas[data-who]').forEach(el=>el.lastPose=null)
 }));
}
$('#assetRetry').onclick=()=>{$('#assetRetry').hidden=true;prepareCast()};
prepareCast();
requestAnimationFrame(frame);
