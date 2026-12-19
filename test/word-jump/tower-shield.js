// Metering, controls and effects for the tower. Timers use gameplay seconds.
const towerLevels=[
 ['月の回廊','敵の頭に着地して倒そう！'],
 ['星渡りの塔','光の門で２階と４階を行き来できるよ！'],
 ['氷の図書館','氷の精を踏むと足場の氷が消えるよ！'],
 ['夕映えの塔','光の門を使って反対側へ！'],
 ['大王の塔','赤い帯がいっぱいになったら盾で反撃！']
]
const tGuardIcon=towerPic(64,70,`
 <path fill="#fff7bc" d="M31 4Q20 14 5 13v21q2 20 27 32Q56 52 59 33V13Q44 14 31 4Z"/>
 <path fill="#4e51bb" stroke="#b77442" stroke-width="2.6" d="M32 12Q23 19 12 19v14q1 15 20 25Q50 46 52 33V19Q41 19 32 12Z"/>
 <path fill="#8176f3" stroke="none" d="M31 14q-9 6-17 7v11q2 15 17 23Z"/>
 <path fill="#fff3a5" stroke="#44305d" stroke-width="2" d="m32 19 5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1Z"/>`)
const tPortalIcon=towerPic(72,104,`
 <path fill="#9951b6" d="M6 97V45Q5 16 36 4q31 12 30 41v52Z"/>
 <path fill="#301e58" stroke="#ffdf83" d="M14 95V45q0-20 22-31 22 11 22 31v50Z"/>
 <path fill="#256bb1" stroke="#5af5ff" stroke-width="3" d="M21 91V47q0-17 15-25 15 8 15 25v44Z"/>
 <path fill="#ffcb53" d="m36 1 10 12-10 12-10-12Z"/><path stroke="#fff8bf" d="m36 8 3 5-3 4"/>
 <path fill="#ffc64d" stroke-width="2" d="M2 42h15v8H2zm53 0h15v8H55zM2 85h15v11H2zm53 0h15v11H55zM1 95h70v7H1z"/>
 <g class="gateGlow" stroke-width="5" stroke="#e2ffed"><path d="m27 59 9-10 9 10m-18 15 9-10 9 10"/></g>`)
