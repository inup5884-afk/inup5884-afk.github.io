// Original jumping animation and two free-movement games.
// The game controls movement. Only sprite selection uses the shared pose clock.
let stageTime=0
function pose(el,remaining=0,face=0,action='idle'){
 if(!artPreload.jump?.naturalWidth)remaining=0
 const who=Number(el.classList.contains('h1'))
 const state=remaining>0?'jump':action
 if(el.dataset.motion!==state){el.dataset.motion=state;el.since=stageTime}
 const t=stageTime-(el.since??stageTime)
 let key='walk',sheet='heroes',col=face,flip=false,tilt=0
 if(remaining>0){
  key=remaining>.378||remaining<.042?'bend':remaining>.145?'leap':'land'
  sheet='jump';col=key==='bend'?0:key==='leap'?1:2
 }else if(globalThis.SolSerena){
  const direction=[2,3,0,1][face]
  const motion=reduced.matches&&state==='wave'?'idle':state
  const f=SolSerena.frame({who,motion,direction:motion==='run'?direction:2,time:motion==='run'?t+.09:t,reduced:reduced.matches})
  if(artPreload[f.sheet]?.naturalWidth){
   sheet=f.sheet;col=f.col;flip=f.flip;tilt=f.tilt
  }
 }
 if(el.dataset.frame!==key)el.dataset.frame=key
 const frame=sheet+':'+col+':'+flip
 if(el.poseKey!==frame){
  el.poseKey=frame;el.dataset.sheet=sheet;el.style.backgroundPositionX=(100*col/(sheet==='jump'?2:3))+'%'
  el.classList.toggle('reverse',flip)
 }
 if(tilt||el.style.rotate)el.style.rotate=tilt?tilt.toFixed(2)+'rad':''
}
function welcome(){
 for(const [i,spr] of Array.from($$('.cast .sprite')).entries()){
  const phase=(stageTime+4.2*i)%8.4
  const wave=phase>1.2&&phase<2.3
  pose(spr,0,0,wave?'wave':'idle')
 }
}
const special=()=>mode==='puzzle'||mode==='catch',puzzling=()=>mode==='puzzle';
const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',kana='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽっゃゅょ'
const arcHeld=new Map()
function arcadeKeys(){
 if(puzzling())return '矢印キーか WASD で上下左右に移動。<br>スペースか Enter でジャンプ。文字を続けてタップすると、押した順にジャンプ！<br>「取消」か Backspace で最後の予約を取り消せるよ。方向キーで全解除。'
 return (settings.players===1?'矢印キー・WASD で移動、スペースでダッシュ。<br>タップで文字を追いかけ、雲をタップで突進！':'1P は WASD とスペース、2P は矢印キーと Enter。<br>画面下のスティックとダッシュボタンでも遊べるよ。')+'<br>文字 ＋1、雲を倒すと ＋2。３つで５秒間のフィーバー！<br>大王の赤い帯はよけるか、名札に「！」が出たらダッシュで反撃！'
}
function arcadeSetup(keep){
 const old=$('#panel').scrollTop
 if(!keep)setScene('setup')
 const s=settings,puz=puzzling()
 $('#panel').innerHTML=`<section class="card menu choices ${puz?'riddle':'skyfall'}">${backButton}
 <h2>${puz?icon('bulb'):stormArt}${puz?'ことばパズル':'星ふりキャッチ'}</h2>
 <div class="sub">${puz?'ひとりで挑戦！　好きな順に文字を当てて、ことばを開こう。':'文字を順に集めよう！　星４つでカミナリ大王が登場！'}</div>
 <div class="duet">${[0,1].map(i=>'<button class="person" data-do="pick" data-key="first" data-value="'+i+'" aria-pressed="'+(s.first===i)+'">'+hero(i)+'<span>'+(s.first===i?'1P　':puz?'':s.players===1?'CPU　':'2P　')+names[i]+'</span></button>').join('')}
 <div class="duetControls">${puz?'<div class="pick">'+pill('blind',0,'お題あり')+pill('blind',1,'文字数だけ')+'</div><div class="note">'+(s.blind?'お題も音声もなしで推理！':jp()?'漢字から読みを考えよう':'日本語から英単語を考えよう')+'</div>':'<div class="pick">'+pill('players',1,'ひとり＋CPU')+pill('players',2,'ふたり')+'</div><div class="pick">'+pill('pair',0,'対戦')+pill('pair',1,'協力')+'</div>'}</div></div>
 <div class="gradeRow"><b>${subjectName()}のレベル</b><div class="pick grades">${grades.map((t,i)=>pill('grade',i,t)).join('')}</div></div>
 <h3>テーマ</h3><div class="pick groups">${themes[s.subject][s.grade].map((t,i)=>pill('group',i,t)).join('')+pill('group',6,'おまかせ')}</div>
 ${puz?'':'<h3>ヒントの量</h3><div class="pick">'+levels.map((t,i)=>pill('level',i,t)).join('')+'</div>'}
 <div class="rulebook">${puz?'文字を続けてタップすると順番にジャンプ！<br>同じ文字はまとめて開くよ。ミスは10回まで。<br>間違いが少ないほど高得点！':(s.pair?'５語でクリア！　３秒以内に交代でパワー２倍！':'相手より先に５語完成で勝ち！')+(s.level?'　ミスすると１文字戻るよ。':'　光る文字だけをキャッチ！')+(s.pair&&s.players===1?'<br>きみが１文字取ったら、CPUも１文字手伝うよ。':'')}</div>
 <button class="primary ${puz?'red':'blue'}" data-do="start">${icon('play')}スタート<small>${puz?'全10問':'５語ゴール'}</small></button>
 <div class="keyNote">${arcadeKeys()}</div></section>`
 if(keep)$('#panel').scrollTop=old
}
function startArcade(replay,practice=false,episode=null){
 stopVoice();releaseAll()
 let pool=shuffle(wordList.filter(w=>w.subject===settings.subject&&w.grade===settings.grade&&(settings.group===6||settings.group===w.group)))
 pool.sort((a,b)=>(stats[a.en]?.seen||0)-(stats[b.en]?.seen||0))
 const deck=replay||pool.slice(0,10)
 if(episode!=null)pool=deck.slice()
 match={episode,goal:episode==null?5:chapters[episode].count,deck,pool,practice,phase:'loading',used:new Set(),players:[],history:[],points:0,score:[0,0],coop:!puzzling()&&(episode!=null||!!settings.pair),elapsed:0}
 setScene('play');beat=tickMusic=0
 if(puzzling())puzzleRound();else beginCatch()
}
function markStudy(w,review,slip){
 const rec=stats[w.en]||{}
 rec.seen=(rec.seen||0)+1;rec.good??=0
 if(!review){rec.good++;delete rec.slip}
 else if(slip&&(slip.wrong||rec.slip?.at!==slip.at))rec.slip=slip
 rec.review=review;stats[w.en]=rec;save()
}
function arcHeader(label,center){
 return '<div class="arcHead"><div><b>'+label+'</b><small>'+subjectName()+'・'+grades[match.deck[0].grade]+'</small></div><span>'+center+'</span><button class="round" data-do="pause" aria-label="ひとやすみ">'+icon('pause')+'</button></div>'
}
function arcSky(place){
 $('#sky').style.backgroundImage='linear-gradient(#0b082ab5, #0f0b2b55 50%, #130c37a8),url('+ART[place]+')'
}
function puzzleRound(){
 releaseAll();stopVoice()
 const m=match,idx=m.history.length,w=m.deck[idx],letters=w.en.toUpperCase(),answerSet=[...new Set(letters)]
 const board=jp()?shuffle([...answerSet,...shuffle([...kana].filter(c=>!answerSet.includes(c))).slice(0,26-answerSet.length)]):[...abc]
 board.push('?')
 const p={route:[],streak:0,x:4,y:2,tx:4,ty:2,face:0,jump:0,auto:false,id:m.episode!=null&&settings.players===2&&idx%2?1-settings.first:settings.first,repeat:0}
 Object.assign(m,{w,idx,letters,board,tried:new Set(),miss:0,players:[p],phase:'running',wait:0,msg:'',heard:false,highlight:-1,reactionEnd:0})
 arcSky(m.episode!=null?chapters[m.episode].place:['moonHall','arena2','arena4','arena5','arena3','frostLibrary'][w.group])
 const hint=settings.blind&&!m.practice&&m.episode==null?letters.length+' 文字のなぞ':w.ja+(w.en==='いちにち'?'（期間）':'')
 $('#playfield').innerHTML=`<div class="matchBoard arcBoard puzzleRoom">
 ${arcHeader(m.episode!=null&&settings.players===2?names[p.id]+' の番':m.practice?'復習パズル':'ことばパズル','第 '+(idx+1)+' 問 / '+m.deck.length)}
 <div class="riddleHud"><div class="lifeline"><small>残りチャンス</small><div id="lives"></div></div><div class="riddlePrompt">${hint}</div><div class="pointText"><small>スコア</small><b id="points">${m.points} 点</b></div></div>
 <div id="puzzleWord" class="slots" style="--slotScale:${Math.min(1,7/letters.length)}"></div>
 <div class="tower side${p.id}">${[0,1,2].map((row)=>'<div class="floor">'+board.slice(row*9,row*9+9).map((l,k)=>'<button data-do="cell" class="cell" data-cell="'+(row*9+k)+'" aria-label="'+(l==='?'?'ヒント、チャンスを１回使う':l)+'">'+(l==='?'?icon('bulb'):l)+'</button>').join('')+'</div>').join('')}
 <div id="climber">${hero(p.id)}</div></div>
 <div class="puzzleFoot"><button class="soft undoTile" data-do="undoTile" disabled><b>予約</b>取消</button>
 <span id="riddleNote" role="status">続けて押すと順にジャンプ！　電球はチャンス −1</span>
 <button class="soft" data-do="solve">答えを見る</button></div>
 <div class="pControls">${['left','up','down','right','jump'].map((v,i)=>'<button data-pad="'+v+'" aria-label="'+['左','上','下','右','ジャンプ'][i]+'" class="padkey">'+(i===4?icon('jump')+'ジャンプ':icon(i===0?'left':'right'))+'</button>').join('')}</div>
 </div>`
 p.el=$('#climber');p.spr=p.el.querySelector('.sprite');m.cells=$$('.cell');m.undo=$('.undoTile');puzzleDisplay();showRoute();renderPuzzle()
 mountBell(m)
}
function puzzleDisplay(){
 const m=match
 $('#lives').innerHTML=Array.from({length:10},(_,k)=>'<i class="'+(k<10-m.miss?'lit':'')+'"></i>').join('')
 $('#puzzleWord').innerHTML=[...m.letters].map(ch=>'<span class="slot '+(m.tried.has(ch)?'filled':'')+'" style="--tone:'+colors[m.players[0].id]+'">'+(m.tried.has(ch)?ch:'')+'</span>').join('')
}
// Only a jump already in the air is committed. Waiting tiles don't reveal
// whether the guess is correct and carry no cost until the actual hit.
const puzzleIndex=p=>p.ty*9+p.tx
function puzzleAim(p,k){
 p.tx=k%9;p.ty=Math.floor(k/9);p.auto=true
}
function showRoute(){
 const m=match,p=m.players[0],running=m.phase==='running'
 const current=running&&(p.auto||p.jump&&!p.hit)?puzzleIndex(p):-1
 const last=p.route.at(-1)??(running&&p.auto?current:-1)
 const undo=m.undo
 undo.disabled=last<0
 const word=last<0?'':m.board[last]==='?'?'電球':m.board[last]
 undo.querySelector('b').textContent=word||'予約'
 undo.setAttribute('aria-label',last<0?'予約なし':word+' の予約を取り消す')
 m.cells.forEach((cell,k)=>{
  const n=p.route.indexOf(k)+1
  const rank=k===current?'★':n?String(n):''
  if((cell.dataset.order||'')===rank)return
  if(rank)cell.dataset.order=rank
  else delete cell.dataset.order
  const c=m.board[k]
  const label=c==='?'?'ヒント、チャンスを１回使う':c+(m.tried.has(c)?m.letters.includes(c)?' 正解':' 使用済み':'')
  cell.setAttribute('aria-label',label+(rank==='★'?' ジャンプ先':rank?' 予約'+rank+'番':''))
 })
}
function puzzleNote(message,mood=''){
 const note=$('#riddleNote')
 note.textContent=message;note.dataset.mood=mood
}
function puzzleUndo(){
 if(!puzzling()||scene!=='play'||modal||match.phase!=='running')return
 const p=match.players[0]
 let k=p.route.pop()
 if(k==null){
  if(!p.auto)return
  k=puzzleIndex(p);p.auto=false
  p.tx=Math.round(p.x);p.ty=Math.round(p.y)
 }
 puzzleNote((k===26?'電球':'「'+match.board[k]+'」')+' の予約を取り消したよ')
 showRoute()
}
function puzzleGo(k){
 const m=match;if(!puzzling()||scene!=='play'||m?.phase!=='running'||modal||!Number.isInteger(k)||!m.board[k])return
 const p=m.players[0],c=m.board[k]
 // A doubled letter in the spelling is one guess. Repeated taps must
 // neither undo it nor spend a second chance on the hint.
 if(m.tried.has(c)){puzzleNote('「'+c+'」はもう選んだよ');return}
 if(((p.jump||p.auto)&&k===puzzleIndex(p))||p.route.includes(k))return
 if(p.jump||p.auto){
  p.plan=null;p.route.push(k)
 }else puzzleAim(p,k)
 if(!$('#riddleNote').dataset.mood){
  puzzleNote(p.route.length?'★の次は ① から順にジャンプ！':c==='?'?'電球で１文字開くよ。チャンス −1':'「'+c+'」を取りに行くよ！')
 }
 showRoute()
}
const vectors={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}
function puzzleMove(key){
 const p=match.players[0]
 if(key==='jump'){
  if(!p.jump){p.auto=true;showRoute()}
  else if(p.plan)puzzleGo(puzzleIndex(p.plan))
  return
 }
 // Steering takes control immediately without shifting a hit in midair.
 const changed=p.route.length||p.auto
 p.route.length=0
 if(p.auto){p.tx=Math.round(p.x);p.ty=Math.round(p.y)}
 const target=p.jump?(p.plan??={tx:p.tx,ty:p.ty,auto:false}):p
 const [x,y]=vectors[key]
 target.tx=range(target.tx+x,0,8);target.ty=range(target.ty+y,0,2);target.auto=false
 p.repeat=.2
 if(changed){puzzleNote('予約を解除したよ');showRoute()}
}

