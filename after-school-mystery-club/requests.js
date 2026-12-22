'use strict';
const Requests=(()=>{
 // Sol asks about what could be observed. Serena asks what the person cares about.
 // These conversations happen before testimony and stay valid for all three truths.
 const files=[
  {where:'音楽室',when:'午後５時',first:0,voices:[
   [2,'どこで曲が止まった？','最後の一音の手前。二人で指を合わせるところで、すっと静かになったの。','あの曲、好きなんだね。','うん。手がぶつかって、途中で笑っちゃって。お化けの曲なんて呼ばれると、あの日まで消えそうで。'],
   [8,'鍵は誰が持ってる？','今は私。先生から借りてきたの。さっきまでは廊下から、扉の窓越しに見ていたわ。','明日の練習はどうなるの？','一年生が初めて先輩と組む日なの。もう二人も、怖くて行けないって連絡がきたわ。'],
   [7,'昨日と同じだったのは？','時計の長い針が真上に来たら、低い音。そこは同じ！　細かいところまでは自信ないなあ。','今日は一人で見張ってたの？','うん。大発見だって記事にしたかった。でも、エトワールが泣くとは思わなかったよ。']
  ]},
  {where:'図書室',when:'午後６時',first:0,voices:[
   [3,'どこで文字が見えたの？','いつも絵本を広げる席。黒い封筒から出した紙を、読書灯の下に置いたときよ。','あの席、予約があるの？','うん。前の席が好きな子が、今日は廊下から「続き、読んで」って。明日は一緒に座りたいの。'],
   [2,'浮かんだ言葉を覚えてる？','「わたしを忘れないで」。わたし、ってひらがなだった。声に出すと、なんだか知ってる気がする。','言いたくないことがあるの？','うまく思い出せないの。誰かの名前を間違って出したら、取り消すのって難しいでしょう？'],
   [5,'昨日もこの席に来た？','ああ。泣き声を聞いたよ。けど、顔までは見てない。誰だって決めつけるなよ。','泣いてた子に声をかけた？','……かけそびれた。「平気か」って、知らない相手にいきなり言われても困るかなって。']
  ]},
  {where:'演劇部の稽古場',when:'雨の放課後',first:2,voices:[
   [4,'何人いたと数えた？','鏡に映った青い姿は二つ。人の数を聞かれたなら、まだ答えられないわ。','疑われてる子が気になる？','私も一度、見間違いで責められたの。謝ってもらった後も、あの視線だけは覚えてる。'],
   [6,'振り向いたら何が見えた？','目の前にあったのは青いマントが一着。それでびっくりして、もう一度鏡を見たんだ。','みんな、稽古はどうしたの？','中断だよ。「衣装を返せ」って誰かが言ってさ。あの空気じゃ、笑う役なんて無理だ。'],
   [9,'マントは何の衣装？','去年の劇で着たの。最後は二人並んで、一緒にお辞儀するのが決まりだった。','今日も舞台に立ちたい？','うん。でも、手をつなぐ場面で、相手がわたしを疑ってたらって思うと……手が出せなくて。']
  ]},
  {where:'文化祭の入場門',when:'前日・午後５時',first:1,voices:[
   [5,'写真が出回ったのはいつ？','朝だ。その時点で、写真の白猫には青い涙があった。夕方の練習よりずっと前だよ。','写真を見た子の様子は？','笑ってる子もいた。だけど門のところで、一年生が一人、足を止めたんだ。気になってさ。'],
   [7,'合図のときに何が起きた？','「ようこそ」って言いかけたら、白猫の片方のほっぺに青い線が伸びたの。','看板、下ろしたくないよね。','あの大きな猫、背の順で並んで塗ったんだよ。明日、全員で下をくぐろうって約束したの。'],
   [9,'どんな噂を聞いたの？','門の猫が泣いたら、文化祭は開けないって。最初はお話だと思ってたのに。','怖かったのは、あの涙？','舞台の幕も上がらないかも、って思ったの。毎日遅くまで残ってた子の顔が浮かんで……。']
  ]},
  {where:'体育館',when:'午後４時',first:1,voices:[
   [6,'幕が閉じていた間は？','整列してたよ。閉じる前は金色がまぶしくてさ。開いたら、同じ場所に光がなかった。','リオに声をかけないの？','今、俺が前に出たら「兄ちゃんに守られてる」って言われるだろ。……あいつの話も聞いてやってくれ。'],
   [11,'何の当番だったの？','表彰台の当番。練習が始まる直前まで、あそこに立ってた。みんな見てたと思う。','まだ客席が気になる？','さっきまで手を振ってくれてた子が、目をそらしたんだ。俺、あの子と一緒に勝ったのに。'],
   [12,'出口は見えていた？','うん。幕が閉じていた一分間に、カップを持って出口を通った人はいないよ。','式を延期できないの？','誰かのせいで中止、なんて思い出にしたくないんだ。今日ここで、選手たちに手渡したい。']
  ]},
  {where:'理科室',when:'放課後',first:1,voices:[
   [10,'小窓と札、先はどっち？','時計の小窓だよ。その十秒後、一番下の札を抜いて、台の上で表に返した。','何を言われたの？','「いい席を取るために作ったんだろ」って。自分の時計を、そんなふうに見られたくなかった。'],
   [13,'何回、色が合った？','続けて六回。青だけが六回じゃないよ。小窓の色が変わっても、次の札と合うの。','レンを追いかけたのは？','あの子、言い返せなくなると、発明品を片づけちゃうの。もう机の上で見られなくなるのは嫌。'],
   [8,'明日決めるのは何？','交流会で座る席。このまま色を予想できるなら、くじとして使っていいのかしら。','本当に中止にしたい？','楽しみなのよ、知らない子と隣になるの。でも、不公平だって思いながら座るのは嫌だわ。']
  ]},
  {where:'生徒会室',when:'午後４時２０分',first:0,voices:[
   [12,'原本を出すのは何時まで？','五時。署名した委員はもう帰ったよ。今から同じものを書き直すのは無理なんだ。','誰が鍵を待ってるの？','放課後、ひとりでほっとできる場所がほしい子たち。明日から、って約束したんだ。'],
   [8,'どのページを開いたの？','シオンが黄色い付箋を引いたわ。透明なポケットの向こうは、真っ白だった。','決議を読み直したかったの？','ええ。今日決まったことを、明日から使う人にきちんと伝えたいから。'],
   [3,'どんな部屋にする予定？','放課後、誰でもひと息つける「雨やどり室」。そのための議事録に、みんなで署名したの。','もう座布団を縫ったの？','一つだけ柄が違うの。わたしの古い傘の布。どの子が最初に座るかなって、楽しみで。']
  ]},
  {where:'放送室前',when:'午後４時半',first:0,voices:[
   [9,'相談箱に手紙は何通？','一通だけ。四時に入れたんだって。星のシールが貼ってあって、封はそのままだよ。','今、あの子に何て言いたい？','書いてくれてありがとう、って。手紙を開けなくても、あの子のそばにいていいよね。'],
   [2,'次の放送は何時？','五時だよ。さっき聞こえたのは「青いベンチで、半分こ。大きいほうが、きみの分」の二行。','一番心配なのは？','次は名前かもって、あの子がずっと耳をふさいでる。あの手を、安心して下ろせるようにしたい。'],
   [5,'放送卓に触った人は？','俺と、エトワールとフィオナ。あの声は機械の読み上げだ。声だけで誰かはわからない。','廊下のみんな、何て？','「誰の話？」って聞き回ってる。だから俺は、手紙を書いた子の名前を聞く気はないよ。']
  ]},
  {where:'図書室の展示',when:'見学会の前日',first:0,voices:[
   [7,'何人目の見学者だった？','八人目。わたしが誘った子なの。八枚目の枠が白くなったとたん、出口に走り出して……。','どんなふうに誘ったの？','「席、空けて待ってる」って。まだ入口にいてくれる。ねえ、今なら間に合うよね。'],
   [5,'いつ写真を撮った？','額に黒い布をかける直前だ。写ってるのは八枚。数えたけりゃ、何度でも見せるぞ。','あの子も写真に写ってる？','いや、印だけだよ。今度は八人そろったところを撮りたい。みんながいいって言ってくれたらな。'],
   [3,'額の鍵を持っているのは？','先生よ。もう持って帰ったから、今は額を開けられないの。','あの噂、知ってた？','七不思議に八つ目を足すと、居場所が消える。……あの子には、ただの作り話って言えなかった。']
  ]},
  {where:'部室前の廊下',when:'見学会の１０分前',first:2,voices:[
   [8,'見た場所は二回とも同じ？','廊下の小窓よ。十分前には背もたれが二つ、今は三つ。中に入って数えたわけじゃないわ。','誰を待っているの？','案内係だもの、見学の子たちよ。……待ってる間って、こんなに長いのね。'],
   [7,'運び込んだ人はいる？','少なくとも、案内係の三人は廊下から椅子を運んでないよ。そこは間違いない。','三脚目、どう見えた？','誰かを待ってるみたいに見えた。まだ誰も座ってないのに、ちょっと楽しそうでさ。'],
   [2,'見学の子は何て言った？','「余った席、わたしが座ってもいいですか」って。手帳を両手でぎゅっと抱えてた。','あの子、緊張してるかな？','うん。わたしも最初、声をかけるまでに何度も息を吸ったよ。隣に座ってくれる子がいるといいね。']
  ]}
 ];
 const at=(r,p=r.talkPick)=>files[r.c].voices[p]?p:files[r.c].first;
 const by=(r,who=r.talkLead)=>who===0||who===1?who:r.lead;
 function exchange(r,p,who){
  const [npc,sol,answer,serena,reply]=files[r.c].voices[at(r,p)];
  return {npc,question:by(r,who)?serena:sol,reply:by(r,who)?reply:answer};
 }
 function preview(){
  const f=files[g.c],cs=current();
  return `<div class="rqPhoto">
    <button data-act="rqZoom" aria-label="事件の挿絵を拡大">${frame('chapter'+(g.c+1),0)}
     <span class="rqMoment">${f.where}　／　${f.when}</span><span class="rqGlass">${icon('lens')}</span>
    </button></div>
    <div class="rqGoal"><h2>${ep[g.c]}</h2><p>${cs.goal}</p>
    <div class="rqMystery">${icon('lens')}<b>${cs.mainQuestion}</b></div></div>`;
 }
 function people(p,who,review){
  const f=files[g.c],talk=exchange(g,p,who);
  const seats=f.voices.map(([id],i)=>`<button type="button" data-act="rqPerson:${i}" aria-pressed="${i===p}">
    <span class="rqPortrait" style="background-image:url(assets/panel${g.c}.jpg);background-position:${i*50}% 13%"></span>
    <b>${cast[id]}</b></button>`).join('');
  const askers=[0,1].map(id=>`<button type="button" data-act="rqAsk:${id}" aria-pressed="${who===id}">${Players.expression(id,'',id?0:2)}${cast[id]}</button>`).join('');
  return `<div class="rqWhom"><b>関係者の声</b><small>顔を選んで質問</small></div>
    <div class="rqSeats">${seats}</div>
    <div class="rqSwitch"><small>質問する人</small>${askers}</div>
    <div class="rqTalk" aria-live="polite"><b>${talk.question}</b><p><strong>${cast[talk.npc]}</strong>「${talk.reply}」</p></div>
    ${review?'':`<div class="rqStart">${bt('rqInterview:'+p,`<span class="rqWide">${cast[talk.npc]}に聞き込む</span><span class="rqNarrow">この人に聞く</span>`)}${gold('investigate','現場を調べる','lens')}</div>`}`;
 }
 function brief(){
  const content=`<section class="rqSpread">
    <div class="rqLeft">${preview()}</div>
    <div class="rqRight paper">${people(at(g),by(g),false)}</div>
   </section><div class="rqFoot">${chip('againIntro','導入を読み直す','book')}<span>現場３か所を調べ、３人に話を聞こう。順番は自由だよ。</span></div>`;
  draw(pics[g.c],header(`第${g.c+1}話　依頼`)+content,'rqScene');
 }
 let review=null;
 function showReview(tab){
  review={tab,p:at(g),who:by(g)};
  paintReview();
 }
 function paintReview(){
  modal(`第${g.c+1}話　依頼`, `<div class="rqSpread rqReview">
   <div class="rqLeft">${preview()}</div><div class="rqRight">${people(review.p,review.who,true)}</div></div>
   <div class="actions">${chip('notes:'+review.tab,'手帳に戻る','book')}${bt('rqRead:0','導入を読む')}${gold('close','ゲームに戻る')}</div>`);
 }
 // A read-only replay. Never seek the active story or touch the investigation state.
 function read(page){
  const lines=intro(),entry=lines[page];
  if(!entry)return;
  const [id,line,effect]=entry,last=page===lines.length-1;
  const event=lines.findIndex(l=>l[2]);
  const image=page<event?chapterImage(g.c):frame('chapter'+(g.c+1),0);
  modal(`第${g.c+1}話　導入`, `<section class="rqReplay"><div class="rqFrame">${image}${effect?`<b>${effect}</b>`:''}</div>
    <div class="rqLine" aria-live="polite">${Players.expression(id,line)}<span><b>${cast[id]||'放課後'}　${page+1} / ${lines.length}</b>${line}</span></div>
    <div class="actions">${chip('rqReturn','依頼に戻る')}${bt('rqRead:'+(page-1),'前へ','','btn',!page)}${last?gold('notes:'+review.tab,'手帳へ'):gold('rqRead:'+(page+1),'次へ')}</div>
   </section>`);
  pop.querySelector('.gold').focus({preventScroll:true});
 }
 function change(a,i){
  const dialog=pop.open&&pop.querySelector('.rqReview');
  const box=(dialog||app).querySelector('.rqRight');
  if(!box)return;
  const isPerson=a==='rqPerson';
  const p=isPerson?i:dialog?review.p:at(g),who=isPerson?(dialog?review.who:by(g)):i;
  if(!files[g.c].voices[p]||![0,1].includes(who))return;
  if(dialog)Object.assign(review,{p,who});
  else if(g.stage==='brief'){
   g.talkPick=p;g.talkLead=who;save();
  }else return;
  box.innerHTML=people(p,who,!!dialog);
  box.querySelector(`[data-act="${a}:${i}"]`).focus({preventScroll:true});
 }
 function act(a,i){
  switch(a){
   case 'rqPerson':case 'rqAsk':change(a,i);break;
   case 'rqInterview':if(g.stage==='brief'&&current().ids[i]!=null)look(i,true);break;
   case 'rqReview':showReview(i);break;
   case 'rqRead':if(review)read(i);break;
   case 'rqReturn':if(review)paintReview();break;
   case 'rqZoom':{
    const back=pop.open&&pop.querySelector('.rqReview')?'rqReturn':'close';
    const pic=frame('chapter'+(g.c+1),0);
    modal(ep[g.c],`<div class="keyPrint">${pic}</div><div class="actions">${gold(back,'依頼に戻る')}</div>`);
    break;
   }
  }
 }
 return {files,at,by,exchange,brief,act};
})();
if(typeof module!=='undefined')module.exports=Requests;