function guardButton(p){
 return '<button type="button" data-do="control" data-id="'+p.i+'" data-key="guard" aria-label="'+towerRole(p.i)+' 星の盾" class="padkey starShield">'+tGuardIcon+'<small>'+(p.i?'／':'F')+'</small></button>'
}
function guardInput(p){
 const m=match
 if(m.phase!=='running'||p.blockCd>0||p.stun>0)return
 p.block=.62;p.blockCd=2.1
 fx('hint')
}
function rescue(m,p){
 return p.block>0?p:m.coop&&m.players[1-p.i].block>0?m.players[1-p.i]:null
}
function guardPrize(m,p,protector){
 protector.blockCd=.54
 protector.block=0
 protector.shield=Math.max(protector.shield,1.25)
 p.shield=Math.max(p.shield,1.25)
 m.deflect++
 if(p!==protector)sparkShot(protector.el,p.el,colors[protector.id])
 fx('smash');stardust(p.el,protector.id,true)
 towerSay(p===protector?names[p.id]+'　ナイスガード！':names[protector.id]+' が '+names[p.id]+' を守った！',1.6)
}
function towerCloud(m,p,back=false,from=null){
 const el=document.createElement('div'),mark=document.createElement('div')
 const q=m.players[1-p.i],x=from?.tx??p.x,y=from?.ty??p.y
 el.className='tMist'+(back?' sentBack':'')
 el.innerHTML=stormArt;mark.className='tTarget side'+q.id
 mark.innerHTML='<b>'+towerRole(q.i)+'</b>'
 m.arena.append(mark,el);towerPos(mark,q.x,q.y)
 const span=back?.86:1.15
 m.clouds.push({el,mark,x,y,tx:q.x,ty:q.y,victim:q,life:span,span,back})
}
function towerAttacks(m,dt){
 const next=[]
 for(const c of m.clouds){
  c.life-=dt
  if(c.life>0){next.push(c);continue}
  c.el.remove();c.mark.remove()
  const p=c.victim
  if(Math.abs(c.tx-p.x)>=5||Math.abs(c.ty-p.y)>=.4)continue
  if(p.block>0){
   guardPrize(m,p,p)
   if(!c.back){
    next.push(c)
   }
  }else towerHurt(m,p,'おじゃま雲に当たった！')
 }
 m.clouds=[]
 for(const c of next){
  if(c.life>0)m.clouds.push(c)
  else{
   towerCloud(m,c.victim,true,c)
   towerSay(names[c.victim.id]+' が雲を打ち返した！',1.5)
  }
 }
 if(!m.final)return
 if(!m.warning){
  if((m.boltDelay-=dt)<=0){
   const target=m.players[(m.volley||0)%2]
   m.volley=(m.volley||0)+1
   const band=$('.tBolt')
   band.hidden=false;band.classList.remove('hit')
   const x=range(target.x,6,94)
   band.style.left=x+'%'
   m.warning={x,left:1.62,band};fx('warn')
   $('.tKing').classList.add('windup')
   towerSay('赤い帯をよけるか、盾が光ったら反撃！',1.5)
  }
 }else{
  const b=m.warning;b.left-=dt
  if(b.left<=0&&!b.hit){
   b.hit=true;b.band.classList.add('hit');fx('thunder')
   const king=$('.tKing')
   king.classList.remove('windup')
   const targets=m.players.filter(p=>Math.abs(p.x-b.x)<=6)
   for(const p of targets){
    const guard=rescue(m,p)
    if(!guard){towerHurt(m,p,'大王の雷！');continue}
    guardPrize(m,p,guard)
    sparkShot(p.el,king,colors[guard.id]);stardust(king,guard.id,true)
    if(!reduced.matches)king.animate([{rotate:'8deg'},{rotate:'-12deg',scale:'.78'},{rotate:'0deg'}],{duration:490})
    m.boltDelay=4.3;b.reflected=true
    towerSay('雷をはね返した！　３秒間バリア！',2)
    for(const q of (m.coop?m.players:[p]))q.shield=Math.max(q.shield,3)
   }
  }
  if(b.left<-.24){b.band.hidden=true;m.warning=null;if(!b.reflected)m.boltDelay=2.2}
 }
}
function towerThreat(m,p){
 const near=q=>Math.abs(q.x-p.x)<5&&Math.abs(q.y-p.y)<.45
 if(m.warning?.left>0&&m.warning.left<.59&&Math.abs(p.x-m.warning.x)<=6)return true
 if(m.clouds.some(c=>c.victim===p&&c.life<.59&&Math.abs(c.tx-p.x)<5&&Math.abs(c.ty-p.y)<.4))return true
 return m.enemies.some(e=>!e.down&&Math.abs(e.y-p.y)<.35&&Math.abs(e.x-p.x)<9&&((p.x-e.x)*e.dir>0||near(e)))
}
function drawTowerDefense(m){
 for(const c of m.clouds){
  const t=1-Math.max(0,c.life/c.span)
  towerPos(c.el,c.x+(c.tx-c.x)*t,c.y+(c.ty-c.y)*t+1.4*t*(1-t))
  c.mark.style.setProperty('--charge',t)
 }
 if(m.warning)m.warning.band.style.setProperty('--charge',range(1-m.warning.left/1.62,0,1))
 const risk=m.players.map(p=>!towerSafe(m,p)&&towerThreat(m,p))
 for(const p of m.players){
  const defend=rescue(m,p)
  p.el.classList.toggle('defending',!!defend)
  if(!p.guardBtn)continue
  const alert=!defend&&p.blockCd<=0&&(risk[p.i]||m.coop&&risk[1-p.i])
  p.guardBtn.classList.toggle('litGuard',alert)
  p.guardBtn.classList.toggle('reloading',p.blockCd>0&&!p.block)
  p.guardBtn.classList.toggle('blocking',!!p.block)
  p.guardBtn.style.setProperty('--fill',Math.round(100*(1-p.blockCd/2.1))+'%')
  if(m.phase==="running"&&alert&&!p.alert&&m.elapsed>1&&m.blurb<1.2){
   towerSay(m.coop&&!risk[p.i]?'相棒に盾を！':m.coop?'いま盾で守ろう！':'いま盾でガード！',.68)
  }
  p.alert=alert
 }
}
function towerGates(m){
 if(m.idx!==1&&m.idx!==3||m.final)return []
 const mirror=m.idx===3
 return [{x:mirror?94:6,y:1},{x:mirror?6:94,y:3}]
}
function gateMarkup(m){
 return m.gates.map((g,i)=>'<button data-do="tPortal" data-gate="'+i+'" aria-label="'+(g.y===1?'４階へワープ':'２階へワープ')+'" style="left:'+g.x+'%;top:'+towerY(g.y)+'%" class="tPortal '+(i?'descending':'')+'">'+tPortalIcon+'</button>').join('')
}
function warpTower(m,p,i){
 const g=m.gates[1-i]
 if(!g||p.lockGate>0)return
 p.lockGate=.34
 stardust(m.gates[i].el,p.id)
 p.x=g.x;p.y=g.y;p.walk=0;p.vy=0;p.jumped=0;p.ground=true
 p.go=null;p.buffer=0;p.exit=0;p.airUsed=false;p.delay=.12
 p.ghost=Math.max(.62,p.ghost)
 stardust(g.el,p.id,true);fx('link')
 towerSay(names[p.id]+'　'+(g.y+1)+'階にワープ！',1.06)
}
function guardGateIndex(m,p){
 return m.gates.findIndex(g=>g.y===p.y&&Math.abs(g.x-p.x)<4.8)
}