function puzzlePick(){
 const m=match,p=m.players[0],k=p.ty*9+p.tx;
 let c=m.board[k],note=$('#riddleNote')
 const hint=c==='?'
 if(!hint&&m.tried.has(c)){puzzleNote('「'+c+'」はもう選んだよ');return}
 if(hint)c=[...m.letters].find(l=>!m.tried.has(l))
 const ok=m.letters.includes(c),cell=m.cells[m.board.indexOf(c)]
 p.streak=ok&&!hint?p.streak+1:0
 if(hint){
  m.heard=true;m.miss++;note.textContent='ヒントで「'+c+'」を開いたよ。チャンス −1'
  // A hint can open a queued letter. Don't jump for it again.
  p.route=p.route.filter(i=>m.board[i]!==c)
 }else if(!ok){m.miss++;note.textContent='「'+c+'」は入っていないよ。チャンス −1'}
 else{
  const n=[...m.letters].filter(l=>l===c).length
  note.textContent=(p.streak>1?p.streak+' 連続！　':'')+'「'+c+'」'+(n>1?'が '+n+' か所！':'正解！')
 }
 m.tried.add(c);cell.classList.add(ok?'found':'miss');cell.setAttribute('aria-label',c+(ok?' 正解':' 使用済み'))
 fx(!ok?'bad':hint?'hint':'coin');puzzleDisplay()
 m.reaction=ok?'smile':'surprise';m.reactionEnd=stageTime+.63
 const source=m.cells[k]
 if(ok){
  for(const slot of $$('#puzzleWord .slot'))if(slot.textContent===c)flyLetter(p,source,slot,c)
  stardust(source,p.id)
 }else wobble($('#lives'))
 note.dataset.mood=!ok?'bad':hint?'hint':'good'
 if([...m.letters].every(l=>m.tried.has(l)))endPuzzle(true)
 else if(m.miss>=10)endPuzzle(false)
}
function endPuzzle(solved){
 const m=match;if(m.phase!=='running')return
 const bonus=solved?Math.max(10,100-10*m.miss):0
 m.solved=solved;m.points+=bonus;m.score[0]+=Number(solved);m.phase='celebrate';m.wait=.76
 const review=!solved||m.miss>0||m.heard
 m.msg=solved?'完成！　+'+bonus+'点':m.miss>=10?'チャンス終了':'答えを確認しよう'
 $('#points').textContent=m.points+' 点';$('#riddleNote').textContent=m.msg;$('#riddleNote').dataset.mood=solved?'win':'hint'
 m.history.push({word:m.w,review,solved,miss:m.miss});markStudy(m.w,review);releaseAll();fx(solved?'point':'miss')
 updateBell(m)
}
function puzzleStep(dt){
 const m=match,p=m.players[0]
 if(m.phase==='celebrate'){p.jump=Math.max(0,p.jump-dt);m.wait-=dt;if(m.wait<=0)answer();return}
 if(p.jump>0){
  p.jump=Math.max(0,p.jump-dt)
  if(!p.hit&&p.jump<=.245){p.hit=true;puzzlePick();showRoute()}
  if(!p.jump&&m.phase==='running'){
   if(p.plan){Object.assign(p,p.plan);p.plan=null}
   else if(p.route.length)puzzleAim(p,p.route.shift())
   showRoute()
  }
  return
 }
 p.repeat-=dt
 let dx=p.tx-p.x,dy=p.ty-p.y
 const dist=Math.hypot(dx,dy);p.face=0
 if(dist>.001){
  const frac=Math.min(1,dt*(p.auto?(p.route.length?21:15):9)/dist);p.x+=dx*frac;p.y+=dy*frac
  p.face=Math.abs(dx)>Math.abs(dy)?(dx>0?3:1):dy<0?2:0
 }else if(p.auto){p.x=p.tx;p.y=p.ty;jump(p);showRoute()}
 else{
  if(p.repeat<=0){let a=[...arcHeld.values()].findLast(a=>a.key!=='jump')
   if(a){puzzleMove(a.key);p.repeat=.01}
  }
 }
}
function renderPuzzle(){
 const m=match,p=m.players[0],t=p.jump/.43,a=range(4*t*(1-t),0,1)
 p.el.style.left=(p.x+.5)*100/9+'%';p.el.style.top=((p.y+1)*100/3-1.1-a*4.6)+'%'
 const walking=Math.abs(p.x-p.tx)+Math.abs(p.y-p.ty)>.01
 const action=m.phase==='celebrate'?(m.solved?'wave':'surprise'):walking?'run':m.reactionEnd>stageTime?m.reaction:'idle'
 pose(p.spr,p.jump,p.face,action)
 const k=Math.round(p.y)*9+Math.round(p.x)
 const aim=p.plan||p,goal=m.phase==='running'?puzzleIndex(aim):-1
 if(goal!==p.goal){
  m.cells[p.goal]?.classList.remove('aim')
  m.cells[goal]?.classList.add('aim');p.goal=goal
 }
 p.el.classList.toggle('striding',!p.jump&&walking)
 if(m.highlight!==k){m.cells[m.highlight]?.classList.remove('marked');m.highlight=k;m.cells[k]?.classList.add('marked')}
}

