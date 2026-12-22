'use strict';
const Letter=(()=>{
 const message='この部屋で、ひとりでに椅子が増えます。';
 const evidence=[
  ['カップ',1,'まだ温かいね。カップの底の丸い跡は三つ。……一つだけ、誰かが持っていった？'],
  ['窓の鍵',0,'どの窓も内側から鍵がかかってる。外から手を入れるすき間もないよ。'],
  ['ガラス',1,'わたしたちの足元に、白い上履きがもう一足だけ映ってる。あっ、つま先が動いた！']
 ];
 const marks=[
  ['ピアノの譜面立て',2,'一人で弾き始めるとね、隣の椅子をちょっとだけ引いておくの。もう一人、座りやすいように。'],
  ['読書灯の台座',3,'この席、背の低い子が座ると足が浮くの。明日は小さな足台も持ってこようかな。'],
  ['姿見の木枠',4,'鏡に映った私は平気な顔をしていた？　ふうん。じゃあ、手が震えてたのは内緒ね。'],
  ['白猫の看板の裏',5,'一年生が描いた白猫、左のひげが一本短いだろ。あれ、俺が笑わせたせいだ。直さなくていいってさ。'],
  ['体育館の幕の裾',11,'兄ちゃんがカップを持つ手、まだ震えてた。俺も下から持ってやったんだ。……重いフリしてさ。'],
  ['時計を置いた台',13,'明日は時計を見る前に、おはようって言う。隣が誰でも。レンに練習相手になってもらったの。'],
  ['青いファイルの背',12,'雨やどり室の名簿、やめにしたよ。名前を書くのが嫌で、入口から引き返す子がいたんだ。'],
  ['相談箱のふた',9,'青いベンチに、今日は二人ぶんの隙間が空いてた。次はわたしから誰かを誘ってみようかな。']
 ];
 const finds=['赤い封ろうと同じ、先の欠けた爪。最初の手紙の隣に、そっと写し取った。','光にかざすと、指の先に細い傷が見える。','あれ？　傷の形が一枚ずつ違う。','セレナが鉛筆を寝かせて、紙の上をそっとなぞった。','スミレが並べて撮ってくれた。七つ集まったら、何が起こるのかな。','次で七つ。最初の手紙を挟んだページが、少しずつ厚くなっていた。','七つの印が並んだ。……でも、手帳の右下にはまだ一つ、空白がある。','八つ目。七不思議なのに、どうして一つ多いんだろう？'];
 const found=i=>`${marks[i][0]}に、小さな金の肉球が押してあった。${finds[i]}`;
 const phrase='あとひとりぶん';
 // Replays preserve this round's marks. Earlier saves need only the completed cases.
 const earned=r=>Math.min(8,Math.max(r.sealCount||0,r.results.length+(r.stage==='end'&&r.c===r.results.length?1:0)));
 const rubbed=r=>[...new Set(r.rubbed||[])].filter(i=>Number.isInteger(i)&&i>=0&&i<Math.min(earned(r),7));
 const canCompare=r=>earned(r)===8&&rubbed(r).length===7;
 const wax=(gold=false,transform='')=>`<span aria-hidden="true" class="ltWax${gold?' ltGold':''}"><svg viewBox="0 0 64 64" class="${transform}">
 <ellipse cx="10" cy="27" rx="6" ry="9" transform="rotate(-28 10 27)"/>
 <path d="M17 12Q17 4 23 2L23 10L29 5C36 20 20 30 17 12Z"/>
 <ellipse cx="41" cy="13" rx="7" ry="11" transform="rotate(14 41 13)"/>
 <ellipse cx="54" cy="27" rx="6" ry="9" transform="rotate(28 54 27)"/>
 <path d="M13 45Q19 27 32 27T51 45Q56 60 41 57Q32 53 23 57Q8 60 13 45Z"/>
 </svg></span>`;
 function first(){
  const seen=g.firstLook||[],last=seen.at(-1),focus=evidence[last];
  const id=focus?focus[1]:1-g.lead;
  const note=focus?focus[2]:g.lead?'音のあと、廊下には誰も出てこなかった。セレナ、気になるところを調べてみよう。':'廊下には誰も出てこなかったよね。ソル、部屋のどこが気になる？';
  const pins=evidence.map(([name],i)=>`<button class="ltPin p${i}${seen.includes(i)?' ltSeen':''}" data-act="sealLook:${i}" aria-pressed="${i===last}">${icon(seen.includes(i)?'paw':'lens')}<span>${seen.includes(i)?'✓ ':''}${name}</span></button>`).join('');
  const choices=['窓から外へ出た','開けたドアの陰にいる','廊下に逃げた'];
  draw(still('chapter0',2),header('序章　ふたりの推理')+`<section class="ltScene">
  <div class="ltBoard"><div class="ltPicture">${frame('chapter0',2)}${pins}
  <span class="ltCount">空き教室　${seen.length} / 3</span></div>
  <div class="ltRemark" aria-live="polite">${Players.expression(id,note)}<span><b>${cast[id]}　${focus?'／　'+focus[0]:'／　印を選んで調べよう'}</b>${note}</span></div></div>
  <section class="paper ltAnswer"><div class="over">FIRST CLUE</div><h2>椅子を運んだ人は、どこに？</h2>
  <p class="note">${seen.length===3?'手がかりがそろった。音のあと、外へ出られたかな？':'わかったら、いつでも答えられるよ。'}</p>
  <div class="list">${choices.map((t,i)=>bt('first:'+i,`<b>0${i+1}</b>${t}`,'','item')).join('')}</div>
  ${chip('sealReplay','会話を読み返す','book')}</section></section>`,'ltIntro');
  if(focus)$(`[data-act="sealLook:${last}"]`).focus({preventScroll:true});
 }
 function deduce(i){
  if(i===1){orchestra.cue('clue');commit({stage:'founding',page:0});return}
  orchestra.cue('alert');
  const text=i===0?'外に出たあと、誰が内側から窓の鍵をかけたんだろう？':'廊下に通じるドアは一つ。音がしたとき、二人でその前にいたよね。';
  modal(i===0?'窓から出たとしたら……':'廊下を通ったとしたら……',`<div class="item">${Players.expression(1-g.lead,text,2)}<span><b>${cast[1-g.lead]}</b>${text}</span></div>
  <div class="actions">${bt('close','考え直す')}${gold('sealLook:'+(i===0?1:2),i===0?'窓の鍵を調べる':'ガラスを見る','lens')}</div>`);
 }
 const link=()=>chip('sealOpen',earned(g)?`金の肉球　${earned(g)}/8`:'最初の手紙','paw');
 function open(selected=-1){
  const count=earned(g),done=rubbed(g);
  const active=selected>=0&&selected<count?marks[selected]:null;
  const clue=active?`<div class="ltMemory">${face(active[1])}<div><b>第${selected+1}話　${active[0]}</b><p>${cast[active[1]]}「${active[2]}」</p></div></div>`:'';
  const collection=Array.from({length:8},(_,i)=>{
   const on=i<count,read=done.includes(i),special=i===7;
   const value=read?phrase[i]:special&&g.sealSolved?'✓':'';
   return `<button class="ltStamp" data-act="sealRub:${i}" ${on?'':'disabled'} aria-pressed="${i===selected}" aria-label="第${i+1}話　${on?value||'印を調べる':'未入手'}">
    <small>第${i+1}話</small>${on?wax(true,special?'ltFlip':''):'<span class="ltBlank">･</span>'}${value?`<b>${value}</b>`:''}</button>`;
  }).join('');
  const hint=count===0?'最初の事件を終えたら、またこのページを開いてみよう。':
   g.sealSolved?'八つ目の印が、最初の手紙に重なった。':canCompare(g)?'七つの文字が読めた。八つ目の印と封ろうを比べよう。':
   done.length<Math.min(count,7)?'金の印を選んで、鉛筆でこすってみよう。':count<7?'次の事件を終えたら、またここで。': '七つの文字。右下の空白には何が入るんだろう？';
  modal('最初の手紙',`<div class="ltLetter">${wax()}<div><small>ソルとセレナへ</small><p>七つ目の不思議。<br>${message}</p></div></div>
  <div class="ltHead"><b>金の肉球</b><span>${count} / 8</span></div><div class="ltGrid">${collection}</div>
  <div aria-live="polite"><p class="ltNote">${hint}</p>${clue}</div>
  <div class="actions">${bt('close','戻る')}${g.sealSolved?gold('sealStory:0','扉の前の予行練習','book'):canCompare(g)?gold('sealPair','封ろうと比べる','lens'):''}</div>`);
  if(active){
   pop.querySelector(`[data-act="sealRub:${selected}"]`).focus({preventScroll:true});
   const top=pop.querySelector('.ltGrid').offsetTop;
   pop.scrollTop=Math.min(top-8,pop.scrollHeight-pop.clientHeight);
  }
 }
 function compare(tryId=-1){
  if(!canCompare(g))return;
  const turns=['そのまま','半回転','裏返す'];
  const state=tryId===2?'':tryId===1?'ltTurn':'ltFlip';
  const notes=['左の爪と右の爪。欠けたところが、少しずれてる。','それだと、肉球が上下逆さまだよ。足の向きを変えずに重ねるには？','ぴったり！　欠けた爪の先まで同じだ。あの日、先生が封をした手紙に戻ってきたんだね。'];
  if(tryId===2){
   if(!g.sealSolved){g.sealSolved=true;save()}
   orchestra.cue('join');
  }else if(tryId>=0)orchestra.cue('paper');
  const layout=`<div class="ltPair"><span>赤い封ろう${wax()}</span><span>八つ目の印${wax(true,state)}</span></div>`;
  modal('八つ目の印',`<h3 class="center">あ・と・ひ・と・り・ぶ・ん</h3>${layout}
   <p class="ltNote" aria-live="polite">${notes[tryId]||'赤い封ろうは左の爪が欠けている。金の印は右。薄紙に写した印をどう重ねたら、ぴったり合う？'}</p>
   <div class="actions">${tryId===2?gold('sealStory:0','扉の前の予行練習','book'):turns.map((t,i)=>bt('sealTry:'+i,t,'','btn',i===tryId)).join('')}</div><div class="actions">${chip('sealOpen','手紙に戻る')}</div>`);
 }
 function story(index){
  if(!g.sealSolved)return;
  const lines=[
   [null,'あの放課後、二人が手紙に手を伸ばす、ほんの少し前。'],
   [1,'「わたしにも、ここで調べさせてください」……ううん、やっぱり固いなぁ。'],
   [0,'「よかったら、一緒に謎を……」'],
   [1,'えっ！　ソル、いつからそこにいたの！？'],
   [0,'今来た。……え、セレナも、ドアに向かって練習してたの？'],
   [null,'手紙の裏。二人にしか読めないくらい小さな字で、今の二人から返事を書いた。'],
   [g.lead,g.lead?'今度、扉の向こうで誰かが練習してたら、わたしから言うね。いっしょに、って。':'合言葉は決まったよ。「ここ、空いてるよ」。練習しなくても、もう言える。']
  ];
  if(!lines[index])return;
  const [n,line]=lines[index],last=index===lines.length-1;
  modal('扉の前の予行練習',`<div class="ltExtra">${frame('chapter0',index<5?0:3)}</div>
   <div class="ltMemory">${Players.expression(n,line)}<div><b>${cast[n]||'放課後'}　${index+1} / ${lines.length}</b><p>${line}</p></div></div>
   <div class="actions">${index?bt('sealStory:'+(index-1),'前へ'):''}${last?gold('sealOpen','手紙に戻る','book'):gold('sealStory:'+(index+1),'次へ','play')}</div>`);
  pop.querySelector('.gold').focus({preventScroll:true});
 }
 function act(a,i){
  switch(a){
   case 'sealReplay':if(g.stage==='first')commit({stage:'prologue',page:0});break;
   case 'sealLook':
    if(g.stage!=='first'||!evidence[i])return;
    orchestra.cue('clue');commit({firstLook:[...(g.firstLook||[]).filter(n=>n!==i),i]});break;
   case 'sealOpen':open();break;
   case 'sealRub':
    if(!marks[i]||i>=earned(g))return;
    if(i<7&&!rubbed(g).includes(i)){g.rubbed=[...rubbed(g),i];save();orchestra.cue('clue')}
    else orchestra.cue('paper');
    open(i);break;
   case 'sealPair':compare();break;
   case 'sealTry':compare(i);break;
   case 'sealStory':story(i);break;
  }
 }
 return {message,first,deduce,found,link,open,act,earned,rubbed,canCompare};
})();
if(typeof module!=='undefined')module.exports=Letter;
