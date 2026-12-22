'use strict';
// A bookmark only uses what the player has already seen. It never needs a truth index.
const Bookmarks=(()=>{
 const stages=['prologue','first','founding','hub','intro','brief','explore','snapshot','witness','outpost','question','probe','compare','battle','hearing','timeline','reason','rethink','amends','after','end','final'];
 const valid=r=>r?.version===1&&typeof r.name==='string'&&Array.isArray(r.members)&&[0,1].includes(r.lead)&&
  Number.isInteger(r.c)&&r.c>=0&&r.c<10&&stages.includes(r.stage)&&Array.isArray(r.results)&&Array.isArray(r.album);
 function inspect(storage,key){
  try{
   const raw=storage.getItem(key);
   if(raw===null)return {raw,record:null};
   const record=JSON.parse(raw);
   if(valid(record))return {raw,record};
  }catch{}
  return {record:{error:true}};
 }
 // Compare the complete previous value, including data written by older versions.
 function write(storage,key,expected,record,time){
  try{
   if(expected===undefined||storage.getItem(key)!==expected)return {error:'changed'};
   const raw=JSON.stringify({...record,time});
   storage.setItem(key,raw);
   return {raw};
  }catch{return {error:'storage'}}
 }
 function latest(records){
  return records.reduce((best,r,i)=>r&&!r.error&&(best<0||(r.time||0)>(records[best].time||0))?i:best,-1);
 }
 function stamp(time,now=new Date()){
  const d=new Date(time);
  if(!Number.isFinite(d.getTime()))return '日時不明';
  const yesterday=new Date(now);yesterday.setDate(now.getDate()-1);
  const label=d.toDateString()===now.toDateString()?'今日':d.toDateString()===yesterday.toDateString()?'昨日':
   `${d.getFullYear()===now.getFullYear()?'':d.getFullYear()+'/'}${d.getMonth()+1}/${d.getDate()}`;
  return `${label} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
 }
 function progress(r,{location,area,witness}={}){
  const page=(r.page||0)+1;
  if(r.under&&r.cellar)return `${location} ・ ${r.cellar.fight?'戦闘中':'探索中'}`;
  if(r.walk&&['hub','final','explore','outpost'].includes(r.stage))return location;
  switch(r.stage){
   case 'prologue':return `手紙の謎 ・ ${page}ページ目`;
   case 'first':return `空き教室の調査 ${r.firstLook?.length||0}/3か所`;
   case 'founding':return `クラブ結成 ・ ${page}ページ目`;
   case 'hub':return '部室で調査の準備をする';
   case 'intro':return `事件の始まり ・ ${page}ページ目`;
   case 'brief':return '依頼を確認して調査に出る';
   case 'explore':{
    const found=r.got?.length||0,asked=r.asked?.length||0;
    if(found<3||asked<3)return `現場 ${found}/3か所　聞き込み ${asked}/3人`;
    if(r.c>=3&&!r.followed)return `${area}で${r.inspected?.includes(0)?'もう一度聞く':'手がかりを探す'}`;
    return '調査完了 ・ 現場検証へ';
   }
   case 'outpost':return `${area} ・ ${r.followed?'現場に戻る':r.inspected?.includes(0)?'もう一度聞く':'周りを調べる'}`;
   case 'snapshot':return '写真捜査 ・ 一枚の写真を検証する';
   case 'witness':case 'question':return `${witness}に聞き込み中`;
   case 'probe':return '現場検証 ・ 仮説を選ぶ';
   case 'compare':return '証言対決の前に手帳を確認する';
   case 'battle':
    if(r.heard&&!r.verify)return '対決で話を聞いた ・ 推理を進める';
    return '証言対決 ・ '+({counter:'反論に答える',reasoning:'ふたりで推理する',strike:'相手の返事を聞く',answer:'相手の返事を聞く'}[r.cross?.phase]||'発言を確かめる');
   case 'hearing':return '生徒会との対決';
   case 'timeline':return '出来事を順番に並べる';
   case 'reason':return '最終推理 ・ '+(['人物','仕掛け','理由','最後の確認'][r.edit??r.answers?.length]||'手帳を確認する');
   case 'rethink':return 'あと一歩 ・ 推理を一つだけ選び直す';
   case 'after':return `解決編 ・ ${page}ページ目`;
   case 'amends':return '推理のあとで ・ '+(['look','found'].includes(r.amends?.step)?'記録を見直す':'会いに行く');
   case 'end':return '結末を確認して、次を選ぶ';
   case 'final':return r.results.length<10?'部室で次の調査を始める':'全10話を終えた放課後の部室';
  }
 }
 return {inspect,write,latest,stamp,progress};
})();
if(typeof module!=='undefined')module.exports=Bookmarks;