// Catch uses logical percentage coordinates so a resize never moves a player's target.
const capWord=w=>w.en.toUpperCase()
function beginCatch(){
 const m=match;
 Object.assign(m,{relays:0,reserved:[null,null,null],phase:'ready',wait:1.75,words:[],cursor:0,helpReady:false,owners:[],drops:[],spawn:0,sequence:0,prefix:['',''],errors:[0,0],memo:'',timeNote:0})
 for(let i=0;i<3;i++)replaceQuest(i)
 m.players=[0,1].map(i=>({i,id:i?1-settings.first:settings.first,x:i?72:28,y:77,face:0,jump:0,lock:0,go:null,ai:1,move:null}))
 arcSky(m.episode!=null?chapters[m.episode].place:'arena5')
 $('#playfield').innerHTML=`<div class="matchBoard arcBoard catchRoom">
 ${arcHeader('星ふりキャッチ',m.coop?'協力 ・ '+m.goal+'語　<time id="raceClock">0:00</time>':'対戦 ・ ５語先取')}
 <div class="quests"></div>
 <div class="capScores">${m.players.map(p=>'<div class="teamMeter side'+p.id+'"><span><i class="roleText">'+(isCPU(p.i)?'CPU':(p.i+1)+'P')+'</i>'+names[p.id]+'</span><b></b><div class="fuel">'+bolt+'<div><i></i></div></div><strong></strong></div>').join('')}</div>
 <div class="meadow">${m.players.map(p=>'<div class="chaser side'+p.id+'"><i class="catchLine"></i><span class="catchFigure"><span class="tokenLabel">'+(isCPU(p.i)?'CPU':(p.i+1)+'P')+'</span><span class="catchArt">'+hero(p.id)+'</span></span></div>').join('')}<div class="warning" hidden></div><div class="storm" hidden>${stormArt}</div><div class="startSign">よーい！</div></div>
 ${raceControls()}</div>`
 m.arena=$('.meadow')
 m.players.forEach((p,i)=>{
  p.el=$$('.chaser')[i];p.spr=p.el.querySelector('.sprite')
  p.tag=p.el.querySelector('.tokenLabel');p.line=p.el.querySelector('.catchLine')
  p.figure=p.el.querySelector('.catchFigure')
 })
 initRace()
 mountBell(m)
 for(let i=0;i<6;i++)rainDrop(6+i*8,i<3?capWord(m.words[i])[0]:null)
 capHud();renderCatch()
}
function stick(i){
 return '<div data-stick="'+i+'" class="stick side'+match.players[i].id+'"><span>▲</span><span>◀</span><span>▶</span><span>▼</span><b>'+(i+1)+'P</b></div>'
}
function nextChoices(i){
 const pre=match.prefix[match.coop?0:i]
 return [...new Set(match.words.map(capWord).filter((s,k)=>mayCollect(match,k,i)&&s.startsWith(pre)).map(s=>s[pre.length]).filter(Boolean))]
}
function capTip(){
 if(match.king)return '大王の雷をよけて、最後の１語を完成させよう！'
 if(match.coop&&!isCPU(1))return '３秒以内に交代して取ると、パワー２倍！'
 if(match.coop&&isCPU(1)&&!match.helpReady)return 'きみが１文字取ったら、CPU も手伝うよ！'
 if(!settings.level)return '光る文字を集めて、雲はダッシュで倒そう！'
 return 'お題を１つ選んで、文字を順に集めよう！'
}
function lightDrop(d){
 const a=!settings.level&&nextChoices(0).includes(d.c)
 const b=!settings.level&&!isCPU(1)&&nextChoices(1).includes(d.c)
 d.el.classList.toggle('wanted',a||b)
 if(a||b)d.el.style.setProperty('--shine',a&&b||match.coop?'#ffe179':colors[match.players[a?0:1].id])
}
function capHud(){
 const m=match
 $('.quests').innerHTML=m.words.map((w,k)=>{
  const letters=capWord(w)
  const owner=m.reserved[k]
  const active=m.prefix.some((s,j)=>s&&mayCollect(m,k,j)&&letters.startsWith(s))
  const tiles=[...letters].map((l,i)=>{
   const [a,b]=m.prefix.map((s,j)=>mayCollect(m,k,j)&&s.length>i&&letters.startsWith(s))
   const picked=m.coop&&a?(m.owners[i]===1?'two':'one'):a&&b?'joint':a?'one':b?'two':''
   const display=picked||settings.level===0||settings.level===1&&!i
   const next=m.prefix.some((s,j)=>mayCollect(m,k,j)&&(!j||!isCPU(1)&&!m.coop)&&i===s.length&&letters.startsWith(s))
   return '<span class="'+picked+(!picked&&next?' due':'')+'">'+(display?l:'')+'</span>'
  }).join('')
  const attr=owner==null?'':' reserved" style="--keep:'+colors[m.players[owner].id]
  return '<div class="quest'+(active?' collecting':'')+attr+'"><div>'+w.ja+'</div><div style="--count:'+letters.length+'">'+tiles+'</div>'+heldMark(m,k)+'</div>'
 }).join('')
 $('.quests').style.setProperty('--one',colors[m.players[0].id]);$('.quests').style.setProperty('--two',colors[m.players[1].id])
 $$('.teamMeter').forEach((el,i)=>{
  const side=m.coop?0:i,count=m.score[side],prefix=m.prefix[side]
  const stars=el.querySelector('b')
  if(stars.dataset.count!==String(count)){
   stars.dataset.count=String(count)
   stars.setAttribute('aria-label',count+' / '+m.goal)
   stars.innerHTML=Array.from({length:m.goal},(_,k)=>'<i class="'+(k<count?'lit':'')+'">'+icon('star')+'</i>').join('')
  }
  const hint=!settings.level&&!isCPU(i)
  const now=el.querySelector('strong')
  if(m.score.includes(m.goal))now.textContent=count>=m.goal?'ゴール！':count+'語完成'
  else now.innerHTML=hint?'<small>つぎ</small>'+nextChoices(i).map(c=>'<i>'+c+'</i>').join(''):prefix||'<small>'+(isCPU(i)?'CPU':(i+1)+'P')+'</small>'
 })
 for(const d of m.drops)lightDrop(d)
}
function capNote(s,win=false){
 if(!win&&match.timeNote>2.4)return
 $('#capMemo').textContent=s;$('#capMemo').classList.toggle('celebration',win);match.timeNote=win?3.5:2.4
}
function rainDrop(y=0,force=null){
 const m=match,needs=shuffle([...new Set([...nextChoices(0),...nextChoices(1)])])
 const absent=needs.filter(c=>!m.drops.some(d=>d.c===c&&d.y<89))
 const mix=jp()?kana:abc
 const c=force||absent[0]||(Math.random()<.63?needs[0]:mix[Math.floor(Math.random()*mix.length)])
 const lanes=m.king?[7,18,29,71,82,93]:[7,19,31,43,55,67,79,91]
 const lane=shuffle(lanes).sort((a,b)=>Math.min(...m.drops.map(d=>Math.hypot(d.x-b,(d.y-y)*.8)))-Math.min(...m.drops.map(d=>Math.hypot(d.x-a,(d.y-y)*.8))))[0]
 const el=document.createElement('div')
 el.className='drop gem'+m.sequence++%4;el.textContent=c;el.style.left=lane+'%';m.arena.append(el)
 const d={x:lane,y,c,el,speed:12+Math.random()*2}
 m.drops.push(d)
 lightDrop(d)
}
function discard(d){
 d.el.remove();const i=match.drops.indexOf(d)
 if(i>=0)match.drops.splice(i,1)
}
function replaceQuest(index){
 const m=match
 for(let j=0;j<m.pool.length;j++){
  const w=m.pool[m.cursor++%m.pool.length]
  if(m.words.every(t=>t!==w&&!w.en.startsWith(t.en)&&!t.en.startsWith(w.en))){m.words[index]=w;return}
 }
}
// Decide contacts on the same board before either player replaces a card.
// Rank still settles a contested gem, and co-op shares a single prefix.
function resolveContacts(m,contacts){
 const picks=[]
 for(const hit of contacts.sort((a,b)=>a.rank-b.rank)){
  if(picks.some(q=>q.p===hit.p||q.d===hit.d))continue
  if(hit.p.go?.valid&&!hit.correct)continue
  picks.push(hit)
  if(m.coop||picks.length===2)break
 }
 if(!picks.length)return
 // Keep reading order stable even when two catches have different distances.
 picks.sort((a,b)=>a.p.i-b.p.i)
 grab(picks[0].p,picks[0].d,picks[1])
}
function takeLetter(m,p,d){
 const i=m.coop?0:p.i,prev=m.prefix[i],prefix=prev+d.c
 const targets=m.words.map((w,k)=>mayCollect(m,k,i)&&capWord(w).startsWith(prefix)?k:-1).filter(k=>k>=0)
 p.go=null;p.jump=.43;p.lock=.5;p.ai=m.coop?1.5:[2.5,1.65,.9][settings.level]
 if(!targets.length){
  fx('bad');m.prefix[i]=prev.slice(0,-1);m.errors[i]++;p.el.classList.add('wrong');p.oops=stageTime+.67
  if(m.coop){m.owners.pop();m.helpReady=false}
  capNote(names[p.id]+'　「'+d.c+'」は違うよ。'+(prev?'１文字戻るよ！':'もう一度！'))
  discard(d);wobble($$('.teamMeter')[p.i])
  return
 }
 m.prefix[i]=prefix
 const linked=chargeLetter(m,p)
 if(m.coop){
  m.owners.push(p.i);m.helpReady=p.i===0
  if(!p.i)m.players[1].ai=1.05
 }
 const index=targets.find(k=>capWord(m.words[k])===prefix)
 for(const k of targets)flyLetter(p,d.el,$$('.quests > .quest')[k].children[1].children[prev.length],d.c)
 stardust(d.el,p.id,index!=null);discard(d)
 if(index==null){
  if(linked)capNote('リレー成功！　パワー２倍 ＆ ダッシュ回復')
  else{fx('coin',Math.min(6,prev.length));capNote(names[p.id]+'　'+prefix+'　キャッチ！')}
  return
 }
 const word=m.words[index],review=!!m.errors[i]||(!m.coop&&isCPU(i))
 p.cheer=stageTime+1;m.score[i]++;m.errors[i]=0
 m.history.push({word,review,side:i})
 return {p,word,review,side:i,index}
}
function grab(p,d,other=null){
 const m=match,hits=[{p,d}]
 if(other)hits.push(other)
 const done=hits.map(h=>takeLetter(m,h.p,h.d)).filter(Boolean)
 if(!m.coop)for(const h of hits)if(!done.some(f=>f.p===h.p))releaseCards(m,h.p.i)
 capHud()
 if(!done.length)return
 const completed=new Map(),studyWords=new Map()
 for(const f of done){
  const tile=$$('.quests > .quest')[f.index]
  tile.classList.add('complete')
  completed.set(f.index,{tile,side:f.side})
  // Two stars can represent a single study item. Don't let a clean
  // second catch erase the other person's error, or count a CPU attempt.
  if(m.coop||!isCPU(f.side))studyWords.set(f.word,studyWords.get(f.word)||f.review)
 }
 for(const [word,review] of studyWords)markStudy(word,review)
 const first=done[0],w=first.word
 capNote(done.length===2?'ふたり同時に完成！　★ ＋１ずつ':'★ '+names[first.p.id]+'　'+w.ja+' ＝ '+w.en+'　完成！',true)
 fx('point');pronounce(w)
 if(settings.voice&&done[1]&&done[1].word!==w){
  audioPlayer.onended=()=>{if(scene==='play'&&match===m&&!modal)pronounce(done[1].word)}
 }
 const winners=done.filter(f=>m.score[f.side]>=m.goal)
 if(winners.length){
  m.phase='celebrate';m.finishers=winners;m.draw=winners.length===2
  m.wait=m.episode!=null?1.55:m.draw?3.55:2.9
  m.burstAt=m.wait-.43
  lastStrike(m,winners[0].p);releaseAll();return
 }
 for(const f of done)m.prefix[f.side]=''
 m.owners=[];m.helpReady=false
 for(const [index,f] of completed)settleWord(m,index,f.side)
 if(!m.king&&m.goal===5&&m.score.includes(4))summonKing()
 capHud()
 for(const [index,{tile}] of completed){
  $$('.quests > .quest')[index].append(tile)
  setTimeout(()=>tile.remove(),950)
 }
}
function catchTitle(m){
 return m.draw?'同時ゴール！':m.coop?'大王を撃退！':playerName(m.score[0]>m.score[1]?0:1)+'の勝ち！'
}
function showCatchFinish(m){
 const wordCard=f=>{
  const w=f.word
  return '<div class="catchAnswer side'+f.p.id+'"><strong>'+ (jp()?w.ja:w.en) +'</strong><span>'+(jp()?w.en:w.ja)+'</span></div>'
 }
 const panels=m.draw?m.finishers.map(f=>'<div class="catchPair side'+f.p.id+'">'+hero(f.p.id)+wordCard(f)+'</div>').join(''):
  '<div class="catchSolo">'+(m.coop||m.score[0]===m.goal?hero(m.players[0].id):'')+wordCard(m.finishers[0])+(m.coop||m.score[1]===m.goal?hero(m.players[1].id):'')+'</div>'
 m.arena.insertAdjacentHTML('beforeend','<div class="catchFinish" role="status"><strong>'+icon('star')+catchTitle(m)+icon('star')+'</strong><div class="catchPodium">'+panels+'</div><button class="soft" data-do="catchResult">結果へ　›</button></div>')
 m.podium=$('.catchFinish')
 m.cast=m.podium.querySelectorAll('.sprite')
 for(const el of m.cast)stardust(el,+el.classList.contains('h1'),true)
}
function skipCatchFinish(){
 if(scene==='play'&&mode==='catch'&&!modal&&match.phase==='celebrate'&&match.podium)arcadeResults()
}

