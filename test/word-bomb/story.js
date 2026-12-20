// One short adventure per chapter. English keys refer to the original voiced dictionary.
const stories=[
 {
  title:'止まった月の鐘',place:'時計広場',words:['bell','village','suddenly','energy'],
  before:[
   [0,'あれ？　もう夜の十時だよ。月の鐘、いつもなら十回鳴るのに。','surprise'],
   [1,'ソル、鐘の中から青い光が飛び出したよ。ひとつ、ふたつ……十個！','surprise'],
   [0,'あの光、文字になってる！　つないでみよう。','wave']
  ],
  after:[
   [1,'ひとつ目の光が戻った！　でも鐘はしんとしたまま。','idle','worry'],
   [0,'しっ。石だたみの下から……コツ、コツ。だれかいるの？','surprise','think'],
   [1,'返事のかわりに、すき間から手紙が出てきたよ。','place']
  ]
 },
 {
  title:'白い封筒',place:'ランプ通り',words:['paper','letter','receive','deliver'],
  before:[
   [0,'封筒のすみ、丸くかじってある。小さな歯のあとがふたつ。','idle'],
   [1,'「おねがい。十一番目の音が見つかるまで、鐘を鳴らさないで」','surprise'],
   [0,'十一番目？　十時の鐘なのに？　差出人の名前がにじんでるよ。','surprise','think']
  ],
  after:[
   [1,'ランプにかざすと、紙の裏に絵が見える。赤い屋根、大きな木……。','idle'],
   [0,'これ、図書館の貸出カードだ！　昨日ぼくが借りた本にも入ってた。','cheer']
  ]
 },
 {
  title:'絵本のぬけ道',place:'紅葉図書館',words:['book','library','discover','heritage'],
  before:[
   [1,'『月の鐘のつくりかた』。百年も前からこの町にある絵本だって。','smile'],
   [0,'最後のページだけ真っ白だよ。あっ、本の中から水の音！','surprise'],
   [1,'ほら、余白の小さい足あと。ページの奥へ続いてる。','place']
  ],
  after:[
   [0,'最後のページに橋が浮かんだ！　うわっ、足が紙の中に……！','jump','worry'],
   [1,'手をつないで、せーのっ！','cheer']
  ]
 },
 {
  title:'川をのぼる舟',place:'雨音の橋',words:['river','bridge','across','beyond'],
  before:[
   [0,'びしょぬれだ！　ねえ、あの紙の舟、川をさかのぼってない？','surprise'],
   [1,'橋の向こうから糸で引っぱってる子がいる。ほら、小さな耳！','wave'],
   [2,'しーっ！　声が大きいと、ぼくの影がまた飛び出すよ。','surprise','worry']
  ],
  after:[
   [2,'ぼくはネズミのチク。手紙、届いたんだね。さっきのはぼくの影だよ。','smile'],
   [2,'鐘が割れたとき、みんなの影が勝手に走り出したんだ。光で元に戻せるよ。','idle'],
   [0,'じゃあボムの光で道を開こう。チク、その舟に乗せて！','wave']
  ]
 },
 {
  title:'木のうろの鍵',place:'ひみつの森',words:['key','behind','protect','prevent'],
  before:[
   [2,'木の扉の向こうに、鐘を止めた子がいるよ。怒らないって約束して。','idle'],
   [1,'うん。まずはお話を聞きたいな。鍵はどこ？','smile'],
   [2,'なくさないように、ぼくの影に預けたんだ……。','surprise','worry']
  ],
  after:[
   [0,'鍵、あったよ！　あれ？　鍵穴に入れると、くるくる回りだした。','cheer'],
   [1,'これ、オルゴールのねじだ。扉の奥で、だれかが泣いてる。','idle','worry']
  ]
 },
 {
  title:'泣き虫の時計屋',place:'地下の工房',words:['box','picture','repair','method'],
  before:[
   [3,'ぼく、時計屋のおばけ、ポウ。割れた鐘を直そうとして、音を全部こぼしちゃった。','surprise','worry'],
   [0,'この小さな箱は何？　ぼくたちの町の絵が描いてある。','place'],
   [3,'月の鐘の見本だよ。でも、ねじを巻いても最後の音が出ないんだ。','idle','worry']
  ],
  after:[
   [1,'箱の中には十本の歯。でも、いちばん端に小さな丸いくぼみがある。','idle'],
   [3,'そこが十一番目。ぼく、ずっとひとりで、ここに合う音を探してた。','idle'],
   [0,'音を探すなら、声がかえってくる洞くつに行こうよ。','wave']
  ]
 },
 {
  title:'まねっこ洞くつ',place:'鏡の洞くつ',words:['sing','listen','compare','express'],
  before:[
   [0,'やっほー！　……やっほー！　そっくりだ。ポウも歌ってみて！','cheer'],
   [3,'ぼく、大きな声が出ないんだ。これなら、できるけど。コツ、コツ。','idle','worry'],
   [1,'あっ。広場の石だたみの下で聞いたの、ポウの音だったんだ！','surprise']
  ],
  after:[
   [1,'コツ、コツ。……ほら、わたしも石で返してみたよ。','place'],
   [3,'今、箱のくぼみが光ったよ！　上を見て。天井に雪山が映ってる。','cheer']
  ]
 },
 {
  title:'雪の上の足音',place:'星見の山',words:['snow','mountain','courage','overcome'],
  before:[
   [2,'雪で道が消えてる。ぼくの足だと、すっぽり埋まっちゃうよ。','surprise','worry'],
   [0,'ぼくの足あとを踏んで。ほら、ざく、ざく！','walk'],
   [3,'ざく、ざく。ぼくの足は浮いてるから、かわりに木の枝を鳴らすね。','smile']
  ],
  after:[
   [1,'みんなの音が重なるたび、空に光の階段ができたよ！','jump'],
   [2,'いちばん上は月の天文台だ。見て、望遠鏡がこっちを向いてる！','cheer']
  ]
 },
 {
  title:'月から見た町',place:'月の天文台',words:['moon','question','imagine','realize'],
  before:[
   [1,'望遠鏡を反対からのぞくと……百年前の町が見える！','surprise'],
   [0,'みんな窓を開けて、スプーンやお皿を持ってる。夜食の時間かな？','smile'],
   [3,'待って。鐘が十回鳴ったよ。みんなが何かしようとしてる。','idle']
  ],
  after:[
   [0,'いっせいにお皿を鳴らした！　カン、コツ、チーン！','cheer'],
   [1,'十一番目は、鐘を聞いた人からの「聞こえたよ」だったんだ。','smile'],
   [3,'ひとりで箱を鳴らしても、聞こえないわけだね。町に戻ろう！','wave']
  ]
 },
 {
  title:'きみの音',place:'月の鐘楼',words:['friend','song','promise','celebrate'],
  before:[
   [2,'これで九つ。最後の光は鐘の割れ目の中だ。影たちも集まってきたよ！','surprise'],
   [3,'直ったら、今度はぼくが鐘を鳴らしてみる。返事、してくれる？','idle'],
   [0,'もちろん！　セレナはスプーン、チクはどんぐり。ぼくは……このボムの缶！','cheer']
  ],
  after:[
   [1,'十個の光がそろった！　割れ目が金色の線になって、ぴたりと閉じたよ。','cheer'],
   [3,'いくよ。ひとつ、ふたつ……九つ、十！　きみの音も、聞かせて！','wave'],
   [3,'聞こえたよ！　町じゅうの窓に、星みたいな明かりがついた！','cheer'],
   [1,'あれから毎晩、十時の鐘のあとには、少しだけ静かな時間があります。','smile'],
   [0,'耳をすませてみて。だれかの「聞こえたよ」が、きっと聞こえるよ。','wave']
  ]
 }
];
const taleTitle='月の鐘と、十一番目の音';
const isStory=g=>Number.isInteger(g?.episode)&&!!stories[g.episode];
const chapterNo=i=>'第'+(i+1)+'話';
const storyWord=(i,level=opts.level)=>data.find(w=>w.en===stories[i].words[level]&&w.level===level);
const chapterMarks=i=>opts.chapters[i]?.marks;
const clearedCount=()=>stories.filter((s,i)=>chapterMarks(i)).length;
const nextChapter=()=>Math.max(0,stories.findIndex((s,i)=>!chapterMarks(i)));
const cueNotes=[392,494,587,659,587,440,523,659,784,880,1175];
let scene=null;
function bellTone(n,delay=0){
 const f=cueNotes[n];
 tone(f,.88,'sine',delay,.106);tone(f*2,.51,'sine',delay,.031);tone(f*3.02,.28,'sine',delay,.015)
}
function sceneArt(i){
 return `--scenery:var(--chapter${i<6?1:2});--column:${i%2*100}%;--row:${Math.floor(i%6/2)*50}%`
}
function episodeLabel(g){return isStory(g)?stories[g.episode].place:stages[g.round].name}
function markPage(i,outro,page){
 opts.reading={i,outro,page,level:opts.level,player:opts.storyHero,guide:opts.guide,peace:opts.peace}
}
function scriptFor(i,outro,peace=opts.peace){
 const s=stories[i];
 if(outro)return s.after;
 const info=!peace&&bossInfo[i];
 return info?[...s.before,[i===2?0:1,info.clue,'surprise']]:s.before
}
function reading(){
 const r=opts.reading,s=stories[r?.i];
 return s&&scriptFor(r.i,r.outro,r.peace)[r.page]?r:null
}
function resumeChoices(){
 const rows=[];
 for(const [id,slot] of saves.entries()){
  if(!slot)continue;
  const {state:g,level}=slot,done=hasClear(slot);
  rows.push({id,level,player:g.player,short:id?chapterNo(g.episode):done?(g.round+1)+'面クリア':grades[level]+' '+(g.round+1)+'/'+g.set.length,
   title:id?chapterNo(g.episode)+'　'+stories[g.episode].title:episodeLabel(g)+'　'+(g.round+1)+' / '+g.set.length,
   label:done?'クリア！　'+(endOfSet(g)?'結果を見る':'つぎは'+(g.round+2)+'面'):g.word.ja+'　'+g.next+' / '+g.word.en.length+' 文字',episode:g.episode})
 }
 const r=reading();
 if(r)rows.push({id:2,player:r.player,level:r.level,short:chapterNo(r.i),title:chapterNo(r.i)+'　'+stories[r.i].title,
   label:(r.outro?'クリア後の会話':'迷路の前の会話')+'　'+(r.page+1)+' / '+scriptFor(r.i,r.outro,r.peace).length,episode:r.i});
 return rows
}
function openSave(id){
 if(id<2)return resume(saves[id]);
 const r=reading();if(!r)return;
 Object.assign(opts,{level:r.level,storyHero:r.player,guide:r.guide,peace:r.peace});
 scene={i:r.i,outro:r.outro,page:r.page};
 showScene()
}
function chooseSave(){
 const rows=resumeChoices();
 if(rows.length===1)return openSave(rows[0].id);
 panel('saves','どこからつづける？',`<div class="saveList">${rows.map(r=>`<button data-act="openSave" data-i="${r.id}">
 <div class="saveArt artPanel" style="${r.id===0?'--scenery:var(--town)':sceneArt(r.episode)}">${hero(r.player,'cast')}</div>
 <div><small>${r.id===2?'しおり':'迷路'}　·　${grades[r.level]}　·　${names[r.player]}</small><strong>${r.title}</strong><span>${r.label}</span></div>${icon('play')}</button>`).join('')}</div>`)
}
// Apply a single reflection to every occupied square including the starting courtyard.
function arrangeEpisode(g){
 const flip=[0,1,2,3,0,2,1,3,0,1][g.episode];
 const cell=p=>((flip&1)?W-1-xof(p):xof(p))+W*((flip&2)?H-1-yof(p):yof(p));
 const mirror=table=>Object.fromEntries(Object.entries(table).map(([p,v])=>[cell(+p),v]));
 g.grid=g.grid.map((_,p)=>g.grid[cell(p)]);g.items=mirror(g.items);g.tiles=mirror(g.tiles);
 g.door=cell(g.door);g.hero=actor(cell(0));
 for(const m of g.mobs){m.was=m.p=cell(m.p);if(flip&1)m.face=4-m.face}
 g.shield=!opts.peace
}
function storyMap(){
 if(game)home();
 scene=null;
 const done=clearedCount(),cursor=nextChapter(),r=reading();
 const resumeLink=saves[1]?btn('openSave',icon('play')+chapterNo(saves[1].state.episode)+'の迷路','minor',1):r?btn('openSave',icon('book')+'しおり '+chapterNo(r.i),'minor',2):'';
 panel('chapters',taleTitle,`<div class="taleTop"><span>${grades[opts.level]}　·　全10話</span><div>${resumeLink}${btn('album',icon('star')+'合言葉帳','minor')}</div><span>${icon('star')} ${done} / 10</span></div>
 <div class="chapterGrid">${stories.map((s,i)=>`<button class="chapterCard artPanel ${chapterMarks(i)?'cleared':i===cursor?'current':''}" data-act="chapterStart" data-i="${i}" style="${sceneArt(i)}">
 ${bossInfo[i]?'<div class="bossMedallion" aria-label="'+bossInfo[i].name+'">'+pic(bossInfo[i].key+'0')+'</div>':''}<small>${chapterNo(i)}</small>${chapterMarks(i)?icon('star'):i===cursor?icon('play'):''}<span>${s.title}</span></button>`).join('')}</div>
 <div class="taleSettings switches"><button data-act="storyHero"></button><button data-act="guide">つづりガイド<b></b></button><button data-act="peace">れんしゅう<b></b></button></div>
 <p class="fine" id="settingnote"></p>`);
 storyHero();toggles();
 $('.chapterCard[data-i="'+cursor+'"]').focus({preventScroll:true})
}
function storyHero(){
 const i=opts.storyHero;
 $('[data-act=storyHero]').innerHTML=hero(i,'cast')+names[i]+icon('swap')
}
function openChapter(i,outro=false){
 scene={i,outro,page:0};showScene()
}
function storyMark(kind){
 const signs={
  worry:'<path d="M27 7C24 18 13 26 13 34a13 13 0 1 0 26 0c0-9-9-16-12-27Z" fill="#62dfff"/><path d="M21 30q-4 8 3 10" stroke="white" stroke-width="4" fill="none"/>',
  question:'<path fill="#fff09a" d="M10 17Q10 4 27 4Q44 4 44 16Q44 24 35 28Q30 30 30 35H19Q19 26 25 22Q32 18 31 15Q30 10 24 13Q21 14 21 18Z"/><circle cx="24" cy="45" r="6" fill="#ffe26c"/>',
  joy:'<path d="M21 4Q24 21 38 23Q24 28 21 44Q18 28 4 23Q18 20 21 4ZM43 28Q45 37 53 39Q45 41 43 51Q41 41 33 39Q41 37 43 28Z" fill="#ffe34a"/>',
  surprise:'<path d="M8 5 19 3 20 26 15 27ZM29 29 26 25 42 8 49 18ZM31 40 32 35 51 35 49 45Z" fill="#ffc739"/>'
 };
 return `<svg class="storyMark ${kind}" viewBox="0 0 56 56" stroke="#57213d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${signs[kind]}</svg>`
}
function showScene(){
 const {i,outro,page}=scene,s=stories[i],script=scriptFor(i,outro);
 const [who,line,motion,face]=script[page],last=page===script.length-1,final=i===9,ending=final&&outro&&page>=2;
 const answer=final&&outro&&page===1;
 const label=answer?'鐘にこたえる':!last?'つぎへ':!outro?'迷路へ':final?'おしまい':'次の話へ';
 const supporting=who===0?1:who===1?0:opts.storyHero;
 const left=who===1?supporting:who,right=who===1?1:supporting;
 const actorName=[...names,'チク','ポウ'][who],accent=[...colors,'#ffe695','#deb2ff'][who];
 const mark=face==='worry'?'worry':line.includes('？')?'question':motion==='cheer'||face==='hooray'?'joy':motion==='surprise'?'surprise':'';
 const actorArt=a=>`<div class="cutout ${a===who?'talking':''}">${hero(a,'story')}${a===who&&mark?storyMark(mark):''}</div>`;
 const w=storyWord(i),boss=last&&!outro&&!opts.peace&&bossInfo[i];
 const listenKey=btn('listen',icon('sound')+(opts.guide?'合言葉　<strong>'+w.en+'</strong>':'合言葉を聞く'),'minor password',w.id);
 panel('tale',chapterNo(i)+'　'+s.title,`<div class="landscape artPanel" style="${sceneArt(ending?10:i)}" aria-hidden="true"></div>
 <div class="castLine" aria-hidden="true">${actorArt(left)}${actorArt(right)}</div>
 <div class="sceneNav">${btn('mapBack','お話一覧')}${!outro&&!last&&chapterMarks(i)?btn('readEnd','結末を読む'):''}${outro?'':last?listenKey:btn('beginEpisode','迷路へ'+icon('play'))}</div>
 <div class="speech" style="--actor:${accent}"><div class="speaker">${actorName}</div>
 <div class="line" aria-live="polite">${line}</div>
 <div class="sceneProgress" aria-hidden="true">${script.map((_,k)=>`<i class="${page===k?'now':''}"></i>`).join('')}</div>
 <div class="pageKeys">${page?'<button class="circle" data-act="pageBack" aria-label="前のセリフに戻る">'+icon('back')+'</button>':''}
 ${btn('pageTurn',label+icon(answer?'star':'play'),'primary')}</div>
 </div>${!outro&&saves[1]?'<div class="saveAlert">迷路に入るとストーリーの中断データを上書きします</div>':''}`,false);
 scene.motion=motion;scene.who=who;scene.face=face;
 markPage(i,outro,page);save();
 if(answer)cueNotes.slice(0,10).forEach((_,n)=>bellTone(n,n*.115));
 else if(ending&&page===2){bellTone(10);chime([523,659,784,1047])}
 else if(outro&&page===0)bellTone(i);
 else if(boss)speak(w.id,0,false)
}
function turnPage(){
 if(popup!=='tale')return;
 const {i,outro}=scene;
 if(++scene.page<scriptFor(i,outro).length){showScene();return}
 if(!outro)beginEpisode();
 else if(i===9)storyEnd();else openChapter(i+1)
}
function beginEpisode(){
 const i=scene.i;
 start(opts.storyHero,[storyWord(i)],i)
}
function saveChapter(g,report){
 const i=g.episode,prev=opts.chapters[i];
 const earned=new Set(prev?.earned||[]);
 if(prev?.word!=null)earned.add(prev.word);
 earned.add(g.word.id);
 opts.chapters[i]={marks:report.marks.map((v,k)=>v||!!prev?.marks[k]),word:g.word.id,earned:[...earned]};
 markPage(i,true,0);
 save()
}
function storyEnd(){
 delete opts.reading;save();
 const count=clearedCount();
 panel('ending','十一番目の音',`<div class="endArt artPanel" style="${sceneArt(10)}">${hero(0)}${hero(1)}</div>
 <p class="endText">「聞こえたよ！」</p>
 <div class="endNotes">${stories.map((s,i)=>btn('noteChime',icon('star'),chapterMarks(i)?'lit':'unlit',i)).join('')}</div>
 <div class="fine">${count===10?'全10話クリア！　星を押すと、集めた音が鳴るよ。':'読んだお話　'+count+' / 10　　まだ見ていないお話もあるよ。'}</div>
 <div class="btns">${btn('home','タイトルへ')}${btn('album','合言葉帳')}${btn('mapBack','お話一覧','primary')}</div>`,false);
 $$('.endNotes button').forEach((b,i)=>{b.disabled=!chapterMarks(i);b.setAttribute('aria-label',chapterNo(i)+'の音')});
 cueNotes.forEach((_,n)=>bellTone(n,n*.155))
}

