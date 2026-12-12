// Keep the original chapters, wins and study/quiz counters independent of the new journeys.
(() => {
  const {study,quiz}=window.quizSagas;
  function compile(saga){
    const pages=new Map(),secrets=new Map();
    function register(id,scene,volume,kind,requires=[],path=null){
      const key=kind==='epilogue'?(saga===study?'study-last':'quiz-last'):id;
      const page={...scene,id,volume,kind,requires,path,lines:window.quizEncounters.conversations[key]};
      pages.set(id,page);
      return page;
    }
    let preceding;
    const worlds=saga.books.map((book,i)=>{
      const start=register(book.id+'-start',book.start,i,'start',preceding?[preceding]:[]);
      const paths=book.paths.map(path=>{
        const key=book.id+'-'+path.id;
        const a=register(key+'-a',path.a,i,'first',[start.id],path);
        const b=register(key+'-b',path.b,i,'second',[a.id],path);
        return {...path,a,b};
      });
      const close=register(book.id+'-end',book.final,i,'end',paths.map(p=>p.b.id));
      preceding=close.id;
      const side={...window.quizEncounters.secrets[book.id],id:book.id+'-secret',kind:'secret',volume:i,
        start:start.id,previous:i?saga.books[i-1].id+'-secret':null,close:close.id};
      secrets.set(side.id,side);
      return {...book,start,paths,close,side,scenes:[start,...paths.flatMap(p=>[p.a,p.b]),close]};
    });
    const last=register('epilogue',saga.finale,worlds.length,'epilogue',[preceding]);
    return {...saga,worlds,last,pages,secrets};
  }
  const books={study:compile(study),quiz:compile(quiz)};
  function record(player,mode){
    const saves=player.journey.adventures??={};
    return saves[mode]??={done:{},endings:{},volume:0};
  }
  const completed=(save,id)=>Object.hasOwn(save.done,id);
  function open(save,page,records={}){
    if(page.kind!=='secret')return !page.requires.length||page.requires.some(id=>completed(save,id));
    return completed(save,page.start)&&(!page.previous||completed(save,page.previous))&&
      (completed(save,page.close)||records[page.rival]?.wins>0||completed(save,page.id));
  }
  // A rival can guard two doors. Route to their first unfinished one, or the
  // earliest prerequisite that can actually be played on this save.
  function destination(save,book,slot,records={}){
    const matching=book.worlds.filter(w=>w.side.rival===slot);
    const target=matching.find(w=>!completed(save,w.side.id))||matching[0];
    if(!target)return null;
    for(const w of book.worlds){
      if(!completed(save,w.start.id))return {world:w,step:w.start,target};
      if(!completed(save,w.side.id)){
        if(open(save,w.side,records))return {world:w,step:w.side,target};
        return {world:w,step:open(save,w.close)?w.close:null,target};
      }
      if(w===target)return {world:w,step:w.side,target};
      if(!completed(save,w.close.id))return {world:w,step:open(save,w.close)?w.close:null,target};
    }
    return null;
  }
  function reunion(save,book,records={}){
    return [...book.secrets.values()].every(q=>completed(save,q.id)&&records[q.rival]?.wins>0);
  }
  function routes(save,world){return world.paths.filter(p=>completed(save,p.b.id))}
  function stats(save,saga){
    let count=0,victories=0;
    for(const id of saga.pages.keys()){
      if(completed(save,id))count++;
      if(save.done[id]?.won)victories++;
    }
    const paths=saga.worlds.flatMap(w=>w.paths);
    return {count,victories,paths:paths.filter(p=>completed(save,p.b.id)).length,
      endings:paths.filter(p=>save.endings[p.b.id]).length,total:paths.length};
  }
  function complete(save,saga,page,token,answers,records={}){
    if(!open(save,page,records)||answers.length!==20||(saga.pages.get(page.id)||saga.secrets.get(page.id))!==page)throw Error('解放されていない章です');
    let ending;
    if(page.kind==='secret'){
      if(token!==0&&token!==1)throw Error('返事を選んでください');
      const replies=save.replies??={};
      (replies[page.id]??={})[token]=true;
    }else if(page.kind==='end'){
      ending=routes(save,saga.worlds[page.volume]).find(p=>p.id===token);
      if(!ending)throw Error('持っている宝物を選んでください');
      save.endings[ending.b.id]=true;
      (save.picks??={})[page.volume]=ending.id;
    }else if(page.kind==='epilogue'){
      // Keep the finished letter as it was, even if the player later replays a volume.
      save.postcard=saga.worlds.map((_,i)=>save.picks[i]);
    }
    const won=answers[0].race?window.quizSprint.tally(answers).result==='win':
      answers.slice(-5).filter(a=>a.correct).length>=3;
    const old=save.done[page.id];
    const score=answers.filter(a=>a.correct).length;
    save.done[page.id]={best:Math.max(old?.best||0,score),won:won||!!old?.won};
    save.volume=page.volume;
    const s=stats(save,saga);
    const extra=completed(save,saga.last.id)&&s.paths===s.total;
    const firstExtra=extra&&!save.bonus;
    if(extra)save.bonus=true;
    return {won,ending,firstExtra};
  }
  window.quizRoutes={books,record,completed,open,routes,stats,complete,reunion,destination};
})();

