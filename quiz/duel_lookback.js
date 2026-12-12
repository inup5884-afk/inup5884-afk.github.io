// Reconstruct the score from the original answers, even after a reload or a drill.
window.quizLookback=(()=>{
  function timeline(answers){
    const race=!!answers[0]?.race;
    let mine=0,theirs=0,right=0,run=0,longest=0,leader=0,focus=-1,turn='';
    const rows=answers.map((a,i)=>{
      if(a.correct){right++;run++;longest=Math.max(longest,run);}
      else run=0;
      if(!race&&!a.correct&&focus<0)focus=i;
      const before=mine-theirs;
      if(a.race?.point==='player')mine++;
      if(a.race?.point==='npc')theirs++;
      const diff=mine-theirs;
      let event='';
      // A scoreless question at a tie does not change the turning point.
      if(diff!==before&&(!diff||!before)){
        focus=i;
        if(!diff)event='同点の一問';
        else{
          const sign=Math.sign(diff);
          event=!leader?'先制点':leader!==sign?'逆転の一問':'勝ち越しの一問';
          leader=sign;
        }
        turn=event;
      }
      return {mine,theirs,diff,right,run};
    });
    if(focus<0){focus=answers.length-1;turn='最終問題';}
    return {race,rows,focus,turn,longest};
  }

  function create({retry}){
    const $=id=>document.getElementById(id);
    const dialog=$('lookback'),range=$('look-range'),svg=dialog.querySelector('svg');
    const button=document.createElement('button');
    button.className='open-lookback';
    button.setAttribute('aria-haspopup','dialog');
    const label=document.createElement('span'),link=document.createElement('b');
    button.append(label,link);
    let items,opponent,stats,selected,markers,needle,misses;
    const x=i=>12+296*i/(items.length-1);
    function draw(){
      const {race,rows}=stats;
      const scale=29/Math.max(1,...rows.map(row=>Math.abs(row.diff)));
      const y=i=>race?40-rows[i].diff*scale:items[i].correct?23:56;
      svg.replaceChildren();
      function shape(name,attrs,text){
        const el=document.createElementNS('http://www.w3.org/2000/svg',name);
        for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
        if(text)el.textContent=text;
        svg.append(el);
        return el;
      }
      for(const n of [1,5,10,15,20]){
        const at=x(n-1);
        shape('path',{d:'M'+at+' 7V74',stroke:'#ffffff1c'});
        shape('text',{x:at,y:88,fill:'#c9c2e1','font-size':11,'text-anchor':'middle'},String(n));
      }
      if(race){
        shape('path',{d:'M4 40H316',stroke:'#c4bada99','stroke-dasharray':'3 4'});
        const points=rows.map((_,i)=>x(i)+','+y(i)).join(' ');
        shape('polygon',{points:'12,40 '+points+' 308,40',fill:'#a28aff25'});
        shape('polyline',{points,stroke:'#e2d6ff','stroke-width':2,fill:'none','stroke-linejoin':'round'});
      }
      needle=shape('path',{d:'M0 5V75',stroke:'#ffe492','stroke-width':1.5});
      markers=rows.map((row,i)=>{
        const side=race?row.diff:items[i].correct?1:-1;
        const fill=side===0?'#bbaad7':side>0?'#78f5dc':'#ff9dbe';
        if(!race)shape('path',{d:'M'+x(i)+' 40V'+y(i),stroke:fill,'stroke-width':5,opacity:.38});
        return shape('circle',{cx:x(i),cy:y(i),r:3.7,fill,stroke:'#15132e','stroke-width':1.4});
      });
    }
    const rowFor=i=>$('review-list').children[i];
    function show(i){
      if(i<0||i>=items.length)return;
      selected=i;
      range.value=i+1;
      const {race,rows}=stats;
      const row=rows[i],answer=items[i];
      const fixed=!answer.correct&&!misses.includes(i);
      const title='第'+(i+1)+'問　'+(fixed?'✓ 解き直し正解':answer.correct?'○ 正解':'× まちがい');
      $('look-number').textContent=title;
      $('look-number').dataset.right=String(answer.correct||fixed);
      const status=$('look-event');
      const line=$('look-score');
      if(race){
        const r=answer.race,side=r.point==='player'?'あなた':opponent;
        const who=r.first?'あなた':opponent;
        const steal=r.point!=='none'&&(r.point==='player')!==r.first;
        status.textContent=r.point==='none'?'両者とも得点なし':side+'が'+(steal?'横取り':'先押し')+'で1点';
        const gap=!row.diff?'同点':Math.abs(row.diff)+(row.diff>0?'点リード':'点差で追う');
        line.textContent='あなた '+row.mine+' − '+row.theirs+' '+opponent+'　'+gap;
        line.dataset.lead=Math.sign(row.diff);
        range.setAttribute('aria-valuetext',title+'、'+line.textContent+'、'+who+'が先攻');
      }else{
        status.textContent=row.run>=2?row.run+'問連続で正解！':'ここまで '+row.right+' / '+(i+1)+' 問正解';
        line.textContent='上は正解　下はまちがい';
        delete line.dataset.lead;
        range.setAttribute('aria-valuetext',title);
      }
      markers.forEach((mark,j)=>{
        mark.setAttribute('r',i===j?6:3.7);
        mark.setAttribute('stroke',i===j?'#ffe799':'#15132e');
        mark.setAttribute('stroke-width',i===j?2.6:1.4);
      });
      needle.setAttribute('transform','translate('+x(i)+',0)');
      const source=rowFor(i);
      $('look-prompt').replaceChildren(source.firstElementChild.cloneNode(true));
      const answerBox=$('look-answer');
      answerBox.open=false;
      answerBox.querySelector('div').replaceChildren(...[...source.children].slice(1)
        .filter(el=>el.matches('p,small,a')).map(el=>el.cloneNode(true)));
      $('look-prev').disabled=!i;
      $('look-next').disabled=i===items.length-1;
      $('look-try').hidden=answer.correct||fixed;
      $('look-miss').hidden=!misses.some(index=>index!==i);
      $('look-miss').textContent=misses.length===1?'まちがえた問題へ':'次のまちがい';
      dialog.scrollTop=0;
    }
    function open(i){
      show(i);
      dialog.showModal();
    }
    range.oninput=()=>show(Number(range.value)-1);
    $('look-prev').onclick=()=>show(selected-1);
    $('look-next').onclick=()=>show(selected+1);
    $('look-close').onclick=()=>dialog.close();
    $('look-miss').onclick=()=>show(misses.find(i=>i>selected)??misses[0]);
    $('look-try').onclick=()=>{
      if(!misses.includes(selected))return;
      dialog.close();
      retry(selected);
    };
    function update(unresolved){
      if(!items)return;
      misses=items.flatMap((a,i)=>unresolved.includes(a.question)?[i]:[]);
      label.textContent=stats.race?'第'+(stats.focus+1)+'問　'+stats.turn:
        stats.longest?'最高 '+stats.longest+'問連続正解':'全'+items.length+'問';
      link.textContent=(stats.race?'得点差を見る':misses.length?'まちがいを見る':'ふり返る')+'　›';
      button.onclick=()=>open(stats.race?stats.focus:misses[0]??stats.focus);
    }
    function attach(answers,actor,unresolved){
      $('round-recap').hidden=true;
      button.remove();
      items=answers;
      if(!items)return;
      opponent=actor?.name;
      stats=timeline(items);
      dialog.dataset.race=String(stats.race);
      $('lookback-title').textContent=stats.race?'得点差の変化':items.length+'問をふり返る';
      const target=stats.race?document.querySelector('#duel-recap .buzz-result'):$('round-recap');
      target.hidden=false;
      target.append(button);
      update(unresolved);
      draw();
    }
    return {attach,update,open};
  }
  return {create,timeline};
})();
