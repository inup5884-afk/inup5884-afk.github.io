// All figures are constructed locally. Text alternatives describe the evidence.
(() => {
  const bank=window.quizTrivia;
  const ink='#192042', mint='#59e8cb', cream='#fff2cc', gold='#ffd169';
  const NS='http://www.w3.org/2000/svg';
  function draw({alt,render}){
    const svg=document.createElementNS(NS,'svg');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',alt);
    svg.setAttribute('class','question-figure');
    svg.setAttribute('viewBox','0 0 300 112');
    function shape(type,attrs,content){
      const node=document.createElementNS(NS,type);
      for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
      if(content!=null)node.textContent=content;
      svg.append(node);
    }
    const rect=(x,y,width,height,fill,rx=0)=>shape('rect',{x,y,width,height,rx,fill});
    const line=(x1,y1,x2,y2,stroke,width=2)=>shape('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-linecap':'round'});
    const text=(x,y,size,content,fill=cream)=>shape('text',{x,y,'text-anchor':'middle','font-size':size,'font-weight':800,fill},content);
    const dot=(cx,cy,r,fill)=>shape('circle',{cx,cy,r,fill});
    rect(0,0,300,112,ink,15);
    render({rect,line,text,dot,shape});
    return svg;
  }
  window.drawQuizFigure=draw;
  function figures(genre,stem,rows){
    bank[genre].push([stem,rows.map(r=>r.q+'='+r.answer+'='+r.note).join('|'),
      {pictures:rows.map(({alt,render})=>({alt,render})),options:rows.map(r=>r.wrong)}]);
  }
  const offsets=(n,unit)=>[n>1?n-1:n+3,n+1,n+2].map(v=>v+unit);
  figures('食べ物','ピザを等分したよ',[
    [4,1],[6,2],[8,3],[10,4],[12,5],[6,1],[8,2],[10,3],[12,4],[12,3]
  ].map(([total,eaten],i)=>{
    const left=total-eaten,per=i<5?1:2,answer=Math.floor(left/per);
    return {q:per===1?'色のついた残りは何切れ？':'残ったピザを2切れずつ配ると最大何人分？',
      answer:answer+(per===1?'切れ':'人'),wrong:offsets(answer,per===1?'切れ':'人'),
      note:total+'等分から'+eaten+'切れ食べて残り'+left+'切れ。'+(per===2?'2で割ると'+answer+'人分で、余りは'+left%2+'切れ。':''),
      alt:total+'等分のピザ。空いた部分は'+eaten+'切れ。',render({dot,line,text,shape}){
        const point=(i,r)=>[84+r*Math.sin(2*Math.PI*i/total),56-r*Math.cos(2*Math.PI*i/total)];
        dot(84,56,52,'#454867');
        for(let j=0;j<total;j++){
          const path=r=>'M84 56 L'+point(j,r)+' A'+r+' '+r+' 0 0 1 '+point(j+1,r)+' Z';
          if(j>=eaten){
            shape('path',{d:path(50),fill:'#d7823e'});
            shape('path',{d:path(44),fill:gold});
            dot(...point(j+.5,32),5,'#d74736');
            dot(...point(j+.56,19),2.5,'#397952');
          }
          line(84,56,...point(j,52),ink);
        }
        text(213,39,19,total+'等分');text(215,69,16,'食べた分',mint);
        text(215,93,19,eaten+'切れ');
      }};
  }));
  figures('スポーツ','得点板をチェック',[
    [3,1],[4,5],[12,8],[15,10],[23,26],[6,2],[9,10],[17,12],[32,29],[45,39]
  ].map(([a,b],i)=>{
    const diff=Math.abs(a-b),n=diff+(i>=5?1:0);
    return {q:i<5?'いま何点差？':'負けている側が逆転するには最低あと何点？',
      answer:n+'点',wrong:offsets(n,'点'),alt:'そら '+a+'点、つき '+b+'点。',
      note:Math.max(a,b)+' − '+Math.min(a,b)+' で'+diff+'点差。'+(i>=5?'同点からもう1点で逆転！':''),
      render({rect,text}){
        for(const [x,label,v,color] of [[80,'そら',a,mint],[220,'つき',b,gold]]){
          rect(x-56,9,112,94,'#10142b',10);text(x,34,18,label,color);text(x,88,52,v);
        }
        text(150,75,32,'−');
      }};
  }));
  figures('言葉','漢字パズル',[
    '日月明あかるい','木木林はやし','女子好すき','山石岩いわ','田力男おとこ',
    '門日間あいだ','人木休やすむ','日寺時とき','白水泉いずみ','木目相あい'
  ].map(s=>{
    const [a,b,answer]=s;
    return {q:'二つの部品を合わせた漢字は？',answer,alt:a+'と'+b+'の組み合わせ',
      note:answer+'（'+s.slice(3)+'）。'+(answer==='休'?'人の形は左側で「亻」になるよ。':''),
      render({rect,text}){
        [a,b,'？'].forEach((v,i)=>{const x=47+103*i;rect(x-33,22,66,68,i===2?gold:cream,10);text(x,72,40,v,ink)});
        text(98,65,24,'＋',mint);text(202,65,24,'→',mint);
      }};
  }));
  figures('身近な科学','時計を読もう',[
    [1,10,0],[4,30,0],[7,45,0],[9,5,0],[11,55,0],[3,45,20],[6,10,35],
    [8,50,25],[11,35,40],[12,55,15]
  ].map(([hour,minute,add])=>{
    const fmt=t=>(Math.floor(t/60)%12||12)+'時'+String(t%60).padStart(2,'0')+'分';
    const t=hour*60+minute;
    return {q:add?add+'分後は何時何分？':'何時何分を指している？',answer:fmt(t+add),
      wrong:[5,55,60].map(d=>fmt(t+add+d)),note:'長い針は1目盛り1分。時計は'+fmt(t)+'。'+(add?'ここから'+add+'分進めよう。':''),
      alt:'短針は'+hour+'から次の数字に向かって'+minute+'/60の位置、長針は'+minute/5+'の数字。',
      render({dot,text,line}){
        dot(150,56,54,mint);dot(150,56,51,cream);
        function pos(v,r){return [150+r*Math.sin(v*Math.PI/30),56-r*Math.cos(v*Math.PI/30)]}
        for(let i=0;i<60;i++)line(...pos(i,48),...pos(i,i%5?47:44),ink,1);
        for(let i=1;i<=12;i++){const [x,y]=pos(i*5,38);text(x,y+4,12,i,ink)}
        line(150,56,...pos(hour*5+minute/12,22),ink,5);
        line(150,56,...pos(minute,32),'#c22b4f',3);dot(150,56,4,ink);
      }};
  }));
  figures('日本と世界','国旗を見て答えよう',[
    ['フランス','縦','青白赤','#002654 #fff #ed2939',1.5],
    ['イタリア','縦','緑白赤','#009246 #fff #ce2b37',1.5],
    ['アイルランド','縦','緑白橙','#169b62 #fff #ff883e',2],
    ['ベルギー','縦','黒黄赤','#000 #fdda24 #ef3340',15/13],
    ['ドイツ','横','黒赤金','#000 #dd0000 #ffce00',5/3],
    ['オランダ','横','赤白青','#ae1c28 #fff #21468b',1.5],
    ['オーストリア','横','赤白赤','#ed2939 #fff #ed2939',1.5],
    ['ハンガリー','横','赤白緑','#ce2939 #fff #477050',2],
    ['ブルガリア','横','白緑赤','#fff #00966e #d62612',5/3],
    ['ウクライナ','横','青黄','#0057b7 #ffdd00',1.5]
  ].map(([answer,dir,names,colors,ratio])=>{
    const vertical=dir==='縦';
    const alt=(vertical?'左から':'上から')+[...names].join('・')+'の'+dir+'じま。';
    return {q:'この国旗はどこの国？',answer,alt,note:alt+'色と順番をセットで覚えよう。',
      render({rect}){
        const w=90*ratio,h=90,n=names.length;
        rect(149-w/2,10,w+2,h+2,'#aca5d2');
        colors.split(' ').forEach((fill,i)=>rect(150-w/2+(vertical?i*w/n:0),11+(vertical?0:i*h/n),vertical?w/n:w,vertical?h:h/n,fill));
      }};
  }));
  figures('時事・ニュース','グラフを読む練習（架空の調査）',[
    [18,32,25],[20,35,14],[32,23,16],[24,30,29],[12,19,33],
    [15,34,28],[21,23,35],[31,26,19],[14,22,27],[29,15,34]
  ].map((values,i)=>{
    const [a,b,c]=values;
    const q=['最も多い月と最も少ない月の差は？','4月と5月を合わせると？','5月と6月を合わせると？','3か月の合計は？','4月と6月の差は？'][i%5];
    const [result,calc]=[[Math.max(...values)-Math.min(...values),Math.max(...values)+' − '+Math.min(...values)],
      [a+b,a+' ＋ '+b],[b+c,b+' ＋ '+c],[a+b+c,values.join(' ＋ ')],[Math.abs(a-c),Math.max(a,c)+' − '+Math.min(a,c)]][i%5];
    return {q,answer:result+'人',wrong:[result+5,result-4>0?result-4:result+3,result+10].map(n=>n+'人'),
      note:calc+' ＝ '+result+'人。',alt:values.map((n,i)=>(i+4)+'月は'+n+'人').join('、'),
      render({rect,text}){
        values.forEach((v,i)=>{
          const y=7+35*i;
          text(34,y+19,17,(i+4)+'月');rect(60,y,175,25,'#333d63',5);
          rect(60,y,5*v,25,[mint,'#92bbff',gold][i],5);text(264,y+19,17,v+'人');
        });
      }};
  }));
})();
