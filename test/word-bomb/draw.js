const board=$('#maze'),ctx=board.getContext('2d'),images={},sprites={};
let loaded=false,cast=null;
function cut(name,src,x,y,w,h){
 let c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);
 const pen=c.getContext('2d');pen.imageSmoothingQuality='high';pen.drawImage(images[src],x,y,w,h,0,0,c.width,c.height);
 sprites[name]=c;
}
// Small vector tiles are cached at twice their display resolution.
function mazeSprites(){
 function paint(name,fn){
  const c=document.createElement('canvas');c.width=c.height=200;
  const a=c.getContext('2d');a.scale(2,2);a.lineJoin='round';a.lineCap='round';
  function shape(path,fill,border,line=3){
   if(typeof path==='string')path=new Path2D(path);
   a.fillStyle=fill;a.fill(path);if(border){a.strokeStyle=border;a.lineWidth=line;a.stroke(path)}
  }
  function box(x,y,w,h,r,...inks){let p=new Path2D();p.roundRect(x,y,w,h,r);shape(p,...inks)}
  function grad(y,h,c,v){const z=a.createLinearGradient(0,y,0,y+h);z.addColorStop(0,c);z.addColorStop(1,v);return z}
  fn(shape,box,grad,a);sprites[name]=c
 }
 for(let n=0;n<3;n++)paint('brick'+n,(path,box,grad)=>{
  box(1,1,98,98,8,'#502136','#24132d',2);
  const faces=[['#ffaa57','#dc592d'],['#fc8849','#c54229'],['#fe9950','#db522d']];
  for(let j=0;j<3;j++){
   const y=3+j*30,split=j===1?[[3,21],[26,48],[76,21]]:[[3,46],[51,46]];
   for(const [x,w] of split){
    const [a,b]=faces[(n+j*2+x)%3];
    box(x,y,w,30,4,'#8a2a23','#692437',2);box(x,y,w,25,4,grad(y,24,a,b));
    box(x+2,y+1,w-4,3,2,'#ffd78cbd');box(x+1,y+4,2,16,1,'#ffca777d');
    box(x+4,y+19,w*.29,2,1,'#9b332544');
   }
  }
  if(n===1)path('M54 4l-8 10 7 4-11 14 5-13-7-4 7-11Z','#7e2a2b');
  if(n===0)path('M20 89l8-15-6-3 12-10-6 9 6 3-9 16Z','#812d2bbb')
 });
 // Three bound volumes form a breakable block in the library.
 for(let n=0;n<3;n++)paint('library'+n,(path,box,grad)=>{
  box(1,1,98,98,8,'#522439','#230e2d',3);
  const leather=[['#ffa85c','#b93925'],['#f9894e','#a52d30'],['#ffbd60','#bd5329']];
  for(let j=0;j<3;j++){
   const y=4+j*30,[hi,lo]=leather[(n+j)%3];
   box(3,y,94,30,7,'#762433','#45122c',2);
   box(4,y,92,25,6,grad(y,25,hi,lo),'#9a352d',2);
   box(9,y+2,81,3,1,'#fff1b18c');
   for(const x of [13,80]){box(x-1,y,7,25,2,'#9e452e');box(x,y,4,24,1,grad(y,24,'#ffef9b','#db7927'))}
   box(30,y+10,40,3,1,'#70203687');box(37,y+16,26,2,1,'#ffd68784')
  }
  if(n===1)path('M62 64h13v31l-6-6-7 6Z','#ec4562','#802036',2)
 });
 // Bevelled amethyst blocks for the observatory.
 for(let n=0;n<3;n++)paint('moon'+n,(path,box,grad)=>{
  box(1,1,98,98,8,'#382056','#170d38',3);
  const tiles=[['#dc8aea','#8841a6'],['#c68bed','#6d40a5'],['#ee99dd','#a54bad']];
  for(let j=0;j<3;j++){
   const y=3+j*30;
   for(const [x,w] of (j===1?[[3,20],[25,50],[77,20]]:[[3,46],[51,46]])){
    const [hi,lo]=tiles[(j+n+x)%3];
    box(x,y,w,29,5,'#54217d','#321348',2);
    box(x,y,w,25,5,grad(y,26,hi,lo),'#622d8f',2);
    box(x+3,y+2,w-6,4,2,'#ffddff93');
    path(`M${x+3} ${y+21}l7 -14h8l-7 14Z`,'#ffffff1d')
   }
  }
  if(!n)path('M57 33a15 15 0 1 0 7 19A14 14 0 0 1 57 33Z','#ffe8a9','#541972',3)
 });
 for(const key of ['fire','extra','boots'])paint(key,(path,box,grad,a)=>{
  box(3,3,94,94,22,grad(0,96,'#fff4a7','#e3862c'),'#281138',5);
  box(10,10,80,80,17,grad(10,80,'#6353a8','#151446'),'#fff5a6',3);
  if(key==='fire'){
   path('M20 59Q21 47 30 37L35 49Q51 34 42 15Q66 23 66 47L73 34Q91 68 66 80Q31 95 20 59Z','#ff5429','#ffac36',4);
   path('M49 81Q27 73 44 49L48 58Q56 48 54 39Q77 74 49 81Z','#fff485')
  }else if(key==='extra'){
   a.drawImage(sprites.bomb,8,10,72,76);
   path('M72 60v25M59 73h26','transparent','#16204b',15);
   path('M72 60v25M59 73h26','transparent','#80ffe0',9)
  }else{
   path('M79 16Q78 60 60 63L68 49Q50 76 37 71L24 84L22 75L34 63Q22 33 79 16Z','#9bfaf1','#2676aa',3);
   path('M21 82L69 28L34 77Z','#fff')
  }
 });
 for(const open of [false,true])paint(open?'open':'locked',(path,box,grad)=>{
  const door='M11 92V44A39 39 0 0 1 89 44V92Z';
  path(door,grad(12,75,'#fff8b4','#b44c1c'),'#211027',5);
  path('M20 87V45A30 30 0 0 1 80 45V87Z',open?grad(16,65,'#1dc2da','#d8fff8'):grad(10,68,'#75408e','#382456'),'#8d372a');
  path('M58 24A19 19 0 1 0 68 49A16 16 0 0 1 58 24Z','#ffdf45','#8b4839',2);
  path('M60 26l3 7 7 3-7 2-3 7-3-7-6-2 6-3Z','#fff8c4');
  if(!open){box(39,61,22,20,4,'#ffd254','#391547');box(47,66,6,10,3,'#5e3343')}
  else path('M49 54l-19 15h12v13h15V69h13Z','#fff','#197399',2);
  box(5,87,90,9,4,'#ffe48a','#6e323b',3)
 })
}
function prepare(){
 cut('stone','atlas',562,60,413,418);
 cut('bomb','atlas',1040,9,466,503);cut('ghost','atlas',31,537,466,468);
 cut('heart','atlas',543,565,443,424);cut('shield','atlas',1035,547,450,448);
 cut('mouse','mice',3,1,505,477);
 cut('lantern','mice',521,0,502,477);
 cut('royal','mice',1,480,519,540);
 cast=SolSerena.create(images);
 prepareBattles();mazeSprites();loaded=true;
 drawMini($('#bomb canvas'),'bomb');
 $$('canvas[data-pic]').forEach(c=>drawMini(c,c.dataset.pic));if(game)updateStats();
}
function drawMini(c,key){
 if(!loaded)return;const s=sprites[key],k=Math.min(c.width/s.width,c.height/s.height);
 c.getContext('2d').drawImage(s,(c.width-k*s.width)/2,(c.height-k*s.height)/2,k*s.width,k*s.height)
}
function imageAt(key,x,y,w,h=w,flip=false,angle=0){
 const s=sprites[key];ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);if(angle)ctx.rotate(angle);ctx.drawImage(s,-w/2,-h/2,w,h);ctx.restore()
}
function rounded(x,y,w,h,r,col,edge=null,size=2){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill();
 if(edge){ctx.lineWidth=size;ctx.strokeStyle=edge;ctx.stroke()}
}
function oval(x,y,w,h,col){
 ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()
}
function starburst(x,y,r,points,color,spin){
 ctx.beginPath();
 for(let i=0;i<2*points;i++){
  const a=i*Math.PI/points+spin,d=r*(i%2?.42:1);ctx.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)
 }ctx.closePath();ctx.fillStyle=color;ctx.fill()
}
function burst(p,color,count){
 if(reduced.matches)return;
 for(let i=0;i<count;i++){
  let a=Math.random()*Math.PI*2,r=.7+Math.random()*2.3;
  game.particles.push({x:xof(p)+.5,y:yof(p)+.5,vx:Math.cos(a)*r,vy:Math.sin(a)*r-1.5,life:.28+Math.random()*.42,color})
 }
}
const X=p=>xof(p)*100+50,Y=p=>yof(p)*100+50;
function tile(p,l){
 const g=game,t=reduced.matches?0:g.time,lit=(opts.guide||g.hint>g.time)&&l===g.word.en[g.next],bad=g.flashWrong===p&&g.time<g.wrongEnd;
 const x=X(p)+(bad?Math.sin(t*50)*5:0),y=Y(p)+Math.sin(t*3+p)*2;
 const grad=ctx.createLinearGradient(0,y-36,0,y+33);
 grad.addColorStop(0,lit?'#fff59c':bad?'#ffb0a9':'#55ebff');
 grad.addColorStop(.65,lit?'#ffd13b':bad?'#ff4b62':'#2398ee');grad.addColorStop(1,lit?'#ffa92f':'#2071cb');
 if(lit){ctx.shadowColor='#ffe270';ctx.shadowBlur=14+Math.cos(t*5)*7}
 rounded(x-38,y-37,76,80,16,lit?'#ab450c':'#142674',lit?'#fff2b5':'#100e49',4);
 ctx.shadowBlur=0;
 rounded(x-36,y-37,72,71,14,grad,lit?'#fff9bc':'#99faff',4);
 rounded(x-29,y-32,58,6,3,'#ffffff69');
 ctx.font='900 74px "Trebuchet MS",Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='alphabetic';
 const metrics=ctx.measureText(l),base=y-2+(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)*.5;
 ctx.fillStyle=lit?'#4d2460':'#101b5d';ctx.fillText(l,x,base+2);
 if(!lit){ctx.fillStyle='#fff';ctx.fillText(l,x,base-2)}
 if(lit){starburst(x+30,y-29,11+3*Math.sin(t*4),4,'#fffbd1',t);starburst(x-31,y+24,8,4,'#fff',-t)}
}
// Cached stonework and masonry keep mobile frames light during explosions.
const floorLayer=document.createElement('canvas');