window.createAdventure=({buzz,mode,player,catalog,panel,node,button,page,modes,launch,find,save})=>{
  const R=window.quizRoutes;
  const saga=()=>R.books[mode()];
  const state=()=>R.record(player(),mode());
  const isStudy=()=>mode()==='study';
  const records=()=>player().journey.sprints?.[mode()]||{};
  const canEnter=q=>R.open(state(),q,records());
  const reunited=()=>R.reunion(state(),saga(),records());
  const sideCount=()=>[...saga().secrets.keys()].filter(id=>R.completed(state(),id)).length;
  const item=q=>isStudy()?q.topic+'.json':q.topic;
  const pack=q=>catalog().find(x=>x.file===item(q));
  const subject=q=>isStudy()?pack(q)?.subject:q.topic;
  const chapterName=q=>isStudy()?pack(q)?.title:q.topic;
  let active=null;
  function reset(){
    if(active)buzz.reset();
    active?.backdrop.remove();
    active=null;
  }
  function opponent(scene){
    return buzz.contestant(scene.rival);
  }
  const rival=()=>active?opponent(active.scene):null;
  const worldFor=i=>saga().worlds[Math.min(i,saga().worlds.length-1)];
  function cover(world,title,info,cls=''){
    const box=node('div','','adventure-cover '+cls);
    box.dataset.land=world.kind;
    const text=node('div','','cover-text');
    text.append(node('small',info),node('strong',title));
    box.append(window.storyScenery(world.kind),text);
    return box;
  }
  function entry(){
    const book=saga(),s=state(),progress=R.stats(s,book);
    const b=button('',()=>map(),'adventure-entry');
    const banner=cover(worldFor(s.volume),book.title,'分岐ストーリー　'+progress.count+' / '+book.pages.size+' 話');
    banner.querySelector('.cover-text').append(node('span',progress.count?'旅の続きへ　›':book.tagline+'　›'));
    if(progress.count)banner.querySelector('.cover-text').append(node('small','隠しルート '+sideCount()+'/4'+(reunited()?'　✦ 共闘エンド':'')));
    b.append(banner);
    return b;
  }
  function tabs(current){
    const book=saga(),s=state();
    const nav=node('div','','volume-tabs');
    for(let i=0;i<=book.worlds.length;i++){
      const w=book.worlds[i];
      const locked=!R.open(s,w?.start||book.last);
      const btn=button(w?'第'+(i+1)+'巻':'終章',()=>map(i));
      btn.disabled=locked;
      btn.setAttribute('aria-pressed',i===current?'true':'false');
      btn.setAttribute('aria-label',btn.textContent+' '+(w?w.title:book.last.title)+(locked?'　前の巻の結末で解放':''));
      if(locked)btn.prepend('🔒');
      nav.append(btn);
    }
    return nav;
  }
  function sceneButton(q){
    const s=state(),done=s.done[q.id],locked=!R.open(s,q);
    const b=button('',()=>preview(q),'episode');
    b.dataset.scene=q.id;
    if(locked)b.title=q.kind==='end'?'どれか1つの道で宝物を手に入れよう':'前の話を完走しよう';
    b.disabled=locked;
    const status=done?(done.won?'👑':'✓')+' '+done.best+'/20':locked?'🔒':'▶';
    const detail=node('small','');
    detail.append(node('span',status),node('span',subject(q)));
    b.append(node('strong',q.title),detail);
    if(done)b.classList.add('finished');
    return b;
  }
  function postcard(){
    const card=node('section','','story-letter');
    card.append(node('strong',(isStudy()?'✉ 明日の':'📻 特別放送　')+player().name+(isStudy()?'へ':'の最終回')));
    for(const id of state().postcard)card.append(node('p',saga().memories[id]));
    card.append(node('small',isStudy()?'昨日のわたしより':'夜更かし放送局・午前０時'));
    return card;
  }
  function sideButton(q){
    const done=state().done[q.id],actor=opponent(q);
    const unlocked=canEnter(q);
    const b=button('',()=>preview(q),'secret-door');
    b.dataset.secret=q.id;
    b.disabled=!unlocked;
    const tip=!R.completed(state(),q.start)?'この巻の最初の話を完走しよう':
      q.previous&&!R.completed(state(),q.previous)?'前の巻の隠しルートを完走しよう':
      !unlocked?'巻末を完走するか、早押しで'+actor.name+'に勝とう':
      done?(done.won?'👑 ':'✓ ')+done.best+'/20　返事 '+Object.keys(state().replies[q.id]).length+'/2　›':
      R.completed(state(),q.close)?'隠しルートが開きました　›':'早押し勝利で先行解放　›';
    b.append(node('span',done?'✦':unlocked?'✧':'🔒'),node('strong',unlocked?q.title:'隠しルート'),node('small',tip));
    return b;
  }
  function guide(actor){
    const nav=R.destination(state(),saga(),actor.slot,records());
    if(!nav)return null;
    const {world:w,step,target}=nav;
    const goal=target.side,volume='第'+(goal.volume+1)+'巻';
    const clear=R.completed(state(),goal.id);
    const line=clear?volume+'の隠しルートは完走済みです。':
      canEnter(goal)?volume+'の隠しルート「'+goal.title+'」が開いています。':
      records()[actor.slot]?.wins?'勝利を記録！ '+volume+'の扉を早く開けます。':
      volume+'の扉は、巻末の完走か'+actor.name+'への勝利で開きます。';
    const goalLink=step===goal?(clear?'もう一度遊ぶ':'隠しルートを見る'):
      step===w.side?'先に前の隠しルートへ':step===w.start?'最初の話へ':step===w.close?'巻末へ':'道を選ぶ';
    const link=button('',()=>{
      buzz.reset();
      map(w.start.volume);
      const el=panel.querySelector(step===w.side?'.secret-door':step?'[data-scene="'+step.id+'"]':'.branches');
      el.classList.add('map-target');
      if(step)el.focus({preventScroll:true});
      el.scrollIntoView({block:'center'});
    },'race-map');
    link.append(node('span',line),node('b','第'+(w.start.volume+1)+'巻　'+goalLink+'　›'));
    return link;
  }
  function rivalsPanel(){
    const box=node('details','','allies');
    const cast=buzz.roster();
    const wins=cast.filter(c=>records()[c.slot]?.wins).length;
    box.append(node('summary','隠しルート '+sideCount()+'/4　早押し勝利 '+wins+'/3'));
    box.append(node('p','各巻の最初の話と前の隠しルートを完走しよう。巻末まで進むか、その巻の相手に早押しで勝つと扉が開きます。'));
    const jump=q=>{
      map(q.volume);
      const door=panel.querySelector('.secret-door');
      door.classList.add('map-target');
      door.scrollIntoView({block:'center'});
    };
    for(const w of saga().worlds){
      const q=w.side,record=state().replies?.[q.id];
      const link=button('第'+(q.volume+1)+'巻　'+(canEnter(q)?q.title:opponent(q).name+'の扉')+(record?'　✓':'　›'),()=>jump(q));
      link.disabled=!canEnter(w.start);
      box.append(link);
      if(record){
        const log=node('details','','secret-log');
        log.append(node('summary','返事を読み返す　'+Object.keys(record).length+'/2'));
        q.options.forEach(([answer,reply,ending],i)=>{
          if(record[i])log.append(node('strong',answer),node('p',reply),node('p',ending));
        });
        box.append(log);
      }
    }
    box.append(node('p','全4話を完走して、下の3人全員に早押しで勝つと共闘エンド！'));
    const buttons=node('div','','rival-rematch');
    for(const c of cast){
      const label=c.name+(records()[c.slot]?.wins?'　✓':'');
      buttons.append(button(label,()=>buzz.menu(c.slot,()=>map())));
    }
    box.append(buttons);
    if(reunited())box.append(teamEnding());
    return box;
  }
  function teamEnding(){
    const [title,body]=window.quizEncounters.team[mode()];
    const card=node('section','','team-ending');
    card.append(node('small','✦ 共闘エンド ✦'),node('strong',title));
    const lineup=node('div','','team-cast');
    let story=body;
    for(const c of buzz.roster()){
      lineup.append(window.quizPortrait(c.id,c.wear,'','result'));
      story=story.replace(find(c.slot).name,c.name);
    }
    card.append(lineup,node('p',story));
    return card;
  }
  function dialogue(q,actor){
    const guest=q.kind==='secret',eq=player().eq;
    const lines=q.lines;
    const last=records()[q.rival]?.last;
    const returns=last==='win'?'前の早押し、速かったね。':last==='loss'?'前の勝負は私の勝ちだったね。':last==='draw'?'前は引き分けだったね。':'';
    const talk=node('div','','scene-talk');
    const reply=node('p','');
    const lead=node('p',(returns||'')+(guest?q.ask:lines[0]));
    lead.prepend(node('b',actor.name));
    const speaker=find(eq.キャラ);
    const answer=node('p','');
    const portrait=window.quizPortrait(eq.キャラ,Number(eq.衣装.slice(4)),eq.小物,'ready',false,eq.服の色);
    const speak=text=>{
      answer.replaceChildren(node('b',speaker.name),text);
    };
    talk.append(lead,portrait,answer);
    if(!guest){speak(lines[1]);return {talk}}
    const options=node('div','','reply-options');
    const old=state().replies?.[q.id]||{};
    let index=old[0]&&!old[1]?1:0;
    function respond(i){
      index=i;
      speak(q.options[i][0]);
      reply.replaceChildren(node('b',actor.name),q.options[i][1]);
      [...options.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
    }
    q.options.forEach(([label],i)=>options.append(button((old[i]?'✓ ':'')+label,()=>respond(i))));
    talk.replaceChildren(lead,node('small','返事を選ぼう'),options,portrait,answer,reply);
    respond(index);
    return {talk,answer:()=>index};
  }
  function album(){
    const s=state(),book=saga(),progress=R.stats(s,book);
    const details=node('details','','ending-album');
    details.append(node('summary','旅の記録　結末 '+progress.endings+' / '+progress.total+'　👑 '+progress.victories));
    details.append(node('p','各巻の最後に使う宝物で結末が変わります。全12ルートと終章の完走で、後日談も読めます。'));
    for(const [i,w] of book.worlds.entries()){
      const group=node('div','','album-world');
      group.append(node('strong',w.icon+' 第'+(i+1)+'巻　'+w.title));
      for(const p of w.paths){
        const got=R.completed(s,p.b.id),read=s.endings[p.b.id];
        const card=node('details','','album-card');
        if(read){
          card.append(node('summary',p.icon+' '+p.token+'　✓'),node('p',p.ending));
        }else{
          const jump=button((got?p.icon+' '+p.token:'◇ '+p.title)+(got?'で結末へ ›':'へ進む ›'),
            ()=>got?preview(w.close,p.id):map(i));
          jump.disabled=!R.open(s,w.start);
          group.append(jump);
          continue;
        }
        group.append(card);
      }
      details.append(group);
    }
    if(R.completed(s,book.last.id))details.append(node('p',book.last.outro,'narrative'));
    if(s.postcard)details.append(postcard());
    if(s.bonus)details.append(node('strong','✦ 後日談'),node('p',book.extra,'narrative'));
    return details;
  }
  function map(index=state().volume){
    reset();
    const s=state(),book=saga();
    const w=book.worlds[index],last=index===book.worlds.length;
    if(!R.open(s,last?book.last:w.start))return map(0);
    s.volume=index;
    save();
    page(book.title,modes);
    const stats=R.stats(s,book);
    panel.append(tabs(index),cover(worldFor(index),last?book.last.title:w.title,
      (last?'終章':'第'+(index+1)+'巻')+'　・　'+stats.count+' / '+book.pages.size+' 話　・　宝物 '+stats.paths+' / '+stats.total));
    if(last){
      const picks=node('div','','story-picks');
      for(const [i,world] of book.worlds.entries()){
        const chosen=world.paths.find(p=>p.id===s.picks[i]);
        picks.append(button(chosen.icon+' '+chosen.token,()=>preview(world.close,chosen.id)));
      }
      panel.append(node('p','各巻で最後に使った宝物で、'+(isStudy()?'届く手紙':'最後の放送')+'が変わります。'),picks);
      panel.append(sceneButton(book.last),node('p',s.bonus?'全ルート完走！ 後日談は旅の記録へ。':'全ルートと終章を完走すると後日談が開きます。'));
    }else{
      const branches=node('div','','branches');
      const opened=R.completed(s,w.start.id),tokens=R.routes(s,w);
      const tip=!opened?'最初の20問を終えると、3つの道が開きます。':
        !tokens.length?'好きな道で2話進もう。あとで別の道にも戻れます。':
        !R.completed(s,w.close.id)?'宝物を選んで結末へ。ほかの道も自由に遊べます。':
        tokens.length===3&&tokens.every(p=>s.endings[p.b.id])?'この巻の結末をすべて集めました！':
        tokens.some(p=>!s.endings[p.b.id])?'巻末で新しい宝物を使うと、別の結末が読めます。':
        'ほかの道を進むと、違う結末に出会えます。';
      panel.append(node('p',tip,'route-tip'),sceneButton(w.start));
      for(const path of w.paths){
        const lane=node('div','','route-lane');
        const got=R.completed(s,path.b.id);
        const token=node('span',(got?'✓ ':'')+path.token,'token');
        if(got)token.classList.add('got');
        const label=node('b',path.title);
        label.prepend(node('span',path.icon));
        lane.append(label,sceneButton(path.a),sceneButton(path.b),token);
        branches.append(lane);
      }
      panel.append(branches,sceneButton(w.close));
      const door=sideButton(w.side);
      if(!canEnter(w.side)&&opened&&(!w.side.previous||R.completed(s,w.side.previous))){
        const gate=node('div','','door-actions');
        const duel=button('⚡ 早押しへ',()=>buzz.menu(w.side.rival,()=>map(index)),'shortcut-duel');
        duel.setAttribute('aria-label',opponent(w.side).name+'と早押しで対決');
        gate.append(door,duel);
        panel.append(gate);
      }else panel.append(door);
      if(R.completed(s,w.close.id))panel.append(button(index+1===book.worlds.length?'終章へ ›':'次の巻へ ›',()=>map(index+1),'primary next-world'));
    }
    const allies=rivalsPanel();
    if(last||reunited())allies.open=true;
    panel.append(allies,album());
  }
  function activate(scene,choice,race){
    if(race)buzz.stage(scene.rival);
    const backdrop=window.storyScenery(worldFor(scene.volume).kind);
    backdrop.setAttribute('preserveAspectRatio','xMidYMid slice');
    document.querySelector('.stage').prepend(backdrop);
    active={scene,choice,backdrop};
  }
  function resume({scene,choice,slot,file}){
    const q=saga().pages.get(scene)||saga().secrets.get(scene);
    if(!q||!canEnter(q)||item(q)!==file||(slot&&q.rival!==slot))return false;
    if(q.kind==='end'&&!R.routes(state(),worldFor(q.volume)).some(p=>p.id===choice))return false;
    if(q.kind==='secret'&&choice!==0&&choice!==1)return false;
    activate(q,choice,!!slot);
    return true;
  }
  const point=()=>active?{scene:active.scene.id,choice:active.choice,title:active.scene.title}:{};
  function preview(q,choice){
    reset();
    const s=state();
    if(!canEnter(q))return;
    const world=worldFor(q.volume);
    const actor=opponent(q);
    page(q.title,()=>map(q.volume));
    const stage=cover(world,actor.name,'対戦相手','scene-cover');
    stage.append(window.quizPortrait(actor.id,9,'crown','ready'));
    const conversation=dialogue(q,actor);
    panel.append(stage,node('p',q.intro,'narrative'),conversation.talk);
    if(q.kind==='end'){
      const options=R.routes(s,world);
      choice=options.find(p=>p.id===choice)?.id||(options.find(p=>!s.endings[p.b.id])||options[0]).id;
      const picker=node('div','','token-list');
      for(const p of options){
        const b=button(p.icon+' '+p.token,()=>{
          choice=p.id;
          for(const el of picker.children)el.setAttribute('aria-pressed',String(el===b));
        });
        b.dataset.path=p.id;
        b.setAttribute('aria-pressed',String(choice===p.id));
        b.append(node('small',s.endings[p.b.id]?'読んだ結末':'新しい結末'));
        picker.append(b);
      }
      panel.append(node('strong','どの宝物を使う？'),picker);
    }
    const best=s.done[q.id];
    const start=race=>{
      activate(q,conversation.answer?.()??choice,race);
      s.volume=q.volume;
      save();
      launch(item(q));
    };
    const controls=node('div','','episode-actions');
    controls.append(button('20問に挑戦',()=>start(false),'primary play-story play-episode'),
      button('⚡ 早押しで挑戦',()=>start(true),'play-buzz'));
    panel.append(node('p',chapterName(q)+(best?'　ベスト '+best.best+' / 20':''),'gold'),controls,
      node('small','どちらも20問完走で進めます。通常は最後の5問で3問正解、早押しは合計点で相手を超えると勝利！'),
      node('small','早押しは「'+actor.speed+'」。押したら8秒以内に答えよう。'));
  }
  function finish(answers,result){
    const book=saga(),s=state(),q=active.scene,w=worldFor(q.volume);
    const {won,ending,firstExtra}=R.complete(s,book,q,active.choice,answers,records());
    const tag=won?'👑 '+rival().name+' に勝利！':'✓ 完走！　ボスには再挑戦できるよ。';
    if(!buzz.active())result.append(node('p',tag,'gold'));
    if(q.kind==='secret'){
      const [reply,,ending]=q.options[active.choice];
      result.append(node('strong','「'+reply+'」'),node('p',ending,'narrative'));
    }
    if(ending)result.append(node('strong',ending.icon+' '+ending.token+' の結末'),node('p',ending.ending,'narrative'));
    result.append(node('p',q.outro,'narrative'));
    if(q.kind==='epilogue')result.append(postcard());
    if(reunited()&&(q.kind==='secret'||q.kind==='epilogue'))result.append(teamEnding());
    if(firstExtra)result.append(node('strong','✦ 後日談が開きました'),node('p',book.extra,'narrative'));
    const next=(label,fn)=>result.append(button(label,fn,'episode-next'));
    if(q.kind==='secret'){
      const follow=book.worlds[q.volume+1]?.side;
      if(follow&&canEnter(follow))next('次の隠しルートへ',()=>preview(follow));
      else next('返事を読み返す',()=>{
        map(q.volume);
        const area=panel.querySelector('.allies');
        area.open=true;
        const log=area.querySelectorAll('.secret-log')[q.volume];
        log.open=true;
        log.scrollIntoView({block:'center'});
      });
    }
    if(q.kind==='start')next('3つの道から選ぶ',()=>map(q.volume));
    if(q.kind==='first'){
      const second=w.paths.find(p=>p.a.id===q.id).b;
      next('次へ ・ '+second.title,()=>preview(second));
    }
    if(q.kind==='second'){
      result.append(node('strong',q.path.icon+' '+q.path.token+' を入手'));
      next('この宝物で結末へ',()=>preview(w.close,q.path.id));
    }
    if(q.kind==='end')next(q.volume+1===book.worlds.length?'終章へ':'次の巻へ',()=>map(q.volume+1));
    if(q.kind!=='secret'&&q.kind!=='epilogue'&&canEnter(w.side)&&!R.completed(s,w.side.id)){
      result.append(button('✦ 隠しルートへ　'+w.side.title,()=>preview(w.side),'secret-next'));
    }
    if(q.kind==='epilogue')next('旅の記録を開く',()=>{map(q.volume);panel.querySelector('.ending-album').open=true});
  }
  function signal(turn){
    if(!active)return '';
    const q=active.scene;
    if(turn===0)return '✦ '+q.title;
    if(turn===5)return q.path?q.path.icon+' '+q.path.title+' ・ '+q.path.token+'を探そう':worldFor(q.volume).icon+' '+worldFor(q.volume).title;
    if(turn===10)return 'あと5問で '+rival().name+' が登場！';
    return '';
  }
  return {entry,map,reset,rival,finish,signal,reunited,teamEnding,dialogue,resume,point,guide,active:()=>!!active};
};
