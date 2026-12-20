// 星の階段. The team climbs one row per correct letter. All coordinates are
// in columns and floors. Drawing and the shared sprites never drive a hit.
const stairKeys=()=>(settings.players===1?'← → で移動、↑ でジャンプ':'1P　A・D・W　／　2P　←・→・↑')+
 '<br>上の段をタップして予約。もう一度押すと取消。<br>鈴が真上に来たらジャンプボタンが金色に！'
const stairGuide=i=>'交代で１段ずつジャンプ！ 文字のタップでも遊べるよ。<br>'+
 (i===6?'端の門をタップすると反対側へ！ ':'')+'鈴が正解の上に来たら跳ぼう！'
const laneCenter=k=>12.5+25*k
const ledgeArt=`<svg class="ledge" viewBox="0 0 200 45" preserveAspectRatio="none" aria-hidden="true">
 <path fill="#140e35" stroke="#291648" stroke-width="3" d="M3 7Q5 1 18 2H182Q203 1 197 12L181 21 154 21 141 32 120 26 100 43 80 26 59 32 46 21 19 21Z"/>
 <path fill="var(--rock)" d="M7 9H193L179 18 153 18 140 29 119 22 100 40 81 22 60 29 47 18 20 18Z"/>
 <path fill="#fff" opacity=".28" d="M20 18 7 8H55L46 18ZM100 40 81 20 100 16ZM140 29 120 21 152 16Z"/>
 <path fill="#fff" opacity=".23" d="M55 16 69 26 60 28ZM164 17 183 7H193L180 17Z"/>
 <path fill="var(--trim)" d="M5 7Q4 3 13 3H187Q196 3 195 7L190 12H10Z"/>
 <path d="M12 4H188" stroke="#fffadb" stroke-width="3" stroke-linecap="round"/>
 <path d="M80 15 100 27 120 15M20 16H43L61 24 76 16M124 16L139 24 157 16H180" fill="none" stroke="#ffdb84" stroke-width="2"/>
 <path d="m100 8 10 11-10 11-10-11Z" fill="#ffffc2" stroke="#bd7136" stroke-width="1.6"/><path d="m100 12 6 7-6 7-6-7Z" fill="var(--trim)"/>
</svg>`
function stairRow(n){
 const m=match,now=n===m.progress,last=n===m.letters.length
 const row=document.createElement('div')
 row.className='stairRow'+(now?' current':'')+(last?' summit':'')
 row.floor=n
 if(last){
  row.innerHTML='<div class="summitPrize">'+$('.envelope').outerHTML+'<span>ゴール</span></div>'
 }else if(n<m.letters.length){
  row.innerHTML=Array.from({length:4},(_,k)=>{
   const c=m.boards[n]?.[k]
   const prize=c?'<button class="skyGem" data-do="land" data-floor="'+n+'" data-col="'+k+'" aria-label="'+(n+1)+'段目の '+c+'">'+c+'</button>':''
   return '<div class="island" style="left:'+laneCenter(k)+'%">'+prize+ledgeArt+'</div>'
  }).join('')
 }
 m.cliff.prepend(row)
 return row
}
function startStairs(deck,episode){
 stopVoice();releaseAll()
 match={deck,episode,coop:true,history:[],score:[0,0],used:new Set(),bells:0,players:[]}
 setScene('play');beat=tickMusic=0
 stairRound()
}
function stairRound(){
 const m=match,idx=m.history.length,w=m.deck[idx],letters=capWord(w)
 stopVoice();releaseAll()
 const boards=makeBoards(letters).map((a,i)=>{
  const remove=a.findIndex(ch=>ch!==letters[i])
  return shuffle(a.filter((_,k)=>k!==remove))
 })
 const players=[player(0),player(1)]
 players.forEach((p,i)=>Object.assign(p,{x:i+1,goal:i+1}))
 Object.assign(m,{idx,letters,w,boards,players,progress:0,start:idx%2,phase:'running',
  clock:0,scroll:0,hop:null,prize:null,autoAt:.88,ticket:null,heard:false,wrong:0,failAt:0,slip:null,
  ring:idx%4,ringTime:0,ringDir:1,ringDelay:m.episode===6?.54:.68})
 const gate=m.episode===6
 arcSky(chapters[m.episode].place)
 const label=gate?'光の門':'星の階段'
 $('#playfield').innerHTML=`<div class="stairGame matchBoard ${gate?'withGates':''}">
  <div class="stairHeader"><div><b>${label}</b> <small>第${idx+1}問 / ${m.deck.length}</small></div>
   <div class="stairPrompt">${w.ja}${jp()&&w.ja==='一日'?'（期間）':''}${voiceButton(w)}</div>
   <div class="stairTools"><button class="hint" data-do="stairHint">${icon('bulb')}ヒント</button><button class="round" data-do="pause" aria-label="ひとやすみ">${icon('pause')}</button></div></div>
  <div class="stairAnswer"><span class="turnChip"></span>
   <div id="shared" class="slots" style="--slotScale:${Math.min(1,6.2/letters.length)}"></div>
   <button class="bellTally" data-do="taleGoal" aria-label="金の鈴のお題を確認">${goldBell}<b></b></button></div>
  <div class="cliff">
   <div class="skyDust" aria-hidden="true">${Array.from({length:40},(_,j)=>'<i style="left:'+(j*37%98+1)+'%;top:'+(j*j*13%93+2)+'%;animation-delay:-'+(j*.14)+'s"></i>').join('')}</div>
   <div class="highway"></div>
   ${gate?'<button class="gate leftGate" data-do="gate" data-to="3" aria-label="左の門から右端へ">'+icon('left')+'</button><button class="gate rightGate" data-do="gate" data-to="0" aria-label="右の門から左端へ">'+icon('right')+'</button>':''}
   <span class="roamingBell">${goldBell}</span>
   ${players.map(p=>'<div class="skyRunner side'+p.id+'"><i></i>'+hero(p.id)+'<b>'+(isCPU(p.i)?'CPU':(p.i+1)+'P')+'</b></div>').join('')}
  </div>
  <div class="stairFooter">
   ${players.filter(p=>!isCPU(p.i)).map(p=>'<div class="skyPad side'+p.id+'"><span>'+(p.i+1)+'P</span>'+['left','jump','right'].map((key,k)=>'<button class="padkey" data-do="control" data-id="'+p.i+'" data-key="'+key+'" aria-label="'+(p.i+1)+'P '+['左','ジャンプ','右'][k]+'">'+icon(key)+'<small>'+(p.i?['←','↑','→']:['A','W','D'])[k]+'</small></button>').join('')+'</div>').join('')}
   <div id="stairText" role="status"></div>
  </div></div>`
 m.cliff=$('.cliff')
 m.rows=[stairRow(-1),stairRow(0),stairRow(1),stairRow(2)]
 m.bellEl=$('.roamingBell')
 players.forEach((p,i)=>{
  p.el=$$('.skyRunner')[i];p.spr=p.el.querySelector('.sprite')
  p.jumpButton=$('.skyPad [data-id="'+i+'"][data-key="jump"]')
  p.jumpButton?.insertAdjacentHTML('afterbegin',goldBell)
 })
 stairReady()
 drawStairs()
 if(!jp())pronounce(w)
}
function stairTip(){
 const m=match
 if(m.ticket){
  const {floor,col}=m.ticket
  return '「'+m.boards[floor][col]+'」予約中　もう一度押すと取消'
 }
 if(isCPU(turnIndex()))return m.boards[m.progress+1]?'CPU の番！　上の段で次のジャンプを予約':'CPU がジャンプ！'
 return settings.players===2&&m.boards[m.progress+1]?'交代でジャンプ！　上の段で次を予約':m.episode===6?'端から外へ進むと反対側へワープ！':'文字に鈴が重なったらジャンプ！'
}
function stairNotice(text,duration=1.1){
 $('#stairText').textContent=text
 match.noteUntil=match.clock+duration
}
function clearStairTicket(m){
 if(!m.ticket)return
 const el=m.cliff.querySelector('.planned')
 if(el){
  el.classList.remove('planned')
  el.removeAttribute('aria-pressed')
  delete el.dataset.owner
  el.style.removeProperty('--owner')
 }
 m.ticket=null
}
function cancelStairTicket(m){
 clearStairTicket(m)
 stairNotice('予約を取り消したよ。鈴を待って跳べるよ！',1.5)
}
function stairTarget(floor,col){
 const m=match
 if(scene!=='play'||mode!=='stairs'||modal||m.phase!=='running')return
 if(floor<m.progress||floor>m.progress+1||!m.boards[floor]?.[col])return
 const p=m.players[(m.start+floor)%2]
 if(isCPU(p.i)){
  stairNotice(floor===m.progress?'いまは CPU の番！':'次の段は CPU におまかせ！')
  return
 }
 if(floor===m.progress){
  if(!m.hop)planStair(p,col,true)
  return
 }
 // A second tap cancels the jump only. Keep the chosen column so the
 // player can wait for the bell and launch manually after the handoff.
 if(m.ticket?.floor===floor&&m.ticket.col===col){cancelStairTicket(m);return}
 clearStairTicket(m)
 planStair(p,col,false)
 m.ticket={floor,col}
 const gem=m.rows[2].querySelectorAll('.skyGem')[col]
 gem.classList.add('planned');gem.setAttribute('aria-pressed','true')
 gem.dataset.owner=(p.i+1)+'P';gem.style.setProperty('--owner',colors[p.id])
 stairNotice(names[p.id]+'　「'+m.boards[floor][col]+'」を予約！',.72)
 fx('coin')
}
function stairSignals(m,lead){
 // The timing cue depends only on the bell and the player's own aim.
 // It must look identical over distractors and correct letters.
 const lit=!m.hop&&!m.bellEl.hidden&&m.phase==='running'
 const west=m.ring===3||m.ring>0&&m.ringDir<0
 m.bellEl.classList.toggle('west',west)
 m.bellEl.style.setProperty('--left-time',Math.round(100*(1-m.ringTime/m.ringDelay))+'%')
 for(const p of m.players){
  if(!p.jumpButton)continue
  const queued=m.ticket&&p!==lead
  const state=queued?'cancel':p!==lead?(m.boards[m.progress+1]?'reserve':'wait'):lit&&p.goal===m.ring?'bell':'jump'
  if(p.buttonView===state)continue
  p.buttonView=state
  p.jumpButton.dataset.signal=state
  p.jumpButton.setAttribute('aria-label',(p.i+1)+'P '+(queued?'ジャンプの予約を取り消す':state==='bell'?'ジャンプ、鈴の位置':state==='reserve'?'次のジャンプを予約':state==='wait'?'待機中':'ジャンプ'))
 }
}
function stairPrize(m,h){
 const el=document.createElement('span')
 el.className='stairPrize';el.setAttribute('aria-hidden','true')
 el.innerHTML=goldBell+' ＋1'
 el.style.left=laneCenter(h.k)+'%'
 m.prize?.remove();m.cliff.append(el)
 m.prize=el;m.prizeLeft=.85
}

