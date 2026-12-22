"use strict";
// Two ways to reach a witness who is holding something back. Evidence settles
// what was untrue; listening earns the wish to correct it. Neither names the
// person, the mechanism or the reason, so the final deduction stays open.
// The words for each chapter live in heart-scripts.js.
const Heart=(()=>{
 const scripts=typeof module!=='undefined'?require('./heart-scripts.js'):heartScripts;
 const script=r=>scripts[r?.c];
 // Some truths need their own words, as when the witness was honestly mistaken.
 const lines=r=>({...script(r),...script(r).truths?.[r.v]});
 const steps=['open','topic','yes','no','closed','done'];
 const state=r=>script(r)&&steps.includes(r.heart?.step)&&[0,1,2].includes(r.heart.look)?r.heart:null;
 const active=r=>r?.stage==='battle'&&['open','topic','yes','no'].includes(state(r)?.step);
 // Older saves only remember which way was used last.
 // Kept when evidence follows a talk from such a save.
 const keep=r=>path(r)==='heart'&&!r.heart?{heart:{step:'done',look:0}}:{};
 function path(r){
  if(!script(r)||!r.heard)return '';
  const proof=r.method==='proof',heart=r.heart?state(r)?.step==='done':!proof;
  return heart&&proof?'both':heart?'heart':proof?'proof':'';
 }
 const available=r=>!!script(r)&&!state(r)&&path(r)!=='heart';
 // From chapter six the rebuttal is part of the case, so a talk alone does not settle it.
 const needsProof=r=>r.c>=5&&path(r)==='heart';
 function begin(r,look,order){
  return available(r)?{step:'open',look,order,reply:null,topic:null}:null;
 }
 function answer(h,i){
  if(![0,1,2].includes(i))return null;
  if(h?.step==='open')return {...h,reply:i,step:i===2?'no':'topic'};
  if(h?.step==='topic')return {...h,topic:i,step:i===h.look?'yes':'no'};
  return null;
 }
 function words(r,v){
  const p=path(r);
  if(!p)return '';
  const s=lines(r);
  return p==='heart'?`${s.wish[0]}「${v.say[0].replace(/。$/,'')}」${s.wish[1]}`:s.admit[r.v]+(p==='both'?s.promise:s.yet);
 }
 const record={heart:'自分から話してくれた',proof:'証拠を見て話してくれた',both:'証拠も気持ちも受け止めて、話を聞けた'};
 const speaker=r=>(typeof module!=='undefined'?require('./cases.js').cases:cases)[r.c].ids[0];
 const after=r=>path(r)?[[speaker(r),lines(r).before[path(r)]]]:[];
 const summary=r=>r.end!=='BAD'&&path(r)?`<p class="crBond">${icon('heart')} ${cast[speaker(r)]}　／　${record[path(r)]}</p>`:'';
 function show(){
  const h=g.heart,s=script(g),id=anchor(),name=cast[id],look=s.looks[h.look];
  const said=h.step==='open'?s.opening:h.step==='topic'?s.replies[h.reply][1]:h.step==='yes'?look[2]:h.topic==null?s.replies[2][1]:s.astray;
  const note={open:s.scene,topic:look[0],yes:s.settle,no:s.leave+'気持ちの話は、ここまでにしよう。'+(g.heard?'証拠は確かめてある。推理に進もう。':'証拠を示して確かめることはできる。')}[h.step];
  const options=h.step==='open'?s.replies.map(x=>x[0]):s.looks.map(x=>x[1]);
  const list=['open','topic'].includes(h.step)?`<div class="list">${h.order.map(i=>bt('hrPick:'+i,options[i],'heart','item')).join('')}</div>`:'';
  const buttons=h.step==='open'?bt('hrBack',g.heard?'戻る':'対決に戻る'):h.step==='yes'?gold('hrDone','続きを聞く','heart'):h.step==='no'?gold('hrClose',g.heard?'戻る':'対決に戻る'):'';
  draw(pics[g.c],header('気持ちを聞く')+`<section class="interview hrTalk"><div class="portrait" style="${artwork(id)}"></div><div class="answerbox">
   <div class="paper arrive"><div class="over">${{open:'声のかけ方を選ぶ',topic:'何を気にしているのかな',yes:'話してくれたこと',no:'今日はここまで'}[h.step]}</div><h2>${name}</h2>
   <p class="leadline">${said}</p><p class="hrLook">${note}</p>${list}
   ${list?`<p class="dim bdNote">声をかけたら、やり直しはできません。しぐさをよく見て選ぼう。${g.heard?'':g.c>=5?'話を聞けたあとも、証拠で確かめます。':'うまくいかなくても、証拠で確かめられます。'}</p>`:''}
   <div class="actions">${buttons}</div></div></div></section>`);
 }
 function start(){
  const h=begin(g,shuffled()[0],shuffled());
  if(h)return commit({heart:h});
  modal('今は、そっとしておこう',`<div class="item">${Players.expression(1-g.lead,'',2)}<span><b>${cast[1-g.lead]}</b>これ以上聞くと、困らせちゃいそう。証言と証拠を比べて、食い違うところを探そう。</span></div><div class="actions">${gold('close','対決に戻る')}</div>`);
 }
 function act(a,i){
  // Where checking the evidence after a talk is optional, it can be left at any time.
  if(a==='hrRest'){if(g.stage==='battle'&&g.heard&&g.verify&&!needsProof(g))commit({verify:false});return}
  if(!active(g))return;
  const h=g.heart;
  switch(a){
   case 'hrPick':{
    const to=answer(h,i);
    if(!to)break;
    orchestra.cue(to.step==='no'?'alert':to.step==='yes'?'warm':'paper');
    commit({heart:{...to,order:shuffled()}});break;
   }
   case 'hrBack':if(h.step==='open')commit({heart:null});break;
   case 'hrClose':if(h.step==='no')commit({heart:{...h,step:'closed'}});break;
   case 'hrDone':
    if(h.step==='yes'){orchestra.cue('warm');commit({heart:{...h,step:'done'},heard:true,method:g.heard?g.method:'care',pressed:false,objection:false,verify:false})}
    break;
  }
 }
 return {scripts,script,active,available,path,needsProof,keep,lines,begin,answer,words,after,summary,show,start,act};
})();
if(typeof module!=='undefined')module.exports=Heart;
