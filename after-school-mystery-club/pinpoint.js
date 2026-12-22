"use strict";
// Highlighted phrases are slices of the exact evidence text. A correct phrase
// has no rebuttal. Marks for a different card cannot be carried across.
const Pinpoint=(()=>{
 const routes=[
  // 第6話
  {lines:[
   ["斜めの鏡"],
   ["台の下まで通じていて","筒の行き先だね。筒だけで光は曲がるかな？"],
   ["小窓は真っ暗になる","光をさえぎった結果だね。その光を曲げていた物は何だろう？"]
  ],other:["理科係・十番","小学生の字","つぎはぼくがまぜる"],reply:"設計した人のことはわかったね。今確かめたいのは小窓の見え方だよ。"},
  {lines:[
   ["黄、赤、赤、青","これは最初に並んでいた色だね。次に何を変えたのかな？"],
   ["下から一枚ずつ引く","引き方はずっと同じだよ。それでも結果が変わったんだ。"],
   ["異なる二色の札を入れ替えて"]
  ],other:["発明第一号","半年間空白","星形の署名"],reply:"日誌は作った人の記録だよ。実験で手を加えたのは、机の上のものだ。"},
  {lines:[
   ["半分だけ照明の外に出す","試し方はわかったよ。どんな色に見えたのかな？"],
   ["外に出た半分は白い"],
   ["裏返しても同じ境目","境目があるね。青く見えていたところの色はどう変わった？"]
  ],other:["同じ色の電球","小窓が光った","十秒後に台の照明"],reply:"照明がつく順はわかるね。知りたいのは、光が当たらなくなった紙の色だよ。"},
  // 第7話
  {lines:[
   ["背に三日月の傷"],
   ["十二番のポケット","毎月、同じ番号のポケットがあるかもしれないよ。"],
   ["傷と番号が一致した","両方が一致したね。番号を隠したら、どんな形の印が残る？"]
  ],other:["白紙の右下","もう一つ紙の角","今日の赤い承認印"],reply:"今日の紙を古いファイルに入れることもできるよ。入れ物そのものの印を比べよう。"},
  {lines:[
   ["ルオが申し込んだ","申込者はわかるけど、どっちの予定もかなえられるかはまだわからないよ。"],
   ["同じ部屋の同じ時間"],
   ["耳を折った付箋","それは目印をつけた人の癖だね。二つの予定を見比べよう。"]
  ],other:["未使用の十三番","小さな耳","裏返しの書類"],reply:"目印を動かしたことと、予定が重なることは別に確かめよう。二つの予定を一度に読める記録は？"},
  {lines:[
   ["原本・白い糸で補修","白が原本でも、ほかが全部見本とは限らない。机にある色を探そう。"],
   ["練習用・赤い糸で補修"],
   ["防水袋の端","袋からは移した理由が想像できる。机に残した一冊の種類を知りたいよ。"]
  ],other:["窓枠から当番机","ミシェルの字","上の棚なら安心"],reply:"ぬれそうだったのは本当だね。赤い糸とファイルの使い道を直接つなげる記録はある？"},
  // 第8話
  {lines:[
   ["０３はフィオナ"],
   ["パンを分ける絵","二人の思い出が残ってる。でも描かれた子のどちらが当番なのかな？"],
   ["日付は三年前","絵の日付はわかったよ。機械に残った数字は日付だったかな？"]
  ],other:["一年生が描いた細い線","ずれずにつながっている","先生が職員室で保管"],reply:"箱を開けたか調べられるね。今は、声を送った人の番号をたどろう。"},
  {lines:[
   ["今日の四時半","時刻だけでは、ほかの放送と重なった可能性が残るよ。"],
   ["登録担当はエトワール","登録した人は同じ日に別の番組も担当できるよね。"],
   ["マークは二つの鈴"]
  ],other:["午後四時","星の封は無傷","下校の音楽"],reply:"これは手紙が届いた時刻と下校の曲だね。七秒の音声の最初に何が聞こえた？"},
  {lines:[
   ["画像の文字を音声に変換","機械の読み方は合ってる。読み上げたのが同じ二行だと確かめたいな。"],
   ["裏書きは例の二行だけ"],
   ["日付は去年の春","手紙より古いことはわかった。文章まで同じとわかる箇所は？"]
  ],other:["青いベンチの絵","拾った人・ノワール","名前の欄は空白"],reply:"拾った人と絵の手がかりだね。声に変わった言葉そのものが残る場所を探そう。"},
  // 第9話
  {lines:[
   ["名札用シール","紙の種類だけだと、同じ物を持っている子はたくさんいそう。"],
   ["四角い切り抜き","四角なら定規でも切れるね。偶然ではそろいにくい部分は？"],
   ["右上のぎざぎざ"]
  ],other:["額の真横","金色の線","名字の最初の一文字"],reply:"隠されたものの手がかりだね。貼ってある紙を切り取った跡を探そう。"},
  {lines:[
   ["右へ一歩動く","動いたのは見る人だね。注目するのは白い面のほうだよ。"],
   ["白い四角も隣の枠へずれた"],
   ["金の線がちらっと光る","金色が見えたんだね。さっきまで隠していた白い部分はどこへ行った？"]
  ],other:["封印は無傷","布に何もつかず","表面に段差もない"],reply:"薄い紙が内側にあるとも考えられるよ。見る位置を変えた記録なら、紙との違いを試せる。"},
  {lines:[
   ["図書委員の机","机はほかの委員も使えるよね。本人の名前は残っていた？"],
   ["補修用のり","のりなら別の本も直せるよ。どこを直すかまで書いてあるかな？"],
   ["ミシェル・台紙の角を直す"]
  ],other:["白い裏板","細い赤い帯","下の飾り枠"],reply:"それは台紙がどう動いたかの手がかり。手当てをしようとした人を知るには、使った道具の記録を探そう。"},
  // 第10話
  {lines:[
   ["厚いカーテンの裏"],
   ["丸い車輪の跡が四つ","四つあるだけなら、台車でも同じ跡が残るかも。"],
   ["並びと幅","三脚目と跡の一致だね。その跡が残っていた場所を示そう。"]
  ],other:["リボンの切れ端","ルオの筆跡","何度も書き直した"],reply:"手紙は相手を招きたかった気持ちの証拠だね。椅子を置いた場所には何が残るかな？"},
  {lines:[
   ["左に三日月の傷","先につけた傷かもしれないね。今、その場で試したことは？"],
   ["同じ形の傷が右にある","傷は最初から両方にあったよ。片方が変わると、もう片方も変わるかな？"],
   ["同時に青くなった"]
  ],other:["見学会用の台本","自分で仕掛けを動かしてもらう","オレンジ色のテープ"],reply:"計画はそうなっていたんだね。今目の前で、二脚目に何かしたらどうなった？"},
  {lines:[
   ["黒い三本脚のスタンド","足元の正体は見えたね。椅子に見えた上のほうを確かめよう。"],
   ["茶色い背もたれ","本物の椅子の背も茶色だよ。横からちらっと見えたものは？"],
   ["厚紙の白い縁"]
  ],other:["カメラを置くための印","急に薄くなり","一本の線に見えた"],reply:"横から細く見えるだけなら薄い板かも。裏側から、何でできているかを確かめよう。"}
 ];
 const route=(c,v)=>c>=5&&c<10?routes[3*(c-5)+v]:null;
 function options(t,id){
  if(!t.pin||id===t.proof||!t.facts[id])return [];
  return id===t.counter[1]?t.pin.lines:t.pin.other.map(word=>[word,t.pin.reply]);
 }
 function pick(s,t,k){
  if(s.phase!=='counter'||!Number.isInteger(k)||!options(t,s.exhibit)[k])return false;
  if(s.rejected?.counter?.includes(s.exhibit))return false;
  s.mark={card:s.exhibit,k};
  return true;
 }
 function selected(s,t,id=s.exhibit){
  if(s.mark?.card!==id)return null;
  return options(t,id)[s.mark?.k]||null;
 }
 function check(s,t,id){
  if(s.phase!=='counter'||id!==s.exhibit)return 'invalid';
  const line=selected(s,t,id);
  if(!line)return 'missing';
  if(id!==t.counter[1])return 'other';
  if(!line[1])return 'answer';
  if(!s.discarded?.includes(s.mark.k))(s.discarded??=[]).push(s.mark.k);
  return 'retry';
 }
 function text(s,t,id,readonly=false){
  const sentence=t.facts[id][1];
  let pos=0,result='';
  for(const [k,[word]] of options(t,id).entries()){
   const start=sentence.indexOf(word,pos);
   const chosen=s.mark?.card===id&&s.mark.k===k;
   const failed=id===t.counter[1]&&s.discarded?.includes(k);
   result+=sentence.slice(pos,start);
   if(readonly)result+=chosen?`<mark>${word}</mark>`:word;
   else result+=`<button type="button" data-act="xMark:${k}" class="xpMark${failed?' xpMiss':''}" aria-label="「${word}」に印をつける${failed?'（指摘済み）':''}" aria-pressed="${chosen}">${word}</button>`;
   pos=start+word.length;
  }
  return result+sentence.slice(pos);
 }
 function advice(s,t,again){
  const i=s.exhibit;
  if(i==null)return '証拠を開き、反論に答える言葉を選ぼう。';
  if(i===t.proof)return '最初の指摘に使った証拠だ。別の記録とつなげよう。';
  if(again)return t.pin.reply;
  const line=selected(s,t);
  if(!line)return '答えの根拠になる下線を一つ選ぼう。';
  if(i===t.counter[1]&&s.discarded?.includes(s.mark.k))return line[1];
  return '「'+line[0]+'」に印をつけた。選び直しても大丈夫。';
 }
 function ready(s,t){
  return !!selected(s,t)&&!(s.exhibit===t.counter[1]&&s.discarded?.includes(s.mark.k));
 }
 return {route,options,selected,pick,check,text,advice,ready};
})();
if(typeof module!=='undefined')module.exports=Pinpoint;
