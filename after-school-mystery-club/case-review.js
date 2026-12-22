"use strict";
const CaseReview=(()=>{
// Each pair asks for a recorded exhibit. Cross-check the person against a
// witness and the mechanism against a second exhibit. Never infer the case
// from the player's guess.
const threads=[
 [
  [[1,1,'曲を送るとき、誰の部員証を使ったか分かる記録は？','カードの持ち主と、実際に手を伸ばした子。二つの記録で重なるかな。'],
   [2,0,'演奏以外の音まで、二日分を重ねて比べたのは？','鉛筆まで同じ瞬間に転がった。しかも鍵盤を押した跡はない。音は、いつのものだろう。']],
  [[1,2,'「公開練習」と入力した人の部員証を調べたい。どれを開く？','鍵盤の前にいた子と、前日に制御盤に触れた子を区別しよう。'],
   [0,1,'音を消しても、午後五時に何が動いたか分かるのは？','椅子は空っぽ。スピーカーも外れていた。それでも白鍵が沈む仕組みを考えよう。']],
  [[1,1,'二日とも五時ちょうど、隣室で何が起きたか調べよう。','操作も予約もゼロ。それでも二日続けて起きるきっかけが、ここにあるよ。'],
   [2,1,'どこで一番大きく聞こえたか、比べたものは？','通気口の向こうで、電源が戻った瞬間に鳴る音を想像してみて。']]
 ],
 [
  [[1,1,'机に残った包みを開いて、署名を確かめるには？','署名の主と、机に置くところを見られた子が一致するか確かめよう。'],
   [2,0,'読書灯を傾けた瞬間、文字が行った先を見よう。','机にまで字が移るなら、便箋を裏返すより光の通り道をたどりたいね。']],
  [[0,2,'便箋と同じ詩を、どの本で誰が読んだか追えるのは？','本を借りた子と、封筒に何かを滑り込ませた子。二つの行動をつないでみよう。'],
   [1,2,'二つの角のうち、白い字があるのはどっちだろう？','上だけ抜き取ったら、下には何が残るかな。空袋の中身とも比べよう。']],
  [[1,1,'赤いしおりの写真と、持ち主を呼ぶ一行が一緒に残るのは？','封を押さえた子まで、差出人に数えてしまっていないかな。'],
   [2,1,'灯りを消したまま、カップを近づけて試した結果は？','写真は封筒の中。文字を出したり消したりしたのは、明るさ以外の何だろう。']]
 ],
 [
  [[2,1,'今日、手鏡を借りられたのが一人だけだと分かるのは？','借りた時点で決めつけず、姿見の右で何をしたか、見た子の話と合わせよう。'],
   [1,0,'一部分を隠すと、二人目だけが消えた記録は？','正面からは死角になる場所に、もう一つの視線を通してみよう。']],
  [[2,2,'舞台袖の持ち手についた名札を確かめよう。','手伝った子もいた。マントが現れた瞬間、誰の手が動いたのかな。'],
   [0,2,'引っ張ったとき、青い布がどこへ出るか分かるのは？','舞台袖と青い布を、目でたどってみて。鏡に細工をしなくても動くものがあるよ。']],
  [[2,1,'「去年の二人」を再生した部員証を調べよう。','白い幕を張ったのは頼まれた人。二人で並びたいと願ったのは誰？'],
   [1,0,'お辞儀の間隔や、近くで見た影の様子が分かるのは？','ぴったり同じお辞儀。幕を片づけたら消える、小さな光の点の正体は？']]
 ],
 [
  [[2,1,'五時の一枚に、撮った人の手元が写り込んだ。どれだろう？','ガラスに映った手首の印と、係を決めたときの話がつながるね。'],
   [0,1,'看板と涙の間に、指が入るか確かめたものは？','表のすき間から裏へ。撮影の瞬間に、もう一本のひもが動くとしたら？']],
  [[1,1,'試運転のあと、白い紙を貼り直した係の番号を探そう。','朝の写真だけで決めず、最後に仕上げをした係を確かめてみよう。'],
   [0,1,'青い輪郭にくっついていたものを水に入れたら？','五時に増えたように見えた涙。消えたほうを探すとどうかな。']],
  [[2,1,'小窓を操作できる係を、役割の指示から確かめよう。','使う権限のある係と、その時間に本当に鍵を持っていた子を照合しよう。'],
   [0,1,'白いほおを遮ったら、涙はどこに移った？','手を離したら、青いしずくはまた元の場所へ。小窓との間を何が通ったのかな。']]
 ],
 [
  [[2,2,'「先発だけが優勝したんじゃない」と署名した役を探そう。','その言葉を書いた代表は、普段から誰の話をしていた？'],
   [1,0,'幕の前後で台の位置と高さを両方確かめられるのは？','台が動かなくても、取っ手だけが見えるようにするには、何を動かせばいい？']],
  [[2,2,'車輪止めの鍵を使える係が分かる書き付けは？','鍵を返した子の動きと、幕が閉じていた時間を重ねよう。'],
   [0,1,'白い布が同じでも、台を見分けられる印は？','白線を横切る二組の跡。来た台と出ていった台を別々に追ってみよう。']],
  [[2,2,'四時に操作盤を使うための鍵を調べるには？','鍵が必要な時間と、進行係が目盛りを見た時間はどう重なる？'],
   [0,2,'外枠と中央の板の位置を見比べられるのは？','四十センチ変わったのはどの部分？　布の上端に目線を合わせてみて。']]
 ],
 [
  [[2,2,'筒を設計した理科係の番号を知りたい。どれを開く？','番号に名前を重ねよう。設計したのと、昨日組み立てたのは同じ人？'],
   [1,0,'色のほかに、小さな星まで見えた記録は？','予告する色だけを用意しても、札につけた星まで同じ場所に現れるかな。']],
  [[2,1,'半年ぶりに書き足された星形の署名はどこにあった？','共同の作品だね。二人のうち、今日ペンを取ったほうを見分けられるかな。'],
   [1,0,'異なる二色を入れ替えた実験の結果は？','そろって進んでいた二つの列。片方だけ順番を変えると、なぜ外れたんだろう。']],
  [[2,1,'実演用の箱に、どの係の名前が書かれていた？','箱の持ち主と、そこから六枚を出した人を分けて確かめよう。'],
   [1,0,'一枚の札の半分だけ、見える色が変わった記録は？','境目の内側と外側で違うものは何？　小窓から十秒遅れるのはそのどっち？']]
 ],
 [
  [[2,1,'ポケットの紙と、ちぎれた繊維が合うものは？','持ち物だけでは決められない。最後に紙の破ける音を聞いた人がいるよ。'],
   [1,0,'今日の承認印が少しだけ見えるのはどの記録？','傷も番号も合うのに、承認印の端しか見えない。手前から順に、何枚ある？']],
  [[2,2,'練習の申込書にも残る、紙の折り方の癖を調べよう。','耳を折る癖と、署名のあとの目撃。時刻を混ぜないように並べてみよう。'],
   [0,1,'四時十二分の時点で、目印があった位置は？','十二番に残る糊の跡と、今の十三番。書類の行き先とは別に追ってみよう。']],
  [[2,1,'ぬれた日誌に「上の棚なら安心」と書いたのは？','行きと帰りで腕の中の青いものは同じかな。袋にも注目してみて。'],
   [0,1,'白い糸と赤い糸の意味を、棚の表示から確かめよう。','中身の古い記入例と、背に残る色。どちらの棚から机へ運ばれたのかな。']]
 ],
 [
  [[2,1,'放送当番の「０３」を名前に置き換えられるのは？','名簿と、四時二十九分の放送卓。番号と実際にいた人を照らし合わせて。'],
   [1,0,'放送直前に、どんな入力が行われたか確かめよう。','鍵も封もそのままでも、同じ二行を知っている人なら何ができるかな。']],
  [[2,2,'二つの鈴のマークと、音源の登録担当を探して。','担当者と、朝の放送室でカメラを向けられた子。二つの鈴が目印だね。'],
   [1,0,'七秒の音声を、何時に用意したか分かる記録は？','手紙が箱に入る前に、もう二行が入っていた。朝と夕方の順番を見て。']],
  [[2,1,'青いベンチの絵と、拾った人の名前が並ぶ控えは？','拾った人と、読み取り窓に置いた人。二つの行動を結んでみよう。'],
   [1,0,'放送卓に裏を向けて残っていたものを調べよう。','相談箱は昨日から開いていない。二行を読める向きで窓に触れていたのは？']]
 ],
 [
  [[2,1,'右上のぎざぎざと、切り抜いた跡を照合できるのは？','材料を持っていたことと、布の下でガラスに触れられたこと。両方そろうかな。'],
   [0,1,'指先で軽く押して、へこみができたのはどこ？','横からは金の線が見える。ガラスの内と外、指が届いたのはどちら側？']],
  [[2,1,'予行練習が始まったとき、何が点いたか分かるのは？','撮影に加わった子は何人かいたね。向きと時刻を決めたのは誰だろう。'],
   [0,1,'見る人が一歩動くと、白い四角の位置はどうなった？','封は切れていないし、表面もなめらか。見る角度に合わせて動く白さって何かな。']],
  [[2,1,'「台紙の角を直す」と貸出欄に書かれたものは？','修理を引き受けた人と、枠の下に手を伸ばした人が重なるかな。'],
   [1,0,'金色の角が少しだけ見えていた場所を探そう。','赤い帯の先をたどってみよう。台紙がずれたら背後の何が見える？']]
 ],
 [
  [[2,1,'青いリボンの切れ端と、書き直した筆跡が残るのは？','宛先と書き手は別の人。廊下でリボンをたぐったのはどちら？'],
   [1,0,'最初の二脚と、床に触れる部分が違うのは？','床の筋の出発点に、丸い跡が四つ。椅子の足元をそこに重ねてみよう。']],
  [[2,2,'オレンジのテープが残る、見学会の台本を開こう。','台本の持ち主と、鈴が鳴った瞬間に衝立を動かした人は同じかな。'],
   [1,0,'青い布を一枚だけかけると、どこまで青くなった？','三日月の傷は左右が逆。それでも色が同時に変わる見え方を探そう。']],
  [[2,2,'部室へ運んだ譜面台の借り手を確認するには？','貸し出された道具と、一枚撮った人の話。何を写真に残したかったんだろう。'],
   [0,1,'カメラの印から半歩ずれたとき、形はどう変わった？','横から見ると線になる。白い縁と三本の脚の間に、人が座れる奥行きはあるかな。']]
 ]
];
// First line for an invitation, then the reply for each decision.
const notes=[
 ['あのね、今度は曲を聴く係、私に任せてくれない？　あの部屋に、もう一つ椅子を置けるかな。','部室の鍵が回る音、もう覚えたよ。明日は私がみんなを迎えるね。','耳を貸してほしい日は、音楽室をのぞいて。練習の手を止めて、ちゃんと聞くよ。'],
 ['部室の本棚に、貸出カードを置いてもいい？　最初の一枚、私の名前で書きたいの。','一人に一枚ずつ、しおりを作ってきたの。部員手帳の好きなところに挟んでね。','図書室の窓ぎわ、放課後は空けておくね。調べもの、一緒にしよう。'],
 ['二人の推理、隣で聞いてみたくなったの。反対意見も言っていい席、ある？','では、入部最初の議題よ。今日いちばん驚いたのは、いったい誰かしら？','別々に考えてから、答えを持ち寄りましょう。違うところこそ、じっくり話したいわ。'],
 ['次の文化祭はさ、そっちの部室から一緒に見たいんだ。とっておきの裏話、聞いてくれる？','部室に寄るだけのつもりが、もう自分のマグまで買っちゃったよ。','いいね。廊下で片耳だけ動かしてたら、あとで話があるって合図ね。'],
 ['リオと相談した。今度は俺たちも、困ってる子を探す側に回りたい。二人で行っていいか？','リオ、机はそこだ！　……って、もう二人分の椅子が並んでる。ありがとな。','困ったら体育館で俺を呼んでくれよ。現場まで走るの、得意だからさ。'],
 ['アルカと二人で使える作業台が欲しいんだ。部室の隅、工具箱を持ち込んでもいい？','アルカと約束したんだ。実験の失敗も、二人の名前で手帳に残すって。','変わった仕掛けを見つけたら、理科室まで持ってきて。分解の前にちゃんと聞くから。'],
 ['議事録には残らない話も、大事にできる場所なんだね。僕もそこの一人になれるかな。','会議じゃないから、今日は手を挙げずに言うよ。みんなに会えてよかった。','生徒会に確認したいことがあったら、僕も一緒に窓口まで行くよ。'],
 ['誰かが話し出すのを、ちゃんと待ってくれるのね。わたしもあの部屋で、隣に座っていい？','一緒に帰ろうって言える人が増えた。今日は、ちょっと遠回りしたいな。','うん。言いにくいことがあったら、中庭のベンチでお話ししようね。'],
 ['次の謎は私が一番に見つけるからね！　そのとき真っ先に走っていく場所、みんなと同じでいい？','入部届の肉球、ちょっとはみ出しちゃった。うれしくて力が入ったの！','廊下で面白い話を拾ったら、真っ先に知らせに行くね。約束だよ！'],
 ['勝負を挑むための口実、もう考えなくてもいいのかな。明日から、私もこの机で一緒に考えたい。','私の席、向かいなのね。次の依頼人が来たら、今度は二人で椅子を運びましょう。','私は向こうの席で考えてみるわ。行き詰まったら、いつでも声をかけて。']
];
function route(s){
 if(s.end==='BAD')return s.answers?.[0]!==s.v?'who':'how';
 if(s.end==='TRUE')return 'member';
 const motive=s.answers?.[2]===s.v;
 if(!s.heard)return motive?'unheard':'unheardMotive';
 return motive?'friend':'motive';
}
function question(c,v,axis){
 const [fact,pair,prompt,tip]=threads[c][v][axis];
 return {fact,pair,prompt,tip};
}
function invite(){
 const list=castFor(g.c),id=list[0];
 modal('事件の、そのあと',`<div class="crInvite">${list.map(i=>face(i)).join('')}<div><b>${cast[id]}</b><p>${notes[g.c][0]}</p></div></div>
 <div class="crDecision"><p>次の事件から、どんな関係で調べよう？</p>
 <div class="actions">${bt('report',`時々、力を貸して<small>${cast[id]}が協力者に</small>`)}${gold('invite',`部室に招待する<small>${invitees(g.c)}が入部</small>`)}</div></div>`);
}
const titles={who:'誰が関わったのかな？',how:'仕掛けに残る疑問',unheard:'まだ聞けていないこと',unheardMotive:'残された気持ち',friend:'それぞれの放課後',motive:'理由に届くまで',member:'ようこそ、ミステリークラブへ'};
function selected(axis){
 const cs=current();
 return [cs.who,cs.how,cs.why][axis][g.answers?.[axis]]||'記録なし';
}
function reflection(kind){
 const why=selected(2);
 switch(kind){
  case 'who':return `「${selected(0)}」って考えたよね。それで、すべての記録がつながるかな。`;
  case 'how':return `「${selected(1)}」っていう推理、現場に残ったものと合うかな？`;
  case 'motive':return `「${why}」と考えたんだね。あの子が打ち明けた言葉と、もう一度比べてみよう。`;
  case 'unheardMotive':return `「${why}」と決める前に、対決で相手の本音を聞いてみよう。`;
  case 'unheard':return '理由まで推理できたね。今度は推理を伝える前に、相手自身の言葉でも聞いてみよう。';
  case 'friend':return '理由までたどり着き、必要なときに声をかけ合う約束をした。';
  case 'member':return '本音を聞き、理由を解き明かして、部室に誘った。';
 }
}
function picture(){
 return still('chapter'+(g.c+1),g.end==='BAD'?0:g.v+1);
}
function show(){
 const kind=route(g),v=variant(),bad=g.end==='BAD',best=g.end==='TRUE';
 const id=anchor(),partner=1-g.lead;
 const speaker=bad?partner:id;
 const line=bad?reflection(kind):notes[g.c][best?1:2];
 const title=bad?'かみ合わない証言':v.title;
 const status=bad?'すれ違い':best?'入部':'協力者';
 const relation=best?invitees(g.c):cast[id];
 const role=best?castFor(g.c).map(i=>skills[i]).join('・'):skills[id];
 const label=bad?'証拠を見直す':'推理を振り返る';
 const words=bad?
  `<h3>${titles[kind]}</h3><p>チャイムが鳴った。${cast[id]}は言いかけた言葉を飲み込み、扉の向こうへ消えた。</p>
   <div class="crPoint">${icon('book')}<span>手帳のここが気になるよ。<b>${question(g.c,g.v,kind==='who'?0:1).prompt}</b></span></div>`:
  `<p class="crTruth">${v.truth}</p><div class="crPoint">${Players.expression(partner,'',best||kind==='friend'?3:2)}<span><b>${titles[kind]}</b>${reflection(kind)}</span></div>${Amends.summary(g)}${Heart.summary(g)}${Split.summary(g)}${Bonds.summary(g)}`;
 draw(pics[g.c],header('事件記録')+`<section class="crPaper cr${g.end} arrive">
  <div class="crSide">
   ${bt('crPhoto',unpack(picture())+`<span>${icon('lens')} 挿絵を開く</span>`,'','crPrint')}
   <div class="crVoice">${Players.expression(speaker,line,bad?2:3)}<span><b>${cast[speaker]}</b>${line}</span></div>
  </div>
  <div class="crBody">
   <div class="crTop"><span>第${g.c+1}話　${ep[g.c]}</span><b>${g.end} END</b></div>
   <h2>${title}</h2>${words}
   <div class="crLink">${icon(bad?'book':'paw')}<span><b>${relation}　／　${status}</b>${!bad?role:Amends.available(g)?`${cast[Amends.meets(g)]}に会って、調べ直すことができます。`:'同じ真相で再挑戦できます。'}</span></div>
  </div>
  <div class="actions crFoot">${chip('crReview',label,'lens')}${!bad&&g.lens?.done?chip('lfPage:'+(g.c*3+g.v),'届いた写真','book'):''}${Letter.link()}${bt('retry','同じ真相で再挑戦')}${Amends.available(g)?bt('advance',g.c===9?'このまま終章へ':'このまま部室へ')+gold('amStart',cast[Amends.meets(g)]+'に会いに行く','heart'):gold('advance',g.c===9?'終章へ':'部室へ','play')}</div>
 </section>`,'dusk crBack');
}
function review(axis,pick){
 const bad=g.end==='BAD',v=variant(),q=question(g.c,g.v,axis);
 const order=g.orders?.[axis]||[0,1,2],hit=q.fact===pick,none=pick==null;
 const evidence=v.facts[pick];
 const related=axis===0?[cast[current().ids[q.pair]]+'の証言',v.say[q.pair]]:v.facts[q.pair];
 const lead=1-g.lead;
 const item=([title,body])=>`<div class="crNote"><b>${title}</b>${body}</div>`;
 const part=hit?
  `${item(related)}<div class="crTip">${Players.expression(lead,q.tip,0)}<span><b>${cast[lead]}</b>${q.tip}</span></div>`:
  '<p class="crLook">この記録だけでは質問に答えられない。別の証拠も開いてみよう。</p>';
 const tabs=['人物','仕掛け'].map((name,i)=>`<button type="button" data-act="crPair:${i}" aria-pressed="${i===axis}"><b>${name}</b>${selected(i)}</button>`).join('');
 const facts=order.map(i=>`<button type="button" data-act="crPick:${axis*3+i}" aria-pressed="${i===pick}">${icon('lens')}${v.facts[i][0]}</button>`).join('');
 modal('相棒と振り返る',`<section class="crReview">
  <p class="crExplain">二人が伝えた推理。気になるところを選ぼう。</p>
  <div class="crTabs">${tabs}</div>
  ${bad?'':`<p class="crWhy"><b>選んだ理由</b>　${selected(2)}${g.answers?.[2]!==g.v?`<br><b>分かった理由</b>　${current().why[g.v]}`:''}</p>`}
  <div class="crQuestion">${Players.expression(lead,q.prompt,2)}<span><b>${cast[lead]}</b>${q.prompt}</span></div>
  <div class="crFacts">${facts}</div>
  <div class="crFound" aria-live="polite">${none?'<p class="crExplain">証拠を一つ開こう。何度でも選び直せるよ。</p>':item(evidence)+part}</div>
  <div class="actions">${hit?chip('crPair:'+(1-axis),axis?'人物を見直す':'仕掛けを見直す'):''}${gold('close','事件記録へ戻る','book')}</div></section>`);
}
function act(a,i){
 if(g.stage!=='end'||g.walk||g.under)return;
 if(a==='crPhoto'){
  modal(ep[g.c],`<div class="keyPrint">${unpack(picture())}</div><p class="note">${g.end==='BAD'?current().mainQuestion:variant().scene}</p>
   <div class="actions">${gold('close','事件記録へ戻る','book')}</div>`);
  return;
 }
 const keys=document.activeElement?.matches(':focus-visible');
 if(a==='crReview')return review(route(g)==='how'?1:0);
 if(a==='crPair'&&(i===0||i===1))review(i);
 else if(a==='crPick'&&Number.isInteger(i)&&i>=0&&i<6){
  review(Math.floor(i/3),i%3);orchestra.cue(i%3===question(g.c,g.v,Math.floor(i/3)).fact?'clue':'paper');
 }else return;
 const b=pop.querySelector(`[data-act="${a}:${i}"]`);
 if(keys)b?.focus({preventScroll:true});
 if(a==='crPick'){
  const list=pop.querySelector('.crFacts'),bottom=pop.querySelector('.crFound').getBoundingClientRect().bottom;
  pop.scrollTop=Math.min(list.offsetTop-13,Math.max(0,bottom-pop.getBoundingClientRect().bottom+22));
 }
}
return {show,invite,act,question,route,threads,notes};
})();
if(typeof module!=='undefined')module.exports=CaseReview;
