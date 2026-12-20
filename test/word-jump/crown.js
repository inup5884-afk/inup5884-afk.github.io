// Final encounter. This SVG is decorative. The lightning band's logical x
// coordinate and the game clock are the sole inputs to its hit test.
const kingArt=`<svg class="kingArt" viewBox="0 0 338 221" aria-hidden="true">
<defs>
 <linearGradient id="royalPuff" x2="0" y2="1">
  <stop stop-color="#ebbbff"/><stop offset=".21" stop-color="#a783f9"/><stop offset=".6" stop-color="#6c47c7"/><stop offset="1" stop-color="#352568"/>
 </linearGradient>
 <linearGradient id="royalGold" x2=".2" y2="1">
  <stop stop-color="#fffaba"/><stop offset=".46" stop-color="#ffce41"/><stop offset="1" stop-color="#e07a1a"/>
 </linearGradient>
 <linearGradient id="royalMask" x2="0" y2="1">
  <stop stop-color="#352057"/><stop offset="1" stop-color="#622886"/>
 </linearGradient>
 <g id="boltEar" stroke-linejoin="round" stroke-linecap="round">
  <path d="M77 92 18 42 32 88 6 78 44 131 80 133" fill="url(#royalGold)" stroke="#311348" stroke-width="7"/>
  <path d="m67 91-40-37 11 42-19-7 25 34" fill="none" stroke="#fffcba" stroke-width="5"/>
  <path d="M105 95C65 51 24 88 44 117 10 111 7 159 39 161 54 189 94 179 96 149Z" fill="url(#royalPuff)" stroke="#321951" stroke-width="6"/>
  <path d="M60 103c1-16 24-13 25 2 1 26-30 28-33 12M31 146c-5-16 18-20 23-10" fill="none" stroke="#efd7ff" stroke-width="5"/>
  <path d="m55 151-21 42 19-6-2 21 41-47" fill="url(#royalGold)" stroke="#371455" stroke-width="6"/>
 </g>
 <g id="whisker">
  <path d="M170 148c-18-36-52 13-82-10 8 25 41 41 81 16Z" fill="url(#royalGold)" stroke="#36154c" stroke-width="6"/>
  <path d="M100 149q10 9 38 0l13-4" fill="none" stroke="#fff3a4" stroke-width="4"/>
 </g>
</defs>
<g stroke-linejoin="round" stroke-linecap="round">
 <g class="royalWings"><use href="#boltEar"/><use href="#boltEar" transform="translate(338 0) scale(-1 1)"/></g>
 <path d="M95 174C51 165 48 121 78 106 61 64 105 47 127 65 145 34 190 36 207 64 242 41 277 75 261 107 289 124 288 164 245 175 242 205 200 213 184 199 167 223 133 210 126 195 105 199 94 186 95 174Z" fill="url(#royalPuff)" stroke="#311749" stroke-width="7"/>
 <path d="M83 95c-4-18 18-34 34-22m108-3c16-5 30 12 26 23M80 144q-7-11 1-21" fill="none" stroke="#ffdcff" stroke-width="6"/>
 <path d="M96 111c22-38 123-39 146 1 20 38-19 71-73 70s-95-39-73-71" fill="url(#royalMask)"/>
 <g class="kingEyes" fill="#fff799" stroke="#2b1041" stroke-width="5">
  <path d="M105 91q29 8 55 29c-23 28-54 6-55-29ZM233 91q-29 8-55 29c23 28 54 6 55-29Z"/>
  <path d="M138 112v7m62-7v7" stroke="#a01b64" stroke-width="10"/>
  <path d="M102 89q23 1 55 24m79-24q-23 1-55 24" fill="none" stroke="#fba455" stroke-width="7"/>
 </g>
 <path d="M132 154q32 64 73 0" fill="#311339" stroke="#35123e" stroke-width="7"/>
 <path d="M151 174q19-14 34 1-15 11-34-1" fill="#ff618a"/>
 <path d="m143 155 10 13 6-15m36 2-10 13-6-15" fill="white"/>
 <use href="#whisker"/><use href="#whisker" transform="translate(338 0) scale(-1 1)"/>
 <ellipse cx="169" cy="140" rx="16" ry="11" fill="#fc6392" stroke="#3c184a" stroke-width="5"/>
 <ellipse cx="164" cy="137" rx="6" ry="3" fill="#ffdaeb"/>
 <g class="kingCrown" stroke="#492049" stroke-width="6">
  <path d="M124 76 108 23 146 44 169 9 192 44 230 23 214 76Z" fill="url(#royalGold)"/>
  <path d="m119 34 27 17 23-34 22 34 28-17" fill="none" stroke="#fff7ad" stroke-width="6"/>
  <path d="M125 62q44-9 88 0l-2 17q-42-8-84 0Z" fill="#ffcb48"/>
  <path d="M169 43l17 20-17 21-17-21Z" fill="#ff427d" stroke="#782646" stroke-width="4"/>
  <path d="m161 62 8-11 3 7-9 7Z" fill="#ffcff2" stroke="none"/>
  <g fill="#fff497" stroke-width="4"><circle cx="108" cy="23" r="7"/><circle cx="230" cy="23" r="7"/><circle cx="169" cy="10" r="8"/></g>
 </g>
</g></svg>`

