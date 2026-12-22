"use strict";
// Someone in the corridor. After each case a folded note is left in the club room door
// by a listener who heard the case but never saw it, and who noticed how the pair acted.
// g.results[].seen keeps what was noticed; g.trail keeps what the player has done with the notes.
// The first three letters reveal a listener. The fourth is a call and response.
const Trail=(()=>{
 // [how it was found, what it says]. Every fact is in the opening scene, so no truth contradicts it.
 const notes=[
  ['扉のすき間に、方眼の紙がはさまっていた。四つ折りで、角がきっちりそろっている。',
   'とつぜん、ごめんなさい。「五秒、四、三」って数える小さな声が聞こえました。わたしも息を止めて、一緒に数えました。ピアノが鳴ったときは、びっくりして耳をふさぎました。'],
  ['今度も方眼の紙。消しゴムをかけたところに、うっすら「あの、」と残っている。',
   '本がばさっと倒れる音がしました。「紙を端によけて」って声も聞こえました。そのあとも、中がずっとあわただしかったです。'],
  ['同じ方眼の紙。最後に名前を書きかけて、線で消してある。',
   '雨がやむのを待って、階段にすわっていました。鏡に二人目が映った、って聞こえました。どうして映ったのか、答えを三つ考えて、手帳に書きました。でも、どれが合っているのか、わかりません。']
 ];
 const noticed={
  heart:['相手が話しだすまで、二人ともずっと待っていましたね。廊下まで、しんとしていました。','急がせないで話を聞く声が、本を読んでもらうときみたいでした。','「話して」と言うかわりに、待つこともできるんですね。わたしも、今度やってみます。'],
  proof:['証拠を一つずつ確かめる声は、順番に並ぶ足音みたいで、聞きやすかったです。','「どうして？」のあとに、ちゃんと証拠の話が続くところが好きです。','証拠の話をしているとき、二人の声は少し速くなります。わたしのえんぴつも、急ぎました。'],
  sorry:['間違えたあと、もう一度会いに行く足音が聞こえました。戻るのって、最初に行くときより勇気がいりますよね。','遠ざかった足音が、また戻ってきましたね。わたしの足音は、いつも遠ざかるほうです。','もう一度会いに行く二人の足音を、つい数えました。いつもより、速かったです。'],
  apart:['帰り道の足音、二人とも元気がなかったです。その……明日は、元気だといいな。','お話は、途中で終わってしまったみたいでした。続きがありますように、と思って書いています。','話し声が途切れて、それきりでした。うまくいかない日は、わたしも下ばかり向いてしまいます。'],
  quick:['答えを言う声が、まっすぐでした。わたしの声はいつも小さくなるので、いいなと思いました。','少しだけ相談して、すぐに答えを言う声がしました。迷わないって、かっこいいです。','推理を言いきったあと、二人が同時に息をはいたの、聞こえました。']
 };
 // [theory, notes that rule it out, reply for each note]
 const theories=[
  ['うわさだけを頼りに書いた子',[0,1],['数える声のことは、うわさになってない。うわさだけじゃ、ここまで書けないよ。','「紙を端によけて」なんて、うわさには出てこない。うわさだけじゃ、ここまで書けないよ。','鏡に二人目が映ったことは、もううわさになってる。この手紙だけなら、うわさを聞いた子でも書けそう。']],
  ['三つの事件を全部仕掛けた子',[2],['びっくりしたことは、わかるね。でも、仕掛けを知っていたかどうかは書いてない。これだけだと、消せないかな。','聞こえたことは、わかるね。でも、仕掛けを知っていたかどうかは書いてない。これだけだと、消せないかな。','答えを三つも考えて、まだわからないって書いてある。これが本心なら、鏡の仕掛けを知っていたとは考えにくいね。']],
  ['すぐ近くまで来て、帰っていった子',[],Array(3).fill('この手紙とは、ちゃんとつながるよ。合わない説のほうを探してみよう。')]
 ];
 const found=[
  [1,'三枚とも、聞こえたことばかり。見えたものは、一つも書いてないの。……いつも、すぐ近くにいたんだね。'],
  [0,'三回も、近くまで来てたのか。声をかけてくれたら、よかったのに。'],
  [1,'かけられなかったんだと思う。「あの、」って書いて、消してあったもん。わたしたちは、どうしよう？']
 ];
 const replies=[
  ['扉を、少しだけ開けておく','次の日、扉の前の床に、青い色えんぴつの芯が、一つ落ちていた。手をのばせば、扉に届くところに。'],
  ['返事を書いて、扉にはさむ','次の朝、返事はなくなっていた。代わりに、方眼の紙が一枚。まんなかに小さく「よみました」。'],
  ['探さないで、そっと待つ','次の放課後、足音がいつもより長く、扉の前で止まっていた。二人は顔を見合わせて、何も言わずに待った。']
 ];
 const three=n=>[0,1,2].includes(n);
 // The pair fills the two silences. No reaction time or sound is required.
 const knocks=[
  {start:'扉の前に落とした青い芯、わたしのです。あの日、すき間から声をかけようとして、ぎゅっと握りすぎちゃって。',hint:'わたしは最初に一回。ひとつ休んで、もう一回。',outside:[0,2],answer:'すき間から、青い色えんぴつがころんと転がってきた。ソルが紙に丸を二つ描き足して、そっと押し返す。',last:'今度は折れなかったよ。丸が四つ、きれいに並んだね。'},
  {start:'「よみました」しか書けなくてごめんなさい。二人のお返事、ほんとは何度も何度も読みました。',hint:'わたしは「う」から二回、続けてたたきます。',outside:[1,2],answer:'すっ、と扉の下から紙がすべり込んだ。「きこえました」。その隣に小さく「うれしかったです」。',last:'前のお返事より、ひとこと増えたね。……わたしも、うれしい。'},
  {start:'足音が止まっても、扉を開けずに待ってくれてありがとう。今日は、わたしから音を出してみます。',hint:'わたしの二回目は最後の「そ」。そのひとつ前は休みで、さらにひとつ前が一回目です。',outside:[1,3],answer:'四つ目の音のあと、足音は遠ざからなかった。扉の向こうから、小さな小さな「もう一回、いいですか」。',last:'うん。何回でも。今度も、そっちの合図を待つね。'}
 ];
 const beats=Array.from('ようこそ');
 const tones=[523,659,784,1047];
 const available=(r,reply)=>three(reply)&&r.results?.some(x=>x?.c===3);
 function fourth(r){
  const {reply,echo}=state(r);
  if(!available(r,reply))return null;
  return {...knocks[reply],done:!!echo};
 }
 function checkBeats(r,picks){
  const part=fourth(r);
  if(!part||!Array.isArray(picks)||picks.length!==2||new Set(picks).size!==2||picks.some(i=>!Number.isInteger(i)||i<0||i>=beats.length))return null;
  const clash=part.outside.find(i=>picks.includes(i));
  return clash==null?'':`「${beats[clash]}」で音が重なったよ。扉の向こうの子が休むところを探そう。`;
 }
 // Written into the result when a chapter closes, before the next case clears the record.
 function seen(r){
  if(r.end==='BAD')return 'apart';
  const amended=(typeof module!=='undefined'?require('./amends.js'):Amends).state(r);
  if(amended?.step==='done')return 'sorry';
  const way=(typeof module!=='undefined'?require('./heart.js'):Heart).path(r);
  return way==='proof'?'proof':way?'heart':'quick';
 }
 // Results saved by earlier versions have no mark, so only the ending is known.
 function list(r){
  return [0,1,2].flatMap(c=>{
   const row=(r.results||[]).find(x=>x?.c===c);
   if(!row)return [];
   const kind=Object.hasOwn(noticed,row.seen)?row.seen:row.end==='BAD'?'apart':'quick';
   return [{c,found:notes[c][0],text:notes[c][1],more:noticed[kind][c]}];
  });
 }
 function state(r){
  const t=r.trail||{},some=(x,ok)=>Array.isArray(x)?[...new Set(x)].filter(ok):[];
  // Each step counts only once the one before it is complete.
  const got=list(r).map(n=>n.c),read=some(t.read,c=>got.includes(c));
  const cut=read.length===3?some(t.cut,n=>n===0||n===1):[];
  const reply=cut.length===2&&three(t.reply)?t.reply:null;
  const s={read,cut,reply};
  if(t.echo===true&&available(r,reply))s.echo=true;
  return s;
 }
 const ready=r=>list(r).length===3&&state(r).read.length===3;
 const solved=r=>ready(r)&&state(r).cut.length===2;
 const here=()=>['hub','final'].includes(g.stage)&&!g.walk&&!g.under;
 function entry(){
  const all=list(g),s=state(g);
  if(!all.length)return '';
  if(available(g,s.reply))return chip('trOpen',s.echo?'扉ごしの「ようこそ」':'四枚目の手紙',s.echo?'book':'paw');
  const fresh=all.some(n=>!s.read.includes(n.c));
  return chip('trOpen',fresh?'扉にはさまった手紙':ready(g)&&s.reply===null?'三枚の手紙を見比べる':'廊下のだれか',fresh?'paw':'book');
 }
 const note=n=>`<div class="trNote"><small>${n.found}</small><p>${n.text}</p><p>${n.more}</p></div>`;
 const tabs=on=>`<div class="slips trTabs">${[0,1,2].map(c=>{
  const got=list(g).some(n=>n.c===c);
  return `<button type="button" class="slip${c===on?' selected':''}" data-act="trRead:${c}" aria-pressed="${c===on}" ${got?'':'disabled'}>${got?`${c+1}枚目`:'まだない'}</button>`;
 }).join('')}</div>`;
 const voice=([n,words],mode)=>`<div class="ltMemory">${Players.expression(n,'',mode)}<div><b>${cast[n]}</b><p>${words}</p></div></div>`;
 const focus=a=>{
  const el=pop.querySelector(`[data-act="${a}"]`);
  if(!el)return;
  el.focus({preventScroll:true});
  const button=el.getBoundingClientRect(),screen=pop.getBoundingClientRect();
  if(button.top<screen.top+6||button.bottom>screen.bottom-6)el.scrollIntoView({block:'nearest',behavior:'instant'});
 };
 function read(c){
  const all=list(g),n=all.find(x=>x.c===c);
  if(!n)return;
  const s=state(g);
  if(!s.read.includes(c)&&!keep({read:[...s.read,c]}))return;
  const left=all.some(x=>!state(g).read.includes(x.c));
  modal('廊下のだれか',`${tabs(c)}${note(n)}
   <p class="ltNote">${left?'まだ読んでいない手紙があるよ。':all.length<3?'名前は、どこにも書いていない。次の事件のあとにも、届くのかな。':solved(g)?'書いた子が誰なのかは、まだわからない。':'三枚そろった。書いたのは、どんな子だろう？'}</p>
   <div class="actions">${bt('close','部室へ戻る')}${ready(g)?gold('trCompare',solved(g)?'わかったことを見る':'三枚を見比べる','lens'):''}</div>`);
  focus('trRead:'+c);
 }
 const excerpts=['「五秒、四、三」って数える小さな声','「紙を端によけて」って声','鏡の答えを三つ考えたけど、まだわからない'];
 function compare(theory=null,said='',at=theory===null?'':'trTheory:'+theory){
  if(!ready(g))return;
  const s=state(g);
  if(solved(g))return conclude();
  modal('書いたのは、どんな子？',`<p class="ltNote">うわさは、ピアノの音・消える文字・鏡の二人目だけ。説を選び、手紙を根拠に二つ消そう。</p>
   <div class="list trList">${theories.map(([t],i)=>`<button type="button" class="item${i===theory?' slOn':''}" data-act="trTheory:${i}" aria-pressed="${i===theory}" ${s.cut.includes(i)?'disabled':''}>${icon(s.cut.includes(i)?'book':'paw')}<span>${t}</span></button>`).join('')}</div>
   <div aria-live="polite">${said?voice([1-g.lead,said],2):''}</div>
   ${theory===null?'':`<h3>決め手になる手紙は？</h3><div class="list trClips">${list(g).map(n=>bt(`trNote:${theory*3+n.c}`,`<span><b>${n.c+1}枚目</b>${excerpts[n.c]}</span>`,'','item')).join('')}</div>`}
   <div class="actions">${bt('trRead:0','手紙を読み返す','book')}</div>`);
  if(at)focus(at);
  else pop.querySelector('.trList button:not(:disabled)')?.focus({preventScroll:true});
 }
 function weigh(theory,c){
  if(!ready(g)||!theories[theory]||!three(c)||state(g).cut.includes(theory))return;
  const [,hits,words]=theories[theory],hit=hits.includes(c);
  orchestra.cue(hit?'clue':'paper');
  if(!hit)return compare(theory,words[c],'trNote:'+(theory*3+c));
  const s=state(g);
  if(!keep({cut:[...s.cut,theory]}))return;
  if(solved(g))return conclude(words[c]);
  compare(null,words[c]);
 }
 function conclude(said=''){
  const s=state(g),done=s.reply!==null,more=available(g,s.reply);
  modal('すぐ近くまで来て、帰っていった子',`${said?`<p class="ltNote">${said}</p>`:''}${found.map(l=>voice(l,l[0]?2:0)).join('')}
   ${done?`<div class="trNote"><small>${replies[s.reply][0]}</small><p>${replies[s.reply][1]}</p></div><p class="ltNote">${more?'あの方眼の紙が、もう一枚届いている。':'文化祭の事件を終えたら、また部室の扉を確かめよう。'}</p>`:
   `<h3>この子に、どう応える？</h3><div class="list">${replies.map(([t],i)=>bt('trReply:'+i,t,'heart','item')).join('')}</div>`}
   <div class="actions">${bt('trRead:0','手紙を読み返す','book')}${more?gold('trFourth','四枚目を読む','paw'):gold('close','部室へ戻る','home')}</div>`);
  if(pop.scrollHeight>pop.clientHeight)pop.querySelector('.close').focus({preventScroll:true});
  else focus(more?'trFourth':done?'trRead:0':'trReply:0');
 }
 function fourthPage(replay=false){
  const part=fourth(g);
  if(!part)return;
  const done=part.done&&!replay;
  const photo=done?frame('chapter0',3):frame('chapter4',0);
  const story=done?`<p class="trScene">${part.answer}</p>${voice([1,part.last],3)}`:
   `<div class="trNote"><small>文化祭の門で、みんなが「ようこそ」と練習していた日のこと。</small><p>${part.start}</p>
    <p>あの「ようこそ」、わたしも言いたかった。声のかわりに、扉を四拍で鳴らしませんか。ひと文字に一回ずつ。</p></div>`;
  const diagram=beats.map((letter,i)=>{
   const who=part.outside.includes(i)?'廊下':'部室';
   return done?`<span class="trHit ${who==='廊下'?'trOut':''}" style="--beat:${i}"><b>${letter}</b>${who}</span>`:
    `<button type="button" class="trHit" data-act="trBeat:${i}" aria-pressed="false"><b>${letter}</b><span>休み</span></button>`;
  }).join('');
  modal(done?'扉ごしの「ようこそ」':'四枚目の手紙',`<section class="trFourth">
   <div class="trTop"><div class="trPhoto">${photo}</div>${story}</div>
   ${done?'':`<p class="trCue">${part.hint}</p><p class="trGoal">廊下の子が休む二拍を、部室から返そう。</p>`}
   <div class="trBeats" ${done?'':'role="group" aria-label="部室から返す二拍"'}>${diagram}</div>
   ${done?'<p class="trGoal">四つの音が、ひとつの挨拶になった。</p>':'<div class="trHint" role="status">あと二拍</div>'}
   <div class="actions">${done?chip('trPractice','もう一度たたく','play')+gold('close','部室へ戻る','home'):gold('trSend','合図を返す','paw',true)}</div>
   <div class="trLinks">${chip('trCompare','三枚の手紙と返事','book')}${done?'':chip(part.done?'trFourth':'close',part.done?'思い出に戻る':'あとで返す')}</div>
  </section>`);
  pop.querySelector('.close').focus({preventScroll:true});
 }
 const picked=()=>Array.from(pop.querySelectorAll('button.trHit[aria-pressed=true]'),el=>Number(el.dataset.act.split(':')[1]));
 function tap(i){
  const el=pop.querySelector(`button[data-act="trBeat:${i}"]`),status=pop.querySelector('.trHint');
  if(!el||!status)return;
  const on=el.getAttribute('aria-pressed')!=='true';
  if(on&&picked().length===2){
   status.textContent='選んだ拍をもう一度押すと、休みに戻せるよ。';
   return;
  }
  el.setAttribute('aria-pressed',String(on));
  el.querySelector('span').textContent=on?'トン':'休み';
  if(on)orchestra.phrase([tones[i]]);
  const n=picked().length;
  status.textContent=['あと二拍','あと一拍','二拍そろった！　押し直すと選び直せるよ。'][n];
  pop.querySelector('[data-act="trSend"]').disabled=n!==2;
 }
 function send(){
  const hint=checkBeats(g,picked());
  if(hint==null)return;
  if(hint){
   orchestra.cue('paper');
   pop.querySelector('.trHint').textContent=hint;
   const overlap=fourth(g).outside.find(i=>picked().includes(i));
   focus('trBeat:'+overlap);
   return;
  }
  if(!state(g).echo&&!keep({echo:true}))return;
  orchestra.phrase(tones,.28);
  fourthPage();
 }
 function answer(i){
  const s=state(g);
  if(!solved(g)||s.reply!==null||!three(i))return;
  if(!keep({reply:i}))return;
  orchestra.cue('warm');
  conclude();
  pop.querySelector('.trNote')?.scrollIntoView({block:'center',behavior:'instant'});
 }
 // Redraws the room, which shows whether a note is new. When the save fails the dialog
 // stays closed so that the warning can be read. Focus returns to the room's button later.
 function keep(change){
  commit({trail:{...state(g),...change}});
  if(saveError)return false;
  app.querySelector('[data-act="trOpen"]')?.focus({preventScroll:true});
  return true;
 }
 function act(a,i){
  if(!here())return;
  if(a==='trOpen'){
   const all=list(g),s=state(g);
   if(!all.length)return;
   const next=all.find(n=>!s.read.includes(n.c));
   if(available(g,s.reply))return fourthPage();
   return next||!ready(g)?read((next||all.at(-1)).c):compare();
  }
  if(a==='trRead')read(i);
  if(a==='trCompare')compare();
  if(a==='trTheory'&&theories[i]&&!state(g).cut.includes(i))compare(i);
  if(a==='trNote')weigh(Math.floor(i/3),i%3);
  if(a==='trReply')answer(i);
  if(a==='trFourth'||a==='trPractice')fourthPage(a==='trPractice');
  if(a==='trBeat')tap(i);
  if(a==='trSend')send();
 }
 return {notes,noticed,theories,replies,seen,list,state,ready,solved,fourth,checkBeats,entry,act};
})();
if(typeof module!=='undefined')module.exports=Trail;
