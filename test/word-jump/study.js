// The wordbook remembers the reading position only during this visit.
// Looking, listening and choosing practice words never change the study record.
const study={cards:false,rows:[],index:0,selected:new Set(),answer:false,hint:false,anchor:null}
function bookWords(){
 return wordList.filter(w=>w.subject===settings.subject&&w.grade===gradeFilter&&(groupFilter===-1||groupFilter===w.group))
}
function learned(scope=bookWords()){return scope.filter(w=>stats[w.en]?.good&&!stats[w.en].review).length}
function rememberBook(){
 if(study.cards)return
 const list=$('.bookRows')
 if(!list)return
 const top=list.getBoundingClientRect().top
 const row=$$('.bookRows article').find(a=>a.getBoundingClientRect().bottom>top)
 study.anchor=row?{id:+row.dataset.word,offset:row.getBoundingClientRect().top-top}:null
}
function practice(words){
 if(!words.length)return
 if(scene==='book')rememberBook()
 mode='puzzle';startArcade(words.slice(0,10),true)
}
function openBook(){
 gradeFilter=settings.grade;groupFilter=-1;filter='all'
 study.cards=false
 book()
}
function book(resume=false){
 if(!resume)study.anchor=null
 if(!resume||scene!=='book')study.selected.clear()
 study.answer=study.hint=false
 study.sprite=null
 setScene('book');match=null
 const scope=bookWords(),review=scope.filter(w=>stats[w.en]?.review)
 const done=learned(scope)
 const rows=filter==='all'?scope:filter==='seen'?scope.filter(w=>stats[w.en]):review
 study.rows=rows
 if(!rows.length)study.cards=false
 const anchor=study.anchor
 const index=anchor?rows.findIndex(w=>w.id>=anchor.id):0
 study.index=index<0?Math.max(0,rows.length-1):index
 const switcher='<button class="bookSwitch" data-do="studySwitch" '+(!rows.length?'disabled':'')+'>'+icon(study.cards?'book':'swap')+(study.cards?'一覧へ':'暗記カード')+'</button>'
 $('#panel').innerHTML=`<section class="card journal ${study.cards?'readingCards':''}">${backButton}${title(study.cards?'暗記カード':jp()?'ことば帳':'単語帳')}${switcher}
 <div class="studyProgress"><label for="mastery">おぼえた言葉</label><progress id="mastery" value="${done}" max="${scope.length}"></progress><b>${done} / ${scope.length}</b></div>
 <div class="selectors"><select id="gradeFilter" aria-label="学年">${grades.map((s,i)=>'<option value="'+i+'" '+(i===gradeFilter?'selected':'')+'>'+s+'</option>').join('')}</select><select aria-label="テーマ" id="groupFilter">${['全テーマ',...themes[settings.subject][gradeFilter]].map((s,i)=>'<option value="'+(i-1)+'" '+(i-1===groupFilter?'selected':'')+'>'+s+'</option>').join('')}</select>
 <select aria-label="練習の記録" id="filter">${[['all','すべて'],['seen','遊んだ言葉'],['review','復習']].map(([k,s])=>'<option value="'+k+'" '+(k===filter?'selected':'')+'>'+s+'</option>').join('')}</select></div>
 ${study.cards?'<div class="studyDeck"></div>':bookList(rows,review)}</section>`
 if(study.cards){showCard();return}
 if(anchor&&rows.length){
  const list=$('.bookRows'),row=list.children[study.index]
  const offset=rows[study.index].id===anchor.id?anchor.offset:0
  list.scrollTop=row.getBoundingClientRect().top-list.getBoundingClientRect().top-offset
 }
}
function bookList(rows,review){
 return `<div class="bookRows">${rows.map(w=>`<article data-word="${w.id}"><div><b lang="${jp()?'ja':'en'}">${jp()?w.ja:w.en}</b>${voiceButton(w)}<span>${jp()?w.en:w.ja}</span><em>${stats[w.en]?.review?'もう一度':stats[w.en]?.good?'★':''}</em></div><div><span lang="${jp()?'ja':'en'}">${example(w)}</span>${voiceButton(w,1)}</div><small>${w.translation}</small></article>`).join('')||('<p>'+(filter==='review'?'復習する言葉はありません。':'まだ遊んだ言葉がありません。')+'</p>')}</div>
 <div class="studyActions">${review.length?'<span>もう一度　<b>'+review.length+' 語</b></span><button class="soft" data-do="practice">'+icon('play')+' 復習パズル '+Math.min(review.length,10)+'問</button>':'<span>★ はヒントやミスなしで完成できた言葉</span>'}</div>`
}
function studyHint(w){
 // English prompts use whole-word matches. A different inflection can give
 // the game away, so use the translation if the exact form is unavailable.
 if(jp())return w.phrase.split(w.en).join('〇〇')
 const exact=new RegExp('\\b'+w.en+'\\b','gi')
 const gap=w.phrase.replace(exact,'_____')
 return gap!==w.phrase&&!gap.toLowerCase().includes(w.en)?gap:w.translation
}
function practiceSelection(){
 const w=study.rows[study.index],n=study.selected.size,on=study.selected.has(w)
 const pick=$('[data-do=studyPick]'),go=$('[data-do=studyPractice]')
 pick.setAttribute('aria-pressed',String(on))
 pick.innerHTML=(on?icon('check')+'選択中':'＋ 選ぶ')
 go.innerHTML=icon('play')+(n?'選んだ '+n+' 語':'この１語')+'でパズル'
}
function showCard(){
 const {rows,index,answer,hint}=study,w=rows[index]
 stopVoice()
 const phrase=jp()?'読み方は？':'英語で言える？'
 const guide=answer?'声に出してみよう！':hint?'例文がヒントだよ':phrase
 const status=stats[w.en]?.review?'もう一度':stats[w.en]?.good?'★':''
 const clue=w.ja+(jp()&&w.en==='いちにち'?'（期間）':'')
 const prev=document.activeElement?.dataset.do
 const deck=$('.studyDeck')
 deck.innerHTML=`<div class="studySheet ${answer?'open':''}">
  <div class="sheetHead"><span>${grades[gradeFilter]} ・ ${themes[settings.subject][gradeFilter][w.group]}</span><em>${status}</em><b>${index+1} / ${rows.length}</b></div>
  <div class="sheetBody">
   <div class="sheetQuestion">
    <div class="studyCoach">${hero((index+settings.first)%2)}<span>${guide}</span></div>
    <strong style="--length:${clue.length}">${clue}</strong>
    ${answer?'<div class="studyWord"><b style="--length:'+w.en.length+'" lang="'+(jp()?'ja':'en')+'">'+w.en+'</b>'+voiceButton(w)+'</div>':'<div class="studyGaps" aria-label="'+w.en.length+'文字">'+'<i></i>'.repeat(w.en.length)+'</div>'}
   </div>
   <div class="sheetExample">
    ${answer?'<div><span lang="'+(jp()?'ja':'en')+'">'+example(w)+'</span>'+voiceButton(w,1)+'</div><small>'+w.translation+'</small>':hint?'<div><span>'+studyHint(w)+'</span></div>':'<button data-do="studyHint">'+icon('bulb')+'例文ヒント</button>'}
   </div>
  </div>
  <div class="sheetNav">
   <button data-do="studyPrev" aria-label="前の言葉" ${rows.length<2?'disabled':''}>${icon('left')}</button>
   <button data-do="studyFlip" aria-expanded="${answer}">${answer?'答えを隠す':'答えを見る'}</button>
   <button data-do="studyNext" aria-label="次の言葉" ${rows.length<2?'disabled':''}>${icon('right')}</button>
  </div>
 </div>
 <div class="studyTray"><button data-do="studyPick"></button><button data-do="studyPractice"></button></div>`
 practiceSelection()
 study.sprite=deck.querySelector('.sprite')
 study.flipAt=stageTime
 studyPose()
 const face=deck.querySelector('.sheetBody')
 let start=null
 face.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('button'))return
  start={x:e.clientX,y:e.clientY,id:e.pointerId}
  face.setPointerCapture(e.pointerId)
 }
 face.onpointercancel=()=>{start=null}
 face.onpointerup=e=>{
  if(!start||start.id!==e.pointerId)return
  const dx=e.clientX-start.x,dy=e.clientY-start.y
  start=null
  if(Math.abs(dx)>42&&Math.abs(dx)>1.45*Math.abs(dy))studyAction(dx>0?'studyPrev':'studyNext')
  else if(Math.hypot(dx,dy)<10)studyAction('studyFlip')
 }
 if(prev)deck.querySelector('[data-do="'+prev+'"]')?.focus({preventScroll:true})
}
function studyPose(){
 if(!study.sprite)return
 const motion=study.answer?'smile':study.hint||stageTime-study.flipAt<.95?'wave':'idle'
 pose(study.sprite,0,0,motion)
}
function studyAction(action){
 if(scene!=='book'||!study.rows.length)return
 if(action==='studySwitch'){
  rememberBook();study.cards=!study.cards;book(true);return
 }
 if(!study.cards)return
 const w=study.rows[study.index]
 switch(action){
  case 'studyPrev':case 'studyNext':{
   const count=study.rows.length
   if(count<2)return
   study.index=(study.index+(action==='studyNext'?1:count-1))%count
   study.answer=study.hint=false
   study.anchor={id:study.rows[study.index].id,offset:0}
   break
  }
  case 'studyHint':study.hint=true;break
  case 'studyFlip':study.answer=!study.answer;study.hint=false;break
  case 'studyPick':
   if(study.selected.has(w))study.selected.delete(w)
   else if(study.selected.size<10)study.selected.add(w)
   else{notify('選べるのは10語までだよ');return}
   practiceSelection();return
  case 'studyPractice':
   if(!study.anchor)study.anchor={id:w.id,offset:0}
   practice(study.selected.size?[...study.selected]:[w]);return
 }
 showCard()
}
function studyKeys(e){
 if(scene!=='book'||!study.cards||modal||e.target.tagName==='SELECT'||e.ctrlKey||e.metaKey||e.altKey)return false
 const action=({ArrowLeft:'studyPrev',ArrowRight:'studyNext',Escape:'studySwitch',Space:'studyFlip',Enter:'studyFlip'})[e.code]
 if(!action||(e.code==='Enter'&&e.target.tagName==='BUTTON'))return false
 e.preventDefault()
 if(!e.repeat)studyAction(action)
 return true
}