function catchPlayer(p,dt){
 const m=match
 p.jump=Math.max(0,p.jump-dt);p.lock=Math.max(0,p.lock-dt);p.ai=Math.max(0,p.ai-dt)
 p.cool=Math.max(0,p.cool-dt);p.shield=Math.max(0,p.shield-dt)
 if(p.lock<=0)p.el.classList.remove('wrong')
 if(p.stun){p.stun=Math.max(0,p.stun-dt);p.moving=false;return}
 let dx=0,dy=0
 for(const a of arcHeld.values())if(a.i===p.i){dx+=vectors[a.key][0];dy+=vectors[a.key][1]}
 if(p.move){dx=p.move[0];dy=p.move[1]}
 let speed=dt*(p.power.time?69:53)
 if(isCPU(p.i)){
  const want=nextChoices(p.i)
  const choice=m.drops.filter(d=>want.includes(d.c)&&d.y<90).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]
  p.go=p.ai<=0&&(!m.coop||m.helpReady&&!m.players[0].go?.track)&&choice?{x:choice.x,y:range(choice.y+10,16,91)}:null
  speed=dt*(m.coop?25:[21,30,40][settings.level])
 }
 if(dashStep(p,dx,dy,dt))return
 if(p.go?.track){
  if(!m.drops.includes(p.go.track)||p.go.valid&&!nextChoices(p.i).includes(p.go.track.c))p.go=null
  else p.go.y=range(p.go.track.y+5,15,91)
 }
 if(dx||dy)p.go=null
 else if(p.go){
  dx=p.go.x-p.x;dy=p.go.y-p.y
  if(Math.abs(dx)+Math.abs(dy)<.25){dx=dy=0;if(!p.go.track)p.go=null}
 }
 const mag=Math.hypot(dx,dy*.68)
 p.moving=mag>.03
 if(p.moving)p.activeUntil=m.elapsed+1.1
 if(mag>.03){
  p.vx=dx/mag;p.vy=dy/mag
  if(p.go)speed=Math.min(mag,speed)
  p.x=range(p.x+dx*speed/mag,5,95);p.y=range(p.y+dy*speed/mag,15,91)
  p.face=Math.abs(dx)>Math.abs(dy)*.7?(dx>0?3:1):dy<0?2:0
 }else p.face=0
}
function catchStep(dt){
 const m=match
 if(m.phase==='ready'){
  m.wait-=dt
  if(m.wait<=0){m.phase='running';$('.startSign').remove();fx('go')}return
 }
 if(m.phase==='celebrate'){
  m.wait-=dt;for(const p of m.players)p.jump=Math.max(0,p.jump-dt)
  if(m.wait<=0)arcadeResults()
  else if(m.episode==null&&!m.podium&&m.wait<m.burstAt-.73)showCatchFinish(m)
  return
 }
 m.elapsed+=dt;m.spawn-=dt;m.timeNote-=dt
 if(m.timeNote<0&&m.timeNote+dt>=0){$('#capMemo').textContent=capTip();$('#capMemo').classList.remove('celebration')}
 for(const power of m.powers)power.time=Math.max(0,power.time-dt)
 for(const p of m.players)catchPlayer(p,dt)
 if(m.king)kingStep(dt);else stormStep(dt)
 if(m.spawn<=0&&m.drops.length<10){rainDrop();m.spawn=.69}
 const wide=m.wide
 for(const d of [...m.drops]){
  d.y+=dt*d.speed
  if(d.y>104)discard(d)
 }
 // Resolve intentional targets before incidental overlaps, once per player.
 const contacts=[]
 for(const p of m.players){
  if(p.lock>0||p.stun||isCPU(p.i)&&(p.ai>0||m.coop&&(!m.helpReady||m.players[0].go?.track)))continue
  if(m.coop&&isCPU(1)&&!p.i&&!p.moving&&!p.go?.track&&m.elapsed>(p.activeUntil??0))continue
  const want=nextChoices(p.i)
  for(const d of m.drops){
   if(p.go?.track&&p.go.track!==d)continue
   const dist=Math.hypot((d.x-p.x)/(wide?4.2:7.3),(d.y-p.y+5)/(wide?10:6.8))
   const ok=want.includes(d.c)
   if(dist>=(ok&&p.power.time?1.85:1))continue
   // Never penalize standing still. In guide mode only lit letters count.
   if(!ok&&(p.burst||p.power.time||isCPU(p.i)||!settings.level||(!p.moving&&!p.go?.track)))continue
   contacts.push({p,d,correct:ok,rank:dist+(ok?0:2)+(p.go?.track?0:1)})
  }
 }
 if(contacts.length)resolveContacts(m,contacts)
 if(m.phase!=='running')return
 const needed=[...new Set([...nextChoices(0),...nextChoices(1)])]
 if(m.spawn<.4&&needed.some(c=>!m.drops.some(d=>d.c===c&&d.y<87))){
  if(m.drops.length>=10){
   const old=m.drops.filter(d=>!needed.includes(d.c)&&m.players[0].go?.track!==d).sort((a,b)=>b.y-a.y)[0]
   if(old)discard(old)
  }
  if(m.drops.length<10){rainDrop();m.spawn=.71}
 }
}
// Collision and steering always use p.x/p.y. The foot rings keep those
// horizontal positions, even when two figures share a landing spot.
function catchFigures(m){
 const [a,b]=m.players,w=m.arena.clientWidth,h=m.arena.clientHeight
 const s=a.el.offsetWidth,tagW=Math.max(a.tag.offsetWidth,b.tag.offsetWidth),tagH=a.tag.offsetHeight
 if(!s||!w||!h)return
 const inset=Math.max(s*.46,tagW/2+4)
 const pair=m.players.map(p=>{
  const x=w*p.x/100,y=h*p.y/100
  const cy=Math.min(y,h-s*.48-tagH-4)
  const t=p.jump/.43,rise=4*t*(1-t)*Math.min(s*.34,Math.max(0,cy-s*.46))
  return {p,x,y,cx:range(x,inset,w-inset),cy,rise}
 })
 const [u,v]=pair
 const dx=u.x-v.x,previous=m.leftActor
 // Retain the last side through tiny changes of direction at a crossing.
 if(m.leftActor==null||Math.abs(dx)>s*.09)m.leftActor=+(dx>0)
 if(previous!==m.leftActor){
  m.arena.style.setProperty('--left-ring',colors[m.players[m.leftActor].id])
  m.arena.style.setProperty('--right-ring',colors[m.players[1-m.leftActor].id])
 }
 const above=Math.min(u.cy,v.cy),below=u.cy>v.cy?u:v
 const near=range((s*1.19+tagH+below.rise-(below.cy-above))/(s*.32),0,1)
 const gap=near*Math.max(s*.78,tagW+5)
 const compact=near*range(1-Math.abs(dx)/s,0,1)
 if(Math.abs(u.cx-v.cx)<gap){
  const middle=range((u.cx+v.cx)/2,inset+gap/2,w-inset-gap/2)
  pair[m.leftActor].cx=middle-gap/2
  pair[1-m.leftActor].cx=middle+gap/2
 }
 // Pass around each other instead of instantly switching sides. This
 // uses the same paused clock as the poses and never creates a jump.
 if(previous!=null&&previous!==m.leftActor&&(a.moving||b.moving||a.burst||b.burst)&&Math.abs(dx)<gap){
  m.cross={start:stageTime,upper:+(u.cy>v.cy)}
 }
 if(m.cross){
  const t=(stageTime-m.cross.start)/.15
  if(reduced.matches||t>=1||!near||m.phase!=='running')m.cross=null
  else{
   const top=pair[m.cross.upper],low=pair[1-m.cross.upper]
   const offset=(u.cx-v.cx)*(.5+.5*Math.cos(Math.PI*t))
   u.cx-=offset;v.cx+=offset
   const height=Math.max(0,s*.86+top.cy-low.cy)*Math.sin(Math.PI*t)
   const room=Math.max(0,top.cy-top.rise-s*.46)
   const down=Math.min(height-Math.min(height/2,room),h-s*.48-tagH-4-low.cy)
   top.step=-Math.min(room,height-down);low.step=down
  }
 }
 const shared=Math.abs(dx)<s*.19&&Math.abs(u.cy-v.cy)<s*.13
 for(const {p,x,y,cx,cy,rise,step=0} of pair){
  const offset=cx-x,feet=cy-y
  p.figure.style.translate=offset+'px '+(feet+step)+'px'
  p.figure.style.setProperty('--figure-scale',1-.14*compact)
  p.spr.style.translate='0 '+(-rise)+'px'
  p.el.style.setProperty('--foot-lift',-feet+'px')
  p.el.classList.toggle('shareRing',shared)
  p.line.style.width=Math.hypot(offset,step)+'px'
  p.line.style.rotate=Math.atan2(step,offset)+'rad'
 }
}
function showBoltWarning(m,p){
 const danger=m.king?.phase==='charge'&&inThunderLane(p,m.king)
 const ready=!!(danger&&p.button&&!p.cool&&!p.stun&&!p.burst)
 if(danger===p.inLane&&ready===p.canCounter)return
 p.inLane=danger;p.canCounter=ready
 p.el.classList.toggle('inLane',danger)
 p.tag.setAttribute('aria-label',p.tag.textContent+(danger?' 雷の予告範囲':''))
 if(!p.button)return
 p.button.classList.toggle('counterReady',ready)
 p.button.querySelector('span').firstChild.data=ready?'反撃！':'ダッシュ'
 p.button.setAttribute('aria-label',(p.i+1)+'P ダッシュ'+(ready?'で反撃':''))
}

