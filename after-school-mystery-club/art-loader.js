"use strict";
// Only image presentation lives here. A retry never replays a scene or a game action.
const ArtLoader=(()=>{
 const key='afterschool.mystery.art.v1';
 const pool=new Map(),queue=new Set(),fixed=new Map();
 let manual=false,background=null,timer=0,screen,dialog,seq=0;
 try{manual=localStorage.getItem(key)==='economy'}catch{}
 function limited(net){
  return !!(net?.saveData||['slow-2g','2g','3g'].includes(net?.effectiveType));
 }
 function preview(){
  return !manual&&!limited(navigator.connection)&&navigator.onLine!==false&&!document.hidden;
 }
 function plan(g){
  // Only fetch illustrations that may be needed at the very next turn.
  const c=g.c;
  switch(g.stage){
   case 'prologue':return g.page>=5?['duoFinal']:[];
   case 'first':return ['chapter0'];
   case 'founding':return ['key0'];
   case 'hub':return ['key'+Math.floor(c/2),'chapter'+(c+1)];
   case 'intro':case 'brief':return ['chapter'+(c+1),c<3?['music','library','mirror'][c]:'field'+Math.floor((c-3)/4)];
   case 'explore':{
    const done=(g.got?.length||0)+(g.asked?.length||0);
    if(done===6&&(c<3||g.followed))return ['duel0','duel'+(1+Math.floor(c/2))];
    const images=['panel'+c];
    if(done>=2&&!g.lens?.done)images.push('lens'+Math.floor(c/4)+'.webp');
    if(done>=4&&c>=3&&!g.followed)images.push('area'+Math.floor(c/4));
    return images;
   }
   case 'compare':case 'probe':return ['duel0','duel'+(1+Math.floor(c/2))];
   case 'battle':{
    const images=[];
    if(!g.heard||g.verify){
     images.push('rebuttal.webp');
     if(c>=5&&g.cross?.phase!=='testimony')images.push('reasoning.webp');
    }
    if(c===6&&g.heard)images.push('hall0','hall1');
    return images;
   }
   default:return [];
  }
 }
 function asset(f){return new URL('assets/'+(f.endsWith('.webp')?f:f+'.jpg'),document.baseURI).href}
 function request(url,low=false){
  const old=pool.get(url);
  if(old){
   if(!low&&old.image.fetchPriority==='low')old.image.fetchPriority='high';
   return old.ready;
  }
  const image=new Image();
  image.decoding='async';
  if(low)image.fetchPriority='low';
  const ready=new Promise(resolve=>{
   image.onload=()=>resolve(true);
   image.onerror=()=>{pool.delete(url);resolve(false)};
   image.src=url;
  });
  pool.set(url,{image,ready});
  if(pool.size>14)pool.delete(pool.keys().next().value);
  return ready;
 }
 function canPreload(){
  return queue.size&&preview()&&screen?.settled&&!screen.failed.size&&(!dialog||dialog.settled&&!dialog.failed.size);
 }
 function schedule(){
  if(timer||background||!canPreload())return;
  const age=Date.now()-screen.started;
  timer=setTimeout(()=>{
   timer=0;
   if(!canPreload())return;
   const url=queue.values().next().value;
   queue.delete(url);
   background=request(url,true).then(()=>{background=null;schedule()});
  },Math.max(100,600-age));
 }
 function warm(...files){
  if(!preview())return;
  for(const file of files){
   if(!file)continue;
   const url=asset(file);
   if(!pool.has(url)&&!fixed.has(url))queue.add(url);
  }
  schedule();
 }
 function economy(on){
  manual=on;
  if(on)queue.clear();
  try{if(on)localStorage.setItem(key,'economy');else localStorage.removeItem(key)}catch{return false}
  return true;
 }
 function option(){
  const slow=limited(navigator.connection);
  return `<div class="artPrefs"><label><input type="checkbox" id="ecoArt" ${manual?'checked':''}>挿絵の先読みをオフにする</label>
   <p id="ecoHint">${slow?'現在は通信状況に合わせて先読みを休止中です。':'通信量を抑えたいときに。画質は変わりません。'}</p></div>`;
 }
 // Track visible backgrounds only. Do not fetch hidden sheets or duplicate each frame of an atlas.
 const art='#scene,.chapterArt,.env,.still,.challenger i,.portrait,.fdFace,.fdCrop,.rqPortrait,.lfShot,.lfEvent,.blArt,.clArt,.loveArt,.yardCG,.search,.gdPic,.sceneCrop [style],.fileArt,.shot';
 function targets(roots){
  const groups=new Map();
  for(const root of roots){
   const nodes=[...root.querySelectorAll(art)];
   if(root.id==='scene')nodes.push(root);
   for(const el of nodes){
    if(!el.getClientRects().length)continue;
    const css=getComputedStyle(el).backgroundImage;
    const m=css.match(/url\("([^"]+\/assets\/[\w.-]+\.(?:jpg|webp))"\)/);
    if(!m)continue;
    const url=m[1];
    if(!groups.has(url))groups.set(url,[]);
    groups.get(url).push({el,css});
   }
  }
  return groups;
 }
 function current(state){
  return state===screen||state===dialog&&state.root.open;
 }
 function display(state){
  if(!current(state)||state.dismissed)return;
  const box=state.note;
  if(state.failed.size){
   if(!box.isConnected){
    const photo=state===screen&&document.querySelector('#app .lfLayout');
    if(photo)photo.before(box);else state.root.append(box);
   }
   box.querySelector('button').disabled=state.busy;
   box.querySelector('span').textContent=state.busy?'挿絵を読み込み中…':'挿絵が届きませんでした';
  }else box.remove();
 }
 function paint(nodes,old,url){
  if(old===url)return;
  for(const {el,css} of nodes){
   if(!el.isConnected||getComputedStyle(el).backgroundImage!==css)continue;
   // The loupe is hidden until the pointer moves. It shares the board's image.
   if(el.matches('.lfBoard > .lfShot'))el.parentElement.style.setProperty('--img','url("'+url+'")');
   else el.style.backgroundImage=css.replace(old,url);
  }
 }
 function retry(state){
  if(!current(state)||state.busy||!state.failed.size)return;
  state.busy=true;display(state);
  Promise.all(Array.from(state.failed,async ([old,nodes])=>{
   const url=old+'?retry='+Date.now()+'-'+(++seq);
   if(await request(url)){
    fixed.set(old,url);
    if(!current(state))return;
    paint(nodes,old,url);
    state.failed.delete(old);
   }
  })).then(()=>{state.busy=false;display(state);schedule()});
 }
 function inspect(root,roots){
  const note=document.createElement('div');
  const state={root,note,failed:new Map(),started:Date.now(),settled:false};
  note.className='artRetry';
  note.innerHTML='<span role="status"></span><button type="button">再読込</button><button type="button" aria-label="挿絵の通知を閉じる">×</button>';
  note.querySelector('button').onclick=()=>retry(state);
  note.lastChild.onclick=()=>{state.dismissed=true;note.remove()};
  requestAnimationFrame(()=>{
   if(!current(state))return;
   const groups=targets(roots);
   if(groups.size)state.wait=setTimeout(()=>{
    if(current(state)&&!state.settled)root.classList.add('artWaiting');
   },380);
   Promise.all(Array.from(groups,async ([url,nodes])=>{
    queue.delete(url);
    const src=fixed.get(url)||url;
    const ok=await request(src);
    if(!current(state))return;
    if(ok)paint(nodes,url,src);
    else{fixed.delete(url);state.failed.set(url,nodes);display(state)}
   })).then(()=>{
    clearTimeout(state.wait);
    if(!current(state))return;
    root.classList.remove('artWaiting');
    state.settled=true;
    schedule();
   });
  });
  return state;
 }
 function discard(state){
  if(!state)return;
  state.note.remove();clearTimeout(state.wait);
  state.root.classList.remove('artWaiting');
 }
 function show(scene,app){
  clearTimeout(timer);timer=0;queue.clear();
  discard(screen);
  screen=inspect(document.body,[scene,app]);
 }
 function popup(pop){
  discard(dialog);
  dialog=inspect(pop,[pop]);
 }
 function close(pop){
  if(pop.open)return;
  discard(dialog);dialog=null;schedule();
 }
 if(typeof window!=='undefined'){
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('online',()=>{
   schedule();
   for(const state of [screen,dialog])if(state&&!state.dismissed)retry(state);
  });
  window.addEventListener('storage',e=>{
   if(e.key!==key&&e.key!==null)return;
   manual=e.newValue==='economy';
   const box=document.getElementById('ecoArt');
   if(box)box.checked=manual;
  });
 }
 return {plan,limited,show,popup,close,warm,economy,option};
})();
if(typeof module!=='undefined')module.exports=ArtLoader;
