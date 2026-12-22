"use strict";
const ClubPost=(()=>{
// Each row holds a title, two openings, the request, and two [invitation, reunion] pairs.
// No text depends on the identity of a culprit or on a truth the player may have missed.
const letters=[
 [
  "扉をたたくリズム",
  "言いたいことがあったのに、あの日は声が出なかった。昨日も部室まで来て、ノックの練習だけして帰ったの。",
  "音を調べてほしいって頼まれるの、うれしかった。それでね、用事がない日にも、みんなのところへ行きたくなったの。",
  "今度は扉の向こうで、私の音を待っててくれる？",
  ["三回たたいて。二回で返すよ。","トン、トン、トン。……あ、二回返ってきた！　ふふっ、扉をはさんで合奏しちゃった。"],
  ["廊下で待つよ。一緒に入ろう。","角を曲がったら、もう二人がいた。ねえ、帰りもここまで一緒に歩こうね。"]
 ],
 [
  "返却日のない本",
  "あの時のこと、何度も日記に書き直したの。私が何も言えなくなったところで、いつもページが終わっちゃう。",
  "本を届けた帰り、扉の奥で笑い声がして。もう一冊届ける本がないか、鞄をひっくり返しちゃった。",
  "私もみんなと、あの部屋で日記の続きを書きたいな。",
  ["最初の行、一緒に書いてもいい？","「放課後、扉が開いた」……ここからは私が書くね。あ、今日の分、一枚じゃ足りないかも。"],
  ["本棚に日記の場所を空けておくね。","私の背丈にぴったりの段だ。これ、貸し出しはしないよ。代わりに毎日、私が読みに来るの。"]
 ],
 [
  "消さなかった一行",
  "あの日のノートには、二人の推理に引いた大きなバツがあるわ。その下に、私もひとつ書き忘れていたの。「なぜ、そう思ったの？」って。",
  "別々の場所で考えて、最後に答え合わせ。悪くないけれど、私が知りたいのは、二人が迷ってペンを止める瞬間なの。",
  "次の仮説から、私も同じ机で考えていいかしら。",
  ["反対意見、いちばんに聞かせて。","最初の異議よ。三人でこの机は狭いわ。……ふふ、隣の机もくっつけましょう。"],
  ["ノートの余白に質問を書き合おう。","最初の質問は「好きなお菓子は？」。意外？　お茶の時間に必要な調査よ。"]
 ],
 [
  "写っていない一人",
  "あの日、カメラを構えてごまかした。レンズをのぞいてる間は、目を合わせずに済むからさ。今度は、ちゃんと顔を見て話すよ。",
  "部室に写真を届けに行くたび、ちょっとだけ思うんだ。ここの集合写真、撮る側もいいけど、写る側にもなりたいなって。",
  "次の一枚、もう一人入る隙間はある？",
  ["真ん中を空けたよ。タイマーで撮ろう。","待って、十秒ってこんなに短いの！？　……ははっ、転びそうなとこを二人が支えてる。これ、焼き増しね。"],
  ["カメラは置いて、お茶にしよう。","ああ、今の笑顔、撮りたかったな。……でも今日はいいや。目の前で見てたんだし。"]
 ],
 [
  "二人ぶんの靴音",
  "リオが「兄ちゃん、本当は戻りたかったんだろ」って。言い返せなかった。あの時、廊下を走って逃げたの、俺の方だ。",
  "俺が調べに行くたび、リオが帰りを待ってた。「今日はどんな謎だった？」って。今度は二人で最初から聞きたいんだ。",
  "俺とリオ、二人で部室に行ってもいいか？",
  ["二人で来て。今度は歩いて帰ろう。","兄ちゃん、ほんとに歩いてきたんだよ。扉の前だけは、俺の方が我慢できなくて走っちゃった！"],
  ["二人の机、並べるのを手伝って。","兄ちゃんとせーので運んだら、俺たちの机だけぴったりくっついた。真ん中に地図、広げてみる？"]
 ],
 [
  "工具箱の半分",
  "あのあと、道具を片付けながらアルカと話した。僕は機械の話ばっかりして、二人がどう思ったか、聞きもしなかったね。",
  "調べ物が終わると、僕の工具箱も出番がおしまい。でもアルカが言うんだ。「みんなの机、ひとつ傾いてたよ」って。",
  "アルカと一緒に、部室で道具を広げてもいいかな。",
  ["じゃあ、机の点検からお願い！","レン、ねじはこっち！　……直ったよ。あれ、この机、私たちの名前が貼ってある！"],
  ["二人の工具箱に、棚を一段どうぞ。","隣に置いたレンの箱と合わせたら、取っ手が猫の耳に見えるね。私、目とひげのシールを作ってくる！"]
 ],
 [
  "議題にできなかったこと",
  "あの時、議事録に「意見が分かれた」とだけ書いた。ほんとは、あのまま帰ってしまうのが寂しかった。どこにも書けなかったけど。",
  "生徒会の資料を返しに来る二人、いつも帰りに寄り道するよね。窓から見てる僕に手を振ってくれるの、うれしかった。",
  "今日は書類を持ってない。ただ、みんなの部室に行きたいんだ。",
  ["迎えに行くから、手を振ってね。","窓の下で二人が手を振ってたら、気づいた人が全員振り返しちゃってさ。僕、走って降りたよ。"],
  ["最初の議題は、今日のおやつだよ。","全会一致で、半分こ。……書かなくても忘れない議題って、あるんだね。"]
 ],
 [
  "ひとつ空けたベンチ",
  "あの日の帰り、ひとりでベンチに座ったの。隣を空けてたのに、誰かが来るたびに、つい鞄を置いちゃった。",
  "相談を聞き終えて、みんなが部室に帰るとね、ベンチが急に広くなるの。たまには、わたしからお話ししてみたいな。",
  "今日は鞄を膝にのせて待ってる。そこから一緒に部室に行ける？",
  ["隣に座って、風がやむまで待つよ。","風がやんだら、二人の耳に同じ葉っぱがついてたの。ふふっ。わたし、笑ってからなら、ちゃんと話せた。"],
  ["帰り道も、三人で寄り道しよう。","部室からベンチまで、ほんの少しだね。もっと歩きたいから、明日は遠い方の階段を使わない？"]
 ],
 [
  "扉の前で足踏み",
  "あの時「もういい！」って言いそうで、ぎゅっと口をつぐんだの。ほんとは、もっと話したかった。今ならちゃんと言えるよ。",
  "廊下で面白いことを見つけて、部室まで走って、話して、戻って。今日、戻るのがもったいなくなっちゃった！",
  "今度は私もそっちの席で、謎が飛び込んでくるのを待っていい？",
  ["扉は開けておくよ。席まで競争！","一番乗り！　……あれ？　机に私の名札。うわあ、二人とも、いつの間に先回りしたの！？"],
  ["席の目印に肉球を描いておくね。","見つけた！　小さい肉球が二つ。じゃあね、二人の隣に私のも押して、これで三つ！"]
 ],
 [
  "三杯目のお茶",
  "帰り際、言いそびれたことがあるの。あの日、二人と違う答えを出したことより、そこで話が終わってしまう方が怖かった。",
  "向かいの席で別々に考えるの、楽しかったわ。けれど次の勝負を待っていたら、ただ一緒にいたい日が過ぎてしまう。",
  "勝負のない日にも、あの部屋でお茶をいれていいかしら。",
  ["お茶が冷めるまで、続きを話そう。","結局、三回もいれ直したわ。……あのね、明日の分の茶葉も、もう棚に入ってるの。"],
  ["今日は隣に座って、一緒に飲もう。","二人の隣だと、窓に夕日が映るのね。向かいにいたら、ずっと気づかなかったわ。"]
 ]
];
const greetings=[
 ['あの日は話すのを待てなくて、ごめんね。','音楽室からここまで、いつでも遊びに来て。'],
 ['途切れたところから、聞き直してもいい？','今度は手ぶらで来てね。'],
 ['どう考えたか、今度は最後まで話そう。','ペンが止まったら、隣を見てもいい？'],
 ['こっちからも、目を見て謝りたいな。','次はみんなで一緒に写ろうね。'],
 ['あの日、追いかければよかった。','今度はリオも最初から一緒だね。'],
 ['言いそびれたこと、いっぱいあるよ。','傾いた机、気づいてくれたんだね。'],
 ['議事録にない気持ちを教えてくれて、ありがとう。','今日は一緒に寄り道する日だよ。'],
 ['あの日の分も、ゆっくり聞かせてね。','今日はフィオナの話が聞きたいな。'],
 ['もう一度話せてうれしいよ。','もう廊下を往復しなくていいよ。'],
 ['あの日で終わりにしたくなかった。','勝負のない日も、会いたいよ。']
];
function state(record,r,team){
 if(!r||!letters[r.c]||!['GOOD','BAD'].includes(r.end))return '';
 if(record.members.includes(team[0]))return 'filed';
 if(record.stage==='final'||record.results.length>r.c+1)return 'ready';
 return 'later';
}
function content(r){
 const [title,apart,friend,ask,...choices]=letters[r.c];
 return {title,greeting:greetings[r.c][r.end==='GOOD'?1:0],opening:r.end==='GOOD'?friend:apart,ask,choices,
  answer:r.reply===0||r.reply===1?choices[r.reply]:null};
}
function accept(record,c,team,index){
 const row=record.results.find(r=>r.c===c);
 if((index!==0&&index!==1)||!['hub','final'].includes(record.stage)||record.walk||record.under||state(record,row,team)!=='ready')return null;
 const members=[...new Set([...record.members,...team])];
 return {members,friends:record.friends.filter(n=>!members.includes(n)),
  results:record.results.map(r=>r===row?{...r,reply:index}:r)};
}
function inbox(){
 const ready=[],filed=[];
 for(const r of g.results){
  const kind=state(g,r,castFor(r.c));
  if(kind==='ready')ready.push(r);
  if(kind==='filed')filed.push(r);
 }
 return {ready,filed};
}
function entry(){
 const {ready,filed}=inbox();
 return ready.length?chip('letters','届いた手紙　'+ready.length+'通','heart'):
  filed.length?chip('letters','手紙を読み返す','book'):'';
}
function profile(r){
 if(!r||state(g,r,castFor(r.c))!=='filed')return '';
 return chip('recover:'+r.c,'入部の手紙','heart');
}
const status=r=>r.end==='GOOD'?'協力者':'すれ違い';
function showList(){
 if(g.walk||g.under)return;
 const {ready,filed}=inbox();
 const group=(list,title)=>list.length?`<h3>${title}　${list.length}通</h3><div class="pnList">${list.map(r=>{
  const c=r.c;
  return bt('recover:'+c,face(castFor(c)[0])+`<span><b>${invitees(c)}</b><small>第${c+1}話　${content(r).title}</small></span>`,'','pnEntry');
 }).join('')}</div>`:'';
 modal('部室の手紙',`<section class="pnInbox">${group(ready,'返事を待つ手紙')}${group(filed,'入部の思い出')}</section>
  <div class="actions">${gold('close','部室へ戻る','home')}</div>`);
}
function letter(r){
 const {title,opening,ask}=content(r),c=r.c;
 const cell=r.end==='GOOD'&&[0,1,2].includes(r.v)?r.v+1:0;
 return `<div class="pnHead"><div class="pnPrint">${frame('chapter'+(c+1),cell)}</div>
  <div><small>第${c+1}話　${ep[c]}</small><h3>${title}</h3><div class="pnSender">${face(castFor(c)[0])}${cast[castFor(c)[0]]}より</div></div></div>
  <p class="pnLines">${opening}<br>${ask}</p>`;
}
function draft(r){
 const {choices,greeting}=content(r);
 return `<div class="pnPen">${Players.expression(g.lead,'',r.end==='BAD'?2:0)}<div><b>${cast[g.lead]}の返事を選ぼう</b><span>${greeting}</span></div></div>
  <div class="pnOptions">${choices.map(([text],i)=>`<button type="button" data-act="postPick:${i}" aria-pressed="${i===0}">${text}</button>`).join('')}</div>
  <p class="pnInfo">${status(r)}から部員へ　／　${invitees(r.c)}を誘います</p>
  <div class="actions">${bt('close','あとで返事する')}${gold('join:'+r.c,'この返事で誘う','heart')}</div>`;
}
function reunion(r){
 const {answer,greeting}=content(r),team=castFor(r.c),id=team.at(-1);
 return `<div class="pnSeal">${icon('paw')} ${invitees(r.c)}が入部しました</div>
  ${answer?`<div class="pnVoice">${Players.expression(g.lead,'',3)}<div><b>${cast[g.lead]}の返事</b>${greeting}${answer[0]}</div></div>
  <div class="pnVoice">${face(id)}<div><b>${cast[id]}　／　部室で</b>${answer[1]}</div></div>`:''}
  <p class="pnInfo">得意なこと　${team.map(n=>skills[n]).join('・')}</p>
  <div class="actions">${g.walk?'':chip('letters','手紙の一覧','book')}${gold('close',g.walk?'マップへ':'部室へ戻る',g.walk?'map':'home')}</div>`;
}
function show(c){
 const r=g.results.find(row=>row.c===c);
 if(!r)return;
 const kind=state(g,r,castFor(c));
 if(kind!=='filed'&&(kind!=='ready'||g.walk||g.under))return;
 const filed=kind==='filed';
 modal(filed?'入部の思い出':'届いた手紙',`<section class="pnMail" data-post="${c}">${letter(r)}
  ${filed?reunion(r):draft(r)}${filed?'':`<div class="pnReturn">${chip('letters','手紙の一覧','book')}</div>`}</section>`);
}
function pick(i){
 if(i!==0&&i!==1)return;
 pop.querySelectorAll('.pnOptions button').forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
}
function join(c){
 const chosen=pop.querySelector('.pnMail .pnOptions [aria-pressed=true]');
 if(!chosen||Number(chosen.closest('.pnMail').dataset.post)!==c)return;
 const change=accept(g,c,castFor(c),Number(chosen.dataset.act.split(':')[1]));
 if(!change)return;
 commit(change);
 orchestra.cue('join');
 if(saveError)return;
 show(c);
 const stamp=pop.querySelector('.pnSeal');
 if(stamp&&pop.scrollHeight>pop.clientHeight)stamp.scrollIntoView({block:'start',behavior:'instant'});
}
return {letters,content,state,accept,entry,profile,showList,show,pick,join};
})();
if(typeof module!=='undefined')module.exports=ClubPost;
