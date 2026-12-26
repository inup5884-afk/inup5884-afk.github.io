// Five trivia questions a day. The date alone decides them, so everyone gets the same set
// without a server. Only the first try of the day counts.
(() => {
  const SIZE=5,FIRST=Date.UTC(2026,11,25)/86400000;
  const mod=(n,m)=>(n%m+m)%m;
  function generator(seed){
    let a=seed>>>0;
    return ()=>{
      a=a+0x6D2B79F5|0;
      let t=Math.imul(a^a>>>15,1|a);
      t=t+Math.imul(t^t>>>7,61|t)^t;
      return ((t^t>>>14)>>>0)/4294967296;
    };
  }
  function shuffler(seed){
    const random=generator(seed);
    return items=>{
      const list=[...items];
      for(let i=list.length-1;i>0;i--){
        const j=Math.floor(random()*(i+1));
        [list[i],list[j]]=[list[j],list[i]];
      }
      return list;
    };
  }
  // Genres take turns, and each one runs through all its questions before repeating any.
  function deal(day){
    const decks=Object.values(window.quizDeck.byGenre),names=Object.keys(window.quizDeck.byGenre);
    return Array.from({length:SIZE},(_,slot)=>{
      const turn=(day-FIRST)*SIZE+slot,genre=mod(turn,decks.length);
      const order=shuffler(7919*(genre+1))(decks[genre]);
      const q=order[mod(Math.floor(turn/decks.length),order.length)];
      const mix=shuffler(day*SIZE+slot);
      const others=q.wrong||mix(q.candidates.filter(x=>x!==q.answer)).slice(0,3);
      return {...q,genre:names[genre],choices:mix([q.answer,...others])};
    });
  }
  const right=(questions,picks)=>picks.map((pick,i)=>pick===questions[i].answer);
  const streak=(log,day)=>log?.last>=day-1?log.streak:0;
  // The stamp tells whether a saved set still matches after the questions are updated.
  const stamp=questions=>questions.map(q=>window.quizLearning.key(q)).join('.');
  function open(journey,day){
    const log=journey.daily??={last:null,streak:0,longest:0,plays:0,perfect:0,scores:{}};
    const questions=deal(day),mark=stamp(questions);
    // A finished day stays finished even if an update has changed its questions.
    if(log.day!==day||(log.mark!==mark&&log.last!==day))Object.assign(log,{day,mark,picks:[],marks:[]});
    return {log,questions,done:log.last===day,changed:log.mark!==mark};
  }
  function answer(log,questions,pick){
    const n=log.picks.length;
    if(log.last===log.day||n>=SIZE||!questions[n].choices.includes(pick))return false;
    log.picks.push(pick);
    log.marks=right(questions,log.picks);
    if(log.picks.length===SIZE){
      const score=log.marks.filter(Boolean).length;
      log.streak=log.last===log.day-1?log.streak+1:1;
      log.longest=Math.max(log.longest,log.streak);
      log.last=log.day;
      log.plays++;
      if(score===SIZE)log.perfect++;
      log.scores[log.day]=score;
      for(const old of Object.keys(log.scores))if(old<log.day-30)delete log.scores[old];
    }
    return true;
  }
  const date=day=>{const d=new Date(day*86400000);return (d.getUTCMonth()+1)+'/'+d.getUTCDate()};
  const squares=marks=>marks.map(ok=>ok?'🟩':'🟥').join('');
  function message(log,day){
    const n=streak(log,day);
    return 'クイズ対決「今日の5問」'+date(day)+'\n'+squares(log.marks)+' '+log.marks.filter(Boolean).length+'/'+SIZE+(n>1?'　🔥'+n+'日連続':'');
  }
  window.quizDaily={SIZE,FIRST,deal,open,answer,streak,date,squares,message};
})();

