"use strict";
const Mentor=(()=>{
 const lab=typeof module!=='undefined'?require('./mentor-lab.js'):MentorLab;
 const {mins,weigh,take,bridge}=lab;
 const rounds=[
  {
   title:'ひとつだけ本当',place:'部室の鍵',intro:['新しい顧問、トキです。最初にひとつ、困ったことが。部室の鍵をなくしました。','……というのは嘘。三つの箱のどれかです。箱の札は一枚だけ本当。鍵を取り戻せたら、今日の部活を始めましょう。'],
   mate:'いま、先生の耳が動いたよ。たぶん本当に忘れたときも同じ顔をするんだ。',
   task:'鍵は一つ。本当のことが書いてある札は一枚だけ。鍵の入った箱を選ぼう。',
   pieces:['赤の箱｜鍵は赤にある','青の箱｜鍵は赤にある','白の箱｜鍵は青にない'],
   hint:'赤と青の札は同じことを言っている。二枚とも本当だとルールに合わない。では白の札は？',
   ask:'たまたま白を選んだのかしら。赤に入れたとしたら、本当の札は何枚になる？',replies:['一枚','二枚','三枚'],proof:2,
   reason:'赤なら赤と青がそろって本当で、白の「青にない」も本当。青なら全部嘘。白でだけ一枚です。',
   close:'正解。……鍵をしまったのは私だけど、こんな問題を書いた記憶はないの。字は、私の字なのに。'
  },{
   title:'窓際の四席',place:'席替えの復元',intro:['昨日、この机でお茶会をしました。四人の席札だけが、今朝の風でばらばら。','席を元に戻してくれたら、誰が最後のクッキーを食べたか、先生の推理を聞かせましょう。'],
   mate:'先生の口元、チョコがついてる。席を調べるまでもない気がするよ。',
   task:'左から順に置こう。緑は端。赤は緑のすぐ右。黄は青より右。もう一度押すとその札を外せる。',
   pieces:['赤','青','黄','緑'],hint:'緑が右端だと、すぐ右に赤を置けないね。残りの席は青と黄の前後で決まるよ。',
   ask:'もし「黄は青より右」という条件だけを消したら、並べ方は何通り残るかな？',replies:['二通り','三通り','四通り'],proof:0,
   reason:'緑と赤の位置は動きません。残りの二席に青と黄を入れ替えた二通りです。',close:'一席めの緑が先生でした。最後の一枚？　あれは、ええと……次の勝負の賞品だったのよ。'
  },{
   title:'軽すぎる月',place:'二回だけの天秤',intro:['ほら、月の模様のメダルが九枚。八枚は同じ重さ。一枚だけ、紙でできた軽い月です。','天秤は二回しか使えません。私がどこに紛れ込ませたか、当ててみて。'],
   mate:'左が軽い、右が軽い、同じ重さ。どの結果でも、次の一回で間に合う分け方を考えよう。',
   task:'最初に左皿へ３枚、次に右皿へ３枚選んで量る。二回目は左右１枚ずつ。最後に軽い月を一つ選ぼう。',
   hint:'最初の二皿が同じ重さなら残り三枚。差があれば軽い皿の三枚。そのうち二枚だけを次に比べて。',
   ask:'最初に四枚ずつ量る作戦だと、どうして二回で必ず見つけられるとは言えない？',replies:['最初につり合えば四枚残る','軽い皿の四枚を三つの結果で分けきれない','同じ重さの月が二枚あるから'],proof:1,
   reason:'傾いた場合は軽い側に四枚。二回目の天秤が返せる答えは左・右・同じの三通りしかありません。',close:'お見事。軽い月は、先生が生徒のころ最初にもらった探偵バッジ。裏に小さく「三問目」ってあるでしょう？'
  },{
   title:'鏡の遅刻者',place:'逆さまの時刻',intro:['朝の当番は七時半まで。鏡に映った時計と一緒に、当番が到着する写真が残っています。','私は遅刻の印をつけました。この判断、ひっくり返せますか？'],
   mate:'普通のアナログ時計を左右に反転した写真だよ。鏡の中でも針の長さは変わらない。',
   task:'鏡に映った針を見て、到着した本当の時刻を答えよう。時計は正確で、数字の目盛りは消してある。',
   pieces:['午前７時４０分','午前８時２０分','午前７時２０分','午前４時４０分'],
   hint:'鏡の長針は８の位置。左右を入れ替えると４の位置だ。短針は４と５の間のどこにあるかな。',
   ask:'私は「長針が８の位置にあるから４０分」と考えた。見落とした点は？',replies:['長針も左右が反転し、実際は２０分','鏡では長針と短針が逆になる','時計の進み自体が遅くなる'],proof:0,
   reason:'鏡の中の４時４０分を１２時から引くと７時２０分。１０分も早く来ています。',close:'印を消すだけでは足りないね。明日は私が先に来て、当番に直接謝らなくちゃ。'
  },{
   title:'四行の暗号',place:'金庫の練習帳',intro:['古い部誌の表紙に三桁の仕掛けをつけました。五つの数字から、違う数字を三つ。','失敗したときの記録をあげるわ。先生の昔のあだ名が載ったページだけは、開けないように。'],
   mate:'記録の「同じ」は数字も場所も一致。「別」は数字が含まれるけど場所が違う数だ。両方に同じ数字は数えないよ。',
   task:'１〜５を重複なしで三つ選ぼう。四行とも、同じ位置で当たった数と、別の位置にある数が正確に書いてある。',
   hint:'１３５の記録は「同じ０、別１」。使うのはそのうち一つだけ。残り二つは２と４に決まるよ。４２５の行と３５２の行で位置も絞ろう。',
   ask:'先生は「５も入りそう」と思うわ。４２５の記録だけで５を除ける？',replies:['除ける。先頭が４だから','除ける。５は最後にしか置けない','その一行だけでは決まらない'],proof:2,
   reason:'４２５だけなら２５１も成り立ちます。１３５の一行も使うから、２と４が確定して５が消えます。',close:'パチン。あっ、そこ！　「寝坊の名探偵」のページは、そっと閉じてちょうだい。'
  },{
   title:'裏返すべき札',place:'検査の抜け道',intro:['片面には必ず図形が一つ、裏には数字が一つの札です。丸の裏は必ず偶数、と私は宣言します。','私は丸と４だけ見れば十分だと考えました。もっといい調べ方はある？'],
   mate:'先生の宣言が間違いだとしたら、どんな組み合わせの札が出てくるかな？',
   task:'札は片面が図形、もう片面が数字。「丸の裏は必ず偶数」を確かめるために、必ず裏返す札だけを選ぼう。',
   pieces:['○　丸','△　三角','４　偶数','７　奇数'],
   hint:'丸の裏が奇数なら違反。奇数が表なら、その裏に何が隠れていたら違反になる？',
   ask:'４の裏に三角があったら、私の宣言に反するのでは？',replies:['反する。偶数は必ず丸だ','反しない。三角の裏に条件はない','４と７を両方調べないと不明'],proof:1,
   reason:'「丸なら偶数」と「偶数なら丸」は別の条件です。４の裏は丸でも三角でも大丈夫。',close:'先生の口癖、「逆から考えて」まで疑えるようになったわね。明日からは本気でいきます。'
  },{
   title:'最後の一粒',place:'先生と直接対決',intro:['机の上に１４粒。あなたが先手よ。一度に一粒、二粒、三粒のどれかを取ってね。','交互に取って、最後の一粒を取った方が勝ち。私の取り方にも、ちょっとした癖があるの。'],
   mate:'粒を取ったら、先生の残し方も覚えておこう。最後に勝つ人は、どんな数で待ってるんだろう。',
   task:'全１４粒。あなたが先手。先生と交互に１〜３粒ずつ取り、最後の一粒を取った方が勝ち。',
   hint:'最初に二粒取って十二粒を渡そう。次からは先生と自分の取る数の合計を四にするよ。',
   ask:'では先手と後手を交代して、私が最初に三粒取ったとする。残り十一粒から、あなたはいくつ取る？',replies:['一粒','二粒','三粒'],proof:2,
   reason:'八粒にして返します。そのあとも一組で四粒ずつ取れば、最後の四粒を先生に渡せます。',close:'今の一戦、どう取っても四の倍数に戻されちゃったね。……さて、食べる分は平等に七粒ずつね。'
  },{
   title:'消灯まで十七分',place:'模型のつり橋',intro:['文化祭の模型に、小さな橋と、歩く速さの違う四匹の猫。ランタンは一つ。消灯まで十七分。','一番速い猫が一匹ずつ送れば十分、というのが私の説です。全員を向こう岸へ渡してみせて。'],
   mate:'橋を渡れるのは一度に一匹か二匹だけ。遅い方の時間がかかる。帰るときもランタンを持つんだよ。',
   task:'ランタンは一つ。灯りのある岸から１〜２匹渡す。往復とも遅い方の分数を足し、１７分以内に全員を右岸へ。',
   hint:'まず１分と２分が渡り、１分が戻る。次は５分と１０分をまとめて渡して、右岸で待つ２分の猫にランタンを託そう。',
   ask:'一番速い猫が一匹ずつ送る私の作戦。時間が余計にかかるのはなぜ？',replies:['１分の猫は一度しか戻れない','５分と１０分の猫が別々に渡るから','橋は三回しか渡れない'],proof:1,
   reason:'一匹ずつ送ると２＋１＋５＋１＋１０で１９分。遅い二匹の時間を一度にまとめれば、戻りが少し遅くても間に合います。',close:'十七分ぴったり。みんな、速い子が全部やるのを待ってたね。先生もつい、部長に任せすぎてたかも。'
  },{
   title:'顧問への挑戦状',place:'出題者交代',intro:['今日は私が解く番。机に八枚の札。あなたがたは、私に「月」の札だけを選ばせてみて。','条件は三つまで。四つの特徴から選んでね。答えが二枚残ったら、私はわざと違う方を選びます。'],
   mate:'もし自分が先生だったら、どの札を見せてくるかな。先生の席から考えてみよう。',
   task:'四つの特徴から三つを選び、全部に当てはまるのが「月」だけになる問題を作ろう。',
   pieces:['丸い印','数字２','西の窓','青い封'],
   hint:'月と星では印だけが違う。月と花では数字だけ。月と雪では封だけ。似た三枚を一枚ずつ除外しよう。',
   ask:'降参……の前に最後の反論。「丸い印・数字２・西の窓」の三つでも月に決まるはず。反例の札を見せて。',replies:['雪の札','星の札','花の札'],proof:0,
   reason:'雪も丸・２・西です。青い封を条件にしたからこそ、月だけが残りました。',close:'参りました。これからも私が答えを知ってると思い込まないで。次の放課後は、先生も仲間に入れてね。'
  }
 ];
 const clues=['135','425','513','352'];
 const signs=[['星','角',2,'西','青'],['花','丸',1,'西','青'],['鳥','角',1,'東','赤'],['月','丸',2,'西','青'],['傘','角',2,'東','赤'],['雪','丸',2,'西','赤'],['雲','丸',1,'東','青'],['森','角',1,'西','赤']];
 const match=(s,g)=>[...g].reduce(([same,diff],v,i)=>[same+Number(s[i]===v),diff+Number(s[i]!==v&&s.includes(v))],[0,0]);
 const options=selected=>signs.filter(r=>selected.every(k=>r[k+1]===signs[3][k+1]));
 function solve(id,selected,coin){
  const key=selected.join('');
  if(id===1)return key==='2';
  if(id===2)return key==='3012';
  if(id===3)return key===String(coin);
  if(id===4)return key==='2';
  if(id===5)return selected.length===3&&new Set(selected).size===3&&clues.every(s=>match(key,s).join()==='0,'+(s==='425'?2:1));
  if(id===6)return [...selected].sort().join('')==='03';
  if(id===9)return selected.length===3&&options(selected).length===1;
  return false;
 }
 const slots=rounds.map((_,i)=>'tutor'+(i+1));
 const slotTitle=k=>slots.includes(k)?'顧問 '+k.slice(-1)+'　'+rounds[slots.indexOf(k)].title:null;
 const key=i=>'afterschool.mystery.tutor.v1.'+i;
 const phases={intro:'出題',board:'思考中',proof:'先生の反論',win:'勝利',done:'対局終了',photo:'記念撮影'};
 let s=null;
 const current=()=>rounds[s.id-1];
 function load(i){
  try{const r=JSON.parse(localStorage.getItem(key(i)));
   if(r?.id===i&&Object.hasOwn(phases,r.phase)&&Array.isArray(r.sel)&&r.sel.every(Number.isInteger)&&Array.isArray(r.moves)&&
     Array.isArray(r.pos)&&r.pos.length===4&&r.pos.every(k=>k===0||k===1)&&[0,1].includes(r.lead)&&
     Number.isInteger(r.coin)&&r.coin>=0&&r.coin<9&&Number.isInteger(r.left)&&r.left>=0&&r.left<=14&&
     Number.isInteger(r.minutes)&&r.minutes>=0&&r.minutes<=17&&Number.isInteger(r.page)&&r.page>=0&&r.page<=2&&r.phase!=='photo'){
    if(![0,1].includes(r.side)||!r.moves.every(m=>typeof m==='string'))return null;
    if(lab.recorded(i)){
     const turns=lab.restore(r);
     if(!turns)return null;
     Object.assign(r,{turns,moves:lab.replay(i,turns,r.coin).board.moves});
     if(r.last&&!lab.replay(i,r.last,r.coin))delete r.last;
    }
    return r;
   }
  }catch{}
  return null;
 }
 function reset(){
  return lab.start();
 }
 function fresh(i,lead,prev){
  return {id:i,lead,phase:'intro',page:0,coin:Math.floor(Math.random()*9),miss:0,tips:false,won:!!prev?.won,clean:!!prev?.clean,...reset()};
 }
 function snapshot(){
  return s?{slot:'tutor'+s.id,round:0,chapter:0,stage:s.phase,label:phases[s.phase]}:null;
 }
 function track(){
  if(!s)return 'study';
  return ['done','win','photo'].includes(s.phase)?'friends':s.phase==='proof'?'pursuit':'study';
 }
 function save(){
  try{localStorage.setItem(key(s.id),JSON.stringify(s))}catch{toast('ブラウザに進行を保存できません。')}
 }
 function update(delta={}){
  const keepBoard=s.phase==='board'&&(!delta.phase||delta.phase==='board');
  const y=window.scrollY,focus=keepBoard&&!pop.open?document.activeElement?.dataset?.act:null;
  pop.close();Object.assign(s,delta);save();display();
  if(keepBoard&&y)window.scrollTo(0,y);
  if(focus&&/^mt(Tile|Take):\d+$/.test(focus))app.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});
 }
 function top(){
  return `<div class="top letterHead"><span class="label">${icon('lens')}${s?.phase==='photo'?'後日談':s?'第'+s.id+'局':'顧問の挑戦状'}</span><div class="row">${s&&['board','proof'].includes(s.phase)?chip('mtRules','問題','book'):''}${soundButton()}${chip(s?'mentor':'mtLeave',s?'一覧':g?'部室へ':'戻る','home')}</div></div>`;
 }
 const screen=body=>draw(null,top()+body,'dusk studio20 tutor20');
 const art=k=>`<div class="loveArt tutorArt" style="background-position:${k%2*100}% ${k>1?100:0}%"></div>`;
 const total=()=>slots.filter((_,i)=>load(i+1)?.won).length;
 function shelf(){
  pop.close();s=null;view='mentor';
  const stars=slots.filter((_,i)=>load(i+1)?.clean).length;
  const count=total(),list=rounds.map(({title},i)=>{
   const r=load(i+1);
   return bt('mtOpen:'+(i+1),`<small>${String(i+1).padStart(2,'0')}</small><b>${title}</b><span>${r?.clean?'★ ':''}${r?r.phase==='done'||r.phase==='win'?'勝利':'再開':'挑戦'}</span>`,'','roundLink');
  }).join('');
  screen(`<section class="teacherMenu"><div class="teacherBio">${art(0)}<div><small>ミステリークラブ顧問　トキ先生</small>
   <h1>顧問の挑戦状</h1><p>「答えが合っていても、理由まで聞くわよ？」</p>
   <p class="trophy">勝利 ${count} / 9　　★ ${stars} / 9<br><small>助言・手戻りなしの一発正解で★</small></p>${count===9?gold('mtPhoto','記念写真を開く','paw'):'<p>全局に勝つと記念写真が届きます。</p>'}</div></div>
   <div class="roundList">${list}</div></section>`);
 }
 function opening(){
  const c=current();
  const lines=[['トキ先生',c.intro[0]],['トキ先生',c.intro[1]],[cast[1-s.lead],c.mate]];
  const [name,msg]=lines[s.page];
  screen(`<section class="letterNovel"><div class="sceneCrop">${art(s.page===1?1:0)}</div>
    <button class="letterLine" data-act="mtNext">${s.page===2?Players.expression(1-s.lead,msg):''}<span><b>${name}</b>${msg}</span><small>▼</small></button>
    <div class="spread">${bt('mtPrev','戻る','','chip',!s.page)}<span>${s.page+1} / 3</span>${gold('mtNext',s.page===2?'勝負する':'次へ','play')}</div></section>`);
 }
 function tables(){
  if(s.id===5)return `<div class="codeRows">${clues.map((g,i)=>`<span><b>${g.split('').join(' ')}</b>同じ 0　別 ${i===1?2:1}</span>`).join('')}</div><p>同じ＝数字も位置も正解　／　別＝数字はあるが位置が違う</p>`;
  if(s.id===9)return `<div class="sealRows">${signs.map(([name,a,b,c,d])=>`<span><b>${name}</b>${a}　${b}　${c}　${d}</span>`).join('')}</div>`;
  return '';
 }
 function dial(){
  const marks=Array.from({length:12},(_,i)=>`<path d="M80 10v${i%3===0?12:6}" transform="rotate(${i*30} 80 80)"/>`).join('');
  return `<svg class="dial" viewBox="0 0 160 160" role="img" aria-label="鏡の像。長針は８の位置、短針は４と５の間で５寄り"><circle cx="80" cy="80" r="76" fill="#fff4d9" stroke="#c49458" stroke-width="5"/><g stroke="#3c233a" stroke-width="3">${marks}<path d="M80 80V40" transform="rotate(140 80 80)" stroke-width="8"/><path d="M80 80V20" transform="rotate(240 80 80)" stroke="#96264d" stroke-width="5"/></g><circle cx="80" cy="80" r="6" fill="#bf8050"/></svg>`;
 }
 const cleanRun=()=>!s.tips&&!s.miss;
 function scaleArt(state){
  const last=state.turns.at(-1);
  const outcome=last?weigh(last,s.coin):'';
  const tilt=outcome==='左が軽い'?7:outcome==='右が軽い'?-7:0;
  const pan=offset=>{
   const group=last?.slice(offset*last.length/2,(1+offset)*last.length/2)||[];
   return `<g transform="translate(${offset?265:75},${32+(offset?tilt:-tilt)*1.7})"><path d="M-51 42L0 0L51 42" fill="none" stroke="#f3cf82" stroke-width="1.8"/>
    <path d="M-55 42H55Q48 57 0 57T-55 42Z" fill="#e1a45b" stroke="#ffda8a" stroke-width="2"/>
    ${group.map((k,j)=>`<g transform="translate(${(j-(group.length-1)/2)*25},30)"><circle r="11" fill="#fbd890" stroke="#fff1c6"/><text y="5" font-size="15" text-anchor="middle" fill="#54342f">${k+1}</text></g>`).join('')}</g>`;
  };
  return `<svg class="mtScaleArt" viewBox="0 0 340 108" role="img" aria-label="${last?'直前の天秤　'+state.moves.at(-1):'天秤の左右の皿は空'}">
   <path d="M170 21L159 88L137 98H203L181 88Z" fill="#bd844a" stroke="#ffe1af" stroke-width="2"/>
   <path d="M75 32H265" transform="rotate(${tilt} 170 32)" stroke="#f9c268" stroke-linecap="round" stroke-width="6"/>
   <circle cx="170" cy="32" r="9" fill="#563b55" stroke="#ffe3a9" stroke-width="3"/>${pan(0)}${pan(1)}</svg>`;
 }
 function candyArt(state){
  return `<div class="mtCandy" aria-label="残り ${state.left} 粒">${Array.from({length:14},(_,i)=>`<i class="${i>=state.left?'eaten':''}"></i>`).join('')}</div>`;
 }
 function bridgeArt(state,animate=false){
  const moved=state.turns.at(-1)||[];
  const left=state.pos.filter(side=>!side).length;
  const bank=side=>`<div class="mtBank ${side?'right':'left'}">
   <div class="mtLawn"></div>${state.side===side?'<i class="mtLamp"></i>':''}
   ${state.pos.map((k,i)=>k===side?`<span style="--slot:${i};--tone:${[0,77,192,296][i]}deg" class="mtCat${animate&&moved.includes(i)?' arriving':''}"><i></i><b>${mins[i]}</b></span>`:'').join('')}</div>`;
  return `<div class="mtCrossing" aria-hidden="true"><div class="mtRopes"></div>${bank(0)}${bank(1)}
   <div class="mtSeconds">${state.minutes<=17?'残り '+(17-state.minutes)+' 分':'消灯'}</div></div>
   <div class="bridge20"><b>${state.side===0?'灯り・':''}左岸 ${left}匹</b><span>${state.minutes} / 17 分</span><b>${state.side===1?'灯り・':''}右岸 ${4-left}匹</b></div>`;
 }
 const replayArt=r=>s.id===3?scaleArt(r):s.id===7?candyArt(r):bridgeArt(r);
 const isReviewable=()=>lab.recorded(s.id)&&!!(s.turns?.length||s.last?.length);
 function historyLink(){
  return isReviewable()?chip('mtLog','手順を見る','book'):'';
 }
 function evidence(){
  const c=current();
  return `<p class="leadline">${c.task}</p>${tables()}${s.id===4?dial():''}
   ${c.pieces&&s.id!==9&&s.id!==4?`<div class="mtCards">${c.pieces.map(t=>`<span>${t}</span>`).join('')}</div>`:''}
   ${s.id===8?'<p>猫は１分・２分・５分・１０分の四匹。最初は全員が左岸にいます。</p>':''}`;
 }
 function consult(level=0){
  const mate=1-s.lead;
  if(level===0&&s.tips)level=1;
  if(level&&!s.tips){s.tips=true;update()}
  const msg=level===2?lab.hint(s,current().hint):level===1?lab.questions[s.id]:'まずは考え方だけ話すよ。もっと聞きたければ、そこから一緒に考えよう。';
  const warning=level===0&&cleanRun()?'<p class="mtWarning">助言を聞くと、今回の勝負では★がつきません。獲得済みの★は残ります。</p>':'';
  modal('相棒に相談',`<div class="item">${Players.expression(mate,msg,level===2?3:2)}<span><b>${cast[mate]}</b>${msg}</span></div>${warning}
   <div class="actions">${chip('close','勝負に戻る')}${level===2?chip('mtTip:1','最初の助言'):gold('mtTip:'+(level+1),level?'もう一歩聞く':'助言を聞く','paw')}</div>`);
 }
 function history(old,page){
  const turns=old?s.last:s.turns;
  if(!turns?.length)return;
  const k=page??turns.length;
  if(!Number.isInteger(k)||k<0||k>turns.length)return;
  const r=lab.replay(s.id,turns.slice(0,k),s.coin);
  if(!r)return;
  const canReturn=s.phase==='board'&&lab.timed(s.id)&&!r.result&&(old||k<turns.length);
  const last=r.board.moves.at(-1);
  const heading=old?'前の勝負':'今回の勝負';
  const nav=old?'mtOld:':'mtAt:';
  modal('手順を振り返る',`<section class="mtJournal">
   <div class="spread">${bt(nav+(k-1),'一手前','','chip',k===0)}<b>${k} / ${turns.length}</b>${bt(nav+(k+1),'一手先','','chip',k===turns.length)}</div>
   <div class="mtReview">${replayArt(r.board)}<p>${last||'勝負の始まり'}</p></div>
   <p class="mtSubtitle">${heading}　◆　${s.id===3?'先生が隠した月は変わらないよ。':canReturn?'ここから別の手を試せます。':s.phase==='board'?'戻りたい手を選ぼう。':'選んだ手を順に読み返せます。'}</p>
   <div class="mtTurns">${bt(nav+'0','最初','','mtDot mtFirst'+(!k?' selected':''))}${turns.map((_,i)=>bt(nav+(i+1),String(i+1),'','mtDot'+(i+1===k?' selected':''))).join('')}</div>
   <div class="actions">${chip('close','閉じる')}${s.last?.length&&s.turns.length?chip(old?'mtLog':'mtOld:'+s.last.length,old?'今回の勝負':'前の勝負'):''}${canReturn?gold((old?'mtFromOld:':'mtFrom:')+k,'ここから試す','play'):''}</div>
   </section>`);
 }
 function propose(old,k){
  if(s.phase!=='board')return;
  const turns=old?s.last:s.turns;
  if(!turns||k<0||k>turns.length)return;
  const action=old?'mtUseOld:':'mtUse:';
  const label=k?`${k}手目を終えたところまで戻ります。`:s.id===3?'左右の皿を空にして、同じ九枚を量り直します。':'この勝負を初めからやり直します。';
  modal('手順を戻しますか？',`<p class="leadline">${label}今の手順も「手順を見る」に一回分残ります。</p>
  ${cleanRun()?'<p class="mtWarning">戻すと、今回の勝負では★がつきません。獲得済みの★は残ります。</p>':''}
  <div class="actions">${bt('close','戻さない')}${gold(action+k,k?'ここから試す':'やり直す','play')}</div>`);
 }
 function rewind(old,k){
  if(s.phase!=='board'||!Number.isInteger(k)||k<0)return;
  const turns=old?s.last:s.turns;
  if(!turns||k>turns.length||s.id===3&&k!==0)return;
  const r=lab.replay(s.id,turns.slice(0,k),s.coin);
  if(!r||r.result)return;
  orchestra.cue('paper');
  update({...r.board,miss:s.miss+1,last:s.turns.length?s.turns:s.last});
 }
 let playCrossing=false;
 const scaleSize=()=>s.moves.length===0?3:1;
 function boardBody(){
  let id=s.id,c=current(),pieces=c.pieces||[],pre=tables(),need=1;
  let disabled=()=>false,tag=i=>s.sel.includes(i)?'✓':'',submit='答えを出す';
  if(id===2||id===5){
   if(id===5)pieces=['1','2','3','4','5'];
   need=id===2?4:3;
   pre+=`<div class="sequence20">${Array.from({length:need},(_,k)=>`<b>${id===2?pieces[s.sel[k]]||'？':s.sel[k]||'？'}</b>`).join('')}</div>`;
   tag=i=>s.sel.includes(i)?s.sel.indexOf(i)+1:'';
  }
  if(id===3){
   pieces=Array.from({length:9},(_,i)=>String(i+1));
   if(s.moves.length<2){
    const size=scaleSize();
    need=size*2;submit='量る';
    tag=i=>!s.sel.includes(i)?'':s.sel.indexOf(i)<size?'左':'右';
    pre=scaleArt(s)+`<div class="scales20"><span>左皿　${lab.numbers(s.sel.slice(0,size))}</span><span>右皿　${lab.numbers(s.sel.slice(size))}</span></div>`;
   }else pre=scaleArt(s)+'<p>二回の結果から、軽い一枚を選ぼう。</p>';
  }
  if(id===4)pre=dial();
  if(id===6)need=0;
  if(id===7){
   return `${candyArt(s)}<p>残り ${s.left} 粒　◆　あなたの番</p>
   <div class="mtOptions">${[1,2,3].map(k=>bt('mtTake:'+k,k+' 粒とる','','mtTile',s.left<k)).join('')}</div>`;
  }
  if(id===8){
   pre=bridgeArt(s,playCrossing);
   playCrossing=false;
   submit=s.side?'左岸に戻す':'右岸に渡す';pieces=mins.map((m,i)=>`${m}分　${s.pos[i]?'右':'左'}`);disabled=i=>s.pos[i]!==s.side;
  }
  if(id===9)need=3;
  const choices=pieces.map((p,k)=>{
   const i=id===5?k+1:k;
   const mark=id===1||id===2?`<i class="mtColor sw${k}" aria-hidden="true"></i>`:id===3?'<i class="mtCrescent" aria-hidden="true"></i>':'';
   return bt('mtTile:'+i,`${mark}<span>${p}</span>${tag(i)?`<small>${tag(i)}</small>`:''}`,'','mtTile'+(s.sel.includes(i)?' picked':''),disabled(i));
  });
  return `${pre}<div class="mtOptions mtKind${id}">${choices.join('')}</div>
   <div class="actions">${gold('mtCheck',submit,'play',!s.sel.length||need>0&&id!==8&&s.sel.length!==need)}</div>`;
 }
 function board(){
  const c=current();
  const moves=s.moves.length?s.moves.slice(s.id===3?0:-1):[];
  const clear=s.id===7?'':bt('mtClear','選択を消す','','chip',!s.sel.length);
  const again=s.turns?.length&&s.id===3?chip('mtReset','量り直す'):'';
  const status=cleanRun()?'★ 挑戦中':s.tips?'助言あり':'再考中';
  screen(`<section class="tutorBoard"><div class="teacherSide">${art(0)}<div><small>トキ先生　／　${c.place}</small><h2>${c.title}</h2><p>${c.task}</p></div></div>
   <div class="studyBoard">
    <div class="mtStatus"><span>${status}</span><span>${s.id===3?s.moves.length<2?'計量 '+(s.moves.length+1)+' / 2':'最後の一枚':lab.timed(s.id)?'第 '+(s.moves.length+1)+' 手':s.id===6?'複数選択可':'選択 '+s.sel.length+' / '+([0,1,4,0,1,3,0,0,0,3][s.id])}</span></div>
    ${boardBody()}
    ${moves.length?`<div class="moveLog" aria-live="polite">${moves.map(esc).join('<br>')}</div>`:''}
    <div class="mtTools">${chip('mtHint','相棒に相談','paw')}${clear}${historyLink()}${again}</div>
   </div></section>`);
 }
 const challenge=['','偶然かな？','条件を外すと？','四枚ずつなら？','四十分でしょ？','５は消せる？','裏が三角なら？','今度は私が先！','一番速いのに？','別解があるわ！'];
 function proof(){
  const c=current();
  const crossing=s.id===8?`<div class="mtArrival">${bridgeArt(s,playCrossing)}<p>１７分ぴったり。四匹とも到着！</p></div>`:'';
  playCrossing=false;
  screen(`<section class="teacherProof"><div><div class="sceneCrop">${art(1)}<strong class="shout">${challenge[s.id]}</strong></div>${crossing}</div>
   <div class="paper"><div class="over">トキ先生の反論</div><h2>${c.ask}</h2>${tables()}
   <div class="list">${c.replies.map((r,k)=>bt('mtReason:'+k,r,'','item')).join('')}</div>
   <div class="actions">${chip('mtRules','問題を確認','book')}${historyLink()}</div></div></section>`);
 }
 function win(){
  const clean=cleanRun();
  const c=current(),won=s.phase!=='win',done=total()===9;
  screen(`<section class="letterNovel finishLetter"><div class="sceneCrop">${art(won?0:2)}
    ${!won?'<strong class="shout">お見事、一本！</strong>':''}</div>
   <div class="paper"><div class="over">${clean?'★ ':''}第${s.id}局　勝利　◆　${total()} / 9</div><h2>${won?'トキ先生':cast[s.lead]}</h2>
   <div class="mtAnswer">${won?'':Players.expression(s.lead,'',3)}<p>${won?c.close:c.reason}</p></div></div><div class="actions">${historyLink()}
   ${!won?gold('mtNext','先生の返事','play'):chip('mtNew:'+s.id,'再挑戦')+bt('mentor','一覧へ','book')+(done?gold('mtPhoto','記念写真へ','paw'):gold('mtOpen:'+nextRound(),'次の勝負','play'))}</div></section>`);
 }
 function nextRound(){
  for(let k=1;k<=9;k++){const i=(s.id+k-1)%9+1;if(!load(i)?.won)return i}
 }
