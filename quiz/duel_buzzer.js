// A race for priority. Everyone answers every question, including the second player.
(() => {
  const rivals=[
    {id:'haru',standIn:'leo',speed:'ゆっくり',accuracy:.48,delay:4200,wear:1,
      line:'一緒に最後まで読もう。得意な問題では負けないよ！',win:'そのタイミング、今度まねしてみるね！',lose:'次はどっちが先に押せるかな？'},
    {id:'noir',standIn:'arca',speed:'ふつう',accuracy:.72,delay:2100,wear:6,
      line:'言葉の続きを想像できたら、そこが勝負どころだよ。',win:'いい読みだね。次はその一手先を行くよ。',lose:'いちばん大事な言葉、どこにあったか覚えてる？'},
    {id:'shion',standIn:'luna',speed:'はやい',accuracy:.9,delay:600,wear:9,
      line:'一瞬の差で決まるよ。指の準備はいい？',win:'こんなに速い人がいたんだ。もう一回！',lose:'速さには自信あり。今度は全問正解を競おうよ。'}
  ];
  // More opponents. The three rivals above also open the hidden routes; these do not.
  const guests=[
    {id:'aqua',speed:'ゆっくり',accuracy:.34,delay:3500,wear:2,
      line:'深呼吸してから始めよう。まちがえても、また浮かんでくればいいよ。',win:'すいすい進むね。見ていて気持ちよかった！',lose:'今日は波に乗れたみたい。もう一回、泳いでみる？'},
    {id:'fiona',speed:'ゆっくり',accuracy:.82,delay:4800,wear:5,
      line:'急がなくていいの。最後まで読めば、答えは見つかるよ。',win:'読み終わる前に押すなんて、すごい！',lose:'ゆっくりでも、ちゃんと届いたよ。'},
    {id:'kyle',speed:'ふつう',accuracy:.56,delay:1500,wear:8,
      line:'ひらめいたら押す。考えるのは、そのあとかな。',win:'きれいに決めたね。拍手を送るよ。',lose:'今夜はひらめきが味方してくれたよ。'},
    {id:'celine',speed:'ふつう',accuracy:.86,delay:2700,wear:8,
      line:'答えが見えてから押すことにしているの。見落としはないよ。',win:'私より先に見つけるなんて。きらきらしてる！',lose:'あわてなければ、答えは逃げないよ。'},
    {id:'gai',speed:'はやい',accuracy:.45,delay:300,wear:4,
      line:'まず押す！　答えは押してから考えるぞ！',win:'くっそー、押すのは早かったのに！',lose:'勢いで勝ったぞ！　次も全力で来い！'},
    {id:'ryu',speed:'はやい',accuracy:.95,delay:900,wear:7,
      line:'一問も落とすつもりはない。本気で来てほしい。',win:'見事だ。その一押し、覚えておく。',lose:'まだ先がある。また挑んでくれ。'}
  ].map(r=>({standIn:'luna',...r}));
  const grade=r=>({speed:r.delay>=3500?1:r.delay>=1200?2:3,accuracy:r.accuracy<.6?1:r.accuracy<.8?2:3});
  function plan(level,size,picture,random=Math.random){
    const read=Math.max(1000,Math.min(6500,size*92))+(picture?900:0);
    const wait=Math.round(level.delay*(.8+.4*random()));
    return {read,limit:read+wait};
  }
  function outcome(first,right,npcRight){
    if(right&&(!npcRight||first))return 'player';
    if(npcRight)return 'npc';
    return 'none';
  }
  function tally(answers){
    const count=fn=>answers.filter(a=>a.race&&fn(a.race)).length;
    const player=count(r=>r.point==='player'),npc=count(r=>r.point==='npc');
    return {player,npc,first:count(r=>r.first),steals:count(r=>!r.first&&r.point==='player'),
      result:player===npc?'draw':player>npc?'win':'loss'};
  }
  function splits(answers){
    const valid=answers.filter(a=>a.correct&&a.race?.first&&Number.isFinite(a.race.ms));
    const fastest=valid.reduce((best,a)=>!best||a.race.ms<best.race.ms?a:best,null);
    return fastest?{ms:fastest.race.ms,index:answers.indexOf(fastest)}:null;
  }
  function log(p,mode,id,answers){
    const all=p.journey.sprints??={};
    const modeStats=all[mode]??={};
    const record=modeStats[id]??={games:0,wins:0,draws:0,best:0};
    const score=tally(answers);
    record.games++;
    if(score.result==='win')record.wins++;
    if(score.result==='draw')record.draws++;
    record.best=Math.max(score.player,record.best);
    const quick=splits(answers);
    if(quick)record.fastest=Math.min(record.fastest??Infinity,quick.ms);
    record.last=score.result;
    return score;
  }
  window.quizSprint={rivals,guests,grade,plan,outcome,tally,splits,log};
})();

