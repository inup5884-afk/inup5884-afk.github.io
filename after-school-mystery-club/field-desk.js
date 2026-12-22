"use strict";
// Both layouts call the same investigation actions. The layout, scroll and focus
// belong to this visit, never to the case, its clues or the saved record.
const FieldDesk=(()=>{
 const visits=new WeakMap();
 const main=['find:0','find:1','find:2','ask:0','ask:1','ask:2'];
 const annex=['checkSpot:0','checkSpot:1'];
 function visit(){
  if(!visits.has(g))visits.set(g,{list:false});
  return visits.get(g);
 }
 function here(){
  return view==='play'&&g&&!g.walk&&!g.under&&['explore','outpost'].includes(g.stage);
 }
 function next(items,at,key){
  if(/^[1-6]$/.test(key))return items[Number(key)-1];
  const pair=items.length===6?3:1;
  const step=({ArrowRight:1,ArrowLeft:-1,ArrowUp:-pair,ArrowDown:pair})[key];
  if(!step||at===-1&&Math.abs(step)!==1)return;
  if(at===-1)return items[step<0?items.length-1:0];
  return items[(at+step+items.length)%items.length];
 }
 function item(action){return app.querySelector(`button[data-act="${action}"]:not(:disabled)`)}
 function focus(el){
  el.focus({preventScroll:true});
  const box=el.getBoundingClientRect();
  if(box.top<5||box.bottom>innerHeight-5)el.scrollIntoView({block:'center',behavior:'instant'});
 }
 function navigate(e){
  if(!here()||pop.open||Family.visible()||e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return false;
  if(e.target.closest?.('input,select,textarea,[contenteditable]'))return false;
  const items=g.stage==='explore'?main:annex;
  const at=items.indexOf(document.activeElement?.dataset?.act);
  if(at===-1&&document.activeElement!==document.body&&e.key.startsWith('Arrow'))return false;
  if(e.repeat&&at>=0&&['Enter',' '].includes(e.key)){e.preventDefault();return true}
  const act=next(items,at,e.key),target=act&&item(act);
  if(!target)return false;
  e.preventDefault();focus(target);return true;
 }
 function remember(el,keyboard){
  if(!here())return;
  const v=visit();
  if(!app.contains(el)){
   if(g.stage==='explore'&&el.matches('.wtRead')){
    const [act,id]=el.dataset.act.split(':');
    const i=act==='wtRead'?Number(id):WordTalk.notes(g).find(t=>t.id===Number(id))?.witness;
    if(Number.isInteger(i))v.explore={c:g.c,v:g.v,act:'ask:'+i,y:scrollY,keyboard};
   }
   return;
  }
  v[g.stage]={c:g.c,v:g.v,act:el.dataset.act,y:scrollY,keyboard};
 }
 function restore(){
  const v=visit(),last=v[g.stage];
  if(last?.c!==g.c||last.v!==g.v)return;
  const el=item(last.act);
  if(!el)return;
  window.scrollTo(0,last.y);
  if(last.keyboard)focus(el);
 }
 function toggle(){
  if(!here()||g.stage!=='explore')return;
  const v=visit();v.list=!v.list;
  if(v.explore)v.explore.y=0;
  investigate();
 }
 function progress(s){
  const places=s.got.length,people=s.asked.length;
  const total=s.c<3?6:7,done=places+people+Number(total===7&&!!s.followed);
  return {places,people,total,done,ready:done===total};
 }
 function totals(){
  const p=progress(g);
  return `証拠 ${p.places}/3　証言 ${p.people}/3`;
 }
 function status(i){
  return i<3?g.got.includes(i)?'調査済み':'未調査':g.asked.includes(i-3)?'記録済み':'まだ聞いていない';
 }
 function choice(i,name,art){
  const done=i<3?g.got.includes(i):g.asked.includes(i-3);
  return bt(main[i],`<span class="fdArt">${art}<i>${i+1}</i></span>
   <span class="fdName">${name}</span><small>${done?'✓ '+status(i):i<3?'調べる':'話を聞く'}</small>`,'','fdTile'+(done?' fdDone':''));
 }
 function cards(cs,button){
  const facts=cs.places.map(([name,x,y],i)=>{
   return choice(i,name,`<i class="fdCrop" style="background:${placeStyle(g.c)};--px:${x/100};--py:${y/100}"></i>`);
  }).join('');
  const people=cs.ids.map((n,i)=>choice(i+3,cast[n],`<i class="fdFace" style="${artwork(n)};background-size:301% auto;background-position-y:18%"></i>`)).join('');
  return `<section class="fdLedger" aria-label="調査一覧">
   <div class="fdHeading"><p>${cs.mainQuestion}</p>${button}</div>
   <div class="fdBlock"><h3>${icon('lens')}現場の証拠 <small>${g.got.length} / 3</small></h3><div class="fdRows">${facts}</div></div>
   <div class="fdBlock"><h3>${icon('heart')}聞き込み <small>${g.asked.length} / 3${g.c>=3?`　再証言 ${g.followed?1:0}/1`:''} </small></h3><div class="fdRows">${people}</div></div>
   <p class="fdHelp">数字の 1 ～ 6 または矢印で選び、Enter で決定</p></section>`;
 }
 function switcher({done,total},list){
  return `<button type="button" class="fdSwap" data-act="fdView" aria-label="${list?'現場の絵に戻る':'一覧で調査する'}　${totals()}${total===7?g.followed?'　再証言あり':'　再証言なし':''}">${icon(list?'lens':'menu')}${list?'絵に戻る':'一覧'} <b>${done}/${total}</b></button>`;
 }
 function attach(){
  const items=g.stage==='explore'?main:annex;
  items.forEach((action,i)=>{
   const el=item(action);if(!el)return;
   const name=g.stage==='outpost'?fieldCases[g.c].objects[i]:i<3?current().places[i][0]:cast[current().ids[i-3]];
   const state=g.stage==='outpost'?g.inspected?.includes(i)?'調査済み':'未調査':status(i);
   el.setAttribute('aria-label',`${i+1}　${name}　${state}`);
   el.setAttribute('aria-keyshortcuts',String(i+1));
  });
  restore();
 }
 return {next,progress,remember,navigate,attach,toggle,totals,switcher,cards,list:()=>visit().list};
})();
if(typeof module!=='undefined')module.exports=FieldDesk;
