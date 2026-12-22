"use strict";
const Cross=(()=>{
 const points=typeof module!=='undefined'?require('./pinpoint.js'):Pinpoint;
 // The first card is the disputed assertion. The other two establish context.
 const personal=[
  '昔は、連弾の右側が私の席だったの。','本を直す日は、手袋を持ってくるんだ。',
  '目を閉じて、見たものを思い出していたの。','写真は、撮ってからもよく見返すんだ。',
  '表彰台に立つと、一番後ろの列まで見えるぞ。','時計に小窓をつけようって言ったのは僕だよ。',
  '僕も、あの部屋ができるのを楽しみにしてた。','お昼はいつも、青いベンチの端っこに座るの。',
  '八枚目は見学の子に見せたかったんだ。','初めて来た日、すぐには部室に入れなかったわ。'
 ];
 const observations=[
  [
   ['曲は二日とも、最後の一音の手前で途切れたよ。','最後だけ、二人で同じ鍵盤を押す約束だったの。弾き終わると、いつも指がぶつかった。'],
   ['ピアノの前の椅子、空っぽだったでしょ。','背もたれの向こうに窓が見えてた。あそこに誰か座れば、顔が見えるはずだよ。'],
   ['音は五時のチャイムとほとんど同時だったよ。','チャイムの最後の音と、連弾の最初の音が重なって、少し濁って聞こえたの。']
  ],[
   ['黒い帯の言葉なら、覚えてるよ。','「わたしを忘れないで」。あの本の登場人物が最後に言う言葉と同じだった。'],
   ['机の上で、白い文字がふっと浮かんだんだ。','紙をまっすぐに戻すと、何も読めなくなったよ。角度を変えてみて。'],
   ['読書灯の下で初めて文字が見えたよ。','そのとき、紙を持つ指先までほんのり温かくなった。']
  ],[
   ['二人目が見えたのは、姿見の右のほうよ。','右端に寄っていたの。左のほうには、私の耳しか映っていなかったわ。'],
   ['舞台袖からなら、持ち手まで手が届くわ。','袖幕に隠れていても、腕を少し伸ばせばいいの。'],
   ['青いマントは衣装係から一着だけ借りたわ。','返すときに数えたもの。もう一人分のマントなんてなかった。']
  ],[
   ['看板の前には、制服のままの子がいたよ。','ペンキで袖が汚れたまま。着替えたら、合図に間に合わなかったんだ。'],
   ['青い涙は、もともと看板に描いてあった。','青いところをこすっても指は汚れない。もう乾いていたよ。'],
   ['門の裏の小窓は、正面からだと見えないよ。','窓が小さいんだ。裏に回って初めて、しずくの形までわかる。']
  ],[
   ['台の真ん中に、金色の星が描かれていた。','星が目立つからさ。みんな、飾りの上ばっかり見てたよ。'],
   ['床に白線を引いたのは、式の準備のときだ。','粉がまだ新しくて、ちょっと靴でこすっただけでも跡がついた。'],
   ['俺が見張ってたのは、舞台の後ろからだ。','外側の枠はよく見えた。台の真上を見るには、背伸びしても足りないよ。']
  ],[
   ['小窓をのぞくと、札の星印まで見えたよ。','端に描いた小さい星なんだ。あんなものまで映るなんて、弟も驚くと思った。'],
   ['つまみは、一度に一目盛りずつ回した。','一回ごとに色が切り替わる。札を引いた後に次の目盛りに合わせていたよ。'],
   ['小窓が光ったあと、十秒待って札を見せた。','十秒の間に手を振ってみせるんだ。その方が予言っぽいだろう？']
  ],[
   ['僕が机で開いたのは、今月のファイルだよ。','背の三日月の傷を確かめた。古い月のものとは間違えないよ。'],
   ['今、目印の端は二つに折られてる。','小さな耳みたいな形さ。急いでいても指をかけやすいんだ。'],
   ['窓際の机に、雨が吹き込んできたんだ。','当番日誌の上までぬれた。書類をどかすには十分な理由だよ。']
  ],[
   ['青いベンチの絵なら、三年前からあったよ。','二人でパンを分ける絵。片方のパンが、ほんの少し大きいんだ。'],
   ['手紙が箱に入ったのは午後四時だよ。','投函の時刻は残るよ。あの子、時間まで気にしてた。'],
   ['放送と同じ二行は、去年の写真にもある。','写真の裏側に書いてあるの。新しい手紙だけの言葉じゃないよ。']
  ],[
   ['額の中、白いところの奥に金色が見えたよ。','横からのぞいたときだけ。金の線が、まだ残ってたの。'],
   ['額の裏の封印、破れてなかったよ。','先生が貼ったものだよ。裏から開けたら、絶対にわかる。'],
   ['八枚目の角、最初から少し破れてた。','写真を大きくすると、角だけ形が違うの。布を外す前の写真だよ。']
  ],[
   ['廊下の小窓からは、カーテンの奥は見えないわ。','布が厚いの。あそこに何か隠れていても、影すら出ないわね。'],
   ['椅子の背に、三日月の形の傷があったわ。','二脚目の傷は左側。そこだけは、私も確かめたの。'],
   ['写真は小窓の印に合わせて撮ったの。','ほんの半歩でもずれると、三脚目が急に細く見えたわ。']
  ]
 ];
 // Later cases require a second, independent piece of evidence.
 const counters=[
  [
   ['底が透けても小窓までは遠いよ。小窓の奥で光の向きを変えるものがあるの？',0,'台の下と小窓の間を、鏡と筒がつないでいる。'],
   ['色の帯があるだけなら偶然かも。最初の失敗の直前、どの操作をした？',1,'違う色の札を入れ替えたら外れた。順番が鍵だ。'],
   ['青く見えたのに白いって？　同じ札の、光が外れたところを確かめたの？',1,'光の外に出た部分だけが白い。札そのものの色は変わらない。']
  ],[
   ['机のファイルは別の月のものかも。付箋を全部外しても残る、今月の一冊の目印は？',0,'背にある三日月の傷が見本と一致する。今月のファイルだ。'],
   ['目印が動いたとしても、休憩室と合奏練習のどこがぶつかるんだい？',2,'同じ日時と同じ部屋。二つの申請が重なってる。'],
   ['机の糸が赤いのはわかったよ。でも、赤が何を意味するか、どこに書いてある？',0,'棚の札が、赤い糸は練習用、白い糸は原本だと示している。']
  ],[
   ['放送の番号を見ても、名前までは出てこないよ。番号と名前が並んだ記録は？',2,'当番表の０３はフィオナ。この絵も三年前からあった。'],
   ['同じ時刻にほかの放送があったかも。音の合図とお昼の番組を結ぶ印がある？',2,'時刻も、二つの鈴の合図も、試聴会の案内と一致する。'],
   ['箱を開けてないなら、手紙と同じ言葉がほかのどこに残ってたの？',1,'読み取り窓に残った写真の裏に、同じ二行がある。']
  ],[
   ['同じ白い紙ならほかにもあるよね。端の形までぴったり重なるの？',2,'切り残しのぎざぎざが、紙の浮いた角と合っている。'],
   ['点灯しただけなら、紙が照らされたのかも。見る人が動いたとき、白い面はどうなった？',0,'見る位置を変えると四角がずれる。固定された紙じゃない。'],
   ['すき間はあったよ。でも、直そうとした子の名前と目的が両方残ってるの？',2,'補修用のりの貸出欄に、ミシェルの名前と台紙の角を直す目的が残っていた。']
  ],[
   ['初めからあったのなら、小窓から見ていた二人に気づかれずに置ける場所はどこ？',0,'カーテンの裏に、車輪の間隔とぴったり合う跡が四つある。'],
   ['左右逆の傷なら、先につけられるわ。二脚目に手を加えた瞬間、三脚目にも変化があった？',1,'一脚を覆ったら二脚が青くなった。しかも傷の向きが逆だ。'],
   ['譜面台の上に木の板を置いたのかも。背もたれの材質がわかる部分はある？',1,'三脚目の下にはスタンド、背には厚紙の縁が見えている。']
  ]
 ];
 function storyTrial(c,v,episode,question){
  const [line,after]=observations[c][v],data=episode.variants[v];
  return {cards:[[data.say[0],data.detail],[line,after],[personal[c],question.voices[0][1]]],
   disputed:0,proof:data.proof,facts:data.facts,retort:question.variants[v][4],counter:counters[c-5]?.[v],pin:points.route(c,v),requires:c>=3};
 }
 const create=order=>({order,index:0,pressed:[],reading:false,phase:'testimony',trust:3,misses:0});
 function judge(state,trial,id){
  if(!Number.isInteger(id)||!trial.facts[id])return 'invalid';
  if(state.phase==='counter')return trial.counter&&id===trial.counter[1]?'answer':'wrong';
  if(state.phase!=='testimony')return 'invalid';
  const card=state.order[state.index];
  if(trial.requires&&!state.pressed.includes(card))return 'press';
  return card!==trial.disputed?'statement':id===trial.proof?'strike':'wrong';
 }
 const special=()=>view==='practice'?Practice:view==='love'?Love:view==='rain'?Rain:view==='chamber'?Chamber:null;
 const game=()=>special()?.record()??g;
 function setting(){
  if(special())return special().trial();
  const t=storyTrial(g.c,g.v,current(),fieldCases[g.c]);
  return {...t,task:Inquiry.puzzle(g.c,g.v),name:cast[anchor()],theme:'第'+(g.c+1)+'話　'+ep[g.c],art:[1+Math.floor(g.c/2),g.c%2]};
 }
 function refresh(){
  if(special())special().update();else commit();
 }
 function art(n,cl){
  return `<div class="challenger ${cl}"><i class="newPose" style="background-image:url(assets/rebuttal.webp);background-position:${n%2*100}% ${n<2?0:100}%"></i></div>`;
 }
 function show(){
  const r=game(),t=setting(),s=r.cross??=create(deal(3));
  if(t.task&&['reasoning','linked'].includes(s.phase))return together(s,t);
  const id=s.order[s.index],phase=s.phase,hit=phase==='strike'||phase==='answer',counter=phase==='counter',talk=!counter&&!hit;
  const words=hit?(phase==='strike'?t.retort:t.counter[2]):counter?t.counter[0]:t.cards[id][+s.reading];
  const tag=hit?'反証成立':counter?'反論':s.reading?'追加証言':'証言 '+(s.index+1)+' / 3';
  const mode=hit?'impactTurn':counter?'counterPose':s.reading?'second':'';
  const player=hit?art(r.lead,'heroic'):expression(0,1-r.lead,counter?1:0,'heroic');
  const other=t.art?expression(t.art[0],t.art[1],hit||s.reading?1:0,'accused'):art(hit||s.reading?3:2,'accused');
  const heart=talk&&view==='love'&&r.round<2;
  const tabs=s.order.map((n,i)=>`<button data-act="xLine:${i}" class="lineTab ${s.index===i?'chosen':''}" aria-pressed="${s.index===i}" aria-label="証言 ${i+1}${s.pressed.includes(n)?' 確認済み':''}">${i+1}${heart&&n===0?r.hearts.includes(r.round)?' ♥':' ♡':s.pressed.includes(n)?' ✓':''}</button>`).join('');
  const top=special()?special().header('証言対決'):header('証言対決');
  const shown=phase==='answer'&&t.pin&&points.selected(s,t,t.counter[1]);
  const retort=t.pin?['それじゃ足りないよ！','根拠を示せるかい？','でも、待って……！','本当にそうかな？','まだ納得できないわ！'][g.c-5]:'まだ、説明がつかない！';
  const exclaim=hit?(phase==='answer'?(shown?(r.lead?'ここが決め手よ！':'ここが決め手だ！'):'話がつながった！'):'そこが矛盾だ！'):counter?retort:'待って、その話……！';
  const aide=shown?'決め手　「'+shown[0]+'」':hit?'提示　'+t.facts[phase==='strike'?t.proof:t.counter[1]][0]:counter?t.pin?'別の証拠を選び、根拠になる言葉に印をつけよう':'別の証拠で反論をくつがえそう':view==='practice'?s.reading?'証拠を示す → 資料を選んで比べよう':'気になる証言を選び、揺さぶってみよう':!special()&&g.c===0&&!s.misses?'左右で証言を選び、食い違う証拠を示そう':t.requires?'気になる証言を揺さぶり、証拠を示そう':'証拠と食い違う証言を選ぼう';
  const controls=hit?gold('xNext',phase==='strike'&&t.counter?'相手の反論を聞く':phase==='answer'&&t.task?'相棒と推理する':'返事を聞く','play'):counter?gold('xEvidence','反論に証拠を示す','lens'):`${bt('xPress',s.reading?'元の証言':s.pressed.includes(id)?'追加証言':'揺さぶる','book')}${gold('xEvidence','証拠を示す','lens')}${special()?bt('xAdvice','相談する','heart'):Heart.available(g)?bt('empathy','気持ちを聞く','heart'):''}`;
  const arrow=(n,to,label)=>talk?`<button data-act="xLine:${to}" class="quoteArrow" aria-label="${label}">${n}</button>`:'';
  draw(special()?still('hall0',0):pics[g.c],top+`<section class="debate hearingDesk ${mode}">
   <div class="courtRibbon"><b>${t.theme}</b><div class="confidence" aria-label="説得力 ${s.trust} / 3">説得力　${'◆'.repeat(s.trust)}<span>${'◇'.repeat(3-s.trust)}</span></div></div>
   <div class="showFaces ${r.lead?'swap':''}">${player}${other}<div class="divide"></div>
   <div class="opNames"><span>${cast[r.lead]}</span><span>${t.name}</span></div>
   ${hit||counter||s.reading?`<strong class="shout${t.pin&& (counter||hit)?' xpBurst':''}">${exclaim}</strong>`:''}</div>
   <div class="courtQuote">${arrow('‹',(s.index+2)%3,'前の証言')}<div aria-live="polite"><div class="whoLine"><b>${hit?cast[r.lead]:t.name}</b><small>${tag}</small>${talk?`<div class="numbered">${tabs}</div>`:''}</div><p>${words}</p></div>${arrow('›',(s.index+1)%3,'次の証言')}</div>
   <div class="courtTip">${aide}</div>
   <div class="actions">${controls}</div>
   <div class="minor">${heart&&id===0&&s.pressed.includes(id)?chip('loveWhisper','内緒の証言','heart'):''}${talk&&!special()?chip('investigate','現場へ戻る')+(g.c<3&&!g.heard?chip('reason','今の情報で推理へ'):''):''}${!special()&&g.heard&&!Heart.needsProof(g)&&!hit?chip('hrRest','確かめるのをやめる'):''}${!hit?chip('xNotes','証言記録','book'):''}</div>
  </section>`,'dusk stand');
 }
 function register(state,t){
  const rows=state.order.map((id,i)=>{
   const read=state.pressed.includes(id);
   const body=`<span><b>証言 ${i+1}　${read?'聞き込み済み':'未確認'}</b>${t.cards[id][0]}${read?`<div class="amended">追記　${t.cards[id][1]}</div>`:''}</span>`;
   return state.phase==='testimony'?bt('xReturn:'+i,body+'<small>この証言へ ›</small>','','item xRecord'):`<div class="item">${body}</div>`;
  }).join('');
  modal(t.name+'の証言記録',`<div class="list">${rows}</div><p class="dim">証言を揺さぶると記録が増えます。質問や読み比べで説得力は減りません。</p><div class="actions">${gold('close','戻る')}</div>`);
 }
 const pairKey=s=>s.phase==='counter'?'counter':String(s.order[s.index]);
 const rejected=(s,k)=>s.rejected?.[pairKey(s)]?.includes(k);
 function rememberMiss(s,k){
  const row=((s.rejected??={})[pairKey(s)]??=[]);
  if(row.includes(k))return false;
  row.push(k);
  s.misses++;
  if(--s.trust===0){s.trust=3;return true}
  return false;
 }
 function exhibit(focus){
  const r=game(),s=r.cross,t=setting(),n=s.order[s.index],counter=s.phase==='counter';
  if(!counter&&s.phase!=='testimony')return;
  const i=s.exhibit,record=t.facts[i],pressed=s.pressed.includes(n),marking=counter&&t.pin;
  const nav=counter?`<span class="xFirst">反証済み　${t.facts[t.proof][0]}</span>`:
   `<div class="xStatements">${s.order.map((id,j)=>`<button data-act="xSwitch:${j}" aria-pressed="${j===s.index}">証言 ${j+1}${s.pressed.includes(id)?' ✓':''}</button>`).join('')}</div>`;
  const tabs=t.facts.map(([name],k)=>`<button data-act="xLook:${k}" aria-pressed="${i===k}" ${rejected(s,k)?'class="xFailed"':''}>${name}${rejected(s,k)?'<small> ×</small>':marking&&k===t.proof?'<small> 済</small>':''}</button>`).join('');
  const text=counter?t.counter[0]:t.cards[n][0];
  const again=rejected(s,i);
  const explain=counter?t.retort:pressed?t.cards[n][1]:null;
  const canPress=!counter&&!pressed;
  const present=gold('xShow:'+(i??-1),marking?'この箇所を提示':'この証拠を提示','lens',!record||again||canPress&&t.requires||marking&&!points.ready(s,t));
  const advice=marking?points.advice(s,t,again):again?'この組み合わせは反証にならなかったよ。':canPress&&t.requires?'提示する前に、この発言を揺さぶろう。':record?'この二つは同時に成り立つ？':'資料を選んで内容を読もう。';
  const missed=marking&&points.selected(s,t)&&!points.ready(s,t);
  modal(marking?'反論の検証':'証拠の照合',`<div class="xDesk${marking?' xpDesk':''}">
   <div class="xSpread">
    <section class="xPage"><h3>${icon('book')}${t.name}の${counter?'反論':'証言'}</h3>
     ${nav}<div class="xWords" aria-live="polite"><p>${text}</p>${explain?`<div class="xExtra"><b>${counter?'ここまでの推理':'追加証言'}</b>${explain}</div>`:''}</div>
     ${canPress?bt('xBoardPress','この証言を揺さぶる','book','xPressHere'):''}
    </section>
    <section class="xPage"><h3>${icon('lens')}証拠品 <small>${t.facts.length} 件</small></h3>
     <div class="xFacts">${tabs}</div><div class="xWords" aria-live="polite">${record?`<b>${record[0]}</b>${view==='practice'&&i===2?'<div class="xScene xDelivery" role="img" aria-label="舞い上がった赤い封筒とベンチのベル"></div>':''}<p>${marking&&!again?points.text(s,t,i):record[1]}</p>`:`<div class="xWait">${icon('lens')}証拠を選ぶと、ここに記録が開きます。${counter?'':'証拠を開いたまま証言を切り替えられます。'}</div>`}</div>
    </section>
   </div><div class="xHelp${missed?' xpHelp':''}" role="status">${missed?Players.expression(1-r.lead,'',2)+'<span><b>'+cast[1-r.lead]+'　</b>'+advice+'</span>':advice}</div>
   <div class="actions">${bt('close','戻る')}${present}</div></div>`);
  if(focus){
   const button=pop.querySelector(`[data-act="${focus}"]`);
   button?.focus({preventScroll:true});
   if(focus.startsWith('xLook:')||focus.startsWith('xMark:')){
    const spread=pop.querySelector('.xSpread');
    spread.scrollTop=spread.scrollHeight;
    button?.scrollIntoView({block:'nearest'});
   }
  }
 }
 function feedback(s,t,i,result){
  if(result==='statement')return '今の発言と「'+t.facts[i][0]+'」は、両方とも本当でいいんだ。証拠を残して、ほかの言葉と比べよう。';
  if(s.phase==='counter'&&t.pin&&i!==t.proof)return t.pin.reply;
  if(s.phase==='counter')return i===t.proof?'それは最初の指摘に使ったよ。'+t.retort+'　この先を、もう一つの記録で確かめよう。':'その記録だけでは、今の反論はくつがえせないよ。もう一度、相手の質問を読んでみよう。';
  return special()?'「'+t.facts[i][0]+'」だけでは、今の言葉を否定できないよ。'+t.hint:Inquiry.cue(g.c,g.v,t.proof,i);
 }
 function respond(i){
  const r=game(),s=r.cross,t=setting(),result=judge(s,t,i);
  if(result==='invalid'||rejected(s,i))return;
  if(result==='press'){
   modal('証言をもう少し聞こう',`<p class="leadline">この発言はまだ揺さぶっていないよ。見たことを本人に聞いてから検証しよう。</p><div class="actions">${bt('close','戻る')}${gold('xBoardPress','揺さぶる')}</div>`);return;
  }
  if(s.phase==='counter'&&t.pin){
   const decision=points.check(s,t,i);
   if(decision==='retry'){
    save();orchestra.cue('paper');exhibit('xMark:'+s.mark.k);return;
   }
   if(decision!=='answer'&&decision!=='other')return;
  }
  if(result==='strike'||result==='answer'){
   s.phase=result;s.reading=false;s.exhibit=null;
   orchestra.cue('clash');refresh();return;
  }
  const support=rememberMiss(s,i);
  const partner=1-r.lead,counter=s.phase==='counter';
  const hint=counter?t.counter[0]:special()?t.hint:Inquiry.cue(g.c,g.v);
  const words=feedback(s,t,i,result);
  orchestra.cue('alert');refresh();
  modal(support?'相棒と作戦会議':'その指摘には反対！',`
   <div class="xReceipt">${counter?'反論':'証言 '+(s.index+1)}　×　${t.facts[i][0]}</div>
   <div class="item">${Players.expression(partner,'',support?0:2)}<span><b>${cast[partner]}</b>${words}</span></div>
   ${support?`<p class="leadline">${hint}</p><p class="dim">相談して説得力が戻った。集めた証拠や記録も残っているよ。</p>`:`<p class="dim">説得力　${'◆'.repeat(s.trust)}${'◇'.repeat(3-s.trust)}　試した組み合わせには × がつきます。</p>`}
   <div class="actions">${bt('close','対決に戻る')}${gold('xEvidence','比べ直す','lens')}</div>`);
 }
 function press(s,t){
  const id=s.order[s.index];
  s.reading=!s.reading;
  if(!s.pressed.includes(id))s.pressed.push(id);
  if(id===t.disputed&&!special())g.detail=true;
  orchestra.cue(s.reading?'press':'paper');refresh();
 }
 function together(s,t){
  const task=t.task,done=s.phase==='linked',partner=1-game().lead;
  const last=done?0:s.ruledOut.at(-1),reply=task.options[last]?.[1];
  const quote=reply||['ねえ、セレナ。この二つをつなぐなら、どう考える？','ソル、ちょっと待って。この二つから、もう一歩進めそう。'][partner];
  const picks=s.sequence.map((id,k)=>{
   const out=s.ruledOut.includes(id);
   return bt('xThink:'+id,`<b>${out?'×':'ABC'[k]}</b><span>${task.options[id][0]}</span>`,'','xChoice',out);
  }).join('');
  const facts=[t.proof,t.counter[1]].map((n,k)=>`<div class="xNote"><b>${icon(k?'book':'lens')}${t.facts[n][0]}</b><p>${k&&t.pin?points.text(s,t,n,true):t.facts[n][1]}</p></div>`).join('');
  draw(special()?'room':pics[g.c],(special()?special().header('ふたりの推理'):header('ふたりの推理'))+`<section class="xLink ${done?'xSolved':''}">
   <div class="courtRibbon"><b>${t.theme}</b><span>${done?'推理成立':'最後の一手'}</span></div>
   <div class="xStage">
    <div class="xTeam"><div class="xScene" role="img" aria-label="${done?'ハイタッチを交わすソルとセレナ':'二枚の証拠を並べて考えるソルとセレナ'}"></div>
     <div class="xDialogue" role="status">${Players.expression(partner,'',done?3:last==null?2:1)}<div><b>${cast[partner]}</b><p>${quote}</p></div></div>
    </div>
    <div class="xQuestion"><h2>${task.question}</h2>
     ${done?`<div class="xSealed">${icon('paw')} 二人の結論</div><p>${task.options[0][0]}</p><div class="actions">${gold('xNext',t.name+'の返事を聞く','heart')}</div>`:`<div class="xPicks">${picks}</div>`}
    </div>
   </div>
   <div class="xPair">${facts}</div>
  </section>`,'dusk stand');
 }
 function act(a,i){
  if(!a.startsWith('x'))return false;
  if(!(special()?special().record()?.phase==='trial':view==='play'&&g?.stage==='battle')||pop.open&&a==='xLine')return true;
  const r=game(),s=r.cross,t=setting();
  if(!s)return true;
  switch(a){
   case 'xLine':case 'xReturn':case 'xSwitch':
    if(s.phase==='testimony'&&s.order[i]!=null){
     s.index=i;s.reading=false;orchestra.cue('paper');refresh();
     if(a==='xSwitch')exhibit('xSwitch:'+i);
    }
    break;
   case 'xPress':case 'xBoardPress':
    if(s.phase!=='testimony')break;
    press(s,t);
    if(a==='xBoardPress')exhibit('xSwitch:'+s.index);
    break;
   case 'xEvidence':exhibit();break;
   case 'xLook':
    if(t.facts[i]){
     s.exhibit=i;
     if(!special())save();
     exhibit('xLook:'+i);
    }
    break;
   case 'xMark':
    if(t.pin&&points.pick(s,t,i)){save();exhibit('xMark:'+i)}
    break;
   case 'xShow':respond(i);break;
   case 'xNotes':register(s,t);break;
   case 'xAdvice':modal('相棒のひとこと',`<div class="item">${Players.expression(1-r.lead,'',2)}<span><b>${cast[1-r.lead]}</b>${t.hint}</span></div><div class="actions">${gold('close','戻る')}</div>`);break;
   case 'xThink':
    if(t.task&&Inquiry.choose(s,t.task,i)){
     orchestra.cue(i?'paper':'join');refresh();
    }
    break;
   case 'xNext':
    if(s.phase==='strike'&&t.counter){s.phase='counter';orchestra.cue('shock');refresh();break}
    if(s.phase==='answer'&&t.task){
     Object.assign(s,{phase:'reasoning',sequence:deal(3),ruledOut:[]});
     orchestra.cue('paper');refresh();break;
    }
    if(!['strike','answer','linked'].includes(s.phase))break;
    if(special())special().won();else{orchestra.cue('warm');commit({...Heart.keep(g),heard:true,verify:false,method:'proof',pressed:false,objection:false})}
    break;
  }
  return true;
 }
 if(typeof document!=='undefined')document.addEventListener('keydown',e=>{
  const comparing=pop.open&&pop.querySelector('.xDesk');
  if(pop.open&&!comparing||Family.visible()||e.ctrlKey||e.metaKey||e.altKey||!document.querySelector('.hearingDesk'))return;
  const s=game().cross;
  if(!s||s.phase!=='testimony'||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();act(comparing?'xSwitch':'xLine',(s.index+(e.key==='ArrowLeft'?2:1))%3);
 });
 return {create,storyTrial,judge,show,act,rememberMiss,rejected};
})();
if(typeof module!=='undefined')module.exports=Cross;
