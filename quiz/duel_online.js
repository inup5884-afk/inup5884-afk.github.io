// Two phones, one buzzer race. The room owner's phone runs the referee for both players.
// Presses are compared by the time each phone measured from its own first letter, not by arrival.
(() => {
  const FIRST=8000,STEAL=10000,GRACE=3000,PAUSE=12000,THINK=10000;
  // Chat sends only the number of a phrase, so no free text can reach the other phone.
  const PHRASES=['よろしく！','まけないぞ','ナイス！','すごい！','ドキドキ…','くやしい！','ドンマイ！','ありがとう','たのしい！','またね！',
    '😆','😭','😱','🔥','👍','👏','🎉','❤️'];
  const EMOJI=10;
  // Anyone may play as any character in a match on two phones. Each borrowed one brings an outfit.
  const CAST={cat:1,girl:6,luna:10,iris:2,michelle:5,rio:4,celine:8,noir:7,shion:3,etoile:10,fiona:5,arca:6,
    leo:1,kyle:8,yuto:3,haru:5,ryu:7,aqua:2,gai:4,sora:10,ren:6,yulios:8};
  const readTime=text=>Math.max(1000,Math.min(6500,Array.from(text).length*92));

  // Pure state machine. send(side,message) delivers to a player; later(ms,fn) returns a cancel function.
  function referee({questions,send,later,random=Math.random}){
    let n=-1,phase='idle',marks,ready,turn,steal,out,cancel=null;
    const scores=[0,0],firsts=[0,0],steals=[0,0];
    const all=m=>{send(0,m);send(1,m)};
    const wait=(ms,fn)=>{cancel?.();cancel=ms?later(ms,fn):null};
    function ask(){
      n++;
      if(n>=questions.length){
        phase='done';
        wait(0);
        all({t:'end',scores:[...scores],firsts:[...firsts],steals:[...steals]});
        return;
      }
      const q=questions[n],read=readTime(q.prompt);
      phase='ready';marks=[null,null];ready=[false,false];steal=false;out=-1;
      all({t:'q',n,total:questions.length,prompt:q.prompt,choices:q.choices,read,limit:read+THINK,scores:[...scores]});
      wait(GRACE*2,go);
    }
    function go(){
      phase='reading';
      all({t:'go',n});
      wait(readTime(questions[n].prompt)+THINK+GRACE,settle);
    }
    function settle(){
      const [a,b]=marks.map(m=>m??Infinity);
      if(a===Infinity&&b===Infinity)return reveal(-1);
      give(a===b?(random()<.5?0:1):a<b?0:1);
      firsts[turn]++;
    }
    function give(side){
      phase='answer';
      turn=side;
      all({t:'turn',n,side,steal,out,ms:steal?null:marks[side],limit:steal?STEAL:FIRST});
      wait((steal?STEAL:FIRST)+GRACE,()=>judge(-1));
    }
    function judge(i){
      if(i===questions[n].answer){
        scores[turn]++;
        if(steal)steals[turn]++;
        return reveal(turn);
      }
      if(steal)return reveal(-1);
      steal=true;
      out=i;
      give(1-turn);
    }
    function reveal(winner){
      phase='reveal';
      ready=[false,false];
      all({t:'reveal',n,answer:questions[n].answer,winner,steal:winner>=0&&steal,scores:[...scores],note:questions[n].note||'',last:n===questions.length-1});
      wait(PAUSE,ask);
    }
    function receive(side,m){
      if(m.n!==n)return;
      if(m.t==='ready'&&phase==='ready'){
        ready[side]=true;
        if(ready[0]&&ready[1])go();
      }else if((m.t==='buzz'||m.t==='pass')&&phase==='reading'&&marks[side]===null){
        const pressed=m.t==='buzz'&&Number.isFinite(m.ms)&&m.ms>=0;
        marks[side]=pressed?m.ms:Infinity;
        if(marks[1-side]!==null)return settle();
        // The other phone may still be slightly behind: let it reach the same moment first.
        if(pressed)send(1-side,{t:'check',n,ms:m.ms});
        wait(GRACE,settle);
      }else if(m.t==='answer'&&phase==='answer'&&side===turn){
        judge(Number.isInteger(m.i)&&m.i>=0&&m.i<4&&m.i!==out?m.i:-1);
      }else if(m.t==='next'&&phase==='reveal'){
        ready[side]=true;
        if(ready[0]&&ready[1])ask();
      }
    }
    return {start:ask,receive,stop(){phase='done';wait(0)}};
  }

  // Everything from the other phone is untrusted: accept only the expected shapes, as plain text.
  const text=(v,max)=>typeof v==='string'?v.slice(0,max):'';
  const pair=v=>Array.isArray(v)&&v.length===2&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=99);
  const count=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
  function clean(m){
    if(!m||typeof m!=='object'||typeof m.t!=='string')return null;
    const n=m.n;
    switch(m.t){
      case 'hello': case 'welcome':
        return {t:m.t,v:m.v,name:text(m.name,12).trim()||'あいて',look:m.look&&typeof m.look==='object'?m.look:{},topic:text(m.topic,60)};
      case 'q':
        return count(n,98)&&count(m.total,99)&&m.total>n&&text(m.prompt,600)&&Array.isArray(m.choices)&&m.choices.length===4&&
          m.choices.every(c=>text(c,200))&&m.read>0&&m.read<=6500&&m.limit>m.read&&m.limit<=30000&&pair(m.scores)?
          {t:'q',n,total:m.total,prompt:text(m.prompt,600),choices:m.choices.map(c=>text(c,200)),read:m.read,limit:m.limit,scores:[...m.scores]}:null;
      case 'go': case 'ready': case 'pass': case 'next':
        return count(n,98)?{t:m.t,n}:null;
      case 'check': case 'buzz':
        return count(n,98)&&Number.isFinite(m.ms)&&m.ms>=0?{t:m.t,n,ms:m.ms}:null;
      case 'answer':
        return count(n,98)&&Number.isInteger(m.i)?{t:'answer',n,i:m.i}:null;
      case 'turn':
        return count(n,98)&&count(m.side,1)&&m.limit>0&&m.limit<=30000?
          {t:'turn',n,side:m.side,steal:!!m.steal,out:Number.isInteger(m.out)?m.out:-1,ms:Number.isFinite(m.ms)?m.ms:null,limit:m.limit}:null;
      case 'reveal':
        return count(n,98)&&count(m.answer,3)&&pair(m.scores)?
          {t:'reveal',n,answer:m.answer,winner:count(m.winner,1)?m.winner:-1,steal:!!m.steal,scores:[...m.scores],note:text(m.note,600),last:!!m.last}:null;
      case 'end':
        return pair(m.scores)&&pair(m.firsts)&&pair(m.steals)?{t:'end',scores:[...m.scores],firsts:[...m.firsts],steals:[...m.steals]}:null;
      case 'say':
        return count(m.i,PHRASES.length-1)?{t:'say',i:m.i}:null;
      case 'again': case 'ping': case 'bye': case 'full':
        return {t:m.t};
    }
    return null;
  }

  function roomCode(){
    const box=new Uint32Array(1);
    crypto.getRandomValues(box);
    return String(box[0]%1000000).padStart(6,'0');
  }

  // Two tabs of one browser, for development on a local server only.
  function localLink({code,host,open,message,fail,waiting}){
    const channel=new BroadcastChannel('hidamari-quiz-'+code);
    let live=false,shut=false;
    channel.onmessage=({data})=>{
      if(shut||data.host===host)return;
      if(data.join&&host&&!live){live=true;channel.postMessage({host,accept:true});open()}
      else if(data.accept&&!host&&!live){live=true;open()}
      else if(data.body&&live)message(data.body);
    };
    if(host)queueMicrotask(()=>waiting?.());
    else{
      channel.postMessage({host,join:true});
      setTimeout(()=>{if(!live&&!shut)fail('missing')},1500);
    }
    return {send:body=>{if(live&&!shut)channel.postMessage({host,body})},close(){shut=true;channel.close()}};
  }

  let library;
  function loadPeer(){
    return library??=new Promise((resolve,reject)=>{
      if(window.Peer)return resolve(window.Peer);
      const script=document.createElement('script');
      script.src='peerjs.min.js';
      script.onload=()=>window.Peer?resolve(window.Peer):reject(Error('Peer unavailable'));
      script.onerror=()=>reject(Error('Peer unavailable'));
      document.head.append(script);
    }).catch(error=>{library=null;throw error});
  }
  // The public PeerJS service introduces the phones by room code; the match itself is encrypted between them.
  // Sending an invitation means leaving this page for a while, so a room comes back under the same
  // number, and a guest keeps knocking for a minute instead of giving up at once.
  function peerLink({code,host,open,message,fail,waiting,pace=1000}){
    const room='hidamari-quiz-'+code;
    let peer,conn=null,shut=false,ready=false,live=false,away=0,redial,limit,knock,until=0,seen=true;
    const lose=reason=>{if(!shut)fail(reason)};
    function attach(c){
      const old=conn;
      conn=c;
      old?.close();
      c.on('open',()=>{
        if(shut||c!==conn||live)return;
        live=true;
        clearTimeout(knock);
        clearTimeout(limit);
        open();
      });
      c.on('data',data=>{if(!shut&&c===conn)message(data)});
      const gone=()=>{
        if(shut||c!==conn)return;
        if(live)return lose('lost');
        conn=null;
        if(!host)again(true);
      };
      c.on('close',gone);
      c.on('error',gone);
    }
    function dial(){
      if(shut||live||peer.disconnected)return;
      attach(peer.connect(room,{reliable:true,serialization:'json'}));
      clearTimeout(knock);
      knock=setTimeout(()=>again(true),12*pace);
    }
    // seen: the room answered, so the phones know each other but cannot connect.
    function again(found){
      if(shut||live)return;
      seen=found;
      clearTimeout(knock);
      if(Date.now()>until)return lose(seen?'blocked':'missing');
      waiting?.(seen?'slow':'absent');
      knock=setTimeout(dial,3*pace);
    }
    function recover(){
      clearTimeout(redial);
      if(shut||live||!peer?.disconnected||peer.destroyed)return;
      peer.reconnect();
    }
    function visible(){
      if(document.hidden){away=Date.now();return}
      // A socket that slept with the phone can look open although the service dropped it.
      if(ready&&!live&&!conn&&away&&Date.now()-away>5*pace&&!peer.disconnected)peer.disconnect();
      recover();
    }
    loadPeer().then(Peer=>{
      if(shut)return;
      // The relays in PeerJS's defaults no longer resolve, so phones can only connect directly.
      const options={config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}};
      peer=host?new Peer(room,options):new Peer(options);
      limit=setTimeout(()=>lose('offline'),20*pace);
      document.addEventListener('visibilitychange',visible);
      peer.on('open',()=>{
        if(shut)return;
        clearTimeout(limit);
        if(!ready)until=Date.now()+60*pace;
        ready=true;
        if(host)waiting?.('open');
        else if(!live)dial();
      });
      peer.on('connection',c=>{
        if(!host)return c.close();
        if(!live||c.peer===conn?.peer&&!conn.open)return attach(c);
        c.on('open',()=>{c.send({t:'full'});setTimeout(()=>c.close(),500)});
      });
      peer.on('disconnected',()=>{
        if(shut||live||!ready)return;
        waiting?.('again');
        clearTimeout(redial);
        redial=setTimeout(recover,2*pace);
      });
      peer.on('error',e=>{
        if(shut||live)return;
        if(e.type==='peer-unavailable'){if(!host){conn=null;again(false)}}
        else if(ready)return;
        else lose(e.type==='unavailable-id'?'taken':'offline');
      });
    }).catch(()=>lose('offline'));
    return {send:body=>{if(!shut&&conn?.open)conn.send(body)},close(){
      shut=true;
      for(const id of [limit,knock,redial])clearTimeout(id);
      document.removeEventListener('visibilitychange',visible);
      setTimeout(()=>peer?.destroy(),300);
    }};
  }
  // Keep the screen on, because a phone that falls asleep drops the connection.
  function stayAwake(){
    let lock=null,over=false;
    const ask=async()=>{
      if(over||document.hidden)return;
      try{lock=await navigator.wakeLock?.request('screen');if(over)lock?.release()}catch{}
    };
    document.addEventListener('visibilitychange',ask);
    void ask();
    return ()=>{over=true;document.removeEventListener('visibilitychange',ask);lock?.release().catch(()=>{})};
  }
  const local=()=>['127.0.0.1','localhost'].includes(location.hostname)&&new URLSearchParams(location.search).get('online')==='local';
  window.quizOnline={referee,clean,phrases:PHRASES,emoji:EMOJI,cast:CAST,readTime,roomCode,peerLink,stayAwake,connect:o=>local()?localLink(o):peerLink(o)};
})();

