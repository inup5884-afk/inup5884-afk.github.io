// 空中キャッチ。床の位置と文字の座標で判定し、絵の大きさからは切り離す。
const airWings=towerPic(160,78,`
 <g stroke="#7d435a" stroke-width="3" fill="#fff1ac">
  <path d="M77 65Q49 31 8 10Q5 29 25 40L14 39Q18 54 38 56L30 61Q48 76 77 65Z"/>
  <path d="M83 65Q111 31 152 10Q155 29 135 40L146 39Q142 54 122 56L130 61Q112 76 83 65Z"/>
 </g>
 <g stroke="#fffdf4" stroke-width="5">
  <path d="M15 22Q24 37 50 46M24 46Q31 52 53 53M145 22Q136 37 110 46M136 46Q129 52 107 53"/>
 </g>`)
function windStart(m){
 m.wind=[0,1].map(()=>({n:0,left:0,air:false}))
 m.slip=null
 for(const p of m.players){
  p.wings=document.createElement('div')
  p.wings.className='airWings'
  p.wings.innerHTML=airWings
  p.el.prepend(p.wings)
  p.chain=document.createElement('em')
  p.chain.className='airChain'
  p.el.querySelector('b').append(p.chain)
 }
}
function windFor(m,p){return m.wind[m.coop?0:p.i]}
function windBoost(w){return w.n>=3&&w.air}
function windTick(m,dt){
 for(const w of m.wind)if(w.left>0){
  w.left=Math.max(0,w.left-dt)
  if(!w.left){w.n=0;w.air=false}
 }
}
function windSlip(m,p,d){
 const w=windFor(m,p)
 w.n=0;w.left=0;w.air=false
 focusLetter(m,p,towerAt(p),d.c)
}
function windTake(m,p){
 const w=windFor(m,p),was=windBoost(w)
 w.n++;w.left=3.5
 m.bestRun=Math.max(m.bestRun,w.n)
 if(!p.ground){
  w.air=true;m.airCount++
  if(!reduced.matches){
   const puff=document.createElement('i')
   puff.className='airFlash'
   m.arena.appendChild(puff)
   towerPos(puff,p.x,p.y+.34)
   puff.animate([{scale:.4,opacity:1},{scale:1.4,opacity:.85,offset:.45},{scale:1.95,opacity:0}],{duration:440}).onfinish=()=>puff.remove()
  }
 }
 if(!was&&windBoost(w)){
  fx('link')
  towerSay('流星コンボ！　翼でスピードアップ！',1.45)
 }else if(!p.ground&&!isCPU(p.i))towerSay('空中キャッチ！　'+w.n+' 連続',.84)
}
function drawWind(m,p){
 const w=windFor(m,p),boost=windBoost(w)
 p.wings.hidden=!boost
 p.chain.hidden=w.n<2
 if(w.n>=2){
  const text='×'+w.n
  if(p.chain.textContent!==text)p.chain.textContent=text
  p.chain.style.setProperty('--time',Math.ceil(w.left/3.5*100)+'%')
 }
 if(boost&&p.walk&&!reduced.matches&&m.elapsed>=(p.afterglow||0)){
  p.afterglow=m.elapsed+.068
  const star=document.createElement('i')
  star.className='windStar side'+p.id
  m.arena.appendChild(star);towerPos(star,p.x-p.face*1.7,p.y+.31)
  star.animate([{opacity:1,scale:1},{opacity:0,scale:.12,translate:'-50% -150%',rotate:'135deg'}],{duration:340}).onfinish=()=>star.remove()
 }
}
function windTarget(m,p){
 if(p.stun||p.collect||p.waiting||p.exit>0)return
 // A jump towards a stair, door, chest or a different tile never changes course.
 const d=m.tokens.find(a=>a.c===towerNeed(p)&&Math.abs(a.x-p.x)<3.55&&Math.abs(a.y-p.y)<.265)
 if(!d||p.go&&p.go!==d||isCPU(p.i)&&p.go!==d)return
 if(p.vy>0&&p.launch===d.y&&!p.dash)return
 return d
}
function windLand(p,dt){
 if(p.ground)return
 const floor=Math.min(3,Math.floor(p.y))
 p.vy-=20*dt;p.y+=p.vy*dt
 if(p.vy<=0&&p.y<=floor){p.y=floor;p.vy=0;p.ground=true}
}