function renderCatch(){
 const m=match
 if(!m.podium)catchFigures(m)
 renderRace()
 if(m.king)renderKing(m.king)
 if(m.podium){
  for(const el of m.cast)pose(el,0,0,'wave')
  return
 }
 const target=m.players[0].go?.track
 if(m.target!==target){m.target?.el.classList.remove('targeted');target?.el.classList.add('targeted');m.target=target}
 for(const d of m.drops)d.el.style.top=d.y+'%'
 for(const p of m.players){
  p.el.classList.toggle('striding',!!p.moving&&!p.jump)
  p.el.style.left=p.x+'%';p.el.style.top=p.y+'%';p.el.style.zIndex=5+Math.round(p.y)
  showBoltWarning(m,p)
  const won=m.phase==='celebrate'&&(m.coop||m.score[p.i]===m.goal)
  const action=won?'wave':p.stun||p.oops>stageTime?'surprise':p.burst||p.moving?'run':p.cheer>stageTime?'smile':'idle'
  pose(p.spr,p.burst?0:p.jump,p.face,action)
 }
}
function arcadeLoop(dt,now){
 if(mode==='catch')match.wide=match.arena.clientWidth>match.arena.clientHeight*1.25
 while(dt>0&&scene==='play'&&match.phase!=='answer'){
  let step=Math.min(dt,.014);puzzling()?puzzleStep(step):catchStep(step);dt-=step
 }
 if(scene==='play'&&match.phase!=='answer')puzzling()?renderPuzzle():renderCatch()
}
function arcadeResults(){
 if(match.episode!=null)return chapterResults()
 const m=match;setScene('results')
 const puz=puzzling(),best=puz?m.score[0]===m.deck.length:m.coop||m.draw||m.score[0]>m.score[1]
 const head=puz?(best?'全問正解！':'パズルの結果'):catchTitle(m)
 const sum=puz?m.score[0]+' / '+m.deck.length+' 問正解　'+m.points+' 点':m.coop?'ふたりの星　★ ５':playerName(0)+'　★ '+m.score[0]+'　―　★ '+m.score[1]+'　'+playerName(1)
 $('#panel').innerHTML=`<section class="card results">${backButton}<div class="endPic" style="background-image:url(${ART[best?'encore':'bellCover']})"></div>
 ${title(head,sum)}${puz?'':raceTally(m)}<div class="reviewList arcadeList${puz?'':' catchList'}">${m.history.map(h=>'<div><b class="'+(puz&&h.review?'repeat':'')+'">'+(puz?(h.review?'復習':'★'):m.coop?'★':isCPU(h.side)?'CPU':names[m.players[h.side].id])+'</b><strong>'+(jp()?h.word.ja:h.word.en)+'</strong><span>'+(jp()?h.word.en:h.word.ja)+'</span>'+voiceButton(h.word)+'</div>').join('')}</div>
 <div class="endBtns"><button class="soft" data-do="again">もう一度</button>${puz&&m.history.some(h=>h.review)?'<button class="soft" data-do="retry">復習</button>':''}<button class="soft" data-do="${m.practice?'returnBook':'settings'}">${m.practice?(jp()?'ことば帳へ':'単語帳へ'):'設定へ'}</button></div></section>`
 if(!puz){
  const list=$('.catchList')
  for(const f of m.finishers||[]){
   const row=Array.from(list.children).findLast((row,i)=>m.history[i].side===f.side)
   if(row)row.classList.add('finishWord','side'+f.p.id)
  }
  list.scrollTop=list.scrollHeight
 }
 fx(best?'end':'point')
}


