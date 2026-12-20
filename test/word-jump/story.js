// Story progress is per subject. Chapter selection and reading bookmarks
// survive a reload; changing grade or player count does not reset the story.
const taleKey=()=>memoryKey+'-letter-'+settings.subject
const readingCache=new Map()
let openPage=0,reading=null
function storyRecord(){
 const key=taleKey()
 if(!readingCache.has(key)){
  let data
  try{data=JSON.parse(localStorage.getItem(key))}catch{}
  if(!Array.isArray(data?.done)||data.done.length!==10)data={done:Array(10).fill(false),focus:0,marks:{}}
  if(!Array.isArray(data.bells)||data.bells.length!==10)data.bells=Array(10).fill(false)
  if(!Number.isInteger(data.focus)||!chapters[data.focus])data.focus=0
  const marks={}
  for(const [i,c] of chapters.entries()){
   const mark=data.marks?.[i]
   if(mark?.side==='mission')marks[i]={side:'mission'}
   else if(mark?.side==='before'||(mark?.side==='after'&&data.done[i])){
    const lines=c[mark.side]
    marks[i]={side:mark.side,index:Number.isInteger(mark.index)?range(mark.index,0,lines.length-1):0}
   }
  }
  data.marks=marks
  readingCache.set(key,data)
 }
 return readingCache.get(key)
}
function saveTale(){
 try{localStorage.setItem(taleKey(),JSON.stringify(storyRecord()))}catch{}
}
function artPanel(code,inside=''){
 const full=!!ART[code],src=full?code:code.slice(0,-1),i=full?0:Number(code.at(-1))
 const rows=['kitFriends','kitTales','bellCase2','bellCase4'].includes(src)?3:2
 const ratio=full?16/9:rows===3?3/2:16/9
 const pos=full?'50% 50%':i%2*100+'% '+Math.floor(i/2)*100/(rows-1)+'%'
 const size=full?'cover':'202% '+rows*101+'%'
 return '<div class="pagePic" style="--pic-ratio:'+ratio+';background-image:url('+ART[src]+');background-position:'+pos+';background-size:'+size+'">'+inside+'</div>'
}
const chapterNumber=i=>'第'+(i+1)+'話'
function bookmarkText(i,mark){
 if(mark.side==='mission')return 'ステージ'
 return (mark.side==='before'?'前半':'後半')+' '+(mark.index+1)+' / '+chapters[i][mark.side].length
}
function resumeChapter(){
 const mark=storyRecord().marks[openPage]
 if(mark?.side==='mission')missionPage()
 else readChapter(mark?.side,mark?.index)
}
const playName=kind=>({stairs:openPage===6?'光の門':'星の階段',catch:'星ふりキャッチ',puzzle:'ことばパズル',coop:'ジャンプ協力'})[kind]
function chapterStrip(selected,buttons){
 const tag=buttons?'button':'span',{done,bells,marks}=storyRecord()
 return '<div class="chapterStrip">'+done.map((cleared,i)=>{
  const ribbon=buttons&&marks[i]
  const label=chapterNumber(i)+' '+chapters[i].title+(cleared?' クリア':'')+(bells[i]?' 金の鈴':'')+(ribbon?' しおり '+bookmarkText(i,ribbon):'')
  return '<'+tag+(buttons?' data-do="talePick" data-page="'+i+'" aria-label="'+label+'" aria-pressed="'+(selected===i)+'"':'')+' class="seal'+(cleared?' stamped':'')+(selected===i?' chosen':'')+'">'+(ribbon?'<i class="pageRibbon"></i>':'')+'<small>'+(i+1)+'</small><b>'+(cleared?letterText[i]:icon('star'))+'</b>'+(bells[i]?goldBell:'')+'</'+tag+'>'
 }).join('')+'</div>'
}
function taleSelect(key,label,entries,value=settings[key]){
 return '<label>'+label+'<select data-setting="'+key+'" aria-label="'+label+'">'+entries.map((txt,i)=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+txt+'</option>').join('')+'</select></label>'
}
function showChapters(i=storyRecord().focus){
 const s=settings,rec=storyRecord()
 openPage=range(i||0,0,9)
 const c=chapters[openPage],mark=rec.marks[openPage]
 const count=rec.done.filter(Boolean).length
 const tabs=subjects.map((txt,n)=>'<button data-do="taleSubject" data-value="'+n+'" aria-pressed="'+(s.subject===n)+'">'+txt+'</button>').join('')
 const tag=mark?'<div class="savedPage"><i class="pageRibbon"></i>'+bookmarkText(openPage,mark)+'</div>':''
 setScene('chapters');match=null;reading=null
 $('#panel').innerHTML=`<section class="card letterBook">${backButton}
 <h2>星降る夜の手紙</h2>
 <div class="collection"><div class="taleSubjects" role="group" aria-label="教科">${tabs}</div><span>文字 <b>${count} / 10</b></span><span>${goldBell}金の鈴 <b>${rec.bells.filter(Boolean).length} / 10</b></span></div>
 <div class="spread"><div class="albumArt">${artPanel(c.art,tag+(rec.bells[openPage]?diaryButton(openPage):rec.done[openPage]?'<div class="cleared">クリア！</div>':''))}</div>
 <div class="chapterInfo">
 <div class="chapterNav"><button data-do="talePick" data-page="${(openPage+9)%10}" aria-label="前の話">${icon('left')}</button>
 <b>${chapterNumber(openPage)}</b>
 <button data-do="talePick" data-page="${(openPage+1)%10}" aria-label="次の話">${icon('right')}</button></div>
 <h3>${c.title}</h3><p>${c.task}</p><div class="stageName">${playName(c.kind)}　・　${c.count}${c.kind==='catch'?'語':'問'}</div>
 <button class="primary red" data-do="taleRead">${icon('play')}${mark?.side==='mission'?'ステージへ':mark?'つづきから':rec.done[openPage]?'通して読む':'お話を読む'}</button>
 <div class="quickStory">${mark?'<button data-do="taleReset">最初から読む</button>':''}${mark?.side==='mission'?'':'<button data-do="taleMission">ステージへ</button>'}</div></div></div>
 ${chapterStrip(openPage,true)}
 <div class="bookOptions">${taleSelect('grade','学年',grades)+taleSelect('players','人数',['ひとり＋CPU','ふたり'],s.players-1)+taleSelect('first','１人目',names)+taleSelect('level','ヒント',levels)}</div>
 ${count===10?'<button class="soft allClear" data-do="taleEnding">星祭りの記念カード</button>':''}
 </section>`
}
function taleBack(){
 return '<button class="round" data-do="taleShelf" aria-label="話を選ぶ">'+icon('back')+'</button>'
}
function readChapter(side='before',index=0){
 const c=chapters[openPage],lines=c[side],rec=storyRecord()
 const [speaker,body,,mood]=lines[index],end=index===lines.length-1
 const art=lines.slice(0,index+1).reverse().find(line=>line[2])?.[2]||c.art
 const encore=side==='after'&&openPage===9
 const join=encore&&index===1
 const next=side==='before'?(rec.done[openPage]?'後半へ':'ステージへ'):openPage===9?'エンディング':rec.marks[openPage+1]?'次のしおりへ':'次の話へ'
 reading={side,index,speaker,mood:mood||'idle'}
 if(join||body.startsWith('ドン、ドン、……')){storyBeat();reading.drum=stageTime+.39}
 if(encore&&index===2)clap()
 if(encore&&index===4)fx('bell')
 rec.marks[openPage]={side,index};rec.focus=openPage;saveTale()
 setScene('tale')
 $('#panel').innerHTML=`<section class="card reading">
 <div class="readHead">${taleBack()}<b>${chapterNumber(openPage)}　${c.title}</b>
 <button class="skip" data-do="${side==='before'?'taleMission':'taleFinish'}">${side==='before'?'ステージへ':'読み終える'}</button></div>
 <button class="scenePic" data-do="taleFlip" aria-label="挿絵を押して次へ">${artPanel(art,speaker===2?'<div class="kingPortrait">'+kingArt+'</div>':'')}</button>
 <div class="dialogue voice${speaker}"><div class="actor">${speaker===2?bolt:hero(speaker)}</div>
 <div class="speech"><b>${names[speaker]||'カミナリ大王'}</b><p aria-live="polite">${body}</p></div></div>
 <div class="pageBtns"><button class="soft" data-do="talePrev" ${index||side==='after'?'':'disabled'}>戻る</button>
 <span id="beatCue">${join?'ドン、ドン':bookmarkText(openPage,reading)}</span>
 <button class="soft ${join?'applause':''}" data-do="taleNext">${join?'手をたたく':end?next:'つぎへ'}${icon('play')}</button></div></section>`
 reading.sprite=$('.actor .sprite')
 if(reading.sprite)pose(reading.sprite,0,0,reading.mood)
}
function missionPage(){
 const c=chapters[openPage],s=settings
 const record=storyRecord();record.focus=openPage
 if(!record.done[openPage]||!record.marks[openPage])record.marks[openPage]={side:'mission'}
 saveTale()
 const goal=chapterGoal(c),puz=c.kind==='puzzle',catching=c.kind==='catch'
 const objective=c.kind==='stairs'?c.count+' 問を完成させよう':catching?'ふたりで '+c.count+' 語を完成させよう':c.count+' 問中 '+goal+' 問でクリア'
 const controls=c.kind==='stairs'?stairGuide(openPage):catching?'上下左右に動いて、文字を順にキャッチ！<br>'+(openPage===9?'星４つで大王が登場。赤い帯の中でダッシュして雷をはね返そう！':'雲はダッシュで倒せるよ。交代で取るとパワー２倍！'):puz?'好きな順に文字を当てよう。同じ文字はまとめて開くよ。<br>電球で１文字ヒント。'+(s.players===2?'１問ごとに交代！':''): '交代で正しい文字の下からジャンプ！<br>次の文字を先にタップで予約！　時間制限はないよ。'
 const keyInfo=c.kind==='stairs'?stairKeys():catching?'1P　WASD・スペース　／　2P　矢印キー・Enter':puz?'矢印キー・スペース　／　文字をタップ':'1P　A・D・W　／　2P　←・→・↑'
 setScene('mission');match=null
 $('#panel').innerHTML=`<section class="card mission">
 <div class="readHead">${taleBack()}<b>${chapterNumber(openPage)}　${c.title}</b><span>${subjectName()}・${grades[s.grade]}</span></div>
 <div class="missionArt">${artPanel(c.art,openPage===9?'<div class="kingPortrait">'+kingArt+'</div>':'')}</div>
 <h2>${c.task}</h2><h3>${playName(c.kind)}　・　${objective}</h3>
 <p>${controls}</p><small>${keyInfo}</small>
 ${bellMission(openPage)}
 <button class="primary red" data-do="taleStart">${icon('play')}スタート</button>${record.done[openPage]?'<button class="restartTale" data-do="taleAfter">クリア済みの後半を読む</button>':''}</section>`
}
function chapterGoal(c){
 return c.kind==='catch'||c.kind==='stairs'?c.count:Math.ceil(c.count*(c.kind==='coop'?.6:.5))
}
function playChapter(){
 const c=chapters[openPage],s=settings
 const key=wordList[c.picks[4*s.subject+s.grade]]
 const other=shuffle(wordList.filter(w=>w.grade===s.grade&&w.subject===s.subject&&w!==key))
 other.sort((a,b)=>(stats[a.en]?.seen||0)-(stats[b.en]?.seen||0)||(a.group!==key.group)-(b.group!==key.group))
 const deck=[key,...other].slice(0,c.kind==='catch'?12:c.count)
 mode=c.kind
 if(mode==='stairs')startStairs(deck,openPage)
 else if(mode==='coop')startMatch(deck,openPage)
 else startArcade(deck,false,openPage)
}
function chapterResults(){
 const m=match,c=chapters[m.episode],rec=storyRecord(),win=m.score[0]>=chapterGoal(c)
 openPage=m.episode
 const badge=awardBell(m,win)
 if(win){
  if(!rec.done[openPage]||rec.marks[openPage]?.side==='mission')rec.marks[openPage]={side:'after',index:0}
  rec.done[openPage]=true;saveTale()
 }
 setScene('results')
 const caption=win?'手紙に「'+letterText[openPage]+'」が戻った！':'あと少し！'
 const sub=c.kind==='catch'?m.score[0]+' 語完成　・　'+raceTime(m.elapsed):m.score[0]+' / '+c.count+' 問正解'
 $('#panel').innerHTML=`<section class="card results chapterResults"><div class="readHead">${taleBack()}<b>${chapterNumber(openPage)}　${c.title}</b><span></span></div>
 <h2>${caption}</h2><div class="collection">${sub}</div>
 ${chapterStrip(openPage,false)}
 <div class="award">${badge}</div>
 <div class="reviewList arcadeList">${m.history.map(h=>'<div><b class="'+(h.review?'repeat':'')+'">'+(h.review?'復習':'★')+'</b><strong>'+(jp()?h.word.ja:h.word.en)+'</strong><span>'+(jp()?h.word.en:h.word.ja)+'</span>'+voiceButton(h.word)+'</div>').join('')}</div>
 <div class="endBtns"><button class="soft" data-do="${win?'taleAfter':'taleStart'}">${win?'お話のつづき':'もう一度'}${icon('play')}</button>${win&&!rec.bells[openPage]?'<button class="soft" data-do="taleStart">鈴に挑戦</button>':''}<button class="soft" data-do="taleShelf">話を選ぶ</button></div>
 </section>`
 fx(win?'end':'miss')
}
function finishChapter(toShelf=false){
 const rec=storyRecord()
 delete rec.marks[openPage]
 rec.focus=openPage<9?openPage+1:rec.done.findIndex((_,i)=>rec.marks[i])
 if(rec.focus<0)rec.focus=rec.done.findIndex(done=>!done)
 if(rec.focus<0)rec.focus=0
 saveTale()
 if(openPage===9){endingCard();return}
 if(toShelf){showChapters(openPage+1);return}
 openPage++;resumeChapter()
}
function endingCard(){
 const rec=storyRecord(),all=rec.done.every(Boolean)
 setScene('ending');match=null
 $('#panel').innerHTML=`<section class="card mission finale">
 <div class="readHead">${taleBack()}<b>星降る夜の手紙</b><span>${all?'全10話クリア':'第10話 完'}</span></div>
 <div class="missionArt">${artPanel('encore')}</div>
 <h2>いっしょにうたおうよ</h2>
 <p>ドン、ドン、にゃあ！　星降る夜に、また会おう。<br>ソル・セレナ・ベル より</p>
 ${chapterStrip(-1,false)}
 <button class="soft" data-do="taleShelf">話を選ぶ</button> <button class="soft" data-do="home">タイトルへ</button></section>`
 fx('victory')
}
function storyAction(d){
 switch(d.do){
 case 'taleGoal':pause();break
 case 'taleSubject':
  if(+d.value!==settings.subject){
   chooseSubject(+d.value);showChapters()
   $('.taleSubjects [aria-pressed=true]').focus({preventScroll:true})
  }
  break
 case 'taleDiary':bellDiary(openPage);break
 case 'taleOpen':showChapters();break
 case 'talePick':showChapters(+d.page);break
 case 'taleShelf':showChapters(openPage);break
 case 'taleRead':resumeChapter();break
 case 'taleReset':readChapter();break
 case 'taleFlip':case 'taleNext':
  if(reading.index+1<chapters[openPage][reading.side].length)readChapter(reading.side,reading.index+1)
  else if(reading.side==='before'){
   if(storyRecord().done[openPage])readChapter('after')
   else missionPage()
  }
  else finishChapter()
  break
 case 'talePrev':
  if(reading.index)readChapter(reading.side,reading.index-1)
  else if(reading.side==='after')readChapter('before',chapters[openPage].before.length-1)
  break
 case 'taleMission':missionPage();break
 case 'taleStart':playChapter();break
 case 'taleAfter':readChapter('after');break
 case 'taleFinish':finishChapter(true);break
 case 'taleEnding':endingCard();break
 }
}
document.addEventListener('change',e=>{
 const key=e.target.dataset.setting
 if(scene!=='chapters'||!key)return
 settings[key]=+e.target.value+Number(key==='players')
 if(key==='grade')settings.group=6
 settings['level'+settings.subject]=settings.level
 save()
})
function readKeys(e){
 if(modal||e.target.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey)return false
 const k=e.code
 const primary={chapters:'taleRead',tale:'taleNext',mission:'taleStart',ending:'taleShelf',results:match?.episode!=null?'taleAfter':'',play:''}[scene]
 if(!primary)return false
 if(k==='Escape'&&scene!=='chapters'){
  e.preventDefault();if(!e.repeat)showChapters(openPage);return true
 }
 if(k==='ArrowRight'||k==='ArrowLeft'){
  if(scene==='chapters'||scene==='tale'){
   e.preventDefault()
   if(!e.repeat){
    if(scene==='tale')$('#panel [data-do="'+(k==='ArrowLeft'?'talePrev':'taleNext')+'"]').click()
    else showChapters((openPage+(k==='ArrowLeft'?9:1))%10)
   }
   return true
  }
 }
 if((k==='Enter'||k==='Space')&&e.target.tagName!=='BUTTON'){
  e.preventDefault()
  if(!e.repeat)($('#panel [data-do="'+primary+'"]')||$('#panel [data-do="taleStart"]'))?.click()
  return true
 }
 return false
}

