"use strict";
// When a friend from an earlier case is involved in this one, the detectives
// decide how to face them. No line before the epilogue depends on the truth.
const Bonds=(()=>{
const table=typeof module!=='undefined'?require('./cases.js').cases:cases;
const stances=['trust','fair'],names={trust:'信じて任せる',fair:'みんなと同じように聞く'};
// Keys are the case index and the friend. "Done" is for the one who set it up.
const lines={
 '1-2':{
  open:'同じ部室でお茶を飲んだあとに、こうやって聞かれると……ちょっと声が裏返っちゃう。',
  trust:'ありがとう。じゃあ、わたしは耳じゃなくて目の係だね。あの席、もう一度見てくる。',
  fair:'うん、そうして。仲間だから平気、って飛ばされるほうが、あとで苦しくなるから。',
  trustDone:'信じるって言われたとき、透明なシートのことも話せばよかった。わたし、歌のことばかり話しちゃった。',
  trustHelp:'任せてもらえたの、うれしかった。帰ったら、みんなのお茶をいれ直すね。',
  fairDone:'最後まで聞いてくれたから、作った人に会いたいって、声に出して言えたんだよ。',
  fairHelp:'ちゃんと順番が回ってきて、ほっとした。わたしの話も、証言のひとつになれたんだね。'},
 '6-3':{
  open:'座布団のことなら、いくらでも話せるのに。議事録のことになると、言葉を選んじゃうね。',
  trust:'まかせて。紙のことなら、わたし、端っこの折れ目まで見る癖があるの。',
  fair:'うん。わたしが覚え違いをしてることも、あるかもしれないもの。ひとつずつ、一緒に見て。',
  trustDone:'信じてくれたのに、「聞こえた？」って確かめるのを忘れてたの。今度は、返事をもらうまで待つね。',
  trustHelp:'机のまわり、何度も見てよかった。信じてもらうと、目まで良くなる気がするの。',
  fairDone:'最後まで聞いてもらえたから、雷に消されたひと言も、やっと届いたよ。',
  fairHelp:'みんなと同じ質問だったから、安心して答えられたの。……ね、あとで座布団の色も相談していい？'},
 '7-2':{
  open:'放送の声って、誰が話しているかわからないと、こんなに冷たく聞こえるんだね。……何から話そうか。',
  trust:'うん。スピーカーのそばで、もう一度耳を澄ましてくる。何か気づいたら、すぐ戻るね。',
  fair:'はい。今日はお茶も鼻歌もなしで、ちゃんと答えるね。',
  trustDone:'信じてくれたのに、予告があの子を怖がらせたって、言いそびれてた。次は流す前に、聴く人の顔を思い浮かべるね。',
  trustHelp:'信じてもらえたから、最後まで耳をふさがずにいられた。今度は、楽しい放送を一緒に聴こうね。',
  fairDone:'順番に聞いてもらったら、どうしてあの番組が大事なのか、自分でもよくわかったの。',
  fairHelp:'仲間でも同じ質問。あれ、音合わせみたいだった。みんなの音がそろうまで、ちゃんと待つの。'},
 '7-5':{
  open:'撮る側は慣れてるんだけどな。見られる側になると、どこに目をやればいいのか困るよ。',
  trust:'……わかった。もう一回、放送卓のまわりを見てくる。撮り忘れた角度があるかもしれない。',
  fair:'助かるよ。仲間だからって手加減されたら、こっちが落ち着かない。',
  trustDone:'信じるって言われたのに、写真を預かってること、先に全部話さなかったな。次は見せてから相談する。',
  trustHelp:'任せるって言葉、けっこう効くな。いつもの倍はシャッターを切ったよ。',
  fairDone:'遠慮なく聞いてくれてよかった。俺一人じゃ、あの二行がどんなに怖く響いたか、気づけなかった。',
  fairHelp:'同じ順番、同じ質問。ああいうの、写真でいうと、全員にピントが合ってるってことだな。'},
 '8-5':{
  open:'俺の番だな。……撮った写真なら見せられるけど、カメラの後ろにいた俺までは写ってないからな。',
  trust:'じゃあ、額を見直してくる。近くと遠く、両方からな。',
  fair:'ああ。写真係の話だって、写真と同じで、よく見て確かめたほうがいい。',
  trustDone:'ライトの話はしたけど、正面からどう見えるかまでは考えてなかった。任せてくれたのに、悪い。',
  trustHelp:'信じてもらった分、ちゃんと見た。あの子が戻ってきたとこ、今日いちばんの一枚だ。',
  fairDone:'変にかばわれなくてよかった。おかげで俺も、自分の失敗にちゃんとピントを合わせられた。',
  fairHelp:'疑うのと、確かめるのは違うんだな。聞かれてる間、嫌な気は一度もしなかったよ。'},
 '8-3':{
  open:'いつもの図書室なのに、今日は自分の声だけ大きく聞こえるの。ちょっと緊張してる。',
  trust:'ありがとう。飾りつけをした順番を思い出しながら、額のまわりをもう一度見てくるね。',
  fair:'うん。「たぶん」って言いそうになったら、止めてね。見たことだけ話すから。',
  trustDone:'帯のことは話せたのに、台紙が奥まで入っちゃったかもって、言えなかった。信じてくれてたのにね。',
  trustHelp:'信じてくれたから、落ち着いてあの子を待てたの。八人目の椅子、ちゃんと空けておいたよ。',
  fairDone:'一つずつ聞いてくれたから、直したかったんだって、ちゃんと言えたよ。次は一人で直さないね。',
  fairHelp:'見たことだけ話すのって、本を声に出して読むのに似てるね。飛ばさずに読めた気がする。'},
 '9-7':{
  open:'ライバルだったころなら、「当ててみて！」って言えたのにな。仲間だと、なんだか照れるね。',
  trust:'ほんと！？　じゃあ部室をもう一周！　見落としがあったら、わたしが先に見つけるから。',
  fair:'いいよ、どんとこい！　仲間だからって、簡単な質問にしないでね。',
  trustDone:'種明かしは見学の子と一緒に、って決めてたの。信じて待ってくれて、ありがとう！',
  trustHelp:'任せてくれたから、いつもより速く走れたよ！　……廊下は歩いたよ。ほんとだよ？',
  fairDone:'ちゃんと聞いてくれたから、怖いのを楽しいに変えたかったって、まっすぐ言えた！',
  fairHelp:'質問される側も、どきどきするんだね。次に誰かに聞くときは、もうちょっとゆっくり聞く！'},
 '9-2':{
  open:'この部屋では、いつも隣で聞く側だったのにね。向かいに座ると、机がずいぶん広く見える。',
  trust:'うん、まかせて。見学の子が待っているあいだに、もう一度、部屋をぐるっと見てくるね。',
  fair:'同じように聞いてね。わたしの番だけ飛ばしたら、曲の途中で音が抜けちゃうから。',
  trustDone:'先輩への写真のこと、胸がいっぱいで、うまく話せなかったの。信じてくれて、ありがとう。',
  trustHelp:'信じてもらえるって、隣の椅子を引いてもらうのに似てるね。すっと座れた気がした。',
  fairDone:'聞かれて、やっとわかったの。写真より先に、「ありがとう」って声で言いたかったんだ。',
  fairHelp:'みんなと同じ質問で、ほっとした。……さあ、見学の子の席を用意しよう。二人も一緒に。'}
};
const involved=(c,n)=>n>=2&&!!table[c]?.ids.includes(n);
const allies=r=>[...new Set([...r.members,...r.friends||[]])].filter(n=>n>=2);
const talk=(c,n)=>lines[c+'-'+n];
// The question is put once, before the first statement. Saves that already hold
// the statement carry on as they were.
function due(r,i){
 const n=table[r.c].ids[i];
 return !!talk(r.c,n)&&allies(r).includes(n)&&!r.asked.includes(i)&&!stances.includes(r.bonds?.[n]);
}
const picked=r=>Object.entries(r.bonds||{}).map(([n,way])=>[Number(n),way]).filter(([n,way])=>talk(r.c,n)&&stances.includes(way));
// Who set the trick up is known only after the case, so this is for the epilogue.
const line=(c,v,n,way)=>talk(c,n)[way+(table[c].ids[v]===n?'Done':'Help')];
const after=r=>picked(r).map(([n,way])=>[n,line(r.c,r.v,n,way)]);
// Only one false hypothesis is ever ruled out; g.cleared names the friend who did it.
function effect(n,way){
 return way==='trust'&&g.cleared===n?`見直してくれた結果、「${variant().probe[discarded()+1]}」という仮説は記録と合わないとわかった。`:
  `${way==='trust'?'見直して気づいたこと':'一緒に決めた、確かめたいこと'}：「${Inquiry.cue(g.c,g.v)}」`;
}
function ask(i){
 const n=current().ids[i],t=talk(g.c,n);
 modal(cast[n]+'に話を聞く',`<div class="item">${face(n)}<span><b>${cast[n]}　／　${g.members.includes(n)?'部員':'協力者'}</b>${t.open}</span></div>
  <p class="note bdNote">今回は、仲間が事件の関係者。どう向き合う？</p>
  <div class="list">${bt('bondPick:'+i*2,`<span><b>信じて任せる</b>現場をもう一度見てもらう。${discarded()<0?'合わない仮説が一つ減る':'気づいたことを教えてもらう'}</span>`,'heart','item')}${bt('bondPick:'+(i*2+1),'<span><b>みんなと同じように聞く</b>何を確かめるべきか、一緒に手帳へ書く</span>','book','item')}</div>
  <p class="dim bdNote">どちらを選んでも、最後まで調査できます。解決したあとの言葉が変わります。</p>`);
}
function act(a,k){
 const i=Math.floor(k/2),way=stances[k%2];
 if(a!=='bondPick'||!['explore','outpost','question'].includes(g.stage)||![0,1,2].includes(i)||!way||!due(g,i))return;
 const n=current().ids[i];
 commit({bonds:{...g.bonds,[n]:way},...(way==='trust'&&discarded()<0?{cleared:n}:{})});
 orchestra.cue(way==='trust'?'warm':'paper');
 modal(names[way],`<div class="item">${face(n)}<span><b>${cast[n]}</b>${talk(g.c,n)[way]}</span></div>
  <p class="note bdNote">${icon('book')} ${effect(n,way)}</p><p class="dim">手帳の「追記」に記録しました。</p>
  <div class="actions">${gold('ask:'+i,'話を聞く','heart')}</div>`);
}
const notes=()=>picked(g).map(([n,way])=>[cast[n]+'　／　'+names[way],effect(n,way),n]);
const summary=r=>r.end==='BAD'?'':picked(r).map(([n,way])=>`<p class="crBond">${icon('heart')} ${cast[n]}　／　${way==='trust'?'信じて任せた':'みんなと同じように聞いた'}</p>`).join('');
return {lines,involved,allies,due,picked,line,after,ask,act,notes,summary};
})();
if(typeof module!=='undefined')module.exports=Bonds;
