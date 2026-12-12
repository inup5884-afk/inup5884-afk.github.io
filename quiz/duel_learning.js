// Progress is keyed by local calendar day and stored inside the existing player.
// A day number is independent of the length of daylight-saving days.
(() => {
  const subjects=['英語','国語','数学','理科','社会','そのほか'];
  const day=(date=new Date())=>Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
  const week=d=>d-(d+3)%7;
  const calendar=d=>new Date(d*86400000);
  const season=d=>Math.floor(((calendar(d).getUTCMonth()+10)%12)/3);
  const levelStep=20;
  const level=right=>1+Math.floor(right/levelStep);
  const levelProgress=right=>({level:level(right),earned:right%levelStep,left:levelStep-right%levelStep});
  const key=item=>{
    let h=2166136261;
    for(const c of item.prompt+'\u0000'+item.answer) h=Math.imul(h^c.codePointAt(0),16777619);
    return (h>>>0).toString(36);
  };
  function record(p){
    return p.journey??={skills:{},misses:[],days:{},bond:{},wins:{},history:[],tickets:[],
      streak:0,longest:0,cleared:0,season:[],last:null};
  }
  const skill=(j,s)=>j.skills[s]||{right:0,total:0};
  const streak=(j,d)=>j.last>=d-1?j.streak:0;
  function missions(j,d){
    const today=j.days[d]||{};
    const target=subjects[d%subjects.length];
    const goal=[8,10,12][d%3];
    return [
      ['今日の20問',today.total||0,20,100],
      [target+'に挑戦',today[target]||0,20,150],
      ['正解を集めよう',today.right||0,goal,100]
    ];
  }
  function weekly(j,d){
    const start=week(d);
    let total=0,right=0,days=0;
    for(let i=start;i<=d;i++){
      const n=j.days[i];
      if(n){total+=n.total;right+=n.right;days++;}
    }
    return {total,right,days};
  }
  function reviewPool(pool,misses,file,shuffle){
    const byKey=new Map(pool.map(q=>[key(q),q]));
    const pending=misses.filter(x=>x.file===file).map(x=>byKey.get(x.key)).filter(Boolean);
    const unique=new Map();
    for(const q of [...pending,...shuffle(pool)]){
      if(!unique.has(q.prompt))unique.set(q.prompt,q);
      if(unique.size===20)break;
    }
    return shuffle([...unique.values()]);
  }
  // Start the next interval on the day the learner actually answered.
  const intervals=[1,3,7];
  const due=(j,d=day())=>(j.recall||[]).filter(x=>x.due<=d).sort((a,b)=>a.due-b.due);
  function schedule(j,file,id,d){
    const plans=j.recall??=[];
    if(!plans.some(x=>x.file===file&&x.key===id))plans.push({file,key:id,step:0,due:d+intervals[0]});
  }
  function advance(j,file,id,d,correct){
    const plans=j.recall;
    const i=plans?.findIndex(x=>x.file===file&&x.key===id)??-1;
    if(i<0)return;
    const item=plans[i];
    if(!correct){
      plans.splice(i,1);
      return d>=item.due?'miss':undefined;
    }
    if(d<item.due)return;
    item.step++;
    if(item.step<intervals.length)item.due=d+intervals[item.step];
    else{
      plans.splice(i,1);
      const completed=j.mastered??=[];
      const ref=file+'#'+id;
      if(!completed.includes(ref))completed.push(ref);
    }
    return 'remembered';
  }
  // Short practice clears only already recorded misses. It cannot earn
  // another round, boss win, ticket, daily credit, or payout.
  function correctMisses(player,file,answers,d=day()){
    const j=record(player);
    const right=new Set(answers.filter(a=>a.correct).map(a=>key(a.question)));
    const count=j.misses.length;
    j.misses=j.misses.filter(item=>{
      if(item.file!==file||!right.has(item.key))return true;
      schedule(j,file,item.key,d);
      return false;
    });
    const cleared=count-j.misses.length;
    j.cleared+=cleared;
    return cleared;
  }

  function logStudy(p,file,subject,answers,dayNumber=day()){
    const j=record(p), d=dayNumber;
    const before=missions(j,d);
    const messages=[];
    const right=answers.filter(a=>a.correct).length;
    const stats=j.skills[subject]??={total:0,right:0};
    const oldLevel=level(stats.right);
    const today=j.days[d]??={total:0,right:0};
    today.total+=answers.length;
    today.right+=right;
    today[subject]=(today[subject]||0)+answers.length;
    stats.total+=answers.length;
    stats.right+=right;
    if(level(stats.right)>oldLevel)messages.push(subject+'が Lv.'+level(stats.right)+' にアップ！');
    let cleared=0,later=0,remembered=0,checked=0;
    const previous=j.mastered?.length||0;
    for(const {question,correct} of answers){
      const id=key(question);
      const check=advance(j,file,id,d,correct);
      if(check)checked++;
      if(check==='remembered')remembered++;
      const index=j.misses.findIndex(x=>x.file===file&&x.key===id);
      if(correct && index>=0){
        if(j.misses[index].day<d)later++;
        j.misses.splice(index,1);
        schedule(j,file,id,d);
        cleared++;
      }else if(!correct && index<0)j.misses.push({file,key:id,day:d,subject});
    }
    j.cleared+=cleared;
    if(cleared)messages.push('苦手を '+cleared+' 問克服！'+(later?'　後日の復習 ＋'+later*30:''));
    const bond=j.bond[p.eq.キャラ]??=0;
    if(today.total>=20&&j.last!==d){
      j.streak=j.last===d-1?j.streak+1:1;
      j.longest=Math.max(j.longest,j.streak);
      j.last=d;
      messages.push('🔥 '+j.streak+'日連続で学習');
      if(!j.season.includes(season(d)))j.season.push(season(d));
    }
    j.bond[p.eq.キャラ]=bond+answers.length;
    if(Math.floor(bond/20)!==Math.floor((bond+answers.length)/20))messages.push('♥ 親密度 '+Math.floor((bond+answers.length)/20));
    let extra=later*30;
    missions(j,d).forEach(([name,n,goal,reward],i)=>{
      if(before[i][1]<goal&&n>=goal){
        extra+=reward;
        messages.push('✓ '+name+' 達成　＋'+reward);
      }
    });
    for(const ticket of j.tickets){
      if(ticket.done || (ticket.subject!=='全教科'&&ticket.subject!==subject))continue;
      ticket.count=Math.min(ticket.goal,ticket.count+right);
      if(ticket.count===ticket.goal){ticket.done=d;messages.push('🎟 ごほうび券「'+ticket.name+'」を獲得！');}
    }
    j.history.unshift({d,subject,file,right,total:answers.length,cleared});
    j.history.length=Math.min(j.history.length,60);
    for(const old of Object.keys(j.days))if(Number(old)<d-60)delete j.days[old];
    p.coins+=extra;
    return {messages,extra,checked,remembered,mastered:(j.mastered?.length||0)-previous};
  }
  function awards(p){
    const gained=[];
    for(const item of window.quizPrizes.items){
      if(item.condition&&!p.owned.includes(item.id)&&item.condition[1](p)){
        p.owned.push(item.id);
        gained.push(item.name);
      }
    }
    return gained;
  }
  window.quizLearning={subjects,day,week,season,calendar,level,levelProgress,levelStep,key,record,skill,streak,missions,weekly,reviewPool,due,correctMisses,logStudy,awards};
})();
