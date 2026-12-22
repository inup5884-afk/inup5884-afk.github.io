"use strict";
// Before the deduction Sol and Serena each hold a different theory, and there is
// time to test only one of them against one record. The two theories are dealt
// without looking at the truth, so both may be wrong.
// It comes before the timeline and the hearing, which would give the method away.
// The words live in split-scripts.js.
const Split=(()=>{
 const scripts=typeof module!=='undefined'?require('./split-scripts.js'):splitScripts;
 // Spoken by the owner of the theory. Three sets, taken in turn by chapter.
 const verdicts=[{
  broken:['……僕の説だと、これを説明できない。外れだね。早めに気づけてよかったよ。','あっ……わたしの説だと、ここが合わないね。うん、この説はおしまい！'],
  fits:['僕の説と合っている。でも、決めるのは最後まで考えてからにしよう。','わたしの説と合ってる！　……でも、喜ぶのは最後まで確かめてからだね。'],
  open:['これだけだと、僕の説が正しいとも間違いとも言えないな。ほかの記録とも比べてみよう。','うーん。わたしの説でも、ほかの説でもこうなりそう。これだけじゃ決められないね。']
 },{
  broken:['なるほど、僕の説は取り下げるよ。証拠のほうが正しい。','うう、ぜんぜん違った……。でも、これで一つ減らせたよね？'],
  fits:['今のところ、食い違いはないね。ほかの記録とも合うか、続けて見ていこう。','やった、つながったかも！　もう一回、落ち着いて見てみるね。'],
  open:['この証拠は、僕の説の決め手にはならないな。頭の隅に置いておこう。','これは、当たりとも外れとも言えないみたい。ほかの記録も思い出してみよう。']
 },{
  broken:['ここが説明できないな。……うん、考え直そう。悔しいけど、ちょっと面白い。','あれれ、合わないや。じゃあ、わたしが見落としてたこと、探さなきゃ！'],
  fits:['矛盾はないみたいだ。だからこそ、見落としがないか気をつけよう。','ちゃんと合ってる。ふふ、ちょっと自信出てきたかも。'],
  open:['関係はありそうだ。でも、これだけで決めるのは早いね。','気になるけど、これだけじゃわからないね。決めつけないでおこう。']
 }];
 const labels={broken:'証拠と合わなかった',fits:'証拠と合っていた',open:'まだ決められない'};
 // The partner looks back afterwards. right: whose theory was the truth.
 // Three sets, taken in turn by chapter.
 const looks=[[
  {own:{own:'君の説を先に確かめて正解だったね。僕の説のままなら、遠回りしていたよ。',other:'当たっていたのは僕の説だったね。君が自分の説から確かめてくれたから、落ち着いて比べられたよ。',none:'ふたりとも最初の説は外れだったね。でも、確かめたから、ここまで来られたんだ。'},
   other:{own:'僕の説を先に確かめてくれたのに、当たっていたのは君の説だったね。次は僕が、君の説から確かめるよ。',other:'僕の説を先に確かめてくれて、うれしかったよ。一人だったら、最後まで自信がなかった。',none:'僕の説も君の説も外れ。……でも、君と比べながら考えるのは楽しかったな。'}},
  {own:{own:'自分の説をちゃんと確かめたの、かっこよかったよ。わたしの説は、あっさり負けちゃった！',other:'えへへ、わたしの説が当たってた！　先に自分の説を疑ってみたの、すごいと思うな。',none:'ふたりとも、最初は外れてたね。でも、外れってわかったから、ちゃんと届いたんだよ。'},
   other:{own:'わたしの説を先に確かめてくれて、ありがとう。当たってたのは、そっちの説だったね！',other:'わたしの説、信じて確かめてくれたんだよね。……うれしくて、しっぽが立っちゃった。',none:'わたしの説も外れ、そっちの説も外れ！　……ふふ、ふたりだと、外れても楽しいね。'}} ],[
  {own:{own:'君の説、当たっていたね。僕も途中から、そうじゃないかと思っていたんだ。……本当だよ？',other:'先に外れを一つ消してくれたから、僕の説が見えてきたんだ。ありがとう。',none:'最初の説は、ふたりとも外れ。考え直した分だけ、ちゃんと真相に近づけたね。'},
   other:{own:'僕の説を試してくれてありがとう。でも、君の説のほうが、よく見ていたね。',other:'僕の説が当たるなんてね。君が一緒に確かめてくれたおかげだよ。',none:'僕の説、外れだったね。君の説も、か。……次は、もう少し近いところから始めよう。'}},
  {own:{own:'すごい、最初から当たってたんだね！　わたし、横で見ててわくわくしちゃった。',other:'自分の説より、確かめるほうを選んだんだよね。おかげで、わたしの説も見つけてもらえたよ。',none:'ふたりとも外れからスタート！　でも、ちゃんと最後まで来られたね。'},
   other:{own:'わたしの説、遠回りだったかな？　でも、最後にそっちの説へたどりつけたね！',other:'やった、わたしの説だった！　一緒に確かめてくれたから、自信を持って言えたよ。',none:'わたしの説も、そっちの説も違ったね。ふたりで首をかしげたの、ちょっと面白かったな。'}}
 ],[
  {own:{own:'自分の説でも、確かめてから信じる。君のそういうところ、見習いたいよ。',other:'今回は、僕の説が当たりだったね。でも、君が比べてくれなかったら、言い切れなかったよ。',none:'説が二つとも外れても、証拠は残っていた。だから、たどり着けたんだね。'},
   other:{own:'僕の説にも、ちゃんと耳を貸してくれたね。当たっていたのは、君の説だったけど。',other:'僕の説を選んでくれて、ありがとう。……うん、当たると、やっぱりうれしいな。',none:'ふたりとも外れたのに、言い合いにはならなかったね。僕たち、いい相棒だと思うよ。'}},
  {own:{own:'やっぱり、そっちの説だったね！　ちゃんと確かめたから、胸を張って言えたんだよ。',other:'わたしの説、当たっちゃった！　でも、先に比べてくれたから気づけたんだよね。',none:'どっちの説も外れだったのに、がっかりしなかったの。ふたりで考えてたからかな。'},
   other:{own:'わたしの説から見てくれたの、うれしかったよ。正解は、そっちの説だったけどね！',other:'わたしの説を先に選んでくれたの、ちゃんと覚えてるからね。当たってよかったあ。',none:'ふたりとも外れちゃったね。次は、どっちが先に当てるか競争する？'}}
 ]];
 const script=r=>scripts[r?.c];
 const three=n=>[0,1,2].includes(n);
 const steps=['open','test','told','done'];
 function state(r){
  const s=script(r)&&r.split;
  if(!s||!steps.includes(s.step)||!Array.isArray(s.theories)||s.theories.length!==2||!s.theories.every(three)||s.theories[0]===s.theories[1])return null;
  if(s.step!=='open'&&![0,1].includes(s.who))return null;
  return ['told','done'].includes(s.step)&&!three(s.fact)?null:s;
 }
 const active=r=>r?.stage==='reason'&&['open','test','told'].includes(state(r)?.step);
 // Not offered once the timeline or the hearing of an older save is behind the player.
 const pending=r=>!!script(r)&&!r.split&&!r.rebuilt&&!r.verdict;
 // theories[speaker]
 const begin=(r,order)=>pending(r)?{step:'open',theories:order.slice(0,2),who:null,fact:null}:null;
 function judge(c,v,theory,fact){
  const [,out,support]=scripts[c].tests[v][fact];
  return out.includes(theory)?'broken':support===theory?'fits':'open';
 }
 const result=r=>{const s=state(r);return s&&['told','done'].includes(s.step)?judge(r.c,r.v,s.theories[s.who],s.fact):''};
 function after(r){
  const s=state(r);
  if(s?.step!=='done')return [];
  const right=s.theories.indexOf(r.v),side=n=>n<0?'none':n===r.lead?'own':'other';
  return [[1-r.lead,looks[r.c%3][1-r.lead][side(s.who)][side(right)]]];
 }
 const summary=r=>state(r)?.step==='done'?`<p class="crBond">${icon('lens')} 先に確かめたのは${cast[state(r).who]}の説　／　${labels[result(r)]}</p>`:'';
 function memo(){
  const s=state(g);
  if(s?.step!=='done')return '';
  // Only a theory that was ruled out is spelled out, so the note never states the answer.
  const cs=current(),t=s.theories[s.who],got=result(g);
  return `<p class="note bdNote"><b>${cast[s.who]}の説</b>${got==='broken'?`　${g.c<5?cs.who[t]+'・':''}${cs.how[t]}`:''}　→　${labels[got]}</p>`;
 }
 function show(){
  const s=state(g),c=script(g),facts=variant().facts,at=s.step;
  const voice=(n,words,mode=0)=>`<div class="crPoint">${Players.expression(n,'',mode)}<span><b>${cast[n]}</b>${words}</span></div>`;
  let title,body,buttons;
  if(at==='open'){
   title='ふたりの説が割れた';
   body=[g.lead,1-g.lead].map(n=>voice(n,c.theories[s.theories[n]][n])+`<div class="list">${bt('spWho:'+n,cast[n]+'の説から確かめる','lens','item')}</div>`).join('')+'<p class="dim bdNote">先に確かめられるのは、どちらか一つだけ。ふたりとも外れていることもあります。</p>';
   buttons=bt('book','手帳を開く','book');
  }else if(at==='test'){
   title=cast[s.who]+'の説を確かめる';
   body=voice(s.who,c.theories[s.theories[s.who]][s.who])+`<p class="note bdNote">この説が正しいか、どの証拠と比べる？　選べるのは一つだけ。</p><div class="list">${facts.map(([t,x],i)=>bt('spFact:'+i,`<span><b>${t}</b>${x}</span>`,'','item')).join('')}</div>`;
   buttons=bt('spBack','説を選び直す');
  }else{
   const got=result(g),shown=[].concat(c.tests[g.v][s.fact][0]).at(s.who?0:-1);
   title=labels[got];
   body=`<div class="crNote"><b>${facts[s.fact][0]}</b>${facts[s.fact][1]}</div>`+voice(1-s.who,shown)+voice(s.who,verdicts[g.c%3][got][s.who],got==='broken'?1:2);
   buttons=gold('spDone',g.c===6?'公開審議へ':g.c>=5?'時系列を組み立てる':'最終推理へ','play');
  }
  draw(pics[g.c],header('ふたりの推理')+`<section class="panel paper arrive slDesk"><div class="over">TWO THEORIES　／　推理を伝える前に</div><h2>${title}</h2>${body}<div class="actions">${buttons}</div></section>`,'dusk');
 }
 function act(a,i){
  if(!active(g))return;
  const s=g.split;
  if(a==='spWho'&&s.step==='open'&&[0,1].includes(i))commit({split:{...s,step:'test',who:i}});
  if(a==='spBack'&&s.step==='test')commit({split:{...s,step:'open',who:null}});
  if(a==='spFact'&&s.step==='test'&&three(i)){
   orchestra.cue({broken:'alert',fits:'clue',open:'paper'}[judge(g.c,g.v,s.theories[s.who],i)]);
   commit({split:{...s,step:'told',fact:i}});
  }
  if(a==='spDone'&&s.step==='told'){g.split={...s,step:'done'};toDeduction()}
 }
 return {scripts,looks,active,pending,begin,judge,result,after,summary,memo,show,act};
})();
if(typeof module!=='undefined')module.exports=Split;
