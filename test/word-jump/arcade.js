// Original jumping animation and two free-movement games.
function pose(el,remaining,face=0){
 if(!artPreload.jump?.naturalWidth)remaining=0
 const key=remaining>0?(remaining>.378||remaining<.042?'bend':remaining>.145?'leap':'land'):'walk'
 if(el.dataset.frame!==key){el.dataset.frame=key}
 const x=remaining>0?(key==='bend'?0:key==='leap'?50:100):face*100/3
 if(el.dataset.col!==String(x)){el.style.backgroundPositionX=x+'%';el.dataset.col=x}
}
const special=()=>mode==='puzzle'||mode==='catch',puzzling=()=>mode==='puzzle';
const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',kana='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽっゃゅょ'
const arcHeld=new Map()
function arcadeKeys(){
 if(puzzling())return '矢印キーか WASD で上下左右に移動。<br>スペースか Enter でジャンプ。文字を直接タップしても OK！'
 return (settings.players===1?'矢印キーか WASD で上下左右に移動。<br>広場をタップしても移動できるよ。':'1P は WASD、2P は矢印キーで上下左右に移動。<br>タッチは下のスティックを動かそう。')+'<br>文字に近づくと自動でジャンプ！'
}
function arcadeSetup(keep){
 const old=$('#panel').scrollTop
 if(!keep)setScene('setup')
 const s=settings,puz=puzzling()
 $('#panel').innerHTML=`<section class="card menu choices ${puz?'riddle':'skyfall'}">${backButton}
 <h2>${icon(puz?'bulb':'star')}${puz?'ことばパズル':'星ふりキャッチ'}</h2>
 <div class="sub">${puz?'ひとりで挑戦！　好きな順に文字を当てて、ことばを開こう。':'３つのお題から好きなものをねらって、降る文字を順番に取ろう。'}</div>
 <div class="duet">${[0,1].map(i=>'<button class="person" data-do="pick" data-key="first" data-value="'+i+'" aria-pressed="'+(s.first===i)+'">'+hero(i)+'<span>'+(s.first===i?'1P　':puz?'':s.players===1?'CPU　':'2P　')+names[i]+'</span></button>').join('')}
 <div class="duetControls">${puz?'<div class="pick">'+pill('blind',0,'お題あり')+pill('blind',1,'文字数だけ')+'</div><div class="note">'+(s.blind?'お題も音声もなしで推理！':jp()?'漢字から読みを考えよう':'日本語から英単語を考えよう')+'</div>':'<div class="pick">'+pill('players',1,'ひとり＋CPU')+pill('players',2,'ふたり')+'</div><div class="pick">'+pill('pair',0,'対戦')+pill('pair',1,'協力')+'</div>'}</div></div>
 <div class="gradeRow"><b>${subjectName()}のレベル</b><div class="pick grades">${grades.map((t,i)=>pill('grade',i,t)).join('')}</div></div>
 <h3>テーマ</h3><div class="pick groups">${themes[s.subject][s.grade].map((t,i)=>pill('group',i,t)).join('')+pill('group',6,'おまかせ')}</div>
 ${puz?'':'<h3>ヒントの量</h3><div class="pick">'+levels.map((t,i)=>pill('level',i,t)).join('')+'</div>'}
 <div class="rulebook">${puz?'同じ文字はまとめて開くよ。１問につきミスは10回まで。<br>間違いが少ないほど高得点！':(s.pair?'ふたりで１つの答えを作り、５語完成でクリア！':'相手より先に５語完成で勝ち！')+'　違う文字を取ると集め直し。'}</div>
 <button class="primary ${puz?'red':'blue'}" data-do="start">${icon('play')}スタート<small>${puz?'全10問':'５語ゴール'}</small></button>
 <div class="keyNote">${arcadeKeys()}</div></section>`
 if(keep)$('#panel').scrollTop=old
}
function startArcade(replay){
 stopVoice();releaseAll()
 let pool=shuffle(wordList.filter(w=>w.subject===settings.subject&&w.grade===settings.grade&&(settings.group===6||settings.group===w.group)))
 pool.sort((a,b)=>(stats[a.en]?.seen||0)-(stats[b.en]?.seen||0))
 const deck=replay||pool.slice(0,10)
 match={deck,pool,phase:'loading',used:new Set(),players:[],history:[],points:0,score:[0,0],coop:!puzzling()&&!!settings.pair,elapsed:0}
 setScene('play');beat=tickMusic=0
 if(puzzling())puzzleRound();else beginCatch()
}
function markStudy(w,review){
 const rec=stats[w.en]||{seen:0,good:0};rec.seen++;if(!review)rec.good++
 rec.review=review;stats[w.en]=rec;save()
}
function arcHeader(label,center){
 return '<div class="arcHead"><div><b>'+label+'</b><small>'+subjectName()+'・'+grades[settings.grade]+'</small></div><span>'+center+'</span><button class="round" data-do="pause" aria-label="ひとやすみ">'+icon('pause')+'</button></div>'
}
function arcSky(place){
 $('#sky').style.backgroundImage='linear-gradient(#0b082ab5, #0f0b2b55 50%, #130c37a8),url('+ART[place]+')'
}
function puzzleRound(){
 releaseAll();stopVoice()
 const m=match,idx=m.history.length,w=m.deck[idx],letters=w.en.toUpperCase(),answerSet=[...new Set(letters)]
 const board=jp()?shuffle([...answerSet,...shuffle([...kana].filter(c=>!answerSet.includes(c))).slice(0,26-answerSet.length)]):[...abc]
 board.push('?')
 const p={x:4,y:2,tx:4,ty:2,face:0,jump:0,auto:false,id:settings.first,repeat:0}
 Object.assign(m,{w,idx,letters,board,tried:new Set(),miss:0,players:[p],phase:'running',wait:0,msg:'',heard:false,highlight:-1})
 arcSky(['moonHall','arena2','arena4','arena5','arena3','frostLibrary'][w.group])
 const hint=settings.blind?letters.length+' 文字のなぞ':w.ja+(w.en==='いちにち'?'（期間）':'')
 $('#playfield').innerHTML=`<div class="matchBoard arcBoard puzzleRoom">
 ${arcHeader('ことばパズル','第 '+(idx+1)+' 問 / '+m.deck.length)}
 <div class="riddleHud"><div class="lifeline"><small>残りチャンス</small><div id="lives"></div></div><div class="riddlePrompt">${hint}</div><div class="pointText"><small>スコア</small><b id="points">${m.points} 点</b></div></div>
 <div id="puzzleWord" class="slots" style="--slotScale:${Math.min(1,7/letters.length)}"></div>
 <div class="tower side${p.id}">${[0,1,2].map((row)=>'<div class="floor">'+board.slice(row*9,row*9+9).map((l,k)=>'<button data-do="cell" class="cell" data-cell="'+(row*9+k)+'" aria-label="'+(l==='?'?'ヒント':l)+'">'+(l==='?'?icon('bulb'):l)+'</button>').join('')+'</div>').join('')}
 <div id="climber">${hero(p.id)}</div></div>
 <div class="puzzleFoot"><span id="riddleNote" role="status">上下左右に歩いて、ジャンプで文字を取ろう！</span>
 <button class="soft" data-do="solve">答えを見る</button></div>
 <div class="pControls">${['left','up','down','right','jump'].map((v,i)=>'<button data-pad="'+v+'" aria-label="'+['左','上','下','右','ジャンプ'][i]+'" class="padkey">'+(i===4?icon('jump')+'ジャンプ':icon(i===0?'left':'right'))+'</button>').join('')}</div>
 </div>`
 p.el=$('#climber');p.spr=p.el.querySelector('.sprite');m.cells=$$('.cell');puzzleDisplay();renderPuzzle()
}
function puzzleDisplay(){
 const m=match
 $('#lives').innerHTML=Array.from({length:10},(_,k)=>'<i class="'+(k<10-m.miss?'lit':'')+'"></i>').join('')
 $('#puzzleWord').innerHTML=[...m.letters].map(ch=>'<span class="slot '+(m.tried.has(ch)?'filled':'')+'" style="--tone:'+colors[settings.first]+'">'+(m.tried.has(ch)?ch:'')+'</span>').join('')
}
function puzzleGo(k){
 const m=match;if(!puzzling()||m?.phase!=='running'||modal||k<0||k>=27)return
 const p=m.players[0];if(p.jump)return
 p.tx=k%9;p.ty=Math.floor(k/9);p.auto=true
}
const vectors={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}
function puzzleMove(key){
 const p=match.players[0]
 if(p.jump)return
 if(key==='jump'){p.auto=true;return}
 const [x,y]=vectors[key];p.tx=range(p.tx+x,0,8);p.ty=range(p.ty+y,0,2);p.auto=false;p.repeat=.235
}
function puzzlePick(){
 const m=match,p=m.players[0],k=p.ty*9+p.tx;
 let c=m.board[k],note=$('#riddleNote')
 if(c==='?'){
  c=[...m.letters].find(l=>!m.tried.has(l));m.heard=true;m.miss++;note.textContent='ヒントで「'+c+'」を開いたよ。チャンス −1'
 }else if(m.tried.has(c)){note.textContent='「'+c+'」はもう選んだよ。ほかの文字を選ぼう！';return}
 else if(!m.letters.includes(c)){m.miss++;note.textContent='「'+c+'」は入っていないよ。チャンス −1'}
 else{
  const n=[...m.letters].filter(l=>l===c).length
  note.textContent=n>1?'「'+c+'」が '+n+' か所に入ったよ！':'「'+c+'」が入ったよ！'
 }
 const ok=m.letters.includes(c),cell=m.cells[m.board.indexOf(c)]
 m.tried.add(c);cell.classList.add(ok?'found':'miss');cell.setAttribute('aria-label',c+(ok?' 正解':' 使用済み'))
 fx(ok?'coin':'bad');puzzleDisplay()
 if([...m.letters].every(l=>m.tried.has(l)))endPuzzle(true)
 else if(m.miss>=10)endPuzzle(false)
}
function endPuzzle(solved){
 const m=match;if(m.phase!=='running')return
 const bonus=solved?Math.max(10,100-10*m.miss):0
 m.points+=bonus;m.score[0]+=Number(solved);m.phase='celebrate';m.wait=.76
 const review=!solved||m.miss>0||m.heard
 m.msg=solved?'完成！　+'+bonus+'点':m.miss>=10?'チャンス終了':'答えを確認しよう'
 $('#points').textContent=m.points+' 点';$('#riddleNote').textContent=m.msg
 m.history.push({word:m.w,review});markStudy(m.w,review);releaseAll();fx(solved?'point':'miss')
}
function puzzleStep(dt){
 const m=match,p=m.players[0]
 if(m.phase==='celebrate'){p.jump=Math.max(0,p.jump-dt);m.wait-=dt;if(m.wait<=0)answer();return}
 if(p.jump>0){p.jump=Math.max(0,p.jump-dt);if(!p.hit&&p.jump<=.245){p.hit=true;puzzlePick()}return}
 let dx=p.tx-p.x,dy=p.ty-p.y
 const dist=Math.hypot(dx,dy);p.face=0
 if(dist>.001){
  const frac=Math.min(1,dt*(p.auto?13:8)/dist);p.x+=dx*frac;p.y+=dy*frac
  p.face=Math.abs(dx)>Math.abs(dy)?(dx>0?3:1):dy<0?2:0
 }else if(p.auto){p.x=p.tx;p.y=p.ty;jump(p)}
 else{
  p.repeat-=dt
  if(p.repeat<=0){let a=[...arcHeld.values()].findLast(a=>a.key!=='jump')
   if(a){puzzleMove(a.key);p.repeat=.01}
  }
 }
}
function renderPuzzle(){
 const m=match,p=m.players[0],t=p.jump/.43,a=range(4*t*(1-t),0,1)
 p.el.style.left=(p.x+.5)*100/9+'%';p.el.style.top=((p.y+1)*100/3-1.1-a*4.6)+'%'
 pose(p.spr,p.jump,p.face)
 const k=Math.round(p.y)*9+Math.round(p.x)
 if(m.highlight!==k){m.cells[m.highlight]?.classList.remove('marked');m.highlight=k;m.cells[k]?.classList.add('marked')}
}

