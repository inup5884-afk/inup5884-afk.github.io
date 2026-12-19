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
 if(popup==='tale')return dialoguePose(who,time);
 if(popup==='over')return 'worry';
 if(popup==='treasureResult')return 'think';
 if(popup==='solved'||popup==='ending')return time>.8&&time<1.65?'hooray':null;
 if(popup==='listenQuiz'&&quiz.answered)return quiz.lastOK?'hooray':'think';
 if(popup==='sortWord'&&puzzle.done)return 'hooray';
 if(!game||popup)return null;
 if(role==='avatar'&&empowered())return 'cast';
 if(role!=='buddy')return null;
 if(game.inv>1.5&&game.ouch>0)return 'worry';
 if(dueling()&&!$('#evade').hidden)return 'speak';
 if(game.reaction&&game.time-game.reaction.at<.96){
  const r=game.reaction;
  if(r.main==='hurt')return 'worry';
  if(r.main==='jump'||r.main==='cheer'||r.buddy==='cheer')return 'hooray';
  if(r.main==='surprise')return 'think'
 }
 if(!completed()&&game.hint>game.time)return 'think';
 if(game.time<game.noteUntil&&game.time>1.2)return 'speak';
 return null
}
function drawExpression(c,who,role,pose,t,size){
 const friend=who>=2;
 const speaking=role==='story'&&scene.who===who;
 const phase=reduced.matches?0:t;
 const bob=pose==='hooray'?Math.abs(Math.sin(phase*6))*12:speaking?Math.abs(Math.sin(phase*7))*4:0;
 const angle=pose==='think'?.028*Math.sin(phase*3):pose==='speak'?.019*Math.sin(phase*5):0;
 const flip=who===3;
 if(drawPose(c,castId(who),pose,128,248-bob,size,flip,angle))return true;
 if(friend){
  const sprite=sprites[who===2?'lantern':'ghost'];c.drawImage(sprite,8,8,240,240);return true
 }
 return false
}
