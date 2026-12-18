var du=Object.defineProperty;var uu=(i,t,e)=>t in i?du(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var N=(i,t,e)=>uu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const fu={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},pu={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},mu=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),gu=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],vu=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],_u=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],xu=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],Mu=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],yu={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},bu={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},gn={player:fu,rival:pu,extraCars:mu,showCars:gu,historicCars:vu,futureCars:_u,rivalSetups:xu,weather:Mu,drives:yu,parts:bu},Su={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},wu=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],Eu={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},Tu="shiden",Au=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],Ru={rewards:Su,venues:wu,prices:Eu,starter:Tu,stages:Au},Ss=gn.weather,Cu=gn.drives,zn=gn.player,_s=gn.rival,ga=gn.futureCars,ws=[...gn.showCars].sort((i,t)=>i.year-t.year),pr=gn.historicCars,Oh=[zn,...gn.extraCars],ei=[...Oh,...ws,...pr,...ga],fn=i=>ei.find(t=>t.id===i)??zn,Ue=gn.parts,oc=zn.optimalRpm,Pu=zn.redline,bl={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},Ys={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},nn=(i,t,e)=>Math.max(t,Math.min(e,i)),Ia=i=>Number.isFinite(i)?nn(i,0,1):0,ks=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),So=60/(2*Math.PI);function va(i){return i.mass/i.hp}const _a=i=>gn.drives[i.drive];function Bh(i,t){const e=nn((t/i.redline-.59)/.37,0,1),n=1+nn(Math.log2(i.displacement/2e3)*.069,-.074,.114)*e*e,s=i.torqueCurve;for(let r=1;r<s.length;r++){const[o,a]=s[r-1],[c,l]=s[r];if(t<=c)return n*(a+(l-a)*nn((t-o)/(c-o),0,1))}return n*s[s.length-1][1]}function zh(i){return Math.round(Math.max(...i.torqueCurve.map(([t])=>Math.min(Bh(i,t),i.hp*745.7*So/t))))}function Nn(i,t=zn){const e=Ue.weight.find(m=>m.id===i.weight)??Ue.weight[0],n=Ue.engine.find(m=>m.id===i.engine)??Ue.engine[0],s=Ue.tires.find(m=>m.id===i.tires)??Ue.tires[0],r=Ue.gearing.find(m=>m.id===i.gearing)??Ue.gearing[0],o=Ue.gearbox.find(m=>m.id===i.gearbox)??Ue.gearbox[0],a=s.id==="stock"?t.stockTire:s,l=Ue.tireWidth.find(m=>m.id===i.tireWidth)?.widthMm||a.widthMm,{wetGrip:h,snowGrip:d,treadMm:f,pattern:u}=a,g="count"in o?o.count:0,_=g?Array.from({length:g},(m,p)=>{const S=p/(g-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],S)}):t.gears;return{...t,mass:t.mass+_a(t).mass+e.mass+n.mass+s.mass+r.mass,hp:t.hp*n.torque,torqueCurve:t.torqueCurve.map(([m,p])=>[m,p*n.torque]),spoolTime:t.spoolTime*n.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:l,treadMm:f,pattern:u},gears:_,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function Es(i,t=gn.weather[0]){const e=t.name==="雨",n=t.name==="雪",s=e?i.tireWeatherGrip?.wetGrip??i.stockTire.wetGrip:n?i.tireWeatherGrip?.snowGrip??i.stockTire.snowGrip:1,r=i.tireGeometry?.widthMm??i.stockTire.widthMm,o=i.tireGeometry?.treadMm??i.stockTire.treadMm;if(e){const a=nn(.78+o*.035,.8,1.12),c=nn(1.08-(r-220)*.0012,.88,1.12);return s*a*c}if(n){const a=nn(Math.sqrt(220/r),.84,1.16),c=nn(.8+o*.03,.85,1.12);return s*a*c}return Math.sqrt(nn(r,155,295)/i.stockTire.widthMm)}class wo{constructor(t,e=gn.weather[0]){N(this,"spec");N(this,"surface");N(this,"distance",0);N(this,"speed",0);N(this,"gear",1);N(this,"rpm");N(this,"accel",0);N(this,"boost",0);N(this,"slip",0);N(this,"shifting",0);N(this,"stalled",!1);N(this,"finishTime",null);N(this,"sprint",null);N(this,"trapSpeed",0);N(this,"loadShift",0);N(this,"traction");N(this,"launchRpm",0);N(this,"launchSlip",0);N(this,"launchClock",0);N(this,"reaction",null);N(this,"shiftGrades",[]);N(this,"pendingGear",1);N(this,"launchEngagement",0);N(this,"rpmAtShift",0);N(this,"revCut",0);N(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*Es(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,n,s,r,o,a,c){const l=this.spec,h=Ia(e.throttle),d=Ia(e.clutch),f=n==="expert",u=n!=="beginner",g=h**1.2,_=(Gt,ve)=>a.push({type:Gt,car:o,grade:ve});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=l.idle,_("restart")),s&&this.shifting<=0&&e.shift){const Gt=this.gear+e.shift;if(Gt>=1&&Gt<=l.gears.length&&(e.shift>0||u||c)){const ve=this.rpm-l.optimalRpm,O=this.coupledRpm()*l.gears[Gt-1]/l.gears[this.gear-1],le=this.rpm>=l.redline+45||O>l.redline+45?"OVERREV":ve<-850?"EARLY":Math.abs(ve)<=380?"PERFECT":"GOOD";f&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=l.shiftTime*1.55,this.shiftGrades.push("MISS"),_("miss","MISS")):(this.pendingGear=Gt,this.rpmAtShift=this.rpm,this.shifting=l.shiftTime*(le==="PERFECT"?.89:le==="OVERREV"?1.7:1),this.shiftGrades.push(le),_("shift",le))}}let m=g;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const p=this.stalled?0:m*nn((this.rpm-1700)/2550,0,1);this.boost=ks(this.boost,p,1/l.spoolTime,t);let S=0;s&&this.shifting===0&&(f||u&&!this.moving?S=1-d:u?S=1:(this.launchEngagement=ks(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),S=this.launchEngagement));const E=this.coupledRpm(),x=f||u?l.redline+600:l.launchRpm,P=l.idle+(x-l.idle)*m,b=f?l.idle*(S>.92?.55:1):l.idle+((u?2350:l.launchRpm*.84)-l.idle)*m,A=Math.max(E*(1+this.slip*this.surface.spin),b),w=Math.min(l.redline+1050,P+(A-P)*S);this.rpm=this.stalled?0:ks(this.rpm,w,8,t),f&&S>.89&&!this.stalled&&this.rpm<l.idle*.78&&(this.stalled=!0,this.rpm=0,_("stall")),this.rpm>=l.redline+45&&(this.revCut===0&&_("overrev"),this.revCut=.1),this.revCut=this.rpm<l.redline-180?0:Math.max(0,this.revCut-t);const M=Math.max(this.rpm,l.idle),v=this.stalled?0:Bh(l,M)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,y=Math.min(v,l.hp*745.7/(M/So)),R=l.gears[this.gear-1]*l.finalRatio,C=_a(l),T=y*R*S*C.efficiency/l.wheelRadius;this.loadShift=ks(this.loadShift,nn(this.accel/9.81*C.transfer,-.09,.18),15,t);const D=C.rear+this.loadShift,U=c?1/Math.hypot(1,c.grade):1,G=c?nn(Math.abs(c.lateral)/(this.traction/l.mass*l.chassis.cornerGrip*U),0,.995):0,k=this.traction*U*Math.sqrt(1-G*G),Y=C.rearTorque;let nt=k*(Y===1?D:1-D);if(Y>0&&Y<1){const Gt=(1-D)/(1-Y),ve=D/Y;nt=k*(.64+.36*Math.min(Gt,ve))*.924}const at=nn((T/nt-1)*1.8,0,1);this.slip=ks(this.slip,at,17,t);const ct=Math.min(T,nt)*(1-this.slip*this.surface.loss),At=Math.max(0,E-l.redline-160),Xt=(h<.02?260:0)+Math.min(2700,At*1.4),j=(this.stalled?450:Xt)*S,V=.5*1.225*l.dragArea*this.speed**2,J=l.mass*9.81*.014*U,_t=c?l.mass*9.81*c.grade*U:0,Dt=c?Math.min(k,l.chassis.brakeForce*Ia(c.brake)):0,yt=this.speed;if(this.speed=Math.max(0,this.speed+(ct-V-J-j-Dt-_t)/l.mass*t),this.accel=(this.speed-yt)/t,s){const Gt=16.666666666666668;this.sprint===null&&this.speed>=Gt&&yt<Gt&&(this.sprint=r-t+t*(Gt-yt)/(this.speed-yt)),this.distance+=(yt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*nn((.2-yt)/(this.speed-yt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*So}}const he={...Ru,drives:Cu,weather:Ss},lc=400,cc={throttle:0,clutch:0,shift:0},Lu=(i,t,e)=>Math.max(t,Math.min(e,i));function Iu(i){const t=gn.rivalSetups.find(r=>i.year>=r.since&&i.hp>=r.minHp);if(!t)return _s;const{hp:e,grip:n,shiftTime:s}=t;return{..._s,hp:e,grip:n,shiftTime:s,torqueCurve:_s.torqueCurve.map(([r,o])=>[r,o*e/_s.hp])}}class Sl{constructor(t="beginner",e=bl,n=zn.id,s={venue:0,weather:0}){N(this,"mode");N(this,"conditions");N(this,"phase","staged");N(this,"time",-3);N(this,"player");N(this,"rival");N(this,"result",null);N(this,"events",[]);this.mode=t,this.conditions=s;const r=fn(n),o=he.weather[s.weather];this.player=new wo(Nn(e,r),o);const a=s.rival?fn(s.rival):Iu(r),c=s.power??1;this.rival=new wo({...Nn({},a),hp:a.hp*c,torqueCurve:a.torqueCurve.map(([l,h])=>[l,h*c])},o)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=cc){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const n=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const o of r){const{state:a}=o,c=a.distance,l=a.speed;if(a.update(t,a.finishTime===null?o.input:{...cc,clutch:1},o.mode,n&&(o.id==="player"||this.time>=.25),this.time,o.id,this.events),a.finishTime===null&&a.distance>=lc){const h=Lu((lc-c)/(a.distance-c),0,1);a.finishTime=this.time-t+t*h,a.trapSpeed=l+(a.speed-l)*h,this.events.push({type:"finish",car:o.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:o,trapSpeed:a,reaction:c,launchRpm:l,launchSlip:h,shiftGrades:d}=this.player,f=this.rival.finishTime,u=f===null||o<=f,g=(c??1/0)<=.28&&l>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(c??1/0)<=.55&&l>=2100&&h<.87?"GOOD":"POOR";let _="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?_=this.player.surface.help:h>=.61&&this.mode!=="beginner"?_="半クラッチとアクセルで空転を抑えると、発進が安定する。":(c??1/0)>.55?_="青信号に合わせて発進しよう。":l<2600?_="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?_="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?_="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?_="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(_="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):_="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:u,finishTime:o,sprint:this.player.sprint,trapSpeed:a,reaction:c,launchGrade:g,shiftGrades:[...d],prize:u?18e3:6500,advice:_,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Gh=Object.keys(Ue),hc="nr400-profile-v1",dc="nr400-story-v1",wl="nr400-active-slot-v1",xa=3,Hh={best:{},car:zn.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[he.starter],venue:0,weather:0,owned:[],tuning:{...bl},mode:"beginner",muted:!1,quality:"auto"};function Vh(i){return i===1?hc:`${hc}-slot-${i}`}function Wh(i){return i===1?dc:`${dc}-slot-${i}`}function ir(i){try{return localStorage.getItem(i)}catch{return null}}function Zr(i,t){try{return localStorage.setItem(i,t),!0}catch{return!1}}function Eo(i){const t=i&&typeof i=="object"?i:{},e={...bl};for(const n of Gh){const s=t[n];typeof s=="string"&&Ue[n].some(r=>r.id===s)&&(e[n]=s)}return e}function uc(i,t){const e=structuredClone(Hh);t&&(e.car=he.starter);try{const n=JSON.parse(ir(i)??"null");if(!n||!Object.hasOwn(Ys,n.mode)||!Array.isArray(n.owned)||!Number.isFinite(n.cash)||!n.best||typeof n.best!="object")return e;const s={...e,...n};s.tuning=Eo(n.tuning),ei.some(o=>o.id===s.car)||(s.car=e.car);const r=n.builds&&typeof n.builds=="object"&&!Array.isArray(n.builds)?n.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([o,a])=>[o,Eo(a)])),s.chapter=Number.isFinite(n.chapter)?Math.max(0,Math.floor(n.chapter)):0,s.roadChapter=Number.isFinite(n.roadChapter)?Math.max(0,Math.floor(n.roadChapter)):0,s.rallyChapter=Number.isFinite(n.rallyChapter)?Math.max(0,Math.floor(n.rallyChapter)):0,s.collection=Array.isArray(n.collection)?n.collection.filter(o=>typeof o=="string"):[he.starter],s.owned=n.owned.filter(o=>typeof o=="string"),s.best=n.best,s.cash=Math.max(0,n.cash),s}catch{return e}}function Du(i){const t=Vh(i),e=Wh(i);return{free:uc(t,!1),story:uc(e,!0),used:ir(t)!==null||ir(e)!==null}}const Rn=Array.from({length:xa},(i,t)=>Du(t+1));let Ks=Number(ir(wl)??1);(!Number.isInteger(Ks)||Ks<1||Ks>xa)&&(Ks=1);let Ne=Ks,Zt=!1;function sr(i){Zt=Kt&&i,Vn=void 0}const fc=new Map;function Xh(i,t){const e=$h(rt.car+"-"+i),n=fc.get(e)??null;return fc.set(e,t),n}let Kt=ir("nr400-play")==="story",rt=Kt?Rn[Ne-1].story:Rn[Ne-1].free;const Uu=()=>Rn[Ne-1].story.chapter,qh=()=>Rn[Ne-1].story.rallyChapter,Nu=()=>Rn[Ne-1].story.roadChapter;function $h(i){return Ne===1?i:`${i}-slot-${Ne}`}function pc(i){const t=Number.isInteger(i)&&i>=1&&i<=xa?Rn[i-1]:void 0,e=t?.story??Hh;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Fu(i){!Number.isInteger(i)||i<1||i>xa||(Zt=!1,Ne=i,rt=Kt?Rn[i-1].story:Rn[i-1].free,Vn=void 0,Zr(wl,String(i)))}const Bi=i=>he.prices[i],vi=i=>!Kt||rt.collection.includes(i),bn=()=>Kt?he.stages[rt.chapter]:void 0,Hi=()=>bn()??{weather:rt.weather,venue:rt.venue};function Ts(i=rt.car){const t=bn()?.group;return!t||t==="any"?!0:t==="starter"?i===he.starter:t==="bought"?i!==he.starter:t==="classic"?pr.some(e=>e.id===i):t==="show"?ws.some(e=>e.id===i):Math.floor((ei.find(e=>e.id===i)?.year??0)/10)*10===Number(t)&&!ws.some(e=>e.id===i)}function El(i){if(Zt=!1,i===Kt)return;const t=rt;Kt=i,rt=i?Rn[Ne-1].story:Rn[Ne-1].free,rt.muted=t.muted,rt.mode=t.mode,rt.quality=t.quality,Vn=void 0,Fn()}function ku(i){const t=Bi(i);return!Kt||vi(i)||!t||rt.cash<t?!1:(rt.cash-=t,rt.collection.push(i),Al(i),!0)}let Vn;function Fn(){const i=Kt?Wh(Ne):Vh(Ne),t=Zr(i,JSON.stringify(rt));return t&&(Rn[Ne-1].used=!0),Zr("nr400-play",Kt?"story":"free"),Zr(wl,String(Ne)),t}function Ma(i=rt.car){return rt.best[Yh(i)]??null}function Yh(i){const t=i===zn.id?rt.mode:i+"-"+rt.mode;return Hi().weather?t+"-w"+Hi().weather:t}function la(i){return i===rt.car?rt.tuning:Eo(rt.builds[i])}const Ou=[zn.id,"anzu","hakurei"];function Tl(){const i=Rn[Ne-1].free,t=Array.isArray(i.practiceCars)?i.practiceCars:[],e=[...new Set([...t,...Ou])].filter(n=>ei.some(s=>s.id===n)).slice(0,3);if(!e.includes(i.car)){const n=ei.find(r=>r.id===i.car)?.drive,s=e.findIndex(r=>ei.find(o=>o.id===r)?.drive===n);e[Math.max(0,s)]=i.car}return e}function Bu(i,t){if(Kt||!Number.isInteger(i)||i<0||i>2||!ei.some(s=>s.id===t))return;const e=Tl(),n=e.indexOf(t);n!==-1&&(e[n]=e[i]),e[i]=t,rt.practiceCars=e,e.includes(rt.car)?Fn():Kh(t)}function Al(i){if(!(!vi(i)||!ei.some(t=>t.id===i))){if(!Kt){const t=Tl();t.includes(i)||(t[t.indexOf(rt.car)]=i),rt.practiceCars=t}Kh(i)}}function Kh(i){rt.builds[rt.car]={...rt.tuning},rt.tuning={...la(i)},rt.car=i,Fn()}function zu(i){if(Zt){i.prize=0;const{venue:n,weather:s}=Hi();return{best:Xh(["drag",rt.mode,n,s].join("-"),i.finishTime),saved:!0}}const t=Ma();(!t||i.finishTime<t)&&(rt.best[Yh(rt.car)]=i.finishTime),Vn=void 0;const e=bn();return e&&i.victory&&Ts()&&(Vn=e,rt.chapter++,i.prize+=e.bonus),Kt||(i.prize=0),rt.cash+=i.prize,{best:t,saved:Fn()}}function jh(i,t){return!Kt||t==="stock"||rt.owned.includes(i+"/"+t)}function Da(i,t){const e=Ue[i].find(n=>n.id===t);if(e){if(Kt&&e.price>0&&!jh(i,t)){if(e.price>rt.cash)return;rt.cash-=e.price,rt.owned.push(i+"/"+t)}rt.tuning[i]=t,Fn()}}const Gu={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},Hu={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function Vu(i){let t=0;const e=Hu[i],n=[...i].map(o=>{const[a,c]=Gu[o],l=`<path transform="translate(${t})" d="${c}"/>`;return t+=a+1.4,l}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${n}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const Ua=new Map;function Wu(i){return Ua.has(i)||Ua.set(i,Vu(i)),Ua.get(i)}const Mi=i=>Number.isFinite(i)?i:0;function Xu(i){const t=Mi(i.car.speed),e=Math.abs(Mi(i.lateral)),n=Math.max(1,Mi(i.setup.grip)),s=Mi(i.slide),r=e/n;return i.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function qu(i){const t=Mi(i.car.speed),e=Mi(i.slide);return i.phase!=="running"?null:i.car.slip>.38&&t>1.2&&t<14&&!i.drifting?"SPIN":t<9?null:i.direction==="rally"&&i.drifting&&Math.abs(i.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(i.lateral)>.68*i.setup.grip&&i.advice?.brake&&t*3.6>i.advice.limit*1.1?"SKID":null}function $u(i){const t=i.player;return i.phase!=="racing"||Mi(t.speed)<2.6||Mi(t.slip)<.32?null:"SPIN"}function Yu(i){const e=(i.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),i.appendChild(e),e}class Zh{constructor(t,e){N(this,"kind");N(this,"bubble");N(this,"hideTimer");N(this,"cooldownUntil",0);N(this,"lastSignal","");N(this,"lastHits",0);N(this,"nextSide","left");this.kind=e,this.bubble=Yu(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update($u(t),this.nextSide))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=qu(t)??Xu(t));const n=t.lateral>=0?"left":"right";this.update(e,n)}update(t,e){if(!t){this.lastSignal="";return}if(t===this.lastSignal)return;const n=performance.now(),s=t==="HIT"||t==="DRIFT"||t==="SKID";t!=="HIT"&&n<this.cooldownUntil-(s?1120:0)||(this.lastSignal=t,this.show(t,e,n))}show(t,e,n){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.style.backgroundImage=Wu(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.cooldownUntil=n+1500,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},680),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,this.cooldownUntil=0,this.lastSignal="",this.lastHits=0,this.nextSide="left"}}const H=i=>document.querySelector(i),Is=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+i+"</svg>",Ku=Is('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),ju=Is('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),Jh=Is('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),ca=i=>Is('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(i?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),Zu=Is('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),Ju='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',Qh=Is('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),mc=Array.from({length:54},(i,t)=>"<i"+(t*9e3/54>=Pu?' class="red"':"")+"></i>").join(""),Qu=Array.from({length:10},(i,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function t0(){H("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${Ku}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${ju}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${ca(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${Jh}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${Zu}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${Ju}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${oc.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${mc}</div><div id="fill" class="segments">${mc}</div><div id="point" style="left:${oc/90}%"></div></div>
          <div class="numbers">${Qu}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const _i=i=>i.toFixed(3),gc=new Intl.NumberFormat("en-US"),Pe=(i,t)=>{i.textContent!==t&&(i.textContent=t)};class e0{constructor(){N(this,"time",H("#time"));N(this,"speed",H("#speed b"));N(this,"gear",H("#gear b"));N(this,"rpm",H("#rpm"));N(this,"fill",H("#fill"));N(this,"signal",H("#signal"));N(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));N(this,"status",H("#status"));N(this,"bubbles",new Zh(H("#hud"),"drag"));N(this,"feedback",H("#feedback"));N(this,"shift",H("#left"));N(this,"gas",H("#gas"));N(this,"hud",H("#hud"));N(this,"msg",H("#message"));N(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));N(this,"until",0);N(this,"stage","");N(this,"phase","");N(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",Pe(H("#pb b"),e?_i(e):"--.---"),this.hud.dataset.mode=t;const n=t!=="beginner";Pe(H("#leftWord"),n?"CLUTCH":"SHIFT UP"),H("#leftCaption").innerHTML=n?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",n?"クラッチと上下スワイプ変速":"シフトアップ"),H("#settings").innerHTML=Jh,H("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Pe(this.feedback,t),this.feedback.className=e?"positive":"negative",this.until=performance.now()+740}update(t,e){const n=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(Pe(this.time,_i(s)),Pe(this.speed,String(Math.round((t.result?.trapSpeed??n.speed)*3.6))),Pe(H("#gear em"),"全"+n.spec.gears.length+"速"),Pe(this.gear,n.shifting>0?"–":String(n.gear)),Pe(this.rpm,gc.format(Math.round(n.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-n.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:u},g)=>{const _=Math.min(400,g===0?n.distance:t.rival.distance);Pe(u,Math.floor(_)+" m"),f.style.width=_/4+"%"}),this.phase!==t.phase){this.phase=t.phase,H("#cars").hidden=t.phase!=="staged",H("#modes").hidden=t.phase!=="staged";const f=bn();Pe(H("#story"),Zt?"本番へ戻る ›":Kt?(f?"第"+(rt.chapter+1)+"章 "+(Ts()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+rt.cash.toLocaleString()+" ›":"ストーリーへ ›"),Pe(H("#conditions"),he.venues[t.conditions.venue].name+"  /  "+he.weather[t.conditions.weather].name+" ›"),Pe(H("#mountain"),Kt?"峠編 ›":"峠・周回 ›"),H("#hud").classList.toggle("practice",!Kt),H("#hud").classList.toggle("testing",Zt),H("#mountain").hidden=Zt,Pe(H("#cars b"),Zt?"再調整":"車種選択"),H("#cars").setAttribute("aria-label",Zt?"試走を終えて再調整":"車種選択"),Pe(H(".rival b"),f?.driver??"RIVAL"),Pe(H("#cars span"),n.spec.name),H("#point").style.left=n.spec.optimalRpm/90+"%",Pe(H("#shiftPoint b"),gc.format(n.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((u,g)=>u.classList.toggle("red",g*1e3>=n.spec.redline)),document.querySelectorAll(".segments").forEach(u=>Array.from(u.children).forEach((g,_)=>g.classList.toggle("red",_*9e3/54>=n.spec.redline))),t.phase==="countdown"&&(H("#settings").innerHTML=Qh,H("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",o=this.phase==="racing",a=this.phase==="countdown",c=r?"READY":a?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==c&&(this.stage=c,this.signal.hidden=!c,this.signal.className=o?"green":a?"count":"",this.lights.forEach((f,u)=>f.className=o||a&&u<4+Math.floor(t.time)?"on":""),Pe(this.status,c));const l=o&&n.gear<n.spec.gears.length&&n.rpm>n.spec.optimalRpm-470&&!n.shifting&&!n.stalled;l!==this.shiftNow&&(this.shiftNow=l,this.hud.classList.toggle("shiftNow",l)),this.hud.classList.toggle("redline",n.rpm>=n.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||n.shifting>0),t.mode!=="beginner"?(Pe(H("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Pe(H("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Pe(H("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":n.stalled?"エンスト　クラッチ ＋ アクセル":a&&h?"青でクラッチを離す":o&&h&&n.speed<1&&e.clutch>.9?"クラッチを離す":l?"SHIFT UP":o&&n.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&n.speed<1?"アクセルを長押し":"";Pe(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||a||t.phase==="finished",H("#rush").style.opacity=String(Math.max(0,(n.speed-27)/90))}}const Jr=-1,To=-2,Ao=-3,yn=[...Oh].sort((i,t)=>i.year-t.year).concat(ws,pr,ga),Qr=i=>ws.some(t=>t.id===i.id)?Jr:pr.some(t=>t.id===i.id)?To:ga.some(t=>t.id===i.id)?Ao:Math.floor(i.year/10)*10,ji=[...new Set(yn.map(Qr))];class n0{constructor(t,e,n,s){N(this,"view");N(this,"finish");N(this,"click");N(this,"trial");N(this,"page",document.createElement("section"));N(this,"road",!1);N(this,"swap");N(this,"previewCar",yn[0]);N(this,"index",0);N(this,"confirmBuy",!1);N(this,"activeEra",0);N(this,"lastSeen",new Map);N(this,"angle",.954);N(this,"elevation",2.225);N(this,"lastY",0);N(this,"spinning",!1);N(this,"lastDraw",0);N(this,"pointer",-1);N(this,"last",0);N(this,"dirty",!0);N(this,"canvas");N(this,"opened",!1);this.view=t,this.finish=e,this.click=n,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div>`,H("#game").append(this.page),H("#exitCars").onclick=()=>this.close(!1),H("#chooseCar").onclick=()=>this.close(!0),H("#tryCar").onclick=()=>{!Kt||!vi(yn[this.index].id)||(this.close(!0),this.trial())},H("#turnL").onclick=()=>this.rotate(-Math.PI/4),H("#turnR").onclick=()=>this.rotate(Math.PI/4),H("#autoSpin").onclick=()=>this.spin(!this.spinning),H("#resetView").onclick=()=>this.resetView(),H("#turn").querySelectorAll("[data-angle]").forEach(r=>r.onclick=()=>{this.resetView(),this.angle=Number(r.dataset.angle)*Math.PI/180});for(const r of ji){const o=document.createElement("button");o.textContent=r===Jr?"SHOW":r===To?"CLASSIC":r===Ao?"FUTURE":r+"s",o.setAttribute("aria-label",r===Jr?"モーターショーのコンセプトカー":r===To?"クラシックカー":r===Ao?"未来のGTコンセプト":r+"年代"),o.onclick=()=>{this.showEra(r),o.blur()},H("#eras").append(o)}this.canvas=H("#spinZone"),this.canvas.onpointerdown=r=>{this.pointer===-1&&(this.spin(!1),this.lastY=r.clientY,this.pointer=r.pointerId,this.last=r.clientX,this.canvas.setPointerCapture(r.pointerId))},this.canvas.onpointermove=r=>{r.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(r.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=r.clientY,this.rotate((r.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=r.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",r=>{if(this.opened&&["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(r.code)){if(r.stopImmediatePropagation(),r.preventDefault(),r.repeat)return;if(r.code==="KeyQ"&&this.rotate(-Math.PI/4),r.code==="KeyE"&&this.rotate(Math.PI/4),r.code==="KeyT"&&this.spin(!this.spinning),r.code==="Home"&&this.resetView(),r.code==="Escape"&&this.close(!1),(r.code==="Enter"||r.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),r.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),r.code==="ArrowUp"||r.code==="ArrowDown"){const o=ji.indexOf(this.activeEra)+(r.code==="ArrowDown"?1:-1);this.showEra(ji[(o+ji.length)%ji.length])}(r.code==="ArrowLeft"||r.code==="ArrowRight")&&this.set((this.index+yn.length+(r.code==="ArrowLeft"?-1:1))%yn.length)}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),H("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=H("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,n=!1,s){if(this.swap=s,this.road=n,this.opened=!0,this.page.hidden=!1,H("#hud").hidden=!0,H("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",Kt),e)return this.set(Math.max(0,yn.findIndex(r=>r.id===e)));if(t)return this.showEra(Jr);this.set(Math.max(0,yn.findIndex(r=>rt.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??yn.findIndex(e=>Qr(e)===t))}tabs(t){this.activeEra=t,Array.from(H("#eras").children).forEach((n,s)=>n.setAttribute("aria-pressed",String(t===ji[s])));const e=H("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),yn.forEach((n,s)=>{if(Qr(n)!==t)return;const r=document.createElement("button");r.dataset.id=n.id,Kt&&r.classList.toggle("eligible",!this.road&&Ts(n.id)),r.style.setProperty("--body-color",n.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(n.id)}"><div><small>${Kt?vi(n.id)?"所有済み":"¥"+Bi(n.id).toLocaleString():n.year+" / "+n.drive}</small><strong>${n.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=yn[t],n=Nn(la(e.id),e),s=Ma(e.id);this.previewCar=n;const r=Qr(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),H("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+yn.length;const o=Bi(e.id),a=H("#chooseCar"),c=vi(e.id);H("#tryCar").hidden=!Kt||!c,a.disabled=!c&&rt.cash<o,a.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":c?"この車で走る <b>»</b>":a.disabled?"あと ¥"+(o-rt.cash).toLocaleString()+" 必要":"購入して乗る　¥"+o.toLocaleString(),Kt?(H("#carCount").textContent="¥"+rt.cash.toLocaleString(),H("#garage header span").textContent="所有 "+rt.collection.length+" 台"):H("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(H("#lineup").children).forEach(l=>l.setAttribute("aria-pressed",String(e.id===l.getAttribute("data-id")))),H("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${r<0?"<small>ゲーム仕様</small>":""}${la(e.id).tireWidth!=="stock"?"<small>幅 "+n.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${Kt&&!this.road&&bn()?"<em>"+(Ts(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(vi(e.id)?"所有済み":"¥"+Bi(e.id).toLocaleString())+"<br>"+bn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",n.drive,"純正"+e.gears.length+"速 / 装着"+n.gears.length+"速"],["排気量",n.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(n.hp),"HP"],["最大トルク",zh(n),"Nm"],["車両重量",n.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",va(n).toFixed(2),"kg/HP"],["シフト目安",n.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?_i(s):"--.---","s"]].map(([l,h,d])=>`<div><dt>${l}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){if(this.spinning){const t=performance.now(),e=t-this.lastDraw;if(e<30&&!this.dirty)return;this.angle+=Math.min(72,e)*413e-6,this.lastDraw=t}else if(!this.dirty)return;this.view.preview(this.previewCar,this.angle,this.elevation),this.dirty=!1}close(t){const e=yn[this.index];if(t&&!vi(e.id)){if(rt.cash<Bi(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,H("#chooseCar").textContent="¥"+Bi(e.id).toLocaleString()+" で購入を確定";return}if(!ku(e.id))return}else t&&!this.swap&&Al(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,H("#hud").hidden=!1,H("#shade").hidden=!1;const n=this.swap;this.swap=void 0,n?n.finish(t?e.id:void 0):this.finish()}}const i0="./previews/shiden.webp",s0="./previews/fuji.webp",r0="./previews/kiri.webp",a0="./previews/nagi.webp",o0="./previews/anzu.webp",l0="./previews/yoimi.webp",c0="./previews/hakurei.webp",h0="./previews/kagero.webp",d0="./previews/homura.webp",u0="./previews/wakaba.webp",f0="./previews/ibuki.webp",p0="./previews/akari.webp",m0="./previews/seto.webp",g0="./previews/enrai.webp",v0="./previews/momo.webp",_0="./previews/reika.webp",x0="./previews/sora.webp",M0="./previews/hayate.webp",y0="./previews/tsuki.webp",b0="./previews/guren.webp",S0="./previews/aerolithe.webp",w0="./previews/firebird.webp",E0="./previews/marzal.webp",T0="./previews/rx500.webp",A0="./previews/hpx.webp",R0="./previews/blitzen.webp",C0="./previews/s76.webp",P0="./previews/t35.webp",L0="./previews/ssk.webp",I0="./previews/blower.webp",D0="./previews/lumen.webp",U0="./previews/altair.webp",N0="./previews/astra.webp",F0="./previews/halo.webp",k0="./previews/zenith.webp",td={shiden:i0,fuji:s0,kiri:r0,nagi:a0,anzu:o0,yoimi:l0,hakurei:c0,kagero:h0,homura:d0,wakaba:u0,ibuki:f0,akari:p0,seto:m0,enrai:g0,momo:v0,reika:_0,sora:x0,hayate:M0,tsuki:y0,guren:b0,aerolithe:S0,firebird:w0,marzal:E0,rx500:T0,hpx:A0,blitzen:R0,s76:C0,t35:P0,ssk:L0,blower:I0,lumen:D0,altair:U0,astra:N0,halo:F0,zenith:k0};class O0{constructor(t,e,n,s){N(this,"host");N(this,"drive");N(this,"back");N(this,"swap");N(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=n,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){El(!1);const n=Tl();this.setVisible(!0);const s=n.map((r,o)=>{const a=fn(r),c=Nn(la(r),a);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][o]}">
        <button class="test-car" data-drive="${r}" ${r===rt.car?'aria-current="true"':""} aria-label="${a.name}で試走">
          <span class="test-top"><b>${c.drive}</b><small>${a.year}　/　${c.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${td[r]}"></span>
          <strong>${a.name}</strong>
          <span class="test-stats"><span>${Math.round(c.hp)} <small>HP</small></span><span>${c.mass.toLocaleString("en-US")} <small>kg</small></span><span>${va(c).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${o}" aria-label="${a.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${ei.length}台から入れ替え可能</span><span>セーブ 0${Ne}　/　練習用</span></footer>
      </div>`,H("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,o)=>{r.onclick=()=>{Al(n[o]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,o)=>{r.onclick=()=>this.swap(o,n[o],()=>this.open(t,o))}),this.choices[e??n.indexOf(rt.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const B0=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],z0=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],ed=B0,nd=z0;function G0(i,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(i.minDrift??0)&&(i.limit===null||t.total<=i.limit)&&(i.maxHits===null||t.hits<=i.maxHits)}const H0='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',V0='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',W0='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',Na=i=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i+"</svg>",X0=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span></div>
    <button class="episode" id="storyDrag">${Na(H0)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${Na(V0)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${Na(W0)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class q0{constructor(t,e){N(this,"page",document.createElement("section"));N(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=X0,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new O0(this.page,t,()=>this.open(),(n,s,r)=>{e(n,s,()=>{this.open(),r()})}),H("#storyDrag").onclick=()=>t("drag"),H("#storyRoad").onclick=()=>t("road"),H("#storyRally").onclick=()=>t("rally"),H("#practiceRally").onclick=()=>this.picker.open("practiceRally"),H("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),H("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),H("#slotList").onclick=n=>{const s=n.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",n=>{if(!(!this.active||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),!n.repeat)){if(this.picker.active)return this.picker.key(n);["Digit1","Digit2","Digit3"].includes(n.code)&&this.select(Number(n.code.slice(-1))),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(n.preventDefault(),this.select(1+(Ne-1+(n.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Fu(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=pc(Ne),e=(n,s)=>n>=s.length?"全章クリア　/　クリア後の世界":(n?"続きから　":"")+"第"+(n+1)+"章　"+s[n].title;H("#dragHeadline").textContent=e(t.chapter,he.stages),H("#rallyHeadline").textContent=e(qh(),ed),H("#roadHeadline").textContent=e(t.roadChapter,nd),H("#slotList").innerHTML=[1,2,3].map(n=>{const s=pc(n),r=fn(s.car);return`<button data-slot="${n}" aria-pressed="${n===Ne}"><strong>0${n}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),H("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,H("#game").hidden=!1}}const $0="Feature",Y0={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},K0={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},id={type:$0,properties:Y0,geometry:K0},dn=2240,Fa=Math.PI*2,vc=63710088e-1*Math.PI/180,_c=id.geometry.coordinates;function j0(i,t){return Math.hypot(t.x-i.x,t.z-i.z)}function xc(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+j0(i[e-1],i[e]));return t}function Mc(i,t,e){let n=0,s=t.length-1;for(;s-n>1;){const c=n+s>>1;t[c]<=e?n=c:s=c}const r=i[n],o=i[s],a=(e-t[n])/(t[s]-t[n]);return{x:r.x+(o.x-r.x)*a,z:r.z+(o.z-r.z)*a}}function Z0(){const[i,t]=_c[0],e=vc*Math.cos(t*Math.PI/180),n=_c.map(([w,M])=>({x:(w-i)*e,z:(t-M)*vc})),s=xc(n),r=s.at(-1);let o=0,a=0;for(let w=1;w<n.length;w++){const M=s[w]-s[w-1];M>a&&(a=M,o=(s[w]+s[w-1])/2)}const c=Array.from({length:dn},(w,M)=>Mc(n,s,(o+M*r/dn)%r)),l=24,h=Array.from({length:l*2+1},(w,M)=>Math.exp(-.5*((M-l)/8)**2)),d=h.reduce((w,M)=>w+M,0),f=c.map((w,M)=>{let v=0,y=0;for(let R=0;R<h.length;R++){const C=c[(M+R-l+dn)%dn];v+=C.x*h[R],y+=C.z*h[R]}return{x:v/d,z:y/d}});f.push(f[0]);const u=xc(f),g=u.at(-1),_=dn/g,m=Array.from({length:dn},(w,M)=>Mc(f,u,M/_)),p=m.map((w,M)=>{const v=m[(M+dn-1)%dn],y=m[(M+1)%dn];return Math.atan2(y.x-v.x,v.z-y.z)}),S=p[0],E=p.map((w,M)=>{if(M===0)return 0;const v=w-p[M-1];return Math.atan2(Math.sin(v),Math.cos(v))});for(let w=1;w<E.length;w++)E[w]+=E[w-1];const x=m[0],P=Math.cos(S),b=Math.sin(S),A=m.map(({x:w,z:M},v)=>{const y=v===0?E[dn-1]-Fa:E[v-1],R=v===dn-1?Fa:E[v+1],C=_*(w-x.x),T=_*(M-x.z);return{x:C*P+T*b,z:-C*b+T*P,y:0,heading:E[v],grade:0,k:(R-y)/2}});return A.push({...A[0],heading:Fa}),A}const Rl=Z0();function J0(){const i=[];let t=0,e=0,n=0;for(let s=0;s<=dn;s++){const r=Rl[s].k,o=Math.abs(r)>=.0014,a=o&&Math.sign(r)===Math.sign(e);e&&(s-n>12||o&&!a)&&(n-t>=8&&Math.abs(e)>=.0022&&i.push({start:t,end:n+1,k:e}),e=0),o&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),n=s)}return i}const Q0=J0(),sd=1800,yc=5.6,Os=4.8,tf=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],Zs=tf.map(([i,t,e])=>({start:i,end:i+t,k:e*Math.PI/180/(t-19)}));function bc(i){for(const{start:t,end:e,k:n}of Zs){if(i<=t||i>=e)continue;const s=Math.min(1,Math.min(i-t,e-i)/19);return n*s**2*(3-2*s)}return 0}function Sc(i){return .005+.023*Math.sin(i/80)+.014*Math.sin(i/39)+.01*Math.cos(i/21)}function ef(){const i=[];let t=0,e=0,n=0,s=0;for(let r=0;r<=sd;r++){i.push({x:t,y:e,z:n,heading:s,k:bc(r),grade:Sc(r)});const o=Sc(r+.5),a=1/Math.hypot(1,o),c=bc(r+.5)*a;t+=a*Math.sin(s+c/2),e+=a*o,n-=a*Math.cos(s+c/2),s+=c}return i}const nf=ef(),Si=1500,Cl=1200,sf=3.9,Ge=(i,t,e)=>Math.min(e,Math.max(t,i)),rf=i=>i*i*(3-2*i),af=3,wc=48,ka=8.5,Ec=.0015,Tc=.25,rd=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],Ac=[[104,126,100],[268,82,-44],[396,164,124]],ad=[...Ac,...Ac.map(([i,t,e])=>[i+Cl/2,t,e])];function Rc(i,t=!1){for(const[e,n,s]of t?ad:rd){const r=Math.min(i-e,e+n-i);if(r<=0)continue;const o=Math.min(23,t?Math.round(n*.2):n*.2);return s*Math.PI/180/(n-o)*rf(Math.min(r/o,1))}return 0}function Cc(i){return .071+.024*Math.sin(i/121)+.016*Math.cos(i/52)+.007*Math.sin(i/26)}function od(i=!1){const t=[];let e=0,n=0,s=0,r=0;for(let o=0;o<=(i?Cl:Si);o++){const a=Rc(o,i),c=i?0:Cc(o);t.push({x:e,y:n,z:s,k:a,grade:c,heading:r});const l=i?0:Cc(o+.5),h=1/Math.hypot(1,l),d=Rc(o+.5,i)*h;e+=h*Math.sin(r+d/2),n+=h*l,s-=h*Math.cos(r+d/2),r+=d}return t}const ld=od(),of=od(!0);function mr(i){return i==="east"?Rl:i==="bay"?of:i==="rally"?nf:ld}const lf=ld[Si].y;function kn(i,t){const e=mr(t),n=e.length-1,s=t!=="down",o=t==="bay"||t==="east"?Math.floor(i/n):0,a=s?i-o*n:n-i,c=Ge(Math.floor(a),0,n-1),l=a-c,h=e[c],d=e[c+1],f=s?1:-1;return{x:h.x+(d.x-h.x)*l,y:h.y+(d.y-h.y)*l,z:h.z+(d.z-h.z)*l,heading:h.heading+(d.heading-h.heading)*l+(s?0:Math.PI)+o*Math.PI*2,grade:f*(h.grade+(d.grade-h.grade)*l),k:f*(h.k+(d.k-h.k)*l)}}function cf(i,t=0){const{chassis:e,mass:n}=i,s=_a(i),r=n*e.yawRadius**2,o=Ge(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),a=i.grip*Es(i,Ss[t])*e.cornerGrip*(1265/n)**.275*Ss[t].grip,c=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:o,mu:a,grip:9.81*a*c,braking:Math.min(9.81*a,e.brakeForce/n)}}class hf{constructor(t,e,n=0,s=!0){N(this,"spec");N(this,"direction");N(this,"weather");N(this,"assisted");N(this,"loop");N(this,"lapLength");N(this,"length");N(this,"car");N(this,"setup");N(this,"phase","ready");N(this,"time",0);N(this,"progress",0);N(this,"offset",0);N(this,"headingError",0);N(this,"yaw",0);N(this,"lateral",0);N(this,"wheelAngle",0);N(this,"steering",0);N(this,"contact",0);N(this,"hits",0);N(this,"peakG",0);N(this,"vmax",0);N(this,"slide",0);N(this,"gas",0);N(this,"brake",0);N(this,"driftAngle",0);N(this,"drifting",!1);N(this,"driftPoints",0);N(this,"driftBonus",0);N(this,"line");N(this,"lock",0);N(this,"climbThrottle",1);N(this,"impacted",!1);N(this,"driftCornerMetres",0);N(this,"driftCorner",-1);N(this,"pullTime",0);N(this,"driftReady",!1);N(this,"counterTime",0);N(this,"scoring",!1);N(this,"eastSpeedPlan");N(this,"events",[]);N(this,"splits",[]);N(this,"turns");this.spec=t,this.direction=e,this.weather=n,this.assisted=s;const r=Ss[n],o=e==="rally"?.91:1;this.car=new wo(t,e==="rally"?{...r,grip:r.grip*o,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=cf(t,n),this.setup.mu*=o,this.setup.grip*=o,this.setup.braking*=o,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?dn:e==="bay"?Cl:e==="rally"?sd:Si,this.length=this.lapLength*(this.loop?2:1);const c=(e==="east"?Q0:e==="rally"?Zs:(e==="bay"?ad:rd).map(([l,h])=>{const d=e==="down"?Si-l-h:l;return{start:d,end:d+h,k:kn(d+h/2,e).k}})).map(l=>({...l,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(l.k))})).sort((l,h)=>l.start-h.start);this.turns=this.loop?c.concat(c.map(l=>({...l,start:l.start+this.lapLength,end:l.end+this.lapLength}))):c,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Ss[n].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),n=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let o=this.length;o>=0;o--){const a=Math.abs(Rl[o%this.lapLength].k);r=Math.min(r+2*s,n/Math.max(a,1e-6)),e[o]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?Si-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return kn(this.progress,this.direction)}get total(){return this.time+this.hits*af-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=ka||this.driftCornerMetres>=wc&&Zs[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=Tc?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>Ec?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const a=Math.floor(this.progress),c=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),l=Math.min(this.eastSpeedPlan[a],this.eastSpeedPlan[c]),h=this.car.speed>l*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(l,80):t.speed)*3.6),dist:Math.round(e)}}const n=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*n),r=this.brake>.08,o=t.speed*(r?.96:1.025);return{brake:this.car.speed>o&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,n,s,r,o){const a=Math.sign(n),c=Ge(this.steering*2.2,-1,1),l=s&&e>6&&Math.abs(c)>.22,h=e>ka&&Math.abs(n)>Ec&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&c*a>.22:(!h||this.driftAngle*a<.09)&&(this.driftReady=!1),s||!this.driftReady||r*a>.1?this.counterTime=0:this.steering*a<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,f=l?c*(.31+o*.12):d?a*(.19+this.gas*.075):0,u=l?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(f-this.driftAngle)*(1-Math.exp(-t*u)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const n=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=Ge(e.brake,0,1),this.gas=Ge(e.gas,0,1)*(1-this.brake),this.steering+=(Ge(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,o=n.speed,a=this.phase==="running",c=this.direction==="rally",l=c&&a&&!!e.handbrake,h=a?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&a&&r.grade>.06&&n.speed<11;this.climbThrottle=d?Ge(this.climbThrottle+(.15-n.slip)*t*2.8,.16,1):1;const f=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),u=this.assisted&&Math.abs(r.k)>.001?f:1,g=l?.17:0;if(n.update(t,{throttle:Math.min(this.gas*(l?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",a,this.time,"player",this.events,{grade:a?r.grade:0,brake:Math.max(this.brake*u,g),lateral:this.lateral}),!a)return;if(c&&Math.abs(this.offset)>Os){const Y=Ge((Math.abs(this.offset)-Os)/(yc-Os),0,1);n.speed*=Math.exp(-t*(.24+.66*Y))}const _=(o+n.speed)*.5,m=this.setup,p=this.spec.chassis.wheelbase,S=m.grip/Math.hypot(1,r.grade),E=_a(this.spec),x=c&&this.updateDrift(t,_,r.k,l,e.steer,E.rearTorque),P=Ge((n.accel+9.81*r.grade)/S,-1,1),b=P**2*(P<0?.9:.93-.39*E.rearTorque),A=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),w=S*Math.sqrt(Math.max(.085,1-b))*(1-n.slip*.21)*(A&&x?1.1:1),M=kn(this.progress+Math.min(12,_*.24),this.direction),v=Math.min(.42,1.48*p*S/Math.max(145,_**2));let y=Math.tan(v*this.steering+this.driftAngle*.36)/p;if(this.assisted){const Y=M.k/(1-M.k*this.offset),nt=Math.max(5.6,_*.58),at=Math.abs(e.steer)<.055?0:Ge(e.steer,-1,1),ct=this.line??this.offset,At=c&&(l||this.drifting),Xt=Math.min(_*.32,4.5)*at*t*(At?.16:1),j=c?Os+.25:3.05;this.line=Ge(ct+Xt,-j,j);const V=(this.line-ct)/Math.max(.001,t*_),J=2.08*(this.line-this.offset)/nt**2+(1.33*V-2.28*this.headingError)/nt;y=Y+J}this.assisted&&c&&Math.abs(this.driftAngle)>.035&&(y+=this.driftAngle*.12/Math.max(8,_)),this.wheelAngle=Ge(Math.atan(p*y),-.49,.49);const R=_*Math.tan(this.wheelAngle)/p,C=w/Math.max(_,.7),T=m.response*(1+_/99)*(1+Math.max(0,P)*(.24-.2*E.rearTorque));this.yaw+=(Ge(R,-C,C)-this.yaw)*(1-Math.exp(-t/T)),this.yaw=Ge(this.yaw,-C,C),this.lateral=_*this.yaw,this.slide=Ge(Math.max((Math.abs(R)-C)*_/S,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,n.speed);const D=_*Math.cos(this.headingError)/(1-r.k*this.offset),U=D/Math.hypot(1,r.grade);this.headingError=Ge(this.headingError+(this.yaw-r.k*U)*t,-.68,.68),this.offset+=_*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const G=c?yc:sf;if(Math.abs(this.offset)>G){const Y=Math.sign(this.offset);this.impacted||(n.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),n.speed*=Math.exp(-1.15*t),this.offset=Y*G,this.headingError=-Y*.082,this.yaw=r.k*n.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<G-.46&&(this.impacted=!1);if(this.scoring=!1,c&&A&&x&&!l&&this.gas>Tc&&_>ka&&this.contact===0&&Math.abs(this.offset)<Os-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const Y=Zs.findIndex(({start:ct,end:At})=>this.progress>=ct&&this.progress<At);this.driftCorner!==Y&&(this.driftCorner=Y,this.driftCornerMetres=0);const nt=Math.min(D*t,wc-this.driftCornerMetres);this.scoring=nt>0;const at=Ge((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=nt,this.driftPoints+=nt*(2+5*at),this.driftBonus+=nt*(.007+.014*at)}this.progress+=D*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(D,.001),this.progress=this.length,this.phase="finished");const k=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=k&&this.splits.push(this.time-(this.progress-k)/Math.max(D,.001))}}const Bs=i=>{const t=Math.round(Math.max(0,i)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},cd=i=>[Math.round((i.x*.7-i.z*.714)*.1),Math.round((i.z*.7+i.x*.714)*.1)],Oa={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function df(i){const e=mr(i).filter((o,a)=>a%5===0).map(cd),n=e.map(o=>o[0]),s=e.map(o=>o[1]);return`<svg id="passMap" viewBox="${[Math.min(...n)-6,Math.min(...s)-6,Math.max(...n)-Math.min(...n)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const uf=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pSound"></button><button id="pPause" aria-label="一時停止">${Qh}</button><button id="pLeave">タイトル</button></div>
  </header>
  <div id="pLine"><i></i></div>
  <div id="pStart">
    <button id="pChapter" hidden></button><div class="p-course"><button id="pHill">峠</button><button id="pBay">湾岸</button><button id="pEast">鈴鹿東</button><button id="pRally">ラリー</button></div><div class="p-config">
      <button id="pDirection"></button>
      <button id="pWeather"></button>
      <button id="pAssist"></button>
    </div>
    <div class="p-name"><small id="pMode"></small><button id="pCars" aria-label="車種選択"></button><button id="pTune">チューニング ›</button><div id="pStats"></div><div id="pBest"></div></div>
    <div id="pIntro"><button id="pGo">スタート　<span>▶</span></button><div id="pHelp"></div></div>
  </div>
  <div id="pLive" hidden>
    <div id="pDrift" hidden><label>DRIFT</label><b></b><em></em><i></i></div>
    <div id="pNavi"><b></b><span></span></div>
    <div id="pDist"></div><div id="pForce"></div><div id="pAlert"></div>
    <div id="pDial"><div id="pRev"><i></i></div><div><b id="pGear"></b><strong id="pSpeed"></strong><small>km/h</small></div></div>
  </div>
  <div id="pTrack"><div id="pMap"></div><small id="pAlt"></small></div>
  <div id="pCredit" hidden><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · <a id="pData" download="suzuka-east.json">ODbL ↧</a></div>
  <div class="p-pads"><button id="pLeft" aria-label="左へ"><i></i><small>A / ←</small></button><button id="pRight" aria-label="右へ"><i></i><small>D / →</small></button></div>
  <div class="p-pedals"><button hidden id="pHand" aria-label="サイドブレーキ">サイド <small>SHIFT</small></button><button id="pBrake">ブレーキ<small>S / ↓</small></button><button id="pGas">アクセル<small>SPACE / ↑</small></button></div>
  <div id="pBrief" role="dialog" aria-modal="true" aria-labelledby="pText" hidden><section>
    <div id="pText"></div>
    <div class="p-chapter-buttons"><button id="pHome">タイトル</button><button id="pContinue">走行準備へ　›</button></div>
  </section></div>
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class ff{constructor(t,e,n){N(this,"view");N(this,"audio");N(this,"actions");N(this,"active",!1);N(this,"paused",!1);N(this,"page",document.createElement("section"));N(this,"run");N(this,"direction","up");N(this,"weather",0);N(this,"assist",!0);N(this,"budget",0);N(this,"acc",0);N(this,"keys",new Set);N(this,"touches",new Map);N(this,"padState",0);N(this,"padPresent",!1);N(this,"stageIndex",-1);N(this,"rallyBook",!1);N(this,"best",0);N(this,"bubbles");N(this,"dots");this.view=t,this.audio=e,this.actions=n,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=uf,H("#game").append(this.page),this.bubbles=new Zh(H("#pLive"),"road"),H("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(id));const s=(r,o)=>{H("#p"+r).onclick=()=>{this.audio.unlock(),o()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),n.cars()});for(const[r,o]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=o,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Zt?this.official():this.brief()),s("Home",()=>this.exit()),s("Continue",()=>{H("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Zt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const o=H("#p"+r);o.onpointerdown=a=>{a.button!==0||this.paused||(a.preventDefault(),o.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,r),r==="Gas"&&this.start())},o.onpointermove=a=>{if(!this.touches.has(a.pointerId))return;const c=o.parentElement.getBoundingClientRect(),l=(a.clientX-c.left)/c.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&a.clientY<c.top+c.height*.09){this.touches.set(a.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(a.pointerId,h?l<.45?"Left":l>.55?"Right":"":l<.46?"Brake":"Gas")},o.onpointercancel=o.onpointerup=o.onlostpointercapture=a=>{this.touches.delete(a.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const o=r.code;if(!H("#pBrief").hidden){o==="Tab"&&(r.preventDefault(),H(r.target===H("#pContinue")?"#pHome":"#pContinue").focus({preventScroll:!0})),o==="Escape"&&this.exit(),o==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),H("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(o)&&!(o==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(o==="KeyR")return this.retry();if(o==="KeyM")return this.sound();if(o==="KeyP"||o==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Zt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){o==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(o),["Space","KeyW","ArrowUp","Enter"].includes(o)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get book(){return this.rallyBook?ed:nd}get progress(){return this.rallyBook?qh():Nu()}get stage(){return Kt?this.book[this.stageIndex]:void 0}bestKey(){return $h(["nr-pass-v1",Kt?"story":"free",rt.car,this.direction,this.weather,+this.assist].join("-"))}sound(){this.actions.sound(),H("#pSound").innerHTML=ca(rt.muted),H("#pSound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=Kt&&t==="rally",this.stageIndex=Kt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(Kt?0:Hi().weather),this.active=!0,this.reset(),Kt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,sr(!1),this.actions.tune()}official(){sr(!1),this.reset()}setup(){if(Zt)return this.tune();if(Kt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,n=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");H("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${n}</div>
      <b>${t?Oa[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+he.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${fn(rt.car).name}　/　所有 ${rt.collection.length} 台　　所持金 ¥${rt.cash.toLocaleString("ja-JP")}</div>`,H("#pBrief").hidden=!1,H("#pContinue").focus({preventScroll:!0})}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),H("#pBrief").hidden=!0,H("#pChapter").hidden=!t,H("#pLeave").textContent=H("#pExit").textContent=Zt?"本番に戻る":"タイトル",H("#pAgain").textContent=Zt?"再試走":"リトライ",H("#pCars").disabled=Zt,H("#pTune").textContent=Zt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,H("#pDrift").hidden=H("#pHand").hidden=!e,H(".p-course").hidden=!!t||this.rallyBook,H("#pWeather").hidden=!!t,t&&(H("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Zt&&t&&(H("#pChapter").textContent="試走中　／　賞金・記録なし"),H("#pSetup").textContent=Zt?"チューニング":t?"走行準備へ":"コース設定",H("#pAgain").hidden=!1,H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!0,H("#pLive").hidden=H("#pDialog").hidden=H("#pPause").hidden=!0,H("#pLeave").hidden=H("#pStart").hidden=!1,this.acc=0,this.budget=1;const n=this.run=new hf(Nn(rt.tuning,fn(rt.car)),this.direction,this.weather,this.assist);H("#pMap").innerHTML=df(this.direction),this.dots=this.page.querySelector("#carDot"),H("#pTitle").textContent=(Zt?"試走　":"")+Oa[this.direction],H("#pMode").textContent=(Zt?"試走　":Kt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":n.loop?"CIRCUIT　 /　"+(n.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[o,a]of[["Hill",!n.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])H("#p"+o).setAttribute("aria-pressed",String(a));H("#pCredit").hidden=this.direction!=="east",H("#pDirection").hidden=n.loop||!!t||e;const s=n.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}H("#pSound").innerHTML=ca(rt.muted),H("#pSound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ"),H("#pCars").textContent=s.name+(Zt?"":"　›"),H("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+va(s).toFixed(2)+" kg/HP　回頭 "+Math.round(n.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",H("#pBest").textContent="BEST　"+(this.best?Bs(this.best):"—"),H("#pRoute").textContent=(e?"RALLY SS":n.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+he.weather[this.weather].name,H("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(lf)+" m",H("#pWeather").textContent="天候　"+he.weather[this.weather].name+" ›",H("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",n.loop),H("#pClock").textContent=Bs(0),this.pin(this.page.querySelector("#destination"),r||e?n.lapLength:0),this.update()}help(){if(this.direction==="rally"){H("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}H("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!H("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),H("#pStart").hidden=H("#pLeave").hidden=!0,this.page.classList.add("live"),H("#pLive").hidden=H("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){this.clear(),!(this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")&&(this.paused=!0,this.audio.pause(!0),H("#pDialog").hidden=H("#pResume").hidden=!1,H("#pSummary").innerHTML="<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2>")}resume(){this.audio.pause(!1),this.paused=!1,H("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,n=this.stage,s=!!n&&G0(n,t);this.audio.beep(n&&!s?"lose":"win");const r=!Zt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?rt.rallyChapter++:rt.roadChapter++);const o=Kt&&!Zt?he.rewards[this.direction]+(t.hits===0?he.rewards.clean:0)+(r?n.bonus:0):0;n&&this.progress>this.stageIndex&&(H("#pAgain").hidden=!0,H("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),rt.cash+=o;const a=Zt?Xh(this.bestKey(),t.total):null;let c=Zt||Fn();if(e&&!Zt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{c=!1}H("#pDialog").hidden=!1,H("#pResume").hidden=!0;const l=Zt?a:this.best,h=c?l?(Zt?"前回の試走比　":"前のベスト比　")+(t.total>=l?"+":"−")+Math.abs(t.total-l).toFixed(3)+" 秒":Zt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",f=t.splits.map((m,p)=>`<span>${t.loop?"L":"S"}${p+1} <b>${(m-(t.splits[p-1]||0)).toFixed(2)}</b></span>`).join(""),u=d&&t.driftPoints<(n?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",g=Zt?"試走結果　／　賞金・章・本番記録に影響なし":Kt?"獲得賞金　＋¥"+o.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",_=n?(s?Zt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+n.goal:"";H("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Zt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${Oa[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${he.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${Bs(t.total)}</h2>
        <b class="${l&&t.total<l?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${Bs(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${f}</div>
      <div class="p-achievements">${_?'<span class="road-goal">'+_+"</span>":""}<span class="p-prize">${g}</span></div>
      <div class="p-hint">${u}</div>
    </section>`}pin(t,e){const[n,s]=cd(mr(this.direction)[Math.round(e)]);t.setAttribute("cx",String(n)),t.setAttribute("cy",String(s))}update(){const t=this.run,e=t.at,n=t.car,s=(c,l)=>{const h=H("#p"+c);h.textContent!==l&&(h.textContent=l)};if(this.pin(this.dots,t.position),H("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t);const r=t.bend,o=t.advice,a=o.brake;if(H("#pNavi").classList.toggle("braking",a),s("Navi b",r?r.k>0?"↱":"↰":"⚑"),s("Navi span",r?(a?"ブレーキ":o.dist?o.dist+" m":"旋回中")+"　"+o.limit+" km/h":"FINISH"),s("Clock",Bs(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const c=t.driftCue,l=c==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=c==="counter"||c==="pull"?l>0?"right":"left":"";this.page.dataset.cue!==c&&(this.page.dataset.cue=c),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=l>0?"右":"左",f=c==="pull"?d+" ＋ サイド":c==="counter"?d+"へ切り返す":c==="power"?"アクセル ON":c==="score"?"加点中":"";s("Drift label",f||"DRIFT"),H("#pDrift").classList.toggle("on",c==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),H("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+n.gear),s("Speed",String(Math.round(n.speed*3.6))),H("#pRev i").style.width=Math.min(100,100*n.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(f=>!!f&&f.connected&&f.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=f=>t?.buttons[f]?.value||0,n=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=n&~this.padState;this.padState=n,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(f,...u)=>u.some(g=>this.keys.has(g))||Array.from(this.touches.values()).includes(f),o=t?.axes[0]||0,a=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(o)*Math.max(0,(Math.abs(o)-.12)/.88),c=r("Slide"),l=this.direction==="rally"&&(c||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=c||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[f,u]of[["Left",a<0],["Right",a>0],["Gas",h>.03],["Brake",d>.03],["Hand",l]])H("#p"+f).classList.toggle("held",u);return{gas:h,brake:d,steer:a,handbrake:l}}frame(t){const e=H("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},n=this.run,s=!this.paused&&(n.phase==="running"||n.phase==="countdown");if(s){this.acc+=t;const c=Math.ceil(-n.time);for(;this.acc>=1/120;)n.step(1/120,e),this.acc-=1/120;c>0&&Math.ceil(-n.time)<c&&this.audio.beep(n.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||n.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&n.progress===n.length))return;const o=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(n,o,s),!s)return;if(this.update(),n.progress===n.length)return this.finish();const a=n.car;this.audio.update({spec:a.spec,rpm:a.rpm,speed:a.speed,throttle:n.gas,slip:a.slip,boost:a.boost,shifting:a.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{gravel:n.direction==="rally",drift:Math.abs(n.driftAngle),lateral:n.lateral,brake:n.brake,slide:n.slide,weather:n.weather}})}}const Pl="180",pf=0,Pc=1,mf=2,hd=1,gf=2,Qn=3,Ti=0,sn=1,un=2,wi=0,Ms=1,ha=2,Lc=3,Ic=4,vf=5,zi=100,_f=101,xf=102,Mf=103,yf=104,bf=200,Sf=201,wf=202,Ef=203,Ro=204,Co=205,Tf=206,Af=207,Rf=208,Cf=209,Pf=210,Lf=211,If=212,Df=213,Uf=214,Po=0,Lo=1,Io=2,As=3,Do=4,Uo=5,No=6,Fo=7,dd=0,Nf=1,Ff=2,Ei=0,kf=1,Of=2,Bf=3,zf=4,Gf=5,Hf=6,Vf=7,ud=300,Rs=301,Cs=302,ko=303,Oo=304,ya=306,si=1e3,yi=1001,Bo=1002,pn=1003,Wf=1004,yr=1005,Un=1006,Ba=1007,bi=1008,ri=1009,fd=1010,pd=1011,rr=1012,Ll=1013,Vi=1014,ti=1015,gr=1016,Il=1017,Dl=1018,ar=1020,md=35902,gd=35899,vd=1021,_d=1022,wn=1023,or=1026,lr=1027,xd=1028,Ul=1029,Md=1030,Nl=1031,Fl=1033,ta=33776,ea=33777,na=33778,ia=33779,zo=35840,Go=35841,Ho=35842,Vo=35843,Wo=36196,Xo=37492,qo=37496,$o=37808,Yo=37809,Ko=37810,jo=37811,Zo=37812,Jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,dl=36284,ul=36285,fl=36286,Xf=3200,qf=3201,$f=0,Yf=1,xi="",He="srgb",Ps="srgb-linear",da="linear",me="srgb",Zi=7680,Dc=519,Kf=512,jf=513,Zf=514,yd=515,Jf=516,Qf=517,tp=518,ep=519,pl=35044,Uc="300 es",Xn=2e3,ua=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nc=1234567;const Js=Math.PI/180,cr=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function kl(i,t){return(i%t+t)%t}function np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ip(i,t,e){return i!==t?(e-i)/(t-i):0}function Qs(i,t,e){return(1-e)*i+e*t}function sp(i,t,e,n){return Qs(i,t,1-Math.exp(-e*n))}function rp(i,t=1){return t-Math.abs(kl(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cp(i,t){return i+Math.random()*(t-i)}function hp(i){return i*(.5-Math.random())}function dp(i){i!==void 0&&(Nc=i);let t=Nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(i){return i*Js}function fp(i){return i*cr}function pp(i){return(i&i-1)===0&&i!==0}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bd={DEG2RAD:Js,RAD2DEG:cr,generateUUID:ni,clamp:ie,euclideanModulo:kl,mapLinear:np,inverseLerp:ip,lerp:Qs,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:dp,degToRad:up,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:vp,normalize:fe,denormalize:Dn};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==f||l!==u||h!==g){let m=1-a;const p=c*f+l*u+h*g+d*_,S=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const P=Math.sqrt(E),b=Math.atan2(P,p*S);m=Math.sin(m*b)/P,a=Math.sin(a*b)/P}const x=a*S;if(c=c*m+f*x,l=l*m+u*x,h=h*m+g*x,d=d*m+_*x,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-a*u,t[e+2]=l*g+h*u+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new B,Fc=new vr;class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],E=s[4],x=s[7],P=s[2],b=s[5],A=s[8];return r[0]=o*_+a*S+c*P,r[3]=o*m+a*E+c*b,r[6]=o*p+a*x+c*A,r[1]=l*_+h*S+d*P,r[4]=l*m+h*E+d*b,r[7]=l*p+h*x+d*A,r[2]=f*_+u*S+g*P,r[5]=f*m+u*E+g*b,r[8]=f*p+u*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new ee;function Sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){const i=hr("canvas");return i.style.display="block",i}const kc={};function dr(i){i in kc||(kc[i]=!0,console.warn(i))}function xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Oc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){const i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:da,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}const de=Mp();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class yp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=hr("canvas")),Ji.width=t.width,Ji.height=t.height;const s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bp=0;class Ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;const Va=new B;class ze extends Ds{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=yi,s=yi,r=Un,o=bi,a=wn,c=ri,l=ze.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ni(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=ud;ze.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,x=(u+1)/2,P=(p+1)/2,b=(h+f)/4,A=(d+_)/4,w=(g+m)/4;return E>x&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=A/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=w/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=w/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wp extends Ds{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ol(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends wp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wd extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ep extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _r{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Sr.subVectors(this.max,zs),Qi.subVectors(t.a,zs),ts.subVectors(t.b,zs),es.subVectors(t.c,zs),li.subVectors(ts,Qi),ci.subVectors(es,ts),Pi.subVectors(Qi,es);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Pi.z,Pi.y,li.z,0,-li.x,ci.z,0,-ci.x,Pi.z,0,-Pi.x,-li.y,li.x,0,-ci.y,ci.x,0,-Pi.y,Pi.x,0];return!Wa(e,Qi,ts,es,Sr)||(e=[1,0,0,0,1,0,0,0,1],!Wa(e,Qi,ts,es,Sr))?!1:(wr.crossVectors(li,ci),e=[wr.x,wr.y,wr.z],Wa(e,Qi,ts,es,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,br=new _r,Qi=new B,ts=new B,es=new B,li=new B,ci=new B,Pi=new B,zs=new B,Sr=new B,wr=new B,Li=new B;function Wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Tp=new _r,Gs=new B,Xa=new B;class ba{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Xa)),this.expandByPoint(Gs.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new B,qa=new B,Er=new B,hi=new B,$a=new B,Tr=new B,Ya=new B;class Ed{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qa.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(qa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=hi.dot(this.direction),c=-hi.dot(Er),l=hi.lengthSq(),h=Math.abs(1-o*o);let d,f,u,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qa).addScaledVector(Er,f),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){$a.subVectors(e,t),Tr.subVectors(n,t),Ya.crossVectors($a,Tr);let o=this.direction.dot(Ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const c=a*this.direction.dot(Tr.crossVectors(hi,Tr));if(c<0)return null;const l=a*this.direction.dot($a.cross(hi));if(l<0||c+l>o)return null;const h=-a*hi.dot(Ya);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,s,r,o,a,c,l,h,d,f,u,g,_,m){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,u,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,d,f,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,g=l*h,_=l*d;e[0]=f+_*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,g=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,u=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Rp)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),di.crossVectors(n,cn),di.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),di.crossVectors(n,cn)),di.normalize(),Ar.crossVectors(cn,di),s[0]=di.x,s[4]=Ar.x,s[8]=cn.x,s[1]=di.y,s[5]=Ar.y,s[9]=cn.y,s[2]=di.z,s[6]=Ar.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],E=n[7],x=n[11],P=n[15],b=s[0],A=s[4],w=s[8],M=s[12],v=s[1],y=s[5],R=s[9],C=s[13],T=s[2],D=s[6],U=s[10],G=s[14],k=s[3],Y=s[7],nt=s[11],at=s[15];return r[0]=o*b+a*v+c*T+l*k,r[4]=o*A+a*y+c*D+l*Y,r[8]=o*w+a*R+c*U+l*nt,r[12]=o*M+a*C+c*G+l*at,r[1]=h*b+d*v+f*T+u*k,r[5]=h*A+d*y+f*D+u*Y,r[9]=h*w+d*R+f*U+u*nt,r[13]=h*M+d*C+f*G+u*at,r[2]=g*b+_*v+m*T+p*k,r[6]=g*A+_*y+m*D+p*Y,r[10]=g*w+_*R+m*U+p*nt,r[14]=g*M+_*C+m*G+p*at,r[3]=S*b+E*v+x*T+P*k,r[7]=S*A+E*y+x*D+P*Y,r[11]=S*w+E*R+x*U+P*nt,r[15]=S*M+E*C+x*G+P*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*u-n*c*u)+_*(+e*c*u-e*l*f+r*o*f-s*o*u+s*l*h-r*c*h)+m*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=d*m*l-_*f*l+_*c*u-a*m*u-d*c*p+a*f*p,E=g*f*l-h*m*l-g*c*u+o*m*u+h*c*p-o*f*p,x=h*_*l-g*d*l+g*a*u-o*_*u-h*a*p+o*d*p,P=g*d*c-h*_*c-g*a*f+o*_*f+h*a*m-o*d*m,b=e*S+n*E+s*x+r*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=S*A,t[1]=(_*f*r-d*m*r-_*s*u+n*m*u+d*s*p-n*f*p)*A,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*A,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*u-n*c*u)*A,t[4]=E*A,t[5]=(h*m*r-g*f*r+g*s*u-e*m*u-h*s*p+e*f*p)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*A,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*u+e*c*u)*A,t[8]=x*A,t[9]=(g*d*r-h*_*r-g*n*u+e*_*u+h*n*p-e*d*p)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*u-e*a*u)*A,t[12]=P*A,t[13]=(h*_*s-g*d*s+g*n*f-e*_*f-h*n*m+e*d*m)*A,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*A,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,g=r*d,_=o*h,m=o*d,p=a*d,S=c*l,E=c*h,x=c*d,P=n.x,b=n.y,A=n.z;return s[0]=(1-(_+p))*P,s[1]=(u+x)*P,s[2]=(g-E)*P,s[3]=0,s[4]=(u-x)*b,s[5]=(1-(f+p))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(g+E)*A,s[9]=(m-S)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const l=1/r,h=1/o,d=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ua)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Xn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ua)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new B,Pn=new Se,Ap=new B(0,0,0),Rp=new B(1,1,1),di=new B,Ar=new B,cn=new B,zc=new Se,Gc=new vr;class ai{constructor(t=0,e=0,n=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Td{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cp=0;const Hc=new B,is=new vr,jn=new Se,Rr=new B,Hs=new B,Pp=new B,Lp=new vr,Vc=new B(1,0,0),Wc=new B(0,1,0),Xc=new B(0,0,1),qc={type:"added"},Ip={type:"removed"},ss={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Je extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new B,e=new ai,n=new vr,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ee}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Hc.copy(t).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Hs,Rr,this.up):jn.lookAt(Rr,Hs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Je.DEFAULT_UP=new B(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new B,Zn=new B,ja=new B,Jn=new B,rs=new B,as=new B,$c=new B,Za=new B,Ja=new B,Qa=new B,to=new Re,eo=new Re,no=new Re;class Sn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),Zn.subVectors(n,e),ja.subVectors(t,e);const o=Ln.dot(Ln),a=Ln.dot(Zn),c=Ln.dot(ja),l=Zn.dot(Zn),h=Zn.dot(ja),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(to,r.x),o.addScaledVector(eo,r.y),o.addScaledVector(no,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),Zn.subVectors(t,e),Ln.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Ln.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;rs.subVectors(s,n),as.subVectors(r,n),Za.subVectors(t,n);const c=rs.dot(Za),l=as.dot(Za);if(c<=0&&l<=0)return e.copy(n);Ja.subVectors(t,s);const h=rs.dot(Ja),d=as.dot(Ja);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rs,o);Qa.subVectors(t,r);const u=rs.dot(Qa),g=as.dot(Qa);if(g>=0&&u<=g)return e.copy(r);const _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(as,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return $c.subVectors(r,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector($c,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(rs,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=kl(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=io(o,r,t+1/3),this.g=io(o,r,t),this.b=io(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return de.workingToColorSpace(Xe.copy(this),t),Math.round(ie(Xe.r*255,0,255))*65536+Math.round(ie(Xe.g*255,0,255))*256+Math.round(ie(Xe.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=He){de.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Cr);const n=Qs(ui.h,Cr.h,e),s=Qs(ui.s,Cr.s,e),r=Qs(ui.l,Cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new re;re.NAMES=Ad;let Dp=0;class Us extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ms,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sa extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new B,Pr=new Pt;let Up=0;class mn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}}class Rd extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cd extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Np=0;const xn=new Se,so=new Je,os=new B,hn=new _r,Vs=new _r,Oe=new B;class Ce extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?Cd:Rd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(hn.min,Vs.min),hn.expandByPoint(Oe),Oe.addVectors(hn.max,Vs.max),hn.expandByPoint(Oe)):(hn.expandByPoint(Vs.min),hn.expandByPoint(Vs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),Oe.add(os)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new B,c[w]=new B;const l=new B,h=new B,d=new B,f=new Pt,u=new Pt,g=new Pt,_=new B,m=new B;function p(w,M,v){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,w),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),d.sub(l),u.sub(f),g.sub(f);const y=1/(u.x*g.y-g.x*u.y);isFinite(y)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(y),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(y),a[w].add(_),a[M].add(_),a[v].add(_),c[w].add(m),c[M].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,M=S.length;w<M;++w){const v=S[w],y=v.start,R=v.count;for(let C=y,T=y+R;C<T;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const E=new B,x=new B,P=new B,b=new B;function A(w){P.fromBufferAttribute(s,w),b.copy(P);const M=a[w];E.copy(M),E.sub(P.multiplyScalar(P.dot(M))).normalize(),x.crossVectors(b,M);const y=x.dot(c[w])<0?-1:1;o.setXYZW(w,E.x,E.y,E.z,y)}for(let w=0,M=S.length;w<M;++w){const v=S[w],y=v.start,R=v.count;for(let C=y,T=y+R;C<T;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new mn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yc=new Se,Ii=new Ed,Lr=new ba,Kc=new B,Ir=new B,Dr=new B,Ur=new B,ro=new B,Nr=new B,jc=new B,Fr=new B;class $e extends Je{constructor(t=new Ce,e=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(ro.fromBufferAttribute(d,t),o?Nr.addScaledVector(ro,h):Nr.addScaledVector(ro.sub(e),h))}e.add(Nr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Lr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Lr,Kc)===null||Ii.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,u.start),E=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=S,P=E;x<P;x+=3){const b=a.getX(x),A=a.getX(x+1),w=a.getX(x+2);s=kr(this,p,t,n,l,h,d,b,A,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),E=a.getX(m+1),x=a.getX(m+2);s=kr(this,o,t,n,l,h,d,S,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,u.start),E=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let x=S,P=E;x<P;x+=3){const b=x,A=x+1,w=x+2;s=kr(this,p,t,n,l,h,d,b,A,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const S=m,E=m+1,x=m+2;s=kr(this,o,t,n,l,h,d,S,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Fp(i,t,e,n,s,r,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ti,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Fr);return l<e.near||l>e.far?null:{distance:l,point:Fr.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ir),i.getVertexPosition(c,Dr),i.getVertexPosition(l,Ur);const h=Fp(i,t,e,n,Ir,Dr,Ur,jc);if(h){const d=new B;Sn.getBarycoord(jc,Ir,Dr,Ur,d),s&&(h.uv=Sn.getInterpolatedAttribute(s,a,c,l,d,new Pt)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,c,l,d,new Pt)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,c,l,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new B,materialIndex:0};Sn.getNormal(Ir,Dr,Ur,f.normal),h.face=f,h.barycoord=d}return h}class Wi extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function g(_,m,p,S,E,x,P,b,A,w,M){const v=x/A,y=P/w,R=x/2,C=P/2,T=b/2,D=A+1,U=w+1;let G=0,k=0;const Y=new B;for(let nt=0;nt<U;nt++){const at=nt*y-C;for(let ct=0;ct<D;ct++){const At=ct*v-R;Y[_]=At*S,Y[m]=at*E,Y[p]=T,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(ct/A),d.push(1-nt/w),G+=1}}for(let nt=0;nt<w;nt++)for(let at=0;at<A;at++){const ct=f+at+D*nt,At=f+at+D*(nt+1),Xt=f+(at+1)+D*(nt+1),j=f+(at+1)+D*nt;c.push(ct,At,j),c.push(At,Xt,j),k+=6}a.addGroup(u,k,M),u+=k,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function kp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Op={clone:Ls,merge:Ze};var Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ld extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new B,Zc=new Pt,Jc=new Pt;class qe extends Ld{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Zc,Jc),e.subVectors(Jc,Zc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,cs=1;class Gp extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(ls,cs,t,e);s.layers=this.layers,this.add(s);const r=new qe(ls,cs,t,e);r.layers=this.layers,this.add(r);const o=new qe(ls,cs,t,e);o.layers=this.layers,this.add(o);const a=new qe(ls,cs,t,e);a.layers=this.layers,this.add(a);const c=new qe(ls,cs,t,e);c.layers=this.layers,this.add(c);const l=new qe(ls,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Id extends ze{constructor(t=[],e=Rs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hp extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Id(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Wi(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:wi});r.uniforms.tEquirect.value=e;const o=new $e(s,r),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=Un),new Gp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Le extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vp={type:"move"};class ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ur{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bl extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new B;class fa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zl extends Us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const Ws=new B,ds=new B,us=new B,fs=new Pt,Xs=new Pt,Dd=new Se,Or=new B,qs=new B,Br=new B,Qc=new Pt,oo=new Pt,th=new Pt;class pa extends Je{constructor(t=new zl){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wp(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new fa(n,3,0,!1)),hs.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-us.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;zr(Or.set(-.5,-.5,0),us,o,ds,s,r),zr(qs.set(.5,-.5,0),us,o,ds,s,r),zr(Br.set(.5,.5,0),us,o,ds,s,r),Qc.set(0,0),oo.set(1,0),th.set(1,1);let a=t.ray.intersectTriangle(Or,qs,Br,!1,Ws);if(a===null&&(zr(qs.set(-.5,.5,0),us,o,ds,s,r),oo.set(0,1),a=t.ray.intersectTriangle(Or,Br,qs,!1,Ws),a===null))return;const c=t.ray.origin.distanceTo(Ws);c<t.near||c>t.far||e.push({distance:c,point:Ws.clone(),uv:Sn.getInterpolation(Ws,Or,qs,Br,Qc,oo,th,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zr(i,t,e,n,s,r){fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xs.x=r*fs.x-s*fs.y,Xs.y=s*fs.x+r*fs.y):Xs.copy(fs),i.copy(t),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(Dd)}class Xp extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,h=pn,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lo=new B,qp=new B,$p=new ee;class ki{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lo.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new ba,Yp=new Pt(.5,.5),Gr=new B;class Ud{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],E=r[13],x=r[14],P=r[15];if(s[0].setComponents(l-o,u-h,p-g,P-S).normalize(),s[1].setComponents(l+o,u+h,p+g,P+S).normalize(),s[2].setComponents(l+a,u+d,p+_,P+E).normalize(),s[3].setComponents(l-a,u-d,p-_,P-E).normalize(),n)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,u-f,p-m,P-x).normalize();else if(s[4].setComponents(l-c,u-f,p-m,P-x).normalize(),e===Xn)s[5].setComponents(l+c,u+f,p+m,P+x).normalize();else if(e===ua)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);const e=Yp.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nd extends Us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const eh=new Se,ml=new Ed,Hr=new ba,Vr=new B;class Fd extends Je{constructor(t=new Ce,e=new Nd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;eh.copy(s).invert(),ml.copy(t.ray).applyMatrix4(eh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=f,_=u;g<_;g++){const m=l.getX(g);Vr.fromBufferAttribute(d,m),nh(Vr,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,_=u;g<_;g++)Vr.fromBufferAttribute(d,g),nh(Vr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function nh(i,t,e,n,s,r,o){const a=ml.distanceSqToPoint(i);if(a<e){const c=new B;ml.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Kp extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kd extends ze{constructor(t,e,n=Vi,s,r,o,a=pn,c=pn,l,h=or,d=1){if(h!==or&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Od extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class rn extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new B,h=new Pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class En extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const _=[],m=n/2;let p=0;S(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(u,2));function S(){const x=new B,P=new B;let b=0;const A=(e-t)/n;for(let w=0;w<=r;w++){const M=[],v=w/r,y=v*(e-t)+t;for(let R=0;R<=s;R++){const C=R/s,T=C*c+a,D=Math.sin(T),U=Math.cos(T);P.x=y*D,P.y=-v*n+m,P.z=y*U,d.push(P.x,P.y,P.z),x.set(D,A,U).normalize(),f.push(x.x,x.y,x.z),u.push(C,1-v),M.push(g++)}_.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){const v=_[M][w],y=_[M+1][w],R=_[M+1][w+1],C=_[M][w+1];(t>0||M!==0)&&(h.push(v,y,C),b+=3),(e>0||M!==r-1)&&(h.push(y,R,C),b+=3)}l.addGroup(p,b,0),p+=b}function E(x){const P=g,b=new Pt,A=new B;let w=0;const M=x===!0?t:e,v=x===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,m*v,0),f.push(0,v,0),u.push(.5,.5),g++;const y=g;for(let R=0;R<=s;R++){const T=R/s*c+a,D=Math.cos(T),U=Math.sin(T);A.x=M*U,A.y=m*v,A.z=M*D,d.push(A.x,A.y,A.z),f.push(0,v,0),b.x=D*.5+.5,b.y=U*.5*v+.5,u.push(b.x,b.y),g++}for(let R=0;R<s;R++){const C=P+R,T=y+R;x===!0?h.push(T,T+1,C):h.push(T+1,T,C),w+=3}l.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gl extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const E=new B,x=new B,P=new B;for(let b=0;b<e.length;b+=3)u(e[b+0],E),u(e[b+1],x),u(e[b+2],P),c(E,x,P,S)}function c(S,E,x,P){const b=P+1,A=[];for(let w=0;w<=b;w++){A[w]=[];const M=S.clone().lerp(x,w/b),v=E.clone().lerp(x,w/b),y=b-w;for(let R=0;R<=y;R++)R===0&&w===b?A[w][R]=M:A[w][R]=M.clone().lerp(v,R/y)}for(let w=0;w<b;w++)for(let M=0;M<2*(b-w)-1;M++){const v=Math.floor(M/2);M%2===0?(f(A[w][v+1]),f(A[w+1][v]),f(A[w][v])):(f(A[w][v+1]),f(A[w+1][v+1]),f(A[w+1][v]))}}function l(S){const E=new B;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(S),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){const S=new B;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const x=m(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;o.push(x,1-P)}g(),d()}function d(){for(let S=0;S<o.length;S+=6){const E=o[S+0],x=o[S+2],P=o[S+4],b=Math.max(E,x,P),A=Math.min(E,x,P);b>.9&&A<.1&&(E<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function u(S,E){const x=S*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function g(){const S=new B,E=new B,x=new B,P=new B,b=new Pt,A=new Pt,w=new Pt;for(let M=0,v=0;M<r.length;M+=9,v+=6){S.set(r[M+0],r[M+1],r[M+2]),E.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),b.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),P.copy(S).add(E).add(x).divideScalar(3);const y=m(P);_(b,v+0,S,y),_(A,v+2,E,y),_(w,v+4,x,y)}}function _(S,E,x,P){P<0&&S.x===1&&(o[E]=S.x-1),x.x===0&&x.z===0&&(o[E]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.vertices,t.indices,t.radius,t.details)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Pt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],o=[],a=new B,c=new Se;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ie(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ie(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bd extends oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jp extends Bd{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Wr=new B,co=new Hl,ho=new Hl,uo=new Hl;class zd extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),l=Wr);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),co.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,_,m),ho.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,_,m),uo.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(co.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),ho.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),uo.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(co.calc(c),ho.calc(c),uo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ih(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Zp(i,t){const e=1-i;return e*e*t}function Jp(i,t){return 2*(1-i)*i*t}function Qp(i,t){return i*i*t}function tr(i,t,e,n){return Zp(i,t)+Jp(i,e)+Qp(i,n)}function tm(i,t){const e=1-i;return e*e*e*t}function em(i,t){const e=1-i;return 3*e*e*i*t}function nm(i,t){return 3*(1-i)*i*i*t}function im(i,t){return i*i*i*t}function er(i,t,e,n,s){return tm(i,t)+em(i,e)+nm(i,n)+im(i,s)}class sm extends oi{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rm extends oi{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class am extends oi{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends oi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends oi{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends oi{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ih(a,c.x,l.x,h.x,d.x),ih(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var hm=Object.freeze({__proto__:null,ArcCurve:jp,CatmullRomCurve3:zd,CubicBezierCurve:sm,CubicBezierCurve3:rm,EllipseCurve:Bd,LineCurve:am,LineCurve3:om,QuadraticBezierCurve:lm,QuadraticBezierCurve3:Gd,SplineCurve:cm});class wa extends Ce{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new B,f=new Pt,u=new B,g=new B,_=new B;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(g)}for(let S=0;S<=e;S++){const E=n+S*h*s,x=Math.sin(E),P=Math.cos(E);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*x,d.y=t[b].y,d.z=t[b].x*P,o.push(d.x,d.y,d.z),f.x=S/e,f.y=b/(t.length-1),a.push(f.x,f.y);const A=c[3*b+0]*x,w=c[3*b+1],M=c[3*b+0]*P;l.push(A,w,M)}}for(let S=0;S<e;S++)for(let E=0;E<t.length-1;E++){const x=E+S*t.length,P=x,b=x+t.length,A=x+t.length+1,w=x+1;r.push(P,b,w),r.push(A,w,b)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wa(t.points,t.segments,t.phiStart,t.phiLength)}}class Vl extends Gl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vl(t.radius,t.detail)}}class Xi extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*f-o;for(let E=0;E<l;E++){const x=E*d-r;g.push(x,-S,0),_.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const E=S+l*p,x=S+l*(p+1),P=S+1+l*(p+1),b=S+1+l*p;u.push(E,x,b),u.push(x,P,b)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class An extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new B,f=new B,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],E=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const b=P/e;d.x=-t*Math.cos(s+b*r)*Math.sin(o+E*a),d.y=t*Math.cos(o+E*a),d.z=t*Math.sin(s+b*r)*Math.sin(o+E*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(b+x,1-E),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const E=h[p][S+1],x=h[p][S],P=h[p+1][S],b=h[p+1][S+1];(p!==0||o>0)&&u.push(E,x,b),(p!==n-1||c<Math.PI)&&u.push(x,P,b)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tn extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new B,d=new B,f=new B;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const _=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,S=(s+1)*u+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wl extends Ce{constructor(t=new Gd(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,c=new B,l=new Pt;let h=new B;const d=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(u,2));function _(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),S(),p()}function m(E){h=t.getPointAt(E/e,h);const x=o.normals[E],P=o.binormals[E];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,w=Math.sin(A),M=-Math.cos(A);c.x=M*x.x+w*P.x,c.y=M*x.y+w*P.y,c.z=M*x.z+w*P.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){const P=(s+1)*(E-1)+(x-1),b=(s+1)*E+(x-1),A=(s+1)*E+x,w=(s+1)*(E-1)+x;g.push(P,b,w),g.push(b,A,w)}}function S(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)l.x=E/e,l.y=x/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wl(new hm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class dm extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class um extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class fm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){const u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const pm=new fm;class Xl{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ps=new WeakMap;class Hd extends Xl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=fo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=ps.get(o);d===void 0&&(d=[],ps.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=hr("img");function c(){h(),e&&e(this);const d=ps.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),fo.remove(`image:${t}`);const f=ps.get(this)||[];for(let u=0;u<f.length;u++){const g=f[u];g.onError&&g.onError(d)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fo.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class ma extends Xl{constructor(t){super(t)}load(t,e,n,s){const r=new ze,o=new Hd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class mm extends Ld{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gm extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function sh(i,t,e,n){const s=vm(n);switch(e){case vd:return i*t;case xd:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case Md:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case _d:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case zo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case ri:case fd:return{byteLength:1,components:1};case rr:case pd:case gr:return{byteLength:2,components:1};case Il:case Dl:return{byteLength:2,components:4};case Vi:case Ll:case ti:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function Vd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _m(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Im=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,v1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ag=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ng=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:xm,alphahash_pars_fragment:Mm,alphamap_fragment:ym,alphamap_pars_fragment:bm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:Em,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Lm,iridescence_fragment:Im,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:km,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Gm,common:Hm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:$m,emissivemap_pars_fragment:Ym,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Qm,envmap_pars_vertex:t1,envmap_physical_pars_fragment:d1,envmap_vertex:e1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:r1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:o1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:h1,lights_toon_fragment:u1,lights_toon_pars_fragment:f1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:v1,lights_fragment_begin:_1,lights_fragment_maps:x1,lights_fragment_end:M1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:P1,morphinstance_vertex:L1,morphcolor_vertex:I1,morphnormal_vertex:D1,morphtarget_pars_vertex:U1,morphtarget_vertex:N1,normal_fragment_begin:F1,normal_fragment_maps:k1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:z1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:$1,premultiplied_alpha_fragment:Y1,project_vertex:K1,dithering_fragment:j1,dithering_pars_fragment:Z1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:dg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:vg,background_vert:_g,background_frag:xg,backgroundCube_vert:Mg,backgroundCube_frag:yg,cube_vert:bg,cube_frag:Sg,depth_vert:wg,depth_frag:Eg,distanceRGBA_vert:Tg,distanceRGBA_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Ig,meshbasic_frag:Dg,meshlambert_vert:Ug,meshlambert_frag:Ng,meshmatcap_vert:Fg,meshmatcap_frag:kg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Gg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:$g,shadow_vert:Yg,shadow_frag:Kg,sprite_vert:jg,sprite_frag:Zg},wt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Hn={basic:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new re(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ze([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ze([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new re(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ze([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ze([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ze([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ze([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Ze([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Ze([wt.lights,wt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Hn.physical={uniforms:Ze([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Xr={r:0,b:0,g:0},Ui=new ai,Jg=new Se;function Qg(i,t,e,n,s,r,o){const a=new re(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function _(E){let x=!1;const P=g(E);P===null?p(a,c):P&&P.isColor&&(p(P,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===ya)?(h===void 0&&(h=new $e(new Wi(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Ls(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(x.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Ui)),h.material.toneMapped=de.getTransfer(P.colorSpace)!==me,(d!==P||f!==P.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new $e(new Xi(2,2),new Qe({name:"BackgroundMaterial",uniforms:Ls(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=de.getTransfer(P.colorSpace)!==me,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=P,f=P.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,x){E.getRGB(Xr,Pd(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m,dispose:S}}function t2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(v,y,R,C,T){let D=!1;const U=d(C,R,y);r!==U&&(r=U,l(r.object)),D=u(v,C,R,T),D&&g(v,C,R,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(v,y,R,C),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,y,R){const C=R.wireframe===!0;let T=n[v.id];T===void 0&&(T={},n[v.id]=T);let D=T[y.id];D===void 0&&(D={},T[y.id]=D);let U=D[C];return U===void 0&&(U=f(c()),D[C]=U),U}function f(v){const y=[],R=[],C=[];for(let T=0;T<e;T++)y[T]=0,R[T]=0,C[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:R,attributeDivisors:C,object:v,attributes:{},index:null}}function u(v,y,R,C){const T=r.attributes,D=y.attributes;let U=0;const G=R.getAttributes();for(const k in G)if(G[k].location>=0){const nt=T[k];let at=D[k];if(at===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),nt===void 0||nt.attribute!==at||at&&nt.data!==at.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function g(v,y,R,C){const T={},D=y.attributes;let U=0;const G=R.getAttributes();for(const k in G)if(G[k].location>=0){let nt=D[k];nt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor));const at={};at.attribute=nt,nt&&nt.data&&(at.data=nt.data),T[k]=at,U++}r.attributes=T,r.attributesNum=U,r.index=C}function _(){const v=r.newAttributes;for(let y=0,R=v.length;y<R;y++)v[y]=0}function m(v){p(v,0)}function p(v,y){const R=r.newAttributes,C=r.enabledAttributes,T=r.attributeDivisors;R[v]=1,C[v]===0&&(i.enableVertexAttribArray(v),C[v]=1),T[v]!==y&&(i.vertexAttribDivisor(v,y),T[v]=y)}function S(){const v=r.newAttributes,y=r.enabledAttributes;for(let R=0,C=y.length;R<C;R++)y[R]!==v[R]&&(i.disableVertexAttribArray(R),y[R]=0)}function E(v,y,R,C,T,D,U){U===!0?i.vertexAttribIPointer(v,y,R,T,D):i.vertexAttribPointer(v,y,R,C,T,D)}function x(v,y,R,C){_();const T=C.attributes,D=R.getAttributes(),U=y.defaultAttributeValues;for(const G in D){const k=D[G];if(k.location>=0){let Y=T[G];if(Y===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){const nt=Y.normalized,at=Y.itemSize,ct=t.get(Y);if(ct===void 0)continue;const At=ct.buffer,Xt=ct.type,j=ct.bytesPerElement,V=Xt===i.INT||Xt===i.UNSIGNED_INT||Y.gpuType===Ll;if(Y.isInterleavedBufferAttribute){const J=Y.data,_t=J.stride,Dt=Y.offset;if(J.isInstancedInterleavedBuffer){for(let yt=0;yt<k.locationSize;yt++)p(k.location+yt,J.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let yt=0;yt<k.locationSize;yt++)E(k.location+yt,at/k.locationSize,Xt,nt,_t*j,(Dt+at/k.locationSize*yt)*j,V)}else{if(Y.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,Y.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,At);for(let J=0;J<k.locationSize;J++)E(k.location+J,at/k.locationSize,Xt,nt,at*j,at/k.locationSize*J*j,V)}}else if(U!==void 0){const nt=U[G];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}S()}function P(){w();for(const v in n){const y=n[v];for(const R in y){const C=y[R];for(const T in C)h(C[T].object),delete C[T];delete y[R]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;const y=n[v.id];for(const R in y){const C=y[R];for(const T in C)h(C[T].object),delete C[T];delete y[R]}delete n[v.id]}function A(v){for(const y in n){const R=n[y];if(R[v.id]===void 0)continue;const C=R[v.id];for(const T in C)h(C[T].object),delete C[T];delete R[v.id]}}function w(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function e2(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function n2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ti&&!w)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:P,maxSamples:b}}function i2(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ki,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const S=r?0:n,E=S*4;let x=p.clippingState||null;c.value=x,x=h(g,f,E,u);for(let P=0;P!==E;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=u+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=u;E!==_;++E,x+=4)o.copy(d[E]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function s2(i){let t=new WeakMap;function e(o,a){return a===ko?o.mapping=Rs:a===Oo&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ko||a===Oo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Hp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const xs=4,rh=[.125,.215,.35,.446,.526,.582],Gi=20,po=new mm,ah=new re;let mo=null,go=0,vo=0,_o=!1;const Oi=(1+Math.sqrt(5))/2,ms=1/Oi,oh=[new B(-Oi,ms,0),new B(Oi,ms,0),new B(-ms,0,Oi),new B(ms,0,Oi),new B(0,Oi,-ms),new B(0,Oi,ms),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],r2=new B;class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=r2}=r;mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mo,go,vo),this._renderer.xr.enabled=_o,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:gr,format:wn,colorSpace:Ps,depthBuffer:!1},s=ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a2(r)),this._blurMaterial=o2(r,t,e)}return s}_compileMaterial(t){const e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,po)}_sceneToCubeUV(t,e,n,s,r){const c=new qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(ah),d.toneMapping=Ei,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new Sa({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new $e(new Wi,_);let p=!1;const S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,p=!0):(_.color.copy(ah),p=!0);for(let E=0;E<6;E++){const x=E%3;x===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):x===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const P=this._cubeSize;qr(s,x*P,E>2?P:0,P,P),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=oh[(s-r-1)%oh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $e(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Gi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const p=[];let S=0;for(let A=0;A<Gi;++A){const w=A/_,M=Math.exp(-w*w/2);p.push(M),A===0?S+=M:A<m&&(S+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const x=this._sizeLods[s],P=3*x*(s>E-xs?s-E+xs:0),b=4*(this._cubeSize-x);qr(e,P,b,3*x,2*x),c.setRenderTarget(e),c.render(d,po)}}function a2(i){const t=[],e=[],n=[];let s=i;const r=i-xs+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xs?c=rh[o-i+xs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*u),E=new Float32Array(m*g*u),x=new Float32Array(p*g*u);for(let b=0;b<u;b++){const A=b%3*2/3-1,w=b>2?0:-1,M=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];S.set(M,_*g*b),E.set(f,m*g*b);const v=[b,b,b,b,b,b];x.set(v,p*g*b)}const P=new Ce;P.setAttribute("position",new mn(S,_)),P.setAttribute("uv",new mn(E,m)),P.setAttribute("faceIndex",new mn(x,p)),t.push(P),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ch(i,t,e){const n=new qn(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function o2(i,t,e){const n=new Float32Array(Gi),s=new B(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function hh(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function dh(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function l2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ko||c===Oo,h=c===Rs||c===Cs;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new lh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new lh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function c2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function h2(i,t,e,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const S=u.array;_=u.version;for(let E=0,x=S.length;E<x;E+=3){const P=S[E+0],b=S[E+1],A=S[E+2];f.push(P,b,b,A,A,P)}}else if(g!==void 0){const S=g.array;_=g.version;for(let E=0,x=S.length/3-1;E<x;E+=3){const P=E+0,b=E+1,A=E+2;f.push(P,b,b,A,A,P)}}else return;const m=new(Sd(f)?Cd:Rd)(f,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function d2(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*o,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=u[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function u2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f2(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let v=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var u=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let P=a.attributes.position.count*x,b=1;P>t.maxTextureSize&&(b=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*b*4*d),w=new wd(A,P,b,d);w.type=ti,w.needsUpdate=!0;const M=x*4;for(let y=0;y<d;y++){const R=p[y],C=S[y],T=E[y],D=P*b*4*y;for(let U=0;U<R.count;U++){const G=U*M;g===!0&&(s.fromBufferAttribute(R,U),A[D+G+0]=s.x,A[D+G+1]=s.y,A[D+G+2]=s.z,A[D+G+3]=0),_===!0&&(s.fromBufferAttribute(C,U),A[D+G+4]=s.x,A[D+G+5]=s.y,A[D+G+6]=s.z,A[D+G+7]=0),m===!0&&(s.fromBufferAttribute(T,U),A[D+G+8]=s.x,A[D+G+9]=s.y,A[D+G+10]=s.z,A[D+G+11]=T.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Pt(P,b)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function p2(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Wd=new ze,uh=new kd(1,1),Xd=new wd,qd=new Ep,$d=new Id,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),vh=new Float32Array(4);function Ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function v2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function _2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function x2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),ke(e,n)}}function M2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),ke(e,n)}}function y2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),ke(e,n)}}function b2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function w2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function E2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function T2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function R2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function C2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function P2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uh.compareFunction=yd,r=uh):r=Wd,e.setTexture2D(t||r,s)}function L2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qd,s)}function I2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$d,s)}function D2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xd,s)}function U2(i){switch(i){case 5126:return m2;case 35664:return g2;case 35665:return v2;case 35666:return _2;case 35674:return x2;case 35675:return M2;case 35676:return y2;case 5124:case 35670:return b2;case 35667:case 35671:return S2;case 35668:case 35672:return w2;case 35669:case 35673:return E2;case 5125:return T2;case 36294:return A2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return D2}}function N2(i,t){i.uniform1fv(this.addr,t)}function F2(i,t){const e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function k2(i,t){const e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function O2(i,t){const e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function B2(i,t){const e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z2(i,t){const e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G2(i,t){const e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H2(i,t){i.uniform1iv(this.addr,t)}function V2(i,t){i.uniform2iv(this.addr,t)}function W2(i,t){i.uniform3iv(this.addr,t)}function X2(i,t){i.uniform4iv(this.addr,t)}function q2(i,t){i.uniform1uiv(this.addr,t)}function $2(i,t){i.uniform2uiv(this.addr,t)}function Y2(i,t){i.uniform3uiv(this.addr,t)}function K2(i,t){i.uniform4uiv(this.addr,t)}function j2(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wd,r[o])}function Z2(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qd,r[o])}function J2(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$d,r[o])}function Q2(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xd,r[o])}function tv(i){switch(i){case 5126:return N2;case 35664:return F2;case 35665:return k2;case 35666:return O2;case 35674:return B2;case 35675:return z2;case 35676:return G2;case 5124:case 35670:return H2;case 35667:case 35671:return V2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return q2;case 36294:return $2;case 36295:return Y2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Q2}}class ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U2(e.type)}}class nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tv(e.type)}}class iv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){const n=i.name,s=n.length;for(xo.lastIndex=0;;){const r=xo.exec(n),o=xo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_h(e,l===void 0?new ev(a,i,t):new nv(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new iv(a),_h(e,d)),e=d}}}class sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function xh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const rv=37297;let av=0;function ov(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Mh=new ee;function lv(i){de._getMatrix(Mh,de.workingColorSpace,i);const t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(t),a)}else return r}function cv(i,t){const e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hv(i,t){let e;switch(t){case kf:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case zf:e="ACESFilmic";break;case Hf:e="AgX";break;case Vf:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $r=new B;function dv(){de.getLuminanceCoefficients($r);const i=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function fv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function bh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(mv,vv)}const gv=new Map;function vv(i,t){let e=ne[t];if(e===void 0){const n=gv.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}const _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(_v,xv)}function xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function yv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function Sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function wv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ev(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Mv(e),l=yv(e),h=bv(e),d=Sv(e),f=wv(e),u=uv(e),g=fv(r),_=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ei?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=gl(o),o=bh(o,e),o=Sh(o,e),a=gl(a),a=bh(a,e),a=Sh(a,e),o=wh(o),a=wh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=S+m+o,x=S+p+a,P=xh(s,s.VERTEX_SHADER,E),b=xh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,P),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(y){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",C=s.getShaderInfoLog(P)||"",T=s.getShaderInfoLog(b)||"",D=R.trim(),U=C.trim(),G=T.trim();let k=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,b);else{const nt=yh(s,P,"vertex"),at=yh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+D+`
`+nt+`
`+at)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||G==="")&&(Y=!1);Y&&(y.diagnostics={runnable:k,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(b),w=new sa(s,_),M=pv(s,_)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,rv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=b,this}let Tv=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rv(t),e.set(t,n)),n}}class Rv{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}}function Cv(i,t,e,n,s,r,o){const a=new Td,c=new Av,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,y,R,C){const T=R.fog,D=C.geometry,U=M.isMeshStandardMaterial?R.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),k=G&&G.mapping===ya?G.image.height:null,Y=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=nt!==void 0?nt.length:0;let ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let At,Xt,j,V;if(Y){const ue=Hn[Y];At=ue.vertexShader,Xt=ue.fragmentShader}else At=M.vertexShader,Xt=M.fragmentShader,c.update(M),j=c.getVertexShaderID(M),V=c.getFragmentShaderID(M);const J=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Dt=C.isInstancedMesh===!0,yt=C.isBatchedMesh===!0,Gt=!!M.map,ve=!!M.matcap,O=!!G,le=!!M.aoMap,Jt=!!M.lightMap,ot=!!M.bumpMap,ht=!!M.normalMap,kt=!!M.displacementMap,xt=!!M.emissiveMap,Bt=!!M.metalnessMap,Yt=!!M.roughnessMap,qt=M.anisotropy>0,F=M.clearcoat>0,L=M.dispersion>0,$=M.iridescence>0,K=M.sheen>0,it=M.transmission>0,et=qt&&!!M.anisotropyMap,Lt=F&&!!M.clearcoatMap,gt=F&&!!M.clearcoatNormalMap,Ut=F&&!!M.clearcoatRoughnessMap,zt=$&&!!M.iridescenceMap,ut=$&&!!M.iridescenceThicknessMap,vt=K&&!!M.sheenColorMap,Nt=K&&!!M.sheenRoughnessMap,Rt=!!M.specularMap,bt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,z=it&&!!M.transmissionMap,mt=it&&!!M.thicknessMap,Mt=!!M.gradientMap,It=!!M.alphaMap,ft=M.alphaTest>0,lt=!!M.alphaHash,Ot=!!M.extensions;let te=Ei;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(te=i.toneMapping);const xe={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:At,fragmentShader:Xt,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:yt,batchingColor:yt&&C._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&C.instanceColor!==null,instancingMorph:Dt&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ps,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:ve,envMap:O,envMapMode:O&&G.mapping,envMapCubeUVHeight:k,aoMap:le,lightMap:Jt,bumpMap:ot,normalMap:ht,displacementMap:f&&kt,emissiveMap:xt,normalMapObjectSpace:ht&&M.normalMapType===Yf,normalMapTangentSpace:ht&&M.normalMapType===$f,metalnessMap:Bt,roughnessMap:Yt,anisotropy:qt,anisotropyMap:et,clearcoat:F,clearcoatMap:Lt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ut,dispersion:L,iridescence:$,iridescenceMap:zt,iridescenceThicknessMap:ut,sheen:K,sheenColorMap:vt,sheenRoughnessMap:Nt,specularMap:Rt,specularColorMap:bt,specularIntensityMap:Qt,transmission:it,transmissionMap:z,thicknessMap:mt,gradientMap:Mt,opaque:M.transparent===!1&&M.blending===Ms&&M.alphaToCoverage===!1,alphaMap:It,alphaTest:ft,alphaHash:lt,combine:M.combine,mapUv:Gt&&_(M.map.channel),aoMapUv:le&&_(M.aoMap.channel),lightMapUv:Jt&&_(M.lightMap.channel),bumpMapUv:ot&&_(M.bumpMap.channel),normalMapUv:ht&&_(M.normalMap.channel),displacementMapUv:kt&&_(M.displacementMap.channel),emissiveMapUv:xt&&_(M.emissiveMap.channel),metalnessMapUv:Bt&&_(M.metalnessMap.channel),roughnessMapUv:Yt&&_(M.roughnessMap.channel),anisotropyMapUv:et&&_(M.anisotropyMap.channel),clearcoatMapUv:Lt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(M.sheenRoughnessMap.channel),specularMapUv:Rt&&_(M.specularMap.channel),specularColorMapUv:bt&&_(M.specularColorMap.channel),specularIntensityMapUv:Qt&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:mt&&_(M.thicknessMap.channel),alphaMapUv:It&&_(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ht||qt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Gt||It),fog:!!T,useFog:M.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:C.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ct,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===me,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&de.getTransfer(M.emissiveMap.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===un,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const y in M.defines)v.push(y),v.push(M.defines[y]);return M.isRawShaderMaterial===!1&&(S(v,M),E(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function E(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const v=g[M.type];let y;if(v){const R=Hn[v];y=Op.clone(R.uniforms)}else y=M.uniforms;return y}function P(M,v){let y;for(let R=0,C=h.length;R<C;R++){const T=h[R];if(T.cacheKey===v){y=T,++y.usedTimes;break}}return y===void 0&&(y=new Ev(i,v,M,r),h.push(y)),y}function b(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:w}}function Pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,u,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,f,u,g,_,m){const p=o(d,f,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,g,_,m){const p=o(d,f,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Lv),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Iv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ah,i.set(n,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new re};break;case"SpotLight":e={position:new B,direction:new B,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Nv=0;function Fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kv(i){const t=new Dv,e=Uv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,r=new Se,o=new Se;function a(l){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,S=0,E=0,x=0,P=0,b=0,A=0;l.sort(Fv);for(let M=0,v=l.length;M<v;M++){const y=l[M],R=y.color,C=y.intensity,T=y.distance,D=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=R.r*C,d+=R.g*C,f+=R.b*C;else if(y.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(y.sh.coefficients[U],C);A++}else if(y.isDirectionalLight){const U=t.get(y);if(U.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const G=y.shadow,k=e.get(y);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=D,n.directionalShadowMatrix[u]=y.shadow.matrix,S++}n.directional[u]=U,u++}else if(y.isSpotLight){const U=t.get(y);U.position.setFromMatrixPosition(y.matrixWorld),U.color.copy(R).multiplyScalar(C),U.distance=T,U.coneCos=Math.cos(y.angle),U.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),U.decay=y.decay,n.spot[_]=U;const G=y.shadow;if(y.map&&(n.spotLightMap[P]=y.map,P++,G.updateMatrices(y),y.castShadow&&b++),n.spotLightMatrix[_]=G.matrix,y.castShadow){const k=e.get(y);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=D,x++}_++}else if(y.isRectAreaLight){const U=t.get(y);U.color.copy(R).multiplyScalar(C),U.halfWidth.set(y.width*.5,0,0),U.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=U,m++}else if(y.isPointLight){const U=t.get(y);if(U.color.copy(y.color).multiplyScalar(y.intensity),U.distance=y.distance,U.decay=y.decay,y.castShadow){const G=y.shadow,k=e.get(y);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=y.shadow.matrix,E++}n.point[g]=U,g++}else if(y.isHemisphereLight){const U=t.get(y);U.skyColor.copy(y.color).multiplyScalar(C),U.groundColor.copy(y.groundColor).multiplyScalar(C),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==u||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==E||w.numSpotShadows!==x||w.numSpotMaps!==P||w.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+P-b,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,w.directionalLength=u,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=E,w.numSpotShadows=x,w.numSpotMaps=P,w.numLightProbes=A,n.version=Nv++)}function c(l,h){let d=0,f=0,u=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const E=l[p];if(E.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(E.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(E.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Rh(i){const t=new kv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ov(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Rh(i),t.set(s,[a])):r>=o.length?(a=new Rh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gv(i,t,e){let n=new Ud;const s=new Pt,r=new Pt,o=new Re,a=new dm({depthPacking:qf}),c=new um,l={},h=e.maxTextureSize,d={[Ti]:sn,[sn]:Ti,[un]:un},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Bv,fragmentShader:zv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let p=this.type;this.render=function(b,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),R=i.state;R.setBlending(wi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const C=p!==Qn&&this.type===Qn,T=p===Qn&&this.type!==Qn;for(let D=0,U=b.length;D<U;D++){const G=b[D],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||C===!0||T===!0){const at=this.type!==Qn?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new qn(s.x,s.y,at),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const nt=k.getViewportCount();for(let at=0;at<nt;at++){const ct=k.getViewport(at);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),R.viewport(o),k.updateMatrices(G,at),n=k.getFrustum(),x(A,w,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Qn&&S(k,w),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,y)};function S(b,A){const w=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,w,f,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,w,u,_,null)}function E(b,A,w,M){let v=null;const y=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(y!==void 0)v=y;else if(v=w.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const R=v.uuid,C=A.uuid;let T=l[R];T===void 0&&(T={},l[R]=T);let D=T[C];D===void 0&&(D=v.clone(),T[C]=D,A.addEventListener("dispose",P)),v=D}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Qn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const R=i.properties.get(v);R.light=w}return v}function x(b,A,w,M,v){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Qn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const C=t.update(b),T=b.material;if(Array.isArray(T)){const D=C.groups;for(let U=0,G=D.length;U<G;U++){const k=D[U],Y=T[k.materialIndex];if(Y&&Y.visible){const nt=E(b,Y,M,v);b.onBeforeShadow(i,b,A,w,C,nt,k),i.renderBufferDirect(w,null,C,nt,b,k),b.onAfterShadow(i,b,A,w,C,nt,k)}}}else if(T.visible){const D=E(b,T,M,v);b.onBeforeShadow(i,b,A,w,C,D,null),i.renderBufferDirect(w,null,C,D,b,null),b.onAfterShadow(i,b,A,w,C,D,null)}}const R=b.children;for(let C=0,T=R.length;C<T;C++)x(R[C],A,w,M,v)}function P(b){b.target.removeEventListener("dispose",P);for(const w in l){const M=l[w],v=b.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const Hv={[Po]:Lo,[Io]:No,[Do]:Fo,[As]:Uo,[Lo]:Po,[No]:Io,[Fo]:Do,[Uo]:As};function Vv(i,t){function e(){let z=!1;const mt=new Re;let Mt=null;const It=new Re(0,0,0,0);return{setMask:function(ft){Mt!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),Mt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,lt,Ot,te,xe){xe===!0&&(ft*=te,lt*=te,Ot*=te),mt.set(ft,lt,Ot,te),It.equals(mt)===!1&&(i.clearColor(ft,lt,Ot,te),It.copy(mt))},reset:function(){z=!1,Mt=null,It.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,Mt=null,It=null,ft=null;return{setReversed:function(lt){if(mt!==lt){const Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),mt=lt;const te=ft;ft=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(lt){lt?J(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!z&&(i.depthMask(lt),Mt=lt)},setFunc:function(lt){if(mt&&(lt=Hv[lt]),It!==lt){switch(lt){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=lt}},setLocked:function(lt){z=lt},setClear:function(lt){ft!==lt&&(mt&&(lt=1-lt),i.clearDepth(lt),ft=lt)},reset:function(){z=!1,Mt=null,It=null,ft=null,mt=!1}}}function s(){let z=!1,mt=null,Mt=null,It=null,ft=null,lt=null,Ot=null,te=null,xe=null;return{setTest:function(ue){z||(ue?J(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!z&&(i.stencilMask(ue),mt=ue)},setFunc:function(ue,$n,Gn){(Mt!==ue||It!==$n||ft!==Gn)&&(i.stencilFunc(ue,$n,Gn),Mt=ue,It=$n,ft=Gn)},setOp:function(ue,$n,Gn){(lt!==ue||Ot!==$n||te!==Gn)&&(i.stencilOp(ue,$n,Gn),lt=ue,Ot=$n,te=Gn)},setLocked:function(ue){z=ue},setClear:function(ue){xe!==ue&&(i.clearStencil(ue),xe=ue)},reset:function(){z=!1,mt=null,Mt=null,It=null,ft=null,lt=null,Ot=null,te=null,xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,S=null,E=null,x=null,P=null,b=null,A=new re(0,0,0),w=0,M=!1,v=null,y=null,R=null,C=null,T=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=G>=2);let Y=null,nt={};const at=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),At=new Re().fromArray(at),Xt=new Re().fromArray(ct);function j(z,mt,Mt,It){const ft=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Mt;Ot++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return lt}const V={};V[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(As),ot(!1),ht(Pc),J(i.CULL_FACE),le(wi);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function _t(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Dt(z,mt){return d[z]!==mt?(i.bindFramebuffer(z,mt),d[z]=mt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(z,mt){let Mt=u,It=!1;if(z){Mt=f.get(mt),Mt===void 0&&(Mt=[],f.set(mt,Mt));const ft=z.textures;if(Mt.length!==ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ot=ft.length;lt<Ot;lt++)Mt[lt]=i.COLOR_ATTACHMENT0+lt;Mt.length=ft.length,It=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,It=!0);It&&i.drawBuffers(Mt)}function Gt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ve={[zi]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};ve[Mf]=i.MIN,ve[yf]=i.MAX;const O={[bf]:i.ZERO,[Sf]:i.ONE,[wf]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(z,mt,Mt,It,ft,lt,Ot,te,xe,ue){if(z===wi){_===!0&&(_t(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),z!==vf){if(z!==m||ue!==M){if((p!==zi||x!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,x=zi),ue)switch(z){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,E=null,P=null,b=null,A.set(0,0,0),w=0,m=z,M=ue}return}ft=ft||mt,lt=lt||Mt,Ot=Ot||It,(mt!==p||ft!==x)&&(i.blendEquationSeparate(ve[mt],ve[ft]),p=mt,x=ft),(Mt!==S||It!==E||lt!==P||Ot!==b)&&(i.blendFuncSeparate(O[Mt],O[It],O[lt],O[Ot]),S=Mt,E=It,P=lt,b=Ot),(te.equals(A)===!1||xe!==w)&&(i.blendColor(te.r,te.g,te.b,xe),A.copy(te),w=xe),m=z,M=!1}function Jt(z,mt){z.side===un?_t(i.CULL_FACE):J(i.CULL_FACE);let Mt=z.side===sn;mt&&(Mt=!Mt),ot(Mt),z.blending===Ms&&z.transparent===!1?le(wi):le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const It=z.stencilWrite;a.setTest(It),It&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function ht(z){z!==pf?(J(i.CULL_FACE),z!==y&&(z===Pc?i.cullFace(i.BACK):z===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),y=z}function kt(z){z!==R&&(U&&i.lineWidth(z),R=z)}function xt(z,mt,Mt){z?(J(i.POLYGON_OFFSET_FILL),(C!==mt||T!==Mt)&&(i.polygonOffset(mt,Mt),C=mt,T=Mt)):_t(i.POLYGON_OFFSET_FILL)}function Bt(z){z?J(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+D-1),Y!==z&&(i.activeTexture(z),Y=z)}function qt(z,mt,Mt){Mt===void 0&&(Y===null?Mt=i.TEXTURE0+D-1:Mt=Y);let It=nt[Mt];It===void 0&&(It={type:void 0,texture:void 0},nt[Mt]=It),(It.type!==z||It.texture!==mt)&&(Y!==Mt&&(i.activeTexture(Mt),Y=Mt),i.bindTexture(z,mt||V[z]),It.type=z,It.texture=mt)}function F(){const z=nt[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){At.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),At.copy(z))}function Nt(z){Xt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Xt.copy(z))}function Rt(z,mt){let Mt=l.get(mt);Mt===void 0&&(Mt=new WeakMap,l.set(mt,Mt));let It=Mt.get(z);It===void 0&&(It=i.getUniformBlockIndex(mt,z.name),Mt.set(z,It))}function bt(z,mt){const It=l.get(mt).get(z);c.get(mt)!==It&&(i.uniformBlockBinding(mt,It,z.__bindingPointIndex),c.set(mt,It))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,nt={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,S=null,E=null,x=null,P=null,b=null,A=new re(0,0,0),w=0,M=!1,v=null,y=null,R=null,C=null,T=null,At.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:_t,bindFramebuffer:Dt,drawBuffers:yt,useProgram:Gt,setBlending:le,setMaterial:Jt,setFlipSided:ot,setCullFace:ht,setLineWidth:kt,setPolygonOffset:xt,setScissorTest:Bt,activeTexture:Yt,bindTexture:qt,unbindTexture:F,compressedTexImage2D:L,compressedTexImage3D:$,texImage2D:zt,texImage3D:ut,updateUBOMapping:Rt,uniformBlockBinding:bt,texStorage2D:gt,texStorage3D:Ut,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:et,compressedTexSubImage3D:Lt,scissor:vt,viewport:Nt,reset:Qt}}function Wv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,L){return u?new OffscreenCanvas(F,L):hr("canvas")}function _(F,L,$){let K=1;const it=qt(F);if((it.width>$||it.height>$)&&(K=$/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const et=Math.floor(K*it.width),Lt=Math.floor(K*it.height);d===void 0&&(d=g(et,Lt));const gt=L?g(et,Lt):d;return gt.width=et,gt.height=Lt,gt.getContext("2d").drawImage(F,0,0,et,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+et+"x"+Lt+")."),gt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,L,$,K,it=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let et=L;if(L===i.RED&&($===i.FLOAT&&(et=i.R32F),$===i.HALF_FLOAT&&(et=i.R16F),$===i.UNSIGNED_BYTE&&(et=i.R8)),L===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.R8UI),$===i.UNSIGNED_SHORT&&(et=i.R16UI),$===i.UNSIGNED_INT&&(et=i.R32UI),$===i.BYTE&&(et=i.R8I),$===i.SHORT&&(et=i.R16I),$===i.INT&&(et=i.R32I)),L===i.RG&&($===i.FLOAT&&(et=i.RG32F),$===i.HALF_FLOAT&&(et=i.RG16F),$===i.UNSIGNED_BYTE&&(et=i.RG8)),L===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RG8UI),$===i.UNSIGNED_SHORT&&(et=i.RG16UI),$===i.UNSIGNED_INT&&(et=i.RG32UI),$===i.BYTE&&(et=i.RG8I),$===i.SHORT&&(et=i.RG16I),$===i.INT&&(et=i.RG32I)),L===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RGB8UI),$===i.UNSIGNED_SHORT&&(et=i.RGB16UI),$===i.UNSIGNED_INT&&(et=i.RGB32UI),$===i.BYTE&&(et=i.RGB8I),$===i.SHORT&&(et=i.RGB16I),$===i.INT&&(et=i.RGB32I)),L===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),$===i.UNSIGNED_INT&&(et=i.RGBA32UI),$===i.BYTE&&(et=i.RGBA8I),$===i.SHORT&&(et=i.RGBA16I),$===i.INT&&(et=i.RGBA32I)),L===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),L===i.RGBA){const Lt=it?da:de.getTransfer(K);$===i.FLOAT&&(et=i.RGBA32F),$===i.HALF_FLOAT&&(et=i.RGBA16F),$===i.UNSIGNED_BYTE&&(et=Lt===me?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(F,L){let $;return F?L===null||L===Vi||L===ar?$=i.DEPTH24_STENCIL8:L===ti?$=i.DEPTH32F_STENCIL8:L===rr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Vi||L===ar?$=i.DEPTH_COMPONENT24:L===ti?$=i.DEPTH_COMPONENT32F:L===rr&&($=i.DEPTH_COMPONENT16),$}function P(F,L){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==pn&&F.minFilter!==Un?Math.log2(Math.max(L.width,L.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?L.mipmaps.length:1}function b(F){const L=F.target;L.removeEventListener("dispose",b),w(L),L.isVideoTexture&&h.delete(L)}function A(F){const L=F.target;L.removeEventListener("dispose",A),v(L)}function w(F){const L=n.get(F);if(L.__webglInit===void 0)return;const $=F.source,K=f.get($);if(K){const it=K[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(F),Object.keys(K).length===0&&f.delete($)}n.remove(F)}function M(F){const L=n.get(F);i.deleteTexture(L.__webglTexture);const $=F.source,K=f.get($);delete K[L.__cacheKey],o.memory.textures--}function v(F){const L=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(L.__webglFramebuffer[K]))for(let it=0;it<L.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(L.__webglFramebuffer[K][it]);else i.deleteFramebuffer(L.__webglFramebuffer[K]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[K])}else{if(Array.isArray(L.__webglFramebuffer))for(let K=0;K<L.__webglFramebuffer.length;K++)i.deleteFramebuffer(L.__webglFramebuffer[K]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let K=0;K<L.__webglColorRenderbuffer.length;K++)L.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[K]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const $=F.textures;for(let K=0,it=$.length;K<it;K++){const et=n.get($[K]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove($[K])}n.remove(F)}let y=0;function R(){y=0}function C(){const F=y;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),y+=1,F}function T(F){const L=[];return L.push(F.wrapS),L.push(F.wrapT),L.push(F.wrapR||0),L.push(F.magFilter),L.push(F.minFilter),L.push(F.anisotropy),L.push(F.internalFormat),L.push(F.format),L.push(F.type),L.push(F.generateMipmaps),L.push(F.premultiplyAlpha),L.push(F.flipY),L.push(F.unpackAlignment),L.push(F.colorSpace),L.join()}function D(F,L){const $=n.get(F);if(F.isVideoTexture&&Bt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){const K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V($,F,L);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+L)}function U(F,L){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){V($,F,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+L)}function G(F,L){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){V($,F,L);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+L)}function k(F,L){const $=n.get(F);if(F.version>0&&$.__version!==F.version){J($,F,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+L)}const Y={[si]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},nt={[pn]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},at={[Kf]:i.NEVER,[ep]:i.ALWAYS,[jf]:i.LESS,[yd]:i.LEQUAL,[Zf]:i.EQUAL,[tp]:i.GEQUAL,[Jf]:i.GREATER,[Qf]:i.NOTEQUAL};function ct(F,L){if(L.type===ti&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Un||L.magFilter===Ba||L.magFilter===yr||L.magFilter===bi||L.minFilter===Un||L.minFilter===Ba||L.minFilter===yr||L.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Y[L.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Y[L.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Y[L.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,nt[L.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,nt[L.minFilter]),L.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,at[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===pn||L.minFilter!==yr&&L.minFilter!==bi||L.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function At(F,L){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,L.addEventListener("dispose",b));const K=L.source;let it=f.get(K);it===void 0&&(it={},f.set(K,it));const et=T(L);if(et!==F.__cacheKey){it[et]===void 0&&(it[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),it[et].usedTimes++;const Lt=it[F.__cacheKey];Lt!==void 0&&(it[F.__cacheKey].usedTimes--,Lt.usedTimes===0&&M(L)),F.__cacheKey=et,F.__webglTexture=it[et].texture}return $}function Xt(F,L,$){return Math.floor(Math.floor(F/$)/L)}function j(F,L,$,K){const et=F.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,$,K,L.data);else{et.sort((ut,vt)=>ut.start-vt.start);let Lt=0;for(let ut=1;ut<et.length;ut++){const vt=et[Lt],Nt=et[ut],Rt=vt.start+vt.count,bt=Xt(Nt.start,L.width,4),Qt=Xt(vt.start,L.width,4);Nt.start<=Rt+1&&bt===Qt&&Xt(Nt.start+Nt.count-1,L.width,4)===bt?vt.count=Math.max(vt.count,Nt.start+Nt.count-vt.start):(++Lt,et[Lt]=Nt)}et.length=Lt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let ut=0,vt=et.length;ut<vt;ut++){const Nt=et[ut],Rt=Math.floor(Nt.start/4),bt=Math.ceil(Nt.count/4),Qt=Rt%L.width,z=Math.floor(Rt/L.width),mt=bt,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,mt,Mt,$,K,L.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function V(F,L,$){let K=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(K=i.TEXTURE_3D);const it=At(F,L),et=L.source;e.bindTexture(K,F.__webglTexture,i.TEXTURE0+$);const Lt=n.get(et);if(et.version!==Lt.__version||it===!0){e.activeTexture(i.TEXTURE0+$);const gt=de.getPrimaries(de.workingColorSpace),Ut=L.colorSpace===xi?null:de.getPrimaries(L.colorSpace),zt=L.colorSpace===xi||gt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ut=_(L.image,!1,s.maxTextureSize);ut=Yt(L,ut);const vt=r.convert(L.format,L.colorSpace),Nt=r.convert(L.type);let Rt=E(L.internalFormat,vt,Nt,L.colorSpace,L.isVideoTexture);ct(K,L);let bt;const Qt=L.mipmaps,z=L.isVideoTexture!==!0,mt=Lt.__version===void 0||it===!0,Mt=et.dataReady,It=P(L,ut);if(L.isDepthTexture)Rt=x(L.format===lr,L.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Rt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Rt,ut.width,ut.height,0,vt,Nt,null));else if(L.isDataTexture)if(Qt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,It,Rt,Qt[0].width,Qt[0].height);for(let ft=0,lt=Qt.length;ft<lt;ft++)bt=Qt[ft],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,Nt,bt.data):e.texImage2D(i.TEXTURE_2D,ft,Rt,bt.width,bt.height,0,vt,Nt,bt.data);L.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,It,Rt,ut.width,ut.height),Mt&&j(L,ut,vt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Rt,ut.width,ut.height,0,vt,Nt,ut.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Rt,Qt[0].width,Qt[0].height,ut.depth);for(let ft=0,lt=Qt.length;ft<lt;ft++)if(bt=Qt[ft],L.format!==wn)if(vt!==null)if(z){if(Mt)if(L.layerUpdates.size>0){const Ot=sh(bt.width,bt.height,L.format,L.type);for(const te of L.layerUpdates){const xe=bt.data.subarray(te*Ot/bt.data.BYTES_PER_ELEMENT,(te+1)*Ot/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,te,bt.width,bt.height,1,vt,xe)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,ut.depth,vt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Rt,bt.width,bt.height,ut.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,ut.depth,vt,Nt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Rt,bt.width,bt.height,ut.depth,0,vt,Nt,bt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,It,Rt,Qt[0].width,Qt[0].height);for(let ft=0,lt=Qt.length;ft<lt;ft++)bt=Qt[ft],L.format!==wn?vt!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Rt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,Nt,bt.data):e.texImage2D(i.TEXTURE_2D,ft,Rt,bt.width,bt.height,0,vt,Nt,bt.data)}else if(L.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Rt,ut.width,ut.height,ut.depth),Mt)if(L.layerUpdates.size>0){const ft=sh(ut.width,ut.height,L.format,L.type);for(const lt of L.layerUpdates){const Ot=ut.data.subarray(lt*ft/ut.data.BYTES_PER_ELEMENT,(lt+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ut.width,ut.height,1,vt,Nt,Ot)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,vt,Nt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,ut.width,ut.height,ut.depth,0,vt,Nt,ut.data);else if(L.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,It,Rt,ut.width,ut.height,ut.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,vt,Nt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,ut.width,ut.height,ut.depth,0,vt,Nt,ut.data);else if(L.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,It,Rt,ut.width,ut.height);else{let ft=ut.width,lt=ut.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Rt,ft,lt,0,vt,Nt,null),ft>>=1,lt>>=1}}else if(Qt.length>0){if(z&&mt){const ft=qt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,It,Rt,ft.width,ft.height)}for(let ft=0,lt=Qt.length;ft<lt;ft++)bt=Qt[ft],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,Nt,bt):e.texImage2D(i.TEXTURE_2D,ft,Rt,vt,Nt,bt);L.generateMipmaps=!1}else if(z){if(mt){const ft=qt(ut);e.texStorage2D(i.TEXTURE_2D,It,Rt,ft.width,ft.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Rt,vt,Nt,ut);m(L)&&p(K),Lt.__version=et.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function J(F,L,$){if(L.image.length!==6)return;const K=At(F,L),it=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);const et=n.get(it);if(it.version!==et.__version||K===!0){e.activeTexture(i.TEXTURE0+$);const Lt=de.getPrimaries(de.workingColorSpace),gt=L.colorSpace===xi?null:de.getPrimaries(L.colorSpace),Ut=L.colorSpace===xi||Lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const zt=L.isCompressedTexture||L.image[0].isCompressedTexture,ut=L.image[0]&&L.image[0].isDataTexture,vt=[];for(let lt=0;lt<6;lt++)!zt&&!ut?vt[lt]=_(L.image[lt],!0,s.maxCubemapSize):vt[lt]=ut?L.image[lt].image:L.image[lt],vt[lt]=Yt(L,vt[lt]);const Nt=vt[0],Rt=r.convert(L.format,L.colorSpace),bt=r.convert(L.type),Qt=E(L.internalFormat,Rt,bt,L.colorSpace),z=L.isVideoTexture!==!0,mt=et.__version===void 0||K===!0,Mt=it.dataReady;let It=P(L,Nt);ct(i.TEXTURE_CUBE_MAP,L);let ft;if(zt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Qt,Nt.width,Nt.height);for(let lt=0;lt<6;lt++){ft=vt[lt].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];L.format!==wn?Rt!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,te.width,te.height,Rt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,Qt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,te.width,te.height,Rt,bt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,Qt,te.width,te.height,0,Rt,bt,te.data)}}}else{if(ft=L.mipmaps,z&&mt){ft.length>0&&It++;const lt=qt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Qt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ut){z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,vt[lt].width,vt[lt].height,Rt,bt,vt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Qt,vt[lt].width,vt[lt].height,0,Rt,bt,vt[lt].data);for(let Ot=0;Ot<ft.length;Ot++){const xe=ft[Ot].image[lt].image;z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,xe.width,xe.height,Rt,bt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,Qt,xe.width,xe.height,0,Rt,bt,xe.data)}}else{z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Rt,bt,vt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Qt,Rt,bt,vt[lt]);for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,Rt,bt,te.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,Qt,Rt,bt,te.image[lt])}}}m(L)&&p(i.TEXTURE_CUBE_MAP),et.__version=it.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function _t(F,L,$,K,it,et){const Lt=r.convert($.format,$.colorSpace),gt=r.convert($.type),Ut=E($.internalFormat,Lt,gt,$.colorSpace),zt=n.get(L),ut=n.get($);if(ut.__renderTarget=L,!zt.__hasExternalTextures){const vt=Math.max(1,L.width>>et),Nt=Math.max(1,L.height>>et);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,et,Ut,vt,Nt,L.depth,0,Lt,gt,null):e.texImage2D(it,et,Ut,vt,Nt,0,Lt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,ut.__webglTexture,0,kt(L)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,ut.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(F,L,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),L.depthBuffer){const K=L.depthTexture,it=K&&K.isDepthTexture?K.type:null,et=x(L.stencilBuffer,it),Lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=kt(L);xt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,et,L.width,L.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,et,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,F)}else{const K=L.textures;for(let it=0;it<K.length;it++){const et=K[it],Lt=r.convert(et.format,et.colorSpace),gt=r.convert(et.type),Ut=E(et.internalFormat,Lt,gt,et.colorSpace),zt=kt(L);$&&xt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ut,L.width,L.height):xt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Ut,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(F,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(L.depthTexture);K.__renderTarget=L,(!K.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),D(L.depthTexture,0);const it=K.__webglTexture,et=kt(L);if(L.depthTexture.format===or)xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(L.depthTexture.format===lr)xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(F){const L=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==F.depthTexture){const K=F.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),K){const it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=K}if(F.depthTexture&&!L.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const K=F.texture.mipmaps;K&&K.length>0?yt(L.__webglFramebuffer[0],F):yt(L.__webglFramebuffer,F)}else if($){L.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[K]),L.__webglDepthbuffer[K]===void 0)L.__webglDepthbuffer[K]=i.createRenderbuffer(),Dt(L.__webglDepthbuffer[K],F,!1);else{const it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=L.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,et)}}else{const K=F.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Dt(L.__webglDepthbuffer,F,!1);else{const it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(F,L,$){const K=n.get(F);L!==void 0&&_t(K.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Gt(F)}function O(F){const L=F.texture,$=n.get(F),K=n.get(L);F.addEventListener("dispose",A);const it=F.textures,et=F.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=L.version,o.memory.textures++),et){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let Ut=0;Ut<L.mipmaps.length;Ut++)$.__webglFramebuffer[gt][Ut]=i.createFramebuffer()}else $.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<L.mipmaps.length;gt++)$.__webglFramebuffer[gt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let gt=0,Ut=it.length;gt<Ut;gt++){const zt=n.get(it[gt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&xt(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const Ut=it[gt];$.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);const zt=r.convert(Ut.format,Ut.colorSpace),ut=r.convert(Ut.type),vt=E(Ut.internalFormat,zt,ut,Ut.colorSpace,F.isXRRenderTarget===!0),Nt=kt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,vt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt($.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ct(i.TEXTURE_CUBE_MAP,L);for(let gt=0;gt<6;gt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)_t($.__webglFramebuffer[gt][Ut],F,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ut);else _t($.__webglFramebuffer[gt],F,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(L)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,Ut=it.length;gt<Ut;gt++){const zt=it[gt],ut=n.get(zt);let vt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(vt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,ut.__webglTexture),ct(vt,zt),_t($.__webglFramebuffer,F,zt,i.COLOR_ATTACHMENT0+gt,vt,0),m(zt)&&p(vt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(gt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),ct(gt,L),L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)_t($.__webglFramebuffer[Ut],F,L,i.COLOR_ATTACHMENT0,gt,Ut);else _t($.__webglFramebuffer,F,L,i.COLOR_ATTACHMENT0,gt,0);m(L)&&p(gt),e.unbindTexture()}F.depthBuffer&&Gt(F)}function le(F){const L=F.textures;for(let $=0,K=L.length;$<K;$++){const it=L[$];if(m(it)){const et=S(F),Lt=n.get(it).__webglTexture;e.bindTexture(et,Lt),p(et),e.unbindTexture()}}}const Jt=[],ot=[];function ht(F){if(F.samples>0){if(xt(F)===!1){const L=F.textures,$=F.width,K=F.height;let it=i.COLOR_BUFFER_BIT;const et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(F),gt=L.length>1;if(gt)for(let zt=0;zt<L.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Ut=F.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let zt=0;zt<L.length;zt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[zt]);const ut=n.get(L[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,$,K,0,0,$,K,it,i.NEAREST),c===!0&&(Jt.length=0,ot.length=0,Jt.push(i.COLOR_ATTACHMENT0+zt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Jt.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let zt=0;zt<L.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[zt]);const ut=n.get(L[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const L=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function kt(F){return Math.min(s.maxSamples,F.samples)}function xt(F){const L=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Bt(F){const L=o.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())}function Yt(F,L){const $=F.colorSpace,K=F.format,it=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Ps&&$!==xi&&(de.getTransfer($)===me?(K!==wn||it!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),L}function qt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=O,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt}function Xv(i,t){function e(n,s=xi){let r;const o=de.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fd)return i.BYTE;if(n===pd)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===gr)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===_d)return i.RGB;if(n===wn)return i.RGBA;if(n===or)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===xd)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Md)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Go||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Yo||n===Ko||n===jo||n===Zo||n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===dl||n===ul||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Od(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:qv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kv extends Ds{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Yv,p={},S=e.getContextAttributes();let E=null,x=null;const P=[],b=[],A=new Pt;let w=null;const M=new qe;M.viewport=new Re;const v=new qe;v.viewport=new Re;const y=[M,v],R=new gm;let C=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=P[V];return J===void 0&&(J=new ao,P[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=P[V];return J===void 0&&(J=new ao,P[V]=J),J.getGripSpace()},this.getHand=function(V){let J=P[V];return J===void 0&&(J=new ao,P[V]=J),J.getHandSpace()};function D(V){const J=b.indexOf(V.inputSource);if(J===-1)return;const _t=P[J];_t!==void 0&&(_t.update(V.inputSource,V.frame,l||o),_t.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let V=0;V<P.length;V++){const J=b[V];J!==null&&(b[V]=null,P[V].disconnect(J))}C=null,T=null,m.reset();for(const V in p)delete p[V];t.setRenderTarget(E),u=null,f=null,d=null,s=null,x=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Dt=null,yt=null;S.depth&&(yt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=S.stencil?lr:or,Dt=S.stencil?ar:Vi);const Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new qn(f.textureWidth,f.textureHeight,{format:wn,type:ri,depthTexture:new kd(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new qn(u.framebufferWidth,u.framebufferHeight,{format:wn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(V){for(let J=0;J<V.removed.length;J++){const _t=V.removed[J],Dt=b.indexOf(_t);Dt>=0&&(b[Dt]=null,P[Dt].disconnect(_t))}for(let J=0;J<V.added.length;J++){const _t=V.added[J];let Dt=b.indexOf(_t);if(Dt===-1){for(let Gt=0;Gt<P.length;Gt++)if(Gt>=b.length){b.push(_t),Dt=Gt;break}else if(b[Gt]===null){b[Gt]=_t,Dt=Gt;break}if(Dt===-1)break}const yt=P[Dt];yt&&yt.connect(_t)}}const k=new B,Y=new B;function nt(V,J,_t){k.setFromMatrixPosition(J.matrixWorld),Y.setFromMatrixPosition(_t.matrixWorld);const Dt=k.distanceTo(Y),yt=J.projectionMatrix.elements,Gt=_t.projectionMatrix.elements,ve=yt[14]/(yt[10]-1),O=yt[14]/(yt[10]+1),le=(yt[9]+1)/yt[5],Jt=(yt[9]-1)/yt[5],ot=(yt[8]-1)/yt[0],ht=(Gt[8]+1)/Gt[0],kt=ve*ot,xt=ve*ht,Bt=Dt/(-ot+ht),Yt=Bt*-ot;if(J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Yt),V.translateZ(Bt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),yt[10]===-1)V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const qt=ve+Bt,F=O+Bt,L=kt-Yt,$=xt+(Dt-Yt),K=le*O/F*qt,it=Jt*O/F*qt;V.projectionMatrix.makePerspective(L,$,K,it,qt,F),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function at(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let J=V.near,_t=V.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),R.near=v.near=M.near=J,R.far=v.far=M.far=_t,(C!==R.near||T!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,T=R.far),R.layers.mask=V.layers.mask|6,M.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;const Dt=V.parent,yt=R.cameras;at(R,Dt);for(let Gt=0;Gt<yt.length;Gt++)at(yt[Gt],Dt);yt.length===2?nt(R,M,v):R.projectionMatrix.copy(M.projectionMatrix),ct(V,R,Dt)};function ct(V,J,_t){_t===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(_t.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=cr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(V){return p[V]};let At=null;function Xt(V,J){if(h=J.getViewerPose(l||o),g=J,h!==null){const _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Dt=!1;_t.length!==R.cameras.length&&(R.cameras.length=0,Dt=!0);for(let O=0;O<_t.length;O++){const le=_t[O];let Jt=null;if(u!==null)Jt=u.getViewport(le);else{const ht=d.getViewSubImage(f,le);Jt=ht.viewport,O===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let ot=y[O];ot===void 0&&(ot=new qe,ot.layers.enable(O),ot.viewport=new Re,y[O]=ot),ot.matrix.fromArray(le.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(le.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),O===0&&(R.matrix.copy(ot.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Dt===!0&&R.cameras.push(ot)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const O=d.getDepthInformation(_t[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let O=0;O<_t.length;O++){const le=_t[O].camera;if(le){let Jt=p[le];Jt||(Jt=new Od,p[le]=Jt);const ot=d.getCameraImage(le);Jt.sourceTexture=ot}}}}for(let _t=0;_t<P.length;_t++){const Dt=b[_t],yt=P[_t];Dt!==null&&yt!==void 0&&yt.update(Dt,J,l||o)}At&&At(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const j=new Vd;j.setAnimationLoop(Xt),this.setAnimationLoop=function(V){At=V},this.dispose=function(){}}}const Ni=new ai,jv=new Se;function Zv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),E=S.envMap,x=S.envMapRotation;E&&(m.envMap.value=E,Ni.copy(x),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(Ni)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){const x=E.program;n.uniformBlockBinding(S,x)}function l(S,E){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));const P=E.program;n.updateUBOMapping(S,P);const b=t.render.frame;r[S.id]!==b&&(f(S),r[S.id]=b)}function h(S){const E=d();S.__bindingPointIndex=E;const x=i.createBuffer(),P=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=s[S.id],x=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,A=x.length;b<A;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,v=w.length;M<v;M++){const y=w[M];if(u(y,b,M,P)===!0){const R=y.__offset,C=Array.isArray(y.value)?y.value:[y.value];let T=0;for(let D=0;D<C.length;D++){const U=C[D],G=_(U);typeof U=="number"||typeof U=="boolean"?(y.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+T,y.__data)):U.isMatrix3?(y.__data[0]=U.elements[0],y.__data[1]=U.elements[1],y.__data[2]=U.elements[2],y.__data[3]=0,y.__data[4]=U.elements[3],y.__data[5]=U.elements[4],y.__data[6]=U.elements[5],y.__data[7]=0,y.__data[8]=U.elements[6],y.__data[9]=U.elements[7],y.__data[10]=U.elements[8],y.__data[11]=0):(U.toArray(y.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,E,x,P){const b=S.value,A=E+"_"+x;if(P[A]===void 0)return typeof b=="number"||typeof b=="boolean"?P[A]=b:P[A]=b.clone(),!0;{const w=P[A];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return P[A]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(S){const E=S.uniforms;let x=0;const P=16;for(let A=0,w=E.length;A<w;A++){const M=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,y=M.length;v<y;v++){const R=M[v],C=Array.isArray(R.value)?R.value:[R.value];for(let T=0,D=C.length;T<D;T++){const U=C[T],G=_(U),k=x%P,Y=k%G.boundary,nt=k+Y;x+=Y,nt!==0&&P-nt<G.storage&&(x+=P-nt),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=G.storage}}}const b=x%P;return b>0&&(x+=P-b),S.__size=x,S.__cache={},this}function _(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){const E=S.target;E.removeEventListener("dispose",m);const x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Qv{constructor(t={}){const{canvas:e=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let P=!1;this._outputColorSpace=He;let b=0,A=0,w=null,M=-1,v=null;const y=new Re,R=new Re;let C=null;const T=new re(0);let D=0,U=e.width,G=e.height,k=1,Y=null,nt=null;const at=new Re(0,0,U,G),ct=new Re(0,0,U,G);let At=!1;const Xt=new Ud;let j=!1,V=!1;const J=new Se,_t=new B,Dt=new Re,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ve(){return w===null?k:1}let O=n;function le(I,W){return e.getContext(I,W)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){const W="webgl2";if(O=le(W,I),O===null)throw le(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Jt,ot,ht,kt,xt,Bt,Yt,qt,F,L,$,K,it,et,Lt,gt,Ut,zt,ut,vt,Nt,Rt,bt,Qt;function z(){Jt=new c2(O),Jt.init(),Rt=new Xv(O,Jt),ot=new n2(O,Jt,t,Rt),ht=new Vv(O,Jt),ot.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),kt=new u2(O),xt=new Pv,Bt=new Wv(O,Jt,ht,xt,ot,Rt,kt),Yt=new s2(x),qt=new l2(x),F=new _m(O),bt=new t2(O,F),L=new h2(O,F,kt,bt),$=new p2(O,L,F,kt),ut=new f2(O,ot,Bt),gt=new i2(xt),K=new Cv(x,Yt,qt,Jt,ot,bt,gt),it=new Zv(x,xt),et=new Iv,Lt=new Ov(Jt),zt=new Qg(x,Yt,qt,ht,$,u,c),Ut=new Gv(x,$,ot),Qt=new Jv(O,kt,ot,ht),vt=new e2(O,Jt,kt),Nt=new d2(O,Jt,kt),kt.programs=K.programs,x.capabilities=ot,x.extensions=Jt,x.properties=xt,x.renderLists=et,x.shadowMap=Ut,x.state=ht,x.info=kt}z();const mt=new Kv(x,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=Jt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Jt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(U,G,!1))},this.getSize=function(I){return I.set(U,G)},this.setSize=function(I,W,Q=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,G=W,e.width=Math.floor(I*k),e.height=Math.floor(W*k),Q===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(U*k,G*k).floor()},this.setDrawingBufferSize=function(I,W,Q){U=I,G=W,k=Q,e.width=Math.floor(I*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(y)},this.getViewport=function(I){return I.copy(at)},this.setViewport=function(I,W,Q,tt){I.isVector4?at.set(I.x,I.y,I.z,I.w):at.set(I,W,Q,tt),ht.viewport(y.copy(at).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,W,Q,tt){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,W,Q,tt),ht.scissor(R.copy(ct).multiplyScalar(k).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(I){ht.setScissorTest(At=I)},this.setOpaqueSort=function(I){Y=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,Q=!0){let tt=0;if(I){let X=!1;if(w!==null){const pt=w.texture.format;X=pt===Fl||pt===Nl||pt===Ul}if(X){const pt=w.texture.type,Et=pt===ri||pt===Vi||pt===rr||pt===ar||pt===Il||pt===Dl,Ft=zt.getClearColor(),Ct=zt.getClearAlpha(),$t=Ft.r,jt=Ft.g,Ht=Ft.b;Et?(g[0]=$t,g[1]=jt,g[2]=Ht,g[3]=Ct,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=$t,_[1]=jt,_[2]=Ht,_[3]=Ct,O.clearBufferiv(O.COLOR,0,_))}else tt|=O.COLOR_BUFFER_BIT}W&&(tt|=O.DEPTH_BUFFER_BIT),Q&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),zt.dispose(),et.dispose(),Lt.dispose(),xt.dispose(),Yt.dispose(),qt.dispose(),$.dispose(),bt.dispose(),Qt.dispose(),K.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Gn),mt.removeEventListener("sessionend",ec),Ri.stop()};function Mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const I=kt.autoReset,W=Ut.enabled,Q=Ut.autoUpdate,tt=Ut.needsUpdate,X=Ut.type;z(),kt.autoReset=I,Ut.enabled=W,Ut.autoUpdate=Q,Ut.needsUpdate=tt,Ut.type=X}function ft(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){const W=I.target;W.removeEventListener("dispose",lt),Ot(W)}function Ot(I){te(I),xt.remove(I)}function te(I){const W=xt.get(I).programs;W!==void 0&&(W.forEach(function(Q){K.releaseProgram(Q)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,Q,tt,X,pt){W===null&&(W=yt);const Et=X.isMesh&&X.matrixWorld.determinant()<0,Ft=ru(I,W,Q,tt,X);ht.setMaterial(tt,Et);let Ct=Q.index,$t=1;if(tt.wireframe===!0){if(Ct=L.getWireframeAttribute(Q),Ct===void 0)return;$t=2}const jt=Q.drawRange,Ht=Q.attributes.position;let ae=jt.start*$t,pe=(jt.start+jt.count)*$t;pt!==null&&(ae=Math.max(ae,pt.start*$t),pe=Math.min(pe,(pt.start+pt.count)*$t)),Ct!==null?(ae=Math.max(ae,0),pe=Math.min(pe,Ct.count)):Ht!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,Ht.count));const Ae=pe-ae;if(Ae<0||Ae===1/0)return;bt.setup(X,tt,Ft,Q,Ct);let ye,_e=vt;if(Ct!==null&&(ye=F.get(Ct),_e=Nt,_e.setIndex(ye)),X.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*ve()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(X.isLine){let Wt=tt.linewidth;Wt===void 0&&(Wt=1),ht.setLineWidth(Wt*ve()),X.isLineSegments?_e.setMode(O.LINES):X.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else X.isPoints?_e.setMode(O.POINTS):X.isSprite&&_e.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Wt=X._multiDrawStarts,we=X._multiDrawCounts,ce=X._multiDrawCount,on=Ct?F.get(Ct).bytesPerElement:1,Ki=xt.get(tt).currentProgram.getUniforms();for(let ln=0;ln<ce;ln++)Ki.setValue(O,"_gl_DrawID",ln),_e.render(Wt[ln]/on,we[ln])}else if(X.isInstancedMesh)_e.renderInstances(ae,Ae,X.count);else if(Q.isInstancedBufferGeometry){const Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,we=Math.min(Q.instanceCount,Wt);_e.renderInstances(ae,Ae,we)}else _e.render(ae,Ae)};function xe(I,W,Q){I.transparent===!0&&I.side===un&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,Mr(I,W,Q),I.side=Ti,I.needsUpdate=!0,Mr(I,W,Q),I.side=un):Mr(I,W,Q)}this.compile=function(I,W,Q=null){Q===null&&(Q=I),p=Lt.get(Q),p.init(W),E.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==Q&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const tt=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pt=X.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Ft=pt[Et];xe(Ft,Q,X),tt.add(Ft)}else xe(pt,Q,X),tt.add(pt)}),p=E.pop(),tt},this.compileAsync=function(I,W,Q=null){const tt=this.compile(I,W,Q);return new Promise(X=>{function pt(){if(tt.forEach(function(Et){xt.get(Et).currentProgram.isReady()&&tt.delete(Et)}),tt.size===0){X(I);return}setTimeout(pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ue=null;function $n(I){ue&&ue(I)}function Gn(){Ri.stop()}function ec(){Ri.start()}const Ri=new Vd;Ri.setAnimationLoop($n),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(I){ue=I,mt.setAnimationLoop(I),I===null?Ri.stop():Ri.start()},mt.addEventListener("sessionstart",Gn),mt.addEventListener("sessionend",ec),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,W,w),p=Lt.get(I,E.length),p.init(W),E.push(p),J.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Xt.setFromProjectionMatrix(J,Xn,W.reversedDepth),V=this.localClippingEnabled,j=gt.init(this.clippingPlanes,V),m=et.get(I,S.length),m.init(),S.push(m),mt.enabled===!0&&mt.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Pa(pt,W,-1/0,x.sortObjects)}Pa(I,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,nt),Gt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Gt&&zt.addToRenderList(m,I),this.info.render.frame++,j===!0&&gt.beginShadows();const Q=p.state.shadowsArray;Ut.render(Q,I,W),j===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const pt=W.cameras;if(X.length>0)for(let Et=0,Ft=pt.length;Et<Ft;Et++){const Ct=pt[Et];ic(tt,X,I,Ct)}Gt&&zt.render(I);for(let Et=0,Ft=pt.length;Et<Ft;Et++){const Ct=pt[Et];nc(m,I,Ct,Ct.viewport)}}else X.length>0&&ic(tt,X,I,W),Gt&&zt.render(I),nc(m,I,W);w!==null&&A===0&&(Bt.updateMultisampleRenderTarget(w),Bt.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,W),bt.resetDefaultState(),M=-1,v=null,E.pop(),E.length>0?(p=E[E.length-1],j===!0&&gt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Pa(I,W,Q,tt){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Xt.intersectsSprite(I)){tt&&Dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);const Et=$.update(I),Ft=I.material;Ft.visible&&m.push(I,Et,Ft,Q,Dt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Xt.intersectsObject(I))){const Et=$.update(I),Ft=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Dt.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Dt.copy(Et.boundingSphere.center)),Dt.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(Ft)){const Ct=Et.groups;for(let $t=0,jt=Ct.length;$t<jt;$t++){const Ht=Ct[$t],ae=Ft[Ht.materialIndex];ae&&ae.visible&&m.push(I,Et,ae,Q,Dt.z,Ht)}}else Ft.visible&&m.push(I,Et,Ft,Q,Dt.z,null)}}const pt=I.children;for(let Et=0,Ft=pt.length;Et<Ft;Et++)Pa(pt[Et],W,Q,tt)}function nc(I,W,Q,tt){const X=I.opaque,pt=I.transmissive,Et=I.transparent;p.setupLightsView(Q),j===!0&&gt.setGlobalState(x.clippingPlanes,Q),tt&&ht.viewport(y.copy(tt)),X.length>0&&xr(X,W,Q),pt.length>0&&xr(pt,W,Q),Et.length>0&&xr(Et,W,Q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ic(I,W,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new qn(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?gr:ri,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const pt=p.state.transmissionRenderTarget[tt.id],Et=tt.viewport||y;pt.setSize(Et.z*x.transmissionResolutionScale,Et.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Ct=x.getActiveCubeFace(),$t=x.getActiveMipmapLevel();x.setRenderTarget(pt),x.getClearColor(T),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&zt.render(Q);const jt=x.toneMapping;x.toneMapping=Ei;const Ht=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),j===!0&&gt.setGlobalState(x.clippingPlanes,tt),xr(I,Q,tt),Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let pe=0,Ae=W.length;pe<Ae;pe++){const ye=W[pe],_e=ye.object,Wt=ye.geometry,we=ye.material,ce=ye.group;if(we.side===un&&_e.layers.test(tt.layers)){const on=we.side;we.side=sn,we.needsUpdate=!0,sc(_e,Q,tt,Wt,we,ce),we.side=on,we.needsUpdate=!0,ae=!0}}ae===!0&&(Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt))}x.setRenderTarget(Ft,Ct,$t),x.setClearColor(T,D),Ht!==void 0&&(tt.viewport=Ht),x.toneMapping=jt}function xr(I,W,Q){const tt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pt=I.length;X<pt;X++){const Et=I[X],Ft=Et.object,Ct=Et.geometry,$t=Et.group;let jt=Et.material;jt.allowOverride===!0&&tt!==null&&(jt=tt),Ft.layers.test(Q.layers)&&sc(Ft,W,Q,Ct,jt,$t)}}function sc(I,W,Q,tt,X,pt){I.onBeforeRender(x,W,Q,tt,X,pt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(x,W,Q,tt,I,pt),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,x.renderBufferDirect(Q,W,tt,X,I,pt),X.side=Ti,X.needsUpdate=!0,x.renderBufferDirect(Q,W,tt,X,I,pt),X.side=un):x.renderBufferDirect(Q,W,tt,X,I,pt),I.onAfterRender(x,W,Q,tt,X,pt)}function Mr(I,W,Q){W.isScene!==!0&&(W=yt);const tt=xt.get(I),X=p.state.lights,pt=p.state.shadowsArray,Et=X.state.version,Ft=K.getParameters(I,X.state,pt,W,Q),Ct=K.getProgramCacheKey(Ft);let $t=tt.programs;tt.environment=I.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(I.isMeshStandardMaterial?qt:Yt).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",lt),$t=new Map,tt.programs=$t);let jt=$t.get(Ct);if(jt!==void 0){if(tt.currentProgram===jt&&tt.lightsStateVersion===Et)return ac(I,Ft),jt}else Ft.uniforms=K.getUniforms(I),I.onBeforeCompile(Ft,x),jt=K.acquireProgram(Ft,Ct),$t.set(Ct,jt),tt.uniforms=Ft.uniforms;const Ht=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),ac(I,Ft),tt.needsLights=ou(I),tt.lightsStateVersion=Et,tt.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=jt,tt.uniformsList=null,jt}function rc(I){if(I.uniformsList===null){const W=I.currentProgram.getUniforms();I.uniformsList=sa.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function ac(I,W){const Q=xt.get(I);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function ru(I,W,Q,tt,X){W.isScene!==!0&&(W=yt),Bt.resetTextureUnits();const pt=W.fog,Et=tt.isMeshStandardMaterial?W.environment:null,Ft=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ps,Ct=(tt.isMeshStandardMaterial?qt:Yt).get(tt.envMap||Et),$t=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ht=!!Q.morphAttributes.position,ae=!!Q.morphAttributes.normal,pe=!!Q.morphAttributes.color;let Ae=Ei;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ae=x.toneMapping);const ye=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_e=ye!==void 0?ye.length:0,Wt=xt.get(tt),we=p.state.lights;if(j===!0&&(V===!0||I!==v)){const Ye=I===v&&tt.id===M;gt.setState(tt,I,Ye)}let ce=!1;tt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==we.state.version||Wt.outputColorSpace!==Ft||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isBatchedMesh&&Wt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Wt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Wt.instancingMorph===!1&&X.morphTexture!==null||Wt.envMap!==Ct||tt.fog===!0&&Wt.fog!==pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==gt.numPlanes||Wt.numIntersection!==gt.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==jt||Wt.morphTargets!==Ht||Wt.morphNormals!==ae||Wt.morphColors!==pe||Wt.toneMapping!==Ae||Wt.morphTargetsCount!==_e)&&(ce=!0):(ce=!0,Wt.__version=tt.version);let on=Wt.currentProgram;ce===!0&&(on=Mr(tt,W,X));let Ki=!1,ln=!1,Fs=!1;const Ee=on.getUniforms(),vn=Wt.uniforms;if(ht.useProgram(on.program)&&(Ki=!0,ln=!0,Fs=!0),tt.id!==M&&(M=tt.id,ln=!0),Ki||v!==I){ht.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ee.setValue(O,"projectionMatrix",I.projectionMatrix),Ee.setValue(O,"viewMatrix",I.matrixWorldInverse);const en=Ee.map.cameraPosition;en!==void 0&&en.setValue(O,_t.setFromMatrixPosition(I.matrixWorld)),ot.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,ln=!0,Fs=!0)}if(X.isSkinnedMesh){Ee.setOptional(O,X,"bindMatrix"),Ee.setOptional(O,X,"bindMatrixInverse");const Ye=X.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ee.setValue(O,"boneTexture",Ye.boneTexture,Bt))}X.isBatchedMesh&&(Ee.setOptional(O,X,"batchingTexture"),Ee.setValue(O,"batchingTexture",X._matricesTexture,Bt),Ee.setOptional(O,X,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",X._indirectTexture,Bt),Ee.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",X._colorsTexture,Bt));const _n=Q.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ut.update(X,Q,on),(ln||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,Ee.setValue(O,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(vn.envMap.value=Ct,vn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(vn.envMapIntensity.value=W.environmentIntensity),ln&&(Ee.setValue(O,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&au(vn,Fs),pt&&tt.fog===!0&&it.refreshFogUniforms(vn,pt),it.refreshMaterialUniforms(vn,tt,k,G,p.state.transmissionRenderTarget[I.id]),sa.upload(O,rc(Wt),vn,Bt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(sa.upload(O,rc(Wt),vn,Bt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(O,"center",X.center),Ee.setValue(O,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(O,"normalMatrix",X.normalMatrix),Ee.setValue(O,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Ye=tt.uniformsGroups;for(let en=0,La=Ye.length;en<La;en++){const Ci=Ye[en];Qt.update(Ci,on),Qt.bind(Ci,on)}}return on}function au(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function ou(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,W,Q){const tt=xt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),xt.get(I.texture).__webglTexture=W,xt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){const Q=xt.get(I);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const lu=O.createFramebuffer();this.setRenderTarget=function(I,W=0,Q=0){w=I,b=W,A=Q;let tt=!0,X=null,pt=!1,Et=!1;if(I){const Ct=xt.get(I);if(Ct.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(O.FRAMEBUFFER,null),tt=!1;else if(Ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(I);else if(Ct.__hasExternalTextures)Bt.rebindTextures(I,xt.get(I.texture).__webglTexture,xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ht=I.depthTexture;if(Ct.__boundDepthTexture!==Ht){if(Ht!==null&&xt.has(Ht)&&(I.width!==Ht.image.width||I.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(I)}}const $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);const jt=xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[W])?X=jt[W][Q]:X=jt[W],pt=!0):I.samples>0&&Bt.useMultisampledRTT(I)===!1?X=xt.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[Q]:X=jt,y.copy(I.viewport),R.copy(I.scissor),C=I.scissorTest}else y.copy(at).multiplyScalar(k).floor(),R.copy(ct).multiplyScalar(k).floor(),C=At;if(Q!==0&&(X=lu),ht.bindFramebuffer(O.FRAMEBUFFER,X)&&tt&&ht.drawBuffers(I,X),ht.viewport(y),ht.scissor(R),ht.setScissorTest(C),pt){const Ct=xt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ct.__webglTexture,Q)}else if(Et){const Ct=W;for(let $t=0;$t<I.textures.length;$t++){const jt=xt.get(I.textures[$t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+$t,jt.__webglTexture,Q,Ct)}}else if(I!==null&&Q!==0){const Ct=xt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(I,W,Q,tt,X,pt,Et,Ft=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct){ht.bindFramebuffer(O.FRAMEBUFFER,Ct);try{const $t=I.textures[Ft],jt=$t.format,Ht=$t.type;if(!ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-tt&&Q>=0&&Q<=I.height-X&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(W,Q,tt,X,Rt.convert(jt),Rt.convert(Ht),pt))}finally{const $t=w!==null?xt.get(w).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,W,Q,tt,X,pt,Et,Ft=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct)if(W>=0&&W<=I.width-tt&&Q>=0&&Q<=I.height-X){ht.bindFramebuffer(O.FRAMEBUFFER,Ct);const $t=I.textures[Ft],jt=$t.format,Ht=$t.type;if(!ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(W,Q,tt,X,Rt.convert(jt),Rt.convert(Ht),0);const pe=w!==null?xt.get(w).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,pe);const Ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await xp(O,Ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.deleteBuffer(ae),O.deleteSync(Ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,Q=0){const tt=Math.pow(2,-Q),X=Math.floor(I.image.width*tt),pt=Math.floor(I.image.height*tt),Et=W!==null?W.x:0,Ft=W!==null?W.y:0;Bt.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Et,Ft,X,pt),ht.unbindTexture()};const cu=O.createFramebuffer(),hu=O.createFramebuffer();this.copyTextureToTexture=function(I,W,Q=null,tt=null,X=0,pt=null){pt===null&&(X!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let Et,Ft,Ct,$t,jt,Ht,ae,pe,Ae;const ye=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(Q!==null)Et=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Ct=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,jt=Q.min.y,Ht=Q.isBox3?Q.min.z:0;else{const _n=Math.pow(2,-X);Et=Math.floor(ye.width*_n),Ft=Math.floor(ye.height*_n),I.isDataArrayTexture?Ct=ye.depth:I.isData3DTexture?Ct=Math.floor(ye.depth*_n):Ct=1,$t=0,jt=0,Ht=0}tt!==null?(ae=tt.x,pe=tt.y,Ae=tt.z):(ae=0,pe=0,Ae=0);const _e=Rt.convert(W.format),Wt=Rt.convert(W.type);let we;W.isData3DTexture?(Bt.setTexture3D(W,0),we=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Bt.setTexture2DArray(W,0),we=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(W,0),we=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=O.getParameter(O.UNPACK_ROW_LENGTH),on=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ki=O.getParameter(O.UNPACK_SKIP_PIXELS),ln=O.getParameter(O.UNPACK_SKIP_ROWS),Fs=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$t),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ht);const Ee=I.isDataArrayTexture||I.isData3DTexture,vn=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){const _n=xt.get(I),Ye=xt.get(W),en=xt.get(_n.__renderTarget),La=xt.get(Ye.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,en.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let Ci=0;Ci<Ct;Ci++)Ee&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,X,Ht+Ci),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(W).__webglTexture,pt,Ae+Ci)),O.blitFramebuffer($t,jt,Et,Ft,ae,pe,Et,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||xt.has(I)){const _n=xt.get(I),Ye=xt.get(W);ht.bindFramebuffer(O.READ_FRAMEBUFFER,cu),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,hu);for(let en=0;en<Ct;en++)Ee?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_n.__webglTexture,X,Ht+en):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_n.__webglTexture,X),vn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,pt,Ae+en):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,pt),X!==0?O.blitFramebuffer($t,jt,Et,Ft,ae,pe,Et,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):vn?O.copyTexSubImage3D(we,pt,ae,pe,Ae+en,$t,jt,Et,Ft):O.copyTexSubImage2D(we,pt,ae,pe,$t,jt,Et,Ft);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else vn?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(we,pt,ae,pe,Ae,Et,Ft,Ct,_e,Wt,ye.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(we,pt,ae,pe,Ae,Et,Ft,Ct,_e,ye.data):O.texSubImage3D(we,pt,ae,pe,Ae,Et,Ft,Ct,_e,Wt,ye):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,ae,pe,Et,Ft,_e,Wt,ye.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,ae,pe,ye.width,ye.height,_e,ye.data):O.texSubImage2D(O.TEXTURE_2D,pt,ae,pe,Et,Ft,_e,Wt,ye);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,on),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ki),O.pixelStorei(O.UNPACK_SKIP_ROWS,ln),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Fs),pt===0&&W.generateMipmaps&&O.generateMipmap(we),ht.unbindTexture()},this.initRenderTarget=function(I){xt.get(I).__webglFramebuffer===void 0&&Bt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Bt.setTextureCube(I,0):I.isData3DTexture?Bt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Bt.setTexture2DArray(I,0):Bt.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){b=0,A=0,w=null,ht.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function Yd(){const i=new Float32Array(13800);for(let s=0;s<i.length;s++)i[s]=Math.random();const t=new Ce;t.setAttribute("position",new mn(i,3));const e=new Qe({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0}},vertexShader:`
    uniform float time,travel,size,speed;
    uniform bool snow;
    varying float alpha;
    void main(){
      vec3 p=position;
      float k=0.53+.47*p.x;
      float wind=sin(time*.78+p.z*96.)*.014;
      p.x=fract(p.x+time*.047+wind)-.5;
      p.y=fract(p.y-time*k*(snow?.265:1.66));
      p.z=fract(p.z-travel/32.);
      vec3 world=cameraPosition+vec3(p.x*32.,p.y*10.-2.,-p.z*32.);
      vec4 pos=modelViewMatrix*vec4(world,1.);
      gl_Position=projectionMatrix*pos;
      gl_PointSize=clamp((snow?24.:123.+speed*27.)*size/max(1.,-pos.z),1.45,snow?8.:34.);
      alpha=smoothstep(1.1,4.,-pos.z)*(1.-smoothstep(14.,32.,-pos.z))*k;
    }`,fragmentShader:`
    uniform bool snow;
    varying float alpha;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float mask=snow?1.-smoothstep(.14,.5,length(p)):(1.-smoothstep(.018,.131,abs(p.x-.09*p.y)))*(1.-4.*p.y*p.y);
      gl_FragColor=vec4(.79,.89,1.,mask*alpha*(snow?.95:.72));
    }`}),n=new Fd(t,e);return n.frustumCulled=!1,n.renderOrder=7,n}function t_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ce;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Ch(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);const g=Ch(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ch(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new mn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const $s=new B;function Mn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;$s.copy(t),$s[n]=0,$s.normalize();const l=.5*o/(o+a),h=1-$s.angleTo(i)/c;return Math.sign($s[e])===1?h*l:a/(o+a)+l+l*(1-h)}class $l extends Wi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new B,m=.5/o;for(let p=0,S=0;p<d.length;p+=3,S+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[S+0]=Mn(_,l,"z","y",r,n),u[S+1]=1-Mn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),u[S+0]=1-Mn(_,l,"z","y",r,n),u[S+1]=1-Mn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),u[S+0]=1-Mn(_,l,"x","z",r,t),u[S+1]=Mn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),u[S+0]=1-Mn(_,l,"x","z",r,t),u[S+1]=1-Mn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),u[S+0]=1-Mn(_,l,"x","y",r,t),u[S+1]=1-Mn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),u[S+0]=Mn(_,l,"x","y",r,t),u[S+1]=1-Mn(_,l,"y","x",r,e);break}}static fromJSON(t){return new $l(t.width,t.height,t.depth,t.segments,t.radius)}}function ge(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Kp(n);return s.colorSpace=He,s.anisotropy=4,s}function Tt(i,t){return new Sa({color:i,map:t||null,side:un})}function Vt(i,t,e,n=0,s=0,r=0){const o=new $e(t,e);return i.add(o),o.position.set(n,s,r),o}function q(i,t,e,n,s,r,o,a,c=0){return Vt(i,c?new $l(r,o,a,2,c):new Wi(r,o,a),t,e,n,s)}function Te(i,t,e,n,s,r,o){return Vt(i,new Xi(r,o),t,e,n,s)}function Ai(i){const t=new Map;for(const e of[...i.children]){if(!(e instanceof $e))continue;const n=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new oe(new Float32Array(2*s.attributes.position.count),2)),n.push(s),t.set(e.material,n),i.remove(e)}t.forEach((e,n)=>{const s=t_(e);Vt(i,s,n);for(const r of e)r.dispose()})}const e_=ge(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);for(const[e,n]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});function Be(i,t,e,n,s,r,o,a=1){const c=new pa(new zl({map:e_,color:t,opacity:a,transparent:!0,depthWrite:!1,blending:ha}));return c.position.set(e,n,s),c.scale.set(r,o,1),i.add(c),c}function Yl(){const i=new Uint8Array(1048576);let t=877;for(let n=0;n<i.length;n++)t=Math.imul(t,1664525)+1013904223|0,i[n]=t>>>24;const e=new Xp(i,512,512,wn);return e.wrapS=e.wrapT=si,e.magFilter=Un,e.minFilter=bi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const vl={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function n_(i){const{square:t,hatch:e,low:n}=i;return Tt(16777215,ge(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((a,c)=>r.addColorStop(c/6,a)),s.fillStyle=r,s.fillRect(0,0,512,128),i.vintage){const a=i.id==="shiden"||i.id==="kiri"?2:1;for(let c=0;c<a;c++){s.fillStyle="#141827",s.fillRect(403/a*c+5,9,403/a-4,110);const l=i.id==="nagi",h=s.createLinearGradient(0,16,0,112);(l?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,f)=>h.addColorStop(f/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=l?"#ff8211":"#ffeab3",s.fillRect(403/a*c+16,21,403/a-27,85),s.fillStyle=l?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/a*(c+.5),62,68/a,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let c=0;c<512;c+=8)s.fillRect(c,0,2,128);return}if(i.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const a=i.id==="guren"?4:i.id==="tsuki"?2:3;for(let c=0;c<a;c++){const l=320/a,h=76+c*l;s.fillStyle="#183652",s.fillRect(h,12,l-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,l-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,l-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(i.id==="sora"||i.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const o=n?3:2;for(let a=0;a<o;a++){const c=16+404*(a+.5)/o,l=404/o*.46,h=a===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(c-l,11,l*2,104,t?7:39),s.fill(),s.save(),s.translate(c,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let a=0;a<9;a++)s.fillStyle=a%2?"#ff9a20":"#ffce7f",s.fillRect(436+a*7,15,6,93);s.fillStyle="#ffffff25";for(let a=0;a<508;a+=6)s.fillRect(a,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function i_(){const i=ge(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Tt(16777215,i)}const Kl=new ma().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Kl.wrapS=si;const Kd=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,Z=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>bd.smoothstep(e,i,t);function jd(i,t,e){return[Z(i[0],t[0],e),Z(i[1],t[1],e),Z(i[2],t[2],e)]}function St(i,t=0,e=0,n=0){return[i[0]+t,i[1]+e,i[2]+n]}function be(i){const t=i.slice(1).map(([n,s],r)=>(s-i[r][1])/(n-i[r][0])),e=i.map((n,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],o=t[s];return r*o<=0?0:2*r*o/(r+o)});return n=>{const s=i.findIndex(h=>h[0]>=n);if(s<1)return i[s===0?0:i.length-1][1];const[r,o]=i[s-1],[a,c]=i[s],l=(n-r)/(a-r);return Z(o,c,l*l*(3-2*l))+(a-r)*l*(1-l)*((1-l)*e[s-1]-l*e[s])}}function st(i,t,e,n,s){const r=[],o=[],a=[];for(let l=0;l<=n;l++)for(let h=0;h<=e;h++){const d=h/e,f=l/n;if(r.push(...s(d,f)),o.push(d,f),h<e&&l<n){const u=l*(e+1)+h,g=u+e+1;a.push(u,u+1,g,g,u+1,g+1)}}const c=new Ce;return c.setAttribute("position",new oe(r,3)),c.setAttribute("uv",new oe(o,2)),c.setIndex(a),c.computeVertexNormals(),Vt(i,c,t)}function dt(i,t,e,n,s){const r=new zd(Array.from({length:e+1},(o,a)=>new B(...s(a/e))));Vt(i,new Wl(r,e,n,4,!1),t)}function gs(i,t,e){const n=e==="glass"||e==="windshield";return new Qe({side:un,uniforms:{garage:{value:Kl},studio:{value:!1},base:{value:new re(i)},city:{value:t}},defines:{IS_GLASS:Number(n),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
      varying vec3 world,n;
      varying vec2 tex;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        n=normalize(mat3(modelMatrix)*normal);
        tex=uv;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform vec3 base;
      uniform bool studio;
      uniform sampler2D city;
      ${Kd}
      varying vec3 world,n;
      varying vec2 tex;
      float band(float d,float w){
        // Keep a thin reflection stable when it falls between adjacent pixels.
        float width=max(w,min(.28,fwidth(d)*.66));
        return (1.-smoothstep(0.,width,abs(d)))*w/width;
      }
      void main(){
        vec3 V=normalize(cameraPosition-world);
        vec3 N=normalize(n);
        if(dot(N,V)<0.) N=-N;
        vec3 R=reflect(-V,N);
        float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
        // Long studio softboxes are intersected in reflection space. The
        // apparent width changes continuously as shoulders turn away.
        float pool=0.;
        vec3 env=vec3(0.);
        vec3 refl=vec3(0.);
        float k=R.y;
        vec3 strip=vec3(.62,.82,1.);
        if(studio){
          // Box-projected lookups preserve parallax across the car. A compact
          // tone curve rolls the probe's fluorescent highlights off into white.
          vec3 L=normalize(R+vec3(world.x*.135,(world.y-.91)*.23,world.z*.126));
          vec2 uv=vec2(.284+atan(L.x,L.z)*.15915494,.5+asin(clamp(L.y,-1.,1.))*.31830989);
          vec3 hdr=radiance(uv,.615);
          vec3 broad=radiance(uv,4.1);
          env=hdr/(1.+hdr*.087);
          float key=L.y-.23*L.x+.214*L.z;
          float soft=1.-smoothstep(.047,.142,abs(key-.706));
          float rim=L.y-.163+.175*L.z;
          float sky=band(L.y-.920,.046);
          vec3 lamp=vec3(.82,.902,1.);
          refl=env*1.03+broad/(1.+broad)*.17;
          refl+=lamp*(soft*.69+sky*.53+band(key-.59,.017)*1.88);
          refl+=strip*(band(rim,.016)*1.84+.19*band(rim,.147))*(.28+.72*abs(L.x));
          refl+=lamp*(band(L.y+.105+.118*L.z,.017)*.91);
          refl+=vec3(.244,.52,.791)*fres*.62;
          refl+=vec3(.66,.73,.827)*band(L.y-.188*L.x-.178,.046)*.947;
          refl+=vec3(.912,.935,1.)*band(R.y+.293*R.z-.424,.095)*.864;
          pool=.3;
        }else{
        float u=atan(R.x,R.z)*.15915494+.5;
        k=R.y+.012*sin(45.*u);
        env=texture2D(city,vec2(abs(fract(u*2.0)*2.-1.),clamp((k+.04)*1.48,.002,.998)),1.1).rgb;
        env*=smoothstep(-.035,.08,k)*(1.-smoothstep(.48,.78,k));
        
        refl=env*.54+vec3(.006,.022,.054)*max(k,0.);
        float side=abs(R.x);
        float line=k+.23*side;
        refl+=strip*(band(line+.02,.012)*.87+band(line+.035,.055)*.18+band(line-.15,.012)*.27);
        refl+=vec3(1.,.08,.037)*band(line+.12,.019)*(.55+.42*sin(120.*u));
        refl+=strip*band(k-.53,.071)*(.20+.68*side);
        refl+=vec3(.38,.63,1.)*band(k-.73,.32)*.245;
        for(int i=0;i<2;i++){
          float x=i==0?-3.43:3.43;
          vec3 d=vec3(x-world.x,7.3-world.y,mod(-15.-world.z+12.,24.)-12.);
          float spec=clamp(dot(R,normalize(d)),0.,1.);
          float sq=spec*spec;
          float glossy=pow(sq,148.);
          refl+=strip*(glossy*3.7+pow(sq,21.)*.3);
          pool+=pow(1.-min(abs(d.z)/13.,1.),2.)*.43;
        }
        // Broad white fluorescent highlights and reflected red guardrail lights.
        float ribbon=R.y-.21*R.x-.23;
        refl+=strip*(band(ribbon,.024)*.73+band(ribbon,.095)*.15);
        refl+=vec3(.18,.43,1.)*fres*.25;
        }
        float ao=.17+.83*smoothstep(.075,.6,world.y);
        float ledge=band(world.y-.748,.087)*abs(N.x);
        float illumination=.108+.13*abs(N.x)+.115*N.z+.51*max(0.,N.y);
        illumination+=.139*ledge+.38*band(N.y-.34,.22)+.29*band(N.y-.88,.21);
        vec3 paint=base*illumination*(.89+pool*.4);
        paint*=1.+.18*sin((world.y-.5)*14.)*abs(N.x);
        vec3 c=(paint+refl*(.31+.57*fres))*ao;
        if(studio){
          float hemi=smoothstep(-.08,.96,N.y);
          float light=.077+.467*hemi+.10*abs(N.x)+.078*abs(N.z)+.076*ledge;
          light+=.126*smoothstep(.44,.792,world.y)*abs(N.x);
          light+=.068*max(dot(N,vec3(-.653,.43,.619)),0.);
          light*=.408+.592*smoothstep(.177,.816,world.y);
          float coat=.082+.52*fres;
          float rim=smoothstep(.77,.968,1.-dot(V,N));
          c=(base*light+refl*coat+refl*base*.21)*ao+rim*strip*.11;
          float metallic=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          c*=.963+.067*metallic;
        }
        #if IS_GLASS == 1
          c=base+env*.115+refl*(.075+.132*fres)+vec3(.006,.016,.031)*N.y;
          c+=vec3(.045,.077,.091)*band(R.y+.42*R.x-.67,.096);
          c*=.67+.33*smoothstep(.69,1.18,world.y);
          if(studio){
            c=base*.168+vec3(.001,.002,.006)*N.y+refl*(.047+.176*fres);
            c*=.65+.35*min(1.,world.y);
            c+=vec3(.002,.004,.008)*smoothstep(.7,1.3,world.y)+vec3(.009,.022,.045)*band(R.y-.47+.58*R.z,.091);
          }
          #if REAR_WINDOW == 1
            vec2 q=vec2(abs(tex.x-.5),tex.y);

            c+=vec3(.031,.016,.009)*band(fract(q.y*13.)-.5,.036);
          #endif
        #elif IS_TRIM == 1
          c=base*(.32+.26*N.y)+refl*(studio?.027:.071)*ao;
        #elif IS_METAL == 1
          float face=.09+.38*max(0.,N.y)+.13*band(k+.34,.19)+.113*abs(N.z);
          c=base*face+refl*(base*.79+.13)*(studio?.68:1.);
          c*=.4+.6*smoothstep(-.006,.402,world.y);
        #endif
        #if IS_GLASS == 1
        gl_FragColor=vec4(c,.628+.269*fres+.06*float(REAR_WINDOW));
        #else
        c=c/(1.+.321*c);
        gl_FragColor=vec4(c,1.);
        #endif
        #include <colorspace_fragment>
      }`})}function ra(i,t,e,n,s,r=.012){st(i,e,13,6,n);for(const o of[0,1,2,3])st(i,t,11,3,(c,l)=>{const h=(l-.3)*r*1.5;let[d,f]=[[c,-h],[1+h,c],[c,1+h],[-h,c]][o];return St(n(d,f),0,0,s*(.002+.013*Math.sin(Math.PI*l)))})}function s_(i,t,e,n){const{snout:s,modern:r,gt:o,id:a,open:c,hatch:l,square:h,vintage:d,low:f,touring:u}=t,{paint:g,metal:_,trim:m,smoke:p}=e,S=a==="guren"||a==="enrai"||a==="hayate",E=a==="ibuki",x=a==="hakurei"||a==="kagero",P=(b,A)=>{const w=b*2-1,M=S?.496+.102*Math.sin(A*2.68):u?.491-.084*A:c?.455-.113*(1-A)**2:x?.552-.069*A:l?.406+.082*A:.518-.046*A,v=S?.015*w*w:c?.058*w*w:.006*w*w,y=S?.176:x?.19:.204,R=S?.511:c?.467:x?.456:d?.388:.43;return s(M*w*(1-(c?.128:.044)*(2*A-1)**6),Z(y,R,A)+v*(1-.63*A),.018)};ra(i,o||c?m:g,n,P,-1,.031);for(let b=0;b<(d?3:5);b++)st(i,S?p:m,16,1,(A,w)=>St(P(A,.146+.138*b+.028*w),0,0,-.011));if(!f&&!S){const b=(A,w)=>{const M=vl[a]?vl[a][0]-.064:E?.307:u?.285:x?.244:l?.189:.246;return s((2*A-1)*(M+.041*w),.535+(u?.148:h?.124:.092)*w,.013)};if(ra(i,u?_:m,n,b,-1,.062),u&&!d)for(let A=0;A<10;A++)st(i,_,2,4,(w,M)=>St(b(.055+A*.097+.009*w,M),0,0,-.009));for(const A of[-1,1])q(i,_,.014*A,.587,-2.152,.018,.068,.021,.005).rotation.z=A*-.46}for(const b of[-1,1]){const A=(w,M)=>{const v=S?Z(.555+.119*M,.922-.022*M,w):c?Z(.563+.089*M,.814+.036*M,w):Z(.578+.039*M,.866-.027*M,w),y=S?.181+.241*M+.061*w:E?.211+.234*M:.23+.158*M+.026*w;return s(b*(v-.018*(2*w-1)*(2*M-1)**4),y,.019)};if(ra(i,S?m:g,n,A,-1,.052),S||r||c)for(let w=0;w<(c?1:3);w++)st(i,w===2&&r?_:m,9,3,(M,v)=>St(A(M,(c?.54:.22+w*.256)+.069*v),0,0,-.015-.022*v));else{const w=E?.076:d?.035:.042,M=A(.522,.481);for(const[v,y]of[m,_,p].entries()){const R=Vt(i,new An(w*(1-v*.143),16,9),y,...St(M,0,0,.008-v*.011));R.scale.z=.52}}(o||r)&&st(i,m,16,5,(w,M)=>s(b*(.451+.534*w),.12+.046*M+.06*w**4,.045+.009*Math.sin(M*Math.PI)))}if(st(i,m,34,3,(b,A)=>s((2*b-1)*.99,.122+.036*A,o?.042:.017)),h&&!t.design)for(const b of[-1,1])for(let A=0;A<4;A++)st(i,m,4,2,(w,M)=>St(t.top(b*(.23+w*.23),-1.57+A*.08+M*.046),0,.006))}function r_(i,t,e,n,s,r,o,a){const c=(l,h)=>{for(let d=1;d<h.length;d++){const[f,u]=h[d-1],[g,_]=h[d];st(i,l,24,1,(m,p)=>{const S=Math.PI*m*2,E=r*Z(f,g,p);return[e+E*Math.cos(S)*o,n+E*Math.sin(S),s+Z(u,_,p)+.011*Math.sin(S)]})}};c(t.trim,[[.91,-.176],[1,-.031]]),c(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),c(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),a&&c(t.smoke,[[1.006,-.029],[1.007,-.012]])}function a_(i,t,e,n){const{id:s,modern:r,gt:o,tail:a,touring:c,vintage:l,hatch:h}=t,{metal:d,trim:f,paint:u,black:g,light:_}=e,m=s==="guren"||s==="enrai",p=m||s==="hayate"||s==="tsuki",S=s==="guren",E=s==="momo",x=!E&&!l&&(r||m||t.gold||s==="homura"||s==="yoimi"),P=S?.046:r?.048:o?.061:l?.037:.049,b=l?.158:p?.212:.165,A=E?.08:S?.625:c?.637:p?.653:.591;if(p||E){const w=y=>{const R=Math.abs(y);return m?.26+.125*R**2+.095*R**8:r?.219+.144*R*R:E?.298-.106*R*R:.205+.082*R*R},M=(y,R)=>{const C=y*2-1;return a(C*(.946-.026*R),Z(.114,w(C),R),.018)};st(i,f,38,9,M),dt(i,g,38,.007,y=>M(y,1)),(m||s==="hayate")&&(dt(i,u,34,.009,y=>St(M(y,.917),0,0,.006)),q(i,g,0,.18,2.206,.205,.07,.019,.008),E||q(i,_,0,.193,2.223,.145,.035,.013,.004));const v=E?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const y of v)st(i,f,10,5,(R,C)=>{const T=Math.PI*2*R;return[y*(1.158-.158*C)+.011*Math.sin(T),.086+C*(m?.149:.119),2.164+.126*Math.cos(T)-.026*C]})}(c||l)&&dt(i,d,39,.007,w=>a((w*2-1)*.969,.538,.01));for(const w of[-1,1]){if((!h||r)&&!l){const R=(C,T)=>{const D=m?.638+.215*C:.585+.224*C;return a(w*D,(m?.448:r?.386:.324)+.026*T+(m?.029:.008)*C,.023)};if(m){const C=(T,D)=>a(w*(.596+.263*T+.035*D),.361+(m?.143:.115)*D+.027*T,.018);ra(i,f,n,C,1,.053);for(let T=0;T<2;T++)st(i,f,8,2,(D,U)=>St(C(D,.216+T*.221+U*.075),0,0,.016))}st(i,g,10,2,R),st(i,_,9,1,(C,T)=>St(R(.047+.911*C,.164+.67*T),0,0,.003))}if(!E&&w>0&&!x)continue;const M=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,v=S?.147:P*M+.026,y=w*A;st(i,g,26,3,(R,C)=>{const T=2*Math.PI*R,D=y+Math.cos(T)*v*C;return a(D/(t.square?.904:.879),b+Math.sin(T)*(P+.026)*C,.025)});for(const R of S?[-.065,.065]:[0])r_(i,e,y+R,b,a((y+R)/.901,b)[2]+.085,P,M,m||o)}return{x:-A,y:b,twin:x||E}}function o_(i,t,e){const{id:n,open:s,top:r,tail:o,side:a,snout:c,vintage:l,modern:h,wb:d,front:f,hatch:u}=t,{paint:g,trim:_,metal:m,black:p,smoke:S,light:E}=e,x=-1,P=d+.294;dt(i,_,24,.0029,w=>{const M=w*2*Math.PI,v=y=>l?Math.sign(y)*Math.abs(y)**.48:y;return St(a(x,P+.099*v(Math.cos(M)),.742+.066*v(Math.sin(M))),-.006)});for(const w of[-1,1]){dt(i,_,12,.003,v=>St(a(w,Z(-1.836,-1.582,v),.548+v*.053),w*.004));const M=a(w,-.985,.659);h?q(i,m,1.026*w,.91,-.764,.115,.012,.019,.005).rotation.y=w*.245:(q(i,_,...M,.025,.041,.093,.012),q(i,l?Tt(13986069):m,...St(M,.011*w),.015,.028,.077,.009)),u&&dt(i,_,23,.004,v=>o(w*(.582+.112*v),.569+v*.331,.006))}const A=n==="fuji"||n==="shiden";if(s){st(i,_,28,13,(M,v)=>St(r((2*M-1)*(.92-.14*v**5),Z(f+.052,.743,v)),0,.009)),q(i,p,0,.914,.184,1.308,.069,.858,.033),q(i,_,0,.941,f+.131,1.25,.067,.139,.024);const w=Vt(i,new Tn(.129,.013,5,23),p,.364,.963,-.018);w.rotation.x=-.298;for(const M of[-1,1])q(i,_,M*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,q(i,p,M*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,q(i,g,M*.369,1.079,.457,.27,.042,.039,.009),dt(i,n==="reika"?_:m,22,.026,y=>[M*.365+.183*Math.cos(y*Math.PI),.927+.312*Math.sin(y*Math.PI),.512]),st(i,S,8,14,(y,R)=>St(r(M*Z(.991,.804,R),Z(-1.035+.725*R,f+.044,y)),M*.013,.014)),Vt(i,new An(1,18,8),n==="reika"?g:_,M*.365,.88,.694).scale.set(.238,.149,.323);dt(i,_,24,.024,M=>St(r((2*M-1)*.802,f+.029),0,.014)),dt(i,E,12,.012,M=>St(r((2*M-1)*.249,.928),0,.012))}if(l){const w=n==="kiri",M=A?m:_;for(const v of[-1,1]){const y=d-t.archR-.002,R=d+t.archR+.002;for(const[C,T]of[[-1.84,-R],[-y,y],[R,1.84]]){const D=(U,G,k,Y)=>st(i,U,21,4,(nt,at)=>St(a(v,Z(C,T,nt),Z(G,k,at)),v*Y*(1-.97*Math.pow(Math.abs(Z(C,T,nt))/1.84,40))));w&&D(_,.145,.438,.013),D(_,w?.428:.405,w?.479:.467,.02),D(M,.445,.454,.023),(n==="shiden"||w||n==="anzu")&&D(w?_:m,.49,.508,.012),w&&C===-y&&D(_,.126,.239,.047)}if(n==="shiden"||n==="kiri")for(let C=0;C<4;C++)st(i,_,7,3,(T,D)=>{const U=Z(.63,1.027,T)-.243*D;return St(r(v*(.97-.032*C-.022*D),U-.07*C),v*.025,.012)})}for(const v of[o,c]){const y=(R,C,T,D)=>st(i,R,70,6,(U,G)=>St(v(U*2-1,Z(C,T,G),D),.003*(U*2-1)));y(_,.411,.479,.012),y(M,.452,.468,.016),w&&y(_,.145,.441,.009)}if(A){for(let v=0;v<3;v++)st(i,m,12,1,(y,R)=>c((2*y-1)*.232,.546+v*.036+.01*R,.021));dt(i,m,36,.009,v=>o((v*2-1)*.97,.559,.013))}if(n==="nagi"){const v=Tt(15006207);for(const y of[-1,1]){const R=.556*y;q(i,_,R,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,q(i,g,R,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,q(i,m,R,.839,-1.903,.305,.124,.033,.011),q(i,v,R,.839,-1.926,.273,.097,.019,.008)}for(let y=0;y<8;y++){const R=.528+.135*y;st(i,_,22,3,(C,T)=>St(r((2*C-1)*.733,R+T*.098),0,.028+.009*T))}for(const y of[-1,1])dt(i,_,20,.014,R=>St(r(.733*y,.528+1.044*R),0,.03))}}if(n==="seto")for(const w of[-1,1]){dt(i,m,28,.021,M=>St(r(w*.656,Z(-.54,1.348,M)),0,.016+.075*Math.sin(M*Math.PI)**.4));for(const M of[-.491,.453,1.29])q(i,_,...r(w*.656,M),.067,.123,.142,.015)}if(n==="ibuki"){q(i,g,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,q(i,_,0,.88,-1.71,.61,.087,.032,.012);for(const w of[-.228,-.075,.075,.228])q(i,p,w,.881,-1.731,.135,.066,.012,.004)}if(n==="enrai"){st(i,_,32,12,(w,M)=>St(r((2*w-1)*(.667+.077*M),Z(-1.84,-1.142,M)),0,.008));for(const w of[-1,1])for(let M=0;M<4;M++){const v=-1.65+.091*M;st(i,p,8,3,(y,R)=>St(r(w*(.256+.295*y),v+.051*R-.047*y),0,.017)),st(i,_,8,1,(y,R)=>St(r(w*(.256+.295*y),v+.026*R-.047*y),0,.026+.015*R))}}if(h||n==="enrai"){for(const w of[-1,1]){if(n==="enrai"){const M=(v,y)=>{const R=.583+.227*v+.103*(1-y),C=.321+.236*y+.075*v-.051*v*(1-y);return St(a(w,R,C),w*(.011+.046*y*v))};st(i,_,16,8,M),dt(i,g,18,.018,v=>M(v,1)),dt(i,g,12,.015,v=>M(1,v));for(let v=0;v<3;v++)st(i,p,9,3,(y,R)=>St(M(y,.21+.196*v+.079*R),w*(.005+.013*R)))}else if(n==="guren"||n==="tsuki"){const M=(v,y)=>St(a(w,-.859+v*(n==="tsuki"?.342:.214)+.026*y,.674+.045*y-.024*v+.01*y*v),w*.016);st(i,_,12,5,M),dt(i,m,13,.006,v=>M(v,.922)),dt(i,S,13,.006,v=>M(v,.415))}t.gt&&st(i,_,20,4,(M,v)=>St(a(w,(M*2-1)*(d-.391),.113+.068*v+.105*v*M**6),.06*w)),n==="guren"&&st(i,g,16,1,(M,v)=>St(a(w,(M*2-1)*.89,.119+.012*v),.064*w))}t.gt&&st(i,_,34,5,(w,M)=>c((2*w-1)*.98,.106+.043*M,.048)),!u&&!s&&st(i,_,14,6,(w,M)=>{const v=w*Math.PI*2;return[.037*Math.sin(v)*(1-M),t.roof-.043+.107*M,t.rear-.124+.135*Math.cos(v)*(1-M)+.087*M]}),(n==="guren"||n==="tsuki")&&st(i,E,28,2,(w,M)=>o((2*w-1)*.298,.699+M*.014,.022))}}function l_(i,t){const e=new Le;i.add(e);const n=.365;q(e,t.trim,n,.975,.205,.406,.19,.178,.07);for(const a of[-1,1])dt(e,t.trim,9,.044,c=>[n+a*(.183-.065*c),1.023-.049*Math.sin(c*Math.PI),.218-.212*c]),q(e,t.black,n+a*.112,1.023,.01,.058,.072,.064,.021);const s=Tt(14805227);Vt(e,new An(1,24,14),t.metal,n,1.171,.173).scale.set(.132,.146,.152),Vt(e,new An(1,20,10),t.smoke,n,1.167,.119).scale.set(.135,.076,.128);for(const[a,c,l]of[[-.01,.104,t.trim],[.103,.115,t.paint],[.252,.05,s]])st(e,l,26,3,(h,d)=>{const f=h*Math.PI*2,u=a+d*c;return[n+.134*Math.cos(f)*Math.cos(u),1.171+.148*Math.sin(u),.173+.154*Math.sin(f)*Math.cos(u)]});return e}const Zd={shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.394,.561,1.12,1.333],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}};function c_(i,t,e){const{front:n,rear:s,rearBase:r,roof:o,top:a,glassInset:c,doors:l,hatch:h,vintage:d,touring:f,modern:u}=t,{paint:g,trim:_,metal:m,black:p,window:S,backlight:E}=e,x=c+.012,P=.992,b=(T,D)=>T?r-.025-.065*D*D:-1.111+.078*D*D,A=(T,D)=>T?s-.069*D*D:n+.076*D*D,w=T=>Z(x-.012,x-.046,T),M=f||d,v=(T,D,U=.009)=>dt(i,T,24,U,D);for(const T of[!1,!0]){const D=T?1:-1,U=w(0),G=b(T,1),k=(Y,nt)=>{const at=2*Y-1;return a(w(nt)*at,Z(b(T,at),A(T,at),nt))};st(i,g,52,19,(Y,nt)=>{const at=2*Y-1;return a(at,Z(D*1.84,b(T,Math.min(1,Math.abs(at)/U)),nt))}),st(i,T?E:S,28,12,k),v(_,Y=>k(Y,0),.016),v(_,Y=>k(Y,1),.013);for(const Y of[-1,1])st(i,g,5,14,(nt,at)=>a(Y*Z(w(at),x,nt),Z(G,A(T,1),at))),v(_,nt=>k((Y+1)/2,nt),.009),M&&v(m,nt=>St(k((Y+1)/2,nt),.009*Y,.005),.004);if(T)h&&(dt(i,_,12,.012,Y=>St(k(.426+.321*Y,.108+.058*Y),0,.007,.016)),q(i,_,...St(k(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const Y of[0,.418])dt(i,_,12,.008,nt=>St(k(.037+Y+nt*.401,.049+.053*nt),0,.008)),dt(i,_,6,.01,nt=>St(k(.095+Y+nt*.226,.017+.066*nt),0,.007))}const y=w(1);st(i,g,38,17,(T,D)=>{const U=x*(2*T-1),G=Math.min(1,Math.abs(U)/y);return a(U,Z(A(!1,G),A(!0,G),D))});for(const T of[-1,1]){const D=b(!1,1),U=b(!0,1),G=at=>Z(-.946,n+.141,at)+.063*at**6,k=at=>Z(Math.min(U-(l?.127:.2),h?1.58:l?1.26:1.118),s-(h?.066:.142),at)-.066*at**6,Y=(at,ct)=>a(T*Z(P,x,ct),at),nt=(at,ct)=>Y(Z(G(ct),k(ct),at),ct);st(i,S,31,12,nt),st(i,g,5,14,(at,ct)=>Y(Z(D,G(ct),at),ct)),st(i,g,12,14,(at,ct)=>Y(Z(k(ct),U,at),ct)),st(i,g,33,2,(at,ct)=>a(T*Z(P,1,ct),Z(D,U,at)));for(const at of[0,1])v(_,ct=>nt(at,ct),.014),v(_,ct=>nt(ct,at),.013),M&&v(m,ct=>St(nt(ct,at),T*.012,.006),.006);for(const at of l&&h?[.062,.987]:l?[.062]:[.516]){const ct=(At,Xt)=>St(Y(Math.min(k(Xt)-.008,at+Xt*(l?.044:-.094))+(At-.5)*(l?.107:.058),Xt),T*.008,.004);(l||h||d||s>.56)&&(st(i,_,2,13,ct),v(p,At=>St(ct(.48,At),.004*T),.004))}v(_,at=>St(a(T*Z(.778,.885,at),Z(r,1.829,at)),0,.004),.0034),v(_,at=>St(a(T*Z(.612,.772,at),Z(-1.84,-1.041,at)),0,.004),.0038)}const R=o-.414;q(i,p,0,.743,.082,1.449,.108,2.26,.037),q(i,_,0,.814,-.781,1.316,.119,.418,.047),q(i,p,.34,.866,-.649,.435,.092,.152,.044),q(i,_,0,Math.max(.823,Math.min(.897,o-.357)),r*.706,1.297,.054,.559,.023),q(i,p,0,o-.164,n-.038,.243,.068,.045,.014),q(i,p,0,o-.111,n-.042,.021,.11,.023);for(const T of[-1,1]){q(i,_,T*.355,R+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const D of[-1,1])q(i,_,T*.355+D*.185,R+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const D of[-1,1])q(i,m,T*.355+D*.067,R+.197,.174,.011,.095,.011);q(i,_,T*.355,o-.168,.202,.256,.156,.131,.046).rotation.x=.163,q(i,p,T*.728,.782,0,.071,.133,1.829),l&&q(i,_,T*.36,o-.327,.897,.227,.178,.122,.041)}const C=Vt(i,new Tn(.158,.017,6,24),_,.346,.927,-.461);C.rotation.x=-.346,q(i,p,.346,.908,-.462,.263,.073,.042,.026),(u||f)&&q(i,p,0,.91,-.723,.253,.114,.055,.009)}function h_(i,t,e){const{paint:n,trim:s,smoke:r,black:o}=e,{id:a,year:c}=t,l=Zd[a],h=c<1990,d=c>=2010,f=a==="wakaba"||l?.kind==="hatch"||l?.kind==="wagon",u=a==="hakurei"||h&&a!=="nagi"||a==="ibuki"||a==="seto"||a==="yoimi",g=a==="homura"||l?.kind==="open"||l?.kind==="fastback"&&!u,_=a==="raijin",m=l?.kind==="open",p=l?.kind==="sedan"||l?.kind==="wagon"||a==="hayate",S=1.84,E=a==="sora"||a==="yoimi"||a==="fuji"||a==="seto",x=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(a),P=a==="nagi"||a==="homura"||a==="reika",b=x||a==="kiri"||a==="hayate"||a==="shiden",A=d&&!m?.032:x?.02:0,w=x?.02:d?.013:b?.008:0,M=l?.scale??(f?[.874,1,.907]:u?[.918,1,1.039]:g?[.917,1,.98]:_?[.911,1,1.018]:[.905,1,1.01]),v=t.chassis.wheelbase/(2*M[2]),y=M[1]/M[2],R=be([[-1.84,P?.693:u?.755:d?.729:.708],[-1.39,d||x?.818:.787],[-.83,.813],[.1,d&&!m?.848:.816],[.72,d?.904:x?.87:.849],[1.34,(d?.929:h?.856:g?.9:.872)+A],[1.84,(f?.907:u?.886:g?.853:.876)+A]]),[C,T,D,U]=l?.cabin??[u?-.54:f?-.58:g?-.286:-.404,f?1.202:u?.7:g?.388:_?.532:.581,f?1.818:u?1.398:g?1.746:_?1.612:1.573,f?1.432:u?1.362:g?1.232:_?1.29:1.313],G=U+(f?.019:P?.014:x?.012:0),k=h?.843:d?.874:.858,Y=be([[-1.84,R(-S)+.028],[-1.35,.812],[-1.13,k],[Z(-1.13,C,.192),Z(k,G,.17)],[Z(-1.13,C,.79),Z(k,G,.78)],[C,G-(h?.029:.066)],[Z(C,T,.49),G],[T,G-(h?.022:.039)],[Z(T,D,.216),Z(G,R(D)+.045,.224)],[Z(T,D,.834),Z(G,R(D)+.045,.856)],[D,R(D)+.048],[1.84,R(S)+.032]]),nt=be([[-1.84,.872],[-1.34,(h?.929:.945)+w*.82],[-.78,.9],[-.06,.891],[.63,.916+w*.41],[v,(d&&!f?1.008:g?.992:f?.935:.97)+w],[1.84,(u?.927:.894)+w*.95]]),at=be([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),ct=t.wheelRadius/M[1],At=ct,Xt=ct+(E||f||h?.051:.039),j=Xt*y;function V(ot,ht){const kt=Math.abs(Math.abs(ot)-v),xt=R(ot),Bt=xt-(d?.132-.042*ot:.093),Yt=(d?.023:.012)*Math.exp(-(((ht-Bt)/.035)**2)),qt=(x?.023:d?.018:h?.005:.009)*(1-De(.57,1.05,Math.abs(ot)))*Math.exp(-(((ht-.377-.057*ot)/.133)**2)),F=(d?1.4:h?.52:1)*De(.26,.65,ht)*(1-De(.29,.655,kt))*(u?.018:.028);return nt(ot)+at(ht)*(h?.58:1)+F+Yt-qt-(u?.041:.061)*De(xt-.079,xt,ht)}const J=(ot,ht,kt)=>[ot*V(ht,kt),kt,ht],_t=h?.812:f||E?.805:u?.792:x?.745:d?.738:.762,Dt=be([[0,1],[.43,.983],[_t-.054,.954],[_t,.895],[Z(_t,1,.75),.23],[1,0]]),yt=(ot,ht)=>{const kt=R(ht),xt=Y(ht)-kt,Bt=V(ht,kt),Yt=Math.abs(ot),qt=De(.045,.204,xt),F=De(.81,1.44,ht)*(x?.058:g?.031:.012),L=Dt(Yt);let $=kt+xt*Z(1-Yt*Yt,L,qt);const K=1-De(-1.37,-1.085,ht);if($+=K*((d?.048:.024)*Math.exp(-(((Yt-.736)/.148)**2))-(P?.035:.015)*(1-Yt*Yt)),h||($+=.024*(1-De(.43,.615,Yt))*K),!f&&x&&($+=.034*De(.52,.821,Yt)*(1-De(.83,1,Yt))*De(.404,1.34,ht)),m){const et=1-De(C+.055,C+.087,ht),Lt=kt+.043*(1-Yt*Yt);$=Z($,Z(Lt,$,et),1-De(.785,1.12,ht))}const it=f?.212*(1-Yt**6)*De(1.06,1.826,ht):0;return[ot*(Bt-F*qt*L),$,ht+it]},Gt=be([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),ve=be([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function O(ot,ht,kt){const xt=Math.abs(ht),Bt=ot?S:-S,Yt=(ot?Gt:ve)(kt)-S,qt=h?.049:u?.106:m?.47:g?.37:.249,L=1-qt*(ht*ht)-(1-qt)*Math.pow(xt,h?32:u?19:12),$=d||x?(ot?.027:.035)*De(.48,.812,xt)*(1-De(.89,.997,xt))*Math.sin(Math.PI*De(.24,.59,kt)):0,K=ot?.063*(1-De(.218,.317,xt))*De(.243,.325,kt)*(1-De(.502,.563,kt)):0;return[ht*V(Bt,kt),kt,Bt+(ot?1:-1)*(Yt*L-K-$)]}const le=(ot,ht,kt=0)=>St(O(!0,ot,ht),0,0,kt),Jt=(ot,ht,kt=0)=>St(O(!1,ot,ht),0,0,-kt);for(const ot of[-1,1]){const ht=K=>Math.abs(Math.abs(K)-v),kt=K=>{const it=ht(K);return it<j?At+Math.sqrt(j*j-it*it)/y:.145},xt=[-S,-v-j-.008,-v+j+.008,v-j-.008,v+j+.008,S];for(let K=0;K<5;K++){const it=K%2,et=it?34:K===2?18:6,Lt=vt=>Z(xt[K],xt[K+1],it?(1-Math.cos(vt*Math.PI))*.5:vt);if(st(i,n,et,16,(vt,Nt)=>{const Rt=Lt(vt),bt=R(Rt),Qt=kt(Rt),z=Z(Qt,bt,1-(1-Nt)**1.32);return J(ot,Rt,z)}),!it)continue;const gt=K===1?-v:v,Ut=(vt,Nt)=>{const Rt=gt-Nt*Math.cos(vt*Math.PI),bt=At+Nt/y*Math.sin(vt*Math.PI);return J(ot,Rt,bt)};st(i,n,34,4,(vt,Nt)=>St(Ut(vt,j+.047*Nt),ot*(.014*(1-Nt*Nt)+.001))),st(i,s,34,1,(vt,Nt)=>St(Ut(vt,j),ot*(.014-.17*Nt)));for(const vt of[-1,1])st(i,s,1,2,(Nt,Rt)=>St(J(ot,gt+vt*(j+.003),Z(.143,At,Rt)),-ot*Nt*.184));const zt=new rn(Xt+.024,36),ut=Vt(i,zt,o,ot*.691,At,gt);ut.rotation.y=ot*Math.PI/2,ut.scale.x=y}const Bt=be([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);st(i,n,18,6,(K,it)=>{const et=(2*K-1)*(v-j-.008);return St(J(ot,et,.126+it*(.138+.04*K**5)),ot*Bt(it))}),st(i,s,15,2,(K,it)=>{const et=(2*K-1)*(v-j-.012);return St(J(ot,et,(h||E?.13:.107)+.037*it),ot*(.041-.008*it))});for(const K of p?[-.91,.066,.914]:[-.897,.645])dt(i,s,17,.0036,et=>{const Lt=K+(K>0?-.035:.068)*(1-et)**4+(K>0?.059:.044)*Math.sin(et*Math.PI);return St(J(ot,Lt,Z(.222,R(Lt)-.014,et)),ot*.0036)});for(const K of p?[-.082,.754]:[.498]){const it=J(ot,K,R(K)-.129);q(i,s,it[0],it[1],it[2],.021,.041,.153,.009),q(i,n,it[0]+ot*.011,it[1]+.009,it[2],.012,.019,.129,.005)}dt(i,s,28,.0034,K=>{const it=Z(-.927,.712,K);return St(J(ot,it,R(it)-.044),ot*.001)});const Yt=a==="shiden"||a==="fuji",qt=Yt?-1.54:d?-.713:f?-.786:-.804;if(Yt&&q(i,s,ot*.853,.816,qt,.039,.14,.046,.012),h){Yt||q(i,s,ot*.819,.846,qt,.063,.114,.087,.019),q(i,s,ot*.88,.875,qt,.21,.038,.048,.012).rotation.z=ot*.33,q(i,a==="fuji"?e.metal:s,ot*.981,.948,qt,.196,.115,.099,.029),q(i,r,ot*.981,.948,qt+.048,.172,.096,.018,.008);continue}const F=q(i,s,.884*ot,.866,qt,.226,.047,.077,.021);q(i,s,ot*.818,.85,qt,.072,.095,.124,.031),F.rotation.z=ot*.264;const L=Vt(i,new An(1,18,10),n,ot*.984,.908,qt+.023);L.scale.set(.119,.069,.097),L.rotation.y=-ot*.31;const $=Vt(i,new An(1,16,8),r,ot*.991,.909,qt+.072);$.scale.set(.105,.054,.039),$.rotation.y=-ot*.31}for(const ot of[!1,!0]){const ht=ot?S:-S,kt=R(ht),xt=ot?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,kt]:[.113,.18,.27,.45,.568,.656,kt];for(let Bt=0;Bt<xt.length-1;Bt++)st(i,Bt===0?s:n,34,3,(Yt,qt)=>O(ot,Yt*2-1,Z(xt[Bt],xt[Bt+1],qt)));st(i,n,34,6,(Bt,Yt)=>{const qt=Bt*2-1;return St(jd(O(ot,qt,kt),yt(qt,ht),Yt),0,.029*Math.sin(Math.PI*Yt)*(1-qt*qt))})}if(q(i,o,0,.127,0,1.52,.045,4.12),!m)c_(i,{top:yt,front:C,rear:T,rearBase:D,roof:G,glassInset:_t,doors:p,hatch:f,vintage:h,touring:E,modern:d},e);else{st(i,n,56,78,(ht,kt)=>yt(2*ht-1,Z(-S,S,kt)));const ot=(ht,kt,xt,Bt)=>{const Yt=ht*2-1,qt=1-Yt*Yt,F=Z(-1.013-.13*qt-xt,C+.048-.077*qt+xt,kt);return St(yt(Yt*(Z(.791,_t-.028,kt)+xt),F),0,Bt)};st(i,s,26,18,(ht,kt)=>ot(ht,kt,.022,.006)),st(i,r,26,18,(ht,kt)=>ot(ht,kt,0,.011))}return dt(i,s,26,.0045,ot=>le(Z(-.994,.994,ot),.558,.004)),{id:a,design:l,vintage:h,modern:d,open:m,front:C,roof:G,rear:T,rearBase:D,tail:le,snout:Jt,side:J,top:yt,wb:v,wheelR:ct,wheelY:At,archR:j,gt:x,flared:b,touring:E,shoulderWidth:w,scale:M,zFactor:y,doors:p,hatch:f,square:u,gold:_,low:g}}function Jd(i,t,e){const{metal:n,trim:s,black:r}=e,{wheelR:o,wb:a,hatch:c,square:l,low:h}=t,d=Tt(1184795),f=Tt(c?14914836:10949403),u=[],g=n.clone();g.uniforms.garage.value=n.uniforms.garage.value,g.uniforms.city.value=n.uniforms.city.value,g.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:l?14872056:c?3422022:t.gold?6513785:12176606));const _=Tt(16777215,ge(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let p=0;p<35;p++)m.beginPath(),m.arc(0,0,55+p*2,0,2*Math.PI),m.strokeStyle=p%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let p=0;p<22;p++){m.rotate(Math.PI/11);for(const S of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(S,S-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const p=new Le,S=(M,v,y=36)=>{const R=v.map(([T,D])=>new Pt(D,T*m)),C=Vt(p,new wa(R,y),M);C.rotation.z=-Math.PI*.5},E=t.design?.rims[2]??(c?.188:h?.215:.213);S(d,[[-.127,E],[-.128,o-.032],[-.111,o-.008],[-.079,o],[.088,o],[.109,o-.007],[.119,o-.021],[.122,E+.032],[.117,E]]);for(const M of[-.067,-.02,.024,.071])S(r,[[M-.005,o+.001],[M+.005,o+.001]],28);S(s,[[.12,E+.009],[.124,E+.014],[.124,E+.022],[.121,E+.026]]),S(s,[[.042,E-.025],[.101,E-.024],[.11,E-.022]]),S(n,[[.105,E-.021],[.104,E-.021],[.127,E-.012],[.128,E-.004],[.121,E+.004],[.094,E+.007]]),S(s,[[.035,0],[.036,E-.017]]);for(const M of[E+.033,o-.029])S(s,[[.12,M-.005],[.125,M],[.119,M+.003]]);S(n,[[.125,E-.007],[.131,E-.004],[.127,E+.002]]);const x=Vt(p,new rn(E*.805,32),_,.048*m,0,0);x.rotation.y=m*Math.PI/2;const P=t.design?.rims[0]??(c?6:l?-6:h?8:t.gold?-5:5),b=Math.abs(P),A=t.vintage||t.id==="kagero",w=["guren","reika","hayate","yoimi"].includes(t.id);for(let M=0;M<b;M++)for(const v of P<0?[-1,1]:[0]){const y=M*Math.PI*2/b,R=(C,T)=>{const D=Z(.038,E-.008,C),U=Z(.029,A?.023:w?.032:.022,C)*(v?w?.58:.51:b>=8?.63:h?.97:1),G=y+v*(w?.218:.149)*C**1.31+(l?.024:h?.05:A?.03:.172)*C+(T*2-1)*U/D;return[m*((t.vintage?.075:.087)+.031*C+.009*Math.sin(T*Math.PI)-.012*(1-C)**2),Math.cos(G)*D,Math.sin(G)*D]};st(p,g,6,4,R),w&&st(p,n,6,2,(C,T)=>St(R(C,.11+.285*T),m*.002));for(const C of[0,1])st(p,s,5,1,(T,D)=>St(R(T,C),-m*.023*D))}if(S(g,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),S(r,[[.109,0],[.11,.027]],18),S(n,[[.109,.028],[.113,.026],[.112,.023]],18),A)for(let M=0;M<16;M++){const v=M*Math.PI/8;Vt(p,new En(.004,.005,.013,5),g,.123*m,(E-.013)*Math.cos(v),(E-.013)*Math.sin(v)).rotation.z=Math.PI/2}for(let M=0;M<5;M++){const v=M*2*Math.PI/5;Vt(p,new En(.008,.008,.012,6),s,.108*m,Math.cos(v)*.041,Math.sin(v)*.041).rotation.z=Math.PI/2}Ai(p);for(const M of[-a,a]){const v=((M<0?.808:c?.795:h?.844:.827)+t.shoulderWidth*(M<0?.73:1.06))*m,y=p.clone();y.position.set(v,o,M);const R=new Le;R.position.copy(y.position),R.scale.z=t.zFactor,y.position.set(0,0,0),R.add(y),i.add(R),u.push(y),q(i,f,v+.056*m,o+.032,M+E*.593,.031,.129,.074,.018).rotation.x=-.278}}return u}function d_(i,t,e){const{paint:n,trim:s,light:r}=e,{hatch:o,square:a,low:c,gold:l}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",f=t.id==="ibuki",u=f?n:s,g=f?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,_=f?.763:d?.888:.766;st(i,u,26,12,(p,S)=>{const E=p*2-1,x=S*2*Math.PI;return[E*_,g+.025*Math.sin(x)+.023*Math.cos(x)+.034*E*E,2.024+(d?.156:.105)*Math.cos(x)-.081*E*E]});for(const p of[-1,1]){const S=f?.735:d?.496:.659;st(i,u,14,9,(E,x)=>{const P=E*2*Math.PI;return[p*(S+(.032+.015*(1-x))*Math.sin(P)+.011*x),Z(.834,g+.023,x),1.874+x*.125+(.105-.041*Math.sin(x*Math.PI))*Math.cos(P)]}),q(i,s,p*S,.901,1.885,.13,.036,.273,.017),d&&(st(i,u,10,10,(E,x)=>{const P=2*Math.PI*E;return[p*(_+.018*Math.sin(P)),g-.066+x*.183,1.953+x*.041+Math.cos(P)*(.166+.036*Math.sin(x*Math.PI))]}),f||(q(i,n,p*(_+.017),g+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&q(i,r,0,g+.023,2.182,.394,.019,.021);return}if(o){const d=t.roof-1.432,f=t.rear-1.202;for(const u of[-1,1])q(i,s,u*.55,1.38+d,1.32+f,.103,.082,.235,.034);st(i,n,20,12,(u,g)=>{const _=g*Math.PI*2,m=u*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(_),1.376+f+.145*Math.cos(_)-.054*m*m]}),q(i,r,0,1.401+d,1.524+f,.361,.021,.014)}else if(l||c||h==="lip")st(i,n,30,12,(d,f)=>{const u=d*2-1,g=f*Math.PI*2;return[u*.84,.924+.045*Math.sin(g)+.043*Math.cos(g)-.041*u**4,2.001+.116*Math.cos(g)-.202*u**4]});else{const d=a?1.047:1.063;for(const u of[-1,1])st(i,n,18,9,(g,_)=>{const m=g*Math.PI*2,p=1.831+_*.092,S=.146-.078*Math.sin(Math.PI*_);return[u*(.701+.054*_+.043*Math.sin(m)),Z(.84,d,_),p+S*Math.cos(m)]});const f=(u,g)=>{const _=u*2-1,m=g*Math.PI*2;return[.774*_,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-_*_),2.019-.094*_*_+.121*Math.cos(m)]};st(i,a?s:n,26,14,f);for(const u of[0,1])st(i,n,14,1,(g,_)=>jd(f(u,g),f(u,0),_));q(i,r,0,d+.043,2.14,.351,.017,.014)}}}function u_(i,t,e,n){const{id:s,wheelRadius:r}=e,{paint:o,trim:a,metal:c,smoke:l,black:h}=n,d=s==="altair",f=s==="zenith",u=s==="astra",g=s==="lumen",_=s==="halo",m=e.chassis.wheelbase/2,p=f?2.414:g?2.046:2.256,S=d?-2.384:g?-2.129:-2.279,E=Tt(u?1632511:_?16756279:16724036),x=Tt(14811135),P=d?.49:_?-.091:f?-.343:u?-.247:0,b=u?1.049:d?1.268:f?1.078:1.146,A=u?.45:d?.753:f?.507:.683,w=be([[S,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[p,_?.849:.671]]),M=be([[S,.598],[-1.753,.847],[-m,.916],[-.12,u?.518:.768],[.674,.665],[m,.939],[p,.816]]),v=(k,Y)=>[M(Y)*k,w(Y)-.078*k*k-.124*k**8,Y];st(t,o,38,59,(k,Y)=>v(2*k-1,Z(S,p,Y))),q(t,h,0,.174,0,1.358,.192,p-S-.144,.075);const y=(k,Y,nt=0)=>{const at=Y-P,ct=Math.max(0,1-(at/(at<0?1.27:1.489))**2),At=k*1.545;return[(A*Math.sqrt(ct)+nt)*Math.sin(At),w(Y)-.121+((b-.596)*ct+nt)*Math.max(0,Math.cos(At))**(d?.47:.814),Y]};st(t,l,42,48,(k,Y)=>y(2*k-1,Z(-1.24,1.478,Y)+P)),u||st(t,o,24,23,(k,Y)=>y((2*k-1)*(f?.391:.584),P+Z(-.236+.164*(2*k-1)**2,.462,Y),.009));const R=w(p),C=be([[S,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,u?.311:d?.694:.518],[.635,.688],[m,.881],[p,R+.034]]),T=be([[S,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,u?.836:.906],[m,1.044],[p,.94]]);for(const k of[-1,1]){const Y=(j,V)=>{const J=j*Math.PI*.5,_t=u||f?.228:.35;return[k*(T(V)-_t*(1-Math.sin(J))),C(V)-.077*(1-Math.cos(J))-.082*(1-Math.cos(J))**4,V]};st(t,o,24,78,(j,V)=>Y(2*j-1,Z(S,p,V))),st(t,a,34,3,(j,V)=>{const J=Z(S,p,j);return St(Y(-1,J),-k*.069*V,-.335*V)});const nt=r+.043,at=(j,V)=>[k*(T(j)-.026*(1-V)),V,j];for(const[j,V,J]of[[S,-m-nt,0],[-m-nt,-m+nt,-m],[-m+nt,m-nt,0],[m-nt,m+nt,m],[m+nt,p,0]]){const _t=(Dt,yt)=>{const Gt=Z(j,V,Dt),ve=J?r+Math.sqrt(Math.max(0,nt*nt-(Gt-J)**2)):.096,O=Y(1,Gt);return[O[0]-k*(J?0:.12)*(1-yt)*(.42+Math.sin(yt*2.9)),Z(ve,O[1],yt),Gt]};st(t,J||d?o:a,46,9,_t),J?(dt(t,a,44,.011,Dt=>_t(Dt,0)),st(t,h,44,2,(Dt,yt)=>St(_t(Dt,0),-k*.219*yt))):(st(t,o,25,4,(Dt,yt)=>St(_t(Dt,yt*.146),k*.037*(1-yt),.01)),dt(t,u?E:c,22,.008,Dt=>St(_t(Dt,.059),k*.044)))}st(t,o,32,12,(j,V)=>{const J=Z(-.928,.953-.417*(1-V),j);return[k*(T(J)-(.035+.207*(1-j)*Math.sin(Math.PI*V))*(1-V*.28)),Z(.168,C(J)-.073,V),J]});for(let j=0;j<(u?2:4);j++)dt(t,a,12,.014,V=>at(.51+j*.063+.138*V,.222+.287*V));dt(t,o,36,u?.016:.025,j=>y(k*(.621+.251*j),P-.104-.892*j,.009)),dt(t,o,33,.036,j=>y(k*(.476+.412*j),P+.433+.571*j,.021)),u||(dt(t,a,13,.017,j=>[k*(.579+.297*j),.682+.187*j,P-.566-.083*j]),q(t,o,k*.921,.86,P-.658,.174,.064,.131,.026));const ct=(j,V)=>[k*(.143+.781*j),.123+V*(.253+.065*j),S+.163*j**3+.07*V];st(t,a,18,6,ct),dt(t,o,25,.038,j=>ct(j,1)),dt(t,a,25,.038,j=>ct(j,0));for(let j=0;j<(_?3:2);j++){const V=J=>St(Y(Z(-.642,.676,J),S+.072+.072*j+.158*J),0,.012);dt(t,h,14,.032,V),dt(t,x,14,.013,J=>St(V(J),0,.021,-.015))}Be(t,8972287,k*.702,.542,S-.017,.901,.226,.591);for(let j=0;j<5;j++)dt(t,a,11,.013,V=>St(Y(Z(-.534,.24,V),-m-.141+j*.07),0,.006));const At=(j,V)=>[k*j*.947,.122+V*(R-.117-.056*j**7),p-.016*j+.013*Math.sin(V*Math.PI)];st(t,a,24,8,At),st(t,h,21,6,(j,V)=>St(At(j*.91,.083+V*.578),0,0,.008)),dt(t,o,24,.036,j=>At(j,1));for(let j=0;j<6;j++){const V=k*(.089+j*.151);q(t,a,V,.233,p+.011,.018,.272,.242).rotation.x=.212}const Xt=(j,V)=>{const J=Z(u?.022:d?.273:f?.169:.358,.943,j),_t=_?.071*Math.sin(j*Math.PI*2):d?.06*j:f?.133*Math.abs(j-.58):u?.1*j**6:-.041*j;return[k*J,R-.127+_t-V*.047,p+.056-.022*j]};for(let j=0;j<(g?3:d?2:1);j++)dt(t,h,21,.033,V=>Xt(V,j)),dt(t,n.light,21,.019,V=>St(Xt(V,j),0,0,.022)),dt(t,Tt(16757908),20,.006,V=>St(Xt(V,j),0,0,.039));if((u||f)&&dt(t,n.light,13,.016,j=>[k*(.949-.114*j),R-.027-.378*j,p+.048]),Be(t,16716043,k*.65,R-.112,p+.157,.912,.382,.617),f||g||u){const j=f?1.114:u?.867:.963;q(t,a,k*.59,(R+j)/2,p-.183,.035,j-R+.024,.126).rotation.x=.278,q(t,o,k*.485,j,p-.149,.974,.036,.226,.015).rotation.x=-.093,q(t,a,k*.97,j+.027,p-.138,.024,.148,.297,.009)}else dt(t,o,25,.048,j=>[k*j*.937,R+.036*j*j,p-.027]);for(const j of d||f?[-.062,.062]:[0]){const V=[k*(u?.101:_?.709:.528)+j,u?.463:.324,p+.068];Vt(t,new En(.061,.061,.157,20),c,...V).rotation.x=Math.PI/2,Vt(t,new rn(.051,20),h,V[0],V[1],V[2]+.08)}}for(let k=0;k<10;k++)q(t,a,0,.281+k*.022,p+.019,.696,.014,.035);const D=Tt(16777215,ge(512,80,k=>{k.fillStyle="#0a0e16",k.fillRect(0,0,512,80),k.fillStyle="#e7f7ff",k.font="italic bold 64px Arial",k.textAlign="center",k.fillText(e.name,256,65,484)}));return Te(t,D,0,u?.302:.395,p+.045,.436,.076),{wheels:Jd(i,{id:s,design:{rims:[_?-5:d?12:u?6:f?-8:5,u?3556180:_?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},n),pipes:{x:u?.101:_?.709:.528,y:u?.463:.324,twin:!0,z:p+.253},indicators:[]}}function f_(i,t,e,n,s){const{paint:r,black:o,metal:a,trim:c}=t,l=e==="t35",h=e==="s76",d=e==="blitzen",f=e==="blower",u=f||e==="ssk",g=Tt(u?7618600:3743259),_=Tt(16772031),m=a,p=u?-2.036:l?-1.754:-1.889,S=u?1.935:l?2.02:2.23,E=h?1.301:l?.877:f?1.212:d?1.047:1.083,x=u?.647:l?.464:.517,P=be([[p,.333],[-.483,.404],[-.014,x],[.933,x],[S-.23,u?.529:.242],[S,u?.503:.045]]),b=be([[p,E],[-.42,E+.019],[.012,u?1.056:.982],[.798,u?.885:.837],[1.139,.962],[S,u?.869:.642]]),A=(v,y)=>[P(v)*Math.sin(y),.285+(b(v)-.285)*Math.max(0,Math.cos(y))**(h?.32:l?.62:.482),v];for(const[v,y,R]of[[p,.006,0],[.006,.953,1],[.953,S,0]])for(const C of[-1,1])st(i,r,16,32,(T,D)=>A(Z(v,y,D),C*Z(R?1.059:0,Math.PI/2,T))),R&&dt(i,g,16,.022,T=>A(Z(v,y,T),C*1.059));q(i,c,0,.266,.022,x*1.83,.118,3.37,.032);for(const[v,y]of[[p,E],[.007,.963],[.948,.886],[S,b(S)]])st(i,v===p||v===S?r:c,28,3,(R,C)=>{const T=A(v,Math.PI*(R-.5));return[T[0],Z(.285,Math.min(y,T[1]),C),v]});const w=v=>[.31*Math.sin(v),.317+(E-.349)*Math.max(Math.cos(v),0)**(l?.468:.23),p-.061];st(i,o,40,4,(v,y)=>{const R=w(Math.PI*(v-.5));return[R[0],Z(.313,R[1],y),R[2]]}),dt(i,m,44,.032,v=>w(Math.PI*(v-.5)));for(let v=-17;v<=17;v++){const y=w(Math.asin(v*.055))[1]-.316;q(i,m,v*.01705,.317+y/2,p-.068,.004,y,.01)}q(i,m,0,.312,p-.065,.664,.04,.055,.012),q(i,m,0,E+.029,p+.021,.101,.064,.081,.014),q(i,g,0,.519,.536,x*1.56,.174,.657,.044),q(i,g,0,.732,.798,x*1.69,.458,.154,.059).rotation.x=.164;for(let v=-4;v<=4;v++)q(i,g,x*.169*v,.752,.746,x*.159,.413,.081,.034).rotation.x=.164;const M=l?.151:.264;Vt(i,new Tn(.192,.017,8,32),g,M,1.01,.245).rotation.x=-.582;for(let v=0;v<3;v++){const y=v*2*Math.PI/3;dt(i,a,3,.01,R=>[M+.19*R*Math.cos(y),1.01+.159*R*Math.sin(y),.245-.105*R*Math.sin(y)])}for(const v of[-1,1]){for(const T of[-s,s]){Vt(i,new En(.045,.045,1.536,12),c,0,n,T).rotation.z=Math.PI/2;for(let D=0;D<3;D++)dt(i,a,14,.013,U=>[v*.599,.31+.11*Math.sin(Math.PI*U)+D*.022,T+(.5-U)*.892]);if(u){for(const D of[-1,1])dt(i,a,5,.013,U=>[v*(.437+.333*U),.338+.471*U,T+D*.251*U]);st(i,f?r:c,12,32,(D,U)=>{const G=Z(-.54,3.49,U),k=n+.086+.021*Math.sin(Math.PI*D);return[v*(.593+.278*D),n+k*Math.sin(G),T+k*Math.cos(G)]})}}const y=u?1.299:1.134;!h&&!d&&(q(i,t.window,v*x*.438,1.031+(y-1.031)/2,.017,x*.879,y-1.031,.022).rotation.x=.193,q(i,a,v*x*.438,y,.044,x*.9,.018,.022),q(i,a,v*x*.882,1.031+(y-1.031)/2,.017,.021,y-1.012,.022).rotation.x=.193);for(let T=0;T<21;T++){const D=p+.22+.047*T;dt(i,c,5,.009,U=>{const[G,k,Y]=A(D-.053*U,v*(.82+.527*U));return[G+v*.006,k+.005,Y]})}for(const T of[p+.124,-.497])dt(i,g,17,.016,D=>A(T,v*D*Math.PI/2));u&&(Vt(i,new En(.151,.141,.212,24),a,v*.521,.824,p-.023).rotation.x=Math.PI/2,Vt(i,new rn(.125,24),_,v*.521,.824,p-.131),Be(i,16768664,v*.521,.824,p-.15,.581,.438,.42),q(i,a,v*.528,.584,p+.016,.024,.473,.025),q(i,r,v*.614,.285,.073,.433,.044,1.92,.022));const R=u?.423:.184,C=S-(u?.009:.116);q(i,a,R*v,.456,C,.104,.118,.171,.034),Vt(i,new En(.048,.048,.048,18),t.light,R*v,.456,C+.092).rotation.x=Math.PI/2,Be(i,16388900,R*v,.455,C+.156,.497,.352,.756)}for(let v=0;v<(l?2:4);v++){const y=-1.026+v*.183;dt(i,m,15,h?.058:.039,R=>[-.321-.323*Math.sin(R*Math.PI/2),Z(E*.77,.331,R*R),y+.292*R*R])}Vt(i,new En(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Vt(i,new rn(.058,20),o,-.656,.329,1.798);for(let v=0;v<19;v++)Vt(i,new Tn(.072,.006,4,16),c,-.656,.329,.046+.043*v);if(u){for(const v of[.291,.345])Vt(i,new Tn(v,.073,8,36),c,0,.766,2.033);Vt(i,new Tn(.241,.026,8,36),a,0,.766,2.061);for(let v=0;v<24;v++)q(i,a,0,.766,2.062,.481,.006,.008).rotation.z=v*Math.PI/24;q(i,g,0,.766,2.11,.082,.841,.02),q(i,a,0,.766,2.121,.128,.084,.03)}else{const v=h?"76":l?"35":"09",y=Tt(16777215,ge(128,128,R=>{R.fillStyle="#efe9d9",R.fillRect(0,0,128,128),R.fillStyle="#171918",R.font="bold 77px Arial",R.textAlign="center",R.fillText(v,64,91)}));for(const R of[-1,1])Vt(i,new rn(.169,32),y,R*(x+.008),.513,.471).rotation.set(0,R*Math.PI*.5,0);dt(i,a,33,.009,R=>A(Z(.958,S,R),0))}if(f){q(i,a,0,.371,-2.19,.572,.238,.337,.044);for(let v=0;v<18;v++)q(i,c,v*.03-.253,.384,-2.361,.009,.186,.012);for(const v of[-1,1])dt(i,a,12,.048,y=>[v*(.196+.267*y),.37+.292*y,-2.251+.417*y*y])}}function p_(i,t){const{paint:e,metal:n,window:s,trim:r,black:o}=t,a=Tt(12596006),c=be([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),l=h=>.623+.071*h/2;st(i,e,42,64,(h,d)=>{const f=Z(-2.39,2.257,d),u=c(f),g=2*Math.PI*h;return[u*Math.cos(g),l(f)+u*Math.sin(g)*.922,f]}),Vt(i,new An(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),dt(i,n,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),q(i,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const f=d+.129;Vt(i,new An(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),q(i,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const u=f+.776;Vt(i,new En(.112,.121,.166,32),n,h*.727,.46,u).rotation.x=Math.PI/2,Vt(i,new rn(.095,32),d>0?t.light:r,h*.727,.46,u+.084),d>0&&Be(i,16722450,h*.727,.46,u+.142,.739,.56,.84),dt(i,a,26,.014,g=>[h*.727,.458+.33*Math.sin(g*Math.PI),f+.853*Math.cos(g*Math.PI)])}st(i,e,16,5,(d,f)=>[h*Z(.286,1.097,d),.611+.127*d+.058*Math.sin(f*Math.PI),Z(-.074+.619*d,1.319+.015*d,f)]),dt(i,n,23,.016,d=>[h*Z(.286,1.097,d),.611+.127*d,-.074+.619*d]),st(i,e,4,13,(d,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*d),.874+f*.862,Z(.875+f*.957,2.122+.087*f,d)]),st(i,a,8,2,(d,f)=>[h*.022,1.529+.047*f,Z(1.596+.053*f,2.188+.006*f,d)]);for(let d=0;d<12;d++)q(i,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Vt(i,new Tn(d,.026,10,40),n,0,l(h),h),Vt(i,new rn(d,40),o,0,l(h),h);for(let u=0;u<27;u++){const g=u*Math.PI*2/27;q(i,r,.135*Math.cos(g),l(h)+.135*Math.sin(g),h+.009*f,.171,.011,.017).rotation.z=g+.272}Vt(i,new An(.077,16,10),n,0,l(h),h),f===1&&(Vt(i,new Tn(.213,.014,6,40),a,0,l(h),h+.021),Be(i,16733978,0,l(h),h+.165,.598,.565,.456))}}function m_(i,t){const{metal:e,paint:n,trim:s,smoke:r,black:o}=t,a=Tt(16772537),c=Tt(16721944);function l(x,P,b,A,w,M,v){const y=Vt(i,new An(1,24,16),x,P,b,A);return y.scale.set(w,M,v),y}const h=be([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=be([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(x,P)=>[h(P)*Math.sin(x),.22+(d(P)-.22)*Math.pow(Math.max(0,Math.cos(x)),.638),P];st(i,n,39,81,(x,P)=>f((x-.5)*Math.PI,Z(-2.19,2.353,P))),st(i,n,32,4,(x,P)=>{const b=f((x-.5)*Math.PI,-2.19);return[b[0]*P,Z(.49,b[1],P),-2.19]}),q(i,o,0,.208,.03,.898,.095,3.88,.039);const u=be([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),g=be([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),_=(x,P,b=0)=>{const A=x*1.52,w=d(P)-.169;return[(g(P)+b)*Math.sin(A),w+(u(P)-w+b)*Math.max(0,Math.cos(A))**.661,P]};st(i,n,46,52,(x,P)=>_(2*x-1,Z(-.27,2.191,P)));const m=x=>{st(i,r,23,14,x);for(const P of[0,1])dt(i,e,18,.009,b=>x(P,b)),dt(i,e,18,.009,b=>x(b,P))};for(const x of[-1,1]){m((v,y)=>_(x*(.011+.649*v-.027*v*(2*y-1)**6),Z(-.228+.172*v**2,.058+.15*v**2,y),.011)),m((v,y)=>_(x*(.699+.222*y+.044*(2*v-1)**6*(1-2*y)),Z(.216-.221*y+.039*(1-2*y)**6,.816+.246*y-.066*(1-2*y)**4,v),.011));const P=(v,y)=>_(x*(.258+.175*Math.cos(v)*y),1.393+.215*Math.sin(v)*y-.069*Math.cos(v)*y,.014);st(i,r,35,6,(v,y)=>P(v*Math.PI*2,y)),dt(i,e,34,.011,v=>P(2*Math.PI*v,1));const b=be([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),A=be([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),w=(v,y)=>[x*(.71+A(y)*Math.sin(v)),.164+(b(y)-.164)*Math.max(0,Math.cos(v))**.696,y];for(const[v,y,R]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])st(i,n,26,R?44:Math.ceil(19*(y-v)),(C,T)=>{const D=Z(v,y,T),U=R?.365+Math.sqrt(Math.max(0,.405**2-(D-R)**2)):.164,G=Math.acos(Math.min(1,((U-.164)/(b(D)-.164))**(1/.696)));return w(Z(-Math.PI/2,G,C),D)});for(const v of[-2.29,2.224])st(i,n,24,3,(y,R)=>{const C=w(Math.PI*(y-.5),v);return[C[0],Z(.17,C[1],R),v]});const M=v=>{const y=-1.505+.405*Math.cos(v*Math.PI),R=.365+.405*Math.sin(v*Math.PI),C=Math.acos(Math.min(1,((R-.164)/(b(y)-.164))**(1/.696)));return w(C,y)};dt(i,e,36,.009,M),st(i,o,36,2,(v,y)=>St(M(v),-x*.255*y,-.012*y));for(const[v,y]of[[-2.28,-.27],[.628,2.19]])dt(i,n,42,.012,R=>w(0,Z(v,y,R))),dt(i,e,42,.004,R=>St(w(0,Z(v,y,R)),0,.011));Vt(i,new rn(.405,42),o,x*.594,.365,-1.505).rotation.y=x*Math.PI/2;for(const v of[-1.91,-1.1])st(i,o,3,2,(y,R)=>[x*Z(.526,.923,y),.149+.229*R,v]);dt(i,s,56,.004,v=>{const y=2*Math.PI*v,R=1.454+.416*Math.cos(y),C=.437+.262*Math.sin(y),T=Math.acos(Math.min(1,((C-.164)/(b(R)-.164))**(1/.696)));return St(w(T,R),x*.004)});for(let v=0;v<25;v++){const y=-1.476+.041*v;dt(i,s,6,.008,R=>St(f(x*(.648+.603*R),y-.083*R),x*.004,.004))}dt(i,e,28,.01,v=>St(f(x*.572,Z(-2.18,-.255,v)),x*.005,.004));for(const v of[.056,.94])dt(i,s,14,.005,y=>St(f(x*Z(.68,1.531,y),v+.081*y),x*.004));q(i,e,.67*x,.759,.859,.034,.026,.132,.012),q(i,e,.718*x,.211,.051,.294,.025,.875,.01),l(e,x*.448,.715,-1.978,.16,.16,.264),l(o,x*.448,.715,-2.121,.15,.15,.081),l(a,x*.448,.715,-2.17,.127,.127,.052),Vt(i,new Tn(.137,.014,8,30),e,x*.448,.715,-2.17);for(let v=-6;v<=6;v++){const y=v*.017,R=Math.sqrt(.122**2-y*y);dt(i,e,8,.0016,C=>[x*.448+y,.715+R*(2*C-1),-2.17-.052*Math.sqrt(1-(y*y+(R*(2*C-1))**2)/.127**2)])}Be(i,16769706,x*.448,.715,-2.266,.617,.557,.514),l(e,.713*x,.455,2.178,.073,.076,.068),l(c,.713*x,.455,2.223,.056,.058,.048),l(Tt(16750192),.713*x,.455,2.261,.032,.033,.015),Be(i,16718089,.713*x,.455,2.324,.649,.517,.711),q(i,e,x*.701,.258,2.27,.416,.045,.056,.019),q(i,e,x*.69,.268,-2.32,.491,.042,.061,.019)}const p=x=>[0,(x<-.27||x>2.191?d(x):Math.max(d(x),u(x)))+.004,x],S=x=>.019+.046*Math.exp(-((x-1.59)**2)*2.41);for(const x of[-1,1])st(i,n,108,3,(P,b)=>{const A=Z(-2.184,2.349,P),w=p(A);return[x*(.012-.007*b),w[1]-.014+b*(S(A)+.014),A]});dt(i,e,108,.006,x=>{const P=Z(-2.184,2.349,x);return St(p(P),0,S(P))});for(let x=0;x<80;x++){const P=-2.126+.056*x;P>-.25&&P<.1||Vt(i,new Vl(.013),e,0,p(P)[1]+S(P)*.55,P).scale.set(1.37,.71,.71)}const E=x=>[.257*Math.sin(x),.528+.378*Math.cos(x),-2.249];st(i,o,44,3,(x,P)=>{const b=E(2*Math.PI*x);return[b[0]*P,Z(.528,b[1],P),b[2]]}),dt(i,e,48,.024,x=>E(2*x*Math.PI));for(let x=-15;x<=15;x++){const P=x*.016;q(i,e,P,.528,-2.256,.005,.731*Math.sqrt(1-(P/.257)**2),.009)}q(i,e,0,.545,-2.27,.022,.716,.023,.007)}function g_(i,t,e,n,s){const{metal:r,paint:o,trim:a,black:c,smoke:l,window:h}=t,d=Tt(14094631),f=Tt(16774614),u=Tt(15499540),g=a,_=Tt(e?3223610:12340512),m=e?1.126:1.225,p=e?2.055:2.156,S=e?.352:.361,E=be(e?[[-p,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[p,.804]]:[[-p,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[p,.796]]),x=be(e?[[-p,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[p,.865]]:[[-p,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[p,.816]]),P=C=>x(C)-(e?.092:.099),b=(C,T)=>[E(T)*C,x(T)-.022*C*C-(e?.07:.077)*C**16,T];st(i,o,40,63,(C,T)=>b(C*2-1,Z(-p,p,T))),q(i,c,0,.151,0,1.418,.084,p*1.86,.036);for(const C of[-1,1]){const T=(U,G,k=0)=>[C*(E(U)+k-.223*Math.max(0,P(U)-G)**2),G,U],D=(U,G,k)=>{const Y=ct=>k?.311+Math.sqrt(Math.max(0,S**2-(ct-k)**2)):.135+.095*Math.max(0,Math.abs(ct)-1.59),nt=(ct,At)=>{const Xt=Z(U,G,ct);return T(Xt,Z(Y(Xt),P(Xt),At))},at=k?50:25;if(st(i,e?g:o,at,10,nt),k){for(let ct=0;ct<(e?11:3);ct++){const At=V=>{const J=Z(U,G,V);return T(J,P(J)-ct*(e?.021:.023),.009)},Xt=ct===0?e?d:a:e?o:a;let j=-1;for(let V=0;V<=36;V++){const J=At((V+.5)/36);if(V<36&&J[1]>Y(J[2])+.006)j<0&&(j=V);else if(j>=0){const _t=j;dt(i,Xt,Math.max(2,V-_t),ct===0?.014:e?.007:.01,Dt=>At(Z(_t,V,Dt)/36)),j=-1}}}dt(i,o,at,.014,ct=>St(nt(ct,0),C*.004)),st(i,c,at,2,(ct,At)=>St(nt(ct,0),-C*.241*At,-At*.018));for(const ct of[U,G])dt(i,o,6,.013,At=>T(ct,.136+.176*At,.004)),st(i,c,4,1,(At,Xt)=>St(T(ct,.133+.178*At),-C*.212*Xt))}else{for(let ct=0;ct<(e?10:2);ct++)dt(i,e?o:ct?a:c,28,e?.007:.011,Xt=>{const j=Z(U,G,Xt);return T(j,P(j)-.02-ct*(e?.021:.027),.008)});dt(i,e?d:a,30,.014,ct=>{const At=Z(U,G,ct);return T(At,P(At)-.002,.009)}),dt(i,a,23,.018,ct=>St(nt(ct,0),C*.003))}};if(D(-p,-m-S,0),D(-m-S,-m+S,-m),D(-m+S,m-S,0),D(m-S,m+S,m),D(m+S,p,0),e)for(let U=0;U<6;U++)dt(i,a,13,.008,G=>St(b(C*(.091+G*.529),-1.862+U*.039+.029*G),0,.005));else{for(const U of[-.789,.487])dt(i,a,12,.005,G=>T(U-.05*Math.sin(Math.PI*G),Z(.165,.65,G),.006));for(let U=0;U<6;U++)dt(i,c,9,.014,G=>T(.531+U*.037+.054*G,.298+.25*G,.006));dt(i,r,6,.013,U=>T(.236+.135*U,.553,.018)),dt(i,a,28,.005,U=>{const G=U*2*Math.PI,k=Y=>Math.sign(Y)*Math.abs(Y)**.31;return St(b(C*(.696+.154*k(Math.cos(G))),-1.969+.116*k(Math.sin(G))),0,.004)});for(let U=0;U<7;U++)dt(i,a,10,.012,G=>St(b(C*(.123+.271*G),-1.918+U*.046+.028*G),0,.004));q(i,a,C*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,q(i,o,C*.91,.775,-.731,.158,.074,.119,.031),q(i,l,C*.923,.78,-.675,.117,.049,.012,.006)}}q(i,a,0,.732,-.687,1.265,.076,.4,.035);for(const C of[-1,1])q(i,_,C*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,q(i,_,C*.328,.965,.185,.282,.116,.102,.044);Vt(i,new Tn(.128,.014,6,24),c,.335,.796,-.417).rotation.x=-.297;const A=e?-1.46:-1.317,w=e?1.976:2.055,M=be(s?[[A,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[w,.81]]:e?[[A,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[w,.832]]:[[A,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[w,.81]]),v=be(e?[[A,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[w,.57]]:[[A,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[w,.649]]),y=(C,T,D=0)=>{const U=x(T)-.05;return[(v(T)+D)*Math.sin(C*1.56),U+(M(T)-U+D)*Math.max(0,Math.cos(C*1.56))**(e?.834:.447),T]};if(st(i,a,32,2,(C,T)=>[Z(-.754,.754,C),.679,Z(-.851,.53,T)]),s)for(const C of[-1,1])st(i,l,27,6,(T,D)=>{const U=Z(-.79+.173*(1-D),.79-.184*(1-D),T);return[C*(E(U)+.015-.027*(1-D)),Z(.273,P(U)-.028,D),U]}),q(i,r,C*.859,.238,0,.054,.033,1.314),q(i,r,C*.353,.921,.789,.418,.356,.166,.066);const R=(C,T,D)=>{st(i,D,42,36,(U,G)=>y(2*U-1,Z(C,T,G)))};R(A,.391,h),R(.391,s?1.032:w,s?h:e?l:o),s&&R(1.032,w,o);for(const C of[-1,1])if(dt(i,c,38,.019,T=>y(C*.892,Z(A,.556,T),.01)),s){st(i,o,18,13,(T,D)=>y(C*T*.71,Z(-.293+.161*T*T,1.074,D),.012));for(const T of[-.17,1.027])dt(i,r,21,.019,D=>y(C*(.701+.249*D),T+(T<0?-.708*D:.392*D),.016));dt(i,r,41,.02,T=>y(C*.701,Z(-.129,1.052,T),.013)),dt(i,r,18,.013,T=>y(C*(.712+.215*T),.28,.016));for(let T=0;T<3;T++)q(i,f,C*(.124+T*.201),.429,-p-.026,.182,.079,.037,.014)}else if(e){dt(i,c,28,.013,T=>y(C*.839*T,.411,.009));for(let T=0;T<7;T++)dt(i,o,22,.014,D=>y(C*Z(.676,.929,D),.621+.089*T+.103*D,.011))}else{st(i,o,34,13,(T,D)=>y(C*.698*T,Z(-.245+.26*T*T,.512,D),.009)),dt(i,a,32,.022,T=>y(C*.719*T,-.252+.271*T*T,.012)),dt(i,a,13,.023,T=>y(C*Z(.716,.901,T),.004-.931*T,.011)),dt(i,o,12,.03,T=>y(C*Z(.651,.972,T),.39-.056*T,.013)),st(i,a,15,12,(T,D)=>y(C*Z(.693,.974,D),Z(.537,1.699-.264*D,T),.008));for(let T=0;T<14;T++)st(i,o,1,8,(D,U)=>y(C*Z(.69,.959,U),.53+(.078*T+.031*D)*(1-.18*U),.021))}if(s){st(i,c,24,14,(C,T)=>y((C-.5)*1.495,1.047+.938*T,.011));for(let C=0;C<5;C++)for(let T=0;T<9;T++)dt(i,r,6,.011,D=>{const U=2*Math.PI*D;return y((T-4)*.148+C%2*.074+.077*Math.sin(U),1.172+C*.169+.107*Math.cos(U),.025)})}else{st(i,a,24,22,(C,T)=>y((C-.5)*(e?1.013:1.176),Z(.538,w-.196,T),.009));for(let C=0;C<13;C++)st(i,e?a:r,24,2,(T,D)=>y((T-.5)*(e?1.026:1.18),.548+(.085*C+.045*D)*(w-.823),.018+.019*D));e||dt(i,o,33,.025,C=>y(0,Z(.489,1.943,C),.035))}for(const C of[-1,1]){const T=C*p;st(i,e?g:o,36,13,(D,U)=>[(2*D-1)*Z(E(T)-.051,E(T),U),Z(.164,b(2*D-1,T)[1],U),T])}q(i,a,0,.275,-p-.009,1.321,.158,.033,.012),q(i,c,0,.264,-p-.028,.696,.103,.026,.008),q(i,c,0,.311,p+.006,1.481,.223,.032,.012);for(let C=-6;C<=6;C++)q(i,a,C*.099,.274,p+.046,.012,.169,.089);for(const C of[-1,1])q(i,f,C*.487,.293,-p-.033,.251,.061,.023,.008),q(i,u,C*.63,.293,-p-.034,.023,.057,.024),Be(i,16770744,C*.487,.29,-p-.065,.501,.241,.49);if(s){q(i,r,0,.623,p+.024,1.595,.217,.055,.015),q(i,a,0,.631,p+.058,1.544,.177,.035,.009);for(const C of[-1,1])for(let T=0;T<3;T++){const D=C*(.382+T*.147);Vt(i,new En(.083,.083,.052,6),r,D,.635,p+.076).rotation.x=Math.PI/2,Vt(i,new rn(.067,6),T===2?u:t.light,D,.635,p+.104),Vt(i,new rn(.032,6),f,D,.635,p+.108)}q(i,r,0,.392,p+.036,1.63,.061,.096,.022)}else if(e){q(i,o,0,.73,p+.008,1.602,.219,.047,.023),q(i,a,0,.596,p+.025,1.576,.144,.053,.019);for(let C=0;C<4;C++){q(i,C===3?f:d,0,.548+C*.031,p+.052,1.51,.018,.009);for(const T of[-1,1])q(i,C===3?u:t.light,T*.565,.548+C*.031,p+.058,.365,.016,.006)}for(let C=0;C<6;C++)q(i,o,0,.692+.022*C,p+.03,1.562,.009,.016);q(i,o,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const C of[-1,1])q(i,a,C*.657,.848,1.926,.066,.077,.153)}else{q(i,a,0,.606,p+.007,1.547,.432,.03,.014),q(i,a,0,.651,p+.021,1.284,.298,.018,.009),q(i,d,0,.554,p+.032,1.276,.105,.021,.009);for(let C=0;C<7;C++)q(i,c,0,.646+.022*C,p+.036,1.205,.014,.013);n.push(Tt(16722454),Tt(6566156),Tt(409385));for(const C of[-1,1]){q(i,r,.739*C,.609,p+.023,.171,.446,.068,.019),q(i,c,.739*C,.609,p+.056,.142,.419,.033,.01);for(let T=0;T<9;T++){const D=n[Math.floor(T/3)];q(i,D,.739*C,.436+.043*T,p+.073,.121,.036,.014,.005)}}}}function v_(i){return i.chassis.wheelbase/2}function Ph(i,t,e){const n=t.year<1935,s=t.year<=1935,r=t.id==="hpx",o=t.wheelRadius,a=s?.085:.113,c=s?.253:r?.213:.19,l=Tt(1513501),h=Tt(10977349),d=t.id==="aerolithe"?-.054:0,f=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],u=[];for(const g of[-1,1]){const _=new Le,m=(p,S)=>{const E=S.map(([x,P])=>new Pt(P,g*x));Vt(_,new wa(E,40),p).rotation.z=-Math.PI*.5};if(m(l,[[-a,c],[-a,o-.035],[-a*.86,o-.009],[-a*.62,o],[a*.62,o],[a*.86,o-.01],[a,o-.044],[a+.002,c+.012],[a-.008,c]]),m(e.trim,[[a-.005,o-.067],[a+.004,o-.065],[a+.004,c+.025],[a-.005,c+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,c-.046],[a-.015,c-.019],[a,c-.012],[a,c],[a-.017,c+.002]]),m(e.black,[[.019,0],[.019,c-.021]]),r){m(e.paint,[[a+.005,.03],[a+.006,.12],[a,c-.017],[a-.018,c-.018]]);for(let p=0;p<24;p++){const S=p*Math.PI/12;q(_,e.trim,g*(a+.005),.161*Math.cos(S),.161*Math.sin(S),.004,.036,.015).rotation.x=S+.2}}else{const p=s&&(!n||t.year>1924),S=p?30:n&&t.id!=="t35"?12:8;for(let E=0;E<S;E++){const x=2*Math.PI*E/S;if(p)for(const P of[-1,1])dt(_,e.metal,2,.0031,b=>[g*Z(.068+.019*P,.046,b),Z(.045*Math.cos(x+.9*P),.237*Math.cos(x),b),Z(.045*Math.sin(x+.9*P),.237*Math.sin(x),b)]);else{const P=Math.cos(x),b=Math.sin(x);q(_,n?e.paint:h,(n?.046:.073)*g,.109*P,.109*b,.06,n?.234:.159,n?.029:.039,.009).rotation.x=x,n||(q(_,e.metal,.104*g,.102*P,.102*b,.003,.147,.012).rotation.x=x)}}}if(m(e.metal,[[a-.04,.054],[a,.05],[a+.019,.035],[a+.022,0]]),s)for(let p=0;p<2;p++)q(_,e.metal,g*(a+.018),0,0,.02,.018,.134,.008).rotation.x=p*Math.PI/2+.24;Ai(_);for(const p of f){const S=new Le,E=_.clone();S.position.set(g*(s?.733:r?.743:.759),o,p),i.add(S),S.add(E),u.push(E)}}return u}function __(i,t,e,n){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const u=e.id==="firebird";return u?p_(t,n):f_(t,n,e.id,e.wheelRadius,v_(e)),{wheels:Ph(i,e,n),pipes:{x:u?0:-.656,y:u?.702:.329,twin:!1,z:u?2.41:1.942},indicators:[]}}const o=Tt(16777215,ge(512,128,u=>{u.fillStyle="#101623",u.fillRect(0,0,512,128),u.fillStyle="#eceee9",u.textAlign="center",u.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",u.fillText(e.name,256,94,454)})),a=[];s?m_(t,n):g_(t,n,r,a,e.id==="marzal");const[c,l,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];q(t,n.metal,0,c,l,h+.014,h*.25+.012,.026,.009),Te(t,o,0,c,l+.015,h,h*.25);const d=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const u of[-1,1]){const g=s?2.153:r?2.064:2.228;for(const _ of s?[0]:[-.057,.057]){const m=[u*d+_,f,g];Vt(t,new En(.049,.049,.29,20),n.metal,...m).rotation.x=Math.PI*.5,Vt(t,new rn(.041,20),n.black,m[0],f,g+.146)}s||Be(t,16717830,u*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:Ph(i,e,n),pipes:{x:d,y:f,twin:!0},indicators:a}}function x_(i){const t=ge(384,192,e=>{const n=e.createLinearGradient(0,0,0,192);n.addColorStop(0,"#90969f"),n.addColorStop(.19,"#fcfff6"),n.addColorStop(1,"#b5c5cb"),e.fillStyle=n,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(i.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(i.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Tt(16777215,t)}function M_(i){return Tt(16777215,ge(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((o,a)=>e.addColorStop(a/5,o)),t.fillStyle=e,t.fillRect(0,0,768,256);function n(o,a,c,l,h,d="red"){const f=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(o-c/2,a-l/2,c,l,h),t.clip();const u=t.createLinearGradient(0,a-l*.5,0,a+l*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((_,m)=>u.addColorStop(m/4,_)),t.fillStyle=u,t.fillRect(o-c/2,a-l/2,c,l);for(let _=0;_<c;_+=9)t.fillStyle="#1612255e",t.fillRect(o-c/2+_,a-l/2,3,l),t.fillStyle="#fff4ac70",t.fillRect(o-c/2+_+3,a-l/2,1.7,l);t.restore();return}for(const[u,g]of[39,23,12,4].entries())t.shadowBlur=g,t.fillStyle=t.shadowColor=f[u],t.beginPath(),t.roundRect(o-c/2+u*3,a-l/2+u*3,c-u*6,l-u*6,h),t.fill();t.shadowBlur=0}const s=Zd[i]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const o=s==="box"?2:s==="slat"?1:4;for(let a=0;a<o;a++){const c=553/o;n(52+c*(a+.5),100,c-19,s==="slat"?60:105,9)}n(672,119,103,157,9,"amber"),n(148,199,203,40,8,"white"),n(433,199,317,40,6)}else if(s==="bar"){for(const o of[62,138,205])n(345,o,578,38,9);n(693,111,62,133,6,"amber")}else if(s==="tower"){n(381,51,605,57,8,"amber");for(let o=0;o<3;o++)n(381,106+42*o,615,36,11);n(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let o=function(a){t.beginPath();for(const[c,l]of a)t.lineTo(c,l);for(const[c,l]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=c*1.48,t.shadowColor="#ff0003",t.strokeStyle=l,t.lineWidth=c,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const a of[0,1])o([[712,49+a*73],[273,49+a*73],[79,94+a*73],[262,135+a*73],[528,135+a*73]]);else if(s==="matrix"){o([[50,64],[626,64],[721,140]]);for(let a=0;a<5;a++)o([[121+a*115,129],[187+a*115,197]])}else if(s==="sport"){o([[15,133],[193,133],[323,52],[716,52]]);for(let a=0;a<3;a++)o([[336+131*a,193],[435+a*131,104]])}else s==="blade"?o([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(o(Array.from({length:28},(a,c)=>{const l=.49+c*.207;return[407+311*Math.cos(l),128+81*Math.sin(l)]})),n(491,122,243,33,6,"white"))}else if(s==="triple"){for(let o=0;o<3;o++)n(133+241*o,108,186,141,68,o===1?"white":"red");n(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||i==="kagero"||i==="homura"){const o=s==="oval"||i==="homura";for(const[a,c,l,h]of o?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(a-6,c-4,0,a,c,l*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),t.save(),t.translate(a,c),t.scale(1,h/l),t.translate(-a,-c),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(a,c,l*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const u=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(a+Math.cos(u)*l*.49,c+Math.sin(u)*l*.49),t.lineTo(a+Math.cos(u)*l*.96,c+Math.sin(u)*l*.96),t.stroke()}t.restore()}o||(n(694,85,85,88,16,"amber"),n(694,168,85,55,12,"white"))}else if(i==="hakurei"){for(let o=0;o<3;o++)n(129+o*216,108,183,94,17);n(158,198,196,38,8,"white"),n(643,196,168,41,8,"amber")}else if(i==="wakaba")n(385,47,661,50,16,"amber"),n(385,139,658,90,18),n(408,214,613,37,6,"white");else{for(const o of[68,147])n(350,o,597,47,22);n(697,92,76,115,16,"amber"),n(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let o=0;o<256;o+=6)t.fillRect(0,o,768,2);for(let o=0;o<768;o+=8)t.fillRect(o,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[o,a]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function y_(i,t,e,n){const{hatch:s,low:r,gold:o,square:a,tail:c,snout:l}=e,{metal:h,trim:d,black:f}=n,u=M_(t.id),g=r||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?d:n.paint,_=s?.695:a?.704:r?.686:.691,m=e.design?e.design.panel[1]/2:s?.131:r?.086:a?.098:.114,p=e.design?.panel[0]??(s?.656:r?.227:a?.333:.315),S=Tt(16777215,ge(512,128,A=>{A.textAlign="center",A.font="italic bold 64px Arial";const w=t.name.split(" ")[0].split("").join(" ");A.fillStyle="#11141e",A.fillText(w,257,86,488),A.fillStyle="#dae5f4",A.fillText(w,256,80,488)}));S.transparent=!0;const E=n_(e),x=i_(),P=x_(t);s||st(i,g,44,8,(A,w)=>c((2*A-1)*(e.vintage?.91:1),_+Z(-m,m,w),.003)),!e.vintage&&(r||o)&&dt(i,f,34,.005,A=>c((2*A-1)*.982,_-m,.005));for(const A of[-1,1]){const w=(T,D)=>(U,G)=>{const k=2*G-1,Y=2*U-1,nt=Z(p-T,(e.vintage?.931:.984)+T,U)-k*k*(e.vintage?.005:.026)*Y,at=_+(e.modern?.084*U-.032:e.id==="homura"?.055*U-.019:.027*U-.012)*(a?0:1)+k*(m+T*.86)*(1-(a?.035:.186)*Y**4);return c(A*nt,at,D+.009*(1-k*k)*(1-Y*Y))};st(i,f,16,7,w(.014,.009)),st(i,u,23,9,w(0,.017)),dt(i,d,20,.005,T=>w(.007,.02)(T,1)),e.vintage||dt(i,n.smoke,18,.004,T=>w(.007,.02)(T,0));const M=c(A*(p+.944)*.5,_,.107);Be(i,16713746,...M,s?.551:.991,.346,.471),Be(i,16718096,...M,1.11,.062,.209);const v=vl[e.id],y=(T,D)=>(U,G)=>{const k=Z(v?.[0]??(e.modern?e.touring?.327:.381:a?.298:s?.247:r?.443:.359),e.modern?.967:.946,U)-(.009+(G-.5)**2*.1)*(U*2-1)+(e.modern?.085:r?.039:.014)*(1-G)*(1-U);return l(A*k,(v?.[1]??(e.id==="nagi"?.493:e.modern?.574:a?.606:s?.571:r?.61:.591))+(G-.5)*((v?.[2]??(e.id==="nagi"?.062:e.modern?.104:a?.146:s?.154:r?.091:.125))+T-.048*U**3)+(v?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*U,D)};st(i,d,12,3,y(.029,.009)),st(i,E,18,6,y(0,.017));const R=y(0,.106)(.396,.52);e.id!=="nagi"&&Be(i,e.vintage?16767636:10149375,...R,.893,.192,.307),e.modern&&dt(i,d,16,.005,T=>y(0,.021)(T,1));const C=c(.283*A,.391,.01);dt(i,d,9,.004,T=>c(A*(.25+.036*T),.289+.227*T,.006)),Be(i,12184319,...C,.211,.104,.11)}s_(i,e,n,x);const b=r?-.278:s?.197:0;q(i,d,b,.397,-2.181,.372,.199,.037,.01),Te(i,P,b,.397,-2.202,.34,.173).rotation.y=Math.PI,st(i,S,10,3,(A,w)=>c((A-.5)*.343,.62+.075*w,.019));for(const A of[-1,1])q(i,h,A*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=A*-.44;return q(i,d,0,.406,2.147,.407,.224,.026,.012),q(i,h,0,.408,2.163,.352,.186,.012,.005),Te(i,P,0,.408,2.171,.344,.176),q(i,h,0,.528,2.16,.293,.012,.014),a_(i,e,n,x)}function Yr(i,t){const e=new Le,n=new Le;e.add(n);const s={paint:gs(parseInt(i.color.slice(1),16),t,"paint"),smoke:gs(331291,t,"glass"),backlight:gs(264208,t,"windshield"),window:gs(198410,t,"glass"),trim:gs(1317157,t,"trim"),metal:gs(11976139,t,"metal"),black:Tt(329228),light:Tt(15868710)};for(const b of[s.backlight,s.window])b.transparent=!0,b.depthWrite=!1,b.forceSinglePass=!0;const r=[...pr,...ws].some(b=>b.id===i.id),o=ga.some(b=>b.id===i.id),c=(()=>{if(o)return u_(e,n,i,s);if(r)return __(e,n,i,s);const b=h_(n,i,s),A=Jd(e,b,s);d_(n,b,s);const w=y_(n,i,b,s);return o_(n,b,s),e.scale.set(...b.scale),{wheels:A,pipes:w,sh:b,indicators:[]}})(),l="sh"in c?c.sh:void 0,{wheels:h,pipes:d,indicators:f}=c;Ai(n);const u=l_(n,s);if(r){const b=i.id==="aerolithe";u.scale.set(.81,b?.95:.837,.876),u.position.set(0,b?.051:-.06,b?.383:-.294),i.year<1935&&u.position.set(i.id==="t35"?-.144:-.036,.233,.414),i.id==="firebird"&&u.position.set(-.295,.238,-.473)}else l&&!l.open&&(u.scale.set(.955,.94,.96),u.position.set(.012,l.roof-1.315,-.271));Ai(u);const g="z"in d&&typeof d.z=="number"?d.z:2.46,_=[d.x,...d.twin?[-d.x]:[]].map(b=>[Be(e,16741433,b,d.y,g,.47,.417,0),Be(e,12443391,b,d.y+.009,g-.07,.25,.254,0)]),m=l?l.touring?.017:l.vintage||l.hatch?.008:l.gt?-.007:0:0,p=new Set;e.traverse(b=>{b instanceof $e&&b.material instanceof Qe&&p.add(b.material)});const S=n.children.filter(b=>b instanceof pa&&b.position.z>1.4&&b.material.color.r>.8).map(b=>({m:b.material,base:b.material.opacity}));let E=!1,x=i.stockTire.widthMm,P=0;return{root:e,fitTires(b=i.stockTire.widthMm){if(x===b)return;x=b;const A=b/i.stockTire.widthMm;for(const w of h){w.scale.x=A;const M=Math.sign(w.parent.position.x);w.position.x=M*(1-A)*(i.year<1935?.058:.085)}},dispose(){e.removeFromParent();const b=new Set,A=new Set;e.traverse(w=>{w instanceof $e&&b.add(w.geometry),(w instanceof $e||w instanceof pa)&&A.add(w.material)}),b.forEach(w=>w.dispose()),A.forEach(w=>{w instanceof Sa&&w.map?.dispose(),w.dispose()})},tick(b,A,w,M,v,y=!1,R=0,C=0,T=0){if(y!==E&&(E=y,p.forEach(U=>{U.uniforms.studio.value=y})),u.visible=!y&&!o,f.length){const U=y||A<.1||w<-.5?0:w>.5?2:1;f.forEach((G,k)=>G.color.setHex(k===U?[16722454,16755495,4063107][k]:[6557724,6566156,409385][k]))}const D=1-Math.exp(-14*v);n.rotation.x+=(w*.00176+(M>0?-.014:0)-n.rotation.x)*D,n.position.y+=(m+(M>0?.013:0)-n.position.y)*D,n.rotation.z+=(C*.0045-n.rotation.z)*D;for(const U of h)U.rotation.x=-b/i.wheelRadius,U.parent&&U.parent!==e&&U.parent.position.z<0&&(U.parent.rotation.y=-R);for(const{m:U,base:G}of S)U.opacity=G*(1+T*2.45);for(const[U,G]of _)M>0&&P===0&&A>8?(U.material.opacity=1.55,G.material.opacity=2):(U.material.opacity*=Math.exp(-v*16),G.material.opacity*=Math.exp(-v*14));P=M}}}const nr="rally",b_=Yl();function S_(){return new Qe({side:un,uniforms:{grain:{value:b_},weather:{value:0},carYaw:{value:0},brake:{value:0},mist:{value:new re(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
    uniform float carYaw,brake;
    void main(){
      float x=abs(vRoad.x), s=vRoad.y;
      vec3 gravel=texture2D(grain,vRoad*vec2(.086,.067)).rgb;
      vec3 dirt=texture2D(grain,vRoad*vec2(.0096,.0025)).rgb;
      vec3 mottling=texture2D(grain,vec2(vRoad.x*.0009,s*.00063)).rgb;
      float wet=step(.5,weather)-step(1.5,weather),snow=step(1.5,weather);
      float lane=abs(x-2.05-.28*sin(.052*s)-.05*dirt.r);
      float rut=(lane-.77)*3.95;
      float tracks=exp(-rut*rut)*(1.12-dirt.r*.38);
      float shoulder=smoothstep(4.25,6.15,x+dirt.b*.32);
      // Pale crushed stone over the darker wheel tracks, then a rough, mossy verge.
      vec3 soil=mix(vec3(.19,.101,.076),vec3(.53,.314,.161),.52*dirt.r+.39*gravel.g+.22*mottling.b);
      soil*=.76+gravel.r*.43+.19*(dirt.g-.53)-tracks*.29;
      soil+=vec3(.16,.132,.087)*smoothstep(.72,.95,gravel.b)*(.34+shoulder);
      soil=mix(soil,vec3(.22,.149,.093)*(.46+dirt.g),shoulder*.72);
      vec3 moss=mix(vec3(.031,.033,.017),vec3(.16,.116,.048),mottling.g)*(.20+dirt.b*.60+gravel.g);
      float fringe=smoothstep(5.65,6.32,x+gravel.g*.21+mottling.r*.37+dirt.r*.34);
      soil=mix(soil,moss,fringe);
      float puddle=smoothstep(.61,.78,dirt.r*.34+mottling.b*.61+tracks*.17);
      float depth=length(vWorld-cameraPosition);
      vec3 sky=mix(vec3(.09,.126,.16),vec3(.45,.32,.28),smoothstep(6.,28.,depth));
      soil=mix(soil,mix(soil*.46,sky,puddle*.88),wet*(1.-fringe));
      vec3 ice=mix(vec3(.31,.35,.44),vec3(.91,.88,.86),.6*dirt.g+.31*gravel.r+.25);
      soil=mix(soil,ice,snow*(.96-.39*tracks-.25*fringe));
      // Dappled evening light. Broad shadows are tied to road coordinates.
      vec2 shadeUV=vec2(vRoad.x*.72+s,s*.02-vRoad.x);
      vec2 branch=texture2D(grain,shadeUV*vec2(.0011,.00058)).rg;
      float shade=smoothstep(.29,.8,.66*branch.r+.36*mottling.r+.18*dirt.g);
      shade*=.34+smoothstep(2.3,8.,x)*.48;
      soil*=mix(vec3(1.09,1.02,.95),vec3(.34,.38,.49),shade);
      float gantry=min(abs(s-25.-vRoad.x*.32),abs(s-1795.-vRoad.x*.32));
      soil*=1.-.31*(1.-smoothstep(.66,1.29,gantry))*(1.-fringe);
      float cs=cos(carYaw),sn=sin(carYaw);
      vec2 car=mat2(cs,sn,-sn,cs)*vWorld.xz;
      vec2 q=max(abs(car)-vec2(.64,1.42),vec2(0.));
      soil*=.067+.933*smoothstep(.06,.92,length(q*vec2(1.55,.88)));
      float tail=exp(-abs(abs(car.x)-.72)*4.2-abs(car.y-2.35)*(.92-wet*.38))*smoothstep(1.45,2.3,car.y);
      soil+=vec3(1.,.039,.009)*tail*(.044+wet*.22+brake*.24);
      soil=mix(soil,mist,1.-exp(-density*density*depth*depth));gl_FragColor=vec4(soil,1.);
#include <colorspace_fragment>
}`})}function Lh(i,t,e,n,s,r,o,a){const c=[],l=[],h=[];for(let f=e,u=0;f<=n;f+=2,u++){const g=kn(f,nr);for(const[_,m]of[[s,r],[o,a]])c.push(g.x+_*Math.cos(g.heading),g.y+m,g.z+_*Math.sin(g.heading)),l.push(_,f);if(u){const _=u*2;h.push(_-2,_-1,_,_-1,_+1,_)}}const d=new Ce;d.setAttribute("position",new oe(c,3)),d.setAttribute("uv",new oe(l,2)),d.setIndex(h),Vt(i,d,t)}function Qd(i){const t=new ma().load(i);return t.colorSpace=He,t}function w_(){const i=Tt(16777215,Qd("./cedar.webp"));return i.alphaTest=.42,i}function Ih(i){return Tt(16777215,ge(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let n=0;n<6;n++)for(let s=0;s<4;s++)(n+s)%2===0&&t.fillRect(e+n*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(i,702,86,206),t.restore()}))}function E_(){return Tt(16777215,ge(128,96,i=>{i.fillStyle="#15192a",i.fillRect(0,0,128,96),i.fillStyle="#ffbe38",i.fillRect(3,3,122,90),i.fillStyle="#15192a";for(const t of[9,62]){i.beginPath(),i.moveTo(t,9);for(const[e,n]of[[29,9],[58,48],[29,87],[0,87],[28,48]])i.lineTo(t+e,n);i.fill()}}))}function Dh(i){const t=kn(i,nr);return(e,n,s,r=0)=>(e.position.set(t.x+n*Math.cos(t.heading),t.y+s,t.z+n*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function T_(){const i=Tt(16777215,ge(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return i.alphaTest=.55,i}class A_{constructor(){N(this,"road",S_());N(this,"sky",Qd("./dusk.webp"));N(this,"trees",w_());N(this,"dust");N(this,"clock",0);N(this,"cloud",0);N(this,"grass");const t=ge(64,64,n=>{const s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64)}),e=new Ce;e.setAttribute("position",new oe(new Float32Array(162),3)),this.dust=new Fd(e,new Nd({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,n=Tt(14075042),s=Tt(13843758),r=Tt(15653827),o=this.trees,a=this.grass=Tt(9008448,ge(128,64,p=>{p.strokeStyle="#b2b478",p.lineWidth=1.65;for(let S=0;S<120;S++){const E=10+S*43%108,x=Math.abs(E-64)*.83;p.beginPath(),p.moveTo(E*.74+16,64),p.quadraticCurveTo(E,53,E+Math.sin(S*2)*13,Math.min(62,x+5+S%23*1.85)),p.stroke()}}));a.alphaTest=.34;const c=E_(),l=T_(),h=Ih("RALLY"),d=Ih("FINISH"),f=Tt(1450033),u=Tt(16759603);let g=48197;const _=()=>((g=Math.imul(g,1664525)+1013904223|0)>>>0)/4294967296,m=mr(nr).length-1;for(let p=-100;p<m+100;p+=100){const S=new Le,E=new Le;S.userData.mid=p+50,t.add(S),S.add(E),Lh(S,this.road,p,p+100,-6.5,0,6.5,0);for(const x of[-1,1]){Lh(S,e,p,p+100,x*6.5,0,x*32,2.65);const P=x*7.18;for(let b=p;b<p+100;b+=5){const A=Dh(b),w=Zs.some(R=>b>R.start&&b<R.end&&Math.sign(R.k)===-x);if(w||b<55||b>=1740||Math.abs(b-600)<26||Math.abs(b-1200)<26){A(q(E,n,0,0,0,.085,1.05,.085),P,.54);const R=kn(b,nr),C=kn(b+5,nr),T=C.x-R.x+P*(Math.cos(C.heading)-Math.cos(R.heading)),D=C.z-R.z+P*(Math.sin(C.heading)-Math.sin(R.heading)),U=Te(E,Math.abs(b/5)%2===1?s:r,0,0,0,Math.hypot(T,C.y-R.y,D)+.018,.115);U.position.set(R.x+P*Math.cos(R.heading)+T/2,(R.y+C.y)/2+.93,R.z+P*Math.sin(R.heading)+D/2),U.rotation.set(0,Math.atan2(-D,T),Math.atan2(C.y-R.y,Math.hypot(T,D)),"YXZ")}if(w&&b%20===0){A(q(E,f,0,0,0,.11,1.75,.11),x*6.93,.9);const R=A(Te(E,c,0,0,0,1.86,1.36),x*6.93,1.71,-x*.46);R.scale.x=-x,R.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(b)&&(A(q(E,f,0,0,0,.065,3.75,.065),P,1.86),A(Te(E,l,0,0,0,.88,3.52),P+x*.42,2.06,-x*.28));const v=x===1?b<59||Math.sin(.012*b+1.8)>.55:Math.sin(.017*b-2.9)>.68,y=(R,C,T,D)=>{const G=A(Te(E,o,0,0,0,C*[.51,.64,.69][T],C),x*R,C*.45+.085*(R-6.5),D).geometry.getAttribute("uv");for(let k=0;k<G.count;k++)G.setX(k,(T+.012+G.getX(k)*.976)/3)};if(!v||_()<.19){const R=_()<.25?2:_()<.55?1:0,C=(R===2?6.4:9)+_()*6.6,T=10.2+_()*4;y(T,C,R,-x*(.22+_()*.57)),y(16+_()*7,11+_()*10,_()<.54?0:1,-x*.5)}_()<.86&&y(9+_()*6,1.7+_()*3.4,_()<.32?2:1,-x*.64),v&&y(21+_()*7,2.6+_()*3.8,_()<.22?2:1,-x*.6);for(let R=0;R<3;R++){const C=A(Te(E,a,0,0,0,1.2+_()*1.3,.28+_()*.65),x*(6.95+_()*1.9),.136,-x*_()*1.7);C.translateX(_()-.5),C.translateZ(_()*1.28)}}}for(const x of[30,1800]){if(x<p||x>=p+100)continue;const P=Dh(x);for(const b of[-1,1]){P(q(E,f,0,0,0,.54,5.1,.65),b*6.7,2.5),P(q(E,u,0,0,0,.65,1.4,.76),b*6.7,.72);for(const A of[1.7,2.1])P(q(E,u,0,0,0,.55,.16,.67),b*6.7,A)}P(q(E,f,0,0,0,14.06,1.73,.49),0,4.99),P(Te(E,x===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}Ai(E)}}update(t,e){this.clock+=Math.min(e,.1);const n=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const s=n.speed>4?Math.max(Math.min(.12,n.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+n.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:bd.damp(this.cloud,s,s>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const r=this.dust.material;r.color.setHex(t.weather===2?14411492:t.weather===1?10781803:14921340),r.opacity=this.cloud*(t.weather===1?.28:.52);const o=this.dust.geometry.getAttribute("position");for(let a=0;a<o.count;a++){const c=(this.clock*(1.26+Math.min(n.speed,40)*.041)+a*.371)%1,l=a%2?1:-1,h=c*1.72;o.setXYZ(a,l*(.78+h*(.3+a*17%11/11))-t.driftAngle*(1.48+c*4.1),.1+c*(.48+a%7*.13),1.36+c*3.32)}o.needsUpdate=!0}}const R_=new B(0,1,0),_l=6586275;function C_(){return new Qe({side:un,uniforms:{loop:{value:0},len:{value:Si},grain:{value:Yl()},weather:{value:0},brakes:{value:0},mist:{value:new re(_l)},density:{value:.009}},vertexShader:`
      varying vec2 road;
      varying vec3 world;
      void main(){
        road=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float weather,brakes,density,loop,len;
      uniform vec3 mist;
      varying vec2 road;
      varying vec3 world;
      float mark(float d,float width){return 1.-smoothstep(width,width+fwidth(d)+.005,abs(d));}
      void main(){
        float x=abs(road.x),s=road.y,d=length(world-cameraPosition);
        float wet=step(.5,weather)-step(1.5,weather),snow=step(1.5,weather);
        vec3 a=texture2D(grain,road*.078).rgb;
        vec3 b=texture2D(grain,road*vec2(.009,.003)).rgb;
        float r=texture2D(grain,road*vec2(.25,.019)).x;
        float rut=smoothstep(.14,.59,abs(abs(x-2.35)-.82));
        vec3 c=mix(vec3(.031,.042,.069),vec3(.049,.072,.115),rut);
        c*=.33+.7*a.g+.28*b.x+.28*r;
        c*=1.-.32*wet;
        c=mix(c,vec3(.4,.51,.68),snow*smoothstep(.3,1.26,.24+b.x*.42+rut*.57+a.g*.17));
        c*=1.-.33*mark(mod(s+6.,12.)-6.,.012);
        vec3 paint=vec3(.68,.77,.88);
        c=mix(c,paint,mark(x-4.57,.068));
        if(loop>.5){
          if(x>4.66)c=mix(vec3(.62,.024,.042),vec3(.9,.9,.93),step(.5,fract(s*.28)))*(.64+a.g*.42);
          if((s<90.||s>len-90.)&&x<3.45&&x>1.25&&(mod(s+(road.x<0.?6.:0.),12.)<.11||abs(x-3.39)<.05&&mod(s+(road.x<0.?6.:0.),12.)<3.))c=paint;
        }else c=mix(c,vec3(.95,.35,.042),mark(x-.106,.041));
        float edge=step(4.88,x)*(1.-loop);
        c=mix(c,vec3(.075,.09,.135)*(.58+a.r),edge);
        c=mix(c,vec3(.03,.04,.055),mark(x-4.89,.019));
        float nearLine=min(abs(s),abs(s-len));
        if(nearLine<.55 && x<4.85) c=mix(vec3(.02),paint,mod(floor(road.x*2.)+floor(s*2.),2.));
        if(nearLine>4. && nearLine<15. && x<4.58 && x>4.08)c=mix(c,paint,step(.48,fract(s/2.)));
        float lamp=abs(mod(s+8.,32.)-16.);
        float side=mod(floor((s+8.)/32.),2.)*2.-1.;
        float l=road.x-side*3.65;
        float pool=exp(-.026*l*l-.013*lamp*lamp);
        c+=pool*vec3(.129,.068,.021)*(.51+a.r);
        float spec=exp(-.17*l*l-.007*lamp*lamp)*(.024+wet*.23);
        c+=spec*vec3(1.,.67,.28)*(.34+a.r+r);
        float z=-world.z,w=abs(world.x);
        float beam=(1.-smoothstep(.37,1.,abs(w-.79)/max(.1,.6+.32*z)))*smoothstep(1.6,3.8,z)*(1.-smoothstep(6.,43.,z));
        c+=beam*(vec3(.12,.151,.208)+c*.39)*(.59+a.g);
        float tail=exp(-abs(w-.77)*4.7-abs(z+2.32)*(.67-wet*.32))*smoothstep(1.4,2.3,-z);
        c+=vec3(.52,.009,.006)*tail*(.56+brakes*1.3)*(.41+r+.2*a.g);
        float shadow=length(vec2(world.x*.85,world.z*.404));
        c*=.079+.921*smoothstep(.72,1.34,shadow);
        c=mix(c,mist,1.-exp(-density*density*d*d));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})}function In(i,t,e,n,s,r,o,a){const c=[],l=[],h=[];for(let f=e;f<=n;f+=2){const u=kn(f,i.userData.dir);for(const[_,m]of[[s,r],[o,a]])c.push(u.x+_*Math.cos(u.heading),u.y+m,u.z+_*Math.sin(u.heading)),l.push(_,f);const g=f-e;g&&h.push(g-2,g-1,g,g-1,g+1,g)}const d=new Ce;d.setAttribute("position",new oe(c,3)),d.setAttribute("uv",new oe(l,2)),d.setIndex(h),Vt(i,d,t)}function P_(){const i=ge(256,512,e=>{let n=17;const s=()=>(n=Math.imul(48271,n)>>>0)/4294967296;e.fillStyle="#0b111e",e.fillRect(125,39,6,473);for(let r=406;r>10;r-=6+s()*10)for(const o of[-1,1]){const a=(4+Math.pow(r/415,.78)*100)*(.55+.58*s()),c=a*(.15+s()*.33),l=["#091421","#0d1b2a","#192a38","#24364a","#112037"][Math.floor(s()*5)];e.strokeStyle=l,e.lineWidth=3,e.beginPath();for(let h=0;h<23;h++){const d=h/23,f=128+o*d*a,u=r+c*d+(s()-.5)*9;e.moveTo(f,u),e.lineTo(f+o*(2+s()*15),u-4+s()*24),e.lineTo(f+o*2,u+14*s())}e.stroke(),e.strokeStyle="#6b82a060",e.lineWidth=1,e.beginPath();for(let h=0;h<16;h++){const d=s(),f=128+o*d*a,u=r+c*d+(s()-.5)*7;e.moveTo(f,u),e.lineTo(f+o*s()*12,u+s()*6)}e.stroke()}}),t=Tt(16777215,i);return t.alphaTest=.45,t}function L_(){return Tt(16777215,ge(256,192,i=>{i.fillStyle="#fff4d5",i.fillRect(0,0,256,192),i.fillStyle="#ed3819";for(const t of[-22,99]){i.beginPath();for(const[e,n]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])i.lineTo(e+t,n);i.fill()}}))}function I_(){const i=ge(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=-1;n<=8;n++){const s=n*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(n+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return i.wrapS=i.wrapT=si,i.repeat.set(1/6,1/6),Tt(12832478,i)}function D_(i,t,e,n){const s=n!=="up",r=mr(n).length-1,o=Tt(1520950),a=Tt(1581876),c=ge(128,128,b=>{b.strokeStyle="#3e4859",b.lineWidth=1.4,b.beginPath();for(let A=-128;A<=256;A+=12)b.moveTo(A,0),b.lineTo(A+128,128),b.moveTo(A,0),b.lineTo(A-128,128);b.stroke()});c.wrapS=c.wrapT=si,c.repeat.set(.51,.51);const l=Tt(10270422,c);l.transparent=!0,l.depthWrite=!1,l.opacity=.55,l.forceSinglePass=!0;const h=Tt(16777215,ge(1024,128,b=>{b.fillStyle="#172341",b.fillRect(0,0,1024,128),b.fillStyle="#25ffdb",b.fillRect(0,113,1024,15),b.font="italic 900 73px Arial",b.textAlign="center",b.fillText("NIGHT RUN    //    RACING",512,83,940)})),d=Tt(16777215,ge(512,256,b=>{b.fillStyle="#13192b",b.fillRect(0,0,512,256);for(let M=0;M<32;M++)for(let v=0;v<14;v++)b.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(M*v+v+M*5)%7],b.fillRect(M*16,18*v,14,15);let A=145;const w=()=>(A=Math.imul(48271,A)>>>0)/4294967296;for(let M=0;M<16;M++)for(let v=0;v<43;v++){const y=v*12+2*w(),R=M*16+Math.floor(5*w());w()<.18||(b.fillStyle="#161a2b",b.fillRect(y,R,11,13),b.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(w()*6)],b.fillRect(y+1,R+3,8,8),b.fillStyle="#211727",b.fillRect(y+3,R-1,5,5))}b.fillStyle="#211f2d",b.fillRect(241,0,28,256),b.fillStyle="#9b8f90";for(let M=0;M<20;M++)b.fillRect(241,M*13,28,2);b.fillStyle="#fffdef",b.fillRect(0,0,512,6)})),f=Tt(1845045),u=Tt(8885161),g=Tt(5398647),_=Tt(14282491),m=Tt(16764517),p=L_(),S=I_(),E=Tt(16777215,ge(1024,128,b=>{b.fillStyle="#121b2c",b.fillRect(0,0,1024,128),b.fillStyle="#33fbe6",b.fillRect(0,119,1024,9),b.font="italic 900 63px Arial",b.textAlign="center",b.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let A=0;A<8;A++)for(let w=0;w<4;w++)(A+w)%2===0&&(b.fillStyle="#e6efff",b.fillRect(A*30,30*w,30,30),b.fillRect(784+A*30,30*w,30,30))}));let x=433;const P=()=>(x=Math.imul(48271,x)>>>0)/4294967296;for(let b=s?0:-100;b<(s?r:r+100);b+=100){const A=new Le,w=new Le,M=s?Math.min(r,b+100):b+100;A.userData.dir=n,A.userData.mid=b+50,i.add(A),A.add(w),In(A,t,b,M,-5.4,0,5.4,0);const v=!s&&b>=100&&b<1400?Math.sign(kn(b+48,"up").k):0;for(const y of[-1,1]){const R=y*5.24;if(In(A,s?o:f,b,M,y*5.3,-.02,y*27,s?-.24:-5.4),s){const C=A.children.length;In(A,l,b,M,y*6.24,.2,y*6.38,2.7);const D=A.children[C].geometry.attributes.uv;for(let U=0;U<D.count;U++)D.setXY(U,D.getY(U),U%2*2.5);In(A,g,b,M,y*6.38,2.68,y*6.38,2.74),In(A,g,b,M,y*6.3,1.25,y*6.3,1.31)}else In(A,a,b,M,y*27,-5.4,y*27,-73),y===v&&In(A,f,b,M,y*7.4,4.53,y*23,-2.4);if(In(A,u,b,M,R,s?0:.4,R,s?.94:.68),In(A,g,b,M,R-y*.016,.445,R-y*.016,.519),In(A,_,b,M,R-y*.018,.659,R-y*.018,.686),y===v){const C=A.children.length;In(A,S,b,M,y*5.82,0,y*7.4,4.54);const D=A.children[C].geometry.attributes.uv;for(let U=0;U<D.count;U++)D.setXY(U,D.getY(U),U%2*4.54)}}for(let y=b;y<M;y+=2){const R=kn(y,n),C=(T,D,U,G=0)=>(T.position.set(R.x+D*Math.cos(R.heading),R.y+U,R.z+D*Math.sin(R.heading)),T.rotation.y=-R.heading+G,T);for(const T of[-1,1]){if(s&&y%6===0&&(C(q(w,g,0,0,0,.072,2.81,.072),T*6.31,1.41),y%30===0&&C(q(w,_,0,0,0,.15,.11,.14),T*6.31,2.82)),s&&y%10===0&&Math.abs(R.k)<.006&&(C(Te(w,h,0,0,0,9.94,.91),T*5.16,.49,Math.PI*.5).scale.x=-T),s&&y%20===0&&(y<132||y>r-100||Math.abs(R.k)>.006&&R.k*T<0&&y%120<80)){const D=C(Te(w,d,0,0,0,19.96,9),T*14,3.52,Math.PI*.5);D.rotation.order="YXZ",D.rotation.x=T*.81,C(q(w,g,0,0,0,6.2,.32,20),T*15,9.6),C(q(w,_,0,0,0,.29,.15,19.72),T*12.04,9.41),C(q(w,f,0,0,0,.29,9.6,.29),T*16,4.8)}if(y%4===0&&(C(q(w,g,0,0,0,.12,.84,.13),T*5.33,.4),y%8===0&&C(q(w,m,0,0,0,.106,.12,.088),T*5.3,.87)),Math.abs(R.k)>.006&&T*R.k<0&&y%12===0&&(C(q(w,g,0,0,0,.078,1,.08),T*5.31,1.04),C(Te(w,p,0,0,0,1.19,.88),T*5.29,1.63,-T*.59).scale.x=-T),!s&&(T===v||T*R.k>.001||y%6===0)&&(y>70&&y<1430||T===1)){const D=7+P()*12,U=8+P()*13,G=T===v?.3*(U-6):-4.5;C(Te(w,e,0,0,0,D*.55,D),T*U,G+D*.5,T*(P()*.63+.23)),C(Te(w,e,0,0,0,D*.49,D*.97),T*U,G+D*.485,-T*.86)}!s&&(y===0||y===Si)&&C(q(w,f,0,0,0,.28,5.64,.32),T*5.06,2.82)}if(y===(s?20:0)||!s&&y===Si){if(s)for(const T of[-1,1])C(q(w,g,0,0,0,.26,5.64,.32),T*5.29,2.82);C(q(w,f,0,0,0,10.8,1.27,.32),0,5.55);for(const T of[-1,1])C(Te(w,E,0,0,0,10.32,1.22),0,5.55,T>0?0:Math.PI).translateZ(.17)}if((y-8)%32===0){const T=(y-8)%64===0?-1:1;C(q(w,g,0,0,0,.113,7.8,.113),T*5.51,3.9),C(q(w,g,0,0,0,2.25,.092,.12),T*4.42,7.82),C(q(w,m,0,0,0,1.26,.11,.34),T*3.44,7.73);const D=R.x+T*3.44*Math.cos(R.heading),U=R.z+T*3.44*Math.sin(R.heading);Be(A,16758352,D,R.y+7.63,U,5.72,4.19,.65),Be(A,16773081,D,R.y+7.65,U,2.33,.38,1)}}Ai(w)}}class U_{constructor(){N(this,"scene",new Bl);N(this,"tracks",new Map);N(this,"track",new Le);N(this,"camera",new qe(52,1,.09,260));N(this,"road",C_());N(this,"trees",P_());N(this,"drops",Yd());N(this,"fog",new ur(_l,.009));N(this,"rally");N(this,"city",new ma().load(he.venues[1].image));N(this,"sky",new ma().load(he.venues[3].image));this.city.colorSpace=this.sky.colorSpace=He,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,n,s){const r=n.direction==="rally";r&&!this.rally&&(this.rally=new A_,this.scene.add(this.rally.dust));const o=r||n.loop?n.direction:"up";this.tracks.get(o)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(o)??new Le,this.tracks.has(o)||(r?this.rally.build(this.track):D_(this.track,this.road,this.trees,o),this.tracks.set(o,this.track)),this.scene.add(this.track));const{root:a}=e,c=n.car,l=n.at,h=l.heading;a.parent!==this.scene&&this.scene.add(a);const d=this.camera,f=l.x+n.offset*Math.cos(h),u=l.z+n.offset*Math.sin(h),g=kn(n.progress+8,n.direction),_=n.driftAngle,m=r?h+n.headingError*.68+g.k*2.1+_*.16:h+n.headingError*.57+g.k*3.3;this.track.rotation.y=m,this.track.position.set(-f,-l.y,-u).applyAxisAngle(R_,m);for(const b of this.track.children){const A=Math.abs(b.userData.mid-n.position);b.visible=A<(r?190:292)||n.loop&&n.lapLength-A<292}a.position.set(0,.012,0),a.rotation.set(Math.atan(l.grade),m-h-n.headingError-_,0,"YXZ"),e.fitTires(c.spec.tireGeometry?.widthMm),e.tick(c.distance,c.speed,c.accel,c.shifting,s,!1,n.wheelAngle,n.lateral,n.brake),d.aspect=innerWidth/innerHeight,d.fov=51+Math.min(7,c.speed*.156)+Math.max(0,1-d.aspect)*26;const p=(r?6.56:6.32)+Math.max(0,1-d.aspect)*3.8;d.position.set(0,(r?2.18:2.36)-l.grade*p,p),d.lookAt(0,(r?1.14:.91)-Math.min(1,Math.max(0,(d.aspect-.62)*1.8))*1.74+g.grade*8,-8),d.updateProjectionMatrix();const S=n.weather,E=r?this.rally.sky:n.loop?this.city:this.sky;if(this.scene.background=E,r?(E.repeat.set(Math.min(.93,.356*d.aspect),1.05),E.offset.set((1-E.repeat.x)*(.74+.25*Math.sin(m)),1-E.repeat.y-.23)):(E.repeat.set(Math.min(.89,.44*d.aspect),n.loop?1.79:1.08),E.offset.set((1-E.repeat.x)*(.5+.47*Math.sin(m)),1-E.repeat.y-(n.loop?.12:.11))),this.scene.backgroundIntensity=r?[1,.76,.88][S]:[1,.53,.9][S],this.fog.density=[.009,.012,.015][S],this.fog.color.setHex(r?[11240832,8814214,10790058][S]:[_l,5531274,10202060][S]),this.rally&&(this.rally.dust.visible=!1,r)){this.rally.update(n,s);const b=this.rally.road.uniforms;b.mist.value.copy(this.fog.color),b.density.value=this.fog.density,b.weather.value=S,b.carYaw.value=a.rotation.y,b.brake.value=n.brake}this.trees.color.setHex(S===2?12114431:16777215);const x=this.road.uniforms,P=this.drops.material.uniforms;x.mist.value.copy(this.fog.color),x.density.value=this.fog.density,x.loop.value=+n.loop,x.len.value=n.lapLength,x.weather.value=S,x.brakes.value=n.brake,this.drops.visible=S!==0,P.snow.value=S===2,P.time.value+=s,P.size.value=t.getPixelRatio(),P.travel.value=c.distance,P.speed.value=c.speed/50,t.render(this.scene,d)}}class N_{constructor(t,e){N(this,"renderer");N(this,"lookup");N(this,"scene",new Bl);N(this,"camera",new qe(32,1,.08,90));N(this,"mirror",new qe);N(this,"buffer",new qn(768,432));N(this,"ground");N(this,"model");N(this,"thumbnails",new Map(Object.entries(td)));N(this,"thumbs",new qn(448,218));N(this,"wall",ge(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[n,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=He,this.scene.background=this.wall,this.ground=new $e(new Xi(130,130),new Qe({uniforms:{image:{value:this.buffer.texture},transform:{value:new Se},tint:{value:new re},garage:{value:Kl},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${Kd}
       uniform vec3 tint;
       uniform float axle,halfWidth;
       float line(float p,float thickness){
          return 1.-smoothstep(thickness,thickness+max(.003,fwidth(p)),abs(p));
       }
       float tile(float v){return abs(fract(v+.5)-.5);}
       void main(){
         vec4 p=transform*vec4(wp,1.);
         vec2 uv=p.xy/p.w*.5+.5;
         vec2 q=wp.xz;
         float r=length(q);
         vec2 eye=normalize(cameraPosition.xz);
         float side=dot(q,vec2(eye.y,-eye.x));
         float depth=-dot(q,eye);
         float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
         vec3 cool=vec3(.47,.754,1.);
         float ahead=length(cameraPosition.xz)+depth;
         float X=side/max(.22,ahead);
         float slope=cameraPosition.y/max(.22,ahead);
         vec2 photo=vec2(.533+atan(X)*.18815494,.50+atan((.159-slope)/sqrt(1.+X*X))*.31831);
         vec3 plate=radiance(photo,.58);
         vec3 wall=plate/(1.+plate*.632);
         wall*=vec3(.233,.321,.428);
         wall+=vec3(.001,.003,.009);
         wall*=.984+.032*grain;
         wall=mix(wall,vec3(.004,.009,.021),smoothstep(.087,.15,.159-slope));
         vec2 body=abs(q)-vec2(halfWidth-.043,1.891);
         float shadow=smoothstep(.09,.603,length(max(body,0.)));
         float contact=length((abs(q)-vec2(halfWidth,axle))*vec2(1.,1.07));
         shadow*=smoothstep(.136,.375,contact);
         float falloff=exp(-.13*r*r);
         vec3 tex=radiance(vec2(.541+atan(X)*.159155,.5-atan(slope*1.45/sqrt(1.+X*X))*.31831),.32);
         vec3 floorCol=(vec3(.014,.023,.04)+vec3(.085,.101,.128)*falloff)*(.57+.73*clamp(tex.g*10.,.0,1.24));
         floorCol+=cool*.013*exp(-abs(depth-3.)*.58);
         floorCol*=.88+.21*grain;
         float a=abs(side);
         float stripe=line(a-2.496,.032);
         floorCol+=vec3(.056,.07,.084)*stripe*(.71+.54*grain);
         vec3 reflection=texture2D(image,uv+vec2(0.,(grain-.5)*.011)).rgb;
         floorCol+=reflection*(.102*falloff+.054);
         floorCol*=.016+.984*shadow;
         floorCol+=tint*.004*falloff;
         floorCol+=vec3(.085,.005,.001)*exp(-2.*length((q-vec2(.0,2.43))*vec2(1.,1.84)));
         floorCol+=cool*.079*exp(-1.32*length((q-vec2(0.,-2.79))*vec2(1.6,1.11)));
         gl_FragColor=vec4(mix(floorCol,wall,smoothstep(2.62,6.18,depth)),1.);
         #include <colorspace_fragment>
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e){const n=this.lookup(t);this.model&&n!==this.model&&this.scene.remove(this.model.root),this.model=n,n.root.position.set(0,0,0),n.root.rotation.set(0,0,0),n.fitTires(e),n.tick(0,0,0,0,1,!0),this.scene.add(n.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const n=this.camera;n.clearViewOffset();const{width:s,height:r}=this.thumbs;n.aspect=s/r,n.fov=25,n.position.set(-5.98,2.13,3.8),n.lookAt(0,.618,0),n.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const o=new Uint8Array(s*r*4),a=this.renderer,c=a.getClearColor(new re).clone(),l=a.getClearAlpha();a.setClearColor(0,0),a.setRenderTarget(this.thumbs),a.render(this.scene,n),a.readRenderTargetPixels(this.thumbs,0,0,s,r,o),a.setRenderTarget(null),a.setClearColor(c,l);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),f=d.createImageData(s,r),u=s*4;for(let _=0;_<r;_++)f.data.set(o.subarray(_*u,(_+1)*u),(r-_-1)*u);d.putImageData(f,0,0);const g=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,g),this.scene.background=this.wall,this.ground.visible=!0,g}draw(t,e,n){this.use(t.id,t.tireGeometry?.widthMm);const s=window.innerWidth,r=window.innerHeight,o=s/r,a=o<1.1,c=this.renderer,l=this.camera,h=Math.min(a?.707:1.33,o*(a?1.135:.832));l.fov=2*Math.atan(.5/(h*1.17))*180/Math.PI;const d=a?.5:.643,f=a?.325:.4,u=8.38+Math.max(0,n-2.225)*.46;l.position.set(-Math.sin(e)*u,n,Math.cos(e)*u),l.lookAt(0,.671,0),l.setViewOffset(s,r,(.5-d)*s,(.5-f)*r,s,r),l.updateProjectionMatrix();const g=this.mirror;g.copy(l),g.position.y*=-1,g.lookAt(0,-.671,0),g.setViewOffset(s,r,(.5-d)*s,(f-.5)*r,s,r),g.updateProjectionMatrix(),g.updateMatrixWorld();const _=this.ground.material.uniforms,m=this.model.root.children.find(p=>p instanceof Le&&p.position.z>0);_.axle.value=(m?.position.z??1.3)*this.model.root.scale.z,_.halfWidth.value=Math.abs(m?.position.x??.836)*this.model.root.scale.x,_.tint.value.set(t.color),_.transform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),this.ground.visible=!1,c.setRenderTarget(this.buffer),c.render(this.scene,g),c.setRenderTarget(null),this.ground.visible=!0,c.render(this.scene,l)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function F_(){const i=ge(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((n,s)=>e.addColorStop(s/6,n)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let n=0;n<4;n++){const s=n*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let n=16;n<1024;n+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(n,59,72,16),t.fillStyle="#ffefac",t.fillRect(n+5,64,62,5)});return i.wrapS=si,i.repeat.x=60,Tt(16777215,i)}function k_(){const i=ge(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let n=-128;n<646;n+=12)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.moveTo(n,0),e.lineTo(n-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});i.wrapS=si,i.repeat.x=90;const t=Tt(16777215,i);return t.transparent=!0,t.depthWrite=!1,t}function vs(i,t,e){return Tt(16777215,ge(1024,160,n=>{n.fillStyle=e,n.fillRect(0,0,1024,160),n.fillStyle=t,n.fillRect(0,0,1024,7),n.fillRect(0,153,1024,7),n.textAlign="center",n.font="italic 900 102px Arial, sans-serif",n.shadowColor=t,n.shadowBlur=17,n.fillText(i,512,118,905),n.shadowBlur=0;for(let s=0;s<3;s++){n.beginPath();let r=24+s*18;n.moveTo(r,133),n.lineTo(r+31,29),n.lineTo(r+42,29),n.lineTo(r+11,133),n.fill()}}))}function O_(i){const t=new Le;i.add(t);const e=Tt(2175313),n=Tt(7835049),s=F_(),r=k_(),o=Tt(15137535),a=Tt(16723535),c=[vs("夜  走  會","#f4fcff","#2b30aa"),vs("AXION    TIRES","#fafcff","#c51a34"),vs("K  A  I  T  O","#56fff2","#061938"),vs("流  星  工  業","#fff3d3","#b5284f")],l=[100,200,300].map(g=>vs(g+" M","#edffff","#086165")),h=[];for(const g of[-1,1]){const _=5.34*g;Te(t,s,_,.495,-270,600,1.01).rotation.y=-g*Math.PI*.5,Te(t,r,_+.05*g,1.528,-270,600,1.11).rotation.y=-g*Math.PI*.5;for(const m of[1,1.95])q(t,e,_,m,-270,.135,.065,600);for(let m=0;m<24;m++){const p=-15-m*24;if(q(t,e,_,.8+2.8,p,.123,7.2,.142),q(t,n,_-.068*g,3.6,p,.035,7.2,.08),q(t,e,_-.85*g,7.315,p,1.86,.096,.136).rotation.z=-g*.19,q(t,n,_-1.91*g,7.48,p,.934,.14,.262),q(t,o,_-1.91*g,7.394,p,.881,.051,.254),h.push(new B(_-1.91*g,7.25,p+.08)),m%3!==1&&(Te(t,c[(m+(g>0?1:0))%4],_-.09*g,1.496,p+6,6.34,.93).rotation.y=-g*Math.PI*.5),m%4===1)for(let S=0;S<4;S++)q(t,a,_-.081*g,1.12,p+2.1+S*1.55,.052,.15,.48)}l.forEach((m,p)=>{Te(t,m,_-.5*g,2.24,-100*(p+1),2.15,.528),q(t,e,_,1.665,-100*(p+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){q(t,e,6.46*g,8,m,1.08,16,1.7),q(t,n,6.46*g,8,m+.88,.675,16,.05),q(t,a,6.46*g,16.12,m,.207,.175,.207),q(t,o,6.46*g,8,m+.926,.088,16,.073);for(const p of[-1,1])for(let S=1;S<6;S++){const E=5.8*S,x=12.85-S*.616;q(t,n,6.47*g,x/2+2,m+E*p/2,.07,Math.hypot(x,E),.07).rotation.x=-p*Math.atan2(E,x)}}}for(const g of[-84,-226,-368])q(t,e,0,13.67,g,13,.667,1.12),q(t,n,0,13.51,g+.56,13,.263,.05);for(const g of[-1,1])q(t,e,g*5.1,3,-402,.35,6,.48);Te(t,vs("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),Ai(t);const d=ge(128,128,g=>{const _=g.createRadialGradient(64,64,0,64,64,64);for(const[m,p]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])_.addColorStop(m,p);g.fillStyle=_,g.fillRect(0,0,128,128)}),f=Tt(16777215,d);f.transparent=!0,f.blending=ha,f.depthWrite=!1,f.forceSinglePass=!0;const u=new Le;i.add(u);for(const g of h)Te(u,f,g.x,g.y,g.z,5.15,4.6),Te(u,f,g.x,g.y,g.z,8.715,.525);Ai(u)}function B_(i){const t=new Qe({uniforms:{noiseTex:{value:Yl()},reflectionMap:{value:i},surface:{value:0},mist:{value:new re},mirror:{value:new Se},cars:{value:new Re}},vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D reflectionMap,noiseTex;
      uniform mat4 mirror;
      uniform vec4 cars;
      uniform float surface;uniform vec3 mist;

      varying vec3 world;
      float band(float d,float extent,float fade){return 1.-smoothstep(extent,extent+fade,abs(d));}
      float contact(vec2 p){
        vec2 at=abs(p);
        float footprint=band(p.x,.768,.42)*band(p.y,1.783,.925);
        float tyre=1.-smoothstep(.104,.324,length((at-vec2(.767,1.332))*vec2(.92,.77)));
        return max(footprint,tyre);
      }
      vec3 tail(vec2 p){
        float d=length(vec2((abs(p.x)-.604)*3.8,(p.y-3.18)*.6));
        return vec3(.83,.007,.015)*smoothstep(2.05,2.55,p.y)*exp(-d*1.89);
      }
      void main(){
        vec2 pt=world.xz;
        vec2 car=pt-cars.xy,other=pt-cars.zw;
        float dist=length(cameraPosition-world);
        vec2 grain=texture2D(noiseTex,pt*vec2(.11,.135)).rg;
        vec2 rough=texture2D(noiseTex,pt*vec2(.009,.021)).gb;
        float spots=texture2D(noiseTex,pt*.0016).b;
        float spark=clamp((grain.r-.42)*1.6,0.,1.);
        float wet=clamp(.3+rough.y*.19+.58*spots,0.,1.);
        vec4 clip=mirror*vec4(world,1.);
        vec2 uv=clip.xy/clip.w*.5+.5;
        vec2 offset=(grain-.5)*vec2(.008,.067)+(rough-.5)*vec2(.011,.054);
        offset*=clamp(10./dist,.16,1.);
        vec3 refl=texture2D(reflectionMap,uv+offset).rgb;
        float lights=pow(.5+.5*cos((pt.y+15.)*.261799),3.);
        float side=pow(abs(pt.x)*.19,2.);
        float lines=band(abs(pt.x)-4.79,.071,.02);
        float dash=band(pt.x,.056,.02)*step(4.,mod(pt.y+5.3,7.9));
        float stripes=max(lines,dash);
        float start=band(pt.y+2.1,.105,.015);
        float finish=band(pt.y+402.1,.415,.015)*mod(floor(pt.x*2.4)+floor((pt.y+402.1)*2.4),2.);
        float tracks=band(abs(abs(pt.x)-1.64)-.847,.136,.163);
        float lamps=exp(-abs(pt.x)*.086)*lights;
        vec3 color=vec3(.012,.019,.036)*(.28+.82*grain.r+.34*rough.x+spark*.55+lamps*.81-tracks*.34);
        color+=vec3(.019,.029,.052)*(side+.65*spots)*spark;
        color+=vec3(.41,.54,.72)*max(max(stripes,start),finish)*(.52+grain.g*.7);
        color+=vec3(.28,.115,.02)*band(abs(pt.x)-5.047,.045,.01);
        if(surface>1.5){
          float dust=clamp(.27+.33*rough.x+.19*grain.g+.22*side-.48*tracks,.15,1.);
          color=mix(color,vec3(.39,.505,.71)*(.60+.42*grain.g+.24*rough.x),dust);
          wet*=.35;
        }else if(surface>.5){
          color*=.65;
          wet=1.12;
        }else wet*=.68;
        color+=wet*refl*(.22+spark*.58+side*.69);
        color*=1.-.955*max(contact(car),contact(other));
        color+=(tail(car)+tail(other))*(.19+grain.g*.74);
        color+=vec3(.048,.084,.135)*(band(car.x,1.13,1.7)*band(car.y+4.,1.,5.)+band(other.x,1.13,1.7)*band(other.y+4.,1.,5.));
        gl_FragColor=vec4(mix(color,mist,smoothstep(31.,157.-surface*28.,dist)),1.);
        #include <colorspace_fragment>
      }`}),e=new $e(new Xi(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const Mo=(i,t,e)=>Math.min(e,Math.max(t,i)),Fi=-1.64,Uh=matchMedia("(prefers-reduced-motion: reduce)").matches;class z_{constructor(t,e){N(this,"mountain");N(this,"renderer");N(this,"scene",new Bl);N(this,"studio");N(this,"camera",new qe(47,1,.14,240));N(this,"rear",new qe);N(this,"sky",new ze);N(this,"drops",Yd());N(this,"venue",-1);N(this,"rivalId",_s.id);N(this,"player",Yr(zn,this.sky));N(this,"rival",Yr(_s,this.sky));N(this,"models",new Map([[zn.id,this.player]]));N(this,"buffer",new qn(512,256,{depthBuffer:!0}));N(this,"road",B_(this.buffer.texture));N(this,"particles",new Le);N(this,"smoke",[]);N(this,"shake",0);N(this,"follow",0);N(this,"fov",0);N(this,"width",0);N(this,"height",0);N(this,"scale",1);N(this,"frame",0);N(this,"fpsTime",0);N(this,"fpsCount",0);N(this,"normalFrames",0);N(this,"quality","auto");N(this,"resized",!0);N(this,"elapsed",0);N(this,"lastPos",0);N(this,"mirrorFrame",-1);N(this,"aim",0);this.renderer=new Qv({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new N_(this.renderer,s=>this.model(s)),this.scene.fog=new ur(4221347,.0082),this.sky.colorSpace=He,this.sky.wrapT=this.sky.wrapS=yi,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),O_(this.scene);const n=ge(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new pa(new zl({map:n,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??Yr(fn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[n,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(n);break}}return e}preview(t,e,n){this.resized&&this.resize(),this.studio.draw(t,e,n)}conditions(t){const{venue:e,weather:n}=t.conditions;this.venue!==e&&(this.venue=e,new Hd().load(he.venues[e].image,o=>{this.venue===e&&(this.sky.image=o,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=Yr(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=n===2?"#929ebd":he.venues[e].fog;this.scene.fog=new ur(s,.0082+n*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=n,this.drops.visible=n!==0,this.drops.material.uniforms.snow.value=n===2,this.scene.backgroundIntensity=[1,.69,.85][n],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,n=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const s=Mo(Math.round(t*n*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((n,s)=>{const r=(s/7+this.elapsed*1.54)%1,o=s<7?t.player:t.rival;n.material.opacity=(1-r)*o.slip*.73,n.visible=n.material.opacity>.009,n.visible&&(n.position.set((s<7?Fi:-Fi)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(o.spec.drive==="FF"||o.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-o.distance+r*1.85),n.material.rotation+=e*(.55+s*.37),n.scale.setScalar(.7+r*1.67))})}renderPass(t,e,n){this.prepare(e,n),this.mountain??(this.mountain=new U_),this.mountain.draw(this.renderer,this.player,t,e)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=Mo(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const n=this.resized;return n&&this.resize(),n}render(t,e,n){const s=t.player,r=t.rival,o=this.prepare(e,n);this.elapsed+=e;const a=this.width/this.height<1.02,c=1-Math.exp(-e*4.25),l=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*c*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,c*3),this.fov+=((Uh?0:l*.095+Math.max(0,s.accel)*.006)-this.fov)*c,this.aim+=(Mo((r.distance-s.distance)/8,-1,1)-this.aim)*c;const h=this.follow,d=this.camera,f=d.aspect,u=Math.min(1.16,f*(a?.688:.655))*(1-this.fov);d.fov=2*Math.atan(.5/u)*180/Math.PI;const _=(a?.27:.342)*(1-h)+.012*h,m=a?.31:.374,p=1.586+.238*h+(Uh?0:this.shake),S=u/f,E=a?4.85:4.4;d.position.set(Fi-(a?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,p,-s.distance+2.2+E+h*.77),d.rotation.set(0,-_,0);const x=a?.38:.353,P=m+S*.044+(a?.157:.105)*h;d.setViewOffset(this.width,this.height,(.5-P)*this.width,(.5-x)*this.height,this.width,this.height),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*f/1.5+.1),1/(x+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Fi,0,-s.distance),this.rival.root.position.set(-Fi,0,-r.distance),this.player.fitTires(s.spec.tireGeometry?.widthMm),this.rival.fitTires(r.spec.tireGeometry?.widthMm),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e),this.smokeStep(t,e);const b=this.road.material.uniforms;b.cars.value.set(Fi,-s.distance,-Fi,-r.distance);const A=this.drops.material.uniforms;if(A.time.value=this.elapsed,A.speed.value=l,A.travel.value=s.distance,A.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,o||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:n?1:4)){this.mirrorFrame=this.frame;const w=this.rear;w.copy(d),w.position.y*=-1,w.setViewOffset(this.width,this.height,(.5-P)*this.width,(x-.5)*this.height,this.width,this.height),w.updateProjectionMatrix(),w.updateMatrixWorld(),b.mirror.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,w),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,d)}}const Nh=i=>Math.min(1,Math.max(0,i));class G_{constructor(t){N(this,"b");N(this,"keys",new Set);N(this,"left",-1);N(this,"right",-1);N(this,"gas",0);N(this,"pedal",0);N(this,"change",0);N(this,"shiftClutch",0);N(this,"originX",0);N(this,"originY",0);N(this,"rightY",0);N(this,"moved",!1);N(this,"span",100);N(this,"starting",!1);N(this,"changed",!1);this.b=t;const e=H("#left"),n=H("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),o=s.clientX-this.originX,a=s.clientY-this.originY,c=r.phase==="racing"&&r.player.speed>2;!this.changed&&c&&Math.abs(a)>this.span*.21&&Math.abs(a)>Math.abs(o)&&(this.changed=!0,this.shift(a<0?1:-1)),this.pedal=Nh(1-o/(this.span*.86))}),n.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(n,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),n.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=Nh((this.starting?.57:1)+r/this.span*1.45))});for(const s of[n,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,o=>{this.left===o.pointerId&&(this.left=-1,this.pedal=0),this.right===o.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const n=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,n),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const mi=Ue.tireWidth.filter(i=>i.id!=="stock"),yo=i=>{const t=Nn({...rt.tuning,tireWidth:i},fn(rt.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},Fh=()=>Ue.tireWidth.some(i=>i.id===rt.tuning.tireWidth)?rt.tuning.tireWidth:"stock";function H_(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${mi.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function V_(i){const t=document.querySelector(".width-panel");if(!t)return;let e=Fh();const n=yo("stock"),s=mi.map(({id:a,widthMm:c})=>({id:a,widthMm:c}));s.some(a=>a.widthMm===n)||(s.push({id:"stock",widthMm:n}),s.sort((a,c)=>a.widthMm-c.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const o=()=>{const a=fn(rt.car),c=Nn(rt.tuning,a),l=Nn({...rt.tuning,tireWidth:e},a),h=yo(e);r.value=String(s.findIndex(g=>g.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+n+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Ss.map(g=>{const _=Es(c,g),m=Es(l,g),p=_?(m/_-1)*100:0,S=Math.abs(p)<.05?"±0.0%":`${p>0?"+":""}${p.toFixed(1)}%`;return`<div><b>${g.name}</b><span>100 → ${(100+p).toFixed(1)}</span><strong class="${p>.05?"up":p<-.05?"down":""}">${S}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=mi[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=mi.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===Fh(),f.textContent=f.disabled?"装着中":"無料で適用";const u=t.closest("#sheet")?.querySelector('button[value="test"]');u&&(u.textContent=f.disabled?"試走":"適用して試走",u.dataset.width=f.disabled?"":e)};t.addEventListener("click",a=>{a.stopPropagation();const c=a.target.closest("button");if(!c)return;const l=yo(e);if(c.hasAttribute("data-width-stock")&&(e="stock"),c.hasAttribute("data-width-minus")&&(e=[...mi].reverse().find(h=>h.widthMm<l)?.id??mi[0].id),c.hasAttribute("data-width-plus")&&(e=mi.find(h=>h.widthMm>l)?.id??mi.at(-1).id),c.hasAttribute("data-width-apply")){i(e);return}o()}),r.addEventListener("input",a=>{a.stopPropagation(),e=s[Number(r.value)].id,o()}),r.addEventListener("change",a=>a.stopPropagation()),o()}const pi=i=>"¥"+i.toLocaleString("ja-JP"),tu={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},W_=i=>i.length?i.map(t=>tu[t]).join(" / "):"変速なし",kh={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},X_={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class q_{constructor(t){N(this,"actions");N(this,"bg",H("#overlay"));N(this,"sheet",H("#sheet"));N(this,"tab","settings");N(this,"cat","engine");N(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||n.disabled)return;const[s,r]=n.value.split(":"),o=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="test")return n.dataset.width&&Da("tireWidth",n.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Zt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){El(s==="story"),t.restart(),Kt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(bn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const a=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!a&&!bn()&&(rt[s]=Number(r),Fn(),t.rebuild()),s==="mode"&&!a&&(rt.mode=r,Fn(),t.rebuild()),s==="quality"&&(rt.quality=r,Fn(),t.rebuild()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!a&&(Da(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const c=this.sheet.querySelector(".content");c&&(c.scrollTop=o)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),n=e.phase!=="staged",s=(c,l)=>c===l?'class="selected"':"",r=Object.keys(Ys).map(c=>`<button value="mode:${c}" ${n?"disabled":""} ${s(rt.mode,c)}>${Ys[c].name}</button>`).join(""),o=["auto","high","low"].map((c,l)=>`<button value="quality:${c}" ${s(rt.quality,c)}>${["自動","高画質","軽量"][l]}</button>`).join(""),a={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${n?"モード変更はリトライ後にできます。":Ys[rt.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${o}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${rt.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${n?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${n?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(kh).map(c=>`<button value="tab:${c}" ${s(t,c)} ${n&&(c==="parts"||c==="track")?"disabled":""}>${kh[c]}</button>`).join("")}</nav>
      <div class="content">${a[t]}</div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':n?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&Kt&&!n?'<button value="test">試走</button>':""}<button class="primary" value="close">${n?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!n&&V_(c=>{const h=H("#sheet .content").scrollTop;Da("tireWidth",c),this.actions.rebuild(),this.open("parts"),H("#sheet .content").scrollTop=h})}story(){const t=Uu(),e=he.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span><button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${he.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+he.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?he.venues[e.venue].name+"　/　"+he.weather[e.weather].name+"　　VS　"+e.driver+"　"+fn(e.rival).name:"全8章クリア　/　所有 "+rt.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${he.stages.map((n,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${Kt?'<div class="carName"><b>'+fn(rt.car).name+"　/　所有 "+rt.collection.length+" 台</b><strong>所持金 "+pi(rt.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+pi(e.bonus)+"</b></div>":""}
        ${Kt&&e&&!Ts()?"<small>おすすめ　"+fn(e.pick).name+"　"+(vi(e.pick)?"所有済み":pi(Bi(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Ts()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`}track(){const{venue:t,weather:e}=this.actions.race().conditions,n=bn()?"disabled":"";return`<div class="venues">${he.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+n+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${he.weather.map((s,r)=>"<button "+n+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${bn()?"この章ではコースと天候が固定されます。 ":""}${he.weather[e].help}　${he.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,n=fn(rt.car),s=Ue.tires.find(l=>l.id===rt.tuning.tires)??Ue.tires[0],r=l=>{const h=Nn({...rt.tuning,tires:l.id},n).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},o=l=>{const h=Nn({...rt.tuning,tires:l},n),d=Nn({...rt.tuning,tires:"stock",tireWidth:"stock"},n);return'<small class="tire-scores">純正比　'+he.weather.map(f=>{const u=Math.round(100*h.grip*Es(h,f)/(d.grip*Es(d,f)));return f.name+' <em class="'+(u>100?"plus":u<100?"minus":"")+'">'+u+"%</em>"}).join("　")+"</small>"},a=s.id==="stock"?n.stockTire.name:s.name,c=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${Kt?pi(rt.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${zh(e)} Nm　<strong>${va(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${n.gears.length}速 / 装着 ${e.gears.length}速　｜　${a}（${r(s)}）</div>
    <div class="options category">${Gh.map(l=>`<button value="cat:${l}" class="${l===t?"selected":""}">${X_[l]??l}</button>`).join("")}</div>
    `;return t==="tireWidth"?c+H_():c+`<div class="stock">${Ue[t].map(l=>{const h=jh(t,l.id),d=rt.tuning[t]===l.id;return`<div><span><b>${l.name}</b><small>${("description"in l?l.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(l)?"　/　"+r(l):""}</small>${t==="tires"?o(l.id):""}</span><button value="part:${l.id}" ${d||!h&&rt.cash<l.price?"disabled":""}>${d?"装着中":l.id==="stock"?"純正に戻す":h?"装着":"購入 "+pi(l.price)}</button></div>`}).join("")}</div>`}result(t,e,n){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Zt?"試走結果　／　賞金・章・本番の記録は変わりません":Kt?(Vn?"「"+Vn.title+"」クリア　初回ボーナス "+pi(Vn.bonus)+" 込み":bn()?.goal??"全章クリア")+"　所持金 "+pi(rt.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${Ys[rt.mode].name}</span>
       <span class="cash">${Zt?"試走":Kt?"＋"+pi(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${_i(t.finishTime)} <small>s</small></strong><div><span>${e?(Zt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+_i(s)+" s":Zt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?_i(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?_i(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":_i(t.reaction)+" s"}</b></div>
        <div>スタート <b>${tu[t.launchGrade]}</b></div>
        <div>シフト <b>${W_(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${n?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button>':'<button value="'+(Kt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${Kt&&!Zt?'<button value="story" class="primary">'+(Vn?bn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Zt?'<button class="primary" value="retry">再試走　↻</button>':!Kt||!Vn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`}}const je=(i,t=1)=>Number.isFinite(i)?Math.max(0,Math.min(t,i)):0;function bo(i){const t=i?.displacement??2e3,e=(i?.redline??7500)<6e3,n=je((t-1200)/4e3),s=i?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(i?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+n*.095,.29-n*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*n,turbo:e?0:1,grit:e?.1:.049+n*.029}}class $_{constructor(){N(this,"ctx");N(this,"master");N(this,"drive");N(this,"tone");N(this,"engine",[]);N(this,"engineGains",[]);N(this,"rival");N(this,"rivalGain");N(this,"road");N(this,"roadFilter");N(this,"tire");N(this,"tireFilter");N(this,"gravel");N(this,"grit");N(this,"gravelFilter");N(this,"intake");N(this,"intakeFilter");N(this,"timbre",bo());N(this,"currentSpec");N(this,"lastThrottle",0);N(this,"lastBoost",0);N(this,"lastVent",-10);N(this,"raceGains",[]);N(this,"turbo");N(this,"turboGain");N(this,"noise");N(this,"muted",!1);N(this,"paused",!1);N(this,"lastShift",!1);N(this,"lastPop",-10);N(this,"persistent",[]);N(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=20,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,e.connect(n).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const o=t.createWaveShaper(),a=new Float32Array(1024);for(let T=0;T<a.length;T++){const D=T*2/(a.length-1)-1;a[T]=Math.tanh(D*1.8)/Math.tanh(1.8)}o.curve=a,o.oversample="2x",o.connect(r).connect(s);const c=["sine","triangle","sawtooth","sine","triangle"],l=this.timbre.gains;for(let T=0;T<c.length;T++){const D=t.createOscillator(),U=t.createGain();D.type=c[T],D.frequency.value=30,U.gain.value=l[T],D.detune.value=[0,0,-1.8,1.3,-3.2][T],D.connect(U).connect(o),D.start(),this.engine.push(D),this.engineGains.push(U)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let f=2463534242;for(let T=0;T<d.length;T++)f^=f<<13,f^=f>>>17,f^=f<<5,d[T]=(f>>>0)/2147483648-1;this.noise=h;const u=t.createBuffer(1,d.length,t.sampleRate),g=u.getChannelData(0);for(let T=80;T<d.length-70;){const D=d[T];for(let U=0;U<70;U++){const G=1-U/70;g[T+U]=D*G*G*(.48*d[T+U]+.52*Math.sin(U*.29))}T+=Math.floor((.002+(1+d[T-2])*.003)*t.sampleRate)}const _=(T=h,D=0)=>{const U=t.createBufferSource();return U.buffer=T,U.loop=!0,U.start(0,D),this.persistent.push(U),U},m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=350,this.roadFilter=m;const p=t.createGain();p.gain.value=0,this.road=p,_().connect(m).connect(p).connect(e);const S=t.createBiquadFilter();S.type="bandpass",S.frequency.value=1750,S.Q.value=1.45,this.tireFilter=S;const E=t.createGain();E.gain.value=0,this.tire=E,_(h,.65).connect(S).connect(E).connect(e);const x=this.grit=_(u),P=this.gravel=t.createGain(),b=this.gravelFilter=t.createBiquadFilter();b.type="lowpass",b.Q.value=.5,P.gain.value=0,x.connect(b).connect(P).connect(e);const A=this.intake=t.createGain(),w=this.intakeFilter=t.createBiquadFilter();w.type="bandpass",w.Q.value=1.15,A.gain.value=0,_(h,1.32).connect(w).connect(A).connect(e);const M=t.createOscillator();M.type="sine",M.frequency.value=600;const v=t.createGain();v.gain.value=0,M.connect(v).connect(e),M.start(),this.turbo=M,this.turboGain=v;const y=t.createOscillator();y.type="triangle";const R=t.createBiquadFilter();R.type="lowpass",R.frequency.value=700;const C=t.createGain();C.gain.value=0,y.connect(R).connect(C).connect(e),y.start(),this.rival=y,this.rivalGain=C,this.raceGains=[s,p,E,v,C,A,P],this.persistent.push(A,w,P,b,e,n,s,r,o,m,p,S,E,M,v,y,R,C)}target(t,e,n=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=bo(t.spec),this.engineGains.forEach(({gain:y},R)=>this.target(y,this.timbre.gains[R],.018)));const e=je(t.rpm,1e4),n=je(t.speed,120),s=t.stalled?0:je(t.throttle),r=this.timbre.turbo*je(t.boost),o=je(t.slip),a=t.slow?.72:1,c=Math.max(12,e/60)*a;for(let y=0;y<this.engine.length;y++)this.target(this.engine[y].frequency,c*this.timbre.orders[y],.032);const l=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+l*.5)*(t.slow?.8:1),t.shifting?.02:.045),this.target(this.tone.frequency,340+(e*.2+l*740)*this.timbre.cutoff,.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*a),this.target(this.intake.gain,this.timbre.grit*l*(.36+je(e/6600)*.64));const h=t.pass,d=je(h?.weather??t.weather??0,2),f=d===1,u=d===2,g=je(h?.brake??0),_=je(Math.abs(h?.lateral??0)/10),m=je(h?.slide??0),p=je(Math.abs(h?.drift??0)/.3),S=!!h?.gravel,E=je(n/22),x=n*.0023*(1+g*.16)*(f?1.36:u?.75:1);this.target(this.road.gain,Math.min(.22,x)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+n*13+g*150+(f?850:u?-140:0)),.12);const P=Math.max(o,Math.max(0,_-.22)*.46+m*.87);this.target(this.tireFilter.frequency,(S?740:1120)+E*330+P*235,.065),this.target(this.tire.gain,Math.min(1,P)*(S?.075:u?.094:.155),.04),S&&(this.target(this.grit.playbackRate,a*(.48+je(n/38)*.88),.12),this.target(this.gravelFilter.frequency,(u?1250:f?1710:2230)+E*565+p*510,.09));const b=Math.min(.31,E*.125+o*.07+p*.16+m*.055);this.target(this.gravel.gain,S?b*(u?.69:f?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*a,.1),this.target(this.turboGain.gain,r*l*.016,.07);const A=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,je(t.rivalRpm,1e4)/30)*a,.09),this.target(this.rivalGain.gain,h||t.stalled?0:.12/(1+A*.075),.12);const w=t.shifting&&!this.lastShift,M=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,v=Math.max(this.lastBoost,r);(w||M)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(v>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+v*.155,.052+.145*v,1720+v*1150,620+v*210)),(w||e>4600)&&this.pop(w?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}hiss(t,e,n,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const o=r.currentTime,a=r.createBufferSource();a.buffer=this.noise;const c=r.createBiquadFilter();c.type="bandpass",c.Q.value=.8,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(s,o+t);const l=r.createGain();l.gain.setValueAtTime(.001,o),l.gain.exponentialRampToValueAtTime(e,o+.012),l.gain.exponentialRampToValueAtTime(.001,o+t),a.connect(c).connect(l).connect(this.master),this.transientSources.add(a),a.onended=()=>{this.transientSources.delete(a),a.disconnect(),c.disconnect(),l.disconnect()},a.start(o),a.stop(o+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,n=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!n)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((o,a)=>{const c=e.currentTime+a*r*.78,l=e.createOscillator(),h=e.createGain();l.type="sine",l.frequency.value=o,h.gain.setValueAtTime(.001,c),h.gain.exponentialRampToValueAtTime(t==="click"?.035:n?.088:.14,c+.008),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(this.master),this.transientSources.add(l),l.onended=()=>{this.transientSources.delete(l),l.disconnect(),h.disconnect()},l.start(c),l.stop(c+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=bo(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function Y_(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.update().catch(()=>{})})}).catch(i=>console.warn("Offline support could not be registered:",i))})}Y_();t0();const jl=H("#track"),Me=new $_;let se=new Sl(rt.mode,rt.tuning,rt.car,Hi());const Wn=new e0;function K_(){try{return new z_(jl,rt.quality)}catch(i){throw H("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',i}}const On=K_();let xl=0,fr=performance.now(),aa=0,oa=0,Ml=3,bs=null,Ta=!1,Kr=0;const Bn=new n0(On,()=>{$i(),tn.active&&tn.reset()},()=>Me.beep("click"),eu);function Zl(i){se.phase!=="staged"||Bn.opened||(an.clear(),Me.unlock(),Me.pause(!0),Bn.open(!1,i,tn.active))}H("#cars").onclick=()=>Zt?Jl(!0):Zl();const qi=new q0(gi,(i,t,e)=>{qi.close(),an.clear(),Me.unlock(),Me.pause(!0),Bn.open(!1,t,!1,{index:i,finish:n=>{n&&Bu(i,n),e()}})}),Ve=new q_({trial:eu,endTrial:Jl,home:Aa,cars:Zl,race:()=>se,restart:$i,close:tc,mute:Ra,config:Yi,rebuild:nu});H("#story").onclick=()=>{if(Zt)return Jl(!1);Yi(),Ve.story()};H("#conditions").onclick=()=>{Yi(),Ve.open("track")};const an=new G_({race:()=>se,blocked:()=>qi.active||Ta||tn.active||Bn.opened||Ve.showing!=="none"||se.phase==="finished",unlock:()=>Me.unlock(),start:()=>{Ml=3,se.start(),Me.beep("count")},menu:()=>{Ve.showing==="none"?Yi():Ve.showing==="menu"&&tc()},retry:$i,sound:Ra}),tn=new ff(On,Me,{tune:()=>{H("#overlay").classList.add("pass-parts"),Me.pause(!0),Ve.open("parts")},cars:()=>Zl(),exit:Aa,sound:Ra});function yl(i){Bn.opened||tn.active||Ve.showing!=="none"||se.phase!=="staged"||(an.clear(),tn.open(i))}H("#home").onclick=Aa;H("#mountain").onclick=()=>yl("up");function eu(){if(!Kt||Zt)return;sr(!0);const i=H("#overlay").classList.contains("pass-parts");$i(),tn.active&&!i&&tn.reset()}function Jl(i){Zt&&(sr(!1),$i(),i&&(Me.pause(!0),Ve.open("parts")))}function Aa(){sr(!1),$i(),an.clear(),Me.pause(!0),qi.open()}function gi(i,t="up"){qi.close(),El(i==="drag"||i==="road"||i==="rally"),Kt&&Fn(),On.setQuality(rt.quality),Ql(),$i(),i==="rally"||i==="practiceRally"?yl("rally"):i==="road"||i==="practiceRoad"?yl(t):i==="drag"&&(On.render(se,0,!1),Yi(),Ve.story())}function Ql(){Me.mute(rt.muted),H("#sound").innerHTML=ca(rt.muted),H("#sound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ")}function Ra(){Me.unlock(),rt.muted=!rt.muted,Fn(),Ql(),rt.muted||Me.beep("click"),H("#sound").blur()}function nu(){On.select(rt.car),On.setQuality(rt.quality),se.phase==="staged"&&(se=new Sl(rt.mode,rt.tuning,rt.car,Hi()),On.conditions(se),Wn.reset(rt.mode,Ma()),Wn.update(se,an.read()))}function $i(){an.clear(),se=new Sl(rt.mode,rt.tuning,rt.car,Hi()),On.select(rt.car),On.conditions(se),xl=0,bs=null,oa=0,Wn.reset(rt.mode,Ma()),tc(),Wn.update(se,an.read())}function Yi(){se.phase==="finished"||Ve.showing!=="none"||(an.clear(),Me.pause(!0),Ve.open())}function tc(){an.clear(),Ve.hide(),Me.pause(!1),H("#overlay").classList.contains("pass-parts")&&(H("#overlay").classList.remove("pass-parts"),tn.reset()),H("#settings").blur(),fr=performance.now(),aa=0}H("#settings").onclick=()=>{Me.unlock(),Me.beep("click"),Yi()};H("#sound").onclick=Ra;Ql();nu();qi.open();function iu(){if(tn.active||Bn.opened||Ve.showing!=="none"||se.phase!=="staged")return;const i=location.hash;if(["#rally","#rallystory","#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(i)){i==="#title"?Aa():i==="#story"?gi("drag"):i==="#roadstory"?gi("road"):i==="#rally"?gi("practiceRally"):i==="#rallystory"?gi("rally"):i==="#drag"?gi("practiceDrag"):gi("practiceRoad",i==="#east"?"east":i==="#circuit"?"bay":i==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||Bn.opened||Ve.showing!=="none"||se.phase!=="staged"||(gi("practiceDrag"),an.clear(),Me.pause(!0),Bn.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",iu);window.addEventListener("hashchange",iu);function Ca(){if(tn.active){tn.pause();return}an.clear(),(se.phase==="racing"||se.phase==="countdown")&&Yi()}document.addEventListener("visibilitychange",()=>{document.hidden?(Ca(),Me.pause(!0)):(fr=performance.now(),Me.pause(qi.active||tn.paused||Bn.opened||Ve.showing!=="none"))});window.addEventListener("blur",Ca);window.matchMedia("(orientation: portrait)").addEventListener("change",Ca);jl.addEventListener("webglcontextlost",i=>{i.preventDefault(),Ta=!0,Ca()});jl.addEventListener("webglcontextrestored",()=>{Ta=!1,fr=performance.now(),On.setQuality(rt.quality)});function j_(i){if(i.car!=="rival")switch(i.type){case"green":Me.beep("go");break;case"shift":Wn.flash(i.grade==="OVERREV"?"OVER REV":i.grade==="EARLY"?"EARLY SHIFT":i.grade+" SHIFT",i.grade==="PERFECT"||i.grade==="GOOD");break;case"miss":Wn.flash("SHIFT MISS",!1);break;case"stall":Wn.flash("STALL",!1);break;case"restart":Wn.flash("RESTART");break;case"overrev":se.phase==="racing"&&Wn.flash("OVER REV",!1);break;case"finish":se.result&&!bs&&(bs=zu(se.result));break}}const jr=1/120;function su(i){requestAnimationFrame(su);const t=Math.min(.25,Math.max(0,(i-fr)/1e3));if(fr=i,qi.active||Ta||document.hidden||Ve.showing!=="none")return;if(Bn.opened){Bn.draw();return}if(tn.active){tn.frame(t);return}const e=!!se.result,n=se.phase!=="staged";for(oa+=t*(e?.24:1);oa>=jr;){se.step(jr,an.sample());for(const c of se.events)j_(c);se.phase==="countdown"&&Math.ceil(-se.time)<Ml&&(Ml--,Me.beep("count")),oa-=jr}if(se.result&&bs&&(xl+=t,xl>=1.25)){an.clear(),Me.pause(!0),Me.beep(se.result.victory?"win":"lose");for(let c=0;c<1200&&se.result.rivalTime===null;c++)se.step(jr);Ve.result(se.result,bs.best,bs.saved);return}const s=an.read(),r=se.player,o=se.rival;Kr+=t;const a=n||s.clutch>0||s.throttle>0?1/60:1/20;(Kr>=a-3e-4||aa===0)&&(Kr=Math.min(a,Math.max(0,Kr-a)),Wn.update(se,s),On.render(se,Math.min(.12,(i-aa)*.001),n),aa=i,Me.update({spec:r.spec,weather:se.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:o.rpm,gap:o.distance-r.distance,slow:e}))}requestAnimationFrame(su);