function clearArcade(){
 arcHeld.clear()
 for(const p of match?.players||[]){
  // Pause freezes explicit taps. Held direction keys are always released.
  if(p.route&&match.phase==='running'){p.plan=null;continue}
  p.go=null;p.move=null;p.auto=false;p.plan=null;p.sprint=false
  if(p.route){
   p.route.length=0;match.cells[p.goal]?.classList.remove('aim')
   p.goal=-1;showRoute()
  }
 }
 $$('.stick b').forEach(b=>b.style.translate='')
}
function arcadeControls(){
 const ready=()=>special()&&scene==='play'&&!modal&&['ready','running'].includes(match.phase)
 const press=(token,key,i)=>{
  if(!ready())return
  if(puzzling())puzzleMove(key)
  if(key!=='jump')arcHeld.set(token,{key,i})
 }
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(mode==='catch'&&scene==='play'&&match.podium&&!modal&&['Enter','NumpadEnter','Space'].includes(e.code)){
   // The results screen also uses Enter to start another game.
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)skipCatchFinish()
   return
  }
  if(!ready())return
  if(puzzling()&&e.code==='Backspace'){
   e.preventDefault()
   if(!e.repeat)puzzleUndo()
   return
  }
  const k=e.code,key=({KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ArrowUp:'up',ArrowDown:'down',ArrowRight:'right',ArrowLeft:'left',Space:'jump',Enter:'jump',NumpadEnter:'jump'})[k]
  if(!key)return
  if(key==='jump'&&!puzzling()){
   e.preventDefault()
   if(!e.repeat)onDash(+(settings.players===2&&k!=='Space'))
   return
  }
  e.preventDefault()
  if(!e.repeat)press(k,key,+(!puzzling()&&settings.players===2&&k.startsWith('Arrow')))
 })
 window.addEventListener('keyup',e=>arcHeld.delete(e.code))
 const moveStick=(el,e)=>{
  const p=match.players[+el.dataset.stick],r=el.getBoundingClientRect()
  let x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
  const mag=Math.hypot(x,y)
  p.move=mag<.06?[0,0]:[x,y]
  const k=Math.max(1,mag/.31);el.querySelector('b').style.translate=x*r.width/k+'px '+y*r.height/k+'px'
 }
 const follow=e=>{
  const r=match.arena.getBoundingClientRect()
  const pointed=document.elementFromPoint(e.clientX,e.clientY)
  const found=match.drops.find(d=>d.el===pointed)
  if(found){
   const valid=nextChoices(0).includes(found.c)
   if(!settings.level&&!valid){capNote('光る文字をねらってみよう！');return}
   match.players[0].go={valid,x:found.x,y:range(found.y+5,15,91),track:found};return}
  match.players[0].go={x:range((e.clientX-r.left)*100/r.width,5,95),y:range((e.clientY-r.top)*100/r.height+6,15,91)}
 }
 document.addEventListener('pointerdown',e=>{
  if(!ready())return
  // Two fingers can suppress both browser clicks. Register each touch once.
  const tile=puzzling()&&e.pointerType==='touch'&&e.target.closest('[data-cell]')
  if(tile){
   e.preventDefault();initAudio();fx('tap');puzzleGo(+tile.dataset.cell);return
  }
  const dash=e.target.closest('[data-sprint]')
  if(dash){e.preventDefault();onDash(+dash.dataset.sprint);return}
  if(e.target.closest('.storm')&&settings.players===1){e.preventDefault();onDash(0,true);return}
  const arrow=e.target.closest('[data-pad]'),stick=e.target.closest('[data-stick]'),arena=e.target.closest('.meadow')
  const el=arrow||stick||arena
  if(!el)return
  e.preventDefault();el.setPointerCapture(e.pointerId)
  if(arrow)press('pad'+e.pointerId,el.dataset.pad,0)
  else if(stick)moveStick(stick,e)
  else if(settings.players===1){match.touch={x:e.clientX,y:e.clientY};follow(e)}
 })
 document.addEventListener('pointermove',e=>{
  if(!ready()||!e.target.hasPointerCapture?.(e.pointerId))return
  if(e.target.matches('.stick'))moveStick(e.target,e)
  if(e.target.matches('.meadow')&&settings.players===1){
   const t=match.touch
   if(t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>9)follow(e)
  }
 })
 for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,e=>{
  arcHeld.delete('pad'+e.pointerId)
  if(ready()&&e.target.matches?.('.stick')){
   match.players[+e.target.dataset.stick].move=null;e.target.querySelector('b').style.translate=''
  }
 })
}

