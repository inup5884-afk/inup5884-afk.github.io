"use strict";
const MentorLab=(()=>{
 const mins=[1,2,5,10];
 const weigh=(p,coin)=>{const i=p.indexOf(coin);return i<0?'つり合う':i<p.length/2?'左が軽い':'右が軽い'};
 const take=n=>n%4||1;
 function bridge(pos,side,pick){
  if(!pick.length||pick.length>2||new Set(pick).size!==pick.length||!pick.every(i=>Number.isInteger(i)&&pos[i]===side))return null;
  return {pos:pos.map((k,i)=>pick.includes(i)?1-k:k),side:1-side,time:Math.max(...pick.map(i=>mins[i]))};
 }
 const start=()=>({sel:[],moves:[],turns:[],pos:[0,0,0,0],side:0,minutes:0,left:14});
 const timed=id=>id===7||id===8;
 const recorded=id=>id===3||timed(id);
 const numbers=xs=>xs.map(i=>i+1).join('・')||'―';
 function plates(pick){
  const size=pick.length/2;
  return `左 ${numbers(pick.slice(0,size))}　対　右 ${numbers(pick.slice(size))}`;
 }
 // Replay the actual choices, never the board drawn by the animation.
 function replay(id,turns,coin){
  if(!recorded(id)||!Array.isArray(turns)||turns.length>18)return null;
  const board=start();
  let result='';
  for(const p of turns){
   if(result||!Array.isArray(p)||!p.every(Number.isInteger))return null;
   if(id===3){
    if(p.length!==[6,2][board.turns.length]||new Set(p).size!==p.length||p.some(i=>i<0||i>8))return null;
    board.moves.push(`${plates(p)}　→　${weigh(p,coin)}`);
   }else if(id===7){
    const [k]=p;
    if(p.length!==1||k<1||k>3||board.left<k)return null;
    board.left-=k;
    const reply=board.left?take(board.left):0;
    board.left-=reply;
    board.moves.push(`あなた ${k} 粒　${reply?'先生 '+reply+' 粒':'最後の一粒！'}　残り ${board.left} 粒`);
    if(!board.left)result=reply?'lost':'won';
   }else{
    const t=bridge(board.pos,board.side,p);if(!t)return null;
    board.minutes+=t.time;
    board.moves.push(`${board.side?'←':'→'} ${p.map(i=>mins[i]+'分').join(' と ')}　計 ${board.minutes}分`);
    board.pos=t.pos;board.side=t.side;
    if(board.minutes>17)result='lost';
    else if(t.pos.every(Boolean))result='won';
   }
   board.turns.push(p.slice());
  }
  return {board,result};
 }
 // Before 2.17 the printed lines were the only record of a move.
 function restore(s){
  if(!recorded(s.id))return [];
  let turns=s.turns;
  if(!Array.isArray(turns)){
   if(!Array.isArray(s.moves)||s.moves.length>18||s.moves.some(m=>typeof m!=='string'))return null;
   turns=s.moves.map(m=>{
    if(s.id===3)return (m.match(/\d+/g)||[]).map(j=>Number(j)-1);
    if(s.id===7)return [Number(m.match(/^あなた (\d+)/)?.[1])];
    return (m.split('計')[0].match(/\d+/g)||[]).map(j=>mins.indexOf(Number(j)));
   });
   // The old sweets game didn't log the player's final move.
   if(s.id===7&&!s.left&&s.won!==undefined){
    const left=replay(7,turns)?.board.left;
    if(left>0&&left<=3)turns.push([left]);
   }
  }
  const b=replay(s.id,turns,s.coin)?.board;
  return b&&b.left===s.left&&b.minutes===s.minutes&&b.side===s.side&&b.pos.every((v,i)=>v===s.pos[i])?turns:null;
 }
 const questions=[
  '',
  '札が一枚だけ本当なら、同じ文が二枚あるとき、その二枚はどうなるかな？',
  'まず緑をどちらかの端に置いてみて。赤の席は取っておける？',
  '左右の皿に置かなかった月にも、番号をつけて考えよう。',
  '鏡に向かって右手を上げると、向こうの子はどちらの手を上げる？',
  '「同じ」と「別」を足すと、その行の数字がいくつ含まれるかわかるよ。',
  '丸が描かれていないと決まっている札は、調べる必要があるかな。',
  '自分の番に何粒残っていれば、次の一手で必ず勝てる？　逆に、絶対に勝てないのは？',
  'いちばん遅い猫が渡る間、誰を一緒に歩かせても到着時刻は変わらないよ。',
  '条件を一つ足すたびに、月以外でどの札が消えるか調べよう。'
 ];
 // One reply for each tempting but invalid argument.
 const replies=[
  null,
  ['赤の札だけかな？　青に書いてある文も読んでみて。','赤と青の札は数えたね。鍵が赤なら、白の「青にない」はどうなる？',null],
  [null,'緑の位置は右端でもいいのかな。赤を置けるか試してみよう。','席は四つ。位置が決まっている二人を先に座らせてみて。'],
  ['四枚ずつ量ってつり合えば、お皿の外に残る月は何枚かしら？',null,'同じ重さの月は八枚ね。候補を最後の一回でどう分けるかが問題よ。'],
  [null,'鏡の中でも長針は長いまま。入れ替わるのは左右よ。','時計は正確よ。写真の向きを戻して考えましょう。'],
  ['４が先頭に来ないことはわかるわ。でも、それで５を除けるかしら？','「同じ０」なら、むしろ５が最後にあることはないはずよ。',null],
  ['私が約束したのは、丸が出たときのこと。逆向きの約束もしたかしら？',null,'今の質問は４の裏に三角があった場合よ。その一枚について考えてみて。'],
  ['残り十粒ね。私が二粒取ったら、あなたには八粒。これでいい？','九粒を私に渡すの？　一粒だけ取って返すと、残りはいくつ？',null],
  ['ランタンがあれば、同じ猫が何度でも戻れるわ。',null,'回数の制限はないの。二匹いっしょに歩くと、何分を節約できるか考えて。'],
  [null,'星の札の印を見て。丸い印という条件を満たすかしら？','花の札には、数字がいくつと書いてある？']
 ];
 function hint(s,fallback){
  if(s.id===3&&s.turns?.length===1)return '軽い皿の三枚、つり合ったなら皿の外の三枚。その中から一枚ずつ左右へ。結果を「手順」で見返せるよ。';
  if(s.id===3&&s.turns?.length===2)return '二回とも結果と矛盾しない月を探して。一枚に絞れないときは、同じ月のまま量り直せるよ。';
  if(s.id===7){
   const k=s.left%4;
   return k?`今は${s.left}粒。${k}粒取れば、${s.left===k?'ここで勝てるよ。':`先生に${s.left-k}粒を渡せる。先生と自分の取る数を足して四にしよう。`}`:'四の倍数を渡されたね。先生が間違えない限り勝てない。手順を戻して、先に四の倍数を渡そう。';
  }
  if(s.id===8&&s.turns?.length)return '５分と１０分の猫が一緒に渡るとき、右岸に速い猫が一匹待っていれば、その子が戻れるよ。間に合わないときは手順を戻そう。';
  return fallback;
 }
 return {mins,bridge,take,weigh,start,recorded,timed,numbers,replay,restore,questions,replies,hint};
})();
if(typeof module!=='undefined')module.exports=MentorLab;