let floorDirty=true;
function resetFloor(){floorDirty=true}
function drawFloor(){
 const c=floorLayer.getContext('2d'),g=game;
 const tones=[['#434e96','#343977','#161643'],['#7f516e','#523353','#281a47'],['#316d9d','#244d80','#142452']][themeOf(g)];
 c.fillStyle=tones[2];c.fillRect(0,0,floorLayer.width,floorLayer.height);
 for(let p=0;p<N;p++){
  c.save();c.translate(X(p),Y(p));
  const z=c.createLinearGradient(-44,-49,37,48);
  z.addColorStop(0,tones[0]);z.addColorStop(1,tones[1]);
  c.fillStyle=z;c.beginPath();c.roundRect(-49,-49,98,98,9);c.fill();
  if(p%2){c.fillStyle='#13194428';c.fill()}
  c.lineWidth=2;c.strokeStyle='#b8caff2d';c.stroke();
  if(!g.grid[p]){
   c.fillStyle='#cfcbff13';
   if(p%3===1)c.fill(new Path2D('M0 -14L3 -3 14 0 3 3 0 14 -3 3 -14 0 -3 -3Z'));
   else if(p%4===0){c.beginPath();c.arc(0,0,5,0,Math.PI*2);c.fill()}
   for(const d of dirs){
    if(!g.grid[neighbor(p,d)])continue;
    c.save();c.rotate(d*Math.PI/2);
    let shade=c.createLinearGradient(0,-50,0,-25);shade.addColorStop(0,d===0?'#0e0a39ad':'#130f423f');shade.addColorStop(1,'#0f0c3c00');
    c.fillStyle=shade;c.fillRect(-50,-50,100,25);c.restore();
   }
  }else{
   if(g.grid[p]==='altar'){c.restore();continue}
   const stone=g.grid[p]==='stone',s=stone?'stone':blockSprite(p);
   c.drawImage(sprites[s],-49.5,stone?-51:-49,99,stone?101:99);
  }
  c.restore()
 }
 floorDirty=false;
}
function blockSprite(p){
 return ['brick','library','moon'][game.episode===2?1:themeOf(game)]+Math.floor((p*137+game.round*73)%227/76)
}
// Short-lived visual events are never part of a save or a collision test.
const effects=[];
function clearEffects(){effects.length=0}
function crumble(p){
 if(!reduced.matches)effects.push({p,at:game.time,key:blockSprite(p),duration:.52})
}
function foeSprite(m){
 return m.kind==='ghost'?'ghost':['mouse','lantern','royal'][themeOf(game)]
}
function vanish(m){
 if(reduced.matches)return;
 const [x,y]=locationOf(m);
 effects.push({foe:true,at:game.time,key:foeSprite(m),x:50+x*100,y:50+y*100,flip:m.face===3,duration:.76})
}
function drawEffects(){
 if(reduced.matches){clearEffects();return}
 for(let i=effects.length-1;i>=0;i--){
  const f=effects[i],t=(game.time-f.at)/f.duration;
  if(t>=1){effects.splice(i,1);continue}
  ctx.save();ctx.globalAlpha=Math.min(1,2.8*(1-t));
  if(f.foe){
   const size=91*(1-.74*t*t),y=f.y+(f.y<110?1:-1)*Math.sin(2.2*t)*65;
   if(!drawPose(ctx,f.key,'dizzy',f.x,y+size*.43,size,f.flip,Math.sin(t*6)*.25))
    imageAt(f.key,f.x,y,size,size,f.flip,Math.sin(t*5)*.5);
   for(let j=0;j<3;j++){
    const a=t*4+j*2.094;
    starburst(f.x+Math.cos(a)*48,y+Math.sin(a)*24,13,5,'#ffeb81',-a)
   }
  }else{
   // Six actual pieces of the brick, crystal or book spines travel on separate arcs.
   const sprite=sprites[f.key];
   for(let j=0;j<6;j++){
    const sign=j%2?1:-1,row=j>>1,k=(j*7+f.p*3)%13;
    const x=X(f.p)+sign*(21+t*(74-12*row+k)),y=Y(f.p)-29+row*31-(198-44*row+4*k)*t+232*t*t;
    ctx.save();ctx.translate(x,y);ctx.rotate(sign*t*(3+k*.23));
    const s=1-t*.65;ctx.scale(s,s);
    ctx.drawImage(sprite,(j%2)*100+4,row*60+6,92,57,-23,-14,46,28);
    ctx.restore()
   }
  }
  ctx.restore()
 }
}
// Distinguish floating, scurrying and waiting without changing movement speeds.
function foePose(m,time,threat,a,b){
 const ghost=m.kind==='ghost',moving=m.progress<1;
 const key=foeSprite(m),flip=m.face===3;
 if(reduced.matches)return {key,flip,rise:0,tilt:0};
 const bob=Math.sin(time*4+a*.32+b*.56),stride=Math.sin(Math.PI*m.progress);
 const rise=ghost?6+5*bob:moving?9*stride:2+2*bob;
 let tilt=ghost?bob*.07:moving?Math.sin(m.progress*Math.PI*2)*.1:-.055;
 if(threat)tilt+=.075*Math.sin(time*28);
 return {key,flip,rise,tilt}
}
function drawFoe(m,danger){
 const [a,b]=locationOf(m),x=50+a*100,y=50+b*100;
 const threat=danger?.has(currentCell(m)),pose=foePose(m,game.time,threat,a,b);
 if(frozen()){pose.rise=0;pose.tilt=0}
 const {key,flip,rise,tilt}=pose,size=m.kind==='ghost'?85:94;
 oval(x,y+34,36-rise*.6,9,'#0b093e9c');
 if(threat)oval(x,y+34,40,10,'#ff4447ad');
 const gesture=patrolPose(m,game.time,threat);
 const drawn=drawPose(ctx,key,gesture,x,Math.max(size*.92,y+size*.43-rise),size,flip,tilt);
 if(!drawn)imageAt(key,x,y-1-rise,size,key==='royal'?size:size-3,flip,tilt);
 if(threat&&!drawn){
  const side=x>W*100-100?-1:x<100?1:flip?1:-1,bx=x+side*36,by=Math.max(21,y-38-rise);
  rounded(bx-14,by-19,28,38,12,'#b41b42','#fff6ad',4);
  rounded(bx-3,by-12,6,15,3,'#fff7ce');oval(bx,by+10,3.4,3.4,'#fff7ce')
 }
 if(frozen())frost(x,y,45);
 const closing=closingIn(m,a,b);
 if(closing)drawApproach(x,y-rise*.4,m.dir,game.time);
 return closing
}
function popText(p,value,color){
 if(reduced.matches)return;
 game.pops.push({x:X(p),y:Y(p),value,color,at:game.time})
}
function paintPops(){
 ctx.save();ctx.font='900 36px Arial';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=8;ctx.strokeStyle='#1a103b';
 game.pops=game.pops.filter(a=>game.time-a.at<.7);
 for(const a of game.pops){
  const t=(game.time-a.at)/.7;ctx.globalAlpha=Math.min(1,(1-t)*3);
  const x=Math.max(57,Math.min(W*100-57,a.x)),y=a.y<100?a.y+45+49*t:a.y-26-53*t;
  ctx.fillStyle=a.color;ctx.strokeText(a.value,x,y);ctx.fillText(a.value,x,y)
 }
 ctx.restore()
}
function paintBlast(f){
 const life=f.t/.46,phase=1-life,r=reduced.matches?35:25+19*Math.sin(Math.PI*Math.sqrt(phase));
 const x=X(f.p),y=Y(f.p);
 ctx.save();ctx.globalAlpha=Math.min(1,4*life);ctx.lineCap='round';ctx.lineJoin='round';
 const rays=dirs.map(d=>{
  let p=f.p;
  while(f.cells.includes(neighbor(p,d)))p=neighbor(p,d);
  return p
 });
 for(const [scale,color] of [[2.28,'#ff452799'],[1.92,'#ff5a13'],[1.57,'#ffa219'],[1.15,'#ffe65d'],[.64,'#ffffcd']]){
  ctx.lineWidth=r*scale;ctx.strokeStyle=color;ctx.beginPath();
  for(const p of rays){ctx.moveTo(x,y);ctx.lineTo(X(p),Y(p))}ctx.stroke();
 }
 for(const p of f.cells){
  if(p===f.p)continue;
  const spin=reduced.matches?0:phase*2.1+p;
  starburst(X(p),Y(p),r*1.04,7,'#ffea6e',spin);
  oval(X(p),Y(p),r*.6,r*.6,'#fffcc3')
 }
 starburst(x,y,r*1.38,10,'#fff394',phase);starburst(x,y,r*1.05,8,'#fffef4',-phase);
 ctx.restore()
}
function arrow(x,y,dir,color,size){
 ctx.save();ctx.translate(x,y);ctx.rotate(dir*Math.PI/2);
 ctx.strokeStyle='#101438';ctx.lineWidth=8;ctx.lineJoin='round';ctx.fillStyle=color;
 ctx.beginPath();ctx.moveTo(0,-size);ctx.lineTo(size,size*.62);ctx.lineTo(0,size*.23);ctx.lineTo(-size,size*.62);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()
}
function drawDanger(spots){
 const g=game;
 for(const [p,t] of spots){
  const a=reduced.matches?.36:.32+Math.sin(g.time*12)*.07+(t<.7?.24:0);
  const x=X(p),y=Y(p);
  rounded(x-47,y-47,94,94,10,'rgba(255,42,38,'+a+')',t<.7?'#ffe3ac':'#ff6451',6);
  ctx.save();ctx.lineWidth=4;ctx.strokeStyle='#ffded388';ctx.setLineDash([10,9]);
  ctx.strokeRect(x-39,y-39,78,78);ctx.restore()
 }
 const route=safestRoute(spots);
 updateBombButton(route);
 if(!$('#evade').hidden)return;
 if(!route.length)return;
 if(!warningCells().has(route.at(-1)))drawSafeSpot(route.at(-1),reduced.matches?0:g.time);
 for(let i=1;i<route.length;i++){
  const p=route[i-1],q=route[i],d=step.indexOf(q-p);
  // Keep the first arrow clear of the character's ears and the fuse.
  const offset=i===1?(d===0?.90:.73):.5;
  arrow(X(p)+(X(q)-X(p))*offset,Y(p)+(Y(q)-Y(p))*offset,d,'#7affc9',23)
 }
}
function targetPoint(p,foe){
 if(!foe)return [X(p),Y(p)];
 const [x,y]=locationOf(foe);
 return [50+x*100,50+y*100]
}
function highlightPath(){
 const g=game,from=g.hero.p,doHint=g.hint>g.time;
 let path=g.route,stop=g.marker;
 if((!g.trip&&g.markerUntil<g.time)||!g.grid[stop])stop=-1;
 if(g.trip&&(!g.trip.foe||g.mobs.includes(g.trip.foe))){
  const foe=g.trip.foe,[x,y]=targetPoint(g.trip.p,foe);
  const pulse=reduced.matches?0:Math.sin(g.time*6),r=foe?41+2*pulse:43+2*pulse,arm=foe?28:19;
  ctx.save();ctx.translate(x,y);ctx.lineJoin='round';ctx.lineCap='round';
  // A contrasting backing keeps the selected patrol visible even in the 21-column overview.
  if(foe)rounded(-46,-46,92,92,16,'#88254bcd','#ff866c',5);
  for(let n=0;n<4;n++){
   ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(-r,-r+arm);ctx.lineTo(-r,-r);ctx.lineTo(-r+arm,-r);
   ctx.lineWidth=foe?17:12;ctx.strokeStyle=foe?'#54183a':'#543466';ctx.stroke();
   ctx.lineWidth=foe?10:7;ctx.strokeStyle=foe?'#ffb18e':'#fffaaa';ctx.stroke()
  }
  ctx.restore()
 }
 if(!g.trip&&doHint&&!g.bombs.length&&!completed()&&!path.length){
  path=guideRoute()?.path||[];
  stop=path.find(p=>g.grid[p])??-1;
 }
 let last=from;
 for(const p of path){
  if(g.grid[p])break;
  const x=(X(last)+X(p))/2,y=(Y(last)+Y(p))/2;
  arrow(x,y,step.indexOf(p-last),doHint||g.trip?'#fff19e':'#d4fdff',14);last=p
 }
 if(stop>=0&&!g.bombs.length){
  rounded(X(stop)-46,Y(stop)-46,92,92,10,'#ffdb4944','#fffbad',6);
  imageAt('bomb',X(stop),Y(stop),62,68)
 }
}
// Put the warning at the crossing, clear of the hero and the tile's letter.
function drawBlocked(p){
 const x=X(p),y=Y(p);
 ctx.save();
 rounded(x-46,y-46,92,92,13,'#ff46362b','#561634',11);
 rounded(x-46,y-46,92,92,13,'transparent','#ff8b6c',6);
 // When an enemy occupies a letter, its smaller glyph uses the top right.
 const letter=game.tiles[p]&&game.mobs.some(m=>currentCell(m)===p);
 const left=x-view.x,top=y-view.y;
 const sx=left>board.width-90||letter&&left>=90?-1:1;
 const sy=top<82||letter&&top<=board.height-82?1:-1;
 ctx.translate(x+sx*39,y+sy*37);
 ctx.beginPath();
 for(let i=0;i<8;i++){
  const theta=(i+.5)*Math.PI/4;
  ctx.lineTo(Math.cos(theta)*30,Math.sin(theta)*30)
 }
 ctx.closePath();ctx.lineJoin='round';
 ctx.strokeStyle='#42142e';ctx.lineWidth=12;ctx.stroke();
 ctx.strokeStyle='#fff1c7';ctx.lineWidth=6;ctx.stroke();
 ctx.fillStyle='#ec2936';ctx.fill();
 rounded(-4,-17,8,21,3,'#fffef2');oval(0,13,4.8,4.8,'#fffef2');ctx.restore()
}
function paintBomb(b,fuse){
 const x=X(b.p),y=Y(b.p),t=reduced.matches?0:game.time;
 const r=81+Math.sin(t*15)*6;
 // The compact bomb badge is drawn at the hero's feet while sharing a cell.
 if(currentCell(game.hero)!==b.p)imageAt('bomb',x,y-3,r*.93,r);
 ctx.save();ctx.strokeStyle=fuse<.8?'#ff3a46':'#ffda61';ctx.lineWidth=7;
 ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y,43,-Math.PI/2,Math.PI*(fuse/1.05-.5));ctx.stroke();ctx.restore()
}
function bombClocks(danger){
 ctx.save();ctx.font='900 33px Arial';ctx.textAlign='center';
 for(const b of game.bombs){
  const x=X(b.p)+29,y=Y(b.p)+28,fuse=danger.get(b.p);
  oval(x,y,21,21,'#fff8c7');oval(x,y,18,18,fuse<.8?'#ff1c31':'#ac2840');
  ctx.fillStyle='white';ctx.fillText(Math.min(2,Math.ceil(fuse)),x,y+11)
 }
 ctx.restore()
}