function stairReady(){
 const m=match,p=m.players[turnIndex()]
 m.rows[1].classList.add('current')
 m.currentTiles=[...m.rows[1].querySelectorAll('.island')]
 for(const gate of $$('.gate'))gate.disabled=isCPU(p.i)
 for(const [j,row] of m.rows.entries())row.inert=j>2||j<1
 $('.turnChip').innerHTML=icon('paw')+' '+playerName(p.i)+'の番'
 $('.turnChip').style.color=colors[p.id]
 m.cliff.style.setProperty('--lead',colors[p.id])
 $('#stairText').textContent=stairTip()
 m.noteUntil=0
 for(const q of m.players)q.el.classList.toggle('leading',q===p)
 for(const pad of $$('.skyPad'))pad.classList.toggle('leading',+pad.firstElementChild.textContent[0]===p.i+1)
 m.autoAt=m.clock+.78
 m.ringTime=0
 stairLight()
}
function stairBells(m){
 const goal=bellGoals[m.episode][1]
 return m.bells>=goal?'× '+m.bells+' ✓':m.bells+' / '+goal
}
function stairLight(){
 const m=match,i=m.progress,p=m.players[turnIndex()]
 fillSlots('#shared',i,p)
 $('.bellTally b').textContent=stairBells(m)
 const show=p.reveal||settings.level===0
 $('.stairTools .hint').disabled=show||isCPU(p.i)||!!m.hop
 m.rows[1].querySelectorAll('.skyGem').forEach(el=>el.classList.toggle('lit',show&&el.textContent===m.letters[i]))
}
function stairHint(){
 const m=match,p=m.players[turnIndex()]
 if(m.phase!=='running'||m.hop||isCPU(p.i)||p.reveal)return
 focusLetter(m,p,m.progress)
 p.reveal=true;p.helped++;fx('hint');stairLight()
}
function stairGate(k){
 const m=match
 if(m.episode!==6||m.hop||m.phase!=='running'||modal)return
 const p=m.players[turnIndex()]
 if(isCPU(p.i))return
 p.goal=3-k
 planStair(p,k,false)
}
function planStair(p,k,fire){
 const m=match
 if(m.episode===6&&Math.abs(k-p.goal)===3){
  const a=p.goal===0?'.leftGate':'.rightGate',b=p.goal===0?'.rightGate':'.leftGate'
  stardust($(a),p.id);stardust($(b),p.id)
  p.x=k;p.warp=m.clock+.33;fx('sprint')
  if(!reduced.matches)p.el.animate([{opacity:0,transform:'translateX('+(k?70:-70)+'%) scale(.35)'},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:215,easing:'ease-out'})
  if(!isCPU(p.i)){$('#stairText').textContent='光の門でワープ！';m.noteUntil=m.clock+.95}
 }
 p.goal=k;p.queued=fire;p.fromTicket=false
 if(fire)p.rang=m.ring===k
}
function stairControl(i,key){
 const m=match,p=m.players[i]
 if(m.phase!=='running'||modal||!p||isCPU(i)||m.hop?.p===p)return
 if(key==='jump'){
  if(allowed(p))planStair(p,p.goal,true)
  else if(m.boards[m.progress+1])stairTarget(m.progress+1,p.goal)
  return
 }
 if(!allowed(p)&&m.ticket)cancelStairTicket(m)
 const k=p.goal+(key==='right'?1:-1)
 planStair(p,m.episode===6?(k+4)%4:range(k,0,3),false);p.step=.245
}
function stairLeap(m,p){
 const k=p.goal,gem=m.rows[1].querySelectorAll('.skyGem')[k]
 const ok=gem.textContent===m.letters[m.progress]
 m.hop={p,k,gem,ok,t:0,relay:p.fromTicket};p.fromTicket=false
 if(m.episode===3&&!reduced.matches){
  const trail=document.createElement('span')
  trail.className='skyPaws';trail.innerHTML=icon('paw')+icon('paw')+icon('paw')
  trail.style.left=laneCenter(k)+'%'
  m.cliff.append(trail)
  trail.animate([{opacity:.15,transform:'translate(-50%,22%)'},{opacity:1,offset:.34},{opacity:0,transform:'translate(-50%,-95%)'}],{duration:640}).onfinish=()=>trail.remove()
 };p.queued=false;p.dir=0
 $('.stairTools .hint').disabled=true
 fx('jump')
}
function landStair(m,h){
 const {p,k,gem,ok}=h
 if(!ok){
  focusLetter(m,p,m.progress,gem.textContent)
  ++p.errors;++m.wrong
  gem.classList.add('cracked');wobble(gem);fx('bad')
  if(m.wrong>=2)p.reveal=true
  $('#stairText').textContent='「'+gem.textContent+'」は違うよ。'+(p.reveal?'光る文字を見てね！':'もう一度！')
  m.noteUntil=m.clock+1.8
  return
 }
 flyLetter(p,gem,$('#shared').children[m.progress],gem.textContent)
 stardust(gem,p.id,p.rang)
 gem.classList.add('caught');m.rows[1].classList.add('roseUp')
 if(p.rang&&!isCPU(p.i)){
  m.bells++;stairPrize(m,h)
  $('.bellTally b').textContent=stairBells(m)
  fx('bell')
  sparkShot(m.bellEl,$('.bellTally'),'#ffdb68')
  $('#stairText').textContent='鈴をキャッチ！'
 }else if(h.relay){
  fx('link');sparkShot(m.players[1-p.i].el,p.el,colors[p.id])
  stairNotice('リレー成功！')
 }else fx('coin',Math.min(6,m.progress))
 m.bellEl.hidden=true
 $('#shared').children[m.progress].textContent=gem.textContent
 $('#shared').children[m.progress].className='slot filled'
}
function settleStair(m,h){
 m.hop=null;m.scroll=0
 if(!h.ok){stairLight();return}
 const ticket=m.ticket
 clearStairTicket(m)
 m.progress++;h.p.reveal=false;m.wrong=0
 m.rows.shift().remove()
 m.rows[0].classList.remove('current')
 m.rows[0].querySelectorAll('.island').forEach(el=>el.classList.remove('ringing','lockedOn'))
 m.rows[0].querySelectorAll('.skyGem').forEach(el=>el.remove())
 if(m.progress===m.letters.length){
  m.phase='celebrate';m.delay=.78;m.score[0]++
  m.msg='頂上に着いたよ！'
  $('#stairText').textContent=m.msg
  const review=!!(m.heard||m.players.some(q=>q.errors||q.helped))
  m.history.push({word:m.w,review,focus:m.slip?.at,wrong:m.slip?.wrong});markStudy(m.w,review,m.slip)
  releaseAll();fx('victory');return
 }
 m.rows.push(stairRow(m.progress+2))
 m.bellEl.hidden=false
 stairReady()
 if(ticket?.floor===m.progress){
  const next=m.players[turnIndex()]
  planStair(next,ticket.col,true);next.fromTicket=true
 }else if(h.relay)stairNotice(h.p.rang?'リレー成功！　鈴もキャッチ！':'リレー成功！',.95)
}

