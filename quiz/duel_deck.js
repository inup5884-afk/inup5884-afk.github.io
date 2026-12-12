(() => {
  const byGenre={};
  for(const [genre,groups] of Object.entries(window.quizTrivia)){
    byGenre[genre]=groups.flatMap(([stem,text,meta={}],group)=>{
      const pairs=text.split('|').map(s=>s.split('='));
      const candidates=pairs.map(p=>p[1]);
      const groupId=meta.association||genre+'#'+group;
      return pairs.map(([hint,answer,explanation],i)=>({
        group:groupId, key:groupId+':'+i, prompt:stem+'\n'+hint,answer,explanation,
        picture:meta.pictures?.[i], source:meta.source, level:meta.level||1,
        wrong:meta.options?.[i],candidates
      }));
    });
  }
  const all=Object.values(byGenre).flat();
  all.forEach((q,i)=>q.deckIndex=i);
  const pictures=all.filter(q=>q.picture);
  function present(q,shuffle){
    const others=q.wrong||shuffle(q.candidates.filter(x=>x!==q.answer)).slice(0,3);
    const choices=[q.answer,...others].map(value=>({value,display:value}));
    return {...q,choices};
  }
  function deal(file,shuffle){
    const imagesOnly=file==='画像クイズ';
    const pool=imagesOnly?pictures:file==='ミックス'?all:byGenre[file];
    const grouped=new Map(),used=new Set();
    // Use different subjects before reusing a group. Reverse questions have the same key.
    function take(rows,n){
      const picked=[];
      for(const q of shuffle(rows)){
        if(used.has(q.key))continue;
        if(!grouped.has(q.group))grouped.set(q.group,[]);
        grouped.get(q.group).push(q);
      }
      while(grouped.size && picked.length<n){
        for(const group of shuffle([...grouped.keys()])){
          const candidates=grouped.get(group);
          const q=candidates.pop();
          if(!used.has(q.key)){picked.push(q);used.add(q.key)}
          if(!candidates.length)grouped.delete(group);
          if(picked.length===n)break;
        }
      }
      grouped.clear();
      return picked;
    }
    let round;
    if(imagesOnly)round=take(pool,20);
    else{
      const images=take(pool.filter(q=>q.picture),2);
      const dated=file==='時事・ニュース'?take(pool.filter(q=>q.source),8):[];
      const early=take(pool.filter(q=>!q.picture && q.level===1),13-dated.length/2);
      const later=take(pool.filter(q=>!q.picture && q.level===2 && (!dated.length||!q.source)),18-early.length-dated.length);
      round=[...shuffle([...early,...dated.slice(0,dated.length/2)]),...shuffle([...later,...dated.slice(dated.length/2)])];
      round.splice(1+Math.floor(Math.random()*4),0,images[0]);
      round.splice(10+Math.floor(Math.random()*5),0,images[1]);
    }
    return round.map(q=>present(q,shuffle));
  }
  window.quizDeck={deal,byGenre,total:all.length,images:pictures.length};
})();