window.createBuzzMatch=({mode,player,panel,page,node,button,find,modes,select,friend})=>{
  const R=window.quizSprint;
  const $=id=>document.getElementById(id);
  const root=document.querySelector('.duel');
  const play=$('buzz-button'),board=$('buzz-board'),note=$('buzz-note');
  const meter=$('buzz-clock'),choices=$('choices'),question=$('question');
  const host=$('presenter'),caption=$('speaker-name');
  const limit=8000;
  const seconds=ms=>ms<5?'0.01秒未満':(ms/1000).toFixed(2)+'秒';
  let npc=null,round=null,raf=0;
  let menuBack=modes;
  const cards=list=>list.map(r=>({...r,slot:r.id,...find(r.id===player().eq.キャラ?r.standIn:r.id)}));
  const roster=()=>cards(R.rivals);
  // One row for each speed, starting with the rival who opens hidden routes.
  const everyone=()=>cards(R.rivals.flatMap(r=>[r,...R.guests.filter(g=>g.speed===r.speed)]));
  function contestant(id){
    const preset=everyone().find(c=>c.slot===id);
    if(preset)return preset;
    const actor=find(id===player().eq.キャラ?(id==='luna'?'girl':'luna'):id);
    return {...R.rivals[1],...actor,slot:id};
  }
  function stage(id){npc=contestant(id)}
  function entry(){
    const link=button('',()=>menu(),'buzz-entry');
    link.append(node('strong','早押し対決'),node('small','NPCを選ぶ　›'));
    return link;
  }
  function menu(preferred,back=menuBack){
    const selected=preferred||npc?.slot;
    reset();
    menuBack=back;
    page('早押し対決',back);
    const cast=everyone();
    const beaten=slot=>player().journey.sprints?.[mode()]?.[slot]?.wins>0;
    let pick=cast.find(c=>c.slot===selected)||cast.find(c=>c.slot===R.rivals[1].id);
    const lineup=node('div','','buzz-lineup');
    const speech=node('div','','buzz-line');
    const tip=node('p','','race-story-tip');
    const go=button('',()=>{
      npc=pick;
      select();
    },'primary buzz-go');
    function change(actor){
      pick=actor;
      for(const b of lineup.children)b.setAttribute('aria-pressed',String(b.dataset.npc===actor.id));
      const record=player().journey.sprints?.[mode()]?.[actor.slot];
      const volumes=window.quizRoutes.books[mode()].worlds.flatMap((w,i)=>w.side.rival===actor.slot?[i+1]:[]);
      tip.hidden=!volumes.length;
      tip.textContent=(record?.wins?'✓ 勝利済み　':'勝つと先行解放　')+'第'+volumes.join('・')+'巻の隠しルート';
      const stars=R.grade(actor);
      const skill=node('span','','buzz-skill');
      for(const [label,n] of [['速さ',stars.speed],['正確さ',stars.accuracy]]){
        const cell=node('span',label+' ');
        const mark=node('b','★'.repeat(n)+'☆'.repeat(3-n));
        mark.setAttribute('role','img');
        mark.setAttribute('aria-label','3段階の'+n);
        cell.append(mark);
        skill.append(cell);
      }
      const text=record?.last==='win'?'前は負けたけど、今日はどうかな？':actor.line;
      speech.replaceChildren(skill,node('strong',actor.name+'「'+text+'」'),node('small',
        record?record.games+'戦 '+record.wins+'勝 '+record.draws+'分け　ベスト '+record.best+'点':'まだ対戦していません'));
      if(record?.fastest!=null)speech.append(node('small','正解した最速の先押し　'+seconds(record.fastest)));
      go.textContent=mode()==='study'?'教材を選ぶ　›':'ジャンルを選ぶ　›';
    }
    for(const r of cast){
      const card=button('',()=>change(r),'buzz-card');
      card.dataset.npc=r.id;
      const win=beaten(r.slot);
      card.append(node('small',r.speed),window.quizPortrait(r.id,r.wear,'','ready'),node('strong',r.name));
      if(win){
        const badge=node('span','✓','rival-won');
        badge.setAttribute('aria-label','勝利済み');
        card.append(badge);
      }
      lineup.append(card);
    }
    change(pick);
    const rules=node('ol','','buzz-rules');
    for(const line of ['問題がわかったらボタンかスペースキーで早押し！',
      '押すと問題文が止まるよ。8秒以内に4択をタップして回答。時間切れなら後攻に。',
      '両方正解なら先押しに1点。先押しが外せば後攻にチャンス！']){
      rules.append(node('li',line));
    }
    panel.append(node('p','全20問　勝った相手 '+cast.filter(c=>beaten(c.slot)).length+' / '+cast.length+'人'),lineup,speech,go,
      tip,friend(()=>menu()),rules,
      node('small',mode()==='study'?'後攻でも正解は学習記録と賞金に反映されます。':'雑学は対戦記録だけ。景品とコインは勉強モードへ。'));
  }
  function stop(){
    if(raf)cancelAnimationFrame(raf);
    raf=0;
  }
  function clear(){
    stop();
    round=null;
    delete root.dataset.buzz;
    board.hidden=true;
    $('buzz-controls').hidden=true;
    question.hidden=false;
    choices.hidden=false;
  }
  function reset(){clear();npc=null;menuBack=modes}
  function pose(value){
    host.hidden=true;
    caption.textContent=npc.name;
    $('rival').replaceChildren(window.quizPortrait(npc.id,npc.wear,'',value));
  }
  function changePhase(name){
    root.dataset.buzz=round.phase=name;
    const now=performance.now();
    if(name==='first')round.ms=Math.round(now-round.start);
    round.start=now;
    round.paused=document.hidden?round.start:null;
    play.hidden=name!=='ready'&&name!=='reading';
    $('buzz-pass').hidden=name!=='first';
    meter.hidden=name!=='first'&&name!=='reading';
    meter.value=1;
    $('buzz-time').textContent='';
    question.hidden=name==='ready';
    choices.hidden=name==='ready'||name==='reading';
  }
  function score(answers){
    const {player:mine,npc:theirs}=R.tally(answers);
    $('buzz-mine').textContent=mine;
    $('buzz-theirs').textContent=theirs;
    $('buzz-name').textContent=npc.name;
    const delta=mine-theirs;
    const lead=$('buzz-lead');
    lead.textContent=delta===0?(answers.length?'同点':'VS'):Math.abs(delta)+'点差';
    lead.dataset.side=delta>0?'player':delta<0?'npc':'tie';
    board.dataset.point=round.phase==='reveal'?answers.at(-1).race.point:'';
  }
  // Reserve the layout of the unrevealed text, without touching diagrams or emphasis.
  function typewriter(){
    const nodes=[];
    for(const el of [...question.childNodes]){
      const text=el.nodeType===3?el:el.tagName==='MARK'?el.firstChild:null;
      if(!text)continue;
      const tail=node('span','','buzz-tail');
      tail.setAttribute('aria-hidden','true');
      text.after(tail);
      nodes.push({text,tail,chars:Array.from(text.data)});
    }
    const length=nodes.reduce((total,x)=>total+x.chars.length,0);
    let last=-1;
    function draw(fraction){
      let n=Math.min(length,Math.max(1,Math.floor(fraction*length)));
      if(last===n)return;
      last=n;
      for(const part of nodes){
        const k=Math.min(n,part.chars.length);
        part.text.data=part.chars.slice(0,k).join('');
        part.tail.textContent=part.chars.slice(k).join('');
        n-=k;
      }
    }
    return {length,draw};
  }
  function begin(answers,picture,resuming,options,expected){
    clear();
    const typing=typewriter();
    const times=R.plan(npc,typing.length,picture);
    // Commit the NPC answer before either side presses.
    const wrong=options.filter(c=>c.value!==expected);
    const pick=Math.random()<npc.accuracy?options.find(c=>c.value===expected):wrong[Math.floor(Math.random()*wrong.length)];
    round={...times,...typing,pick,phase:'',reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
    const previous=R.tally(answers);
    const lastPoint=answers.filter(a=>a.race.point!=='none').at(-1);
    round.wasBehind=previous.npc===previous.player&&lastPoint?.race.point==='player';
    round.last=answers.length===19;
    board.hidden=false;
    $('buzz-controls').hidden=false;
    $('helps').hidden=true;
    $('confirm').hidden=true;
    $('round-info').hidden=true;
    pose('ready');
    score(answers);
    if(!answers.length||resuming){
      changePhase('ready');
      note.textContent=resuming?'得点を引き継ぎました':'全20問　先に押して正解で1点';
      play.textContent=resuming?'第'+(answers.length+1)+'問から再開':'対決スタート';
      play.focus({preventScroll:true});
    }else read();
  }
  function read(){
    changePhase('reading');
    play.textContent='⚡ 早押し！';
    note.textContent=$('buzz-lead').textContent==='同点'&&round.last?
      '同点で最後の問題！':'相手が押すまで';
    round.draw(round.reduced?1:0);
    play.focus({preventScroll:true});
    tick();
  }
  function second(message){
    stop();
    changePhase('second');
    round.draw(1);
    note.textContent=message+'　後攻で答えよう';
    window.duelAudio?.play('rival-buzz');
  }
  function update(){
    if(!round||round.paused!==null)return false;
    const t=performance.now()-round.start;
    if(round.phase==='reading'){
      if(t>=round.limit){second(npc.name+'が先押し！');return false}
      round.draw(round.reduced?1:t/round.read);
      meter.value=1-t/round.limit;
      $('buzz-time').textContent=((round.limit-t)/1000).toFixed(1)+'秒';
      return true;
    }
    if(round.phase==='first'){
      if(t>=limit){second('時間切れ。');return false}
      meter.value=1-t/limit;
      $('buzz-time').textContent=((limit-t)/1000).toFixed(1)+'秒';
      return true;
    }
    return false;
  }
  function tick(){
    if(update())raf=requestAnimationFrame(tick);
  }
  function press(){
    if(!round||round.paused!==null)return;
    if(round.phase==='ready'){read();return}
    if(round.phase!=='reading'||!update())return;
    stop();
    changePhase('first');
    note.textContent='先押し成功！　答えをタップ';
    window.duelAudio?.play('buzz');
    tick();
  }
  play.onclick=press;
  $('buzz-pass').onclick=()=>{if(round?.phase==='first')second('全文を表示中。')};
  document.addEventListener('visibilitychange',()=>{
    if(!round)return;
    if(document.hidden){
      stop();
      round.paused??=performance.now();
    }else if(round.paused!==null){
      round.start+=performance.now()-round.paused;
      round.paused=null;
      tick();
    }
  });
  function key(event){
    if(!round||event.code!=='Space'||!['reading','ready'].includes(round.phase))return false;
    if(event.target===play||event.target===question||event.target===document.body){
      event.preventDefault();
      if(!event.repeat)press();
      return true;
    }
    return false;
  }
  function answer(index,options,expected){
    if(!round||round.paused!==null||!['first','second'].includes(round.phase))return null;
    update();
    const first=round.phase==='first';
    stop();
    round.draw(1);
    const right=options[index].value===expected;
    const pick=round.pick;
    const point=R.outcome(first,right,pick.value===expected);
    changePhase('reveal');
    $('buzz-controls').hidden=true;
    return {first,ms:first?round.ms:null,point,answer:pick.display,letter:'ABCD'[options.indexOf(pick)]};
  }
  function reveal(answers){
    const r=answers.at(-1).race;
    const mine=answers.at(-1).correct,other=answers.at(-1).expected.display===r.answer;
    const msg=r.point==='player'?(r.first?'先押し成功　あなたに1点':'横取り成功！　あなたに1点'):
      r.point==='npc'?(mine?'両方正解！　先押しは'+npc.name+' ＋1点':npc.name+'に1点'):'今回は両者とも得点なし';
    const points=R.tally(answers);
    const tied=points.player===points.npc&&points.player>0&&r.point!=='none';
    const overtake=r.point==='player'&&points.player===points.npc+1&&round.wasBehind;
    score(answers);
    const situation=tied?'同点！　':overtake?'逆転！　':'';
    note.textContent=situation+msg;
    pose(r.point==='npc'?'correct':other?'ready':'incorrect');
    $('verdict').prepend(node('span',npc.name+'　'+(other?'○':'×')+' '+r.letter+'　'+r.answer,'buzz-answer'));
  }
  function finish(answers){
    const record=player().journey.sprints?.[mode()]?.[npc.slot];
    const oldBest=record?.best,oldTime=record?.fastest;
    const score=R.log(player(),mode(),npc.slot,answers);
    const mine=score.player,theirs=score.npc;
    const tag=score.result==='win'?'勝利！':score.result==='loss'?'敗北':'引き分け！';
    const banner=node('div','','buzz-result');
    banner.dataset.outcome=score.result;
    const title=node('strong',tag+'　'+mine+' 対 '+theirs);
    const rail=node('div','','race-rail');
    rail.setAttribute('aria-hidden','true');
    for(const a of answers){
      const dot=node('span','');
      dot.dataset.winner=a.race.point;
      rail.append(dot);
    }
    const labels=node('div','','race-key');
    labels.append(node('span','● あなた '+mine),node('span','得点なし '+(answers.length-mine-theirs)),node('span',npc.name+' '+theirs+' ●'));
    const stats=node('div','','race-stats');
    const metric=(label,value)=>{
      const cell=node('div','');
      cell.append(node('small',label),node('b',value));
      stats.append(cell);
    };
    const fastest=R.splits(answers);
    metric('先押し',score.first+'回');
    metric('横取り',score.steals+'回');
    metric('正解時の最速',fastest?seconds(fastest.ms):'—');
    const marks=[];
    if(oldBest!=null&&mine>oldBest)marks.push('最高得点を更新');
    if(oldTime!=null&&fastest&&fastest.ms<oldTime)marks.push('最速記録を更新');
    banner.append(title,rail,labels,stats);
    if(marks.length)banner.append(node('div','✦ '+marks.join(' ・ '),'race-record'));
    const line=score.result==='draw'?'まったくの互角だね。もう一勝負！':score.result==='win'?npc.win:npc.lose;
    banner.append(node('p',npc.name+'「'+line+'」'));
    $('duel-recap').replaceChildren(banner);
    $('duel-recap').hidden=false;
    $('result-title').textContent='早押し対決の結果';
    return score;
  }
  function resultPose(answers){
    const outcome=R.tally(answers).result;
    pose(outcome==='loss'?'correct':outcome==='win'?'incorrect':'ready');
  }
  return {entry,menu,contestant,roster,everyone,stage,active:()=>!!npc,actor:()=>npc,reset,begin,answer,key,reveal,clear,finish,resultPose};
};