const afterword=[
  ['九番勝負のあと','全員で撮った写真を、トキ先生が古い部誌に挟もうとした。そのとき、表紙の裏から小さな封筒が落ちた。'],
  ['セレナ','「九問目まで終わった私へ」。この字、最初の箱の札と同じ……！'],
  ['トキ先生','私の字よ。卒業式の日に、この箱も月のバッジもここに置いていったんだわ。最後の一問、ずっと解けなくて。'],
  ['封筒の中の紙','第十問。卒業してもこの部室で、またみんなと推理するには？'],
  ['ソル','先生、もう解いてるよ。ほら、この写真。僕たちの真ん中に誰がいる？'],
  ['トキ先生','……そっか。あの頃の私に送ってあげたいなあ。猫が三匹、こんなに得意そうな顔してる写真。'],
  ['十問目の答え','先生は写真の裏に「顧問になって帰ってくる」と書いた。セレナがその下に一行足した。「明日の出題係は、三人でじゃんけん！」']
 ];
 function photo(page){
  if(!afterword[page])return;
  pop.close();s={...load(9),phase:'photo',page};
  const [name,msg]=afterword[page],last=page===afterword.length-1;
  screen(`<section class="letterNovel finishLetter"><div class="sceneCrop">${art(3)}</div>
   <div class="paper"><div class="over">全９局制覇　◆　金の探偵バッジ　　${page+1} / ${afterword.length}</div>
   <h2>${name}</h2><p>${msg}</p></div><div class="actions">
   ${page?chip('mtPage:'+(page-1),'前へ'):''}
   ${last?gold('mentor','挑戦状の一覧へ','book'):gold('mtPage:'+(page+1),page?'次へ':'封筒を開く','play')}</div></section>`);
 }
 function display(){
  if(s.phase==='intro')opening();
  else if(s.phase==='board')board();
  else if(s.phase==='proof')proof();
  else win();
 }
 function feedback(text,lost){
  const prev=lost?{...reset(),last:lost}:{sel:[]};
  orchestra.cue('alert');update({...prev,miss:s.miss+1});
  modal('トキ先生のひとこと',`<div class="mtResponse">${art(1)}<p>${text}</p></div>
    ${lost?`<p class="mtWarning">${esc(lab.replay(s.id,lost,s.coin).board.moves.at(-1))}</p>`:''}
    <div class="actions">${historyLink()}${gold('close',lost?'新しい勝負へ':'もう一度考える')}</div>`);
 }
 const finish=changes=>{orchestra.cue('clash');update({...changes,phase:'proof'})};
 function move(pick){
  const r=lab.replay(s.id,[...s.turns,pick],s.coin);if(!r)return;
  const {board,result}=r;
  if(result==='lost'){
   const text=s.id===8?`合計${board.minutes}分で消灯です。どこで時間がかかったのかな？　手順を戻して、別の組み合わせを試せるわ。`:
    '最後の一粒は先生のもの！　私の残した粒の数、共通点が見えるかな？　手順を戻して別の取り方も試してね。';
   feedback(text,board.turns);return;
  }
  playCrossing=s.id===8;
  if(result==='won'){finish(board);return}
  orchestra.cue(s.id===3?'clue':'step');update(board);
 }
 function check(){
  const pick=s.sel,id=s.id;
  if(id===8||id===3&&s.moves.length<2){move(pick);return}
  if(solve(id,pick,s.coin)){finish();return}
  const messages={
   1:pick[0]===0?'赤に入れると、赤と青の札はどちらも本当。もう二枚になってしまうね。':'鍵が青なら、白の「青にない」も嘘。すると本当の札は何枚？',
   2:![0,3].includes(pick.indexOf(3))?'緑の席は端よ。今の並びだと両側に誰かが座っているね。':pick[1]!==0||pick[0]!==3?'赤は緑のすぐ右の席よ。間に誰も挟めないわ。':'緑と赤はいい位置ね。青と黄は、どちらが右の席かしら？',
   3:'その月は本物。二回の結果から、候補を一枚まで絞れたかな。手順も見返せるわよ。',
   4:pick[0]===3?'それは鏡の中の時刻よ。長針と短針をそれぞれ左右に返してみて。':'長針と短針、片方だけ鏡のままになっていないかな？',
   6:pick.some(i=>i===1||i===2)?'余分な札が混じっています。何が裏にあっても私の宣言に反しない札を外してみて。':'まだ見ていない札の中に、私の約束を破れる札が隠れているよ。'
  };
  if(id===5){
   const guess=pick.join(''),g=clues.find(code=>match(guess,code).join()!=='0,'+(code==='425'?2:1));
   const [a,b]=match(guess,g);feedback(`答えが ${guess} なら、${g} の行は「同じ ${a}、別 ${b}」になります。記録と比べてみて。`);return;
  }
  if(id===9){feedback(`その条件だと、私は「${options(pick).find(r=>r[0]!=='月')[0]}」の札を選べます。どの特徴を見落としたかな？`);return}
  feedback(messages[id]);
 }
 function act(a,i){
  if(a==='mentor'){shelf();return true}
  if(view!=='mentor'||!a.startsWith('mt'))return false;
  switch(a){
   case 'mtLeave':if(g)render();else title();break;
   case 'mtOpen':{
    const r=load(i);if(r){s=r;pop.close();display();break}
    if(s?.won){s=fresh(i,s.lead);update();break}
    act('mtNew',i);break;
   }
   case 'mtNew':modal('挑戦する主人公を選ぶ',`<p>第${i}局　${rounds[i-1].title}　／　もう一人が相棒です。</p><div class="pick">${[1,0].map(k=>bt('mtStart:'+(10*i+k),face(k)+`<b>${cast[k]}</b>`,'','chooseCounsel')).join('')}</div>`);break;
   case 'mtStart':{const id=Math.floor(i/10);s=fresh(id,i%10,load(id));update();break}
   case 'mtPrev':if(s.page)update({page:s.page-1});break;
   case 'mtNext':if(s.phase==='win')update({phase:'done'});else if(s.page===2)update({phase:'board'});else update({page:s.page+1});break;
   case 'mtRules':modal(current().title,evidence()+'<div class="actions">'+gold('close','戻る')+'</div>');break;
   case 'mtHint':consult();break;
   case 'mtTip':consult(i);break;
   case 'mtClear':update({sel:[]});break;
   case 'mtLog':history(!s.turns.length);break;
   case 'mtAt':case 'mtOld':history(a==='mtOld',i);break;
   case 'mtFrom':case 'mtFromOld':propose(a==='mtFromOld',i);break;
   case 'mtUse':case 'mtUseOld':rewind(a==='mtUseOld',i);break;
   case 'mtTile':{
    const max=[0,1,4,s.moves.length<2?scaleSize()*2:1,1,3,4,0,2,3][s.id];
    if(s.sel.includes(i))s.sel=s.sel.filter(k=>k!==i);else if(max===1)s.sel=[i];else if(s.sel.length<max)s.sel.push(i);else{toast('外したい札をもう一度押そう');break}
    update();break;
   }
   case 'mtReset':propose(false,0);break;
   case 'mtCheck':check();break;
   case 'mtTake':move([i]);break;
   case 'mtReason':
    if(i!==current().proof){feedback(lab.replies[s.id][i]);break}
    orchestra.cue('join');update({phase:'win',won:true,clean:s.clean||(!s.tips&&!s.miss)});break;
   case 'mtPhoto':if(total()===9)photo(0);break;
   case 'mtPage':if(s?.phase==='photo')photo(i);break;
  }
  return true;
 }
 return {act,slots,slotTitle,snapshot,track,shelf,rounds,solve,bridge,take,weigh,options,match,clues,load};
})();
if(typeof module!=="undefined")module.exports=Mentor;
