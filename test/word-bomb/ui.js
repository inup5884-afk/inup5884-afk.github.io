'use strict';
icons.volume=icons.sound;
icons.clock='<circle cx="16" cy="16" r="13" stroke="#ffd369" stroke-width="3"/><path d="M16 7v10l6 3" stroke="#fff" stroke-width="3"/>';
icons.flash='<path d="M17 2 5 18h9l-2 13L28 12H18l5-10z" fill="#ffdf54" stroke="#fff6ae" stroke-width="1.5"/>';
icons.rotate='<path d="M7 4h15q5 0 5 6m-4-3 4 4 4-4M4 17v10h20V17z" stroke="currentColor" stroke-width="2.7"/>';
icons.shrink='<path d="M5 11h6V5m10 0v6h6m0 10h-6v6M5 21h6v6" stroke="currentColor" stroke-width="3"/>';
const icon=k=>`<svg class="ico" viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
const hero=i=>`<span class="hero p${i}" aria-hidden="true"></span>`;
const grades=['基礎','中１','中２','中３'];
const groups=[['どうぶつ','食べもの','学校','くらし','自然','動き'],['人・仕事','学校','まち','身の回り','動詞','様子・位置'],['日常','社会','行動','思考','形容詞','表現'],['社会','考え方','行動','課題','形容詞','表現']];
const data=LIST.map(([en,ja,phrase,meaning],id)=>({id,en,ja,phrase,meaning,level:id<120?0:1+Math.floor((id-120)/60),group:Math.floor(id/(id<120?20:10))%6}));
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const memory='sol-serena-word-bomb-1';
let opts={level:0,sound:true,music:true,guide:true,peace:false,words:{},best:[0,0,0,0]};
try{Object.assign(opts,JSON.parse(localStorage.getItem(memory)||'{}'))}catch{}
function save(){try{localStorage.setItem(memory,JSON.stringify(opts))}catch{}}
let mode='home',game=null,popup='',from='',shelf=0,chapter=0,focusBefore=null;
let ac,voice=new Audio(),soundsReady=false;
function unlock(){
 try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}
}
function tone(hz,duration=.12,type='sine',delay=0,vol=.045,to=hz){
 if(!opts.sound||!ac)return;
 let t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(to,t+duration);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+duration+.03);
}
function chime(notes){notes.forEach((n,i)=>tone(n,.27,'triangle',i*.085,.095))}
function speak(id,part=0,manual=true){
 if(!opts.sound&&!manual)return;
 voice.pause();voice.src=VOICE[id][part];voice.volume=.93;voice.play().catch(()=>{if(manual&&mode==='play')notice('もう一度押してね')});
}
function syncTools(){
 $('#sound').innerHTML=icon(opts.sound?'sound':'mute');
 $('#sound').setAttribute('aria-label',opts.sound?'音をオフにする':'音をオンにする');
 $('#expand').innerHTML=icon(document.fullscreenElement?'shrink':'full');
 $('#expand').setAttribute('aria-label',document.fullscreenElement?'全画面を終了':'全画面');
 $('#expand').hidden=mode==='play'||!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
 $('#pause').hidden=mode!=='play';
}
async function toggleScreen(){
 try{
 if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen)await document.exitFullscreen();else document.webkitExitFullscreen()}
 else{const el=document.documentElement;if(el.requestFullscreen)await el.requestFullscreen();else el.webkitRequestFullscreen();try{await screen.orientation.lock('landscape')}catch{}}
 }catch{}syncTools()
}
function updateMenu(){
 const c=$('[data-act=resume]');c.hidden=!bookmark;
 $('#starts').classList.toggle('hasSave',!!bookmark);
 if(bookmark)c.innerHTML='つづき<small>'+grades[bookmark.level]+'　'+(bookmark.state.round+1)+'/3</small>';
 $('#levels').innerHTML=grades.map((g,i)=>`<button data-act="level" data-i="${i}" aria-pressed="${opts.level===i}">${g}</button>`).join('');
 syncTools();
}
function home(){
 if(popup==='pause')checkpoint();
 closePanel();game=null;mode='home';voice.pause();$('#app').classList.remove('playing');$('#home').hidden=false;$('#field').hidden=true;updateMenu()
}
function panel(type,head,body,allow=true){
 releaseInputs();voice.pause();
 if(!popup)focusBefore=document.activeElement;
 popup=type;
 $('#layer').hidden=false;
 for(let e of [$('#field'),$('#home'),$('.tools')])e.inert=true;
 const p=$('#panel');p.className=type;
 p.innerHTML=`<h2 id="heading">${head}</h2>${allow?'<button data-act="close" class="circle close" aria-label="閉じる">'+icon('x')+'</button>':''}<div class="body">${body}</div>`;
 p.querySelectorAll('canvas[data-pic]').forEach(c=>drawMini(c,c.dataset.pic));
 const first=p.querySelector('button.primary,button.pick')||p.querySelector('button');if(first)first.focus({preventScroll:true});
}
function closePanel(){
 if(!popup)return;
 popup='';voice.pause();$('#layer').hidden=true;$('#panel').innerHTML='';
 for(let e of [$('#field'),$('#home'),$('.tools')])e.inert=false;
 if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});focusBefore=null;releaseInputs()
}
const pic=k=>`<canvas width="256" height="256" data-pic="${k}"></canvas>`;
const btn=(act,label,cls='minor',id='')=>`<button data-act="${act}" class="${cls}" data-i="${id}">${label}</button>`;
function setup(){
 panel('set','キャラを選んでスタート',`<div class="caption">英語レベル　${grades[opts.level]}　／　全３ステージ　／　<span id="limit"></span></div>
 <div class="pickers">${names.map((name,i)=>`<button data-act="start" data-i="${i}" class="pick" style="--color:${colors[i]};--light:${colors[i]}76">${hero(i)}<b>${icon('paw')}${name}</b><span class="go">${icon('play')}</span></button>`).join('')}</div>
 <div class="switches"><button data-act="guide">つづりガイド<b></b></button><button data-act="peace">れんしゅう<b></b></button></div>
 <p class="fine" id="settingnote"></p>${bookmark?'<p class="replaceNote">キャラを選ぶと、保存した冒険を上書きします。</p>':''}`);toggles()
}
function toggles(){
 for(const k of ['guide','peace']){const el=$('[data-act="'+k+'"]');el.setAttribute('aria-pressed',String(opts[k]));el.querySelector('b').textContent=opts[k]?'ON':'OFF'}
 $('#limit').textContent=opts.peace?'時間制限なし':'各３分';
 $('#settingnote').textContent=opts.peace?'敵なし・ダメージなし。単語を作って月の扉へ！':'英単語を作り、敵を全部倒して、隠れた月の扉へ！'
}
function help(){
 from=popup==='pause'?'pause':'home';
 const rows=[
 [hero(0),'なぞって歩き、文字を集めよう','「ねこ」なら c → a → t の順に歩こう。タップや十字キーでも移動できるよ。'],
 [pic('bomb'),'レンガをこわして強くなろう','赤いマスから緑の矢印を頼りに逃げよう。炎で火力、ボムで置ける数、羽で速さがアップ。'],
 [pic('ghost'),'おばけとねずみを全部倒そう','敵を爆風に巻き込もう。自分は星の石に隠れると安全。れんしゅうは敵も時間制限もなし。'],
 [pic('open'),'単語を完成させて月の扉へ','単語を作ると扉の場所が光るよ。置いたボムは「起爆」で早く爆発させられるよ。']
 ];
 panel('help','遊び方',`<div class="helptext">${rows.map(([i,title,txt])=>`<div class="step">${i}<div><strong>${title}</strong><p>${txt}</p></div></div>`).join('')}</div><div class="fine">パソコンは矢印キーか WASD で移動、スペースでボム、Esc で一時停止</div>`)
}
function wordRow(w){
 return `<div class="entry"><div class="info"><b>${w.en}${opts.words[w.id]?'<i class="learn">✓</i>':''}</b><small>${w.ja}</small></div><button class="circle" data-act="listen" aria-label="${w.en} を聞く" data-i="${w.id}">${icon('sound')}</button><div class="enLine">${emphasize(w)}<small>${w.meaning}</small></div><button class="circle" data-act="sentence" aria-label="${w.en} の例文を聞く" data-i="${w.id}">${icon('sound')}</button></div>`
}
function book(){
 const list=data.filter(w=>w.level===shelf);
 panel('book','単語帳',`<div class="bookgrade">${grades.map((s,i)=>btn('shelf',s,i===shelf?'on':'',i)).join('')}</div>
 <div class="tabs">${groups[shelf].map((s,i)=>btn('chapter',s,i===chapter?'on':'',i)).join('')}</div>
 <div class="entries">${list.filter(w=>w.group===chapter).map(wordRow).join('')}</div>
 <div class="fine">クリアした単語　${list.filter(w=>opts.words[w.id]).length} / ${list.length}　　スピーカーで発音と例文を聞こう</div>`)
}
function pause(){
 if(!game||mode!=='play'||(popup&&popup!=='help'))return;
 checkpoint();
 panel('pause','ひとやすみ',`<div>${grades[opts.level]}　${zones[game.round]}　${game.score} pt</div><div class="pausebtn">${btn('close',icon('play')+'つづける','primary')}<div class="pauseTools">${btn('help',icon('help')+'遊び方')}${btn('music','BGM '+(opts.music?'ON':'OFF'))}</div>${btn('restart','同じ３問で最初から')}${btn('home','保存してタイトルへ')}</div>`)
}
function solved(){
 const g=game,w=g.word;
 clearCheckpoint();
 const report=scoreStage();
 opts.words[w.id]=(opts.words[w.id]||0)+1;save();chime([523,659,784,1047]);
 panel('solved','ステージクリア！',`<div class="summary">${pic('jump'+g.player)}<div class="winWord"><h3>${w.en}</h3><div class="row">${w.ja}<button data-act="listen" aria-label="単語を聞く" data-i="${w.id}" class="listen">${icon('sound')}</button></div></div></div>
 ${medals(report.marks)}
 <div class="example"><div class="en">${emphasize(w)} <button data-act="sentence" data-i="${w.id}" aria-label="例文を聞く" class="listen">${icon('sound')}</button></div><div class="jpLine">${w.meaning}</div></div>
 <div class="btns"><div class="gain">+${report.points} pt<small>レンガ ${report.bricks} 個</small></div>${btn('next',(g.round===2?'結果を見る':'次のステージへ')+icon('play'),'primary')}</div>`,false);speak(w.id,0,false)
}
function finish(){
 const g=game;
 if(!opts.peace){opts.best[opts.level]=Math.max(g.score,opts.best[opts.level]);save()}
 chime([392,523,659,784,659,784,1047]);
 const stars=g.results.reduce((n,r)=>n+r.marks.filter(Boolean).length,0);
 panel('finish','３問クリア！',`<div class="price">${grades[opts.level]}　★ ${stars}/9　${g.score} pt　${opts.peace?'れんしゅう':'ベスト '+opts.best[opts.level]+' pt'}</div>
 <div>${g.set.map(wordRow).join('')}</div><div class="btns">${btn('home','タイトルへ')}${btn('again','次の３問')}${btn('quiz',icon('sound')+'耳だめし','primary')}</div>`,false)
}
function over(){
 clearCheckpoint();
 chime([395,332,260,196]);
 panel('over',game.timeout?'タイムアップ！':'ハートがなくなったよ',`<div class="summary">${hero(game.player)}<div><div>${game.word.ja} の答えは</div><div class="price">${game.word.en}</div></div></div>
 <div class="pausebtn">${btn('retry','この問題から再挑戦','primary')}${btn('home','タイトルへ')}</div>`,false)
}
function dismiss(){
 if(['listenQuiz','recap'].includes(popup))return finish();
 if(popup==='help'&&from==='pause')return pause();
 if(['set','book','pause','help'].includes(popup))closePanel()
}
function clickAction(a,i){
 unlock();if(!['listen','word','sentence','sound','start'].includes(a))tone(690,.09,'sine',0,.06,880);
 switch(a){
 case 'level':opts.level=i;save();updateMenu();break;
 case 'set':setup();break;
 case 'resume':resume();break;
 case 'music':opts.music=!opts.music;save();$('[data-act=music]').textContent='BGM '+(opts.music?'ON':'OFF');if(opts.music&&!opts.sound){opts.sound=true;save();syncTools()}break;
 case 'quiz':quizStart();break;
 case 'answer':answerWord(i);break;
 case 'quizNext':nextWord();break;
 case 'result':finish();break;
 case 'peace':case 'guide':opts[a]=!opts[a];save();toggles();break;
 case 'start':start(i);break;
 case 'sound':opts.sound=!opts.sound;if(!opts.sound)voice.pause();else chime([660,880]);save();syncTools();break;
 case 'full':toggleScreen();break;
 case 'book':shelf=opts.level;chapter=0;book();break;
 case 'shelf':shelf=i;chapter=0;book();break;
 case 'chapter':chapter=i;book();break;
 case 'word':speak(game.word.id);break;
 case 'listen':case 'sentence':speak(i,+(a==='sentence'));break;
 case 'help':help();break;
 case 'pause':pause();break;
 case 'close':dismiss();break;
 case 'home':home();break;
 case 'again':start(game.player);break;
 case 'restart':start(game.player,game.set);break;
 case 'next':if(game.round===2)finish();else{game.lives=Math.min(3,game.lives+1);newRound(game.round+1)}break;
 case 'retry':game.lives=3;game.score=game.previous;game.power={...game.initial};newRound(game.round);break;
 case 'hint':hint();break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');
 if(b){clickAction(b.dataset.act,+b.dataset.i);return}
 if(e.target===$('#layer'))dismiss();
});
document.addEventListener('fullscreenchange',syncTools);
document.addEventListener('webkitfullscreenchange',syncTools);
document.addEventListener('pointerdown',unlock,{passive:true});
function initUI(){
 $('#art').src=ART.cover;$('#logo').src=ART.logo;
 for(const [key,name] of [['bg','cover'],['heroes','heroes'],['town','town'],['library','arena3'],['garden','arena5']])$('#app').style.setProperty('--'+key,'url("'+ART[name]+'")');
 $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
 $('#sparkles').innerHTML=Array.from({length:22},(_,i)=>`<i style="top:${(i*47+13)%93}%;left:${(i*29+1)%97}%;--s:${1.1+i%4*.56};--d:-${i*.71}s"></i>`).join('');
 $('.drift').innerHTML=Array.from({length:13},(_,i)=>`<i style="left:${(i*7+6)%99}%;animation-delay:-${i*2.1}s;animation-duration:${9+i%6}s"></i>`).join('');
 updateMenu();$('#home').hidden=false;
}
