"use strict";
const PressDesk=(()=>{
 const issues=typeof module!=='undefined'?require('./bulletins.js'):Bulletins;
 const storage=n=>'afterschool.mystery.press.v1.'+n;
 const stages={read:'原稿を読む',proof:'資料を突き合わせる',edit:'訂正文を選ぶ',done:'校了',extra:'十枚目の原稿'};
 const final=[
  ['放課後　印刷室','九枚目の原稿が印刷機に吸い込まれた。もう一枚、下から薄い紙がすべり落ちる。',0],
  ['書記 アオイ','あ、それだけは読まないで！　……って、もう赤鉛筆を持ってる。早いわね。',1],
  ['ソル','「本日をもって、書記を交代します。九つの記事に誤りが見つかったため」。これ、いつ書いたの？',0],
  ['書記 アオイ','昨日。あんなにたくさん話を聞いたのに、書くとどうしても、誰かの言葉がこぼれてしまうの。',1],
  ['セレナ','でも、どの記事にも、間違いを直せるだけの資料がちゃんとついてたよ。集めたの、誰だっけ？',2],
  ['書記 アオイ','……私。ひとつ訂正してもいい？　交代するのは、原稿を最後に読む係。次は私に読ませて。',2],
  ['翌日の放課後','部室に届いた新聞のすみっこに、小さな募集記事。「校正係、あと二名。赤鉛筆は、こちらで用意します」',3],
  ['ソルとセレナ','「応募します！」　二人の指が、今度は同じ赤鉛筆に伸びた。',2]
 ];
 const fresh=()=>({step:'read',picks:[],won:false});
 function matches(n,picks){
  const proof=issues[n]?.proof;
  return !!proof&&Array.isArray(picks)&&picks.length===proof.length&&proof.every(k=>picks.includes(k));
 }
 function normalize(n,s){
  const c=issues[n];
  if(!c||!s)return fresh();
  const won=s.won===true;
  if(s.step==='done'&&won)return {step:'done',picks:c.proof.slice(),won};
  if(s.step==='edit'&&matches(n,s.picks))return {step:'edit',picks:s.picks,won};
  if(s.step==='proof'&&Array.isArray(s.picks)&&s.picks.length<=c.proof.length&&new Set(s.picks).size===s.picks.length&&s.picks.every(v=>Number.isInteger(v)&&c.records[v]))return {step:'proof',picks:s.picks,won};
  return {...fresh(),won};
 }
 function load(n){
  try{return normalize(n,JSON.parse(localStorage.getItem(storage(n))))}catch{return fresh()}
 }
 const total=()=>issues.slice(1).filter((_,i)=>load(i+1).won).length;
 function mark(n){
  const p=load(n);
  return p.won?'<em class="pdMark">校了</em>':p.step==='read'?'':'<em class="pdMark pdMid">校正中</em>';
 }
 function entry(n){
  const s=load(n);
  return bt('pdOpen:'+n,s.step==='done'?'校了した記事':s.step==='read'?'生徒会の赤鉛筆':'校正の続き','book','btn pdEntry');
 }
 const ribbon=()=>{const k=total();return k===9?gold('pdExtra','十枚目の原稿','book'):`<span>生徒会の赤鉛筆　校了 ${k} / 9</span>`};
 const num=n=>String(n).padStart(2,'0');
 const correctIndex=n=>[null,0,1,1,0,1,0,0,1,0][n];
 let file=0,lead=0,s=null,page=0;
 function snapshot(){
  return {slot:Chamber.slots[file-1],round:0,chapter:0,stage:'press-'+s.step,label:'放課後通信・'+stages[s.step]};
 }
 const track=()=>({read:'mystery',proof:'trial',edit:'pursuit',done:'friends',extra:'friends'})[s.step];
 function update(change){
  Object.assign(s,change);
  try{
   s.won=s.won||load(file).won;
   localStorage.setItem(storage(file),JSON.stringify(s));
  }catch{toast('校正の記録を保存できません。この画面では続けられます。')}
 }
 const head=()=>`<div class="top letterHead pdHead"><span class="label">${icon('book')}放課後通信</span><div class="row">${soundButton()}${chip('chamber','事件一覧','home')}</div></div>`;
 const show=body=>draw(null,head()+body,'dusk studio20 pressStage');
 function versus(){
  return `<div class="pdFight" aria-hidden="true"><i style="background-position:${lead*100}% 0%"></i><i style="background-position:${s.step==='read'?0:100}% 100%"></i><b>VS</b><span>${cast[lead]}</span><span>書記 アオイ</span></div>`;
 }
 function submitButton(){
  const n=issues[file].proof.length;
  return gold('pdShow',`資料を示す　${s.picks.length} / ${n}`,'lens',s.picks.length!==n);
 }
 function desk(){
  if(s.step==='done')return printed();
  const c=issues[file],first=s.step==='read',edit=s.step==='edit',count=c.proof.length;
  const caption=first?'資料と食い違う一文を指摘しよう':edit?'資料から言える一文に書き直そう':`反論に答える資料を${count}枚選ぼう`;
  const speech=first?'印刷まであと少し。審議のあとに集めた資料と、原稿を読み比べてくれる？':edit?'待って、印刷を止めるわ！　それで、どう直せば正しく伝わる？':c.objection;
  const sentence=c.lines[c.error];
  const edits=[c.trap];edits.splice(correctIndex(file),0,c.correction);
  const docs=c.records.map(([name,body],k)=>{
   const selected=s.picks.includes(k),tag=first||edit?'div':'button';
   return `<${tag} class="pdDoc"${tag==='button'?` type="button" data-act="pdPick:${k}" aria-pressed="${selected}"`:''}><b><i>${selected?'✓':'ABCDE'[k]}</i>${name}</b><span>${body}</span></${tag}>`;
  }).join('');
  show(`<section class="pdDesk">
   <div class="pdSide">${versus()}
    <p class="pdSpeech"><b>アオイ</b>　${speech}</p>
    <div class="paper pdDraft"><div class="pdKicker">原稿 ${num(file)}　／　${c.title}</div>
     <h2>${caption}</h2>
     ${first?c.lines.map((t,i)=>bt('pdLine:'+i,`<i>${i+1}</i>${t}`,'','pdLine')).join(''):`<p class="pdStrike">${sentence}</p>`}
     ${edit?edits.map((t,i)=>bt('pdEdit:'+i,t,'','pdLine pdChoice')).join(''):''}
    </div>
   </div>
   <div class="pdDocs"><div class="spread"><h3>取材資料</h3>${chip('pdHint','相棒に相談','paw')}</div>
   ${docs}
   ${s.step==='proof'?`<div class="actions pdSubmit" aria-live="polite">${submitButton()}</div>`:''}
   ${edit?`<p class="pdNote">✓ は提示した資料</p>`:''}
   </div></section>`);
 }
 function feedback(title,body){
  modal(title,`<div class="item">${Players.expression(1-lead,'',2)}<span><b>${cast[1-lead]}</b>${body}</span></div><div class="actions">${gold('close','考え直す')}</div>`);
 }
 function printed(){
  const c=issues[file],k=total();
  const [photo,index]=file===2?['loveScenes',0]:file===7?['rainScenes',3]:
   [file<6?'caseLight':'caseSun',Testimony[file].image%4];
  show(`<section class="pdDesk pdPrinted"><div class="pdSide">
   <div class="sceneCrop"><div class="loveArt" style="background-image:url(assets/${photo}.webp);background-position:${index%2*100}% ${index>1?100:0}%"></div></div>
   ${c.reply.map(([who,t])=>`<div class="pdReply">${face(who)}<div><b>${cast[who]}</b><p>${t}</p></div></div>`).join('')}
  </div><div class="paper pdFinal"><div class="pdKicker">放課後通信　／　第 ${num(file)} 号</div>
  <h2>${c.title}</h2><strong>校了</strong>
  ${c.lines.map((t,i)=>i===c.error?`<p><em>${c.correction}</em></p>`:`<p>${t}</p>`).join('')}
  <div class="pdExplain">${Players.expression(lead,'',3)}<p>${c.reason}</p></div>
  <div class="actions">${chip('pdReset','もう一度')}${gold('chamber','事件一覧へ','book')}</div>
  <div class="pdProgress">${k===9?gold('pdExtra','十枚目の原稿','book'):`校了 ${k} / 9　◆　全９号で最後の原稿を解放`}</div></div></section>`);
 }
 function bonus(){
  const [who,t,img]=final[page];
  const end=page===final.length-1;
  const [sheet,index]=[['challengers',0],['rebuttal',3],['caseSun',3],['reasoning',0]][img];
  show(`<section class="letterNovel"><div class="sceneCrop"><div class="loveArt" style="background-image:url(assets/${sheet}.webp);background-position:${index%2*100}% ${index>1?100:0}%"></div></div>
   <button class="letterLine" data-act="${end?'chamber':'pdNext'}"><span><b>${who}</b>${t}</span><small>▼</small></button><div class="spread">${bt('pdPrev','前へ','','chip',page===0)}<span>十枚目の原稿　${page+1} / ${final.length}</span>${gold(end?'chamber':'pdNext',end?'一覧へ':'次へ','play')}</div></section>`);
 }
 function act(a,i){
  if(a==='pdOpen'){
   const r=issues[i]&&Chamber.load(i);
   if(!r?.ends.length){toast('先にこの事件の結末を一つ読もう。');return true}
   view='press';pop.close();file=i;lead=r.lead;s=load(file);desk();return true;
  }
  if(a==='pdExtra'){
   if(total()!==9)return true;
   view='press';pop.close();file=9;page=0;s={step:'extra'};bonus();return true;
  }
  if(view!=='press'||!a.startsWith('pd'))return false;
  const c=issues[file];
  switch(a){
   case 'pdHint':feedback('相棒に相談',s.step==='edit'?c.reason:c.hint);break;
   case 'pdLine':
    if(s.step!=='read')break;
    if(i!==c.error){orchestra.cue('alert');feedback('その一文は残せそう',`「${c.lines[i]}」<br>そこは資料と合っているよ。${c.hint}`);break}
    orchestra.cue('clash');update({step:'proof'});desk();break;
   case 'pdPick':{
    if(s.step!=='proof'||!c.records[i])break;
    const picked=s.picks.includes(i);
    if(!picked&&s.picks.length===c.proof.length){toast('選んだ資料をもう一度押すと外せます。');break}
    update({picks:picked?s.picks.filter(k=>k!==i):[...s.picks,i]});
    const el=app.querySelector(`[data-act="pdPick:${i}"]`);
    el.setAttribute('aria-pressed',String(!picked));el.querySelector('i').textContent=picked?'ABCDE'[i]:'✓';
    const submit=app.querySelector('.pdSubmit');
    submit.innerHTML=submitButton();
    break;
   }
   case 'pdShow':
    if(s.step!=='proof'||s.picks.length!==c.proof.length)break;
    if(!matches(file,s.picks)){orchestra.cue('alert');feedback('まだ説明が足りない',`${c.hint}<br>選んだ資料をもう一度押すと外せるよ。`);break}
    orchestra.cue('shock');update({step:'edit'});desk();break;
   case 'pdEdit':
    if(s.step!=='edit')break;
    if(i!==correctIndex(file)){orchestra.cue('alert');feedback('印刷はまだ早いよ',c.reason);break}
    orchestra.cue('join');update({step:'done',won:true});desk();break;
   case 'pdReset':if(s.step==='done'){update({step:'read',picks:[]});desk()}break;
   case 'pdNext':case 'pdPrev':
    if(s.step==='extra'&&final[page+(a==='pdNext'?1:-1)]){page+=a==='pdNext'?1:-1;orchestra.cue('paper');bonus()}break;
  }
  return true;
 }
 return {entry,mark,ribbon,track,snapshot,act,matches,normalize,load,total,correctIndex};
})();
if(typeof module!=='undefined')module.exports=PressDesk;