// ベルの速達便。一文字の練習結果と、言葉全体の習得記録は別に扱う。
const postLabel='ベルの速達便'
const postKeys=()=>settings.players===1?'← → で移動、↑ かスペースでジャンプ。<br>手紙をタップしても取りに行けるよ。':'１Ｐは A・D と W、２Ｐは矢印キー。<br>ふたりで同じ手紙を届けよう！ 手紙をタップすると１Ｐが動くよ。'
const postIcon=towerPic(88,72,`<path fill="#f24b62" d="M4 19Q4 10 13 10H75Q84 10 84 19V55Q84 65 75 65H13Q4 65 4 55Z"/><path fill="#ff9360" stroke="#ad3845" d="M8 60L40 31Q44 27 48 31L80 60"/><path fill="#fff1b0" d="M5 15L40 42Q44 45 48 42L83 15Q81 9 75 9H13Q8 9 5 15Z"/><circle fill="#f44c64" stroke="#802543" cx="44" cy="40" r="12"/><path stroke="#ffe883" stroke-width="3" fill="#ffe883" d="m44 34 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z"/>`)
const postBell=towerPic(112,108,`
 <path fill="#eea04e" d="M18 45Q8 26 17 7L41 20Q56 16 71 20L94 6Q103 16 94 44Q110 63 89 82Q57 102 24 83Q4 71 18 45Z"/>
 <path fill="#ff9d96" stroke-width="2.5" d="M21 18L34 27 20 37ZM90 17L77 27 91 37Z"/>
 <path fill="#bc6432" stroke="none" d="M40 21L47 34 50 20H61L65 34 70 21M51 20H60L55 39Z"/>
 <path fill="#fff3cc" stroke="none" d="M53 41C39 61 13 54 18 70Q33 98 71 86Q91 81 97 67Q63 55 57 41Z"/>
 <g fill="#482b50" stroke-width="2"><ellipse cx="34" cy="52" rx="5" ry="7"/><ellipse cx="78" cy="52" rx="5" ry="7"/><path d="M52 60H60L56 64Z"/></g>
 <g stroke="white" stroke-width="3"><path d="M33 49h1M77 49h1"/></g>
 <path d="M45 68Q51 74 56 65Q61 74 67 68M21 61L5 58M22 68L5 72M91 61L107 58M92 68L107 72" stroke-width="3"/>
 <path fill="#f44b60" d="m55 89-15-5q-7 4 0 16l15-7 16 7q7-9 0-16Z"/><circle cx="56" cy="93" r="9" fill="#ffce43"/><path d="M51 93H61"/>
`)
const postalWing=`<g fill="#fff7da" stroke="#643c66" stroke-width="3.8"><path d="M64 92Q38 81 6 41Q-1 72 21 84L12 85Q19 103 39 104L30 108Q45 122 65 115Z"/><path fill="none" stroke="#eab672" stroke-width="3" d="M20 65Q30 81 53 89M26 91L53 99"/></g>`
const postLetter=towerPic(280,186,`
 <g class="mailFeather">${postalWing}</g><g transform="translate(280 0) scale(-1 1)"><g class="mailFeather">${postalWing}</g></g>
 <rect x="53" y="36" width="174" height="135" rx="20" fill="var(--dark)"/>
 <rect x="53" y="31" width="174" height="134" rx="17" fill="var(--hue)"/>
 <path fill="var(--light)" stroke="var(--dark)" stroke-width="2" d="M58 151L134 91Q140 86 146 91L222 151Q218 162 210 162H69Q60 161 58 151Z"/>
 <path fill="#fff2c2" stroke="var(--dark)" d="M56 43Q59 32 76 32H206Q219 32 224 43L148 107Q141 115 132 107Z"/>
 <path d="M74 42H205M73 153H206" stroke="#fff4c3" stroke-dasharray="10 9" stroke-width="3"/>
 <rect x="82" y="12" width="116" height="124" rx="17" fill="#ffb649" stroke-width="4"/>
 <rect x="86" y="12" width="108" height="117" rx="14" fill="#fff9e1" stroke="#fff0ad" stroke-width="3"/>
 <path stroke="var(--dark)" stroke-width="3" stroke-dasharray="6 6" d="M93 35Q93 22 106 22H174Q187 22 187 35V105Q187 118 175 118H105Q93 118 93 105Z"/>
 <circle cx="140" cy="144" r="23" fill="#ffce4c" stroke="#974235"/>
 <circle cx="140" cy="144" r="17" fill="#d04459" stroke-width="2"/>
 <path d="m140 131 4 8 9 2-6 6 1 9-8-5-8 5 1-9-6-6 9-2Z" fill="#fff7b2" stroke="none"/>`)
