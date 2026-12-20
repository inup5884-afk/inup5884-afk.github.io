// The pause map is a read-only snapshot. No travel starts until the player
// explicitly chooses the route button. The selection never enters a save.
function showTactics(){
 const g=game,stage=stages[g.round],from=g.hero.p,blasts=blastTimes();
 const escaping=!opts.peace&&blasts.has(from),escape=escaping?safestRoute(blasts):[];
 const guide=guideRoute(),waiting=g.trip?.phase==='wait'?g.trip:null;
 const hunts=completed()&&!g.grid[g.door]&&g.mobs.length>0;
 const letters=Object.keys(g.tiles).map(Number).sort((a,b)=>g.tiles[a].localeCompare(g.tiles[b])||a-b);
 const choices=completed()?(hunts?g.mobs.map(currentCell):[g.door]):letters;
 let dest=escaping?escape.at(-1):guide?.p,action=null;
 panel('pause','作戦マップ',`
 <div class="mapLayout" style="--ratio:${W/H}">
  <div class="mapPane">
   <div class="mapTop"><b>${g.round+1}面</b><strong>${stage.name}</strong>
    <span class="mapScore">${icon('star')}${g.score}</span>
    <span>${opts.peace?'れんしゅう':pic('ghost')+'×'+g.mobs.length}</span>
    <span>${icon('clock')}${$('#clock').textContent}</span>
   </div>
   <canvas id="tactics" width="${W*64}" height="${H*64}" tabindex="0" aria-label="迷路全体。タップか矢印キーで行き先を選択"></canvas>
  </div>
  <div class="mapTools">
   <div class="mapStatus">${hero(g.player)}
    <button class="mapListen minor" data-act="listen" data-i="${g.word.id}" aria-label="${g.word.ja}の英語を聞く">
     ${icon('sound')}<span>${g.word.ja}</span><b>${g.next} / ${g.word.en.length}</b>
    </button>
   </div>
   <div class="mapSelect">
    <button id="mapPrev" class="circle" aria-label="前の候補">${icon('left')}</button>
    <div id="planInfo" role="status"></div>
    <button id="mapNext" class="circle" aria-label="次の候補">${icon('right')}</button>
   </div>
   <p id="planTip"></p>
   <button id="travel" class="minor"></button>
   ${btn('close',icon('play')+'つづける','primary')}
   <div class="pauseTools">${btn('help',icon('help')+'遊び方')}${btn('music','BGM '+(opts.music?'ON':'OFF'))}</div>
   ${btn('restart',(g.first+1)+'面からやり直す')}
   ${btn('home','保存してタイトルへ')}
  </div>
 </div>`);
 $('#panel').classList.add('strategy');
 const map=$('#tactics'),go=$('#travel'),info=$('#planInfo'),tip=$('#planTip');
 function show(p){
  dest=p;action=null;
  const mob=g.mobs.find(m=>currentCell(m)===p);
  const door=p===g.door&&(completed()||!g.grid[p]),letter=g.tiles[p];
  const hunt=mob&&(hunts||!letter&&!door);
  const occupied=!!(mob&&letter&&!hunt&&!escaping);
  const glyph=`<b class="abc">${letter||''}</b>`;
  const route=escaping?escape.slice(1):p==null?[]:routeToAny([p])?.path;
  const walls=route?.filter(q=>g.grid[q])||[];
  const front=walls[0];
  let title='行き先を選ぼう',detail='地図のマスをタップ',note='矢印で文字を選べるよ',label='ここへ進む';
  if(escaping){
   title='爆風に注意！';
   detail='爆発まで '+(Math.ceil(blasts.get(from)*10)/10).toFixed(1)+' 秒';
   note='緑の道で赤いマスの外へ';
   label='にげる';
   if(escape.length)action=()=>{
    if(waiting)g.trip=waiting;
    beginFlee()
   };
   else note='逃げ道がふさがっているよ'
  }else if(p!=null){
   title=hunt?(mob.kind==='mouse'?'ねずみ':'おばけ'):letter?(p===guide?.p?'次は「':'文字「')+glyph+'」':door?(g.unlocked?'出口':'月の扉'):
    p===g.chest?.p?'宝箱':g.grid[p]==='box'?'ブロック':g.items[p]?'アイテム':'選んだマス';
   detail=route?route.length+' マス　壁 '+walls.length+' 個':'道がふさがっているよ';
   note='地図をタップして行き先を変更';
   if(g.grid[p]==='stone'){title='星の石';detail='この壁はこわせないよ'}
   else if(p===from){title=names[g.player]+'の現在地';detail='別のマスを選んでね'}
   else if(!route||!opts.peace&&blasts.has(p)){detail='爆発が終わるまで待とう'}
   else if(g.flames.length){detail='爆風が消えるまで待とう'}
   else if(hunt&&enemyInRange(from)){detail='もう爆風が届くよ！';note='つづけてボムを置こう'}
   else{
    const follow=!!letter||door&&completed();
    if(front===route[0]){label='壁の前で再開';note='再開したらボムを置こう'}
    else if(front!=null){label='壁の前まで進む';note='ボム印の壁を先にこわそう'}
    else if(occupied){label='敵の手前まで進む';note='文字の上に敵がいるよ！'}
    else if(hunt){label='敵に近づく';note='爆風が届くところで止まるよ'}
    else if(letter)label='「'+glyph+'」へ進む';
    action=()=>{
     if(hunt){approachEnemy(p);return}
     navigate(p,true);
     if(!follow&&g.trip)g.trip.waypoint=true
    }
   }
  }
  info.innerHTML=`<strong>${title}</strong><span>${detail}</span>`;
  tip.textContent=note;
  go.innerHTML=icon(escaping?'flash':'paw')+'<span>'+label+'</span>';
  go.disabled=!action;go.classList.toggle('escaping',escaping);
  go.classList.toggle('occupied',occupied&&front==null);
  paintTactics(map,p,route||[],front,blasts,escaping)
 }
 function cycle(step){
  const i=choices.indexOf(dest);
  show(choices[(i<0?(step>0?0:choices.length-1):(i+step+choices.length)%choices.length)])
 }
 for(const [selector,dir] of [['#mapNext',1],['#mapPrev',-1]]){
  const el=$(selector);el.hidden=escaping||!choices.length;
  el.onclick=()=>cycle(dir)
 }
 map.onclick=e=>{
  if(escaping)return;
  const r=map.getBoundingClientRect();
  const x=Math.floor((e.clientX-r.left)*W/r.width),y=Math.floor((e.clientY-r.top)*H/r.height);
  if(x>=0&&x<W&&y>=0&&y<H)show(cellAt(x,y))
 };
 map.onkeydown=e=>{
  if(e.code==='Enter'){e.preventDefault();if(!e.repeat)go.click();return}
  if(escaping||keyDir[e.code]==null)return;
  e.preventDefault();
  const p=neighbor(dest??from,keyDir[e.code]);if(p>=0)show(p)
 };
 go.onclick=()=>{
  if(!action||popup!=='pause'||game!==g)return;
  closePanel();action()
 };
 show(dest)
}

