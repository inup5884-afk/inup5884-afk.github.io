"use strict";
const sideKey='afterschool.mystery.extra1.';
let sideGame=null;
const perspectives=[
 {
  id:14,title:'写らなかった三人目',when:'序章の少し前',area:10,art:['side',0,1,2,3],
  intro:['写真係のわたしにだって、一枚だけ自分で撮れない写真がある。','空き教室の前に、赤い封ろうの手紙が落ちていた。拾うと、扉の向こうから先生の声。「スミレ、お願いがあるんだ」','「今日、二人がここに来るんだ。最初の一枚を撮ってくれないか」。手紙を扉に挟み直して、わたしは試し撮りに戻った。','廊下の窓越しに、椅子が二脚。写真にすると、その間に小さな耳がのぞいていた。','あれ？　空っぽの席に、もう一人？　写真を傾けたら、白いものが耳の横できらっと光った。','「自分が写らないの、さびしくない？」。前にセレナが聞いたとき、わたし、何てごまかしたっけ。'],
  goal:'誰もいないはずの窓辺に写ったのは誰？',
  clues:[['試し撮りの写真','耳の横に白い結び目。鏡に映して比べると、右の輪だけ小さい。今朝、わたしが結んだリボンと同じだ。'],['レンズ','ピントは奥の椅子に合わせた。手前のガラスに近い影だけ、ふんわりとぼけている。'],['別の一枚','半歩右に立って撮った一枚。窓枠を重ねて二枚を比べると、椅子に対して耳の位置が右にずれた。']],
  prompt:'耳の正体は？',options:['窓辺に隠れた先生','ガラスに映ったわたし','椅子の背に描いた絵'],correct:1,
  hint:'わたしが動いた分だけ、耳も一緒に動いた。どこを見れば、自分と目が合う？',
  turn:'二脚の間で、わたしのリボンが揺れている。……ここに入りたかったんだ。やがて、教室から二人の笑い声がした。',
  choices:['「二人の写真、撮ってもいい？」','「わたしも入って、いいかな」'],
  ends:[
   ['窓の中の特等席','窓に二人の笑顔が並んだ瞬間、シャッターを切る。「スミレもこっちに来て！　……あれ、もう写ってる！」','窓の中で、わたしも笑ってた。三人の写真は、最初から、ちゃんと撮れていた。'],
   ['十秒だけの勇気','「スミレもこっちに来て。先生、シャッターお願い！」。先生が笑った。「タイマーを押せば、私も入れるかな？」','タイマーは十秒。三歩で二人のところへ駆け込んだ。あと七秒。先生が後ろで猫のまねをして、みんなで笑った。']]
 },
 {
  id:2,title:'二小節ぶんの手紙',when:'第1話の翌日',area:0,art:['chapter1',0,0,3,1],
  intro:['わたしはエトワール。音楽室を通り過ぎるとき、つい足音を四拍子にしてしまう。','昨日の騒ぎは収まった。なのに今日も、扉の奥から小さな音が二つ。「トン、トン」。','入ってみると、ピアノの椅子に古い譜面が置いてあった。二小節だけ、音符がぜんぶ消えている。','わたしとミオしか知らない曲だ。五線を指で追う。消しゴムの跡がない。……これ、消したんじゃない。','譜面の下から、昔の練習ノートと小さな録音機が出てきた。再生ボタンには、ミオの描いた猫のシール。','廊下の向こうで、また二回。トン、トン。返事を待つみたいに、次の音は鳴らなかった。'],
  goal:'空白の二小節で、わたしに何をしてほしいの？',
  clues:[['録音の頭','かすかに机を二回たたく音。そのあと八拍ぶん、左手の低い音だけが続く。'],['書き込み','譜面の端に、子どもっぽい二匹の猫。一匹は座っていて、もう一匹は今にも駆け出しそう。'],['練習ノート','昔の私の字で「トントンは交代。右手は、その日好きな音を選ぶこと」。下にミオの花丸。']],
  prompt:'あの合図が聞こえたら？',options:['楽譜を最初から弾き直す','二小節、二人とも手を止める','低い音に合わせて自由に弾く'],correct:2,
  hint:'お休みなら、左手の音が八拍も続くのは変だよね。あのノート、もう一度だけ読もう。',
  turn:'最後の音を小さく口ずさんだら、扉の向こうで誰かも同じ音を伸ばした。ミオだ。……今度は、わたしから。',
  choices:['すぐに返事の八拍を弾く','扉を開けて、隣の席をたたく'],
  ends:[
   ['たった八拍の返事','一音目で指が震えた。三音目で扉が開いた。八音目で、違う声がわたしの旋律を歌っていた。','次の二小節は白いままにした。明日も、同じ返事になるとは限らないから。'],
   ['おかえり、左手','「そこ、まだわたしの席？」。ミオはいつもの三倍くらい、小さな声で言った。','わたしは椅子を半分あけて答えた。トン、トン。二人のひじが、久しぶりにぶつかった。']]
 },
 {
  id:7,title:'ライバルの招待状',when:'第10話の夕暮れ',area:9,art:['chapter10',0,0,2,1],
  intro:['ソルとセレナには、いつか絶対に勝つ。そう決めたわたし、ミオの下駄箱に、一通の挑戦状が届いた。','「七人が座ったあと、ひとつ空いてる席はどこ？」。差出人の名前はない。','ルオの字だ。あの子、わたしと勝負したいなら、直接言えばいいのに。','扉の向こうで椅子が鳴る。ポケットを探った。さっきまであった青いしおりも、ない。','あれはルオと二人で作った、世界に一枚しかないしおり。勝ったほうが、次の勝負まで預かる決まり。','この前、わたしが勝った日。「次、いつにする？」って聞く前に、ルオは帰っちゃったんだ。'],
  goal:'ルオがわたしに見つけてほしい席は？',
  clues:[['扉の小窓','部室に八席。机の上に白い名札が七枚。あと一席には、細長い青い紙が置いてある。'],['しおり','青い紙のすみに、金色の星と緑の糸。ルオが糸を選んで、わたしが星を押した、あのしおりだ。'],['招待状の裏','斜めにすると筆圧が残っている。「となりなら、次の謎も同じ速さで見つけられるよね」']],
  prompt:'青い紙は、何の代わりに置いてある？',options:['わたしの席を示す名札','勝負の残り時間','七人の得点表'],correct:0,
  hint:'窓から見える名札は七つ。ほかに一つだけ、わたしにしかわからない目印がある。',
  turn:'図のとおり、ルオの隣だけ椅子が引いてある。あの子ったら、口で言えないから、こんな回りくどいことを。……人のこと言えないか。',
  choices:['「謎、解けたよ！」と飛び込む','こっそり返事の挑戦状を書く'],
  ends:[
   ['次は出題係','「正解！」ルオの声が裏返った。見学の一年生が、こらえきれずに笑った。','わたしも笑って、席を半分あけた。「次はこっち。あなたが解く番だよ」'],
   ['青いしおりを半分こ','「この先、わたしが何度勝っても、ずっと隣にいる人は誰でしょう？」','「二人で持とうか」。ルオがはさみを出した。星はルオに、糸はわたしに。今日から二人の手帳に、同じ青がある。']]
 }
];
function sideUnlocked(){
 const clear=slots.some(i=>{const r=read(i);return r&&!r.error&&((r.stage==='final'&&r.results?.length>=10)||(r.round>1&&new Set((r.album||[]).map(a=>a.c)).size>=10))});
 try{if(clear)localStorage.setItem(sideKey+'open','1');return clear||localStorage.getItem(sideKey+'open')==='1'}catch{return clear}
}
const sideTrials=['窓越しの記念写真','右手で返す八拍','ふたりの座席表'];
const sideStages={intro:'物語',investigate:'調査',deduce:'推理',practice:'実践',choose:'選択',end:'結末',bonus:'写真の裏の約束'};
const sideTones=['ド','レ','ミ','ソ','ラ'],sideHz=[523.25,587.33,659.26,783.99,880];
const sideBonus=[
 [14,'終章の日。六枚の写真を机に置くと、ミオが真っ先に気がついた。「あれ？　どの写真にも、端っこに白いリボンがある」'],
 [7,'ここ、窓にも、ピアノの黒いふたにも。スミレ、こんなにいろんなところから見ててくれたの？'],
 [14,'ち、違うよ。みんなを撮ろうとしたら、わたしがちょっと写っちゃっただけで……。'],
 [2,'じゃあ、今日の一枚は真ん中に来て。合図はわたしが出す。……トン、トン。'],
 [0,'あっ。ミオ、タイマー、もう動いてる！　……待って、その紙、なに？'],
 [7,'次の挑戦状。「一度もシャッターを押さずに、全員を笑顔にしたのは誰？」'],
 [1,'あはは、わかった！　ほら、今、カメラを持ってない子だよ。'],
 [14,'写真の裏に、全員で一文字ずつ書いた。「つぎも、ここで」。今度はわたしが、最初の一文字を。']
];
const sideArt=i=>['side','chapter1','chapter10'][i];
const sideBase=i=>({id:i,phase:'intro',page:0,ends:[],seen:[],distance:-1,glass:false,notes:[],seats:[]});
function sideRestore(i,data){
 const empty=sideBase(i);
 if(!data||data.id!==i||!Array.isArray(data.ends)||!Array.isArray(data.seen))return empty;
 const unique=(a,n)=>[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<n))];
 const s={...empty,...data,seen:unique(data.seen,3),ends:unique(data.ends,2)};
 if(!['intro','investigate','deduce','practice','choose','end'].includes(s.phase))s.phase='intro';
 if(!Number.isInteger(s.page)||s.page<0||s.page>=(s.phase==='intro'?perspectives[i].intro.length:2))s.page=0;
 if(s.phase==='end'&&![0,1].includes(s.choice))s.phase='choose';
 if(!Number.isInteger(s.distance)||Math.abs(s.distance)>2)s.distance=-1;
 s.glass=s.glass===true;
 s.tunes=[0,1].map(j=>{
  const tune=data.tunes?.[j];
  return Array.isArray(tune)&&tune.length===8&&tune.every(t=>Number.isInteger(t)&&t>=0&&t<sideHz.length)?tune:null;
 });
 s.notes=(Array.isArray(s.notes)?s.notes:[]).filter(t=>Number.isInteger(t)&&t>=0&&t<sideHz.length).slice(0,8);
 s.seats=unique(Array.isArray(s.seats)?s.seats:[],8).filter(n=>n!==5).slice(0,2);
 return s;
}
function sideRead(i){
 try{return sideRestore(i,JSON.parse(localStorage.getItem(sideKey+i)))}catch{return sideBase(i)}
}
function sideSolved(s){
 if(s.id===0)return s.distance===0&&s.glass;
 if(s.id===1)return s.notes.length===8;
 const [luo,mio]=s.seats;
 return luo+4===5&&mio>0&&mio<3&&Math.abs(mio-luo)===1;
}
const sideCount=()=>perspectives.reduce((n,d,i)=>n+sideRead(i).ends.length,0);
function sideState(s){
 if(s.phase==='end')return s.page===0?'結末を読む':'読了';
 if(s.phase==='intro')return s.page>0?'つづき・'+(s.page+1)+' / '+perspectives[s.id].intro.length:'最初から';
 if(s.phase==='practice')return sideTrials[s.id];
 return sideStages[s.phase]+(s.phase==='investigate'?'・'+s.seen.length+' / 3':'');
}
let sidePlayback;
function sideStop(){
 clearInterval(sidePlayback);sidePlayback=null;
 document.querySelectorAll('.asBeat').forEach(el=>el.classList.remove('asBeat'));
}
function sidePlay(notes,root=app){
 sideStop();if(!notes.length)return;
 let beat=0;
 function next(){
  document.querySelectorAll('.asBeat').forEach(el=>el.classList.remove('asBeat'));
  if(document.hidden||beat===notes.length||!root.isConnected||(root===app?(!sideGame||sideGame.id!==1||pop.open):!pop.open)){sideStop();return}
  const note=notes[beat];
  orchestra.phrase([sideHz[note]],.2,.13);
  if(beat%2===0)orchestra.phrase([[130.81,196,146.83,130.81][beat/2]],.2,.14);
  root.querySelectorAll(`[data-pulse="${beat}"],[data-act="sideNote:${note}"]`).forEach(el=>el.classList.add('asBeat'));
  beat++;
 }
 sidePlayback=setInterval(next,385);next();
}
function sideList(){
 if(!sideUnlocked())return;
 sideStop();pop.close();sideGame=null;view='another';
 const total=sideCount();
 draw(locationArt(11),`<div class="top">${chip('leaveSide',g?'終章へ':'タイトルへ','home')}${soundButton()}</div>
 <section class="asLibrary"><div class="over">ANOTHER STORY</div><h2>もうひとつの放課後</h2>
 <div class="asCards">${perspectives.map((d,i)=>{
  const s=sideRead(i);
  return bt('side:'+i,`<div class="asArt">${frame(sideArt(i),[0,1,1][i])}<b>${cast[d.id]}の視点</b></div>
  <div class="asInfo"><small>${d.when}</small><h3>${d.title}</h3><div class="spread"><b>${sideState(s)}</b><small>結末　${s.ends.length} / 2</small></div></div>`,'','asCard');
 }).join('')}</div>
 <div class="actions">${gold('sideAlbum','思い出の写真帳　'+total+' / 6','book')}${total===6?bt('sideBonus','写真の裏の約束','heart'):''}</div>
 <p class="hint">短編ごとに自動保存します。${total===6?'３人から、最後の一枚が届きました。':'６つの結末を集めると、最後の一枚が届きます。'}</p></section>`,'asBg');
 warm('side','chapter1','chapter10');
}
function sideCommit(changes={}){
 const keep=sideGame.phase==='practice'&&(!changes.phase||changes.phase==='practice'),y=window.scrollY;
 Object.assign(sideGame,changes);
 const b=sideGame.phase==='bonus';
 try{localStorage.setItem(sideKey+(b?'bonus':sideGame.id),JSON.stringify(b?sideGame.page:sideGame))}catch{toast('このブラウザでは保存できません。')}
 pop.close();sideView();
 if(keep)window.scrollTo(0,y);
}
function sideAlbum(){
 const total=sideCount();
 modal('思い出の写真帳',`<p class="asIntro">読んだ結末　${total} / 6</p><div class="asGrid">${perspectives.map((d,i)=>{
  const s=sideRead(i);
  return d.ends.map(([title],j)=>s.ends.includes(j)?bt('sideMemory:'+(i*2+j),`<div class="asArt">${frame(d.art[0],d.art[3+j])}</div><small>${cast[d.id]}</small><b>${title}</b>`,'','asPhoto'):`<div class="asLocked">${icon('paw')}<small>${cast[d.id]}　／　${j+1}</small></div>`).join('');
 }).join('')}</div><div class="actions">${bt('close','戻る')}${total===6?gold('sideBonus','写真の裏の約束','heart'):''}</div>`);
}
function sideMemory(n){
 const i=Math.floor(n/2),j=n%2,d=perspectives[i];
 if(!d||!sideRead(i).ends.includes(j))return;
 const [title,a,b]=d.ends[j],tune=i===1&&sideRead(i).tunes?.[j];
 modal(title,`<div class="asMemory"><div class="asArt">${frame(d.art[0],d.art[3+j])}</div>
 <p>${a}</p><p>${b}</p>${tune?sideBars(tune):''}</div><div class="actions">${tune?bt('sideSong:'+j,'八拍を聴く','sound'):''}${gold('sideAlbum','写真帳に戻る','book')}</div>`);
}
function sideBars(notes){
 return `<div class="asBars">${Array.from({length:8},(_,n)=>`<span data-pulse="${n}">${sideTones[notes[n]]||'・'}</span>`).join('')}</div>`;
}
function sideWork(s){
 if(s.id===0)return `<p>窓に映ったわたしを二脚の椅子の真ん中に入れて、白いリボンまではっきり写そう。</p>
 <div class="asFinder">${frame('chapter0',2)}<div class="asReflection ${s.glass?'sharp':''}" style="left:${50+s.distance*16}%"></div><i></i></div>
 <div class="asMeter"><span>${s.distance===0?'中央':(s.distance<0?'左':'右')+Math.abs(s.distance)+'目盛り'}</span><span>ピント　${s.glass?'ガラス':'奥の椅子'}</span></div>
 <div class="actions">${bt('sideShift:0','左へ','','btn',s.distance<=-2)}${bt('sideFocus','ピントを切替')}${bt('sideShift:1','右へ','','btn',s.distance>=2)}</div>`;
 if(s.id===1)return `<p>トン、トン。左手の低い音に、好きな音で一拍ずつ返事を重ねよう。４拍ずつ、二小節。</p>
 ${sideBars(s.notes)}<div class="asKeyboard">${sideTones.map((t,i)=>bt('sideNote:'+i,t,'','asKey',s.notes.length===8)).join('')}</div>
 <div class="actions">${bt('sideUndo','一音戻す','','chip',!s.notes.length)}${bt('sidePlay','聴いてみる','sound','chip',!s.notes.length)}<span>${s.notes.length} / 8拍</span></div>`;
 return `<p>二人は窓側の列で隣同士。ルオの向かいにはミシェル。わたしの席は、列の端じゃない。</p>
 <div class="asTable"><small>窓　側</small><div class="asSeats">${Array.from({length:8},(_,n)=>bt('sideSeat:'+n,n===5?'ミシェル':s.seats[0]===n?'ルオ':s.seats[1]===n?'ミオ':String(n+1),'','asSeat'+(s.seats.includes(n)?' set':''),n===5||s.seats.includes(n)||s.seats.length===2)).join('')}</div><small>廊下側</small></div>
 <div class="actions">${bt('sideUndo','一つ戻す','','chip',!s.seats.length)}<span>${['まずルオの席を選ぶ','次にミオの席を選ぶ','二人の席を確認しよう'][s.seats.length]}</span></div>`;
}
function sideView(){
 const s=sideGame,d=perspectives[s.id],phase=s.phase,bonus=phase==='bonus';
 const top=`<div class="top"><span class="label">${bonus?'写真の裏の約束':cast[d.id]+'の視点'}</span><div class="row">${chip('sideList','短編一覧')}${soundButton()}</div></div>`;
 const clues=d.clues.map(([name],i)=>bt('sideFind:'+i,(s.seen.includes(i)?'✓ ':'')+name,'lens','chip')).join('');
 if(['investigate','deduce','practice'].includes(phase)){
  const solve=phase==='deduce',work=phase==='practice';
  const stamp=work?sideTrials[s.id]:solve?'推理する':'手がかりを集める';
  const visual=work?sideWork(s):`<div class="asArt">${frame(d.art[0],[2,0,0][s.id])}</div><div class="asTip">${face(d.id)}<p>${d.goal}</p></div>`;
  const ready=s.id===0||s.id===1&&s.notes.length===8||s.id===2&&s.seats.length===2;
  const question=work?`<p>${['立つ位置とピントを変えて、二人の間に自分の姿が映るか試してみよう。','八つの音を選んで、ミオと一緒に弾こう。速さも音の順番も自由だよ。','ルオが残した座席図。上の列と下の列は、机をはさんで向かい合っている。'][s.id]}</p>`:
   solve?`<h3>${d.prompt}</h3><div class="list">${d.options.map((x,i)=>bt('sideAnswer:'+i,`<b>0${i+1}</b>${x}`,'','item')).join('')}</div>`:
   `<p>一つずつ調べて、わかったことをつなげよう。</p><div class="list">${d.clues.map(([name],i)=>bt('sideFind:'+i,`<b>${s.seen.includes(i)?'✓':'0'+(i+1)}</b>${name}`,'lens','item')).join('')}</div>`;
  draw(locationArt(d.area),top+`<section class="asField">
    <div class="asLeft${work?' working':''}">${visual}</div>
    <div class="paper asPaper"><div class="over">${cast[d.id]}　／　${d.title}</div><h2>${stamp}</h2>${question}
    ${work?`<div class="asFeedback" role="status">${esc(s.miss||'')}</div><div class="actions">${gold('sideTest',['シャッターを切る','八拍を届ける','しおりを置く'][s.id],'play',!ready)}</div>`:''}
    ${work||solve?`<div class="asRecheck"><small>手がかりを読み返す</small><div class="actions">${clues}</div></div>`:`<div class="actions">${gold('sideSolve',s.seen.length===3?'推理する':'調査　'+s.seen.length+' / 3','play',s.seen.length!==3)}</div>`}
    </div></section>`,'asBg');
  return;
 }
 const intro=phase==='intro',end=phase==='end',decide=phase==='choose',story=d.ends[s.choice];
 const n=bonus?sideBonus[s.page][0]:d.id;
 const pic=bonus?still('side',s.page<3?2:3):still(d.art[0],intro?(s.id===0&&s.page>=3?2:d.art[s.page<2?1:2]):d.art[s.choice===1?4:3]);
 const body=bonus?sideBonus[s.page][1]:intro?d.intro[s.page]:decide?d.turn:story[s.page+1];
 const length=bonus?sideBonus.length:intro?d.intro.length:2,last=s.page===length-1;
 const actions=decide?d.choices.map((x,i)=>gold('sidePick:'+i,(s.ends.includes(i)?'✓ ':'')+x)).join(''):
   end&&last?`${chip('sideAgain','最初から')}${bt('sideRechoose','選び直す')}${gold(s.ends.length===2?'sideAlbum':'sideList',s.ends.length===2?'写真帳へ':'短編一覧へ','book')}`:
   bonus&&last?`${bt('sideBonus:0','読み返す')}${gold('sideList','短編一覧へ')}`:gold('sideNext',intro&&last?'調べに行く':'次へ','play');
 const extra=s.id===1&&!bonus&&!intro&&s.notes.length===8?chip('sidePlay','八拍を聴く','sound'):'';
 draw(pic,top+`<div class="novel asStory"><div class="spread"><b>${bonus?'最後の一枚':end?story[0]:d.title}</b>
 <div class="readPosition">${s.page?chip('sidePrev','‹ 前へ'):''}${decide?'':`<span>${s.page+1} / ${length}</span>`}${extra}${chip('sideArt','挿絵')}</div></div>
 <div class="line paper">${Players.expression(n,body)}<span><b>${cast[n]}</b>${body}</span></div><div class="actions">${actions}</div></div>`,'storyScene');
}
function sideAttempt(s){
 if(!sideSolved(s)){
  orchestra.cue('alert');
  const miss=s.id===0?(s.distance?'二脚の間にある白い枠に、耳の位置を合わせよう。':'リボンがぼやけてる。手前のガラスにピントを合わせよう。'):
   s.seats[0]!==1?'ミシェルは６番。真向かいは、窓側の同じ列だよ。':'ルオの両隣のうち、端ではない席を選ぼう。';
  sideCommit({miss});$('.asFeedback').scrollIntoView({block:'nearest'});return;
 }
 if(s.id===0)orchestra.cue('shutter');
 if(s.id===2)orchestra.cue('paper');
 sideCommit({phase:'choose',miss:''});
 if(s.id===1)sidePlay(s.notes);
}
function sideFocusAfter(a,i){
 const sel=Number.isInteger(i)?a+':'+i:a;
 const next=app.querySelector(`[data-act="${sel}"]:enabled`)||app.querySelector('[data-act=sideTest]:enabled');
 if(next)next.focus({preventScroll:true});
}
function anotherAct(a,i){
 if(a==='another'){sideList();return true}
 if(view!=='another')return false;
 sideStop();
 const s=sideGame,d=perspectives[s?.id];
 switch(a){
 case 'leaveSide':sideGame=null;g?render():title();break;
 case 'side':if(perspectives[i]){sideGame=sideRead(i);sideView()}break;
 case 'sideList':sideList();break;
 case 'sideAlbum':sideAlbum();break;
 case 'sideMemory':sideMemory(i);break;
 case 'sideSong':{
  const root=pop.querySelector('.asMemory'),notes=sideRead(1).tunes?.[i];
  if(root&&notes)sidePlay(notes,root);
  break;
 }
 case 'sideBonus':{
  if(sideCount()<6)break;
  let page=0;
  try{const saved=Number(localStorage.getItem(sideKey+'bonus'));if(i!==0&&sideBonus[saved])page=saved}catch{}
  sideGame={...sideBase(0),phase:'bonus',page};sideCommit();break;
 }
 case 'sideArt':expandStill(scene.dataset.pic,s.phase==='bonus'?'写真の裏の約束':d.title);break;
 case 'sidePrev':if(s.page>0)sideCommit({page:s.page-1});break;
 case 'sideNext':
  if(s.phase==='intro'&&s.page===d.intro.length-1)sideCommit({phase:'investigate',page:0});
  else if(s.phase==='end'&&s.page===0){
   if(s.id===1&&s.notes.length===8){s.tunes??=[null,null];s.tunes[s.choice]=s.notes.slice()}
   sideCommit({page:1,ends:[...new Set([...s.ends,s.choice])]});
  }
  else if(s.phase==='intro'||s.phase==='bonus'&&s.page<sideBonus.length-1)sideCommit({page:s.page+1});
  break;
 case 'sideFind':
  if(!s.seen.includes(i)){s.seen.push(i);sideCommit();orchestra.cue('clue')}
  modal(d.clues[i][0],`<div class="item">${face(d.id)}<span><b>${cast[d.id]}</b>${d.clues[i][1]}</span></div><div class="actions">${gold('close','戻る')}</div>`);break;
 case 'sideSolve':if(s.seen.length===3)sideCommit({phase:'deduce'});break;
 case 'sideAnswer':
  if(i!==d.correct){
   orchestra.cue('alert');modal('もう一度、思い出そう',`<p class="leadline">${d.hint}</p><div class="actions">${gold('close','考え直す')}</div>`);
  }else{sideCommit({phase:'practice',miss:''});orchestra.cue('clue')}
  break;
 case 'sideShift':sideCommit({distance:Math.max(-2,Math.min(2,s.distance+(i?1:-1))),miss:''});break;
 case 'sideFocus':sideCommit({glass:!s.glass,miss:''});break;
 case 'sideNote':if(s.notes.length<8&&sideHz[i]){orchestra.phrase([sideHz[i]]);sideCommit({notes:[...s.notes,i]})}break;
 case 'sidePlay':sidePlay(s.notes);break;
 case 'sideSeat':if(i!==5&&!s.seats.includes(i)&&s.seats.length<2)sideCommit({seats:[...s.seats,i],miss:''});break;
 case 'sideUndo':if(s.id===1)sideCommit({notes:s.notes.slice(0,-1)});else sideCommit({seats:s.seats.slice(0,-1),miss:''});break;
 case 'sideTest':if(s.phase==='practice')sideAttempt(s);break;
 case 'sidePick':sideCommit({choice:i,phase:'end',page:0});orchestra.cue('warm');break;
 case 'sideRechoose':sideCommit({phase:'choose',page:0,choice:null});break;
 case 'sideAgain':sideCommit({...sideBase(s.id),choice:null,ends:s.ends,miss:''});break;
 }
 if(sideGame?.phase==='practice'&&!pop.open&&a!=='sidePlay')sideFocusAfter(a,i);
 return true;
}
if(typeof module!=='undefined')module.exports={perspectives,sideBase,sideSolved,sideRestore,sideState,sideBonus};
