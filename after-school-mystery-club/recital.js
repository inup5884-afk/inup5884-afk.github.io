"use strict";
// A won position is permanent even when the player invites everyone back for a rematch.
// The second form of a floor host shares their page in the handshake book.
const Recital=(D=>{
 const acts=[
  {
   title:'灯りをともす行進',cue:'暗い舞台で、一番に灯りをともすのは誰？',
   parts:[
    ['コモリ','怖かったら、ぼくのしっぽを握ってね。……やっぱり、ぼくがきみのを握ってもいい？','王さまは、ぼくのすぐあと。',([a,b,c])=>c===a+1,[659,784]],
    ['ランプ','このランプ、握手すると明るくなるんだ。ほら、きみの指の形に光った！','ぼくが最初に灯りをつけるよ。',([a,b])=>b===0,[523,587]],
    ['王さま','小さな手だな。握手の前に王冠を置こう。両手で迎えるのが、ここの礼儀だ。','最後は、わしの行進じゃ。',([a,b,c])=>c===2,[1047,784]]
   ],
   reply:'王冠の上にちょこんと一つ、ランプがともった。ソルのしっぽには、小さなしっぽが巻きついている。'
  },{
   title:'水面の輪唱',cue:'水の音に声が重なる。こだまに惑わされず、最初に出た順に並べよう。',
   parts:[
    ['ドラム','太鼓の皮がぬれて、音が戻らなかった日があるんだ。あの子だけ、隣でずっと足踏みしてくれた。','ミルルのすぐ次は、僕の太鼓だ。',([a,b,c])=>a===c+1,[494,587]],
    ['歌い手','ひとりで歌うと、どうしても走っちゃう。今日はきみが、しっぽで拍子をとってね。','みんなの音を聞いて、最後に歌うよ。',([a,b])=>b===3,[784,659]],
    ['ミルル','内緒だよ。貝がらに向かって毎朝「おはよう」って練習したの。握手できたら言おうと思って。','泡の幕を開けるのは、ネリネより先。',([a,b,c,d])=>c<d,[392,440]],
    ['ネリネ','聴こえた？　水の底の、少し遅い拍手。私の歌の終わりを、いつも待ってくれるの。','太鼓が鳴ってから、私の出番よ。',([a,b,c,d])=>d>a,[659,587]]
   ],
   reply:'太鼓の最後の音が消えた。もう一つ、ぺたん。あの日と同じ場所で、ミルルが小さく足踏みした。'
  },{
   title:'風がめくった一頁',cue:'本から出てきた音が、風でばらばらに。紙をめくる音をどこに戻す？',
   parts:[
    ['ココ','本を閉じるたび、登場人物が帰れる場所があるといいなって。だから最後のページに家の絵を描くんです。','アカネが飛んだ直後に、私がページをめくったよ。',([a,b])=>a===b+1,[698,659]],
    ['アカネ','一度だけ羽をほどいてもらったら、裏に小さく「いってらっしゃい」。だから遠くまで飛べるの。','私の前にも、誰かが出てたよ。',([a,b])=>b>0,[659,880]],
    ['フデマル','書き損じを消すのは惜しいでしょ。だから、はみ出た文字に足を二本つけて歩かせるんだ。','僕の筆音は、ココの紙の音よりあと。',([a,b,c])=>c>a,[587,523]],
    ['グリム','読み終えても本を開いておく日がある。もう少しだけ、誰かと旅をしていたい夜だ。','私の朗読が先で、アカネが飛んだのはそのあとだ。',([a,b,c,d])=>d<b,[523,659]]
   ],
   reply:'読みかけの本の家に、細い煙突が描き足された。煙の代わりに、今日の音符が一つずつ昇っていく。'
  },{
   title:'十二時の空白',cue:'時計の針が止まり、出番の番号が消えた。四人の記憶を組み合わせよう。',
   parts:[
    ['ピコ','直したいのは時計じゃなくて、さっきの「ありがとう」。あんまり早口で、聞こえなかったかも。','トキの砂が落ちたあと、僕がぜんまいを巻く。',([a,b,c])=>a>c,[740,494]],
    ['チクタク','一秒だけ待って。……はい。今の一秒は、きみの手のあたたかさを覚えるための一秒。','私のあと、一人はさんでトキだよ。',([a,b,c])=>c===b+2,[494,622]],
    ['トキ','砂は、ひっくり返せば戻る。でもね、きみと話した今日の一分は、たった一つしかないんだ。','指揮者も、ピコより先に出たよ。',([a,b,c,d])=>d<a,[830,740]],
    ['指揮者','指揮棒を振り下ろす前の、短い静けさが好きなんだ。みんな、同じ瞬間を待っている。','私は開幕の合図を待つよ。出番は一番手じゃない。',([a,b,c,d])=>d>0,[740,622]]
   ],
   reply:'最後のひと巻きで時計が動き出す。ピコの「ありがとう」は今度こそ、きっちり五秒かけて届いた。'
  },{
   title:'夜明けの四重奏',cue:'楽譜に残った星は四つ。誰が、夜を明けさせる最後の音を鳴らす？',
   parts:[
    ['コヨイ','手のひら、開いて。見える？　小さな星くず。大きい星ばかり見てると、なくしちゃうから。','私の星くずの音は、リラの鐘よりあと。',([a,b,c,d])=>a>d,[784,1047]],
    ['フレア','流れ星に願いを三回なんて無理だよね。だから私、帰りにも同じ窓の前を通るんだ。','私の出番は、最初でも最後でもないよ。',([a,b])=>b>0&&b<3,[880,988]],
    ['ルミナ','虹の弦を一本、持っててくれる？　片方ずつ持って走ったら、客席にも橋が架かるよ。','私とフレアの間には、ちょうど一人。',([a,b,c])=>Math.abs(c-b)===2,[523,587]],
    ['リラ','差し出す手をずっと背中に隠していたの。握手する相手を待ってたって、ばれちゃうでしょう？','私が鐘を鳴らす前に、少なくとも一人は演奏したわ。',([a,b,c,d])=>d>0,[659,784]]
   ],
   reply:'いちばん小さな星が、朝の空を連れてきた。セレナが手を開くと、そこにだって、まだ夜が一粒。'
  }
 ];
 const atFloor=id=>Math.floor((id+1)/4);
 const ids=i=>acts[i].parts.map((_,k)=>i?i*4-1+k:k);
 function signed(d,i){
  const state=i===d.floor?d:d.history?.[i];
  const seen=new Set((state?.wins||[]).map(pos=>D.rank(pos,{floor:i})));
  if(state?.victory||d.owned.includes(4+i))seen.add(ids(i).at(-1));
  return ids(i).filter(id=>seen.has(id));
 }
 const ready=(d,i)=>signed(d,i).length===acts[i].parts.length;
 const order=(d,i)=>d.recital?.[i]?.order||[];
 const solved=(d,i)=>!!d.recital?.[i]?.solved;
 const complete=d=>acts.every((_,i)=>solved(d,i));
 function conflict(i,seq){
  const cast=ids(i);
  if(seq.length!==cast.length||!cast.every(id=>seq.includes(id)))return -2;
  const positions=cast.map(id=>seq.indexOf(id));
  return acts[i].parts.findIndex(part=>!part[3](positions));
 }
 function change(d,i,id){
  if(!ready(d,i)||solved(d,i))return false;
  if(id!=null&&!ids(i).includes(id))return false;
  const seq=order(d,i);
  (d.recital??={})[i]={order:id==null?[]:seq.includes(id)?seq.filter(v=>v!==id):[...seq,id]};
  return true;
 }
 function judge(d,i){
  if(!ready(d,i))return -2;
  const result=conflict(i,order(d,i));
  if(result===-1)d.recital[i].solved=true;
  return result;
 }
 // Two notes per performer. Render the complete phrase ahead of playback so that
 // UI updates never affect the beat. The meter and tune also work with SE muted.
 function arrange(seq,full){
  const rate=22050,beat=full ? .23 : .34,unit=Math.round(beat*rate);
  const music=new Float32Array(seq.length*2*unit+rate);
  function tone(start,hz,seconds,weight,partials){
   const end=Math.min(music.length-start,Math.round(seconds*rate));
   const scale=2*Math.PI*hz/rate;
   for(let j=0;j<end;j++){
    const a=scale*j;
    const amp=Math.min(1,j/(rate*.009))*Math.exp(-4*j/end)*Math.min(1,(end-j)/(rate*.08));
    music[start+j]+=weight*amp*(Math.sin(a)+partials[0]*Math.sin(a*2.003)+partials[1]*Math.sin(a*3));
   }
  }
  const colors=[[.28,.12],[.07,.23],[.38,.08],[.24,.3],[.16,.1]];
  seq.forEach((id,k)=>{
   const i=atFloor(id),notes=acts[i].parts[ids(i).indexOf(id)][4],at=2*k*unit;
   const end=k===seq.length-1;
   tone(at,notes[0]/4,beat*2.4,.15,[.32,.1]);
   tone(at,notes[0],beat*2.6,.27,colors[i]);
   tone(at+unit,notes[1],end?1.2:beat*2,.26,colors[i]);
   if(end){
    tone(at+unit,notes[1]/4,1.2,.19,[.3,.12]);
    tone(at+unit,notes[1]*.75,1.2,.12,[.06,.16]);
   }
  });
  return {music,rate,step:unit*2/rate};
 }
 return {acts,arrange,atFloor,ids,signed,ready,order,solved,complete,conflict,change,judge};
})(typeof module!=='undefined'?require('./cellar'):Cellar);
if(typeof module!=='undefined')module.exports=Recital;