function summonKing(){
 const m=match
 if(m.king)return
 retireCloud(m.cloud)
 m.arena.classList.add('royalCourt')
 m.arena.insertAdjacentHTML('afterbegin',`<div class="thunderLane" hidden>
  <div class="warningFill"></div><span>!</span>
  <svg viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden="true"><path d="M60-12 27 149 57 136 24 291 44 283 25 370 55 352 42 520 77 320 47 341 74 218 49 235 81 86 56 101 76-12Z"/></svg>
 </div><div class="stormKing">${kingArt}</div>`)
 m.king={el:$('.stormKing'),band:$('.thunderLane'),phase:'arrive',left:.95,turn:0,parries:0}
 m.arena.closest('.catchRoom').classList.add('finalRound')
 $('.arcHead b').textContent='カミナリ大王'
 $('.callout small').textContent=isCPU(1)?'移動は矢印キー・WASD　ダッシュはスペース':'ダッシュ　1P はスペース　／　2P は Enter'
 m.players.forEach(p=>p.cool=0)
 capNote(m.episode===9?'あと１語で大王に手紙が届くよ！':m.coop?'あと１語で大王を倒そう！':'先に５語そろえた方が大王を倒せるよ！',true)
 fx('royal')
}
function sparkShot(from,to,color){
 if(reduced.matches||!from||!to)return
 const rect=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}
 const [x,y]=rect(from),[tx,ty]=rect(to)
 const dx=tx-x,dy=ty-y
 const star=document.createElement('i')
 star.className='rallyStar';star.innerHTML=icon('star')
 Object.assign(star.style,{left:x+'px',top:y+'px',color})
 $('#playfield').append(star)
 const at=(t,h,s)=>'translate(-50%,-50%) translate('+t*dx+'px,'+(t*dy-h)+'px) rotate('+t*225+'deg) scale('+s+')'
 star.animate([{transform:at(0,0,.42)},{transform:at(.48,Math.min(64,y*.25),1.3),offset:.48},{transform:at(1,0,.3)}],{duration:350,easing:'ease-in-out'}).onfinish=()=>star.remove()
}
function warnBolt(m,b){
 const turn=b.turn++
 const target=m.coop||m.score[0]===m.score[1]?turn%2:Number(m.score[1]>m.score[0])
 b.x=range(m.players[target].x,9,91)
 b.phase='charge';b.left=b.duration=[1.65,1.48,1.34][settings.level]
 b.band.style.left=b.x+'%'
 b.band.className='thunderLane'
 b.band.hidden=false
 b.el.classList.add('casting')
 capNote('赤い帯をよけるか、ダッシュで反撃！',true)
 fx('warn')
}
function counterBolt(m,b,p){
 b.phase='recoil';b.left=1.42;b.parries++
 updateBell(m)
 b.band.hidden=true;b.el.classList.remove('casting');b.el.classList.add('hitBack')
 sparkShot(p.el,b.el,'#ffe87d')
 fx('smash')
 p.cool=0
 capNote(names[p.id]+'　雷をはね返した！'+(p.power.time?'':'　パワー ＋2'),true)
 if(p.power.time)p.power.time=Math.min(5,p.power.time+1)
 else powerUp(p,2)
}
function inThunderLane(p,b){return Math.abs(p.x-b.x)<=8}
function kingStep(dt){
 const m=match,b=m.king
 b.left-=dt
 if(b.phase==='charge'){
  const across=p=>inThunderLane(p,b)
  const counter=m.players.find(p=>p.burst>0&&across(p))
  if(counter){counterBolt(m,b,counter);return}
  if(b.left>0)return
  b.el.classList.remove('casting')
  b.band.classList.add('struck')
  b.phase='strike';b.left=.28
  fx('thunder')
  for(const p of m.players){
   if(!across(p)||p.shield)continue
   if(p.power.time){floatPrize(p,'ガード！');continue}
   p.stun=.48;p.shield=1;p.go=null
   floatPrize(p,'びりっ！',true);wobble(p.el)
  }
 }else if(b.left<=0){
  if(b.phase==='strike'){
   b.band.hidden=true;b.left=1.32;b.phase='rest'
  }else{
   b.el.classList.remove('hitBack')
   warnBolt(m,b)
  }
 }
}
function renderKing(b){
 if(b.phase==='charge')b.band.style.setProperty('--charge',1-Math.max(0,b.left)/b.duration)
 if(b.phase==='defeat'&&!b.burst&&match.wait<match.burstAt){
  b.burst=true;stardust(b.el,0,true);b.el.classList.add('banished')
  fx('victory')
 }
}
function lastStrike(m,p){
 const b=m.king
 if(!b)return
 b.phase='defeat';b.el.classList.remove('casting','hitBack')
 b.band.hidden=true
 for(const a of (m.coop||m.draw?m.players:[p]))sparkShot(a.el,b.el,colors[a.id])
 capNote(m.episode===9?'雷がやんだ！　大王に手紙が届いたよ！':m.draw?'同時ゴール！　ふたりで大王を撃退！':m.coop?'ふたりで大王を撃退！':names[p.id]+' が大王を撃退！',true)
}
function chargeLetter(m,p){
 const link=m.coop&&m.owners.length>0&&m.owners.at(-1)!==p.i&&m.elapsed-m.previousHit<=3
 m.previousHit=m.elapsed
 if(link){
  const partner=m.players[1-p.i]
  m.relays++
  sparkShot(partner.el,p.el,colors[partner.id])
  for(const q of m.players)q.cool=0
  if(p.power.time)floatPrize(p,'リレー！')
  fx('link')
 }
 powerUp(p,link?2:1)
 if(m.king&&!m.words.some(w=>capWord(w)===m.prefix[m.coop?0:p.i]))sparkShot(p.el,m.king.el,colors[p.id])
 return link
}

// A player who has already started a contested word can still finish it.
// Once their prefix changes, that card goes back to the common pool.
function mayCollect(m,slot,side){
 return m.reserved[slot]==null||m.reserved[slot]===side
}
function releaseCards(m,side){
 for(let k=0;k<m.words.length;k++){
  if(m.reserved[k]!==side)continue
  if(!m.prefix[side]||!capWord(m.words[k]).startsWith(m.prefix[side])){
   m.reserved[k]=null
   replaceQuest(k)
  }
 }
}
function settleWord(m,k,i){
 const other=1-i
 const elsewhere=m.words.some((w,j)=>j!==k&&mayCollect(m,j,other)&&capWord(w).startsWith(m.prefix[other]))
 if(!m.coop&&!elsewhere&&m.reserved[k]==null&&m.prefix[other]&&capWord(m.words[k]).startsWith(m.prefix[other])){
  m.reserved[k]=other
 }else{
  m.reserved[k]=null
  replaceQuest(k)
 }
 releaseCards(m,i)
}
function heldMark(m,k){
 const side=m.reserved[k]
 if(side==null)return ''
 const tag=isCPU(side)?'CPU':(side+1)+'P'
 return '<b class="keepTag">'+tag+'</b>'
}
