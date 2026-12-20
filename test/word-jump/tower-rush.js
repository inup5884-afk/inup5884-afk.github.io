// ことばタワーのボス戦。攻撃の判定は足場の座標、ポーズは表示だけに使う。
const towerBosses=[
 {actor:'reader',name:'本食いオバケ',spell:'本の波',move:'横一列',tip:'横の帯はジャンプでよけよう！',color:'#5cffe8',arena:'moonHall'},
 {actor:'king',name:'からくりネズミ王',spell:'王の雷',move:'縦一列',tip:'縦の帯から横に逃げよう！',color:'#ffb955',arena:'arena3'},
 {actor:'lord',name:'月影の大魔王',spell:'月影十字',move:'十字',tip:'十字の帯は斜めにジャンプ！',color:'#ed90ff',arena:'arena4'}
]
const rushStarNames=['勝利','ミス・追加ヒントなし','反撃']
function towerArtLoad(){
 for(const name of ['villains','powers']){
  if(artPreload[name])continue
  const sheet=artPreload[name]=new Image()
  sheet.src=ART[name]
  sheet.addEventListener('load',()=>drawPortraits())
 }
}
function castFrame(el,actor,state,flip=false){
 const key=actor+state+flip
 if(el.stamp===key)return true
 const sprite=CastMotion.frames[actor+'.'+state]
 if(!artPreload[sprite.sheet]?.complete||!artPreload[sprite.sheet].naturalWidth)return false
 const ctx=el.getContext('2d'),w=el.width,h=el.height
 ctx.clearRect(0,0,w,h)
 CastMotion.draw(ctx,artPreload,actor,state,w/2,h*.95,h*(sprite.sheet==='powers'?.92:.86),flip)
 el.stamp=key
 return true
}
function drawPortraits(){
 for(const el of $$('canvas[data-portrait]')){
  if(castFrame(el,el.dataset.portrait,el.dataset.pose||'windup'))el.classList.add('shown')
 }
}
function portrait(i,state='windup'){
 return '<canvas class="rushPortrait" width="330" height="280" data-portrait="'+towerBosses[i].actor+'" data-pose="'+state+'" aria-hidden="true"></canvas>'
}
function towerPose(p,leap,state){
 const q=p.powerEl
 let poseName=''
 if(match.phase==='celebrate'&&match.boss&&p.castUntil>match.elapsed&&match.wait>1.12)poseName='cast'
 else if(!p.stun&&!p.win&&match.phase==='running'){
  if(p.dash)poseName='dash'
  else if((p.castUntil||0)>match.elapsed)poseName='cast'
  else if(p.block)poseName='focus'
  else if(p.ground&&p.delay>.015)poseName='brace'
  else if(p.ghost&&!p.walk&&p.ground&&p.poseUntil>match.elapsed)poseName='brace'
 }
 const drawn=!!poseName&&castFrame(q,p.id?'serena':'sol',poseName,['dash','brace'].includes(poseName)?p.face<0:p.face>0)
 if(q.hidden===drawn){q.hidden=!drawn;p.spr.style.visibility=drawn?'hidden':''}
 if(!drawn)pose(p.spr,leap,p.face<0?1:3,state)
}
function rushKey(){return settings.subject+'-'+settings.grade}
function rushCollection(){
 return settings.rushStars?.[rushKey()]||[0,0,0]
}
function starCount(masks){return masks.reduce((count,x)=>count+(x&1)+((x>>1)&1)+((x>>2)&1),0)}
function rushStars(mask){
 return '<span class="rushStars">'+rushStarNames.map((name,j)=>{
  const lit=mask&(1<<j)
  return '<i class="'+(lit?'earned':'')+'" aria-label="'+name+(lit?' 達成':' 未達成')+'" title="'+name+'">'+icon('star')+'</i>'
 }).join('')+'</span>'
}
function rushChoices(){
 return '<div class="tCourses"><button class="primary red" data-do="start">'+icon('play')+'スタート<small>全５問</small></button>'+
 '<button class="primary tRush" data-do="rushInfo">'+portrait(2,'release')+'ボスラッシュ<small>３連戦</small></button></div>'
}
function rushIntro(){
 towerArtLoad()
 const marks=rushCollection(),sum=starCount(marks)
 const who=settings.players===2?'ふたり':'ひとり＋CPU'
 const cards=towerBosses.map((b,i)=>'<div class="rushFoe" style="--aura:'+b.color+'"><small>第'+(i+1)+'戦</small>'+portrait(i,i===2?'release':'windup')+'<b>'+b.name+'</b>'+rushStars(marks[i])+'<span class="rushMove move'+i+'"><i></i>'+b.move+'</span></div>').join('')
 openModal('rush',xButton+'<div class="rushIntro"><h2 id="popupHeading">ボスラッシュ</h2>'+
 '<div class="rushConfig">'+subjectName()+' '+grades[settings.grade]+'　·　'+who+'で'+(settings.towerPair?'協力':'対戦')+'</div>'+
 '<div class="rushLineup">'+cards+'</div>'+
 '<div class="rushGuide"><b>正しい文字を順に集めて、ボスを倒そう！</b><br>光の帯から逃げるか、盾が光ったら反撃！<br>１Ｐは F、２Ｐはスラッシュ。画面の盾でもOK！</div>'+
 '<div class="rushGoals"><strong>'+icon('star')+' '+sum+' / 9</strong><div>勝利・ミスと追加ヒントなしの勝利・反撃で各１個。<br>星は持ち越せるよ。'+(sum===9?'星の王冠を獲得！':'９個で星の王冠を獲得！')+'</div></div>'+
 '<div class="rushActions"><button class="soft" data-do="close">設定へ</button><button class="primary red" data-do="rushStart">'+icon('play')+'３連戦に挑む</button></div></div>',true)
 drawPortraits()
 $('#layer [data-do=rushStart]').focus({preventScroll:true})
}
function startRush(){
 const deck=deal()
 // Start with a short spell, save a longer word for the last battle.
 const pool=deck.slice().sort((a,b)=>a.en.length-b.en.length)
 const three=[pool[0],pool[2],pool[4]]
 const review=deck.find(w=>stats[w.en]?.review)
 if(review&&!three.includes(review)){three[1]=review;three.sort((a,b)=>a.en.length-b.en.length)}
 startTower(three,true)
}
function rushRecord(m,h){
 const win=m.coop||h.tie||!isCPU(h.winner)
 const clean=!m.assisted&&!m.heard&&!m.players.some(p=>(m.coop||h.tie||p.i===h.winner)&&p.errors)
 h.medals=(win?1:0)|(win&&clean?2:0)|(m.countered?4:0)
 const marks=rushCollection().slice()
 const prev=starCount(marks)
 marks[m.idx]|=h.medals
 h.fresh=starCount(marks)-prev
 h.crowned=prev<9&&starCount(marks)===9
 settings.rushStars??={}
 settings.rushStars[rushKey()]=marks
 save()
}
function rushAnswer(m){
 const h=m.history.at(-1)
 return '<div class="rushAnswer">'+rushStars(h.medals)+'<b>'+(h.crowned?'星の王冠を獲得！':h.fresh?'新しい星 ＋'+h.fresh+'　計 '+starCount(rushCollection())+' / 9':m.boss.name+' 戦')+'</b></div>'
}
function rushReport(m){
 const sum=starCount(rushCollection())
 const earned=starCount(m.history.map(h=>h.medals))
 return '<div class="rushReport">'+m.history.map((h,i)=>'<div>'+portrait(i,h.medals&1?'defeat':'windup')+rushStars(h.medals)+'</div>').join('')+'<div><b>今回 '+earned+' / 9</b><span>'+(sum===9?'星の王冠 獲得！':'集めた星 '+sum+' / 9')+'</span></div></div>'
}
const rushCrown=towerPic(62,44,'<path fill="#ffc336" d="m4 8 14 12L31 3l13 17L58 8l-6 30H10Z"/><path stroke="#fff8a8" d="M13 33h36"/><path fill="#ff637b" stroke-width="2" d="m31 17 6 5-6 6-6-6Z"/>')
function bossSetup(m){
 m.boss=m.rush?towerBosses[m.idx]:m.final?towerBosses[1]:null
 m.projectiles=[];m.volley=0;m.countered=false;m.recoil=0;m.release=0
 m.royal=starCount(rushCollection())===9
 if(m.rush){
  m.boltDelay=.6;m.wait=1.43
  m.level=['ボスラッシュ',m.boss.tip]
 }
}
function towerBossMarkup(m){
 if(!m.boss)return ''
 const b=m.boss
 return '<div class="tKing kingArt" style="--aura:'+b.color+'"><i class="bossSigil"></i><canvas width="360" height="300"></canvas><span>'+kingArt+'</span></div>'+
 '<div class="rushHealth" style="--aura:'+b.color+'"><b>'+b.name+'</b><span>'+[...m.letters].map(()=>'<i></i>').join('')+'</span></div>'+
 '<div class="tBolt" hidden>'+bolt+'</div><div class="rushWave" hidden><i>»</i><i>«</i></div>'
}
function bossAttach(m){
 if(!m.boss)return
 m.king=$('.tKing')
 m.figure=m.king.querySelector('canvas')
 m.life=$$('.rushHealth i')
 m.column=$('.tBolt')
 m.wave=$('.rushWave')
}
function bossStrike(m,p){
 if(!m.boss)return
 castTowerSpell(m,p)
 p.castUntil=m.elapsed+.45
 m.recoil=.33
 const damage=m.coop?m.progress:Math.max(...m.players.map(q=>q.done))
 m.life.forEach((e,i)=>e.classList.toggle('broken',i>=m.letters.length-damage))
}
function bossDown(m){
 m.column.hidden=m.wave.hidden=true
 m.king.classList.remove('windup')
 m.king.classList.add('knockedOut')
 m.warning=null
 m.wait=1.48
 stardust(m.king,0,true);stardust(m.king,1,true)
}
function bossAim(m,dt){
 if(!m.boss)return
 m.recoil=Math.max(0,m.recoil-dt);m.release=Math.max(0,m.release-dt)
 if(!m.warning){
  if((m.boltDelay-=dt)>0)return
  const target=m.players[m.volley++%2]
  const column=m.boss.actor!=='reader',row=m.boss.actor!=='king'
  const x=range(target.x,6,94),y=range(Math.round(target.y),0,3)
  m.column.hidden=!column;m.wave.hidden=!row
  m.column.style.left=x+'%'
  m.wave.style.top=towerY(y)+'%'
  for(const band of [m.column,m.wave]){band.classList.remove('hit');band.style.setProperty('--charge',0)}
  m.warning={x,y,column,row,left:1.62,band:m.column}
  m.king.classList.add('windup')
  fx('warn')
  towerSay(m.boss.spell+'！　'+m.boss.tip,1.14)
  return
 }
 const b=m.warning
 b.left-=dt
 if(b.left<=0&&!b.hit){
  b.hit=true;m.release=.57;fx('thunder')
  m.king.classList.remove('windup')
  for(const band of [m.column,m.wave])band.classList.add('hit')
  for(const p of m.players){
   if(!bossInRange(b,p))continue
   const guard=rescue(m,p)
   if(!guard){towerHurt(m,p,m.boss.spell+'に当たった！');continue}
   guardPrize(m,p,guard)
   guard.castUntil=m.elapsed+.55
   m.countered=true;m.recoil=.85
   castTowerSpell(m,guard,true);stardust(m.king,guard.id,true)
   m.boltDelay=4.3;b.reflected=true
   towerSay('反撃成功！　３秒間バリア！',2)
   for(const q of (m.coop?m.players:[p]))q.shield=Math.max(q.shield,3)
  }
 }
 if(b.left<-.24){
  m.wave.hidden=m.column.hidden=true;m.warning=null
  if(!b.reflected)m.boltDelay=m.rush?1.76:2.2
 }
}
function bossInRange(b,p){
 return (b.column&&Math.abs(p.x-b.x)<=6)||(b.row&&Math.abs(p.y-b.y)<.53)
}
function drawTowerBoss(m){
 if(!m.boss)return
 drawTowerSpells(m)
 const down=m.phase==='celebrate'||m.recoil>.45
 const state=down?'defeat':m.release||m.warning&&m.warning.left<.57?'release':'windup'
 if(castFrame(m.figure,m.boss.actor,state))m.king.classList.add('painted')
 m.king.classList.toggle('reeling',m.recoil>0&&!down)
 if(m.warning){
  const v=range(1-m.warning.left/1.62,0,1)
  if(m.warning.column)m.column.style.setProperty('--charge',v)
  if(m.warning.row)m.wave.style.setProperty('--charge',v)
 }
}