function postButton(history){
 const count=history?.filter(h=>h.review).length
 return '<button class="postLink" data-do="postStart">'+postIcon+' '+postLabel+' <small>'+(count?'１文字ずつ '+count+'語':'１文字クイズ')+'</small></button>'
}
function postDeck(history){
 if(history){const hard=history.filter(h=>h.review);return (hard.length?hard:history).map(h=>h.word)}
 const pool=wordList.filter(w=>w.subject===settings.subject&&w.grade===settings.grade&&(settings.group===6||settings.group===w.group))
 const todo=shuffle(pool.filter(w=>stats[w.en]?.review))
 const extra=shuffle(pool.filter(w=>!stats[w.en]?.review)).sort((a,b)=>(stats[a.en]?.post||0)-(stats[b.en]?.post||0))
 return [...todo,...extra].slice(0,5)
}
// ベルの速達便。再配達では同じ文字を別の場所から探す。
function postRetry(t){
 const choices=shuffle(t.choices)
 const lane=t.choices.indexOf(t.correct)
 if(choices.length>1&&choices[lane]===t.correct){
  const other=(lane+1+Math.floor(Math.random()*(choices.length-1)))%choices.length
  ;[choices[lane],choices[other]]=[choices[other],choices[lane]]
 }
 return {...t,retry:true,choices}
}
function postSizePair(c){
 const chars='っつゃやゅゆょよ',at=chars.indexOf(c)
 return at<0?null:chars[at^1]
}
function postClue(t,wrong){
 const {at,word,correct:c}=t
 if(at&&word[at-1]===c)return '左と同じ字をもう１つ！'
 if(word[at+1]===c)return '右どなりと同じ字だよ'
 if(jp()){
  if(c==='っ')return '一拍つまる音は小さい字だよ'
  if('ゃゅょ'.includes(c)&&at)return '「'+word[at-1]+'」の後に小さい字だよ'
  if(postSizePair(c)===wrong)return 'ここは大きい字で一拍だよ'
  if('がぎぐげござじずぜぞだぢづでどばびぶべぼ'.includes(c))return '右上に点が２つあるよ'
  if('ぱぴぷぺぽ'.includes(c))return '右上に小さな丸があるよ'
  if('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ'.includes(wrong))return '濁点も半濁点もつかないよ'
  if(c==='ん')return '五十音のいちばん最後だよ'
  const row=['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも','やゆよ','らりるれろ','わを'].find(s=>s.includes(c))
  if(row)return '「'+row+'」の仲間だよ'
 }else{
  const same=[...word].findIndex((s,i)=>s===c&&i!==at)
  if(same>=0)return '左から'+(same+1)+'番目と同じ字だよ'
  const straight='AEFHIKLMNTVWXYZ'
  if(straight.includes(c)!==straight.includes(wrong))return straight.includes(c)?'直線だけで書ける字だよ':'曲がった線がある字だよ'
  const pos='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(c)
  if(pos>=0)return pos?'ABCの順で「'+String.fromCharCode(64+pos)+'」の次だよ':'アルファベットの最初だよ'
 }
 return '音を聞いて、もう一度！'
}
function postCoach(m,tip){
 const solo=isCPU(1),partner=m.players[1]
 if(solo)partner.coach=1.45
 const label=document.createElement('b')
 label.className='postSpeaker '+(solo?'side'+partner.id:'')
 label.textContent=solo?names[partner.id]:'ベル'
 m.msg.replaceChildren(label,document.createTextNode(tip))
}
function postListen(){
 const m=match
 if(!jp()||m.phase!=='running')return
 m.heard=true
 const btn=$('.mailTitle .voice')
 btn.classList.add('heard')
 postCoach(m,m.t.retry?'読みを聞いたら、最後は自分で！':'読みを聞いたら、あとで再配達！')
}
function postMarked(h){
 return markedLetter(capWord(h.word),h.at)
}
function postMemo(at){
 if(scene!=='results'||mode!=='post')return
 const list=match.history,h=list[at]
 if(!h)return
 stopVoice()
 const w=h.word,n=list.length,correct=capWord(w)[h.at]
 const pageBtn=(step,dir,label)=>'<button class="round" data-do="postMemo" data-at="'+((at+step+n)%n)+'" aria-label="'+label+'">'+icon(dir)+'</button>'
 const contrast=h.wrong?'<s>'+h.wrong+'</s>'+icon('right')+'<b>'+correct+'</b>':''
 const info=h.fixed?'再配達で正解！':h.clean?'一発正解！':'もう一度練習しよう'
 const tip=h.wrong?postClue({word:capWord(w),at:h.at,correct},h.wrong):h.heard?'読みのヒントを使ったよ':'左から'+(h.at+1)+'文字目に注目！'
 const html=xButton+'<div class="postMemo">'+
 '<h2 id="popupHeading">'+postIcon+'配達メモ</h2>'+
 '<div class="memoPaper"><div class="memoWord"><strong>'+postMarked(h)+'</strong>'+voiceButton(w)+'</div>'+
 '<div class="memoMeaning">'+w.ja+'</div>'+
 '<div class="memoContrast">'+contrast+'<span>'+tip+'</span></div>'+
 '<div class="memoExample"><span lang="'+(jp()?'ja':'en')+'">'+example(w)+'</span>'+voiceButton(w,1)+'</div>'+
 '<p>'+w.translation+'</p></div>'+
 '<div class="memoFoot">'+(n>1?pageBtn(-1,'left','前の言葉'):'')+'<span>'+info+'　'+(at+1)+' / '+n+'</span>'+(n>1?pageBtn(1,'right','次の言葉'):'')+'</div></div>'
 renderMemo('postMemo',html)
}
// Keep the player's result screen and scroll position behind the dialog.
function renderMemo(kind,html){
 if(modal===kind){
  const dir=document.activeElement?.getAttribute('aria-label')
  $('.pop').innerHTML=html
  const next=$$('.memoFoot .round').find(b=>b.getAttribute('aria-label')===dir)
  ;(next||$('.memoPick button')||$('.memoAction')||$('.pop .close')).focus({preventScroll:true})
 }else{
  openModal(kind,html)
  $('.pop').addEventListener('keydown',ev=>{
   if(ev.altKey||ev.ctrlKey||ev.metaKey)return
   const digit=ev.code.match(/^(?:Digit|Numpad)([123])$/)
   if(digit&&modal==='wordMemo'&&resultQuiz){
    ev.preventDefault()
    if(!ev.repeat)$$('.memoPick button')[+digit[1]-1]?.click()
   }else if(['ArrowLeft','ArrowRight'].includes(ev.code)){
    ev.preventDefault()
    if(!ev.repeat)$$('.memoFoot .round')[ev.code==='ArrowLeft'?0:1]?.click()
   }
  })
 }
 $('#layer').scrollTop=0
}
// The quick quiz uses this round's missed letter, without changing study records.
let resultQuiz=null,memoActor=null
const memoSolved=new Set()
function memoMotion(action){
 memoActor={el:$('.wordMemo .sprite'),action,start:performance.now()}
 drawMemoActor(memoActor.start)
}
function drawMemoActor(now){
 if(!memoActor)return
 const {el,action,start}=memoActor
 pose(el,0,0,now-start<1300?action:'idle',now/1000)
}
function wordMemo(at,view='note'){
 if(scene!=='results'||mode==='post'||modal&&modal!=='wordMemo')return
 const list=match.history,h=list[at]
 if(!h)return
 stopVoice()
 const w=h.word,n=list.length,word=capWord(w),lang=jp()?'ja':'en'
 const quiz=view==='quiz',solved=view==='solved'
 if(solved)memoSolved.add(at)
 const complete=solved&&memoSolved.size===n
 const next=step=>(at+step+n)%n
 const pageBtn=(step,dir,label)=>'<button class="round" data-do="wordMemo" data-at="'+next(step)+'" data-view="'+(quiz||solved&&!complete?'quiz':'note')+'" aria-label="'+label+'">'+icon(dir)+'</button>'
 const method=(title,i,action)=>'<button class="memoAction" data-do="wordMemo" data-at="'+i+'" data-view="'+action+'">'+title+'</button>'
 const meaning=w.ja+(w.en==='いちにち'?'（期間）':'')
 const focus=!quiz&&resultQuiz?.page===at?resultQuiz.at:h.focus
 const correct=word[focus],wrong=correct&&focus===h.focus&&h.wrong!==correct?h.wrong:null
 let body,action
 resultQuiz=null
 if(quiz){
  const t=resultQuiz=makeLetterTask(w,{at:h.focus,wrong:h.wrong})
  t.page=at
  const missing=[...word].map((c,k)=>k===t.at?'<mark>？</mark>':c).join('')
  body='<div class="memoMeaning">'+meaning+'</div><div class="memoWord"><strong lang="'+lang+'">'+missing+'</strong></div>'+
   '<div class="memoPick">'+t.choices.map((c,i)=>'<button data-do="memoPick" data-option="'+i+'"><kbd>'+(i+1)+'</kbd>'+c+'</button>').join('')+'</div>'+
   '<div class="memoHint" role="status">左から'+(t.at+1)+'文字目はどれ？</div>'
  action=method('答えを見る',at,'note')
 }else{
  const contrast=wrong?'<s>'+wrong+'</s>'+icon('right')+'<b>'+correct+'</b>':''
  const tip=wrong?postClue({word,at:focus,correct},wrong):correct?'左から'+(focus+1)+'文字目に注目！':''
  const help=tip?'<div class="memoContrast">'+contrast+'<span>'+tip+'</span></div>':''
  body='<div class="memoWord"><strong lang="'+lang+'">'+markedLetter(w.en,focus)+'</strong>'+voiceButton(w)+'</div>'+
   '<div class="memoMeaning">'+meaning+'</div>'+help+
   '<div class="memoExample"><span lang="'+lang+'">'+example(w)+'</span>'+voiceButton(w,1)+'</div><p>'+w.translation+'</p>'
  if(complete)action='<button class="memoAction" data-do="close">結果に戻る</button>'
  else if(solved){
   let page=next(1)
   while(memoSolved.has(page))page=(page+1)%n
   action=method('次のクイズ'+icon('right'),page,'quiz')
  }else action=method(icon('play')+'１文字クイズ',at,'quiz')
 }
 const head=complete&&n>1?n+'問クリア！':solved?'正解！':quiz?'１文字クイズ':'ことばメモ'
 const html=xButton+'<div class="postMemo wordMemo'+(quiz?' asking':solved?' solved':'')+'">'+
  '<h2 id="popupHeading" aria-live="polite">'+icon(solved?'star':quiz?'bulb':'book')+head+'</h2>'+hero((settings.first+at)%2)+
  '<div class="memoPaper">'+body+'</div><div class="memoFoot">'+
  (n>1?pageBtn(-1,'left','前の言葉'):'')+'<div>'+action+'<span>'+(solved?'★ '+memoSolved.size:at+1)+' / '+n+'</span></div>'+
  (n>1?pageBtn(1,'right','次の言葉'):'')+'</div></div>'
 renderMemo('wordMemo',html)
 memoMotion(solved?'smile':quiz?'wave':'idle')
}
function memoPick(button){
 const t=resultQuiz
 if(!t||modal!=='wordMemo'||button.disabled)return
 const choice=t.choices[+button.dataset.option]
 if(choice===t.correct){
  fx('point')
  wordMemo(t.page,'solved')
  if(!reduced.matches)stardust($('.wordMemo .memoWord strong'),settings.first)
 }else{
  fx('bad')
  button.disabled=true
  memoMotion('surprise')
  wobble(button)
  $('.memoHint').textContent=postClue(t,choice)
  if(document.activeElement===button||document.activeElement===document.body)$('.memoPick button:enabled')?.focus({preventScroll:true})
 }
}
function letterTask(w){
 return makeLetterTask(w,stats[w.en]?.review?stats[w.en].slip:null)
}
function makeLetterTask(w,saved){
 const word=capWord(w)
 const slip=Number.isInteger(saved?.at)&&word[saved.at]?saved:null
 const at=slip?.at??Math.floor(Math.random()*word.length)
 const correct=word[at]
 const families=jp()?['はばぱ','ひびぴ','ふぶぷ','へべぺ','ほぼぽ','じぢし','きぎけ','しちつ','つづっ','ゃゅょ','やゃゆ','ゆゅよ','よょゆ','せぜそ','すずつ','わをは','うおを','ねわれ','あおめ','ろるら']:['AEIOU','BPV','CKQ','DTG','MNW','RLY','FSZ','GHJ','IYE','VWX']
 const similar=families.find(f=>f.includes(correct))||''
 const choices=[...new Set([correct,slip?.wrong,jp()?postSizePair(correct):null,...shuffle([...similar]),...shuffle([...word]),...shuffle([...(jp()?kana:abc)])].filter(c=>typeof c==='string'&&c.length===1&&(jp()?kana:abc).includes(c)))].slice(0,3)
 return {w,word,at,choices:shuffle(choices),correct}
}
function startPost(previous=null,again=null){
 stopVoice();releaseAll()
 const deck=again||postDeck(previous?.history)
 if(!deck.length)return
 mode='post'
 match={deck,previous,queue:deck.map(letterTask),index:0,first:0,delivered:0,fixed:0,history:[],players:[],phase:'turn',seconds:0}
 setScene('play');beat=tickMusic=0
 postRound()
}
function postLane(x){return [20,50,80][x]}
function postPilot(i){
 const lane=i?2:0
 return {i,id:i?1-settings.first:settings.first,lane,x:postLane(lane),face:i?1:3,jump:0,hit:false,auto:false,miss:0,cheer:0,walk:0}
}
function postPad(p){
 return '<div class="postPad side'+p.id+'"><b>'+(p.i+1)+'P</b>'+['left','right','jump'].map((key,k)=>'<button class="padkey" data-do="control" data-id="'+p.i+'" data-key="'+key+'" aria-label="'+(p.i+1)+'P '+['左','右','ジャンプ'][k]+'">'+icon(key)+'<small>'+(p.i?['←','→','↑']:['A','D','W'])[k]+'</small></button>').join('')+'</div>'
}
function postRound(){
 releaseAll();stopVoice()
 const m=match,t=m.queue[m.index]
 Object.assign(m,{w:t.w,t,phase:'running',players:[postPilot(0),postPilot(1)],time:0,misses:0,firstWrong:null,wait:0,heard:false,solved:false})
 const w=t.w
 $('#sky').style.backgroundImage='linear-gradient(#10093760,transparent 53%,#210d3e5e),url('+ART.town+')'
 $('#playfield').innerHTML=`<div class="postGame ${settings.players===2?'pPair':'pSolo'}">
 <div class="postHead"><div class="postBrand">${postBell}<div><b>${postLabel}</b><small>${t.retry?'再配達':subjectName()+'・'+grades[w.grade]}　${m.index+1} / ${m.queue.length}</small></div></div>
 <div class="postStamps">${m.deck.map((_,idx)=>'<i class="'+(idx<m.delivered?'stamped':'')+'">'+icon('paw')+'</i>').join('')}</div>
 <button class="round" aria-label="ひとやすみ" data-do="pause">${icon('pause')}</button></div>
 <div class="postStage">
 <div class="mailClue"><div class="mailTitle">${w.ja}${jp()&&w.ja==='一日'?'（期間）':''} ${voiceButton(w,0,jp()?'読みヒント':'')}</div>
 <div class="mailSpell" style="--n:${t.word.length}">${[...t.word].map((c,i)=>'<span class="'+(i===t.at?'hole':'')+'">'+(i===t.at?'?':c)+'</span>').join('')}</div></div>
 <div class="flightLine"></div>
 ${t.choices.map((c,i)=>'<button class="mailChoice mail'+i+'" data-do="postPick" data-lane="'+i+'" style="left:'+postLane(i)+'%" aria-label="手紙 '+c+'"><span class="flyingMail">'+postLetter+'<strong>'+c+'</strong></span></button>').join('')}
 <div class="postPier">${[0,1,2].map(i=>'<span style="left:'+postLane(i)+'%"></span>').join('')}</div>
 ${m.players.map(p=>'<div class="postHero side'+p.id+'"><i></i>'+hero(p.id)+'<b>'+towerRole(p.i)+' '+names[p.id]+'</b></div>').join('')}
 <div class="postMsg" role="status">${t.retry?'手紙の場所が変わったよ。もう一度！':'「？」に入る手紙をジャンプで取ろう！'}</div>
 </div>
 <div class="postFoot">${postPad(m.players[0])}<div class="postHint">${settings.players===2?'ふたりで協力！':'手紙をタップしても遊べるよ'}</div>${isCPU(1)?'':postPad(m.players[1])}</div></div>`
 m.cards=$$('.mailChoice');m.msg=$('.postMsg');m.hole=$('.mailSpell .hole')
 m.players.forEach((p,i)=>{p.el=$$('.postHero')[i];p.spr=p.el.querySelector('.sprite')})
 drawPost(m)
 if(!jp())pronounce(m.w)
}
function postPick(lane){
 const m=match
 if(m.phase!=='running'||m.cards[lane]?.disabled)return
 const p=m.players[0];if(p.jump)return
 p.lane=lane;p.auto=true
}
function postControl(i,key){
 const m=match,p=m.players[i]
 if(modal||isCPU(i)||m.phase!=='running'||p.jump)return
 p.auto=key==='jump'
 if(!p.auto)p.lane=range(p.lane+(key==='right'?1:-1),0,2)
}
function postHit(m,p){
 const {t}=m,c=t.choices[p.lane],el=m.cards[p.lane]
 if(m.phase!=='running'||el.disabled)return
 if(c!==t.correct){
  el.disabled=true;el.classList.add('undelivered');p.miss=.45
  m.firstWrong??=c
  m.misses++;postCoach(m,postClue(t,c))
  wobble(el);fx('bad');return
 }
 el.classList.add('delivered')
 m.phase='celebrate';m.wait=1.58;m.solved=true;releaseAll()
 const perfect=!m.misses&&!(jp()&&m.heard)
 if(!t.retry){
  m.delivered++
  if(perfect)m.first++
  else m.queue.push({...postRetry(t),source:m.history.length})
  m.history.push({word:m.w,clean:perfect,at:t.at,wrong:m.firstWrong,heard:m.heard})
 }else{
  const h=m.history[t.source]
  if(perfect){m.fixed++;h.fixed=true}
  if(m.firstWrong)h.wrong=m.firstWrong
  if(m.heard)h.heard=true
 }
 const r=stats[m.w.en]||{seen:0,good:0}
 r.post=(r.post||0)+1
 if(!perfect){
  // 先に押した文字を記録。読みを聞いただけなら、同じ位置の前回の誤答は残す。
  const wrong=m.firstWrong??(r.slip?.at===t.at?r.slip.wrong:undefined)
  r.review=true;r.slip={at:t.at,wrong}
 }
 stats[m.w.en]=r;save()
 m.hole.textContent=t.correct;m.hole.classList.add('received')
 m.msg.textContent=(perfect?'配達成功！　':'正解！　')+t.word+'　'+m.w.ja
 for(const q of m.players){q.cheer=1.5;q.auto=false}
 $$('.postStamps i')[m.delivered-1]?.classList.add('stamped')
 sparkShot(el,m.hole,colors[p.id]);stardust(el,p.id,true);fx('bell');pronounce(m.w)
}
function postTick(m,dt){
 m.time+=dt;m.seconds+=dt
 if(m.phase==='celebrate'&&(m.wait-=dt)<=0){
  m.index++
  if(m.index===m.queue.length)postResults()
  else postRound()
  return
 }
 const arrivals=[]
 for(const p of m.players){
  p.coach=Math.max(0,(p.coach||0)-dt);p.cheer=Math.max(0,p.cheer-dt);p.miss=Math.max(0,p.miss-dt)
  if(p.jump>0){
   p.jump=Math.max(0,p.jump-dt)
   if(!p.hit&&p.jump<.35){p.hit=true;arrivals.push(p)}
   continue
  }
  p.walk=0
  if(m.phase!=='running')continue
  if(isCPU(p.i)){
   if(m.players[0].x>60)p.lane=0
   if(m.players[0].x<40)p.lane=2
  }
  const dx=postLane(p.lane)-p.x
  if(Math.abs(dx)>.05){
   p.face=dx<0?1:3;p.walk=1
   p.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*91)
  }else if(p.auto){
   p.auto=false
   if(m.cards[p.lane].disabled){m.msg.textContent='ほかの手紙を選んでね';continue}
   p.jump=.62;p.hit=false;fx('jump')
  }
 }
 // 同じフレームに届いたら、どちらのプレイヤーでも正しい手紙を優先する。
 if(arrivals.length){
  const right=arrivals.find(p=>m.t.choices[p.lane]===m.t.correct)
  if(right)postHit(m,right)
  else for(const p of arrivals)postHit(m,p)
 }
 drawPost(m)
}
function drawPost(m){
 for(const p of m.players){
  const t=p.jump/.62,y=4*t*(1-t)
  const other=m.players[1-p.i],dx=p.x-other.x
  // 同じ手紙の下で横に並び、ジャンプの頂点では封筒に寄る。判定用の座標は動かさない。
  if(dx)p.side=Math.sign(dx)
  const pair=other.lane===p.lane&&Math.abs(dx)<19
  p.el.classList.toggle('together',pair)
  p.el.style.left=p.x+'%'
  if(pair){
   const side=p.side??(p.i?1:-1),u=other.jump/.62
   const lead=Math.max(0,y-4*u*(1-u))
   p.el.style.setProperty('--apart','calc('+side*(1-.65*lead)+' * max(0px, min(9.5cqw,11cqh) - '+Math.abs(dx/2)+'cqw))')
  }
  p.el.style.bottom='calc(15% + '+y+' * var(--rise))'
  p.el.classList.toggle('flying',!!p.jump)
  pose(p.spr,p.jump?(p.jump>.565?.42:p.jump<.15?.11:.28):0,p.face,p.miss?'surprise':p.cheer?'wave':p.walk?'run':p.coach?'wave':'idle')
  if(!isCPU(p.i))m.cards.forEach((el,i)=>el.classList.toggle('under'+p.i,i===p.lane))
 }
}
function postResults(){
 const m=match
 releaseAll();m.phase='results';setScene('results')
 $('#panel').innerHTML=`<section class="card results postResults">${backButton}<div class="endPic" style="background-image:url(${ART.evening})"></div>
 ${title('お届け完了！','一発正解 '+m.first+' / '+m.deck.length+(m.queue.length>m.deck.length?'　再配達で正解 '+m.fixed+' / '+(m.queue.length-m.deck.length):''))}
 <div class="reviewList">${m.history.map((h,i)=>'<div><b class="'+(h.clean||h.fixed?'':'repeat')+'">'+(h.clean?'★':h.fixed?'再○':'復習')+'</b><button class="openMemo" data-do="postMemo" data-at="'+i+'" aria-label="'+h.word.ja+'の配達メモ"><strong>'+postMarked(h)+'</strong><span>'+h.word.ja+'</span>'+icon('book')+'</button>'+voiceButton(h.word)+'</div>').join('')}</div>
 <div class="postNote">言葉を押すと配達メモが開くよ。<br>例文を聞いて、間違えた文字を見直そう！</div>
 <div class="endBtns"><button class="soft" data-do="postAgain">もう一度</button><button class="soft" data-do="postFull">全文字に挑戦</button>
 <button class="soft" data-do="postReturn">${m.previous?'元の結果へ':'設定へ'}</button></div></section>`
 fx('end')
}
