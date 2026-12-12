// The diary, family board and room use the same local profile as the quiz.
window.createQuizLife = ({parent,panel,node,button,page,home,getPlayer,players,save,find,shop,review,packName,modes,rewards})=>{
  const L=window.quizLearning;
  const roster=window.quizPrizes.items.filter(i=>i.kind==='キャラ');
  const lines=[
    ['朝日を集めよう！','朝の港で拾ったガラス玉','光を通すと、昨日できなかったことが地図になって浮かんだ。'],
    ['本の続き、一緒に読もう。','文字が消えた絵本','余白にふたりの冒険を書き足すと、最後のページに虹が架かった。'],
    ['星が見えるまで、あと少し！','片方だけの星のイヤリング','月に向けるともう片方が夜空に見えた。遠くても、ふたりで一組だね。'],
    ['ちょうちょの道をたどってみよう。','羽の模様の暗号','花を順番にたどると、小さな蝶の図書館が見つかった。'],
    ['今日の発見、教えて！','差出人のない日記','明日の日付に「きっとできるよ」と書いたら、今日のページから返事が来た。'],
    ['歯車をひとつずつ動かそう。','止まった懐中時計','ネジを巻く代わりに二人で笑うと、秒針が走り始めた。'],
    ['ひとつの発見も宝石だね。','浜辺の透明なかけら','砂を払うと、海の色を全部覚えている宝石だった。'],
    ['暗い道なら、僕が案内するよ。','路地裏の影絵劇場','影の怪物に手を振ると、迷子の子猫が舞台から飛び出してきた。'],
    ['きみのペースで大丈夫。','静かな森に落ちた鈴','そっと耳をすますと、木の根を通って森じゅうに歌が伝わっていた。'],
    ['きらきらの答え、見つけよう！','空からこぼれた星くず','窓辺にまいたら、夜にだけ咲く小さな花になった。'],
    ['種は毎日ちょっとずつ育つよ。','季節を忘れた種','同じ時間に毎朝水をあげたら、四つの季節が一本の木に咲いた。'],
    ['まだ知らない星を探そう。','名前のない惑星','ふたりの頭文字をつけた夜、望遠鏡の向こうで誰かが手を振っていた。'],
    ['ひらめいたら、すぐ試そう！','雷を閉じこめた小びん','ふたを開けると、雲の中の灯台が久しぶりに明るく光った。'],
    ['深呼吸して、月を見上げよう。','欠けた月のパズル','最後のピースは池に映っていた。水面が静まると満月が二つになった。'],
    ['問題の最後まで読んでみよう。','逆さまの図書カード','鏡を使って読めた合言葉で、屋根裏の秘密の書庫が開いた。'],
    ['リズムに乗っていこう！','風の音しか出ない笛','二人で手拍子を足したら、草原が大きなオーケストラになった。'],
    ['失敗だって次のヒントだよ。','一枚の黒い羽根','インクなしで空に字を書くと、白い雲がその形になった。'],
    ['波に乗る準備、できた？','潮だまりの小さな扉','満潮まで待つと、イルカの郵便屋さんが招待状を届けてくれた。'],
    ['燃えてきた！もう一問いこう！','消えないたき火','火を囲んで失敗談を話した。笑うたびに赤い火が金色に変わった。'],
    ['雲の向こうまで飛ぼう。','雲にひっかかった紙飛行機','翼を折り直して飛ばしたら、知らない街から返事が届いた。'],
    ['予想して、確かめよう。','色を変える雨粒','虹を映す角度をノートに記録したら、自分たちだけの虹が作れた。'],
    ['最後の一手まで楽しもう。','王様のなくした切り札','カードの裏には「友だちに頼る」と書いてあった。王様は初めて仲間を呼んだ。']
  ];
  const index=p=>roster.findIndex(x=>x.id===p.eq.キャラ);
  const birthday=p=>index(p)%12===new Date().getMonth();
  const greeting=p=>birthday(p)?'今月は誕生月！ 一緒に勉強しよう。':lines[index(p)][0];
  function voice(text,person){
    const b=button('🔊 セリフを聞く',()=>{
      if(document.getElementById('sound').getAttribute('aria-pressed')==='false'){
        b.textContent='音ありに切り替えてね';
        return;
      }
      const synth=window.speechSynthesis;
      if(!synth || !window.SpeechSynthesisUtterance){b.textContent='この端末では音声を使えません';return;}
      const voices=synth.getVoices().filter(v=>v.localService&&v.lang.startsWith('ja'));
      if(!voices.length){b.textContent='端末の日本語音声が必要です';return;}
      const line=new SpeechSynthesisUtterance(typeof text==='function'?text():text);
      line.lang='ja-JP';
      line.voice=voices[person%voices.length];
      line.pitch=.91+(person%6)*.08;
      line.rate=.92+(person%4)*.05;
      synth.cancel();
      synth.speak(line);
    });
    window.speechSynthesis?.getVoices();
    return b;
  }
  function meter(label,n,goal,suffix=''){
    const row=node('div','','meter-row');
    const bar=node('progress','');
    bar.max=goal;
    bar.value=Math.min(n,goal);
    bar.setAttribute('aria-label',label);
    row.append(node('span',label),node('small',Math.min(n,goal)+' / '+goal+(n>=goal?' ✓':'')+suffix),bar);
    return row;
  }
  function room(){
    const p=getPlayer(),j=L.record(p),eq=p.eq,i=index(p),actor=roster[i],bond=Math.floor((j.bond[actor.id]||0)/20);
    const [hello,topic,ending]=lines[i];
    page('マイルーム');
    const scene=node('div','','room-scene');
    scene.dataset.bg=eq.背景||'';
    const name=node('strong',actor.name+'　♥ '+bond,'room-name');
    const figure=window.quizPortrait(actor.id,Number(eq.衣装.slice(4)),eq.小物,'ready',false,eq.服の色);
    scene.append(figure,name);
    for(const [kind,cls] of [['ペット','pet'],['家具','furniture']]){
      const item=find(eq[kind]);
      if(!item)continue;
      const prop=node('span',item.icon,cls);
      prop.title=item.name;
      scene.append(prop);
    }
    const message=node('p',greeting(p),'bubble');
    const actions=node('div','','filters');
    let n=0;
    const chats=[hello,'気になっているのは「'+topic+'」。一緒に調べない？',
      j.misses.length?'あと'+j.misses.length+'問、復習しようか。':'今日の勉強で何がいちばん面白かった？',
      '次のお誕生会は'+(i%12+1)+'月だよ。'];
    actions.append(button('話しかける',()=>{message.textContent=chats[++n%chats.length];}),
      button('仲間の物語',()=>{
        page(topic,room);
        panel.append(scene,node('p',actor.name+'と見つけたのは「'+topic+'」。二人で秘密を解き明かすことにした。','narrative'));
        if(bond<1)panel.append(node('p','この仲間と20問勉強すると続きが読めます。'));
        else panel.append(node('p',ending,'narrative'),voice(ending,i));
      }),voice(()=>message.textContent,i),button('ステータス',()=>status(room)));
    if(eq.ペット)actions.append(button('なでる',()=>{
      message.textContent=find(eq.ペット).name+' がうれしそうに飛びはねた！';
      scene.querySelector('.pet').animate?.([{transform:'translateY(0)'},{transform:'translateY(-1rem)'},{transform:'translateY(0)'}],350);
    }));
    panel.append(scene,message,actions,
      node('p','20問で親密度＋1　♥1 物語 ・ ♥3 カード ・ ♥5 絆の衣装','gold'),
      node('small','今月の誕生会　'+roster.filter((x,n)=>n%12===new Date().getMonth()).map(x=>x.name).join('・')+' と勉強20問で特別衣装'));
    const goods=node('div','','filters');
    for(const k of ['キャラ','衣装','出題役','服の色','背景','カラー','家具','ペット','称号','フレーム'])goods.append(button(k,()=>shop(true,k,room)));
    panel.append(goods);
    const allies=node('div','','filters');
    function update(){
      allies.replaceChildren();
      for(const a of roster.filter(x=>p.owned.includes(x.id))){
        const b=button(a.name,()=>{j.helper=a.id;save();update();});
        b.setAttribute('aria-pressed',String((j.helper||actor.id)===a.id));
        allies.append(b);
      }
    }
    update();
    panel.append(node('h3','相談する仲間'),allies);
  }
  function skills(j){
    const list=node('div','','skill-grid');
    for(const subject of L.subjects){
      const {right,total}=L.skill(j,subject);
      const cell=node('div','','skill-cell');
      const step=L.levelProgress(right);
      cell.dataset.subject=subject;
      cell.append(node('strong',subject+'　Lv.'+step.level),
        node('small',total?right+' / '+total+'問正解　'+Math.round(right/total*100)+'%':'これから挑戦'),
        meter('次のレベル',step.earned,L.levelStep),
        node('small','あと'+step.left+'問正解で Lv.'+(step.level+1),'skill-left'));
      list.append(cell);
    }
    return list;
  }
  function status(back=home){
    const p=getPlayer(),j=L.record(p),eq=p.eq,friend=find(eq.キャラ);
    const bond=j.bond[friend.id]||0;
    const fmt=n=>n.toLocaleString('ja-JP');
    page('ステータス',back);
    const header=node('div','','status-id');
    const bio=node('div','');
    bio.append(node('strong',p.name),node('span','🪙 '+fmt(p.coins)+' コイン'),
      node('small',friend.name+'と親密度 ♥ '+Math.floor(bond/20)+'　あと'+(20-bond%20)+'問で＋1'));
    header.append(window.quizPortrait(friend.id,Number(eq.衣装.slice(4)),eq.小物,'ready',false,eq.服の色),bio);
    const nav=node('div','','status-nav'),body=node('section','','status-page');
    nav.setAttribute('role','group');
    nav.setAttribute('aria-label','記録の見方');
    body.setAttribute('aria-live','polite');
    const headings=[['教科レベル','正解で成長'],['ポイント','早押しで勝負'],['コイン','景品と交換']];
    const note=(heading,text,cls='')=>{
      const section=node('div','','status-rule '+cls);
      section.append(node('strong',heading),node('p',text));
      body.append(section);
    };
    function view(i){
      [...nav.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
      body.replaceChildren();
      if(i===0){
        note('同じ教科で'+L.levelStep+'問正解するたびに Lv.＋1',
          '勉強モードで正解した数を、教科ごとに足していくよ。英語で12問、次に英語で8問正解すると、合計20問で Lv.2！');
        const ranges=node('details','','level-ranges');
        ranges.append(node('summary','レベル早見表　何問で上がる？'));
        const bands=node('div','','points-rules');
        for(let lv=1;lv<=5;lv++){
          const row=node('div','');
          row.append(node('span','Lv.'+lv),node('b',((lv-1)*L.levelStep)+'〜'+(lv*L.levelStep-1)+'問正解'));
          bands.append(row);
        }
        ranges.append(bands,node('small','100問で Lv.6。そこからも20問正解するごとに1つ上がるよ。'));
        body.append(ranges);
        body.append(skills(j));
        note('親密度は答えた数で上がる',friend.name+'と勉強したのは'+fmt(bond)+'問。まちがえても20問ごとに♥が1つ増えるよ。');
        note('いつ記録される？','20問の結果を開いたとき。家族で遊ぶと自分の番だけが対象だよ。雑学と、結果からの解き直しではレベルも親密度も変わらないよ。');
      }else if(i===1){
        note('早押しのポイントは、その対決の得点','毎回0対0からスタート。全20問で、相手より多くポイントを取ると勝ち！ 同点は引き分けだよ。');
        const table=node('div','','points-rules');
        for(const [caseName,point] of [['先に押して正解','先攻に1点'],['先攻が外して後攻が正解','後攻に1点'],['どちらも外した','両方0点']]){
          const row=node('div','');
          row.append(node('span',caseName),node('b',point));
          table.append(row);
        }
        body.append(table);
        note('正解しても0点のときは？','相手が先に押して両方が正解なら、相手に1点。勉強なら君の正解も教科レベルと賞金の計算に入るよ。ポイントを使って買い物はできないよ。');
        const scores=node('div','','status-scores');
        for(const mode of ['study','quiz']){
          const records=Object.values(j.sprints?.[mode]||{});
          const sum=key=>records.reduce((n,r)=>n+r[key],0);
          const box=node('div','');
          box.append(node('small',mode==='study'?'勉強の早押し':'クイズの早押し'),
            node('strong',records.length?'最高 '+Math.max(...records.map(r=>r.best))+'点':'未対戦'),
            node('small',sum('games')+'戦 '+sum('wins')+'勝 '+sum('draws')+'分け'));
          scores.append(box);
        }
        body.append(scores);
      }else{
        note('今使えるのは '+fmt(p.coins)+' コイン','勉強でためて、ショップで景品と交換できるよ。コインを使ってもレベルや戦績はそのまま。雑学ではコインは増えないよ。');
        const list=node('div','','points-rules');
        const bands=rewards();
        const head=node('div','');
        head.append(node('strong','ひとりの正解数'),node('strong','基本コイン'));
        list.append(head);
        bands.forEach(([start,name,amount],k)=>{
          const row=node('div','');
          row.append(node('span',start+(bands[k+1]?'〜'+(bands[k+1][0]-1):'')+'問　'+name),node('b',fmt(amount)));
          list.append(row);
        });
        body.append(list);
        note('ボーナスのつく問題','第5・10・15・20問は正解ごとに＋50。全問正解でさらに＋1,000！ ひとりで満点なら、学習ボーナスを足す前に4,200コイン。');
        note('家族で勉強したとき','基本は1人50コイン。指定問題の＋50はその問題に正解した人へ。全問正解ボーナスは2人で500ずつだよ。');
        note('ほかにもらえるコイン','今日のミッションや、翌日以降の勉強でまちがいを克服したときにももらえるよ。結果からの解き直しではコインは増えないよ。');
      }
    }
    headings.forEach(([title,caption],i)=>{
      const b=button('',()=>view(i));
      b.append(node('strong',title),node('small',caption));
      nav.append(b);
    });
    panel.append(header,nav,body);
    view(0);
  }
  function recallCard(detail=false){
    const j=L.record(getPlayer()),today=L.day(),due=L.due(j,today);
    const completed=j.mastered?.length||0;
    const box=node('section','','memory');
    const plans=j.recall||[];
    if(detail){
      const summary=node('div','','memory-summary');
      const picture=node('div','','memory-picture');
      picture.dataset.bg='moonLibrary';
      const progress=node('div','');
      progress.append(node('strong','記憶チェック'),node('small',completed>=5?'背景「月夜の図書館」獲得！':
        '背景「月夜の図書館」まで '+completed+' / 5問'));
      const dots=node('div','','memory-stars');
      dots.setAttribute('aria-hidden','true');
      for(let n=0;n<5;n++)dots.append(node('span',n<completed?'★':'☆'));
      progress.append(dots);
      summary.append(picture,progress);
      box.append(summary,node('p','解き直せた問題を翌日にチェック。正解したら3日後、次は7日後。3回正解で星が1つ！'));
      if(plans.length){
        const steps=node('div','','memory-steps');
        for(const [n,label] of ['翌日','3日後','7日後'].entries()){
          const cell=node('div','');
          cell.append(node('small',label),node('b',plans.filter(x=>x.step===n).length+'問'));
          steps.append(cell);
        }
        box.append(steps);
        if(!due.length){
          const next=plans.reduce((min,x)=>Math.min(min,x.due),Infinity);
          const date=L.calendar(next);
          box.append(node('small','次は'+(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日　'+plans.filter(x=>x.due===next).length+'問'));
        }
      }
    }
    const files=new Map();
    for(const item of due)files.set(item.file,(files.get(item.file)||0)+1);
    for(const [file,count] of files){
      const action=button('',()=>review(file,'recall'),'recall-go');
      const text=node('div','');
      text.append(node('small','記憶チェック　全20問のうち '+Math.min(count,20)+'問'),node('strong',packName(file)));
      action.append(text,node('span','挑戦する ›'));
      box.append(action);
      if(!detail)break;
    }
    panel.append(box);
  }
  function challenge(back=journal){
    const j=L.record(getPlayer());
    page('リベンジクイズ',back);
    panel.append(node('p',j.misses.length?'間違えた問題を優先して20問。足りない分は同じ教材から出題します。翌日以降の克服で1問＋30コイン。':'今はまちがいがありません。勉強で間違えた問題がここに集まります。'));
    if(j.recall?.length||j.mastered?.length)recallCard(true);
    const list=node('div','','chapters');
    const counts=new Map();
    for(const m of j.misses)counts.set(m.file,(counts.get(m.file)||0)+1);
    const ordered=[...counts].sort((a,b)=>b[1]-a[1]);
    if(ordered.length)panel.append(button('おすすめ復習　'+packName(ordered[0][0]),()=>review(ordered[0][0]),'primary'));
    for(const [file,count] of ordered){
      const b=button(packName(file)+'　復習 '+count+'問 ›',()=>review(file),'revenge-launch');
      list.append(b);
    }
    panel.append(list);
  }
  function journal(){
    const p=getPlayer(),j=L.record(p),d=L.day();
    page('学習ノート');
    panel.append(node('p','🔥 連続 '+L.streak(j,d)+'日　最長 '+j.longest+'日　苦手克服 '+j.cleared+'問','gold'));
    const tasks=node('div','','diary');
    tasks.append(node('h3','今日のミッション'));
    for(const [name,n,goal,coins] of L.missions(j,d))tasks.append(meter(name,n,goal,'　🪙 '+coins));
    panel.append(tasks,button('ステータス　レベルとポイントの見方 ›',()=>status(journal),'status-link'));
    if(j.misses.length)panel.append(button('まちがいを復習 ・ '+j.misses.length+'問',()=>challenge(),'primary open-review'));
    recallCard(true);
    panel.append(node('p','1日20問で連続学習。3・7・30日で限定衣装を獲得！'),skills(j));
    tickets(j,false);
  }
  function tickets(j,isParent){
    const parentGate=parent();
    if(!j.tickets.length)return;
    panel.append(node('h3','おうちのごほうび券'));
    for(const t of j.tickets.slice().reverse()){
      const card=node('div','','ticket');
      card.append(node('strong','🎟 '+t.name),meter(t.subject+'の正解',t.count,t.goal),
        node('span',t.spent?'交換済み':t.done?'おうちの人に見せよう！':'挑戦中'));
      if(isParent&&t.done&&!t.spent)card.append(button('交換済みにする',()=>{
        if(parentGate.allow()&&window.confirm('「'+t.name+'」の受け渡しは済みましたか？')){t.spent=true;save();parentGate.showReport();}
      }));
      panel.append(card);
    }
  }
  function report(){
    const p=getPlayer(),j=L.record(p),d=L.day(),week=L.weekly(j,d);
    if(!parent().allow())return;
    page('保護者向け');
    const summary=node('div','','diary');
    summary.append(node('h3',p.name+' の今週の記録（月曜から）'),
      node('p',week.days+'日学習　'+week.right+' / '+week.total+'問正解　復習待ち '+j.misses.length+'問'),
      node('small','このバージョン以降の勉強モードと家族学習が対象です。'));
    const chart=node('div','','week-chart');
    const max=Math.max(20,...Array.from({length:7},(_,i)=>j.days[L.week(d)+i]?.total||0));
    for(let i=0;i<7;i++){
      const n=j.days[L.week(d)+i]?.total||0;
      const col=node('div','');
      const bar=node('i','');
      bar.style.height=(n/max*4)+'rem';
      col.append(node('span',String(n)),bar,node('small','月火水木金土日'[i]));
      chart.append(col);
    }
    summary.append(chart);
    panel.append(summary,skills(j));
    const logs=node('details','','diary');
    logs.append(node('summary','直近の学習履歴（最大60回）'));
    for(const r of j.history){
      const date=L.calendar(r.d);
      logs.append(node('p',(date.getUTCMonth()+1)+'/'+date.getUTCDate()+'　'+packName(r.file)+'　'+r.right+'/'+r.total+'問正解 ・ 復習成功 '+r.cleared+'問'));
    }
    panel.append(logs);
    tickets(j,true);
    const form=node('form','','diary');
    form.append(node('h3','おうちのごほうびを設定'),node('p','達成したら、おうちの人と一緒に交換してください。'));
    const filters=node('div','','filters');
    let subject='全教科';
    for(const s of [subject,...L.subjects]){
      const b=button(s,()=>{
        subject=s;
        for(const child of filters.children)child.setAttribute('aria-pressed',String(child===b));
      });
      b.setAttribute('aria-pressed',String(s===subject));
      filters.append(b);
    }
    const goal=node('input','');
    Object.assign(goal,{type:'number',min:'1',max:'10000',required:true,value:'100'});
    goal.setAttribute('aria-label','目標正解数');
    const reward=node('input','');
    Object.assign(reward,{placeholder:'例　好きなおやつ',maxLength:32,required:true});
    reward.setAttribute('aria-label','ごほうび');
    const submit=node('button','ごほうび券を作る','primary');
    form.append(filters,'これから ',goal,' 問正解で ',reward,submit);
    form.onsubmit=e=>{
      e.preventDefault();
      if(!parent().allow()||!reward.value.trim()||!form.checkValidity())return;
      if(!confirm(p.name+' が '+subject+' で '+goal.value+'問正解したら「'+reward.value.trim()+'」の券を発行しますか？'))return;
      j.tickets.push({subject,goal:Number(goal.value),name:reward.value.trim(),count:0});
      save();parent().showReport();
    };
    panel.append(form);
  }
  function ranking(back){
    const d=L.day();
    page('週間ランキング',back);
    panel.append(node('p','月曜日から今日までの勉強の正解数。家族学習は自分の番だけが対象です。'));
    const table=node('ol','','ranking');
    const stats=players.map(p=>({p,...L.weekly(L.record(p),d)})).sort((a,b)=>b.right-a.right);
    let place=1;
    stats.forEach(({p,right,days},i)=>{
      if(i&&right!==stats[i-1].right)place=i+1;
      const li=node('li','');
      li.append(node('span',place+'位　'+p.name),node('strong',right+'問 ・ '+days+'日'));
      table.append(li);
    });
    panel.append(table);
  }
  return {journal,room,challenge,recallCard,report,ranking,greeting,birthday,status};
};