// The album follows its own level selector. Looking ahead never alters a maze or grants a story star.
let album=null,puzzle=null;
function hasWordStar(i,level){
 const c=opts.chapters[i],id=storyWord(i,level).id;
 return !!c&&(c.word===id||c.earned?.includes(id))
}
function openAlbum(){
 const level=opts.level;
 const recent=reading()?.i??(isStory(game)?game.episode:null);
 const first=stories.findIndex((s,i)=>hasWordStar(i,level)&&!opts.spelled?.[storyWord(i,level).id]);
 album={i:recent??Math.max(0,first),level,ending:popup==='ending'};
 showAlbum()
}
function albumStrip(i,level){
 return `<div class="leafStrip">${stories.map((s,k)=>{
  const w=storyWord(k,level),gold=hasWordStar(k,level),done=opts.spelled?.[w.id];
  return `<button data-act="leaf" data-i="${k}" aria-pressed="${i===k}" aria-label="${chapterNo(k)} ${s.title}${gold?' 迷路クリア':''}${done?' つづり完成':''}" class="${gold?'found':''}">${k+1}${gold?icon('star'):''}${done?icon('check'):''}</button>`
 }).join('')}</div>`
}
function showAlbum(){
 const {i,level}=album,w=storyWord(i,level),done=!!opts.spelled?.[w.id];
 const count=stories.filter((s,k)=>hasWordStar(k,level)).length;
 const practiced=stories.filter((s,k)=>opts.spelled?.[storyWord(k,level).id]).length;
 puzzle=null;
 panel('album','合言葉帳',`<div class="albumBar">
 <div class="bookgrade">${grades.map((l,k)=>btn('albumLevel',l,k===level?'on':'',k)).join('')}</div>
 <div class="recordBar"><span>${icon('star')}迷路 ${count}/10</span><span>${icon('check')}つづり ${practiced}/10</span></div></div>
 <div class="openBook"><div class="pictureCard artPanel" style="${sceneArt(i)}">
 <strong>${chapterNo(i)}　${stories[i].title}</strong>${hero(i%2,'guide')}
 <div class="wordCaption"><b>${w.en}</b><span>${w.ja}</span></div></div>
 <div class="lesson">
 <div class="wordAudio">${btn('listen',icon('sound')+'発音','minor',w.id)}${btn('slow',icon('sound')+'ゆっくり','minor',w.id)}</div>
 <div class="sample"><div><b>${emphasize(w)}</b><p>${w.meaning}</p></div>${btn('sentence',icon('sound'),'circle',w.id)}</div>
 ${btn('shuffleWord',(done?'もう一度ならべる':'文字をならべる')+icon('play'),'primary')}
 </div></div>${albumStrip(i,level)}`);
 $('[data-act=sentence]').setAttribute('aria-label','例文を聞く');
 const selected=$('.leafStrip [aria-pressed=true]');selected.title=w.en
}
// Book practice is a short, self-contained round. Only the story album earns its own marks.
function bookSpelling(deck,full=deck){
 shuffleWord({deck,full,index:0,marks:{}})
}
function shuffleWord(course=null){
 const w=course?course.deck[course.index]:storyWord(album.i,album.level);
 const i=course?w.group:album.i,letters=mix(w.en);
 const title=course?(course.deck===course.full?'文字ならべ':'つづりの復習')+'　'+(course.index+1)+' / '+course.deck.length:
  chapterNo(i)+'　つづりに挑戦';
 if(letters.join('')===w.en){
  const j=letters.findIndex(c=>c!==letters[0]);
  if(j>0)[letters[0],letters[j]]=[letters[j],letters[0]]
 }
 if(course)course.marks[w.id]=new Set();
 puzzle={course,w,letters,at:0,misses:0,done:false,action:'wave',when:performance.now()};
 panel('sortWord',title,`<div class="challenge artPanel" style="${sceneArt(i)}">
  ${hero(0,'puzzle')}<div class="riddle"><strong>${w.ja}</strong>
  <div>${btn('listen',icon('sound')+'発音','minor',w.id)}${btn('slow',icon('sound')+'ゆっくり','minor',w.id)}</div></div>${hero(1,'puzzle')}
 </div>
 <div class="answerRow" aria-label="つづり">${letters.map((_,k)=>`<span class="${k===0?'now':''}"></span>`).join('')}</div>
 <div class="sortStatus" role="status">文字を順番にタップしよう</div>
 <div class="pool">${letters.map((l,k)=>btn('placeLetter',l,'letterKey',k)).join('')}</div>`);
 $('.pool button').focus({preventScroll:true});speak(w.id,0,false)
}
function placeLetter(n){
 const q=puzzle;
 if(popup!=='sortWord'||!q||q.done||!q.letters[n])return;
 const w=q.w,ch=q.letters[n],key=$('[data-act=placeLetter][data-i="'+n+'"]'),status=$('.sortStatus');
 q.when=performance.now();
 if(ch!==w.en[q.at]){
  if(q.course)q.course.marks[w.id].add(q.at);
  q.action='surprise';q.misses++;tone(340,.18,'triangle',0,.055,190);
  if(!reduced.matches)key.animate([{transform:'translateX(0)'},{transform:'translateX(-12%)'},{transform:'translateX(10%)'},{transform:'none'}],{duration:210});
  status.textContent=q.misses===1?'おしい！　もう一度選んでみよう':'金色の文字をタップしてね';
  if(q.misses>1)$$('.letterKey').forEach((b,k)=>b.classList.toggle('suggest',q.letters[k]===w.en[q.at]));
  return
 }
 q.letters[n]=null;q.misses=0;q.action='smile';key.disabled=true;
 $$('.letterKey.suggest').forEach(b=>b.classList.remove('suggest'));
 const slots=$$('.answerRow span'),target=slots[q.at++];
 target.textContent=ch;target.className='got';
 slots[q.at]?.classList.add('now');
 if(!reduced.matches){
  const a=key.getBoundingClientRect(),b=target.getBoundingClientRect();
  target.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(.9)`},{transform:'translateY(-12%)',offset:.8},{transform:'none'}],{duration:265,easing:'ease-out'})
 }
 if(q.at<w.en.length){
  tone(cueNotes[q.at-1],.24,'triangle',0,.08);status.textContent='いいね！　あと '+(w.en.length-q.at)+' 文字';return
 }
 q.done=true;q.action='cheer';
 $('.answerRow').classList.add('done');
 status.textContent='完成！　'+w.en+'　'+w.ja;
 const course=q.course;
 if(course){
  const label=course.index+1===course.deck.length?'結果を見る':'次の単語へ';
  $('.pool').innerHTML=btn('backBook','単語帳に戻る')+btn('nextSpelling',label+icon('play'),'primary')
 }else{
  (opts.spelled??={})[w.id]=true;save();
  $('.pool').innerHTML=btn('backAlbum','合言葉帳に戻る')+btn('nextPuzzle',(album.i===9?'第１話へ':'次の合言葉へ')+icon('play'),'primary')
 }
 $('.pool .primary').focus({preventScroll:true});bellTone(course?course.index:album.i);speak(w.id,0,false)
}
function nextSpelling(){
 if(popup!=='sortWord'||!puzzle?.done||!puzzle.course)return;
 const course=puzzle.course,{deck,full,marks}=course;
 if(++course.index<deck.length)return shuffleWord(course);
 const missed=deck.filter(w=>marks[w.id].size);
 course.missed=missed;
 const n=missed.length,focus=n>0&&n<full.length;
 const caption=n?'下線の文字を覚えて、もう一度！':'一度もまちがえずにならべられたね！';
 panel('spellResult','文字ならべ　'+deck.length+'語完成！',`<div class="caption">${caption}</div>
 <div class="reviewList">${(n?missed:deck).map(w=>wordRow(w,false,marks[w.id])).join('')}</div>
 <div class="btns${focus?' retryActions':''}">${btn('backBook','単語帳に戻る')}
 ${btn('repeatSpelling',focus||deck!==full?'全'+full.length+'語をもう一度':'もう一度挑戦',focus?'minor':'primary')}
 ${focus?btn('retrySpelling',n+'語だけ復習','primary'):''}</div>`);
 $('#panel').classList.add('recap');
 chime(n?[523,784]:[523,659,784,1047])
}
