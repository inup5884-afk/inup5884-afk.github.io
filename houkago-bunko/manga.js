// Pages are assembled from individual images. Dialogue and branch state live outside the art.
const manga=(()=>{
 const envelope='<svg class="mail-seal" stroke="none" aria-hidden="true" viewBox="0 0 32 24"><rect x="1.3" y="1.3" width="29.4" height="21.4" rx="3" fill="#fff1c6" stroke="#5d3720" stroke-width="2"/><path d="m3 21 11-10h4l11 10" fill="#ffd583" stroke="#a56738" stroke-width="1.2"/><path d="M2 4 16 15 30 4" fill="#fffbeb" stroke="#884725" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16" cy="14" r="4.5" fill="#bf3830" stroke="#8e231f"/><path d="M16 11.4 18.3 14 16 16.6 13.7 14Z" fill="#ffdda3"/></svg>';
 const bubble='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 19l-4 3 1-6a9 9 0 0 1-2-5C2 0 22 0 22 11c0 6-6 10-15 8ZM7 9h10M7 13h7"/></svg>';
 const button=(key,text,cl='',attr='')=>btn('manga:'+key,text,cl,attr);
 globalThis.document?.addEventListener('toggle',e=>{
   const list=e.target;
   if(list.open&&list.matches?.('.comic-returns')&&list.isConnected){
     const box=list.closest('.scroll,.comic-scroll'),first=list.querySelector('.comic-return');
     if(!box||!first)return;
     const missing=first.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom+8;
     if(missing>0)box.scrollTop+=Math.min(missing,Math.max(0,list.getBoundingClientRect().top-box.getBoundingClientRect().top))
   }
 },true);
 // A failed illustration must not advance the page or change an answer.
 // Keep the same img (including its alt text and zoom handlers) during retries.
 const failedArt=new WeakMap();
 globalThis.document?.addEventListener('error',e=>{
   const pic=e.target;
   if(pic.tagName!=='IMG'||!pic.src.includes('/assets/manga/')||!pic.isConnected||!pic.complete||pic.naturalWidth)return;
   const host=pic.parentElement;
   if(!host.matches('.comic-picture,.comic-last,.zoom-view,.comic-intro,.art-thumb,.word-panel,.comic-record details'))return;
   if(failedArt.has(pic)){failedArt.get(pic).again();return}
   const outer=host.matches('button'),zoom=host.matches('.zoom-view');
   const card=document.createElement(outer?'span':'button');
   const control=outer?host:card,label=control.getAttribute('aria-label');
   const caption=document.createElement('span'),prompt=document.createElement('strong');
   if(!outer)card.type='button';
   card.className='art-retry';
   // A quiz deliberately has an empty alt. Do not look up its hidden answer.
   if(pic.alt&&!host.matches('.art-thumb,.word-panel')){
     caption.textContent=pic.alt;
     card.append(caption)
   }
   prompt.setAttribute('aria-live','polite');card.append(prompt);
   const update=text=>{
     prompt.textContent=text;
     control.setAttribute('aria-label',[text,pic.alt].filter(Boolean).join('。'))
   };
   const again=()=>{
     control.removeAttribute('aria-busy');
     update('絵を読み直す')
   };
   const retry=event=>{
     event.preventDefault();event.stopPropagation();
     if(control.getAttribute('aria-busy')==='true')return;
     control.setAttribute('aria-busy','true');
     update('読み込み中…');
     pic.loading='eager';
     pic.src=pic.getAttribute('src')
   };
   const clear=()=>{
     const focus=document.activeElement===card;
     failedArt.delete(pic);
     pic.removeEventListener('load',clear);
     control.removeEventListener('click',retry);
     pic.classList.remove('art-missing');
     card.remove();
     control.removeAttribute('aria-busy');
     if(label===null)control.removeAttribute('aria-label');else control.setAttribute('aria-label',label);
     if(zoom){
       host.scrollLeft=(host.scrollWidth-host.clientWidth)/2;
       host.scrollTop=(host.scrollHeight-host.clientHeight)/2;
       if(focus)host.focus({preventScroll:true})
     }
   };
   failedArt.set(pic,{again,clear});
   pic.classList.add('art-missing');pic.after(card);
   pic.addEventListener('load',clear);
   control.addEventListener('click',retry);
   again()
 },true);
 // The word book and illustration album share the same spoiler boundary.
 function readPages(story){
   const r=record(story),seen=new Set(r.read),pages=[];
   const interrupted=new Set([r.comic,...(Array.isArray(r.comicReturns)?r.comicReturns:[])]
     .filter(mark=>Array.isArray(mark?.path)).map(mark=>mark.path.at(-1)));
   const scenes=Object.values(story.scenes);
   for(const [key,s] of Object.entries(story.scenes)){
     const page=story.id+':'+key;
     if(!seen.has(page))continue;
     // Before 1.22.1 the page key was also stored for unfinished scenes.
     // Keep their existing progress, but do not infer a finish from a shared ending.
     const done=seen.has('open:'+page)||(s.lines?s.lines.some(([,dest])=>seen.has(key+'>'+dest)):
       s.end?r.finished.includes(s.end)&&(!interrupted.has(key)||!scenes.some(other=>other!==s&&other.end===s.end)):
       !interrupted.has(key)&&seen.has(story.id+':'+s.next));
     if(done)pages.push(s)
   }
   for(const [edge,scene] of Object.entries(story.interludes||{})){
     if(seen.has(story.id+':'+edge))pages.push(scene)
   }
   return pages
 }
 function reader(story,style,dir,heading,tag,front,blurb,branches){
 const {scenes,endings,title,art}=story;
 const save=()=>record(story);
 const all=Object.keys(endings),bad=k=>endings[k][0]==='未完';
 const clears=all.filter(k=>!bad(k)),stops=all.filter(bad);
 const count=keys=>keys.filter(k=>save().finished.includes(k)).length;
 const complete=()=>count(clears);
 const progress=()=> '完 '+complete()+'/'+clears.length+'　未完 '+count(stops)+'/'+stops.length;
 const img=k=>'assets/manga/'+dir+'/'+k+'.webp';
 const picture=k=>'<img width="760" height="504" data-frame="'+k+'" src="'+img(k)+'" alt="'+art[k]+'">';
 const stamped=route=>save().read.includes('clear:'+route);
 const both=()=>story.stamps?.every(stamped);
 // A true ending in another volume opens a line here, but never lets us skip
 // ahead to a decision that the reader hasn't actually reached.
 const deliveries=story===starComic?[['address','音の道しるべ','platform','address']]:
   story===tideComic?[['boat','青い舟','light','boat'],['reply','秋からの返事','light','autumn']]:
   story===hallComic?[['shell','夏の貝殻','lost','summer'],['stairs','しっぽの先の夢','greeting','landing']]:[];
 function mailbox(){
   if(!deliveries.length||!save().read.length)return [];
   const stops=stopsRead(),seen=new Set(save().read),pages=new Set(readPages(story)),letters=[];
   for(const [action,title,from,to] of deliveries){
     const found=stops.find(entry=>entry.id===from);
     if(!found||!lines(found.s).some(([,dest])=>dest===to))continue;
     const route=scenes[to],options=route.lines,started=seen.has(from+'>'+to);
     // A shared finale reached by a different route isn't a read letter.
     const total=options?.length||1;
     let done=0;
     if(started){
       done=options?options.filter(([,id])=>seen.has(to+'>'+id)&&pages.has(scenes[id])).length:Number(pages.has(route))
     }
     letters.push({action,title,from,to,total,done,started})
   }
   return letters
 }
 const pending=letters=>letters.some(l=>l.done<l.total);
 const readMail=key=>mailbox().some(l=>l.action===key&&l.done===l.total);
 function inbox(letters){
   if(!letters.length)return '';
   return '<section class="comic-post" aria-label="届いたお話"><div>'+envelope+'届いたお話<span>セリフから読む</span></div>'+
     letters.map(({action,title,total,done,started})=>{
       const mark=done===total?'読了':done?done+' / '+total:started?'途中':'未読';
       return button(action,'<span>'+title+'</span><em>'+mark+'</em>'+icon('next'),
         'mail-open '+action+'-open'+(done===total?' read':''),
         'aria-label="'+title+'を開く　'+(done&&done<total?total+'通りのうち'+done+'通り読了':mark)+'"')
     }).join('')+'</section>'
 }
 function hint(letters=mailbox()){
   if(!story.stamps)return '';
   const marks=story.stamps.map((route,i)=>(stamped(route)?'★ ':'☆ ')+branches[i]);
   const here=id=>letters.some(l=>l.action===id);
   let extra='';
   if(story===hallComic&&!here('shell'))extra=seaSolved()?'海底郵便局から、放送室に夏の貝殻が届きました。':'『ベルと海底郵便局』の真の結末で、放送室に寄り道が加わります。';
   if(story===tideComic&&!here('boat'))extra=station()?'前作の真の結末を読んだので、金魚鉢の場面で青い舟の話も選べます。':'前作の真の結末を読むと、寄り道が加わります。';
   const reply=story===hallComic&&replyReady()&&!books.tide.readMail('reply')?'<small>『海底郵便局』の金魚鉢に、秋からの返事が届きました。</small>':'';
   const address=(story===hallComic||story===tideComic)&&addressReady()&&!books.simple.readMail('address')?'<small>『星くず駅』の一番線に、もみじの切符が届きました。</small>':'';
   const guide=story.ticket&&both()&&!solved(story)&&ticketFor(stopsRead());
   const dream=story===hallComic&&save().finished.includes('loop')&&!here('stairs');
   const trace=dream?'影の廊下で、セレナと鼻であいさつしてみよう。夢の続きを思い出せるかも。':!guide&&story.clues&&save().finished.length&&!save().read.includes('tracks>below')?(hasChosen('lost')?'影の廊下の「数えてはいけない」で、録音と足音を聞き比べられるよ。':'放送室で、途中で切れた録音の続きを探してみよう。'):'';
   return '<div class="comic-stamps">'+inbox(letters)+marks.join('　')+'<small>'+
     (solved(story)?story.solved:guide?'二つの星がそろって、ベルに入場券が届いたよ。':both()?story.clue:'どちらの道でも一度ずつ「完」を迎えると、最後のセリフが増えます。')+'</small>'+
     (guide?button('ticket','講堂の入場券を見る'+icon('next'),'ticket-open'):'')+(trace?'<small>'+trace+'</small>':'')+(extra?'<small>'+extra+'</small>':'')+reply+address+'</div>'
 }
 // Keep the choices the reader actually saw until the page changes, even
 // if another tab unlocks a new route while a speech bubble is selected.
 let shown=[],path=[],selected=0,fromExtra=false,finished=false,expanded=false,observer;
 const page=()=>scenes[path.at(-1)];
 const via=()=>path.slice(-2).join('>');
 const interlude=()=>story.interludes?.[via()];
 const panels=()=>interlude()?[...interlude().frames,...page().frames]:page().frames;
 const speaker=s=>s.speaker||story.speaker||'セレナ';
 const solved=b=>record(b).finished.some(k=>b.endings[k]?.[0]==='真の結末');
 const station=()=>solved(starComic),seaSolved=()=>solved(tideComic);
 const replyReady=()=>seaSolved()&&solved(hallComic);
 const addressReady=()=>station()&&replyReady();
 const hasChosen=id=>scenes[id].lines.some(([,dest])=>save().read.includes(id+'>'+dest));
 const lines=s=>(s.lines||[]).filter(([,,gate])=>{
   if(gate==='both')return both();
   if(gate==='station')return station();
   if(gate==='tide')return seaSolved();
   if(gate==='reply')return replyReady();
   if(gate==='address')return addressReady();
   if(gate==='tape')return hasChosen('lost');
   if(gate==='loop')return save().finished.includes('loop');
   return !gate||complete()
 });
 const valid=p=>Array.isArray(p)&&p[0]==='start'&&p.length<=Object.keys(scenes).length&&
   p.every((k,i)=>typeof k==='string'&&Object.hasOwn(scenes,k)&&(!i||
     scenes[p[i-1]].next===k||lines(scenes[p[i-1]]).some(l=>l[1]===k)));
 const resume=()=>valid(save().comic?.path);
 const status=()=>resume()?'つづきから':complete()?'完 '+complete()+'/'+clears.length:save().finished.length?'未完':'未読';
 const onCover=()=>status()+(resume()&&complete()?'　完 '+complete()+'/'+clears.length:'');
 const name=()=>title+'　'+onCover();
 function cover(){
   const fresh=pending(mailbox());
   return button('open:'+style,'<div class="cover home-special manga-book '+style+'"><span class="edition-name">'+tag+'</span>'+
     '<span class="print">'+heading+'</span><img src="'+img(front)+'" alt="">'+
     (fresh?envelope:'')+(resume()?'<i class="ribbon"></i>':'')+'<span class="ed">'+onCover()+'</span></div>','extra-book','aria-label="漫画　'+name()+(fresh?'　届いたお話に未読あり':'')+'"')
 }
 function indexRow(){
   return button('open:'+style,bubble+'<img src="'+img(front)+'" alt=""><b>'+title+
     '<small>'+tag+'</small></b><small>'+status()+'</small>','indexrow comic-index')
 }
 function card(){
   return button('open:'+style,picture(front)+'<span><small>'+tag+'</small><strong>'+title+'</strong>'+
     '<span>'+blurb+'</span><b>'+(pending(mailbox())?'<span class="mail-notice">'+envelope+'未読あり</span>':'')+status()+icon('next')+'</b></span>','comic-card '+style)
 }
 // Older saves carry the pages read and the choices taken. Follow only those
 // links, then prefer the reader's actual path at a merge in newer saves.
 // A visit allows resuming or jumping back. Only a committed page grants
 // its full text to the word book. Older logs used the page key on entry.
 const pageId=id=>story.id+':'+id;
 const visited=(seen,id)=>seen.has(pageId(id))||seen.has('open:'+pageId(id));
 function stopsRead(){
   const r=save(),seen=new Set(r.read),paths=new Map(),queue=[['start']];
   if(!visited(seen,'start')&&!r.comic?.path?.length&&!r.finished.length&&!r.read.some(k=>k.startsWith('start>')))return [];
   for(const prefix of queue){
     const id=prefix.at(-1);
     if(paths.has(id))continue;
     const s=scenes[id];
     paths.set(id,prefix);
     if(s.next&&visited(seen,s.next))queue.push([...prefix,s.next]);
     for(const [,dest] of lines(s))if(seen.has(id+'>'+dest))queue.push([...prefix,dest])
   }
   const route=mode==='manga'&&path.length?path:r.comic?.path;
   const entries=[];
   for(const [id,fallback] of paths){
     const s=scenes[id],options=lines(s);
     if(!options.length)continue;
     const used=options.map(([,dest])=>seen.has(id+'>'+dest));
     let trail=r.trails?.[id],here=route?.indexOf(id)??-1;
     if(here>=0)trail=route.slice(0,here+1);
     if(!valid(trail)||trail.at(-1)!==id||!trail.every((k,i)=>!i||
        scenes[trail[i-1]].next===k||seen.has(trail[i-1]+'>'+k)))trail=fallback;
     entries.push({id,trail,s,used,left:used.filter(x=>!x).length})
   }
   return entries
 }
 function ticketFor(entries){
   if(!story.ticket||!both()||solved(story))return;
   return story.ticket.find(([id,to])=>entries.some(entry=>entry.id===id)&&
     (!to||lines(scenes[id]).some(([,dest])=>dest===to)))
 }
 function ticketPage(entries){
   const guide=ticketFor(entries);
   if(!guide)return '';
   const [id,,note]=guide;
   return '<section class="hall-ticket"><h4>講堂の入場券　<span>ベルさま</span></h4><p>'+note+'</p>'+
     button('follow','「'+scenes[id].title+'」へ'+icon('next'),'clue-go')+'</section>'
 }
 function cluePages(found){
   if(!found.length)return '<p class="route-empty">物語を進めると、ここにベルが気づいたことが増えていきます。</p>';
   const paired=['lost','tracks'].every(k=>found.some(([id])=>id===k));
   const pair=paired?'<section class="clue-pair">'+clips(scenes.below.compare,['録音','階段'],'最後の「こつ」を聞き比べる')+
     button('investigate','階段で聞き比べるセリフへ'+icon('next'),'clue-go')+'</section>':'';
   return pair+found.map(([id,key,name,text,sound])=>'<section class="clue-page">'+
     button('jump:'+id,'<img width="90" height="60" alt="" src="'+img(key)+'"><span><b>'+name+'</b>'+text+'</span>'+icon('next'),
       'clue-open','aria-label="'+name+'　'+text+'　'+scenes[id].title+'に戻る"')+
     (sound&&!(paired&&['lost','tracks'].includes(id))?clips([sound]):'')+'</section>').join('')
 }
 // Each book remembers its own filters and scroll positions for this visit.
 const journalOffsets=new Map();
 let journalTab='journal',lastJump='';
 function journal(tab){
   const previous=panel.open&&panel.classList.contains('comic-journal')?panel.querySelector('.scroll'):null;
   if(previous)journalOffsets.set(journalTab,previous.scrollTop);
   if(tab!=='journal'||previous)journalTab=tab;
   const only=journalTab==='untried',notes=journalTab==='clues';
   const entries=stopsRead(),remaining=entries.filter(x=>x.left);
   if(!entries.length)return;
   stopFoley();
   const found=story.clues?.filter(([id])=>hasChosen(id)&&entries.some(x=>x.id===id));
   const rows=notes?ticketPage(entries)+cluePages(found):(only?remaining:entries).map(({id,s,used,left,trail})=>{
     const branch=story.scenes.start.lines.findIndex(([,dest])=>dest===trail[1]);
     const badge=branch<0?'はじまり':branches[branch];
     const dots=used.map((chosen,i)=>'<i class="'+(chosen?'tried':'')+'">'+'ＡＢＣＤ'[i]+'</i>').join('');
     return button('jump:'+id,'<img width="90" height="60" loading="lazy" alt="" src="'+img(s.frames.at(-1)[0])+'">'+
      '<span><small>'+badge+'</small><b>'+s.title+'</b><span class="route-letters" aria-hidden="true">'+dots+'</span></span>'+
      '<span class="route-count">'+(left?'残り '+left:'選択済み')+icon('next')+'</span>',
      'route-stop'+(left?' has-new':''),'aria-label="'+badge+'　'+s.title+'　未選択 '+left+'件"')
   }).join('');
   const home=mode!=='manga';
   pop('分岐帳','<div class="route-book"><h3>'+title+'</h3>'+(!notes&&!only?returnList():'')+
    (notes?'<p>ベルの手がかり。絵を押すと、その場面のセリフを選び直せます。</p>':
      '<p>白い印はまだ選んでいないセリフです。'+(resume()&&!only?'別の場面に移っても「前のしおり」から戻れます。':'読んだ場面から選び直せます。')+'</p>')+
    '<div class="route-filter'+(found?' has-clues':'')+'">'+button('journal','すべて '+entries.length,'','aria-pressed="'+(!only&&!notes)+'"')+
      button('untried','未選択あり '+remaining.length,'','aria-pressed="'+only+'"')+
      (found?button('clues','手がかり '+found.length+'/'+story.clues.length,'','aria-pressed="'+notes+'"'):'')+'</div>'+
    (rows||'<p class="route-empty">今選べるセリフは、すべて試しました。</p>')+
    button(home?'intro':'closeJournal',home?'作品に戻る':'漫画に戻る','comic-other')+'</div>','court-popup comic-journal');
   const box=panel.querySelector('.scroll'),activeTab=journalTab;
   box.scrollTop=journalOffsets.get(activeTab)||0;
   const anchor=lastJump||save().comic?.path?.at(-1);
   const marker=[...box.querySelectorAll('.route-stop')].find(el=>el.dataset.do==='manga:jump:'+anchor);
   if(marker){
     marker.setAttribute('aria-current','step');
     marker.setAttribute('aria-label','前回の分岐　'+marker.getAttribute('aria-label'));
     if(lastJump&&!previous){
       const row=marker.getBoundingClientRect(),area=box.getBoundingClientRect();
       if(row.top<box.querySelector('.route-filter').getBoundingClientRect().bottom||row.bottom>area.bottom)
         box.scrollTop+=row.top-area.top-Math.max(54,(area.height-row.height)/2)
     }
   }
   lastJump='';
   box.addEventListener('scroll',()=>{if(box.isConnected&&panel.open)journalOffsets.set(activeTab,box.scrollTop)},{passive:true})
 }
 function jumpTo(id,target,shortcut=false){
   if(!shortcut&&(!panel.open||!panel.classList.contains('comic-journal')))return;
   const entry=stopsRead().find(x=>x.id===id);
   if(!entry)return;
   const pos=target?lines(entry.s).findIndex(([,dest])=>dest===target):entry.used.indexOf(false);
   if(target&&pos<0)return;
   if(!shortcut)journalOffsets.set(journalTab,panel.querySelector('.scroll').scrollTop);
   lastJump=id;journalTab='journal';
   start(false,{path:entry.trail,selected:Math.max(0,pos),place:'choices'})
 }
 // The regular bookmark follows the current read. Only deliberate detours
 // put the interrupted route in this small per-book history.
 const locationKey=mark=>mark.path.join('/')+'~'+mark.selected;
 function currentPlace(id,place){
   const frame=story.frameUpdates?.[id]?.[place?.frame];
   return typeof frame==='string'?{...place,frame}:place
 }
 function checkedMark(mark){
   if(!valid(mark?.path))return;
   const r=save(),p=mark.path;
   const seen=new Set(r.read);
   if(!p.every((k,i)=>visited(seen,k)&&(!i||scenes[p[i-1]].next===k||
     r.read.includes(p[i-1]+'>'+k))))return;
   const options=lines(scenes[p.at(-1)]);
   let n=options.findIndex(l=>l[1]===mark.to);
   if(n===-1)n=Number.isInteger(mark.selected)&&options[mark.selected]?mark.selected:0;
   const loc=currentPlace(p.at(-1),mark.place);
   const s=scenes[p.at(-1)];
   const place=loc==='choices'||(loc==='sound'&&(s.listen||s.practice||s.compare))?loc:loc&&typeof loc.frame==='string'&&Number.isInteger(loc.index)&&
     Number.isFinite(loc.at)&&Math.abs(loc.at)<=1?{frame:loc.frame,index:loc.index,at:loc.at}:null;
   return {path:p.slice(),selected:n,to:options[n]?.[1],place,expanded:!!mark.expanded}
 }
 function savedPlaces(){
   const rows=save().comicReturns;
   return Array.isArray(rows)?rows.map(checkedMark).filter(Boolean).slice(0,3):[]
 }
 function beforeDetour(recovered){
   const r=save(),active=mode==='manga'&&path.length;
   const current=checkedMark(active?(finished?null:{path,selected,to:shown[selected]?.[1],expanded,place:position($('.comic-scroll'))}):r.comic);
   if(!current&&!recovered)return;
   const marks=savedPlaces().filter(m=>!recovered||locationKey(m)!==locationKey(recovered));
   if(current&&(current.path.length>1||current.selected||current.place))
     marks.unshift(current);
   const unique=new Map();
   for(const m of marks)if(!unique.has(locationKey(m)))unique.set(locationKey(m),m);
   r.comicReturns=[...unique.values()].slice(0,3)
 }
 function returnList(){
   const marks=savedPlaces();if(!marks.length)return '';
   const rows=marks.map(m=>{
     const id=m.path.at(-1),s=scenes[id],previous=m.path.at(-2);
     const branch=branches[scenes.start.lines.findIndex(l=>l[1]===m.path[1])]||'はじまり';
     const frames=[...(story.interludes?.[previous+'>'+id]?.frames||[]),...s.frames];
     const index=m.place==='choices'||m.place==='sound'?frames.length-1:Math.max(0,frames.findIndex(f=>f[0]===m.place?.frame));
     const part=m.place==='sound'?'音の手がかり':m.place==='choices'&&s.lines?'セリフ '+'ＡＢＣＤ'[m.selected]:(index+1)+'コマ目';
     const viaOther=previous&&marks.some(other=>other.path.at(-1)===id&&other.path.at(-2)!==previous);
     return button('recover:'+locationKey(m),'<img width="65" height="43" loading="lazy" src="'+img(frames[index][0])+'" alt="">'+
       '<span><small>'+branch+'　'+part+'</small><b>'+s.title+'</b>'+
       (viaOther?'<small>「'+scenes[previous].title+'」から</small>':'')+'</span>'+icon('next'),'comic-return')
   }).join('');
   return '<details class="comic-returns"><summary>'+icon('mark')+'前のしおり　'+marks.length+'件</summary>'+
     '<p>分岐帳から移動したり、最初から読み直したりする前の場所を、直近の3件まで残します。戻ると、今の続きもここに残ります。</p>'+rows+'</details>'
 }
 function endingRows(){
   return Object.entries(endings).map(([id,[type,name,caption,key]])=>'<li><b>'+type+'</b>'+
      (save().finished.includes(id)?'<details><summary>'+name+'</summary><img width="760" height="504" loading="lazy" data-frame="'+key+'" src="'+img(key)+'" alt="'+art[key]+'"><p>'+caption+'</p></details>':'？？？')+'</li>').join('');
 }
 function endingList(){
   return '<details class="comic-record"><summary>結末の記録　'+progress()+'</summary><ul>'+endingRows()+'</ul></details>'
 }
 function scorecard(){
   return {good:complete(),clears:clears.length,bad:count(stops),stops:stops.length}
 }
 function reportRow(){
   return '<details class="comic-report"><summary><img width="72" height="48" src="'+img(front)+'" alt="">'+
     '<span><b>'+title+'</b><small>'+progress()+'</small></span><strong>'+Math.floor(complete()*100/clears.length)+'%</strong></summary>'+
     '<div class="comic-record"><ul>'+endingRows()+'</ul></div>'+
     button('open:'+style,'この作品を開く'+icon('next'),'slim')+'</details>'
 }
 function meter(){
   const percent=Math.floor(complete()*100/clears.length);
   return '<div class="comic-meter"><span>完の達成率</span><progress value="'+complete()+'" max="'+clears.length+'" aria-label="完の達成率"></progress><b>'+percent+'%</b></div>'
 }
 // Only one copy of a drawing is collected, even when other scenes reuse it.
 function collection(){
   const pictures=new Map();
   for(const s of readPages(story)){
     for(const [k] of s.frames)if(!pictures.has(k))pictures.set(k,s.title)
   }
   const found=new Set(save().finished);
   const last=Object.entries(endings).filter(([id])=>found.has(id))
     .map(([,e])=>[e[3],e[1]]);
   return [Array.from(pictures),last]
 }
 const totalArt=Object.keys(art).length;
 function albumLink(){
   const [main,last]=collection(),n=main.length+last.length;
   return n?button('album',icon('picture')+'見つけた絵　'+n+' / '+totalArt+'枚'+icon('next'),'comic-album-link'):''
 }
 let album,stopZoom;
 function openAlbum(){
   const groups=collection();
   if(!groups.some(rows=>rows.length))return;
   album={groups,tab:groups[0].length?0:1,scroll:[0,0],fromEnd:mode==='manga'&&finished,
     origin:panel.querySelector('.scroll')?.scrollTop||0};
   albumList()
 }
 function thumbnails(rows,tab){
   if(!rows.length)return '<p>'+(tab?'結末にたどり着くと、最後の一枚がここに加わります。':'読み終えた場面の絵が、ここに集まります。')+'</p>';
   let previous='';
   const tiles=rows.map(([k,label],i)=>{
     const heading=!tab&&previous!==label?'<h3>'+label+'</h3>':'';
     previous=label;
     return heading+button('photo:'+i,
       '<img src="'+img(k)+'" width="760" height="504" loading="lazy" decoding="async" alt="'+art[k]+'">'+
       (tab?'<span>'+label+'</span>':''),'art-thumb')
   });
   return '<div class="art-grid">'+tiles.join('')+'</div>'
 }
 function albumList(tab=album.tab,focus){
   stopZoom?.abort();
   if(panel.open&&panel.classList.contains('comic-album'))album.scroll[album.tab]=panel.querySelector('.scroll').scrollTop;
   album.tab=tab;
   const rows=album.groups[tab],counts=[totalArt-all.length,all.length];
   const tabs=['コマ','結末'].map((name,i)=>button('artTab:'+i,name+' '+album.groups[i].length+'/'+counts[i],
     '','aria-pressed="'+(i===tab)+'"')).join('');
   pop('見つけた絵','<div class="art-tabs" role="group" aria-label="絵の種類">'+tabs+'</div>'+
     thumbnails(rows,tab),'court-popup comic-album');
   const top=panel.querySelector('.ptop'),box=panel.querySelector('.scroll');
   top.insertAdjacentHTML('afterbegin',button('albumBack',icon('back')+(album.fromEnd?'結末':'作品'),'art-back'));
   top.after(box.querySelector('.art-tabs'));
   box.scrollTop=album.scroll[tab];
   const target=focus===undefined?panel.querySelector('.art-tabs [aria-pressed=true]'):box.querySelectorAll('.art-thumb')[focus];
   target?.focus({preventScroll:true});
   if(focus!==undefined)target?.scrollIntoView({block:'nearest'})
 }
 function albumBack(){
   if(album.fromEnd){close();return}
   intro();
   panel.querySelector('.scroll').scrollTop=album.origin;
   const link=panel.querySelector('.comic-album-link');
   link?.focus({preventScroll:true});link?.scrollIntoView({block:'nearest'})
 }
 function showPhoto(i){
   const rows=album.groups[album.tab];
   if(!rows[i])return;
   album.scroll[album.tab]=panel.querySelector('.scroll').scrollTop;
   album.index=i;
   showArt(artCounter(),rows[i][0],true);
   const top=panel.querySelector('.ptop'),tools=panel.querySelector('.zoom-tools');
   top.insertAdjacentHTML('afterbegin',button('albumList',icon('back')+'一覧','art-back'));
   const prev=round('manga:artPrev','back','前の絵'),next=round('manga:artNext','next','次の絵');
   tools.insertAdjacentHTML('afterbegin',prev);
   tools.insertAdjacentHTML('beforeend',next);
   const view=panel.querySelector('.zoom-view');
   top.querySelector('h2').setAttribute('aria-live','polite');
   if(rows.length===1)for(const el of tools.querySelectorAll('.round'))el.disabled=true;
   const keys=e=>{
     if(e.ctrlKey||e.metaKey||e.altKey)return;
     if(e.key==='Escape'){e.preventDefault();albumList(album.tab,album.index)}
     if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&view.dataset.scale==='1'){
       e.preventDefault();movePhoto(e.key==='ArrowRight'?1:-1)
     }
   };
   panel.addEventListener('keydown',keys,{signal:stopZoom.signal});
   // A drag pans an enlarged picture. Only a full picture can be swiped away.
   let startTouch;
   view.addEventListener('touchstart',e=>{
     startTouch=e.touches.length===1&&view.dataset.scale==='1'?e.touches[0]:null
   },{passive:true});
   view.addEventListener('touchend',e=>{
     const start=startTouch;startTouch=null;
     if(!start||view.dataset.scale!=='1'||rows.length<2)return;
     const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
     if(Math.abs(dx)<42||Math.abs(dx)<1.35*Math.abs(dy))return;
     if(e.cancelable)e.preventDefault();
     movePhoto(dx<0?1:-1)
   },{passive:false});
   view.focus({preventScroll:true})
 }
 function artCounter(){
   return (album.tab?'結末':'コマ')+'　'+(album.index+1)+' / '+album.groups[album.tab].length
 }
 function movePhoto(step){
   const rows=album.groups[album.tab];
   album.index=(album.index+step+rows.length)%rows.length;
   const k=rows[album.index][0],photo=panel.querySelector('.zoom-view img');
   failedArt.get(photo)?.clear();
   photo.dataset.frame=k;photo.alt=art[k];photo.src=img(k);
   panel.querySelector('.ptop h2').textContent=artCounter();
   panel.setAttribute('aria-label',artCounter());
   scaleArt(1)
 }
 function intro(){
   const letters=mailbox(),post=letters.length>0;
   const mark=resume()?scenes[save().comic.path.at(-1)].title:'';
   pop('漫画編','<article class="comic-intro '+style+(post?' has-post':'')+'"><h3>'+title+'</h3>'+
    picture(front)+'<p>'+blurb+'</p>'+(mark?'<small class="comic-mark">'+icon('mark')+' しおり　'+mark+'</small>':post?'':'<small><b>赤い吹き出し</b>をタップして、セリフを選ぼう。</small>')+'</article>'+
    '<div class="actions">'+(mark?button('resume','つづきから','primary'):'')+button('start','はじめから読む',mark?'':'primary')+'</div>'+
    (post?hint(letters):'')+
    (stopsRead().length?button('journal',icon('map')+' 分岐帳から選び直す','journal-open'):'')+
    returnList()+meter()+endingList()+albumLink()+wordBook.comicLink(story)+(post?'':hint(letters))+button('open','漫画を選び直す','comic-other'),'court-popup')
 }
 function start(resuming,jump,recovering=false){
   if(resuming&&!resume())return;
   if(!resuming)beforeDetour(recovering?jump:null);
   if(mode!=='manga')fromExtra=mode==='courtyard';
   const old=jump||(resuming?save().comic:null);
   close();stop();stopFoley();courtyard.cancel();setMode('manga');
   document.body.classList.remove('nocturne');
   app.dataset.edition=style;
   document.title=title+'｜放課後文庫';
   path=old?old.path.slice():['start'];
   const previous=old?.to?lines(page()).findIndex(l=>l[1]===old.to):-1;
   selected=previous<0?old?.selected??0:previous;
   readingActivity.newVisit();paint(false,old&&Object.hasOwn(old,'place')?currentPlace(path.at(-1),old.place):(selected?'choices':undefined),old?.expanded);
   readingActivity.event('choice',(recovering?'前のしおり　':jump?'分岐帳　':'漫画　')+title)
 }
 function leave(){
   pin();observer?.disconnect();reflow?.disconnect();stopFoley();path=[];finished=false;delete app.dataset.edition;
   if(fromExtra)courtyard.act('shelf');else shelf()
 }
 // Store a panel and its relative offset so a font or viewport change doesn't
 // bring the reader to an unrelated line. A choice stays pinned to the bottom.
 let scrollTimer;
 function position(box){
   if(box.scrollTop<2)return null;
   const y=box.getBoundingClientRect().top;
   const audio=box.querySelector('.comic-sample')?.getBoundingClientRect();
   // On short screens the recordings and the choice can be a full screen apart.
   if(audio&&audio.bottom>y+35&&audio.top<y+box.clientHeight-35&&
      (box.dataset.control==='sound'||(!box.dataset.control&&audio.top<=y+15)))return 'sound';
   if(box.scrollTop+box.clientHeight>=box.scrollHeight-6)return 'choices';
   for(const [index,f] of box.querySelectorAll('.comic-cell').entries()){
     const r=f.getBoundingClientRect();
     if(r.bottom>y&&r.height>0)return {frame:f.dataset.art,index,at:Math.round((y-r.top)/r.height*1000)/1000}
   }
   return 'choices'
 }
 function pin(box=app.querySelector('.comic-scroll')){
   clearTimeout(scrollTimer);
   if(!path.length||mode!=='manga')return;
   const mark=save().comic;
   if(finished||!box?.isConnected||!mark||mark.path?.join('/')!==path.join('/'))return;
   const place=position(box);
   if(JSON.stringify(mark.place)!==JSON.stringify(place)){mark.place=place;persist()}
 }
 function alignPanel(box,place){
   if(!place){box.scrollTop=0;return}
   if(place==='sound'){
     const clips=box.querySelector('.comic-sample');
     if(clips)box.scrollTop+=clips.getBoundingClientRect().top-box.getBoundingClientRect().top
   }else if(place==='choices')box.scrollTop=box.scrollHeight;
   else if(place&&Number.isFinite(place.at)){
     const frames=box.querySelectorAll('.comic-cell');
     const f=frames[place.index]?.dataset.art===place.frame?frames[place.index]:[...frames].find(el=>el.dataset.art===place.frame);
     if(f){
       const r=f.getBoundingClientRect();
       box.scrollTop+=r.top-box.getBoundingClientRect().top+r.height*place.at
     }
   }
 }
 let reflow;
 function restore(box,place){
   if(place==='sound')box.dataset.control='sound';
   alignPanel(box,place);
   // A change in orientation may clamp scrollTop before a resize notification.
   // Keep the last position recorded at the same viewport size.
   let width=box.clientWidth,height=box.clientHeight,anchor=place;
   box.addEventListener('click',e=>{
     if(e.target.closest('.comic-sample .clip')){
       box.dataset.control=anchor='sound';
       pin(box)
     }else if(e.target.closest('.comic-select'))box.dataset.control=anchor='choices'
   });
   if('ResizeObserver' in window){
     reflow=new ResizeObserver(()=>{
       if(!box.isConnected||!box.clientWidth||!box.clientHeight)return;
       if(width===box.clientWidth&&height===box.clientHeight)return;
       width=box.clientWidth;height=box.clientHeight;
       alignPanel(box,anchor)
     });
     reflow.observe(box)
   }
   box.addEventListener('scroll',()=>{
     if(!box.isConnected||width!==box.clientWidth||height!==box.clientHeight)return;
     if(box.dataset.control){
       const which=box.dataset.control==='sound'?'.comic-sample':'.comic-select';
       const r=box.querySelector(which)?.getBoundingClientRect(),area=box.getBoundingClientRect();
       if(!r||r.bottom<area.top+35||r.top>=area.bottom-35)delete box.dataset.control
     }
     anchor=position(box);
     clearTimeout(scrollTimer);
     scrollTimer=setTimeout(()=>pin(box),220)
   },{passive:true})
 }
 function remember(place){
   clearTimeout(scrollTimer);
   const target=!finished&&story===tideComic&&page()===scenes.light?{to:shown[selected]?.[1]}:{};
   save().comic={path:finished?[]:path.slice(),selected,place,...target,...(expanded&&!finished?{expanded:true}:{})};persist()
 }
 function frame([k,caption,who,line,side='',sfx,sound],i){
   return '<figure class="comic-cell '+side+'" data-art="'+k+'"'+(sound?' data-sound="'+sound+'"':'')+'>'+
    (caption?'<figcaption>'+caption+'</figcaption>':'')+
    button('zoom:'+i,picture(k)+
     (sfx?'<i>'+sfx+'</i>':''),'comic-picture','aria-label="'+art[k]+'　拡大"')+
    (line?'<div class="speech"><small>'+who+'</small><span>'+line+'</span></div>':'')+'</figure>'
 }
 function recording(s){
   if(s.practice)return clips(['hallOnce','hallTwice'],['一回返す','二回返す'],'板の音を試してみよう');
   if(s===scenes.address)return clips(s.compare,['ただいま','ごはん'],'うちの鈴を鳴らしてみよう');
   if(s.compare)return clips(s.compare,['録音','階段'],'最後の音は重なる？');
   if(s===scenes.lost)return clips(['hallCut',s.listen],['つなぐ前','つないだ後']);
   return s.listen?clips([s.listen]):''
 }
 function clips(cuts,labels=['音を聞く'],heading=''){
   const span=Math.max(...cuts.map(k=>effects.bank[k].length));
   const labelWidth=Math.max(...labels.map(s=>s.length));
   return '<aside class="comic-sample" style="--label-width:'+labelWidth+'em" aria-label="音の手がかり">'+
    (heading?'<strong>'+heading+'</strong>':'')+cuts.map((k,i)=>{
     const label=labels[i];
     return btn('listen:'+k,icon('play')+'<b>'+label+'</b><span class="timeline">'+waveform(k,span)+
       '<span class="cursor"></span></span><small><span>'+story.sounds[k]+'</span><span class="sample-beat" aria-hidden="true"></span></small>','listen clip',
       'aria-pressed="false" style="--end:'+effects.bank[k].length*100/span+'%"')
   }).join('')+'</aside>'
 }
 function choiceKey(dest){return path.at(-1)+'>'+dest}
 function chosen(i){return save().read.includes(choiceKey(shown[i][1]))}
 function label(i){
   return speaker(page())+'　'+(i+1)+' / '+shown.length+(chosen(i)?'　選択済み':'')
 }
 function controls(){
   const s=page(),choices=shown;
   if(!choices.length)return button('next',(s.end?'結末を見る':'次のページ')+icon('next'),'comic-go');
   return '<section class="comic-select'+(s===scenes.start?' opening':'')+'" aria-label="'+speaker(s)+'のセリフ">'+
    button('cycle','<small>'+label(selected)+'</small><strong aria-live="polite">'+choices[selected][0]+'</strong>','speech change')+
    '<p>吹き出しをタップしてセリフを変える</p><div class="comic-dots'+(expanded?' compare':'')+'">'+
    choices.map(([text],i)=>button('line:'+i,s===scenes.start?'ＡＢ'[i]+'　'+branches[i]:'<em>'+'ＡＢＣＤ'[i]+'</em><span>'+text+'</span>',chosen(i)?'picked':'','aria-label="'+text+(chosen(i)?'　選択済み':'')+'" aria-pressed="'+(selected===i)+'"')).join('')+
    '</div>'+(s===scenes.start?'':button('compare',expanded?'一覧を閉じる':'セリフを見比べる','comic-compare','aria-expanded="'+expanded+'"'))+
    button('next','このセリフで進む'+icon('next'),'comic-go')+'</section>'
 }
 function bar(){
   return '<header class="comic-bar">'+button('exit',icon('back')+(fromExtra?'番外編':'ホーム'))+
    '<h1>'+title+'</h1><div>'+button('journal',icon('map')+'<span>分岐帳</span>','journal-short','aria-label="分岐帳を開く"')+soundButton()+'</div></header>'
 }
 function setLine(n){
   const all=shown;if(!all[n])return;
   const box=$('.comic-scroll'),place=position(box);
   selected=n;remember(place);if(!comicReplay)cue('paper');
   const el=$('.comic-select .change');
   el.querySelector('strong').textContent=all[n][0];el.querySelector('small').textContent=label(n);
   app.querySelectorAll('.comic-dots button').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
   if(place==='choices')box.scrollTop=box.scrollHeight
 }
 function paint(focusLine=false,place,reopen=false){
   expanded=!!(reopen&&page()!==scenes.start&&page().lines);
   observer?.disconnect();reflow?.disconnect();stopFoley();finished=false;
   const s=page();shown=lines(s);if(!shown[selected])selected=0;
   const readKey=pageId(path.at(-1)),lead=interlude(),unread=!save().read.includes(readKey);
   const addedKey=lead&&story.id+':'+via();
   if(lead&&!focusLine&&!place&&!save().read.includes(addedKey))save().read.push(addedKey);
   if(unread&&!save().read.includes('open:'+readKey))save().read.push('open:'+readKey);
   if(s.lines)(save().trails??={})[path.at(-1)]=path.slice();
   if(s.end){const preload=new Image();preload.src=img(endings[s.end][3])}
   remember(focusLine?'choices':place);score(s.mood||'spring');
   app.innerHTML=bar()+'<div class="comic-scroll" tabindex="0"><article class="strip'+(s.mood?' nocturnal':'')+'">'+
    '<header class="strip-heading">'+(path.length>1?button('back',icon('back')+'戻る'):'<span>漫画</span>')+
    '<h2>'+s.title+'</h2><small>'+pad(path.length)+'</small></header>'+
    panels().map(frame).join('')+recording(s)+controls()+'</article></div>';
   for(const el of app.querySelectorAll('.strip figcaption,.strip .speech span')){
     const text=el.textContent;el.replaceChildren();wordBook.typeset(el,text,[])
   }
   activitySync();readingActivity.page(story.id+':'+path.join('/'));
   const viewport=$('.comic-scroll');viewport.focus({preventScroll:true});
   restore(viewport,focusLine?'choices':place);
   if('IntersectionObserver' in window){
     observer=new IntersectionObserver(entries=>{
       let changed=false;
       for(const e of entries)if(e.isIntersecting&&e.target.isConnected){
         if(e.target.classList.contains('inline-term')&&e.intersectionRatio<.3)continue;
         observer.unobserve(e.target);
         const key=e.target.dataset.interlude?addedKey:wordBook.comicWordKey(e.target);
         if(key&&!save().read.includes(key)){
           save().read.push(key);changed=true
         }
         if(!panel.open&&!comicReplay&&e.target.dataset.sound)cue(e.target.dataset.sound)
       }
       if(changed)persist()
     },{root:viewport,threshold:.3});
     if(lead)app.querySelector('.comic-cell').dataset.interlude=via();
     app.querySelectorAll('[data-sound],[data-interlude]').forEach(el=>observer.observe(el));
     if(unread)app.querySelectorAll('.comic-cell .inline-term').forEach(el=>observer.observe(el))
   }
 }
 function finish(){
   const s=page(),id=s.end,[type,name,caption,k]=endings[id];
   observer?.disconnect();reflow?.disconnect();finished=true;stopFoley();
   const first=!complete()&&!bad(id),fresh=!save().finished.includes(id);
   if(story.stamps&&!bad(id)&&!stamped(path[1]))save().read.push('clear:'+path[1]);
   if(fresh)save().finished.push(id);
   remember();readingActivity.event(bad(id)?'incomplete':'clear',title+'　'+name);activitySync();
   score(bad(id)?'night':'spring');
   if(fresh)cue(bad(id)?'bad':type==='真の結末'?'lateStar':'ok');
   app.innerHTML=bar()+'<div class="comic-scroll" tabindex="0"><article class="strip comic-end">'+
    '<small>'+(bad(id)?'未完　/　BAD END':type==='真の結末'?'完　/　TRUE END':'完　/　CLEAR')+'</small><h2>'+name+'</h2>'+
    button('zoomEnd',picture(k),'comic-last','aria-label="'+art[k]+'　拡大"')+'<p>'+caption+'</p>'+
    (fresh?'<span class="comic-new">初めて見つけた結末</span>':'')+'<b>'+progress()+'</b>'+meter()+
    (first?'<p>二つの道に新しいセリフが増えました。</p>':'')+hint()+
    button('retry','吹き出しに戻る','comic-go')+returnList()+button('journal',icon('map')+' 分岐帳を開く','comic-alt')+button('restart','最初から読む','comic-alt')+
    albumLink()+wordBook.comicLink(story)+button('exit',fromExtra?'番外編の棚へ':'ホームに戻る','comic-alt')+'</article></div>';
   $('.comic-scroll').focus({preventScroll:true})
 }
 function back(retry=false){
   if(path.length<=1)return;
   let dest=path.pop();
   if(retry)while(path.length>1&&!page().lines)dest=path.pop();
   selected=Math.max(0,lines(page()).findIndex(l=>l[1]===dest));paint(!!page().lines)
 }
 function showArt(label,k,inAlbum=false){
   stopZoom?.abort();
   stopZoom=new AbortController();
   const controller=stopZoom;
   const scales=[1,1.5,2];
   pop(label,'<div class="zoom-view" tabindex="0" aria-label="拡大した絵。スクロールで移動">'+picture(k)+'</div>'+
     '<div class="zoom-tools" role="group" aria-label="表示倍率">'+
     scales.map(n=>button('scale:'+n,n===1?'全体':n+'倍')).join('')+'</div>',inAlbum?'comic-zoom art-slide':'comic-zoom');
   const view=panel.querySelector('.zoom-view'),art=view.querySelector('img');
   art.addEventListener('click',e=>{
     const r=art.getBoundingClientRect();
     scaleArt(+view.dataset.scale===2?1:2,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
   });
   scaleArt(!inAlbum&&(innerWidth<=540||innerHeight<=520)?1.5:1);
   // Preserve the point the reader was examining across orientation changes.
   let x=.5,y=.5,width=innerWidth,height=innerHeight;
   view.addEventListener('scroll',()=>{
     if(innerWidth!==width||innerHeight!==height)return;
     x=(view.scrollLeft+view.clientWidth/2)/view.scrollWidth;
     y=(view.scrollTop+view.clientHeight/2)/view.scrollHeight
   },{passive:true});
   const resize=()=>{
     if(!view.isConnected)return;
     width=innerWidth;height=innerHeight;
     scaleArt(+view.dataset.scale,x,y)
   };
   window.addEventListener('resize',resize,{signal:controller.signal});
   panel.addEventListener('close',()=>controller.abort(),{once:true,signal:controller.signal})
 }
 function scaleArt(n,x,y){
   const view=panel.querySelector('.zoom-view');
   if(!view||![1,1.5,2].includes(n))return;
   const middle=(span,offset,size)=>span>size?(offset+size/2)/span:.5;
   x??=middle(view.scrollWidth,view.scrollLeft,view.clientWidth);
   y??=middle(view.scrollHeight,view.scrollTop,view.clientHeight);
   view.dataset.scale=n;
   view.style.setProperty('--scale',n);
   view.scrollLeft=view.scrollWidth*x-view.clientWidth/2;
   view.scrollTop=view.scrollHeight*y-view.clientHeight/2;
   for(const el of panel.querySelectorAll('.zoom-tools [data-do^="manga:scale:"]'))el.setAttribute('aria-pressed',String(el.dataset.do==='manga:scale:'+n))
 }
 function action(a,v){
   if(a==='journal'||a==='untried'||(a==='clues'&&story.clues)){journal(a);return}
   if(a==='ticket'&&ticketFor(stopsRead())){
     journalOffsets.set('clues',0);journal('clues');return
   }
   if(a==='follow'){
     const guide=ticketFor(stopsRead());
     if(guide)jumpTo(guide[0],guide[1]);
     return
   }
   if(a==='investigate'&&story.clues&&hasChosen('tracks')){jumpTo('tracks','below');return}
   if(a==='jump'){jumpTo(v);return}
   if(deliveries.some(([key])=>key===a)){
     const letter=mailbox().find(item=>item.action===a);
     if(letter)jumpTo(letter.from,letter.to,true);
     return
   }
   if(a==='recover'){
     const mark=savedPlaces().find(m=>locationKey(m)===v);
     if(mark){journalTab='journal';lastJump='';start(false,mark,true)}
     return
   }
   if(a==='scale'&&panel.open&&panel.classList.contains('comic-zoom')){scaleArt(+v);return}
   if(a==='album'){openAlbum();return}
   if(album&&panel.open&&panel.classList.contains('comic-album')){
     if(a==='artTab'&&(v==='0'||v==='1'))albumList(+v);
     if(a==='photo')showPhoto(+v);
     if(a==='albumBack')albumBack();
     return
   }
   if(album&&panel.open&&panel.classList.contains('art-slide')){
     if(a==='albumList')albumList(album.tab,album.index);
     if(a==='artPrev'||a==='artNext')movePhoto(a==='artPrev'?-1:1);
     return
   }
   if(a==='intro'){stopFoley();intro();return}
   if(a==='words'){stopFoley();wordBook.openComic(story,img,mode==='manga'&&finished);return}
   if(a==='closeJournal'){close();return}
   if(a==='start'||a==='resume'){start(a==='resume');return}
   if(mode!=='manga'||!page())return;
   if(a==='exit'){leave();return}
   if(a==='zoomEnd'&&finished){showArt('結末の一枚',endings[page().end][3]);return}
   if(a==='restart'){path=['start'];selected=0;readingActivity.newVisit();paint();return}
   if(a==='retry'&&finished){back(true);return}
   if(finished)return;
   const s=page(),options=shown;
   if(a==='zoom'&&panels()[+v]){
     showArt('コマを拡大',panels()[+v][0]);return
   }
   if(a==='back')back();
   if(a==='compare'&&options.length){
     const open=$('.comic-dots').classList.toggle('compare'),control=$('.comic-compare');
     control.textContent=open?'一覧を閉じる':'セリフを見比べる';control.setAttribute('aria-expanded',String(open));
     expanded=open;
     const choices=$('.comic-select'),box=$('.comic-scroll');
     if(open&&choices.offsetHeight>box.clientHeight)$('.comic-go').scrollIntoView({block:'end'});
     else choices.scrollIntoView({block:'nearest'});
     remember(position(box));return
   }
   if(a==='cycle'&&options.length)setLine((selected+1)%options.length);
   if(a==='line'){
     setLine(+v);
     if($('.comic-dots')?.classList.contains('compare'))$('.comic-go').scrollIntoView({block:'nearest'})
   }
   if(a==='next'){
     const readKey=pageId(path.at(-1));
     if(!save().read.includes(readKey))save().read.push(readKey);
     else if(!s.lines&&!save().read.includes('open:'+readKey))save().read.push('open:'+readKey);
     if(s.end){finish();return}
     const pick=options[selected];
     if(pick){
       const k=choiceKey(pick[1]);
       if(!save().read.includes(k))save().read.push(k);
       readingActivity.event('choice',title+'　'+pick[0])
     }
     path.push(pick?pick[1]:s.next);selected=0;paint()
   }
 }
 function key(e){
   if(e.key==='Escape'){leave();return}
   if(e.key==='ArrowLeft'){e.preventDefault();action(finished?'retry':'back');return}
   if(e.key==='ArrowRight'||(e.key==='Enter'&&e.target.classList.contains('comic-scroll'))){
     e.preventDefault();
     const el=$('.comic-scroll');
     if(el.scrollTop+el.clientHeight+1<el.scrollHeight)el.scrollTop+=el.clientHeight*.85;
     else if(!finished)action('next');
     return
   }
   if(/^[1-4a-d]$/i.test(e.key)&&!finished&&page()?.lines){
     action('line',Math.max('1234'.indexOf(e.key),'abcd'.indexOf(e.key.toLowerCase())));
     $('.comic-go').scrollIntoView({block:'nearest'})
   }
 }
 return {cover,indexRow,card,intro,readMail,scorecard,reportRow,action,key,pin,active:()=>!!path.length&&!finished}
 }
 // Keep the original save under comic-ribbon, including reads made in its former color style.
 const books={
   ink:reader(ribbonComic,'ink','ribbon','写真に<br>いない私','学園ミステリー','camera-club',
    '集合写真から消えた私と、文化祭で消えた巨大な猫パン。セレナのひと言で、追いかける謎が変わります。',['写真の怪談','文化祭の事件']),
   simple:reader(starComic,'simple','stars','ベルと<br>星くず駅','星空ファンタジー','cover',
    '明日、ソルが引っ越す。二人が言いそびれた言葉を拾った子猫のベルは、星の降る駅へ。',['夜行列車','忘れ物係']),
   tide:reader(tideComic,'tide','tide','ベルと<br>海底郵便局','星くず駅・続編','cover',
    '花火大会の前日、明日のベルから貝殻の手紙が届いた。途切れた声の続きを追って、海の底へ、それとも夏祭りへ？',['海底郵便局','夏祭り']),
   hall:reader(hallComic,'hall','hall','ベルと<br>四人目の声','学園ホラー','cover',
    '文化祭の夕暮れ。三人しかいない旧校舎で、放送が四人目を数えた。隣にいるセレナの声が、天井から聞こえる。',['放送室','影の廊下'])
 };
 const keys=Object.keys(books);
 function totals(){
   const rows=keys.map(k=>books[k].scorecard());
   const sum=field=>rows.reduce((n,s)=>n+s[field],0);
   const good=sum('good'),clears=sum('clears'),bad=sum('bad'),stops=sum('stops');
   return {good,clears,bad,stops,found:good+bad,total:clears+stops,cleared:rows.filter(s=>s.good).length}
 }
 function records(){
   const s=totals();
   pop('漫画編の記録',btn('resultsBack',icon('back')+' 結果一覧','slim')+
     '<section class="comic-tally"><b>'+s.cleared+' / '+keys.length+' 冊クリア</b><span>完 '+s.good+'/'+s.clears+'　未完 '+s.bad+'/'+s.stops+'</span></section>'+
     '<p class="comic-guide">「完」を一つ見つけると、その巻はクリア。達成率に「未完」は含みません。作品を押すと、見つけた結末を読み返せます。</p>'+
     keys.map(k=>books[k].reportRow()).join(''),'court-popup')
 }
 let current;
 function action(a,v){
   if(a==='records')return records();
   if(a!=='open'){current?.action(a,v);return}
   if(Object.hasOwn(books,v)){
     current=books[v];current.intro();return
   }
   pop('漫画を選ぶ','<div class="comic-choices">'+keys.map(k=>books[k].card()).join('')+'</div>','court-popup')
 }
 function link(cl){
   if(cl==='court-result'){
     const s=totals();
     return button('records',bubble+'漫画編　'+s.cleared+' / '+keys.length+' 冊クリア　完 '+s.good+'/'+s.clears+icon('next'),cl)
   }
   return button('open',bubble+'漫画'+(cl.includes('slim')?'':'ストーリー　全'+keys.length+'冊'+icon('next')),cl,'aria-label="漫画ストーリーを選ぶ"')
 }
 const homeTier=()=>tier('comics',bubble+'漫画編',keys.map(k=>books[k].cover()).join(''),0,keys.length,keys.length);
 return {keys,homeTier,totals,readPages,pin:()=>current?.pin(),indexRow:()=>keys.map(k=>books[k].indexRow()).join(''),
   link,action,key:e=>current?.key(e),active:()=>current?.active()}
})();
