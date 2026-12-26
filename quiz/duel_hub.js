window.createQuizHub = ({setScreen,openCatalog,launch,react,deal}) => {
  const $ = id=>document.getElementById(id);
  const root=document.querySelector('.duel');
  const {items,rarities}=window.quizPrizes;
  const stories=window.quizStories;
  const storageKey='hidamari.quiz.players.v1';
  let players=[], player, mode, chapter=null, saved=true,previous;
  try {
    previous=localStorage.getItem(storageKey);
    const stored=JSON.parse(previous||'[]');
    if(!Array.isArray(stored)||stored.some(p=>!p?.eq||!Array.isArray(p.owned)))throw Error('Invalid local save');
    players=stored;
  } catch { saved=false; }
  const L=window.quizLearning;
  let partner=null, style=null, reviewing=false, catalog=[], custom=null;
  const turn=n=>partner&&n%2?partner:player;
  function clearRound(){adventure.reset();buzz.reset();partner=null;style=null;chapter=null;reviewing=false;custom=null;}
  const panel=$('hub-content');
  const find=id=>items.find(item=>item.id===id);
  const fmt=n=>n.toLocaleString('ja-JP');
  const node=(tag,text,cls='')=>{
    const n=document.createElement(tag);
    n.textContent=text;
    n.className=cls;
    return n;
  };
  const button=(text,fn,cls='')=>{
    const b=node('button',text,cls);
    b.type='button';
    b.onclick=fn;
    return b;
  };
  const buzz=window.createBuzzMatch({mode:()=>mode,player:()=>player,panel,page,node,button,find,modes,
    select:()=>mode==='study'?openCatalog():genres(),friend:goBack=>online.entry(goBack)});
  const online=window.createOnlineMatch({panel,page,node,button,find,player:()=>player,save,catalog:()=>catalog,deal});
  const daily=window.createQuizDaily({panel,page,node,button,home,player:()=>player,players,save,named});
  const adventure=window.createAdventure({buzz,mode:()=>mode,player:()=>player,catalog:()=>catalog,
    panel,node,button,page,modes,launch,find,save});
  const life=window.createQuizLife({parent:()=>gate,panel,node,button,page,home,getPlayer:()=>player,players,save,find,shop,
    rewards:()=>rewards,
    review(file,kind='miss'){clearRound();mode='study';reviewing=kind;launch(file);},
    packName:file=>catalog.find(x=>x.file===file)?.title||file,modes});
  const gate=window.createParentGate({panel,node,button,page,home,report:life.report});
  const hosts=window.createQuizHosts({getPlayer:()=>player,node,button,page,panel,home,profiles,save,
    study(id){
      clearRound();mode='study';
      if(id==='mcGo')buzz.menu();
      else if(id==='mcGen'&&player.journey.misses.length)life.challenge(modes);
      else modes();
    }});
  const studio=window.createFamilyStudio({panel,node,button,page,player:()=>player,partner:()=>partner,
    versus:()=>style==='vs',launch(data){
      mode='quiz';
      chapter=null;
      reviewing=false;
      custom=data;
      launch('家族クイズ');
    }});
  function studioLink(back){
    return button('✎ 家族クイズを作る・遊ぶ',()=>studio.open(back),'open-studio');
  }
  function persist(){
    if(saved)try {
      // Never let an older tab erase another tab's progress or repay a result.
      if(localStorage.getItem(storageKey)!==previous){
        saved=false;
        $('storage-warning').textContent='別のタブで記録が更新されました。この画面の変更は保存されません。再読み込みしてください。';
      }else{
        const current=JSON.stringify(players);
        localStorage.setItem(storageKey,current);
        previous=current;
      }
    }catch{saved=false}
    $('storage-warning').hidden=saved;
    return saved;
  }
  function save(){
    persist();
    sync();
  }
  const resumable=()=>!partner&&!reviewing&&!custom;
  function checkpoint(file,title,round,answers,used){
    if(!saved||!resumable()||round.length!==20)return false;
    const progress=window.quizCheckpoint.encode(mode==='quiz',round,answers,used);
    const entry={...progress,file,chapter,title:chapter===null?title:chapterData(chapter)[0],
      slot:buzz.actor()?.slot,...adventure.point()};
    (player.journey.paused??={})[mode]=entry;
    return persist();
  }
  function restore(entry){
    if(entry!==player.journey.paused?.[mode])return false;
    const {chapter:i,slot,file}=entry;
    if(entry.scene)return adventure.resume(entry);
    if(i!==null){
      if(!Number.isInteger(i)||i<0||i>player[mode]||i>=rivals[mode].length)return false;
      const data=chapterData(i);
      if((data[4]||data[1])!==file||(slot&&slot!==rivals[mode][i]))return false;
      chapter=i;
    }else if(slot&&!buzz.everyone().some(r=>r.slot===slot))return false;
    if(slot)buzz.stage(slot);
    return true;
  }
  function resumeCard(){
    const entry=player.journey.paused?.[mode];
    if(!entry?.history?.length)return;
    const n=entry.history.length,action=n===20?'結果を見る':'第'+(n+1)+'問から再開';
    const b=button('',()=>launch(entry.file,entry),'resume-game');
    const progress=node('progress','');
    progress.max=20;
    progress.value=n;
    progress.setAttribute('aria-label',n+'問回答済み');
    b.append(node('small',(entry.slot?'⚡ '+buzz.contestant(entry.slot).name+'戦':entry.scene||entry.chapter!=null?'ストーリー':'ひとりで挑戦')+'　'+n+'/20 問回答済み'),
      node('strong',entry.title),progress,node('span',action+'　›'));
    panel.append(b,node('small','同じモードで別のひとり用対決に答えると上書きされます。','resume-hint'));
  }
  const modeNames={study:'勉強',quiz:'クイズ'};
  function continueLabel(entry){
    const n=entry.history.length;
    return n===20?'結果を見る':'第'+(n+1)+'問から';
  }
  function homeResume(){
    const nav=$('home-resume');
    nav.replaceChildren();
    for(const [key,name] of Object.entries(modeNames)){
      const entry=player?.journey.paused?.[key];
      if(!entry&&(player||!players.some(p=>p.journey?.paused?.[key])))continue;
      const resume=button('',named(()=>{
        clearRound();
        mode=key;
        const current=player.journey.paused?.[key];
        if(current)launch(current.file,current);
        else modes();
      }));
      resume.disabled=key==='study'&&!catalog.length;
      resume.dataset.mode=key;
      resume.append(node('span','▶ '+name+'の続き'),node('strong',entry?continueLabel(entry):'名前を選ぶ'));
      nav.append(resume);
    }
    nav.hidden=!nav.childElementCount;
  }
  function sync(){
    if(player)L.record(player);
    const title=find(player?.eq.称号)?.name;
    $('profile').textContent=player?player.name+'　🪙 '+fmt(player.coins)+(title?' ・ '+title:''):'名前を選ぶ';
    $('profile').title=$('profile').textContent;
    const total=player?.journey.days[L.day()]?.total||0;
    $('study-today').textContent=!player?'勉強で景品を集める':total>=20?'✓ 今日の20問 達成！':'今日の目標　20問';
    homeResume();
    daily.fill($('daily'));
    $('greeting').hidden=!player;
    if(player)$('greeting').textContent=find(player.eq.キャラ).name+'「'+life.greeting(player)+'」 ›';
    const eq=player?.eq||{};
    $('player-name').textContent=find(eq.キャラ||'cat').name;
    $('counter').dataset.name=player?.name||'';
    root.dataset.frame=eq.フレーム||'';
    root.dataset.bg=eq.背景||'';
    root.dataset.color=eq.カラー||'';
    root.dataset.theme=eq.ステージ||'';
    root.dataset.fx=eq.演出||'';
    root.dataset.music=eq.BGM||'';
  }
  function portrait(pose,n){
    hosts.stage(pose);
    const active=root.dataset.screen==='question'?turn(n):player;
    const eq=active?.eq||{};
    $('player-name').textContent=find(eq.キャラ||'cat').name;
    root.dataset.fx=eq.演出||'';
    const id=eq.キャラ||'cat';
    const costume=Number((eq.衣装||'wear0').slice(4));
    const slot=$('avatar');
    const original=id==='cat'&&!costume&&!eq.小物&&!eq.服の色;
    slot.hidden=original;
    slot.replaceChildren();
    if(!original)slot.append(window.quizPortrait(id,costume,eq.小物,pose,false,eq.服の色));
    return original;
  }
  function page(title,back=home){
    window.speechSynthesis?.cancel();
    setScreen('hub');
    react('title');
    delete root.dataset.daily;
    panel.replaceChildren();
    $('hub-title').textContent=title;
    $('hub-back').onclick=back;
    $('hub-title').focus();
    root.scrollIntoView?.();
  }
  function home(){
    gate.close();
    panel.replaceChildren();
    clearRound();
    sync();
    window.speechSynthesis?.cancel();
    setScreen('title');
    react('title');
    root.scrollIntoView?.();
  }
  function profiles(after,adding=false){
    page(adding?'2人目を登録':'だれが遊ぶ？',adding?family:home);
    panel.append(node('p','ニックネームを選ぶと、両モードの続きから遊べます。'));
    const list=node('div','','tiles');
    const select=p=>{
      if(!adding)player=p;
      L.record(p);
      // Honor study progress earned before the host collection was introduced.
      const earned=items.filter(x=>x.kind==='出題役'&&!p.owned.includes(x.id)&&x.condition[1](p));
      if(earned.length){
        p.owned.push(...earned.map(x=>x.id));
        persist();
      }
      sync();
      after(p);
    };
    for(const p of players)if(!adding||p!==player){
      const tile=button(p.name+'　🪙 '+fmt(p.coins),()=>select(p),'player-tile');
      if(!adding)for(const [key,name] of Object.entries(modeNames)){
        const entry=p.journey?.paused?.[key];
        if(entry)tile.append(node('small',name+'　'+continueLabel(entry)));
      }
      list.append(tile);
    }
    const form=node('form','','new-name');
    const input=node('input','');
    input.placeholder='新しいニックネーム';
    input.setAttribute('aria-label',input.placeholder);
    input.required=true;
    input.maxLength=12;
    input.autocomplete='off';
    const submit=node('button','登録','primary');
    const message=node('p','','gold');
    form.append(input,submit);
    form.onsubmit=e=>{
      e.preventDefault();
      const name=input.value.trim().normalize('NFKC');
      if(!name || name.length>12 || players.some(p=>p.name===name)){
        message.textContent='別の名前を入力するか、登録済みの名前を選んでね。';
        return;
      }
      const p={name,coins:0,study:0,quiz:0,rounds:0,best:0,marks:{},owned:['cat','wear0'],eq:{キャラ:'cat',衣装:'wear0'}};
      players.push(p);
      save();
      select(p);
    };
    panel.append(list,form,message,node('small','記録はこのブラウザだけに保存されます。家族が見られるので本名は使わないでね。'));
    const greeter=node('img','','greeter');
    greeter.src='home/sol-ready.webp';
    greeter.alt='';
    panel.append(greeter);
  }
  function named(fn){return ()=>player?fn():profiles(fn);}
  function prizeGoals(){
    const j=L.record(player);
    const today=L.day();
    const id=player.eq.キャラ;
    const bond=j.bond[id]||0;
    const goals=[];
    function offer(key,n,goal,caption,open){
      const item=find(key);
      if(!item||player.owned.includes(key)||n>=goal)return;
      goals.push({item,n,goal,caption,open});
    }
    const total=j.days[today]?.total||0;
    offer('wear'+(15+L.season(today)),total,20,'今日あと'+(20-total)+'問',openCatalog);
    offer('card-'+id,bond,60,find(id).name+'とあと'+(60-bond)+'問',openCatalog);
    if(j.misses.length){
      for(const [key,goal] of [['reader',10],['aurora',20]]){
        offer(key,j.cleared,goal,'苦手をあと'+(goal-j.cleared)+'問克服',()=>life.challenge(modes));
      }
    }
    offer('wear14',Math.max(bond,...Object.values(j.bond)),100,'1人のキャラで勉強100問',openCatalog);
    const R=window.quizRoutes,story=R.books.study,progress=R.record(player,'study');
    const volumeIndex=story.worlds.findIndex(w=>!R.completed(progress,w.close.id));
    if(volumeIndex!==-1){
      const w=story.worlds[volumeIndex];
      const steps=Number(R.completed(progress,w.start.id))+Math.max(...w.paths.map(p=>
        Number(R.completed(progress,p.a.id))+Number(R.completed(progress,p.b.id))));
      offer('post-'+w.id,steps,4,'第'+(volumeIndex+1)+'巻をあと'+(4-steps)+'話で完走',()=>adventure.map(volumeIndex));
    }else if(!R.completed(progress,story.last.id)){
      offer('dawnRail',4,5,'終章をクリア',()=>adventure.map(4));
    }else{
      const todo=story.worlds.findIndex(w=>R.routes(progress,w).length<w.paths.length);
      if(todo!==-1)offer('postStars',R.stats(progress,story).paths,12,'すべての宝物を集める',()=>adventure.map(todo));
    }
    offer('wear9',player.study,stories.study.chapters.length,'勉強編の章をすべてクリア',storyPage);
    offer('crown',player.best,20,'1人で勉強20問を全問正解',openCatalog);
    if(!goals.length)return;
    const box=node('section','','prize-goals');
    box.setAttribute('aria-label','勉強で狙える景品');
    const card=button('',()=>goals[index].open(),'goal-card');
    const cycle=button('↻',()=>{index=(index+1)%goals.length;render();},'goal-next');
    cycle.setAttribute('aria-label','次の景品を見る');
    cycle.hidden=goals.length===1;
    let index=0;
    function render(){
      const {item,n,goal,caption}=goals[index];
      const thumb=node('span','','goal-art');
      const info=node('span','','goal-info');
      if(item.kind==='衣装'||item.kind==='カード'){
        const card=item.kind==='カード';
        thumb.append(window.quizPortrait(id,card?9:Number(item.id.slice(4)),card?'crown':'','result',false,player.eq.服の色));
      }else thumb.textContent=item.icon;
      const meter=node('progress','');
      meter.max=goal;meter.value=n;
      meter.setAttribute('aria-label',item.name+'の進み具合');
      info.append(node('small','✦ 狙える景品　'+(index+1)+' / '+goals.length),
        node('strong',item.name),node('span',caption+' ›'),meter);
      card.replaceChildren(thumb,info);
    }
    box.append(card,cycle);
    panel.append(box);
    render();
  }
  function modes(){
    clearRound();
    const study=mode==='study';
    page(study?'勉強モード':'クイズモード');
    resumeCard();
    const story=stories[mode];
    if(study&&L.due(player.journey).length)life.recallCard();
    else panel.append(node('p',study?'第5・10・15・20問は正解で各＋50コイン！':'雑学4択は全'+window.quizDeck.total.toLocaleString('ja-JP')+'問。コインと景品はお休みです。'));
    const row=node('div','','tiles');
    const storyMode=button('ストーリー',storyPage,'story-link');
    storyMode.append(node('small',player[mode]+' / '+story.chapters.length+' 章完走'));
    const freeMode=button('フリープレイ',study?openCatalog:genres,'free-link');
    freeMode.append(node('small',study?catalog.length+' 教材から選ぶ':Object.keys(window.quizTrivia).length+' ジャンルと画像'));
    row.append(storyMode,freeMode);
    panel.append(row,buzz.entry(),adventure.entry());
    if(study){
      prizeGoals();
      const links=node('div','','filters');
      links.append(button('↻ リベンジ '+player.journey.misses.length+'問',()=>life.challenge(modes),'revenge'),
        button('今日のミッション',life.journal));
      panel.append(links);
      const ladder=node('details','','ladder');
      ladder.append(node('summary','賞金表 ・ 全問正解の特典'));
      for(const [n,rank,c] of rewards)ladder.append(node('p',n+'問'+(n===20?'':'〜')+'　'+rank+'　🪙 '+fmt(c)));
      panel.append(ladder);
    }else panel.append(daily.entry(modes),studioLink(modes),node('p','フリープレイで時事・ニュースや画像クイズにも挑戦！'));
  }
  function genres(){
    page(buzz.active()?'早押し対決 ・ '+buzz.actor().name:'雑学4択',buzz.active()?()=>buzz.menu():modes);
    panel.append(node('p','各400問から20問。途中で画像問題も出るよ。'));
    const row=node('div','','tiles');
    for(const genre of Object.keys(window.quizTrivia))row.append(button(genre,()=>launch(genre),'genre'));
    row.classList.add('genre-grid');
    row.append(button('ミックス',()=>launch('ミックス'),'genre mixed'),
      button('画像クイズ',()=>launch('画像クイズ'),'genre image-game'));
    panel.append(row,node('small','画像クイズは全'+window.quizDeck.images+'問から、図を見て答える20問。'));
  }
  const rivals={study:['leo','iris','yuto','ren','rio','shion','yulios'],quiz:['michelle','haru','noir','sora','arca']};
  const secrets={
    study:['七つ目の星','理科','夜が明けても、ひとつだけ光らない星がある。ユリオスは言った。「この星をともせるのは、自分の間違いを恐れない人だけだ」','七つ目の星は、まちがいを何度でも解き直す君の光。六つの星がそのまわりを巡り始め、星空に新しいひだまりが生まれた。','nyushi_rika.json'],
    quiz:['閉園後の秘密','ミックス','朝焼けの中にもう一つのゴンドラを発見。アルカがいろいろな謎を混ぜて待っている。','魔法の時計が逆回転。夜の遊園地で出会ったみんなの笑顔が、空いっぱいの花火になった。']
  };
  const chapterData=i=>stories[mode].chapters[i]||secrets[mode];
  function rival(){
    if(adventure.active())return adventure.rival();
    if(chapter===null)return null;
    return buzz.contestant(rivals[mode][chapter]);
  }
  function chapterPage(i){
    buzz.reset();
    const [title,subject,intro,,file]=chapterData(i);
    chapter=i;
    const enemy=rival();
    page(title,storyPage);
    const card=node('div','','rival-card');
    card.append(window.quizPortrait(enemy.id,9,'crown','ready'),node('strong','対戦相手　'+enemy.name));
    const q={lines:window.quizEncounters.conversations[mode+'-'+i],rival:rivals[mode][i]};
    const actions=node('div','','episode-actions');
    actions.append(button('20問に挑戦',()=>launch(file||subject),'primary play-story'),
      button('⚡ 早押しで挑戦',()=>{buzz.stage(q.rival);launch(file||subject);},'play-buzz'));
    panel.append(card,node('p',intro,'narrative'),adventure.dialogue(q,enemy).talk,
      node('strong',subject,'gold'),actions,
      node('small','通常は最後の5問で3問正解、早押しは合計点で勝利！'),
      node('small','早押しは「'+enemy.speed+'」。押したら8秒以内に答えよう。'));
  }
  function storyPage(){
    buzz.reset();
    chapter=null;
    const book=stories[mode];
    page(book.title,modes);
    panel.append(button('分岐ストーリー　'+window.quizRoutes.books[mode].title+' ›',()=>adventure.map(),'adventure-jump'));
    const rows=node('div','','chapters world-map');
    rows.dataset.world=mode;
    const icons=mode==='study'?['⚓','📚','🌉','💡','🌏','🎹','🌠']:['🍬','🏟','🗝','🎡','🌌'];
    [...book.chapters,secrets[mode]].forEach(([title,subject],i)=>{
      const locked=player[mode]<i,secret=i===book.chapters.length;
      const won=player.journey.wins[mode+'-'+i];
      const b=button('',()=>chapterPage(i),'island');
      const label=locked&&secret?'ひみつのステージ':title;
      b.append(node('span',locked?'🔒':icons[i]),node('strong',label),
        node('small',(won?'👑 勝利':player[mode]>i?'✓ 完走':secret?'★ 隠し章':(i+1)+'章')+(secret&&locked?'':' ・ '+subject)));
      b.disabled=locked;
      if(!locked&&!secret&&player[mode]===i)b.setAttribute('aria-current','step');
      rows.append(b);
    });
    panel.append(node('p',player[mode]>=book.chapters.length?'全章クリア！ 隠しステージでボスに挑もう。':'20問完走で次の島へ。ボスはあとから再挑戦できます。'),rows);
    if(player.journey.wins[mode+'-'+book.chapters.length])panel.append(node('p',secrets[mode][3],'narrative'));
  }
  function family(){
    clearRound();
    page('家族で遊ぶ');
    const d=L.day();
    const total=players.reduce((n,p)=>n+L.weekly(L.record(p),d).right,0);
    const tree=node('div','','family-tree');
    const icon=node('span',total>=100?'🌳':total>=40?'🌲':total>=10?'🌿':'🌱');
    tree.append(icon,node('strong','ひだまりの木　今週 '+total+'問正解'),
      node('small',total>=100?'みんなの力で大きな木になったよ！':'家族であと'+([10,40,100].find(x=>x>total)-total)+'問正解すると成長！'));
    panel.append(tree,online.entry(family),studioLink(family),button('週間ランキング',()=>life.ranking(family),'ranking-link'),
      node('p',player.name+' と同じ端末で交代して遊ぶ人を選ぼう。'));
    const list=node('div','','tiles');
    for(const other of players)if(other!==player)list.append(button(other.name,()=>pair(other),'partner'));
    list.append(button('＋ もう1人登録',()=>profiles(pair,true),'add-partner'));
    panel.append(list);
  }
  function pair(other){
    clearRound();
    partner=other;
    page('ふたりのステージ',family);
    panel.append(node('p',player.name+' ＆ '+other.name,'gold'),
      node('p','1問ずつ交代、ひとり10問。対戦は正解数で勝負、協力は合計14問で成功。勉強では自分の正解と復習、親密度をそれぞれ記録します。'));
    const row=node('div','','tiles');
    for(const [m,s,label] of [['study','vs','勉強で対戦'],['study','coop','親子で勉強'],['quiz','vs','雑学で対戦'],['quiz','coop','親子で雑学']]){
      row.append(button(label,()=>{
        style=s;mode=m;
        if(m==='quiz')launch('ミックス');
        else openCatalog();
      },'family-'+m+'-'+s));
    }
    const customGames=node('div','','tiles');
    for(const [s,label] of [['vs','自作で対戦'],['coop','自作で協力']]){
      customGames.append(button(label,()=>{
        style=s;
        studio.open(()=>pair(other));
      },'custom-'+s));
    }
    panel.append(row,customGames,node('small','勉強は1人50コイン＋5問ごとの正解ボーナス。雑学は賞金なし。'));
  }
  function prizeShowcase(gifts){
    const box=$('new-prizes');
    box.replaceChildren();
    box.hidden=!gifts.length;
    if(!gifts.length)return;
    const collectible=item=>['記念','カード'].includes(item.kind);
    gifts.sort((a,b)=>Number(collectible(a.item))-Number(collectible(b.item)));
    let current=0;
    const card=node('div','','gift');
    const previous=button('‹',()=>move(-1)),next=button('›',()=>move(1));
    previous.setAttribute('aria-label','前の景品');
    next.setAttribute('aria-label','次の景品');
    const count=node('small','');
    const nav=node('div','','gift-pager');
    nav.append(previous,count,next);
    nav.hidden=gifts.length<2;
    box.append(card,nav);
    card.setAttribute('aria-live','polite');
    function move(n){
      current=(current+n+gifts.length)%gifts.length;
      render();
    }
    function render(){
      const {owner,item}=gifts[current];
      const {kind,id,name,icon}=item;
      const eq={...owner.eq,[kind]:id};
      const look=node('div','','gift-look');
      look.dataset.bg=eq.背景||'';
      look.dataset.color=eq.カラー||'';
      if(kind==='出題役')look.append(hosts.art(id,'result'));
      else if(kind==='カード')look.append(window.quizPortrait(id.slice(5),9,'crown','result'));
      else if(['記念','称号','フレーム'].includes(kind))look.append(node('span',icon||'🏅'));
      else look.append(window.quizPortrait(eq.キャラ,Number((eq.衣装||'wear0').slice(4)),eq.小物,'result',false,eq.服の色));
      const info=node('div','','gift-info');
      info.append(node('small','✦ '+(partner?owner.name+' の':'')+'新しい'+kind+' ✦'),
        node('strong',name),node('small',item.condition[0]));
      if(!collectible(item)){
        const equip=button('',()=>{
          if(!owner.owned.includes(id)||owner.eq[kind]===id)return;
          const before=owner.eq[kind];
          owner.eq[kind]=id;
          function revert(){
            if(owner.eq[kind]!==id)return;
            if(before)owner.eq[kind]=before;
            else delete owner.eq[kind];
            save();
            react('result');
            render();
          }
          save();
          react('result');
          equip.textContent='元に戻す';
          equip.onclick=revert;
          equip.focus({preventScroll:true});
        },'equip-gift');
        const inUse=owner.eq[kind]===id;
        equip.disabled=inUse;
        equip.textContent=inUse?'使用中':kind==='出題役'?'司会をお願いする':kind==='衣装'?'着せてみる':'使ってみる';
        info.append(equip);
      }
      count.textContent='獲得した景品　'+(current+1)+' / '+gifts.length;
      card.replaceChildren(look,info);
    }
    render();
  }
  let roundGifts=[];
  function practiceFinished(answers,file){
    if(mode!=='study'||partner||custom)return;
    if(!L.correctMisses(player,file,answers))return;
    const before=player.owned.length;
    L.awards(player);
    const newItems=player.owned.slice(before).map(id=>({owner:player,item:find(id)}));
    roundGifts.unshift(...newItems);
    if(newItems.length)prizeShowcase(roundGifts);
    const library=$('earnings').querySelector('.review-library');
    if(library)library.hidden=!player.journey.misses.length;
    save();
  }
  const rewards=[[0,'チャレンジャー',100],[5,'ブロンズ',300],[10,'シルバー',500],[15,'ゴールド',1000],[20,'ミリオネア',3000]];
  function finish(score,subject,answers,file){
    // Delete the checkpoint and award the prizes in the same storage write.
    if(resumable()&&player.journey.paused){
      delete player.journey.paused[mode];
      if(!Object.keys(player.journey.paused).length)delete player.journey.paused;
    }
    const result=$('earnings');
    const gifts=roundGifts=[];
    const team=partner?[player,partner]:[player];
    const study=mode==='study';
    $('another').textContent=adventure.active()?'冒険マップへ':chapter!==null?'章を選ぶ':buzz.active()?'ライバルを選ぶ':custom?'自作問題集へ':partner?'家族メニュー':reviewing?'復習一覧':'別のクイズへ';
    $('replay').textContent=reviewing==='recall'?'同じ教材で20問':'もう一度';
    result.replaceChildren();
    const note=(text,cls='')=>result.append(node('p',text,cls));
    const scores=team.map(p=>answers.filter((a,i)=>turn(i)===p&&a.correct).length);
    if(partner){
      note(team.map((p,i)=>p.name+' '+scores[i]+'問').join(' ・ '));
      const target=Math.ceil(answers.length*.7);
      note(style==='coop'?(score>=target?'協力成功！':'あと'+(target-score)+'問で協力成功！'):scores[0]===scores[1]?'引き分け！':team[scores[0]>scores[1]?0:1].name+' の勝利！','gold');
    }
    if(!study)note((custom?'家族クイズ':'雑学4択')+' 完走！　景品は勉強モードで集めよう。');
    const teamBefore=(buzz.active()||adventure.active())&&adventure.reunited();
    const race=buzz.active()?buzz.finish(answers):null;
    if(adventure.active())adventure.finish(answers,result);
    else if(chapter!==null){
      const book=stories[mode];
      const secret=chapter===book.chapters.length;
      const won=race?race.result==='win':answers.slice(-5).filter(a=>a.correct).length>=3;
      if(won)player.journey.wins[mode+'-'+chapter]=true;
      if(!race)note(won?'👑 '+rival().name+' に勝利！':'ボスはまた挑戦できるよ。','gold');
      if(!secret)player[mode]=Math.max(player[mode],chapter+1);
      if(!secret||won)note(chapterData(chapter)[3],'narrative');
      if(secret&&won)note(study?'✦ 真のエンディング ✦':'✦ 秘密のフィナーレ ✦','gold');
      if(!secret)result.append(button(chapter+1===book.chapters.length?'隠しステージへ':'次の章へ',()=>chapterPage(chapter+1)));
    }
    if(buzz.active()||adventure.active()){
      if(!teamBefore&&adventure.reunited()&&!result.querySelector('.team-ending'))result.append(adventure.teamEnding());
      if(buzz.active()&&!adventure.active()&&chapter===null){
        const link=adventure.guide(buzz.actor());
        if(link)$('duel-recap').append(link);
      }
    }
    if(score===answers.length){
      root.classList.add('jackpot');
      note(study?'✦ JACKPOT　＋1,000 コイン ✦':'✦ PERFECT　全問正解！ ✦','prize-flash');
    }
    if(study){
      team.forEach((p,k)=>{
        const own=answers.filter((a,i)=>turn(i)===p);
        const j=L.record(p);
        const [,rank,base]=rewards[Math.floor(score/5)];
        const bonus=answers.filter((a,i)=>turn(i)===p&&(i+1)%5===0&&a.correct).length*50;
        const basic=partner?50:base,perfect=score===20?1000/team.length:0;
        const payout=basic+bonus+perfect;
        p.coins+=payout;
        if(!partner){
          p.rounds++;
          p.best=Math.max(p.best,score);
          p.marks[subject]=Math.max(p.marks[subject]||0,score);
        }else j.family=true;
        const {messages,extra,remembered,checked,mastered}=L.logStudy(p,file,subject,own);
        if(checked)note((partner?p.name+'　':'')+'記憶チェック　'+remembered+' / '+checked+'問正解'+(mastered?'\n✦ 3回クリアした問題　＋'+mastered+'問':''),'recall-result');
        if(life.birthday(p)){
          const month=new Date().getFullYear()*12+new Date().getMonth();
          if(j.party?.month!==month)j.party={month,n:0};
          j.party.n+=own.length;
          if(j.party.n>=20)j.birthday=true;
        }
        note(p.name+'　'+(partner?'':rank)+' ＋'+fmt(payout+extra)+' コイン','gold');
        const recap=node('details','','earning-details');
        recap.append(node('summary','所持 '+fmt(p.coins)+' コイン ・ 内訳と記録'),
          node('p','基本 ＋'+fmt(basic)+'　指定問題 ＋'+bonus+'　全問正解 ＋'+fmt(perfect)+'　学習ボーナス ＋'+extra));
        for(const line of messages){
          if(line.startsWith('🎟'))note(line,'gold');
          else recap.append(node('p',line));
        }
        result.append(recap);
        const before=p.owned.length;
        L.awards(p);
        for(const id of p.owned.slice(before))gifts.push({owner:p,item:find(id)});
      });
      if(!partner){
        result.append(button('ショップへ',()=>shop(false,'キャラ',()=>{setScreen('result');prizeShowcase(gifts);react('result');})));
        if(player.journey.misses.length)result.append(button('復習一覧',()=>life.challenge(home),'review-library'));
      }
    }
    prizeShowcase(gifts);
    save();
  }
  function shop(collection,kind='キャラ',back=home){
    page(collection?'コレクション':'プライズショップ',back);
    panel.append(node('p','🪙 '+fmt(player.coins)+'　｜　入手 '+player.owned.length+' / '+items.length+'　｜　勉強限定','gold'));
    const filters=node('div','','filters');
    const preview=node('div','','sample');
    const looks=['背景','カラー','服の色'];
    const look=Object.fromEntries(looks.map(k=>[k,player.eq[k]||'']));
    const pager=node('nav','','prize-pages');
    let pageNumber=0;
    function sample(){
      preview.dataset.bg=look.背景;
      preview.dataset.color=look.カラー;
      preview.replaceChildren(window.quizPortrait(player.eq.キャラ,Number(player.eq.衣装.slice(4)),player.eq.小物,'ready',false,look.服の色),
        node('strong',(find(look.背景)?.name||'標準背景')+' × '+(find(look.カラー)?.name||'標準色')+' × '+(find(look.服の色)?.name||'元の服色')),
        node('small','プレビュー ・ 「使う」か購入で反映'));
    }
    const list=node('div','','prizes');
    const note=node('p','','shop-note');
    note.setAttribute('role','status');
    function render(){
      for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===kind);
      preview.hidden=!looks.includes(kind);
      sample();
      list.replaceChildren();
      const section=items.filter(x=>x.kind===kind);
      const count=8;
      const pages=Math.ceil(section.length/count);
      const previous=button('‹ 前',()=>{pageNumber--;render();});
      const next=button('次 ›',()=>{pageNumber++;render();});
      previous.disabled=pageNumber===0;
      next.disabled=pageNumber===pages-1;
      pager.hidden=pages<=1;
      pager.replaceChildren(previous,node('span',(pageNumber+1)+' / '+pages),next);
      for(const item of section.slice(pageNumber*count,(pageNumber+1)*count)){
        const {id,name,price,rarity,condition}=item;
        const owned=player.owned.includes(id);
        const equipped=player.eq[kind]===id;
        const card=node('article','','prize');
        card.dataset.item=id;
        card.style.setProperty('--grade',['#ece5ff','#7ddaff','#e6a4ff','#ffd36a','#83ffe1'][rarity]);
        const art=node('div','','prize-art');
        if(kind==='出題役')art.append(hosts.art(id));
        else if(kind==='キャラ')art.append(window.quizPortrait(id,Number(player.eq.衣装.slice(4)),'','ready',false,player.eq.服の色));
        else if(kind==='服の色')art.append(window.quizPortrait(player.eq.キャラ,Number(player.eq.衣装.slice(4)),'','ready',false,id));
        else if(kind==='カード')art.append(window.quizPortrait(id.slice(5),9,'crown','result'));
        else if(kind==='衣装')art.append(window.quizPortrait(player.eq.キャラ,Number(id.slice(4)),'','ready',false,player.eq.服の色));
        else art.textContent=item.icon;
        card.append(art,node('small',rarities[rarity]),node('strong',name));
        if(kind==='出題役')card.append(button('表情を見る',()=>hosts.open(id,()=>shop(collection,kind,back)),'try-host'));
        if(looks.includes(kind)){
          if(kind!=='服の色')art.dataset[kind==='背景'?'bg':'color']=id;
          card.append(button('試す',()=>{look[kind]=id;sample();preview.scrollIntoView?.({block:'nearest'});},'try-look'));
        }
        if(!owned && (condition||collection)){
          card.append(node('span',condition?condition[0]:'ショップ　🪙 '+fmt(price)));
        }else if(kind==='記念'||kind==='カード')card.append(node('span','獲得済み'));
        else {
          const action=button(!owned?'🪙 '+fmt(price):equipped?'使用中':'使う',()=>{
            if(!owned){
              if(player.coins<price)return;
              if(!window.confirm(name+'を '+fmt(price)+' コインで購入して使いますか？'))return;
              player.coins-=price;
              player.owned.push(id);
            }
            if(equipped)delete player.eq[kind];
            else player.eq[kind]=id;
            if(looks.includes(kind))look[kind]=player.eq[kind]||'';
            L.awards(player);
            save();
            panel.firstChild.textContent='🪙 '+fmt(player.coins)+'　｜　入手 '+player.owned.length+' / '+items.length+'　｜　勉強限定';
            note.textContent=name+(equipped?'を外しました':'を選びました');
            render();
          });
          if(equipped&&!['キャラ','衣装'].includes(kind))action.textContent='外す';
          else action.disabled=equipped||(!owned&&player.coins<price);
          card.append(action);
        }
        list.append(card);
      }
    }
    for(const k of new Set(['キャラ','衣装','出題役','背景','カラー','服の色',...items.map(x=>x.kind)]))filters.append(button(k,()=>{kind=k;pageNumber=0;note.textContent='';render();}));
    panel.append(filters,preview,note,pager,list);
    render();
  }
  function favorites(){return player?.journey.favorites||[];}
  function toggleFavorite(file){
    if(!player)return;
    const pins=favorites();
    player.journey.favorites=pins.includes(file)?pins.filter(f=>f!==file):[file,...pins];
    persist();
  }
  function recent(){return [...new Set(player.journey.history.map(h=>h.file))];}
  function reviewTargets(file,pool){
    const j=player.journey;
    if(reviewing!=='recall')return j.misses;
    const keys=new Set(pool.map(L.key));
    j.recall=(j.recall||[]).filter(x=>x.file!==file||keys.has(x.key));
    const dates=L.due(j);
    if(dates.some(x=>x.file===file))return dates;
    reviewing='miss';
    return j.misses;
  }
  $('journal').onclick=named(life.journal);
  $('open-status').onclick=named(()=>life.status());
  $('room').onclick=named(life.room);
  $('greeting').onclick=named(life.room);
  $('family').onclick=named(family);
  $('parents').onclick=named(()=>gate.open());
  $('profile').onclick=()=>profiles(home);
  $('start').onclick=named(()=>{mode='study';modes();});
  $('quiz-mode').onclick=named(()=>{mode='quiz';modes();});
  $('daily').onclick=daily.start;
  $('shop').onclick=named(()=>shop(false));
  $('collection').onclick=named(()=>shop(true));
  $('storage-warning').hidden=saved;
  sync();
  hosts.stage('ready');
  // An invitation link opens the room entry with its number filled in.
  function arrive(){
    const hash=window.location?.hash||'';
    const invited=/^#join=(\d{6})$/.exec(hash);
    if(!invited&&hash!=='#daily')return;
    window.history.replaceState(null,'',window.location.pathname+window.location.search);
    if(!invited){daily.start();return}
    named(()=>online.open(family,invited[1]))();
  }
  return {arrive,buzz,checkpoint,restore,portrait,finish,practiceFinished,modes,home,rival,turn,team:()=>partner?[player,partner]:null,
    host:hosts.current,hostComment:hosts.comment,
    versus:()=>style==='vs',isReview:()=>reviewing,catalog:data=>{catalog=data;homeResume();},
    favorites,toggleFavorite,recent,
    reviewTargets,isRecall:()=>reviewing==='recall',
    catalogBack:()=>buzz.active()?buzz.menu():partner?pair(partner):modes(),
    custom:()=>custom,
    signal:adventure.signal,
    another:()=>adventure.active()?adventure.map():chapter!==null?storyPage():buzz.active()?buzz.menu():custom?studio.library():partner?family():reviewing?life.challenge():mode==='study'?openCatalog():genres(),
    isQuiz:()=>mode==='quiz'};
};