window.createQuizDaily=({panel,page,node,button,home,player,players,save,named,today=()=>window.quizLearning.day()})=>{
  const D=window.quizDaily;
  const root=document.querySelector('.duel');
  const state=p=>p?.journey?.daily;
  const finished=(p,day)=>state(p)?.last===day;
  function summary(){
    const day=today(),log=state(player());
    if(finished(player(),day))return '✓ '+log.marks.filter(Boolean).length+' / '+D.SIZE+'　🔥'+D.streak(log,day)+'日';
    if(log?.day===day&&log.picks.length)return '第'+(log.picks.length+1)+'問から';
    const n=D.streak(log,day);
    return n?'🔥'+n+'日連続中':'毎日みんな同じ問題';
  }
  function fill(link){
    link.classList.toggle('played',finished(player(),today()));
    link.replaceChildren(node('span','📅'),node('strong','今日の5問'),node('small',summary()+'　›'));
    return link;
  }
  const entry=back=>fill(button('',()=>show(back),'daily-entry'));
  function screen(title,back,phase){
    page(title,()=>{delete root.dataset.daily;back()});
    root.dataset.daily=phase;
  }
  function face(pose){
    const eq=player().eq,box=node('div','','daily-face');
    box.append(window.quizPortrait(eq.キャラ,Number((eq.衣装||'wear0').slice(4)),eq.小物,pose,false,eq.服の色));
    return box;
  }
  function track(log){
    const row=node('ol','','daily-track');
    for(let i=0;i<D.SIZE;i++){
      const ok=log.marks[i];
      const dot=node('li',ok===undefined?String(i+1):ok?'○':'×');
      dot.dataset.state=ok===undefined?(i===log.picks.length?'now':'next'):ok?'right':'wrong';
      dot.setAttribute('aria-label','第'+(i+1)+'問 '+(ok===undefined?'まだ':ok?'正解':'不正解'));
      row.append(dot);
    }
    return row;
  }
  function prompt(target,q){
    q.prompt.split(/【([^】]+)】/).forEach((words,i)=>target.append(i%2?node('mark',words):words));
    if(q.picture)target.append(window.drawQuizFigure(q.picture));
    return target;
  }
  function source(target,q){
    if(typeof q.source!=='string'||!q.source.startsWith('https://'))return;
    const link=node('a','出典を読む　nippon.com ↗','news-source');
    link.href=q.source;
    link.target='_blank';
    link.rel='noopener noreferrer';
    target.append(link);
  }
  // A round that runs past midnight is finished as the set it started with.
  function show(back=home,day=today()){
    const game=D.open(player().journey,day);
    if(game.done)result(game,back);
    else ask(game,back);
  }
  function ask(game,back){
    const {log,questions}=game,n=log.picks.length,q=questions[n];
    screen('今日の5問',back,'ask');
    const top=node('div','','daily-top'),info=node('div','');
    let person=face('ready'),dots=track(log);
    const note=node('p',n?'':'やり直しなしの1回勝負！','daily-note');
    if(n)note.textContent=n===D.SIZE-1?'最後の問題！':'第'+(n+1)+'問';
    note.setAttribute('role','status');
    info.append(node('small',D.date(log.day)+'　'+q.genre),dots,note);
    top.append(person,info);
    const title=prompt(node('h2','','card question'),q);
    const choices=node('div','','choices'),reply=node('div','','feedback card');
    reply.hidden=true;
    const next=button(n===D.SIZE-1?'結果を見る':'次の問題へ',()=>show(back,log.day),'primary online-main');
    next.hidden=true;
    q.choices.forEach((value,i)=>{
      const b=button('',()=>pick(value),'choice');
      b.append(node('span','ABCD'[i],'letter'),node('span',value));
      choices.append(b);
    });
    function pick(value){
      if(!D.answer(log,questions,value))return;
      save();
      const ok=value===q.answer;
      [...choices.children].forEach((b,i)=>{
        b.disabled=true;
        if(q.choices[i]===q.answer)b.dataset.state='correct';
        else if(q.choices[i]===value)b.dataset.state='incorrect';
      });
      const after=face(ok?'correct':'incorrect'),marks=track(log);
      person.replaceWith(after);
      dots.replaceWith(marks);
      note.textContent=ok?'正解！':'ざんねん！';
      reply.append(node('strong','正解は「'+q.answer+'」'));
      const about=window.quizDeck.about(q,value);
      if(q.explanation)reply.append(node('p',q.explanation));
      if(about)reply.append(node('p',about,'answer-note'));
      source(reply,q);
      reply.hidden=next.hidden=false;
      window.duelAudio?.play(ok?'correct':'incorrect');
      next.focus({preventScroll:true});
      next.scrollIntoView?.({block:'nearest'});
    }
    panel.append(top,title,choices,reply,next);
  }
  function week(log,day){
    const row=node('div','','daily-week');
    for(let d=day-6;d<=day;d++){
      const score=log.scores[d],cell=node('div','');
      if(score!=null)cell.dataset.score=score===D.SIZE?'full':'some';
      cell.append(node('small',d===day?'今日':D.date(d)),node('b',score==null?'・':String(score)));
      cell.setAttribute('aria-label',D.date(d)+(score==null?' 記録なし':' '+score+'問正解'));
      cell.setAttribute('role','img');
      row.append(cell);
    }
    return row;
  }
  function family(day){
    const others=players.filter(p=>p!==player()&&finished(p,day));
    if(!others.length)return null;
    const box=node('div','','daily-family');
    box.append(node('strong','この端末のみんな'));
    for(const p of [player(),...others].sort((a,b)=>state(b).scores[day]-state(a).scores[day])){
      const row=node('p','');
      row.append(node('span',p.name),node('span',D.squares(state(p).marks)+' '+state(p).scores[day]+'/'+D.SIZE));
      box.append(row);
    }
    return box;
  }
  function result({log,questions,changed},back){
    const day=log.day,score=log.marks.filter(Boolean).length;
    screen('今日の5問の結果',back,'result');
    const top=node('div','','daily-score');
    const words=score===D.SIZE?'全問正解！　おみごと！':score>=3?'いい調子！':score?'明日はもっといける！':'明日またチャレンジ！';
    top.append(face(score>=3?'result':'ready'),node('strong',score+' / '+D.SIZE),node('p',words),track(log),
      node('small','🔥 '+D.streak(log,day)+'日連続　最長 '+log.longest+'日　全問正解 '+log.perfect+'回'));
    const status=node('p','','daily-status');
    status.setAttribute('role','status');
    const share=button('結果を送る',async()=>{
      const url=new URL(window.location.href);
      url.search='';
      url.hash='daily';
      const text=D.message(log,day)+'\n'+url.href;
      try{
        if(navigator.share)await navigator.share({text});
        else{await navigator.clipboard.writeText(text);status.textContent='結果をコピーしました。LINEなどに貼り付けてね。'}
      }catch(error){if(error.name!=='AbortError')status.textContent='送れませんでした。'}
    },'primary online-main');
    panel.append(top,share,status,node('small','名前と答えは送られません。相手にも同じ5問が出ます。','daily-hint'),week(log,day));
    const others=family(day);
    if(others)panel.append(others);
    if(!changed){
      const review=node('details','','online-review'),list=node('ol','');
      questions.forEach((q,i)=>{
        const row=node('li','');
        row.dataset.point=log.marks[i]?'me':'foe';
        row.append(prompt(node('p',''),q),node('strong','正解　'+q.answer),
          node('small',log.marks[i]?'○ 正解':'× あなたの答え：'+log.picks[i]));
        const about=window.quizDeck.about(q,log.picks[i]);
        if(q.explanation)row.append(node('small',q.explanation));
        if(about)row.append(node('small',about,'answer-note'));
        source(row,q);
        list.append(row);
      });
      review.append(node('summary','5問をふりかえる'),list);
      panel.append(review);
    }
    panel.append(node('p','次の5問は、日付が変わると出ます。','daily-hint'));
  }
  return {entry,fill,show,start:named(()=>show(home))};
};