// Each human owns a pointer while dragging. Aim at the rendered tile,
// but let the ordinary movement and collection rules complete the action.
function towerDrag(m){
 const board=m.arena
 m.drags=new Map()
 const clear=(pointer)=>{
  const drag=m.drags.get(pointer)
  if(!drag)return
  drag.pin.remove();drag.d?.el.classList.remove('tAim'+drag.p.i)
  m.drags.delete(pointer)
 }
 m.clearAim=()=>{for(const id of m.drags.keys())clear(id)}
 function aim(evt){
  const drag=m.drags.get(evt.pointerId)
  if(!drag||modal||m!==match)return
  const r=board.getBoundingClientRect(),p=drag.p
  const x=evt.clientX-r.x,y=evt.clientY-r.y
  const from=p.el.getBoundingClientRect(),sx=from.x-r.x+from.width*.5,sy=from.y-r.y+from.height*.52
  const dx=x-sx,dy=y-sy
  Object.assign(drag.pin.style,{left:sx+'px',top:sy+'px',width:Math.hypot(dx,dy)+'px',rotate:Math.atan2(dy,dx)+'rad'})
  let nearest=null,dist=Infinity
  for(const d of m.tokens){
   const b=d.el.getBoundingClientRect()
   const v=Math.hypot(evt.clientX-b.x-b.width/2,evt.clientY-b.y-b.height/2)
   if(v<Math.max(28,b.width*.84)&&v<dist){nearest=d;dist=v}
  }
  drag.d?.el.classList.remove('tAim'+p.i)
  nearest?.el.classList.add('tAim'+p.i)
  drag.d=nearest
 }
 board.addEventListener('pointerdown',ev=>{
  if(modal||m!==match||!['ready','running'].includes(m.phase))return
  const avatar=ev.target.closest('.tHero')
  const p=m.players.find(q=>q.el===avatar)
  if(!p||isCPU(p.i)||[...m.drags.values()].some(d=>d.p===p))return
  ev.preventDefault();board.setPointerCapture(ev.pointerId)
  const pin=document.createElement('span')
  pin.className='tPin side'+p.id;board.append(pin)
  m.drags.set(ev.pointerId,{pin,p})
  aim(ev)
 })
 board.addEventListener('pointermove',aim)
 board.addEventListener('pointerup',ev=>{
  const drag=m.drags.get(ev.pointerId)
  if(!drag)return
  aim(ev)
  if(drag.d&&m===match&&!modal)towerAction({do:'tLetter',slot:drag.d.i},drag.p.i)
  clear(ev.pointerId)
 })
 for(const action of ['pointercancel','lostpointercapture'])board.addEventListener(action,ev=>clear(ev.pointerId))
}
function towerTileView(m,d){
 // Only the display and tap target move. Game contact uses the floor position.
 const hiddenBy=m.players.some(p=>Math.abs(p.screenX-d.x)<m.cover&&Math.abs(p.y-d.y)<.59)
 const mob=m.enemies.some(e=>!e.down&&Math.abs(e.x-d.x)<m.cover&&e.y===d.y&&e.grab!==d)
 d.el.classList.toggle('overhead',hiddenBy)
 d.el.classList.toggle('inFront',mob&&!hiddenBy)
 d.el.classList.toggle('aimed',m.players.some(p=>p.go===d))
 d.el.classList.toggle('tFaded',m.elapsed<d.taken&&(!m.players.some(p=>towerNeed(p)===d.c)||m.phase==='celebrate'))
}
function towerFlair(m){
 const width=m.arena.clientWidth||1
 m.cover=50*m.players[0].el.offsetWidth/width+.85
 const arm=m.gates.length>0
 for(const p of m.players){
  const other=m.players[1-p.i]
  const gap=Math.min(6.3,m.cover*.6)
  const together=Math.abs(p.x-other.x)<2*gap&&Math.abs(p.y-other.y)<.4
  const center=range((p.x+other.x)*.5,gap+4,96-gap)
  const left=p.x===other.x?p.i===0:p.x<other.x
  p.screenX=together?center+(left?-gap:gap):p.x
  if(arm)p.el.classList.toggle('atGate',p.ground&&guardGateIndex(m,p)>=0)
  if(towerSafe(m,p)&&p.shield>0)p.el.style.setProperty('--barrier',Math.min(1,p.shield/.7))
 }
}
function towerFinishStats(m){
 const label=m.coop?'合体技 '+m.combos+' 回':playerName(0)+' '+m.score[0]+' － '+m.score[1]+' '+playerName(1)
 return label+'　・　ガード '+m.deflect+' 回　・　'+raceTime(m.seconds)
}
function towerBadges(m){
 const clean=m.history.filter(h=>!h.review).length
 return '<div class="tReport"><span>'+icon('star')+' 自力 '+clean+' / '+m.history.length+'</span><span>'+batPic+' × '+m.kills+'</span><span>'+chestPic+' × '+m.boxes+'</span></div>'
}
