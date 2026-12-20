let lastFrame=0,held=new Map();
const range=(n,lo,hi)=>Math.max(lo,Math.min(n,hi)),isCPU=i=>i===1&&settings.players===1;
function playerName(i){return names[i?1-settings.first:settings.first]}
function startMatch(deck,episode=null){
 match={episode,jumpMode:mode,history:[],used:new Set(),score:[0,0],deck,phase:'loading',players:[]};
 setScene('play');beat=0;tickMusic=0;beginRound()
}
function makeBoards(w){
 const alphabet=jp()?'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽっゃゅょ':'ABCDEFGHIJKLMNOPQRSTUVWXYZ',out=[];
 let pos=-1;
 for(const ch of w){
  const bag=shuffle([...new Set([...w])].filter(k=>k!==ch)).slice(0,2)
  for(const l of shuffle([...alphabet])){if(bag.length>=4)break;if(!bag.includes(l)&&l!==ch)bag.push(l)}
  const row=shuffle(bag);pos=shuffle([0,1,2,3,4].filter(i=>i!==pos))[0];row.splice(pos,0,ch);out.push(row)
 }
 return out
}
function player(i){
 return {i,id:i===0?settings.first:1-settings.first,x:2,goal:2,auto:false,jump:0,stun:0,hit:false,dir:0,done:0,errors:0,misses:0,helped:0,reveal:false,step:0,aiDelay:0,won:false,queued:false,reserve:null,relayFlash:0}
}
function beginRound(){
 stopVoice();releaseAll();
 const m=match,idx=m.history.length,w=m.deck[idx],coop=mode==='coop',letters=w.en.toUpperCase(),L=letters.length;
 const duration=coop&&(m.episode!=null||!settings.clock)?0:Math.ceil(10+L*[3.4,2.9,2.55][settings.level]);
 m.relayCount=0;m.slip=null
 Object.assign(m,{w,idx,letters,coop,duration,left:duration,phase:'ready',progress:0,heard:false,start:coop?idx%2:0,players:[player(0),player(1)],boards:makeBoards(letters),elapsed:0,countdown:1.95,msg:'',outcome:[],clockValue:-1,flash:0})
 $('#sky').style.backgroundImage='linear-gradient(180deg,#0d0d2fba,#1106294d 46%,#0e0a26a1),url('+ART[m.episode!=null?chapters[m.episode].place:locations[jp()?(w.group+3*(w.grade%2))%6:w.group]]+')'
 const role=i=>isCPU(i)?'CPU':(i+1)+'P';
 $('#playfield').innerHTML=`<div class="matchBoard ${coop?'together':'race'}">
 <div class="gameBar"><div class="modeLabel">${icon(coop?'team':'battle')}${coop?'協力':'対戦'}<small>${subjectName()}・${grades[w.grade]}</small></div>
 <div class="roundNum">第 ${idx+1} 問 <small> / ${m.deck.length}</small></div>
 <div class="timer"><span id="clock"></span></div><button class="round" aria-label="ひとやすみ" data-do="pause">${icon('pause')}</button></div>
 <div class="timeTrack"><div id="bar"></div><div id="mouse"></div></div>
 <div class="prompt"><div class="ask"><span class="${w.ja.length>8?'longPrompt':''}">${w.ja}${jp()&&w.ja==='一日'?'<small>期間</small>':''}</span>${voiceButton(w)}</div>
 <div id="signal" aria-live="polite"></div></div>
 ${coop?'<div class="relay"><div id="shared" class="slots"></div><b class="teamStar">'+icon('star')+' '+m.score[0]+' / '+Math.ceil(m.deck.length*.6)+'</b></div>':''}
 <div class="fields">${m.players.map((p,i)=>`<section class="lane side${p.id}" id="lane${i}">
 <div class="who"><span class="role">${role(i)}</span><b>${names[p.id]}</b>
 <div class="points">${coop?'<strong class="turn"></strong>':Array.from({length:m.deck.length},(_,j)=>'<i class="'+(m.score[i]>j?'got':'')+'">'+icon('star')+'</i>').join('')}</div>
 ${isCPU(i)?'<small class="cpu">自動</small>':'<button data-do="hint" data-id="'+i+'" class="hint">'+icon('bulb')+'ヒント</button>'}</div>
 ${coop?'':'<div id="slots'+i+'" class="slots"></div>'}
 <div class="stage">
 <div class="tiles"></div><div class="ground"></div>
 <div class="runner">${hero(p.id)}</div><div class="shadow"></div>
 <div class="feedback"></div></div>
 <div class="controls">${isCPU(i)?'<span class="cpuText">'+icon('paw')+' コンピューター</span>':[['left',i?'←':'A'],['jump',i?'↑':'W'],['right',i?'→':'D']].map(([key,letter])=>'<button class="padkey" data-do="control" data-id="'+i+'" data-key="'+key+'" aria-label="'+role(i)+' '+({left:'左',jump:'ジャンプ',right:'右'})[key]+'">'+icon(key)+'<small>'+letter+'</small></button>').join('')}</div>
 </section>`).join('')}</div>
 <div class="playTip">${settings.players===1?'← → で移動　↑ でジャンプ':'1P　A・D で移動 ／ W でジャンプ　　 2P　←・→ で移動 ／ ↑ でジャンプ'}<span>${coop?'　✦　次の文字を先にタップで予約！':'　✦　文字をタップしても OK！'}</span></div>
 </div>`
 if(!m.duration)$('.timeTrack').classList.add('infinite')
 mountBell(m)
 m.players.forEach(p=>{
 let el=$('#lane'+p.i);p.ui={el,runner:el.querySelector('.runner'),sprite:el.querySelector('.sprite'),tiles:el.querySelector('.tiles'),feedback:el.querySelector('.feedback'),shadow:el.querySelector('.shadow'),turn:el.querySelector('.turn'),jump:el.querySelector('[data-key="jump"]')}
 });
 $('.matchBoard').style.setProperty('--slotScale',Math.min(1,7.15/L));refresh(true);drawTime();renderMotion(0);signal(jp()?'読み方を考えよう！':'よーい！');if(!jp())pronounce(w)
}
function turnIndex(){return (match.progress+match.start)%2}
function allowed(p){return !match.coop||turnIndex()===p.i}
function placeOf(p){
 const m=match;return m.coop?m.progress+(allowed(p)?0:1):p.done
}
function signal(txt){
 const s=$('#signal');if(!s||s.textContent===txt)return;s.textContent=txt
}
function objective(){
 const m=match
 if(m.coop)signal(playerName(turnIndex())+' の番！　'+(m.progress+1)+'文字目')
 else signal(jp()?'漢字の読みを ひらがなで集めよう！':'左から順に 文字を集めよう！')
}
function fillSlots(id,pos,p){
 const m=match
 $(id).innerHTML=[...m.letters].map((c,i)=>{
  const guide=settings.level===0||(settings.level===1&&i===0),known=i<pos||(p.reveal&&i===pos)
  return '<span class="slot '+(i<pos?'filled':i===pos?'now':'')+'" style="--tone:'+colors[m.coop?m.players[(m.start+i)%2].id:p.id]+'">'+(known||guide?c:'')+'</span>'
 }).join('')
}
function refresh(force=false){
 const m=match
 if(m.coop)fillSlots('#shared',m.progress,m.players[turnIndex()])
 for(const p of m.players){
  const ui=p.ui,idx=placeOf(p),active=allowed(p),row=m.boards[idx];
  if(!m.coop)fillSlots('#slots'+p.i,p.done,p)
  if(m.coop){
   ui.el.classList.toggle('waiting',!active)
   const h=ui.el.querySelector('.hint');if(h)h.disabled=!active
  }
  if(force||p.row!==idx||p.lastHint!==p.reveal){
   ui.tiles.innerHTML=(row||[]).map((c,k)=>'<button class="block'+(p.reveal&&m.letters[idx]===c?' reveal':'')+'" data-do="block" data-id="'+p.i+'" data-pos="'+k+'" '+(isCPU(p.i)?'disabled':'')+'>'+c+'</button>').join('')
   p.row=idx;p.lastHint=p.reveal;p.selection=-1
  }
 }
 if(m.coop)relayGuide()
}
// A reservation belongs to one specific upcoming row, never to the column alone.
function relayGuide(){
 const m=match,finished=m.phase==='celebrate'||m.progress>=m.letters.length
 const shared=$('#shared')
 shared.querySelector('.booked')?.classList.remove('booked')
 let pending=false,canReserve=false
 for(const p of m.players){
  const ui=p.ui,active=allowed(p),i=placeOf(p),row=m.boards[i]
  if(p.reserve&&(finished||p.reserve.row!==i||!row?.[p.reserve.col]))p.reserve=null
  const ticket=p.reserve,canBook=!finished&&!active&&!!row&&!isCPU(p.i)
  const passed=!ticket&&!active&&p.relayFlash>0
  if(canBook)canReserve=true
  ui.el.classList.toggle('hasTicket',!!ticket)
  ui.el.classList.toggle('canBook',canBook)
  ui.el.classList.toggle('passed',passed)
  if(ticket)ui.turn.textContent='「'+row[ticket.col]+'」予約中'
  else if(passed)ui.turn.textContent=p.refunded?'リレー ＋1秒':'リレー成功！'
  else ui.turn.textContent=finished?'':active?'ジャンプ！':canBook?'次を予約OK':row?'つぎの番':'応援中'
  if(ui.jump){
   ui.jump.disabled=finished||!row
   ui.jump.setAttribute('aria-label',(p.i+1)+'P '+(ticket?'予約を取り消す':canBook?'次のジャンプを予約':'ジャンプ'))
  }
  const old=ui.tiles.querySelector('.booked')
  if(old){old.classList.remove('booked');old.removeAttribute('aria-pressed')}
  if(ticket){
   pending=true
   const block=ui.tiles.children[ticket.col]
   block.classList.add('booked');block.setAttribute('aria-pressed','true')
   shared.children[i]?.classList.add('booked')
  }
 }
 const tip=finished?(m.relayCount?'リレー '+m.relayCount+' 回！':''):pending?'同じ文字をもう一度押すと予約解除':m.progress===m.letters.length-1?'あと１文字！':canReserve?'次の文字を先にタップで予約！':'相棒の番に次の文字を予約できるよ'
 $('.playTip span').textContent=tip?'　✦　'+tip:''
}
function bookJump(p,col){
 const row=placeOf(p)
 if(!match.boards[row]?.[col])return
 const cancel=allowed(p)||(p.reserve?.row===row&&p.reserve.col===col)
 p.goal=col;p.auto=p.queued=false;p.relayFlash=0
 p.reserve=cancel?null:{row,col,at:Infinity}
 relayGuide();fx(cancel?'ready':'tap')
}
function drawTime(){
 const m=match,s=Math.ceil(m.left),fraction=m.duration?m.left/m.duration:1;
 if(m.clockValue!==s){$('#clock').textContent=m.duration?s+' 秒':'∞';m.clockValue=s
 $('.gameBar').classList.toggle('urgent',m.duration>0&&s<=5)
 if(m.duration&&s<=5&&s>0)fx('ready')}
 if(m.duration){$('#bar').style.transform='scaleX('+fraction+')';$('#mouse').style.left=(100*fraction)+'%'}
}
function canAct(p){return (match?.phase==='running'||match?.phase==='ready')&&!modal&&p&&!isCPU(p.i)&&!p.stun&&(!p.jump||p.hit)}
// A hint can choose a practice position. The first actual human mistake
// takes priority, even when two players land during the same frame.
function focusLetter(m,p,at,wrong){
 if(isCPU(p.i)||m.slip?.wrong||(!wrong&&m.slip))return
 m.slip=wrong?{at,wrong}:{at}
}
function hint(id){
 const p=match.players[id]
 if(!canAct(p)||!allowed(p)||p.reveal)return
 focusLetter(match,p,placeOf(p))
 p.reveal=true;p.helped++;fx('hint');refresh()
}
function target(id,k){
 const p=match.players[id]
 if(!canAct(p)||!match.boards[placeOf(p)])return
 if(match.coop&&(!allowed(p)||p.reserve?.col===k)){bookJump(p,k);return}
 if(p.reserve){p.reserve=null;relayGuide()}
 p.goal=k;p.auto=allowed(p);p.queued=false
 if(match.phase==='ready')signal(allowed(p)?'スタートで ジャンプ！':'つぎの番を待とう')
}
function control(i,key){
 if(mode==='post')return postControl(i,key)
 if(mode==='tower')return towerInput(i,key)
 if(mode==='stairs')return stairControl(i,key)
 const p=match?.players[i]
 if(!canAct(p))return
 if(key==='jump'&&match.coop&&(!allowed(p)||p.reserve)){bookJump(p,p.goal);return}
 if(p.reserve){p.reserve=null;relayGuide()}
 if(key==='jump'){p.queued=true;p.auto=false}
 else{p.auto=false;p.queued=false;p.goal=range(p.goal+(key==='right'?1:-1),0,4);p.step=.29}
}
function jump(p){
 p.relayJump=!!p.reserve
 if(p.reserve){p.reserve=null;relayGuide()}
 p.jump=.43;p.hit=false;p.queued=p.auto=false;fx('jump')
}
function releaseAll(){
 if(mode==='tower')match?.clearAim?.()
 held.clear();if(special())clearArcade();$$('.pressed').forEach(e=>e.classList.remove('pressed'))
}
function heldDir(i){let d=0;for(const a of held.values())if(i===a.i&&a.key!=='jump')d=a.key==='right'?1:-1;return d}
function walk(p,dt){
 p.step=Math.max(0,p.step-dt);p.stun=Math.max(0,p.stun-dt)
 if(p.relayFlash>0){
  p.relayFlash=Math.max(0,p.relayFlash-dt)
  if(!p.relayFlash)relayGuide()
 }
 if(p.flash>0){p.flash-=dt;if(p.flash<=0){p.ui.feedback.className='feedback';p.ui.feedback.textContent='';p.ui.el.classList.remove('ouch')}}
 if(p.stun&&!p.jump)return
 if(p.jump>0){
  p.jump=Math.max(0,p.jump-dt)
  if(!p.hit&&p.jump<=.245){p.hit=true;hitBlock(p)}
  return
 }
 const m=match,ai=isCPU(p.i);
 if(ai&&allowed(p)){
  if(!p.aiDelay){
   const good=m.boards[placeOf(p)].indexOf(m.letters[placeOf(p)]);
   p.goal=good;p.aiDelay=m.coop?.74:([3.45,2.4,1.55][settings.level])+.2*Math.random()
  }
  p.aiDelay-=dt;
  if(p.aiDelay<=0){p.auto=true;p.aiDelay=-1}
 }
 if(p.reserve&&(p.reserve.row!==placeOf(p)||p.reserve.col!==p.goal)){
  p.reserve=null;relayGuide()
 }
 if(!ai&&!p.auto&&!p.queued&&!p.step&&!p.reserve){
  const d=heldDir(p.i)
  if(d&&Math.abs(p.goal-p.x)<.12){p.goal=range(p.goal+d,0,4);p.step=.15}
 }
 const diff=p.goal-p.x
 p.dir=Math.sign(diff)
 if(diff)p.x+=Math.sign(diff)*Math.min(Math.abs(diff),dt*(ai?4.4:6.8))
 if(Math.abs(p.x-p.goal)<.005){
  p.x=p.goal;p.dir=0;
  if((p.auto||p.queued||p.reserve&&m.elapsed>=p.reserve.at)&&allowed(p)){jump(p);p.aiDelay=0}
 }
}
function sendLetter(p,idx,block,ch){
 const slot=$(match.coop?'#shared':'#slots'+p.i).children[idx]
 flyLetter(p,block,slot,ch)
}
function flyLetter(p,block,slot,ch){
 if(!slot||!block||reduced.matches)return
 const start=block.getBoundingClientRect(),end=slot.getBoundingClientRect();
 const flyer=document.createElement('b');flyer.className='flyer';flyer.textContent=ch;
 const x=start.left+start.width/2,y=start.top+start.height/2,dx=end.left+end.width/2-x,dy=end.top+end.height/2-y
 Object.assign(flyer.style,{left:x+'px',top:y+'px',background:colors[p.id],fontSize:Math.max(16,end.height*.72)+'px'})
 $('#playfield').append(flyer);
 flyer.animate([{transform:'translate(-50%,-50%) scale(1.15)'},{transform:'translate(-50%,-50%) translate('+dx*.43+'px,'+(dy*.6-23)+'px) scale(1.18) rotate(-8deg)',offset:.45},{transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale(.92)'}],{duration:340,easing:'ease-out'}).onfinish=()=>flyer.remove()
}
function hitBlock(p){
 const m=match,idx=placeOf(p);
 if(!allowed(p)||!m.boards[idx])return
 let ch=m.boards[idx][p.goal],ok=ch===m.letters[idx];
 p.flash=ok?.53:.84;
 let out=p.ui.feedback;
 out.style.left=(10+20*p.goal)+'%';out.textContent=ok?ch+' !':'×';out.className='feedback '+(ok?'yay':'oops')
 const block=p.ui.tiles.children[p.goal];
 if(m.episode===4){
  m.chain=ok?(m.chain||0)+1:0
  m.bestChain=Math.max(m.bestChain||0,m.chain)
  updateBell(m)
 }
 if(!ok){
  if(!reduced.matches)block.animate([{translate:'0 0'},{translate:'0 -16%',background:'#ff7081'},{translate:'0 0'}],{duration:390})
  focusLetter(m,p,idx,ch)
  p.stun=1.03;p.errors++;p.misses++;p.ui.el.classList.add('ouch')
  fx('bad')
  if(p.misses>=2){p.reveal=true;refresh()}
  return
 }
 if(!reduced.matches){
  sendLetter(p,idx,block,ch)
  const stage=p.ui.el.querySelector('.stage')
  for(let i=0;i<7;i++){
   const spark=document.createElement('span');spark.className='burst';spark.innerHTML=icon('star')
   spark.style.left=(10+20*p.goal)+'%';spark.style.color=['#fff3af','#ffbd36',colors[p.id]][i%3]
   stage.append(spark);let a=i*2*Math.PI/7,amount=i%2?3.2:2.3;
   spark.animate([{transform:'translate(-50%,-50%) scale(.65)'},{opacity:1,offset:.6},{transform:'translate(-50%,-50%) translate('+Math.cos(a)*amount+'em,'+Math.sin(a)*amount+'em) rotate(95deg) scale(.28)',opacity:0}],{duration:430,easing:'ease-out'}).onfinish=()=>spark.remove()
  }
 }
 if(m.coop){
  m.progress++
  const ticket=m.players[turnIndex()].reserve
  if(ticket&&ticket.row===m.progress)ticket.at=m.elapsed+.14
  if(p.relayJump){
   m.relayCount++;p.relayFlash=.94
   p.refunded=m.duration>0&&m.left+1<=m.duration
   if(m.duration)m.left=Math.min(m.duration,m.left+1)
  }
 }
 p.done++;p.misses=0;p.reveal=false;
 fx(p.relayJump?'link':'coin',Math.min(6,idx))
 if((m.coop?m.progress:p.done)===m.letters.length){p.won=true;m.endPending=true}
 else if(m.coop)objective()
 refresh()
}
function finishRound(){
 const m=match,vs=!m.coop,[a,b]=m.players;
 m.phase='celebrate';m.delay=.78;releaseAll();
 if(m.coop)relayGuide()
 const success=a.won||b.won;
 if(vs){if(a.won)m.score[0]++;if(b.won)m.score[1]++}
 else if(success)m.score[0]++
 const win=vs?(a.won&&b.won?'ふたり同時！':playerName(a.won?0:1)+'が先に完成！'):'ふたりで完成！'
 m.msg=success?win:'時間切れ！'
 let mistakes=m.players.reduce((sum,p)=>sum+p.errors+p.helped,0)
 const review=!!(mistakes||m.heard||!success||(vs&&isCPU(1)&&!a.won))
 m.history.push({word:m.w,review,focus:m.slip?.at,wrong:m.slip?.wrong})
 updateBell(m)
 markStudy(m.w,review,m.slip)
 signal(m.msg);fx(success?'point':'miss')
 for(const p of m.players){
  p.ui.el.classList.toggle('won',vs?p.won:success)
  if(vs&&p.won){let star=p.ui.el.querySelector('.points i:not(.got)');if(star)star.classList.add('got')}
 }
 if(!vs)$('.teamStar').innerHTML=icon('star')+' '+m.score[0]+' / '+Math.ceil(m.deck.length*.6)
}
function storyArt(w,i){
 const pick={cat:'kitFriends0',fish:'kitFriends1',book:'caseSun1',map:'caseSun0',music:'caseLight0',friend:'caseLight1',snow:'caseSun2',ice:'caseFrost2',rain:'rainScenes2',star:'kitFriends3',jump:'kitFriends2',read:'caseSun1',run:'caseDusk1',sing:'rainScenes0',drink:'rainScenes3',juice:'rainScenes3',write:'caseFrost3',paper:'caseDusk2',box:'legends2'}
 const story=[
 ['kitFriends0','kitFriends1','kitFriends2','kitFriends3','kitFriends5'],
 ['caseSun3','caseLight2','caseDusk2','legends3','rainScenes3'],
 ['caseSun1','caseDusk2','caseFrost3','caseLight0','caseSun3'],
 ['legends0','legends1','legends2','kitFriends4','legends3'],
 ['kitFriends1','caseSun2','caseFrost2','rainScenes2','kitFriends3'],
 ['caseLight1','caseDusk1','caseLight0','caseLight3','caseLight2']
 ][w.group];
 const tag=[pick[w.en],...story.slice(i),...story.slice(0,i)].find(n=>n&&!match.used.has(n))||story[i%story.length]
 match.used.add(tag)
 const sheet=tag.slice(0,-1),idx=Number(tag.at(-1)),rows=sheet==='kitFriends'?3:2
 return '<div class="illustration" style="aspect-ratio:'+(rows===3?'3/2':'16/9')+';background-image:url('+ART[sheet]+');background-size:202% '+(rows*101)+'%;background-position:'+(idx%2*100)+'% '+(Math.floor(idx/2)*100/(rows-1))+'%"></div>'
}
function markedLetter(word,at){
 return [...word].map((c,i)=>i===at?'<mark>'+c+'</mark>':c).join('')
}
function answerFocus(m){
 const {at,wrong}=m.slip||{},word=capWord(m.w),correct=word[at]
 if(!wrong||!correct||wrong===correct)return ''
 const clue=postClue({word,at,correct},wrong)
 return '<div class="letterFocus"><span aria-label="'+(at+1)+'文字目、'+wrong+' から '+correct+' に直そう"><s>'+wrong+'</s>'+icon('right')+'<strong>'+correct+'</strong></span><b>'+clue+'</b></div>'
}
function answer(){
 const m=match,w=m.w;
 const focus=answerFocus(m),at=focus?m.slip.at:null
 m.phase='answer'
 let line=m.coop?'ふたりの星　★ '+m.score[0]+' / '+Math.ceil(m.deck.length*.6):playerName(0)+'　★ '+m.score[0]+'　―　★ '+m.score[1]+'　'+playerName(1);
 if(mode==='tower')line=m.coop?'完成 '+m.score[0]+' / '+m.deck.length+'　合体技 '+m.combos+' 回':line
 if(mode==='stairs')line='完成 '+m.score[0]+' / '+m.deck.length+' 問　✦　鈴 '+m.bells+' 個'
 if(mode==='puzzle')line='正解 '+m.score[0]+' / '+m.deck.length+'　✦　'+m.points+' 点';
 if(mode==='coop'&&m.relayCount)line+='　リレー '+m.relayCount+' 回'
 let next=m.history.length===m.deck.length;
 $('#playfield').insertAdjacentHTML('beforeend',`<div class="answerLayer"><section class="card answerCard">
 ${m.episode!=null?bellAnswer(m,storyArt(w,m.idx)):storyArt(w,m.idx)}
 <div class="solution">
 <h2>${m.msg}</h2><div class="note">${line}</div>${m.rush?rushAnswer(m):''}
 <div class="spelling">${jp()?w.ja:markedLetter(m.letters,at)}</div><div class="answerWord"><b lang="${jp()?'ja':'en'}" style="--size:${jp()?Math.min(2.05,17/w.en.length):Math.min(3,30/w.en.length)}em">${markedLetter(w.en,at)}</b>${voiceButton(w)}</div><div class="answerJa">${jp()?w.translation:w.ja}</div>
 ${focus}
 <div class="phrase"><div><span lang="${jp()?'ja':'en'}">${example(w)}</span>${voiceButton(w,1)}</div>${jp()?'':'<small>'+w.translation+'</small>'}</div>
 <button class="primary blue" data-do="next">${next?'結果を見る':'つぎの問題へ'}${icon('play')}</button>
 </div></section></div>`)
 $('.matchBoard').inert=true;
 pronounce(w)
}
function step(dt){
 const m=match;
 if(m.phase==='answer')return
 if(m.phase==='ready'){
  m.countdown-=dt
  if(m.countdown<=0){m.phase='running';fx('go');signal('スタート！')}
 }else if(m.phase==='running'){
  m.elapsed+=dt
  if(m.elapsed>.62&&m.elapsed-dt<=.62)objective()
  for(const p of m.players){if(!m.coop||!m.endPending)walk(p,dt)}
  if(m.duration)m.left=Math.max(0,m.left-dt)
  if(m.endPending||m.duration&&m.left<=0){m.endPending=false;finishRound()}
 }else if(m.phase==='celebrate'){
  m.delay-=dt;
  for(const p of m.players)p.jump=Math.max(0,p.jump-dt)
  if(m.delay<=0)answer()
 }
}
function renderMotion(now){
 const m=match;
 for(const p of m.players){
  const {runner,sprite,shadow,tiles}=p.ui
  const pct=(10+20*p.x)+'%',jumpT=p.jump/.43,rise=jumpT*(1-jumpT)*4;
  const bounce=p.dir?Math.abs(Math.sin(now*.017))*3:0;
  runner.style.left=shadow.style.left=pct;
  runner.style.bottom=(10+bounce)+'%';runner.style.setProperty('--rise',rise);
  const ready=m.phase==='ready'&&m.countdown<.35
  const happy=m.phase==='celebrate'&&(p.won||m.coop&&m.players.some(a=>a.won))
  const state=happy?'wave':p.stun?'surprise':ready?'place':p.dir?'run':p.reserve?'place':p.relayFlash?'wave':p.flash>0?'smile':'idle'
  pose(sprite,p.jump,p.dir?(p.dir===1?3:1):0,state);
  shadow.style.opacity=String(.65-rise*.45)
  const select=Math.round(p.x);
  if(p.selection!==select){
   tiles.querySelector('.selected')?.classList.remove('selected');
   tiles.children[select]?.classList.add('selected');p.selection=select
  }
 }
}
function loop(now){
 const diff=Math.max(0,Math.min(.16,(now-lastFrame)/1000));lastFrame=now;
 if(modal==='wordMemo'&&!document.hidden)drawMemoActor(now)
 if(!modal&&!document.hidden){
  stageTime+=diff
  if(scene==='home')welcome()
  if(scene==='book'&&study.cards)studyPose()
  if(scene==='tale'&&reading)taleMotion()
 }
 if(!modal&&scene==='play'&&!document.hidden&&match.phase!=='answer'){
  if(mode==='post'){postTick(match,diff);musicStep();requestAnimationFrame(loop);return}
  if(mode==='tower'){towerLoop(diff);musicStep();requestAnimationFrame(loop);return}
  if(mode==='stairs'){
   let remaining=diff
   while(remaining>0&&match.phase!=='answer'){const amount=Math.min(.014,remaining);stepStairs(amount);remaining-=amount}
   if(match.phase!=='answer')drawStairs()
   musicStep();requestAnimationFrame(loop);return
  }
  if(special()){arcadeLoop(diff,now);musicStep();requestAnimationFrame(loop);return}
  let dt=diff;
  while(dt>0){let d=Math.min(.012,dt);step(d);dt-=d}
  if(match.phase!=='answer'){drawTime();renderMotion(now)}
  musicStep()
 }
 requestAnimationFrame(loop)
}
function keyMap(code){
 if(mode==='tower'&&['KeyF','ShiftLeft','ShiftRight','Slash'].includes(code)){
  return {i:settings.players===1?0:Number(code==='ShiftRight'||code==='Slash'),key:'guard'}
 }
 const rightHand=code.startsWith('Arrow')||code==='Enter'||code==='NumpadEnter'
 const key=mode==='tower'&&['KeyS','ArrowDown'].includes(code)?'down':({KeyA:'left',KeyD:'right',KeyW:'jump',Space:'jump',ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',Enter:'jump',NumpadEnter:'jump'})[code];
 return key?{i:settings.players===1?0:+rightHand,key}:null
}
function press(token,a){
 // Two fingers on the same jump pad are one press. The other player's
 // jump, directional input and shield remain independent.
 if(mode==='tower'&&a.key==='jump'&&token.startsWith('touch')){
  for(const [other,key] of held)if(other.startsWith('touch')&&key.i===a.i&&key.key==='jump')return
 }
 held.set(token,a);control(a.i,a.key)
 document.querySelector('[data-do="control"][data-id="'+a.i+'"][data-key="'+a.key+'"]')?.classList.add('pressed')
}
function release(token){
 const a=held.get(token);if(!a)return;held.delete(token);
 document.querySelector('[data-do="control"][data-id="'+a.i+'"][data-key="'+a.key+'"]')?.classList.remove('pressed')
}
function hookControls(){
 document.addEventListener('keydown',ev=>{
  if(ev.altKey||ev.ctrlKey||ev.metaKey)return
  if(studyKeys(ev)||readKeys(ev))return
  const k=ev.code
  if(k==='Escape'&&!ev.repeat){
   ev.preventDefault()
   if(modal)closeModal()
   else if(scene==='play'&&match.phase!=='answer')pause()
   else if(scene!=='play')setScene('home')
   return
  }
  if(modal)return
  if(scene==='play'){
   if(match.phase==='answer'){
    if((k==='Enter'||k==='Space')&&!ev.repeat&&document.activeElement.tagName!=='BUTTON'){ev.preventDefault();$('[data-do="next"]').click()}
    return
   }
   if(k==='KeyP'&&!ev.repeat){pause();return}
   if(k==='KeyQ'&&mode==='tower'&&match.passButton){
    ev.preventDefault();if(!ev.repeat){initAudio();towerPass()}return
   }
   if(special())return;
   const a=keyMap(k);
   if(a){ev.preventDefault();if(!ev.repeat){initAudio();press(k,a)}}return
  }
  if(ev.target.tagName==='SELECT')return
  if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(k)){
   const items=$$(scene==='home'?'#modes button, #subject button':'#panel button').filter(x=>!x.disabled)
   if(items.length){ev.preventDefault();const cur=items.indexOf(document.activeElement);items[cur<0?0:(cur+(k==='ArrowDown'||k==='ArrowRight'?1:-1)+items.length)%items.length].focus()}
  }else if(k==='Enter'&&document.activeElement.tagName!=='BUTTON'&&!ev.repeat){
   const item=$(scene==='results'&&mode==='post'?'[data-do=postAgain]':scene==='home'?'[data-do="tower"]':scene==='setup'?'[data-do="start"]':scene==='results'?'[data-do="again"]':'#panel .back')
   if(item){ev.preventDefault();item.click()}
  }
 })
 window.addEventListener('keyup',e=>release(e.code))
 document.addEventListener('pointerdown',e=>{
  const block=e.target.closest('[data-do="block"]');
  if(block&&!block.disabled&&e.pointerType==='touch'&&scene==='play'&&!modal&&!block.closest('[inert]')){
   e.preventDefault();initAudio();target(+block.dataset.id,+block.dataset.pos);return
  }
  const el=e.target.closest('[data-do="control"]')
  if(!el||el.disabled||modal||scene!=='play')return;
  e.preventDefault();initAudio();
  el.setPointerCapture(e.pointerId);press('touch'+e.pointerId,{i:+el.dataset.id,key:el.dataset.key})
 })
 for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,e=>release('touch'+e.pointerId))
 window.addEventListener('blur',()=>{releaseAll();if(scene==='play'&&!modal&&match.phase==='running')pause()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseAll();stopVoice();if(scene==='play'&&!modal&&match.phase!=='answer')pause()}})
 document.addEventListener('contextmenu',e=>{if(scene==='play')e.preventDefault()})
}

function stardust(source,id,win=false){
 if(reduced.matches)return
 const r=source.getBoundingClientRect(),count=win?12:7
 for(let i=0;i<count;i++){
  const star=document.createElement('i')
  star.className='starBit';star.innerHTML=icon('star')
  Object.assign(star.style,{left:r.left+r.width/2+'px',top:r.top+r.height/2+'px',color:['#fff8c7','#ffca56',colors[id]][i%3]})
  ;(source.closest('#layer')||$('#playfield')).append(star)
  const angle=2*Math.PI*(i+.35)/count,d=(i%2?3.8:2.5)*(win?1.7:1)
  star.animate([{transform:'translate(-50%,-50%) scale(.25)'},{opacity:1,offset:.52},{transform:'translate(-50%,-50%) translate('+Math.cos(angle)*d+'em,'+Math.sin(angle)*d+'em) rotate(100deg) scale(.55)',opacity:0}],{duration:win?660:420,easing:'ease-out'}).onfinish=()=>star.remove()
 }
}
function wobble(el){
 if(!reduced.matches)el.animate([-4,4,-3,3,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:240,composite:'add'})
}