// Same position marker at both scales. Keep the face and bomb badge clear.
function playerBeacon(c,x,y,t){
 c.save();c.translate(x,y);c.lineJoin='round';
 const r=48+2.5*Math.sin(t*4);
 c.beginPath();c.arc(0,0,r,0,2*Math.PI);
 c.fillStyle='#13ffc72b';c.fill();
 c.strokeStyle='#10112f';c.lineWidth=16;c.stroke();
 c.strokeStyle='#4affdb';c.lineWidth=9;c.stroke();
 for(let i=0;i<4;i++){
  c.rotate(Math.PI/2);
  c.beginPath();c.moveTo(-12,-r-16);c.lineTo(0,-r);c.lineTo(12,-r-16);c.closePath();
  c.lineWidth=6;c.strokeStyle='#151442';c.stroke();c.fillStyle='#dbfffb';c.fill()
 }
 c.restore()
}
function paintTactics(map,dest,route,front,blasts,escaping){
 const g=game,c=map.getContext('2d'),from=g.hero.p;
 c.setTransform(.64,0,0,.64,0,0);c.lineCap='round';c.lineJoin='round';
 if(floorDirty)drawFloor();
 c.drawImage(floorLayer,0,0);
 c.fillStyle='#09093247';c.fillRect(0,0,W*100,H*100);
 function square(p,r,fill,edge,width=6){
  c.beginPath();c.roundRect(X(p)-r,Y(p)-r,r*2,r*2,15);
  if(fill){c.fillStyle=fill;c.fill()}
  c.lineWidth=width;c.strokeStyle=edge;c.stroke()
 }
 function stamp(key,p,size){
  c.drawImage(sprites[key],X(p)-size/2,Y(p)-size/2,size,size)
 }
 for(const k in g.items){
  const p=+k;
  if(!g.grid[p]||g.player===1)stamp(g.items[k],p,g.grid[p]?45:75)
 }
 if(g.chest){
  const p=g.chest.p;
  if(g.grid[p]){
   c.fillStyle='#ffe36d';c.beginPath();c.arc(X(p),Y(p),26,0,2*Math.PI);c.fill();
   c.fillStyle='#4e2045';c.beginPath();c.arc(X(p),Y(p)-4,10,0,2*Math.PI);c.fill();
   c.fillRect(X(p)-5,Y(p),10,16)
  }else stamp('chest',p,85)
 }
 if(completed()||!g.grid[g.door])stamp(g.unlocked?'open':'locked',g.door,90);
 for(const p of blasts.keys())square(p,45,'#ff332e88','#ff7f60');
 for(const f of g.flames)for(const p of f.cells)square(p,46,'#ff8444be','#ffdf7f');
 if(route.length){
  const tint=escaping?'#5bffce':'#ffe75f';
  c.beginPath();c.moveTo(X(from),Y(from));
  for(const p of route)c.lineTo(X(p),Y(p));
  c.lineWidth=34;c.strokeStyle='#100c36cc';c.stroke();
  c.lineWidth=19;c.strokeStyle=tint;c.setLineDash([24,27]);c.stroke();c.setLineDash([]);
  for(const p of route)if(g.grid[p])square(p,42,'#f9a21f4d','#ffd267',7)
 }
 for(const m of g.mobs){
  const p=currentCell(m);
  square(p,43,'#44193e','#ff8094',5);stamp(foeSprite(m),p,88)
 }
 for(const k in g.tiles){
  const p=+k,lit=(opts.guide||g.hint>g.time)&&g.tiles[p]===g.word.en[g.next];
  c.save();c.translate(X(p),Y(p));
  if(g.mobs.some(m=>currentCell(m)===p)){c.translate(23,-23);c.scale(.6,.6)}
  c.beginPath();c.roundRect(-44,-44,88,88,16);
  c.fillStyle=lit?'#ffda58':'#1272da';c.fill();
  c.strokeStyle=lit?'#fffccd':'#a1f6ff';c.lineWidth=7;c.stroke();
  c.textAlign='center';c.textBaseline='middle';c.font='bold 84px Arial';c.fillStyle=lit?'#3b1643':'white';c.fillText(g.tiles[p],0,-3);
  c.restore()
 }
 for(const b of g.bombs)stamp('bomb',b.p,85);
 if(front!=null){
  square(front,44,'#ffb63c','#fff8bd',7);stamp('bomb',front,83)
 }
 if(dest!=null&&dest!==from){
  square(dest,54,null,'#271432',26);
  square(dest,54,escaping?'#36fa9288':null,escaping?'#67ffba':'#ffda38',15);
  if(escaping){
   c.beginPath();c.moveTo(X(dest)-25,Y(dest));c.lineTo(X(dest)-6,Y(dest)+19);c.lineTo(X(dest)+26,Y(dest)-19);
   c.strokeStyle='white';c.lineWidth=12;c.stroke()
  }else{
   c.save();c.translate(X(dest),Y(dest));c.rotate(Math.PI/4);
   for(let i=0;i<4;i++){
    c.rotate(Math.PI/2);c.beginPath();c.arc(0,71,13,0,Math.PI*2);
    c.fillStyle='#fffadc';c.fill()
   }
   c.restore()
  }
 }
 playerBeacon(c,X(from),Y(from),0);
 cast.draw(c,{who:g.player,motion:'idle',direction:2,x:X(from),y:Y(from)+44,size:101,time:0,maxRise:0,reduced:true})
}
