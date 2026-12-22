"use strict";
// After a wrong deduction the player may go and face the person it hurt, find the
// record that did not fit, and make the deduction once more. It is offered once per
// attempt. Going back to the club room instead keeps the falling-out, and with it the
// letters and endings that follow from one.
const Amends=(()=>{
 const {meets:openings,voices,clues,first:opener}=typeof module!=='undefined'?require('./amends-scripts.js'):amendsScripts;
 const people=typeof module!=='undefined'?require('./cases.js').cases.map(c=>c.ids):cases.map(c=>c.ids);
 const says=['間違えたまま伝えて、ごめん。','どこで間違えたのか、一緒に見てもらえないかな。','でも、証拠を見たら、そう思えたんだ。'];
 const record=['謝って、調べ直した','一緒に調べ直した','言い訳のあと、調べ直した'];
 const partner=[
  ['僕らの推理と食い違う記録が、どこかにあるはずだ。もう一度見てみよう。','言い訳に聞こえたかもしれないね。きちんと調べ直して、もう一度会いに行こう。'],
  ['わたしたちの推理と合わない記録、どこかにあるはずだよ。もう一回見てみよう。','言い訳みたいになっちゃったね……。ちゃんと調べ直して、もう一回会いに行こう。']
 ];
 const noticed=['ここを見落としていたんだ。今度は、全部の記録とつながるまで考えよう。','ここ、ちゃんと見てなかったんだ……。今度は、最後までつなげてみよう！'];
 const three=n=>[0,1,2].includes(n);
 const steps=['meet','reply','look','found','done'];
 // blamed: accused by mistake. missed: told that nobody did it. half: right person, wrong method.
 function kind(c,v,answers){
  const [who,how]=answers||[];
  if(![v,who,how].every(three)||who===v&&how===v)return '';
  return (who===v?'half':c===0&&who===2?'missed':'blamed')+'-'+who;
 }
 // Chapter one has its own lines, since "nobody did it" is one of its answers.
 function lines(c,key){
  if(c===0)return opener[key];
  const [type,n]=String(key).split('-'),who=Number(n),id=people[c]?.[who],voice=voices[id],half=type==='half';
  const meet=openings[c]?.[half?1:0][who];
  return voice&&meet?{id,meet,reply:voice[half?'half':'blamed'],after:voice.after}:undefined;
 }
 const script=r=>r?.amends?lines(r.c,r.amends.kind):undefined;
 function state(r){
  const s=script(r)&&r.amends;
  if(!s||!steps.includes(s.step)||!Array.isArray(s.first)||kind(r.c,r.v,s.first)!==s.kind||!Array.isArray(s.missed)||s.missed.some(i=>!three(i)||fits(r.c,r.v,s.first,i))||r.stage==='amends'&&s.step==='done')return null;
  return s.step!=='meet'&&!three(s.say)||['found','done'].includes(s.step)&&!three(s.pick)?null:s;
 }
 const available=r=>r?.stage==='end'&&r.end==='BAD'&&!r.amends&&!!lines(r.c,kind(r.c,r.v,r.answers));
 const begin=r=>available(r)?{step:'meet',kind:kind(r.c,r.v,r.answers),first:r.answers.slice(0,2),say:null,missed:[],pick:null}:null;
 // The hint looks at the person first, and at the method only when the person was right.
 const axis=(v,first)=>first[0]!==v?0:1;
 // A record counts when it speaks against any part of the deduction that was wrong.
 function fits(c,v,first,fact){
  const [who,how]=first,ask=at=>reviews().question(c,v,at).fact===fact;
  if(who!==v&&(clues[c][v].includes(fact)||ask(0)))return true;
  return how!==v&&(ask(1)||theories().scripts[c].tests[v][fact][2]===v||theories().judge(c,v,how,fact)==='broken');
 }
 const reviews=()=>typeof module!=='undefined'?require('./case-review.js'):CaseReview;
 const theories=()=>typeof module!=='undefined'?require('./split.js'):Split;
 // When they help, they set aside one record that has nothing to do with the mistake.
 function aside(r){
  const s=state(r);
  return s?.say===1?[2,1,0].find(i=>!fits(r.c,r.v,s.first,i))??-1:-1;
 }
 function after(r){
  const s=state(r);
  if(s?.step!=='done')return [];
  const c=script(r);
  return [...(s.say===2?[[r.lead,'さっきは、言い訳をしてごめん。']]:[]),[c.id,c.after[s.say]]];
 }
 const summary=r=>r.end!=='BAD'&&state(r)?.step==='done'?`<p class="crBond">${icon('heart')} ${cast[script(r).id]}　／　${record[state(r).say]}</p>`:'';
 // Only the parts that were wrong are read back.
 const claim=(r,s)=>{const cs=current(),[who,how]=s.first;return [who!==r.v&&cs.who[who],how!==r.v&&cs.how[how]].filter(Boolean).join('　・　')};
 const meets=r=>available(r)?lines(r.c,kind(r.c,r.v,r.answers)).id:-1;
 function memo(){
  const s=state(g);
  return s?.step==='done'?`<p class="note bdNote"><b>前の推理</b>　${claim(g,s)}　→　「${variant().facts[s.pick][0]}」とつながらなかった</p>`:'';
 }
 function show(){
  const s=state(g);
  if(!s){
   // A record that cannot be read goes back to the ending it came from.
   Object.assign(g,{stage:'end',end:'BAD',amends:null});
   return CaseReview.show();
  }
  const c=script(g),facts=variant().facts,mate=1-g.lead;
  if(s.step==='meet'||s.step==='reply'){
   const replied=s.step==='reply';
   return draw(pics[g.c],header('推理のあとで')+`<section class="interview hrTalk"><div class="portrait" style="${artwork(c.id)}"></div><div class="answerbox">
    <div class="paper arrive"><div class="over">${replied?'返事':'会いに行く'}</div><h2>${cast[c.id]}</h2>
    ${replied?`<p class="hrLook">${says[s.say]}</p>`:''}<p class="leadline">${replied?c.reply[s.say]:c.meet}</p>
    ${replied?'':`<div class="list">${says.map((t,i)=>bt('amSay:'+i,t,'heart','item')).join('')}</div>`}
    <div class="actions">${replied?gold('amLook','記録を見直す','lens'):''}</div></div></div></section>`);
  }
  const voice=(n,words,mode)=>`<div class="crPoint">${Players.expression(n,'',mode)}<span><b>${cast[n]}</b>${words}</span></div>`;
  let title,body,buttons='';
  if(s.step==='look'){
   const off=aside(g);
   title='食い違う記録を探す';
   body=`<p class="note bdNote"><b>伝えた推理</b>　${claim(g,s)}</p>`+(s.say===1?voice(c.id,off<0?voices[c.id].help[1]:voices[c.id].help[0](facts[off][0]),0):'')+voice(mate,s.missed.length?'この記録は、伝えた推理と食い違ってはいないみたい。'+CaseReview.question(g.c,g.v,axis(g.v,s.first)).prompt:partner[mate][s.say===2?1:0],2)+
    `<div class="list">${facts.map(([t,x],i)=>bt('amPick:'+i,`<span><b>${t}</b>${x}</span>`,'','item',s.missed.includes(i)||i===off)).join('')}</div>`;
  }else{
   // Some records name nobody by themselves, so the statement that goes with them is shown too.
   const q=CaseReview.question(g.c,g.v,0),heard=s.first[0]!==g.v&&q.fact===s.pick?`<div class="crNote"><b>${cast[current().ids[q.pair]]}の証言</b>${variant().say[q.pair]}</div>`:'';
   title='ここが違っていた';
   body=`<div class="crNote"><b>${facts[s.pick][0]}</b>${facts[s.pick][1]}</div>${heard}`+voice(mate,[].concat(Split.scripts[g.c].tests[g.v][s.pick][0]).at(mate?-1:0),0)+voice(g.lead,noticed[g.lead],2);
   buttons=gold('amDone','もう一度、推理する','play');
  }
  draw(pics[g.c],header('推理のあとで')+`<section class="panel paper arrive slDesk"><div class="over">ANOTHER LOOK　／　調べ直す</div><h2>${title}</h2>${body}<div class="actions">${buttons||bt('book','手帳を開く','book')}</div></section>`,'dusk');
 }
 function act(a,i){
  if(a==='amStart'){
   const s=begin(g);
   if(s){orchestra.cue('paper');commit({stage:'amends',amends:s})}
   return;
  }
  const s=g.stage==='amends'&&state(g);
  if(!s)return;
  if(a==='amSay'&&s.step==='meet'&&three(i)){orchestra.cue(i===2?'alert':'warm');commit({amends:{...s,step:'reply',say:i}})}
  if(a==='amLook'&&s.step==='reply')commit({amends:{...s,step:'look'}});
  if(a==='amPick'&&s.step==='look'&&three(i)&&!s.missed.includes(i)&&i!==aside(g)){
   const hit=fits(g.c,g.v,s.first,i);
   orchestra.cue(hit?'clue':'paper');
   commit({amends:hit?{...s,step:'found',pick:i}:{...s,missed:[...s.missed,i]}});
  }
  if(a==='amDone'&&s.step==='found')commit({stage:'reason',answers:[],edit:null,rethink:g.rethink?{...g.rethink,failed:true}:null,amends:{...s,step:'done'}});
 }
 return {voices,says,lines,kind,state,available,meets,begin,axis,fits,aside,after,summary,memo,show,act};
})();
if(typeof module!=='undefined')module.exports=Amends;
