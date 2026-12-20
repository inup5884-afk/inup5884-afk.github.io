// Visual state for the 49 extra drawings. Geometry and timing of movement,
// damage, drops and casting are still owned by game.js and battle.js.
const drawPose=(c,actor,pose,...args)=>CastMotion.draw(c,images,actor,pose,...args);
const castId=who=>CastMotion.people[who];
const dashHistory=new WeakMap();
function playerPose(g){
 const a=g.hero,t=g.time;
 if(g.skillUntil>t){
  const age=6-(g.skillUntil-t);
  if(age<.82)return {pose:age<.19&&!reduced.matches?'focus':'cast',flip:false}
 }
 if(g.inv>2.35||g.boss?.phase==='won'||reduced.matches)return null;
 let trail=dashHistory.get(a);
 if(a.progress<1&&a.dir%2===0)return null;
 if((g.flee||g.trip?.evade)&&a.progress<1){
  if(!trail||t-trail.last>.16){
   trail={start:t,last:t};dashHistory.set(a,trail)
  }
  trail.last=t;trail.flip=a.face===3;
  return {pose:t-trail.start<.065?'brace':'dash',flip:trail.flip}
 }
 if(trail&&a.progress===1&&t-trail.last<.18){
  return {pose:t-trail.start<.16?'dash':'brace',flip:trail.flip}
 }
 return null
}
function drawPlayerPose(g,x,y){
 const frame=playerPose(g);if(!frame)return false;
 const size=Math.min(107,y+43);
 const pose=frame.pose,low=pose==='brace'||pose==='dash';
 const feet=y+(low?38:44);
 return drawPose(ctx,castId(g.player),pose,x,feet,size,frame.flip)
}
function patrolPose(m,t,threat){
 if(threat||frozen())return 'alert';
 if(reduced.matches)return 'stride';
 if(m.kind==='ghost')return Math.sin(t*6+(m.face===3?1:0))>0?'stride':'tuck';
 if(m.progress>=1)return 'tuck';
 // One whole hop per cell. Keep each drawing visible at the fastest mouse speed.
 return m.progress<.17||m.progress>.73?'tuck':'stride'
}
function bossPose(b,episode){
 if(b.phase==='won')return 'defeat';
 if(b.hurt>0)return b.hurt>.23?'hit':'defeat';
 const a=b.attacks[0];
 if(!a)return game.running&&b.delay<.48?'windup':'idle';
 const release=a.kind==='gear'?1.2:a.wait;
 if(a.age<.44)return 'windup';
 if(a.age>=release-.18||a.fired||episode===9&&a.order>1)return 'release';
 return 'attack'
}
function drawBossBody(key,pose,x,y,size,tilt){
 if(drawPose(ctx,key,pose,x,y+size*.5,size,false,tilt))return;
 const col=pose==='hit'||pose==='defeat'?2:pose==='idle'?0:1;
 imageAt(key+col,x,y,size*1.04,size,false,tilt)
}
// The fourth field of a story line selects an expression when the spoken
// gesture and the expression have different meanings, e.g. a worried wave.
function dialoguePose(who,time){
 const active=who===scene.who;
 if(!active)return scene.face==='worry'?'think':null;
 const face=scene.face||(scene.motion==='idle'?'think':['cheer','jump'].includes(scene.motion)?'hooray':'speak');
 if(reduced.matches)return face;
 if(who<2){
  // Keep the original one-shot gestures at the start of the line.
  const original={surprise:.56,wave:.68,place:.45,walk:.54,jump:.8,cheer:.57};
  if(time<(original[scene.motion]||0))return null
 }
 if(face==='think'&&time>1.24&&time<2.1)return 'speak';
 if(face==='hooray'&&time>1.65)return 'speak';
 return face
}
function portraitExpression(who,role,time){
 if(popup==='set')return previewPose(who,time);
 if(popup==='tale')return dialoguePose(who,time);
 if(popup==='over')return 'worry';
 if(popup==='treasureResult')return 'think';
 if(popup==='solved'||popup==='ending')return time>.8&&time<1.65?'hooray':null;
 if(popup==='listenQuiz'&&quiz.answered)return quiz.lastOK?'hooray':'think';
 if(popup==='sortWord'&&puzzle.done)return 'hooray';
 if(!game||popup)return null;
 if(role==='avatar'&&empowered())return 'cast';
 if(role!=='buddy')return null;
 if(activeCall)return calls[activeCall][1];
 const r=game.reaction;
 if(r?.main==='surprise'&&game.time-r.at<.96)return 'think';
 if(game.time<game.noteUntil&&game.time>1.2)return 'speak';
 return null
}
function drawExpression(c,who,role,pose,t,size){
 if(popup==='set'&&images.powers){
  previewLight(c,who,t,pose);
  return drawPose(c,castId(who),pose,128,228,226)
 }
 const friend=who>=2;
 const speaking=role==='story'&&scene.who===who||role==='buddy';
 const phase=reduced.matches?0:t;
 const bob=pose==='hooray'?Math.abs(Math.sin(phase*6))*12:speaking?Math.abs(Math.sin(phase*7))*4:0;
 const angle=pose==='think'?.028*Math.sin(phase*3):pose==='speak'?.019*Math.sin(phase*5):0;
 const flip=who===3||speaking&&role==='story'&&who===0&&pose==='speak';
 if(drawPose(c,castId(who),pose,128,248-bob,size,flip,angle))return true;
 if(friend){
  const sprite=sprites[who===2?'lantern':'ghost'];c.drawImage(sprite,8,8,240,240);return true
 }
 return false
}

