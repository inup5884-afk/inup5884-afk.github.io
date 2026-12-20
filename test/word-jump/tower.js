// ことばタワー. x is in hundredths of a floor, y in storeys above the ground.
// World simulation uses a fixed clock. Visible character poses have no hit boxes.
const towerArenas=['arena5','moonHall','frostLibrary','arena3','arena4']
const towerRole=i=>isCPU(i)?'CPU':(i+1)+'P'
const towerAbility=id=>id?'空中ダッシュ':'二段ジャンプ'
const towerControls=()=>settings.players===1?'← → で走る　↑ ジャンプ　↓ 降りる　F で盾<br>文字をタップしても遊べるよ。'+(settings.towerPair?' 協力は Q で相棒にパス！':''):'1P　移動 A・D・W・S　盾 F<br>2P　移動 矢印キー　盾 スラッシュ<br>自分のキャラから文字までドラッグ。協力では次の文字の上で待つと、相棒に続いて取れるよ。'
const towerRules=()=>'<p><strong>相棒にパス</strong>１人で協力するとき、１文字取ると相棒のボタンが光るよ。タップか Q で次の１文字をまかせて、その次へ先回り！ 自分で取りたいときは移動を続けよう。</p><p><strong>流星コンボ</strong>ジャンプ中に正しい文字を通ると空中キャッチ。空中キャッチを１回以上入れて、次の文字まで3.5秒以内で３文字つなぐと、翼が生えて速く走れるよ。協力はふたりでつなごう！</p><p><strong>星の盾</strong>盾が光ったらボタンを押そう！ キーは１人目が F、２人目が ／。それぞれの側の Shift でも出せるよ。盾は少しの間だけ有効で、次に使えるまで約２秒。</p><p>協力では別の階の相棒も守れるよ。相棒が正しい文字へ向かっている間に、その次の文字をドラッグで予約できるよ。対戦では雲を一度だけ打ち返せるよ。最後の雷も盾で反撃しよう！</p><p>第２問と第４問には２階と４階をつなぐ光の門があるよ。門の前でジャンプするか、門をタップしよう。</p><p>空中でジャンプボタンが光ったらもう１回！ 金色の「二段」でソルはさらに上へ。水色の「ダッシュ」でセレナは矢印の方向へ進むよ。 ピンクのバネから跳ぶと２階分上がれるよ。</p><p>コウモリが運ぶ文字は追いかけて取ろう。氷の精が残す氷の上は足が遅くなるよ。敵は上から踏んで倒せるよ。</p><p><strong>宝箱のバリア</strong>協力は２階の肉球を踏んで３階の宝箱を開けよう。５秒間ふたりを守るよ。肉球と宝箱を分担して、肉球を踏んでから２秒以内に相棒が開けると７秒に！ ２人のときは自分のキャラから肉球や宝箱へドラッグ。宝箱で先に待ってもいいよ。対戦は先着、同着なら両方に５秒！</p><p>ふたりで３文字連続正解すると「ツインスター」が発動！ 対戦では１文字取ると相手に雲を送れるよ。</p>'
function towerSetup(keep){
 towerArtLoad()
 const s=settings,scroll=$('#panel').scrollTop
 if(!keep)setScene('setup')
 $('#panel').innerHTML=`<section class="card menu choices towerMenu">${backButton}
 <h2>${keepPic}ことばタワー</h2>
 <div class="sub">塔を駆けのぼって、文字を順番に集めよう！</div>
 <div class="duet">${[0,1].map(id=>'<button class="person" data-do="pick" data-key="first" data-value="'+id+'" aria-pressed="'+(id===s.first)+'">'+hero(id)+'<span>'+towerRole(+(id!==s.first))+' '+names[id]+'</span><small>'+towerAbility(id)+'</small></button>').join('')}
 <div class="duetControls"><div class="pick">${pill('players',1,'ひとり＋CPU')+pill('players',2,'ふたり')}</div>
 <div class="pick">${pill('towerPair',1,'協力')+pill('towerPair',0,'対戦')}</div></div></div>
 <div class="gradeRow"><b>${subjectName()}のレベル</b><div class="pick grades">${grades.map((t,i)=>pill('grade',i,t)).join('')}</div></div>
 <h3>テーマ</h3><div class="pick groups">${themes[s.subject][s.grade].map((t,i)=>pill('group',i,t)).join('')+pill('group',6,'おまかせ')}</div>
 <h3>ヒントの量</h3><div class="pick">${levels.map((t,i)=>pill('level',i,t)).join('')}</div>
 <div class="rulebook">${s.towerPair?'ふたりで３文字連続正解すると合体技が発動！':'先に完成した人に星１つ。同着なら両方に星！'}<br>空中でもう一度ジャンプで特技！ 盾が光ったらガード！</div>
 ${rushChoices()}
 <div class="postNav">${postButton()}<button class="lineBtn" data-do="towerGuide">操作としかけ</button></div><div class="keyNote">${towerControls()}</div></section>`
 drawPortraits()
 if(keep)$('#panel').scrollTop=scroll
}
function startTower(deck,rush=false,bossPick=null){
 towerArtLoad()
 stopVoice();releaseAll()
 match={deck,rush,bossPick,airCount:0,bestRun:0,history:[],score:[0,0],players:[],coop:!!settings.towerPair,used:new Set(),twin:0,chain:[],combos:0,deflect:0,kills:0,boxes:0,seconds:0}
 setScene('play');beat=tickMusic=0
 towerRound()
}
function towerPilot(i){
 return {i,id:i?1-settings.first:settings.first,x:i?65:35,y:0,vy:0,face:i?-1:1,ground:true,airUsed:false,done:0,go:null,brain:.85,
  block:0,blockCd:0,lockGate:0,ghost:0,stun:0,dash:0,delay:0,errors:0,walk:0,shield:0,poseUntil:0,buffer:0,followJump:false,queuedFromGround:false,exit:0,heldTime:0,collect:0}
}
const towerY=y=>95-23*(y>3?3+Math.min(.32,(y-3)*.35):y)
const towerPos=(el,x,y)=>{el.style.left=x+'%';el.style.top=towerY(y)+'%'}
const towerSide=p=>match.coop?0:p.i
const towerAt=p=>match.coop?match.progress:p.done
const towerNeed=p=>match.letters[towerAt(p)]
function towerPad(p){
 return '<div class="towerPad side'+p.id+'"><b>'+towerRole(p.i)+'</b>'+['left','right','down','jump'].map((key,j)=>
 '<button class="padkey" data-do="control" data-id="'+p.i+'" data-key="'+key+'" aria-label="'+towerRole(p.i)+' '+['左','右','降りる','ジャンプ'][j]+'">'+icon(['left','right','jump','jump'][j])+'<small>'+(p.i?['←','→','↓','↑']:['A','D','S','W'])[j]+'</small></button>').join('')+guardButton(p)+'</div>'
}
function towerSkillKey(p){
 const el=$('.towerPad [data-key=jump][data-id="'+p.i+'"]')
 if(!el)return
 p.jumpButton=el
 const glyph=p.id
  ?'<path d="M2 5h14L12 1h7l8 7-8 7h-7l4-4H5l3-3H2zm0 6h3l-3 3z"/>'
  :'<path d="M3 8 14 0l11 8h-7l-4-3-4 3zm0 8 11-8 11 8h-7l-4-3-4 3z"/>'
 el.insertAdjacentHTML('afterbegin','<span class="skillKey" aria-hidden="true"><svg viewBox="0 0 28 16" fill="currentColor">'+glyph+'</svg><span>'+(p.id?'ダッシュ':'二段')+'</span></span>')
}
function drawTowerSkill(m,p){
 const el=p.jumpButton
 if(!el)return
 const live=m.phase==='running'
 const cue=!live?'jump':p.stun?'stun':p.ground?(!p.lockGate&&guardGateIndex(m,p)>=0?'gate':'jump'):
  p.airUsed?'spent':!p.id?'lift':p.face<0?'dashLeft':'dashRight'
 if(p.cue===cue)return
 p.cue=cue
 el.dataset.cue=cue
 const label={jump:'ジャンプ',gate:'光の門でワープ',stun:'ジャンプ、ひるみ中',spent:'ジャンプ、着地待ち',
  lift:'二段ジャンプ',dashLeft:'左へ空中ダッシュ',dashRight:'右へ空中ダッシュ'}
 el.setAttribute('aria-label',towerRole(p.i)+' '+label[cue])
}
function towerRound(){
 stopVoice();releaseAll()
 // A single challenge uses the selected arena but only one word and one result.
 const m=match,idx=m.history.length,stage=m.bossPick??idx,w=m.deck[idx],letters=capWord(w)
 Object.assign(m,{idx,stage,w,letters,players:[towerPilot(0),towerPilot(1)],progress:0,elapsed:0,accum:0,phase:'ready',wait:1.12,
  tokens:[],usedHint:false,assisted:false,heard:false,blurb:0,switched:!m.coop,opened:false,switchers:[],bonusUntil:0,waitingBox:false,helper:false,ice:[],clouds:[],log:[],
  enemies:[{kind:'bat',x:48,y:stage%2?2:1,dir:-1,speed:12,down:0,grab:null,until:0,seek:1.5},
   {kind:'frost',x:75,y:stage%2?1:2,dir:-1,speed:9,down:0,spread:1.2}],
  final:idx===m.deck.length-1&&m.deck.length>=5,boltDelay:3,warning:null})
 m.gates=towerGates(m)
 m.level=towerLevels[stage%5]
 bossSetup(m)
 if(stage===2){m.enemies[1].speed=13;m.enemies[1].spread=.55}
 arcSky(m.rush?m.boss.arena:towerArenas[idx%5])
 const turns=m.players.map((p,i)=>'<div class="tStat side'+p.id+'"><div><b>'+towerRole(i)+' '+names[p.id]+'</b><small>'+towerAbility(p.id)+'</small><strong>'+icon('star')+' '+m.score[towerSide(p)]+'</strong></div>'+(m.coop?'':'<div id="tSlots'+i+'" class="slots"></div>')+'</div>')
 $('#playfield').innerHTML=`<div class="matchBoard towerGame ${m.coop?'tLink':'tDuel'} ${settings.players===1?'tSolo':'tDuo'}" style="--slotScale:${Math.min(1,7/letters.length)}">
 <div class="towerHeader"><div class="tCounter">${keepPic}<div><b>${m.level[0]}</b>${m.bossPick!=null?rushTarget(m):'<small>'+(m.coop?'協力':'対戦')+'　'+(idx+1)+' / '+m.deck.length+'</small>'}</div></div>
 <div class="tPrompt${w.ja.length>7?' lengthy':''}">${w.ja}${jp()&&w.ja==='一日'?'（期間）':''}${voiceButton(w)}</div>
 <div class="tTools"><button class="hint" data-do="towerHint" aria-label="次の文字を光らせる">${icon('bulb')}<span>ヒント</span></button><button class="round" data-do="pause" aria-label="ひとやすみ">${icon('pause')}</button></div></div>
 <div class="towerStatus">${turns[0]}${m.coop?'<div class="tShared"><div class="slots" id="tSlots0"></div><div class="tPower"></div></div>':''}${turns[1]}</div>
 <div class="towerField towerMap${m.rush?[1,3,4][stage]:idx}${m.boss?' withBoss':''}">
 ${gateMarkup(m)}
 ${[0,1,2,3].map(j=>'<div class="tDeck d'+j+'" style="top:'+towerY(j)+'%"><i></i><span>'+ (j+1)+'F</span><i></i></div>').join('')}
 ${[0,1,2].map(j=>'<button class="tStairs" style="top:'+towerY(j+1)+'%;left:'+(j===1?62:38)+'%" data-do="tSteps" data-rung="'+j+'" aria-label="'+(j+2)+'階への階段"></button>').join('')}
 ${[7,93].map(x=>'<button class="tSpring" data-do="tSpring" data-x="'+x+'" style="left:'+x+'%" aria-label="トランポリン">'+springPic+'</button>').join('')}
 ${m.coop?'<button data-do="tSwitch" class="tSwitch" aria-label="宝箱のスイッチ">'+icon('paw')+'</button><span class="tBridge"></span>':''}
 <button class="tBox" data-do="tBox" aria-label="宝箱">${chestPic}<span class="tBoxBonus" aria-hidden="true"></span></button>
 ${towerBossMarkup(m)}
 <div class="tMob bat">${batPic}</div><div class="tMob frost">${frostPic}</div>
 ${m.players.map(p=>'<div class="tHero side'+p.id+'"><i></i>'+hero(p.id)+'<canvas hidden class="tPowerPose" width="240" height="240"></canvas><b>'+(m.royal?rushCrown:'')+'<span>'+towerRole(p.i)+'</span></b></div>').join('')}
 <div class="tReady"><small>${m.bossPick!=null?'１戦チャレンジ':'第'+(idx+1)+(m.rush?'戦':'問')}</small> ${m.rush?m.boss.name:m.level[0]}</div></div>
 <div class="towerFoot">${towerPad(m.players[0])}<div class="tMemo" role="status"></div>${isCPU(1)?'':towerPad(m.players[1])}</div></div>`
 m.arena=$('.towerField');m.box=$('.tBox');m.bar=$('.tPower');m.memo=$('.tMemo')
 m.players.forEach((p,i)=>{p.el=$$('.tHero')[i];p.powerEl=p.el.querySelector('canvas');p.spr=p.el.querySelector('.sprite');p.stat=$$('.tStat')[i];p.guardBtn=$('.towerPad [data-key=guard][data-id="'+i+'"]');towerSkillKey(p)})
 m.gates.forEach((g,i)=>g.el=$$('.tPortal')[i])
 bossAttach(m);towerDrag(m);windStart(m);towerPartner(m)
 m.enemies.forEach(e=>e.el=$('.tMob.'+e.kind))
 towerDeal(m);towerHud(m);drawTower()
 if(!jp())pronounce(w)
}
// １人協力のパス。自分で取った後の１文字だけ、相棒に先行してもらう。
function towerPartner(m){
 m.pass=null;m.passButton=null
 if(!m.coop||!isCPU(1))return
 const cpu=m.players[1],slot=cpu.stat
 slot.classList.add('tPassSlot')
 slot.insertAdjacentHTML('beforeend','<button class="tPass" data-do="tPass" aria-keyshortcuts="Q" disabled><span>CPU '+names[cpu.id]+'</span><em></em><kbd>Q</kbd></button>')
 m.passButton=slot.querySelector('.tPass')
}
function towerPassStatus(m){
 const b=m.passButton
 if(!b)return
 const available=m.helper&&!m.pass&&m.progress<m.letters.length
 b.disabled=!available
 b.classList.toggle('tSent',!!m.pass)
 b.querySelector('em').textContent=m.pass?'移動中':available?'パス！':'１字でパス'
 b.setAttribute('aria-label',names[m.players[1].id]+(m.pass?'が移動中':available?'に次の１文字をパス':'にパスするには１文字取ろう'))
}
function towerPass(){
 const m=match
 if(mode!=='tower'||modal||m.phase!=='running'||!m.passButton||m.passButton.disabled)return
 const [lead,cpu]=m.players,d=m.tokens.find(t=>t.c===towerNeed(cpu))
 if(!d)return
 m.pass=d
 cpu.go=d;cpu.valid=true;cpu.brain=0
 if(lead.go===d&&m.letters[m.progress+1]!==d.c)lead.go=null
 towerHud(m)
 if(!reduced.matches)sparkShot(lead.el,cpu.el,colors[lead.id])
 fx('link')
 const more=m.progress+1<m.letters.length
 towerSay(names[cpu.id]+'にパス！'+(more?'　その次に先回り！':''),1.12)
}
function towerTeamTip(m){
 if(!m.coop||m.twin||m.chain.length<2)return ''
 if(m.chain[0]!==m.chain[1])return 'あと１文字でツインスター！'
 if(m.passButton&&m.helper&&!m.pass)return 'パスでツインスターをねらおう！'
 return names[1-m.chain[0]]+'が取ればツインスター！'
}
function towerSay(s,sec=2){
 const m=match
 m.blurb=sec;m.memo.textContent=s
}
function towerTip(m){
 if(m.twin>0)return 'ツインスター！　ふたりとも無敵！'
 if(m.gates.length&&m.players.some(p=>!isCPU(p.i)&&p.ground&&guardGateIndex(m,p)>=0))return '門の前でジャンプしてワープ！'
 if((m.idx||m.rush)&&m.elapsed<4)return m.level[1]
 if(m.waitingBox)return '宝箱で待機中！ ２階の肉球を踏もう！'
 const team=towerTeamTip(m)
 if(team)return team
 if(m.pass)return '相棒におまかせ！'
 if(m.passButton&&m.helper)return '自分で取るか、相棒にパス！'
 if(m.coop&&!isCPU(1)&&!settings.level&&m.players.some(p=>p.parked&&!p.walk))return '相棒が次の文字で待ってるよ！'
 if(!m.idx&&!m.rush&&m.elapsed<6.8)return '空中キャッチを入れて３文字つなごう！'
 if(!m.opened&&m.switched)return '３階の宝箱で無敵になろう！'
 if(m.coop&&!m.switched&&m.elapsed>8)return isCPU(1)?'２階の肉球スイッチで宝箱を開けよう！':'肉球と宝箱へ２人でドラッグ！'
 return isCPU(1)?'文字をタップ！　空中でもう一度 ↑ で特技':'ジャンプ２回で特技！　↓ で下の階へ'
}
function towerDeal(m){
 const pool=shuffle([...new Set(m.letters)])
 const chars=[...new Set([m.letters[0],...pool,...shuffle([...(jp()?kana:abc)])])].slice(0,8)
 // The first target is never on the starting floor.
 const seats=shuffle([[22,0],[78,0],[m.stage===1?23:16,1],[72,1],[26,2],[84,2],[m.stage===3?23:14,3],[71,3]])
 const lead=seats.findIndex(a=>a[1]===1)
 ;[seats[0],seats[lead]]=[seats[lead],seats[0]]
 m.tokens=chars.map((c,i)=>{
  const [x,y]=seats[i]
  const el=document.createElement('button')
  el.className='tCoin coin'+(i%4);el.dataset.do='tLetter';el.dataset.slot=i
  el.append(document.createElement('span'));el.firstChild.textContent=c;m.arena.append(el)
  return {x,y,c,home:x,el,i}
 })
}
function towerGuideOn(m,p){
 return m.coop?m.usedHint:!isCPU(p.i)&&p.hintAt===p.done
}
function towerHud(m){
 towerPassStatus(m)
 const guided=m.players.map(p=>towerGuideOn(m,p))
 if(!m.coop)m.usedHint=guided.some(Boolean)
 const needs=m.players.map(towerNeed)
 if(m.pass&&m.progress+1<m.letters.length)needs.push(m.letters[m.progress+1])
 // Only recycle a decoy. Existing goals and both sides of a race stay valid.
 for(const c of needs){
  if(!c||m.tokens.some(d=>d.c===c))continue
  const d=m.tokens.find(d=>!needs.includes(d.c)&&!m.players.some(p=>p.go===d)&&m.enemies[0].grab!==d)
  d.c=c;d.el.firstChild.textContent=c
 }
 for(const d of m.tokens){
  const a=(!settings.level||guided[0])&&needs[0]===d.c
  const b=(!settings.level||guided[1])&&needs[1]===d.c&&!m.coop&&!isCPU(1)
  d.el.classList.toggle('tWanted',a||b)
  d.el.style.setProperty('--shine',m.coop||a&&b?'#ffe279':colors[m.players[a?0:1].id])
 }
 for(const p of m.players){
  if(m.coop&&p.i)continue
  const at=towerAt(p)
  $('#tSlots'+p.i).innerHTML=[...m.letters].map((c,k)=>{
   const known=k<at||!settings.level||settings.level===1&&!k||guided[p.i]&&k===at
   const owner=m.coop?m.log[k]??p.id:p.id
   return '<span class="slot '+(k<at?'filled':k===at?'now':'')+'" style="--tone:'+colors[owner]+'">'+(known?c:'')+'</span>'
  }).join('')
 }
 $('.tTools .hint').disabled=!settings.level||m.players.every(p=>isCPU(p.i)||guided[p.i])
 m.box.classList.toggle('openPath',m.switched)
 if(!m.opened)m.box.setAttribute('aria-label',m.switched?'３階の宝箱、５秒バリア':'３階の宝箱、まず２階の肉球スイッチへ')
 if(m.coop){
  $('.tSwitch').classList.toggle('on',m.switched)
  $('.tSwitch').setAttribute('aria-pressed',String(m.switched))
  $('.tBridge').classList.toggle('on',m.switched)
  m.bar.innerHTML=m.twin>0?'<b>ツインスター</b><span></span>':'合体 '+[0,1,2].map(j=>'<i style="color:'+(m.chain[j]!=null?colors[m.chain[j]]:'#796491')+'">'+icon('star')+'</i>').join('')
 }
}

