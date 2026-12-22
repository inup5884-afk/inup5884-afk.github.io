"use strict";
// The last afternoon. The player picks how to spend it; who is there, who is
// still missing and how the first-year's riddle goes decide which ending follows.
// g.finale holds the scene in progress and g.finales the endings seen in any round.
const Finale=(()=>{
 const anchors=typeof module!=='undefined'?require('./cases.js').cases.map(c=>c.ids[0]):cases.map(c=>c.ids[0]);
 const ways=['扉を開けて待つ','みんなで写真を撮る','一年生の謎を解く'];
 // Title, closing text, and the line shown afterwards in the club room.
 const endings=[
  ['次のノック','部員の席は全部うまったのに、ソルとセレナはまた椅子を借りに行った。扉の向こうには、きっと次の誰かがいる。','扉の横に、借りてきた椅子が一脚。今日も誰かが、廊下で靴ひもを結び直している。'],
  ['いつもの足音','用事のない放課後に、来てくれる人がいる。ソルとセレナは手帳の予定の欄に、何も書かずに丸をつけた。','扉は少しだけ開けてある。聞き覚えのある足音に、二人はそろって顔を上げた。'],
  ['途中だった話','間違えた推理は消せない。でも、話の続きなら始められる。はさんだままのしおりを、ソルとセレナはそっと抜いた。','手帳から抜いたしおりが、机の上に一枚。次の話も、最後まで聞くために取ってある。'],
  ['二人と一脚','写真の裏に、セレナがさっきの言葉を書いた。「あとひとりぶん」。その下にソルが、日付と、小さな肉球を描きたした。','壁には、二人と空いた椅子の写真。隣には、次の一枚を貼る場所が空けてある。'],
  ['少しずつ埋まる写真','端が空いた写真を、部室の壁に貼った。続きの一枚が、いつでも隣に並べられるように。','壁の写真は、端が少し空いている。通るたびに、誰かがそこを指さして笑う。'],
  ['はみ出した一枚','少しぶれていて、誰かの耳は切れている。それでも全員が、この一枚がいいと言った。','はみ出した耳が誰のものか。写真の前で、十四人の推理はまだまとまらない。'],
  ['三人目の影','影の正体は、いつか来る子のためのコートだった。今はもう、その子の肩にかかっている。','帽子かけには、名札が一枚ふえた。三時半、床に伸びる影も、ちゃんと三人ぶん。'],
  ['小さな名探偵','答えを出したのは、いちばん新しい探偵だった。ソルとセレナは、手帳に「先生」と書いて怒られた。','机の上に、一年生の手帳が開いてある。次のページの見出しは「なぞ、その二」。']
 ];
 const clues=[
  ['天気','晴れの三日は、影が三つ。くもりの日は、何時に見ても影は二つ。'],
  ['足もと','三つ目の影の足もとは、一本の棒みたいに細い。すぐ横に、窓の格子の影がある。'],
  ['動き方','窓の格子の影と一緒に、少しずつ右へずれる。三十分のあいだ、頭もそでも、一度も揺れない。']
 ];
 const answers=['窓ぎわの帽子かけに日が当たった','カーテンの裏に誰かが隠れていた','床に古いしみが残っていた'];
 const misses=['','どんなにじっと隠れていても、三十分のあいだには少し揺れるよ。それに人の足なら、一本の棒には見えないはず。','床のしみなら、くもりの日にも見えるし、右へずれたりしないはず。'];
 // First-time visitors: a friend who only drops by, and someone returning after a talk that broke off.
 const friendLines={
  2:'廊下のこの床だけ、踏むと「ド」の音がするの。ふふ、見つけちゃった。もう一回だけ踏んでから、入るね。',
  3:'通りがかっただけなの。……って言いながら、しおりを三枚も持ってきちゃった。ここの本棚に合うの、選んでくれる？',
  4:'おやつの決まりをノートにまとめてきたの。第一条、半分こは必ず公平に。……サイン、お願いできるかしら。',
  5:'前を通ったら、扉が開いてたからさ。レンズのキャップ、ここで落としたかも。……探すだけ、探すだけだから。',
  6:'おーい、開いてる！？　パンを買いすぎてさ、ひとつ余ってるんだ。中で食おうぜ！',
  10:'ポケットに、ねじが一本余っててさ。どこのだろうって考えてたら、ここの扉の前にいたんだ。',
  12:'見回りで通っただけだよ。……って言いたいけど、手には紙袋。余ったクッキーの係に、立候補していい？',
  9:'あのね、この廊下、お茶のいい匂いがするの。ここで深呼吸してから入るね。いち、にの……さん。',
  7:'さっき面白いもの見つけたのに、ここまで走ったら忘れちゃった！　中で思い出すから、入っていい？',
  8:'勝負に来たんじゃないわよ。大福を二つ買ったら、おまけでもう一つ。三つなら、ちょうどいい人数でしょう？'
 };
 const apartLines={
  2:'あの日のわたし、声がずっと小さかったよね。今日は深呼吸を四拍、数えてきたの。……ごめん、あと四拍だけ待って。',
  3:'あれから、読みかけの本が一ページも進まないの。しおりはずっと同じところ。続き、ここで読んでもいい？',
  4:'あの日の私、意地になっていたわ。ノートの隅に「話したい」って三回書いて、全部消したの。四回目は、口で言うわね。',
  5:'廊下の角で、一回引き返した。……カメラは置いてきたよ。持ってると、また後ろに隠れるからさ。',
  6:'あの日のこと、まだもやもやしててさ。リオにパンを渡されて、「食べてから行ってこい」って。……半分、残してきた。',
  10:'あの日のこと、頭の中で何度も分解したんだ。でも、一人だと組み立て直せなくて。……手伝ってくれるかな。',
  12:'話すことを三枚も書いてきたんだ。でも、読み上げたら会議みたいになるね。……しまうから、普通に話してもいい？',
  9:'あの日から、お菓子を半分だけ残す癖がついちゃったの。また話せたら、すぐ分けられるように。……今日、持ってきたよ。',
  7:'ここまで走ってきたのに、扉の前で足が止まっちゃった。ねえ、三つ数えてくれる？　そしたら、ちゃんと話すから！',
  8:'あの日の続きを、ずっと頭の中で一人で指していたの。でも、相手がいないと終わらないのね。……次は、あなたたちの番よ。'
 };
 const photo={
  2:'シャッターの音、ちょっと「ファ」に聞こえない？　かけ声もそろえようよ。せーの、ド、ミ、ソ！',
  3:'この写真、いつか本にはさむの。だから背表紙みたいに、まっすぐ並んでね。……あ、わたしが曲がってる。',
  4:'写真の題名を考えたの。『机、足りず』。……だめ？　次の案は『お菓子係、大勝利』よ。',
  5:'撮られる側って、手をどこに置けばいいんだ？　……ポケット？　いや、それだと偉そうだな。',
  6:'ちょっと待った、腹の音が写真に入るかも！　……入らないか。じゃあ全力で笑うぞ！',
  7:'わたし、いちばん端がいい！　……あ、でも、ど真ん中も捨てがたい！　うわあ、迷う！',
  8:'並び順で勝負、なんて言わないわ。今日は引き分けで、みんないちばん前。ほら、もっと詰めて！',
  9:'わたし、写真だといつも目をつぶっちゃうの。だから、うんと開けておくね。……どう？　こわい顔になってない？',
  10:'ごめん、ポケットのねじがじゃらじゃら鳴ってる。写らないよね？　……うん、音は写らない。',
  11:'兄ちゃんの顔、緊張で変なんだけど。……あ、俺もか。じゃあ、最初から思いっきり変な顔にしない？',
  12:'撮り終わったら、裏に日付と名前を書く係、僕がやるよ。議題は「誰が真ん中か」。……誰も手を挙げないね。',
  13:'レン、襟がねじれてる！　はい、直った。……え、わたしも？　こういうの、自分じゃ気づかないんだよね。'
 };
 const teamOf=c=>c===4?[6,11]:c===5?[10,13]:[anchors[c]];
 const waiting=(r,end)=>r.results.filter(x=>x.end===end&&!r.members.includes(anchors[x.c]));
 const count=r=>r.members.length;
 function manner(r){
  const all=r.results.flatMap(x=>Object.values(x.bonds||{}));
  const trust=all.includes('trust'),fair=all.includes('fair');
  return trust&&fair?'both':trust?'trust':fair?'fair':'';
 }
 // Someone whose talk broke off comes before a friend who only stops by.
 function visitor(r){
  const apart=waiting(r,'BAD'),list=apart.length?apart:waiting(r,'GOOD');
  if(!list.length)return null;
  const row=list[(r.finaleRuns||0)%list.length];
  return {id:anchors[row.c],c:row.c,apart:apart.length>0};
 }
 function resolve(r,way,missed=false){
  if(way===0){const v=visitor(r);return !v?0:v.apart?2:1}
  if(way===1)return count(r)<=2?3:count(r)<14?4:5;
  return missed?7:6;
 }
 function opening(r){
  const n=count(r),apart=waiting(r,'BAD'),near=waiting(r,'GOOD'),way=manner(r);
  const lines=[[null,'見学会から数日。最後の事件の記録をとじると、放課後のチャイムが鳴った。']];
  if(n<=2)lines.push([1,'今日も二人だね。……静かだと、時計の音までよく聞こえる。']);
  else if(n<14)lines.push([1,`最初は二人だったのに、もう${n}人。お茶の缶、また空っぽになっちゃった。`]);
  else lines.push([1,'十四人ぶんのお茶って、もうお鍋でわかしたほうが早いよね？']);
  if(apart.length)lines.push([0,`話の途中で別れたままの子が、${apart.length}人いる。手帳のそのページには、まだしおりをはさんであるんだ。`]);
  else if(near.length)lines.push([0,`協力してくれた子が、あと${near.length}人。いつも用事が済むと「またね」で終わっちゃうんだよな。`]);
  else lines.push([0,'見て、手帳の名簿。もう空いてる欄がないんだ。みんな、ここにいるんだな。']);
  if(way)lines.push([1,{trust:'仲間が事件に関わった日、信じて任せたよね。待ってる間、わたし、ずっとペンを回してた。',
   fair:'仲間が事件に関わった日も、みんなと同じように聞いたよね。わたし、手帳を持つ手が汗だらけだったよ。',
   both:'仲間を信じて任せた日も、みんなと同じように聞いた日もあったね。どっちも、すごく迷ったなあ。'}[way]]);
  lines.push([null,'扉から一年生が顔を出した。胸には小さな手帳。「あの、今日は最終下校まで開いてますか？」']);
  lines.push([r.lead,r.lead?'もちろん！　まだ一時間もあるよ。ね、何をして過ごそうか。':'うん、あと一時間ある。さて、何をして過ごそうか。']);
  return lines;
 }
 // Up to three members speak, starting from a different one each time.
 function crowd(r){
  const list=r.members.filter(n=>n>1&&photo[n]),k=r.finaleRuns||0;
  return list.map((_,i)=>list[(i+k)%list.length]).slice(0,3).map(n=>[n,photo[n]]);
 }
 function scene(r,f){
  if(f.way===0&&f.end===0)return [
   [null,'扉を開けて、三分。聞こえるのは、部室の中の話し声ばかり。'],
   [0,'来るはずの子は、もうみんな中にいるからね。'],
   [null,'一年生が廊下をのぞいて、小声で言った。「友達が、角のところで三回も靴ひもを結び直してます」'],
   [1,'わかる！　わたしも、入る前に前髪を三回直したもん。'],
   [0,'呼んでおいで。椅子なら、僕が借りてくる。'],
   [null,'小さなノックが、二回。みんなが息をひそめて、それからいっせいに吹き出した。']];
  if(f.way===0&&f.end===2)return [
   [null,'扉を開けたまま待った。'+(count(r)>2?'部室のおしゃべりが、いつもより少しだけ小さい。':'ページをめくる音だけがする。')],
   [1,'来てくれるかな。……ううん。来なくても、開けておこう。'],
   [null,'廊下で足音が止まった。遠ざかって、また戻ってくる。'],
   [f.guest,apartLines[f.guest]],
   [0,'あの日は、僕らの答えを先に言ってしまった。今日は、最後まで聞くよ。'],
   [1,'座っても、立ったままでもいいからね。お茶、熱いのとぬるいの、どっちがいい？'],
   [null,'椅子の脚が、床で小さく鳴った。話は、最終下校のチャイムまで続いた。']];
  if(f.way===0)return [
   [null,'扉を開けて待つと、五分もしないうちに、聞き覚えのある足音がした。'],
   [f.guest,friendLines[f.guest]],
   [1,'ちょうどよかった！　今、お湯がわいたところ。'],
   [0,'用事がなくても寄っていいんだ。用事がない日のほうが、長くいられるだろ？'],
   [null,'扉のところで一度立ち止まり、それから、空いた椅子の隣にかばんが置かれた。']];
  if(f.way===1&&f.end===3)return [
   [1,'二人だと、どこに立っても、なんだかすかすかするね。'],
   [0,'じゃあ、椅子も一緒に写そう。真ん中に、一脚。'],
   [null,'一年生がカメラを構えた。「もう少し右です。……あ、誰か座ってるみたいに見えます」'],
   [1,'「あとひとりぶん」だもんね。ソル、もっと笑って！'],
   [null,'カシャッ。空いた椅子の両側で、二人は同じほうを見て笑っている。']];
  if(f.way===1&&f.end===4)return [
   [1,'みんな、もうちょっと寄って！　椅子は真ん中ね。'],
   ...f.crowd.map(n=>[n,photo[n]]),
   [0,'端は少し空けておこう。次に撮るとき、続きから並べるように。'],
   [null,'一年生がシャッターに指をかけた。「端、空いてますよ？」二人は、そろってうなずいた。カシャッ。']];
  if(f.way===1)return [
   [null,'タイマーは十秒。十四人が、いっせいに動いた。'],
   ...f.crowd.map(n=>[n,photo[n]]),
   [0,'待って、僕の場所がない！'],
   [1,'こっち！　早く早く、あと三秒！'],
   [null,'カシャッ。一年生まで腕を引かれて真ん中にいる。端には、はみ出した誰かの耳。']];
  if(f.step==='scene')return [
   [null,'一年生が手帳を開いた。「部室の床の影が、三時半に二つから三つになるんです。四時には、また二つに戻ります」'],
   [1,'えっ、わたしたちのほかに、誰か立ってるってこと！？'],
   [null,'「どの日も、部屋にはソルさんとセレナさんの二人だけでした。扉の窓から見てたんです」'],
   [1,'窓ぎわにあるのは、長いカーテンと帽子かけくらいだよね。……うう、ちょっとぞくっとした。'],
   [0,'時刻だけじゃなく、天気も書いてある。いい記録だね。一緒に読んでもいい？']];
  const coat=[1,'あっ、それ、わたしだ！　見学の子が寒くないように、予備のコートと帽子をかけておいたの。'];
  return f.end===6?[
   [0,'日が窓に届くのは三時半。四時には校舎の向こうに隠れる。その間だけ、帽子かけの影が床に伸びるんだ。'],
   coat,
   [null,'一年生がコートのそでを持ち上げると、三人目の影が、床の上で手を振った。'],
   [null,'「わたしも、解くほうの人になれますか」'],
   [0,'もうなってるよ。くもりの日まで調べたのは、君だろ？'],
   [1,'じゃあ、このコートは今日から君の！　帽子かけ、名札をつけておくね。']]:[
   [null,'「あの……」一年生が、窓ぎわを指さした。「足が一本で、ぜんぜん揺れなくて、晴れの日だけ。あれじゃないですか？」'],
   [0,'帽子かけだ。日が届く三時半から四時の間だけ、影が床に伸びる。……先に言われちゃったな。'],
   coat,
   [null,'一年生は手帳に大きな丸をつけた。鉛筆の先が、うれしそうにはねている。'],
   [1,'ねえ、次の謎もある？　今度は、わたしたちが手伝う番！']];
 }
 // A damaged scene falls back to the club room instead of stopping the game.
 function sound(f){
  if(['open','pick'].includes(f?.step))return true;
  if(!ways[f?.way]||(f.way===0&&[1,2].includes(f.end)&&!friendLines[f.guest])||(f.way===1&&!Array.isArray(f.crowd)))return false;
  if(f.step==='scene')return f.way===2||!!endings[f.end];
  if(f.step==='puzzle')return f.way===2&&Array.isArray(f.order);
  return ['close','card'].includes(f.step)&&!!endings[f.end];
 }
 const active=r=>!!r&&r.stage==='final'&&r.results.length>=10&&sound(r.finale);
 const reading=r=>active(r)&&['open','scene','close'].includes(r.finale.step);
 const lines=r=>r.finale.step==='open'?opening(r):scene(r,r.finale);
 function choose(r,way){
  if(!active(r)||r.finale.step!=='pick'||![0,1,2].includes(way))return null;
  const v=visitor(r);
  return {step:'scene',way,end:way===2?null:resolve(r,way),...(way===0&&v?{guest:v.id,c:v.c}:{}),...(way===1?{crowd:crowd(r).map(l=>l[0])}:{})};
 }
 function next(r){
  const f=r.finale;
  if(f.step==='open')return {step:'pick'};
  if(f.step==='scene'&&f.way===2)return {...f,step:'puzzle'};
  return {...f,step:'card'};
 }
 const seen=r=>[...new Set(r.finales||[])].filter(i=>endings[i]);
 function start(){commit({finale:{step:'open'},page:0,walk:null})}
 function forward(){
  const f=next(g);
  commit({finale:f,page:0,...(f.step==='card'?{finaleRuns:(g.finaleRuns||0)+1,finales:[...new Set([...seen(g),f.end])]}:{})});
  if(f.step==='card')orchestra.cue('join');
 }
 const pic=()=>g.finale.way===0?still('chapter10',0):count(g)>=8?'loc8':count(g)>=4?'loc7':'room';
 function pick(){
  const all=!visitor(g),n=count(g),got=seen(g);
  const notes=[all?'部員は全員そろった。次に来る誰かを待つ':'まだ部室に来ていない子がいる。扉を閉めずに待つ',
   n<=2?'二人と、空いた椅子を一緒に写す':`部員${n}人で、今日の一枚を残す`,'手帳にある「三人目の影」の正体を考える'];
  const done=[got.includes(resolve(g,0)),got.includes(resolve(g,1)),got.includes(6)||got.includes(7)];
  draw('evening',header('終章')+`<section class="panel paper arrive fnDesk"><div class="over">最後の放課後</div><h2>あと一時間、どう過ごす？</h2>
   <div class="list">${ways.map((t,i)=>bt('fnWay:'+i,`<span><b>${n<=2&&i===1?'二人で写真を撮る':t}${done[i]?'　✓':''}</b>${notes[i]}</span>`,['home','heart','lens'][i],'item')).join('')}</div>
   <p class="dim bdNote">結末は、これまでの関係と推理で変わります。あとから選び直せます。　見た結末 ${got.length} / ${endings.length}</p></section>`);
 }
 function puzzle(){
  const f=g.finale;
  draw(pic(),header('終章　三人目の影')+`<section class="panel paper arrive fnDesk"><div class="over">一年生の手帳</div><h2>三時半にあらわれる影の正体は？</h2>
   <div class="fnClues">${clues.map(([t,x])=>`<div class="crNote"><b>${t}</b>${x}</div>`).join('')}</div>
   ${f.wrong?`<div class="crPoint" role="status">${Players.expression(1-g.lead,'',2)}<span><b>${cast[1-g.lead]}</b>${misses[f.wrong]}</span></div>`:''}
   <div class="list">${f.order.map(i=>bt('fnSolve:'+i,answers[i],'lens','item',!!f.tried?.includes(i))).join('')}</div></section>`);
 }
 function card(){
  const f=g.finale,[title,text]=endings[f.end],got=seen(g);
  const letter=f.guest!=null&&!g.members.includes(f.guest);
  draw(pic(),header('終章')+`<section class="panel paper arrive fnDesk fnCard"><div class="over">最後の放課後　／　${ways[f.way]}</div><h2>${title}</h2>
   <p class="leadline">${text}</p>
   ${f.guest!=null?`<div class="crPoint">${face(f.guest)}<span><b>${teamOf(f.c).map(n=>cast[n]).join('・')}</b>${letter?'部室に手紙が届いています。返事を書くと、部員として迎えられます。':'部員として、この部室の仲間になりました。'}</span></div>`:''}
   <div class="fnList" role="group" aria-label="終章の結末">${endings.map(([t],i)=>`<span class="${got.includes(i)?'on':''}">${got.includes(i)?t:'？？？'}</span>`).join('')}</div>
   <p class="dim bdNote">終章の結末　${got.length} / ${endings.length}</p>
   <div class="actions">${letter?bt('recover:'+f.c,'手紙を読む','heart'):''}${bt('fnBack','過ごし方を選び直す')}${gold('fnLeave','部室へ','home')}</div></section>`,f.way===0?'storyScene':'dusk');
 }
 function show(){
  const f=g.finale;
  if(reading(g))return story(lines(g),f.step==='open'?'evening':pic(),'終章　最後の放課後');
  if(f.step==='pick')return pick();
  if(f.step==='puzzle')return puzzle();
  card();
 }
 function act(a,i){
  if(a==='fnStart'){if(g.stage==='final'&&g.results.length>=10&&!g.walk)start();return}
  if(!active(g))return;
  const f=g.finale;
  switch(a){
   case 'fnWay':{const to=choose(g,i);if(to)commit({finale:{...to,...(i===2?{order:shuffled()}:{})},page:0});break}
   case 'fnSolve':
    if(f.step!=='puzzle'||!answers[i]||f.tried?.includes(i))break;
    if(i===0){orchestra.cue('clue');commit({finale:{...f,step:'close',end:resolve(g,2,!!f.wrong)},page:0})}
    else{orchestra.cue('alert');commit({finale:{...f,wrong:i,tried:[...(f.tried||[]),i]}})}
    break;
   case 'fnBack':if(f.step==='card')commit({finale:{step:'pick'},page:0});break;
   case 'fnLeave':if(f.step==='card')commit({finale:{end:f.end},page:0});break;
  }
 }
 // The last ending chosen stays visible in the club room.
 const after=r=>endings[r.finale?.end]?.[2]||'';
 const entry=()=>g.results.length>=10?bt('fnStart',seen(g).length?`最後の放課後　${seen(g).length}/${endings.length}`:'最後の放課後','paw'):'';
 function progress(r){
  return {open:'最後の放課後の始まり',pick:'最後の放課後 ・ 過ごし方を選ぶ',puzzle:'最後の放課後 ・ 影の正体を考える',card:'最後の放課後の結末'}[r.finale.step]||'最後の放課後 ・ '+ways[r.finale.way];
 }
 return {endings,answers,misses,friendLines,apartLines,photo,ways,waiting,visitor,resolve,opening,scene,choose,next,active,reading,lines,seen,after,entry,progress,forward,show,act};
})();
if(typeof module!=='undefined')module.exports=Finale;
