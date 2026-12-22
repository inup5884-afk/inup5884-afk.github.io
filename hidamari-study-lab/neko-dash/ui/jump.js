// A self-contained 30-second round. All motion, timeouts and hits use active play time.
function createSkyJump(options){
  const {stage,replay,garden,icons,feel,nameOf,sfx,quiet,finish,leave,practice=false}=options;
  const el=id=>document.getElementById(id);
  const make=(tag,id)=>Object.assign(document.createElement(tag),{id});
  const area=make('section','jumpArea'),sky=make('canvas','skyPaper');
  const ac=new AbortController(),on=(node,ev,fn)=>node.addEventListener(ev,fn,{signal:ac.signal});
  const art=icons.map(i=>i.toDataURL());
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tau=Math.PI*2;
  const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
  // A rematch replays the drop schedule. Wings and art have independent streams.
  const seed=replay?.seed??Math.floor(Math.random()*4294967296);
  let state=seed,wingSeed=seed^0x673ca4d9;
  const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const pick=a=>a[Math.floor(random()*a.length)];
  const skills=['毛糸の幅がアップ','ジャンプが早くたまる','金の魚が高得点','ハートで広く集める','ねらうとスロー','鈴のひびきが広がる'];
  let hero=options.selected??(garden.cats.includes(replay?.hero)?replay.hero:garden.leader),skill=hero%6;
  const friends=[...new Set([hero,...garden.cats])];
  const run={seed,lastScore:replay?.score,score:0,chain:0,burst:0,hauls:0,wings:0,rainbows:0,peak:0,hero,boss:false,flights:0};
  area.setAttribute('aria-label','ねこジャンプ');
  area.innerHTML=`<canvas id="jumpField" tabindex="0" aria-label="空のおもちゃをタップ。キーボードは左右で選んでエンター"></canvas>
  <div id="jumpHud">
   <strong id="jTask" hidden>練習　8こ ＋ 羽の魚</strong><button id="jReal" hidden>本番へ ›</button>
   <div class="jClock"><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="18"/><circle id="jumpDial" pathLength="100" cx="21" cy="21" r="18"/></svg><b id="jumpTime">30</b></div>
   <div class="jScore"><img src="`+art[2]+`" alt=""><b id="jumpScore">0</b><small>点</small><i><u id="jStarBar"></u></i><strong id="jGoal">★ 120</strong></div>
   <button id="jumpPause" aria-label="一時停止">Ⅱ</button>
  </div>
  <div id="jMessage" role="status"></div>
  <div id="jForecast" hidden></div>
  <button id="jPractice"><span aria-hidden="true">🌈</span> 虹ジャンプを練習する 〉</button>
  <button id="jSkill"></button>
  <div id="jumpPad"><button id="jumpFire"><img src="`+art[0]+`" alt=""><span><b id="padLabel"></b><i id="jumpPips"></i></span><strong>↑</strong></button></div>
  <div id="jumpDialog" hidden><section role="dialog" aria-modal="true" aria-labelledby="jpTitle">
  <h2 id="jpTitle">ひとやすみ</h2><p id="jpTip"></p><button id="jpResume">つづける</button><button id="jpLeave">お庭にもどる</button></section></div>`;
  document.body.append(sky,area);
  const field=el('jumpField'),g=field.getContext('2d'),pad=el('jumpFire'),msg=el('jMessage');
  const actor=stage.skyActor?.(),portraits=stage.portraits.map(src=>Object.assign(new Image(),{src}));
  const pin=garden.wear<3?null:Object.assign(new Image(),{src:stage.pins[garden.wear-3]});
  const targets=[],waves=[],popups=[],sparks=[],bursts=[],ribbons=[];
  let w,h,base,strip,s,top,depth,cx,petSize,y0,bottom,compact;
  let active=false,paused=false,disposed=false,over=false,exitAsk=false,frame=0,last=performance.now();
  let t=0,clock=0,atEnd=0,nextDrop=.46,lane=0,nextId=0,prevKind=1,repeat=0,beat=0;
  let power=0,limit=6,aim=null,leap=null,land=-2,petAt=-2,petSide=1,faceTo=.1;
  // One short aiming window per filled meter. The visual clock still runs.
  const focusSeconds=.4;
  let focusReady=false;
  const focused=()=>!!aim&&aim.until-clock>1e-8;
  let rainbowAt=-5,wingSide=0,cheerAt=-2,surpriseAt=-2;
  const best=practice?0:garden.jump||0;
  let resetAt=Infinity,won=false;
  const lanes=[];
  let bannerUntil=0,focus=0,keys=false,boss=null;
  const assist=quiet(),rush=pick([4,6,3]);
  const X=x=>cx+(x-195)*s,Y=y=>top+y/460*depth;
  const toX=x=>195+(x-cx)/s,toY=y=>(y-top)*460/depth;
  function resize(){
    w=innerWidth;h=innerHeight;compact=h<510&&w>h;
    const dpr=Math.min(2,devicePixelRatio||1);
    field.width=Math.round(w*dpr);field.height=Math.round(h*dpr);
    g.setTransform(dpr,0,0,dpr,0,0);g.lineJoin=g.lineCap='round';
    cx=w/2;strip=Math.min(w,compact?h*1.19:h*.68,590);s=strip/390;
    bottom=el('jumpPad').getBoundingClientRect().height;
    base=h-bottom-Math.min(14,.016*h);
    top=el('jumpHud').getBoundingClientRect().bottom+(compact?34:39);
    petSize=Math.min(strip*.407,h*.195);
    depth=base-top-.37*petSize;
    y0=base-petSize*.51;
    drawJumpSky(sky,w,h,base,strip);
    area.style.setProperty('--skill-y',(base-petSize-(pin&&h>555?39:22))+'px');
    area.style.setProperty('--pet-bottom',(h-base)+'px');
    area.style.setProperty('--sky-top',top+'px');
    if(paused)paint()
  }
  function show(line,sec=1.12,mode=''){
    msg.textContent=line;msg.dataset.style=mode;bannerUntil=t+sec;
    msg.hidden=!line;
    if(line&&!assist)feel.spring(msg,.6)
  }
  function pickHero(){
    run.hero=hero;skill=hero%6;limit=skill===1?5:6;
    el('jSkill').innerHTML='<b>'+nameOf(hero)+'</b>　'+skills[skill]+(friends.length>1?'　↻':'');
    el('jSkill').disabled=friends.length<2;
    el('jSkill').setAttribute('aria-label',el('jSkill').textContent+(friends.length>1?'　タップで次の子へ':''));
    gauge()
  }
  function gauge(){
    pad.classList.remove('haul','rainbow');
    const full=power>=limit;
    if(boss&&active&&!full&&!leap){
      pad.classList.remove('aiming','charged');
      pad.setAttribute('aria-label','毛糸玉をたたく');
      el('padLabel').textContent='ここでも連打！　あと'+boss.hp+'回';
      el('jumpPips').innerHTML='';return
    }
    pad.classList.toggle('charged',full);
    pad.classList.toggle('aiming',!!aim);
    pad.setAttribute('aria-label',full?'大ジャンプ。長押しでねらって、はなす':'大ジャンプまであと'+(limit-power)+'こ');
    el('padLabel').textContent=!active?'おもちゃをタップ！':aim?'左右にねらって はなす！':leap?'大ジャンプ！':full?'長押しで大ジャンプ！':'あと'+(limit-power)+'こで 大ジャンプ';
    el('jumpPips').innerHTML=Array.from({length:aim?8:limit},(_,i)=>'<em class="'+(i<power?'lit':'')+'"></em>').join('');
    if(full&&!aim&&!assist)feel.spring(pad)
  }
  function updateScore(n){
    run.score+=n;
    el('jumpScore').textContent=run.score;
    const goal=[120,360,750].find(v=>v>run.score);
    const prev=!goal?750:goal===120?0:goal===360?120:360;
    const gap=best+1-run.score;
    const chase=best>0&&gap<=100;
    const goalEl=el('jGoal');
    goalEl.textContent=chase?(gap<=0?'新記録！':'更新まで\nあと'+gap+'点'):goal?'★ '+goal:'★★★';
    goalEl.classList.toggle('chase',chase);
    if(best&&gap<=0&&gap+n>0){
      cheerAt=clock;feel.chime(3,true,true);
      if(!assist)spray(195,32,24,212)
    }
    el('jStarBar').style.transform='scaleX('+(goal?(run.score-prev)/(goal-prev):1)+')';
    if(n>=10&&!assist)feel.spring(el('jumpScore'),.9)
  }
  let fxSeed=27031;
  const scatter=()=>((fxSeed=Math.imul(fxSeed,1664525)+1013904223>>>0)/4294967296);
  function add(k,x,y,v=86,scale=1){
    const o={k,x,y,v,sz:scale,id:++nextId,phase:scatter()*tau};
    targets.push(o);return o
  }
  // Open on a real, guaranteed three-toy chain. The clock waits for the first catch.
  add(1,67,104,76);add(3,184,87,78);add(4,319,108,78);
  add(6,114,224,79);add(6,196,200,79);add(6,276,225,79);
  add(2,48,314,82);add(8,341,311,86,1.15);
  const schedule=[];
  function spawn(at){
    // Reserve each lane by scheduled time, independent of what the player collected.
    const cols=[37,115,195,275,353];
    lane=pick(cols.filter((x,i)=>lanes[i]==null||at-lanes[i]>.79));
    lanes[cols.indexOf(lane)]=at;
    if(!repeat){
      prevKind=pick(at>17&&at<21?[8,8,8,1]:[6,1,1,3,4,2,6,8,2,1,4]);
      repeat=prevKind===8?1:pick([1,2,2,3])
    }
    repeat--;
    const v=79+random()*14+at*.81;
    schedule.push({at,k:prevKind,x:lane+random()*11-5,y:-24,v,sz:prevKind===8?1.13:1})
  }
  while(nextDrop<25){
    spawn(nextDrop);
    const before=nextDrop;
    nextDrop+=nextDrop>17&&nextDrop<21?.205:nextDrop<7?.43:.342;
    if(before<17&&nextDrop>=17)repeat=0
  }
  for(let i=0;i<4;i++){
    schedule.push({at:9,k:rush,x:53+93*i,y:-32-i%2*11,v:96,sz:1});
    schedule.push({at:17,k:8,x:46+98*i,y:-35-i%2*18,v:87,sz:1.14})
  }
  schedule.sort((a,b)=>a.at-b.at);
  const board={items:targets,cursor:0};
  // Both the preview and the live round advance the same schedule and falling toys.
  function advance(b,now,dt){
    if(practice||now>=30)return;
    const list=b.items;
    for(let i=list.length-1;i>=0;i--){
      const o=list[i];o.y+=o.v*dt;
      if(o.y>458)list.splice(i,1)
    }
    while(b.cursor<schedule.length&&schedule[b.cursor].at<=now){
      const o=schedule[b.cursor++];
      if(b===board)add(o.k,o.x,o.y,o.v,o.sz);
      else list.push({...o})
    }
  }
  function ballAt(now){
    return {x:195+(assist?0:Math.sin((now-25)*2.15)*32),y:187+(assist?0:Math.sin((now-25)*4.14)*15)}
  }
  function ballPrizes(ball,put){
    for(let i=0;i<6;i++){
      const a=i*tau/6;
      put(8,ball.x+Math.cos(a)*112,ball.y+Math.sin(a)*93,84,1.13)
    }
  }
  function popup(x,y,str,col='#b44f2d',big=false){
    if(popups.length>7)popups.shift();
    popups.push({x,y,str,col,big,start:clock})
  }
  // Cosmetic effects never advance the random sequence for drops.

  const sparkleColors=['#fffcb3','#ffffff','#ff88a1','#ffe349','#9ffff1'];
  function spray(x,y,n,range=115,start=clock){
    const size=assist?2:n;
    for(let j=0;j<size&&sparks.length<106;j++){
      const a=scatter()*tau,speed=(.28+scatter())*range;
      sparks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-70,
        col:sparkleColors[Math.floor(scatter()*5)],start,ttl:.3+scatter()*.3,r:2+scatter()*6})
    }
  }
  function linkable(a,b){return a.k===b.k&&Math.hypot(a.x-b.x,a.y-b.y)<121}
  function chainFrom(seeds,list,animate){
    // Flood from the tapped toy. Let hit bells and yarn trigger one another, once per object.
    const set=new Set(seeds),queue=[...set],depths=new Map(queue.map(o=>[o,0]));
    for(let i=0;i<queue.length;i++){
      const a=queue[i];
      for(const b of list){
        if(set.has(b))continue;
        const distance=Math.hypot(a.x-b.x,a.y-b.y);
        if(linkable(a,b)||a.k===4&&distance<(skill===5?162:114)||
          a.k===6&&Math.abs(a.y-b.y)<(skill===0?54:35)||
          a.k===3&&distance<(skill===3?147:97)){
          queue.push(b);set.add(b);
          const level=depths.get(a)+1;
          depths.set(b,level);
          if(animate&&!assist)ribbons.push({a,b,start:clock+Math.min(4,level-1)*.054})
        }
      }
    }
    return {queue,depths}
  }
  // One scoring rule for both the dry run and actual catch.
  function chainPoints(queue){
    let points=Math.min(18,(queue.length-1)*2);
    for(const o of queue)points+=o.k===8?(skill===2?10:7):2;
    return points
  }
  function collect(seeds,jump=false){
    if(!seeds.length)return;
    const {queue,depths}=chainFrom(seeds,targets,true);
    let value=chainPoints(queue);
    for(const o of queue){
      targets.splice(targets.indexOf(o),1);
      const start=clock+(assist?0:.054*Math.min(5,depths.get(o)));
      if(!assist){
        bursts.push({...o,start});
        if(o.k===4||o.k===6||o.k===3)waves.push({...o,start})
      }
      spray(o.x,o.y,o.k===8?12:6,115,start)
    }
    const n=queue.length,first=seeds[0];
    run.chain=Math.max(n,run.chain);
    if(jump){
      value*=2;leap.n+=n;leap.value+=value;run.burst=Math.max(run.burst,leap.n)
    }else{
      // A chain feeds the meter. A jump cannot refill itself.
      const old=power;
      power=Math.min(limit,power+n);
      if(power!==old)gauge();
      if(power===limit&&old<limit){
        focusReady=true;
        wingSeed=Math.imul(wingSeed,1664525)+1013904223>>>0;
        wingSide=wingSeed<2147483648?-1:1;
        feel.chime(2,true,true);
        if(!boss)show(run.flights?(replay?.peak?'前回の最高ジャンプ '+replay.peak+'点':'8こまとめて取ると ＋30点！'):'力が満タン！ 下のボタンを長押し',1.52,'gold')
      }
    }
    updateScore(value);
    popup(first.x,first.y,(n>1?n+'連鎖  ':'')+'+'+value,jump?'#b34aa4':n>1?'#bb481e':'#266b91',n>1);
    if(n>=3){
      cheerAt=clock;
      [659,784,988,1175,1568].slice(0,Math.min(n,5)).forEach((hz,i)=>feel.note(hz,.048,.22,1.01,.052*i))
    }else if(n>1||first.k===8)feel.note(784,.053,.26,1.07,.075)
  }
  function hitBall(n){
    if(!boss)return;
    boss.hp=Math.max(0,boss.hp-n);boss.hit=clock;
    updateScore(n);spray(boss.x,boss.y,8);
    feel.note(216+47*(8-boss.hp),.104,.18,.64);
    if(boss.hp){gauge();return}
    run.boss=true;cheerAt=clock;
    popup(boss.x,boss.y,'ほどけた！ +24','#bf4c82',true);
    updateScore(24);
    spray(boss.x,boss.y,55,310);
    ballPrizes(boss,add);
    boss=null;gauge();feel.chime(4,true,true);show('金のお魚をつかまえよう！',1.36,'gold')
  }
  function tap(x,y){
    if(paused||over||aim||leap)return;
    if(practice){
      if(!Number.isFinite(resetAt))show('下の肉球を長押ししてね！',Infinity);
      return
    }
    // Let the illustration's callout and the first toy share the same action.
    const callout=!active&&Math.abs(x-cx)<60&&Math.abs(y-Y(200)-toySize()*.71-14)<28;
    if(callout){x=cx;y=Y(200)}
    const a=toX(x);
    const ball=boss&&Math.hypot(x-X(boss.x),y-Y(boss.y))<=Math.max(52,bossSize()*.58);
    let hit,nearest=Infinity;
    for(const o of targets){
      const dst=Math.hypot(x-X(o.x),y-Y(o.y));
      if(dst<nearest&&dst<Math.max(29,toySize()*.695*o.sz)){nearest=dst;hit=o}
    }
    if(!ball&&!hit){
      if(!active)show('空のおもちゃをタップ！',1.8);
      else feel.press(x,y);
      return
    }
    if(!active){
      active=true;last=performance.now();
      el('jSkill').hidden=el('jPractice').hidden=true;area.classList.remove('waiting');power=limit-3;gauge();
      show('近くの同じおもちゃも取れるよ！',1.85)
    }
    petAt=clock;faceTo=clamp((a-195)/135,-1,1);petSide=a===195?-petSide:a<195?-1:1;
    feel.press(x,y,ball?'good':hit.k===8?'gold':'great',null,run.chain%7);
    if(ball)hitBall(1);else collect([hit]);
    focus=0
  }
  // The jump path and preview share a parabola. The kitten turns in the air
  // and lands back on the lawn, keeping the landing zone clear of the button.
  function pathAt(to,q,phase){
    const lift=4*phase*(1-phase),dx=Math.sin(Math.PI*phase);
    return {x:195+(to-195)*dx,y:toY(y0)-(toY(y0)-(138-115*q))*lift,lift}
  }
  const strength=()=>aim?clamp((clock-aim.start)/.44):0;
  function arm(id,x,fromButton=true){
    if(paused||over||leap||aim)return;
    if(practice&&Number.isFinite(resetAt))resetLesson();
    if(!active){tap(X(195),Y(200));return}
    if(boss&&power<limit){tap(X(boss.x),Y(boss.y));return}
    if(power<limit){
      show('あと'+(limit-power)+'こ集めよう！',1);feel.spring(pad,.55);return
    }
    const to=fromButton?195:clamp(toX(x),35,355);
    aim={id,x0:x,to,origin:to,start:clock,until:0};
    feel.note(330,.088,.26,.5);feel.note(660,.06,.27,.71,.12);
    gauge()
  }
  // A winged catch is only live in the aiming window. Lock its position on launch.
  function wing(){
    if(!wingSide||boss||t>=24.7)return null;
    return {x:195+wingSide*(119+(assist?0:18*Math.sin(2*t))),y:74}
  }
  const step=1/60;
  const caught=(p,o,r)=>Math.hypot(o.x-p.x,o.y-p.y)<r;
  // Dry run on a private board. No live RNG, score, sounds or effects are consumed.
  function forecast(to,q){
    const b={items:targets.map(o=>({...o})),cursor:board.cursor};
    const ids=new Set(),fish=wing(),radius=56+q*27;
    let now=t,ball=boss&&{...boss},struck=false,wingHit=false,n=0,points=0;
    while(now-t<.84){
      const prev=now;now+=step;
      advance(b,now,step);
      if(prev<25&&now>=25){b.items.length=0;ball={hp:8}}
      if(ball&&now<30)Object.assign(ball,ballAt(now));
      const p=pathAt(to,q,clamp((now-t)/.84));
      if(fish&&caught(p,fish,49))wingHit=true;
      const seeds=b.items.filter(o=>caught(p,o,radius));
      if(seeds.length){
        const {queue}=chainFrom(seeds,b.items,false);
        n+=queue.length;points+=2*chainPoints(queue);
        for(const o of queue){
          if(o.id)ids.add(o.id);
          b.items.splice(b.items.indexOf(o),1)
        }
      }
      if(ball&&!struck&&caught(p,ball,radius+61)){
        struck=true;
        points+=5;
        if(ball.hp<=5){
          points+=24;
          ballPrizes(ball,(k,x,y,v)=>b.items.push({k,x,y,v}));
          ball=null
        }
      }
    }
    points+=(n>=8?30:0)+(wingHit?40:0);
    return {n,ids,wingHit,struck,points}
  }
  const hint=el('jForecast');
  function guide(f){
    const bonus=f.n>=8;
    const rainbow=bonus&&f.wingHit;
    const fish=wing();
    const arrow=fish&&fish.x<aim.to?'← 左へスライド':'右へスライド →';
    const move=fish&&Math.abs(fish.x-aim.to)<43?'そのまま長押し！':arrow;
    const tag=rainbow?'虹ジャンプ！':f.struck?'毛糸玉 5回分':bonus?'大漁！':f.wingHit?'羽の魚！':'いまなら';
    const line=practice&&!rainbow?(strength()<.28?'長押ししたまま指を動かそう':move):f.points?tag+(f.n?' '+f.n+'こ':'')+'　合計 ＋'+f.points+'点':'左右にねらおう！';
    if(hint.textContent!==line)hint.textContent=line;
    hint.classList.toggle('prize',bonus||f.wingHit||f.struck);
    hint.classList.toggle('rainbow',rainbow);
    const tip=focused()?(rainbow?'虹ジャンプ！ はなそう':f.points?'集中タイム！ はなそう':'集中！ 左右にねらおう'):practice?(rainbow?'いま はなそう！':'羽の魚をねらおう！'):rainbow?'虹のボーナス ＋70点':f.struck?'はなしてヒット！':
      bonus&&fish?(Math.abs(fish.x-aim.to)<43?'そのまま長押し！':fish.x<aim.to?'← 羽の魚もねらえる！':'羽の魚もねらえる！ →'):bonus?'大漁ボーナス ＋30点':f.n>=4?'あと'+(8-f.n)+'こで大漁！':f.wingHit?'羽の魚 ＋40点！':'左右にねらって はなす！';
    const label=el('padLabel');
    if(label.textContent!==tip)label.textContent=tip;
    if(aim.count!==f.n){
      aim.count=f.n;
      [...el('jumpPips').children].forEach((p,i)=>p.classList.toggle('lit',i<f.n));
    }
    pad.classList.toggle('haul',bonus);
    pad.classList.toggle('rainbow',rainbow);
    const signal=(f.wingHit?1:0)|(bonus?2:0)|(f.struck?4:0);
    if((signal&~aim.locked)&&clock-(aim.tone??-1)>.24){
      feel.note(bonus?1319:988,.048,.15,1.04);aim.tone=clock
    }
    aim.locked=signal
  }
  function release(id){
    if(!aim||aim.id!==id||paused||over)return;
    const q=strength();
    leap={to:aim.to,q,start:t,initial:run.score,n:0,value:0,struck:false,fish:wing()};
    power=0;aim=null;run.flights++;
    el('padLabel').textContent='ひと跳び 0こ';pad.classList.remove('aiming','charged','haul','rainbow');el('jumpPips').innerHTML='';feel.chime(3,true,true);feel.note(1175,.102,.38,.23);
    show(boss?'毛糸玉に当てよう！':'大ジャンプ！ 得点2倍',.84,'gold')
  }
  function abortAim(){
    aim=null;hint.hidden=true;gauge();
    if(practice&&!leap&&!Number.isFinite(resetAt))lessonTip()
  }
  function jumpTick(){
    const a=leap,v=clamp((t-a.start)/.84);
    const p=pathAt(a.to,a.q,v);
    const radius=56+a.q*27;
    if(a.fish&&caught(p,a.fish,49)){
      const fish=a.fish;a.fish=null;
      a.wingHit=true;run.wings++;a.value+=40;updateScore(40);
      show('羽の魚をキャッチ！ ＋40点',1.05,'gold');
      spray(fish.x,fish.y,26,168);feel.chime(4,true,true)
    }
    collect(targets.filter(o=>caught(p,o,radius)),true);
    if(boss&&!a.struck&&caught(p,boss,radius+61)){
      a.struck=true;hitBall(5)
    }
    if(a.wingHit&&a.n>=8&&!a.rainbow){
      a.rainbow=true;run.rainbows++;
      show('虹ジャンプ！ ボーナス ＋70点',1.1,'gold');
      feel.note(1319,.06,.24,1.01);feel.note(1568,.06,.28,1.01,.09)
    }
    if(v===1){
      if(a.n>=8){
        run.hauls++;cheerAt=clock;updateScore(30);
        popup(195,329,a.rainbow?'虹ジャンプ！':'大漁！ '+a.n+'こ ＋30',a.rainbow?'#7846bc':'#af315a',true);
        feel.chime(2,true,true);spray(195,345,24,210)
      }else if(a.n)popup(195,344,a.n+'こキャッチ！','#b03263',true);
      else if(!a.struck&&!a.value)show('次はおもちゃが集まったら跳ぼう',1.4);
      const total=run.score-a.initial;
      const beatLast=replay?.peak>0&&run.peak<=replay.peak&&total>replay.peak;
      run.peak=Math.max(run.peak,total);
      // Show the whole flight, including wing, haul and yarn bonuses.
      if((a.n||a.value||a.struck)&&!boss&&t<30){
        const title=a.rainbow?'虹ジャンプ！':beatLast?'前回のひと跳び超え！':a.n>=8?'大漁！ '+a.n+'こ':a.n?'ひと跳び '+a.n+'こ':a.struck?'ほどけた！':'羽の魚！';
        show(title+'　合計 ＋'+total+'点',1.15,a.rainbow?'rainbow':'gold')
      }
      if(a.rainbow)rainbowAt=clock;
      if(practice){
        won=!!a.rainbow;resetAt=clock+1.55;
        show(won?'虹ジャンプ成功！ ＋'+total+'点':a.q<.18?'もう少し長く押してみよう！':'羽の魚が光ったら はなそう！',Infinity,won?'rainbow':'')
      }
      land=clock;petAt=clock;leap=null;gauge();
      if(practice)el('padLabel').textContent=won?'逆向きでもう一度！':'もう一度 長押し！';
      feel.note(196,.095,.19,1.75)
    }
  }
  function music(){
    // A short original marimba phrase. It rests while paused and obeys the sound setting.
    if(t<beat*.25)return;
    const k=beat%32;
    const notes=[659,0,784,880,0,784,523,0,587,0,659,784,659,0,0,0,523,659,784,0,880,0,988,880,784,659,587,0,523,0,0,0];
    if(k%4===0)feel.note([131,165,147,196,131,175,196,131][k>>2],.055,.43,1.016);
    if(notes[k])feel.note(notes[k],.032,.29,1.009);
    beat++
  }
  function tick(dt){
    clock+=dt;
    if(!active)return;
    if(practice){
      if(leap){t+=dt;jumpTick()}
      else if(clock>=resetAt)resetLesson();
      return
    }
    if(over){
      if(clock>atEnd+.76)close(true);
      return
    }
    if(aim&&focusReady&&strength()===1){
      focusReady=false;
      aim.until=clock+focusSeconds;
      feel.note(880,.045,.21,1.012);
      feel.note(1320,.037,.24,1.01,.065)
    }
    if(focused())return;
    const prev=t;
    // A release just before the buzzer gets the full flight, but no extra spawns.
    t+=dt;
    if(t<30){
      music();
      const dtFall=dt*(aim?(skill===4?.16:.49):1);
      advance(board,t,dtFall);
      if(prev<9&&t>=9){
        const line=rush===6?'毛糸で横いちれつキャッチ！':rush===3?'ハートが大集合！':'鈴を鳴らして大れんさ！';
        show(line,1.49,'gold');

      }
      if(prev<17&&t>=17){
        show('金のお魚タイム！',1.8,'gold');feel.chime(3,true,true)
      }
      if(prev<24&&t>=24)show('もうすぐ大きな毛糸玉！',1);
      if(prev<25&&t>=25){
        surpriseAt=clock;boss={x:195,y:182,hp:8,hit:-1};gauge();
        targets.splice(0,targets.length);
        show('毛糸玉を連打！ 大ジャンプも効くよ',5,'boss');
        feel.note(262,.09,.47,.52);feel.note(392,.12,.43,.74,.14)
      }
      if(boss)Object.assign(boss,ballAt(t))
    }
    if(leap){
      jumpTick();
      if(leap&&leap.label!==leap.value){
        leap.label=leap.value;el('padLabel').textContent=leap.n?'ひと跳び '+leap.n+'こ　+'+leap.value+'点':leap.value?'羽の魚！ ＋40点':'大ジャンプ！'
      }
    }
    if(t>=30&&!over){
      if(aim)abortAim();
      if(!leap){
        over=true;atEnd=clock;boss=null;
        show('おしまい！',2,'gold');feel.chime(4,true,true);el('jumpPause').disabled=true
      }
    }
  }
  function pause(){
    if(disposed||paused||over)return;
    paused=true;abortAim();cancelAnimationFrame(frame);feel.stop();
    ask(false);el('jumpDialog').hidden=false;el('jpResume').focus({preventScroll:true})
  }
  function ask(v){
    exitAsk=v;
    el('jpTitle').textContent=v?'お庭にもどる？':'ひとやすみ';
    el('jpTip').textContent=v?'今回の'+run.score+'点は保存されません。':
      '長押しで水色に光ると、0.4秒だけ時計と落下が止まるよ。左右に動かして、はなすと得点2倍！ 羽の魚で＋40点、8こで＋30点。両方で虹ジャンプ！';
    el('jpResume').textContent=v?'ゲームに戻る':'つづける';
    if(practice){
      el('jpTip').textContent='時間制限なし。練習の点数は記録されません。';
      el('jpLeave').textContent='本番へ';return
    }
    el('jpLeave').textContent=v?'保存せずに戻る':'お庭にもどる'
  }
  function resume(){
    if(!paused||disposed||document.hidden)return;
    paused=false;last=performance.now();el('jumpDialog').hidden=true;
    field.focus({preventScroll:true});frame=requestAnimationFrame(loop)
  }
  // A fresh round keeps practice out of scores, rewards and rematch history.
  function swapMode(next){
    if(disposed)return;
    close(false,true);
    createSkyJump({...options,selected:hero,practice:next})
  }
  function close(success,switching=false){
    if(disposed)return;
    disposed=true;ac.abort();cancelAnimationFrame(frame);feel.stop();
    actor?.end();area.remove();sky.remove();
    if(switching)return;
    if(success&&!practice)finish(run);else leave()
  }
  function lessonTip(){
    show('下の肉球を長押ししてね！',Infinity);
    el('padLabel').textContent='長押しでスタート'
  }
  function resetLesson(){
    if(won)wingSide*=-1;
    won=false;resetAt=Infinity;power=limit;t=0;focus=0;
    for(const list of [targets,waves,popups,sparks,bursts,ribbons])list.length=0;
    for(const x of [54,148,242,336]){
      add(3,x,170,0);add(6,x,280,0)
    }
    gauge();lessonTip()
  }
  on(el('jPractice'),'click',()=>{if(!active&&!paused)swapMode(true)});
  on(el('jReal'),'click',()=>{if(!paused)swapMode(false)});
  on(el('jumpPause'),'click',pause);
  on(el('jpResume'),'click',resume);
  on(el('jpLeave'),'click',()=>{if(practice){swapMode(false);return}if(!exitAsk&&run.score>0)ask(true);else close(false)});
  on(el('jSkill'),'click',()=>{
    if(active||paused)return;
    hero=friends[(friends.indexOf(hero)+1)%friends.length];pickHero();sfx('meow')
  });
  on(document,'visibilitychange',()=>{if(document.hidden)pause()});
  on(window,'blur',pause);on(window,'pagehide',pause);
  on(window,'resize',()=>{if(aim)abortAim();resize()});
  on(pad,'pointerdown',e=>{
    if(e.button||!e.isPrimary)return;e.preventDefault();keys=false;
    pad.setPointerCapture(e.pointerId);arm(e.pointerId,e.clientX)
  });
  on(field,'pointerdown',e=>{
    if(e.button||!e.isPrimary)return;e.preventDefault();keys=false;
    field.setPointerCapture(e.pointerId);
    tap(e.clientX,e.clientY)
  });
  on(area,'pointermove',e=>{
    if(aim?.id!==e.pointerId)return;
    const to=clamp(aim.origin+(e.clientX-aim.x0)*1.36/s,35,355);
    // Ignore tiny finger shifts just before lift-off, but keep deliberate steering.
    if(!focused()||Math.abs(to-aim.to)*s>=5)aim.to=to
  });
  on(area,'pointerup',e=>release(e.pointerId));
  for(const type of ['pointercancel','lostpointercapture'])on(area,type,e=>{if(aim?.id===e.pointerId)abortAim()});
  on(area,'contextmenu',e=>e.preventDefault());
  on(pad,'click',e=>{if(!e.detail){arm('assist',cx);if(aim?.id==='assist'){aim.start=clock-.44;release('assist')}}});
  on(window,'keydown',e=>{
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)(paused?resume():pause());return}
    if(paused||over||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('button')&&e.code==='Enter')return;
    if(!['ArrowRight','ArrowLeft','Space','Enter'].includes(e.code))return;
    e.preventDefault();keys=true;
    if(e.code==='Space'){if(!e.repeat)arm('key',cx);return}
    if(e.code==='Enter'){
      const o=boss||targets[focus%targets.length];if(o&&!e.repeat)tap(X(o.x),Y(o.y));return
    }
    const step=e.code==='ArrowRight'?1:-1;
    if(aim)aim.to=clamp(aim.to+step*32,35,355);
    else if(targets.length)focus=(focus+step+targets.length)%targets.length
  });
  on(window,'keyup',e=>{if(e.code==='Space')release('key')});

  const toySize=()=>clamp(Math.min(s*61,depth*.221),36,84);
  const bossSize=()=>Math.min(strip*.423,depth*.47);
  function circle(x,y,r,color,stroke=0){
    if(r<=0)return;
    g.beginPath();g.arc(x,y,r,0,tau);
    if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke()}
    else {g.fillStyle=color;g.fill()}
  }
  function shine(x,y,r,color){
    g.save();g.translate(x,y);g.scale(r,r);g.fillStyle=color;
    g.fill(new Path2D('M0 -1 Q.11 -.11 .82 0 Q.11 .11 0 1 Q-.11 .11 -.82 0 Q-.11 -.11 0 -1'));g.restore()
  }
  function label(str,x,y,px,col='#803e37'){
    g.font='900 '+px+'px "Hiragino Maru Gothic ProN","Yu Gothic",Meiryo,sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    const edge=g.measureText(str).width/2+8;
    x=clamp(x,edge,w-edge);
    g.lineWidth=px*.29;g.strokeStyle='#fffff3';g.strokeText(str,x,y);
    g.fillStyle=col;g.fillText(str,x,y)
  }
  function segment(x,y,x2,y2,width,color){
    g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()
  }
  // Emotes only drive the rig and sparkles, never the catch radius or flight.
  function reaction(){
    const age=clock-cheerAt;
    const cheer=assist||aim||leap?0:Math.sin(Math.PI*clamp(age/.56));
    const surprise=assist?0:Math.sin(Math.PI*clamp((clock-surpriseAt)/.43));
    return {cheer,surprise,tilt:[.18,-.22,.11,-.14,.23,-.18][skill]*cheer}
  }
  const spectrum=['#ff779e','#ffb357','#ffef82','#57e0bc','#75c7ff','#c19aff'];
  function landingRainbow(){
    const age=clock-rainbowAt;
    if(age>1.03||assist)return;
    const radius=Math.min(strip*.425,petSize*1.14),cy=base-petSize*.37;
    const phase=ease(age/.26);
    g.save();g.globalAlpha=clamp((1.03-age)*2)*.89;
    spectrum.forEach((color,i)=>{
      const r=radius*(1-i*.043);
      g.beginPath();g.arc(cx,cy,r,Math.PI,Math.PI*(1+phase));
      g.strokeStyle=color;g.lineWidth=radius*.048;g.stroke()
    });
    for(const side of [-1,1]){
      const x=cx+side*radius*.89;
      if(side<0||phase>.99){
        for(const j of [-1,1,0])circle(x+radius*.09*j,cy+radius*.043*Math.abs(j),radius*(j?.08:.114),'#fffdf0');
        shine(x-side*radius*.04,cy-radius*.2,radius*.094,'white')
      }
    }
    g.restore()
  }
  function drawHero(){
    const mood=reaction();
    const a=leap?clamp((t-leap.start)/.84):0;
    const pos=leap?pathAt(leap.to,leap.q,a):null;
    const lift=pos?.lift||0,k=clock-petAt;
    const hop=assist?0:Math.sin(Math.PI*clamp(k/.315));
    const desired=aim?aim.to:leap?leap.to:null;
    const look=desired===null?faceTo*clamp(1-k)+.11*Math.sin(clock*3):(desired-195)/140;
    const squat=assist?0:aim?.86*strength():Math.sin(Math.PI*clamp((clock-land)/.22));
    const y=pos?Y(pos.y)+petSize*.5:base-petSize*(.088*hop+.053*mood.cheer+.043*mood.surprise);
    const x=pos?X(pos.x):cx+look*7*hop;
    const size=petSize*(1-.21*lift);
    if(actor){
      actor.paint({id:hero,wear:garden.wear-3,w,h,x,y,size,t:assist?.45:clock,look:assist?0:look,squat,fly:assist?0:lift,
        ...mood,reach:hop,spin:petSide*hop,joy:k<.308||over||mood.cheer>.15?1:0})
    }else{
      const img=portraits[hero];
      if(img.naturalWidth)g.drawImage(img,x-size*.568,y-size*1.127,size*1.136,size*1.136);
      if(pin?.naturalWidth){
        const cap=[5,8,11].includes(garden.wear);
        g.drawImage(pin,x-size*(cap?.2:.37),y-size*(cap?1.16:1.06),size*.39,size*.39)
      }
    }
    if(mood.cheer>.02){
      for(const side of [-1,1]){
        const dx=side*size*(.42+.15*mood.cheer);
        shine(x+dx,y-size*(side>0?.68:.53),size*.105*mood.cheer,'#ffbf32');
        shine(x+dx,y-size*(side>0?.68:.53),size*.062*mood.cheer,'white')
      }
    }
    if(leap&&!assist){
      if(leap.rainbow){
        g.save();
        g.globalAlpha=.84*clamp((1-a)*7);
        g.beginPath();g.rect(0,0,w,h);g.moveTo(x+size*.39,y-size*.52);
        g.ellipse(x,y-size*.52,size*.39,size*.56,0,0,tau);g.clip('evenodd');
        spectrum.forEach((color,i)=>{
          g.beginPath();
          for(let j=0;j<=18;j++){
            const p=pathAt(leap.to,leap.q,Math.max(0,a-.075-j*.017));
            g.lineTo(X(p.x)+(i-2.5)*6*s,Y(p.y)+petSize*.43)
          }
          g.strokeStyle=color;g.lineWidth=6.5*s;g.stroke()
        });
        g.restore()
      }
      for(let j=1;j<=6;j++){
        const p=pathAt(leap.to,leap.q,Math.max(0,a-.016*j));
        shine(X(p.x)+Math.sin(j*3.7)*13,Y(p.y)+petSize*.45,(12-j)*s,j%2?'#fffdeb':'#ffcc45')
      }
    }
    return lift
  }
  function paintWings(o,lit){
    if(!o)return;
    const k=clamp(toySize()/63,.65,1.25);
    g.save();g.translate(X(o.x),Y(o.y));g.scale(k,k);
    const glow=g.createRadialGradient(0,0,2,0,0,54);glow.addColorStop(0,lit?'#fffc80':'#fff8cf');glow.addColorStop(1,'#fff8cd00');
    circle(0,0,54,glow);
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.translate(18,-2);
      if(!assist)g.rotate(.22*Math.cos(15*clock));
      g.fillStyle='#fffef4';g.strokeStyle='#70acc7';g.lineWidth=2.4;
      const wing=new Path2D('M1 -3 Q7 -23 30 -24 Q31 -15 23 -10 Q35 -13 26 -3 Q35 6 6 7Z');
      g.stroke(wing);g.fill(wing);g.restore()
    }
    g.drawImage(icons[8],-32,-32,64,64);
    if(lit){circle(0,0,37,'#fffbc0',4);shine(31,-25,12,'#fff')}
    g.restore();
    const beside=compact&&practice;
    label(lit?'はなす！':'+40',X(o.x)+(beside?(o.x>195?1:-1)*65:0),Y(o.y)+(beside?0:33*k),Math.max(13,16*k),lit?'#b2234a':'#b36716')
  }
  function paint(){
    const at=clock;
    const steady=focused();
    area.classList.toggle('steady',steady);
    if(steady)area.style.setProperty('--remaining',assist?1:clamp((aim.until-clock)/focusSeconds));
    g.clearRect(0,0,w,h);
    const left=Math.ceil(Math.max(0,30-t));
    if(el('jumpTime').textContent!==String(left))el('jumpTime').textContent=left;
    el('jumpDial').style.strokeDasharray=(100*left/30)+' 100';
    area.classList.toggle('hurry',left<=5);
    msg.hidden=t>bannerUntil;
    if(t>=17&&t<21&&!assist){
      g.fillStyle='#ffdb5023';g.fillRect(0,0,w,h);
      for(let i=0;i<28;i++)shine((i*.618%1)*w,((i*.113+t*.29)%1)*h,(4+Math.sin(t*5+i)*3)*s,'#fff9ad')
    }
    let point,plan;
    hint.hidden=!aim;
    if(aim){
      msg.hidden=true;
      const q=strength();
      plan=forecast(aim.to,q);guide(plan);
      point=pathAt(aim.to,q,.5);
      g.fillStyle=steady?'#104c793b':'#21456628';g.fillRect(0,0,w,h);
      const radius=56+q*27;
      const gradient=g.createLinearGradient(0,Y(point.y),0,y0);
      gradient.addColorStop(0,steady?'#acfaff9e':'#fff3a78c');
      gradient.addColorStop(1,'#fffacf00');
      // Use the flight's actual center line, including the curved ascent.
      g.strokeStyle=gradient;g.lineWidth=2*radius*s;g.beginPath();g.moveTo(cx,y0);
      for(let i=1;i<=20;i++){
        const p=pathAt(aim.to,q,i/40);
        g.lineTo(X(p.x),Y(p.y))
      }
      g.stroke();
      for(let i=1;i<15;i++){
        const p=pathAt(aim.to,q,i/30);
        circle(X(p.x),Y(p.y),i%3?3:5,'#ffffff')
      }
      circle(X(point.x),Y(point.y),22*s,'#ffffff',3);
      circle(X(point.x),Y(point.y),7*s,steady?'#0d939f':'#ffbd38');
      if(steady){
        for(const side of [-1,1]){
          for(let i=0;i<7;i++){
            const p=pathAt(aim.to,q,(i+.5)/14);
            const dx=side*radius*.9;
            shine(X(p.x+dx),Y(p.y),s*(i%2?5:8),'#ebffff')
          }
        }
      }
    }
    landingRainbow();
    const lift=drawHero();
    g.save();g.globalAlpha=(1-.7*lift)*.27;
    g.fillStyle='#708849';g.beginPath();g.ellipse(cx,base+1,petSize*.38,petSize*.052,0,0,tau);g.fill();g.restore();
    if(!over){
      const size=toySize();
      g.save();g.beginPath();g.rect(0,top-size*.42,w,depth+size*.78);g.clip();
      for(let i=0;i<targets.length;i++)for(let j=0;j<i;j++){
        const a=targets[i],b=targets[j];
        if(!linkable(a,b))continue;
        const line=(th,c)=>segment(X(a.x),Y(a.y),X(b.x),Y(b.y),th,c);
        line(7,'#ffffffbd');g.setLineDash([4,6]);line(3.5,'#f3af44');g.setLineDash([])
      }
      targets.forEach((o,i)=>{
        const x=X(o.x),y=Y(o.y);
        const lit=plan?.ids.has(o.id);
        const scale=size*o.sz;
        g.save();g.translate(x,y);
        const a=clamp((o.y+25)/36)*clamp((462-o.y)/53);
        const fish=aim?wing():leap?.fish;
        const under=fish&&Math.hypot(X(fish.x)-x,Y(fish.y)-y)<scale*.98;
        const nearFace=aim&&!lit&&Math.hypot(x-cx,y-(base-petSize*.55))<petSize*.44;
        g.globalAlpha=a*(nearFace?.045:under?.13:aim&&!lit?.46:1);
        if(lit||keys&&focus%targets.length===i){
          circle(0,0,scale*.57,'#fff9a8a3');circle(0,0,scale*.56,'#fffcec',3.2)
        }
        if(!assist)g.rotate(Math.sin(at*3+o.phase)*.115);
        if(o.k===8){
          const aura=g.createRadialGradient(0,0,0,0,0,scale*.75);
          aura.addColorStop(0,'#ffef35df');aura.addColorStop(1,'#ffffb200');
          circle(0,0,scale*.75,aura);
          for(let j=0;j<3;j++){
            const ang=j*tau/3+(assist?0:at*1.74);
            shine(Math.cos(ang)*scale*.5,Math.sin(ang)*scale*.45,7,'#fffcc4')
          }
        }
        g.drawImage(icons[o.k],-scale/2,-scale/2,scale,scale);
        g.restore()
      });
      g.restore();
      if(aim){
        const prize=wing();
        paintWings(prize,plan.wingHit)
      }else if(leap?.fish)paintWings(leap.fish,false);
      else if(practice&&!leap&&!Number.isFinite(resetAt))paintWings(wing(),false);
      if(!active){
        const y=Y(200)+size*.71;
        const bump=assist?0:Math.sin(at*6)*3;
        g.save();g.translate(cx,y+bump);if(compact){g.translate(0,-6);g.scale(.77,.65)}else if(h<550)g.scale(.84,.78);g.fillStyle='#c3495d';g.shadowColor='#813c4566';g.shadowBlur=6;g.shadowOffsetY=3;
        g.beginPath();g.roundRect(-47,0,94,29,14);g.fill();
        g.beginPath();g.moveTo(-8,1);g.lineTo(0,-8);g.lineTo(8,1);g.fill();g.shadowColor='transparent';
        g.fillStyle='white';g.textBaseline='middle';g.textAlign='center';g.font='bold 14px Meiryo,sans-serif';g.fillText('タップ！',0,15);g.restore()
      }
      if(boss){
        const x=X(boss.x),y=Y(boss.y),k=clock-boss.hit;
        const r=bossSize()*(1-.038*(8-boss.hp));
        g.save();g.translate(x,y);
        if(!assist){g.rotate(.14*Math.sin(at*5)+.24*Math.sin(k*24)*clamp(1-k*5));g.scale(1,1-.16*clamp(1-7*k))}
        g.drawImage(icons[6],-r/2,-r/2,r,r);
        for(let i=0;i<2;i++){
          const d=i?1:-1;
          circle(d*r*.129,-.014*r,r*.043,'#523836');circle(d*r*.129-.009*r,-.03*r,.013*r,'white')
        }
        g.lineWidth=3;g.strokeStyle='#553537';g.beginPath();g.arc(0,.03*r,r*.052,0,Math.PI);g.stroke();g.restore();
        label('あと '+boss.hp+' 回！',x,y+r*.52,clamp(22*s,15,26),'#b84151')
      }
    }
    function fx(list,life,paintOne){
      for(let j=list.length-1;j>=0;j--){
        const o=list[j],v=(at-o.start)/(o.ttl||life);
        if(v<0&&list!==bursts)continue;
        if(v>=1){list.splice(j,1);continue}
        g.save();g.globalAlpha=1-clamp(v);paintOne(o,clamp(v));g.restore()
      }
    }
    fx(ribbons,.29,({a,b},v)=>{
      const f=ease(v*4),x=X(a.x+(b.x-a.x)*f),y=Y(a.y+(b.y-a.y)*f);
      segment(X(a.x),Y(a.y),x,y,10*s,'#ffc445');
      segment(X(a.x),Y(a.y),x,y,5*s,'#fffde0');
      shine(x,y,16*s,'#fff')
    });
    if(!assist){
      fx(waves,.32,(o,f)=>{
        const x=X(o.x),y=Y(o.y),r=(1-(1-f)**3)*s;
        if(o.k===6){
          segment(x-401*r,y,x+401*r,y,16*(1-f),'#acffe3');
          segment(x-401*r,y,x+401*r,y,5*(1-f),'#f5ffdd')
        }else circle(x,y,(o.k===3?92:118)*r,o.k===3?'#ffabc0':'#fff195',8*(1-f))
      });
      fx(bursts,.34,(o,v)=>{
        const a=v*v,size=s*52*(1-.78*a);
        const x=X(o.x)+(cx-X(o.x))*a,y=Y(o.y)+(y0-Y(o.y))*a-41*s*Math.sin(v*Math.PI);
        g.drawImage(icons[o.k],x-size/2,y-size/2,size,size)
      })
    }
    fx(sparks,.54,(o,v)=>{
      const dt=at-o.start;
      shine(X(o.x+o.vx*dt),Y(o.y+o.vy*dt+229*dt*dt),o.r*(1-v*.45),o.col)
    });
    fx(popups,.79,(o,v)=>{
      g.globalAlpha=clamp(3-3*v);
      let px=X(o.x),py=Math.max(top+25,Y(o.y)-10-47*ease(v));
      if(leap){
        const cat=pathAt(leap.to,leap.q,clamp((t-leap.start)/.84));
        const x=X(cat.x),y=Y(cat.y);
        if(Math.abs(px-x)<petSize*.88&&Math.abs(py-y)<petSize*.56){
          px=x+(x>=cx?-1:1)*Math.min(strip*.37,petSize*.93+22)
        }
      }
      label(o.str,px,py,clamp((o.big?23:19)*s,15,29),o.col)
    })
  }
  let pending=0;
  function loop(now){
    if(paused||disposed)return;
    let dt=Math.max(0,(now-last)/1000);last=now;
    if(dt>1.25&&active&&!over){pause();return}
    dt=Math.min(dt,1.25);
    pending+=dt;
    while(pending>=step&&!disposed){tick(step);pending-=step}
    if(disposed)return;
    paint();frame=requestAnimationFrame(loop)
  }
  area.classList.toggle('waiting',!practice);
  if(practice){
    area.classList.add('practicing');
    el('jPractice').hidden=el('jSkill').hidden=true;
    el('jTask').hidden=el('jReal').hidden=false;
    active=true;wingSide=1
  }
  resize();pickHero();updateScore(0);
  if(practice)resetLesson();
  else show(replay?'同じ順番で再挑戦！ 前回 '+replay.score+'点':best?'ベスト '+best+'点をこえよう！':'30秒で 120点をめざそう！',Infinity);
  field.focus({preventScroll:true});frame=requestAnimationFrame(loop)
}
