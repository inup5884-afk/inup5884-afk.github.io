// Stage data is available before loading saves. Round is the index, not the art theme.
const stages=[
 // name, columns, rows, breakable blocks, tile set, scenery, layout
 ['星降る街',11,9,36,0],
 ['紅葉の図書館',11,9,40,1],
 ['月の天文台',11,9,44,2],
 ['雨音の橋',15,9,53,0,3,'bridge'],
 ['木もれびの森',13,11,58,1,4,'rooms'],
 ['歯車の工房',15,11,66,2,5,'wheel'],
 ['鏡の回廊',17,9,64,2,6,'bridge'],
 ['雪明かりの峰',15,13,79,1,7,'rooms'],
 ['星の遺跡',17,13,91,0,8,'wheel'],
 ['灯りの大通り',19,11,87,0,1,'bridge'],
 ['時の大広場',17,15,106,1,0,'rooms'],
 ['月の大迷宮',21,15,132,2,9,'wheel']
].map(([name,cols,rows,blocks,theme,art,layout],i)=>({
 name,cols,rows,blocks,theme,art,layout,enemies:i+2,seconds:180+60*Math.floor(i/3)
}));
const themeOf=g=>stages[g.round].theme;
const isTour=g=>g.set.length===stages.length;
const stageSize=s=>s.cols+'×'+s.rows;
let W,H,N,step;
function setGeometry(i){
 const s=stages[i];W=s.cols;H=s.rows;N=W*H;step=[-W,1,W,-1]
}
setGeometry(0);
const cellAt=(x,y)=>y*W+x;
function prepareEquipment(g,round){
 if(round<3)return;
 const power=g.power;
 power.capacity=Math.max(power.capacity,round>=9?3:2);
 power.radius=Math.max(power.radius,round>=6?3:2);
 if(round>=6)power.boots=true;
 g.shield=!opts.peace
}
// Preserve the two barriers around the opening courtyard. Start each patrol in
// a separate pocket with an unobstructed first step, then pack the remaining walls.
function buildLargeMaze(g,s){
 const at=cellAt,box=p=>g.grid[p]='box',keep=new Set(),open=[];
 const midX=2*Math.floor(W/4),midY=2*Math.floor(H/4);
 for(let p=0;p<N;p++){
  const x=xof(p),y=yof(p);
  let stone=x%2&&y%2;
  if(x>5||y>5){
   if(s.layout==='rooms'&&x%6===1&&y%6===1)stone=false;
   if(s.layout==='wheel'&&Math.abs(x-midX)===1&&Math.abs(y-midY)===1)stone=false
  }
  g.grid[p]=stone?'stone':'';
  if(!stone&&x<3&&y<3)keep.add(p)
 }
 const inner=[at(3,0),at(3,2),at(0,3),at(2,3)];
 const outer=[at(5,0),at(5,2),at(5,4),at(0,5),at(2,5),at(4,5)];
 for(const p of [...inner,...outer])box(p);
 const paths=new Set();
 for(let p=0;p<N;p++){
  if(g.grid[p]||keep.has(p))continue;
  open.push(p);
  const x=xof(p),y=yof(p);
  if(x<6&&y<6)continue;
  if(s.layout==='bridge'&&y===midY)paths.add(p);
  if(s.layout==='rooms'&&Math.abs(x%6-1)<=1&&Math.abs(y%6-1)<=1)paths.add(p);
  if(s.layout==='wheel'&&Math.max(Math.abs(x-midX),Math.abs(y-midY))===2)paths.add(p)
 }
 const spawn=[];
 const spots=mix(open.filter(p=>!(xof(p)%2||yof(p)%2)&&dist(0,p)>=8&&(xof(p)>=6||yof(p)>=6)));
 for(let i=0;i<s.enemies;i++){
  // Greedy spacing keeps a row of mice from appearing at a single entrance.
  const score=p=>spawn.length?Math.min(...spawn.map(q=>dist(p,q))):dist(p,0);
  const p=spots.reduce((a,b)=>score(a)>=score(b)?a:b);
  spots.splice(spots.indexOf(p),1);spawn.push(p);keep.add(p);
  const exits=mix(dirs.map(d=>neighbor(p,d)).filter(k=>k>=0&&!g.grid[k]));
  exits.sort((a,b)=>Number(paths.has(b))-Number(paths.has(a)));
  for(const q of exits.slice(0,2))keep.add(q);
  if(!opts.peace)g.mobs.push({...actor(p),kind:i%2?'mouse':'ghost',face:xof(p)>W/2?3:1,wait:.45+(i%5)*.26})
 }
 // Give an early letter to teach the exit from the courtyard. At least one
 // other letter is beyond the midpoint, even for short beginner words.
 const targets=[pick([at(2,0),at(0,2),at(2,2)])];
 const pool=mix(open.filter(p=>!spawn.includes(p)));
 for(let i=1;i<g.word.en.length;i++){
  const far=i===Math.min(2,g.word.en.length-1);
  const options=pool.filter(p=>targets.every(q=>dist(q,p)>=3)&&
   (far?dist(0,p)>=(W+H)*.6:i===1?dist(p,0)<=6:dist(p,targets.at(-1))<=10));
  const p=pick(options.length?options:pool);targets.push(p);
  pool.splice(pool.indexOf(p),1)
 }
 (opts.guide?targets:mix(targets)).forEach((p,i)=>{g.tiles[p]=g.word.en[i];keep.add(p)});
 const freeCells=new Set(open.filter(p=>!keep.has(p)));
 const budget=s.blocks-inner.length-outer.length;
 const far=mix([...freeCells].filter(p=>dist(0,p)>=(W+H)*.63&&!paths.has(p)));
 g.door=far[0]??[...freeCells].sort((a,b)=>dist(0,b)-dist(0,a))[0];
 freeCells.delete(g.door);box(g.door);
 for(const p of paths){
  if(freeCells.size<=budget-1)break;
  if(freeCells.delete(p))keep.add(p)
 }
 while(freeCells.size>budget-1){
  const edge=[...freeCells].filter(p=>dirs.some(d=>keep.has(neighbor(p,d))));
  const p=pick(edge.length?edge:[...freeCells]);freeCells.delete(p);keep.add(p)
 }
 for(const p of freeCells)box(p);
 inner.forEach((p,k)=>g.items[p]=k%2?'extra':'fire');
 const stash=mix([...outer,...freeCells]);
 const loot=opts.peace?['fire','extra','boots']:['shield','heart','fire','extra','boots','heart'];
 for(let i=0;i<Math.ceil(s.blocks/6);i++)g.items[stash[i]]=loot[i%loot.length]
}


