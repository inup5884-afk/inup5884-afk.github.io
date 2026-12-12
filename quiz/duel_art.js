// Native atlas bounds and chin anchors keep each portrait aligned with the shared clothes.
window.FriendRoster = [
  ['iris','アイリス','#c7ace2',25,24,434,425,239,320,'🦋'],
  ['michelle','ミシェル','#ff99b9',441,25,828,430,644,322,'📖'],
  ['rio','リオ','#d1c2d8',833,22,1245,382,1059,341,'⚙️'],
  ['celine','セリーヌ','#fbc899',10,432,415,827,242,734,'💎'],
  ['noir','ノワール','#742f62',416,436,841,825,652,735,'♠'],
  ['shion','シオン','#473155',844,436,1242,827,1071,733,'⚜️'],
  ['etoile','エトワール','#ff7bac',2,840,432,1235,249,1139,'⭐'],
  ['fiona','フィオナ','#b3bd91',433,838,834,1238,647,1141,'🌿'],
  ['arca','アルカ','#c991db',836,839,1253,1206,1072,1159,'🪐'],
  ['leo','レオ','#f78730',3,0,411,381,233,364,'⚡'],
  ['kyle','カイル','#c1bddd',412,0,800,380,623,362,'🌙'],
  ['yuto','ユウト','#513744',801,0,1192,380,1012,365,'📚'],
  ['haru','ハル','#f8b583',1193,0,1596,380,1415,360,'♫'],
  ['ryu','リュウ','#393055',1597,0,1983,405,1808,363,'🪶'],
  ['aqua','アクア','#cbaae9',0,402,402,776,228,757,'💧'],
  ['gai','ガイ','#c62f44',403,399,814,779,635,761,'🔥'],
  ['sora','ソラ','#aacaff',815,401,1199,780,1023,757,'☁️'],
  ['ren','レン','#71704a',1200,398,1597,781,1422,762,'🧪'],
  ['yulios','ユリオス','#432b49',1598,405,1983,779,1808,765,'♦']
].map(([id,name,tone,x,y,right,bottom,cx,cy,charm],i)=>({
  id,name,tone,x,y,right,bottom,cx,cy,charm,boy:i>=9,level:i<9?12+i*2:11+(i-9)*2
}));