// Short English reactions use the same game clock as the maze, independent of audio.
const calls={
 ready:['Ready?',null,'start'],bomb:['Run!','worry','alert'],foe:['Watch out!','worry','alert'],stop:['Stop!','worry','alert'],
 dodge:['Dodge!','worry','alert'],ouch:['Ouch!','worry','alert'],wrong:['Oops!','think','start'],
 look:['Look!','think','start'],spark:['Nice!','hooray','win'],win:['Great!','hooray','win'],
 fire:['Fire!','speak','flame'],ice:['Freeze!','speak','ice'],go:['Go!','speak','win']
};
let activeCall='';
function chooseCall(g,danger,approach){
 const a=g.hero,r=g.reaction,age=r?g.time-r.at:Infinity;
 if(g.boss?.phase==='won')return age<2.3?'win':'';
 if(!$('#evade').hidden)return 'dodge';
 if(g.ouch>0)return 'ouch';
 if(r?.main==='hurt'&&age<.9)return r.buddy==='cheer'?'spark':'ouch';
 if(!opts.peace&&!fireproof()&&danger&&(danger.has(a.p)||danger.has(currentCell(a))))return 'bomb';
 if(blockedCell(g)>=0)return 'stop';
 if(approach)return 'foe';
 if(empowered()&&g.skillUntil-g.time>4.3)return g.player?'ice':'fire';
 if(age<1.16){
  if(r.main==='surprise'&&g.flashWrong>=0&&g.wrongEnd>g.time-.6)return 'wrong';
  if(r.main==='jump'||r.main==='cheer')return 'win';
  if(r.main==='smile'||r.main==='wave')return 'spark'
 }
 if(!completed()&&g.hint>g.time)return 'look';
 if(!g.running&&g.time<3.4)return 'ready';
 if(dueling()&&g.boss.counter&&!g.boss.attacks.length&&g.noteUntil>g.time)return 'go';
 return ''
}
function syncCall(g,danger,approach){
 const key=chooseCall(g,danger,approach);
 if(key===activeCall)return;
 activeCall=key;
 const badge=$('#callout'),buddy=$('#buddy');
 const [label,,tone]=calls[key]||['',null,''];
 buddy.dataset.tone=tone;
 $('#coach').classList.toggle('near',key==='foe');
 badge.hidden=!key;badge.textContent=label;
 buddy.setAttribute('aria-label',names[1-g.player]+(label?'　'+label:''))
}
// Only mark enemies already traveling toward the hero in an open lane.
function closingIn(m,a,b){
 const g=game;
 if((m.progress>=1&&m.wait>0)||g.inv>0||frozen()||opts.peace)return false;
 const [u,v]=locationOf(g.hero),dx=xof(m.p)-xof(m.was),dy=yof(m.p)-yof(m.was);
 const ahead=(u-a)*dx+(v-b)*dy,side=(v-b)*dx-(u-a)*dy;
 if(ahead<.6||ahead>2.2||Math.abs(side)>.57)return false;
 const k=currentCell(g.hero);
 if(k===m.p)return true;
 const next=neighbor(m.p,m.dir);
 return free(next)&&(k===next||k===neighbor(next,m.dir))
}
function drawApproach(x,y,dir,t){
 ctx.save();ctx.translate(x,y);ctx.rotate(dir*Math.PI/2);
 const offset=reduced.matches?0:4*Math.sin(t*10);
 ctx.lineJoin='round';ctx.lineCap='round';
 for(let i=0;i<2;i++){
  const y=-45-i*13-offset;
  ctx.beginPath();ctx.moveTo(-14,y+8);ctx.lineTo(0,y-2);ctx.lineTo(14,y+8);
  ctx.lineWidth=12;ctx.strokeStyle='#49152e';ctx.stroke();
  ctx.lineWidth=7;ctx.strokeStyle=i?'#ffec9c':'#ff6043';ctx.stroke()
 }
 ctx.restore()
}
function drawRush(g,x,y){
 const a=g.hero;
 if(reduced.matches||a.progress>=1||!(g.flee||g.trip?.evade||g.power.boots))return;
 const dash=g.flee||g.trip?.evade;
 ctx.save();ctx.translate(x,y);ctx.rotate(a.dir*Math.PI/2);
 const phase=Math.sin(Math.PI*a.progress);
 ctx.globalAlpha=.48+phase*.42;
 const hue=dash?'#81ffdb':g.player?'#82eaff':'#ffbe68';
 for(let i=-1;i<=1;i++){
  const d=(i===0?29:16)+phase*(dash?43:18),h=i*22;
  ctx.beginPath();ctx.moveTo(h-4,13);ctx.quadraticCurveTo(h-7,34,h,22+d);
  ctx.quadraticCurveTo(h+7,37,h+4,13);ctx.closePath();
  ctx.fillStyle=i?hue:'#fff9df';ctx.fill()
 }
 ctx.restore()
}
// A first look at the two different powers, using the same frames as the duel.
function previewPose(who,t){
 if(reduced.matches)return 'cast';
 const cycle=(t+who*.13)%6.4;
 if(cycle<.32)return 'focus';
 if(cycle<3.12+who*.55)return 'cast';
 if(cycle>5.52)return 'focus';
 return null
}
function previewLight(c,who,t,pose){
 const frozen=who===1,release=pose==='cast',phase=reduced.matches?0:t;
 const x=release?85:126,y=release?58:146;
 c.save();
 const glow=c.createRadialGradient(x,y,4,x,y,62);
 glow.addColorStop(0,frozen?'#d7ffff':'#fff9be');
 glow.addColorStop(.38,frozen?'#70edff88':'#ff9c2f91');
 glow.addColorStop(1,frozen?'#5068ff00':'#ff582000');
 c.fillStyle=glow;c.fillRect(x-65,y-65,130,130);
 c.translate(128,225);c.scale(1,.19);
 c.lineWidth=4;c.strokeStyle=frozen?'#93fdff':'#ffe59a';
 c.fillStyle=frozen?'#338fff6e':'#e856216e';
 c.beginPath();c.arc(0,0,97,0,Math.PI*2);c.fill();c.stroke();
 c.setLineDash([14,10]);c.rotate(phase);
 c.beginPath();c.arc(0,0,82,0,Math.PI*2);c.stroke();c.restore();
 if(!release)return;
 c.save();
 for(let i=0;i<7;i++){
  const k=(phase*.46+i*.37)%1;
  const x=(i%2?219:34)+8*Math.sin(i*6+phase*3),y=211-184*k;
  c.globalAlpha=.42+.56*Math.sin(k*Math.PI);
  c.save();c.translate(x,y);c.rotate(phase+k*3);
  c.fillStyle=i%2?'#fff9c1':frozen?'#a2faff':'#ffbf60';
  c.beginPath();
  for(let j=0;j<8;j++){
   c.rotate(Math.PI/4);c.lineTo(0,j%2?2.6:7+3*Math.sin(phase*3+i))
  }
  c.fill();c.restore()
 }
 c.restore()
}