function stepStairs(dt){
 const m=match
 if(m.prize&&(m.prizeLeft-=dt)<=0){m.prize.remove();m.prize=null}
 if(m.phase==='celebrate'){
  m.delay-=dt
  if(m.delay<=0)answer()
  return
 }
 if(m.phase!=='running')return
 m.clock+=dt
 if(m.noteUntil&&m.clock>=m.noteUntil){m.noteUntil=0;$('#stairText').textContent=stairTip()}
 if(!m.hop&&!m.players[turnIndex()].queued){
  m.ringTime+=dt
  if(m.ringTime>=m.ringDelay){
   m.ringTime-=m.ringDelay
   if(m.ring===3)m.ringDir=-1
   else if(m.ring===0)m.ringDir=1
   m.ring+=m.ringDir
  }
 }
 for(const p of m.players){
  if(m.hop?.p===p)continue
  if(isCPU(p.i)&&allowed(p)&&m.clock>=m.autoAt&&!p.queued){
   planStair(p,m.boards[m.progress].indexOf(m.letters[m.progress]),true)
  }
  p.step-=dt
  if(!p.queued&&p.step<=0&&p.x===p.goal&&!(m.ticket&&!allowed(p))){
   const d=heldDir(p.i)
   if(d)stairControl(p.i,d===1?'right':'left')
  }
  p.dir=Math.sign(p.goal-p.x)
  p.x+=p.dir*Math.min(Math.abs(p.goal-p.x),dt*5.65)
  if(p.queued&&p.x===p.goal&&allowed(p)&&!m.hop)stairLeap(m,p)
 }
 const h=m.hop
 if(!h)return
 h.t+=dt
 if(h.t>=.42&&!h.landed){h.landed=true;landStair(m,h)}
 if(h.ok)m.scroll=range((h.t-.43)/.30,0,1)
 if(h.t>=.73)settleStair(m,h)
}
function drawStairs(){
 const m=match,h=m.hop,scroll=m.scroll*m.scroll*(3-2*m.scroll)
 const base=89,step=31
 m.rows.forEach((el,j)=>el.style.top=(base-step*(j-scroll))+'%')
 const lead=m.players[turnIndex()]
 m.bellEl.style.left=laneCenter(m.ring)+'%'
 stairSignals(m,lead)
 m.currentTiles.forEach((el,k)=>{
  el.classList.toggle('lockedOn',k===lead.goal)
  el.classList.toggle('ringing',!m.bellEl.hidden&&m.ring===k)
 })
 for(const p of m.players){
  const active=h?.p===p,same=Math.abs(m.players[0].x-m.players[1].x)<.48
  let air=0,lift=0,action=p.dir?'run':p.warp>m.clock?'smile':m.ticket&&p!==lead?'place':'idle'
  if(m.phase==='celebrate'){action='wave'}
  else if(active){
   const t=Math.min(1,h.t/.42)
   lift=step*(t+1.96*t*(1-t)-scroll)
   if(h.ok||!h.landed)air=.43*(1-t)
   if(h.landed){
    action=h.ok?'smile':'surprise'
    if(!h.ok)lift=step*(1-((h.t-.42)/.31)**2)
   }
  }else if(scroll){
   lift=4*scroll*(1-scroll)*8
   air=.43*(1-scroll)
  }
  p.el.style.left=(laneCenter(p.x)+(same?(p.i?1:-1)*4.8:0))+'%'
  p.el.style.top=(base-lift)+'%'
  p.el.classList.toggle('striding',!!p.dir&&!air)
  pose(p.spr,air,p.dir<0?1:p.dir>0?3:0,action)
 }
}