// The storm crosses one lane at a time. Its warning stripe and every cooldown
// use gameplay time, so pausing freezes both the telegraph and the hit window.
const stormArt=`<svg viewBox="0 0 132 103" class="stormArt" aria-hidden="true">
 <g stroke-linejoin="round" stroke-linecap="round">
 <g stroke="#33164f" stroke-width="5" fill="#ffbf47">
 <path d="M40 60 24 87l13-4-5 16 30-27ZM80 69l-2 19 12-4 4 15 11-30Z"/>
 </g>
 <path fill="#fff3a8" d="M47 69 31 84l10-4-5 11 17-19m32-3-3 15 10-5 2 13 6-22"/>
 <path fill="#b993ff" stroke="#2c164c" stroke-width="6" d="M30 77C1 80-1 41 23 36 20 11 47 6 58 16 70-4 102 5 103 30c30-4 35 43 7 44-9 13-29 13-39 6C55 92 35 88 30 77Z"/>
 <path fill="#7047be" d="M28 74C6 74 2 45 27 41 22 20 50 15 59 27 73 5 101 17 98 39 120 29 134 63 108 69 102 81 83 83 71 74 53 87 37 83 28 74Z"/>
 <path fill="#432570" d="M16 58q8 14 23 4c13 8 38 7 52-4 14 9 24 3 29-4 0 8-5 14-14 15-8 12-24 13-35 5-20 13-34 8-42-1Q18 71 16 58"/>
 <path d="M34 29q4-7 12-6m23-6q9-7 20-1" stroke="#f7d4ff" stroke-width="5" fill="none"/>
 <g fill="#fffa94" stroke="#37164f" stroke-width="3"><path d="M32 36 58 47C51 61 31 55 32 36ZM99 36 73 47C80 61 100 55 99 36Z"/></g>
 <path d="M46 44v4m39-4v4" stroke="#381946" stroke-width="6"/>
 <path fill="#ef5c92" stroke="#2c1744" stroke-width="3" d="M51 57q14 7 29-1-13 25-29 1Z"/>
 <path fill="#fffdf2" d="M55 59l8 2-4 5Zm14 2 8-3-4 8Z"/>
 <path d="m30 55 6 2m60-1 6-2" stroke="#ff9bc8" stroke-width="4"/>
 </g></svg>`