// Keep tile coordinates independent of the camera. Overview shows the entire
// maze. Close-up keeps the original 11 by 9 play area centered on the player.
const view={x:0,y:0,cols:11,rows:9,zoom:false};
function setView(zoom){
 const large=W>11||H>9,field=$('#field'),lens=$('#lens');
 view.zoom=game.zoom=large&&zoom;
 view.cols=view.zoom?11:W;view.rows=view.zoom?9:H;
 view.x=view.y=0;view.marker=null;
 if(floorLayer.width!==100*W||floorLayer.height!==100*H){
  floorLayer.width=100*W;floorLayer.height=100*H;resetFloor()
 }
 board.width=view.cols*100;board.height=view.rows*100;
 field.style.setProperty('--cols',view.cols);
 field.style.setProperty('--rows',view.rows);
 field.classList.toggle('wideMap',large&&!view.zoom);
 lens.hidden=!large;
 $('#pause').setAttribute('aria-label',large?'一時停止・作戦マップ':'一時停止');
 $('#pause').title=large?'作戦マップ (Esc)':'一時停止 (Esc)';
 lens.innerHTML=icon(view.zoom?'overview':'magnify');
 lens.setAttribute('aria-label',view.zoom?'迷路全体を見る':'自分の周りを拡大');
 lens.setAttribute('aria-pressed',String(view.zoom));
 lens.title=lens.getAttribute('aria-label')+' (Z)';
 followHero()
}
function toggleView(){
 if(popup||mode!=='play'||!game||$('#lens').hidden)return;
 setView(!view.zoom);draw()
}
function followHero(){
 if(!view.zoom)return;
 const [x,y]=locationOf(game.hero);
 view.x=Math.round(100*Math.max(0,Math.min(W-view.cols,x-5)));
 view.y=Math.round(100*Math.max(0,Math.min(H-view.rows,y-4)))
}
// Leave room for the arrow (59 + 9 stroke) and keep the badge close to its intended edge.
const bearingInset=69,maxBearingShift=320;
// Slide along the rim to keep the whole touch target clear of visible play pieces.
function bearingSpot(g,p,origin,previous,foe){
 const objects=[];
 function protect(x,y,r=98){
  x-=view.x;y-=view.y;
  if(Math.abs(x-origin.x)<maxBearingShift+r&&Math.abs(y-origin.y)<maxBearingShift+r)objects.push({x,y,r})
 }
 function cell(q,r){
  if(q>=0&&q!==p)protect(X(q),Y(q),r)
 }
 for(const k in g.tiles)cell(+k);
 for(const k in g.items)if(!g.grid[k]||g.player===1)cell(+k);
 if(!g.grid[g.door]||completed())cell(g.door);
 cell(g.chest?.p);cell(blockedCell(g),120);
 if(g.grid[g.marker]&&(g.trip||g.markerUntil>=g.time))cell(g.marker);
 for(const f of g.flames)for(const q of f.cells)cell(q);
 for(const a of [g.hero,...g.mobs]){
  if(a===foe)continue;
  const [x,y]=locationOf(a);
  protect(50+x*100,50+y*100,a===g.hero?112:98);
  if(a.progress<1)cell(a.p)
 }
 let best=null,cost=Infinity;
 function edge(vertical){
  const axis=vertical?'y':'x',across=vertical?'x':'y';
  const extent=vertical?board.height:board.width,span=vertical?board.width:board.height;
  const fixed=origin[across]<span/2?bearingInset:span-bearingInset;
  if(Math.abs(fixed-origin[across])>maxBearingShift)return;
  // A nearest free point lies either at the projection or at an obstacle boundary.
  const candidates=[origin[axis]],blocked=[];
  for(const o of objects){
   const d=Math.abs(o[across]-fixed);
   if(d>=o.r)continue;
   const reach=Math.sqrt(o.r*o.r-d*d),lo=o[axis]-reach,hi=o[axis]+reach;
   blocked.push([lo,hi]);candidates.push(lo,hi)
  }
  for(const pos of candidates){
   if(pos<bearingInset||pos>extent-bearingInset||blocked.some(([lo,hi])=>pos>lo&&pos<hi))continue;
   const x=vertical?fixed:pos,y=vertical?pos:fixed;
   let score=Math.hypot(x-origin.x,y-origin.y);
   if(score>maxBearingShift)continue;
   // Resist swapping sides around a moving obstacle when the two paths are almost tied.
   if(previous&&(foe?previous.foe===foe:previous.p===p))score+=Math.min(58,.55*Math.hypot(x-previous.x,y-previous.y));
   if(score<cost){cost=score;best={x,y}}
  }
 }
 edge(true);edge(false);
 return best
}
// Only point out information the current spelling guide has already revealed.
function drawBearing(){
 const previous=view.marker;
 view.marker=null;
 const g=game;
 // The escape route and the countdown have priority until the marker is tappable again.
 if(g.flee||g.bombs.length)return;
 const finger=inputs.swipe;
 const selected=g.trip?.foe||(!finger?.moved&&finger?.foe);
 const p=selected?currentCell(selected):g.trip?.p??guideRoute()?.p;
 if(p==null)return;
 const enemy=!!selected||(!g.trip&&completed()&&!g.grid[g.door]&&g.mobs.length>0);
 const foe=enemy?selected||g.mobs.find(m=>currentCell(m)===p):null;
 if(enemy&&(!foe||!g.mobs.includes(foe)))return;
 const [tx,ty]=targetPoint(p,foe),x=tx-view.x,y=ty-view.y;
 if(x>=0&&y>=0&&x<=board.width&&y<=board.height)return;
 const cx=board.width/2,cy=board.height/2,dx=x-cx,dy=y-cy;
 const scale=Math.min((cx-bearingInset)/Math.abs(dx),(cy-bearingInset)/Math.abs(dy));
 const origin={x:cx+dx*scale,y:cy+dy*scale};
 const color=enemy?'#ff9a81':'#fff19a';
 // On a crowded edge, leave taps to the board and draw just the arrow.
 const spot=bearingSpot(g,p,origin,previous,foe);
 const at=spot||origin,angle=Math.atan2(y-at.y,x-at.x);
 ctx.save();ctx.translate(at.x,at.y);
 ctx.rotate(angle);
 ctx.beginPath();ctx.moveTo(45,-14);ctx.lineTo(59,0);ctx.lineTo(45,14);
 ctx.strokeStyle='#25122d';ctx.lineWidth=18;ctx.lineJoin='round';ctx.stroke();
 ctx.lineWidth=10;ctx.strokeStyle=color;ctx.stroke();
 if(!spot){ctx.restore();return}
 view.marker={p,enemy,foe,...spot};
 ctx.rotate(-angle);
 oval(0,0,42,42,'#221646');oval(0,0,37,37,color);oval(0,0,31,31,'#2e2157');
 if(g.tiles[p]&&!enemy){
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 55px Arial';ctx.fillStyle=color;ctx.fillText(g.tiles[p],0,-2)
 }else if(foe)imageAt(foeSprite(foe),0,0,54);
 else if(p===g.door&&(completed()||!g.grid[p]))imageAt(g.unlocked?'open':'locked',0,0,50);
 else starburst(0,0,24,5,color,0);
 ctx.restore()
}
function bearingAt(e){
 const marker=view.marker;
 if(!view.zoom||!marker||game.flee||game.bombs.length)return null;
 const r=board.getBoundingClientRect(),x=(e.clientX-r.left)*board.width/r.width,y=(e.clientY-r.top)*board.height/r.height;
 return Math.hypot(x-marker.x,y-marker.y)<=52?marker:null
}
let startStage=0;
function stageKey(n){return opts.level+'-'+n}
function recordStage(g,report){
 if(!isTour(g)||opts.peace)return;
 const earned=opts.stageStars??={};
 const key=stageKey(g.round);
 earned[key]=Math.max(earned[key]||0,report.marks.filter(Boolean).length)
}
function stagePicker(){
 const cards=stages.map((s,i)=>{
  const n=opts.stageStars?.[stageKey(i)]||0;
  const art=s.art!=null?sceneArt(s.art):'--scenery:var(--'+['town','library','garden'][i]+');--column:50%;--row:50%;background-size:cover';
  return `<button class="stagePick artPanel" data-act="pickStage" data-i="${i}" aria-pressed="${i===startStage}" style="${art}">
   <b>${i+1}<small>面</small></b>
   <span class="army">${opts.peace?'れんしゅう':pic(i%2?['mouse','lantern','royal'][s.theme]:'ghost')+'× '+s.enemies}</span>
   <strong>${s.name}</strong>
   <span class="extent">${stageSize(s)}<em>${n?'★'.repeat(n):''}</em></span>
  </button>`
 }).join('');
 panel('stageSelect','どの面から始める？',`<div class="stageGrid">${cards}</div>
 <p class="fine">${grades[opts.level]}　選んだ面から12面まで続けて遊べるよ</p>`);
 $('#panel [aria-pressed=true]').focus({preventScroll:true})
}
function tourWords(g){return g.set.slice(g.first||0)}
function endOfSet(g){return g.round===g.set.length-1}
