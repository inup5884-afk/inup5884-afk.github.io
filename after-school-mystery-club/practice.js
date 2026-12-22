"use strict";
// An unsaved practice round with its own witness and records. Never read or replace a story slot.
const Practice=(()=>{
 let state;
 const theme='赤い封筒の配達人';
 const evidence={
  theme,name:'ミオ',art:[5,0],requires:true,
  cards:[
   ['招待状は、窓ぎわの机に置いたよ。','一年生に渡す最後の一通。机には何も重しを置いてなかったの。'],
   ['封筒が窓から外に出た瞬間、ベルがくわえてたよ。','だって、赤い封筒をくわえたベルが中庭を走ってたんだもん。窓を越えるところは……見てない。'],
   ['あのとき、部室の窓は開いてたよ。','カーテンが外へふくらんで、机の端から花びらも飛んでいったの。']
  ],
  facts:[
   ['窓の留め具','窓は開いた位置で固定されている。風で閉じることはない。'],
   ['金の封印','今日、金の肉球で封をしたのは最後の一通だけ。ほかの封筒は銀の星。ベルがくわえたのも金の肉球だった。'],
   ['スミレの連写','金の肉球の封筒が机から舞い上がり、窓を越えた。その間ずっと、ベルは中庭のベンチの上にいる。']
  ],
  disputed:1,proof:2,hint:'中庭を走っていた時と、窓を越えた瞬間。ミオが自分の目で見たのはどっちかな？',
  retort:'封筒が窓を越えたとき、ベルはまだベンチの上だよ！',
  counter:['でも、飛んでいったのは別の招待状かも。赤い封筒なら何通もあるよ？',1,'金の肉球は一通だけ。風で飛んだのも、ベルがくわえたのも、その一通だよ。'],
  task:{
   question:'ミオは本当に封筒をくわえたベルを見た。写真と両立するのは？',
   options:[
    ['封筒が外へ飛んだあと、ベルが拾った','そうだ！　ミオが見たのは、ベルが封筒を拾ったあとの姿だったんだ。'],
    ['ベルが窓から運び出してベンチに座った','窓を越えた瞬間の一枚を見て。ベルはもうベンチにいるよ。'],
    ['ベルは金の肉球がついた別の封筒を拾った','封を押した数を思い出して。同じ金色のものが二通あったかな？']
   ]
  }
 };
 const header=text=>`<div class="top"><span class="label">${icon('paw')}${text}</span><div class="row">${soundButton()}${chip('title','タイトル','home')}</div></div>`;
 function run(){
  view='practice';pop.close();state={phase:'intro'};
  draw('room',header('練習事件')+`<section class="xPractice">
   <div class="xCover" role="img" aria-label="赤い封筒をくわえた子猫のベルを追う二人"></div>
   <div class="xIntro">
    <div class="over">証言対決　／　練習編</div><h2>${theme}</h2>
    <p>「待って、ベル！　それ、見学会の招待状！」</p>
    <p>六通のうち最後の一通が、子猫の口に。部室から持ち出したのがベルなら、明日からは出入り禁止だって。</p>
    <p>本当にベルが持ち出したのかな。目撃者のミオに、もう一度聞いてみよう。</p>
    <div class="actions">${[0,1].map(n=>bt('tryLead:'+n,Players.expression(n,'',0)+cast[n]+'で挑む','','xLead')).join('')}</div>
    <div class="lfJump">${bt('lfStart','写真捜査の練習へ','lens','lfToggle')}</div><p class="dim">練習事件では本編のセーブ枠を使いません。</p>
   </div></section>`,'dusk stand');
 }
 function update(){
  pop.close();
  if(state.phase==='trial')return Cross.show();
  draw('room',header('事件解決')+`<section class="xPractice">
   <div class="xScene xDelivery xReturned" role="img" aria-label="赤い封筒を机に届けたベル"></div>
   <div class="xIntro"><div class="over">練習事件　／　解決</div><h2>七人目のお客さま</h2>
    <p>トンッ。ベルは窓から飛び込むと、ミオの手のひらに赤い封筒を落とした。</p>
    <p>「届けてくれたの？　……ごめんね。出入り禁止なんて、みんなに取り消してもらう！」</p>
    <p>ミオが新しい封筒に「ベルさま」と書いた。返事はもう届いていた。小さな、泥の肉球ひとつ。</p>
    <div class="actions">${bt('title','タイトル','home')}${gold('new','本編を始める','play')}</div>
   </div></section>`,'dusk stand');
 }
 function begin(lead){
  if(view!=='practice'||state.phase!=='intro'||![0,1].includes(lead))return;
  state={lead,phase:'trial',cross:Cross.create([0,1,2])};
  orchestra.cue('clash');update();
 }
 function won(){state.phase='end';orchestra.cue('warm');update()}
 function track(){
  if(state.phase==='intro')return 'mystery';
  if(state.phase==='end'||state.cross.phase==='linked')return 'friends';
  return ['counter','strike','answer'].includes(state.cross.phase)?'pursuit':'trial';
 }
 return {track,header,run,begin,update,won,record:()=>state,trial:()=>evidence};
})();
if(typeof module!=='undefined')module.exports=Practice;