function draw(){
 if(!game||!loaded)return;
 const g=game,t=reduced.matches?0:g.time;
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#140f3c';ctx.fillRect(0,0,board.width,board.height);
 followHero();ctx.translate(-view.x,-view.y);
 if(g.shake&&!reduced.matches)ctx.translate(Math.sin(t*78)*g.shake*19,Math.cos(t*96)*g.shake*17);
 if(floorDirty)drawFloor();
 ctx.drawImage(floorLayer,0,0);
 for(let p=0;p<N;p++){
  let x=X(p),y=Y(p);
  if(g.grid[p]){
    if(g.items[p]){
     if(g.player===1){
      oval(x,y,31,31,'#1b1254d0');imageAt(g.items[p],x,y,54)
     }
     const phase=reduced.matches?.5:(t*1.3+p*1.84)%6;
     if(phase<1.35){
      const glow=Math.sin(phase*Math.PI/1.35);
      starburst(x+24,y-17-glow*11,19*glow,4,'#fff5b7',Math.PI*.5);
      starburst(x+9,y-14-glow*7,10*glow,4,'#fff',0)
     }
    }
    if(p===g.door&&completed()){
     rounded(x-46,y-46,92,92,8,'#ffdc4444','#fff473',6);
     starburst(x,y,34+4*Math.sin(t*5),5,'#733425',-Math.PI/2);
     starburst(x,y,27+4*Math.sin(t*5),5,'#fff776',-Math.PI/2)
    }
  }else if(p===g.door){
   if(g.unlocked){
    for(let i=0;i<4;i++){
     const turn=i*Math.PI/2+t*1.8;
     starburst(x+Math.cos(turn)*42,y+Math.sin(turn)*39,12,4,'#b5ffff',turn)
    }
   }
   ctx.shadowColor=g.unlocked?'#63fff7':'#ffc653';ctx.shadowBlur=13+5*Math.sin(t*4);
   imageAt(g.unlocked?'open':'locked',x,y,95);ctx.shadowBlur=0
  }else if(g.items[p])imageAt(g.items[p],x,y+Math.sin(t*3)*3,75)
 }
 if(g.chest)paintChest(t);
 if(g.boss&&g.boss.phase!=='sealed')paintArena(t);
 for(const p in g.tiles)tile(+p,g.tiles[p]);
 highlightPath();
 const danger=g.bombs.length?blastTimes():null;
 if(danger)drawDanger(danger);
 if(dueling()&&g.boss.attacks.length)drawEvade(t);
 if(empowered())skillWave(t);
 for(const b of g.bombs)paintBomb(b,danger.get(b.p));
 let approach=false;
 for(const m of g.mobs)if(drawFoe(m,danger))approach=true;
 syncCall(g,danger,approach);
 for(const f of g.flames)paintBlast(f);
 drawEffects();
 const a=g.hero,[xx,yy]=locationOf(a);let x=50+xx*100,y=yy*100+50;
 const moving=a.progress<1,action=g.reaction;
 const age=action?g.time-action.at:Infinity;
 const reacting=action&&age<SolSerena.durations[action.main]&&age>=0;
 const motion=moving?'run':reacting?action.main:'idle';
 drawRush(g,x,y);
 if(!view.zoom&&stages[g.round].layout)playerBeacon(ctx,x,y,t);
 oval(x,y+38,39,11,'#0c0c39a8');
 if(empowered())powerAura(x,y,t);
 if(g.shield||g.inv>0){ctx.beginPath();ctx.arc(x,y-6,49,0,Math.PI*2);ctx.strokeStyle='#8afaff';ctx.lineWidth=4;ctx.fillStyle='#a0faff42';ctx.fill();ctx.stroke()}
 if(g.inv>0&&!reduced.matches)ctx.globalAlpha=.58+.38*Math.cos(t*16);
 const size=Math.min(112,y+49),feet=y+(motion==='place'?39:44);
 const dir=moving||(motion==='idle'&&t-(a.arrived??-2)<.42)?a.dir:2;
 if(!drawPlayerPose(g,x,y))cast.draw(ctx,{who:g.player,motion,direction:dir,x,y:feet,size,
  phase:moving?((a.was%2)+a.progress)/2:undefined,time:reacting?age:t,
  maxRise:Math.max(0,feet-size),reduced:reduced.matches});
 ctx.globalAlpha=1;
 const here=currentCell(a);
 if(hasBomb(here))imageAt('bomb',X(here)-24,Y(here)+24,44,47);
 if(danger)bombClocks(danger);
 for(const actor of [a,...g.mobs]){
  const k=currentCell(actor);if(!g.tiles[k])continue;
  ctx.save();ctx.translate(X(k)+21,Y(k)-21);ctx.scale(.6,.6);ctx.translate(-X(k),-Y(k));tile(k,g.tiles[k]);ctx.restore()
 }
 const blocked=blockedCell(g);
 if(blocked>=0&&activeCall==='stop')drawBlocked(blocked);
 paintPops();
 for(const r of g.particles){ctx.globalAlpha=Math.min(1,r.life*4);starburst(r.x*100,r.y*100,12,5,r.color,t*7+r.x)}
 ctx.globalAlpha=1;
 ctx.setTransform(1,0,0,1,0,0);
 if(view.zoom)drawBearing();
 if(g.ouch>0){ctx.strokeStyle='rgba(255,54,87,'+g.ouch*2+')';ctx.lineWidth=30;ctx.strokeRect(0,0,board.width,board.height)}
}
// Portraits share the same sprite renderer as the player. Draw only the active layer.
let lastPortrait=0;
function portraits(now){
 if(!cast||now-lastPortrait<50||(!popup&&!game))return;
 lastPortrait=now;
 const scope=popup?'#panel':'#field';
 for(const el of $$(scope+' canvas[data-who]')){
  const who=Number(el.dataset.who),role=el.dataset.role;
  if(!el.startAt)el.startAt=now;
  const elapsed=(now-el.startAt)/1000;
  let time=elapsed,motion='idle',size=260;
  if(role==='buddy'||role==='avatar'){
   time=game.time;
   const r=game.reaction;
   if(r){
    const move=role==='buddy'?r.buddy:r.main;
    if(game.time-r.at<SolSerena.durations[move]){
     motion=move;time=game.time-r.at;
     if(motion==='place')motion='idle';
     if(motion==='jump'||motion==='cheer')motion='smile'
    }
   }else if(role==='buddy'&&time<1.3)motion='wave'
  }else if(popup==='sortWord'){
   time=(now-puzzle.when)/1000;
   const cue=puzzle.action;
   if(cue==='cheer')time=Math.max(0,time-who*.13);
   motion=time<SolSerena.durations[cue]?cue:puzzle.done?'smile':'idle';size=230
  }else if(popup==='saves'||popup==='album'){
   if(time<1.16)motion='wave'
  }else if(popup==='tale'){
   const speaking=who===scene.who;
   if(speaking){
    const a=scene.motion;
    motion=time<SolSerena.durations[a]?a:a==='smile'?'smile':'idle'
   }
   size=235;
  }else if(popup==='ending'){
   time=(time+who*.52)%2.35;motion=time<.66?'cheer':time<1.14?'smile':'wave';size=222
  }else if(popup==='chapters'){
   if(time<1.15)motion='wave'
  }else if(popup==='set'){
   time=Math.max(0,(time+who*.13)%6.4-3.12-who*.55);
   motion=time<1.16?'wave':'smile'
  }else if(popup==='solved'){
   time=(time+who*.57)%2.35;size=207;
   motion=time<.84?'jump':time<1.32?'smile':'wave'
  }else if(popup==='listenQuiz'){
   if(quiz.answered){
    time=(now-quiz.respondedAt)/1000;
    motion=quiz.lastOK?(time<.66?'cheer':'smile'):(time<.58?'surprise':'idle');size=224
   }else if(time<1.15)motion='wave'
  }else if(popup==='over')motion=time<.58?'surprise':'smile';
  else if(popup==='help')motion='walk';
  const clock=role==='buddy'||role==='avatar'?game.time:elapsed;
  const pose=portraitExpression(who,role,clock);
  const key=(pose||motion)+':'+(reduced.matches?0:Math.floor((pose?clock:time)*20));
  if(el.lastPose===key)continue;
  el.lastPose=key;
  const c=el.getContext('2d');c.clearRect(0,0,256,256);
  el.style.backgroundImage='none';
  if(pose&&drawExpression(c,who,role,pose,clock,size))continue;
  cast.draw(c,{who,motion,time,x:128,y:250,size,maxRise:Math.max(0,250-size*.88),reduced:reduced.matches})
 }
}
let last=0;
function frame(now){
 const dt=Math.min(.07,(now-last)/1000);last=now;
 if(mode==='play'&&!popup&&loaded){tick(dt);if(!popup&&game.running)playTune();draw()}
 portraits(now);requestAnimationFrame(frame)
}
