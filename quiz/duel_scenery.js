// Original miniature landscapes. SVG markup below is static artwork, independent of player data.
(() => {
  const palettes={
    rail:['#19194a','#4659a6','#ffa970'], sea:['#07719c','#11588d','#111644'],
    grove:['#062643','#18847c','#c5df76'], space:['#0d0f39','#5135a3','#e77ba7'],
    radio:['#130e49','#7e3d90','#ff9064'], sky:['#266dba','#74cce6','#ffe0a3'],
    sand:['#401f72','#c14f67','#ffd27d'], tower:['#11234d','#485395','#ebad94']
  };
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const dot=(x,y,r,c='#ffedac')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const path=(d,c='#121431')=>'<path fill="'+c+'" d="'+d+'"/>';
  const line=(d,c='#ffe491',width=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+width+'"/>';
  const group=(x,y,s,art)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';
  const shine=(x,y,s)=>group(x,y,s,path('M0 -5L1 -1 4 0 1 1 0 5 -1 1 -4 0 -1 -1Z','#fffacc'));
  const pine=(x,y,s,c)=>group(x,y,s,path('M-2 0V-12H-17L-8 -29H-14L-6 -47H-10L0 -71 10 -47H6L14 -29H8L17 -12H2V0Z',c));
  const city=repeat(19,i=>group(i*19,92-(i*43%24),1,path('M0 0H18V65H0Z','#1b1942')+repeat(4,j=>path('M'+(3+j%2*8)+' '+(4+Math.floor(j/2)*8)+'h3v4h-3Z',j===i%4?'#ffd792':'#55578e'))));
  const balloon=(x,y,s,c)=>group(x,y,s,path('M-4 0C-10 -11 -22 -27 0 -29C22 -27 10 -11 4 0Z',c)+path('M-1 0Q-11 -26 0 -29Q11 -26 1 0Z','#ffedb0')+path('M-3 1H3L2 6H-2Z','#593251'));
  const scenes={
    rail:repeat(7,i=>group(i*52,86,1,path('M0 40V0H53V40H48V26A21 21 0 0 0 6 26V40Z')))+
      path('M140 70H266V60H290V69H309V59H306V55H318V59H315V70L321 73V81H140Z')+
      repeat(16,i=>path('M'+(150+i*7)+' 73h4v5h-4Z','#ffeda9'))+
      line('M177 68H264M264 59H292','#121431',3)+path('M271 64H284V72H271Z','#ffb951')+
      repeat(8,i=>dot(235+i*11,83,4,'#121431'))+line('M159 86H360')+
      path('M321 75L360 69V83Z','#fff9c483')+dot(320,76,2)+
      repeat(7,i=>dot(312-i*8,49-Math.sqrt(i)*11,4+i,'#ffebdd5c')),
    sea:repeat(7,i=>path('M'+(140+i*43)+' 0l-60 110 94 -110Z','#9ffbf112'))+
      path('M325 60Q338 59 344 43Q328 40 320 51Q317 37 302 35Q301 47 312 57C278 72 270 24 220 50Q204 60 207 74C236 102 295 96 325 60Z','#11234f')+
      path('M207 74Q265 93 307 72Q255 111 207 74','#8edfdb')+
      path('M258 71Q284 80 293 98Q266 95 252 78','#1d4270')+dot(226,65,2)+
      repeat(13,i=>dot(192+i*31%147,8+i*43%96,1+i%4,'#b8fff749'))+
      repeat(18,i=>line('M'+(172+i*12)+' 125q-13 -13 -3 -'+(12+i*15%31),'#14214b',5)),
    grove:repeat(14,i=>pine(135+i*17,112+i%2*5,.72+(i*31%80)/100,'#0d4d53'))+
      dot(269,84,20,'#dfeda4')+path('M249 100V84A20 20 0 0 1 289 84V100L269 94Z','#dfeda4')+
      path('M0 94Q269 75 360 119V124H0Z','#13353b')+
      path('M267 85Q224 91 269 102T240 124H290Q316 110 279 101T274 85','#8ed9ad')+
      pine(342,128,1.93,'#081d35')+pine(213,125,1.6,'#081d35')+
      repeat(21,i=>dot(196+i*53%153,31+i*37%86,1+i%3/2)),
    space:line('M170 46L207 27 226 46 259 13 277 30 328 21','#eee8ff88')+
      [[170,46],[207,27],[226,46],[259,13],[277,30],[328,21]].map(([x,y])=>shine(x,y,1)).join('')+
      path('M160 124Q310 63 360 96V124Z')+path('M249 109V80A31 31 0 1 1 311 80V109Z')+
      line('M275 52L315 34','#121431',11)+line('M312 27L319 42','#ffe594',4)+
      line('M245 80H315M263 76Q265 54 279 51','#efaf87',2)+
      repeat(5,i=>path('M'+(256+i*10)+' 85h4v6h-4Z','#ffda82')),
    radio:city+path('M160 123L238 79 316 123Z')+path('M274 100L288 23 302 100Z')+
      line('M280 88L294 72 284 57 290 44M293 88L282 72 292 57 286 44','#d18dca',2)+
      repeat(4,i=>[1,-1].map(sign=>line('M'+(288+sign*(7+i*7))+' '+(16-i*4)+'q'+(sign*(6+i*4))+' '+(7+i*4)+' 0 '+(14+i*8),'#fff2b8',1.6)).join(''))+
      dot(288,23,7,'#ff7064')+dot(288,23,3,'#fff4b3')+path('M231 99H246V114H231Z','#ffd471'),
    sky:balloon(211,59,.7,'#df5476')+balloon(272,86,2.3,'#e04762')+balloon(332,39,.8,'#5b4aac')+
      repeat(2,j=>repeat(16,i=>dot(i*24,114+j*17-(i*7%20),20+i%4*3,j?'#88bde8':'#fff5df'))),
    sand:path('M30 116Q171 34 286 107L360 68V124H0Z','#b95255')+
      path('M0 119Q260 60 360 118V124H0Z','#692c50')+path('M146 124Q270 84 360 102V124Z')+
      path('M297 79L360 38V106L297 87Z','#fff4bc9e')+path('M251 72H288V93H273V107H267V93H251Z M288 80L301 73V92L288 86Z')+
      repeat(2,i=>group(255+i*25,59,1,dot(0,0,13,'#121431')+repeat(5,j=>dot(7*Math.cos(j*1.257),7*Math.sin(j*1.257),2.3,'#ffa869')))),
    tower:city+path('M252 124V47H248L274 7 300 47H296V124Z')+line('M248 47H300M248 91H300','#e68c7c',3)+
      dot(274,68,18,'#ffe6a1')+repeat(12,i=>dot(274+15*Math.cos(i*Math.PI/6),68+15*Math.sin(i*Math.PI/6),1.2,'#312444'))+
      line('M274 55V68L264 58','#311f54',2)+repeat(3,i=>path('M'+(259+i*12)+' 98h6v15h-6Z','#ffa654'))+shine(274,9,1.7)
  };
  let serial=0;
  window.storyScenery=kind=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','landscape');
    svg.setAttribute('viewBox','0 0 360 124');
    svg.setAttribute('aria-hidden','true');
    const id='horizon-'+(++serial);
    const stops=palettes[kind].map((color,i)=>'<stop offset="'+i/2+'" stop-color="'+color+'"/>').join('');
    const sky='<defs><linearGradient id="'+id+'" x2="0" y2="1">'+stops+'</linearGradient></defs>'+
      '<rect width="360" height="124" fill="url(#'+id+')"/>';
    const stars=repeat(52,i=>dot((i*43)%359,(i*79)%73,.45+i%3*.32,'#ffffffaa'));
    const moon=dot(220,39,25,'#ffeaaf20')+dot(220,39,19,'#fff0ba');
    const hills=path('M0 79L150 33 192 82 221 62 256 81 328 57 360 78V124H0Z','#18154c61');
    svg.innerHTML=sky+(kind==='sea'||kind==='sky'?'':stars+moon+hills)+scenes[kind];
    return svg;
  };
})();
