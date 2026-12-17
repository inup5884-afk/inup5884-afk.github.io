const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const names=['ソル','セレナ'],colors=['#57f3ee','#ff8eb9'];
const icons={
battle:'<g fill="#ecfbff" stroke="#633051" stroke-width="1.2"><path d="M4 3l6 2 16 17-4 4L5 9Z"/><path d="M28 3l-6 2L6 22l4 4L27 9Z"/></g><path d="M6 6l17 18M26 6L9 24" stroke="#73c7ff" stroke-width="2"/><path d="M5 19l8 8m6 0 8-8M8 24l-5 5m21-5 5 5" stroke="#74374e" stroke-width="6"/><path d="M8 24l-5 5m21-5 5 5" stroke="#efac59" stroke-width="3"/><path d="M5 19l8 8m6 0 8-8" stroke="#ffea81" stroke-width="3.5"/>',
team:'<path fill="#ff668c" stroke="#682754" stroke-width="1.5" d="M13 27 3.7 17Q-3 9 4 5.5q5-3 9 2 5-6 10-2 6 5-1 13Z"/><path fill="#ffe284" stroke="#76425c" stroke-width="1.5" d="M21 29 12 20C6 13 15 6 21 13 29 5 35 15 29 21Z"/><path d="M4 11q0-3 3-3m6 9q0-3 3-3" stroke="white" stroke-width="2.3"/>',
play:'<path d="M8 4 26 16 8 28Z" stroke="currentColor" stroke-width="3" fill="currentColor"/>',
help:'<circle cx="16" cy="16" r="13" stroke="currentColor" stroke-width="3"/><path d="M11.4 12c0-6 10-6 10 0 0 3-5.4 3-5.4 7M16 24v.2" stroke="currentColor" stroke-width="3.6"/>',
book:'<path d="M2 6q9-2 14 2 6-4 14-2v21q-8-2-14 1-5-3-14-1ZM16 8v19" stroke="currentColor" stroke-width="2.7"/><path d="m6 12 6 1m-6 4 6 1m8-5 6-1m-6 6 6-1" stroke="currentColor" stroke-width="2"/>',
full:'<path d="M5 12V5h7m8 0h7v7M5 20v7h7m8 0h7v-7" stroke="currentColor" stroke-width="3.3"/>',
sound:'<path d="M3 12h5l8-7v22l-8-7H3Z" stroke="currentColor" stroke-width="2.2" fill="currentColor"/><path d="M21 11q5 5 0 10m4-15q9 10 0 20" stroke="currentColor" stroke-width="2.6"/>',
mute:'<path d="M3 12h5l8-7v22l-8-7H3Z" stroke="currentColor" stroke-width="2" fill="currentColor"/><path d="m21 12 8 8m-8 0 8-8" stroke="currentColor" stroke-width="3"/>',
back:'<path d="M15 6 5 16l10 10M6 16h21" stroke="currentColor" stroke-width="3.8"/>',
x:'<path d="m8 8 16 16M8 24 24 8" stroke="currentColor" stroke-width="4"/>',
pause:'<path d="M11 7v18M21 7v18" stroke="currentColor" stroke-width="6"/>',
left:'<path d="M26 13H15V6L4 16l11 10v-7h11Z" stroke="currentColor" fill="currentColor" stroke-width="2"/>',
jump:'<path d="M16 25V6M6 15 16 5l10 10M5 28h22" stroke="currentColor" stroke-width="3"/>',
bulb:'<path d="M12 23h8c0-6 6-6 6-12a10 10 0 0 0-20 0c0 6 6 6 6 12" fill="#ffde64" stroke="#fff2b0" stroke-width="1.6"/><path d="M13 27h6m-5 3h4M10 11q0-4 5-5" stroke="#fff" stroke-width="2"/>',
star:'<path d="m16 2 4.5 9 10 1.4-7.2 7 1.7 10-9-4.8-9 4.8 1.7-10-7.2-7L11.5 11Z" stroke="currentColor" fill="currentColor" stroke-width="2"/>',
paw:'<g fill="currentColor"><ellipse cx="5" cy="14" rx="3.4" ry="4.6" transform="rotate(-24 5 14)"/><ellipse cx="12" cy="8" rx="3.4" ry="4.9"/><ellipse cx="21" cy="8" rx="3.4" ry="4.9"/><ellipse cx="28" cy="14" rx="3.4" ry="4.6" transform="rotate(24 28 14)"/><path d="M7 22q9-16 18 0 5 10-7 6h-4Q2 32 7 22Z"/></g>',
swap:'<path d="M4 10h23l-6-6M28 22H5l6 6" stroke="currentColor" stroke-width="3"/>',
check:'<path d="m4 16 8 8L28 7" stroke="currentColor" stroke-width="5"/>'};
icons.right='<g transform="translate(32) scale(-1 1)">'+icons.left+'</g>';
function icon(key){return '<svg class="ico" viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>'}
function hero(id){return '<span class="sprite h'+id+'" aria-hidden="true"></span>'}
function star(c,x,y,r,clr='#ffe165',a=0){
 c.save();c.translate(x,y);c.rotate(a);c.beginPath();
 for(let i=0;i<10;i++){let angle=Math.PI*i/5,d=i%2?r*.5:r;c.lineTo(Math.sin(angle)*d,-Math.cos(angle)*d)}
 c.closePath();c.fillStyle=clr;c.strokeStyle='#933d4e';c.lineWidth=r*.21;c.stroke();c.fill();c.restore()
}
function drawLogo(){
 let c=$('#logo').getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,920,302);
 c.lineJoin='round';c.lineCap='round';c.textAlign='center';c.textBaseline='alphabetic';
 function txt(s,x,y,size,a,stroke,w,fill){
 c.save();c.translate(x,y);c.rotate(a);c.font=size+'px Dela,sans-serif';c.strokeStyle=stroke;c.lineWidth=w;
 if(w)c.strokeText(s,0,0);if(fill){c.fillStyle=fill;c.fillText(s,0,0);if(size===143){c.strokeStyle='#7f2946';c.lineWidth=3.2;c.strokeText(s,0,0)}}c.restore()}
 const cap='ソルとセレナの';
 for(let i=0;i<cap.length;i++){
 let j=i-3,x=460+42*j,y=48+j*j*.9,a=j*.038;
 txt(cap[i],x,y+3,38,a,'#241550',11);txt(cap[i],x,y,38,a,'#522451',6,i<2?'#9cffff':i>2&&i<6?'#ffbace':'#fff9da')
 }
 for(let k of [-1,1]){
 c.save();c.translate(460,0);c.scale(k,1);star(c,178,39,14,'#ffdf6d',.19);
 c.beginPath();c.moveTo(203,39);c.quadraticCurveTo(238,39,291,55);c.quadraticCurveTo(257,41,203,39);c.fillStyle='#ffdc77';c.fill();
 c.restore()}
 let letters=jp()?'こくごあそび':'えいごあそび',xx=[111,250,388,532,671,809],yy=[211,196,183,183,196,211],aa=[-.16,-.08,-.05,.05,.08,.16];
 for(let [offset,width,edge,face] of [[10,38,'#21113e'],[5,32,'#642552'],[0,29,'#fff1be'],[4,20,'#b33750'],[0,16,'#762345'],[0,2.5,'#fff3a2',true]]){
  for(let i=0;i<6;i++){
   let g=c.createLinearGradient(0,-116,0,8);
   for(let [f,v] of [[0,'#fffce0'],[.3,i<3?'#fff68c':'#fff9f7'],[.62,i<3?'#ffdc37':'#ffd7e8'],[1,i<3?'#ff9e11':'#ff72aa']])g.addColorStop(f,v)
   txt(letters[i],xx[i],yy[i]+offset,143,aa[i],face&&i>2?'#ffe9f5':edge,width,face?g:null)
  }
 }
 function shape(d,col,stroke,w=3){let path=new Path2D(d);c.fillStyle=col;c.strokeStyle=stroke;c.lineWidth=w;c.stroke(path);c.fill(path)}
 for(let k of [-1,1]){
  c.save();c.translate(460,0);c.scale(k,1);
  shape('M146 226 L237 224 212 251 234 281 147 280Z','#813253','#251141',8);
  shape('M146 226 L237 224 212 251 234 281 147 280Z','#b52752','#ffcd6a',3);
  shape('M145 261 L182 265 148 280Z','#6d2546','#58233c');c.restore()
 }
 let path='M277 211 Q460 203 643 211 L643 266 Q460 258 277 266 Z';
 shape(path,'#b8294a','#241339',10);shape(path,'#c22c55','#ffe181',5)
 shape('M280 215Q460 207 640 215 L640 237 Q460 224 280 237Z','#e5405a','#e5405a',1)
 txt(jp()?'K A N A   J U M P':'W O R D   J U M P',460,246,26,0,'#8a203c',5,'#fff6da')
 star(c,307,238,12);star(c,613,238,12);
}
function pedestal(id){
 const mint=id===0,g='grad'+id,s='shine'+id;
 return '<svg class="pad" viewBox="0 0 360 86" aria-hidden="true"><defs><linearGradient id="'+g+'"><stop stop-color="#391c4a"/><stop offset=".18" stop-color="#906190"/><stop offset=".38" stop-color="#432f72"/><stop offset=".58" stop-color="#5d4787"/><stop offset=".81" stop-color="#372156"/><stop offset="1" stop-color="#9c6380"/></linearGradient><radialGradient id="'+s+'"><stop stop-color="#fffddd"/><stop offset=".64" stop-color="'+(mint?'#75eeff':'#ffb3c3')+'"/><stop offset=".9" stop-color="'+(mint?'#2475ab':'#c8508d')+'"/><stop offset="1" stop-color="#362051"/></radialGradient></defs><g stroke="#301835" stroke-width="4"><path fill="url(#'+g+')" d="M10 32 V50C14 95 346 95 350 50V32Z"/><path d="M11 45C18 87 342 87 349 45" fill="none" stroke="#e6a443" stroke-width="5"/><ellipse cx="180" cy="32" rx="171" ry="31" fill="#855179"/><ellipse cx="180" cy="30" rx="169" ry="29" fill="url(#'+s+')" stroke="#ffdc86" stroke-width="5"/><ellipse cx="180" cy="30" rx="151" ry="23" fill="none" stroke="#fff8c1" stroke-width="2"/><ellipse cx="180" cy="33" rx="74" ry="12" fill="#422458" opacity=".45" stroke="none"/></g></svg>'
}
function paintHome(){
 $$('.cast').forEach((el,id)=>el.innerHTML=pedestal(id)+hero(id)+'<div class="tag">'+icon('paw')+names[id]+'</div>');
 $$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
 syncSubject()
 let s=81,r=()=>((s=s*16807%2147483647)/2147483647);
 for(let i=0;i<57;i++){
  let x=r()*100,y=r()*96,size=(i%4===0?15:4)+r()*9;
  $('#glints').insertAdjacentHTML('beforeend','<i style="left:'+x+'%;top:'+y+'%;width:'+size+'px;animation-delay:-'+r()*6+'s"></i>');
 }
}
function syncSubject(){
 document.documentElement.dataset.subject=jp()?'ja':'en'
 $('#bookLabel').textContent=jp()?'ことば帳':'単語帳';
 $('#home h1').setAttribute('aria-label','ソルとセレナの '+(jp()?'こくごあそび':'えいごあそび'))
 $$('#subject button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===settings.subject)))
 $('#decor').innerHTML=(jp()?['あ','い','う']:['A','B','C']).map((a,i)=>'<div class="skyTile t'+i+'"><b>'+a+'</b></div>').join('');
 drawLogo()
}