const bolt='<svg viewBox="0 0 28 32" class="bolt" aria-hidden="true"><path d="M13 2 4 18h9l-3 12 14-18h-9l6-10Z" fill="currentColor" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>'
function dashButton(i){
 return '<button class="dashKey side'+match.players[i].id+'" data-sprint="'+i+'" aria-label="'+(i+1)+'P ダッシュ">'+bolt+'<span>ダッシュ<small>'+(i?'Enter':'Space')+'</small></span></button>'
}
function raceControls(){
 const solo=isCPU(1)
 return '<div class="catchFoot '+(solo?'solo':'duo')+'">'+stick(0)+(solo?'':dashButton(0))+
 '<div class="callout"><div id="capMemo" role="status">'+capTip()+'</div><small>'+(solo?'矢印キー・WASD・タップで移動':'1P は WASD　／　2P は矢印キー')+'　雲にはダッシュ！</small></div>'+
 (solo?dashButton(0):dashButton(1)+stick(1))+'</div>'
}
function initRace(){
 const m=match
 m.clockEl=$('#raceClock')
 m.cloud={x:0,y:0,dx:1,delay:1.75,tell:0,live:false,wave:0,el:$('.storm'),lane:$('.warning')}
 m.powers=m.players.map(()=>({fuel:0,time:0,count:0}))
 for(const p of m.players){
  p.power=m.powers[m.coop?0:p.i]
  Object.assign(p,{cool:0,burst:0,stun:0,shield:0,smash:0,vx:p.i?-1:1,vy:0})
  p.button=$('[data-sprint="'+p.i+'"]')
  p.gauge=$$('.fuel')[p.i];p.bar=p.gauge.querySelector('i')
 }
}
function floatPrize(p,words,hit=false){
 const flash=document.createElement('span')
 flash.className='prize'+(hit?' stunned':'')
 flash.textContent=words
 flash.style.left=range(p.x,16,84)+'%'
 flash.style.top=range(p.y-13,12,78)+'%'
 match.arena.append(flash)
 setTimeout(()=>flash.remove(),900)
}
function powerUp(p,n){
 const power=p.power
 if(power.time>0)return
 power.fuel+=n
 if(power.fuel<3){updateBell(match);return}
 power.fuel=0;power.time=5;power.count++
 updateBell(match)
 fx('fever');floatPrize(p,'FEVER！')
}
function onDash(i,aimCloud=false){
 if(mode!=='catch'||scene!=='play'||modal||match.phase!=='running'||isCPU(i))return
 const p=match.players[i]
 if(!p.cool&&!p.stun){p.sprint=true;p.aimCloud=aimCloud}
}
function dashStep(p,dx,dy,dt){
 const c=match.cloud
 if(p.sprint){
  p.sprint=false
  const band=match.king
  if(band?.phase==='charge'&&inThunderLane(p,band)&&!dx&&!dy)dx=p.x>50?-1:1
  const near=Math.hypot(c.x-p.x,(c.y-p.y)*.68)<38
  if((c.live||c.tell)&&(p.aimCloud||near&&!dx&&!dy)){
   dx=c.x-p.x+c.dx*2;dy=c.y-p.y
  }
  if(!dx&&!dy){dx=p.vx;dy=p.vy}
  const mag=Math.hypot(dx,dy*.68)||1
  p.vx=dx/mag;p.vy=dy/mag
  p.burst=.225;p.cool=1.35;p.go=null;p.ghost=0
  fx('sprint')
 }
 if(!p.burst)return false
 const step=Math.min(dt,p.burst)
 p.burst-=step
 p.x=range(p.x+step*137*p.vx,5,95);p.y=range(p.y+step*137*p.vy,15,91)
 p.activeUntil=match.elapsed+1.1
 p.face=Math.abs(p.vx)>Math.abs(p.vy)*.7?(p.vx>0?3:1):p.vy<0?2:0
 p.ghost-=dt
 if(!reduced.matches&&p.ghost<=0){
  p.ghost=.045
  const trail=document.createElement('i')
  trail.className='jet side'+p.id
  trail.style.left=p.x+'%';trail.style.top=p.y+'%'
  match.arena.append(trail)
  setTimeout(()=>trail.remove(),240)
 }
 return true
}
function retireCloud(c){
 c.live=false;c.tell=0;c.el.hidden=c.lane.hidden=true;c.delay=1.8
}
function stormStep(dt){
 const m=match,c=m.cloud
 if(c.delay>0){
  c.delay-=dt
  if(c.delay>0)return
  const leader=m.players[c.wave%2]
  c.dx=c.wave++%2===0?1:-1
  c.y=range(leader.y,23,80);c.x=c.dx>0?8:92
  c.tell=1.25;c.el.hidden=false;c.lane.hidden=false
  c.lane.style.top=c.y+'%';c.lane.style.scale=c.dx+' 1'
  fx('warn')
  if(c.wave===1)capNote('雲をよける？　ダッシュで倒すとパワー ＋2！')
 }
 if(c.tell>0){
  c.tell=Math.max(0,c.tell-dt)
  if(!c.tell){c.live=true;c.lane.hidden=true}
 }
 if(c.live)c.x+=dt*c.dx*Math.min(24,16+c.wave*.85)
 if(c.x<-5||c.x>105){retireCloud(c);return}
 const near=m.players.filter(p=>Math.hypot((p.x-c.x)/(m.wide?5.5:10),(p.y-c.y)/(m.wide?13:7.8))<1)
 for(const p of near){
  if(!p.burst&&!p.power.time)continue
  stardust(c.el,p.id,true);retireCloud(c);p.smash++;fx('smash')
  if(p.power.time||!p.power.fuel)floatPrize(p,p.power.time?'やった！':'パワー ＋2')
  powerUp(p,2)
  return
 }
 for(const p of near){
  if(c.tell||p.shield||p.jump)continue
  p.stun=.42;p.shield=1.05;p.go=null;p.x=range(p.x+c.dx*5,5,95)
  floatPrize(p,'びりっ！',true);wobble(p.el);fx('zap')
 }
}
function renderRace(){
 const m=match,c=m.cloud
 if(m.clockEl&&m.shownSec!==Math.floor(m.elapsed)){
  m.shownSec=Math.floor(m.elapsed);m.clockEl.textContent=raceTime(m.shownSec)
 }
 if(!c.el.hidden){
  c.el.style.left=c.x+'%';c.el.style.top=c.y+'%'
  c.el.classList.toggle('warningPhase',!!c.tell)
  c.el.style.setProperty('--dir',c.dx)
 }
 for(const p of m.players){
  const hot=!!p.power.time
  p.el.classList.toggle('dashing',!!p.burst)
  p.el.classList.toggle('fever',hot)
  if(p.hot!==hot){p.hot=hot;m.arena.classList.toggle('onFire',m.powers.some(power=>power.time>0))}
  p.el.classList.toggle('shocked',!!p.shield)
  if(p.button){
   p.button.classList.toggle('charging',!!p.cool)
   p.button.style.setProperty('--ready',Math.round(100*(1-p.cool/1.35))+'%')
  }
  p.gauge.classList.toggle('fire',hot)
  const charge=Math.round(hot?p.power.time*20:p.power.fuel*100/3)
  if(charge!==p.charge){p.bar.style.width=charge+'%';p.charge=charge}
 }
}

function raceTime(s){
 return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
}
function raceTally(m){
 const s=settings
 let result=''
 if(m.coop){
  const key=[memoryKey,'crown',s.subject,s.grade,s.group,s.level,s.players].join(':')
  let best=0
  try{
   best=Number(localStorage.getItem(key))
   if(!best||m.elapsed<best)localStorage.setItem(key,String(m.elapsed))
  }catch{}
  const timeLabel=best&&m.elapsed<best?'新記録！':best?'ベスト '+raceTime(best):'クリア！'
  result='<span>'+raceTime(m.elapsed)+'　'+timeLabel+'</span>'
 }
 const kills=m.players.reduce((n,p)=>n+p.smash,0)
 const fever=m.powers.reduce((n,p)=>n+p.count,0)
 const bonus=m.coop?'リレー '+m.relays+'回':'反撃 '+(m.king?.parries||0)+'回'
 return '<div class="raceResult">'+result+'<span class="counterStat">'+bonus+'</span>'+'<span>'+stormArt+' × '+kills+'</span><span>'+bolt+'フィーバー '+fever+'回</span></div>'
}