// Waist-up sprites use the lab’s original chin and collar anchors.
(() => {
  const friends=new Map((window.FriendRoster||[]).map(f=>[f.id,f]));
  const svg=(tag,attrs={})=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
    return el;
  };
  let serial=0;
  // Crop the atlases in their native pixel coordinates, anchoring at chin and collar.
  function sprite(file,w,h,cx,cy,left,top,width,height,scale,x,y){
    const box=svg('g',{transform:'translate('+x+' '+y+') scale('+scale+') translate('+(-cx)+' '+(-cy)+')'});
    const key='crop-'+(++serial);
    const clip=svg('clipPath',{id:key});
    clip.append(svg('rect',{x:left,y:top,width,height}));
    box.append(clip,svg('image',{href:window.quizImages?.[file] || 'home/prizes/'+file+'.webp',preserveAspectRatio:'none',width:w,height:h,'clip-path':'url(#'+key+')'}));
    return box;
  }
  function head(id,i,color){
    let image;
    const f=friends.get(id);
    if(f){
      const {boy,x,y,right,bottom,cx,cy}=f;
      image=sprite(boy?'boys':'friends',boy?1983:1254,boy?793:1254,cx,cy,x,y,right-x,bottom-y,Math.min(310/(cy-y),440/(right-x)),260,350);
    }else if(id==='luna'){
      const left=i%2*627,top=i<2?0:627;
      image=sprite('luna-hair',1254,1254,left+359,top+480,left,top,627,627,.68,260,350);
    }else if(id==='girl'){
      const [cx,cy,left,top]=[[300,1044,8,622],[922,455,655,10],[337,445,8,10],[929,1050,655,622]][i];
      image=sprite('girl-hair',1254,1254,cx,cy,left,top,590+(left===8?46:0),600,.77,260,350);
    }else{
      const cx=[221,616,998,1386,1773][i%5],top=i<5?0:380;
      image=sprite('cat-hair',1983,793,cx,top+346,cx-188,top,376,i<5?370:413,1,260,350);
    }
    return image;
  }
  function body(id,i){
    if(i>=11){
      // Limited upper-body costumes share the same collar as the atlas outfits.
      const [cloth,edge,emblem]=[
        ['#276d93','#79f1ed','Ⅲ'],['#703895','#f7b9ff','Ⅶ'],['#282557','#ffe384','★'],
        ['#994266','#ffa8c7','♥'],['#ed96ae','#ffecf2','✿'],['#187e98','#abedff','☀'],
        ['#933e26','#ffc14d','◆'],['#3760ab','#fffafa','❄'],['#7d3cb7','#ffe790','♛']
      ][i-11];
      const outfit=svg('g');
      outfit.append(body(id,i===13||i===18?8:0));
      const gradient=svg('linearGradient',{id:'coat-'+(++serial),x1:0,y1:0,x2:0,y2:1});
      gradient.append(svg('stop',{offset:'0%','stop-color':edge}),svg('stop',{offset:'48%','stop-color':cloth}),svg('stop',{offset:'100%','stop-color':'#27203c'}));
      outfit.append(gradient,svg('path',{d:'M200 322 Q146 342 148 391L119 477H401L372 391 Q374 342 320 322 L260 361Z',fill:'url(#'+gradient.id+')',stroke:'#392442','stroke-width':5}));
      for(const side of [-1,1]){
        const half=svg('g',{transform:'translate(260 0) scale('+side+' 1)'});
        half.append(svg('path',{d:'M0 378 63 329 Q86 331 103 358L33 407 0 389Z',fill:cloth,stroke:edge,'stroke-width':5}),
          svg('path',{d:'M72 396L84 476 M82 418L94 476 M0 407V478',stroke:edge,'stroke-width':4,fill:'none'}));
        outfit.append(half);
      }
      const badge=svg('text',{x:260,y:401,'text-anchor':'middle',fill:edge,'font-size':36,'font-weight':'bold'});
      badge.textContent=emblem;
      outfit.append(svg('circle',{cx:260,cy:390,r:28,fill:'#302344',stroke:edge,'stroke-width':4}),badge);
      return outfit;
    }
    if(friends.has(id))id=friends.get(id).boy?'cat':'girl';
    if(id==='luna')id='girl';
    if(i===0)id='cat';
    if(i===10){
      if(id==='girl')return sprite('girl-outfit',1536,1024,183,55,24,0,286,504,.92,260,322);
      const hoodie=body('cat',0);
      const street=svg('g');
      street.append(hoodie);
      const trim=svg('g',{fill:'none',stroke:'#7ce1d8','stroke-width':5,'stroke-linecap':'round'});
      for(const side of [-1,1]){
        const stripe=svg('g',{transform:'translate(260 0) scale('+side+' 1)'});
        stripe.append(svg('path',{d:'M68 385 L89 434 M60 391 L79 438'}));
        trim.append(stripe);
      }
      trim.append(svg('path',{d:'M260 394 l7 15 17 2 -12 12 3 17 -15 -8 -15 8 3 -17 -12 -12 17 -2Z',fill:'#ffcf66',stroke:'#fff7d6','stroke-width':3}));
      street.append(trim);
      return street;
    }
    const girl=id==='girl',j=i%5,top=i<5?0:510;
    const cx=(girl?[183,490,776,1078,1383]:[173,468,766,1063,1364])[j]-(girl&&top?7:0);
    const collar=girl?(top?540:55):(top?584:100);
    const left=girl?[24,331,631,929,1233,14,310,620,902,1237][i]:cx-157;
    const right=girl?[310,625,915,1212,1520,302,611,900,1236,1525][i]:cx+139;
    return sprite(id+'-outfit',1536,1024,cx,collar,left,top,right-left,504,girl ? .92 : 1,260,322);
  }
  const dyes={jade:'#46d6b5',berry:'#e06199',marine:'#6091fa',sun:'#ffb341',violet:'#be8cfb',snow:'#eee9ff'};
  function dyed(clothes,dye){
    if(!dyes[dye])return clothes;
    const id='dye-'+(++serial);
    const filter=svg('filter',{id,'color-interpolation-filters':'sRGB'});
    // Preserve highlights and shadow detail in the fabric. The face is a separate layer.
    const matrix=['R','G','B'].map((channel,i)=>{
      const amount=parseInt(dyes[dye].slice(i*2+1,i*2+3),16)/255;
      return [.22*amount,.76*amount,.12*amount,0,.19*amount].join(' ');
    });
    filter.append(svg('feColorMatrix',{type:'matrix',values:matrix.join(' ')+' 0 0 0 1 0'}));
    const group=svg('g');
    clothes.setAttribute('filter','url(#'+id+')');
    group.append(filter,clothes);
    return group;
  }
  window.quizPortrait = (id, outfit, accessory, pose, clothesOnly = false, dye) => {
    const view = svg('svg',{viewBox:clothesOnly?'80 292 360 210':'-10 -18 540 496',
      'aria-hidden':'true',preserveAspectRatio:'xMidYMax meet'});
    view.append(dyed(body(id,outfit),dye));
    if (clothesOnly) return view;
    const face = head(id,0);
    view.append(face);
    if (pose==='incorrect') {
      view.append(svg('path',{d:'M365 253Q320 325 365 328Q410 325 365 253',fill:'#78dfff',stroke:'#356694','stroke-width':4}),
        svg('circle',{cx:357,cy:306,r:7,fill:'#fff'}));
    }
    if (pose==='correct'||pose==='result') {
      for (const x of [70,450]) view.append(svg('path',{transform:'translate('+x+' 295)',d:'M0 -45 10 -10 36 0 10 10 0 45 -10 10 -36 0 -10 -10Z',fill:'#ffe453',stroke:'#ed9525','stroke-width':4}));
    }
    if (accessory==='crown') {
      view.append(svg('path',{d:'M177 21 220 51 260 0 300 51 343 21 324 103 Q260 85 196 103Z',fill:'#ffd24e',stroke:'#934b1b','stroke-width':6}),
        svg('path',{d:'M260 35 278 59 260 81 242 59Z',fill:'#ec3668',stroke:'#fff','stroke-width':4}));
    } else if (accessory==='hat') {
      view.append(svg('path',{d:'M194 6H326L316 87H204Z M170 85H350V100H170Z',fill:'#282244',stroke:'#efd494','stroke-width':4}),
        svg('path',{d:'M203 72H317',stroke:'#bc354b','stroke-width':18}));
    } else if (accessory==='glasses') {
      for(const cx of [201,319]) view.append(svg('circle',{cx,cy:255,r:51,fill:'#b4edff30',stroke:'#543243','stroke-width':7}));
      view.append(svg('path',{d:'M251 254Q260 245 269 254',fill:'none',stroke:'#543243','stroke-width':7}));
    }
    return view;
  };
})();
