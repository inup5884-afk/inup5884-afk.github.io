var tu=Object.defineProperty;var eu=(i,t,e)=>t in i?tu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var F=(i,t,e)=>eu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const nu={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},iu={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},su=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),ru=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],au=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],ou=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],lu=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],cu=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],hu={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},du={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},mn={player:nu,rival:iu,extraCars:su,showCars:ru,historicCars:au,futureCars:ou,rivalSetups:lu,weather:cu,drives:hu,parts:du},uu={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},fu=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],pu={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},mu="shiden",gu=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],vu={rewards:uu,venues:fu,prices:pu,starter:mu,stages:gu},bs=mn.weather,_u=mn.drives,On=mn.player,vs=mn.rival,ua=mn.futureCars,Ss=[...mn.showCars].sort((i,t)=>i.year-t.year),dr=mn.historicCars,Ch=[On,...mn.extraCars],Qn=[...Ch,...Ss,...dr,...ua],un=i=>Qn.find(t=>t.id===i)??On,Ue=mn.parts,ic=On.optimalRpm,xu=On.redline,_l={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},$s={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},en=(i,t,e)=>Math.max(t,Math.min(e,i)),Ra=i=>Number.isFinite(i)?en(i,0,1):0,Fs=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),go=60/(2*Math.PI);function fa(i){return i.mass/i.hp}const pa=i=>mn.drives[i.drive];function Ph(i,t){const e=en((t/i.redline-.59)/.37,0,1),n=1+en(Math.log2(i.displacement/2e3)*.069,-.074,.114)*e*e,s=i.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[l,c]=s[r];if(t<=l)return n*(o+(c-o)*en((t-a)/(l-a),0,1))}return n*s[s.length-1][1]}function Lh(i){return Math.round(Math.max(...i.torqueCurve.map(([t])=>Math.min(Ph(i,t),i.hp*745.7*go/t))))}function Un(i,t=On){const e=Ue.weight.find(m=>m.id===i.weight)??Ue.weight[0],n=Ue.engine.find(m=>m.id===i.engine)??Ue.engine[0],s=Ue.tires.find(m=>m.id===i.tires)??Ue.tires[0],r=Ue.gearing.find(m=>m.id===i.gearing)??Ue.gearing[0],a=Ue.gearbox.find(m=>m.id===i.gearbox)??Ue.gearbox[0],o=s.id==="stock"?t.stockTire:s,c=Ue.tireWidth.find(m=>m.id===i.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:f,pattern:u}=o,g="count"in a?a.count:0,v=g?Array.from({length:g},(m,p)=>{const y=p/(g-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],y)}):t.gears;return{...t,mass:t.mass+pa(t).mass+e.mass+n.mass+s.mass+r.mass,hp:t.hp*n.torque,torqueCurve:t.torqueCurve.map(([m,p])=>[m,p*n.torque]),spoolTime:t.spoolTime*n.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:f,pattern:u},gears:v,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function ws(i,t=mn.weather[0]){const e=t.name==="雨",n=t.name==="雪",s=e?i.tireWeatherGrip?.wetGrip??i.stockTire.wetGrip:n?i.tireWeatherGrip?.snowGrip??i.stockTire.snowGrip:1,r=i.tireGeometry?.widthMm??i.stockTire.widthMm,a=i.tireGeometry?.treadMm??i.stockTire.treadMm;if(e){const o=en(.78+a*.035,.8,1.12),l=en(1.08-(r-220)*.0012,.88,1.12);return s*o*l}if(n){const o=en(Math.sqrt(220/r),.84,1.16),l=en(.8+a*.03,.85,1.12);return s*o*l}return Math.sqrt(en(r,155,295)/i.stockTire.widthMm)}class vo{constructor(t,e=mn.weather[0]){F(this,"spec");F(this,"surface");F(this,"distance",0);F(this,"speed",0);F(this,"gear",1);F(this,"rpm");F(this,"accel",0);F(this,"boost",0);F(this,"slip",0);F(this,"shifting",0);F(this,"stalled",!1);F(this,"finishTime",null);F(this,"sprint",null);F(this,"trapSpeed",0);F(this,"loadShift",0);F(this,"traction");F(this,"launchRpm",0);F(this,"launchSlip",0);F(this,"launchClock",0);F(this,"reaction",null);F(this,"shiftGrades",[]);F(this,"pendingGear",1);F(this,"launchEngagement",0);F(this,"rpmAtShift",0);F(this,"revCut",0);F(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*ws(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,n,s,r,a,o,l){const c=this.spec,h=Ra(e.throttle),d=Ra(e.clutch),f=n==="expert",u=n!=="beginner",g=h**1.2,v=(Ht,ge)=>o.push({type:Ht,car:a,grade:ge});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,v("restart")),s&&this.shifting<=0&&e.shift){const Ht=this.gear+e.shift;if(Ht>=1&&Ht<=c.gears.length&&(e.shift>0||u||l)){const ge=this.rpm-c.optimalRpm,O=this.coupledRpm()*c.gears[Ht-1]/c.gears[this.gear-1],le=this.rpm>=c.redline+45||O>c.redline+45?"OVERREV":ge<-850?"EARLY":Math.abs(ge)<=380?"PERFECT":"GOOD";f&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),v("miss","MISS")):(this.pendingGear=Ht,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(le==="PERFECT"?.89:le==="OVERREV"?1.7:1),this.shiftGrades.push(le),v("shift",le))}}let m=g;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const p=this.stalled?0:m*en((this.rpm-1700)/2550,0,1);this.boost=Fs(this.boost,p,1/c.spoolTime,t);let y=0;s&&this.shifting===0&&(f||u&&!this.moving?y=1-d:u?y=1:(this.launchEngagement=Fs(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),y=this.launchEngagement));const E=this.coupledRpm(),x=f||u?c.redline+600:c.launchRpm,P=c.idle+(x-c.idle)*m,b=f?c.idle*(y>.92?.55:1):c.idle+((u?2350:c.launchRpm*.84)-c.idle)*m,T=Math.max(E*(1+this.slip*this.surface.spin),b),w=Math.min(c.redline+1050,P+(T-P)*y);this.rpm=this.stalled?0:Fs(this.rpm,w,8,t),f&&y>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,v("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&v("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const M=Math.max(this.rpm,c.idle),_=this.stalled?0:Ph(c,M)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,S=Math.min(_,c.hp*745.7/(M/go)),R=c.gears[this.gear-1]*c.finalRatio,L=pa(c),A=S*R*y*L.efficiency/c.wheelRadius;this.loadShift=Fs(this.loadShift,en(this.accel/9.81*L.transfer,-.09,.18),15,t);const D=L.rear+this.loadShift,N=l?1/Math.hypot(1,l.grade):1,V=l?en(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*N),0,.995):0,k=this.traction*N*Math.sqrt(1-V*V),K=L.rearTorque;let nt=k*(K===1?D:1-D);if(K>0&&K<1){const Ht=(1-D)/(1-K),ge=D/K;nt=k*(.64+.36*Math.min(Ht,ge))*.924}const st=en((A/nt-1)*1.8,0,1);this.slip=Fs(this.slip,st,17,t);const ct=Math.min(A,nt)*(1-this.slip*this.surface.loss),Tt=Math.max(0,E-c.redline-160),Gt=(h<.02?260:0)+Math.min(2700,Tt*1.4),Z=(this.stalled?450:Gt)*y,H=.5*1.225*c.dragArea*this.speed**2,J=c.mass*9.81*.014*N,_t=l?c.mass*9.81*l.grade*N:0,It=l?Math.min(k,c.chassis.brakeForce*Ra(l.brake)):0,yt=this.speed;if(this.speed=Math.max(0,this.speed+(ct-H-J-Z-It-_t)/c.mass*t),this.accel=(this.speed-yt)/t,s){const Ht=16.666666666666668;this.sprint===null&&this.speed>=Ht&&yt<Ht&&(this.sprint=r-t+t*(Ht-yt)/(this.speed-yt)),this.distance+=(yt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*en((.2-yt)/(this.speed-yt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*go}}const he={...vu,drives:_u,weather:bs},sc=400,rc={throttle:0,clutch:0,shift:0},Mu=(i,t,e)=>Math.max(t,Math.min(e,i));function yu(i){const t=mn.rivalSetups.find(r=>i.year>=r.since&&i.hp>=r.minHp);if(!t)return vs;const{hp:e,grip:n,shiftTime:s}=t;return{...vs,hp:e,grip:n,shiftTime:s,torqueCurve:vs.torqueCurve.map(([r,a])=>[r,a*e/vs.hp])}}class xl{constructor(t="beginner",e=_l,n=On.id,s={venue:0,weather:0}){F(this,"mode");F(this,"conditions");F(this,"phase","staged");F(this,"time",-3);F(this,"player");F(this,"rival");F(this,"result",null);F(this,"events",[]);this.mode=t,this.conditions=s;const r=un(n),a=he.weather[s.weather];this.player=new vo(Un(e,r),a);const o=s.rival?un(s.rival):yu(r),l=s.power??1;this.rival=new vo({...Un({},o),hp:o.hp*l,torqueCurve:o.torqueCurve.map(([c,h])=>[c,h*l])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=rc){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const n=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,l=o.distance,c=o.speed;if(o.update(t,o.finishTime===null?a.input:{...rc,clutch:1},a.mode,n&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=sc){const h=Mu((sc-l)/(o.distance-l),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=c+(o.speed-c)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,f=this.rival.finishTime,u=f===null||a<=f,g=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let v="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?v=this.player.surface.help:h>=.61&&this.mode!=="beginner"?v="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?v="青信号に合わせて発進しよう。":c<2600?v="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?v="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?v="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?v="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(v="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):v="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:u,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:l,launchGrade:g,shiftGrades:[...d],prize:u?18e3:6500,advice:v,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Ih=Object.keys(Ue),ac="nr400-profile-v1",oc="nr400-story-v1",Ml="nr400-active-slot-v1",ma=3,Dh={best:{},car:On.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[he.starter],venue:0,weather:0,owned:[],tuning:{..._l},mode:"beginner",muted:!1,quality:"auto"};function Uh(i){return i===1?ac:`${ac}-slot-${i}`}function Nh(i){return i===1?oc:`${oc}-slot-${i}`}function tr(i){try{return localStorage.getItem(i)}catch{return null}}function Yr(i,t){try{return localStorage.setItem(i,t),!0}catch{return!1}}function _o(i){const t=i&&typeof i=="object"?i:{},e={..._l};for(const n of Ih){const s=t[n];typeof s=="string"&&Ue[n].some(r=>r.id===s)&&(e[n]=s)}return e}function lc(i,t){const e=structuredClone(Dh);t&&(e.car=he.starter);try{const n=JSON.parse(tr(i)??"null");if(!n||!Object.hasOwn($s,n.mode)||!Array.isArray(n.owned)||!Number.isFinite(n.cash)||!n.best||typeof n.best!="object")return e;const s={...e,...n};s.tuning=_o(n.tuning),Qn.some(a=>a.id===s.car)||(s.car=e.car);const r=n.builds&&typeof n.builds=="object"&&!Array.isArray(n.builds)?n.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,_o(o)])),s.chapter=Number.isFinite(n.chapter)?Math.max(0,Math.floor(n.chapter)):0,s.roadChapter=Number.isFinite(n.roadChapter)?Math.max(0,Math.floor(n.roadChapter)):0,s.rallyChapter=Number.isFinite(n.rallyChapter)?Math.max(0,Math.floor(n.rallyChapter)):0,s.collection=Array.isArray(n.collection)?n.collection.filter(a=>typeof a=="string"):[he.starter],s.owned=n.owned.filter(a=>typeof a=="string"),s.best=n.best,s.cash=Math.max(0,n.cash),s}catch{return e}}function bu(i){const t=Uh(i),e=Nh(i);return{free:lc(t,!1),story:lc(e,!0),used:tr(t)!==null||tr(e)!==null}}const An=Array.from({length:ma},(i,t)=>bu(t+1));let Ys=Number(tr(Ml)??1);(!Number.isInteger(Ys)||Ys<1||Ys>ma)&&(Ys=1);let Ne=Ys,Jt=!1;function er(i){Jt=Kt&&i,Gn=void 0}const cc=new Map;function Fh(i,t){const e=Oh(at.car+"-"+i),n=cc.get(e)??null;return cc.set(e,t),n}let Kt=tr("nr400-play")==="story",at=Kt?An[Ne-1].story:An[Ne-1].free;const Su=()=>An[Ne-1].story.chapter,kh=()=>An[Ne-1].story.rallyChapter,wu=()=>An[Ne-1].story.roadChapter;function Oh(i){return Ne===1?i:`${i}-slot-${Ne}`}function hc(i){const t=Number.isInteger(i)&&i>=1&&i<=ma?An[i-1]:void 0,e=t?.story??Dh;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Eu(i){!Number.isInteger(i)||i<1||i>ma||(Jt=!1,Ne=i,at=Kt?An[i-1].story:An[i-1].free,Gn=void 0,Yr(Ml,String(i)))}const Oi=i=>he.prices[i],gi=i=>!Kt||at.collection.includes(i),yn=()=>Kt?he.stages[at.chapter]:void 0,Gi=()=>yn()??{weather:at.weather,venue:at.venue};function Es(i=at.car){const t=yn()?.group;return!t||t==="any"?!0:t==="starter"?i===he.starter:t==="bought"?i!==he.starter:t==="classic"?dr.some(e=>e.id===i):t==="show"?Ss.some(e=>e.id===i):Math.floor((Qn.find(e=>e.id===i)?.year??0)/10)*10===Number(t)&&!Ss.some(e=>e.id===i)}function yl(i){if(Jt=!1,i===Kt)return;const t=at;Kt=i,at=i?An[Ne-1].story:An[Ne-1].free,at.muted=t.muted,at.mode=t.mode,at.quality=t.quality,Gn=void 0,Nn()}function Tu(i){const t=Oi(i);return!Kt||gi(i)||!t||at.cash<t?!1:(at.cash-=t,at.collection.push(i),Sl(i),!0)}let Gn;function Nn(){const i=Kt?Nh(Ne):Uh(Ne),t=Yr(i,JSON.stringify(at));return t&&(An[Ne-1].used=!0),Yr("nr400-play",Kt?"story":"free"),Yr(Ml,String(Ne)),t}function ga(i=at.car){return at.best[Bh(i)]??null}function Bh(i){const t=i===On.id?at.mode:i+"-"+at.mode;return Gi().weather?t+"-w"+Gi().weather:t}function ra(i){return i===at.car?at.tuning:_o(at.builds[i])}const Au=[On.id,"anzu","hakurei"];function bl(){const i=An[Ne-1].free,t=Array.isArray(i.practiceCars)?i.practiceCars:[],e=[...new Set([...t,...Au])].filter(n=>Qn.some(s=>s.id===n)).slice(0,3);if(!e.includes(i.car)){const n=Qn.find(r=>r.id===i.car)?.drive,s=e.findIndex(r=>Qn.find(a=>a.id===r)?.drive===n);e[Math.max(0,s)]=i.car}return e}function Ru(i,t){if(Kt||!Number.isInteger(i)||i<0||i>2||!Qn.some(s=>s.id===t))return;const e=bl(),n=e.indexOf(t);n!==-1&&(e[n]=e[i]),e[i]=t,at.practiceCars=e,e.includes(at.car)?Nn():zh(t)}function Sl(i){if(!(!gi(i)||!Qn.some(t=>t.id===i))){if(!Kt){const t=bl();t.includes(i)||(t[t.indexOf(at.car)]=i),at.practiceCars=t}zh(i)}}function zh(i){at.builds[at.car]={...at.tuning},at.tuning={...ra(i)},at.car=i,Nn()}function Cu(i){if(Jt){i.prize=0;const{venue:n,weather:s}=Gi();return{best:Fh(["drag",at.mode,n,s].join("-"),i.finishTime),saved:!0}}const t=ga();(!t||i.finishTime<t)&&(at.best[Bh(at.car)]=i.finishTime),Gn=void 0;const e=yn();return e&&i.victory&&Es()&&(Gn=e,at.chapter++,i.prize+=e.bonus),Kt||(i.prize=0),at.cash+=i.prize,{best:t,saved:Nn()}}function Gh(i,t){return!Kt||t==="stock"||at.owned.includes(i+"/"+t)}function Ca(i,t){const e=Ue[i].find(n=>n.id===t);if(e){if(Kt&&e.price>0&&!Gh(i,t)){if(e.price>at.cash)return;at.cash-=e.price,at.owned.push(i+"/"+t)}at.tuning[i]=t,Nn()}}const xi=i=>Number.isFinite(i)?i:0;function Pu(i){const t=xi(i.car.speed),e=Math.abs(xi(i.lateral)),n=Math.max(1,xi(i.setup.grip)),s=xi(i.slide),r=e/n;return i.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"ギュギュ！"}function Lu(i){const t=xi(i.car.speed),e=xi(i.slide);return i.phase!=="running"?null:i.car.slip>.38&&t>1.2&&t<14&&!i.drifting?"キュルルッ！":t<9?null:i.direction==="rally"&&i.drifting&&Math.abs(i.driftAngle)>=.14?"ザザザッ！":e>=.29||Math.abs(i.lateral)>.68*i.setup.grip&&i.advice?.brake&&t*3.6>i.advice.limit*1.1?"ギャァァッ！":null}function Iu(i){const t=i.player;return i.phase!=="racing"||xi(t.speed)<2.6||xi(t.slip)<.32?null:"キュルルッ！"}function Du(i){const e=(i.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),i.appendChild(e),e}class Hh{constructor(t,e){F(this,"kind");F(this,"bubble");F(this,"hideTimer");F(this,"cooldownUntil",0);F(this,"lastSignal","");F(this,"lastHits",0);F(this,"nextSide","left");this.kind=e,this.bubble=Du(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(Iu(t),this.nextSide))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="ガツン！"),this.lastHits=t.hits,e??(e=Lu(t)??Pu(t));const n=t.lateral>=0?"left":"right";this.update(e,n)}update(t,e){if(!t){this.lastSignal="";return}if(t===this.lastSignal)return;const n=performance.now(),s=t==="ガツン！"||t==="ザザザッ！"||t==="ギャァァッ！";n<this.cooldownUntil-(s?950:0)||(this.lastSignal=t,this.show(t,e,n))}show(t,e,n){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.cooldownUntil=n+1500,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},680),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),delete this.bubble.dataset.side,this.cooldownUntil=0,this.lastSignal="",this.lastHits=0,this.nextSide="left"}}const G=i=>document.querySelector(i),Ls=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+i+"</svg>",Uu=Ls('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),Nu=Ls('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),Vh=Ls('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),aa=i=>Ls('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(i?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),Fu=Ls('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),ku='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',Wh=Ls('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),dc=Array.from({length:54},(i,t)=>"<i"+(t*9e3/54>=xu?' class="red"':"")+"></i>").join(""),Ou=Array.from({length:10},(i,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function Bu(){G("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${Uu}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${Nu}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${aa(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${Vh}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${Fu}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${ku}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${ic.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${dc}</div><div id="fill" class="segments">${dc}</div><div id="point" style="left:${ic/90}%"></div></div>
          <div class="numbers">${Ou}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const vi=i=>i.toFixed(3),uc=new Intl.NumberFormat("en-US"),Pe=(i,t)=>{i.textContent!==t&&(i.textContent=t)};class zu{constructor(){F(this,"time",G("#time"));F(this,"speed",G("#speed b"));F(this,"gear",G("#gear b"));F(this,"rpm",G("#rpm"));F(this,"fill",G("#fill"));F(this,"signal",G("#signal"));F(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));F(this,"status",G("#status"));F(this,"bubbles",new Hh(G("#hud"),"drag"));F(this,"feedback",G("#feedback"));F(this,"shift",G("#left"));F(this,"gas",G("#gas"));F(this,"hud",G("#hud"));F(this,"msg",G("#message"));F(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));F(this,"until",0);F(this,"stage","");F(this,"phase","");F(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",Pe(G("#pb b"),e?vi(e):"--.---"),this.hud.dataset.mode=t;const n=t!=="beginner";Pe(G("#leftWord"),n?"CLUTCH":"SHIFT UP"),G("#leftCaption").innerHTML=n?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",n?"クラッチと上下スワイプ変速":"シフトアップ"),G("#settings").innerHTML=Vh,G("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Pe(this.feedback,t),this.feedback.className=e?"positive":"negative",this.until=performance.now()+740}update(t,e){const n=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(Pe(this.time,vi(s)),Pe(this.speed,String(Math.round((t.result?.trapSpeed??n.speed)*3.6))),Pe(G("#gear em"),"全"+n.spec.gears.length+"速"),Pe(this.gear,n.shifting>0?"–":String(n.gear)),Pe(this.rpm,uc.format(Math.round(n.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-n.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:u},g)=>{const v=Math.min(400,g===0?n.distance:t.rival.distance);Pe(u,Math.floor(v)+" m"),f.style.width=v/4+"%"}),this.phase!==t.phase){this.phase=t.phase,G("#cars").hidden=t.phase!=="staged",G("#modes").hidden=t.phase!=="staged";const f=yn();Pe(G("#story"),Jt?"本番へ戻る ›":Kt?(f?"第"+(at.chapter+1)+"章 "+(Es()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+at.cash.toLocaleString()+" ›":"ストーリーへ ›"),Pe(G("#conditions"),he.venues[t.conditions.venue].name+"  /  "+he.weather[t.conditions.weather].name+" ›"),Pe(G("#mountain"),Kt?"峠編 ›":"峠・周回 ›"),G("#hud").classList.toggle("practice",!Kt),G("#hud").classList.toggle("testing",Jt),G("#mountain").hidden=Jt,Pe(G("#cars b"),Jt?"再調整":"車種選択"),G("#cars").setAttribute("aria-label",Jt?"試走を終えて再調整":"車種選択"),Pe(G(".rival b"),f?.driver??"RIVAL"),Pe(G("#cars span"),n.spec.name),G("#point").style.left=n.spec.optimalRpm/90+"%",Pe(G("#shiftPoint b"),uc.format(n.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((u,g)=>u.classList.toggle("red",g*1e3>=n.spec.redline)),document.querySelectorAll(".segments").forEach(u=>Array.from(u.children).forEach((g,v)=>g.classList.toggle("red",v*9e3/54>=n.spec.redline))),t.phase==="countdown"&&(G("#settings").innerHTML=Wh,G("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",l=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=a?"green":o?"count":"",this.lights.forEach((f,u)=>f.className=a||o&&u<4+Math.floor(t.time)?"on":""),Pe(this.status,l));const c=a&&n.gear<n.spec.gears.length&&n.rpm>n.spec.optimalRpm-470&&!n.shifting&&!n.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",n.rpm>=n.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||n.shifting>0),t.mode!=="beginner"?(Pe(G("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Pe(G("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Pe(G("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":n.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&n.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":a&&n.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&n.speed<1?"アクセルを長押し":"";Pe(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",G("#rush").style.opacity=String(Math.max(0,(n.speed-27)/90))}}const Kr=-1,xo=-2,Mo=-3,Mn=[...Ch].sort((i,t)=>i.year-t.year).concat(Ss,dr,ua),jr=i=>Ss.some(t=>t.id===i.id)?Kr:dr.some(t=>t.id===i.id)?xo:ua.some(t=>t.id===i.id)?Mo:Math.floor(i.year/10)*10,Ki=[...new Set(Mn.map(jr))];class Gu{constructor(t,e,n,s){F(this,"view");F(this,"finish");F(this,"click");F(this,"trial");F(this,"page",document.createElement("section"));F(this,"road",!1);F(this,"swap");F(this,"previewCar",Mn[0]);F(this,"index",0);F(this,"confirmBuy",!1);F(this,"activeEra",0);F(this,"lastSeen",new Map);F(this,"angle",.954);F(this,"elevation",2.225);F(this,"lastY",0);F(this,"spinning",!1);F(this,"lastDraw",0);F(this,"pointer",-1);F(this,"last",0);F(this,"dirty",!0);F(this,"canvas");F(this,"opened",!1);this.view=t,this.finish=e,this.click=n,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div>`,G("#game").append(this.page),G("#exitCars").onclick=()=>this.close(!1),G("#chooseCar").onclick=()=>this.close(!0),G("#tryCar").onclick=()=>{!Kt||!gi(Mn[this.index].id)||(this.close(!0),this.trial())},G("#turnL").onclick=()=>this.rotate(-Math.PI/4),G("#turnR").onclick=()=>this.rotate(Math.PI/4),G("#autoSpin").onclick=()=>this.spin(!this.spinning),G("#resetView").onclick=()=>this.resetView(),G("#turn").querySelectorAll("[data-angle]").forEach(r=>r.onclick=()=>{this.resetView(),this.angle=Number(r.dataset.angle)*Math.PI/180});for(const r of Ki){const a=document.createElement("button");a.textContent=r===Kr?"SHOW":r===xo?"CLASSIC":r===Mo?"FUTURE":r+"s",a.setAttribute("aria-label",r===Kr?"モーターショーのコンセプトカー":r===xo?"クラシックカー":r===Mo?"未来のGTコンセプト":r+"年代"),a.onclick=()=>{this.showEra(r),a.blur()},G("#eras").append(a)}this.canvas=G("#spinZone"),this.canvas.onpointerdown=r=>{this.pointer===-1&&(this.spin(!1),this.lastY=r.clientY,this.pointer=r.pointerId,this.last=r.clientX,this.canvas.setPointerCapture(r.pointerId))},this.canvas.onpointermove=r=>{r.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(r.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=r.clientY,this.rotate((r.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=r.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",r=>{if(this.opened&&["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(r.code)){if(r.stopImmediatePropagation(),r.preventDefault(),r.repeat)return;if(r.code==="KeyQ"&&this.rotate(-Math.PI/4),r.code==="KeyE"&&this.rotate(Math.PI/4),r.code==="KeyT"&&this.spin(!this.spinning),r.code==="Home"&&this.resetView(),r.code==="Escape"&&this.close(!1),(r.code==="Enter"||r.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),r.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),r.code==="ArrowUp"||r.code==="ArrowDown"){const a=Ki.indexOf(this.activeEra)+(r.code==="ArrowDown"?1:-1);this.showEra(Ki[(a+Ki.length)%Ki.length])}(r.code==="ArrowLeft"||r.code==="ArrowRight")&&this.set((this.index+Mn.length+(r.code==="ArrowLeft"?-1:1))%Mn.length)}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),G("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=G("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,n=!1,s){if(this.swap=s,this.road=n,this.opened=!0,this.page.hidden=!1,G("#hud").hidden=!0,G("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",Kt),e)return this.set(Math.max(0,Mn.findIndex(r=>r.id===e)));if(t)return this.showEra(Kr);this.set(Math.max(0,Mn.findIndex(r=>at.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??Mn.findIndex(e=>jr(e)===t))}tabs(t){this.activeEra=t,Array.from(G("#eras").children).forEach((n,s)=>n.setAttribute("aria-pressed",String(t===Ki[s])));const e=G("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),Mn.forEach((n,s)=>{if(jr(n)!==t)return;const r=document.createElement("button");r.dataset.id=n.id,Kt&&r.classList.toggle("eligible",!this.road&&Es(n.id)),r.style.setProperty("--body-color",n.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(n.id)}"><div><small>${Kt?gi(n.id)?"所有済み":"¥"+Oi(n.id).toLocaleString():n.year+" / "+n.drive}</small><strong>${n.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=Mn[t],n=Un(ra(e.id),e),s=ga(e.id);this.previewCar=n;const r=jr(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),G("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+Mn.length;const a=Oi(e.id),o=G("#chooseCar"),l=gi(e.id);G("#tryCar").hidden=!Kt||!l,o.disabled=!l&&at.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-at.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),Kt?(G("#carCount").textContent="¥"+at.cash.toLocaleString(),G("#garage header span").textContent="所有 "+at.collection.length+" 台"):G("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(G("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),G("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${r<0?"<small>ゲーム仕様</small>":""}${ra(e.id).tireWidth!=="stock"?"<small>幅 "+n.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${Kt&&!this.road&&yn()?"<em>"+(Es(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(gi(e.id)?"所有済み":"¥"+Oi(e.id).toLocaleString())+"<br>"+yn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",n.drive,"純正"+e.gears.length+"速 / 装着"+n.gears.length+"速"],["排気量",n.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(n.hp),"HP"],["最大トルク",Lh(n),"Nm"],["車両重量",n.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",fa(n).toFixed(2),"kg/HP"],["シフト目安",n.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?vi(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){if(this.spinning){const t=performance.now(),e=t-this.lastDraw;if(e<30&&!this.dirty)return;this.angle+=Math.min(72,e)*413e-6,this.lastDraw=t}else if(!this.dirty)return;this.view.preview(this.previewCar,this.angle,this.elevation),this.dirty=!1}close(t){const e=Mn[this.index];if(t&&!gi(e.id)){if(at.cash<Oi(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,G("#chooseCar").textContent="¥"+Oi(e.id).toLocaleString()+" で購入を確定";return}if(!Tu(e.id))return}else t&&!this.swap&&Sl(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,G("#hud").hidden=!1,G("#shade").hidden=!1;const n=this.swap;this.swap=void 0,n?n.finish(t?e.id:void 0):this.finish()}}const Hu="./previews/shiden.webp",Vu="./previews/fuji.webp",Wu="./previews/kiri.webp",Xu="./previews/nagi.webp",qu="./previews/anzu.webp",$u="./previews/yoimi.webp",Yu="./previews/hakurei.webp",Ku="./previews/kagero.webp",ju="./previews/homura.webp",Zu="./previews/wakaba.webp",Ju="./previews/ibuki.webp",Qu="./previews/akari.webp",t0="./previews/seto.webp",e0="./previews/enrai.webp",n0="./previews/momo.webp",i0="./previews/reika.webp",s0="./previews/sora.webp",r0="./previews/hayate.webp",a0="./previews/tsuki.webp",o0="./previews/guren.webp",l0="./previews/aerolithe.webp",c0="./previews/firebird.webp",h0="./previews/marzal.webp",d0="./previews/rx500.webp",u0="./previews/hpx.webp",f0="./previews/blitzen.webp",p0="./previews/s76.webp",m0="./previews/t35.webp",g0="./previews/ssk.webp",v0="./previews/blower.webp",_0="./previews/lumen.webp",x0="./previews/altair.webp",M0="./previews/astra.webp",y0="./previews/halo.webp",b0="./previews/zenith.webp",Xh={shiden:Hu,fuji:Vu,kiri:Wu,nagi:Xu,anzu:qu,yoimi:$u,hakurei:Yu,kagero:Ku,homura:ju,wakaba:Zu,ibuki:Ju,akari:Qu,seto:t0,enrai:e0,momo:n0,reika:i0,sora:s0,hayate:r0,tsuki:a0,guren:o0,aerolithe:l0,firebird:c0,marzal:h0,rx500:d0,hpx:u0,blitzen:f0,s76:p0,t35:m0,ssk:g0,blower:v0,lumen:_0,altair:x0,astra:M0,halo:y0,zenith:b0};class S0{constructor(t,e,n,s){F(this,"host");F(this,"drive");F(this,"back");F(this,"swap");F(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=n,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){yl(!1);const n=bl();this.setVisible(!0);const s=n.map((r,a)=>{const o=un(r),l=Un(ra(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===at.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${o.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${Xh[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${fa(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${Qn.length}台から入れ替え可能</span><span>セーブ 0${Ne}　/　練習用</span></footer>
      </div>`,G("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{Sl(n[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,n[a],()=>this.open(t,a))}),this.choices[e??n.indexOf(at.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const w0=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],E0=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],qh=w0,$h=E0;function T0(i,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(i.minDrift??0)&&(i.limit===null||t.total<=i.limit)&&(i.maxHits===null||t.hits<=i.maxHits)}const A0='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',R0='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',C0='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',Pa=i=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i+"</svg>",P0=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span></div>
    <button class="episode" id="storyDrag">${Pa(A0)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${Pa(R0)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${Pa(C0)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class L0{constructor(t,e){F(this,"page",document.createElement("section"));F(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=P0,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new S0(this.page,t,()=>this.open(),(n,s,r)=>{e(n,s,()=>{this.open(),r()})}),G("#storyDrag").onclick=()=>t("drag"),G("#storyRoad").onclick=()=>t("road"),G("#storyRally").onclick=()=>t("rally"),G("#practiceRally").onclick=()=>this.picker.open("practiceRally"),G("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),G("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),G("#slotList").onclick=n=>{const s=n.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",n=>{if(!(!this.active||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),!n.repeat)){if(this.picker.active)return this.picker.key(n);["Digit1","Digit2","Digit3"].includes(n.code)&&this.select(Number(n.code.slice(-1))),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(n.preventDefault(),this.select(1+(Ne-1+(n.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Eu(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=hc(Ne),e=(n,s)=>n>=s.length?"全章クリア　/　クリア後の世界":(n?"続きから　":"")+"第"+(n+1)+"章　"+s[n].title;G("#dragHeadline").textContent=e(t.chapter,he.stages),G("#rallyHeadline").textContent=e(kh(),qh),G("#roadHeadline").textContent=e(t.roadChapter,$h),G("#slotList").innerHTML=[1,2,3].map(n=>{const s=hc(n),r=un(s.car);return`<button data-slot="${n}" aria-pressed="${n===Ne}"><strong>0${n}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),G("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,G("#game").hidden=!1}}const I0="Feature",D0={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},U0={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},Yh={type:I0,properties:D0,geometry:U0},hn=2240,La=Math.PI*2,fc=63710088e-1*Math.PI/180,pc=Yh.geometry.coordinates;function N0(i,t){return Math.hypot(t.x-i.x,t.z-i.z)}function mc(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+N0(i[e-1],i[e]));return t}function gc(i,t,e){let n=0,s=t.length-1;for(;s-n>1;){const l=n+s>>1;t[l]<=e?n=l:s=l}const r=i[n],a=i[s],o=(e-t[n])/(t[s]-t[n]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function F0(){const[i,t]=pc[0],e=fc*Math.cos(t*Math.PI/180),n=pc.map(([w,M])=>({x:(w-i)*e,z:(t-M)*fc})),s=mc(n),r=s.at(-1);let a=0,o=0;for(let w=1;w<n.length;w++){const M=s[w]-s[w-1];M>o&&(o=M,a=(s[w]+s[w-1])/2)}const l=Array.from({length:hn},(w,M)=>gc(n,s,(a+M*r/hn)%r)),c=24,h=Array.from({length:c*2+1},(w,M)=>Math.exp(-.5*((M-c)/8)**2)),d=h.reduce((w,M)=>w+M,0),f=l.map((w,M)=>{let _=0,S=0;for(let R=0;R<h.length;R++){const L=l[(M+R-c+hn)%hn];_+=L.x*h[R],S+=L.z*h[R]}return{x:_/d,z:S/d}});f.push(f[0]);const u=mc(f),g=u.at(-1),v=hn/g,m=Array.from({length:hn},(w,M)=>gc(f,u,M/v)),p=m.map((w,M)=>{const _=m[(M+hn-1)%hn],S=m[(M+1)%hn];return Math.atan2(S.x-_.x,_.z-S.z)}),y=p[0],E=p.map((w,M)=>{if(M===0)return 0;const _=w-p[M-1];return Math.atan2(Math.sin(_),Math.cos(_))});for(let w=1;w<E.length;w++)E[w]+=E[w-1];const x=m[0],P=Math.cos(y),b=Math.sin(y),T=m.map(({x:w,z:M},_)=>{const S=_===0?E[hn-1]-La:E[_-1],R=_===hn-1?La:E[_+1],L=v*(w-x.x),A=v*(M-x.z);return{x:L*P+A*b,z:-L*b+A*P,y:0,heading:E[_],grade:0,k:(R-S)/2}});return T.push({...T[0],heading:La}),T}const wl=F0();function k0(){const i=[];let t=0,e=0,n=0;for(let s=0;s<=hn;s++){const r=wl[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-n>12||a&&!o)&&(n-t>=8&&Math.abs(e)>=.0022&&i.push({start:t,end:n+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),n=s)}return i}const O0=k0(),Kh=1800,vc=5.6,ks=4.8,B0=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],yo=B0.map(([i,t,e])=>({start:i,end:i+t,k:e*Math.PI/180/(t-19)}));function _c(i){for(const{start:t,end:e,k:n}of yo){if(i<=t||i>=e)continue;const s=Math.min(1,Math.min(i-t,e-i)/19);return n*s**2*(3-2*s)}return 0}function xc(i){return .005+.023*Math.sin(i/80)+.014*Math.sin(i/39)+.01*Math.cos(i/21)}function z0(){const i=[];let t=0,e=0,n=0,s=0;for(let r=0;r<=Kh;r++){i.push({x:t,y:e,z:n,heading:s,k:_c(r),grade:xc(r)});const a=xc(r+.5),o=1/Math.hypot(1,a),l=_c(r+.5)*o;t+=o*Math.sin(s+l/2),e+=o*a,n-=o*Math.cos(s+l/2),s+=l}return i}const G0=z0(),bi=1500,El=1200,H0=3.9,Ge=(i,t,e)=>Math.min(e,Math.max(t,i)),V0=i=>i*i*(3-2*i),W0=3,jh=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],Mc=[[104,126,100],[268,82,-44],[396,164,124]],Zh=[...Mc,...Mc.map(([i,t,e])=>[i+El/2,t,e])];function yc(i,t=!1){for(const[e,n,s]of t?Zh:jh){const r=Math.min(i-e,e+n-i);if(r<=0)continue;const a=Math.min(23,t?Math.round(n*.2):n*.2);return s*Math.PI/180/(n-a)*V0(Math.min(r/a,1))}return 0}function bc(i){return .071+.024*Math.sin(i/121)+.016*Math.cos(i/52)+.007*Math.sin(i/26)}function Jh(i=!1){const t=[];let e=0,n=0,s=0,r=0;for(let a=0;a<=(i?El:bi);a++){const o=yc(a,i),l=i?0:bc(a);t.push({x:e,y:n,z:s,k:o,grade:l,heading:r});const c=i?0:bc(a+.5),h=1/Math.hypot(1,c),d=yc(a+.5,i)*h;e+=h*Math.sin(r+d/2),n+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const Qh=Jh(),X0=Jh(!0);function ur(i){return i==="east"?wl:i==="bay"?X0:i==="rally"?G0:Qh}const q0=Qh[bi].y;function ti(i,t){const e=ur(t),n=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(i/n):0,o=s?i-a*n:n-i,l=Ge(Math.floor(o),0,n-1),c=o-l,h=e[l],d=e[l+1],f=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+a*Math.PI*2,grade:f*(h.grade+(d.grade-h.grade)*c),k:f*(h.k+(d.k-h.k)*c)}}function $0(i,t=0){const{chassis:e,mass:n}=i,s=pa(i),r=n*e.yawRadius**2,a=Ge(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=i.grip*ws(i,bs[t])*e.cornerGrip*(1265/n)**.275*bs[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*l,braking:Math.min(9.81*o,e.brakeForce/n)}}class Y0{constructor(t,e,n=0,s=!0){F(this,"spec");F(this,"direction");F(this,"weather");F(this,"assisted");F(this,"loop");F(this,"lapLength");F(this,"length");F(this,"car");F(this,"setup");F(this,"phase","ready");F(this,"time",0);F(this,"progress",0);F(this,"offset",0);F(this,"headingError",0);F(this,"yaw",0);F(this,"lateral",0);F(this,"wheelAngle",0);F(this,"steering",0);F(this,"contact",0);F(this,"hits",0);F(this,"peakG",0);F(this,"vmax",0);F(this,"slide",0);F(this,"gas",0);F(this,"brake",0);F(this,"driftAngle",0);F(this,"drifting",!1);F(this,"driftPoints",0);F(this,"driftBonus",0);F(this,"line");F(this,"lock",0);F(this,"climbThrottle",1);F(this,"impacted",!1);F(this,"driftCornerMetres",0);F(this,"driftCorner",-1);F(this,"eastSpeedPlan");F(this,"events",[]);F(this,"splits",[]);F(this,"turns");this.spec=t,this.direction=e,this.weather=n,this.assisted=s;const r=bs[n],a=e==="rally"?.91:1;this.car=new vo(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=$0(t,n),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",this.loop||(this.offset=-1.95),this.lapLength=e==="east"?hn:e==="bay"?El:e==="rally"?Kh:bi,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?O0:e==="rally"?yo:(e==="bay"?Zh:jh).map(([c,h])=>{const d=e==="down"?bi-c-h:c;return{start:d,end:d+h,k:ti(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(bs[n].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),n=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs(wl[a%this.lapLength].k);r=Math.min(r+2*s,n/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?bi-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return ti(this.progress,this.direction)}get total(){return this.time+this.hits*W0-this.driftBonus}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const n=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*n),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const n=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=Ge(e.brake,0,1),this.gas=Ge(e.gas,0,1)*(1-this.brake),this.steering+=(Ge(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=n.speed,o=this.phase==="running",l=this.direction==="rally",c=l&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&n.speed<11;this.climbThrottle=d?Ge(this.climbThrottle+(.15-n.slip)*t*2.8,.16,1):1;const f=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),u=this.assisted&&Math.abs(r.k)>.001?f:1,g=c?.17:0;if(n.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*u,g),lateral:this.lateral}),!o)return;if(l&&Math.abs(this.offset)>ks){const nt=Ge((Math.abs(this.offset)-ks)/(vc-ks),0,1);n.speed*=Math.exp(-t*(.24+.66*nt))}const v=(a+n.speed)*.5,m=this.setup,p=this.spec.chassis.wheelbase,y=m.grip/Math.hypot(1,r.grade),E=pa(this.spec),x=Math.sign(this.driftAngle),P=this.steering*x<-.12;if(l){const nt=Ge(this.steering*2.2,-1,1),st=c&&v>6&&Math.abs(nt)>.22,ct=!c&&v>7&&Math.abs(this.driftAngle)>.11&&Math.abs(r.k)>.004&&Math.sign(r.k)===x&&P,Tt=st?nt*(.31+E.rearTorque*.12):ct?x*(.19+this.gas*.075):0,Gt=st?8:Tt?5:4.8;this.driftAngle+=(Tt-this.driftAngle)*(1-Math.exp(-t*Gt)),this.drifting=v>7&&Math.abs(this.driftAngle)>=.145}const b=Ge((n.accel+9.81*r.grade)/y,-1,1),T=b**2*(b<0?.9:.93-.39*E.rearTorque),w=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),M=y*Math.sqrt(Math.max(.085,1-T))*(1-n.slip*.21)*(w&&P?1.1:1),_=ti(this.progress+Math.min(12,v*.24),this.direction),S=Math.min(.42,1.48*p*y/Math.max(145,v**2));let R=Math.tan(S*this.steering+this.driftAngle*.36)/p;if(this.assisted){const nt=_.k/(1-_.k*this.offset),st=Math.max(5.6,v*.58),ct=Math.abs(e.steer)<.055?0:Ge(e.steer,-1,1),Tt=this.line??this.offset,Gt=l&&(c||this.drifting),Z=Math.min(v*.32,4.5)*ct*t*(Gt?.16:1),H=l?ks+.25:3.05;this.line=Ge(Tt+Z,-H,H);const J=(this.line-Tt)/Math.max(.001,t*v),_t=2.08*(this.line-this.offset)/st**2+(1.33*J-2.28*this.headingError)/st;R=nt+_t}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(R+=this.driftAngle*.12/Math.max(8,v)),this.wheelAngle=Ge(Math.atan(p*R),-.49,.49);const L=v*Math.tan(this.wheelAngle)/p,A=M/Math.max(v,.7),D=m.response*(1+v/99)*(1+Math.max(0,b)*(.24-.2*E.rearTorque));this.yaw+=(Ge(L,-A,A)-this.yaw)*(1-Math.exp(-t/D)),this.yaw=Ge(this.yaw,-A,A),this.lateral=v*this.yaw,this.slide=Ge(Math.max((Math.abs(L)-A)*v/y,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,n.speed);const N=v*Math.cos(this.headingError)/(1-r.k*this.offset),V=N/Math.hypot(1,r.grade);this.headingError=Ge(this.headingError+(this.yaw-r.k*V)*t,-.68,.68),this.offset+=v*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const k=l?vc:H0;if(Math.abs(this.offset)>k){const nt=Math.sign(this.offset);this.impacted||(n.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),n.speed*=Math.exp(-1.15*t),this.offset=nt*k,this.headingError=-nt*.082,this.yaw=r.k*n.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<k-.46&&(this.impacted=!1);if(l&&w&&P&&!c&&this.gas>.25&&v>8.5&&this.contact===0&&Math.abs(this.offset)<ks-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const nt=yo.findIndex(({start:Tt,end:Gt})=>this.progress>=Tt&&this.progress<Gt);this.driftCorner!==nt&&(this.driftCorner=nt,this.driftCornerMetres=0);const st=Math.min(N*t,48-this.driftCornerMetres),ct=Ge((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=st,this.driftPoints+=st*(2+5*ct),this.driftBonus+=st*(.007+.014*ct)}this.progress+=N*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(N,.001),this.progress=this.length,this.phase="finished");const K=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=K&&this.splits.push(this.time-(this.progress-K)/Math.max(N,.001))}}const Os=i=>{const t=Math.round(Math.max(0,i)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},td=i=>[Math.round((i.x*.7-i.z*.714)*.1),Math.round((i.z*.7+i.x*.714)*.1)],Ia={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function K0(i){const e=ur(i).filter((a,o)=>o%5===0).map(td),n=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...n)-6,Math.min(...s)-6,Math.max(...n)-Math.min(...n)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const j0=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pSound"></button><button id="pPause" aria-label="一時停止">${Wh}</button><button id="pLeave">タイトル</button></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class Z0{constructor(t,e,n){F(this,"view");F(this,"audio");F(this,"actions");F(this,"active",!1);F(this,"paused",!1);F(this,"page",document.createElement("section"));F(this,"run");F(this,"direction","up");F(this,"weather",0);F(this,"assist",!0);F(this,"budget",0);F(this,"acc",0);F(this,"keys",new Set);F(this,"touches",new Map);F(this,"padState",0);F(this,"padPresent",!1);F(this,"stageIndex",-1);F(this,"rallyBook",!1);F(this,"best",0);F(this,"bubbles");F(this,"dots");this.view=t,this.audio=e,this.actions=n,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=j0,G("#game").append(this.page),this.bubbles=new Hh(G("#pLive"),"road"),G("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(Yh));const s=(r,a)=>{G("#p"+r).onclick=()=>{this.audio.unlock(),a()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),n.cars()});for(const[r,a]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=a,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Jt?this.official():this.brief()),s("Home",()=>this.exit()),s("Continue",()=>{G("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Jt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const a=G("#p"+r);a.onpointerdown=o=>{o.button!==0||this.paused||(o.preventDefault(),a.setPointerCapture(o.pointerId),this.touches.set(o.pointerId,r),r==="Gas"&&this.start())},a.onpointermove=o=>{if(!this.touches.has(o.pointerId))return;const l=a.parentElement.getBoundingClientRect(),c=(o.clientX-l.left)/l.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&o.clientY<l.top+l.height*.09){this.touches.set(o.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(o.pointerId,h?c<.45?"Left":c>.55?"Right":"":c<.46?"Brake":"Gas")},a.onpointercancel=a.onpointerup=a.onlostpointercapture=o=>{this.touches.delete(o.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const a=r.code;if(!G("#pBrief").hidden){a==="Tab"&&(r.preventDefault(),G(r.target===G("#pContinue")?"#pHome":"#pContinue").focus({preventScroll:!0})),a==="Escape"&&this.exit(),a==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),G("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(a)&&!(a==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(a==="KeyR")return this.retry();if(a==="KeyM")return this.sound();if(a==="KeyP"||a==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Jt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){a==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(a),["Space","KeyW","ArrowUp","Enter"].includes(a)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get book(){return this.rallyBook?qh:$h}get progress(){return this.rallyBook?kh():wu()}get stage(){return Kt?this.book[this.stageIndex]:void 0}bestKey(){return Oh(["nr-pass-v1",Kt?"story":"free",at.car,this.direction,this.weather,+this.assist].join("-"))}sound(){this.actions.sound(),G("#pSound").innerHTML=aa(at.muted),G("#pSound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=Kt&&t==="rally",this.stageIndex=Kt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(Kt?0:Gi().weather),this.active=!0,this.reset(),Kt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,er(!1),this.actions.tune()}official(){er(!1),this.reset()}setup(){if(Jt)return this.tune();if(Kt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,n=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");G("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${n}</div>
      <b>${t?Ia[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+he.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${un(at.car).name}　/　所有 ${at.collection.length} 台　　所持金 ¥${at.cash.toLocaleString("ja-JP")}</div>`,G("#pBrief").hidden=!1,G("#pContinue").focus({preventScroll:!0})}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),G("#pBrief").hidden=!0,G("#pChapter").hidden=!t,G("#pLeave").textContent=G("#pExit").textContent=Jt?"本番に戻る":"タイトル",G("#pAgain").textContent=Jt?"再試走":"リトライ",G("#pCars").disabled=Jt,G("#pTune").textContent=Jt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),G("#pDrift").hidden=G("#pHand").hidden=!e,G(".p-course").hidden=!!t||this.rallyBook,G("#pWeather").hidden=!!t,t&&(G("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Jt&&t&&(G("#pChapter").textContent="試走中　／　賞金・記録なし"),G("#pSetup").textContent=Jt?"チューニング":t?"走行準備へ":"コース設定",G("#pAgain").hidden=!1,G("#hud").hidden=G("#shade").hidden=G("#rush").hidden=!0,G("#pLive").hidden=G("#pDialog").hidden=G("#pPause").hidden=!0,G("#pLeave").hidden=G("#pStart").hidden=!1,this.acc=0,this.budget=1;const n=this.run=new Y0(Un(at.tuning,un(at.car)),this.direction,this.weather,this.assist);G("#pMap").innerHTML=K0(this.direction),this.dots=this.page.querySelector("#carDot"),G("#pTitle").textContent=(Jt?"試走　":"")+Ia[this.direction],G("#pMode").textContent=(Jt?"試走　":Kt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":n.loop?"CIRCUIT　 /　"+(n.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[a,o]of[["Hill",!n.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])G("#p"+a).setAttribute("aria-pressed",String(o));G("#pCredit").hidden=this.direction!=="east",G("#pDirection").hidden=n.loop||!!t||e;const s=n.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}G("#pSound").innerHTML=aa(at.muted),G("#pSound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ"),G("#pCars").textContent=s.name+(Jt?"":"　›"),G("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+fa(s).toFixed(2)+" kg/HP　回頭 "+Math.round(n.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",G("#pBest").textContent="BEST　"+(this.best?Os(this.best):"—"),G("#pRoute").textContent=(e?"RALLY SS":n.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+he.weather[this.weather].name,G("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(q0)+" m",G("#pWeather").textContent="天候　"+he.weather[this.weather].name+" ›",G("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",n.loop),G("#pClock").textContent=Os(0),this.pin(this.page.querySelector("#destination"),r||e?n.lapLength:0),this.update()}help(){if(this.direction==="rally"){G("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"旋回中にアクセルを上へ / Shift")+"<br>逆に切って加速でタイム短縮";return}G("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),G("#hud").hidden=G("#shade").hidden=G("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!G("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),G("#pStart").hidden=G("#pLeave").hidden=!0,this.page.classList.add("live"),G("#pLive").hidden=G("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){this.clear(),!(this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")&&(this.paused=!0,this.audio.pause(!0),G("#pDialog").hidden=G("#pResume").hidden=!1,G("#pSummary").innerHTML="<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2>")}resume(){this.audio.pause(!1),this.paused=!1,G("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,n=this.stage,s=!!n&&T0(n,t),r=!Jt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?at.rallyChapter++:at.roadChapter++);const a=Kt&&!Jt?he.rewards[this.direction]+(t.hits===0?he.rewards.clean:0)+(r?n.bonus:0):0;n&&this.progress>this.stageIndex&&(G("#pAgain").hidden=!0,G("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),at.cash+=a;const o=Jt?Fh(this.bestKey(),t.total):null;let l=Jt||Nn();if(e&&!Jt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}G("#pDialog").hidden=!1,G("#pResume").hidden=!0,G("#pSummary").innerHTML=`<small>${Jt?"TEST RUN":e?"NEW BEST":"FINISH"}　/　${Ia[this.direction]}　${t.direction==="rally"?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　${he.weather[t.weather].name}</small>
      <h2>${Os(t.total)}</h2>
      <p>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</p>
      <div>走行 ${Os(t.time)}　＋　接触 ${t.hits} 回（${3*t.hits} 秒）</div>
      ${t.direction==="rally"?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt　−"+t.driftBonus.toFixed(3)+" 秒</div>":""}
      ${n?'<div class="road-goal">'+(s?Jt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+n.goal+"</div>":""}
      <div class="p-prize">${Jt?"試走結果　／　賞金・章・本番記録に影響なし":Kt?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ"}</div>
      <div>最高 ${Math.round(t.vmax*3.6)} km/h　最大横G ${t.peakG.toFixed(2)}</div>
      <p>${t.direction==="rally"?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　${t.splits.map((c,h)=>(c-(t.splits[h-1]||0)).toFixed(2)).join("　/　")} 秒</p>
      <p>${Jt?o?"前回の試走比　"+(t.total>=o?"+":"")+(t.total-o).toFixed(3)+" 秒":"初回試走":l?this.best?"前のベスト比　"+(t.total>=this.best?"+":"")+(t.total-this.best).toFixed(3)+" 秒":"初記録":"この環境では記録を保存できません"}</p>
      <p>${t.direction==="rally"&&t.driftPoints<(n?.minDrift??1)?"コーナーでサイドを一瞬引き、逆方向に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう"}</p>`}pin(t,e){const[n,s]=td(ur(this.direction)[Math.round(e)]);t.setAttribute("cx",String(n)),t.setAttribute("cy",String(s))}update(){const t=this.run,e=t.at,n=t.car,s=(l,c)=>{const h=G("#p"+l);h.textContent!==c&&(h.textContent=c)};if(this.pin(this.dots,t.position),G("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t);const r=t.bend,a=t.advice,o=a.brake;G("#pNavi").classList.toggle("braking",o),s("Navi b",r?r.k>0?"↱":"↰":"⚑"),s("Navi span",r?(o?"ブレーキ":a.dist?a.dist+" m":"旋回中")+"　"+a.limit+" km/h":"FINISH"),s("Clock",Os(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"&&(G("#pDrift").classList.toggle("on",t.drifting),s("Drift label",t.drifting?"DRIFT !":"DRIFT"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),G("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"),s("Gear","AT "+n.gear),s("Speed",String(Math.round(n.speed*3.6))),G("#pRev i").style.width=Math.min(100,100*n.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":t.drifting?"DRIFT":t.slide>.35?"SLIDE":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(f=>!!f&&f.connected&&f.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=f=>t?.buttons[f]?.value||0,n=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=n&~this.padState;this.padState=n,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(f,...u)=>u.some(g=>this.keys.has(g))||Array.from(this.touches.values()).includes(f),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[f,u]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])G("#p"+f).classList.toggle("held",u);return{gas:h,brake:d,steer:o,handbrake:c}}frame(t){const e=G("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},n=this.run,s=!this.paused&&(n.phase==="running"||n.phase==="countdown");if(s){this.acc+=t;const l=Math.ceil(-n.time);for(;this.acc>=1/120;)n.step(1/120,e),this.acc-=1/120;l>0&&Math.ceil(-n.time)<l&&this.audio.beep(n.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||n.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&n.progress===n.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(n,a,s),!s)return;if(this.update(),n.progress===n.length)return this.finish();const o=n.car;this.audio.update({rpm:o.rpm,speed:o.speed,throttle:n.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{lateral:n.lateral,brake:n.brake,slide:n.slide,weather:n.weather}})}}const Tl="180",J0=0,Sc=1,Q0=2,ed=1,tf=2,Zn=3,Ei=0,nn=1,dn=2,Si=0,xs=1,oa=2,wc=3,Ec=4,ef=5,Bi=100,nf=101,sf=102,rf=103,af=104,of=200,lf=201,cf=202,hf=203,bo=204,So=205,df=206,uf=207,ff=208,pf=209,mf=210,gf=211,vf=212,_f=213,xf=214,wo=0,Eo=1,To=2,Ts=3,Ao=4,Ro=5,Co=6,Po=7,nd=0,Mf=1,yf=2,wi=0,bf=1,Sf=2,wf=3,Ef=4,Tf=5,Af=6,Rf=7,id=300,As=301,Rs=302,Lo=303,Io=304,va=306,ii=1e3,Mi=1001,Do=1002,fn=1003,Cf=1004,_r=1005,Dn=1006,Da=1007,yi=1008,si=1009,sd=1010,rd=1011,nr=1012,Al=1013,Hi=1014,Jn=1015,fr=1016,Rl=1017,Cl=1018,ir=1020,ad=35902,od=35899,ld=1021,cd=1022,Sn=1023,sr=1026,rr=1027,hd=1028,Pl=1029,dd=1030,Ll=1031,Il=1033,Zr=33776,Jr=33777,Qr=33778,ta=33779,Uo=35840,No=35841,Fo=35842,ko=35843,Oo=36196,Bo=37492,zo=37496,Go=37808,Ho=37809,Vo=37810,Wo=37811,Xo=37812,qo=37813,$o=37814,Yo=37815,Ko=37816,jo=37817,Zo=37818,Jo=37819,Qo=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286,Pf=3200,Lf=3201,If=0,Df=1,_i="",Xe="srgb",Cs="srgb-linear",la="linear",me="srgb",ji=7680,Tc=519,Uf=512,Nf=513,Ff=514,ud=515,kf=516,Of=517,Bf=518,zf=519,ll=35044,Ac="300 es",Vn=2e3,ca=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rc=1234567;const js=Math.PI/180,ar=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Dl(i,t){return(i%t+t)%t}function Gf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hf(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Vf(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function Wf(i,t=1){return t-Math.abs(Dl(i,t*2)-t)}function Xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $f(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yf(i,t){return i+Math.random()*(t-i)}function Kf(i){return i*(.5-Math.random())}function jf(i){i!==void 0&&(Rc=i);let t=Rc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zf(i){return i*js}function Jf(i){return i*ar}function Qf(i){return(i&i-1)===0&&i!==0}function tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function np(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ip={DEG2RAD:js,RAD2DEG:ar,generateUUID:ei,clamp:ie,euclideanModulo:Dl,mapLinear:Gf,inverseLerp:Hf,lerp:Zs,damp:Vf,pingpong:Wf,smoothstep:Xf,smootherstep:qf,randInt:$f,randFloat:Yf,randFloatSpread:Kf,seededRandom:jf,degToRad:Zf,radToDeg:Jf,isPowerOfTwo:Qf,ceilPowerOfTwo:tp,floorPowerOfTwo:ep,setQuaternionFromProperEuler:np,normalize:fe,denormalize:In};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==f||c!==u||h!==g){let m=1-o;const p=l*f+c*u+h*g+d*v,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const P=Math.sqrt(E),b=Math.atan2(P,p*y);m=Math.sin(m*b)/P,o=Math.sin(o*b)/P}const x=o*y;if(l=l*m+f*x,c=c*m+u*x,h=h*m+g*x,d=d*m+v*x,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new B,Cc=new pr;class ee{constructor(t,e,n,s,r,a,o,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],E=s[4],x=s[7],P=s[2],b=s[5],T=s[8];return r[0]=a*v+o*y+l*P,r[3]=a*m+o*E+l*b,r[6]=a*p+o*x+l*T,r[1]=c*v+h*y+d*P,r[4]=c*m+h*E+d*b,r[7]=c*p+h*x+d*T,r[2]=f*v+u*y+g*P,r[5]=f*m+u*E+g*b,r[8]=f*p+u*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new ee;function fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){const i=or("canvas");return i.style.display="block",i}const Pc={};function lr(i){i in Pc||(Pc[i]=!0,console.warn(i))}function rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Lc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:la,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const de=ap();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zi;class op{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=or("canvas")),Zi.width=t.width,Zi.height=t.height;const s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lp=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?op.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cp=0;const ka=new B;class ze extends Is{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Mi,s=Mi,r=Dn,a=yi,o=Sn,l=si,c=ze.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ei(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=id;ze.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,x=(u+1)/2,P=(p+1)/2,b=(h+f)/4,T=(d+v)/4,w=(g+m)/4;return E>x&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=T/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=w/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hp extends Is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ul(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pd extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mr{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Mr.subVectors(this.max,Bs),Ji.subVectors(t.a,Bs),Qi.subVectors(t.b,Bs),ts.subVectors(t.c,Bs),oi.subVectors(Qi,Ji),li.subVectors(ts,Qi),Ci.subVectors(Ji,ts);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ci.z,Ci.y,oi.z,0,-oi.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return!Oa(e,Ji,Qi,ts,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,Ji,Qi,ts,Mr))?!1:(yr.crossVectors(oi,li),e=[yr.x,yr.y,yr.z],Oa(e,Ji,Qi,ts,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,xr=new mr,Ji=new B,Qi=new B,ts=new B,oi=new B,li=new B,Ci=new B,Bs=new B,Mr=new B,yr=new B,Pi=new B;function Oa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const up=new mr,zs=new B,Ba=new B;class _a{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ba)),this.expandByPoint(zs.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const $n=new B,za=new B,br=new B,ci=new B,Ga=new B,Sr=new B,Ha=new B;class md{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(za);const r=t.distanceTo(e)*.5,a=-this.direction.dot(br),o=ci.dot(this.direction),l=-ci.dot(br),c=ci.lengthSq(),h=Math.abs(1-a*a);let d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(za).addScaledVector(br,f),u}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){Ga.subVectors(e,t),Sr.subVectors(n,t),Ha.crossVectors(Ga,Sr);let a=this.direction.dot(Ha),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,t);const l=o*this.direction.dot(Sr.crossVectors(ci,Sr));if(l<0)return null;const c=o*this.direction.dot(Ga.cross(ci));if(c<0||l+c>a)return null;const h=-o*ci.dot(Ha);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,s,r,a,o,l,c,h,d,f,u,g,v,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,u,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,u,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,g=c*h,v=c*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,g=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){const f=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),hi.crossVectors(n,ln),hi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),hi.crossVectors(n,ln)),hi.normalize(),wr.crossVectors(ln,hi),s[0]=hi.x,s[4]=wr.x,s[8]=ln.x,s[1]=hi.y,s[5]=wr.y,s[9]=ln.y,s[2]=hi.z,s[6]=wr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],E=n[7],x=n[11],P=n[15],b=s[0],T=s[4],w=s[8],M=s[12],_=s[1],S=s[5],R=s[9],L=s[13],A=s[2],D=s[6],N=s[10],V=s[14],k=s[3],K=s[7],nt=s[11],st=s[15];return r[0]=a*b+o*_+l*A+c*k,r[4]=a*T+o*S+l*D+c*K,r[8]=a*w+o*R+l*N+c*nt,r[12]=a*M+o*L+l*V+c*st,r[1]=h*b+d*_+f*A+u*k,r[5]=h*T+d*S+f*D+u*K,r[9]=h*w+d*R+f*N+u*nt,r[13]=h*M+d*L+f*V+u*st,r[2]=g*b+v*_+m*A+p*k,r[6]=g*T+v*S+m*D+p*K,r[10]=g*w+v*R+m*N+p*nt,r[14]=g*M+v*L+m*V+p*st,r[3]=y*b+E*_+x*A+P*k,r[7]=y*T+E*S+x*D+P*K,r[11]=y*w+E*R+x*N+P*nt,r[15]=y*M+E*L+x*V+P*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*u-n*l*u)+v*(+e*l*u-e*c*f+r*a*f-s*a*u+s*c*h-r*l*h)+m*(+e*c*d-e*o*u-r*a*d+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*c-v*f*c+v*l*u-o*m*u-d*l*p+o*f*p,E=g*f*c-h*m*c-g*l*u+a*m*u+h*l*p-a*f*p,x=h*v*c-g*d*c+g*o*u-a*v*u-h*o*p+a*d*p,P=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,b=e*y+n*E+s*x+r*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=y*T,t[1]=(v*f*r-d*m*r-v*s*u+n*m*u+d*s*p-n*f*p)*T,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*T,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*u-n*l*u)*T,t[4]=E*T,t[5]=(h*m*r-g*f*r+g*s*u-e*m*u-h*s*p+e*f*p)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*u+e*l*u)*T,t[8]=x*T,t[9]=(g*d*r-h*v*r-g*n*u+e*v*u+h*n*p-e*d*p)*T,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*u-e*o*u)*T,t[12]=P*T,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*T,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*T,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,v=a*h,m=a*d,p=o*d,y=l*c,E=l*h,x=l*d,P=n.x,b=n.y,T=n.z;return s[0]=(1-(v+p))*P,s[1]=(u+x)*P,s[2]=(g-E)*P,s[3]=0,s[4]=(u-x)*b,s[5]=(1-(f+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+E)*T,s[9]=(m-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const c=1/r,h=1/a,d=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ca)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Vn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ca)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new B,Cn=new we,fp=new B(0,0,0),pp=new B(1,1,1),hi=new B,wr=new B,ln=new B,Dc=new we,Uc=new pr;class ri{constructor(t=0,e=0,n=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mp=0;const Nc=new B,ns=new pr,Yn=new we,Er=new B,Gs=new B,gp=new B,vp=new pr,Fc=new B(1,0,0),kc=new B(0,1,0),Oc=new B(0,0,1),Bc={type:"added"},_p={type:"removed"},is={type:"childadded",child:null},Va={type:"childremoved",child:null};class Ze extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new B,e=new ri,n=new pr,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ee}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Gs,Er,this.up):Yn.lookAt(Er,Gs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Yn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bc),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ze.DEFAULT_UP=new B(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new B,Kn=new B,Wa=new B,jn=new B,ss=new B,rs=new B,zc=new B,Xa=new B,qa=new B,$a=new B,Ya=new Ce,Ka=new Ce,ja=new Ce;class bn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),Kn.subVectors(n,e),Wa.subVectors(t,e);const a=Pn.dot(Pn),o=Pn.dot(Kn),l=Pn.dot(Wa),c=Kn.dot(Kn),h=Kn.dot(Wa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ya.setScalar(0),Ka.setScalar(0),ja.setScalar(0),Ya.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector(Ka,r.y),a.addScaledVector(ja,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),Kn.subVectors(t,e),Pn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Pn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),Xa.subVectors(t,n);const l=ss.dot(Xa),c=rs.dot(Xa);if(l<=0&&c<=0)return e.copy(n);qa.subVectors(t,s);const h=ss.dot(qa),d=rs.dot(qa);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);$a.subVectors(t,r);const u=ss.dot($a),g=rs.dot($a);if(g>=0&&u<=g)return e.copy(r);const v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(rs,o);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return zc.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(zc,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Dl(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return de.workingToColorSpace(We.copy(this),t),Math.round(ie(We.r*255,0,255))*65536+Math.round(ie(We.g*255,0,255))*256+Math.round(ie(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(We.copy(this),e);const n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){de.workingToColorSpace(We.copy(this),t);const e=We.r,n=We.g,s=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Tr);const n=Zs(di.h,Tr.h,e),s=Zs(di.s,Tr.s,e),r=Zs(di.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ae;ae.NAMES=vd;let xp=0;class Ds extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=xs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=So,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xa extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new B,Ar=new Ct;let Mp=0;class pn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}}class _d extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xd extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yp=0;const _n=new we,Ja=new Ze,as=new B,cn=new mr,Hs=new mr,Oe=new B;class Ae extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?xd:_d)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(cn.min,Hs.min),cn.expandByPoint(Oe),Oe.addVectors(cn.max,Hs.max),cn.expandByPoint(Oe)):(cn.expandByPoint(Hs.min),cn.expandByPoint(Hs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),Oe.add(as)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new B,l[w]=new B;const c=new B,h=new B,d=new B,f=new Ct,u=new Ct,g=new Ct,v=new B,m=new B;function p(w,M,_){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,w),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const S=1/(u.x*g.y-g.x*u.y);isFinite(S)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(S),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(S),o[w].add(v),o[M].add(v),o[_].add(v),l[w].add(m),l[M].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,M=y.length;w<M;++w){const _=y[w],S=_.start,R=_.count;for(let L=S,A=S+R;L<A;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const E=new B,x=new B,P=new B,b=new B;function T(w){P.fromBufferAttribute(s,w),b.copy(P);const M=o[w];E.copy(M),E.sub(P.multiplyScalar(P.dot(M))).normalize(),x.crossVectors(b,M);const S=x.dot(l[w])<0?-1:1;a.setXYZW(w,E.x,E.y,E.z,S)}for(let w=0,M=y.length;w<M;++w){const _=y[w],S=_.start,R=_.count;for(let L=S,A=S+R;L<A;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new pn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new we,Li=new md,Rr=new _a,Hc=new B,Cr=new B,Pr=new B,Lr=new B,Qa=new B,Ir=new B,Vc=new B,Dr=new B;class $e extends Ze{constructor(t=new Ae,e=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Qa.fromBufferAttribute(d,t),a?Ir.addScaledVector(Qa,h):Ir.addScaledVector(Qa.sub(e),h))}e.add(Ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Rr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Rr,Hc)===null||Li.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),E=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,P=E;x<P;x+=3){const b=o.getX(x),T=o.getX(x+1),w=o.getX(x+2);s=Ur(this,p,t,n,c,h,d,b,T,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),E=o.getX(m+1),x=o.getX(m+2);s=Ur(this,a,t,n,c,h,d,y,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),E=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,P=E;x<P;x+=3){const b=x,T=x+1,w=x+2;s=Ur(this,p,t,n,c,h,d,b,T,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){const y=m,E=m+1,x=m+2;s=Ur(this,a,t,n,c,h,d,y,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function bp(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ei,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Cr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Lr);const h=bp(i,t,e,n,Cr,Pr,Lr,Vc);if(h){const d=new B;bn.getBarycoord(Vc,Cr,Pr,Lr,d),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,d,new Ct)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,d,new Ct)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new B,materialIndex:0};bn.getNormal(Cr,Pr,Lr,f.normal),h.face=f,h.barycoord=d}return h}class Vi extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(v,m,p,y,E,x,P,b,T,w,M){const _=x/T,S=P/w,R=x/2,L=P/2,A=b/2,D=T+1,N=w+1;let V=0,k=0;const K=new B;for(let nt=0;nt<N;nt++){const st=nt*S-L;for(let ct=0;ct<D;ct++){const Tt=ct*_-R;K[v]=Tt*y,K[m]=st*E,K[p]=A,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=b>0?1:-1,h.push(K.x,K.y,K.z),d.push(ct/T),d.push(1-nt/w),V+=1}}for(let nt=0;nt<w;nt++)for(let st=0;st<T;st++){const ct=f+st+D*nt,Tt=f+st+D*(nt+1),Gt=f+(st+1)+D*(nt+1),Z=f+(st+1)+D*nt;l.push(ct,Tt,Z),l.push(Tt,Gt,Z),k+=6}o.addGroup(u,k,M),u+=k,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function Sp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Md(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const wp={clone:Ps,merge:je};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yd extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new B,Wc=new Ct,Xc=new Ct;class qe extends yd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,ls=1;class Ap extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(os,ls,t,e);s.layers=this.layers,this.add(s);const r=new qe(os,ls,t,e);r.layers=this.layers,this.add(r);const a=new qe(os,ls,t,e);a.layers=this.layers,this.add(a);const o=new qe(os,ls,t,e);o.layers=this.layers,this.add(o);const l=new qe(os,ls,t,e);l.layers=this.layers,this.add(l);const c=new qe(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bd extends ze{constructor(t=[],e=As,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rp extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Si});r.uniforms.tEquirect.value=e;const a=new $e(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Dn),new Ap(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Le extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cp={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new cr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nl extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Pp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new B;class ha{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fl extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cs;const Vs=new B,hs=new B,ds=new B,us=new Ct,Ws=new Ct,Sd=new we,Nr=new B,Xs=new B,Fr=new B,qc=new Ct,eo=new Ct,$c=new Ct;class da extends Ze{constructor(t=new Fl){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pp(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new ha(n,3,0,!1)),cs.setAttribute("uv",new ha(n,2,3,!1))}this.geometry=cs,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),Sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;kr(Nr.set(-.5,-.5,0),ds,a,hs,s,r),kr(Xs.set(.5,-.5,0),ds,a,hs,s,r),kr(Fr.set(.5,.5,0),ds,a,hs,s,r),qc.set(0,0),eo.set(1,0),$c.set(1,1);let o=t.ray.intersectTriangle(Nr,Xs,Fr,!1,Vs);if(o===null&&(kr(Xs.set(-.5,.5,0),ds,a,hs,s,r),eo.set(0,1),o=t.ray.intersectTriangle(Nr,Fr,Xs,!1,Vs),o===null))return;const l=t.ray.origin.distanceTo(Vs);l<t.near||l>t.far||e.push({distance:l,point:Vs.clone(),uv:bn.getInterpolation(Vs,Nr,Xs,Fr,qc,eo,$c,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function kr(i,t,e,n,s,r){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ws.x=r*us.x-s*us.y,Ws.y=s*us.x+r*us.y):Ws.copy(us),i.copy(t),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(Sd)}class Lp extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=fn,h=fn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const no=new B,Ip=new B,Dp=new ee;class Fi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=no.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(no),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(no).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new _a,Up=new Ct(.5,.5),Or=new B;class wd{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],E=r[13],x=r[14],P=r[15];if(s[0].setComponents(c-a,u-h,p-g,P-y).normalize(),s[1].setComponents(c+a,u+h,p+g,P+y).normalize(),s[2].setComponents(c+o,u+d,p+v,P+E).normalize(),s[3].setComponents(c-o,u-d,p-v,P-E).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,u-f,p-m,P-x).normalize();else if(s[4].setComponents(c-l,u-f,p-m,P-x).normalize(),e===Vn)s[5].setComponents(c+l,u+f,p+m,P+x).normalize();else if(e===ca)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=Up.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ed extends Ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new we,cl=new md,Br=new _a,zr=new B;class Td extends Ze{constructor(t=new Ae,e=new Ed){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Yc.copy(s).invert(),cl.copy(t.ray).applyMatrix4(Yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,v=u;g<v;g++){const m=c.getX(g);zr.fromBufferAttribute(d,m),Kc(zr,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)zr.fromBufferAttribute(d,g),Kc(zr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kc(i,t,e,n,s,r,a){const o=cl.distanceSqToPoint(i);if(o<e){const l=new B;cl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Np extends ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ad extends ze{constructor(t,e,n=Hi,s,r,a,o=fn,l=fn,c,h=sr,d=1){if(h!==sr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rd extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new B,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const v=[],m=n/2;let p=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(u,2));function y(){const x=new B,P=new B;let b=0;const T=(e-t)/n;for(let w=0;w<=r;w++){const M=[],_=w/r,S=_*(e-t)+t;for(let R=0;R<=s;R++){const L=R/s,A=L*l+o,D=Math.sin(A),N=Math.cos(A);P.x=S*D,P.y=-_*n+m,P.z=S*N,d.push(P.x,P.y,P.z),x.set(D,T,N).normalize(),f.push(x.x,x.y,x.z),u.push(L,1-_),M.push(g++)}v.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){const _=v[M][w],S=v[M+1][w],R=v[M+1][w+1],L=v[M][w+1];(t>0||M!==0)&&(h.push(_,S,L),b+=3),(e>0||M!==r-1)&&(h.push(S,R,L),b+=3)}c.addGroup(p,b,0),p+=b}function E(x){const P=g,b=new Ct,T=new B;let w=0;const M=x===!0?t:e,_=x===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,m*_,0),f.push(0,_,0),u.push(.5,.5),g++;const S=g;for(let R=0;R<=s;R++){const A=R/s*l+o,D=Math.cos(A),N=Math.sin(A);T.x=M*N,T.y=m*_,T.z=M*D,d.push(T.x,T.y,T.z),f.push(0,_,0),b.x=D*.5+.5,b.y=N*.5*_+.5,u.push(b.x,b.y),g++}for(let R=0;R<s;R++){const L=P+R,A=S+R;x===!0?h.push(A,A+1,L):h.push(A+1,A,L),w+=3}c.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kl extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const E=new B,x=new B,P=new B;for(let b=0;b<e.length;b+=3)u(e[b+0],E),u(e[b+1],x),u(e[b+2],P),l(E,x,P,y)}function l(y,E,x,P){const b=P+1,T=[];for(let w=0;w<=b;w++){T[w]=[];const M=y.clone().lerp(x,w/b),_=E.clone().lerp(x,w/b),S=b-w;for(let R=0;R<=S;R++)R===0&&w===b?T[w][R]=M:T[w][R]=M.clone().lerp(_,R/S)}for(let w=0;w<b;w++)for(let M=0;M<2*(b-w)-1;M++){const _=Math.floor(M/2);M%2===0?(f(T[w][_+1]),f(T[w+1][_]),f(T[w][_])):(f(T[w][_+1]),f(T[w+1][_+1]),f(T[w+1][_]))}}function c(y){const E=new B;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(y),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){const y=new B;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const x=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(x,1-P)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const E=a[y+0],x=a[y+2],P=a[y+4],b=Math.max(E,x,P),T=Math.min(E,x,P);b>.9&&T<.1&&(E<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,E){const x=y*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function g(){const y=new B,E=new B,x=new B,P=new B,b=new Ct,T=new Ct,w=new Ct;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),E.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),b.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),w.set(a[_+4],a[_+5]),P.copy(y).add(E).add(x).divideScalar(3);const S=m(P);v(b,_+0,y,S),v(T,_+2,E,S),v(w,_+4,x,S)}}function v(y,E,x,P){P<0&&y.x===1&&(a[E]=y.x-1),x.x===0&&x.z===0&&(a[E]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.vertices,t.indices,t.radius,t.details)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],a=[],o=new B,l=new we;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ie(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ie(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cd extends ai{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fp extends Cd{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ol(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Gr=new B,io=new Ol,so=new Ol,ro=new Ol;class Pd extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gr.subVectors(s[0],s[1]).add(s[0]),c=Gr);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),io.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),so.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),ro.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(io.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),so.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ro.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(io.calc(l),so.calc(l),ro.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function kp(i,t){const e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function Bp(i,t){return i*i*t}function Js(i,t,e,n){return kp(i,t)+Op(i,e)+Bp(i,n)}function zp(i,t){const e=1-i;return e*e*e*t}function Gp(i,t){const e=1-i;return 3*e*e*i*t}function Hp(i,t){return 3*(1-i)*i*i*t}function Vp(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return zp(i,t)+Gp(i,e)+Hp(i,n)+Vp(i,s)}class Wp extends ai{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xp extends ai{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y),Qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qp extends ai{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $p extends ai{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yp extends ai{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends ai{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y),Js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kp extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(jc(o,l.x,c.x,h.x,d.x),jc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}}var jp=Object.freeze({__proto__:null,ArcCurve:Fp,CatmullRomCurve3:Pd,CubicBezierCurve:Wp,CubicBezierCurve3:Xp,EllipseCurve:Cd,LineCurve:qp,LineCurve3:$p,QuadraticBezierCurve:Yp,QuadraticBezierCurve3:Ld,SplineCurve:Kp});class Ma extends Ae{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,f=new Ct,u=new B,g=new B,v=new B;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let y=0;y<=e;y++){const E=n+y*h*s,x=Math.sin(E),P=Math.cos(E);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*x,d.y=t[b].y,d.z=t[b].x*P,a.push(d.x,d.y,d.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);const T=l[3*b+0]*x,w=l[3*b+1],M=l[3*b+0]*P;c.push(T,w,M)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){const x=E+y*t.length,P=x,b=x+t.length,T=x+t.length+1,w=x+1;r.push(P,b,w),r.push(T,w,b)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.points,t.segments,t.phiStart,t.phiLength)}}class Bl extends kl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bl(t.radius,t.detail)}}class Wi extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*f-a;for(let E=0;E<c;E++){const x=E*d-r;g.push(x,-y,0),v.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const E=y+c*p,x=y+c*(p+1),P=y+1+c*(p+1),b=y+1+c*p;u.push(E,x,b),u.push(x,P,b)}this.setIndex(u),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tn extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new B,f=new B,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],E=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const b=P/e;d.x=-t*Math.cos(s+b*r)*Math.sin(a+E*o),d.y=t*Math.cos(a+E*o),d.z=t*Math.sin(s+b*r)*Math.sin(a+E*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(b+x,1-E),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const E=h[p][y+1],x=h[p][y],P=h[p+1][y],b=h[p+1][y+1];(p!==0||a>0)&&u.push(E,x,b),(p!==n-1||l<Math.PI)&&u.push(x,P,b)}this.setIndex(u),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class En extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new B,d=new B,f=new B;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const v=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const v=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,y=(s+1)*u+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class zl extends Ae{constructor(t=new Ld(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new Ct;let h=new B;const d=[],f=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(u,2));function v(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),y(),p()}function m(E){h=t.getPointAt(E/e,h);const x=a.normals[E],P=a.binormals[E];for(let b=0;b<=s;b++){const T=b/s*Math.PI*2,w=Math.sin(T),M=-Math.cos(T);l.x=M*x.x+w*P.x,l.y=M*x.y+w*P.y,l.z=M*x.z+w*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){const P=(s+1)*(E-1)+(x-1),b=(s+1)*E+(x-1),T=(s+1)*E+x,w=(s+1)*(E-1)+x;g.push(P,b,w),g.push(b,T,w)}}function y(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)c.x=E/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new zl(new jp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Zp extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jp extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ao={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Qp{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const tm=new Qp;class Gl{constructor(t){this.manager=t!==void 0?t:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";const fs=new WeakMap;class Id extends Gl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ao.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=fs.get(a);d===void 0&&(d=[],fs.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=or("img");function l(){h(),e&&e(this);const d=fs.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}fs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),ao.remove(`image:${t}`);const f=fs.get(this)||[];for(let u=0;u<f.length;u++){const g=f[u];g.onError&&g.onError(d)}fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ao.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class hl extends Gl{constructor(t){super(t)}load(t,e,n,s){const r=new ze,a=new Id(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class em extends yd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class nm extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Zc(i,t,e,n){const s=im(n);switch(e){case ld:return i*t;case hd:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case dd:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Uo:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case al:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case si:case sd:return{byteLength:1,components:1};case nr:case rd:case fr:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Hi:case Al:case Jn:return{byteLength:4,components:1};case ad:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);function Dd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const v=d[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`struct PhysicalMaterial {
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p1=`#if defined( USE_POINTS_UV )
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
#endif`,m1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A1=`#ifdef USE_NORMALMAP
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
#endif`,R1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V1=`float getShadowMask() {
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
}`,W1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,Y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:dm,aomap_pars_fragment:um,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:vm,iridescence_fragment:_m,bumpmap_pars_fragment:xm,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Em,color_pars_vertex:Tm,color_vertex:Am,common:Rm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Im,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:km,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Zm,envmap_vertex:Gm,fog_vertex:Hm,fog_pars_vertex:Vm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:$m,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:Jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:a1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:h1,map_fragment:d1,map_pars_fragment:u1,map_particle_fragment:f1,map_particle_pars_fragment:p1,metalnessmap_fragment:m1,metalnessmap_pars_fragment:g1,morphinstance_vertex:v1,morphcolor_vertex:_1,morphnormal_vertex:x1,morphtarget_pars_vertex:M1,morphtarget_vertex:y1,normal_fragment_begin:b1,normal_fragment_maps:S1,normal_pars_fragment:w1,normal_pars_vertex:E1,normal_vertex:T1,normalmap_pars_fragment:A1,clearcoat_normal_fragment_begin:R1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:L1,opaque_fragment:I1,packing:D1,premultiplied_alpha_fragment:U1,project_vertex:N1,dithering_fragment:F1,dithering_pars_fragment:k1,roughnessmap_fragment:O1,roughnessmap_pars_fragment:B1,shadowmap_pars_fragment:z1,shadowmap_pars_vertex:G1,shadowmap_vertex:H1,shadowmask_pars_fragment:V1,skinbase_vertex:W1,skinning_pars_vertex:X1,skinning_vertex:q1,skinnormal_vertex:$1,specularmap_fragment:Y1,specularmap_pars_fragment:K1,tonemapping_fragment:j1,tonemapping_pars_fragment:Z1,transmission_fragment:J1,transmission_pars_fragment:Q1,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:dg,distanceRGBA_vert:ug,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:vg,meshbasic_vert:_g,meshbasic_frag:xg,meshlambert_vert:Mg,meshlambert_frag:yg,meshmatcap_vert:bg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Lg,points_vert:Ig,points_frag:Dg,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:kg},wt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},zn={basic:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:je([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:je([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:je([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:je([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:je([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:je([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:je([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:je([wt.lights,wt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};zn.physical={uniforms:je([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Hr={r:0,b:0,g:0},Di=new ri,Og=new we;function Bg(i,t,e,n,s,r,a){const o=new ae(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function v(E){let x=!1;const P=g(E);P===null?p(o,l):P&&P.isColor&&(p(P,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===va)?(h===void 0&&(h=new $e(new Vi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Ps(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(x.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Di)),h.material.toneMapped=de.getTransfer(P.colorSpace)!==me,(d!==P||f!==P.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new $e(new Wi(2,2),new Je({name:"BackgroundMaterial",uniforms:Ps(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=de.getTransfer(P.colorSpace)!==me,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,f=P.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,x){E.getRGB(Hr,Md(i)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:v,addToRenderList:m,dispose:y}}function zg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(_,S,R,L,A){let D=!1;const N=d(L,R,S);r!==N&&(r=N,c(r.object)),D=u(_,L,R,A),D&&g(_,L,R,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(_,S,R,L),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,S,R){const L=R.wireframe===!0;let A=n[_.id];A===void 0&&(A={},n[_.id]=A);let D=A[S.id];D===void 0&&(D={},A[S.id]=D);let N=D[L];return N===void 0&&(N=f(l()),D[L]=N),N}function f(_){const S=[],R=[],L=[];for(let A=0;A<e;A++)S[A]=0,R[A]=0,L[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:R,attributeDivisors:L,object:_,attributes:{},index:null}}function u(_,S,R,L){const A=r.attributes,D=S.attributes;let N=0;const V=R.getAttributes();for(const k in V)if(V[k].location>=0){const nt=A[k];let st=D[k];if(st===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function g(_,S,R,L){const A={},D=S.attributes;let N=0;const V=R.getAttributes();for(const k in V)if(V[k].location>=0){let nt=D[k];nt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor));const st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),A[k]=st,N++}r.attributes=A,r.attributesNum=N,r.index=L}function v(){const _=r.newAttributes;for(let S=0,R=_.length;S<R;S++)_[S]=0}function m(_){p(_,0)}function p(_,S){const R=r.newAttributes,L=r.enabledAttributes,A=r.attributeDivisors;R[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),A[_]!==S&&(i.vertexAttribDivisor(_,S),A[_]=S)}function y(){const _=r.newAttributes,S=r.enabledAttributes;for(let R=0,L=S.length;R<L;R++)S[R]!==_[R]&&(i.disableVertexAttribArray(R),S[R]=0)}function E(_,S,R,L,A,D,N){N===!0?i.vertexAttribIPointer(_,S,R,A,D):i.vertexAttribPointer(_,S,R,L,A,D)}function x(_,S,R,L){v();const A=L.attributes,D=R.getAttributes(),N=S.defaultAttributeValues;for(const V in D){const k=D[V];if(k.location>=0){let K=A[V];if(K===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){const nt=K.normalized,st=K.itemSize,ct=t.get(K);if(ct===void 0)continue;const Tt=ct.buffer,Gt=ct.type,Z=ct.bytesPerElement,H=Gt===i.INT||Gt===i.UNSIGNED_INT||K.gpuType===Al;if(K.isInterleavedBufferAttribute){const J=K.data,_t=J.stride,It=K.offset;if(J.isInstancedInterleavedBuffer){for(let yt=0;yt<k.locationSize;yt++)p(k.location+yt,J.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let yt=0;yt<k.locationSize;yt++)E(k.location+yt,st/k.locationSize,Gt,nt,_t*Z,(It+st/k.locationSize*yt)*Z,H)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,K.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let J=0;J<k.locationSize;J++)E(k.location+J,st/k.locationSize,Gt,nt,st*Z,st/k.locationSize*J*Z,H)}}else if(N!==void 0){const nt=N[V];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}y()}function P(){w();for(const _ in n){const S=n[_];for(const R in S){const L=S[R];for(const A in L)h(L[A].object),delete L[A];delete S[R]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;const S=n[_.id];for(const R in S){const L=S[R];for(const A in L)h(L[A].object),delete L[A];delete S[R]}delete n[_.id]}function T(_){for(const S in n){const R=n[S];if(R[_.id]===void 0)continue;const L=R[_.id];for(const A in L)h(L[A].object),delete L[A];delete R[_.id]}}function w(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Gg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const w=T===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Jn&&!w)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:P,maxSamples:b}}function Vg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Fi,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,E=y*4;let x=p.clippingState||null;l.value=x,x=h(g,f,E,u);for(let P=0;P!==E;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=u+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=u;E!==v;++E,x+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Wg(i){let t=new WeakMap;function e(a,o){return o===Lo?a.mapping=As:o===Io&&(a.mapping=Rs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Lo||o===Io)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rp(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const _s=4,Jc=[.125,.215,.35,.446,.526,.582],zi=20,oo=new em,Qc=new ae;let lo=null,co=0,ho=0,uo=!1;const ki=(1+Math.sqrt(5))/2,ps=1/ki,th=[new B(-ki,ps,0),new B(ki,ps,0),new B(-ps,0,ki),new B(ps,0,ki),new B(0,ki,-ps),new B(0,ki,ps),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Xg=new B;class eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Xg}=r;lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lo,co,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:fr,format:Sn,colorSpace:Cs,depthBuffer:!1},s=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(r)),this._blurMaterial=$g(r,t,e)}return s}_compileMaterial(t){const e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,s,r){const l=new qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Qc),d.toneMapping=wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const v=new xa({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new $e(new Vi,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(Qc),p=!0);for(let E=0;E<6;E++){const x=E%3;x===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):x===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));const P=this._cubeSize;Vr(s,x*P,E>2?P:0,P,P),d.setRenderTarget(s),p&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Vr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=th[(s-r-1)%th.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $e(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*zi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);const p=[];let y=0;for(let T=0;T<zi;++T){const w=T/v,M=Math.exp(-w*w/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const x=this._sizeLods[s],P=3*x*(s>E-_s?s-E+_s:0),b=4*(this._cubeSize-x);Vr(e,P,b,3*x,2*x),l.setRenderTarget(e),l.render(d,oo)}}function qg(i){const t=[],e=[],n=[];let s=i;const r=i-_s+1+Jc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-_s?l=Jc[a-i+_s-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*u),E=new Float32Array(m*g*u),x=new Float32Array(p*g*u);for(let b=0;b<u;b++){const T=b%3*2/3-1,w=b>2?0:-1,M=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];y.set(M,v*g*b),E.set(f,m*g*b);const _=[b,b,b,b,b,b];x.set(_,p*g*b)}const P=new Ae;P.setAttribute("position",new pn(y,v)),P.setAttribute("uv",new pn(E,m)),P.setAttribute("faceIndex",new pn(x,p)),t.push(P),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nh(i,t,e){const n=new Wn(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $g(i,t,e){const n=new Float32Array(zi),s=new B(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ih(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function sh(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function Yg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Lo||l===Io,h=l===As||l===Rs;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new eh(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new eh(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Kg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,g=d.attributes.position;let v=0;if(u!==null){const y=u.array;v=u.version;for(let E=0,x=y.length;E<x;E+=3){const P=y[E+0],b=y[E+1],T=y[E+2];f.push(P,b,b,T,T,P)}}else if(g!==void 0){const y=g.array;v=g.version;for(let E=0,x=y.length/3-1;E<x;E+=3){const P=E+0,b=E+1,T=E+2;f.push(P,b,b,T,T,P)}}else return;const m=new(fd(f)?xd:_d)(f,1);m.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Zg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Jg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qg(i,t,e){const n=new WeakMap,s=new Ce;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let _=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var u=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let P=o.attributes.position.count*x,b=1;P>t.maxTextureSize&&(b=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const T=new Float32Array(P*b*4*d),w=new pd(T,P,b,d);w.type=Jn,w.needsUpdate=!0;const M=x*4;for(let S=0;S<d;S++){const R=p[S],L=y[S],A=E[S],D=P*b*4*S;for(let N=0;N<R.count;N++){const V=N*M;g===!0&&(s.fromBufferAttribute(R,N),T[D+V+0]=s.x,T[D+V+1]=s.y,T[D+V+2]=s.z,T[D+V+3]=0),v===!0&&(s.fromBufferAttribute(L,N),T[D+V+4]=s.x,T[D+V+5]=s.y,T[D+V+6]=s.z,T[D+V+7]=0),m===!0&&(s.fromBufferAttribute(A,N),T[D+V+8]=s.x,T[D+V+9]=s.y,T[D+V+10]=s.z,T[D+V+11]=A.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Ct(P,b)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function t2(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Ud=new ze,rh=new Ad(1,1),Nd=new pd,Fd=new dp,kd=new bd,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function i2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function s2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function r2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),ke(e,n)}}function a2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),ke(e,n)}}function o2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),ke(e,n)}}function l2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function d2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function u2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function p2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function m2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function g2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=ud,r=rh):r=Ud,e.setTexture2D(t||r,s)}function v2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fd,s)}function _2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kd,s)}function x2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nd,s)}function M2(i){switch(i){case 5126:return e2;case 35664:return n2;case 35665:return i2;case 35666:return s2;case 35674:return r2;case 35675:return a2;case 35676:return o2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return h2;case 35669:case 35673:return d2;case 5125:return u2;case 36294:return f2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return x2}}function y2(i,t){i.uniform1fv(this.addr,t)}function b2(i,t){const e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function S2(i,t){const e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function w2(i,t){const e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function E2(i,t){const e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T2(i,t){const e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A2(i,t){const e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R2(i,t){i.uniform1iv(this.addr,t)}function C2(i,t){i.uniform2iv(this.addr,t)}function P2(i,t){i.uniform3iv(this.addr,t)}function L2(i,t){i.uniform4iv(this.addr,t)}function I2(i,t){i.uniform1uiv(this.addr,t)}function D2(i,t){i.uniform2uiv(this.addr,t)}function U2(i,t){i.uniform3uiv(this.addr,t)}function N2(i,t){i.uniform4uiv(this.addr,t)}function F2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ud,r[a])}function k2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fd,r[a])}function O2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||kd,r[a])}function B2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function z2(i){switch(i){case 5126:return y2;case 35664:return b2;case 35665:return S2;case 35666:return w2;case 35674:return E2;case 35675:return T2;case 35676:return A2;case 5124:case 35670:return R2;case 35667:case 35671:return C2;case 35668:case 35672:return P2;case 35669:case 35673:return L2;case 5125:return I2;case 36294:return D2;case 36295:return U2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return B2}}class G2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M2(e.type)}}class H2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z2(e.type)}}class V2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function W2(i,t,e){const n=i.name,s=n.length;for(fo.lastIndex=0;;){const r=fo.exec(n),a=fo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(e,c===void 0?new G2(o,i,t):new H2(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new V2(o),dh(e,d)),e=d}}}class ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);W2(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function uh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const X2=37297;let q2=0;function $2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const fh=new ee;function Y2(i){de._getMatrix(fh,de.workingColorSpace,i);const t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$2(i.getShaderSource(t),o)}else return r}function K2(i,t){const e=Y2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function j2(i,t){let e;switch(t){case bf:e="Linear";break;case Sf:e="Reinhard";break;case wf:e="Cineon";break;case Ef:e="ACESFilmic";break;case Af:e="AgX";break;case Rf:e="Neutral";break;case Tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new B;function Z2(){de.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Q2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ks(i){return i!==""}function mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(ev,iv)}const nv=new Map;function iv(i,t){let e=ne[t];if(e===void 0){const n=nv.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}const sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(sv,rv)}function rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function av(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function ov(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function cv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Mf:t="ENVMAP_BLENDING_MIX";break;case yf:t="ENVMAP_BLENDING_ADD";break}return t}function hv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=av(e),c=ov(e),h=lv(e),d=cv(e),f=hv(e),u=J2(e),g=Q2(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ne.tonemapping_pars_fragment:"",e.toneMapping!==wi?j2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,K2("linearToOutputTexel",e.outputColorSpace),Z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),a=dl(a),a=mh(a,e),a=gh(a,e),o=dl(o),o=mh(o,e),o=gh(o,e),a=vh(a),o=vh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+m+a,x=y+p+o,P=uh(s,s.VERTEX_SHADER,E),b=uh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(S){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(P)||"",A=s.getShaderInfoLog(b)||"",D=R.trim(),N=L.trim(),V=A.trim();let k=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,b);else{const nt=ph(s,P,"vertex"),st=ph(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+nt+`
`+st)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||V==="")&&(K=!1);K&&(S.diagnostics={runnable:k,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(P),s.deleteShader(b),w=new ea(s,v),M=tv(s,v)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,X2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=b,this}let uv=0;class fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new pv(t),e.set(t,n)),n}}class pv{constructor(t){this.id=uv++,this.code=t,this.usedTimes=0}}function mv(i,t,e,n,s,r,a){const o=new gd,l=new fv,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,S,R,L){const A=R.fog,D=L.geometry,N=M.isMeshStandardMaterial?R.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),k=V&&V.mapping===va?V.image.height:null,K=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=nt!==void 0?nt.length:0;let ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let Tt,Gt,Z,H;if(K){const ue=zn[K];Tt=ue.vertexShader,Gt=ue.fragmentShader}else Tt=M.vertexShader,Gt=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),H=l.getFragmentShaderID(M);const J=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,yt=L.isBatchedMesh===!0,Ht=!!M.map,ge=!!M.matcap,O=!!V,le=!!M.aoMap,Zt=!!M.lightMap,ot=!!M.bumpMap,ht=!!M.normalMap,kt=!!M.displacementMap,xt=!!M.emissiveMap,Bt=!!M.metalnessMap,Yt=!!M.roughnessMap,qt=M.anisotropy>0,U=M.clearcoat>0,C=M.dispersion>0,q=M.iridescence>0,Y=M.sheen>0,it=M.transmission>0,et=qt&&!!M.anisotropyMap,Pt=U&&!!M.clearcoatMap,gt=U&&!!M.clearcoatNormalMap,Dt=U&&!!M.clearcoatRoughnessMap,zt=q&&!!M.iridescenceMap,ut=q&&!!M.iridescenceThicknessMap,vt=Y&&!!M.sheenColorMap,Ut=Y&&!!M.sheenRoughnessMap,At=!!M.specularMap,bt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,z=it&&!!M.transmissionMap,mt=it&&!!M.thicknessMap,Mt=!!M.gradientMap,Lt=!!M.alphaMap,ft=M.alphaTest>0,lt=!!M.alphaHash,Ot=!!M.extensions;let te=wi;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(te=i.toneMapping);const xe={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:Gt,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:yt,batchingColor:yt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Cs,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:ge,envMap:O,envMapMode:O&&V.mapping,envMapCubeUVHeight:k,aoMap:le,lightMap:Zt,bumpMap:ot,normalMap:ht,displacementMap:f&&kt,emissiveMap:xt,normalMapObjectSpace:ht&&M.normalMapType===Df,normalMapTangentSpace:ht&&M.normalMapType===If,metalnessMap:Bt,roughnessMap:Yt,anisotropy:qt,anisotropyMap:et,clearcoat:U,clearcoatMap:Pt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Dt,dispersion:C,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:ut,sheen:Y,sheenColorMap:vt,sheenRoughnessMap:Ut,specularMap:At,specularColorMap:bt,specularIntensityMap:Qt,transmission:it,transmissionMap:z,thicknessMap:mt,gradientMap:Mt,opaque:M.transparent===!1&&M.blending===xs&&M.alphaToCoverage===!1,alphaMap:Lt,alphaTest:ft,alphaHash:lt,combine:M.combine,mapUv:Ht&&v(M.map.channel),aoMapUv:le&&v(M.aoMap.channel),lightMapUv:Zt&&v(M.lightMap.channel),bumpMapUv:ot&&v(M.bumpMap.channel),normalMapUv:ht&&v(M.normalMap.channel),displacementMapUv:kt&&v(M.displacementMap.channel),emissiveMapUv:xt&&v(M.emissiveMap.channel),metalnessMapUv:Bt&&v(M.metalnessMap.channel),roughnessMapUv:Yt&&v(M.roughnessMap.channel),anisotropyMapUv:et&&v(M.anisotropyMap.channel),clearcoatMapUv:Pt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(M.sheenRoughnessMap.channel),specularMapUv:At&&v(M.specularMap.channel),specularColorMapUv:bt&&v(M.specularColorMap.channel),specularIntensityMapUv:Qt&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:mt&&v(M.thicknessMap.channel),alphaMapUv:Lt&&v(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ht||qt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ht||Lt),fog:!!A,useFog:M.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===me,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&de.getTransfer(M.emissiveMap.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const S in M.defines)_.push(S),_.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(y(_,M),E(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function E(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const _=g[M.type];let S;if(_){const R=zn[_];S=wp.clone(R.uniforms)}else S=M.uniforms;return S}function P(M,_){let S;for(let R=0,L=h.length;R<L;R++){const A=h[R];if(A.cacheKey===_){S=A,++S.usedTimes;break}}return S===void 0&&(S=new dv(i,_,M,r),h.push(S)),S}function b(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:w}}function gv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,f,u,g,v,m){const p=a(d,f,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,g,v,m){const p=a(d,f,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||vv),n.length>1&&n.sort(f||xh),s.length>1&&s.sort(f||xh)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function _v(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Mh,i.set(n,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Mv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let yv=0;function bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sv(i){const t=new xv,e=Mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new we,a=new we;function o(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,y=0,E=0,x=0,P=0,b=0,T=0;c.sort(bv);for(let M=0,_=c.length;M<_;M++){const S=c[M],R=S.color,L=S.intensity,A=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=R.r*L,d+=R.g*L,f+=R.b*L;else if(S.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(S.sh.coefficients[N],L);T++}else if(S.isDirectionalLight){const N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const V=S.shadow,k=e.get(S);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=D,n.directionalShadowMatrix[u]=S.shadow.matrix,y++}n.directional[u]=N,u++}else if(S.isSpotLight){const N=t.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(R).multiplyScalar(L),N.distance=A,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,n.spot[v]=N;const V=S.shadow;if(S.map&&(n.spotLightMap[P]=S.map,P++,V.updateMatrices(S),S.castShadow&&b++),n.spotLightMatrix[v]=V.matrix,S.castShadow){const k=e.get(S);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=D,x++}v++}else if(S.isRectAreaLight){const N=t.get(S);N.color.copy(R).multiplyScalar(L),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=N,m++}else if(S.isPointLight){const N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){const V=S.shadow,k=e.get(S);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=S.shadow.matrix,E++}n.point[g]=N,g++}else if(S.isHemisphereLight){const N=t.get(S);N.skyColor.copy(S.color).multiplyScalar(L),N.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==u||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==E||w.numSpotShadows!==x||w.numSpotMaps!==P||w.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+P-b,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,w.directionalLength=u,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=E,w.numSpotShadows=x,w.numSpotMaps=P,w.numLightProbes=T,n.version=yv++)}function l(c,h){let d=0,f=0,u=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const E=c[p];if(E.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(E.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(E.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function yh(i){const t=new Sv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function wv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new yh(i),t.set(s,[o])):r>=a.length?(o=new yh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(i,t,e){let n=new wd;const s=new Ct,r=new Ct,a=new Ce,o=new Zp({depthPacking:Lf}),l=new Jp,c={},h=e.maxTextureSize,d={[Ei]:nn,[nn]:Ei,[dn]:dn},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Ev,fragmentShader:Tv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let p=this.type;this.render=function(b,T,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),_=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Si),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=p!==Zn&&this.type===Zn,A=p===Zn&&this.type!==Zn;for(let D=0,N=b.length;D<N;D++){const V=b[D],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||L===!0||A===!0){const st=this.type!==Zn?{minFilter:fn,magFilter:fn}:{};k.map!==null&&k.map.dispose(),k.map=new Wn(s.x,s.y,st),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const nt=k.getViewportCount();for(let st=0;st<nt;st++){const ct=k.getViewport(st);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),R.viewport(a),k.updateMatrices(V,st),n=k.getFrustum(),x(T,w,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Zn&&y(k,w),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,S)};function y(b,T){const w=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Wn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,w,f,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,w,u,v,null)}function E(b,T,w,M){let _=null;const S=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)_=S;else if(_=w.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=_.uuid,L=T.uuid;let A=c[R];A===void 0&&(A={},c[R]=A);let D=A[L];D===void 0&&(D=_.clone(),A[L]=D,T.addEventListener("dispose",P)),_=D}if(_.visible=T.visible,_.wireframe=T.wireframe,M===Zn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:d[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const R=i.properties.get(_);R.light=w}return _}function x(b,T,w,M,_){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Zn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const L=t.update(b),A=b.material;if(Array.isArray(A)){const D=L.groups;for(let N=0,V=D.length;N<V;N++){const k=D[N],K=A[k.materialIndex];if(K&&K.visible){const nt=E(b,K,M,_);b.onBeforeShadow(i,b,T,w,L,nt,k),i.renderBufferDirect(w,null,L,nt,b,k),b.onAfterShadow(i,b,T,w,L,nt,k)}}}else if(A.visible){const D=E(b,A,M,_);b.onBeforeShadow(i,b,T,w,L,D,null),i.renderBufferDirect(w,null,L,D,b,null),b.onAfterShadow(i,b,T,w,L,D,null)}}const R=b.children;for(let L=0,A=R.length;L<A;L++)x(R[L],T,w,M,_)}function P(b){b.target.removeEventListener("dispose",P);for(const w in c){const M=c[w],_=b.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const Rv={[wo]:Eo,[To]:Co,[Ao]:Po,[Ts]:Ro,[Eo]:wo,[Co]:To,[Po]:Ao,[Ro]:Ts};function Cv(i,t){function e(){let z=!1;const mt=new Ce;let Mt=null;const Lt=new Ce(0,0,0,0);return{setMask:function(ft){Mt!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),Mt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,lt,Ot,te,xe){xe===!0&&(ft*=te,lt*=te,Ot*=te),mt.set(ft,lt,Ot,te),Lt.equals(mt)===!1&&(i.clearColor(ft,lt,Ot,te),Lt.copy(mt))},reset:function(){z=!1,Mt=null,Lt.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,Mt=null,Lt=null,ft=null;return{setReversed:function(lt){if(mt!==lt){const Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),mt=lt;const te=ft;ft=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(lt){lt?J(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!z&&(i.depthMask(lt),Mt=lt)},setFunc:function(lt){if(mt&&(lt=Rv[lt]),Lt!==lt){switch(lt){case wo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=lt}},setLocked:function(lt){z=lt},setClear:function(lt){ft!==lt&&(mt&&(lt=1-lt),i.clearDepth(lt),ft=lt)},reset:function(){z=!1,Mt=null,Lt=null,ft=null,mt=!1}}}function s(){let z=!1,mt=null,Mt=null,Lt=null,ft=null,lt=null,Ot=null,te=null,xe=null;return{setTest:function(ue){z||(ue?J(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!z&&(i.stencilMask(ue),mt=ue)},setFunc:function(ue,Xn,Bn){(Mt!==ue||Lt!==Xn||ft!==Bn)&&(i.stencilFunc(ue,Xn,Bn),Mt=ue,Lt=Xn,ft=Bn)},setOp:function(ue,Xn,Bn){(lt!==ue||Ot!==Xn||te!==Bn)&&(i.stencilOp(ue,Xn,Bn),lt=ue,Ot=Xn,te=Bn)},setLocked:function(ue){z=ue},setClear:function(ue){xe!==ue&&(i.clearStencil(ue),xe=ue)},reset:function(){z=!1,mt=null,Mt=null,Lt=null,ft=null,lt=null,Ot=null,te=null,xe=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,y=null,E=null,x=null,P=null,b=null,T=new ae(0,0,0),w=0,M=!1,_=null,S=null,R=null,L=null,A=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,V=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=V>=2);let K=null,nt={};const st=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Tt=new Ce().fromArray(st),Gt=new Ce().fromArray(ct);function Z(z,mt,Mt,Lt){const ft=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Mt;Ot++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return lt}const H={};H[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Ts),ot(!1),ht(Sc),J(i.CULL_FACE),le(Si);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function _t(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function It(z,mt){return d[z]!==mt?(i.bindFramebuffer(z,mt),d[z]=mt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(z,mt){let Mt=u,Lt=!1;if(z){Mt=f.get(mt),Mt===void 0&&(Mt=[],f.set(mt,Mt));const ft=z.textures;if(Mt.length!==ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ot=ft.length;lt<Ot;lt++)Mt[lt]=i.COLOR_ATTACHMENT0+lt;Mt.length=ft.length,Lt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(Mt)}function Ht(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ge={[Bi]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};ge[rf]=i.MIN,ge[af]=i.MAX;const O={[of]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[df]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(z,mt,Mt,Lt,ft,lt,Ot,te,xe,ue){if(z===Si){v===!0&&(_t(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),z!==ef){if(z!==m||ue!==M){if((p!==Bi||x!==Bi)&&(i.blendEquation(i.FUNC_ADD),p=Bi,x=Bi),ue)switch(z){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oa:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,E=null,P=null,b=null,T.set(0,0,0),w=0,m=z,M=ue}return}ft=ft||mt,lt=lt||Mt,Ot=Ot||Lt,(mt!==p||ft!==x)&&(i.blendEquationSeparate(ge[mt],ge[ft]),p=mt,x=ft),(Mt!==y||Lt!==E||lt!==P||Ot!==b)&&(i.blendFuncSeparate(O[Mt],O[Lt],O[lt],O[Ot]),y=Mt,E=Lt,P=lt,b=Ot),(te.equals(T)===!1||xe!==w)&&(i.blendColor(te.r,te.g,te.b,xe),T.copy(te),w=xe),m=z,M=!1}function Zt(z,mt){z.side===dn?_t(i.CULL_FACE):J(i.CULL_FACE);let Mt=z.side===nn;mt&&(Mt=!Mt),ot(Mt),z.blending===xs&&z.transparent===!1?le(Si):le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Lt=z.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function ht(z){z!==J0?(J(i.CULL_FACE),z!==S&&(z===Sc?i.cullFace(i.BACK):z===Q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),S=z}function kt(z){z!==R&&(N&&i.lineWidth(z),R=z)}function xt(z,mt,Mt){z?(J(i.POLYGON_OFFSET_FILL),(L!==mt||A!==Mt)&&(i.polygonOffset(mt,Mt),L=mt,A=Mt)):_t(i.POLYGON_OFFSET_FILL)}function Bt(z){z?J(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+D-1),K!==z&&(i.activeTexture(z),K=z)}function qt(z,mt,Mt){Mt===void 0&&(K===null?Mt=i.TEXTURE0+D-1:Mt=K);let Lt=nt[Mt];Lt===void 0&&(Lt={type:void 0,texture:void 0},nt[Mt]=Lt),(Lt.type!==z||Lt.texture!==mt)&&(K!==Mt&&(i.activeTexture(Mt),K=Mt),i.bindTexture(z,mt||H[z]),Lt.type=z,Lt.texture=mt)}function U(){const z=nt[K];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){Tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Tt.copy(z))}function Ut(z){Gt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Gt.copy(z))}function At(z,mt){let Mt=c.get(mt);Mt===void 0&&(Mt=new WeakMap,c.set(mt,Mt));let Lt=Mt.get(z);Lt===void 0&&(Lt=i.getUniformBlockIndex(mt,z.name),Mt.set(z,Lt))}function bt(z,mt){const Lt=c.get(mt).get(z);l.get(mt)!==Lt&&(i.uniformBlockBinding(mt,Lt,z.__bindingPointIndex),l.set(mt,Lt))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,nt={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,y=null,E=null,x=null,P=null,b=null,T=new ae(0,0,0),w=0,M=!1,_=null,S=null,R=null,L=null,A=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:_t,bindFramebuffer:It,drawBuffers:yt,useProgram:Ht,setBlending:le,setMaterial:Zt,setFlipSided:ot,setCullFace:ht,setLineWidth:kt,setPolygonOffset:xt,setScissorTest:Bt,activeTexture:Yt,bindTexture:qt,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:zt,texImage3D:ut,updateUBOMapping:At,uniformBlockBinding:bt,texStorage2D:gt,texStorage3D:Dt,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:et,compressedTexSubImage3D:Pt,scissor:vt,viewport:Ut,reset:Qt}}function Pv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return u?new OffscreenCanvas(U,C):or("canvas")}function v(U,C,q){let Y=1;const it=qt(U);if((it.width>q||it.height>q)&&(Y=q/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const et=Math.floor(Y*it.width),Pt=Math.floor(Y*it.height);d===void 0&&(d=g(et,Pt));const gt=C?g(et,Pt):d;return gt.width=et,gt.height=Pt,gt.getContext("2d").drawImage(U,0,0,et,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+et+"x"+Pt+")."),gt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(U,C,q,Y,it=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let et=C;if(C===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),C===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),C===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),C===i.RGBA){const Pt=it?la:de.getTransfer(Y);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=Pt===me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(U,C){let q;return U?C===null||C===Hi||C===ir?q=i.DEPTH24_STENCIL8:C===Jn?q=i.DEPTH32F_STENCIL8:C===nr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Hi||C===ir?q=i.DEPTH_COMPONENT24:C===Jn?q=i.DEPTH_COMPONENT32F:C===nr&&(q=i.DEPTH_COMPONENT16),q}function P(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==fn&&U.minFilter!==Dn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function b(U){const C=U.target;C.removeEventListener("dispose",b),w(C),C.isVideoTexture&&h.delete(C)}function T(U){const C=U.target;C.removeEventListener("dispose",T),_(C)}function w(U){const C=n.get(U);if(C.__webglInit===void 0)return;const q=U.source,Y=f.get(q);if(Y){const it=Y[C.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(U),Object.keys(Y).length===0&&f.delete(q)}n.remove(U)}function M(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const q=U.source,Y=f.get(q);delete Y[C.__cacheKey],a.memory.textures--}function _(U){const C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(C.__webglFramebuffer[Y]))for(let it=0;it<C.__webglFramebuffer[Y].length;it++)i.deleteFramebuffer(C.__webglFramebuffer[Y][it]);else i.deleteFramebuffer(C.__webglFramebuffer[Y]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Y])}else{if(Array.isArray(C.__webglFramebuffer))for(let Y=0;Y<C.__webglFramebuffer.length;Y++)i.deleteFramebuffer(C.__webglFramebuffer[Y]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Y=0;Y<C.__webglColorRenderbuffer.length;Y++)C.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Y]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const q=U.textures;for(let Y=0,it=q.length;Y<it;Y++){const et=n.get(q[Y]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(q[Y])}n.remove(U)}let S=0;function R(){S=0}function L(){const U=S;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),S+=1,U}function A(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function D(U,C){const q=n.get(U);if(U.isVideoTexture&&Bt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){const Y=U.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,U,C);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function N(U,C){const q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){H(q,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function V(U,C){const q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){H(q,U,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function k(U,C){const q=n.get(U);if(U.version>0&&q.__version!==U.version){J(q,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}const K={[ii]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},nt={[fn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},st={[Uf]:i.NEVER,[zf]:i.ALWAYS,[Nf]:i.LESS,[ud]:i.LEQUAL,[Ff]:i.EQUAL,[Bf]:i.GEQUAL,[kf]:i.GREATER,[Of]:i.NOTEQUAL};function ct(U,C){if(C.type===Jn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Dn||C.magFilter===Da||C.magFilter===_r||C.magFilter===yi||C.minFilter===Dn||C.minFilter===Da||C.minFilter===_r||C.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,K[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,nt[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,nt[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,st[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==_r&&C.minFilter!==yi||C.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Tt(U,C){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",b));const Y=C.source;let it=f.get(Y);it===void 0&&(it={},f.set(Y,it));const et=A(C);if(et!==U.__cacheKey){it[et]===void 0&&(it[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),it[et].usedTimes++;const Pt=it[U.__cacheKey];Pt!==void 0&&(it[U.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(C)),U.__cacheKey=et,U.__webglTexture=it[et].texture}return q}function Gt(U,C,q){return Math.floor(Math.floor(U/q)/C)}function Z(U,C,q,Y){const et=U.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,q,Y,C.data);else{et.sort((ut,vt)=>ut.start-vt.start);let Pt=0;for(let ut=1;ut<et.length;ut++){const vt=et[Pt],Ut=et[ut],At=vt.start+vt.count,bt=Gt(Ut.start,C.width,4),Qt=Gt(vt.start,C.width,4);Ut.start<=At+1&&bt===Qt&&Gt(Ut.start+Ut.count-1,C.width,4)===bt?vt.count=Math.max(vt.count,Ut.start+Ut.count-vt.start):(++Pt,et[Pt]=Ut)}et.length=Pt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ut=0,vt=et.length;ut<vt;ut++){const Ut=et[ut],At=Math.floor(Ut.start/4),bt=Math.ceil(Ut.count/4),Qt=At%C.width,z=Math.floor(At/C.width),mt=bt,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,mt,Mt,q,Y,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function H(U,C,q){let Y=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Y=i.TEXTURE_3D);const it=Tt(U,C),et=C.source;e.bindTexture(Y,U.__webglTexture,i.TEXTURE0+q);const Pt=n.get(et);if(et.version!==Pt.__version||it===!0){e.activeTexture(i.TEXTURE0+q);const gt=de.getPrimaries(de.workingColorSpace),Dt=C.colorSpace===_i?null:de.getPrimaries(C.colorSpace),zt=C.colorSpace===_i||gt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ut=v(C.image,!1,s.maxTextureSize);ut=Yt(C,ut);const vt=r.convert(C.format,C.colorSpace),Ut=r.convert(C.type);let At=E(C.internalFormat,vt,Ut,C.colorSpace,C.isVideoTexture);ct(Y,C);let bt;const Qt=C.mipmaps,z=C.isVideoTexture!==!0,mt=Pt.__version===void 0||it===!0,Mt=et.dataReady,Lt=P(C,ut);if(C.isDepthTexture)At=x(C.format===rr,C.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,At,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,At,ut.width,ut.height,0,vt,Ut,null));else if(C.isDataTexture)if(Qt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,Lt,At,Qt[0].width,Qt[0].height);for(let ft=0,lt=Qt.length;ft<lt;ft++)bt=Qt[ft],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,Ut,bt.data):e.texImage2D(i.TEXTURE_2D,ft,At,bt.width,bt.height,0,vt,Ut,bt.data);C.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,Lt,At,ut.width,ut.height),Mt&&Z(C,ut,vt,Ut)):e.texImage2D(i.TEXTURE_2D,0,At,ut.width,ut.height,0,vt,Ut,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,At,Qt[0].width,Qt[0].height,ut.depth);for(let ft=0,lt=Qt.length;ft<lt;ft++)if(bt=Qt[ft],C.format!==Sn)if(vt!==null)if(z){if(Mt)if(C.layerUpdates.size>0){const Ot=Zc(bt.width,bt.height,C.format,C.type);for(const te of C.layerUpdates){const xe=bt.data.subarray(te*Ot/bt.data.BYTES_PER_ELEMENT,(te+1)*Ot/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,te,bt.width,bt.height,1,vt,xe)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,ut.depth,vt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,At,bt.width,bt.height,ut.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,ut.depth,vt,Ut,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,At,bt.width,bt.height,ut.depth,0,vt,Ut,bt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,Lt,At,Qt[0].width,Qt[0].height);for(let ft=0,lt=Qt.length;ft<lt;ft++)bt=Qt[ft],C.format!==Sn?vt!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,At,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,Ut,bt.data):e.texImage2D(i.TEXTURE_2D,ft,At,bt.width,bt.height,0,vt,Ut,bt.data)}else if(C.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,At,ut.width,ut.height,ut.depth),Mt)if(C.layerUpdates.size>0){const ft=Zc(ut.width,ut.height,C.format,C.type);for(const lt of C.layerUpdates){const Ot=ut.data.subarray(lt*ft/ut.data.BYTES_PER_ELEMENT,(lt+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ut.width,ut.height,1,vt,Ut,Ot)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,vt,Ut,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,ut.width,ut.height,ut.depth,0,vt,Ut,ut.data);else if(C.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,Lt,At,ut.width,ut.height,ut.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,vt,Ut,ut.data)):e.texImage3D(i.TEXTURE_3D,0,At,ut.width,ut.height,ut.depth,0,vt,Ut,ut.data);else if(C.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,Lt,At,ut.width,ut.height);else{let ft=ut.width,lt=ut.height;for(let Ot=0;Ot<Lt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,At,ft,lt,0,vt,Ut,null),ft>>=1,lt>>=1}}else if(Qt.length>0){if(z&&mt){const ft=qt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,At,ft.width,ft.height)}for(let ft=0,lt=Qt.length;ft<lt;ft++)bt=Qt[ft],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,Ut,bt):e.texImage2D(i.TEXTURE_2D,ft,At,vt,Ut,bt);C.generateMipmaps=!1}else if(z){if(mt){const ft=qt(ut);e.texStorage2D(i.TEXTURE_2D,Lt,At,ft.width,ft.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ut,ut)}else e.texImage2D(i.TEXTURE_2D,0,At,vt,Ut,ut);m(C)&&p(Y),Pt.__version=et.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function J(U,C,q){if(C.image.length!==6)return;const Y=Tt(U,C),it=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);const et=n.get(it);if(it.version!==et.__version||Y===!0){e.activeTexture(i.TEXTURE0+q);const Pt=de.getPrimaries(de.workingColorSpace),gt=C.colorSpace===_i?null:de.getPrimaries(C.colorSpace),Dt=C.colorSpace===_i||Pt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const zt=C.isCompressedTexture||C.image[0].isCompressedTexture,ut=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let lt=0;lt<6;lt++)!zt&&!ut?vt[lt]=v(C.image[lt],!0,s.maxCubemapSize):vt[lt]=ut?C.image[lt].image:C.image[lt],vt[lt]=Yt(C,vt[lt]);const Ut=vt[0],At=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),Qt=E(C.internalFormat,At,bt,C.colorSpace),z=C.isVideoTexture!==!0,mt=et.__version===void 0||Y===!0,Mt=it.dataReady;let Lt=P(C,Ut);ct(i.TEXTURE_CUBE_MAP,C);let ft;if(zt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Qt,Ut.width,Ut.height);for(let lt=0;lt<6;lt++){ft=vt[lt].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];C.format!==Sn?At!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,te.width,te.height,At,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,Qt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,te.width,te.height,At,bt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,Qt,te.width,te.height,0,At,bt,te.data)}}}else{if(ft=C.mipmaps,z&&mt){ft.length>0&&Lt++;const lt=qt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Qt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ut){z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,vt[lt].width,vt[lt].height,At,bt,vt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Qt,vt[lt].width,vt[lt].height,0,At,bt,vt[lt].data);for(let Ot=0;Ot<ft.length;Ot++){const xe=ft[Ot].image[lt].image;z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,xe.width,xe.height,At,bt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,Qt,xe.width,xe.height,0,At,bt,xe.data)}}else{z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At,bt,vt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Qt,At,bt,vt[lt]);for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,At,bt,te.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,Qt,At,bt,te.image[lt])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),et.__version=it.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function _t(U,C,q,Y,it,et){const Pt=r.convert(q.format,q.colorSpace),gt=r.convert(q.type),Dt=E(q.internalFormat,Pt,gt,q.colorSpace),zt=n.get(C),ut=n.get(q);if(ut.__renderTarget=C,!zt.__hasExternalTextures){const vt=Math.max(1,C.width>>et),Ut=Math.max(1,C.height>>et);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,et,Dt,vt,Ut,C.depth,0,Pt,gt,null):e.texImage2D(it,et,Dt,vt,Ut,0,Pt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),xt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,it,ut.__webglTexture,0,kt(C)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,it,ut.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(U,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const Y=C.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,et=x(C.stencilBuffer,it),Pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=kt(C);xt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,et,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,U)}else{const Y=C.textures;for(let it=0;it<Y.length;it++){const et=Y[it],Pt=r.convert(et.format,et.colorSpace),gt=r.convert(et.type),Dt=E(et.internalFormat,Pt,gt,et.colorSpace),zt=kt(C);q&&xt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Dt,C.width,C.height):xt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Dt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(C.depthTexture);Y.__renderTarget=C,(!Y.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);const it=Y.__webglTexture,et=kt(C);if(C.depthTexture.format===sr)xt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(C.depthTexture.format===rr)xt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ht(U){const C=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const Y=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Y){const it=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),C.__depthDisposeCallback=it}C.__boundDepthTexture=Y}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const Y=U.texture.mipmaps;Y&&Y.length>0?yt(C.__webglFramebuffer[0],U):yt(C.__webglFramebuffer,U)}else if(q){C.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Y]),C.__webglDepthbuffer[Y]===void 0)C.__webglDepthbuffer[Y]=i.createRenderbuffer(),It(C.__webglDepthbuffer[Y],U,!1);else{const it=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,et)}}else{const Y=U.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),It(C.__webglDepthbuffer,U,!1);else{const it=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(U,C,q){const Y=n.get(U);C!==void 0&&_t(Y.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ht(U)}function O(U){const C=U.texture,q=n.get(U),Y=n.get(C);U.addEventListener("dispose",T);const it=U.textures,et=U.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=C.version,a.memory.textures++),et){q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[gt]=[];for(let Dt=0;Dt<C.mipmaps.length;Dt++)q.__webglFramebuffer[gt][Dt]=i.createFramebuffer()}else q.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)q.__webglFramebuffer[gt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let gt=0,Dt=it.length;gt<Dt;gt++){const zt=n.get(it[gt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&xt(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const Dt=it[gt];q.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[gt]);const zt=r.convert(Dt.format,Dt.colorSpace),ut=r.convert(Dt.type),vt=E(Dt.internalFormat,zt,ut,Dt.colorSpace,U.isXRRenderTarget===!0),Ut=kt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,vt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,q.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ct(i.TEXTURE_CUBE_MAP,C);for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)_t(q.__webglFramebuffer[gt][Dt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt);else _t(q.__webglFramebuffer[gt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,Dt=it.length;gt<Dt;gt++){const zt=it[gt],ut=n.get(zt);let vt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(vt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,ut.__webglTexture),ct(vt,zt),_t(q.__webglFramebuffer,U,zt,i.COLOR_ATTACHMENT0+gt,vt,0),m(zt)&&p(vt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(gt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Y.__webglTexture),ct(gt,C),C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)_t(q.__webglFramebuffer[Dt],U,C,i.COLOR_ATTACHMENT0,gt,Dt);else _t(q.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,gt,0);m(C)&&p(gt),e.unbindTexture()}U.depthBuffer&&Ht(U)}function le(U){const C=U.textures;for(let q=0,Y=C.length;q<Y;q++){const it=C[q];if(m(it)){const et=y(U),Pt=n.get(it).__webglTexture;e.bindTexture(et,Pt),p(et),e.unbindTexture()}}}const Zt=[],ot=[];function ht(U){if(U.samples>0){if(xt(U)===!1){const C=U.textures,q=U.width,Y=U.height;let it=i.COLOR_BUFFER_BIT;const et=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(U),gt=C.length>1;if(gt)for(let zt=0;zt<C.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Dt=U.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let zt=0;zt<C.length;zt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[zt]);const ut=n.get(C[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,q,Y,0,0,q,Y,it,i.NEAREST),l===!0&&(Zt.length=0,ot.length=0,Zt.push(i.COLOR_ATTACHMENT0+zt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Zt.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let zt=0;zt<C.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[zt]);const ut=n.get(C[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function kt(U){return Math.min(s.maxSamples,U.samples)}function xt(U){const C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Bt(U){const C=a.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Yt(U,C){const q=U.colorSpace,Y=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Cs&&q!==_i&&(de.getTransfer(q)===me?(Y!==Sn||it!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=ge,this.setupRenderTarget=O,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt}function Lv(i,t){function e(n,s=_i){let r;const a=de.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===cd)return i.RGB;if(n===Sn)return i.RGBA;if(n===sr)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===hd)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===Qr||n===ta)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===No||n===Fo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===Ko||n===jo||n===Zo||n===Jo||n===Qo||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`;class Uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Rd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Iv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nv extends Is{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Uv,p={},y=e.getContextAttributes();let E=null,x=null;const P=[],b=[],T=new Ct;let w=null;const M=new qe;M.viewport=new Ce;const _=new qe;_.viewport=new Ce;const S=[M,_],R=new nm;let L=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=P[H];return J===void 0&&(J=new to,P[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=P[H];return J===void 0&&(J=new to,P[H]=J),J.getGripSpace()},this.getHand=function(H){let J=P[H];return J===void 0&&(J=new to,P[H]=J),J.getHandSpace()};function D(H){const J=b.indexOf(H.inputSource);if(J===-1)return;const _t=P[J];_t!==void 0&&(_t.update(H.inputSource,H.frame,c||a),_t.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let H=0;H<P.length;H++){const J=b[H];J!==null&&(b[H]=null,P[H].disconnect(J))}L=null,A=null,m.reset();for(const H in p)delete p[H];t.setRenderTarget(E),u=null,f=null,d=null,s=null,x=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,It=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?rr:sr,It=y.stencil?ir:Hi);const Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Wn(f.textureWidth,f.textureHeight,{format:Sn,type:si,depthTexture:new Ad(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Wn(u.framebufferWidth,u.framebufferHeight,{format:Sn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(H){for(let J=0;J<H.removed.length;J++){const _t=H.removed[J],It=b.indexOf(_t);It>=0&&(b[It]=null,P[It].disconnect(_t))}for(let J=0;J<H.added.length;J++){const _t=H.added[J];let It=b.indexOf(_t);if(It===-1){for(let Ht=0;Ht<P.length;Ht++)if(Ht>=b.length){b.push(_t),It=Ht;break}else if(b[Ht]===null){b[Ht]=_t,It=Ht;break}if(It===-1)break}const yt=P[It];yt&&yt.connect(_t)}}const k=new B,K=new B;function nt(H,J,_t){k.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(_t.matrixWorld);const It=k.distanceTo(K),yt=J.projectionMatrix.elements,Ht=_t.projectionMatrix.elements,ge=yt[14]/(yt[10]-1),O=yt[14]/(yt[10]+1),le=(yt[9]+1)/yt[5],Zt=(yt[9]-1)/yt[5],ot=(yt[8]-1)/yt[0],ht=(Ht[8]+1)/Ht[0],kt=ge*ot,xt=ge*ht,Bt=It/(-ot+ht),Yt=Bt*-ot;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Yt),H.translateZ(Bt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),yt[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const qt=ge+Bt,U=O+Bt,C=kt-Yt,q=xt+(It-Yt),Y=le*O/U*qt,it=Zt*O/U*qt;H.projectionMatrix.makePerspective(C,q,Y,it,qt,U),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function st(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,_t=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),R.near=_.near=M.near=J,R.far=_.far=M.far=_t,(L!==R.near||A!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,A=R.far),R.layers.mask=H.layers.mask|6,M.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;const It=H.parent,yt=R.cameras;st(R,It);for(let Ht=0;Ht<yt.length;Ht++)st(yt[Ht],It);yt.length===2?nt(R,M,_):R.projectionMatrix.copy(M.projectionMatrix),ct(H,R,It)};function ct(H,J,_t){_t===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(_t.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ar*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(H){return p[H]};let Tt=null;function Gt(H,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let It=!1;_t.length!==R.cameras.length&&(R.cameras.length=0,It=!0);for(let O=0;O<_t.length;O++){const le=_t[O];let Zt=null;if(u!==null)Zt=u.getViewport(le);else{const ht=d.getViewSubImage(f,le);Zt=ht.viewport,O===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let ot=S[O];ot===void 0&&(ot=new qe,ot.layers.enable(O),ot.viewport=new Ce,S[O]=ot),ot.matrix.fromArray(le.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(le.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),O===0&&(R.matrix.copy(ot.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),It===!0&&R.cameras.push(ot)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const O=d.getDepthInformation(_t[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let O=0;O<_t.length;O++){const le=_t[O].camera;if(le){let Zt=p[le];Zt||(Zt=new Rd,p[le]=Zt);const ot=d.getCameraImage(le);Zt.sourceTexture=ot}}}}for(let _t=0;_t<P.length;_t++){const It=b[_t],yt=P[_t];It!==null&&yt!==void 0&&yt.update(It,J,c||a)}Tt&&Tt(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Z=new Dd;Z.setAnimationLoop(Gt),this.setAnimationLoop=function(H){Tt=H},this.dispose=function(){}}}const Ui=new ri,Fv=new we;function kv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Md(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),E=y.envMap,x=y.envMapRotation;E&&(m.envMap.value=E,Ui.copy(x),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(Ui)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const x=E.program;n.uniformBlockBinding(y,x)}function c(y,E){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));const P=E.program;n.updateUBOMapping(y,P);const b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){const E=d();y.__bindingPointIndex=E;const x=i.createBuffer(),P=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const E=s[y.id],x=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,T=x.length;b<T;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,_=w.length;M<_;M++){const S=w[M];if(u(S,b,M,P)===!0){const R=S.__offset,L=Array.isArray(S.value)?S.value:[S.value];let A=0;for(let D=0;D<L.length;D++){const N=L[D],V=v(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,R+A,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,A),A+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,x,P){const b=y.value,T=E+"_"+x;if(P[T]===void 0)return typeof b=="number"||typeof b=="boolean"?P[T]=b:P[T]=b.clone(),!0;{const w=P[T];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return P[T]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(y){const E=y.uniforms;let x=0;const P=16;for(let T=0,w=E.length;T<w;T++){const M=Array.isArray(E[T])?E[T]:[E[T]];for(let _=0,S=M.length;_<S;_++){const R=M[_],L=Array.isArray(R.value)?R.value:[R.value];for(let A=0,D=L.length;A<D;A++){const N=L[A],V=v(N),k=x%P,K=k%V.boundary,nt=k+K;x+=K,nt!==0&&P-nt<V.storage&&(x+=P-nt),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=V.storage}}}const b=x%P;return b>0&&(x+=P-b),y.__size=x,y.__cache={},this}function v(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){const E=y.target;E.removeEventListener("dispose",m);const x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Bv{constructor(t={}){const{canvas:e=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let P=!1;this._outputColorSpace=Xe;let b=0,T=0,w=null,M=-1,_=null;const S=new Ce,R=new Ce;let L=null;const A=new ae(0);let D=0,N=e.width,V=e.height,k=1,K=null,nt=null;const st=new Ce(0,0,N,V),ct=new Ce(0,0,N,V);let Tt=!1;const Gt=new wd;let Z=!1,H=!1;const J=new we,_t=new B,It=new Ce,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function ge(){return w===null?k:1}let O=n;function le(I,W){return e.getContext(I,W)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){const W="webgl2";if(O=le(W,I),O===null)throw le(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Zt,ot,ht,kt,xt,Bt,Yt,qt,U,C,q,Y,it,et,Pt,gt,Dt,zt,ut,vt,Ut,At,bt,Qt;function z(){Zt=new Kg(O),Zt.init(),At=new Lv(O,Zt),ot=new Hg(O,Zt,t,At),ht=new Cv(O,Zt),ot.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),kt=new Jg(O),xt=new gv,Bt=new Pv(O,Zt,ht,xt,ot,At,kt),Yt=new Wg(x),qt=new Yg(x),U=new sm(O),bt=new zg(O,U),C=new jg(O,U,kt,bt),q=new t2(O,C,U,kt),ut=new Qg(O,ot,Bt),gt=new Vg(xt),Y=new mv(x,Yt,qt,Zt,ot,bt,gt),it=new kv(x,xt),et=new _v,Pt=new wv(Zt),zt=new Bg(x,Yt,qt,ht,q,u,l),Dt=new Av(x,q,ot),Qt=new Ov(O,kt,ot,ht),vt=new Gg(O,Zt,kt),Ut=new Zg(O,Zt,kt),kt.programs=Y.programs,x.capabilities=ot,x.extensions=Zt,x.properties=xt,x.renderLists=et,x.shadowMap=Dt,x.state=ht,x.info=kt}z();const mt=new Nv(x,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=Zt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Zt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(N,V,!1))},this.getSize=function(I){return I.set(N,V)},this.setSize=function(I,W,Q=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,V=W,e.width=Math.floor(I*k),e.height=Math.floor(W*k),Q===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(N*k,V*k).floor()},this.setDrawingBufferSize=function(I,W,Q){N=I,V=W,k=Q,e.width=Math.floor(I*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(S)},this.getViewport=function(I){return I.copy(st)},this.setViewport=function(I,W,Q,tt){I.isVector4?st.set(I.x,I.y,I.z,I.w):st.set(I,W,Q,tt),ht.viewport(S.copy(st).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,W,Q,tt){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,W,Q,tt),ht.scissor(R.copy(ct).multiplyScalar(k).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(I){ht.setScissorTest(Tt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,Q=!0){let tt=0;if(I){let X=!1;if(w!==null){const pt=w.texture.format;X=pt===Il||pt===Ll||pt===Pl}if(X){const pt=w.texture.type,Et=pt===si||pt===Hi||pt===nr||pt===ir||pt===Rl||pt===Cl,Nt=zt.getClearColor(),Rt=zt.getClearAlpha(),$t=Nt.r,jt=Nt.g,Vt=Nt.b;Et?(g[0]=$t,g[1]=jt,g[2]=Vt,g[3]=Rt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=$t,v[1]=jt,v[2]=Vt,v[3]=Rt,O.clearBufferiv(O.COLOR,0,v))}else tt|=O.COLOR_BUFFER_BIT}W&&(tt|=O.DEPTH_BUFFER_BIT),Q&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),zt.dispose(),et.dispose(),Pt.dispose(),xt.dispose(),Yt.dispose(),qt.dispose(),q.dispose(),bt.dispose(),Qt.dispose(),Y.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Bn),mt.removeEventListener("sessionend",Zl),Ai.stop()};function Mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const I=kt.autoReset,W=Dt.enabled,Q=Dt.autoUpdate,tt=Dt.needsUpdate,X=Dt.type;z(),kt.autoReset=I,Dt.enabled=W,Dt.autoUpdate=Q,Dt.needsUpdate=tt,Dt.type=X}function ft(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){const W=I.target;W.removeEventListener("dispose",lt),Ot(W)}function Ot(I){te(I),xt.remove(I)}function te(I){const W=xt.get(I).programs;W!==void 0&&(W.forEach(function(Q){Y.releaseProgram(Q)}),I.isShaderMaterial&&Y.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,Q,tt,X,pt){W===null&&(W=yt);const Et=X.isMesh&&X.matrixWorld.determinant()<0,Nt=Yd(I,W,Q,tt,X);ht.setMaterial(tt,Et);let Rt=Q.index,$t=1;if(tt.wireframe===!0){if(Rt=C.getWireframeAttribute(Q),Rt===void 0)return;$t=2}const jt=Q.drawRange,Vt=Q.attributes.position;let oe=jt.start*$t,pe=(jt.start+jt.count)*$t;pt!==null&&(oe=Math.max(oe,pt.start*$t),pe=Math.min(pe,(pt.start+pt.count)*$t)),Rt!==null?(oe=Math.max(oe,0),pe=Math.min(pe,Rt.count)):Vt!=null&&(oe=Math.max(oe,0),pe=Math.min(pe,Vt.count));const Re=pe-oe;if(Re<0||Re===1/0)return;bt.setup(X,tt,Nt,Q,Rt);let ye,ve=vt;if(Rt!==null&&(ye=U.get(Rt),ve=Ut,ve.setIndex(ye)),X.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*ge()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(X.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),ht.setLineWidth(Xt*ge()),X.isLineSegments?ve.setMode(O.LINES):X.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else X.isPoints?ve.setMode(O.POINTS):X.isSprite&&ve.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Xt=X._multiDrawStarts,Ee=X._multiDrawCounts,ce=X._multiDrawCount,an=Rt?U.get(Rt).bytesPerElement:1,Yi=xt.get(tt).currentProgram.getUniforms();for(let on=0;on<ce;on++)Yi.setValue(O,"_gl_DrawID",on),ve.render(Xt[on]/an,Ee[on])}else if(X.isInstancedMesh)ve.renderInstances(oe,Re,X.count);else if(Q.isInstancedBufferGeometry){const Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ee=Math.min(Q.instanceCount,Xt);ve.renderInstances(oe,Re,Ee)}else ve.render(oe,Re)};function xe(I,W,Q){I.transparent===!0&&I.side===dn&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,vr(I,W,Q),I.side=Ei,I.needsUpdate=!0,vr(I,W,Q),I.side=dn):vr(I,W,Q)}this.compile=function(I,W,Q=null){Q===null&&(Q=I),p=Pt.get(Q),p.init(W),E.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==Q&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const tt=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pt=X.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Nt=pt[Et];xe(Nt,Q,X),tt.add(Nt)}else xe(pt,Q,X),tt.add(pt)}),p=E.pop(),tt},this.compileAsync=function(I,W,Q=null){const tt=this.compile(I,W,Q);return new Promise(X=>{function pt(){if(tt.forEach(function(Et){xt.get(Et).currentProgram.isReady()&&tt.delete(Et)}),tt.size===0){X(I);return}setTimeout(pt,10)}Zt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ue=null;function Xn(I){ue&&ue(I)}function Bn(){Ai.stop()}function Zl(){Ai.start()}const Ai=new Dd;Ai.setAnimationLoop(Xn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(I){ue=I,mt.setAnimationLoop(I),I===null?Ai.stop():Ai.start()},mt.addEventListener("sessionstart",Bn),mt.addEventListener("sessionend",Zl),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,W,w),p=Pt.get(I,E.length),p.init(W),E.push(p),J.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Gt.setFromProjectionMatrix(J,Vn,W.reversedDepth),H=this.localClippingEnabled,Z=gt.init(this.clippingPlanes,H),m=et.get(I,y.length),m.init(),y.push(m),mt.enabled===!0&&mt.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Ta(pt,W,-1/0,x.sortObjects)}Ta(I,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,nt),Ht=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ht&&zt.addToRenderList(m,I),this.info.render.frame++,Z===!0&&gt.beginShadows();const Q=p.state.shadowsArray;Dt.render(Q,I,W),Z===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const pt=W.cameras;if(X.length>0)for(let Et=0,Nt=pt.length;Et<Nt;Et++){const Rt=pt[Et];Ql(tt,X,I,Rt)}Ht&&zt.render(I);for(let Et=0,Nt=pt.length;Et<Nt;Et++){const Rt=pt[Et];Jl(m,I,Rt,Rt.viewport)}}else X.length>0&&Ql(tt,X,I,W),Ht&&zt.render(I),Jl(m,I,W);w!==null&&T===0&&(Bt.updateMultisampleRenderTarget(w),Bt.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,W),bt.resetDefaultState(),M=-1,_=null,E.pop(),E.length>0?(p=E[E.length-1],Z===!0&&gt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ta(I,W,Q,tt){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Gt.intersectsSprite(I)){tt&&It.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);const Et=q.update(I),Nt=I.material;Nt.visible&&m.push(I,Et,Nt,Q,It.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Gt.intersectsObject(I))){const Et=q.update(I),Nt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),It.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(Nt)){const Rt=Et.groups;for(let $t=0,jt=Rt.length;$t<jt;$t++){const Vt=Rt[$t],oe=Nt[Vt.materialIndex];oe&&oe.visible&&m.push(I,Et,oe,Q,It.z,Vt)}}else Nt.visible&&m.push(I,Et,Nt,Q,It.z,null)}}const pt=I.children;for(let Et=0,Nt=pt.length;Et<Nt;Et++)Ta(pt[Et],W,Q,tt)}function Jl(I,W,Q,tt){const X=I.opaque,pt=I.transmissive,Et=I.transparent;p.setupLightsView(Q),Z===!0&&gt.setGlobalState(x.clippingPlanes,Q),tt&&ht.viewport(S.copy(tt)),X.length>0&&gr(X,W,Q),pt.length>0&&gr(pt,W,Q),Et.length>0&&gr(Et,W,Q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ql(I,W,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Wn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?fr:si,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const pt=p.state.transmissionRenderTarget[tt.id],Et=tt.viewport||S;pt.setSize(Et.z*x.transmissionResolutionScale,Et.w*x.transmissionResolutionScale);const Nt=x.getRenderTarget(),Rt=x.getActiveCubeFace(),$t=x.getActiveMipmapLevel();x.setRenderTarget(pt),x.getClearColor(A),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Ht&&zt.render(Q);const jt=x.toneMapping;x.toneMapping=wi;const Vt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),Z===!0&&gt.setGlobalState(x.clippingPlanes,tt),gr(I,Q,tt),Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let pe=0,Re=W.length;pe<Re;pe++){const ye=W[pe],ve=ye.object,Xt=ye.geometry,Ee=ye.material,ce=ye.group;if(Ee.side===dn&&ve.layers.test(tt.layers)){const an=Ee.side;Ee.side=nn,Ee.needsUpdate=!0,tc(ve,Q,tt,Xt,Ee,ce),Ee.side=an,Ee.needsUpdate=!0,oe=!0}}oe===!0&&(Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt))}x.setRenderTarget(Nt,Rt,$t),x.setClearColor(A,D),Vt!==void 0&&(tt.viewport=Vt),x.toneMapping=jt}function gr(I,W,Q){const tt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pt=I.length;X<pt;X++){const Et=I[X],Nt=Et.object,Rt=Et.geometry,$t=Et.group;let jt=Et.material;jt.allowOverride===!0&&tt!==null&&(jt=tt),Nt.layers.test(Q.layers)&&tc(Nt,W,Q,Rt,jt,$t)}}function tc(I,W,Q,tt,X,pt){I.onBeforeRender(x,W,Q,tt,X,pt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(x,W,Q,tt,I,pt),X.transparent===!0&&X.side===dn&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,x.renderBufferDirect(Q,W,tt,X,I,pt),X.side=Ei,X.needsUpdate=!0,x.renderBufferDirect(Q,W,tt,X,I,pt),X.side=dn):x.renderBufferDirect(Q,W,tt,X,I,pt),I.onAfterRender(x,W,Q,tt,X,pt)}function vr(I,W,Q){W.isScene!==!0&&(W=yt);const tt=xt.get(I),X=p.state.lights,pt=p.state.shadowsArray,Et=X.state.version,Nt=Y.getParameters(I,X.state,pt,W,Q),Rt=Y.getProgramCacheKey(Nt);let $t=tt.programs;tt.environment=I.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(I.isMeshStandardMaterial?qt:Yt).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",lt),$t=new Map,tt.programs=$t);let jt=$t.get(Rt);if(jt!==void 0){if(tt.currentProgram===jt&&tt.lightsStateVersion===Et)return nc(I,Nt),jt}else Nt.uniforms=Y.getUniforms(I),I.onBeforeCompile(Nt,x),jt=Y.acquireProgram(Nt,Rt),$t.set(Rt,jt),tt.uniforms=Nt.uniforms;const Vt=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Vt.clippingPlanes=gt.uniform),nc(I,Nt),tt.needsLights=jd(I),tt.lightsStateVersion=Et,tt.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.directionalShadowMap.value=X.state.directionalShadowMap,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotShadowMap.value=X.state.spotShadowMap,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMap.value=X.state.pointShadowMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=jt,tt.uniformsList=null,jt}function ec(I){if(I.uniformsList===null){const W=I.currentProgram.getUniforms();I.uniformsList=ea.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function nc(I,W){const Q=xt.get(I);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Yd(I,W,Q,tt,X){W.isScene!==!0&&(W=yt),Bt.resetTextureUnits();const pt=W.fog,Et=tt.isMeshStandardMaterial?W.environment:null,Nt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Cs,Rt=(tt.isMeshStandardMaterial?qt:Yt).get(tt.envMap||Et),$t=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!Q.morphAttributes.position,oe=!!Q.morphAttributes.normal,pe=!!Q.morphAttributes.color;let Re=wi;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Re=x.toneMapping);const ye=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ve=ye!==void 0?ye.length:0,Xt=xt.get(tt),Ee=p.state.lights;if(Z===!0&&(H===!0||I!==_)){const Ye=I===_&&tt.id===M;gt.setState(tt,I,Ye)}let ce=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ee.state.version||Xt.outputColorSpace!==Nt||X.isBatchedMesh&&Xt.batching===!1||!X.isBatchedMesh&&Xt.batching===!0||X.isBatchedMesh&&Xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xt.instancing===!1||!X.isInstancedMesh&&Xt.instancing===!0||X.isSkinnedMesh&&Xt.skinning===!1||!X.isSkinnedMesh&&Xt.skinning===!0||X.isInstancedMesh&&Xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xt.instancingMorph===!1&&X.morphTexture!==null||Xt.envMap!==Rt||tt.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==$t||Xt.vertexTangents!==jt||Xt.morphTargets!==Vt||Xt.morphNormals!==oe||Xt.morphColors!==pe||Xt.toneMapping!==Re||Xt.morphTargetsCount!==ve)&&(ce=!0):(ce=!0,Xt.__version=tt.version);let an=Xt.currentProgram;ce===!0&&(an=vr(tt,W,X));let Yi=!1,on=!1,Ns=!1;const Te=an.getUniforms(),gn=Xt.uniforms;if(ht.useProgram(an.program)&&(Yi=!0,on=!0,Ns=!0),tt.id!==M&&(M=tt.id,on=!0),Yi||_!==I){ht.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Te.setValue(O,"projectionMatrix",I.projectionMatrix),Te.setValue(O,"viewMatrix",I.matrixWorldInverse);const tn=Te.map.cameraPosition;tn!==void 0&&tn.setValue(O,_t.setFromMatrixPosition(I.matrixWorld)),ot.logarithmicDepthBuffer&&Te.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Te.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,on=!0,Ns=!0)}if(X.isSkinnedMesh){Te.setOptional(O,X,"bindMatrix"),Te.setOptional(O,X,"bindMatrixInverse");const Ye=X.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Te.setValue(O,"boneTexture",Ye.boneTexture,Bt))}X.isBatchedMesh&&(Te.setOptional(O,X,"batchingTexture"),Te.setValue(O,"batchingTexture",X._matricesTexture,Bt),Te.setOptional(O,X,"batchingIdTexture"),Te.setValue(O,"batchingIdTexture",X._indirectTexture,Bt),Te.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Te.setValue(O,"batchingColorTexture",X._colorsTexture,Bt));const vn=Q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ut.update(X,Q,an),(on||Xt.receiveShadow!==X.receiveShadow)&&(Xt.receiveShadow=X.receiveShadow,Te.setValue(O,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(gn.envMap.value=Rt,gn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(gn.envMapIntensity.value=W.environmentIntensity),on&&(Te.setValue(O,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&Kd(gn,Ns),pt&&tt.fog===!0&&it.refreshFogUniforms(gn,pt),it.refreshMaterialUniforms(gn,tt,k,V,p.state.transmissionRenderTarget[I.id]),ea.upload(O,ec(Xt),gn,Bt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ea.upload(O,ec(Xt),gn,Bt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Te.setValue(O,"center",X.center),Te.setValue(O,"modelViewMatrix",X.modelViewMatrix),Te.setValue(O,"normalMatrix",X.normalMatrix),Te.setValue(O,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Ye=tt.uniformsGroups;for(let tn=0,Aa=Ye.length;tn<Aa;tn++){const Ri=Ye[tn];Qt.update(Ri,an),Qt.bind(Ri,an)}}return an}function Kd(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function jd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,W,Q){const tt=xt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),xt.get(I.texture).__webglTexture=W,xt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){const Q=xt.get(I);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const Zd=O.createFramebuffer();this.setRenderTarget=function(I,W=0,Q=0){w=I,b=W,T=Q;let tt=!0,X=null,pt=!1,Et=!1;if(I){const Rt=xt.get(I);if(Rt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(O.FRAMEBUFFER,null),tt=!1;else if(Rt.__webglFramebuffer===void 0)Bt.setupRenderTarget(I);else if(Rt.__hasExternalTextures)Bt.rebindTextures(I,xt.get(I.texture).__webglTexture,xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Vt=I.depthTexture;if(Rt.__boundDepthTexture!==Vt){if(Vt!==null&&xt.has(Vt)&&(I.width!==Vt.image.width||I.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(I)}}const $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);const jt=xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[W])?X=jt[W][Q]:X=jt[W],pt=!0):I.samples>0&&Bt.useMultisampledRTT(I)===!1?X=xt.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[Q]:X=jt,S.copy(I.viewport),R.copy(I.scissor),L=I.scissorTest}else S.copy(st).multiplyScalar(k).floor(),R.copy(ct).multiplyScalar(k).floor(),L=Tt;if(Q!==0&&(X=Zd),ht.bindFramebuffer(O.FRAMEBUFFER,X)&&tt&&ht.drawBuffers(I,X),ht.viewport(S),ht.scissor(R),ht.setScissorTest(L),pt){const Rt=xt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Rt.__webglTexture,Q)}else if(Et){const Rt=W;for(let $t=0;$t<I.textures.length;$t++){const jt=xt.get(I.textures[$t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+$t,jt.__webglTexture,Q,Rt)}}else if(I!==null&&Q!==0){const Rt=xt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(I,W,Q,tt,X,pt,Et,Nt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){ht.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const $t=I.textures[Nt],jt=$t.format,Vt=$t.type;if(!ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-tt&&Q>=0&&Q<=I.height-X&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Nt),O.readPixels(W,Q,tt,X,At.convert(jt),At.convert(Vt),pt))}finally{const $t=w!==null?xt.get(w).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,W,Q,tt,X,pt,Et,Nt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt)if(W>=0&&W<=I.width-tt&&Q>=0&&Q<=I.height-X){ht.bindFramebuffer(O.FRAMEBUFFER,Rt);const $t=I.textures[Nt],jt=$t.format,Vt=$t.type;if(!ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Nt),O.readPixels(W,Q,tt,X,At.convert(jt),At.convert(Vt),0);const pe=w!==null?xt.get(w).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,pe);const Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rp(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.deleteBuffer(oe),O.deleteSync(Re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,Q=0){const tt=Math.pow(2,-Q),X=Math.floor(I.image.width*tt),pt=Math.floor(I.image.height*tt),Et=W!==null?W.x:0,Nt=W!==null?W.y:0;Bt.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Et,Nt,X,pt),ht.unbindTexture()};const Jd=O.createFramebuffer(),Qd=O.createFramebuffer();this.copyTextureToTexture=function(I,W,Q=null,tt=null,X=0,pt=null){pt===null&&(X!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let Et,Nt,Rt,$t,jt,Vt,oe,pe,Re;const ye=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(Q!==null)Et=Q.max.x-Q.min.x,Nt=Q.max.y-Q.min.y,Rt=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,jt=Q.min.y,Vt=Q.isBox3?Q.min.z:0;else{const vn=Math.pow(2,-X);Et=Math.floor(ye.width*vn),Nt=Math.floor(ye.height*vn),I.isDataArrayTexture?Rt=ye.depth:I.isData3DTexture?Rt=Math.floor(ye.depth*vn):Rt=1,$t=0,jt=0,Vt=0}tt!==null?(oe=tt.x,pe=tt.y,Re=tt.z):(oe=0,pe=0,Re=0);const ve=At.convert(W.format),Xt=At.convert(W.type);let Ee;W.isData3DTexture?(Bt.setTexture3D(W,0),Ee=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Bt.setTexture2DArray(W,0),Ee=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(W,0),Ee=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=O.getParameter(O.UNPACK_ROW_LENGTH),an=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Yi=O.getParameter(O.UNPACK_SKIP_PIXELS),on=O.getParameter(O.UNPACK_SKIP_ROWS),Ns=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$t),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Vt);const Te=I.isDataArrayTexture||I.isData3DTexture,gn=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){const vn=xt.get(I),Ye=xt.get(W),tn=xt.get(vn.__renderTarget),Aa=xt.get(Ye.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,tn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Aa.__webglFramebuffer);for(let Ri=0;Ri<Rt;Ri++)Te&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,X,Vt+Ri),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(W).__webglTexture,pt,Re+Ri)),O.blitFramebuffer($t,jt,Et,Nt,oe,pe,Et,Nt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||xt.has(I)){const vn=xt.get(I),Ye=xt.get(W);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Jd),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qd);for(let tn=0;tn<Rt;tn++)Te?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vn.__webglTexture,X,Vt+tn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vn.__webglTexture,X),gn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,pt,Re+tn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,pt),X!==0?O.blitFramebuffer($t,jt,Et,Nt,oe,pe,Et,Nt,O.COLOR_BUFFER_BIT,O.NEAREST):gn?O.copyTexSubImage3D(Ee,pt,oe,pe,Re+tn,$t,jt,Et,Nt):O.copyTexSubImage2D(Ee,pt,oe,pe,$t,jt,Et,Nt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gn?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ee,pt,oe,pe,Re,Et,Nt,Rt,ve,Xt,ye.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,pt,oe,pe,Re,Et,Nt,Rt,ve,ye.data):O.texSubImage3D(Ee,pt,oe,pe,Re,Et,Nt,Rt,ve,Xt,ye):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,oe,pe,Et,Nt,ve,Xt,ye.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,oe,pe,ye.width,ye.height,ve,ye.data):O.texSubImage2D(O.TEXTURE_2D,pt,oe,pe,Et,Nt,ve,Xt,ye);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,an),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yi),O.pixelStorei(O.UNPACK_SKIP_ROWS,on),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ns),pt===0&&W.generateMipmaps&&O.generateMipmap(Ee),ht.unbindTexture()},this.initRenderTarget=function(I){xt.get(I).__webglFramebuffer===void 0&&Bt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Bt.setTextureCube(I,0):I.isData3DTexture?Bt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Bt.setTexture2DArray(I,0):Bt.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){b=0,T=0,w=null,ht.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function Od(){const i=new Float32Array(13800);for(let s=0;s<i.length;s++)i[s]=Math.random();const t=new Ae;t.setAttribute("position",new pn(i,3));const e=new Je({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0}},vertexShader:`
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
    }`}),n=new Td(t,e);return n.frustumCulled=!1,n.renderOrder=7,n}function zv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=bh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][f]);const g=bh(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function bh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new pn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);o.setComponent(f+d,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const qs=new B;function xn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;qs.copy(t),qs[n]=0,qs.normalize();const c=.5*a/(a+o),h=1-qs.angleTo(i)/l;return Math.sign(qs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Vl extends Vi{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,v=new B,m=.5/a;for(let p=0,y=0;p<d.length;p+=3,y+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),u[y+0]=xn(v,c,"z","y",r,n),u[y+1]=1-xn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),u[y+0]=1-xn(v,c,"z","y",r,n),u[y+1]=1-xn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),u[y+0]=1-xn(v,c,"x","z",r,t),u[y+1]=xn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[y+0]=1-xn(v,c,"x","z",r,t),u[y+1]=1-xn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[y+0]=1-xn(v,c,"x","y",r,t),u[y+1]=1-xn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),u[y+0]=xn(v,c,"x","y",r,t),u[y+1]=1-xn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Vl(t.width,t.height,t.depth,t.segments,t.radius)}}function _e(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Np(n);return s.colorSpace=Xe,s.anisotropy=4,s}function Ft(i,t){return new xa({color:i,map:t||null,side:dn})}function Wt(i,t,e,n=0,s=0,r=0){const a=new $e(t,e);return i.add(a),a.position.set(n,s,r),a}function $(i,t,e,n,s,r,a,o,l=0){return Wt(i,l?new Vl(r,a,o,2,l):new Vi(r,a,o),t,e,n,s)}function be(i,t,e,n,s,r,a){return Wt(i,new Wi(r,a),t,e,n,s)}function Ti(i){const t=new Map;for(const e of[...i.children]){if(!(e instanceof $e))continue;const n=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new se(new Float32Array(2*s.attributes.position.count),2)),n.push(s),t.set(e.material,n),i.remove(e)}t.forEach((e,n)=>{const s=zv(e);Wt(i,s,n);for(const r of e)r.dispose()})}const Gv=_e(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);for(const[e,n]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});function Be(i,t,e,n,s,r,a,o=1){const l=new da(new Fl({map:Gv,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:oa}));return l.position.set(e,n,s),l.scale.set(r,a,1),i.add(l),l}function Wl(){const i=new Uint8Array(1048576);let t=877;for(let n=0;n<i.length;n++)t=Math.imul(t,1664525)+1013904223|0,i[n]=t>>>24;const e=new Lp(i,512,512,Sn);return e.wrapS=e.wrapT=ii,e.magFilter=Dn,e.minFilter=yi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const ul={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function Hv(i){const{square:t,hatch:e,low:n}=i;return Ft(16777215,_e(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,l)=>r.addColorStop(l/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),i.vintage){const o=i.id==="shiden"||i.id==="kiri"?2:1;for(let l=0;l<o;l++){s.fillStyle="#141827",s.fillRect(403/o*l+5,9,403/o-4,110);const c=i.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,f)=>h.addColorStop(f/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/o*l+16,21,403/o-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(l+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(i.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=i.id==="guren"?4:i.id==="tsuki"?2:3;for(let l=0;l<o;l++){const c=320/o,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(i.id==="sora"||i.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=n?3:2;for(let o=0;o<a;o++){const l=16+404*(o+.5)/a,c=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function Vv(){const i=_e(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Ft(16777215,i)}const Xl=new hl().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Xl.wrapS=ii;const Bd=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,j=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>ip.smoothstep(e,i,t);function zd(i,t,e){return[j(i[0],t[0],e),j(i[1],t[1],e),j(i[2],t[2],e)]}function St(i,t=0,e=0,n=0){return[i[0]+t,i[1]+e,i[2]+n]}function Se(i){const t=i.slice(1).map(([n,s],r)=>(s-i[r][1])/(n-i[r][0])),e=i.map((n,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return n=>{const s=i.findIndex(h=>h[0]>=n);if(s<1)return i[s===0?0:i.length-1][1];const[r,a]=i[s-1],[o,l]=i[s],c=(n-r)/(o-r);return j(a,l,c*c*(3-2*c))+(o-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function rt(i,t,e,n,s){const r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){const d=h/e,f=c/n;if(r.push(...s(d,f)),a.push(d,f),h<e&&c<n){const u=c*(e+1)+h,g=u+e+1;o.push(u,u+1,g,g,u+1,g+1)}}const l=new Ae;return l.setAttribute("position",new se(r,3)),l.setAttribute("uv",new se(a,2)),l.setIndex(o),l.computeVertexNormals(),Wt(i,l,t)}function dt(i,t,e,n,s){const r=new Pd(Array.from({length:e+1},(a,o)=>new B(...s(o/e))));Wt(i,new zl(r,e,n,4,!1),t)}function ms(i,t,e){const n=e==="glass"||e==="windshield";return new Je({side:dn,uniforms:{garage:{value:Xl},studio:{value:!1},base:{value:new ae(i)},city:{value:t}},defines:{IS_GLASS:Number(n),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      ${Bd}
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
      }`})}function na(i,t,e,n,s,r=.012){rt(i,e,13,6,n);for(const a of[0,1,2,3])rt(i,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,f]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][a];return St(n(d,f),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function Wv(i,t,e,n){const{snout:s,modern:r,gt:a,id:o,open:l,hatch:c,square:h,vintage:d,low:f,touring:u}=t,{paint:g,metal:v,trim:m,smoke:p}=e,y=o==="guren"||o==="enrai"||o==="hayate",E=o==="ibuki",x=o==="hakurei"||o==="kagero",P=(b,T)=>{const w=b*2-1,M=y?.496+.102*Math.sin(T*2.68):u?.491-.084*T:l?.455-.113*(1-T)**2:x?.552-.069*T:c?.406+.082*T:.518-.046*T,_=y?.015*w*w:l?.058*w*w:.006*w*w,S=y?.176:x?.19:.204,R=y?.511:l?.467:x?.456:d?.388:.43;return s(M*w*(1-(l?.128:.044)*(2*T-1)**6),j(S,R,T)+_*(1-.63*T),.018)};na(i,a||l?m:g,n,P,-1,.031);for(let b=0;b<(d?3:5);b++)rt(i,y?p:m,16,1,(T,w)=>St(P(T,.146+.138*b+.028*w),0,0,-.011));if(!f&&!y){const b=(T,w)=>{const M=ul[o]?ul[o][0]-.064:E?.307:u?.285:x?.244:c?.189:.246;return s((2*T-1)*(M+.041*w),.535+(u?.148:h?.124:.092)*w,.013)};if(na(i,u?v:m,n,b,-1,.062),u&&!d)for(let T=0;T<10;T++)rt(i,v,2,4,(w,M)=>St(b(.055+T*.097+.009*w,M),0,0,-.009));for(const T of[-1,1])$(i,v,.014*T,.587,-2.152,.018,.068,.021,.005).rotation.z=T*-.46}for(const b of[-1,1]){const T=(w,M)=>{const _=y?j(.555+.119*M,.922-.022*M,w):l?j(.563+.089*M,.814+.036*M,w):j(.578+.039*M,.866-.027*M,w),S=y?.181+.241*M+.061*w:E?.211+.234*M:.23+.158*M+.026*w;return s(b*(_-.018*(2*w-1)*(2*M-1)**4),S,.019)};if(na(i,y?m:g,n,T,-1,.052),y||r||l)for(let w=0;w<(l?1:3);w++)rt(i,w===2&&r?v:m,9,3,(M,_)=>St(T(M,(l?.54:.22+w*.256)+.069*_),0,0,-.015-.022*_));else{const w=E?.076:d?.035:.042,M=T(.522,.481);for(const[_,S]of[m,v,p].entries()){const R=Wt(i,new Tn(w*(1-_*.143),16,9),S,...St(M,0,0,.008-_*.011));R.scale.z=.52}}(a||r)&&rt(i,m,16,5,(w,M)=>s(b*(.451+.534*w),.12+.046*M+.06*w**4,.045+.009*Math.sin(M*Math.PI)))}if(rt(i,m,34,3,(b,T)=>s((2*b-1)*.99,.122+.036*T,a?.042:.017)),h&&!t.design)for(const b of[-1,1])for(let T=0;T<4;T++)rt(i,m,4,2,(w,M)=>St(t.top(b*(.23+w*.23),-1.57+T*.08+M*.046),0,.006))}function Xv(i,t,e,n,s,r,a,o){const l=(c,h)=>{for(let d=1;d<h.length;d++){const[f,u]=h[d-1],[g,v]=h[d];rt(i,c,24,1,(m,p)=>{const y=Math.PI*m*2,E=r*j(f,g,p);return[e+E*Math.cos(y)*a,n+E*Math.sin(y),s+j(u,v,p)+.011*Math.sin(y)]})}};l(t.trim,[[.91,-.176],[1,-.031]]),l(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),l(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),o&&l(t.smoke,[[1.006,-.029],[1.007,-.012]])}function qv(i,t,e,n){const{id:s,modern:r,gt:a,tail:o,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:f,paint:u,black:g,light:v}=e,m=s==="guren"||s==="enrai",p=m||s==="hayate"||s==="tsuki",y=s==="guren",E=s==="momo",x=!E&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),P=y?.046:r?.048:a?.061:c?.037:.049,b=c?.158:p?.212:.165,T=E?.08:y?.625:l?.637:p?.653:.591;if(p||E){const w=S=>{const R=Math.abs(S);return m?.26+.125*R**2+.095*R**8:r?.219+.144*R*R:E?.298-.106*R*R:.205+.082*R*R},M=(S,R)=>{const L=S*2-1;return o(L*(.946-.026*R),j(.114,w(L),R),.018)};rt(i,f,38,9,M),dt(i,g,38,.007,S=>M(S,1)),(m||s==="hayate")&&(dt(i,u,34,.009,S=>St(M(S,.917),0,0,.006)),$(i,g,0,.18,2.206,.205,.07,.019,.008),E||$(i,v,0,.193,2.223,.145,.035,.013,.004));const _=E?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const S of _)rt(i,f,10,5,(R,L)=>{const A=Math.PI*2*R;return[S*(1.158-.158*L)+.011*Math.sin(A),.086+L*(m?.149:.119),2.164+.126*Math.cos(A)-.026*L]})}(l||c)&&dt(i,d,39,.007,w=>o((w*2-1)*.969,.538,.01));for(const w of[-1,1]){if((!h||r)&&!c){const R=(L,A)=>{const D=m?.638+.215*L:.585+.224*L;return o(w*D,(m?.448:r?.386:.324)+.026*A+(m?.029:.008)*L,.023)};if(m){const L=(A,D)=>o(w*(.596+.263*A+.035*D),.361+(m?.143:.115)*D+.027*A,.018);na(i,f,n,L,1,.053);for(let A=0;A<2;A++)rt(i,f,8,2,(D,N)=>St(L(D,.216+A*.221+N*.075),0,0,.016))}rt(i,g,10,2,R),rt(i,v,9,1,(L,A)=>St(R(.047+.911*L,.164+.67*A),0,0,.003))}if(!E&&w>0&&!x)continue;const M=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,_=y?.147:P*M+.026,S=w*T;rt(i,g,26,3,(R,L)=>{const A=2*Math.PI*R,D=S+Math.cos(A)*_*L;return o(D/(t.square?.904:.879),b+Math.sin(A)*(P+.026)*L,.025)});for(const R of y?[-.065,.065]:[0])Xv(i,e,S+R,b,o((S+R)/.901,b)[2]+.085,P,M,m||a)}return{x:-T,y:b,twin:x||E}}function $v(i,t,e){const{id:n,open:s,top:r,tail:a,side:o,snout:l,vintage:c,modern:h,wb:d,front:f,hatch:u}=t,{paint:g,trim:v,metal:m,black:p,smoke:y,light:E}=e,x=-1,P=d+.294;dt(i,v,24,.0029,w=>{const M=w*2*Math.PI,_=S=>c?Math.sign(S)*Math.abs(S)**.48:S;return St(o(x,P+.099*_(Math.cos(M)),.742+.066*_(Math.sin(M))),-.006)});for(const w of[-1,1]){dt(i,v,12,.003,_=>St(o(w,j(-1.836,-1.582,_),.548+_*.053),w*.004));const M=o(w,-.985,.659);h?$(i,m,1.026*w,.91,-.764,.115,.012,.019,.005).rotation.y=w*.245:($(i,v,...M,.025,.041,.093,.012),$(i,c?Ft(13986069):m,...St(M,.011*w),.015,.028,.077,.009)),u&&dt(i,v,23,.004,_=>a(w*(.582+.112*_),.569+_*.331,.006))}const T=n==="fuji"||n==="shiden";if(s){rt(i,v,28,13,(M,_)=>St(r((2*M-1)*(.92-.14*_**5),j(f+.052,.743,_)),0,.009)),$(i,p,0,.914,.184,1.308,.069,.858,.033),$(i,v,0,.941,f+.131,1.25,.067,.139,.024);const w=Wt(i,new En(.129,.013,5,23),p,.364,.963,-.018);w.rotation.x=-.298;for(const M of[-1,1])$(i,v,M*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,$(i,p,M*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,$(i,g,M*.369,1.079,.457,.27,.042,.039,.009),dt(i,n==="reika"?v:m,22,.026,S=>[M*.365+.183*Math.cos(S*Math.PI),.927+.312*Math.sin(S*Math.PI),.512]),rt(i,y,8,14,(S,R)=>St(r(M*j(.991,.804,R),j(-1.035+.725*R,f+.044,S)),M*.013,.014)),Wt(i,new Tn(1,18,8),n==="reika"?g:v,M*.365,.88,.694).scale.set(.238,.149,.323);dt(i,v,24,.024,M=>St(r((2*M-1)*.802,f+.029),0,.014)),dt(i,E,12,.012,M=>St(r((2*M-1)*.249,.928),0,.012))}if(c){const w=n==="kiri",M=T?m:v;for(const _ of[-1,1]){const S=d-t.archR-.002,R=d+t.archR+.002;for(const[L,A]of[[-1.84,-R],[-S,S],[R,1.84]]){const D=(N,V,k,K)=>rt(i,N,21,4,(nt,st)=>St(o(_,j(L,A,nt),j(V,k,st)),_*K*(1-.97*Math.pow(Math.abs(j(L,A,nt))/1.84,40))));w&&D(v,.145,.438,.013),D(v,w?.428:.405,w?.479:.467,.02),D(M,.445,.454,.023),(n==="shiden"||w||n==="anzu")&&D(w?v:m,.49,.508,.012),w&&L===-S&&D(v,.126,.239,.047)}if(n==="shiden"||n==="kiri")for(let L=0;L<4;L++)rt(i,v,7,3,(A,D)=>{const N=j(.63,1.027,A)-.243*D;return St(r(_*(.97-.032*L-.022*D),N-.07*L),_*.025,.012)})}for(const _ of[a,l]){const S=(R,L,A,D)=>rt(i,R,70,6,(N,V)=>St(_(N*2-1,j(L,A,V),D),.003*(N*2-1)));S(v,.411,.479,.012),S(M,.452,.468,.016),w&&S(v,.145,.441,.009)}if(T){for(let _=0;_<3;_++)rt(i,m,12,1,(S,R)=>l((2*S-1)*.232,.546+_*.036+.01*R,.021));dt(i,m,36,.009,_=>a((_*2-1)*.97,.559,.013))}if(n==="nagi"){const _=Ft(15006207);for(const S of[-1,1]){const R=.556*S;$(i,v,R,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,$(i,g,R,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,$(i,m,R,.839,-1.903,.305,.124,.033,.011),$(i,_,R,.839,-1.926,.273,.097,.019,.008)}for(let S=0;S<8;S++){const R=.528+.135*S;rt(i,v,22,3,(L,A)=>St(r((2*L-1)*.733,R+A*.098),0,.028+.009*A))}for(const S of[-1,1])dt(i,v,20,.014,R=>St(r(.733*S,.528+1.044*R),0,.03))}}if(n==="seto")for(const w of[-1,1]){dt(i,m,28,.021,M=>St(r(w*.656,j(-.54,1.348,M)),0,.016+.075*Math.sin(M*Math.PI)**.4));for(const M of[-.491,.453,1.29])$(i,v,...r(w*.656,M),.067,.123,.142,.015)}if(n==="ibuki"){$(i,g,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,$(i,v,0,.88,-1.71,.61,.087,.032,.012);for(const w of[-.228,-.075,.075,.228])$(i,p,w,.881,-1.731,.135,.066,.012,.004)}if(n==="enrai"){rt(i,v,32,12,(w,M)=>St(r((2*w-1)*(.667+.077*M),j(-1.84,-1.142,M)),0,.008));for(const w of[-1,1])for(let M=0;M<4;M++){const _=-1.65+.091*M;rt(i,p,8,3,(S,R)=>St(r(w*(.256+.295*S),_+.051*R-.047*S),0,.017)),rt(i,v,8,1,(S,R)=>St(r(w*(.256+.295*S),_+.026*R-.047*S),0,.026+.015*R))}}if(h||n==="enrai"){for(const w of[-1,1]){if(n==="enrai"){const M=(_,S)=>{const R=.583+.227*_+.103*(1-S),L=.321+.236*S+.075*_-.051*_*(1-S);return St(o(w,R,L),w*(.011+.046*S*_))};rt(i,v,16,8,M),dt(i,g,18,.018,_=>M(_,1)),dt(i,g,12,.015,_=>M(1,_));for(let _=0;_<3;_++)rt(i,p,9,3,(S,R)=>St(M(S,.21+.196*_+.079*R),w*(.005+.013*R)))}else if(n==="guren"||n==="tsuki"){const M=(_,S)=>St(o(w,-.859+_*(n==="tsuki"?.342:.214)+.026*S,.674+.045*S-.024*_+.01*S*_),w*.016);rt(i,v,12,5,M),dt(i,m,13,.006,_=>M(_,.922)),dt(i,y,13,.006,_=>M(_,.415))}t.gt&&rt(i,v,20,4,(M,_)=>St(o(w,(M*2-1)*(d-.391),.113+.068*_+.105*_*M**6),.06*w)),n==="guren"&&rt(i,g,16,1,(M,_)=>St(o(w,(M*2-1)*.89,.119+.012*_),.064*w))}t.gt&&rt(i,v,34,5,(w,M)=>l((2*w-1)*.98,.106+.043*M,.048)),!u&&!s&&rt(i,v,14,6,(w,M)=>{const _=w*Math.PI*2;return[.037*Math.sin(_)*(1-M),t.roof-.043+.107*M,t.rear-.124+.135*Math.cos(_)*(1-M)+.087*M]}),(n==="guren"||n==="tsuki")&&rt(i,E,28,2,(w,M)=>a((2*w-1)*.298,.699+M*.014,.022))}}function Yv(i,t){const e=new Le;i.add(e);const n=.365;$(e,t.trim,n,.975,.205,.406,.19,.178,.07);for(const o of[-1,1])dt(e,t.trim,9,.044,l=>[n+o*(.183-.065*l),1.023-.049*Math.sin(l*Math.PI),.218-.212*l]),$(e,t.black,n+o*.112,1.023,.01,.058,.072,.064,.021);const s=Ft(14805227);Wt(e,new Tn(1,24,14),t.metal,n,1.171,.173).scale.set(.132,.146,.152),Wt(e,new Tn(1,20,10),t.smoke,n,1.167,.119).scale.set(.135,.076,.128);for(const[o,l,c]of[[-.01,.104,t.trim],[.103,.115,t.paint],[.252,.05,s]])rt(e,c,26,3,(h,d)=>{const f=h*Math.PI*2,u=o+d*l;return[n+.134*Math.cos(f)*Math.cos(u),1.171+.148*Math.sin(u),.173+.154*Math.sin(f)*Math.cos(u)]});return e}const Gd={shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.394,.561,1.12,1.333],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}};function Kv(i,t,e){const{front:n,rear:s,rearBase:r,roof:a,top:o,glassInset:l,doors:c,hatch:h,vintage:d,touring:f,modern:u}=t,{paint:g,trim:v,metal:m,black:p,window:y,backlight:E}=e,x=l+.012,P=.992,b=(A,D)=>A?r-.025-.065*D*D:-1.111+.078*D*D,T=(A,D)=>A?s-.069*D*D:n+.076*D*D,w=A=>j(x-.012,x-.046,A),M=f||d,_=(A,D,N=.009)=>dt(i,A,24,N,D);for(const A of[!1,!0]){const D=A?1:-1,N=w(0),V=b(A,1),k=(K,nt)=>{const st=2*K-1;return o(w(nt)*st,j(b(A,st),T(A,st),nt))};rt(i,g,52,19,(K,nt)=>{const st=2*K-1;return o(st,j(D*1.84,b(A,Math.min(1,Math.abs(st)/N)),nt))}),rt(i,A?E:y,28,12,k),_(v,K=>k(K,0),.016),_(v,K=>k(K,1),.013);for(const K of[-1,1])rt(i,g,5,14,(nt,st)=>o(K*j(w(st),x,nt),j(V,T(A,1),st))),_(v,nt=>k((K+1)/2,nt),.009),M&&_(m,nt=>St(k((K+1)/2,nt),.009*K,.005),.004);if(A)h&&(dt(i,v,12,.012,K=>St(k(.426+.321*K,.108+.058*K),0,.007,.016)),$(i,v,...St(k(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const K of[0,.418])dt(i,v,12,.008,nt=>St(k(.037+K+nt*.401,.049+.053*nt),0,.008)),dt(i,v,6,.01,nt=>St(k(.095+K+nt*.226,.017+.066*nt),0,.007))}const S=w(1);rt(i,g,38,17,(A,D)=>{const N=x*(2*A-1),V=Math.min(1,Math.abs(N)/S);return o(N,j(T(!1,V),T(!0,V),D))});for(const A of[-1,1]){const D=b(!1,1),N=b(!0,1),V=st=>j(-.946,n+.141,st)+.063*st**6,k=st=>j(Math.min(N-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),st)-.066*st**6,K=(st,ct)=>o(A*j(P,x,ct),st),nt=(st,ct)=>K(j(V(ct),k(ct),st),ct);rt(i,y,31,12,nt),rt(i,g,5,14,(st,ct)=>K(j(D,V(ct),st),ct)),rt(i,g,12,14,(st,ct)=>K(j(k(ct),N,st),ct)),rt(i,g,33,2,(st,ct)=>o(A*j(P,1,ct),j(D,N,st)));for(const st of[0,1])_(v,ct=>nt(st,ct),.014),_(v,ct=>nt(ct,st),.013),M&&_(m,ct=>St(nt(ct,st),A*.012,.006),.006);for(const st of c&&h?[.062,.987]:c?[.062]:[.516]){const ct=(Tt,Gt)=>St(K(Math.min(k(Gt)-.008,st+Gt*(c?.044:-.094))+(Tt-.5)*(c?.107:.058),Gt),A*.008,.004);(c||h||d||s>.56)&&(rt(i,v,2,13,ct),_(p,Tt=>St(ct(.48,Tt),.004*A),.004))}_(v,st=>St(o(A*j(.778,.885,st),j(r,1.829,st)),0,.004),.0034),_(v,st=>St(o(A*j(.612,.772,st),j(-1.84,-1.041,st)),0,.004),.0038)}const R=a-.414;$(i,p,0,.743,.082,1.449,.108,2.26,.037),$(i,v,0,.814,-.781,1.316,.119,.418,.047),$(i,p,.34,.866,-.649,.435,.092,.152,.044),$(i,v,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),$(i,p,0,a-.164,n-.038,.243,.068,.045,.014),$(i,p,0,a-.111,n-.042,.021,.11,.023);for(const A of[-1,1]){$(i,v,A*.355,R+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const D of[-1,1])$(i,v,A*.355+D*.185,R+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const D of[-1,1])$(i,m,A*.355+D*.067,R+.197,.174,.011,.095,.011);$(i,v,A*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,$(i,p,A*.728,.782,0,.071,.133,1.829),c&&$(i,v,A*.36,a-.327,.897,.227,.178,.122,.041)}const L=Wt(i,new En(.158,.017,6,24),v,.346,.927,-.461);L.rotation.x=-.346,$(i,p,.346,.908,-.462,.263,.073,.042,.026),(u||f)&&$(i,p,0,.91,-.723,.253,.114,.055,.009)}function jv(i,t,e){const{paint:n,trim:s,smoke:r,black:a}=e,{id:o,year:l}=t,c=Gd[o],h=l<1990,d=l>=2010,f=o==="wakaba"||c?.kind==="hatch"||c?.kind==="wagon",u=o==="hakurei"||h&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||c?.kind==="open"||c?.kind==="fastback"&&!u,v=o==="raijin",m=c?.kind==="open",p=c?.kind==="sedan"||c?.kind==="wagon"||o==="hayate",y=1.84,E=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",x=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),P=o==="nagi"||o==="homura"||o==="reika",b=x||o==="kiri"||o==="hayate"||o==="shiden",T=d&&!m?.032:x?.02:0,w=x?.02:d?.013:b?.008:0,M=c?.scale??(f?[.874,1,.907]:u?[.918,1,1.039]:g?[.917,1,.98]:v?[.911,1,1.018]:[.905,1,1.01]),_=t.chassis.wheelbase/(2*M[2]),S=M[1]/M[2],R=Se([[-1.84,P?.693:u?.755:d?.729:.708],[-1.39,d||x?.818:.787],[-.83,.813],[.1,d&&!m?.848:.816],[.72,d?.904:x?.87:.849],[1.34,(d?.929:h?.856:g?.9:.872)+T],[1.84,(f?.907:u?.886:g?.853:.876)+T]]),[L,A,D,N]=c?.cabin??[u?-.54:f?-.58:g?-.286:-.404,f?1.202:u?.7:g?.388:v?.532:.581,f?1.818:u?1.398:g?1.746:v?1.612:1.573,f?1.432:u?1.362:g?1.232:v?1.29:1.313],V=N+(f?.019:P?.014:x?.012:0),k=h?.843:d?.874:.858,K=Se([[-1.84,R(-y)+.028],[-1.35,.812],[-1.13,k],[j(-1.13,L,.192),j(k,V,.17)],[j(-1.13,L,.79),j(k,V,.78)],[L,V-(h?.029:.066)],[j(L,A,.49),V],[A,V-(h?.022:.039)],[j(A,D,.216),j(V,R(D)+.045,.224)],[j(A,D,.834),j(V,R(D)+.045,.856)],[D,R(D)+.048],[1.84,R(y)+.032]]),nt=Se([[-1.84,.872],[-1.34,(h?.929:.945)+w*.82],[-.78,.9],[-.06,.891],[.63,.916+w*.41],[_,(d&&!f?1.008:g?.992:f?.935:.97)+w],[1.84,(u?.927:.894)+w*.95]]),st=Se([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),ct=t.wheelRadius/M[1],Tt=ct,Gt=ct+(E||f||h?.051:.039),Z=Gt*S;function H(ot,ht){const kt=Math.abs(Math.abs(ot)-_),xt=R(ot),Bt=xt-(d?.132-.042*ot:.093),Yt=(d?.023:.012)*Math.exp(-(((ht-Bt)/.035)**2)),qt=(x?.023:d?.018:h?.005:.009)*(1-De(.57,1.05,Math.abs(ot)))*Math.exp(-(((ht-.377-.057*ot)/.133)**2)),U=(d?1.4:h?.52:1)*De(.26,.65,ht)*(1-De(.29,.655,kt))*(u?.018:.028);return nt(ot)+st(ht)*(h?.58:1)+U+Yt-qt-(u?.041:.061)*De(xt-.079,xt,ht)}const J=(ot,ht,kt)=>[ot*H(ht,kt),kt,ht],_t=h?.812:f||E?.805:u?.792:x?.745:d?.738:.762,It=Se([[0,1],[.43,.983],[_t-.054,.954],[_t,.895],[j(_t,1,.75),.23],[1,0]]),yt=(ot,ht)=>{const kt=R(ht),xt=K(ht)-kt,Bt=H(ht,kt),Yt=Math.abs(ot),qt=De(.045,.204,xt),U=De(.81,1.44,ht)*(x?.058:g?.031:.012),C=It(Yt);let q=kt+xt*j(1-Yt*Yt,C,qt);const Y=1-De(-1.37,-1.085,ht);if(q+=Y*((d?.048:.024)*Math.exp(-(((Yt-.736)/.148)**2))-(P?.035:.015)*(1-Yt*Yt)),h||(q+=.024*(1-De(.43,.615,Yt))*Y),!f&&x&&(q+=.034*De(.52,.821,Yt)*(1-De(.83,1,Yt))*De(.404,1.34,ht)),m){const et=1-De(L+.055,L+.087,ht),Pt=kt+.043*(1-Yt*Yt);q=j(q,j(Pt,q,et),1-De(.785,1.12,ht))}const it=f?.212*(1-Yt**6)*De(1.06,1.826,ht):0;return[ot*(Bt-U*qt*C),q,ht+it]},Ht=Se([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),ge=Se([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function O(ot,ht,kt){const xt=Math.abs(ht),Bt=ot?y:-y,Yt=(ot?Ht:ge)(kt)-y,qt=h?.049:u?.106:m?.47:g?.37:.249,C=1-qt*(ht*ht)-(1-qt)*Math.pow(xt,h?32:u?19:12),q=d||x?(ot?.027:.035)*De(.48,.812,xt)*(1-De(.89,.997,xt))*Math.sin(Math.PI*De(.24,.59,kt)):0,Y=ot?.063*(1-De(.218,.317,xt))*De(.243,.325,kt)*(1-De(.502,.563,kt)):0;return[ht*H(Bt,kt),kt,Bt+(ot?1:-1)*(Yt*C-Y-q)]}const le=(ot,ht,kt=0)=>St(O(!0,ot,ht),0,0,kt),Zt=(ot,ht,kt=0)=>St(O(!1,ot,ht),0,0,-kt);for(const ot of[-1,1]){const ht=Y=>Math.abs(Math.abs(Y)-_),kt=Y=>{const it=ht(Y);return it<Z?Tt+Math.sqrt(Z*Z-it*it)/S:.145},xt=[-y,-_-Z-.008,-_+Z+.008,_-Z-.008,_+Z+.008,y];for(let Y=0;Y<5;Y++){const it=Y%2,et=it?34:Y===2?18:6,Pt=vt=>j(xt[Y],xt[Y+1],it?(1-Math.cos(vt*Math.PI))*.5:vt);if(rt(i,n,et,16,(vt,Ut)=>{const At=Pt(vt),bt=R(At),Qt=kt(At),z=j(Qt,bt,1-(1-Ut)**1.32);return J(ot,At,z)}),!it)continue;const gt=Y===1?-_:_,Dt=(vt,Ut)=>{const At=gt-Ut*Math.cos(vt*Math.PI),bt=Tt+Ut/S*Math.sin(vt*Math.PI);return J(ot,At,bt)};rt(i,n,34,4,(vt,Ut)=>St(Dt(vt,Z+.047*Ut),ot*(.014*(1-Ut*Ut)+.001))),rt(i,s,34,1,(vt,Ut)=>St(Dt(vt,Z),ot*(.014-.17*Ut)));for(const vt of[-1,1])rt(i,s,1,2,(Ut,At)=>St(J(ot,gt+vt*(Z+.003),j(.143,Tt,At)),-ot*Ut*.184));const zt=new sn(Gt+.024,36),ut=Wt(i,zt,a,ot*.691,Tt,gt);ut.rotation.y=ot*Math.PI/2,ut.scale.x=S}const Bt=Se([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);rt(i,n,18,6,(Y,it)=>{const et=(2*Y-1)*(_-Z-.008);return St(J(ot,et,.126+it*(.138+.04*Y**5)),ot*Bt(it))}),rt(i,s,15,2,(Y,it)=>{const et=(2*Y-1)*(_-Z-.012);return St(J(ot,et,(h||E?.13:.107)+.037*it),ot*(.041-.008*it))});for(const Y of p?[-.91,.066,.914]:[-.897,.645])dt(i,s,17,.0036,et=>{const Pt=Y+(Y>0?-.035:.068)*(1-et)**4+(Y>0?.059:.044)*Math.sin(et*Math.PI);return St(J(ot,Pt,j(.222,R(Pt)-.014,et)),ot*.0036)});for(const Y of p?[-.082,.754]:[.498]){const it=J(ot,Y,R(Y)-.129);$(i,s,it[0],it[1],it[2],.021,.041,.153,.009),$(i,n,it[0]+ot*.011,it[1]+.009,it[2],.012,.019,.129,.005)}dt(i,s,28,.0034,Y=>{const it=j(-.927,.712,Y);return St(J(ot,it,R(it)-.044),ot*.001)});const Yt=o==="shiden"||o==="fuji",qt=Yt?-1.54:d?-.713:f?-.786:-.804;if(Yt&&$(i,s,ot*.853,.816,qt,.039,.14,.046,.012),h){Yt||$(i,s,ot*.819,.846,qt,.063,.114,.087,.019),$(i,s,ot*.88,.875,qt,.21,.038,.048,.012).rotation.z=ot*.33,$(i,o==="fuji"?e.metal:s,ot*.981,.948,qt,.196,.115,.099,.029),$(i,r,ot*.981,.948,qt+.048,.172,.096,.018,.008);continue}const U=$(i,s,.884*ot,.866,qt,.226,.047,.077,.021);$(i,s,ot*.818,.85,qt,.072,.095,.124,.031),U.rotation.z=ot*.264;const C=Wt(i,new Tn(1,18,10),n,ot*.984,.908,qt+.023);C.scale.set(.119,.069,.097),C.rotation.y=-ot*.31;const q=Wt(i,new Tn(1,16,8),r,ot*.991,.909,qt+.072);q.scale.set(.105,.054,.039),q.rotation.y=-ot*.31}for(const ot of[!1,!0]){const ht=ot?y:-y,kt=R(ht),xt=ot?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,kt]:[.113,.18,.27,.45,.568,.656,kt];for(let Bt=0;Bt<xt.length-1;Bt++)rt(i,Bt===0?s:n,34,3,(Yt,qt)=>O(ot,Yt*2-1,j(xt[Bt],xt[Bt+1],qt)));rt(i,n,34,6,(Bt,Yt)=>{const qt=Bt*2-1;return St(zd(O(ot,qt,kt),yt(qt,ht),Yt),0,.029*Math.sin(Math.PI*Yt)*(1-qt*qt))})}if($(i,a,0,.127,0,1.52,.045,4.12),!m)Kv(i,{top:yt,front:L,rear:A,rearBase:D,roof:V,glassInset:_t,doors:p,hatch:f,vintage:h,touring:E,modern:d},e);else{rt(i,n,56,78,(ht,kt)=>yt(2*ht-1,j(-y,y,kt)));const ot=(ht,kt,xt,Bt)=>{const Yt=ht*2-1,qt=1-Yt*Yt,U=j(-1.013-.13*qt-xt,L+.048-.077*qt+xt,kt);return St(yt(Yt*(j(.791,_t-.028,kt)+xt),U),0,Bt)};rt(i,s,26,18,(ht,kt)=>ot(ht,kt,.022,.006)),rt(i,r,26,18,(ht,kt)=>ot(ht,kt,0,.011))}return dt(i,s,26,.0045,ot=>le(j(-.994,.994,ot),.558,.004)),{id:o,design:c,vintage:h,modern:d,open:m,front:L,roof:V,rear:A,rearBase:D,tail:le,snout:Zt,side:J,top:yt,wb:_,wheelR:ct,wheelY:Tt,archR:Z,gt:x,flared:b,touring:E,shoulderWidth:w,scale:M,zFactor:S,doors:p,hatch:f,square:u,gold:v,low:g}}function Hd(i,t,e){const{metal:n,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:l,square:c,low:h}=t,d=Ft(1184795),f=Ft(l?14914836:10949403),u=[],g=n.clone();g.uniforms.garage.value=n.uniforms.garage.value,g.uniforms.city.value=n.uniforms.city.value,g.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const v=Ft(16777215,_e(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let p=0;p<35;p++)m.beginPath(),m.arc(0,0,55+p*2,0,2*Math.PI),m.strokeStyle=p%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let p=0;p<22;p++){m.rotate(Math.PI/11);for(const y of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(y,y-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const p=new Le,y=(M,_,S=36)=>{const R=_.map(([A,D])=>new Ct(D,A*m)),L=Wt(p,new Ma(R,S),M);L.rotation.z=-Math.PI*.5},E=t.design?.rims[2]??(l?.188:h?.215:.213);y(d,[[-.127,E],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.122,E+.032],[.117,E]]);for(const M of[-.067,-.02,.024,.071])y(r,[[M-.005,a+.001],[M+.005,a+.001]],28);y(s,[[.12,E+.009],[.124,E+.014],[.124,E+.022],[.121,E+.026]]),y(s,[[.042,E-.025],[.101,E-.024],[.11,E-.022]]),y(n,[[.105,E-.021],[.104,E-.021],[.127,E-.012],[.128,E-.004],[.121,E+.004],[.094,E+.007]]),y(s,[[.035,0],[.036,E-.017]]);for(const M of[E+.033,a-.029])y(s,[[.12,M-.005],[.125,M],[.119,M+.003]]);y(n,[[.125,E-.007],[.131,E-.004],[.127,E+.002]]);const x=Wt(p,new sn(E*.805,32),v,.048*m,0,0);x.rotation.y=m*Math.PI/2;const P=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),b=Math.abs(P),T=t.vintage||t.id==="kagero",w=["guren","reika","hayate","yoimi"].includes(t.id);for(let M=0;M<b;M++)for(const _ of P<0?[-1,1]:[0]){const S=M*Math.PI*2/b,R=(L,A)=>{const D=j(.038,E-.008,L),N=j(.029,T?.023:w?.032:.022,L)*(_?w?.58:.51:b>=8?.63:h?.97:1),V=S+_*(w?.218:.149)*L**1.31+(c?.024:h?.05:T?.03:.172)*L+(A*2-1)*N/D;return[m*((t.vintage?.075:.087)+.031*L+.009*Math.sin(A*Math.PI)-.012*(1-L)**2),Math.cos(V)*D,Math.sin(V)*D]};rt(p,g,6,4,R),w&&rt(p,n,6,2,(L,A)=>St(R(L,.11+.285*A),m*.002));for(const L of[0,1])rt(p,s,5,1,(A,D)=>St(R(A,L),-m*.023*D))}if(y(g,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),y(r,[[.109,0],[.11,.027]],18),y(n,[[.109,.028],[.113,.026],[.112,.023]],18),T)for(let M=0;M<16;M++){const _=M*Math.PI/8;Wt(p,new wn(.004,.005,.013,5),g,.123*m,(E-.013)*Math.cos(_),(E-.013)*Math.sin(_)).rotation.z=Math.PI/2}for(let M=0;M<5;M++){const _=M*2*Math.PI/5;Wt(p,new wn(.008,.008,.012,6),s,.108*m,Math.cos(_)*.041,Math.sin(_)*.041).rotation.z=Math.PI/2}Ti(p);for(const M of[-o,o]){const _=((M<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(M<0?.73:1.06))*m,S=p.clone();S.position.set(_,a,M);const R=new Le;R.position.copy(S.position),R.scale.z=t.zFactor,S.position.set(0,0,0),R.add(S),i.add(R),u.push(S),$(i,f,_+.056*m,a+.032,M+E*.593,.031,.129,.074,.018).rotation.x=-.278}}return u}function Zv(i,t,e){const{paint:n,trim:s,light:r}=e,{hatch:a,square:o,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",f=t.id==="ibuki",u=f?n:s,g=f?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,v=f?.763:d?.888:.766;rt(i,u,26,12,(p,y)=>{const E=p*2-1,x=y*2*Math.PI;return[E*v,g+.025*Math.sin(x)+.023*Math.cos(x)+.034*E*E,2.024+(d?.156:.105)*Math.cos(x)-.081*E*E]});for(const p of[-1,1]){const y=f?.735:d?.496:.659;rt(i,u,14,9,(E,x)=>{const P=E*2*Math.PI;return[p*(y+(.032+.015*(1-x))*Math.sin(P)+.011*x),j(.834,g+.023,x),1.874+x*.125+(.105-.041*Math.sin(x*Math.PI))*Math.cos(P)]}),$(i,s,p*y,.901,1.885,.13,.036,.273,.017),d&&(rt(i,u,10,10,(E,x)=>{const P=2*Math.PI*E;return[p*(v+.018*Math.sin(P)),g-.066+x*.183,1.953+x*.041+Math.cos(P)*(.166+.036*Math.sin(x*Math.PI))]}),f||($(i,n,p*(v+.017),g+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&$(i,r,0,g+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,f=t.rear-1.202;for(const u of[-1,1])$(i,s,u*.55,1.38+d,1.32+f,.103,.082,.235,.034);rt(i,n,20,12,(u,g)=>{const v=g*Math.PI*2,m=u*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(v),1.376+f+.145*Math.cos(v)-.054*m*m]}),$(i,r,0,1.401+d,1.524+f,.361,.021,.014)}else if(c||l||h==="lip")rt(i,n,30,12,(d,f)=>{const u=d*2-1,g=f*Math.PI*2;return[u*.84,.924+.045*Math.sin(g)+.043*Math.cos(g)-.041*u**4,2.001+.116*Math.cos(g)-.202*u**4]});else{const d=o?1.047:1.063;for(const u of[-1,1])rt(i,n,18,9,(g,v)=>{const m=g*Math.PI*2,p=1.831+v*.092,y=.146-.078*Math.sin(Math.PI*v);return[u*(.701+.054*v+.043*Math.sin(m)),j(.84,d,v),p+y*Math.cos(m)]});const f=(u,g)=>{const v=u*2-1,m=g*Math.PI*2;return[.774*v,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-v*v),2.019-.094*v*v+.121*Math.cos(m)]};rt(i,o?s:n,26,14,f);for(const u of[0,1])rt(i,n,14,1,(g,v)=>zd(f(u,g),f(u,0),v));$(i,r,0,d+.043,2.14,.351,.017,.014)}}}function Jv(i,t,e,n){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:l,smoke:c,black:h}=n,d=s==="altair",f=s==="zenith",u=s==="astra",g=s==="lumen",v=s==="halo",m=e.chassis.wheelbase/2,p=f?2.414:g?2.046:2.256,y=d?-2.384:g?-2.129:-2.279,E=Ft(u?1632511:v?16756279:16724036),x=Ft(14811135),P=d?.49:v?-.091:f?-.343:u?-.247:0,b=u?1.049:d?1.268:f?1.078:1.146,T=u?.45:d?.753:f?.507:.683,w=Se([[y,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[p,v?.849:.671]]),M=Se([[y,.598],[-1.753,.847],[-m,.916],[-.12,u?.518:.768],[.674,.665],[m,.939],[p,.816]]),_=(k,K)=>[M(K)*k,w(K)-.078*k*k-.124*k**8,K];rt(t,a,38,59,(k,K)=>_(2*k-1,j(y,p,K))),$(t,h,0,.174,0,1.358,.192,p-y-.144,.075);const S=(k,K,nt=0)=>{const st=K-P,ct=Math.max(0,1-(st/(st<0?1.27:1.489))**2),Tt=k*1.545;return[(T*Math.sqrt(ct)+nt)*Math.sin(Tt),w(K)-.121+((b-.596)*ct+nt)*Math.max(0,Math.cos(Tt))**(d?.47:.814),K]};rt(t,c,42,48,(k,K)=>S(2*k-1,j(-1.24,1.478,K)+P)),u||rt(t,a,24,23,(k,K)=>S((2*k-1)*(f?.391:.584),P+j(-.236+.164*(2*k-1)**2,.462,K),.009));const R=w(p),L=Se([[y,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,u?.311:d?.694:.518],[.635,.688],[m,.881],[p,R+.034]]),A=Se([[y,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,u?.836:.906],[m,1.044],[p,.94]]);for(const k of[-1,1]){const K=(Z,H)=>{const J=Z*Math.PI*.5,_t=u||f?.228:.35;return[k*(A(H)-_t*(1-Math.sin(J))),L(H)-.077*(1-Math.cos(J))-.082*(1-Math.cos(J))**4,H]};rt(t,a,24,78,(Z,H)=>K(2*Z-1,j(y,p,H))),rt(t,o,34,3,(Z,H)=>{const J=j(y,p,Z);return St(K(-1,J),-k*.069*H,-.335*H)});const nt=r+.043,st=(Z,H)=>[k*(A(Z)-.026*(1-H)),H,Z];for(const[Z,H,J]of[[y,-m-nt,0],[-m-nt,-m+nt,-m],[-m+nt,m-nt,0],[m-nt,m+nt,m],[m+nt,p,0]]){const _t=(It,yt)=>{const Ht=j(Z,H,It),ge=J?r+Math.sqrt(Math.max(0,nt*nt-(Ht-J)**2)):.096,O=K(1,Ht);return[O[0]-k*(J?0:.12)*(1-yt)*(.42+Math.sin(yt*2.9)),j(ge,O[1],yt),Ht]};rt(t,J||d?a:o,46,9,_t),J?(dt(t,o,44,.011,It=>_t(It,0)),rt(t,h,44,2,(It,yt)=>St(_t(It,0),-k*.219*yt))):(rt(t,a,25,4,(It,yt)=>St(_t(It,yt*.146),k*.037*(1-yt),.01)),dt(t,u?E:l,22,.008,It=>St(_t(It,.059),k*.044)))}rt(t,a,32,12,(Z,H)=>{const J=j(-.928,.953-.417*(1-H),Z);return[k*(A(J)-(.035+.207*(1-Z)*Math.sin(Math.PI*H))*(1-H*.28)),j(.168,L(J)-.073,H),J]});for(let Z=0;Z<(u?2:4);Z++)dt(t,o,12,.014,H=>st(.51+Z*.063+.138*H,.222+.287*H));dt(t,a,36,u?.016:.025,Z=>S(k*(.621+.251*Z),P-.104-.892*Z,.009)),dt(t,a,33,.036,Z=>S(k*(.476+.412*Z),P+.433+.571*Z,.021)),u||(dt(t,o,13,.017,Z=>[k*(.579+.297*Z),.682+.187*Z,P-.566-.083*Z]),$(t,a,k*.921,.86,P-.658,.174,.064,.131,.026));const ct=(Z,H)=>[k*(.143+.781*Z),.123+H*(.253+.065*Z),y+.163*Z**3+.07*H];rt(t,o,18,6,ct),dt(t,a,25,.038,Z=>ct(Z,1)),dt(t,o,25,.038,Z=>ct(Z,0));for(let Z=0;Z<(v?3:2);Z++){const H=J=>St(K(j(-.642,.676,J),y+.072+.072*Z+.158*J),0,.012);dt(t,h,14,.032,H),dt(t,x,14,.013,J=>St(H(J),0,.021,-.015))}Be(t,8972287,k*.702,.542,y-.017,.901,.226,.591);for(let Z=0;Z<5;Z++)dt(t,o,11,.013,H=>St(K(j(-.534,.24,H),-m-.141+Z*.07),0,.006));const Tt=(Z,H)=>[k*Z*.947,.122+H*(R-.117-.056*Z**7),p-.016*Z+.013*Math.sin(H*Math.PI)];rt(t,o,24,8,Tt),rt(t,h,21,6,(Z,H)=>St(Tt(Z*.91,.083+H*.578),0,0,.008)),dt(t,a,24,.036,Z=>Tt(Z,1));for(let Z=0;Z<6;Z++){const H=k*(.089+Z*.151);$(t,o,H,.233,p+.011,.018,.272,.242).rotation.x=.212}const Gt=(Z,H)=>{const J=j(u?.022:d?.273:f?.169:.358,.943,Z),_t=v?.071*Math.sin(Z*Math.PI*2):d?.06*Z:f?.133*Math.abs(Z-.58):u?.1*Z**6:-.041*Z;return[k*J,R-.127+_t-H*.047,p+.056-.022*Z]};for(let Z=0;Z<(g?3:d?2:1);Z++)dt(t,h,21,.033,H=>Gt(H,Z)),dt(t,n.light,21,.019,H=>St(Gt(H,Z),0,0,.022)),dt(t,Ft(16757908),20,.006,H=>St(Gt(H,Z),0,0,.039));if((u||f)&&dt(t,n.light,13,.016,Z=>[k*(.949-.114*Z),R-.027-.378*Z,p+.048]),Be(t,16716043,k*.65,R-.112,p+.157,.912,.382,.617),f||g||u){const Z=f?1.114:u?.867:.963;$(t,o,k*.59,(R+Z)/2,p-.183,.035,Z-R+.024,.126).rotation.x=.278,$(t,a,k*.485,Z,p-.149,.974,.036,.226,.015).rotation.x=-.093,$(t,o,k*.97,Z+.027,p-.138,.024,.148,.297,.009)}else dt(t,a,25,.048,Z=>[k*Z*.937,R+.036*Z*Z,p-.027]);for(const Z of d||f?[-.062,.062]:[0]){const H=[k*(u?.101:v?.709:.528)+Z,u?.463:.324,p+.068];Wt(t,new wn(.061,.061,.157,20),l,...H).rotation.x=Math.PI/2,Wt(t,new sn(.051,20),h,H[0],H[1],H[2]+.08)}}for(let k=0;k<10;k++)$(t,o,0,.281+k*.022,p+.019,.696,.014,.035);const D=Ft(16777215,_e(512,80,k=>{k.fillStyle="#0a0e16",k.fillRect(0,0,512,80),k.fillStyle="#e7f7ff",k.font="italic bold 64px Arial",k.textAlign="center",k.fillText(e.name,256,65,484)}));return be(t,D,0,u?.302:.395,p+.045,.436,.076),{wheels:Hd(i,{id:s,design:{rims:[v?-5:d?12:u?6:f?-8:5,u?3556180:v?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},n),pipes:{x:u?.101:v?.709:.528,y:u?.463:.324,twin:!0,z:p+.253},indicators:[]}}function Qv(i,t,e,n,s){const{paint:r,black:a,metal:o,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",f=e==="blower",u=f||e==="ssk",g=Ft(u?7618600:3743259),v=Ft(16772031),m=o,p=u?-2.036:c?-1.754:-1.889,y=u?1.935:c?2.02:2.23,E=h?1.301:c?.877:f?1.212:d?1.047:1.083,x=u?.647:c?.464:.517,P=Se([[p,.333],[-.483,.404],[-.014,x],[.933,x],[y-.23,u?.529:.242],[y,u?.503:.045]]),b=Se([[p,E],[-.42,E+.019],[.012,u?1.056:.982],[.798,u?.885:.837],[1.139,.962],[y,u?.869:.642]]),T=(_,S)=>[P(_)*Math.sin(S),.285+(b(_)-.285)*Math.max(0,Math.cos(S))**(h?.32:c?.62:.482),_];for(const[_,S,R]of[[p,.006,0],[.006,.953,1],[.953,y,0]])for(const L of[-1,1])rt(i,r,16,32,(A,D)=>T(j(_,S,D),L*j(R?1.059:0,Math.PI/2,A))),R&&dt(i,g,16,.022,A=>T(j(_,S,A),L*1.059));$(i,l,0,.266,.022,x*1.83,.118,3.37,.032);for(const[_,S]of[[p,E],[.007,.963],[.948,.886],[y,b(y)]])rt(i,_===p||_===y?r:l,28,3,(R,L)=>{const A=T(_,Math.PI*(R-.5));return[A[0],j(.285,Math.min(S,A[1]),L),_]});const w=_=>[.31*Math.sin(_),.317+(E-.349)*Math.max(Math.cos(_),0)**(c?.468:.23),p-.061];rt(i,a,40,4,(_,S)=>{const R=w(Math.PI*(_-.5));return[R[0],j(.313,R[1],S),R[2]]}),dt(i,m,44,.032,_=>w(Math.PI*(_-.5)));for(let _=-17;_<=17;_++){const S=w(Math.asin(_*.055))[1]-.316;$(i,m,_*.01705,.317+S/2,p-.068,.004,S,.01)}$(i,m,0,.312,p-.065,.664,.04,.055,.012),$(i,m,0,E+.029,p+.021,.101,.064,.081,.014),$(i,g,0,.519,.536,x*1.56,.174,.657,.044),$(i,g,0,.732,.798,x*1.69,.458,.154,.059).rotation.x=.164;for(let _=-4;_<=4;_++)$(i,g,x*.169*_,.752,.746,x*.159,.413,.081,.034).rotation.x=.164;const M=c?.151:.264;Wt(i,new En(.192,.017,8,32),g,M,1.01,.245).rotation.x=-.582;for(let _=0;_<3;_++){const S=_*2*Math.PI/3;dt(i,o,3,.01,R=>[M+.19*R*Math.cos(S),1.01+.159*R*Math.sin(S),.245-.105*R*Math.sin(S)])}for(const _ of[-1,1]){for(const A of[-s,s]){Wt(i,new wn(.045,.045,1.536,12),l,0,n,A).rotation.z=Math.PI/2;for(let D=0;D<3;D++)dt(i,o,14,.013,N=>[_*.599,.31+.11*Math.sin(Math.PI*N)+D*.022,A+(.5-N)*.892]);if(u){for(const D of[-1,1])dt(i,o,5,.013,N=>[_*(.437+.333*N),.338+.471*N,A+D*.251*N]);rt(i,f?r:l,12,32,(D,N)=>{const V=j(-.54,3.49,N),k=n+.086+.021*Math.sin(Math.PI*D);return[_*(.593+.278*D),n+k*Math.sin(V),A+k*Math.cos(V)]})}}const S=u?1.299:1.134;!h&&!d&&($(i,t.window,_*x*.438,1.031+(S-1.031)/2,.017,x*.879,S-1.031,.022).rotation.x=.193,$(i,o,_*x*.438,S,.044,x*.9,.018,.022),$(i,o,_*x*.882,1.031+(S-1.031)/2,.017,.021,S-1.012,.022).rotation.x=.193);for(let A=0;A<21;A++){const D=p+.22+.047*A;dt(i,l,5,.009,N=>{const[V,k,K]=T(D-.053*N,_*(.82+.527*N));return[V+_*.006,k+.005,K]})}for(const A of[p+.124,-.497])dt(i,g,17,.016,D=>T(A,_*D*Math.PI/2));u&&(Wt(i,new wn(.151,.141,.212,24),o,_*.521,.824,p-.023).rotation.x=Math.PI/2,Wt(i,new sn(.125,24),v,_*.521,.824,p-.131),Be(i,16768664,_*.521,.824,p-.15,.581,.438,.42),$(i,o,_*.528,.584,p+.016,.024,.473,.025),$(i,r,_*.614,.285,.073,.433,.044,1.92,.022));const R=u?.423:.184,L=y-(u?.009:.116);$(i,o,R*_,.456,L,.104,.118,.171,.034),Wt(i,new wn(.048,.048,.048,18),t.light,R*_,.456,L+.092).rotation.x=Math.PI/2,Be(i,16388900,R*_,.455,L+.156,.497,.352,.756)}for(let _=0;_<(c?2:4);_++){const S=-1.026+_*.183;dt(i,m,15,h?.058:.039,R=>[-.321-.323*Math.sin(R*Math.PI/2),j(E*.77,.331,R*R),S+.292*R*R])}Wt(i,new wn(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Wt(i,new sn(.058,20),a,-.656,.329,1.798);for(let _=0;_<19;_++)Wt(i,new En(.072,.006,4,16),l,-.656,.329,.046+.043*_);if(u){for(const _ of[.291,.345])Wt(i,new En(_,.073,8,36),l,0,.766,2.033);Wt(i,new En(.241,.026,8,36),o,0,.766,2.061);for(let _=0;_<24;_++)$(i,o,0,.766,2.062,.481,.006,.008).rotation.z=_*Math.PI/24;$(i,g,0,.766,2.11,.082,.841,.02),$(i,o,0,.766,2.121,.128,.084,.03)}else{const _=h?"76":c?"35":"09",S=Ft(16777215,_e(128,128,R=>{R.fillStyle="#efe9d9",R.fillRect(0,0,128,128),R.fillStyle="#171918",R.font="bold 77px Arial",R.textAlign="center",R.fillText(_,64,91)}));for(const R of[-1,1])Wt(i,new sn(.169,32),S,R*(x+.008),.513,.471).rotation.set(0,R*Math.PI*.5,0);dt(i,o,33,.009,R=>T(j(.958,y,R),0))}if(f){$(i,o,0,.371,-2.19,.572,.238,.337,.044);for(let _=0;_<18;_++)$(i,l,_*.03-.253,.384,-2.361,.009,.186,.012);for(const _ of[-1,1])dt(i,o,12,.048,S=>[_*(.196+.267*S),.37+.292*S,-2.251+.417*S*S])}}function t_(i,t){const{paint:e,metal:n,window:s,trim:r,black:a}=t,o=Ft(12596006),l=Se([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;rt(i,e,42,64,(h,d)=>{const f=j(-2.39,2.257,d),u=l(f),g=2*Math.PI*h;return[u*Math.cos(g),c(f)+u*Math.sin(g)*.922,f]}),Wt(i,new Tn(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),dt(i,n,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),$(i,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const f=d+.129;Wt(i,new Tn(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),$(i,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const u=f+.776;Wt(i,new wn(.112,.121,.166,32),n,h*.727,.46,u).rotation.x=Math.PI/2,Wt(i,new sn(.095,32),d>0?t.light:r,h*.727,.46,u+.084),d>0&&Be(i,16722450,h*.727,.46,u+.142,.739,.56,.84),dt(i,o,26,.014,g=>[h*.727,.458+.33*Math.sin(g*Math.PI),f+.853*Math.cos(g*Math.PI)])}rt(i,e,16,5,(d,f)=>[h*j(.286,1.097,d),.611+.127*d+.058*Math.sin(f*Math.PI),j(-.074+.619*d,1.319+.015*d,f)]),dt(i,n,23,.016,d=>[h*j(.286,1.097,d),.611+.127*d,-.074+.619*d]),rt(i,e,4,13,(d,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*d),.874+f*.862,j(.875+f*.957,2.122+.087*f,d)]),rt(i,o,8,2,(d,f)=>[h*.022,1.529+.047*f,j(1.596+.053*f,2.188+.006*f,d)]);for(let d=0;d<12;d++)$(i,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Wt(i,new En(d,.026,10,40),n,0,c(h),h),Wt(i,new sn(d,40),a,0,c(h),h);for(let u=0;u<27;u++){const g=u*Math.PI*2/27;$(i,r,.135*Math.cos(g),c(h)+.135*Math.sin(g),h+.009*f,.171,.011,.017).rotation.z=g+.272}Wt(i,new Tn(.077,16,10),n,0,c(h),h),f===1&&(Wt(i,new En(.213,.014,6,40),o,0,c(h),h+.021),Be(i,16733978,0,c(h),h+.165,.598,.565,.456))}}function e_(i,t){const{metal:e,paint:n,trim:s,smoke:r,black:a}=t,o=Ft(16772537),l=Ft(16721944);function c(x,P,b,T,w,M,_){const S=Wt(i,new Tn(1,24,16),x,P,b,T);return S.scale.set(w,M,_),S}const h=Se([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Se([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(x,P)=>[h(P)*Math.sin(x),.22+(d(P)-.22)*Math.pow(Math.max(0,Math.cos(x)),.638),P];rt(i,n,39,81,(x,P)=>f((x-.5)*Math.PI,j(-2.19,2.353,P))),rt(i,n,32,4,(x,P)=>{const b=f((x-.5)*Math.PI,-2.19);return[b[0]*P,j(.49,b[1],P),-2.19]}),$(i,a,0,.208,.03,.898,.095,3.88,.039);const u=Se([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),g=Se([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),v=(x,P,b=0)=>{const T=x*1.52,w=d(P)-.169;return[(g(P)+b)*Math.sin(T),w+(u(P)-w+b)*Math.max(0,Math.cos(T))**.661,P]};rt(i,n,46,52,(x,P)=>v(2*x-1,j(-.27,2.191,P)));const m=x=>{rt(i,r,23,14,x);for(const P of[0,1])dt(i,e,18,.009,b=>x(P,b)),dt(i,e,18,.009,b=>x(b,P))};for(const x of[-1,1]){m((_,S)=>v(x*(.011+.649*_-.027*_*(2*S-1)**6),j(-.228+.172*_**2,.058+.15*_**2,S),.011)),m((_,S)=>v(x*(.699+.222*S+.044*(2*_-1)**6*(1-2*S)),j(.216-.221*S+.039*(1-2*S)**6,.816+.246*S-.066*(1-2*S)**4,_),.011));const P=(_,S)=>v(x*(.258+.175*Math.cos(_)*S),1.393+.215*Math.sin(_)*S-.069*Math.cos(_)*S,.014);rt(i,r,35,6,(_,S)=>P(_*Math.PI*2,S)),dt(i,e,34,.011,_=>P(2*Math.PI*_,1));const b=Se([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),T=Se([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),w=(_,S)=>[x*(.71+T(S)*Math.sin(_)),.164+(b(S)-.164)*Math.max(0,Math.cos(_))**.696,S];for(const[_,S,R]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])rt(i,n,26,R?44:Math.ceil(19*(S-_)),(L,A)=>{const D=j(_,S,A),N=R?.365+Math.sqrt(Math.max(0,.405**2-(D-R)**2)):.164,V=Math.acos(Math.min(1,((N-.164)/(b(D)-.164))**(1/.696)));return w(j(-Math.PI/2,V,L),D)});for(const _ of[-2.29,2.224])rt(i,n,24,3,(S,R)=>{const L=w(Math.PI*(S-.5),_);return[L[0],j(.17,L[1],R),_]});const M=_=>{const S=-1.505+.405*Math.cos(_*Math.PI),R=.365+.405*Math.sin(_*Math.PI),L=Math.acos(Math.min(1,((R-.164)/(b(S)-.164))**(1/.696)));return w(L,S)};dt(i,e,36,.009,M),rt(i,a,36,2,(_,S)=>St(M(_),-x*.255*S,-.012*S));for(const[_,S]of[[-2.28,-.27],[.628,2.19]])dt(i,n,42,.012,R=>w(0,j(_,S,R))),dt(i,e,42,.004,R=>St(w(0,j(_,S,R)),0,.011));Wt(i,new sn(.405,42),a,x*.594,.365,-1.505).rotation.y=x*Math.PI/2;for(const _ of[-1.91,-1.1])rt(i,a,3,2,(S,R)=>[x*j(.526,.923,S),.149+.229*R,_]);dt(i,s,56,.004,_=>{const S=2*Math.PI*_,R=1.454+.416*Math.cos(S),L=.437+.262*Math.sin(S),A=Math.acos(Math.min(1,((L-.164)/(b(R)-.164))**(1/.696)));return St(w(A,R),x*.004)});for(let _=0;_<25;_++){const S=-1.476+.041*_;dt(i,s,6,.008,R=>St(f(x*(.648+.603*R),S-.083*R),x*.004,.004))}dt(i,e,28,.01,_=>St(f(x*.572,j(-2.18,-.255,_)),x*.005,.004));for(const _ of[.056,.94])dt(i,s,14,.005,S=>St(f(x*j(.68,1.531,S),_+.081*S),x*.004));$(i,e,.67*x,.759,.859,.034,.026,.132,.012),$(i,e,.718*x,.211,.051,.294,.025,.875,.01),c(e,x*.448,.715,-1.978,.16,.16,.264),c(a,x*.448,.715,-2.121,.15,.15,.081),c(o,x*.448,.715,-2.17,.127,.127,.052),Wt(i,new En(.137,.014,8,30),e,x*.448,.715,-2.17);for(let _=-6;_<=6;_++){const S=_*.017,R=Math.sqrt(.122**2-S*S);dt(i,e,8,.0016,L=>[x*.448+S,.715+R*(2*L-1),-2.17-.052*Math.sqrt(1-(S*S+(R*(2*L-1))**2)/.127**2)])}Be(i,16769706,x*.448,.715,-2.266,.617,.557,.514),c(e,.713*x,.455,2.178,.073,.076,.068),c(l,.713*x,.455,2.223,.056,.058,.048),c(Ft(16750192),.713*x,.455,2.261,.032,.033,.015),Be(i,16718089,.713*x,.455,2.324,.649,.517,.711),$(i,e,x*.701,.258,2.27,.416,.045,.056,.019),$(i,e,x*.69,.268,-2.32,.491,.042,.061,.019)}const p=x=>[0,(x<-.27||x>2.191?d(x):Math.max(d(x),u(x)))+.004,x],y=x=>.019+.046*Math.exp(-((x-1.59)**2)*2.41);for(const x of[-1,1])rt(i,n,108,3,(P,b)=>{const T=j(-2.184,2.349,P),w=p(T);return[x*(.012-.007*b),w[1]-.014+b*(y(T)+.014),T]});dt(i,e,108,.006,x=>{const P=j(-2.184,2.349,x);return St(p(P),0,y(P))});for(let x=0;x<80;x++){const P=-2.126+.056*x;P>-.25&&P<.1||Wt(i,new Bl(.013),e,0,p(P)[1]+y(P)*.55,P).scale.set(1.37,.71,.71)}const E=x=>[.257*Math.sin(x),.528+.378*Math.cos(x),-2.249];rt(i,a,44,3,(x,P)=>{const b=E(2*Math.PI*x);return[b[0]*P,j(.528,b[1],P),b[2]]}),dt(i,e,48,.024,x=>E(2*x*Math.PI));for(let x=-15;x<=15;x++){const P=x*.016;$(i,e,P,.528,-2.256,.005,.731*Math.sqrt(1-(P/.257)**2),.009)}$(i,e,0,.545,-2.27,.022,.716,.023,.007)}function n_(i,t,e,n,s){const{metal:r,paint:a,trim:o,black:l,smoke:c,window:h}=t,d=Ft(14094631),f=Ft(16774614),u=Ft(15499540),g=o,v=Ft(e?3223610:12340512),m=e?1.126:1.225,p=e?2.055:2.156,y=e?.352:.361,E=Se(e?[[-p,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[p,.804]]:[[-p,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[p,.796]]),x=Se(e?[[-p,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[p,.865]]:[[-p,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[p,.816]]),P=L=>x(L)-(e?.092:.099),b=(L,A)=>[E(A)*L,x(A)-.022*L*L-(e?.07:.077)*L**16,A];rt(i,a,40,63,(L,A)=>b(L*2-1,j(-p,p,A))),$(i,l,0,.151,0,1.418,.084,p*1.86,.036);for(const L of[-1,1]){const A=(N,V,k=0)=>[L*(E(N)+k-.223*Math.max(0,P(N)-V)**2),V,N],D=(N,V,k)=>{const K=ct=>k?.311+Math.sqrt(Math.max(0,y**2-(ct-k)**2)):.135+.095*Math.max(0,Math.abs(ct)-1.59),nt=(ct,Tt)=>{const Gt=j(N,V,ct);return A(Gt,j(K(Gt),P(Gt),Tt))},st=k?50:25;if(rt(i,e?g:a,st,10,nt),k){for(let ct=0;ct<(e?11:3);ct++){const Tt=H=>{const J=j(N,V,H);return A(J,P(J)-ct*(e?.021:.023),.009)},Gt=ct===0?e?d:o:e?a:o;let Z=-1;for(let H=0;H<=36;H++){const J=Tt((H+.5)/36);if(H<36&&J[1]>K(J[2])+.006)Z<0&&(Z=H);else if(Z>=0){const _t=Z;dt(i,Gt,Math.max(2,H-_t),ct===0?.014:e?.007:.01,It=>Tt(j(_t,H,It)/36)),Z=-1}}}dt(i,a,st,.014,ct=>St(nt(ct,0),L*.004)),rt(i,l,st,2,(ct,Tt)=>St(nt(ct,0),-L*.241*Tt,-Tt*.018));for(const ct of[N,V])dt(i,a,6,.013,Tt=>A(ct,.136+.176*Tt,.004)),rt(i,l,4,1,(Tt,Gt)=>St(A(ct,.133+.178*Tt),-L*.212*Gt))}else{for(let ct=0;ct<(e?10:2);ct++)dt(i,e?a:ct?o:l,28,e?.007:.011,Gt=>{const Z=j(N,V,Gt);return A(Z,P(Z)-.02-ct*(e?.021:.027),.008)});dt(i,e?d:o,30,.014,ct=>{const Tt=j(N,V,ct);return A(Tt,P(Tt)-.002,.009)}),dt(i,o,23,.018,ct=>St(nt(ct,0),L*.003))}};if(D(-p,-m-y,0),D(-m-y,-m+y,-m),D(-m+y,m-y,0),D(m-y,m+y,m),D(m+y,p,0),e)for(let N=0;N<6;N++)dt(i,o,13,.008,V=>St(b(L*(.091+V*.529),-1.862+N*.039+.029*V),0,.005));else{for(const N of[-.789,.487])dt(i,o,12,.005,V=>A(N-.05*Math.sin(Math.PI*V),j(.165,.65,V),.006));for(let N=0;N<6;N++)dt(i,l,9,.014,V=>A(.531+N*.037+.054*V,.298+.25*V,.006));dt(i,r,6,.013,N=>A(.236+.135*N,.553,.018)),dt(i,o,28,.005,N=>{const V=N*2*Math.PI,k=K=>Math.sign(K)*Math.abs(K)**.31;return St(b(L*(.696+.154*k(Math.cos(V))),-1.969+.116*k(Math.sin(V))),0,.004)});for(let N=0;N<7;N++)dt(i,o,10,.012,V=>St(b(L*(.123+.271*V),-1.918+N*.046+.028*V),0,.004));$(i,o,L*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,$(i,a,L*.91,.775,-.731,.158,.074,.119,.031),$(i,c,L*.923,.78,-.675,.117,.049,.012,.006)}}$(i,o,0,.732,-.687,1.265,.076,.4,.035);for(const L of[-1,1])$(i,v,L*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,$(i,v,L*.328,.965,.185,.282,.116,.102,.044);Wt(i,new En(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const T=e?-1.46:-1.317,w=e?1.976:2.055,M=Se(s?[[T,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[w,.81]]:e?[[T,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[w,.832]]:[[T,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[w,.81]]),_=Se(e?[[T,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[w,.57]]:[[T,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[w,.649]]),S=(L,A,D=0)=>{const N=x(A)-.05;return[(_(A)+D)*Math.sin(L*1.56),N+(M(A)-N+D)*Math.max(0,Math.cos(L*1.56))**(e?.834:.447),A]};if(rt(i,o,32,2,(L,A)=>[j(-.754,.754,L),.679,j(-.851,.53,A)]),s)for(const L of[-1,1])rt(i,c,27,6,(A,D)=>{const N=j(-.79+.173*(1-D),.79-.184*(1-D),A);return[L*(E(N)+.015-.027*(1-D)),j(.273,P(N)-.028,D),N]}),$(i,r,L*.859,.238,0,.054,.033,1.314),$(i,r,L*.353,.921,.789,.418,.356,.166,.066);const R=(L,A,D)=>{rt(i,D,42,36,(N,V)=>S(2*N-1,j(L,A,V)))};R(T,.391,h),R(.391,s?1.032:w,s?h:e?c:a),s&&R(1.032,w,a);for(const L of[-1,1])if(dt(i,l,38,.019,A=>S(L*.892,j(T,.556,A),.01)),s){rt(i,a,18,13,(A,D)=>S(L*A*.71,j(-.293+.161*A*A,1.074,D),.012));for(const A of[-.17,1.027])dt(i,r,21,.019,D=>S(L*(.701+.249*D),A+(A<0?-.708*D:.392*D),.016));dt(i,r,41,.02,A=>S(L*.701,j(-.129,1.052,A),.013)),dt(i,r,18,.013,A=>S(L*(.712+.215*A),.28,.016));for(let A=0;A<3;A++)$(i,f,L*(.124+A*.201),.429,-p-.026,.182,.079,.037,.014)}else if(e){dt(i,l,28,.013,A=>S(L*.839*A,.411,.009));for(let A=0;A<7;A++)dt(i,a,22,.014,D=>S(L*j(.676,.929,D),.621+.089*A+.103*D,.011))}else{rt(i,a,34,13,(A,D)=>S(L*.698*A,j(-.245+.26*A*A,.512,D),.009)),dt(i,o,32,.022,A=>S(L*.719*A,-.252+.271*A*A,.012)),dt(i,o,13,.023,A=>S(L*j(.716,.901,A),.004-.931*A,.011)),dt(i,a,12,.03,A=>S(L*j(.651,.972,A),.39-.056*A,.013)),rt(i,o,15,12,(A,D)=>S(L*j(.693,.974,D),j(.537,1.699-.264*D,A),.008));for(let A=0;A<14;A++)rt(i,a,1,8,(D,N)=>S(L*j(.69,.959,N),.53+(.078*A+.031*D)*(1-.18*N),.021))}if(s){rt(i,l,24,14,(L,A)=>S((L-.5)*1.495,1.047+.938*A,.011));for(let L=0;L<5;L++)for(let A=0;A<9;A++)dt(i,r,6,.011,D=>{const N=2*Math.PI*D;return S((A-4)*.148+L%2*.074+.077*Math.sin(N),1.172+L*.169+.107*Math.cos(N),.025)})}else{rt(i,o,24,22,(L,A)=>S((L-.5)*(e?1.013:1.176),j(.538,w-.196,A),.009));for(let L=0;L<13;L++)rt(i,e?o:r,24,2,(A,D)=>S((A-.5)*(e?1.026:1.18),.548+(.085*L+.045*D)*(w-.823),.018+.019*D));e||dt(i,a,33,.025,L=>S(0,j(.489,1.943,L),.035))}for(const L of[-1,1]){const A=L*p;rt(i,e?g:a,36,13,(D,N)=>[(2*D-1)*j(E(A)-.051,E(A),N),j(.164,b(2*D-1,A)[1],N),A])}$(i,o,0,.275,-p-.009,1.321,.158,.033,.012),$(i,l,0,.264,-p-.028,.696,.103,.026,.008),$(i,l,0,.311,p+.006,1.481,.223,.032,.012);for(let L=-6;L<=6;L++)$(i,o,L*.099,.274,p+.046,.012,.169,.089);for(const L of[-1,1])$(i,f,L*.487,.293,-p-.033,.251,.061,.023,.008),$(i,u,L*.63,.293,-p-.034,.023,.057,.024),Be(i,16770744,L*.487,.29,-p-.065,.501,.241,.49);if(s){$(i,r,0,.623,p+.024,1.595,.217,.055,.015),$(i,o,0,.631,p+.058,1.544,.177,.035,.009);for(const L of[-1,1])for(let A=0;A<3;A++){const D=L*(.382+A*.147);Wt(i,new wn(.083,.083,.052,6),r,D,.635,p+.076).rotation.x=Math.PI/2,Wt(i,new sn(.067,6),A===2?u:t.light,D,.635,p+.104),Wt(i,new sn(.032,6),f,D,.635,p+.108)}$(i,r,0,.392,p+.036,1.63,.061,.096,.022)}else if(e){$(i,a,0,.73,p+.008,1.602,.219,.047,.023),$(i,o,0,.596,p+.025,1.576,.144,.053,.019);for(let L=0;L<4;L++){$(i,L===3?f:d,0,.548+L*.031,p+.052,1.51,.018,.009);for(const A of[-1,1])$(i,L===3?u:t.light,A*.565,.548+L*.031,p+.058,.365,.016,.006)}for(let L=0;L<6;L++)$(i,a,0,.692+.022*L,p+.03,1.562,.009,.016);$(i,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const L of[-1,1])$(i,o,L*.657,.848,1.926,.066,.077,.153)}else{$(i,o,0,.606,p+.007,1.547,.432,.03,.014),$(i,o,0,.651,p+.021,1.284,.298,.018,.009),$(i,d,0,.554,p+.032,1.276,.105,.021,.009);for(let L=0;L<7;L++)$(i,l,0,.646+.022*L,p+.036,1.205,.014,.013);n.push(Ft(16722454),Ft(6566156),Ft(409385));for(const L of[-1,1]){$(i,r,.739*L,.609,p+.023,.171,.446,.068,.019),$(i,l,.739*L,.609,p+.056,.142,.419,.033,.01);for(let A=0;A<9;A++){const D=n[Math.floor(A/3)];$(i,D,.739*L,.436+.043*A,p+.073,.121,.036,.014,.005)}}}}function i_(i){return i.chassis.wheelbase/2}function Sh(i,t,e){const n=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,l=s?.253:r?.213:.19,c=Ft(1513501),h=Ft(10977349),d=t.id==="aerolithe"?-.054:0,f=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],u=[];for(const g of[-1,1]){const v=new Le,m=(p,y)=>{const E=y.map(([x,P])=>new Ct(P,g*x));Wt(v,new Ma(E,40),p).rotation.z=-Math.PI*.5};if(m(c,[[-o,l],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,l+.012],[o-.008,l]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,l+.025],[o-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[o-.015,l-.019],[o,l-.012],[o,l],[o-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,l-.017],[o-.018,l-.018]]);for(let p=0;p<24;p++){const y=p*Math.PI/12;$(v,e.trim,g*(o+.005),.161*Math.cos(y),.161*Math.sin(y),.004,.036,.015).rotation.x=y+.2}}else{const p=s&&(!n||t.year>1924),y=p?30:n&&t.id!=="t35"?12:8;for(let E=0;E<y;E++){const x=2*Math.PI*E/y;if(p)for(const P of[-1,1])dt(v,e.metal,2,.0031,b=>[g*j(.068+.019*P,.046,b),j(.045*Math.cos(x+.9*P),.237*Math.cos(x),b),j(.045*Math.sin(x+.9*P),.237*Math.sin(x),b)]);else{const P=Math.cos(x),b=Math.sin(x);$(v,n?e.paint:h,(n?.046:.073)*g,.109*P,.109*b,.06,n?.234:.159,n?.029:.039,.009).rotation.x=x,n||($(v,e.metal,.104*g,.102*P,.102*b,.003,.147,.012).rotation.x=x)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let p=0;p<2;p++)$(v,e.metal,g*(o+.018),0,0,.02,.018,.134,.008).rotation.x=p*Math.PI/2+.24;Ti(v);for(const p of f){const y=new Le,E=v.clone();y.position.set(g*(s?.733:r?.743:.759),a,p),i.add(y),y.add(E),u.push(E)}}return u}function s_(i,t,e,n){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const u=e.id==="firebird";return u?t_(t,n):Qv(t,n,e.id,e.wheelRadius,i_(e)),{wheels:Sh(i,e,n),pipes:{x:u?0:-.656,y:u?.702:.329,twin:!1,z:u?2.41:1.942},indicators:[]}}const a=Ft(16777215,_e(512,128,u=>{u.fillStyle="#101623",u.fillRect(0,0,512,128),u.fillStyle="#eceee9",u.textAlign="center",u.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",u.fillText(e.name,256,94,454)})),o=[];s?e_(t,n):n_(t,n,r,o,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];$(t,n.metal,0,l,c,h+.014,h*.25+.012,.026,.009),be(t,a,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const u of[-1,1]){const g=s?2.153:r?2.064:2.228;for(const v of s?[0]:[-.057,.057]){const m=[u*d+v,f,g];Wt(t,new wn(.049,.049,.29,20),n.metal,...m).rotation.x=Math.PI*.5,Wt(t,new sn(.041,20),n.black,m[0],f,g+.146)}s||Be(t,16717830,u*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:Sh(i,e,n),pipes:{x:d,y:f,twin:!0},indicators:o}}function r_(i){const t=_e(384,192,e=>{const n=e.createLinearGradient(0,0,0,192);n.addColorStop(0,"#90969f"),n.addColorStop(.19,"#fcfff6"),n.addColorStop(1,"#b5c5cb"),e.fillStyle=n,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(i.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(i.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Ft(16777215,t)}function a_(i){return Ft(16777215,_e(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function n(a,o,l,c,h,d="red"){const f=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-l/2,o-c/2,l,c,h),t.clip();const u=t.createLinearGradient(0,o-c*.5,0,o+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((v,m)=>u.addColorStop(m/4,v)),t.fillStyle=u,t.fillRect(a-l/2,o-c/2,l,c);for(let v=0;v<l;v+=9)t.fillStyle="#1612255e",t.fillRect(a-l/2+v,o-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(a-l/2+v+3,o-c/2,1.7,c);t.restore();return}for(const[u,g]of[39,23,12,4].entries())t.shadowBlur=g,t.fillStyle=t.shadowColor=f[u],t.beginPath(),t.roundRect(a-l/2+u*3,o-c/2+u*3,l-u*6,c-u*6,h),t.fill();t.shadowBlur=0}const s=Gd[i]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const l=553/a;n(52+l*(o+.5),100,l-19,s==="slat"?60:105,9)}n(672,119,103,157,9,"amber"),n(148,199,203,40,8,"white"),n(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])n(345,a,578,38,9);n(693,111,62,133,6,"amber")}else if(s==="tower"){n(381,51,605,57,8,"amber");for(let a=0;a<3;a++)n(381,106+42*a,615,36,11);n(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[l,c]of o)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),n(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)n(133+241*a,108,186,141,68,a===1?"white":"red");n(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||i==="kagero"||i==="homura"){const a=s==="oval"||i==="homura";for(const[o,l,c,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,l-4,0,o,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),t.save(),t.translate(o,l),t.scale(1,h/c),t.translate(-o,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const u=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(u)*c*.49,l+Math.sin(u)*c*.49),t.lineTo(o+Math.cos(u)*c*.96,l+Math.sin(u)*c*.96),t.stroke()}t.restore()}a||(n(694,85,85,88,16,"amber"),n(694,168,85,55,12,"white"))}else if(i==="hakurei"){for(let a=0;a<3;a++)n(129+a*216,108,183,94,17);n(158,198,196,38,8,"white"),n(643,196,168,41,8,"amber")}else if(i==="wakaba")n(385,47,661,50,16,"amber"),n(385,139,658,90,18),n(408,214,613,37,6,"white");else{for(const a of[68,147])n(350,a,597,47,22);n(697,92,76,115,16,"amber"),n(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function o_(i,t,e,n){const{hatch:s,low:r,gold:a,square:o,tail:l,snout:c}=e,{metal:h,trim:d,black:f}=n,u=a_(t.id),g=r||a||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?d:n.paint,v=s?.695:o?.704:r?.686:.691,m=e.design?e.design.panel[1]/2:s?.131:r?.086:o?.098:.114,p=e.design?.panel[0]??(s?.656:r?.227:o?.333:.315),y=Ft(16777215,_e(512,128,T=>{T.textAlign="center",T.font="italic bold 64px Arial";const w=t.name.split(" ")[0].split("").join(" ");T.fillStyle="#11141e",T.fillText(w,257,86,488),T.fillStyle="#dae5f4",T.fillText(w,256,80,488)}));y.transparent=!0;const E=Hv(e),x=Vv(),P=r_(t);s||rt(i,g,44,8,(T,w)=>l((2*T-1)*(e.vintage?.91:1),v+j(-m,m,w),.003)),!e.vintage&&(r||a)&&dt(i,f,34,.005,T=>l((2*T-1)*.982,v-m,.005));for(const T of[-1,1]){const w=(A,D)=>(N,V)=>{const k=2*V-1,K=2*N-1,nt=j(p-A,(e.vintage?.931:.984)+A,N)-k*k*(e.vintage?.005:.026)*K,st=v+(e.modern?.084*N-.032:e.id==="homura"?.055*N-.019:.027*N-.012)*(o?0:1)+k*(m+A*.86)*(1-(o?.035:.186)*K**4);return l(T*nt,st,D+.009*(1-k*k)*(1-K*K))};rt(i,f,16,7,w(.014,.009)),rt(i,u,23,9,w(0,.017)),dt(i,d,20,.005,A=>w(.007,.02)(A,1)),e.vintage||dt(i,n.smoke,18,.004,A=>w(.007,.02)(A,0));const M=l(T*(p+.944)*.5,v,.107);Be(i,16713746,...M,s?.551:.991,.346,.471),Be(i,16718096,...M,1.11,.062,.209);const _=ul[e.id],S=(A,D)=>(N,V)=>{const k=j(_?.[0]??(e.modern?e.touring?.327:.381:o?.298:s?.247:r?.443:.359),e.modern?.967:.946,N)-(.009+(V-.5)**2*.1)*(N*2-1)+(e.modern?.085:r?.039:.014)*(1-V)*(1-N);return c(T*k,(_?.[1]??(e.id==="nagi"?.493:e.modern?.574:o?.606:s?.571:r?.61:.591))+(V-.5)*((_?.[2]??(e.id==="nagi"?.062:e.modern?.104:o?.146:s?.154:r?.091:.125))+A-.048*N**3)+(_?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*N,D)};rt(i,d,12,3,S(.029,.009)),rt(i,E,18,6,S(0,.017));const R=S(0,.106)(.396,.52);e.id!=="nagi"&&Be(i,e.vintage?16767636:10149375,...R,.893,.192,.307),e.modern&&dt(i,d,16,.005,A=>S(0,.021)(A,1));const L=l(.283*T,.391,.01);dt(i,d,9,.004,A=>l(T*(.25+.036*A),.289+.227*A,.006)),Be(i,12184319,...L,.211,.104,.11)}Wv(i,e,n,x);const b=r?-.278:s?.197:0;$(i,d,b,.397,-2.181,.372,.199,.037,.01),be(i,P,b,.397,-2.202,.34,.173).rotation.y=Math.PI,rt(i,y,10,3,(T,w)=>l((T-.5)*.343,.62+.075*w,.019));for(const T of[-1,1])$(i,h,T*.011,.748,l(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=T*-.44;return $(i,d,0,.406,2.147,.407,.224,.026,.012),$(i,h,0,.408,2.163,.352,.186,.012,.005),be(i,P,0,.408,2.171,.344,.176),$(i,h,0,.528,2.16,.293,.012,.014),qv(i,e,n,x)}function Xr(i,t){const e=new Le,n=new Le;e.add(n);const s={paint:ms(parseInt(i.color.slice(1),16),t,"paint"),smoke:ms(331291,t,"glass"),backlight:ms(264208,t,"windshield"),window:ms(198410,t,"glass"),trim:ms(1317157,t,"trim"),metal:ms(11976139,t,"metal"),black:Ft(329228),light:Ft(15868710)};for(const b of[s.backlight,s.window])b.transparent=!0,b.depthWrite=!1,b.forceSinglePass=!0;const r=[...dr,...Ss].some(b=>b.id===i.id),a=ua.some(b=>b.id===i.id),l=(()=>{if(a)return Jv(e,n,i,s);if(r)return s_(e,n,i,s);const b=jv(n,i,s),T=Hd(e,b,s);Zv(n,b,s);const w=o_(n,i,b,s);return $v(n,b,s),e.scale.set(...b.scale),{wheels:T,pipes:w,sh:b,indicators:[]}})(),c="sh"in l?l.sh:void 0,{wheels:h,pipes:d,indicators:f}=l;Ti(n);const u=Yv(n,s);if(r){const b=i.id==="aerolithe";u.scale.set(.81,b?.95:.837,.876),u.position.set(0,b?.051:-.06,b?.383:-.294),i.year<1935&&u.position.set(i.id==="t35"?-.144:-.036,.233,.414),i.id==="firebird"&&u.position.set(-.295,.238,-.473)}else c&&!c.open&&(u.scale.set(.955,.94,.96),u.position.set(.012,c.roof-1.315,-.271));Ti(u);const g="z"in d&&typeof d.z=="number"?d.z:2.46,v=[d.x,...d.twin?[-d.x]:[]].map(b=>[Be(e,16741433,b,d.y,g,.47,.417,0),Be(e,12443391,b,d.y+.009,g-.07,.25,.254,0)]),m=c?c.touring?.017:c.vintage||c.hatch?.008:c.gt?-.007:0:0,p=new Set;e.traverse(b=>{b instanceof $e&&b.material instanceof Je&&p.add(b.material)});const y=n.children.filter(b=>b instanceof da&&b.position.z>1.4&&b.material.color.r>.8).map(b=>({m:b.material,base:b.material.opacity}));let E=!1,x=i.stockTire.widthMm,P=0;return{root:e,fitTires(b=i.stockTire.widthMm){if(x===b)return;x=b;const T=b/i.stockTire.widthMm;for(const w of h){w.scale.x=T;const M=Math.sign(w.parent.position.x);w.position.x=M*(1-T)*(i.year<1935?.058:.085)}},dispose(){e.removeFromParent();const b=new Set,T=new Set;e.traverse(w=>{w instanceof $e&&b.add(w.geometry),(w instanceof $e||w instanceof da)&&T.add(w.material)}),b.forEach(w=>w.dispose()),T.forEach(w=>{w instanceof xa&&w.map?.dispose(),w.dispose()})},tick(b,T,w,M,_,S=!1,R=0,L=0,A=0){if(S!==E&&(E=S,p.forEach(N=>{N.uniforms.studio.value=S})),u.visible=!S&&!a,f.length){const N=S||T<.1||w<-.5?0:w>.5?2:1;f.forEach((V,k)=>V.color.setHex(k===N?[16722454,16755495,4063107][k]:[6557724,6566156,409385][k]))}const D=1-Math.exp(-14*_);n.rotation.x+=(w*.00176+(M>0?-.014:0)-n.rotation.x)*D,n.position.y+=(m+(M>0?.013:0)-n.position.y)*D,n.rotation.z+=(L*.0045-n.rotation.z)*D;for(const N of h)N.rotation.x=-b/i.wheelRadius,N.parent&&N.parent!==e&&N.parent.position.z<0&&(N.parent.rotation.y=-R);for(const{m:N,base:V}of y)N.opacity=V*(1+A*2.45);for(const[N,V]of v)M>0&&P===0&&T>8?(N.material.opacity=1.55,V.material.opacity=2):(N.material.opacity*=Math.exp(-_*16),V.material.opacity*=Math.exp(-_*14));P=M}}}const fl="rally",l_=Wl();function c_(){return new Je({side:dn,uniforms:{grain:{value:l_},weather:{value:0},mist:{value:new ae(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
    void main(){float x=abs(vRoad.x), s=vRoad.y;float n=texture2D(grain,vRoad*vec2(.12,.025)).r;float n2=texture2D(grain,vRoad*vec2(.31,.16)).g;
    float rut=(abs(x-2.1-.17*sin(.07*s))-.69)*4.2;float tracks=exp(-rut*rut);float shoulder=smoothstep(4.65,5.35,x);vec3 soil=mix(vec3(.27,.135,.078),vec3(.49,.285,.16),n*.7+n2*.22);
    soil*=1.-tracks*(.21+.13*n);soil=mix(soil,vec3(.24,.23,.12)*(0.7+n*.6),shoulder*.62);float wet=step(.5,weather)-step(1.5,weather),snow=step(1.5,weather);
    soil*=1.-wet*.31; soil=mix(soil,vec3(.67,.68,.66),snow*(.48+.38*n)*(1.-tracks*.48));vec3 mottling=texture2D(grain, vec2(vRoad.x*.0009, s*.00063)).rgb;
    float fringe=smoothstep(5.7,6.65,x+n*.5+mottling.r*.36);
    vec3 moss=mix(vec3(.038,.047,.016),vec3(.15,.12,.038),mottling.g)*(.45+n);
    soil=mix(soil,mix(moss,vec3(.52,.51,.47),snow*.7),fringe);
    float pine=abs(fract((s+vRoad.x*.63)/9.)-.5);
    float shade=smoothstep(.15,.6,mottling.r+.28*n-.85*pine)*(.16+.7*smoothstep(.3,10.,x));
    soil*=1.-shade*.68;soil+=vec3(.036,.019,.012)*(mottling.b-.5);
    float distanceToCamera=length(vWorld-cameraPosition);soil=mix(soil,mist,1.-exp(-density*density*distanceToCamera*distanceToCamera));gl_FragColor=vec4(soil,1.);
#include <colorspace_fragment>
}`})}function wh(i,t,e,n,s,r,a,o){const l=[],c=[],h=[];for(let f=e,u=0;f<=n;f+=2,u++){const g=ti(f,fl);for(const[v,m]of[[s,r],[a,o]])l.push(g.x+v*Math.cos(g.heading),g.y+m,g.z+v*Math.sin(g.heading)),c.push(v,f);if(u){const v=u*2;h.push(v-2,v-1,v,v-1,v+1,v)}}const d=new Ae;d.setAttribute("position",new se(l,3)),d.setAttribute("uv",new se(c,2)),d.setIndex(h),Wt(i,d,t)}function h_(){const i=_e(256,512,e=>{let n=9221;const s=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;e.fillStyle="#251d20",e.fillRect(123,95,10,417);for(let r=390;r>22;r-=8+s()*8)for(const a of[-1,1]){const o=(6+Math.pow(r/400,.8)*110)*(.55+s()*.5);e.strokeStyle=["#192b25","#28392c","#405039","#6b6547","#754a35"][Math.floor(s()*5)],e.lineWidth=4,e.beginPath();for(let l=0;l<24;l++){const c=128+a*s()*o,h=r+s()*o*.24;e.moveTo(c,h),e.lineTo(c+a*(3+s()*14),h+7+s()*15)}e.stroke()}}),t=Ft(16777215,i);return t.alphaTest=.35,t}function d_(){return _e(1024,512,i=>{const t=i.createLinearGradient(0,0,0,512);t.addColorStop(0,"#39445d"),t.addColorStop(.42,"#a66762"),t.addColorStop(.68,"#f2a76f"),t.addColorStop(1,"#e2b09a"),i.fillStyle=t,i.fillRect(0,0,1024,512);const e=i.createRadialGradient(680,185,3,680,185,160);e.addColorStop(0,"#fff3caa9"),e.addColorStop(.17,"#ffd09170"),e.addColorStop(1,"#ffb27500"),i.fillStyle=e,i.fillRect(510,20,340,340),i.fillStyle="#ffebad",i.beginPath(),i.arc(680,185,17,0,2*Math.PI),i.fill();for(let n=0;n<3;n++){i.fillStyle=["#8e6f71","#6f6268","#514c51"][n],i.beginPath(),i.moveTo(0,512);for(let s=0;s<=1024;s+=8){const r=215+n*24+22*Math.sin(s*.009+n*2)+12*Math.sin(s*.024+n)+3*Math.cos(s*.27);i.lineTo(s,r)}i.lineTo(1024,512),i.fill()}})}class u_{constructor(){F(this,"road",c_());F(this,"sky",d_());F(this,"trees",h_());F(this,"dust");F(this,"clock",0);const t=_e(64,64,n=>{const s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64)}),e=new Ae;e.setAttribute("position",new se(new Float32Array(162),3)),this.dust=new Td(e,new Ed({map:t,size:2.8,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,n=Ft(14075042),s=Ft(13843758),r=Ft(15653827),a=this.trees,o=Ft(11706985,_e(64,64,f=>{f.strokeStyle="#b3b06d",f.lineWidth=2;for(let u=0;u<11;u++){const g=9+u*4;f.beginPath(),f.moveTo(32,64),f.quadraticCurveTo(g,36,g+Math.sin(u)*8,8+u%4*8),f.stroke()}}));o.alphaTest=.25;const l=()=>{const f=new Ae;return f.setAttribute("position",new se([0,0,0,0,.7,0,.85,.35,0],3)),f.setAttribute("uv",new se([0,0,0,1,1,.5],2)),f.computeVertexNormals(),f};let c=48197;const h=()=>((c=Math.imul(c,1664525)+1013904223|0)>>>0)/4294967296,d=ur(fl).length-1;for(let f=-100;f<d+100;f+=100){const u=new Le,g=new Le;u.userData.mid=f+50,t.add(u),u.add(g),wh(u,this.road,f,f+100,-6.5,0,6.5,0);for(const v of[-1,1]){wh(u,e,f,f+100,v*6.5,0,v*29,1.25);for(let m=f;m<f+100;m+=8){const p=ti(m,fl),y=(b,T,w,M=0)=>(b.position.set(p.x+T*Math.cos(p.heading),p.y+w,p.z+T*Math.sin(p.heading)),b.rotation.y=-p.heading+M,b);y($(g,n,0,0,0,.08,1.2,.08),v*7.25,.6),y(be(g,Math.floor(m/8)%2===0?s:r,0,0,0,7.9,.16),v*7.25,1.05,Math.PI/2);const E=8+h()*9,x=v*(11+h()*8),P=2+h()*3;y(be(g,a,0,0,0,6,P),v*(10+h()*5),P*.38,h()*1.1),y(be(g,a,0,0,0,9,P+3),v*(17+h()*6),P*.72,1.15);for(let b=0;b<3;b++){const T=y(be(g,o,0,0,0,2.4,.4+h()*.6),v*(6.55+h()*2),.3,h()*Math.PI);T.position.x+=Math.sin(p.heading)*b*2,T.position.z-=Math.cos(p.heading)*b*2}if(y(be(g,a,0,0,0,E*.62,E),x,E*.49,h()*.8),y(be(g,a,0,0,0,E*.55,E),x,E*.49,Math.PI/2+h()*.5),m%24===0){const b=12+h()*9;y(be(g,a,0,0,0,b*.55,b),v*(23+h()*12),b*.46,h()*Math.PI)}y(be(g,o,0,0,0,1.3,1.25),v*(6.8+h()*2),.58,h()*Math.PI),m%32===0&&y(Wt(g,l(),s),v*7.3,1.05,Math.PI/2)}}Ti(g)}}update(t,e){this.clock+=Math.min(e,.1);const n=t.car,s=t,r=n.speed>4&&(s.drifting||Math.abs(s.driftAngle??0)>.08||n.slip>.12);if(this.dust.visible=!!r,!r)return;const a=this.dust.material;a.color.setHex(t.weather===2?14411492:t.weather===1?10781803:14921340),a.opacity=t.weather===1?.24:.42;const o=this.dust.geometry.getAttribute("position");for(let l=0;l<o.count;l++){const c=(this.clock*(.65+Math.min(n.speed,40)*.012)+l*.371)%1,h=l%2?1:-1,d=c*1.6;o.setXYZ(l,h*(.78+d*(.3+l*17%11/11))-s.driftAngle*1.9,.19+c*1.05,1.1+c*3.55)}o.needsUpdate=!0}}const f_=new B(0,1,0),pl=6586275;function p_(){return new Je({side:dn,uniforms:{loop:{value:0},len:{value:bi},grain:{value:Wl()},weather:{value:0},brakes:{value:0},mist:{value:new ae(pl)},density:{value:.009}},vertexShader:`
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
      }`})}function Ln(i,t,e,n,s,r,a,o){const l=[],c=[],h=[];for(let f=e;f<=n;f+=2){const u=ti(f,i.userData.dir);for(const[v,m]of[[s,r],[a,o]])l.push(u.x+v*Math.cos(u.heading),u.y+m,u.z+v*Math.sin(u.heading)),c.push(v,f);const g=f-e;g&&h.push(g-2,g-1,g,g-1,g+1,g)}const d=new Ae;d.setAttribute("position",new se(l,3)),d.setAttribute("uv",new se(c,2)),d.setIndex(h),Wt(i,d,t)}function m_(){const i=_e(256,512,e=>{let n=17;const s=()=>(n=Math.imul(48271,n)>>>0)/4294967296;e.fillStyle="#0b111e",e.fillRect(125,39,6,473);for(let r=406;r>10;r-=6+s()*10)for(const a of[-1,1]){const o=(4+Math.pow(r/415,.78)*100)*(.55+.58*s()),l=o*(.15+s()*.33),c=["#091421","#0d1b2a","#192a38","#24364a","#112037"][Math.floor(s()*5)];e.strokeStyle=c,e.lineWidth=3,e.beginPath();for(let h=0;h<23;h++){const d=h/23,f=128+a*d*o,u=r+l*d+(s()-.5)*9;e.moveTo(f,u),e.lineTo(f+a*(2+s()*15),u-4+s()*24),e.lineTo(f+a*2,u+14*s())}e.stroke(),e.strokeStyle="#6b82a060",e.lineWidth=1,e.beginPath();for(let h=0;h<16;h++){const d=s(),f=128+a*d*o,u=r+l*d+(s()-.5)*7;e.moveTo(f,u),e.lineTo(f+a*s()*12,u+s()*6)}e.stroke()}}),t=Ft(16777215,i);return t.alphaTest=.45,t}function g_(){return Ft(16777215,_e(256,192,i=>{i.fillStyle="#fff4d5",i.fillRect(0,0,256,192),i.fillStyle="#ed3819";for(const t of[-22,99]){i.beginPath();for(const[e,n]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])i.lineTo(e+t,n);i.fill()}}))}function v_(){const i=_e(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=-1;n<=8;n++){const s=n*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(n+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return i.wrapS=i.wrapT=ii,i.repeat.set(1/6,1/6),Ft(12832478,i)}function __(i,t,e,n){const s=n!=="up",r=ur(n).length-1,a=Ft(1520950),o=Ft(1581876),l=_e(128,128,b=>{b.strokeStyle="#3e4859",b.lineWidth=1.4,b.beginPath();for(let T=-128;T<=256;T+=12)b.moveTo(T,0),b.lineTo(T+128,128),b.moveTo(T,0),b.lineTo(T-128,128);b.stroke()});l.wrapS=l.wrapT=ii,l.repeat.set(.51,.51);const c=Ft(10270422,l);c.transparent=!0,c.depthWrite=!1,c.opacity=.55,c.forceSinglePass=!0;const h=Ft(16777215,_e(1024,128,b=>{b.fillStyle="#172341",b.fillRect(0,0,1024,128),b.fillStyle="#25ffdb",b.fillRect(0,113,1024,15),b.font="italic 900 73px Arial",b.textAlign="center",b.fillText("NIGHT RUN    //    RACING",512,83,940)})),d=Ft(16777215,_e(512,256,b=>{b.fillStyle="#13192b",b.fillRect(0,0,512,256);for(let M=0;M<32;M++)for(let _=0;_<14;_++)b.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(M*_+_+M*5)%7],b.fillRect(M*16,18*_,14,15);let T=145;const w=()=>(T=Math.imul(48271,T)>>>0)/4294967296;for(let M=0;M<16;M++)for(let _=0;_<43;_++){const S=_*12+2*w(),R=M*16+Math.floor(5*w());w()<.18||(b.fillStyle="#161a2b",b.fillRect(S,R,11,13),b.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(w()*6)],b.fillRect(S+1,R+3,8,8),b.fillStyle="#211727",b.fillRect(S+3,R-1,5,5))}b.fillStyle="#211f2d",b.fillRect(241,0,28,256),b.fillStyle="#9b8f90";for(let M=0;M<20;M++)b.fillRect(241,M*13,28,2);b.fillStyle="#fffdef",b.fillRect(0,0,512,6)})),f=Ft(1845045),u=Ft(8885161),g=Ft(5398647),v=Ft(14282491),m=Ft(16764517),p=g_(),y=v_(),E=Ft(16777215,_e(1024,128,b=>{b.fillStyle="#121b2c",b.fillRect(0,0,1024,128),b.fillStyle="#33fbe6",b.fillRect(0,119,1024,9),b.font="italic 900 63px Arial",b.textAlign="center",b.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let T=0;T<8;T++)for(let w=0;w<4;w++)(T+w)%2===0&&(b.fillStyle="#e6efff",b.fillRect(T*30,30*w,30,30),b.fillRect(784+T*30,30*w,30,30))}));let x=433;const P=()=>(x=Math.imul(48271,x)>>>0)/4294967296;for(let b=s?0:-100;b<(s?r:r+100);b+=100){const T=new Le,w=new Le,M=s?Math.min(r,b+100):b+100;T.userData.dir=n,T.userData.mid=b+50,i.add(T),T.add(w),Ln(T,t,b,M,-5.4,0,5.4,0);const _=!s&&b>=100&&b<1400?Math.sign(ti(b+48,"up").k):0;for(const S of[-1,1]){const R=S*5.24;if(Ln(T,s?a:f,b,M,S*5.3,-.02,S*27,s?-.24:-5.4),s){const L=T.children.length;Ln(T,c,b,M,S*6.24,.2,S*6.38,2.7);const D=T.children[L].geometry.attributes.uv;for(let N=0;N<D.count;N++)D.setXY(N,D.getY(N),N%2*2.5);Ln(T,g,b,M,S*6.38,2.68,S*6.38,2.74),Ln(T,g,b,M,S*6.3,1.25,S*6.3,1.31)}else Ln(T,o,b,M,S*27,-5.4,S*27,-73),S===_&&Ln(T,f,b,M,S*7.4,4.53,S*23,-2.4);if(Ln(T,u,b,M,R,s?0:.4,R,s?.94:.68),Ln(T,g,b,M,R-S*.016,.445,R-S*.016,.519),Ln(T,v,b,M,R-S*.018,.659,R-S*.018,.686),S===_){const L=T.children.length;Ln(T,y,b,M,S*5.82,0,S*7.4,4.54);const D=T.children[L].geometry.attributes.uv;for(let N=0;N<D.count;N++)D.setXY(N,D.getY(N),N%2*4.54)}}for(let S=b;S<M;S+=2){const R=ti(S,n),L=(A,D,N,V=0)=>(A.position.set(R.x+D*Math.cos(R.heading),R.y+N,R.z+D*Math.sin(R.heading)),A.rotation.y=-R.heading+V,A);for(const A of[-1,1]){if(s&&S%6===0&&(L($(w,g,0,0,0,.072,2.81,.072),A*6.31,1.41),S%30===0&&L($(w,v,0,0,0,.15,.11,.14),A*6.31,2.82)),s&&S%10===0&&Math.abs(R.k)<.006&&(L(be(w,h,0,0,0,9.94,.91),A*5.16,.49,Math.PI*.5).scale.x=-A),s&&S%20===0&&(S<132||S>r-100||Math.abs(R.k)>.006&&R.k*A<0&&S%120<80)){const D=L(be(w,d,0,0,0,19.96,9),A*14,3.52,Math.PI*.5);D.rotation.order="YXZ",D.rotation.x=A*.81,L($(w,g,0,0,0,6.2,.32,20),A*15,9.6),L($(w,v,0,0,0,.29,.15,19.72),A*12.04,9.41),L($(w,f,0,0,0,.29,9.6,.29),A*16,4.8)}if(S%4===0&&(L($(w,g,0,0,0,.12,.84,.13),A*5.33,.4),S%8===0&&L($(w,m,0,0,0,.106,.12,.088),A*5.3,.87)),Math.abs(R.k)>.006&&A*R.k<0&&S%12===0&&(L($(w,g,0,0,0,.078,1,.08),A*5.31,1.04),L(be(w,p,0,0,0,1.19,.88),A*5.29,1.63,-A*.59).scale.x=-A),!s&&(A===_||A*R.k>.001||S%6===0)&&(S>70&&S<1430||A===1)){const D=7+P()*12,N=8+P()*13,V=A===_?.3*(N-6):-4.5;L(be(w,e,0,0,0,D*.55,D),A*N,V+D*.5,A*(P()*.63+.23)),L(be(w,e,0,0,0,D*.49,D*.97),A*N,V+D*.485,-A*.86)}!s&&(S===0||S===bi)&&L($(w,f,0,0,0,.28,5.64,.32),A*5.06,2.82)}if(S===(s?20:0)||!s&&S===bi){if(s)for(const A of[-1,1])L($(w,g,0,0,0,.26,5.64,.32),A*5.29,2.82);L($(w,f,0,0,0,10.8,1.27,.32),0,5.55);for(const A of[-1,1])L(be(w,E,0,0,0,10.32,1.22),0,5.55,A>0?0:Math.PI).translateZ(.17)}if((S-8)%32===0){const A=(S-8)%64===0?-1:1;L($(w,g,0,0,0,.113,7.8,.113),A*5.51,3.9),L($(w,g,0,0,0,2.25,.092,.12),A*4.42,7.82),L($(w,m,0,0,0,1.26,.11,.34),A*3.44,7.73);const D=R.x+A*3.44*Math.cos(R.heading),N=R.z+A*3.44*Math.sin(R.heading);Be(T,16758352,D,R.y+7.63,N,5.72,4.19,.65),Be(T,16773081,D,R.y+7.65,N,2.33,.38,1)}}Ti(w)}}class x_{constructor(){F(this,"scene",new Nl);F(this,"tracks",new Map);F(this,"track",new Le);F(this,"camera",new qe(52,1,.09,260));F(this,"road",p_());F(this,"trees",m_());F(this,"drops",Od());F(this,"fog",new cr(pl,.009));F(this,"rally");F(this,"city",new hl().load(he.venues[1].image));F(this,"sky",new hl().load(he.venues[3].image));this.city.colorSpace=this.sky.colorSpace=Xe,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,n,s){const r=n.direction==="rally";r&&!this.rally&&(this.rally=new u_,this.scene.add(this.rally.dust));const a=r||n.loop?n.direction:"up";this.tracks.get(a)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(a)??new Le,this.tracks.has(a)||(r?this.rally.build(this.track):__(this.track,this.road,this.trees,a),this.tracks.set(a,this.track)),this.scene.add(this.track));const{root:o}=e,l=n.car,c=n.at,h=c.heading;o.parent!==this.scene&&this.scene.add(o);const d=this.camera,f=c.x+n.offset*Math.cos(h),u=c.z+n.offset*Math.sin(h),g=ti(n.progress+8,n.direction),v=n.driftAngle,m=r?h+n.headingError*.68+g.k*2.1+v*.16:h+n.headingError*.57+g.k*3.3;this.track.rotation.y=m,this.track.position.set(-f,-c.y,-u).applyAxisAngle(f_,m);for(const b of this.track.children){const T=Math.abs(b.userData.mid-n.position);b.visible=T<292||n.loop&&n.lapLength-T<292}o.position.set(0,.012,0),o.rotation.set(Math.atan(c.grade),m-h-n.headingError-v,0,"YXZ"),e.fitTires(l.spec.tireGeometry?.widthMm),e.tick(l.distance,l.speed,l.accel,l.shifting,s,!1,n.wheelAngle,n.lateral,n.brake),d.aspect=innerWidth/innerHeight,d.fov=51+Math.min(7,l.speed*.156)+Math.max(0,1-d.aspect)*26;const p=6.32+Math.max(0,1-d.aspect)*3.8;d.position.set(0,2.36-c.grade*p,p),d.lookAt(0,.91-Math.min(1,Math.max(0,(d.aspect-.62)*1.8))*1.74+g.grade*8,-8),d.updateProjectionMatrix();const y=n.weather,E=r?this.rally.sky:n.loop?this.city:this.sky;if(this.scene.background=E,E.repeat.set(Math.min(.89,.44*d.aspect),n.loop?1.79:1.08),E.offset.set((1-E.repeat.x)*(.5+.47*Math.sin(m)),1-E.repeat.y-(n.loop?.12:.11)),this.scene.backgroundIntensity=r?[1,.76,.88][y]:[1,.53,.9][y],this.fog.density=[.009,.012,.015][y],this.fog.color.setHex(r?[12421232,9271156,11184036][y]:[pl,5531274,10202060][y]),this.rally&&(this.rally.dust.visible=!1,r)){this.rally.update(n,s);const b=this.rally.road.uniforms;b.mist.value.copy(this.fog.color),b.density.value=this.fog.density,b.weather.value=y}this.trees.color.setHex(y===2?12114431:16777215);const x=this.road.uniforms,P=this.drops.material.uniforms;x.mist.value.copy(this.fog.color),x.density.value=this.fog.density,x.loop.value=+n.loop,x.len.value=n.lapLength,x.weather.value=y,x.brakes.value=n.brake,this.drops.visible=y!==0,P.snow.value=y===2,P.time.value+=s,P.size.value=t.getPixelRatio(),P.travel.value=l.distance,P.speed.value=l.speed/50,t.render(this.scene,d)}}class M_{constructor(t,e){F(this,"renderer");F(this,"lookup");F(this,"scene",new Nl);F(this,"camera",new qe(32,1,.08,90));F(this,"mirror",new qe);F(this,"buffer",new Wn(768,432));F(this,"ground");F(this,"model");F(this,"thumbnails",new Map(Object.entries(Xh)));F(this,"thumbs",new Wn(448,218));F(this,"wall",_e(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[n,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=Xe,this.scene.background=this.wall,this.ground=new $e(new Wi(130,130),new Je({uniforms:{image:{value:this.buffer.texture},transform:{value:new we},tint:{value:new ae},garage:{value:Xl},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${Bd}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e){const n=this.lookup(t);this.model&&n!==this.model&&this.scene.remove(this.model.root),this.model=n,n.root.position.set(0,0,0),n.root.rotation.set(0,0,0),n.fitTires(e),n.tick(0,0,0,0,1,!0),this.scene.add(n.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const n=this.camera;n.clearViewOffset();const{width:s,height:r}=this.thumbs;n.aspect=s/r,n.fov=25,n.position.set(-5.98,2.13,3.8),n.lookAt(0,.618,0),n.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,l=o.getClearColor(new ae).clone(),c=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,n),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),f=d.createImageData(s,r),u=s*4;for(let v=0;v<r;v++)f.data.set(a.subarray(v*u,(v+1)*u),(r-v-1)*u);d.putImageData(f,0,0);const g=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,g),this.scene.background=this.wall,this.ground.visible=!0,g}draw(t,e,n){this.use(t.id,t.tireGeometry?.widthMm);const s=window.innerWidth,r=window.innerHeight,a=s/r,o=a<1.1,l=this.renderer,c=this.camera,h=Math.min(o?.707:1.33,a*(o?1.135:.832));c.fov=2*Math.atan(.5/(h*1.17))*180/Math.PI;const d=o?.5:.643,f=o?.325:.4,u=8.38+Math.max(0,n-2.225)*.46;c.position.set(-Math.sin(e)*u,n,Math.cos(e)*u),c.lookAt(0,.671,0),c.setViewOffset(s,r,(.5-d)*s,(.5-f)*r,s,r),c.updateProjectionMatrix();const g=this.mirror;g.copy(c),g.position.y*=-1,g.lookAt(0,-.671,0),g.setViewOffset(s,r,(.5-d)*s,(f-.5)*r,s,r),g.updateProjectionMatrix(),g.updateMatrixWorld();const v=this.ground.material.uniforms,m=this.model.root.children.find(p=>p instanceof Le&&p.position.z>0);v.axle.value=(m?.position.z??1.3)*this.model.root.scale.z,v.halfWidth.value=Math.abs(m?.position.x??.836)*this.model.root.scale.x,v.tint.value.set(t.color),v.transform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),this.ground.visible=!1,l.setRenderTarget(this.buffer),l.render(this.scene,g),l.setRenderTarget(null),this.ground.visible=!0,l.render(this.scene,c)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function y_(){const i=_e(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((n,s)=>e.addColorStop(s/6,n)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let n=0;n<4;n++){const s=n*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let n=16;n<1024;n+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(n,59,72,16),t.fillStyle="#ffefac",t.fillRect(n+5,64,62,5)});return i.wrapS=ii,i.repeat.x=60,Ft(16777215,i)}function b_(){const i=_e(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let n=-128;n<646;n+=12)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.moveTo(n,0),e.lineTo(n-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});i.wrapS=ii,i.repeat.x=90;const t=Ft(16777215,i);return t.transparent=!0,t.depthWrite=!1,t}function gs(i,t,e){return Ft(16777215,_e(1024,160,n=>{n.fillStyle=e,n.fillRect(0,0,1024,160),n.fillStyle=t,n.fillRect(0,0,1024,7),n.fillRect(0,153,1024,7),n.textAlign="center",n.font="italic 900 102px Arial, sans-serif",n.shadowColor=t,n.shadowBlur=17,n.fillText(i,512,118,905),n.shadowBlur=0;for(let s=0;s<3;s++){n.beginPath();let r=24+s*18;n.moveTo(r,133),n.lineTo(r+31,29),n.lineTo(r+42,29),n.lineTo(r+11,133),n.fill()}}))}function S_(i){const t=new Le;i.add(t);const e=Ft(2175313),n=Ft(7835049),s=y_(),r=b_(),a=Ft(15137535),o=Ft(16723535),l=[gs("夜  走  會","#f4fcff","#2b30aa"),gs("AXION    TIRES","#fafcff","#c51a34"),gs("K  A  I  T  O","#56fff2","#061938"),gs("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(g=>gs(g+" M","#edffff","#086165")),h=[];for(const g of[-1,1]){const v=5.34*g;be(t,s,v,.495,-270,600,1.01).rotation.y=-g*Math.PI*.5,be(t,r,v+.05*g,1.528,-270,600,1.11).rotation.y=-g*Math.PI*.5;for(const m of[1,1.95])$(t,e,v,m,-270,.135,.065,600);for(let m=0;m<24;m++){const p=-15-m*24;if($(t,e,v,.8+2.8,p,.123,7.2,.142),$(t,n,v-.068*g,3.6,p,.035,7.2,.08),$(t,e,v-.85*g,7.315,p,1.86,.096,.136).rotation.z=-g*.19,$(t,n,v-1.91*g,7.48,p,.934,.14,.262),$(t,a,v-1.91*g,7.394,p,.881,.051,.254),h.push(new B(v-1.91*g,7.25,p+.08)),m%3!==1&&(be(t,l[(m+(g>0?1:0))%4],v-.09*g,1.496,p+6,6.34,.93).rotation.y=-g*Math.PI*.5),m%4===1)for(let y=0;y<4;y++)$(t,o,v-.081*g,1.12,p+2.1+y*1.55,.052,.15,.48)}c.forEach((m,p)=>{be(t,m,v-.5*g,2.24,-100*(p+1),2.15,.528),$(t,e,v,1.665,-100*(p+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){$(t,e,6.46*g,8,m,1.08,16,1.7),$(t,n,6.46*g,8,m+.88,.675,16,.05),$(t,o,6.46*g,16.12,m,.207,.175,.207),$(t,a,6.46*g,8,m+.926,.088,16,.073);for(const p of[-1,1])for(let y=1;y<6;y++){const E=5.8*y,x=12.85-y*.616;$(t,n,6.47*g,x/2+2,m+E*p/2,.07,Math.hypot(x,E),.07).rotation.x=-p*Math.atan2(E,x)}}}for(const g of[-84,-226,-368])$(t,e,0,13.67,g,13,.667,1.12),$(t,n,0,13.51,g+.56,13,.263,.05);for(const g of[-1,1])$(t,e,g*5.1,3,-402,.35,6,.48);be(t,gs("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),Ti(t);const d=_e(128,128,g=>{const v=g.createRadialGradient(64,64,0,64,64,64);for(const[m,p]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])v.addColorStop(m,p);g.fillStyle=v,g.fillRect(0,0,128,128)}),f=Ft(16777215,d);f.transparent=!0,f.blending=oa,f.depthWrite=!1,f.forceSinglePass=!0;const u=new Le;i.add(u);for(const g of h)be(u,f,g.x,g.y,g.z,5.15,4.6),be(u,f,g.x,g.y,g.z,8.715,.525);Ti(u)}function w_(i){const t=new Je({uniforms:{noiseTex:{value:Wl()},reflectionMap:{value:i},surface:{value:0},mist:{value:new ae},mirror:{value:new we},cars:{value:new Ce}},vertexShader:`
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
      }`}),e=new $e(new Wi(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const po=(i,t,e)=>Math.min(e,Math.max(t,i)),Ni=-1.64,Eh=matchMedia("(prefers-reduced-motion: reduce)").matches;class E_{constructor(t,e){F(this,"mountain");F(this,"renderer");F(this,"scene",new Nl);F(this,"studio");F(this,"camera",new qe(47,1,.14,240));F(this,"rear",new qe);F(this,"sky",new ze);F(this,"drops",Od());F(this,"venue",-1);F(this,"rivalId",vs.id);F(this,"player",Xr(On,this.sky));F(this,"rival",Xr(vs,this.sky));F(this,"models",new Map([[On.id,this.player]]));F(this,"buffer",new Wn(512,256,{depthBuffer:!0}));F(this,"road",w_(this.buffer.texture));F(this,"particles",new Le);F(this,"smoke",[]);F(this,"shake",0);F(this,"follow",0);F(this,"fov",0);F(this,"width",0);F(this,"height",0);F(this,"scale",1);F(this,"frame",0);F(this,"fpsTime",0);F(this,"fpsCount",0);F(this,"normalFrames",0);F(this,"quality","auto");F(this,"resized",!0);F(this,"elapsed",0);F(this,"lastPos",0);F(this,"mirrorFrame",-1);F(this,"aim",0);this.renderer=new Bv({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new M_(this.renderer,s=>this.model(s)),this.scene.fog=new cr(4221347,.0082),this.sky.colorSpace=Xe,this.sky.wrapT=this.sky.wrapS=Mi,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),S_(this.scene);const n=_e(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new da(new Fl({map:n,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??Xr(un(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[n,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(n);break}}return e}preview(t,e,n){this.resized&&this.resize(),this.studio.draw(t,e,n)}conditions(t){const{venue:e,weather:n}=t.conditions;this.venue!==e&&(this.venue=e,new Id().load(he.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=Xr(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=n===2?"#929ebd":he.venues[e].fog;this.scene.fog=new cr(s,.0082+n*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=n,this.drops.visible=n!==0,this.drops.material.uniforms.snow.value=n===2,this.scene.backgroundIntensity=[1,.69,.85][n],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,n=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const s=po(Math.round(t*n*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((n,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;n.material.opacity=(1-r)*a.slip*.73,n.visible=n.material.opacity>.009,n.visible&&(n.position.set((s<7?Ni:-Ni)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),n.material.rotation+=e*(.55+s*.37),n.scale.setScalar(.7+r*1.67))})}renderPass(t,e,n){this.prepare(e,n),this.mountain??(this.mountain=new x_),this.mountain.draw(this.renderer,this.player,t,e)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=po(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const n=this.resized;return n&&this.resize(),n}render(t,e,n){const s=t.player,r=t.rival,a=this.prepare(e,n);this.elapsed+=e;const o=this.width/this.height<1.02,l=1-Math.exp(-e*4.25),c=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*l*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,l*3),this.fov+=((Eh?0:c*.095+Math.max(0,s.accel)*.006)-this.fov)*l,this.aim+=(po((r.distance-s.distance)/8,-1,1)-this.aim)*l;const h=this.follow,d=this.camera,f=d.aspect,u=Math.min(1.16,f*(o?.688:.655))*(1-this.fov);d.fov=2*Math.atan(.5/u)*180/Math.PI;const v=(o?.27:.342)*(1-h)+.012*h,m=o?.31:.374,p=1.586+.238*h+(Eh?0:this.shake),y=u/f,E=o?4.85:4.4;d.position.set(Ni-(o?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,p,-s.distance+2.2+E+h*.77),d.rotation.set(0,-v,0);const x=o?.38:.353,P=m+y*.044+(o?.157:.105)*h;d.setViewOffset(this.width,this.height,(.5-P)*this.width,(.5-x)*this.height,this.width,this.height),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*f/1.5+.1),1/(x+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Ni,0,-s.distance),this.rival.root.position.set(-Ni,0,-r.distance),this.player.fitTires(s.spec.tireGeometry?.widthMm),this.rival.fitTires(r.spec.tireGeometry?.widthMm),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e),this.smokeStep(t,e);const b=this.road.material.uniforms;b.cars.value.set(Ni,-s.distance,-Ni,-r.distance);const T=this.drops.material.uniforms;if(T.time.value=this.elapsed,T.speed.value=c,T.travel.value=s.distance,T.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,a||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:n?1:4)){this.mirrorFrame=this.frame;const w=this.rear;w.copy(d),w.position.y*=-1,w.setViewOffset(this.width,this.height,(.5-P)*this.width,(x-.5)*this.height,this.width,this.height),w.updateProjectionMatrix(),w.updateMatrixWorld(),b.mirror.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,w),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,d)}}const Th=i=>Math.min(1,Math.max(0,i));class T_{constructor(t){F(this,"b");F(this,"keys",new Set);F(this,"left",-1);F(this,"right",-1);F(this,"gas",0);F(this,"pedal",0);F(this,"change",0);F(this,"shiftClutch",0);F(this,"originX",0);F(this,"originY",0);F(this,"rightY",0);F(this,"moved",!1);F(this,"span",100);F(this,"starting",!1);F(this,"changed",!1);this.b=t;const e=G("#left"),n=G("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=Th(1-a/(this.span*.86))}),n.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(n,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),n.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=Th((this.starting?.57:1)+r/this.span*1.45))});for(const s of[n,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const n=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,n),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const pi=Ue.tireWidth.filter(i=>i.id!=="stock"),mo=i=>{const t=Un({...at.tuning,tireWidth:i},un(at.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},Ah=()=>Ue.tireWidth.some(i=>i.id===at.tuning.tireWidth)?at.tuning.tireWidth:"stock";function A_(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${pi.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function R_(i){const t=document.querySelector(".width-panel");if(!t)return;let e=Ah();const n=mo("stock"),s=pi.map(({id:o,widthMm:l})=>({id:o,widthMm:l}));s.some(o=>o.widthMm===n)||(s.push({id:"stock",widthMm:n}),s.sort((o,l)=>o.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=un(at.car),l=Un(at.tuning,o),c=Un({...at.tuning,tireWidth:e},o),h=mo(e);r.value=String(s.findIndex(g=>g.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+n+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=bs.map(g=>{const v=ws(l,g),m=ws(c,g),p=v?(m/v-1)*100:0,y=Math.abs(p)<.05?"±0.0%":`${p>0?"+":""}${p.toFixed(1)}%`;return`<div><b>${g.name}</b><span>100 → ${(100+p).toFixed(1)}</span><strong class="${p>.05?"up":p<-.05?"down":""}">${y}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=pi[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=pi.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===Ah(),f.textContent=f.disabled?"装着中":"無料で適用";const u=t.closest("#sheet")?.querySelector('button[value="test"]');u&&(u.textContent=f.disabled?"試走":"適用して試走",u.dataset.width=f.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const l=o.target.closest("button");if(!l)return;const c=mo(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...pi].reverse().find(h=>h.widthMm<c)?.id??pi[0].id),l.hasAttribute("data-width-plus")&&(e=pi.find(h=>h.widthMm>c)?.id??pi.at(-1).id),l.hasAttribute("data-width-apply")){i(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const fi=i=>"¥"+i.toLocaleString("ja-JP"),Vd={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},C_=i=>i.length?i.map(t=>Vd[t]).join(" / "):"変速なし",Rh={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},P_={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class L_{constructor(t){F(this,"actions");F(this,"bg",G("#overlay"));F(this,"sheet",G("#sheet"));F(this,"tab","settings");F(this,"cat","engine");F(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||n.disabled)return;const[s,r]=n.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="test")return n.dataset.width&&Ca("tireWidth",n.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Jt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){yl(s==="story"),t.restart(),Kt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(yn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!yn()&&(at[s]=Number(r),Nn(),t.rebuild()),s==="mode"&&!o&&(at.mode=r,Nn(),t.rebuild()),s==="quality"&&(at.quality=r,Nn(),t.rebuild()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!o&&(Ca(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),n=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys($s).map(l=>`<button value="mode:${l}" ${n?"disabled":""} ${s(at.mode,l)}>${$s[l].name}</button>`).join(""),a=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(at.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${n?"モード変更はリトライ後にできます。":$s[at.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${at.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${n?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${n?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(Rh).map(l=>`<button value="tab:${l}" ${s(t,l)} ${n&&(l==="parts"||l==="track")?"disabled":""}>${Rh[l]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${Jt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':n?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&Kt&&!n?'<button value="test">試走</button>':""}<button class="primary" value="close">${n?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!n&&R_(l=>{const h=G("#sheet .content").scrollTop;Ca("tireWidth",l),this.actions.rebuild(),this.open("parts"),G("#sheet .content").scrollTop=h})}story(){const t=Su(),e=he.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span><button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${he.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+he.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?he.venues[e.venue].name+"　/　"+he.weather[e.weather].name+"　　VS　"+e.driver+"　"+un(e.rival).name:"全8章クリア　/　所有 "+at.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${he.stages.map((n,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${Kt?'<div class="carName"><b>'+un(at.car).name+"　/　所有 "+at.collection.length+" 台</b><strong>所持金 "+fi(at.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+fi(e.bonus)+"</b></div>":""}
        ${Kt&&e&&!Es()?"<small>おすすめ　"+un(e.pick).name+"　"+(gi(e.pick)?"所有済み":fi(Oi(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Es()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`}track(){const{venue:t,weather:e}=this.actions.race().conditions,n=yn()?"disabled":"";return`<div class="venues">${he.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+n+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${he.weather.map((s,r)=>"<button "+n+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${yn()?"この章ではコースと天候が固定されます。 ":""}${he.weather[e].help}　${he.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,n=un(at.car),s=Ue.tires.find(c=>c.id===at.tuning.tires)??Ue.tires[0],r=c=>{const h=Un({...at.tuning,tires:c.id},n).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=c=>{const h=Un({...at.tuning,tires:c},n),d=Un({...at.tuning,tires:"stock",tireWidth:"stock"},n);return'<small class="tire-scores">純正比　'+he.weather.map(f=>{const u=Math.round(100*h.grip*ws(h,f)/(d.grip*ws(d,f)));return f.name+' <em class="'+(u>100?"plus":u<100?"minus":"")+'">'+u+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?n.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${Kt?fi(at.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${Lh(e)} Nm　<strong>${fa(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${n.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${Ih.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${P_[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+A_():l+`<div class="stock">${Ue[t].map(c=>{const h=Gh(t,c.id),d=at.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?a(c.id):""}</span><button value="part:${c.id}" ${d||!h&&at.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+fi(c.price)}</button></div>`}).join("")}</div>`}result(t,e,n){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Jt?"試走結果　／　賞金・章・本番の記録は変わりません":Kt?(Gn?"「"+Gn.title+"」クリア　初回ボーナス "+fi(Gn.bonus)+" 込み":yn()?.goal??"全章クリア")+"　所持金 "+fi(at.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${$s[at.mode].name}</span>
       <span class="cash">${Jt?"試走":Kt?"＋"+fi(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${vi(t.finishTime)} <small>s</small></strong><div><span>${e?(Jt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+vi(s)+" s":Jt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?vi(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?vi(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":vi(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Vd[t.launchGrade]}</b></div>
        <div>シフト <b>${C_(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${n?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Jt?'<button value="official">本番に戻る</button>':'<button value="'+(Kt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${Kt&&!Jt?'<button value="story" class="primary">'+(Gn?yn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Jt?'<button class="primary" value="retry">再試走　↻</button>':!Kt||!Gn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`}}class I_{constructor(){F(this,"ctx");F(this,"master");F(this,"drive");F(this,"tone");F(this,"engine",[]);F(this,"engineGains",[]);F(this,"rival");F(this,"rivalGain");F(this,"road");F(this,"roadFilter");F(this,"tire");F(this,"turbo");F(this,"turboGain");F(this,"noise");F(this,"muted",!1);F(this,"paused",!1);F(this,"lastShift",!1);F(this,"lastRpm",0);F(this,"lastPop",-10);F(this,"persistent",[]);F(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted||this.paused?0:.62;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=20,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,e.connect(n).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let T=0;T<o.length;T++){const w=T*2/(o.length-1)-1;o[T]=Math.tanh(w*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=[.23,.29,.13,.09,.045];for(let T=0;T<l.length;T++){const w=t.createOscillator(),M=t.createGain();w.type=l[T],w.frequency.value=30,M.gain.value=c[T],w.connect(M).connect(a),w.start(),this.engine.push(w),this.engineGains.push(M)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let f=2463534242;for(let T=0;T<d.length;T++)f^=f<<13,f^=f>>>17,f^=f<<5,d[T]=(f>>>0)/2147483648-1;this.noise=h;const u=()=>{const T=t.createBufferSource();return T.buffer=h,T.loop=!0,T.start(),this.persistent.push(T),T},g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=350,this.roadFilter=g;const v=t.createGain();v.gain.value=0,this.road=v,u().connect(g).connect(v).connect(e);const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=1750,m.Q.value=2.1;const p=t.createGain();p.gain.value=0,this.tire=p,u().connect(m).connect(p).connect(e);const y=t.createOscillator();y.type="sine",y.frequency.value=600;const E=t.createGain();E.gain.value=0,y.connect(E).connect(e),y.start(),this.turbo=y,this.turboGain=E;const x=t.createOscillator();x.type="triangle";const P=t.createBiquadFilter();P.type="lowpass",P.frequency.value=700;const b=t.createGain();b.gain.value=0,x.connect(P).connect(b).connect(e),x.start(),this.rival=x,this.rivalGain=b,this.persistent.push(e,n,s,r,a,g,v,m,p,y,E,x,P,b)}target(t,e,n=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}mute(t){this.muted=t,t&&this.stopTransients(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t||this.paused?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,this.ctx&&this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t||this.muted?0:.62,this.ctx.currentTime),t&&(this.stopTransients(),this.lastShift=!1,this.lastRpm=0))}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused)return;const e=(E,x=1)=>Number.isFinite(E)?Math.max(0,Math.min(x,E)):0,n=e(t.rpm,1e4),s=e(t.speed,120),r=e(t.throttle),a=e(t.boost),o=e(t.slip),l=t.slow?.72:1,c=Math.max(12,n/60)*l,h=[1,2,4,6,8];this.engine.forEach((E,x)=>this.target(E.frequency,c*h[x],.035)),this.target(this.drive.gain,t.stalled?0:(t.shifting?.09:.22+r*.53)*(t.slow?.8:1)),this.target(this.tone.frequency,420+n*.31+r*850,.07);const d=t.pass,f=d?e(d.weather,2):0,u=d?e(d.brake):0,g=d&&Number.isFinite(d.lateral)?Math.min(1,Math.abs(d.lateral)/10):0,v=d?e(d.slide):0,m=d?1+u*.18+(f===1?.24:f===2?.09:0):1;this.target(this.road.gain,Math.min(.23,s*.0022*m)*(t.slow?.7:1),.18);const p=180+s*12+u*180+(f===1?560:f===2?-90:0);this.target(this.roadFilter.frequency,Math.max(120,p),.14),this.target(this.tire.gain,d?Math.min(.25,g*.075+v*.2):o*.21,.055),this.target(this.turbo.frequency,(420+n*.16+a*1250)*l,.08),this.target(this.turboGain.gain,t.stalled?0:a*r*.046,.09);const y=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,e(t.rivalRpm,1e4)/30)*l,.09),this.target(this.rivalGain.gain,d||t.stalled?0:.13/(1+y*.075),.16),t.shifting&&!this.lastShift&&!t.stalled?(this.hiss(.19,.16,3200,950),this.pop(.065)):this.lastRpm>4800&&n<this.lastRpm-350&&r<.25&&!t.stalled&&(this.hiss(.25,.1,2500,850),this.pop(.045)),this.lastShift=t.shifting,this.lastRpm=n}hiss(t,e,n,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=r.createGain();c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(e,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),l.disconnect(),c.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx;if(!e||!this.master||this.muted||this.paused)return;const n={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},s=t==="click"?.045:t==="count"?.13:.16;n[t].forEach((r,a)=>{const o=e.currentTime+a*s*.78,l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.value=r,c.gain.setValueAtTime(.001,o),c.gain.exponentialRampToValueAtTime(t==="click"?.035:.14,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+s),l.connect(c).connect(this.master),this.transientSources.add(l),l.onended=()=>{this.transientSources.delete(l),l.disconnect(),c.disconnect()},l.start(o),l.stop(o+s+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.lastRpm=0,this.lastPop=-10,this.paused=!1}}function D_(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.update().catch(()=>{})})}).catch(i=>console.warn("Offline support could not be registered:",i))})}D_();Bu();const ql=G("#track"),Me=new I_;let re=new xl(at.mode,at.tuning,at.car,Gi());const Hn=new zu;function U_(){try{return new E_(ql,at.quality)}catch(i){throw G("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',i}}const Fn=U_();let ml=0,hr=performance.now(),ia=0,sa=0,gl=3,ys=null,ba=!1,qr=0;const kn=new Gu(Fn,()=>{qi(),Qe.active&&Qe.reset()},()=>Me.beep("click"),Wd);function $l(i){re.phase!=="staged"||kn.opened||(rn.clear(),Me.unlock(),Me.pause(!0),kn.open(!1,i,Qe.active))}G("#cars").onclick=()=>Jt?Yl(!0):$l();const Xi=new L0(mi,(i,t,e)=>{Xi.close(),rn.clear(),Me.unlock(),Me.pause(!0),kn.open(!1,t,!1,{index:i,finish:n=>{n&&Ru(i,n),e()}})}),He=new L_({trial:Wd,endTrial:Yl,home:Sa,cars:$l,race:()=>re,restart:qi,close:jl,mute:wa,config:$i,rebuild:Xd});G("#story").onclick=()=>{if(Jt)return Yl(!1);$i(),He.story()};G("#conditions").onclick=()=>{$i(),He.open("track")};const rn=new T_({race:()=>re,blocked:()=>Xi.active||ba||Qe.active||kn.opened||He.showing!=="none"||re.phase==="finished",unlock:()=>Me.unlock(),start:()=>{gl=3,re.start(),Me.beep("count")},menu:()=>{He.showing==="none"?$i():He.showing==="menu"&&jl()},retry:qi,sound:wa}),Qe=new Z0(Fn,Me,{tune:()=>{G("#overlay").classList.add("pass-parts"),Me.pause(!0),He.open("parts")},cars:()=>$l(),exit:Sa,sound:wa});function vl(i){kn.opened||Qe.active||He.showing!=="none"||re.phase!=="staged"||(rn.clear(),Qe.open(i))}G("#home").onclick=Sa;G("#mountain").onclick=()=>vl("up");function Wd(){if(!Kt||Jt)return;er(!0);const i=G("#overlay").classList.contains("pass-parts");qi(),Qe.active&&!i&&Qe.reset()}function Yl(i){Jt&&(er(!1),qi(),i&&(Me.pause(!0),He.open("parts")))}function Sa(){er(!1),qi(),rn.clear(),Me.pause(!0),Xi.open()}function mi(i,t="up"){Xi.close(),yl(i==="drag"||i==="road"||i==="rally"),Kt&&Nn(),Fn.setQuality(at.quality),Kl(),qi(),i==="rally"||i==="practiceRally"?vl("rally"):i==="road"||i==="practiceRoad"?vl(t):i==="drag"&&(Fn.render(re,0,!1),$i(),He.story())}function Kl(){Me.mute(at.muted),G("#sound").innerHTML=aa(at.muted),G("#sound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ")}function wa(){Me.unlock(),at.muted=!at.muted,Nn(),Kl(),at.muted||Me.beep("click"),G("#sound").blur()}function Xd(){Fn.select(at.car),Fn.setQuality(at.quality),re.phase==="staged"&&(re=new xl(at.mode,at.tuning,at.car,Gi()),Fn.conditions(re),Hn.reset(at.mode,ga()),Hn.update(re,rn.read()))}function qi(){rn.clear(),re=new xl(at.mode,at.tuning,at.car,Gi()),Fn.select(at.car),Fn.conditions(re),ml=0,ys=null,sa=0,Hn.reset(at.mode,ga()),jl(),Hn.update(re,rn.read())}function $i(){re.phase==="finished"||He.showing!=="none"||(rn.clear(),Me.pause(!0),He.open())}function jl(){rn.clear(),He.hide(),Me.pause(!1),G("#overlay").classList.contains("pass-parts")&&(G("#overlay").classList.remove("pass-parts"),Qe.reset()),G("#settings").blur(),hr=performance.now(),ia=0}G("#settings").onclick=()=>{Me.unlock(),Me.beep("click"),$i()};G("#sound").onclick=wa;Kl();Xd();Xi.open();function qd(){if(Qe.active||kn.opened||He.showing!=="none"||re.phase!=="staged")return;const i=location.hash;if(["#rally","#rallystory","#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(i)){i==="#title"?Sa():i==="#story"?mi("drag"):i==="#roadstory"?mi("road"):i==="#rally"?mi("practiceRally"):i==="#rallystory"?mi("rally"):i==="#drag"?mi("practiceDrag"):mi("practiceRoad",i==="#east"?"east":i==="#circuit"?"bay":i==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||kn.opened||He.showing!=="none"||re.phase!=="staged"||(mi("practiceDrag"),rn.clear(),Me.pause(!0),kn.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",qd);window.addEventListener("hashchange",qd);function Ea(){if(Qe.active){Qe.pause();return}rn.clear(),(re.phase==="racing"||re.phase==="countdown")&&$i()}document.addEventListener("visibilitychange",()=>{document.hidden?(Ea(),Me.pause(!0)):(hr=performance.now(),Me.pause(Xi.active||Qe.paused||kn.opened||He.showing!=="none"))});window.addEventListener("blur",Ea);window.matchMedia("(orientation: portrait)").addEventListener("change",Ea);ql.addEventListener("webglcontextlost",i=>{i.preventDefault(),ba=!0,Ea()});ql.addEventListener("webglcontextrestored",()=>{ba=!1,hr=performance.now(),Fn.setQuality(at.quality)});function N_(i){if(i.car!=="rival")switch(i.type){case"green":Me.beep("go");break;case"shift":Hn.flash(i.grade==="OVERREV"?"OVER REV":i.grade==="EARLY"?"EARLY SHIFT":i.grade+" SHIFT",i.grade==="PERFECT"||i.grade==="GOOD");break;case"miss":Hn.flash("SHIFT MISS",!1);break;case"stall":Hn.flash("STALL",!1);break;case"restart":Hn.flash("RESTART");break;case"overrev":re.phase==="racing"&&Hn.flash("OVER REV",!1);break;case"finish":re.result&&!ys&&(ys=Cu(re.result));break}}const $r=1/120;function $d(i){requestAnimationFrame($d);const t=Math.min(.25,Math.max(0,(i-hr)/1e3));if(hr=i,Xi.active||ba||document.hidden||He.showing!=="none")return;if(kn.opened){kn.draw();return}if(Qe.active){Qe.frame(t);return}const e=!!re.result,n=re.phase!=="staged";for(sa+=t*(e?.24:1);sa>=$r;){re.step($r,rn.sample());for(const l of re.events)N_(l);re.phase==="countdown"&&Math.ceil(-re.time)<gl&&(gl--,Me.beep("count")),sa-=$r}if(re.result&&ys&&(ml+=t,ml>=1.25)){rn.clear(),Me.pause(!0),Me.beep(re.result.victory?"win":"lose");for(let l=0;l<1200&&re.result.rivalTime===null;l++)re.step($r);He.result(re.result,ys.best,ys.saved);return}const s=rn.read(),r=re.player,a=re.rival;qr+=t;const o=n||s.clutch>0||s.throttle>0?1/60:1/20;(qr>=o-3e-4||ia===0)&&(qr=Math.min(o,Math.max(0,qr-o)),Hn.update(re,s),Fn.render(re,Math.min(.12,(i-ia)*.001),n),ia=i,Me.update({rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame($d);
