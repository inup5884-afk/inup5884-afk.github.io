/* Additional character artwork for Canvas 2D. Input poses are descriptive only.
   Coordinates are in original sheet pixels: x0, y0, x1, y1, anchor, baseline.
   The renderer does not read or mutate game state. */
const CastMotion=(()=>{
 const sheets=['powers','friends','patrol','villains'];
 const people=['sol','serena','chiku','pou'];
 const frames={};
 function row(sheet,actor,unit,poses,cells){
  for(let k=0;k<poses.length;k++){
   const [x,y,r,b,cx,foot]=cells[k];
   const id=actor+'.'+poses[k];
   frames[id]={sheet,x,y,w:r-x,h:b-y,anchor:cx-x,foot:foot-y,unit}
  }
 }
 const spells=['focus','cast','brace','dash'];
 row('powers','serena',450,spells,[
  [87,6,422,440,237,431],[482,3,854,439,647,431],[898,48,1296,427,1092,414],[1373,32,1759,426,1567,414]]);
 row('powers','sol',450,spells,[
  [75,447,378,882,232,871],[479,445,820,883,646,872],[895,496,1274,873,1080,860],[1367,472,1748,877,1556,865]]);
 const faces=['speak','think','worry','hooray'];
 row('friends','serena',338,faces,[
  [27,1,310,314,167,312],[357,0,611,314,482,312],[671,3,924,314,787,312],[983,1,1236,314,1099,312]]);
 row('friends','sol',338,faces,[
  [33,315,285,626,165,624],[353,315,589,626,473,624],[663,315,907,626,785,624],[985,315,1219,626,1088,624]]);
 row('friends','chiku',327,faces,[
  [14,630,304,940,159,934],[334,630,607,940,474,934],[652,632,906,940,780,934],[945,629,1251,945,1093,934]]);
 row('friends','pou',290,faces,[
  [26,960,276,1236,162,1228],[372,957,588,1238,479,1228],[680,972,897,1240,786,1228],[960,960,1225,1237,1098,1228]]);
 const patrol=['stride','tuck','alert','dizzy'];
 row('patrol','ghost',255,patrol,[
  [73,16,316,255,205,245],[350,42,621,258,493,258],[678,20,909,285,774,260],[991,10,1188,292,1090,264]]);
 row('patrol','mouse',286,patrol,[
  [20,310,315,601,178,590],[335,327,615,603,486,590],[646,310,915,602,781,590],[959,305,1227,594,1090,583]]);
 row('patrol','lantern',291,patrol,[
  [22,615,321,909,171,900],[336,634,631,914,480,903],[647,618,920,915,776,902],[953,614,1237,909,1092,899]]);
 row('patrol','royal',318,patrol,[
  [0,922,314,1243,168,1226],[323,937,617,1230,478,1218],[640,923,926,1238,784,1227],[954,924,1252,1231,1100,1222]]);
 const boss=['windup','release','defeat'];
 row('villains','reader',342,boss,[
  [31,28,414,393,223,380],[420,33,840,387,629,373],[854,65,1206,380,1030,370]]);
 row('villains','king',340,boss,[
  [40,433,405,799,215,782],[412,423,820,791,626,780],[834,450,1222,797,1031,783]]);
 row('villains','lord',360,boss,[
  [46,839,385,1220,211,1208],[401,829,829,1218,613,1206],[838,927,1224,1193,1031,1180]]);
 function draw(ctx,images,actor,pose,x,y,size,flip=false,angle=0){
  const f=frames[actor+'.'+pose],sheet=images[f?.sheet];
  if(!f||!sheet?.width)return false;
  const s=size/f.unit;
  ctx.save();ctx.translate(x,y);
  if(flip)ctx.scale(-1,1);
  if(angle)ctx.rotate(angle);
  ctx.drawImage(sheet,f.x,f.y,f.w,f.h,-s*f.anchor,-s*f.foot,s*f.w,s*f.h);
  ctx.restore();
  return true
 }
 return Object.freeze({sheets,people,frames,draw})
})();
