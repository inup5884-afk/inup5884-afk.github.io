// The word book is derived from the reading log. It needs no separate save
// and cannot change which answers, endings or volumes become available.
const wordBook=(()=>{

 // Match a whole expression once, even when it crosses a change of voice colour.
 const forms=new Map();
 const variants={
   背中を押す:{背中を押した:'せなかをおした'},首をかしげる:{首をかしげた:'くびをかしげた'},
   息をひそめる:{息をひそめた:'いきをひそめた'},耳を澄ます:{耳を澄ませた:'みみをすませた'},
   うなずく:{うなずいた:'うなずいた'},ためらう:{ためらってる:'ためらってる',ためらった:'ためらった'},
   尋ねる:{尋ねた:'たずねた'},
   見抜く:{見抜いた:'みぬいた'},相づちを打つ:{相づちを打ち:'あいづちをうち'},
   打ち明ける:{打ち明けた:'うちあけた',打ち明けて:'うちあけて'},
   照明を落とす:{照明を落とし:'しょうめいをおとし'},奏でる:{奏でて:'かなでて'},
   巣立つ:{巣立ち:'すだち'},濁る:{濁って:'にごって',濁った:'にごった'},
   息をのむ:{息をのんだ:'いきをのんだ'},口をつぐむ:{口をつぐんだ:'くちをつぐんだ'},
   切ない:{切なかった:'せつなかった'},透かす:{透かさない:'すかさない',透かして:'すかして',透かした:'すかした'},
   名残惜しい:{名残惜しかった:'なごりおしかった'},見栄を張る:{見栄を張ったら:'みえをはったら',見栄を張って:'みえをはって'},
   あくびを噛み殺す:{あくびを噛み殺して:'あくびをかみころして',あくびを噛み殺したら:'あくびをかみころしたら'},
   滲む:{滲んだ:'にじんだ'},繰る:{繰っている:'くっている',繰って:'くって'}
 };
 for(const w of wordList){
   forms.set(w.word,{w,kana:w.kana});
   for(const [form,kana] of Object.entries(variants[w.word]||{}))forms.set(form,{w,kana})
 }
 const pattern=new RegExp([...forms.keys()].sort((a,b)=>b.length-a.length)
   .map(s=>s==='一文'?'一文(?!字)':s).join('|'),'gu');
 function typeset(row,text,items){
   const hits=[...text.matchAll(pattern)],runs=[];
   let cursor=0,index=0,link;
   for(const piece of pen.pieces(text,items)){
     const end=cursor+piece.text.length;
     while(cursor<end){
       const hit=hits[index],inside=hit&&cursor>=hit.index;
       let stop=end;
       if(hit)stop=Math.min(end,hit.index+(inside?hit[0].length:0));
       if(inside&&!link){
         link=document.createElement('span');
         link.className='inline-term';link.tabIndex=0;
         link.setAttribute('role','button');link.setAttribute('aria-haspopup','dialog');
         link.dataset.do='gloss:'+hit[0];
         row.append(link)
       }
       const run={text:text.slice(cursor,stop),key:piece.key};
       run.el=pen.mount(inside?link:row,run);
       runs.push(run);cursor=stop;
       if(inside&&cursor===hit.index+hit[0].length){index++;link=null}
     }
   }
   return runs
 }
 function historyEntry(el,p){
   const body=el.querySelector('p'),items=pen.score(p);
   body.replaceChildren();
   for(const run of typeset(body,p.line,items))pen.tint(el,run.key)
 }
 let historyY=0;
 function gloss(form){
   const match=forms.get(form);if(!match)return;
   const {w,kana}=match,inHistory=panel.open&&panel.classList.contains('hist');
   if(inHistory)historyY=panel.querySelector('.scroll').scrollTop;
   studyVolume=mode!=='courtyard'&&mode!=='manga'&&book?library.indexOf(book)+1:0;
   const back=inHistory?btn('wordHistory',icon('back')+'読み返しに戻る','primary'):btn('close','本文に戻る','primary');
   pop('読み方と意味',lesson(w,form,kana)+'<div class="actions">'+back+'</div>','wordview quickword');
   readingActivity.event('word',w.word)
 }
 const tagged=new WeakMap(),index=new Map();
 for(const n of [...Object.values(nodes),...returnsByEdge.values(),...sceneVariants.map(v=>v.scene),...schoolTales.scenes]){
   n.pages.forEach((p,j)=>{
     if(!tagged.has(p)){
       const list=[...new Set(Array.from(p.line.matchAll(pattern),m=>forms.get(m[0]).w))];
       tagged.set(p,list)
     }
     const list=tagged.get(p);
     if(list.length)index.set(pageKey(n,j),list)
   })
 }
 // On an unfinished page the shared list can credit a word that was actually
 // visible without giving away any other words, dialogue or pictures.
 for(const w of wordList)index.set('word:'+w.word,[w]);
 function comicWordKey(el){
   const form=el.dataset.do?.split(':')[1],entry=form&&forms.get(form);
   return entry?'word:'+entry.w.word:null
 }
 const sources=new WeakMap();
 for(const comic of [ribbonComic,starComic,tideComic,hallComic]){
   for(const [key,scene] of [...Object.entries(comic.scenes),...Object.entries(comic.interludes||{})]){
     const terms=new Map();
     for(const [pic,caption,,line] of scene.frames){
       for(const text of [caption,line])if(text){
         for(const hit of text.matchAll(pattern)){
           const w=forms.get(hit[0]).w;
           if(!terms.has(w))terms.set(w,{pic,text,form:hit[0],title:scene.title})
         }
       }
     }
     sources.set(scene,terms);
     tagged.set(scene,[...terms.keys()]);
     if(terms.size)index.set(comic.id+':'+key,tagged.get(scene))
   }
 }
 const onPage=p=>tagged.get(p)||[];
 // Only reuse panels the reader has passed. Opening a page alone does not
 // reveal the final panel at the bottom of a long scroll in the review quiz.
 let comicReview=null;
 function comicTerms(story){
   const terms=new Map();
   for(const s of manga.readPages(story)){
     for(const [w,source] of sources.get(s))if(!terms.has(w))terms.set(w,source)
   }
   return terms
 }
 function comicLink(story){
   const n=comicTerms(story).size;
   return n?btn('manga:words',sign+'この漫画のことば帳　'+n+' 語'+icon('next'),'comic-vocabulary'):''
 }
 function openComic(story,img,fromEnd){
   const terms=comicTerms(story);
   if(!terms.size)return;
   comicReview={story,img,terms,fromEnd};
   list('comic')
 }
 const wordsFor=src=>src==='comic'?[...comicReview.terms.keys()].sort((a,b)=>a.kana.localeCompare(b.kana,'ja')):learned();
 function panelExample(w,hidden=false){
   const {story,img,terms}=comicReview,{pic,text,form,title}=terms.get(w);
   const sentence=text.replaceAll(form,()=>hidden?'<mark aria-label="空欄">　？　</mark>':'<mark>'+form+'</mark>');
   return '<figure class="word-panel"><img width="760" height="504" src="'+img(pic)+'" alt="'+(hidden?'':story.art[pic])+'">'+
     '<figcaption>'+(hidden?'':'<small>'+title+'</small>')+sentence+'</figcaption></figure>'
 }
 function learned(){
   const set=new Set();
   for(const r of Object.values(db.books))for(const key of r.read||[]){
     const terms=index.get(key);if(terms)for(const w of terms)set.add(w)
   }
   return [...set].sort((a,b)=>a.kana.localeCompare(b.kana,'ja'))
 }
 const hasKanji=w=>/\p{Script=Han}/u.test(w.word);
 const sign='<span class="wordicon" aria-hidden="true">あ</span>';
 function cue(p){
   if(!onPage(p).length)return '';
   const hint=p===nodes.open.pages[1]||p===nodes.open.pages[7];
   return btn('vocab',sign+(hint?'点線をタップ':'ことば'),'wordcue','aria-label="このページのことばの読み方と意味"')
 }
 function link(src){
   const n=learned().length;
   return btn('words:'+src,sign+'ことば帳'+(src==='results'?'<b>'+n+' / '+wordList.length+' 語</b>'+icon('next'):'　'+n+' 語'),src==='results'?'allprints wordlink':'wordlink')
 }
 function lesson(w,form=w.word,kana=w.kana){
   const base=form===w.word?'':'<div class="baseword">辞書の形　'+w.word+'（'+w.kana+'）</div>';
   return '<article class="lesson"><h3>'+form+'<small>'+kana+'</small></h3>'+base+definition(w)+'</article>'
 }
 function definition(w){
   const exampleForm=Array.from(w.example.matchAll(pattern),m=>m[0]).find(s=>forms.get(s).w===w);
   return '<p>'+w.meaning+'</p>'+
     '<blockquote>'+w.example.replace(exampleForm,match=>'<strong>'+match+'</strong>')+'</blockquote>'+
     (w.note?'<p class="usagenote">'+w.note+'</p>':'')
 }
 function page(){
   if(mode!=='read')return;
   const rows=onPage(here());if(!rows.length)return;
   studyVolume=mode!=='courtyard'&&book?library.indexOf(book)+1:0;
   pop('このページのことば',rows.map(w=>lesson(w)).join('')+
     '<div class="actions">'+btn('close','本文に戻る','primary')+link('page')+'</div>','wordview');
   for(const w of rows)readingActivity.event('word',w.word)
 }
 let lastY=0,studyVolume=0;
 function list(src,restore=false){
   studyVolume=src==='results'||src==='court'||src==='comic'?0:(book?library.indexOf(book)+1:0);
   const manga=src==='comic';
   const words=wordsFor(src),readable=words.filter(hasKanji).length;
   const back=manga?(comicReview.fromEnd?'close':'manga:intro'):src==='court'?'court:menu':src==='page'?'vocab':src==='menu'?'menu':'results';
   const label=manga?(comicReview.fromEnd?'結末に戻る':'作品に戻る'):src==='court'?'番外編':src==='page'?'本文のことば':src==='menu'?'メニュー':'結果';
   const canQuiz=!manga||words.length>1;
   const guide=manga?'『'+comicReview.story.title+'』で読み終えた場面の言葉です。言葉を押すと、そのコマを見返せます。':'本文の点線をタップすると、その言葉の読み方と意味がわかります。読んだ言葉は五十音順でここに集まります。';
   pop('ことば帳','<div class="platehead">'+btn(back,icon('back')+label,'slim')+'<span>'+words.length+(manga?'':' / '+wordList.length)+' 語</span></div>'+
     (words.length?'<p>'+guide+'</p>'+
       (canQuiz?btn('practice:'+src,(manga?'コマの穴埋め　':'意味から選ぶ　')+Math.min(words.length,3)+'問に挑戦'+icon('next'),'trywords'):'')+
       (readable&&(!manga||readable>1)?btn('reading:'+src,'読み方を選ぶ　'+Math.min(readable,3)+'問に挑戦'+icon('next'),'trykana'):'')+
       words.map(w=>btn('term:'+w.i+':'+src,'<b>'+w.word+'</b><small>'+w.kana+'</small>'+icon('next'),'wordrow')).join(''):
       '<p>本文の点線をタップして、読み方と意味を確かめてみてね。読み進めると、ここに言葉が集まります。</p>'),'wordview');
   if(restore)panel.querySelector('.scroll').scrollTop=lastY
 }
 const backTo=src=>btn('words:'+src+':back',icon('back')+'ことば帳に戻る','slim');
 function term(i,src){
   const w=wordList[i];if(!wordsFor(src).includes(w))return;
   lastY=panel.querySelector('.scroll').scrollTop;
   pop('ことば帳',lesson(w)+(src==='comic'?panelExample(w):'')+backTo(src),'wordview');
   readingActivity.event('word',w.word)
 }
 function mix(items){
   const a=items.slice();
   for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}
   return a
 }
 let session=null;
 function start(src,reading=false){
   const words=wordsFor(src),pool=reading?words.filter(hasKanji):words;
   if(!pool.length||(src==='comic'&&pool.length<2))return;
   studyVolume=src==='results'||src==='court'||src==='comic'?0:(book?library.indexOf(book)+1:0);
   lastY=0;
   const first=mix(pool).slice(0,3);
   session={src,pool,reading,first,questions:first,at:0,missed:[]};
   ask()
 }
 function retry(){
   if(!session?.missed.length||session.at!==session.questions.length)return;
   // Keep the original score and the full choice pool even on a one-word retry.
   session.firstMissed??=session.missed;
   session.questions=mix(session.missed);
   session.missed=[];
   session.at=0;
   ask()
 }
 function recap(){
   const {src,pool,reading,first,firstMissed,questions,missed}=session;
   const score=(all,wrong)=>all.length+'問中、'+(all.length-wrong.length)+'問正解';
   const rows=first.map(w=>{
     const again=missed.includes(w);
     const status=again?'もう一度':firstMissed?.includes(w)?'再挑戦で正解':'正解';
     return '<details class="word-check"><summary><b>'+w.word+'<small>'+w.kana+'</small></b>'+
       '<span'+(again?' class="again"':'')+'>'+status+'</span>'+icon('next')+'</summary>'+
       '<div class="lesson">'+definition(w)+'</div>'+(src==='comic'?panelExample(w):'')+'</details>'
   }).join('');
   const title=missed.length?'ことばの復習':'全問クリア！';
   const next=pool.length>first.length?first.length+'問を選び直す':'もう一度解く（'+first.length+'問）';
   pop(title,'<h3>'+(firstMissed?'再挑戦　':'')+score(questions,missed)+'</h3>'+
     (firstMissed?'<small>初回　'+score(first,firstMissed)+'</small>':'')+
     (missed.length?btn('retryWords','まちがえた'+missed.length+'問に再挑戦'+icon('next'),'trywords'):'')+
     '<div class="word-checks">'+rows+'</div><div class="actions">'+
     btn((reading?'reading:':'practice:')+src,next,missed.length?'':'primary')+
     backTo(src)+'</div>','wordview word-recap')
 }
 function ask(){
   const {src,pool,reading,questions,at}=session,w=questions[at];
   if(!w)return recap();
   // Distractors are real readings. Prefer similar lengths and sounds.
   const blanks=src==='comic'&&!reading;
   const options=mix(src==='comic'?pool:reading||pool.length<3?wordList:pool)
     .filter(k=>k!==w&&(!reading||k.kana!==w.kana));
   if(reading){
     const distance=k=>Math.abs(k.kana.length-w.kana.length)+(k.kana[0]===w.kana[0]?0:1);
     options.sort((a,b)=>distance(a)-distance(b))
   }
   const others=options.slice(0,2);
   session.options=mix([w,...others]);
   const prompt=blanks?'このコマに入っていた言葉は？':reading?'この言葉の読み方は？':'この意味に合う言葉は？';
   const clue=blanks?panelExample(w,true):'<p class="cluedef">'+(reading?w.word:w.meaning)+'</p>';
   const choice=k=>blanks?comicReview.terms.get(k).form:reading?k.kana:k.word;
   pop((session.firstMissed?'再挑戦　':'ことばの復習　')+(at+1)+' / '+questions.length,'<small>'+prompt+'</small>'+clue+'<div class="actions">'+
      session.options.map(k=>btn('wordAnswer:'+k.i,choice(k))).join('')+'</div>'+backTo(src),'wordview')
 }
 function answer(i){
   if(!session?.options?.includes(wordList[i]))return;
   const {src,questions,at}=session,w=questions[at],ok=w.i===i;
   readingActivity.event(ok?'right':'wrong',w.word);
   session.options=null;
   if(!ok)session.missed.push(w);
   session.at++;
   const blanks=src==='comic'&&!session.reading;
   const expected=blanks?comicReview.terms.get(w).form:session.reading?w.kana:w.word;
   pop(ok?'正解！':'答えは「'+expected+'」',(blanks?panelExample(w):'')+lesson(w)+
     (ok||session.reading?'':'<p class="usagenote">選んだ「'+wordList[i].word+'」は、'+wordList[i].meaning+'</p>')+
     '<div class="actions">'+btn('nextword',session.at<questions.length?'次の問題':'おさらいを見る','primary')+backTo(src)+'</div>','wordview')
 }
 function action(a,v,d){
   switch(a){
     case 'gloss':gloss(v);break;
     case 'wordHistory':if(mode==='courtyard')courtyard.history();else historyPage();panel.querySelector('.scroll').scrollTop=historyY;break;
     case 'vocab':page();break;
     case 'words':list(v,d==='back');break;
     case 'term':term(+v,d);break;
     case 'reading':start(v,true);break;
     case 'practice':start(v);break;
     case 'wordAnswer':answer(+v);break;
     case 'nextword':if(session)ask();break;
     case 'retryWords':retry();break;
     default:return false
   }
   return true
 }
 return {typeset,historyEntry,onPage,comicWordKey,learned,cue,link,action,comicLink,openComic,activityVolume:()=>studyVolume}
})();
