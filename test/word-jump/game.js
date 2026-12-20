const categories=['どうぶつ','食べもの','学校','くらし','自然','動き'],locations=['moonHall','arena2','arena3','arena4','arena5','frostLibrary'];

const levels=['おてほん','穴うめ','ちょうせん'],notes=['うすい文字を お手本にしよう','最初の１文字だけが 見えるよ','日本語と音から つづりを考えよう'];
const memoryKey='SolSerenaWordJump-v1',reduced=matchMedia('(prefers-reduced-motion:reduce)');
let settings={towerPair:1,blind:0,pair:0,subject:0,grade:1,players:1,first:0,level:0,group:6,clock:1,music:true,fx:true,voice:true},stats={};
try{const saved=JSON.parse(localStorage.getItem(memoryKey));if(saved){Object.assign(settings,saved.settings);stats=saved.stats||{}}}catch{}
function save(){try{localStorage.setItem(memoryKey,JSON.stringify({settings,stats}))}catch{}}
let gradeFilter=1;
let scene='home',modal='',mode='vs',match=null,groupFilter=-1,filter='all',returnFocus;
const artPreload={};
const grades=['基礎','中１','中２','中３'],subjects=['英語','国語'];
const jp=()=>settings.subject===1,subjectName=()=>subjects[settings.subject];
const themes=[
 [categories,['人・仕事','学校','まち','身の回り','動詞','様子・位置'],['日常','社会','行動','思考','形容詞','表現'],['社会','考え方','行動','課題','形容詞','表現']],
 [['くらし','気持ち','日と数'],['くらし','気持ち','四字熟語'],['社会','心と考え','四字熟語'],['社会','思考と表現','四字熟語']]
]
const wordList=WORDS.map(([en,ja,phrase,translation],id)=>{
 const subject=+(id>=300),grade=subject?Math.floor((id-300)/30):id<120?0:1+Math.floor((id-120)/60)
 const group=grade===0&&!subject?Math.floor(id/20):Math.floor(id/10)%(subject?3:6)
 return {en,ja,phrase,translation,id,subject,grade,group}
})
if(!themes[settings.subject]?.[settings.grade]?.[settings.group])settings.group=6;
function shuffle(list){
 let a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
const audioPlayer=new Audio();
audioPlayer.preload='auto';
let ac,mixer,tickMusic=0,beat=0,toaster;
function initAudio(){
 try{
 if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();mixer=ac.createGain();mixer.gain.value=.5;mixer.connect(ac.destination)}
 if(ac.state==='suspended')ac.resume()
 }catch{}
}
function notify(msg){
 $('#toast').hidden=false;$('#toast').textContent=msg;clearTimeout(toaster);toaster=setTimeout(()=>$('#toast').hidden=true,2400)
}
function stopVoice(){audioPlayer.pause();audioPlayer.onended=null}
function pronounce(w,t=0,manual=false){
 if(!settings.voice&&!manual)return
 stopVoice();audioPlayer.src=VOICE[w.en][t];audioPlayer.volume=1
 let p=audioPlayer.play()
 if(p)p.catch(e=>{if(e.name!=='AbortError'&&manual)notify('音声を再生できませんでした')})
}
function note(midi,delay,duration,amp=.095,type='triangle',slide=0){
 if(!ac||ac.state!=='running')return;
 const osc=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay,f=440*2**((midi-69)/12)
 osc.type=type;osc.frequency.setValueAtTime(f,t);
 if(slide)osc.frequency.exponentialRampToValueAtTime(f*2**(slide/12),t+duration)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(g);g.connect(mixer);osc.start(t);osc.stop(t+duration+.01)
}
function fx(key,n=0){
 if(!settings.fx)return;
 if(key==='jump')return note(57,0,.17,.055,'square',16)
 if(key==='bad')return note(48,0,.25,.07,'sawtooth',-9)
 if(key==='sprint')return note(56,0,.23,.11,'triangle',27)
 if(key==='zap')return note(64,0,.26,.047,'square',-23)
 const seq={bell:[96,103,108,103],royal:[55,60,63,67,72],link:[81,88,93],thunder:[45,43,40],victory:[72,76,79,84,88,91],warn:[65,65],smash:[67,84,91],fever:[76,79,83,86,88,91],tap:[81,88],point:[72,76,79,84,88],coin:[76+n,83+n],end:[72,76,79,84,88,86,91],ready:[72],go:[84,91],miss:[71,69,67,64],hint:[79,83,86]}[key]||[]
 seq.forEach((m,i)=>note(m,i*(key==='tap'?.047:.09),key==='tap'?.115:.3,.16))
}
const tune=[76,0,79,0,84,0,83,79,81,0,76,0,72,0,74,76,77,0,81,0,84,0,88,86,83,0,79,0,0,0,72,74,76,0,79,0,84,0,88,0,86,0,83,81,79,0,76,0,81,0,77,0,76,0,74,0,72,0,79,0,72,0,0,0];
function musicStep(){
 if(!ac||ac.state!=='running'||!settings.music||modal||document.hidden||scene!=='play'||match.phase==='answer')return;
 if(tickMusic<ac.currentTime)tickMusic=ac.currentTime+.018
 while(tickMusic<ac.currentTime+.12){
 if(match.king){
  const n=beat%32,t=tickMusic-ac.currentTime,vol=audioPlayer.paused?.04:.011
  const root=[45,41,43,40][n>>3]
  const melody=[81,0,84,83,81,76,79,0,77,0,81,84,88,84,81,0,79,0,83,86,83,79,74,76,80,0,83,88,86,83,80,0][n]
  note(root+[0,12,7,12][n%4],t,.18,vol*1.22)
  if(melody)note(melody,t,.2,vol*.48,'square')
  tickMusic+=.139;beat++;continue
 }
 const i=beat%64,d=tickMusic-ac.currentTime,vol=audioPlayer.paused?.04:.012,base=[48,45,41,43,48,40,41,48][i>>3]
 if(tune[i])note(tune[i],d,.22,vol*.48,'square')
 if(i%2===0)note(base+[0,12,7,12][(i%8)/2],d,.26,vol*1.7)
 if(i%4===3)note(base+19,d,.16,vol*.8)
 tickMusic+=.172;beat++
 }
}
function setScene(next){
 scene=next;stopVoice();closeModal(false);
 $('#game').dataset.scene=next;$('#home').hidden=next!=='home';$('#panel').hidden=next==='home'||next==='play';$('#playfield').hidden=next!=='play';
 $('#tools').hidden=next!=='home';$('#glints').hidden=next==='play';
 if(next!=='play'){$('#playfield').innerHTML='';$('#sky').style.removeProperty('background-image');$('#panel').scrollTop=0}
 if(next==='home'){match=null;$('#panel').innerHTML=''}
}
function openModal(kind,content,wide=false){
 returnFocus=document.activeElement;
 modal=kind;releaseAll();
 let layer=$('#layer');layer.hidden=false;
 layer.innerHTML='<section class="card pop '+(wide?'wide':'')+'" role="dialog" aria-modal="true" aria-labelledby="popupHeading">'+content+'</section>';
 for(const id of ['#home','#tools','#panel','#playfield'])$(id).inert=true
 layer.querySelector('button')?.focus({preventScroll:true})
}
function closeModal(focus=true){
 if(!modal)return;
 if(modal==='postMemo')stopVoice()
 modal='';$('#layer').hidden=true;$('#layer').innerHTML='';
 for(const id of ['#home','#tools','#panel','#playfield'])$(id).inert=false;
 if(focus&&returnFocus?.isConnected)returnFocus.focus({preventScroll:true})
 lastFrame=performance.now()
}
const xButton='<button class="round close" data-do="close" aria-label="閉じる">'+icon('x')+'</button>';
const backButton='<button class="round back" data-do="home" aria-label="タイトルへ">'+icon('back')+'</button>';
const title=(s,k='')=>'<h2>'+icon('star')+s+icon('star')+'</h2>'+(k?'<div class="sub">'+k+'</div>':'');
const pill=(key,value,label)=>'<button data-do="pick" data-key="'+key+'" data-value="'+value+'" aria-pressed="'+(settings[key]===value)+'">'+label+'</button>';
function setup(keep=false){
 if(mode==='tower')return towerSetup(keep)
 if(special())return arcadeSetup(keep);
 let oldScroll=$('#panel').scrollTop
 if(!keep)setScene('setup');
 const s=settings,solo=s.players===1,vs=mode==='vs';
 $('#panel').innerHTML=`<section class="card menu ${vs?'red':'blue'}">${backButton}
 <h2 class="cap">${icon(vs?'battle':'team')}${vs?'対戦':'協力'}モード</h2>
 <div class="sub">${vs?'先に単語を完成させて、星の数で勝負！':'交代でジャンプ！　次の文字を先に押してリレー！'}</div>
 <div class="players"><div class="person">${hero(s.first)}<span>1P　${names[s.first]}</span></div>
 <div class="middle"><div class="pick">${pill('players',1,'ひとり ＋ CPU')+pill('players',2,'ふたり')}</div>
 <button data-do="swap" class="swap">${icon('swap')}キャラを入れかえ</button></div>
 <div class="person">${hero(1-s.first)}<span>${solo?'CPU':'2P'}　${names[1-s.first]}</span></div></div>
 <div class="gradeRow"><b>${subjectName()}のレベル</b><div class="pick grades">${grades.map((t,i)=>pill('grade',i,t)).join('')}</div></div>
 <h3>テーマ</h3><div class="pick groups">${themes[s.subject][s.grade].map((t,i)=>pill('group',i,t)).join('')+pill('group',6,'おまかせ')}</div>
 <h3>ヒントの量</h3><div class="pick">${levels.map((t,i)=>pill('level',i,t)).join('')}</div>
 <div class="note">${jp()?['うすい文字をなぞって読もう','初めの１文字を手がかりにしよう','漢字を見て読み方を考えよう'][s.level]:notes[s.level]}${solo&&vs?'　／　CPU '+['ゆっくり','ふつう','はやい'][s.level]:''}</div>
 ${vs?'':'<div class="pick clockPick">'+pill('clock',1,'時間あり')+pill('clock',0,'時間なし')+'</div>'}
 <button class="primary ${vs?'red':'blue'}" data-do="start">${icon('play')}スタート<small>全５問</small></button>
 <div class="keyNote">${solo?'← → で移動、↑ でジャンプ':'1P は A・D と W　／　2P は ←・→ と ↑'}<br class="narrow">　文字をタップしても OK！</div></section>`
 if(keep)$('#panel').scrollTop=oldScroll
}
function help(){
 openModal('help',`${xButton}<h2 id="popupHeading">あそびかた</h2>
 <div class="tutorial"><b class="sampleBlock">${jp()?"そ":"C"}</b><b>${jp()?"空":"ねこ"}</b><span class="example">${jp()?"そ ら":"C A T"}</span>${hero(0)}</div>
 <div class="rules">
 <p><strong>ことばタワー</strong>塔の中を走って順番に文字を集めよう。５問の協力か対戦。文字をタップすると１人目がそこへ移動するよ。ふたりなら自分のキャラを文字までドラッグしても遊べるよ。</p>${towerRules()}
 <p><strong>ストーリー「星降る夜の手紙」</strong>子猫のベルと手紙を届ける全10話。好きな話から遊べるよ。クリアで１文字ずつ手紙が完成！ 教科ごとに進み具合を記録するよ。</p>
 <p><strong>金の鈴</strong>ステージごとのお題に挑戦！ 鈴を集めると「ベルの日記」が読めるよ。鈴を取らなくても次の話に進めるよ。</p>
 <p><strong>星の階段・光の門</strong>第４話と第７話では文字をタップするか、左右に動いて上キーで跳ぼう。正解に鈴がついている間にジャンプすると鈴が取れるよ。ふたりなら次の段も先に選べるよ。</p>
  <p><strong>星ふりキャッチ</strong>３つのお題から１つを選び、降る文字を左から順に集めてね。対戦は５語先取、協力はふたりで５語完成を目指そう！</p>
 <p>赤い帯はおじゃま雲が通る合図。よけるか、ダッシュで体当たり！ 文字でパワー１つ、雲を倒すと２つ。３つで５秒間のフィーバー！ 雲を弾いて少し遠くの文字も取れるよ。</p>
 <p>協力で３秒以内に交代して取るとパワーが２倍！ 対戦で同じ言葉を集めていたら、相手に先を越されても自分の印が付いたお題を続けられるよ。</p>
 <p><strong>カミナリ大王</strong>星が４つになると登場！ 赤い帯をよけるか、帯の中でダッシュして反撃。最後の言葉を完成させて大王を倒そう！</p>
 <div class="howkeys">1P　WASD で移動、スペースでダッシュ<br>2P　矢印キーで移動、Enter でダッシュ<br>ひとりなら文字をタップして追いかけよう。</div>
 <p><strong>ジャンプ対戦・協力</strong>文字の下からジャンプ！ ブロックをタップしても OK。対戦では先に完成すると星１つ。協力では交代で１文字ずつ。５問中３問できたらクリア！</p>
 <p>次の番の人は先に文字を押して、ジャンプを予約できるよ。キーボードなら文字の下でジャンプキー。もう一度押すか、左右に動くと解除。予約が当たるとリレー成功！　時間ありなら最大１秒回復するよ。</p>
 <div class="howkeys">1P　A・D で移動、W でジャンプ<br>2P　←・→ で移動、↑ でジャンプ</div>
 <p><strong>ことばパズル</strong>上下左右に動いて、好きな順に文字を当てよう。同じ文字はまとめて開くよ。電球のヒントはチャンスを１つ使うよ。</p></div>
  <button class="soft" data-do="close">わかった！</button>`,true)
}
function soundRows(){
 return [['music','音楽'],['fx','効果音'],['voice','音声の自動再生']].map(([key,label])=>'<button data-do="audio" data-key="'+key+'" class="toggle" aria-pressed="'+settings[key]+'">'+label+'<b>'+(settings[key]?'ON':'OFF')+'</b></button>').join('')
}
function soundSymbol(){
 $('#tools button').innerHTML=icon(settings.music||settings.fx||settings.voice?'sound':'mute')
}
function pause(soundOnly=false){
 stopVoice();openModal(soundOnly?'sound':'pause',xButton+'<h2 id="popupHeading">'+(soundOnly?'音の設定':'ひとやすみ')+'</h2><div id="audioRows">'+soundRows()+'</div>'+
 (soundOnly?'<div class="note">音のボタンを押すと、いつでも発音を聞けるよ</div><button class="soft" data-do="close">とじる</button>':'<div class="howkeys">'+(mode==='post'?postKeys():mode==='tower'?towerControls()+'<br>空中でもう一度ジャンプで特技。盾が光ったらガード！':mode==='stairs'?stairGuide(match.episode)+'<br>'+stairKeys():special()?arcadeKeys():mode==='coop'?'次の文字を先に押してジャンプを予約！<br>同じ文字を押すか左右に動くと解除。<br>1P　A・D・W　／　2P　←・→・↑':'ブロックをタップ、または移動してジャンプ！<br>1P　A・D・W　／　2P　←・→・↑')+'</div>'+(match?.episode!=null?bellHelp(match):'')+'<button class="primary blue" data-do="close">つづける</button><button class="lineBtn" data-do="leave">'+(match?.episode!=null?'話を選び直す':'タイトルにもどる')+'</button>'))
}
function voiceButton(w,t=0,label=''){
 return '<button class="voice" data-do="voice" aria-label="'+(label||(t?'例文を聞く':'発音を聞く'))+'" data-id="'+w.id+'" data-type="'+t+'">'+icon('sound')+(label?'<span>'+label+'</span>':'')+'</button>'
}
function example(w){
 const key=jp()?w.ja:w.en
 const start=w.phrase.toLowerCase().indexOf(key)
 if(start<0)return w.phrase
 const end=start+key.length
 return w.phrase.slice(0,start)+'<mark>'+w.phrase.slice(start,end)+'</mark>'+w.phrase.slice(end)
}
function bookWords(){
 return wordList.filter(w=>w.subject===settings.subject&&w.grade===gradeFilter&&(groupFilter===-1||groupFilter===w.group))
}
function learned(scope=bookWords()){return scope.filter(w=>stats[w.en]?.good&&!stats[w.en].review).length}
function practice(words){
 if(!words.length)return
 mode='puzzle';startArcade(words.slice(0,10),true)
}
function book(keep=false){
 const old=keep?$('.bookRows').scrollTop:0;
 if(!keep)setScene('book');
 const scope=bookWords(),review=scope.filter(w=>stats[w.en]?.review)
 const done=learned(scope)
 const rows=filter==='all'?scope:filter==='seen'?scope.filter(w=>stats[w.en]):review
 $('#panel').innerHTML=`<section class="card journal">${backButton}${title(jp()?'ことば帳':'単語帳')}
 <div class="studyProgress"><label for="mastery">おぼえた言葉</label><progress id="mastery" value="${done}" max="${scope.length}"></progress><b>${done} / ${scope.length}</b></div>
 <div class="selectors"><select id="gradeFilter" aria-label="学年">${grades.map((s,i)=>'<option value="'+i+'" '+(i===gradeFilter?'selected':'')+'>'+s+'</option>').join('')}</select><select aria-label="テーマ" id="groupFilter">${['全テーマ',...themes[settings.subject][gradeFilter]].map((s,i)=>'<option value="'+(i-1)+'" '+(i-1===groupFilter?'selected':'')+'>'+s+'</option>').join('')}</select>
 <select aria-label="練習の記録" id="filter">${[['all','すべて'],['seen','遊んだ言葉'],['review','復習']].map(([k,s])=>'<option value="'+k+'" '+(k===filter?'selected':'')+'>'+s+'</option>').join('')}</select></div>
 <div class="bookRows">${rows.map(w=>`<article><div><b lang="${jp()?'ja':'en'}">${jp()?w.ja:w.en}</b>${voiceButton(w)}<span>${jp()?w.en:w.ja}</span><em>${stats[w.en]?.review?'もう一度':stats[w.en]?.good?'★':''}</em></div><div><span lang="${jp()?'ja':'en'}">${example(w)}</span>${voiceButton(w,1)}</div><small>${w.translation}</small></article>`).join('')||('<p>'+(filter==='review'?'復習する言葉はありません。':'まだ遊んだ言葉がありません。')+'</p>')}</div>
 <div class="studyActions">${review.length?'<span>もう一度　<b>'+review.length+' 語</b></span><button class="soft" data-do="practice">'+icon('play')+' 復習パズル '+Math.min(review.length,10)+'問</button>':'<span>★ はヒントやミスなしで完成できた言葉</span>'}</div></section>`
 $('.bookRows').scrollTop=old
}
function deal(){
 let pool=wordList.filter(w=>w.subject===settings.subject&&w.grade===settings.grade&&(settings.group===6||w.group===settings.group))
 if(settings.level===0){const short=pool.filter(w=>w.en.length<=5);if(short.length>=5&&short.some(w=>!stats[w.en]))pool=short}
 let order=shuffle(pool).sort((a,b)=>((stats[a.en]?.seen||0)-(stats[b.en]?.seen||0)));
 const review=order.filter(w=>stats[w.en]?.review).slice(0,1);
 let set=review.concat(order.filter(w=>!review.includes(w))).slice(0,5);
 return settings.level===0?set.sort((a,b)=>a.en.length-b.en.length):shuffle(set)
}
function results(){
 if(match.episode!=null)return chapterResults()
 if(special())return arcadeResults();
 setScene('results')
 let {history,score,deck}=match,vs=mode==='tower'?!match.coop:mode==='vs',goal=Math.ceil(deck.length*.6),tie=vs&&score[0]===score[1],win=vs?score[0]>score[1]:score[0]>=goal;
 let again=history.filter(x=>x.review).length;
 let head=mode==='tower'&&match.coop?(match.rush?'ボスラッシュ制覇！':deck.length===5?'ことばタワー制覇！':'復習クリア！'):vs?(tie?'ひきわけ！':playerName(+!win)+'の勝ち！'):win?'ふたりでクリア！':'あと少し！'
 let sum=mode==='tower'?towerSummary(match):vs?playerName(0)+'　★ '+score[0]+'　―　★ '+score[1]+'　'+playerName(1):'ふたりの星　'+score[0]+' / '+deck.length+'　（目標 '+goal+'）'
 $('#panel').innerHTML=`<section class="card results">${backButton}<div class="endPic" style="background-image:url(${ART[win||tie?'encore':'bellCover']})"></div>
 ${title(head,sum)}${match.rush?rushReport(match):mode==='tower'?towerBadges(match):''}
 <div class="reviewList">${history.map(x=>'<div><b class="'+(x.review?'repeat':'')+'">'+(x.review?'復習':'★')+'</b><strong lang="'+(jp()?'ja':'en')+'">'+(jp()?x.word.ja:x.word.en)+'</strong><span>'+(jp()?x.word.en:x.word.ja)+'</span>'+voiceButton(x.word)+'</div>').join('')}</div>
 ${mode==='tower'?postButton(history):''}
 <div class="endBtns"><button class="soft" data-do="again">もう一度</button>${again?'<button class="soft" data-do="retry">復習 '+again+'問</button>':''}
 <button class="soft" data-do="settings">設定へ</button></div></section>`
 if(match.rush)drawPortraits()
 fx(win||tie?'end':'point')
}
function chooseSubject(n){
 if(settings.subject===n)return
 settings.subject=n;settings.group=6;settings.level=settings['level'+n]??(n?1:0)
 save();syncSubject()
}
function doAction(button){
 const d=button.dataset,action=d.do;
 initAudio();
 if(!['voice','audio','block','control','land','hint','pause','start','next'].includes(action))fx('tap')
 if(action.startsWith('tale'))return storyAction(d)
 switch(action){
 case 'postStart':startPost(scene==='results'?match:null);break
 case 'postAgain':startPost(match.previous,match.deck);break
 case 'postMemo':postMemo(+d.at);break
 case 'postPick':postPick(+d.lane);break
 case 'postFull':mode='tower';startTower(match.deck);break
 case 'postReturn':{
  const back=match.previous;mode='tower'
  if(back){match=back;results()}else setup()
  break
 }
 case 'rushInfo':rushIntro();break
 case 'rushStart':startRush();break
 case 'towerGuide':openModal('guide',xButton+'<h2 id="popupHeading">操作としかけ</h2><div class="rules"><p>'+towerControls()+'</p>'+towerRules()+'</div><button class="soft" data-do="close">わかった！</button>');break
 case 'tPass':towerPass();break
 case 'tPortal':case 'towerHint':case 'tLetter':case 'tBox':case 'tSwitch':case 'tSteps':case 'tSpring':towerAction(d);break
 case 'tower':case 'puzzle':case 'catch':case 'vs':case 'coop':mode=action;setup();break
 case 'subject':chooseSubject(+d.value);break
 case 'pick':if(d.key==='grade'&&settings.grade!==+d.value)settings.group=6;
 settings[d.key]=Number(d.value);settings['level'+settings.subject]=settings.level;save();setup(true);
 $('#panel [data-key="'+d.key+'"][data-value="'+d.value+'"]')?.focus({preventScroll:true});break
 case 'swap':settings.first=1-settings.first;save();setup(true);break
 case 'settings':setup();break
 case 'home':setScene('home');break
 case 'practice':practice(shuffle(bookWords().filter(w=>stats[w.en]?.review)));break
 case 'returnBook':book();break
 case 'start':case 'again':
 if(action==='again'&&match.rush){startRush();break}
 if(action==='again'&&match.practice){practice(match.deck);break}
 mode==='tower'?startTower(deal()):special()?startArcade():startMatch(deal());break
 case 'solve':if(mode==='puzzle'&&match.phase==='running')endPuzzle(false);break
 case 'gate':stairGate(+d.to);break
 case 'land':stairTarget(+d.floor,+d.col);break
 case 'stairHint':stairHint();break
 case 'cell':puzzleGo(+d.cell);break
 case 'retry':if(mode==='tower'){startTower(match.history.filter(h=>h.review).map(h=>h.word));break}if(mode==='puzzle'){startArcade(match.history.filter(h=>h.review).map(h=>h.word),match.practice);break}startMatch(match.history.filter(h=>h.review).map(h=>h.word));break
 case 'help':help();break
 case 'book':gradeFilter=settings.grade;groupFilter=-1;filter='all';book();break
 case 'sound':pause(true);break
 case 'audio':settings[d.key]=!settings[d.key];save();soundSymbol();$('#audioRows').innerHTML=soundRows();$('#audioRows [data-key="'+d.key+'"]').focus({preventScroll:true});fx('tap');if(d.key==='voice'&&settings.voice)pronounce(wordList[jp()?300:0]);break
 case 'full':try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notify('全画面表示には対応していません'))}catch{notify('全画面表示には対応していません')}break
 case 'voice':if(jp()&&scene==='play'&&['ready','running'].includes(match.phase)){if(mode==='post')postListen();else match.heard=true}pronounce(wordList[+d.id],+d.type,true);break
 case 'pause':pause();break
 case 'leave':if(match?.episode!=null){
   openModal('leave','<h2 id="popupHeading">話を選び直す？</h2><p>次はこのステージの最初から遊べるよ。</p><button class="soft" data-do="taleShelf">話を選ぶ</button> <button class="soft" data-do="close">つづける</button>');break
  }
  openModal('leave','<h2 id="popupHeading">ここで終わる？</h2><p>このゲームの途中経過は消えるよ。</p><button class="soft" data-do="home">タイトルにもどる</button> <button class="soft" data-do="close">つづける</button>');break
 case 'close':stopVoice();closeModal();break
 case 'block':target(+d.id,+d.pos);break
 case 'control':control(+d.id,d.key);break
 case 'hint':hint(+d.id);break
 case 'next':if(match.phase==='answer'){if(match.history.length>=match.deck.length)results();else if(mode==='tower')towerRound();else if(mode==='stairs')stairRound();else if(mode==='puzzle')puzzleRound();else beginRound()}break
 }
}
async function boot(){
 for(const n of ['jump','walk','run','emote'])if(ART[n].startsWith('data:')){
  const raw=atob(ART[n].split(',')[1]),a=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i)
  ART[n]=URL.createObjectURL(new Blob([a],{type:'image/png'}))
 }
 for(const n of ['town','heroes','mice','jump','walk','run','emote'])document.documentElement.style.setProperty('--'+n,'url('+ART[n]+')');
 const ready=[document.fonts.load('40px Dela','あそび').catch(()=>{})]
 for(const n of ['town','heroes']){
  const image=artPreload[n]=new Image()
  image.src=ART[n];ready.push(image.decode().catch(()=>{}))
 }
 if(location.hash==='#rush'||location.hash==='#tower'){
  towerArtLoad()
  if(location.hash==='#rush')ready.push(Promise.race([artPreload.villains.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,2600))]))
 }
 await Promise.all(ready)
 paintHome();$('#modes [data-do=tower] .ico').outerHTML=keepPic;$('#modes [data-do="catch"] .ico').outerHTML=stormArt;soundSymbol();setScene('home');
 for(const n of ['jump','run','emote','walk']){
  artPreload[n]=new Image();artPreload[n].src=ART[n]
 }
 if(!document.fullscreenEnabled)$('[data-do="full"]').hidden=true
 document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(!b||b.disabled||b.closest('[hidden],[inert]'))return;if((b.dataset.do==='control'&&e.detail)||(b.dataset.do==='block'&&e.pointerType==='touch'))return;doAction(b)})
 document.addEventListener('change',e=>{if(e.target.id==='gradeFilter'){gradeFilter=+e.target.value;groupFilter=-1;book()}else if(e.target.id==='groupFilter'){groupFilter=+e.target.value;book()}else if(e.target.id==='filter'){filter=e.target.value;book()}})
 arcadeControls();hookControls();requestAnimationFrame(loop)
 const direct=location.hash.match(/^#story-(10|[1-9])$/)
 if(direct)showChapters(Number(direct[1])-1)
 if(location.hash==='#post'){mode='tower';startPost()}
 if(['#tower','#rush'].includes(location.hash)){mode='tower';setup();if(location.hash==='#rush')rushIntro()}
}
