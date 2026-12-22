"use strict";
// One chance per attempt to repair a deduction that is half right.
// The stored axis is the part that does not fit: 0 for the person, 1 for the mechanism.
const SecondLook=(()=>{
 const doubts=[
  ['仕掛けの話は、現場の跡とちゃんと合ってる。でも、それをしたのは本当にあの子かな。','人物の推理は証言とつながったよ。でも、その仕掛けだと、現場の跡と合わないところがあるんだ。'],
  ['仕掛けは、わたしも同じ考え。ただ、その人だったのかなって……もう一度だけ見てみない？','人物のほうは、わたしも同じ考え。だけどその仕掛け、現場で見たものとちょっと合わないかも。']
 ];
 // These two reviews name the answer, which is fine only after the case is closed.
 const hints={'0-2-0':'二日とも、誰かが機械を動かした記録は残っていたかな。','0-2-1':'音がいちばん大きく聞こえた場所と、隣の部屋の時刻を比べてみよう。'};
 const thanks=['危なかった。伝える前に、もう一度手帳を開いてよかったね。','ふう……。二人で読み直したら、ちゃんとつながったね！'];
 function near(v,answers){
  const who=answers?.[0]===v,how=answers?.[1]===v;
  return who===how?null:who?1:0;
 }
 function open(v,answers,used){
  const axis=near(v,answers);
  return axis==null||used?null:{axis,first:answers[axis],pick:null,done:false};
 }
 function choose(r,i){
  return !!r&&!r.done&&[0,1,2].includes(i)&&i!==r.first;
 }
 function show(){
  const r=g.rethink,cs=current(),v=variant(),axis=r.axis,partner=1-g.lead;
  const {fact,pair,tip}=CaseReview.question(g.c,g.v,axis),hint=hints[[g.c,g.v,axis].join('-')]||tip;
  const options=[cs.who,cs.how][axis];
  const other=axis===0?[cast[cs.ids[pair]]+'の証言',v.say[pair]]:v.facts[pair];
  const list=g.orders[axis].map((i,k)=>bt('slPick:'+i,`<b>${i===r.first?'×':'0'+(k+1)}</b>${options[i]}`,'','item'+(i===r.pick?' slOn':''),i===r.first)).join('');
  draw(pics[g.c],header('あと一歩')+`<section class="panel paper arrive slDesk">
   <div class="over">SECOND LOOK　／　推理を伝える前に</div><h2>${axis?'使われた仕掛けは？':cs.ask}</h2>
   <div class="crPoint">${Players.expression(partner,'',2)}<span><b>${cast[partner]}</b>${doubts[partner][axis]}</span></div>
   <div class="slPair">${[v.facts[fact],other].map(([t,body])=>`<div class="crNote"><b>${t}</b>${body}</div>`).join('')}</div>
   <p class="note bdNote">${hint}</p>
   <div class="list">${list}</div>
   <p class="dim bdNote">選び直せるのは一度だけ。「推理を伝える」を押すまでは変えられます。</p>
   <div class="actions">${bt('book','手帳を開く','book')}${gold('slTell','推理を伝える','lens',r.pick==null)}</div></section>`,'dusk');
  app.querySelectorAll('[data-act^="slPick:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('slOn'))));
 }
 function act(a,i){
  const r=g.rethink;
  if(g.stage!=='rethink'||!r||r.done)return;
  if(a==='slPick'){
   if(!choose(r,i))return;
   const keys=document.activeElement?.matches(':focus-visible');
   commit({rethink:{...r,pick:i}});
   if(keys)app.querySelector(`[data-act="slPick:${i}"]`)?.focus();
  }else if(a==='slTell'&&choose(r,r.pick)){
   g.answers[r.axis]=r.pick;
   g.rethink={...r,done:true};
   resolveAnswers();
  }
 }
 // A choice that still missed is marked failed when the case is taken up again.
 const after=record=>record.rethink?.done&&!record.rethink.failed?[[1-record.lead,thanks[1-record.lead]]]:[];
 return {near,open,choose,show,act,after};
})();
if(typeof module!=='undefined')module.exports=SecondLook;