window.createOnlineMatch=({panel,page,node,button,find,player,save,catalog,deal})=>{
  const O=window.quizOnline;
  const VERSION=1,ROUND=10;
  const root=document.querySelector('.duel');
  const $=id=>document.getElementById(id);
  const reasons={
    missing:'部屋が見つかりません。番号と、相手が部屋を開いたままかを確かめてね。',
    taken:'同じ番号の部屋がありました。もう一度作ってね。',
    blocked:'相手のスマホにつながりませんでした。携帯回線や学校のWi-Fiではつながらないことがあります。2人とも家のWi-Fiでためしてね。',
    offline:'通信できませんでした。インターネットにつながっているか確かめてね。',
    lost:'相手との接続が切れました。',
    full:'この部屋はもう対戦中です。',
    version:'2台のクイズの版が違います。両方とも再読み込みしてね。'
  };
  let link=null,side=0,rival=null,judge=null,game=null,topic='ミックス',back=null,beat=null,heard=0,heardChat=0,faces=false,again=[false,false],sleep=null;
  const guest=()=>{const id=player().journey.onlineCast;return typeof id==='string'&&Object.hasOwn(O.cast,id)?id:''};
  const mine=()=>{
    const eq=player().eq,id=guest();
    if(id)return {キャラ:id,衣装:'wear'+O.cast[id],小物:'',服の色:''};
    return {キャラ:eq.キャラ,衣装:eq.衣装,小物:eq.小物||'',服の色:eq.服の色||''};
  };
  const own=(look,kind)=>{const item=typeof look[kind]==='string'&&find(look[kind]);return item&&item.kind===kind?item.id:''};
  function picture(look,pose){
    return window.quizPortrait(own(look,'キャラ')||'cat',Number((own(look,'衣装')||'wear0').slice(4)),own(look,'小物'),pose,false,own(look,'服の色')||undefined);
  }
  function close(){
    clearInterval(beat);
    clearInterval(game?.timer);
    judge?.stop();
    sleep?.();
    sleep=null;
    if(link){link.send({t:'bye'});link.close()}
    link=judge=game=rival=beat=null;
    again=[false,false];
    delete root.dataset.online;
  }
  // Leaving a running match ends it for both players, so ask first.
  function leave(){
    if(game&&!game.over&&!window.confirm('対戦をやめますか？ 相手の画面も終わります。'))return;
    close();
    menu();
  }
  function screen(title,goBack){
    page(title,goBack);
    root.dataset.online='lobby';
  }
  function fail(reason){
    if(!link)return;
    const over=game?.over;
    close();
    if(over&&reason==='lost'){
      panel.querySelector('.online-chat')?.remove();
      panel.querySelector('.online-again')?.replaceWith(node('p','相手が部屋を出ました。','gold'));
      $('hub-back').onclick=()=>menu();
      return;
    }
    menu(reasons[reason]||reasons.lost);
  }
  function connect(code,host,waiting){
    side=host?0:1;
    sleep?.();
    sleep=O.stayAwake();
    link=O.connect({code,host,waiting,fail,message:hear,open(){
      heard=Date.now();
      beat=setInterval(()=>{
        link.send({t:'ping'});
        if(Date.now()-heard>12000)fail('lost');
      },2500);
      if(!host)link.send({t:'hello',v:VERSION,name:player().name,look:mine()});
    }});
  }
  function hear(raw){
    if(!link)return;
    const m=O.clean(raw);
    if(!m)return;
    heard=Date.now();
    if(m.t==='bye')return fail('lost');
    if(m.t==='full')return fail('full');
    if(m.t==='hello'&&side===0&&!rival){
      if(m.v!==VERSION){link.send({t:'welcome',v:VERSION,name:player().name});return fail('version')}
      rival=m;
      link.send({t:'welcome',v:VERSION,name:player().name,look:mine(),topic:label()});
      return versus();
    }
    if(m.t==='welcome'&&side===1&&!rival){
      if(m.v!==VERSION)return fail('version');
      rival=m;
      return versus();
    }
    if(!rival)return;
    if(m.t==='again')return rematch(1-side);
    if(m.t==='say')return listen(m.i);
    if(side===0)judge?.receive(1,m);
    else show(m);
  }
  // Both phones play through the same messages; the owner's copy never leaves the phone.
  const tell=m=>side===0?judge?.receive(0,m):link?.send(m);
  const label=()=>catalog().find(row=>row.file===topic)?.title||'雑学 ・ '+topic;

  function menu(problem=''){
    close();
    screen('スマホで早押し対戦',back);
    if(problem)panel.append(node('p',problem,'online-problem'));
    panel.append(node('p','それぞれのスマホを使って、ふたりで早押し！ はなれていても対戦できます。'));
    const row=node('div','','tiles online-doors');
    const make=button('',create,'online-door');
    make.append(node('span','🏠'),node('strong','部屋を作る'),node('small','番号を相手に伝える'));
    const enter=button('',()=>join(),'online-door');
    enter.append(node('span','🔑'),node('strong','部屋に入る'),node('small','番号を教えてもらう'));
    row.append(make,enter);
    const rules=node('ol','','buzz-rules');
    for(const line of ['全'+ROUND+'問。わかったら早押し！ 8秒以内に4択で答えよう。','正解で1点。まちがえると、相手に答えるチャンス！',
      '押した速さは、それぞれのスマホに問題が出てからの時間で比べます。'])rules.append(node('li',line));
    const record=player().journey.online;
    panel.append(castCard(()=>menu()),row,rules);
    if(record)panel.append(node('p',record.games+'戦 '+record.wins+'勝 '+record.draws+'分け','gold'));
    panel.append(node('small','相手にはニックネームとキャラの見た目が表示されます。知らない人に番号を教えないでね。'));
  }
  // Borrowing changes only the look in these matches, never the player's own characters or outfits.
  function castCard(goBack){
    const card=button('',()=>casting(goBack),'online-cast');
    const words=node('span','');
    words.append(node('small','対戦で使うキャラ'),node('strong',find(mine().キャラ).name),node('small','全'+Object.keys(O.cast).length+'人から選ぶ　›'));
    card.append(picture(mine(),'ready'),words);
    return card;
  }
  function casting(goBack){
    screen('対戦キャラを選ぼう',goBack);
    panel.append(node('p','買っていないキャラも、対戦のあいだは無料で使えます。'));
    const grid=node('div','','cast-grid');
    const eq=player().eq,now=guest();
    const add=(id,look,name,tag)=>{
      const b=button('',()=>{
        if(id)player().journey.onlineCast=id;
        else delete player().journey.onlineCast;
        save();
        window.duelAudio?.play('selected');
        goBack();
      },'cast-pick');
      b.setAttribute('aria-pressed',String(id===now));
      b.append(picture(look,'ready'),node('strong',name));
      if(tag)b.append(node('small',tag));
      grid.append(b);
    };
    add('',{キャラ:eq.キャラ,衣装:eq.衣装,小物:eq.小物||'',服の色:eq.服の色||''},find(eq.キャラ).name,'いつもの姿');
    for(const [id,wear] of Object.entries(O.cast))add(id,{キャラ:id,衣装:'wear'+wear},find(id).name);
    panel.append(grid);
  }
  function create(){
    screen('部屋を作る',()=>menu());
    const select=node('select','','online-topic');
    select.setAttribute('aria-label','出題する問題');
    const group=(name,rows)=>{
      const g=document.createElement('optgroup');
      g.label=name;
      for(const [value,title] of rows){
        const option=node('option',title);
        option.value=value;
        g.append(option);
      }
      select.append(g);
    };
    group('雑学',['ミックス',...Object.keys(window.quizTrivia)].map(x=>[x,x]));
    for(const subject of new Set(catalog().map(row=>row.subject)))
      group(subject,catalog().filter(row=>row.subject===subject).map(row=>[row.file,row.title]));
    select.value=topic;
    if(!select.value)select.value=topic='ミックス';
    select.onchange=()=>{topic=select.value};
    const field=node('label','','online-field');
    field.append(node('strong','どの問題で対戦する？'),select);
    panel.append(field,button('部屋を開く',()=>{window.duelAudio?.unlock();lobby()},'primary online-main'));
  }
  function lobby(){
    const code=O.roomCode();
    screen('相手を待っています',leave);
    const card=node('div','','online-room');
    const digits=node('strong',code.slice(0,3)+' '+code.slice(3),'online-code');
    digits.setAttribute('aria-label','部屋番号 '+[...code].join(' '));
    const state=node('p','部屋を準備しています…','gold');
    state.setAttribute('role','status');
    card.append(node('small','部屋番号'),digits,state);
    const invite=button('招待リンクを送る',async()=>{
      const url=new URL(location.href);
      url.hash='join='+code;
      try{
        if(navigator.share)await navigator.share({title:'クイズ対決',text:'早押しクイズで勝負！ 部屋番号 '+code,url:url.href});
        else{await navigator.clipboard.writeText(url.href);state.textContent='招待リンクをコピーしました。'}
      }catch(error){if(error.name!=='AbortError')state.textContent='送れませんでした。番号を伝えてね。'}
    },'online-main');
    panel.append(card,invite,node('p','相手のスマホで「スマホで早押し対戦」→「部屋に入る」を開いて、番号を入れてもらおう。'),
      node('small','出題　'+label()+'　／　招待を送ったら、この画面に戻ってきてね。'));
    connect(code,true,stage=>{state.textContent=stage==='again'?'部屋をつなぎ直しています…':'相手が入るのを待っています…'});
  }
  function join(code=''){
    screen('部屋に入る',()=>menu());
    const form=node('form','','online-join');
    const input=node('input','');
    input.inputMode='numeric';
    input.autocomplete='off';
    input.maxLength=7;
    input.placeholder='123 456';
    input.value=code;
    input.setAttribute('aria-label','6けたの部屋番号');
    const go=node('button','入る','primary online-main');
    const state=node('p','','gold');
    state.setAttribute('role','status');
    form.append(node('strong','6けたの部屋番号'),input,go,state);
    form.onsubmit=e=>{
      e.preventDefault();
      if(link)return;
      const value=input.value.normalize('NFKC').replace(/\D/g,'');
      if(value.length!==6){state.textContent='数字を6けた入れてね。';return}
      window.duelAudio?.unlock();
      go.disabled=true;
      state.textContent='つないでいます…';
      $('hub-back').onclick=leave;
      connect(value,false,stage=>{state.textContent=stage==='absent'?'まだ部屋が見つかりません。番号を確かめてね。相手がクイズの画面に戻ると、つながります…':
        stage==='slow'?'つながりにくいようです。もう一度ためしています…':'つないでいます…'});
    };
    const card=castCard(()=>join(input.value));
    form.addEventListener('submit',()=>{card.hidden=!!link});
    panel.append(form,card);
    if(!code)input.focus();
  }
  function versus(){
    window.duelAudio?.play('buzz');
    screen('対戦相手が見つかった！',leave);
    const faces=node('div','','online-versus');
    faces.append(face(mine(),player().name,'あなた'),node('i','VS'),face(rival.look,rival.name,'相手'));
    panel.append(faces,node('p',(side===0?label():rival.topic)+'　全'+ROUND+'問','gold'));
    if(side===0){
      const go=button('対戦スタート',()=>{go.disabled=true;void deals()},'primary online-main');
      panel.append(go);
    }else panel.append(node('p','相手がスタートを押すと始まります。'));
    panel.append(chat([0,1,4,8]));
  }
  // Ready-made phrases below the game: the latest one from each player, then the buttons.
  function chat(picks){
    const box=node('section','','online-chat'),lane=node('div','','chat-lane'),
      words=node('div','','chat-keys chat-words'),marks=node('div','','chat-keys chat-emoji');
    box.setAttribute('aria-label','定型文チャット');
    marks.setAttribute('aria-label','絵文字');
    marks.setAttribute('role','group');
    // Short phones show one set at a time; taller ones show both and hide this switch.
    const swap=button('',()=>{faces=!faces;turn()},'chat-swap');
    const turn=()=>{box.dataset.set=faces?'emoji':'words';swap.textContent=faces?'文字にする':'絵文字にする'};
    turn();
    const mine=node('span','','chat-me'),foe=node('span','','chat-foe');
    for(const spot of [mine,foe])spot.setAttribute('aria-live','polite');
    lane.append(mine,swap,foe);
    const keys=[...picks,...O.phrases.keys()].filter((i,at)=>at<picks.length||i>=O.emoji).map(i=>button(O.phrases[i],()=>{
      if(!link||!rival)return;
      link.send({t:'say',i});
      bubble('.chat-me',i);
      for(const b of keys)b.disabled=true;
      setTimeout(()=>{for(const b of keys)b.disabled=false},1200);
    }));
    words.append(...keys.slice(0,picks.length));
    marks.append(...keys.slice(picks.length));
    box.append(lane,words,marks);
    return box;
  }
  function bubble(who,i){
    const spot=panel.querySelector(who);
    if(!spot)return;
    const words=node('b',O.phrases[i],i>=O.emoji?'chat-face':'');
    spot.replaceChildren(words);
    setTimeout(()=>words.remove(),5000);
  }
  function listen(i){
    // A faulty or altered phone cannot flood the screen.
    if(Date.now()-heardChat<700)return;
    heardChat=Date.now();
    bubble('.chat-foe',i);
  }
  function face(look,name,tag){
    const f=node('figure','','online-face');
    f.append(picture(look,'ready'),node('figcaption',name));
    f.setAttribute('aria-label',tag+' '+name);
    return f;
  }
  async function deals(){
    const current=link;
    try{
      const questions=await deal(topic,ROUND);
      if(link!==current)return;
      if(questions.length<ROUND)throw Error('問題が足りません');
      judge?.stop();
      judge=O.referee({questions,
        send:(to,m)=>to===0?queueMicrotask(()=>{if(link===current)show(m)}):current.send(m),
        later:(ms,fn)=>{const id=setTimeout(fn,ms);return ()=>clearTimeout(id)}});
      judge.start();
    }catch(error){
      console.error(error);
      if(link!==current)return;
      close();
      menu('問題を読み込めませんでした。もう一度ためしてね。');
    }
  }

  function board(){
    page('早押し対戦',leave);
    root.dataset.online='match';
    const el={me:node('b','0'),foe:node('b','0'),count:node('i',''),note:node('p','','online-note'),clock:node('progress',''),
      question:node('h2','','card question online-question'),choices:node('div','','choices'),
      press:button('⚡ 早押し！',()=>press(),'online-buzz'),answer:node('div','','feedback card'),next:button('次の問題へ',()=>{
        el.next.disabled=true;
        el.next.textContent='相手を待っています…';
        tell({t:'next',n:game.n});
      },'primary online-main'),faces:node('div','','online-faces')};
    el.note.setAttribute('role','status');
    el.clock.max=1;
    el.clock.setAttribute('aria-label','残り時間');
    el.answer.setAttribute('aria-live','polite');
    const left=node('div','','online-player'),right=node('div','','online-player');
    left.append(node('span',player().name),el.me);
    right.append(el.foe,node('span',rival.name));
    el.left=node('div','','online-portrait');
    el.right=node('div','','online-portrait');
    el.faces.append(el.left,left,el.count,right,el.right);
    panel.append(el.faces,el.note,el.clock,el.question,el.choices,el.answer,el.press,el.next,chat([0,1,2,3,4,5,6,7]));
    game={el,log:[],n:-1,phase:'',timer:setInterval(tick,40),over:false};
  }
  function pose(me,foe){
    game.el.left.replaceChildren(picture(mine(),me));
    game.el.right.replaceChildren(picture(rival.look,foe));
  }
  function points(scores){
    game.el.me.textContent=scores[side];
    game.el.foe.textContent=scores[1-side];
  }
  // Keep the unread letters in the layout so the card does not grow while it is being read.
  function draw(fraction){
    const visible=Math.min(game.length,Math.max(1,Math.floor(fraction*game.length)));
    if(visible===game.visible)return;
    game.visible=visible;
    let left=visible;
    for(const part of game.parts){
      const k=Math.max(0,Math.min(left,part.chars.length));
      part.shown.textContent=part.chars.slice(0,k).join('');
      part.tail.textContent=part.chars.slice(k).join('');
      left-=part.chars.length;
    }
  }
  function prompt(value){
    const target=game.el.question;
    target.replaceChildren();
    game.parts=value.split(/【([^】]+)】/).map((words,i)=>{
      const box=node(i%2?'mark':'span',''),shown=node('span',''),tail=node('span','','buzz-tail');
      tail.setAttribute('aria-hidden','true');
      box.append(shown,tail);
      target.append(box);
      return {shown,tail,chars:Array.from(words)};
    });
    game.length=game.parts.reduce((sum,p)=>sum+p.chars.length,0);
    game.visible=-1;
  }
  function phase(name){
    const {el}=game;
    game.phase=root.dataset.onlinePhase=name;
    el.press.hidden=!['ready','reading','sent'].includes(name);
    el.press.disabled=name!=='reading';
    el.clock.hidden=!['reading','mine','theirs'].includes(name);
    el.question.hidden=name==='ready';
    el.choices.hidden=!['mine','theirs','reveal'].includes(name);
    el.answer.hidden=el.next.hidden=name!=='reveal';
  }
  function show(m){
    if(!link)return;
    if(m.t==='q'){
      if(!game||game.over||!panel.contains(game.el.faces)){clearInterval(game?.timer);board()}
      const {el}=game;
      Object.assign(game,{asked:m,n:m.n,read:m.read,limit:m.limit,check:null,picked:-1});
      again=[false,false];
      el.count.textContent=(m.n+1)+'/'+m.total;
      points(m.scores);
      prompt(m.prompt);
      el.choices.replaceChildren(...m.choices.map((choice,i)=>{
        const b=button('',()=>choose(i),'choice');
        b.append(node('span','ABCD'[i],'letter'),node('span',choice));
        return b;
      }));
      pose('ready','ready');
      phase('ready');
      el.press.textContent='第'+(m.n+1)+'問';
      el.note.textContent=m.n===m.total-1?'最後の問題！':'よーい…';
      root.scrollIntoView?.();
      const {n}=m;
      setTimeout(()=>{if(game?.n===n&&game.phase==='ready')tell({t:'ready',n})},900);
      return;
    }
    if(!game||(m.t!=='end'&&m.n!==game.n))return;
    const {el}=game;
    if(m.t==='go'){
      game.start=performance.now();
      phase('reading');
      el.press.textContent='⚡ 早押し！';
      el.note.textContent='わかったら押そう！';
      draw(0);
      el.press.focus({preventScroll:true});
    }else if(m.t==='check')game.check=m.ms;
    else if(m.t==='turn'){
      const me=m.side===side;
      game.start=performance.now();
      game.span=m.limit;
      phase(me?'mine':'theirs');
      draw(m.steal?1:(m.ms||0)/game.read);
      [...el.choices.children].forEach((b,i)=>{b.disabled=!me||i===m.out;b.classList.toggle('removed',i===m.out)});
      const time=m.ms!=null?'（'+(m.ms/1000).toFixed(2)+'秒）':'';
      el.note.textContent=me?(m.steal?'チャンス！　全文を見て答えよう':'先押し成功！'+time+'　答えをタップ'):
        m.steal?rival.name+'が答えています…':rival.name+'が先押し！'+time;
      window.duelAudio?.play(me?'buzz':'rival-buzz');
    }else if(m.t==='reveal'){
      const won=m.winner===side,lost=m.winner===1-side;
      game.log.push({prompt:game.asked.prompt,answer:game.asked.choices[m.answer],picked:game.asked.choices[game.picked],note:m.note,won,lost});
      phase('reveal');
      draw(1);
      points(m.scores);
      [...el.choices.children].forEach((b,i)=>{
        b.disabled=true;
        if(i===m.answer)b.dataset.state='correct';
        else if(i===game.picked)b.dataset.state='incorrect';
      });
      pose(won?'correct':lost?'incorrect':'ready',lost?'correct':won?'incorrect':'ready');
      el.note.textContent=won?(m.steal?'横取り成功！　あなたに1点':'正解！　あなたに1点'):lost?rival.name+'に1点':'今回は両者とも得点なし';
      el.answer.replaceChildren(node('strong','正解は「'+el.choices.children[m.answer].lastChild.textContent+'」'));
      if(m.note)el.answer.append(node('p',m.note));
      el.next.disabled=false;
      el.next.textContent=m.last?'結果を見る':'次の問題へ';
      window.duelAudio?.play(won?'correct':'incorrect');
      el.next.focus({preventScroll:true});
    }else if(m.t==='end')finish(m);
  }
  function tick(){
    if(!game)return;
    const t=performance.now()-game.start,{el}=game;
    if(game.phase==='reading'){
      if(t>=game.limit||(game.check!=null&&t>=game.check)){
        phase('sent');
        el.note.textContent='判定中…';
        tell({t:'pass',n:game.n});
        return;
      }
      draw(t/game.read);
      el.clock.value=1-t/game.limit;
    }else if(game.phase==='mine'||game.phase==='theirs'){
      el.clock.value=Math.max(0,1-t/game.span);
      if(game.phase==='mine'&&t>=game.span)choose(-1);
    }
  }
  function press(){
    if(game?.phase!=='reading')return;
    const ms=Math.round(performance.now()-game.start);
    phase('sent');
    game.el.note.textContent='判定中…';
    tell({t:'buzz',n:game.n,ms});
  }
  function choose(i){
    if(game?.phase!=='mine')return;
    game.picked=i;
    game.phase='wait';
    for(const b of game.el.choices.children)b.disabled=true;
    if(i>=0)window.duelAudio?.play('selected');
    tell({t:'answer',n:game.n,i});
  }
  function finish(m){
    clearInterval(game.timer);
    game.over=true;
    const me=m.scores[side],foe=m.scores[1-side],result=me>foe?'win':me<foe?'loss':'draw';
    const record=player().journey.online??={games:0,wins:0,draws:0};
    record.games++;
    if(result==='win')record.wins++;
    if(result==='draw')record.draws++;
    save();
    page('対戦の結果',leave);
    root.dataset.online='result';
    const faces=node('div','','online-versus');
    const left=face(mine(),player().name,'あなた'),right=face(rival.look,rival.name,'相手');
    left.firstChild.replaceWith(picture(mine(),result==='loss'?'incorrect':'result'));
    right.firstChild.replaceWith(picture(rival.look,result==='win'?'incorrect':'result'));
    faces.append(left,node('i',me+' - '+foe),right);
    const banner=node('div','','buzz-result');
    banner.dataset.outcome=result;
    banner.append(node('strong',result==='win'?'勝利！':result==='loss'?'あと少し！':'引き分け！'));
    const stats=node('div','','race-stats');
    for(const [name,value] of [['先押し',m.firsts[side]+'回'],['横取り',m.steals[side]+'回'],['通算',record.wins+'勝']]){
      const cell=node('div','');
      cell.append(node('small',name),node('b',value));
      stats.append(cell);
    }
    banner.append(stats);
    const once=button('もう一回！',()=>{
      once.disabled=true;
      once.textContent='相手を待っています…';
      link?.send({t:'again'});
      rematch(side);
    },'primary online-main online-again');
    panel.append(faces,banner,once,button('部屋を出る',leave,'online-main'),chat([2,3,5,6,7,8,9,1]),lookBack(game.log));
    window.duelAudio?.play(result==='loss'?'incorrect':'result');
  }
  function lookBack(log){
    const box=node('details','','online-review');
    const list=node('ol','');
    for(const q of log){
      const row=node('li','');
      row.dataset.point=q.won?'me':q.lost?'foe':'none';
      row.append(node('p',q.prompt.replace(/[【】]/g,'')),node('strong','正解　'+q.answer),
        node('small',(q.won?'あなたに1点':q.lost?rival.name+'に1点':'両者得点なし')+(q.picked&&q.picked!==q.answer?'　あなたの答え：'+q.picked:'')));
      if(q.note)row.append(node('small',q.note));
      list.append(row);
    }
    box.append(node('summary','全'+log.length+'問をふりかえる'),list);
    return box;
  }
  function rematch(who){
    if(!game?.over)return;
    again[who]=true;
    if(again[0]&&again[1]){
      again=[false,false];
      if(side===0)void deals();
    }else if(who!==side){
      const once=panel.querySelector('.online-again');
      if(once)once.textContent=rival.name+'がもう一回を希望！';
    }
  }
  document.addEventListener('keydown',event=>{
    if(event.code!=='Space'||event.repeat||game?.phase!=='reading'||event.target.closest?.('a,#hub-back,#sound'))return;
    event.preventDefault();
    press();
  });
  window.addEventListener('pagehide',()=>{if(link)close()});
  return {
    open(goBack,code){
      back=()=>{close();goBack()};
      if(code)join(code);else menu();
    },
    entry(goBack){
      const b=button('',()=>this.open(goBack),'buzz-entry online-entry');
      b.append(node('strong','スマホで早押し対戦'),node('small','2台で勝負　›'));
      return b;
    },
    active:()=>!!link
  };
};