// The drum leaves a gap for the player's answer. The second beat is driven by
// the scene clock so that leaving the page can't trigger an orphan sound.
function storyBeat(){
 if(!settings.fx)return
 note(50,0,.37,.27,'sine',-12);note(69,0,.09,.12,'triangle',-17)
}
function clap(){
 if(!settings.fx||!ac||ac.state!=='running')return
 const t=ac.currentTime,buffer=ac.createBuffer(1,Math.floor(ac.sampleRate*.2),ac.sampleRate)
 const noise=buffer.getChannelData(0)
 for(let i=0;i<noise.length;i++)noise[i]=Math.random()*2-1
 const band=ac.createBiquadFilter()
 band.type='bandpass';band.frequency.value=1280;band.Q.value=.9
 band.connect(mixer)
 for(const offset of [0,.011,.029,.065]){
  const signal=ac.createBufferSource(),g=ac.createGain(),start=t+offset
  signal.buffer=buffer;signal.connect(g);g.connect(band)
  g.gain.setValueAtTime(offset===.065?.15:.5,start)
  g.gain.exponentialRampToValueAtTime(.0001,start+(offset===.029?.19:.064))
  signal.start(start)
 }
}
function taleMotion(){
 if(reading.drum&&stageTime>=reading.drum){
  reading.drum=0;storyBeat()
  const button=$('.applause')
  if(button){button.classList.add('cue');$('#beatCue').textContent='三拍目！'}
 }
 if(reading.sprite){
  const initial=reading.at??=stageTime
  pose(reading.sprite,0,0,stageTime-initial<1.1?reading.mood:'idle')
 }
}