// Catch uses logical percentage coordinates so a resize never moves a player's target.
const capWord=w=>w.en.toUpperCase()
function beginCatch(){
 const m=match;
 Object.assign(m,{phase:'ready',wait:1.75,words:m.pool.slice(0,3),cursor:3,drops:[],spawn:0,sequence:0,prefix:['',''],errors:[0,0],memo:'',timeNote:0})
 m.players=[0,1].map(i=>({i,id:i?1-settings.first:settings.first,x:i?72:28,y:77,face:0,jump:0,lock:0,go:null,ai:1,move:null}))
 arcSky('arena5')
 $('#playfield').innerHTML=`<div class="matchBoard arcBoard catchRoom">
 ${arcHeader('星ふりキャッチ',m.coop?'協力 ・ ５語でクリア':'対戦 ・ ５語先取')}
 <div class="quests"></div>
 <div class="capScores">${m.players.map(p=>'<div class="teamMeter side'+p.id+'"><span>'+names[p.id]+'</span><b></b><strong></strong></div>').join('')}</div>
 <div class="meadow">${m.players.map(p=>'<div class="chaser side'+p.id+'"><span class="tokenLabel">'+(isCPU(p.i)?'CPU':(p.i+1)+'P')+'</span>'+hero(p.id)+'</div>').join('')}<div class="startSign">よーい！</div></div>
 <div class="catchFoot">${stick(0)}<div><div id="capMemo" role="status">３つのうち、どのことばから始めても OK！</div><small>${settings.players===1?'矢印キー・WASD・タップで移動':'1P は WASD　／　2P は 矢印キー'}　近づくと自動キャッチ</small></div>${isCPU(1)?'<div class="botMark">'+icon('paw')+' CPU</div>':stick(1)}</div></div>`
 m.arena=$('.meadow');m.players.forEach((p,i)=>{p.el=$$('.chaser')[i];p.spr=p.el.querySelector('.sprite')})
 for(let i=0;i<6;i++)rainDrop(6+i*8,i<3?capWord(m.words[i])[0]:null)
 capHud();renderCatch()
}
function stick(i){
 return '<div data-stick="'+i+'" class="stick side'+match.players[i].id+'"><span>▲</span><span>◀</span><span>▶</span><span>▼</span><b>'+(i+1)+'P</b></div>'
}
function nextChoices(i){
 const pre=match.prefix[match.coop?0:i]
 return [...new Set(match.words.map(capWord).filter(s=>s.startsWith(pre)).map(s=>s[pre.length]).filter(Boolean))]
}
function capHud(){
 const m=match
 $('.quests').innerHTML=m.words.map(w=>{
 const letters=capWord(w)
 return '<div class="quest"><div>'+w.ja+'</div><div style="--count:'+letters.length+'">'+[...letters].map((l,i)=>{
 const hits=m.prefix.map(s=>s.length>i&&letters.startsWith(s))
 const display=hits[0]||hits[1]||settings.level===0||settings.level===1&&!i
 return '<span class="'+(hits[0]&&hits[1]?'joint':hits[0]?'one':hits[1]?'two':'')+'">'+(display?l:'')+'</span>'
 }).join('')+'</div></div>'
 }).join('')
 $('.quests').style.setProperty('--one',colors[m.players[0].id]);$('.quests').style.setProperty('--two',colors[m.players[1].id])
 $$('.teamMeter').forEach((el,i)=>{
 el.querySelector('b').textContent='★ '+m.score[m.coop?0:i]+' / 5'
 el.querySelector('strong').textContent=m.prefix[m.coop?0:i]||'…'
 })
 if(settings.level===0){
  for(const d of m.drops)d.el.classList.toggle('wanted',nextChoices(0).includes(d.c)||(!m.coop&&!isCPU(1)&&nextChoices(1).includes(d.c)))
 }
}
function capNote(s){
 $('#capMemo').textContent=s;match.timeNote=2.4
}
function rainDrop(y=0,force=null){
 const m=match,needs=shuffle([...new Set([...nextChoices(0),...nextChoices(1)])])
 const absent=needs.filter(c=>!m.drops.some(d=>d.c===c&&d.y<89))
 const mix=jp()?kana:abc
 const c=force||absent[0]||(Math.random()<.63?needs[0]:mix[Math.floor(Math.random()*mix.length)])
 const lane=shuffle([7,19,31,43,55,67,79,91]).sort((a,b)=>Math.min(...m.drops.map(d=>Math.hypot(d.x-b,(d.y-y)*.8)))-Math.min(...m.drops.map(d=>Math.hypot(d.x-a,(d.y-y)*.8))))[0]
 const el=document.createElement('div')
 el.className='drop gem'+m.sequence++%4;el.textContent=c;el.style.left=lane+'%';m.arena.append(el)
 const d={x:lane,y,c,el,speed:12+Math.random()*2}
 m.drops.push(d)
 if(settings.level===0&&[...nextChoices(0),...(!isCPU(1)?nextChoices(1):[])].includes(c))el.classList.add('wanted')
}
function discard(d){
 d.el.remove();const i=match.drops.indexOf(d)
 if(i>=0)match.drops.splice(i,1)
}
function replaceQuest(index){
 const m=match
 for(let j=0;j<m.pool.length;j++){
  const w=m.pool[m.cursor++%m.pool.length]
  if(!m.words.includes(w)){m.words[index]=w;return}
 }
}
function grab(p,d){
 const m=match,i=m.coop?0:p.i,prev=m.prefix[i],prefix=prev+d.c
 discard(d);p.go=null;p.jump=.43;p.lock=.56;p.ai=m.coop?1.5:[2.5,1.65,.9][settings.level]
 if(!m.words.some(w=>capWord(w).startsWith(prefix))){
  fx('bad');m.prefix[i]='';m.errors[i]++;p.el.classList.add('wrong')
  capNote(names[p.id]+'　「'+d.c+'」が違うよ。最初からもう一度！')
 }else{
  fx('coin',Math.min(6,prev.length));m.prefix[i]=prefix
  const index=m.words.findIndex(w=>capWord(w)===prefix)
  if(index>=0){
   const w=m.words[index],review=!!m.errors[i]||(!m.coop&&isCPU(i))
   m.history.push({word:w,review,side:i});m.score[i]++;m.prefix[i]='';m.errors[i]=0
   if(m.coop||!isCPU(i))markStudy(w,review)
   capNote('★ '+names[p.id]+'　'+w.ja+' ＝ '+w.en+'　完成！');fx('point');pronounce(w)
   if(m.score[i]>=5){m.phase='celebrate';m.wait=1.35;releaseAll();capHud();return}
   replaceQuest(index)
   if(!m.coop&&!m.words.some(t=>capWord(t).startsWith(m.prefix[1-i])))m.prefix[1-i]=''
  }else capNote(names[p.id]+'　'+prefix+'　キャッチ！')
 }
 capHud()
}
function catchPlayer(p,dt){
 const m=match
 p.jump=Math.max(0,p.jump-dt);p.lock=Math.max(0,p.lock-dt);p.ai=Math.max(0,p.ai-dt)
 if(p.lock<=0)p.el.classList.remove('wrong')
 let dx=0,dy=0
 for(const a of arcHeld.values())if(a.i===p.i){dx+=vectors[a.key][0];dy+=vectors[a.key][1]}
 if(p.move){dx=p.move[0];dy=p.move[1]}
 let speed=dt*53
 if(isCPU(p.i)){
  const want=nextChoices(p.i)
  const choice=m.drops.filter(d=>want.includes(d.c)&&d.y<90).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]
  p.go=p.ai<=0&&choice?{x:choice.x,y:range(choice.y+10,16,91)}:null
  speed=dt*(m.coop?25:[21,30,40][settings.level])
 }
 if(p.go?.track){
  if(!m.drops.includes(p.go.track))p.go=null
  else p.go.y=range(p.go.track.y+5,15,91)
 }
 if(dx||dy)p.go=null
 else if(p.go){
  dx=p.go.x-p.x;dy=p.go.y-p.y
  if(Math.abs(dx)+Math.abs(dy)<.25){dx=dy=0;p.go=null}
 }
 const mag=Math.hypot(dx,dy*.68)
 if(mag>.03){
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
  if(m.wait<=0)arcadeResults();return
 }
 m.elapsed+=dt;m.spawn-=dt;m.timeNote-=dt
 if(m.timeNote<0&&m.timeNote+dt>=0)$('#capMemo').textContent='上のお題を１つ選び、文字を左から順に取ろう！'
 for(const p of m.players)catchPlayer(p,dt)
 if(m.spawn<=0&&m.drops.length<10){rainDrop();m.spawn=.69}
 const wide=m.wide
 for(const d of [...m.drops]){
  d.y+=dt*d.speed
  if(d.y>104){discard(d);continue}
  const colliders=[]
  for(const p of m.players){
   if(p.lock>0||isCPU(p.i)&&(p.ai>0||!nextChoices(p.i).includes(d.c)))continue
   const dist=Math.hypot((d.x-p.x)/(wide?4.2:7.3),(d.y-p.y+5)/(wide?10:6.8))
   if(dist<1)colliders.push({p,dist})
  }
  if(colliders.length){colliders.sort((a,b)=>a.dist-b.dist);grab(colliders[0].p,d);if(m.phase!=='running')return}
 }
 const needed=[...new Set([...nextChoices(0),...nextChoices(1)])]
 if(m.spawn<.4&&needed.some(c=>!m.drops.some(d=>d.c===c&&d.y<87))){
  if(m.drops.length>=10){const old=m.drops.find(d=>!needed.includes(d.c)&&d.y>56);if(old)discard(old)}
  if(m.drops.length<10){rainDrop();m.spawn=.71}
 }
}
function renderCatch(){
 const m=match
 for(const d of m.drops)d.el.style.top=d.y+'%'
 for(const p of m.players){
  p.el.style.left=p.x+'%';p.el.style.top=p.y+'%';p.el.style.zIndex=5+Math.round(p.y)
  const t=p.jump/.43;p.spr.style.translate='0 '+(-4*t*(1-t)*34)+'%';pose(p.spr,p.jump,p.face)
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
 const m=match;setScene('results')
 const puz=puzzling(),best=puz?m.score[0]===m.deck.length:m.coop||m.score[0]>m.score[1]
 const head=puz?(best?'全問正解！':'パズルの結果'):m.coop?'ふたりでクリア！':playerName(m.score[0]>m.score[1]?0:1)+'の勝ち！'
 const sum=puz?m.score[0]+' / '+m.deck.length+' 問正解　'+m.points+' 点':m.coop?'ふたりの星　★ ５':playerName(0)+'　★ '+m.score[0]+'　―　★ '+m.score[1]+'　'+playerName(1)
 $('#panel').innerHTML=`<section class="card results">${backButton}<div class="endPic" style="background-image:url(${ART[best?'encore':'bellCover']})"></div>
 ${title(head,sum)}<div class="reviewList arcadeList">${m.history.map(h=>'<div><b class="'+(puz&&h.review?'repeat':'')+'">'+(puz?(h.review?'復習':'★'):m.coop?'★':names[m.players[h.side].id])+'</b><strong>'+(jp()?h.word.ja:h.word.en)+'</strong><span>'+(jp()?h.word.en:h.word.ja)+'</span>'+voiceButton(h.word)+'</div>').join('')}</div>
 <div class="endBtns"><button class="soft" data-do="again">もう一度</button>${puz&&m.history.some(h=>h.review)?'<button class="soft" data-do="retry">復習</button>':''}<button class="soft" data-do="settings">設定へ</button></div></section>`
 fx(best?'end':'point')
}


function clearArcade(){
 arcHeld.clear()
 for(const p of match?.players||[]){p.go=null;p.move=null;p.auto=false}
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
  if(!ready()||e.ctrlKey||e.altKey||e.metaKey)return
  const k=e.code,key=({KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ArrowUp:'up',ArrowDown:'down',ArrowRight:'right',ArrowLeft:'left',Space:'jump',Enter:'jump',NumpadEnter:'jump'})[k]
  if(!key||key==='jump'&&!puzzling())return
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
  const found=match.drops.find(d=>d.el===e.target||d.el===document.elementFromPoint(e.clientX,e.clientY))
  if(found){match.players[0].go={x:found.x,y:range(found.y+5,15,91),track:found};return}
  match.players[0].go={x:range((e.clientX-r.left)*100/r.width,5,95),y:range((e.clientY-r.top)*100/r.height+6,15,91)}
 }
 document.addEventListener('pointerdown',e=>{
  if(!ready())return
  const arrow=e.target.closest('[data-pad]'),stick=e.target.closest('[data-stick]'),arena=e.target.closest('.meadow')
  const el=arrow||stick||arena
  if(!el)return
  e.preventDefault();el.setPointerCapture(e.pointerId)
  if(arrow)press('pad'+e.pointerId,el.dataset.pad,0)
  else if(stick)moveStick(stick,e)
  else if(settings.players===1)follow(e)
 })
 document.addEventListener('pointermove',e=>{
  if(!ready()||!e.target.hasPointerCapture?.(e.pointerId))return
  if(e.target.matches('.stick'))moveStick(e.target,e)
  if(e.target.matches('.meadow')&&settings.players===1)follow(e)
 })
 for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,e=>{
  arcHeld.delete('pad'+e.pointerId)
  if(ready()&&e.target.matches?.('.stick')){
   match.players[+e.target.dataset.stick].move=null;e.target.querySelector('b').style.translate=''
  }
 })
}
