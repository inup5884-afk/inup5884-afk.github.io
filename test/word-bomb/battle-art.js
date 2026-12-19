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

function drawSafeSpot(q,t){
 const x=X(q),y=Y(q),k=2*Math.sin(t*6);
 const occupied=game.tiles[q]||game.items[q]||game.chest?.p===q||q===game.door;
 ctx.save();
 rounded(x-44-k,y-44-k,88+2*k,88+2*k,15,occupied?'#00ce7544':'#087555ec','#91ffdc',6);
 ctx.translate(x,y);
 if(occupied){
  ctx.translate(26,26);ctx.scale(.58,.58);oval(0,0,36,36,'#adffcf');oval(0,0,31,31,'#09745b')
 }
 ctx.lineWidth=13;ctx.strokeStyle='#ecfff1';ctx.lineJoin='round';ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-20,1);ctx.lineTo(-5,16);ctx.lineTo(23,-15);ctx.stroke();
 ctx.restore()
}
function drawEvade(t){
 const route=evadeRoute();if(!route)return;
 drawSafeSpot(route.at(-1),t);
 ctx.save();
 for(let i=1;i<route.length;i++){
  const p=route[i-1],z=route[i],dir=step.indexOf(z-p),u=i===1?.61:.5;
  arrow(X(p)+(X(z)-X(p))*u,Y(p)+(Y(z)-Y(p))*u,dir,'#84ffcd',21)
 }
 ctx.restore()
}
function skillWave(t){
 if(reduced.matches)return;
 const g=game,age=t-g.skillUntil+6;
 if(age<0||age>1.1)return;
 const [x0,y0]=locationOf(g.hero),ice=g.player===1,x=50+x0*100,y=50+y0*100;
 const k=age/1.1,r=52+680*k;
 ctx.save();
 ctx.globalAlpha=Math.pow(1-k,1.7);
 ctx.strokeStyle=ice?'#a9faff':'#ffdd6f';ctx.lineWidth=10;
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8+k;
  starburst(x+Math.cos(a)*r,y+Math.sin(a)*r,27-11*k,ice?6:4,ice?'#e4ffff':'#ffed82',a+k)
 }
 ctx.restore()
}
function warningTile(a,p,t,onPath){
 const x=X(p),y=Y(p),ice=frozen(),live=a.fired;
 const imminent=!ice&&(a.wait-a.age<.5||a.kind==='gear'&&a.age>1);
 const rim=ice?'#80ecff':live?'#fff8c4':imminent?'#ffdb91':'#f599ff';
 const shade=ice?'#287394bd':live?'#b92dd1ee':imminent?'#b62177db':'#892bafb3';
 rounded(x-46,y-46,92,92,11,shade,rim,5);
 if(live){
  const k=(a.age-a.wait)/.42;
  starburst(x,y,46,8,'#ff7cff',-t);starburst(x,y,34,6,'#ffeb82',t);
  if(a.kind==='gust'){
   ctx.save();ctx.translate(x,y);ctx.rotate((reduced.matches?0:k*3)+p);
   rounded(-23,-30,46,60,2,'#fff1c1','#793646',4);
   for(let j=0;j<3;j++)rounded(-15,-16+j*11,30,5,1,'#a16144');
   ctx.restore()
  }else oval(x,y,18,18,'#fffeee');
  return
 }
 const n=a.route?.indexOf(p)??-1;
 if(n>=0&&p!==a.p){
  if(onPath)return;
  const dir=step.indexOf(a.route[n+1]-p);
  arrow(x,y,dir,'#ffe197',26);return
 }
 if(a.kind==='gust'){
  // Vertical arrows point away from the wave, but only toward walkable squares.
  for(const d of [0,2]){
   const q=neighbor(p,d);
   if(free(q))arrow(x,y+(d===0?-17:17),d,'#ffe6fb',15)
  }
 }else if(a.kind==='shadow'){
  const label=a.order??Math.round((a.wait-1.35)/.53)+1;
  ctx.fillStyle='#fff5d9';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='43px Dela,sans-serif';
  ctx.fillText(String(label),x,y-1)
 }else if(p===a.p){
  oval(x,y,22,22,'#692052');oval(x,y,15,15,'#ffca7e');oval(x,y,8,8,'#bc2142')
 }else starburst(x,y,18,4,'#ffd694',0);
 ctx.strokeStyle=ice?'#ceffff':'#ffeb98';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();
 ctx.arc(x,y,34,-Math.PI/2,Math.PI*(2*a.age/a.wait-.5));ctx.stroke()
}
function paintAttacks(t){
 const g=game,b=g.boss,painted=new Set(),path=evadeRoute()||[];
 ctx.save();
 // Only the first incoming hit is shown on overlapping cells.
 for(const a of b.attacks){
  for(const p of a.cells){
   if(!threatened(a,p)||painted.has(p))continue;
   painted.add(p);warningTile(a,p,t,path.includes(p))
  }
  if(a.kind==='gear'&&!a.fired){
   const travel=Math.max(0,(a.age-1.2)/.14),n=Math.min(a.route.length-1,Math.floor(travel)),p=a.route[n];
   const x=X(p)+(X(a.route[n+1]??p)-X(p))*(travel-n),y=Y(p)+(Y(a.route[n+1]??p)-Y(p))*(travel-n);
   imageAt('gear',x,y,92,92,false,reduced.matches?0:travel*1.3)
  }
  if(a.food!=null&&!reduced.matches){
   const u=Math.min(1,(a.age-a.wait)/.4);
   imageAt('library0',X(a.food)*(1-u)+u*(b.x*100+50),Y(a.food)*(1-u)+u*181,80-u*36,80-u*36,false,u*4)
  }
 }
 ctx.restore()
}
let hallKey='',hallPicture=null;
function loadHall(i){
 const name='chapter'+(i<6?1:2);
 if(!images[name]){
  const img=new Image();images[name]=img;
  img.src=ART[name]
 }
}
function hallScene(g){
 const i=g.episode,img=images[i<6?'chapter1':'chapter2'],ready=!!img?.naturalWidth;
 const key=i+'-'+ready;
 if(hallKey===key)return hallPicture;
 const canvas=document.createElement('canvas');canvas.width=1100;canvas.height=300;
 const a=canvas.getContext('2d');
 const color=['#18687d','#ac6624','#5a32ac'][g.round];
 const wash=a.createLinearGradient(0,58,0,300);
 wash.addColorStop(0,'#0a0930');wash.addColorStop(.65,color);wash.addColorStop(1,'#120a33');
 a.fillStyle=wash;a.fillRect(0,0,1100,300);
 for(const cx of [250,550,850]){
  a.save();a.translate(cx,246);
  a.beginPath();a.arc(0,0,132,Math.PI,Math.PI*2);a.lineTo(132,42);a.lineTo(-132,42);a.closePath();
  a.lineWidth=28;a.strokeStyle='#261432';a.stroke();
  a.lineWidth=23;a.strokeStyle='#ffca67';a.stroke();
  a.lineWidth=17;a.strokeStyle='#723338';a.stroke();
  a.lineWidth=10;a.strokeStyle='#3c1d42';a.stroke();
  a.clip();
  if(ready){
   const sx=img.width/2,sy=img.height/3,strip=(cx-250)/300;
   a.drawImage(img,(i%2)*sx+strip*sx*.303+5,Math.floor(i%6/2)*sy+60,sx*.37,sy*.61,-133,-134,266,190)
  }
  a.fillStyle='#10073069';a.fillRect(-134,-134,268,190);
  a.fillStyle=color+'42';a.fillRect(-134,-134,268,190);a.restore()
 }
 for(const cx of [36,1064]){
  const metal=a.createLinearGradient(cx-24,0,cx+23,0);
  ['#593348','#ffd075','#9e5446','#673351','#261838'].forEach((v,j)=>metal.addColorStop(j/4,v));
  a.fillStyle=metal;a.fillRect(cx-23,50,46,240);
  for(const y of [90,111,249,268]){
   a.fillStyle='#2c1237';a.fillRect(cx-34,y,68,16);
   a.fillStyle='#ffca74';a.fillRect(cx-34,y,68,5);
   a.fillStyle='#895449';a.fillRect(cx-31,y+6,62,6)
  }
 }
 hallPicture=canvas;hallKey=key;return canvas
}
function paintVictory(g,t){
 const time=Math.max(0,g.time-g.boss.wonAt-.35);
 const ink=ctx.createLinearGradient(0,114,0,220);
 ink.addColorStop(0,'#fffbd6');ink.addColorStop(.56,'#ffeb77');ink.addColorStop(1,'#ffa032');
 rounded(300,86,500,178,60,'#140d40df','#fed585',5);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='54px Dela,sans-serif';ctx.fillStyle=ink;
 ctx.fillText('ボス撃破！',550,138);
 ctx.font='bold 60px "Trebuchet MS",Arial,sans-serif';ctx.fillStyle='#a3ffec';
 ctx.fillText(g.word.en,550,209,432);
 for(const who of [0,1]){
  const x=who?908:192,u=Math.max(0,time-who*.17);
  const motion=u<.84?'jump':u<2?'wave':'smile';
  if(u>=.84&&drawPose(ctx,castId(who),'hooray',x,282-7*Math.abs(Math.sin(5*t+who)),200))continue;
  cast.draw(ctx,{who,x,y:284,size:198,motion,time:motion==='wave'?u-.84:u,reduced:reduced.matches,maxRise:27})
 }
 for(let j=0;j<14;j++){
  const angle=t*2+j;
  starburst(58+(j*318)%997,101+(j*151)%159,9+4*Math.sin(angle),4,'#ffed77',angle)
 }
}
function paintArena(t){
 const g=game,b=g.boss,info=bossInfo[g.episode],won=b.phase==='won';
 const shift=reduced.matches?0:Math.pow(b.slide/.55,2),x=50+100*(b.x+(b.from-b.x)*shift);
 const ink=info.ink,beat=Math.sin(t*3);
 ctx.save();
 ctx.drawImage(hallScene(g),0,0);
 if(!won){
  const halo=ctx.createRadialGradient(x,210,30,x,210,205);
  halo.addColorStop(0,ink+'ab');halo.addColorStop(1,ink+'00');
  ctx.fillStyle=halo;ctx.fillRect(x-205,65,410,226)
 }
 for(const xx of [250,550,850]){
  for(let i=0;i<9;i++){
   const a=Math.PI*i/8;
   starburst(xx-140*Math.cos(a),246-140*Math.sin(a),i===4?14:7,4,'#ffe298',a)
  }
 }
 for(const xx of [36,1064]){
  starburst(xx,185,29,4,'#ffdf88',0);starburst(xx,185,19,4,ink,0)
 }
 rounded(0,277,1100,23,0,'#171034','#c18665',4);
 for(let i=0;i<11;i++){
  const hot=!won&&Math.abs(i-b.x)<2;
  rounded(i*100+3,281,94,16,5,hot?(b.counter?'#56ffcf':'#ffd24f'):'#635489',hot?'#fff8be':'#9288bb',2)
 }
 if(!won&&g.episode===9){
  for(const sx of [250,550,850]){
   if(Math.abs(sx-x)<190)continue;
   ctx.globalAlpha=b.attacks.length?.87:.61;
   imageAt('lord1',sx,201-Math.sin(t*3+sx)*5,145,141,false,.04*beat)
  }
  ctx.globalAlpha=1
 }
 const down=won?(reduced.matches?1:Math.min(1,Math.max(0,(g.time-b.wonAt-.31)/.38))):0;
 if(down<1){
  const pose=bossPose(b,g.episode);
  const size=(212+b.growth*9)*(1-down*.7),y=288-size*.5+(reduced.matches||frozen()?0:beat*5-52*shift*(1-shift));
  const tilt=reduced.matches||frozen()?0:b.hurt>0?Math.sin(t*41)*.095:Math.sin(t*2.4)*.035;
  ctx.save();ctx.globalAlpha=1-down;
  ctx.shadowColor=b.hurt>0?'#fff7d7':ink;ctx.shadowBlur=18;
  drawBossBody(info.key,pose,x,y,size,tilt+down*.8);
  ctx.restore();
  if(!won&&pose!=='hit'&&pose!=='defeat'){
   const cy=y+size*.175;
   starburst(x,cy,35,5,'#8c4017',-Math.PI/2);
   starburst(x,cy,30,5,b.counter?'#62ffce':'#ffde34',-Math.PI/2);
   starburst(x,cy,19+2*beat,5,'#fffede',-Math.PI/2)
  }
  if(frozen()&&!won)frost(x,y,96)
 }
 if(won&&down===1)paintVictory(g,t);
 rounded(0,0,1100,68,0,'#140c36f5','#b29473',3);
 rounded(14,10,141,48,12,won?'#1a9e9a':'#ae2052','#ffe69c',3);
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#fff0aa';ctx.font='34px Dela,sans-serif';
 ctx.fillText(won?'WIN':'BOSS',84,33);
 ctx.fillStyle='#fff5d4';ctx.textAlign='left';ctx.font='37px Dela,sans-serif';ctx.fillText(info.name,175,32,376);
 const width=417/info.hp;
 if(won){
  ctx.fillStyle='#ffec8d';ctx.textAlign='right';ctx.font='37px Dela,sans-serif';
  ctx.fillText((b.counters?'反撃 '+b.counters+' 回　':'')+'撃破 ＋1000',1075,32,522)
 }else{
  for(let k=0;k<info.hp;k++){
   const xx=560+k*width,flash=!reduced.matches&&k===b.hp&&b.hurt>.22;
   rounded(xx,17,width-6,34,8,k<b.hp?ink:flash?'#ffba68':'#3a2851',k<b.hp?'#fff3d5':'#77668f',3);
   if(k<b.hp)rounded(xx+6,21,width-18,7,3,'#ffffff93')
  }
  ctx.fillStyle='#fff4d7';ctx.textAlign='right';ctx.font='32px Dela,sans-serif';ctx.fillText(b.hp+' / '+info.hp,1082,32)
 }
 ctx.restore();
 if(!won){
  paintAttacks(t);
  if(!g.bombs.length){
   for(const p of bossZone())if(!g.boss.attacks.some(a=>threatened(a,p+W))){
    const y=348+5*beat;
    starburst(X(p),y,22,5,b.counter?'#62ffce':'#ffce44',-Math.PI/2);starburst(X(p),y,13,5,'#fffad6',-Math.PI/2)
   }
  }
 }
}