// The short trail is bound to the play clock, including the last celebration.
// Screen coordinates never affect how a letter or shield is scored.
function castTowerSpell(m,p,counter=false){
 if(reduced.matches||!m.arena.clientWidth)return
 const trail=document.createElement('div')
 trail.className='rushTrail '+(p.id?'iceCast':'fireCast')+(counter?' counterCast':'')
 trail.innerHTML='<i></i>'
 const field=m.arena
 const size=p.el.offsetWidth
 const x=p.screenX+.23*p.face*size*100/field.clientWidth
 const y=towerY(p.y)-size*76/field.clientHeight
 trail.style.left=x+'%';trail.style.top=y+'%'
 field.appendChild(trail)
 m.projectiles.push({el:trail,x,y,start:m.elapsed})
}
function drawTowerSpells(m){
 if(!m.projectiles.length)return
 const t=m.elapsed+(m.phase==='celebrate'?Math.max(0,1.48-m.wait):0)
 const width=m.arena.clientWidth,height=m.arena.clientHeight
 const goalY=m.king.offsetTop-.5*m.king.offsetHeight
 m.projectiles=m.projectiles.filter(s=>{
  const age=t-s.start
  if(age>.58){s.el.remove();return false}
  const k=range(age/.35,0,1)
  const dx=(50-s.x)*width/100,dy=goalY-s.y*height/100
  const distance=Math.hypot(dx,dy)
  const shot=s.el.style
  shot.rotate=Math.atan2(dy,dx)+'rad'
  shot.width=(distance*k)+'px'
  shot.setProperty('--tail',Math.min(108,distance*.39,distance*k)+'px')
  shot.opacity=range((.58-age)/.23,0,1)
  shot.setProperty('--pop',age>.35?1+(age-.35)*6:1)
  return true
 })
}