function towerAction(d,i=0){
 const m=match,p=m.players[i]
 if(!['ready','running'].includes(m.phase))return
 if(d.do==='towerHint'){
  m.slip??={at:towerAt(p)}
  if(m.coop)m.usedHint=true
  else for(const q of m.players)if(!isCPU(q.i))q.hintAt=q.done
  m.assisted=true;fx('hint');towerHud(m);return
 }
 let goal
 if(d.do==='tLetter')goal=m.tokens[+d.slot]
 if(d.do==='tBox'&&!m.opened){
  // Drag to the chest to wait for a partner. A plain tap also visits the switch.
  if(m.switched||d.drag){
   goal={x:50,y:2,chest:true}
   if(!m.switched){
    // Land beside the switch on the way up, so the partner can press it.
    if(p.y<1||!p.ground&&p.launch===0)goal.approach=p.x<=50?40:60
    towerSay(towerRole(1-i)+' は２階の肉球へ！',1.5)
   }
  }else{
   goal={x:50,y:1,viaSwitch:!isCPU(1)}
   towerSay(isCPU(1)?'肉球を踏もう！ 宝箱は相棒におまかせ':'まず肉球へ！ 相棒は３階の宝箱へ',1.5)
  }
 }
 if(d.do==='tPortal'){
  const gate=m.gates[+d.gate]
  if(gate)goal={x:gate.x,y:gate.y,gate:+d.gate}
 }
 if(d.do==='tSwitch'){
  goal={x:50,y:1}
  if(!m.switched&&!isCPU(1))towerSay(towerRole(1-i)+' は３階の宝箱へ！',1.5)
 }
 if(d.do==='tSpring')goal={x:+d.x,y:0,spring:true}
 if(d.do==='tSteps')goal={x:+d.rung===1?62:38,y:+d.rung+1}
 if(goal){
  p.waiting=p.parked=null;p.go=goal;p.buffer=0;p.followJump=false;p.exit=0;p.valid=goal.c===towerNeed(p)
  if(d.do==='tLetter'&&!isCPU(1)&&!m.tapHelp){towerSay('キャラから文字までドラッグでも移動！',1.5);m.tapHelp=true}
 }
}
function towerInput(i,key){
 const m=match,p=m.players[i]
 if(modal||isCPU(i)||!['ready','running'].includes(m.phase))return
 if(key==='guard'){guardInput(p);return}
 if(key==='down'&&p.ground&&p.y===0)return
 p.go=null;p.waiting=p.parked=null;p.valid=false
 if(key==='jump'){
  // Two distinct presses may arrive between physics steps. Reserve at most
  // one aerial move, and never turn a buffered landing into a double jump.
  p.followJump=m.phase==='running'&&p.ground&&!p.stun&&p.buffer>0&&p.queuedFromGround
  p.queuedFromGround=p.ground&&!p.stun&&m.phase==='running'
  p.exit=0;p.buffer=.19
 }
 else if(key==='down'){p.buffer=0;p.followJump=false;p.exit=.17}
 else{p.face=key==='left'?-1:1;p.heldTime=.082}
}
function towerJump(m,p,spring=false){
 p.launch=p.y;p.ground=false;p.airUsed=false;p.exit=0;p.vy=spring?9.72:7.16
 p.buffer=p.followJump ? .19 : 0
 p.followJump=p.queuedFromGround=false
 p.jumped=m.elapsed;p.poseUntil=0
 if(spring){
  const pad=$$('.tSpring')[p.x<50?0:1]
  if(!reduced.matches)pad.animate([{scale:'1 .35'},{scale:'1 1.42'},{scale:'1 1'}],{duration:330})
  fx('link')
 }else fx('jump')
}
function towerSkill(m,p,dir){
 p.buffer=0;p.airUsed=true;p.jumped=m.elapsed
 if(p.id===0){
  // Early second taps should still clear the second landing.
  p.vy=Math.sqrt(40*Math.max(1.31,(p.launch??p.y)+2.18-p.y));fx('link');stardust(p.el,p.id)
 }else{
  p.face=dir||p.face;p.dash=.195;p.vy=Math.max(1.5,p.vy)
  p.ghost=Math.max(p.ghost,.32);fx('sprint')
 }
 if(!reduced.matches){
  const ring=document.createElement('i')
  ring.className='skillRing'+(p.id?' dashRing':'')
  ring.setAttribute('aria-hidden','true')
  towerPos(ring,p.screenX??p.x,p.y+(p.id ? .24 : 0))
  m.arena.append(ring)
  setTimeout(()=>ring.remove(),400)
 }
}
function towerFall(m,p){
 if(p.y>0){p.ground=false;p.y-=.025;p.vy=-2.2;p.airUsed=true;p.jumped=m.elapsed-.2}
 p.exit=p.buffer=0;p.followJump=false
}
function towerBrain(m,p){
 // 操作中は相棒の自動回収を待つ。明示的なパスだけは移動しながら使える。
 if(m.coop&&m.helper&&!m.pass){
  const human=m.players[0]
  if(human.go?.c||human.walk||!human.ground||human.buffer>0){
   if(p.go?.c)p.go=null
   p.brain=Math.max(p.brain,.72)
  }
 }
 if(p.go)return
 if(m.coop){
  if(m.switched&&!m.opened&&!m.players[0].go?.c){p.go={x:50,y:2,chest:true};return}
  if(!m.helper||m.players[0].go?.c)return
 }
 if(p.brain>0)return
 p.go=m.tokens.find(d=>d.c===towerNeed(p))
 p.valid=true
}
function towerMove(m,p,dt){
 const cpu=isCPU(p.i)
 for(const key of ['block','blockCd','lockGate','ghost','shield','stun','dash','brain','collect','heldTime','delay'])p[key]=Math.max(0,p[key]-dt)
 if(p.go?.c&&p.valid&&p.go.c!==towerNeed(p))p.go=null
 if(cpu)towerBrain(m,p)
 let dir=0
 for(const a of held.values())if(a.i===p.i&&(a.key==='left'||a.key==='right'))dir=a.key==='left'?-1:1
 if(!dir&&p.heldTime&&!p.go)dir=p.face
 let auto=p.go
 if(auto?.approach){
  if(m.switched||p.ground&&p.y>=1&&!p.delay)delete auto.approach
  else auto={x:auto.approach,y:auto.y}
 }
 if(auto){
  dir=Math.abs(p.x-auto.x)<.12?0:Math.sign(auto.x-p.x)
  if(p.ground&&!p.stun&&!p.delay){
   if(p.y<auto.y){
    towerJump(m,p,p.y===0&&auto.y>=2&&(p.x<=10||p.x>=90))
   }else if(p.y>auto.y)towerFall(m,p)
   else if(!dir&&!auto.c){
    if(auto.gate!=null)warpTower(m,p,auto.gate)
    else if(auto.spring)towerJump(m,p,true)
    p.go=null
   }
  }
 }
 if(p.stun)dir=0
 else if(p.exit>0&&p.ground)towerFall(m,p)
 else if(p.buffer>0){
  const gate=p.ground?guardGateIndex(m,p):-1
  if(gate>=0&&!p.lockGate)warpTower(m,p,gate)
  else if(p.ground)towerJump(m,p,p.y===0&&(p.x<=10||p.x>=90))
  else if(!p.airUsed)towerSkill(m,p,dir)
 }
 p.buffer-=dt;p.exit-=dt
 if(dir&&!p.dash)p.face=dir
 p.slow=!towerSafe(m,p)&&m.ice.some(a=>a.y===p.y&&Math.abs(p.x-a.x)<7.5)
 const base=cpu?(m.coop?(m.pass?55:34):[19,27,36][settings.level]):47
 const speed=base*(p.slow?.56:1)*(windBoost(windFor(m,p))?1.36:m.twin>0?1.22:1)
 const move=auto?Math.min(Math.abs(p.x-auto.x),speed*dt):speed*dt
 p.x=range(p.x+(p.dash?p.face*dt*132:dir*move),3,97)
 p.walk=dir
 if(!p.ground){
  const old=p.y
  if(!p.dash){p.vy-=20*dt;p.y+=p.vy*dt}
  const floor=Math.min(3,Math.floor(old))
  if(p.vy<0&&p.y<=floor){
   p.y=floor;p.vy=0;p.ground=true;p.airUsed=false;p.delay=.055
   if(cpu&&p.go?.c&&p.go.y!==p.y)p.delay=.14
  }
 }
 if(p.dash&&!reduced.matches&&m.elapsed>=(p.jet||0)){
  p.jet=m.elapsed+.032
  const ray=document.createElement('div');ray.className='tTrail side'+p.id
  m.arena.append(ray);towerPos(ray,p.x,p.y+.26)
  setTimeout(()=>ray.remove(),240)
 }
}
function towerSafe(m,p){return !!(m.twin||p.ghost||p.dash||p.shield)}
function towerHurt(m,p,text){
 if(towerSafe(m,p))return
 p.stun=.36;p.ghost=1.65;p.poseUntil=m.elapsed+.59
 p.x=range(p.x-p.face*4,3,97)
 wobble(p.el);fx('zap')
 if(!isCPU(p.i))towerSay(text,1.25)
}
function towerSmash(m,e,p){
 if(e.grab)towerReturn(e)
 stardust(e.el,p?.id||0,true);e.down=5;m.kills++
 if(e.kind==='frost'){for(const f of m.ice)f.el.remove();m.ice=[]}
 if(p){
  fx('smash');towerSay(names[p.id]+' が敵を倒した！',1.25)
  if(p.vy<0){p.launch=e.y;p.y=e.y+.54;p.vy=3.67;p.airUsed=false;p.jumped=m.elapsed}
 }
}
function towerReturn(e){
 e.grab.x=e.grab.home;e.grab.el.classList.remove('stolen')
 e.grab=null;e.seek=2.45
}
function towerFoes(m,dt){
 for(const a of m.ice)a.time-=dt
 m.ice=m.ice.filter(a=>{if(a.time>0)return true;a.el.remove();return false})
 for(const e of m.enemies){
  if(m.twin&&!e.down){e.down=1;continue}
  if(e.down>0){if(!m.twin)e.down=Math.max(0,e.down-dt);continue}
  e.x+=dt*e.dir*e.speed
  if(e.x<9||e.x>91)e.dir*=-1
  e.x=range(e.x,9,91)
  if(e.kind==='bat'){
   e.seek-=dt
   if(e.grab){
    e.grab.x=e.x
    if(m.elapsed>e.until)towerReturn(e)
   }else if(e.seek<=0){
    e.grab=m.tokens.find(d=>d.y===e.y&&Math.abs(d.x-e.x)<1.7)
    if(e.grab){e.grab.el.classList.add('stolen');e.until=m.elapsed+2.1;fx('warn')}
   }
  }else{
   e.spread-=dt
   if(e.spread<=0){
    const tile=document.createElement('i')
    tile.className='tIce';m.arena.append(tile);towerPos(tile,e.x,e.y)
   m.ice.push({el:tile,x:e.x,y:e.y,time:3.6});e.spread=m.stage===2?1.05:1.6
   }
  }
  for(const p of m.players){
   if(Math.abs(e.x-p.x)>4.2)continue
   const dy=p.y-e.y
   if(dy<-.17||dy>.54)continue
   if((p.vy<0&&dy>.16)||p.dash||p.shield||m.twin){towerSmash(m,e,p);break}
   if(dy<.33&&p.vy<=0){
    const protector=rescue(m,p)
    if(protector&&!towerSafe(m,p)){towerSmash(m,e);guardPrize(m,p,protector);break}
    towerHurt(m,p,e.kind==='frost'?'氷の精にご用心！':'コウモリは上から踏もう！')
   }
  }
 }
}
// Resolve both contacts after movement, before either player's letter pickup.
function towerTrick(m){
 if(m.opened)return
 const here=(p,y,r)=>p.ground&&!p.stun&&p.y===y&&Math.abs(p.x-50)<r
 const atBox=m.players.filter(p=>here(p,2,4.5))
 if(!m.switched){
  const feet=m.players.filter(p=>here(p,1,4))
  if(!feet.length){
   if(!!atBox.length!==m.waitingBox){
    m.waitingBox=!!atBox.length
    m.arena.classList.toggle('awaitSwitch',m.waitingBox)
    if(m.waitingBox)towerSay('宝箱で待機！ ２階の肉球を踏もう！')
   }
   return
  }
  m.arena.classList.remove('awaitSwitch')
  m.waitingBox=false
  m.switchers=feet;m.switched=true;m.bonusUntil=m.elapsed+2
  const partner=feet.length===1?towerRole(1-feet[0].i):''
  m.box.querySelector('.tBoxBonus').textContent=partner+' +２秒'
  for(const p of m.players)if(p.go?.viaSwitch){
   // Do not redirect the other player or a character under manual control.
   if(!atBox.length&&!m.players[1-p.i].go?.chest)p.go={x:50,y:2,chest:true}
   else p.go.viaSwitch=false
  }
  fx('bell');towerHud(m)
  towerSay((partner?partner+' が':'')+'２秒以内に宝箱を開けると＋２秒！')
 }
 if(!atBox.length)return
 const linked=m.coop&&m.elapsed<=m.bonusUntil+1e-7&&atBox.some(p=>m.switchers.some(q=>q!==p))
 const tie=!m.coop&&atBox.length===2
 const seconds=linked?7:5
 m.opened=true;m.boxes++
 m.box.classList.add('opened');m.box.disabled=true;m.box.setAttribute('aria-label','開いた宝箱')
 stardust(m.box,atBox[0].id,true);fx('fever')
 for(const p of m.coop?m.players:atBox){
  p.shield=seconds;p.lootEnd=m.elapsed+seconds;p.lootSpan=seconds
  p.poseUntil=m.elapsed+.53
  if(!reduced.matches&&m.coop&&!atBox.includes(p))sparkShot(m.box,p.el,colors[p.id])
 }
 towerSay(linked?'連携成功！ ふたりに７秒バリア！':tie?'同着！ ふたりに５秒バリア！':
  (m.coop?'ふたり':names[atBox[0].id])+'に５秒間のバリア！')
}
function drawTowerTreasure(m){
 const left=m.bonusUntil-m.elapsed
 const active=!m.opened&&left>0
 m.box.classList.toggle('tBonusLive',active)
 if(active)m.box.style.setProperty('--bonusTime',Math.min(1,left/2))
 for(const p of m.players){
  if(!p.lootEnd)continue
  const remaining=Math.min(p.shield,p.lootEnd-m.elapsed)
  if(remaining<=0){
   p.lootRing?.remove();p.lootEnd=0
   continue
  }
  if(!p.lootRing){
   const ring=document.createElement('span')
   ring.className='tLootRing'
   ring.setAttribute('aria-hidden','true')
   p.el.append(ring);p.lootRing=ring
  }
  p.lootRing.style.setProperty('--arc',(remaining/p.lootSpan*360)+'deg')
  p.lootRing.classList.toggle('last',remaining<=1)
 }
}
function towerLink(m,p){
 if(m.twin)return
 m.chain.push(p.id)
 if(m.chain.length>3)m.chain.shift()
 if(m.chain.length<3)return
 if(!m.chain.some(id=>id!==p.id)){m.chain.shift();return}
 m.twin=6;m.combos++;m.chain=[]
 for(const e of m.enemies)if(!e.down)towerSmash(m,e)
 for(const q of m.players){
  q.stun=0;stardust(q.el,q.id,true)
  sparkShot(q.el,m.players[1-q.i].el,colors[q.id])
 }
 fx('fever');towerSay('合体技！　ツインスター！',2)
 if(!reduced.matches){
  const ring=document.createElement('div')
  ring.className='tSuper';ring.innerHTML=icon('star')+' ツインスター！ '+icon('star')
  m.arena.append(ring)
  ring.animate([{transform:'scale(.3)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.26},{transform:'scale(1)',opacity:1,offset:.72},{transform:'translateY(-65%)',opacity:0}],{duration:1050}).onfinish=()=>ring.remove()
 }
}
function towerTake(m,p,d){
 const k=towerAt(p),pass=p.waiting===d
 p.waiting=p.parked=null
 p.go=null;p.collect=.29;p.poseUntil=m.elapsed+.48
 if(d.c!==towerNeed(p)){
  windSlip(m,p,d);p.errors++;m.chain=[];fx('bad');wobble(d.el)
  towerSay('「'+d.c+'」は違うよ。'+(p.errors>=2?'次の文字を光らせたよ！':'もう一度！'))
  if(p.errors>=2){if(m.coop)m.usedHint=true;else p.hintAt=p.done}
  towerHud(m);return
 }
 const bat=m.enemies[0]
 flyLetter(p,d.el,$('#tSlots'+towerSide(p)).children[k],d.c)
 stardust(d.el,p.id)
 if(bat.grab===d)towerReturn(bat)
 const got=d.c
 d.taken=m.elapsed+.52
 p.done++
 if(m.coop){
  m.pass=null;m.log.push(p.id);m.progress++;m.helper=p.i===0;m.players[1].brain=.95
  const partner=m.players[1-p.i]
  if(partner.go?.c&&(isCPU(partner.i)||partner.go.c!==towerNeed(partner)))partner.go=null
 }else{
  p.brain=[1.84,1.18,.72][settings.level]
  if(p.done<m.letters.length)towerCloud(m,p)
 }
 bossStrike(m,p)
 towerSay(names[p.id]+' が「'+got+'」を取った！',.85);fx('coin',Math.min(6,k))
 const hadWind=windBoost(windFor(m,p)),hadTwin=!!m.twin
 windTake(m,p)
 if(m.coop)towerLink(m,p)
 const newWind=!hadWind&&windBoost(windFor(m,p)),newTwin=!hadTwin&&!!m.twin
 const doubleBonus=newWind&&newTwin
 if(doubleBonus)towerSay('流星コンボ ＋ ツインスター！',2)
 else if(!newTwin&&!newWind&&!m.twin){
  const team=towerTeamTip(m)
  if(team)towerSay(team,1.35)
  else if(m.passButton&&m.helper&&p.ground)towerSay('自分で取るか、相棒にパス！',1.15)
 }
 const done=towerAt(p)===m.letters.length
 if(!done){
  // Repeated letters have to be collected again. Move the token to a new
  // platform, unless the other player is already heading for that token.
  const other=m.players[1-p.i]
  const need=m.players.map(towerNeed)
  if((m.coop||towerNeed(other)!==got)&&other.go!==d){
   const replacement=shuffle(m.tokens).find(a=>a.y!==d.y&&!need.includes(a.c)&&a!==bat.grab&&a!==other.go)
   if(replacement){
    const upcoming=[...m.letters.slice(k+1)].find(l=>!m.tokens.some(t=>t.c===l))
    d.c=replacement.c;replacement.c=upcoming&&!need.includes(got)?upcoming:got
    replacement.el.firstChild.textContent=replacement.c;d.el.firstChild.textContent=d.c
   }
  }
 }
 if(m.coop)m.usedHint=false
 towerHud(m)
 if(pass){
  if(!reduced.matches)sparkShot(m.players[1-p.i].el,p.el,colors[p.id])
  if(!done&&!m.twin&&!windBoost(windFor(m,p)))towerSay('先回り成功！　ふたりで「'+m.letters.slice(m.progress-2,m.progress)+'」',1.26)
 }
 if(done){
  const bonus=doubleBonus?'流星コンボ ＋ ツインスター':newWind?'流星コンボ':newTwin?'ツインスター':''
  return {p,bonus}
 }
}
function towerFinish(m,{p,bonus},tie=false){
 m.phase='celebrate';m.wait=1.18;releaseAll()
 if(tie){m.score[0]++;m.score[1]++}
 else m.score[towerSide(p)]++
 for(const c of m.clouds){c.el.remove();c.mark.remove()}
 m.clouds=[]
 m.msg=tie?'同着！　ふたりに星！':m.coop?(m.final?'大王の塔を制覇！':'ふたりで完成！'):names[p.id]+' が先に完成！'
 const review=!!(m.heard||m.assisted||m.players.some(q=>q.errors)||(!m.coop&&!tie&&isCPU(p.i)))
 m.history.push({word:m.w,review,focus:m.slip?.at,wrong:m.slip?.wrong,winner:tie?null:p.i,tie})
 markStudy(m.w,review,m.slip)
 for(const q of m.players){
  q.stat.querySelector('strong').innerHTML=icon('star')+' '+m.score[towerSide(q)]
  q.win=tie||m.coop||q===p
  q.walk=0;q.dash=0
  if(q.win)stardust(q.el,q.id,true)
 }
 if(tie){
  const ribbon=document.createElement('div')
  ribbon.className='tPhoto'
  if(p.y>1.45)ribbon.style.top='74%'
  ribbon.innerHTML='<b style="--ink:'+colors[m.players[0].id]+'">'+icon('star')+' +1</b>同時ゴール！<b style="--ink:'+colors[m.players[1].id]+'">'+icon('star')+' +1</b>'
  m.arena.appendChild(ribbon)
 }
 if(m.boss)bossDown(m)
 if(m.rush){
  rushRecord(m,m.history.at(-1))
  if(m.coop)m.msg=m.boss.name+'を倒した！'
 }
 fx(m.boss?'victory':'point')
 towerSay(bonus&&!m.boss&&!tie?((m.coop?'':names[p.id]+'が')+bonus+'で完成！'):m.msg)
}
function towerContact(m,p){
 if(!p.ground){p.parked=null;return !m.pass||p.i!==0?windTarget(m,p):null}
 if(p.stun||p.collect){p.parked=null;return}
 const d=m.tokens.find(token=>token.y===p.y&&Math.abs(token.x-p.x)<3.25)
 // Unrelated tiles are safe to cross on the way to another floor.
 if(!d||p.go&&p.go!==d){p.parked=null;return}
 if(isCPU(p.i)&&p.go!==d)return
 if(p.i===0&&m.pass===d){
  if(d.c===m.letters[m.progress+1]&&p.go===d)p.waiting=d
  return
 }
 // 手動で次の文字へ先回りした場合だけ、相棒の取得直後に一度だけ受け取る。
 const relay=p.parked===d&&p.parkedAt+1===m.progress&&d.c===towerNeed(p)
 if(!p.go&&m.coop&&(!isCPU(1)||m.pass)&&d.c!==towerNeed(p)&&d.c===m.letters[m.progress+1]&&(p.walk||p.delay>0)){
  p.parked=d;p.parkedAt=m.progress
 }else if(p.parked!==d||p.parkedAt!==m.progress)p.parked=null
 if(!p.go&&!relay&&(!p.walk&&p.delay===0||d.c!==towerNeed(p)))return

 if(d.c!==towerNeed(p)&&p.valid){p.go=null;return}
 // ふたりの先回りと、パスで相棒に前の文字を任せたときの待機。
 if(m.coop&&(!isCPU(1)||m.pass)&&p.go===d&&d.c!==towerNeed(p)&&d.c===m.letters[m.progress+1]
    &&(p.waiting===d||m.players[1-p.i].go?.c===towerNeed(p))){
  if(!p.waiting)towerSay(names[p.id]+' は「'+d.c+'」で待機！',1.24)
  p.waiting=d
  return
 }
 if(relay)p.waiting=d
 return d
}
function towerTick(m,dt){
 if(m.phase==='ready'){
  m.wait-=dt
  if(m.wait<=0){
   $('.tReady').remove();m.phase='running';fx('go')
   towerSay(towerTip(m))
  }
  return
 }
 if(m.phase==='celebrate'){
  for(const p of m.players)windLand(p,dt)
  m.wait-=dt
  if(m.wait<=0)answer()
  return
 }
 m.elapsed+=dt;m.seconds+=dt;m.blurb-=dt;windTick(m,dt)
 if(m.twin>0){
  m.twin=Math.max(0,m.twin-dt)
  if(!m.twin)towerHud(m)
 }
 if(m.blurb<=0)towerSay(towerTip(m),1)
 for(const p of m.players)towerMove(m,p,dt)
 towerFoes(m,dt);towerAttacks(m,dt);towerTrick(m)
 // 同着判定は同じ物理ステップの位置で行う。コウモリが文字を戻す前に両者を判定。
 if(!m.coop&&m.players.every(p=>p.done===m.letters.length-1)){
  const [a,b]=m.players
  const da=towerContact(m,a),db=towerContact(m,b)
  const first=da&&towerTake(m,a,da),second=db&&towerTake(m,b,db)
  if(first||second)towerFinish(m,first||second,!!first&&!!second)
  return
 }
 const order=!m.coop&&m.stage%2?[m.players[1],m.players[0]]:m.players
 for(const p of order){
  const d=towerContact(m,p)
  if(!d)continue
  const before=m.progress,goal=towerTake(m,p,d)
  if(goal){towerFinish(m,goal);return}
  if(m.progress!==before)break
 }
}
function drawTower(){
 const m=match
 towerFlair(m);drawTowerDefense(m);drawTowerBoss(m);drawTowerTreasure(m)
 for(const d of m.tokens){
  d.el.style.left=d.x+'%';d.el.style.top=(towerY(d.y)-10)+'%'
  towerTileView(m,d)
 }
 for(const e of m.enemies){
  e.el.hidden=!!e.down
  if(e.down)continue
  towerPos(e.el,e.x,e.y)
  e.el.style.scale=e.dir+' 1'
  e.el.classList.toggle('carrying',!!e.grab)
 }
 m.arena.classList.toggle('twinned',!!m.twin)
 if(m.twin&&m.bar)m.bar.querySelector('span').style.setProperty('--time',100*m.twin/6+'%')
 for(const p of m.players){
  towerPos(p.el,p.screenX,p.y)
  const ahead=p.go&&p.waiting===p.go||p.parked&&!p.walk&&!settings.level
  const tag=p.el.querySelector('b span'),status=ahead?'待機':towerRole(p.i)
  if(tag.textContent!==status){
   tag.textContent=status
   tag.parentElement.classList.toggle('tParked',status==='待機')
  }
  p.el.classList.toggle('striding',p.ground&&!!p.walk)
  p.el.classList.toggle('guard',!!(m.twin||p.shield))
  p.el.classList.toggle('frosted',!!p.slow)
  p.el.classList.toggle('tDashing',!!p.dash)
  p.el.classList.toggle('tDizzy',!!p.ghost&&!p.dash)
  const leap=p.ground||p.dash||p.win?0:m.elapsed-p.jumped<.055?.41:p.vy< -1?.11:.28
  const state=p.win?'wave':p.block&&p.ground&&!p.walk?'place':p.stun?'surprise':p.dash||p.walk?'run':p.poseUntil>m.elapsed?'smile':'idle'
  towerPose(p,leap,state);drawWind(m,p);drawTowerSkill(m,p)
 }
}
function towerLoop(dt){
 const m=match
 m.accum+=dt
 while(m.accum>=1/120&&m.phase!=='answer'){towerTick(m,1/120);m.accum-=1/120}
 if(m.phase!=='answer')drawTower()
}
function towerSummary(m){return towerFinishStats(m)}
