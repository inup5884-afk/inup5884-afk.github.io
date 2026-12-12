window.createQuizShow = hub => {
  const $=id=>document.getElementById(id);
  const root=document.querySelector('.duel');
  const host=$('presenter');
  const name=$('speaker-name');
  const clue=$('clue');
  const buttons=[...$('helps').children];
  const letters='ABCD';
  let turn, length, locks, answer, current, disabled, cancel, practice;
  const turnPlayer=()=>hub.turn(turn);
  function reset(){
    hub.buzz.clear();
    locks=[new Set(),new Set()];
    root.classList.remove('jackpot','final-call');
    $('suspense').hidden=true;
    $('rival').replaceChildren();
    host.hidden=false;
    name.textContent=hub.host().name;
    delete root.dataset.boss;
    delete root.dataset.act;
    delete root.dataset.checkpoint;
    delete root.dataset.practice;
    $('combo').hidden=true;
  }
  function hint(kind){
    if(!current||buttons[kind].disabled)return;
    const used=locks[hub.versus()?turn%2:0];
    used.add(kind);
    buttons[kind].disabled=true;
    const wrong=current.map((_,i)=>i).filter(i=>i!==answer&&!disabled(i));
    clue.hidden=false;
    clue.replaceChildren();
    if(kind===0){
      const keep=wrong[Math.floor(Math.random()*wrong.length)];
      for(const i of wrong)if(i!==keep)cancel(i);
      clue.textContent='残った2つから選んでね。';
    }else if(kind===1){
      const votes=[0,0,0,0];
      for(let n=0;n<100;n++){
        const index=Math.random()<.59?answer:wrong[Math.floor(Math.random()*wrong.length)];
        votes[index]++;
      }
      clue.append('会場の予想（シミュレーション）');
      const graph=document.createElement('div');
      graph.className='vote-bars';
      votes.forEach((n,i)=>{
        const bar=document.createElement('span');
        bar.textContent=letters[i]+' '+n+'%';
        bar.style.setProperty('--rate',n+'%');
        graph.append(bar);
      });
      clue.append(graph);
    }else{
      const p=turnPlayer();
      const allies=window.quizPrizes.items.filter(x=>x.kind==='キャラ'&&p.owned.includes(x.id));
      const ally=allies.find(a=>a.id===p.journey.helper)||allies.find(a=>a.id===p.eq.キャラ)||allies[0];
      const text=Array.from(current[answer].display.trim());
      const numeric=/^[\d+−.\-]+$/.test(text.join(''));
      let tip='最初の文字は「'+text[0]+'」だよ。';
      if(numeric && Number.isFinite(Number(text.join('')))){
        const num=Number(text.join(''));
        tip=Number.isInteger(num)? (num%2===0?'偶数を探してみて。':'奇数を探してみて。'):'小数に注目して。';
      }else if(text.length===1||wrong.every(i=>current[i].display.startsWith(text[0]))){
        tip=letters[wrong[0]]+' は違うと思うよ。';
      }
      const avatar=window.quizPortrait(ally.id,0,'','ready');
      avatar.setAttribute('class','mini-head');
      clue.append(avatar,ally.name+'「'+tip+'」');
    }
  }
  buttons.forEach((b,i)=>b.onclick=()=>hint(i));
  function combo(answers){
    let streak=0;
    for(let i=answers.length-1;i>=0&&answers[i].correct;i--)streak++;
    const badge=$('combo');
    badge.hidden=streak<3||!!hub.team()||practice;
    if(!badge.hidden)badge.firstChild.textContent=streak;
  }
  function question(answers,choices,expected,total,eliminate,isPractice=false){
    practice=isPractice;
    combo(answers);
    length=total;
    turn=answers.length;
    if(total===20&&!practice){
      root.dataset.act=String(1+Math.floor(turn/5));
      root.dataset.checkpoint=turn%5===4?'yes':'no';
    }
    current=choices;
    answer=choices.findIndex(x=>x.value===expected);
    disabled=i=>$('choices').children[i].disabled;
    cancel=eliminate;
    $('helps').hidden=practice;
    clue.hidden=true;
    buttons.forEach((b,i)=>b.disabled=locks[hub.versus()?turn%2:0].has(i));
    const rival=hub.rival();
    const p=turnPlayer();
    const boss=!practice&&!hub.buzz.active()&&rival&&turn>=15;
    root.dataset.boss=boss?'yes':'no';
    const info=[];
    const cue=!practice&&hub.signal(turn);
    if(cue)info.push(cue);
    root.classList.remove('final-call');
    $('counter').dataset.name=p.name;
    if(hub.team()){
      const names=hub.team().map((m,k)=>m.name+' '+answers.filter((a,i)=>i%2===k&&a.correct).length);
      info.push(p.name+' の番',names.join(hub.versus()?' vs ':' ＋ '));
    }
    if(boss){
      const right=answers.slice(15).filter(x=>x.correct).length;
      info.push('ボス戦　★ '+Math.min(3,right)+' / 3');
      host.hidden=true;
      $('rival').replaceChildren(window.quizPortrait(rival.id,9,'crown','ready'));
      name.textContent=rival.name;
    }
    if(practice){
      root.dataset.practice='true';
      info.push('解き直し ・ ヒントなしで挑戦');
    }else{
      if(hub.isRecall())info.push('記憶チェック');
      if(turn%5===4)info.push(hub.isQuiz()?'★ スペシャル問題':'★ 正解で＋50');
    }
    $('round-info').textContent=info.join('　');
    $('round-info').hidden=!info.length;
  }
  function suspense(resolve){
    current=null;
    $('helps').hidden=true;
    clue.hidden=true;
    if(practice||document.hidden||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      resolve();
      return;
    }
    root.classList.add('final-call');
    $('suspense').hidden=false;
    $('suspense').textContent=turn===length-1?'最後の答えは…？':'ファイナルアンサー！';
    window.duelAudio?.play('selected');
    let timer=setTimeout(done,turn===length-1?1050:600);
    function done(){
      if(!timer)return;
      clearTimeout(timer);
      timer=null;
      root.classList.remove('final-call');
      $('suspense').hidden=true;
      resolve();
    }
    $('suspense').onclick=done;
  }
  function reveal(correct,answers){
    combo(answers);
    if(practice)return;
    const rival=hub.rival();
    if(!hub.buzz.active()&&rival&&turn>=15)$('rival').replaceChildren(window.quizPortrait(rival.id,9,'crown',correct?'incorrect':'correct'));
    if(correct&&turn%5===4&&!hub.isQuiz())$('verdict').append('　🪙 ＋50');
  }
  return {reset,question,suspense,reveal,used:()=>[...locks[0]],
    restore:used=>{locks[0]=new Set(used)}};
};
