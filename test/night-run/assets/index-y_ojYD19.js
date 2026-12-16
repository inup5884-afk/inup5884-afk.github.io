var Hu=Object.defineProperty;var Vu=(i,t,e)=>t in i?Hu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var O=(i,t,e)=>Vu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Wu={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},Xu={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},qu=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),$u=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],Yu=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],Ku=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],ju=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],Zu=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],Ju={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},Qu={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},fn={player:Wu,rival:Xu,extraCars:qu,showCars:$u,historicCars:Yu,futureCars:Ku,rivalSetups:ju,weather:Zu,drives:Ju,parts:Qu},td={up:18e3,down:18e3,bay:24e3,east:36e3,clean:6e3},ed=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],nd={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},id="shiden",sd=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],rd={rewards:td,venues:ed,prices:nd,starter:id,stages:sd},Oi=fn.weather,ad=fn.drives,On=fn.player,_s=fn.rival,ua=fn.futureCars,Ss=[...fn.showCars].sort((i,t)=>i.year-t.year),ur=fn.historicCars,Sh=[On,...fn.extraCars],Qn=[...Sh,...Ss,...ur,...ua],hn=i=>Qn.find(t=>t.id===i)??On,Ie=fn.parts,tl=On.optimalRpm,od=On.redline,mc={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},qs={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},Qe=(i,t,e)=>Math.max(t,Math.min(e,i)),Ra=i=>Number.isFinite(i)?Qe(i,0,1):0,Fs=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),go=60/(2*Math.PI);function da(i){return i.mass/i.hp}const fa=i=>fn.drives[i.drive];function wh(i,t){const e=Qe((t/i.redline-.59)/.37,0,1),n=1+Qe(Math.log2(i.displacement/2e3)*.069,-.074,.114)*e*e,s=i.torqueCurve;for(let r=1;r<s.length;r++){const[o,a]=s[r-1],[c,l]=s[r];if(t<=c)return n*(a+(l-a)*Qe((t-o)/(c-o),0,1))}return n*s[s.length-1][1]}function Eh(i){return Math.round(Math.max(...i.torqueCurve.map(([t])=>Math.min(wh(i,t),i.hp*745.7*go/t))))}function Dn(i,t=On){const e=Ie.weight.find(m=>m.id===i.weight)??Ie.weight[0],n=Ie.engine.find(m=>m.id===i.engine)??Ie.engine[0],s=Ie.tires.find(m=>m.id===i.tires)??Ie.tires[0],r=Ie.gearing.find(m=>m.id===i.gearing)??Ie.gearing[0],o=Ie.gearbox.find(m=>m.id===i.gearbox)??Ie.gearbox[0],a=s.id==="stock"?t.stockTire:s,l=Ie.tireWidth.find(m=>m.id===i.tireWidth)?.widthMm||a.widthMm,{wetGrip:h,snowGrip:u,treadMm:f,pattern:d}=a,g="count"in o?o.count:0,_=g?Array.from({length:g},(m,p)=>{const b=p/(g-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],b)}):t.gears;return{...t,mass:t.mass+fa(t).mass+e.mass+n.mass+s.mass+r.mass,hp:t.hp*n.torque,torqueCurve:t.torqueCurve.map(([m,p])=>[m,p*n.torque]),spoolTime:t.spoolTime*n.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:u},tireGeometry:{widthMm:l,treadMm:f,pattern:d},gears:_,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function ws(i,t=fn.weather[0]){const e=t.name==="雨",n=t.name==="雪",s=e?i.tireWeatherGrip?.wetGrip??i.stockTire.wetGrip:n?i.tireWeatherGrip?.snowGrip??i.stockTire.snowGrip:1,r=i.tireGeometry?.widthMm??i.stockTire.widthMm,o=i.tireGeometry?.treadMm??i.stockTire.treadMm;if(e){const a=Qe(.78+o*.035,.8,1.12),c=Qe(1.08-(r-220)*.0012,.88,1.12);return s*a*c}if(n){const a=Qe(Math.sqrt(220/r),.84,1.16),c=Qe(.8+o*.03,.85,1.12);return s*a*c}return Math.sqrt(Qe(r,155,295)/i.stockTire.widthMm)}class vo{constructor(t,e=fn.weather[0]){O(this,"spec");O(this,"surface");O(this,"distance",0);O(this,"speed",0);O(this,"gear",1);O(this,"rpm");O(this,"accel",0);O(this,"boost",0);O(this,"slip",0);O(this,"shifting",0);O(this,"stalled",!1);O(this,"finishTime",null);O(this,"sprint",null);O(this,"trapSpeed",0);O(this,"loadShift",0);O(this,"traction");O(this,"launchRpm",0);O(this,"launchSlip",0);O(this,"launchClock",0);O(this,"reaction",null);O(this,"shiftGrades",[]);O(this,"pendingGear",1);O(this,"launchEngagement",0);O(this,"rpmAtShift",0);O(this,"revCut",0);O(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*ws(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,n,s,r,o,a,c){const l=this.spec,h=Ra(e.throttle),u=Ra(e.clutch),f=n==="expert",d=n!=="beginner",g=h**1.2,_=(Gt,ge)=>a.push({type:Gt,car:o,grade:ge});if(this.stalled&&u>.85&&h>.2&&(this.stalled=!1,this.rpm=l.idle,_("restart")),s&&this.shifting<=0&&e.shift){const Gt=this.gear+e.shift;if(Gt>=1&&Gt<=l.gears.length&&(e.shift>0||d||c)){const ge=this.rpm-l.optimalRpm,F=this.coupledRpm()*l.gears[Gt-1]/l.gears[this.gear-1],ce=this.rpm>=l.redline+45||F>l.redline+45?"OVERREV":ge<-850?"EARLY":Math.abs(ge)<=380?"PERFECT":"GOOD";f&&(u<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=l.shiftTime*1.55,this.shiftGrades.push("MISS"),_("miss","MISS")):(this.pendingGear=Gt,this.rpmAtShift=this.rpm,this.shifting=l.shiftTime*(ce==="PERFECT"?.89:ce==="OVERREV"?1.7:1),this.shiftGrades.push(ce),_("shift",ce))}}let m=g;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const p=this.stalled?0:m*Qe((this.rpm-1700)/2550,0,1);this.boost=Fs(this.boost,p,1/l.spoolTime,t);let b=0;s&&this.shifting===0&&(f||d&&!this.moving?b=1-u:d?b=1:(this.launchEngagement=Fs(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),b=this.launchEngagement));const E=this.coupledRpm(),M=f||d?l.redline+600:l.launchRpm,L=l.idle+(M-l.idle)*m,w=f?l.idle*(b>.92?.55:1):l.idle+((d?2350:l.launchRpm*.84)-l.idle)*m,T=Math.max(E*(1+this.slip*this.surface.spin),w),S=Math.min(l.redline+1050,L+(T-L)*b);this.rpm=this.stalled?0:Fs(this.rpm,S,8,t),f&&b>.89&&!this.stalled&&this.rpm<l.idle*.78&&(this.stalled=!0,this.rpm=0,_("stall")),this.rpm>=l.redline+45&&(this.revCut===0&&_("overrev"),this.revCut=.1),this.revCut=this.rpm<l.redline-180?0:Math.max(0,this.revCut-t);const x=Math.max(this.rpm,l.idle),v=this.stalled?0:wh(l,x)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,y=Math.min(v,l.hp*745.7/(x/go)),R=l.gears[this.gear-1]*l.finalRatio,P=fa(l),A=y*R*b*P.efficiency/l.wheelRadius;this.loadShift=Fs(this.loadShift,Qe(this.accel/9.81*P.transfer,-.09,.18),15,t);const D=P.rear+this.loadShift,N=c?1/Math.hypot(1,c.grade):1,G=c?Qe(Math.abs(c.lateral)/(this.traction/l.mass*l.chassis.cornerGrip*N),0,.995):0,k=this.traction*N*Math.sqrt(1-G*G),j=P.rearTorque;let it=k*(j===1?D:1-D);if(j>0&&j<1){const Gt=(1-D)/(1-j),ge=D/j;it=k*(.64+.36*Math.min(Gt,ge))*.924}const ot=Qe((A/it-1)*1.8,0,1);this.slip=Fs(this.slip,ot,17,t);const ht=Math.min(A,it)*(1-this.slip*this.surface.loss),Lt=Math.max(0,E-l.redline-160),Yt=(h<.02?260:0)+Math.min(2700,Lt*1.4),J=(this.stalled?450:Yt)*b,H=.5*1.225*l.dragArea*this.speed**2,Q=l.mass*9.81*.014*N,_t=c?l.mass*9.81*c.grade*N:0,It=c?Math.min(k,l.chassis.brakeForce*Ra(c.brake)):0,yt=this.speed;if(this.speed=Math.max(0,this.speed+(ht-H-Q-J-It-_t)/l.mass*t),this.accel=(this.speed-yt)/t,s){const Gt=16.666666666666668;this.sprint===null&&this.speed>=Gt&&yt<Gt&&(this.sprint=r-t+t*(Gt-yt)/(this.speed-yt)),this.distance+=(yt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*Qe((.2-yt)/(this.speed-yt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*go}}const he={...rd,drives:ad,weather:Oi},el=400,nl={throttle:0,clutch:0,shift:0},cd=(i,t,e)=>Math.max(t,Math.min(e,i));function ld(i){const t=fn.rivalSetups.find(r=>i.year>=r.since&&i.hp>=r.minHp);if(!t)return _s;const{hp:e,grip:n,shiftTime:s}=t;return{..._s,hp:e,grip:n,shiftTime:s,torqueCurve:_s.torqueCurve.map(([r,o])=>[r,o*e/_s.hp])}}class gc{constructor(t="beginner",e=mc,n=On.id,s={venue:0,weather:0}){O(this,"mode");O(this,"conditions");O(this,"phase","staged");O(this,"time",-3);O(this,"player");O(this,"rival");O(this,"result",null);O(this,"events",[]);this.mode=t,this.conditions=s;const r=hn(n),o=he.weather[s.weather];this.player=new vo(Dn(e,r),o);const a=s.rival?hn(s.rival):ld(r),c=s.power??1;this.rival=new vo({...Dn({},a),hp:a.hp*c,torqueCurve:a.torqueCurve.map(([l,h])=>[l,h*c])},o)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=nl){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const n=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const o of r){const{state:a}=o,c=a.distance,l=a.speed;if(a.update(t,a.finishTime===null?o.input:{...nl,clutch:1},o.mode,n&&(o.id==="player"||this.time>=.25),this.time,o.id,this.events),a.finishTime===null&&a.distance>=el){const h=cd((el-c)/(a.distance-c),0,1);a.finishTime=this.time-t+t*h,a.trapSpeed=l+(a.speed-l)*h,this.events.push({type:"finish",car:o.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:o,trapSpeed:a,reaction:c,launchRpm:l,launchSlip:h,shiftGrades:u}=this.player,f=this.rival.finishTime,d=f===null||o<=f,g=(c??1/0)<=.28&&l>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(c??1/0)<=.55&&l>=2100&&h<.87?"GOOD":"POOR";let _="発進と変速のタイミングをそろえて、自己ベストを狙おう。";u.length?this.conditions.weather&&h>.68?_=this.player.surface.help:h>=.61&&this.mode!=="beginner"?_="半クラッチとアクセルで空転を抑えると、発進が安定する。":(c??1/0)>.55?_="青信号に合わせて発進しよう。":l<2600?_="カウント中に回転を上げてから発進すると加速しやすい。":u.includes("MISS")?_="クラッチを奥まで踏んでからギアを入れよう。":u.includes("OVERREV")?_="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":u.includes("EARLY")?_="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":u.includes("GOOD")&&(_="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):_="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:d,finishTime:o,sprint:this.player.sprint,trapSpeed:a,reaction:c,launchGrade:g,shiftGrades:[...u],prize:d?18e3:6500,advice:_,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Th=Object.keys(Ie),il="nr400-profile-v1",sl="nr400-story-v1",vc="nr400-active-slot-v1",pa=3,Ah={best:{},car:On.id,builds:{},cash:0,chapter:0,roadChapter:0,collection:[he.starter],venue:0,weather:0,owned:[],tuning:{...mc},mode:"beginner",muted:!1,quality:"auto"};function Rh(i){return i===1?il:`${il}-slot-${i}`}function Ch(i){return i===1?sl:`${sl}-slot-${i}`}function tr(i){try{return localStorage.getItem(i)}catch{return null}}function $r(i,t){try{return localStorage.setItem(i,t),!0}catch{return!1}}function _o(i){const t=i&&typeof i=="object"?i:{},e={...mc};for(const n of Th){const s=t[n];typeof s=="string"&&Ie[n].some(r=>r.id===s)&&(e[n]=s)}return e}function rl(i,t){const e=structuredClone(Ah);t&&(e.car=he.starter);try{const n=JSON.parse(tr(i)??"null");if(!n||!Object.hasOwn(qs,n.mode)||!Array.isArray(n.owned)||!Number.isFinite(n.cash)||!n.best||typeof n.best!="object")return e;const s={...e,...n};s.tuning=_o(n.tuning),Qn.some(o=>o.id===s.car)||(s.car=e.car);const r=n.builds&&typeof n.builds=="object"&&!Array.isArray(n.builds)?n.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([o,a])=>[o,_o(a)])),s.chapter=Number.isFinite(n.chapter)?Math.max(0,Math.floor(n.chapter)):0,s.roadChapter=Number.isFinite(n.roadChapter)?Math.max(0,Math.floor(n.roadChapter)):0,s.collection=Array.isArray(n.collection)?n.collection.filter(o=>typeof o=="string"):[he.starter],s.owned=n.owned.filter(o=>typeof o=="string"),s.best=n.best,s.cash=Math.max(0,n.cash),s}catch{return e}}function hd(i){const t=Rh(i),e=Ch(i);return{free:rl(t,!1),story:rl(e,!0),used:tr(t)!==null||tr(e)!==null}}const kn=Array.from({length:pa},(i,t)=>hd(t+1));let $s=Number(tr(vc)??1);(!Number.isInteger($s)||$s<1||$s>pa)&&($s=1);let Oe=$s,Jt=!1;function er(i){Jt=jt&&i,Gn=void 0}const al=new Map;function Ph(i,t){const e=Lh(rt.car+"-"+i),n=al.get(e)??null;return al.set(e,t),n}let jt=tr("nr400-play")==="story",rt=jt?kn[Oe-1].story:kn[Oe-1].free;const ud=()=>kn[Oe-1].story.chapter,Yi=()=>kn[Oe-1].story.roadChapter;function Lh(i){return Oe===1?i:`${i}-slot-${Oe}`}function ol(i){const t=Number.isInteger(i)&&i>=1&&i<=pa?kn[i-1]:void 0,e=t?.story??Ah;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function dd(i){!Number.isInteger(i)||i<1||i>pa||(Jt=!1,Oe=i,rt=jt?kn[i-1].story:kn[i-1].free,Gn=void 0,$r(vc,String(i)))}const Ui=i=>he.prices[i],pi=i=>!jt||rt.collection.includes(i),Mn=()=>jt?he.stages[rt.chapter]:void 0,Bi=()=>Mn()??{weather:rt.weather,venue:rt.venue};function Es(i=rt.car){const t=Mn()?.group;return!t||t==="any"?!0:t==="starter"?i===he.starter:t==="bought"?i!==he.starter:t==="classic"?ur.some(e=>e.id===i):t==="show"?Ss.some(e=>e.id===i):Math.floor((Qn.find(e=>e.id===i)?.year??0)/10)*10===Number(t)&&!Ss.some(e=>e.id===i)}function _c(i){if(Jt=!1,i===jt)return;const t=rt;jt=i,rt=i?kn[Oe-1].story:kn[Oe-1].free,rt.muted=t.muted,rt.mode=t.mode,rt.quality=t.quality,Gn=void 0,Un()}function fd(i){const t=Ui(i);return!jt||pi(i)||!t||rt.cash<t?!1:(rt.cash-=t,rt.collection.push(i),Mc(i),!0)}let Gn;function Un(){const i=jt?Ch(Oe):Rh(Oe),t=$r(i,JSON.stringify(rt));return t&&(kn[Oe-1].used=!0),$r("nr400-play",jt?"story":"free"),$r(vc,String(Oe)),t}function ma(i=rt.car){return rt.best[Ih(i)]??null}function Ih(i){const t=i===On.id?rt.mode:i+"-"+rt.mode;return Bi().weather?t+"-w"+Bi().weather:t}function sa(i){return i===rt.car?rt.tuning:_o(rt.builds[i])}const pd=[On.id,"anzu","hakurei"];function xc(){const i=kn[Oe-1].free,t=Array.isArray(i.practiceCars)?i.practiceCars:[],e=[...new Set([...t,...pd])].filter(n=>Qn.some(s=>s.id===n)).slice(0,3);if(!e.includes(i.car)){const n=Qn.find(r=>r.id===i.car)?.drive,s=e.findIndex(r=>Qn.find(o=>o.id===r)?.drive===n);e[Math.max(0,s)]=i.car}return e}function md(i,t){if(jt||!Number.isInteger(i)||i<0||i>2||!Qn.some(s=>s.id===t))return;const e=xc(),n=e.indexOf(t);n!==-1&&(e[n]=e[i]),e[i]=t,rt.practiceCars=e,e.includes(rt.car)?Un():Dh(t)}function Mc(i){if(!(!pi(i)||!Qn.some(t=>t.id===i))){if(!jt){const t=xc();t.includes(i)||(t[t.indexOf(rt.car)]=i),rt.practiceCars=t}Dh(i)}}function Dh(i){rt.builds[rt.car]={...rt.tuning},rt.tuning={...sa(i)},rt.car=i,Un()}function gd(i){if(Jt){i.prize=0;const{venue:n,weather:s}=Bi();return{best:Ph(["drag",rt.mode,n,s].join("-"),i.finishTime),saved:!0}}const t=ma();(!t||i.finishTime<t)&&(rt.best[Ih(rt.car)]=i.finishTime),Gn=void 0;const e=Mn();return e&&i.victory&&Es()&&(Gn=e,rt.chapter++,i.prize+=e.bonus),jt||(i.prize=0),rt.cash+=i.prize,{best:t,saved:Un()}}function Uh(i,t){return!jt||t==="stock"||rt.owned.includes(i+"/"+t)}function Ca(i,t){const e=Ie[i].find(n=>n.id===t);if(e){if(jt&&e.price>0&&!Uh(i,t)){if(e.price>rt.cash)return;rt.cash-=e.price,rt.owned.push(i+"/"+t)}rt.tuning[i]=t,Un()}}const V=i=>document.querySelector(i),Ls=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+i+"</svg>",vd=Ls('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),_d=Ls('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),Nh=Ls('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),ra=i=>Ls('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(i?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),xd=Ls('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),Md='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',Fh=Ls('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),cl=Array.from({length:54},(i,t)=>"<i"+(t*9e3/54>=od?' class="red"':"")+"></i>").join(""),yd=Array.from({length:10},(i,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function bd(){V("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${vd}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${_d}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${ra(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${Nh}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${xd}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${Md}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${tl.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${cl}</div><div id="fill" class="segments">${cl}</div><div id="point" style="left:${tl/90}%"></div></div>
          <div class="numbers">${yd}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const mi=i=>i.toFixed(3),ll=new Intl.NumberFormat("en-US"),Re=(i,t)=>{i.textContent!==t&&(i.textContent=t)};class Sd{constructor(){O(this,"time",V("#time"));O(this,"speed",V("#speed b"));O(this,"gear",V("#gear b"));O(this,"rpm",V("#rpm"));O(this,"fill",V("#fill"));O(this,"signal",V("#signal"));O(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));O(this,"status",V("#status"));O(this,"feedback",V("#feedback"));O(this,"shift",V("#left"));O(this,"gas",V("#gas"));O(this,"hud",V("#hud"));O(this,"msg",V("#message"));O(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));O(this,"until",0);O(this,"stage","");O(this,"phase","");O(this,"shiftNow",!1)}reset(t,e){this.until=0,this.stage="",this.phase="",Re(V("#pb b"),e?mi(e):"--.---"),this.hud.dataset.mode=t;const n=t!=="beginner";Re(V("#leftWord"),n?"CLUTCH":"SHIFT UP"),V("#leftCaption").innerHTML=n?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",n?"クラッチと上下スワイプ変速":"シフトアップ"),V("#settings").innerHTML=Nh,V("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Re(this.feedback,t),this.feedback.className=e?"positive":"negative",this.until=performance.now()+740}update(t,e){const n=t.player,s=Math.max(t.result?.finishTime??t.time,0);if(Re(this.time,mi(s)),Re(this.speed,String(Math.round((t.result?.trapSpeed??n.speed)*3.6))),Re(V("#gear em"),"全"+n.spec.gears.length+"速"),Re(this.gear,n.shifting>0?"–":String(n.gear)),Re(this.rpm,ll.format(Math.round(n.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-n.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:d},g)=>{const _=Math.min(400,g===0?n.distance:t.rival.distance);Re(d,Math.floor(_)+" m"),f.style.width=_/4+"%"}),this.phase!==t.phase){this.phase=t.phase,V("#cars").hidden=t.phase!=="staged",V("#modes").hidden=t.phase!=="staged";const f=Mn();Re(V("#story"),Jt?"本番へ戻る ›":jt?(f?"第"+(rt.chapter+1)+"章 "+(Es()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+rt.cash.toLocaleString()+" ›":"ストーリーへ ›"),Re(V("#conditions"),he.venues[t.conditions.venue].name+"  /  "+he.weather[t.conditions.weather].name+" ›"),Re(V("#mountain"),jt?"峠編 ›":"峠・周回 ›"),V("#hud").classList.toggle("practice",!jt),V("#hud").classList.toggle("testing",Jt),V("#mountain").hidden=Jt,Re(V("#cars b"),Jt?"再調整":"車種選択"),V("#cars").setAttribute("aria-label",Jt?"試走を終えて再調整":"車種選択"),Re(V(".rival b"),f?.driver??"RIVAL"),Re(V("#cars span"),n.spec.name),V("#point").style.left=n.spec.optimalRpm/90+"%",Re(V("#shiftPoint b"),ll.format(n.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((d,g)=>d.classList.toggle("red",g*1e3>=n.spec.redline)),document.querySelectorAll(".segments").forEach(d=>Array.from(d.children).forEach((g,_)=>g.classList.toggle("red",_*9e3/54>=n.spec.redline))),t.phase==="countdown"&&(V("#settings").innerHTML=Fh,V("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",o=this.phase==="racing",a=this.phase==="countdown",c=r?"READY":a?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==c&&(this.stage=c,this.signal.hidden=!c,this.signal.className=o?"green":a?"count":"",this.lights.forEach((f,d)=>f.className=o||a&&d<4+Math.floor(t.time)?"on":""),Re(this.status,c));const l=o&&n.gear<n.spec.gears.length&&n.rpm>n.spec.optimalRpm-470&&!n.shifting&&!n.stalled;l!==this.shiftNow&&(this.shiftNow=l,this.hud.classList.toggle("shiftNow",l)),this.hud.classList.toggle("redline",n.rpm>=n.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||n.shifting>0),t.mode!=="beginner"?(Re(V("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Re(V("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Re(V("#gas strong"),"GAS");const h=t.mode!=="beginner",u=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":n.stalled?"エンスト　クラッチ ＋ アクセル":a&&h?"青でクラッチを離す":o&&h&&n.speed<1&&e.clutch>.9?"クラッチを離す":l?"SHIFT UP":o&&n.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&n.speed<1?"アクセルを長押し":"";Re(this.msg,u),this.msg.hidden=!u,this.feedback.hidden=performance.now()>this.until||r||a||t.phase==="finished",V("#rush").style.opacity=String(Math.max(0,(n.speed-27)/90))}}const Yr=-1,xo=-2,Mo=-3,_n=[...Sh].sort((i,t)=>i.year-t.year).concat(Ss,ur,ua),Kr=i=>Ss.some(t=>t.id===i.id)?Yr:ur.some(t=>t.id===i.id)?xo:ua.some(t=>t.id===i.id)?Mo:Math.floor(i.year/10)*10,Ki=[...new Set(_n.map(Kr))];class wd{constructor(t,e,n,s){O(this,"view");O(this,"finish");O(this,"click");O(this,"trial");O(this,"page",document.createElement("section"));O(this,"road",!1);O(this,"swap");O(this,"previewCar",_n[0]);O(this,"index",0);O(this,"confirmBuy",!1);O(this,"activeEra",0);O(this,"lastSeen",new Map);O(this,"angle",.954);O(this,"elevation",2.225);O(this,"lastY",0);O(this,"spinning",!1);O(this,"lastDraw",0);O(this,"pointer",-1);O(this,"last",0);O(this,"dirty",!0);O(this,"canvas");O(this,"opened",!1);this.view=t,this.finish=e,this.click=n,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div>`,V("#game").append(this.page),V("#exitCars").onclick=()=>this.close(!1),V("#chooseCar").onclick=()=>this.close(!0),V("#tryCar").onclick=()=>{!jt||!pi(_n[this.index].id)||(this.close(!0),this.trial())},V("#turnL").onclick=()=>this.rotate(-Math.PI/4),V("#turnR").onclick=()=>this.rotate(Math.PI/4),V("#autoSpin").onclick=()=>this.spin(!this.spinning),V("#resetView").onclick=()=>this.resetView(),V("#turn").querySelectorAll("[data-angle]").forEach(r=>r.onclick=()=>{this.resetView(),this.angle=Number(r.dataset.angle)*Math.PI/180});for(const r of Ki){const o=document.createElement("button");o.textContent=r===Yr?"SHOW":r===xo?"CLASSIC":r===Mo?"FUTURE":r+"s",o.setAttribute("aria-label",r===Yr?"モーターショーのコンセプトカー":r===xo?"クラシックカー":r===Mo?"未来のGTコンセプト":r+"年代"),o.onclick=()=>{this.showEra(r),o.blur()},V("#eras").append(o)}this.canvas=V("#spinZone"),this.canvas.onpointerdown=r=>{this.pointer===-1&&(this.spin(!1),this.lastY=r.clientY,this.pointer=r.pointerId,this.last=r.clientX,this.canvas.setPointerCapture(r.pointerId))},this.canvas.onpointermove=r=>{r.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(r.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=r.clientY,this.rotate((r.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=r.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",r=>{if(this.opened&&["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(r.code)){if(r.stopImmediatePropagation(),r.preventDefault(),r.repeat)return;if(r.code==="KeyQ"&&this.rotate(-Math.PI/4),r.code==="KeyE"&&this.rotate(Math.PI/4),r.code==="KeyT"&&this.spin(!this.spinning),r.code==="Home"&&this.resetView(),r.code==="Escape"&&this.close(!1),(r.code==="Enter"||r.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),r.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),r.code==="ArrowUp"||r.code==="ArrowDown"){const o=Ki.indexOf(this.activeEra)+(r.code==="ArrowDown"?1:-1);this.showEra(Ki[(o+Ki.length)%Ki.length])}(r.code==="ArrowLeft"||r.code==="ArrowRight")&&this.set((this.index+_n.length+(r.code==="ArrowLeft"?-1:1))%_n.length)}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),V("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=V("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,n=!1,s){if(this.swap=s,this.road=n,this.opened=!0,this.page.hidden=!1,V("#hud").hidden=!0,V("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",jt),e)return this.set(Math.max(0,_n.findIndex(r=>r.id===e)));if(t)return this.showEra(Yr);this.set(Math.max(0,_n.findIndex(r=>rt.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??_n.findIndex(e=>Kr(e)===t))}tabs(t){this.activeEra=t,Array.from(V("#eras").children).forEach((n,s)=>n.setAttribute("aria-pressed",String(t===Ki[s])));const e=V("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),_n.forEach((n,s)=>{if(Kr(n)!==t)return;const r=document.createElement("button");r.dataset.id=n.id,jt&&r.classList.toggle("eligible",!this.road&&Es(n.id)),r.style.setProperty("--body-color",n.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(n.id)}"><div><small>${jt?pi(n.id)?"所有済み":"¥"+Ui(n.id).toLocaleString():n.year+" / "+n.drive}</small><strong>${n.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=_n[t],n=Dn(sa(e.id),e),s=ma(e.id);this.previewCar=n;const r=Kr(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),V("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+_n.length;const o=Ui(e.id),a=V("#chooseCar"),c=pi(e.id);V("#tryCar").hidden=!jt||!c,a.disabled=!c&&rt.cash<o,a.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":c?"この車で走る <b>»</b>":a.disabled?"あと ¥"+(o-rt.cash).toLocaleString()+" 必要":"購入して乗る　¥"+o.toLocaleString(),jt?(V("#carCount").textContent="¥"+rt.cash.toLocaleString(),V("#garage header span").textContent="所有 "+rt.collection.length+" 台"):V("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(V("#lineup").children).forEach(l=>l.setAttribute("aria-pressed",String(e.id===l.getAttribute("data-id")))),V("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${r<0?"<small>ゲーム仕様</small>":""}${sa(e.id).tireWidth!=="stock"?"<small>幅 "+n.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${jt&&!this.road&&Mn()?"<em>"+(Es(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(pi(e.id)?"所有済み":"¥"+Ui(e.id).toLocaleString())+"<br>"+Mn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",n.drive,"純正"+e.gears.length+"速 / 装着"+n.gears.length+"速"],["排気量",n.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(n.hp),"HP"],["最大トルク",Eh(n),"Nm"],["車両重量",n.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",da(n).toFixed(2),"kg/HP"],["シフト目安",n.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?mi(s):"--.---","s"]].map(([l,h,u])=>`<div><dt>${l}</dt><dd>${h} <small>${u}</small></dd></div>`).join("")}</dl>`}draw(){if(this.spinning){const t=performance.now(),e=t-this.lastDraw;if(e<30&&!this.dirty)return;this.angle+=Math.min(72,e)*413e-6,this.lastDraw=t}else if(!this.dirty)return;this.view.preview(this.previewCar,this.angle,this.elevation),this.dirty=!1}close(t){const e=_n[this.index];if(t&&!pi(e.id)){if(rt.cash<Ui(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,V("#chooseCar").textContent="¥"+Ui(e.id).toLocaleString()+" で購入を確定";return}if(!fd(e.id))return}else t&&!this.swap&&Mc(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,V("#hud").hidden=!1,V("#shade").hidden=!1;const n=this.swap;this.swap=void 0,n?n.finish(t?e.id:void 0):this.finish()}}const Ed="./previews/shiden.webp",Td="./previews/fuji.webp",Ad="./previews/kiri.webp",Rd="./previews/nagi.webp",Cd="./previews/anzu.webp",Pd="./previews/yoimi.webp",Ld="./previews/hakurei.webp",Id="./previews/kagero.webp",Dd="./previews/homura.webp",Ud="./previews/wakaba.webp",Nd="./previews/ibuki.webp",Fd="./previews/akari.webp",Od="./previews/seto.webp",kd="./previews/enrai.webp",Bd="./previews/momo.webp",zd="./previews/reika.webp",Gd="./previews/sora.webp",Hd="./previews/hayate.webp",Vd="./previews/tsuki.webp",Wd="./previews/guren.webp",Xd="./previews/aerolithe.webp",qd="./previews/firebird.webp",$d="./previews/marzal.webp",Yd="./previews/rx500.webp",Kd="./previews/hpx.webp",jd="./previews/blitzen.webp",Zd="./previews/s76.webp",Jd="./previews/t35.webp",Qd="./previews/ssk.webp",t0="./previews/blower.webp",e0="./previews/lumen.webp",n0="./previews/altair.webp",i0="./previews/astra.webp",s0="./previews/halo.webp",r0="./previews/zenith.webp",Oh={shiden:Ed,fuji:Td,kiri:Ad,nagi:Rd,anzu:Cd,yoimi:Pd,hakurei:Ld,kagero:Id,homura:Dd,wakaba:Ud,ibuki:Nd,akari:Fd,seto:Od,enrai:kd,momo:Bd,reika:zd,sora:Gd,hayate:Hd,tsuki:Vd,guren:Wd,aerolithe:Xd,firebird:qd,marzal:$d,rx500:Yd,hpx:Kd,blitzen:jd,s76:Zd,t35:Jd,ssk:Qd,blower:t0,lumen:e0,altair:n0,astra:i0,halo:s0,zenith:r0};class a0{constructor(t,e,n,s){O(this,"host");O(this,"drive");O(this,"back");O(this,"swap");O(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=n,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){_c(!1);const n=xc();this.setVisible(!0);const s=n.map((r,o)=>{const a=hn(r),c=Dn(sa(r),a);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][o]}">
        <button class="test-car" data-drive="${r}" ${r===rt.car?'aria-current="true"':""} aria-label="${a.name}で試走">
          <span class="test-top"><b>${c.drive}</b><small>${a.year}　/　${c.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${Oh[r]}"></span>
          <strong>${a.name}</strong>
          <span class="test-stats"><span>${Math.round(c.hp)} <small>HP</small></span><span>${c.mass.toLocaleString("en-US")} <small>kg</small></span><span>${da(c).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${o}" aria-label="${a.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${Qn.length}台から入れ替え可能</span><span>セーブ 0${Oe}　/　練習用</span></footer>
      </div>`,V("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,o)=>{r.onclick=()=>{Mc(n[o]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,o)=>{r.onclick=()=>this.swap(o,n[o],()=>this.open(t,o))}),this.choices[e??n.indexOf(rt.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const o0=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],Ys=o0;function c0(i,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(i.limit===null||t.total<=i.limit)&&(i.maxHits===null||t.hits<=i.maxHits)}const l0='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',h0='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',hl=i=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i+"</svg>",u0=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span></div>
    <button class="episode" id="storyDrag">${hl(l0)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${hl(h0)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class d0{constructor(t,e){O(this,"page",document.createElement("section"));O(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=u0,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new a0(this.page,t,()=>this.open(),(n,s,r)=>{e(n,s,()=>{this.open(),r()})}),V("#storyDrag").onclick=()=>t("drag"),V("#storyRoad").onclick=()=>t("road"),V("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),V("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),V("#slotList").onclick=n=>{const s=n.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",n=>{if(!(!this.active||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),!n.repeat)){if(this.picker.active)return this.picker.key(n);["Digit1","Digit2","Digit3"].includes(n.code)&&this.select(Number(n.code.slice(-1))),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(n.preventDefault(),this.select(1+(Oe-1+(n.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){dd(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=ol(Oe),e=(n,s)=>n>=s.length?"全章クリア　/　クリア後の世界":(n?"続きから　":"")+"第"+(n+1)+"章　"+s[n].title;V("#dragHeadline").textContent=e(t.chapter,he.stages),V("#roadHeadline").textContent=e(t.roadChapter,Ys),V("#slotList").innerHTML=[1,2,3].map(n=>{const s=ol(n),r=hn(s.car);return`<button data-slot="${n}" aria-pressed="${n===Oe}"><strong>0${n}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),V("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,V("#game").hidden=!1}}const f0="Feature",p0={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},m0={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},kh={type:f0,properties:p0,geometry:m0},ln=2240,Pa=Math.PI*2,ul=63710088e-1*Math.PI/180,dl=kh.geometry.coordinates;function g0(i,t){return Math.hypot(t.x-i.x,t.z-i.z)}function fl(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+g0(i[e-1],i[e]));return t}function pl(i,t,e){let n=0,s=t.length-1;for(;s-n>1;){const c=n+s>>1;t[c]<=e?n=c:s=c}const r=i[n],o=i[s],a=(e-t[n])/(t[s]-t[n]);return{x:r.x+(o.x-r.x)*a,z:r.z+(o.z-r.z)*a}}function v0(){const[i,t]=dl[0],e=ul*Math.cos(t*Math.PI/180),n=dl.map(([S,x])=>({x:(S-i)*e,z:(t-x)*ul})),s=fl(n),r=s.at(-1);let o=0,a=0;for(let S=1;S<n.length;S++){const x=s[S]-s[S-1];x>a&&(a=x,o=(s[S]+s[S-1])/2)}const c=Array.from({length:ln},(S,x)=>pl(n,s,(o+x*r/ln)%r)),l=24,h=Array.from({length:l*2+1},(S,x)=>Math.exp(-.5*((x-l)/8)**2)),u=h.reduce((S,x)=>S+x,0),f=c.map((S,x)=>{let v=0,y=0;for(let R=0;R<h.length;R++){const P=c[(x+R-l+ln)%ln];v+=P.x*h[R],y+=P.z*h[R]}return{x:v/u,z:y/u}});f.push(f[0]);const d=fl(f),g=d.at(-1),_=ln/g,m=Array.from({length:ln},(S,x)=>pl(f,d,x/_)),p=m.map((S,x)=>{const v=m[(x+ln-1)%ln],y=m[(x+1)%ln];return Math.atan2(y.x-v.x,v.z-y.z)}),b=p[0],E=p.map((S,x)=>{if(x===0)return 0;const v=S-p[x-1];return Math.atan2(Math.sin(v),Math.cos(v))});for(let S=1;S<E.length;S++)E[S]+=E[S-1];const M=m[0],L=Math.cos(b),w=Math.sin(b),T=m.map(({x:S,z:x},v)=>{const y=v===0?E[ln-1]-Pa:E[v-1],R=v===ln-1?Pa:E[v+1],P=_*(S-M.x),A=_*(x-M.z);return{x:P*L+A*w,z:-P*w+A*L,y:0,heading:E[v],grade:0,k:(R-y)/2}});return T.push({...T[0],heading:Pa}),T}const yc=v0();function _0(){const i=[];let t=0,e=0,n=0;for(let s=0;s<=ln;s++){const r=yc[s].k,o=Math.abs(r)>=.0014,a=o&&Math.sign(r)===Math.sign(e);e&&(s-n>12||o&&!a)&&(n-t>=8&&Math.abs(e)>=.0022&&i.push({start:t,end:n+1,k:e}),e=0),o&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),n=s)}return i}const x0=_0(),xi=1500,bc=1200,La=3.9,xn=(i,t,e)=>Math.min(e,Math.max(t,i)),M0=i=>i*i*(3-2*i),y0=3,Bh=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],ml=[[104,126,100],[268,82,-44],[396,164,124]],zh=[...ml,...ml.map(([i,t,e])=>[i+bc/2,t,e])];function gl(i,t=!1){for(const[e,n,s]of t?zh:Bh){const r=Math.min(i-e,e+n-i);if(r<=0)continue;const o=Math.min(23,t?Math.round(n*.2):n*.2);return s*Math.PI/180/(n-o)*M0(Math.min(r/o,1))}return 0}function vl(i){return .071+.024*Math.sin(i/121)+.016*Math.cos(i/52)+.007*Math.sin(i/26)}function Gh(i=!1){const t=[];let e=0,n=0,s=0,r=0;for(let o=0;o<=(i?bc:xi);o++){const a=gl(o,i),c=i?0:vl(o);t.push({x:e,y:n,z:s,k:a,grade:c,heading:r});const l=i?0:vl(o+.5),h=1/Math.hypot(1,l),u=gl(o+.5,i)*h;e+=h*Math.sin(r+u/2),n+=h*l,s-=h*Math.cos(r+u/2),r+=u}return t}const Sc=Gh(),b0=Gh(!0);function ga(i){return i==="east"?yc:i==="bay"?b0:Sc}const S0=Sc[xi].y;function ki(i,t){const e=ga(t),n=e.length-1,s=t!=="down",o=e!==Sc?Math.floor(i/n):0,a=s?i-o*n:n-i,c=xn(Math.floor(a),0,n-1),l=a-c,h=e[c],u=e[c+1],f=s?1:-1;return{x:h.x+(u.x-h.x)*l,y:h.y+(u.y-h.y)*l,z:h.z+(u.z-h.z)*l,heading:h.heading+(u.heading-h.heading)*l+(s?0:Math.PI)+o*Math.PI*2,grade:f*(h.grade+(u.grade-h.grade)*l),k:f*(h.k+(u.k-h.k)*l)}}function w0(i,t=0){const{chassis:e,mass:n}=i,s=fa(i),r=n*e.yawRadius**2,o=xn(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),a=i.grip*ws(i,Oi[t])*e.cornerGrip*(1265/n)**.275*Oi[t].grip,c=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:o,mu:a,grip:9.81*a*c,braking:Math.min(9.81*a,e.brakeForce/n)}}class E0{constructor(t,e,n=0,s=!0){O(this,"spec");O(this,"direction");O(this,"weather");O(this,"assisted");O(this,"loop");O(this,"lapLength");O(this,"length");O(this,"car");O(this,"setup");O(this,"phase","ready");O(this,"time",0);O(this,"progress",0);O(this,"offset",0);O(this,"headingError",0);O(this,"yaw",0);O(this,"lateral",0);O(this,"wheelAngle",0);O(this,"steering",0);O(this,"contact",0);O(this,"hits",0);O(this,"peakG",0);O(this,"vmax",0);O(this,"slide",0);O(this,"gas",0);O(this,"brake",0);O(this,"lock",0);O(this,"climbThrottle",1);O(this,"impacted",!1);O(this,"eastSpeedPlan");O(this,"events",[]);O(this,"splits",[]);O(this,"turns");this.spec=t,this.direction=e,this.weather=n,this.assisted=s,this.car=new vo(t,Oi[n]),this.setup=w0(t,n),this.loop=e==="bay"||e==="east",this.lapLength=e==="east"?ln:e==="bay"?bc:xi,this.length=this.lapLength*(this.loop?2:1);const o=(e==="east"?x0:(e==="bay"?zh:Bh).map(([a,c])=>{const l=e==="down"?xi-a-c:a;return{start:l,end:l+c,k:ki(l+c/2,e).k}})).map(a=>({...a,speed:Math.sqrt(this.setup.grip*(.53+.15*Oi[n].grip)/Math.abs(a.k))})).sort((a,c)=>a.start-c.start);this.turns=this.loop?o.concat(o.map(a=>({...a,start:a.start+this.lapLength,end:a.end+this.lapLength}))):o,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Oi[n].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),n=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let o=this.length;o>=0;o--){const a=Math.abs(yc[o%this.lapLength].k);r=Math.min(r+2*s,n/Math.max(a,1e-6)),e[o]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="up"?this.progress:xi-this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return ki(this.progress,this.direction)}get total(){return this.time+this.hits*y0}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const a=Math.floor(this.progress),c=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),l=Math.min(this.eastSpeedPlan[a],this.eastSpeedPlan[c]),h=this.car.speed>l*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(l,80):t.speed)*3.6),dist:Math.round(e)}}const n=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*n),r=this.brake>.08,o=t.speed*(r?.96:1.025);return{brake:this.car.speed>o&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const n=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=xn(e.brake,0,1),this.gas=xn(e.gas,0,1)*(1-this.brake),this.steering+=(xn(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,o=n.speed,a=this.phase==="running",c=a?this.shift():0;c&&(this.lock=this.spec.shiftTime+.19);const l=this.assisted&&a&&r.grade>.06&&n.speed<11;this.climbThrottle=l?xn(this.climbThrottle+(.15-n.slip)*t*2.8,.16,1):1;const h=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),u=this.assisted&&Math.abs(r.k)>.001?h:1;if(n.update(t,{throttle:Math.min(this.gas,this.climbThrottle),clutch:0,shift:c},"beginner",a,this.time,"player",this.events,{grade:a?r.grade:0,brake:this.brake*u,lateral:this.lateral}),!a)return;const f=(o+n.speed)*.5,d=this.setup,g=this.spec.chassis.wheelbase,_=d.grip/Math.hypot(1,r.grade),m=fa(this.spec),p=xn((n.accel+9.81*r.grade)/_,-1,1),b=p**2*(p<0?.9:.93-.39*m.rearTorque),E=_*Math.sqrt(Math.max(.085,1-b))*(1-n.slip*.21),M=ki(this.progress+Math.min(12,f*.24),this.direction),L=Math.min(.42,1.48*g*_/Math.max(145,f**2)),w=M.k/(1-M.k*this.offset),T=Math.max(7.4,f*.64),x=2.08*(this.steering*3.33-this.offset)/T**2-2.05*this.headingError/T,v=this.assisted?w+x:Math.tan(L*this.steering)/g;this.wheelAngle=xn(Math.atan(g*v),-.49,.49);const y=f*Math.tan(this.wheelAngle)/g,R=E/Math.max(f,.7),P=d.response*(1+f/99)*(1+Math.max(0,p)*(.24-.2*m.rearTorque));this.yaw+=(xn(y,-R,R)-this.yaw)*(1-Math.exp(-t/P)),this.yaw=xn(this.yaw,-R,R),this.lateral=f*this.yaw,this.slide=xn((Math.abs(y)-R)*f/_,0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,n.speed);const A=f*Math.cos(this.headingError)/(1-r.k*this.offset),D=A/Math.hypot(1,r.grade);if(this.headingError=xn(this.headingError+(this.yaw-r.k*D)*t,-.68,.68),this.offset+=f*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t),Math.abs(this.offset)>La){const G=Math.sign(this.offset);this.impacted||(n.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),n.speed*=Math.exp(-1.15*t),this.offset=G*La,this.headingError=-G*.082,this.yaw=r.k*n.speed}else Math.abs(this.offset)<La-.46&&(this.impacted=!1);this.progress+=A*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(A,.001),this.progress=this.length,this.phase="finished");const N=(this.splits.length+1)*(this.loop?this.lapLength:500);this.progress>=N&&this.splits.push(this.time-(this.progress-N)/Math.max(A,.001))}}const Os=i=>{const t=Math.round(Math.max(0,i)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},Hh=i=>[Math.round((i.x*.7-i.z*.714)*.1),Math.round((i.z*.7+i.x*.714)*.1)],Ia={up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function T0(i){const e=ga(i).filter((o,a)=>a%5===0).map(Hh),n=e.map(o=>o[0]),s=e.map(o=>o[1]);return`<svg id="passMap" viewBox="${[Math.min(...n)-6,Math.min(...s)-6,Math.max(...n)-Math.min(...n)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const A0=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pSound"></button><button id="pPause" aria-label="一時停止">${Fh}</button><button id="pLeave">タイトル</button></div>
  </header>
  <div id="pLine"><i></i></div>
  <div id="pStart">
    <button id="pChapter" hidden></button><div class="p-course"><button id="pHill">峠</button><button id="pBay">湾岸</button><button id="pEast">鈴鹿東</button></div><div class="p-config">
      <button id="pDirection"></button>
      <button id="pWeather"></button>
      <button id="pAssist"></button>
    </div>
    <div class="p-name"><small id="pMode"></small><button id="pCars" aria-label="車種選択"></button><button id="pTune">チューニング ›</button><div id="pStats"></div><div id="pBest"></div></div>
    <div id="pIntro"><button id="pGo">スタート　<span>▶</span></button><div id="pHelp"></div></div>
  </div>
  <div id="pLive" hidden>
    <div id="pNavi"><b></b><span></span></div>
    <div id="pDist"></div><div id="pForce"></div><div id="pAlert"></div>
    <div id="pDial"><div id="pRev"><i></i></div><div><b id="pGear"></b><strong id="pSpeed"></strong><small>km/h</small></div></div>
  </div>
  <div id="pTrack"><div id="pMap"></div><small id="pAlt"></small></div>
  <div id="pCredit" hidden><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · <a id="pData" download="suzuka-east.json">ODbL ↧</a></div>
  <div class="p-pads"><button id="pLeft" aria-label="左へ"><i></i><small>A / ←</small></button><button id="pRight" aria-label="右へ"><i></i><small>D / →</small></button></div>
  <div class="p-pedals"><button id="pBrake">ブレーキ<small>S / ↓</small></button><button id="pGas">アクセル<small>SPACE / ↑</small></button></div>
  <div id="pBrief" role="dialog" aria-modal="true" aria-labelledby="pText" hidden><section>
    <div id="pText"></div>
    <div class="p-chapter-buttons"><button id="pHome">タイトル</button><button id="pContinue">走行準備へ　›</button></div>
  </section></div>
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class R0{constructor(t,e,n){O(this,"view");O(this,"audio");O(this,"actions");O(this,"active",!1);O(this,"paused",!1);O(this,"page",document.createElement("section"));O(this,"run");O(this,"direction","up");O(this,"weather",0);O(this,"assist",!0);O(this,"budget",0);O(this,"acc",0);O(this,"keys",new Set);O(this,"touches",new Map);O(this,"padState",0);O(this,"padPresent",!1);O(this,"stageIndex",-1);O(this,"best",0);O(this,"dots");this.view=t,this.audio=e,this.actions=n,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=A0,V("#game").append(this.page),V("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(kh));const s=(r,o)=>{V("#p"+r).onclick=()=>{this.audio.unlock(),o()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),n.cars()});for(const[r,o]of[["Hill","up"],["Bay","bay"],["East","east"]])s(r,()=>{this.direction=o,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Jt?this.official():this.brief()),s("Home",()=>this.exit()),s("Continue",()=>{V("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Jt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right"]){const o=V("#p"+r);o.onpointerdown=a=>{a.button!==0||this.paused||(a.preventDefault(),o.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,r),r==="Gas"&&this.start())},o.onpointermove=a=>{if(!this.touches.has(a.pointerId))return;const c=o.parentElement.getBoundingClientRect(),l=(a.clientX-c.left)/c.width,h=r==="Left"||r==="Right";this.touches.set(a.pointerId,h?l<.45?"Left":l>.55?"Right":"":l<.46?"Brake":"Gas")},o.onpointercancel=o.onpointerup=o.onlostpointercapture=a=>{this.touches.delete(a.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const o=r.code;if(!V("#pBrief").hidden){o==="Tab"&&(r.preventDefault(),V(r.target===V("#pContinue")?"#pHome":"#pContinue").focus({preventScroll:!0})),o==="Escape"&&this.exit(),o==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),V("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(o)&&!(o==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(o==="KeyR")return this.retry();if(o==="KeyM")return this.sound();if(o==="KeyP"||o==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Jt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){o==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(o),["Space","KeyW","ArrowUp","Enter"].includes(o)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get stage(){return jt?Ys[this.stageIndex]:void 0}bestKey(){return Lh(["nr-pass-v1",jt?"story":"free",rt.car,this.direction,this.weather,+this.assist].join("-"))}sound(){this.actions.sound(),V("#pSound").innerHTML=ra(rt.muted),V("#pSound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ")}clear(){this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.stageIndex=jt?Yi():-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(jt?0:Bi().weather),this.active=!0,this.reset(),jt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,er(!1),this.actions.tune()}official(){er(!1),this.reset()}setup(){if(Jt)return this.tune();if(jt&&Yi()>this.stageIndex){this.open("up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,n=Ys.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");V("#pText").innerHTML=`<small>峠・サーキット編　/　${t?"CHAPTER 0"+(e+1)+" / 0"+Ys.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??"記録帳の最後のページ"}</h2>
      <div class="chapter-line">${n}</div>
      <b>${t?Ia[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":" 2周")+"　/　"+he.weather[t.weather].name+"　/　"+t.driver:"全8章クリア"}</b>
      <p>${t?.script??"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。"}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${hn(rt.car).name}　/　所有 ${rt.collection.length} 台　　所持金 ¥${rt.cash.toLocaleString("ja-JP")}</div>`,V("#pBrief").hidden=!1,V("#pContinue").focus({preventScroll:!0})}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),V("#pBrief").hidden=!0,V("#pChapter").hidden=!t,V("#pLeave").textContent=V("#pExit").textContent=Jt?"本番に戻る":"タイトル",V("#pAgain").textContent=Jt?"再試走":"リトライ",V("#pCars").disabled=Jt,V("#pTune").textContent=Jt?"再調整 ›":"チューニング ›",V(".p-course").hidden=!!t,V("#pWeather").hidden=!!t,t&&(V("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Jt&&t&&(V("#pChapter").textContent="試走中　／　賞金・記録なし"),V("#pSetup").textContent=Jt?"チューニング":t?"走行準備へ":"コース設定",V("#pAgain").hidden=!1,V("#hud").hidden=V("#shade").hidden=V("#rush").hidden=!0,V("#pLive").hidden=V("#pDialog").hidden=V("#pPause").hidden=!0,V("#pLeave").hidden=V("#pStart").hidden=!1,this.acc=0,this.budget=1;const e=this.run=new E0(Dn(rt.tuning,hn(rt.car)),this.direction,this.weather,this.assist);V("#pMap").innerHTML=T0(this.direction),this.dots=this.page.querySelector("#carDot"),V("#pTitle").textContent=(Jt?"試走　":"")+Ia[this.direction],V("#pMode").textContent=(Jt?"試走　":jt?"":"練習　")+(e.loop?"CIRCUIT　 /　"+(e.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[r,o]of[["Hill",!e.loop],["Bay",this.direction==="bay"],["East",this.direction==="east"]])V("#p"+r).setAttribute("aria-pressed",String(o));V("#pCredit").hidden=this.direction!=="east",V("#pDirection").hidden=e.loop||!!t;const n=e.spec,s=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}V("#pSound").innerHTML=ra(rt.muted),V("#pSound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ"),V("#pCars").textContent=n.name+(Jt?"":"　›"),V("#pStats").innerHTML=n.drive+"　"+n.gears.length+"速　"+n.mass+" kg<br>"+da(n).toFixed(2)+" kg/HP　回頭 "+Math.round(e.setup.response*1e3)+" ms<br>タイヤ "+n.tireGeometry.widthMm+" mm　溝 "+n.tireGeometry.treadMm+" mm",V("#pBest").textContent="BEST　"+(this.best?Os(this.best):"—"),V("#pRoute").textContent=(e.loop?"CIRCUIT":s?"HILL CLIMB":"DOWNHILL")+"   /   "+he.weather[this.weather].name,V("#pDirection").textContent=(s?"↗ 上り　+":"↘ 下り　−")+Math.round(S0)+" m",V("#pWeather").textContent="天候　"+he.weather[this.weather].name+" ›",V("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",e.loop),V("#pClock").textContent=Os(0),this.pin(this.page.querySelector("#destination"),s?e.lapLength:0),this.update()}help(){V("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),V("#hud").hidden=V("#shade").hidden=V("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!V("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),V("#pStart").hidden=V("#pLeave").hidden=!0,this.page.classList.add("live"),V("#pLive").hidden=V("#pPause").hidden=!1)}retry(){if(this.stage&&Yi()>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){this.clear(),!(this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")&&(this.paused=!0,this.audio.pause(!0),V("#pDialog").hidden=V("#pResume").hidden=!1,V("#pSummary").innerHTML="<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2>")}resume(){this.audio.pause(!1),this.paused=!1,V("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,n=this.stage,s=!!n&&c0(n,t),r=!Jt&&s&&this.stageIndex===Yi();r&&rt.roadChapter++;const o=jt&&!Jt?he.rewards[this.direction]+(t.hits===0?he.rewards.clean:0)+(r?n.bonus:0):0;n&&Yi()>this.stageIndex&&(V("#pAgain").hidden=!0,V("#pSetup").textContent=Yi()<Ys.length?"次の章へ　›":"エンディング"),rt.cash+=o;const a=Jt?Ph(this.bestKey(),t.total):null;let c=Jt||Un();if(e&&!Jt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{c=!1}V("#pDialog").hidden=!1,V("#pResume").hidden=!0,V("#pSummary").innerHTML=`<small>${Jt?"TEST RUN":e?"NEW BEST":"FINISH"}　/　${Ia[this.direction]}　${t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　${he.weather[t.weather].name}</small>
      <h2>${Os(t.total)}</h2>
      <p>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</p>
      <div>走行 ${Os(t.time)}　＋　接触 ${t.hits} 回（${3*t.hits} 秒）</div>
      ${n?'<div class="road-goal">'+(s?Jt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+n.goal+"</div>":""}
      <div class="p-prize">${Jt?"試走結果　／　賞金・章・本番記録に影響なし":jt?"獲得賞金　＋¥"+o.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ"}</div>
      <div>最高 ${Math.round(t.vmax*3.6)} km/h　最大横G ${t.peakG.toFixed(2)}</div>
      <p>${t.loop?"ラップ":"500 m 区間"}　${t.splits.map((l,h)=>(l-(t.splits[h-1]||0)).toFixed(2)).join("　/　")} 秒</p>
      <p>${Jt?a?"前回の試走比　"+(t.total>=a?"+":"")+(t.total-a).toFixed(3)+" 秒":"初回試走":c?this.best?"前のベスト比　"+(t.total>=this.best?"+":"")+(t.total-this.best).toFixed(3)+" 秒":"初記録":"この環境では記録を保存できません"}</p>
      <p>${t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう"}</p>`}pin(t,e){const[n,s]=Hh(ga(this.direction)[Math.round(e)]);t.setAttribute("cx",String(n)),t.setAttribute("cy",String(s))}update(){const t=this.run,e=t.at,n=t.car,s=(c,l)=>{const h=V("#p"+c);h.textContent!==l&&(h.textContent=l)};if(this.pin(this.dots,t.position),V("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;const r=t.bend,o=t.advice,a=o.brake;V("#pNavi").classList.toggle("braking",a),s("Navi b",r?r.k>0?"↱":"↰":"⚑"),s("Navi span",r?(a?"ブレーキ":o.dist?o.dist+" m":"旋回中")+"　"+o.limit+" km/h":"FINISH"),s("Clock",Os(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),s("Gear","AT "+n.gear),s("Speed",String(Math.round(n.speed*3.6))),V("#pRev i").style.width=Math.min(100,100*n.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":t.slide>.35?"SLIDE":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(h=>!!h&&h.connected&&h.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=h=>t?.buttons[h]?.value||0,n=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=n&~this.padState;this.padState=n,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(h,...u)=>u.some(f=>this.keys.has(f))||Array.from(this.touches.values()).includes(h),o=t?.axes[0]||0,a=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(o)*Math.max(0,(Math.abs(o)-.12)/.88),c=r("Gas","Space","ArrowUp","KeyW")?1:e(7),l=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[h,u]of[["Left",a<0],["Right",a>0],["Gas",c>.03],["Brake",l>.03]])V("#p"+h).classList.toggle("held",u);return{gas:c,brake:l,steer:a}}frame(t){const e=V("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},n=this.run,s=!this.paused&&(n.phase==="running"||n.phase==="countdown");if(s){this.acc+=t;const c=Math.ceil(-n.time);for(;this.acc>=1/120;)n.step(1/120,e),this.acc-=1/120;c>0&&Math.ceil(-n.time)<c&&this.audio.beep(n.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||n.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&n.progress===n.length))return;const o=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(n,o,s),!s)return;if(this.update(),n.progress===n.length)return this.finish();const a=n.car;this.audio.update({rpm:a.rpm,speed:a.speed,throttle:n.gas,slip:a.slip,boost:a.boost,shifting:a.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{lateral:n.lateral,brake:n.brake,slide:n.slide,weather:n.weather}})}}const wc="180",C0=0,_l=1,P0=2,Vh=1,L0=2,Zn=3,bi=0,tn=1,yn=2,Mi=0,Ms=1,aa=2,xl=3,Ml=4,I0=5,Ni=100,D0=101,U0=102,N0=103,F0=104,O0=200,k0=201,B0=202,z0=203,yo=204,bo=205,G0=206,H0=207,V0=208,W0=209,X0=210,q0=211,$0=212,Y0=213,K0=214,So=0,wo=1,Eo=2,Ts=3,To=4,Ao=5,Ro=6,Co=7,Wh=0,j0=1,Z0=2,yi=0,J0=1,Q0=2,tf=3,ef=4,nf=5,sf=6,rf=7,Xh=300,As=301,Rs=302,Po=303,Lo=304,va=306,ni=1e3,vi=1001,Io=1002,un=1003,af=1004,vr=1005,In=1006,Da=1007,_i=1008,ii=1009,qh=1010,$h=1011,nr=1012,Ec=1013,zi=1014,Jn=1015,dr=1016,Tc=1017,Ac=1018,ir=1020,Yh=35902,Kh=35899,jh=1021,Zh=1022,Sn=1023,sr=1026,rr=1027,Jh=1028,Rc=1029,Qh=1030,Cc=1031,Pc=1033,jr=33776,Zr=33777,Jr=33778,Qr=33779,Do=35840,Uo=35841,No=35842,Fo=35843,Oo=36196,ko=37492,Bo=37496,zo=37808,Go=37809,Ho=37810,Vo=37811,Wo=37812,Xo=37813,qo=37814,$o=37815,Yo=37816,Ko=37817,jo=37818,Zo=37819,Jo=37820,Qo=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,rc=36285,ac=36286,of=3200,cf=3201,lf=0,hf=1,gi="",We="srgb",Cs="srgb-linear",oa="linear",me="srgb",ji=7680,yl=519,uf=512,df=513,ff=514,tu=515,pf=516,mf=517,gf=518,vf=519,oc=35044,bl="300 es",Vn=2e3,ca=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sl=1234567;const js=Math.PI/180,ar=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Lc(i,t){return(i%t+t)%t}function _f(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xf(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Mf(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function yf(i,t=1){return t-Math.abs(Lc(i,t*2)-t)}function bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ef(i,t){return i+Math.random()*(t-i)}function Tf(i){return i*(.5-Math.random())}function Af(i){i!==void 0&&(Sl=i);let t=Sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rf(i){return i*js}function Cf(i){return i*ar}function Pf(i){return(i&i-1)===0&&i!==0}function Lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function If(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Df(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Uf={DEG2RAD:js,RAD2DEG:ar,generateUUID:ti,clamp:ie,euclideanModulo:Lc,mapLinear:_f,inverseLerp:xf,lerp:Zs,damp:Mf,pingpong:yf,smoothstep:bf,smootherstep:Sf,randInt:wf,randFloat:Ef,randFloatSpread:Tf,seededRandom:Af,degToRad:Rf,radToDeg:Cf,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:If,setQuaternionFromProperEuler:Df,normalize:fe,denormalize:Ln};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*_,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const L=Math.sqrt(E),w=Math.atan2(L,p*b);m=Math.sin(m*w)/L,a=Math.sin(a*w)/L}const M=a*b;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+_*M,m===1-a){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new B,wl=new fr;class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],E=s[4],M=s[7],L=s[2],w=s[5],T=s[8];return r[0]=o*_+a*b+c*L,r[3]=o*m+a*E+c*w,r[6]=o*p+a*M+c*T,r[1]=l*_+h*b+u*L,r[4]=l*m+h*E+u*w,r[7]=l*p+h*M+u*T,r[2]=f*_+d*b+g*L,r[5]=f*m+d*E+g*w,r[8]=f*p+d*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new ee;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){const i=or("canvas");return i.style.display="block",i}const El={};function cr(i){i in El||(El[i]=!0,console.warn(i))}function Ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Tl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}const ue=Of();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zi;class kf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=or("canvas")),Zi.width=t.width,Zi.height=t.height;const s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bf=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fa(s[o].image)):r.push(Fa(s[o]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zf=0;const Oa=new B;class Be extends Is{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=vi,s=vi,r=In,o=_i,a=Sn,c=ii,l=Be.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ti(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Xh;Be.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,M=(d+1)/2,L=(p+1)/2,w=(h+f)/4,T=(u+_)/4,S=(g+m)/4;return E>M&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=T/n):M>L?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends Is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ic(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends Gf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nu extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hf extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pr{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),xr.subVectors(this.max,ks),Ji.subVectors(t.a,ks),Qi.subVectors(t.b,ks),ts.subVectors(t.c,ks),ai.subVectors(Qi,Ji),oi.subVectors(ts,Qi),Ei.subVectors(Ji,ts);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ei.z,Ei.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ei.z,0,-Ei.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ei.y,Ei.x,0];return!ka(e,Ji,Qi,ts,xr)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,Ji,Qi,ts,xr))?!1:(Mr.crossVectors(ai,oi),e=[Mr.x,Mr.y,Mr.z],ka(e,Ji,Qi,ts,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,_r=new pr,Ji=new B,Qi=new B,ts=new B,ai=new B,oi=new B,Ei=new B,ks=new B,xr=new B,Mr=new B,Ti=new B;function ka(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Vf=new pr,Bs=new B,Ba=new B;class _a{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Ba)),this.expandByPoint(Bs.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const $n=new B,za=new B,yr=new B,ci=new B,Ga=new B,br=new B,Ha=new B;class iu{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(za);const r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=ci.dot(this.direction),c=-ci.dot(yr),l=ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(za).addScaledVector(yr,f),d}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){Ga.subVectors(e,t),br.subVectors(n,t),Ha.crossVectors(Ga,br);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const c=a*this.direction.dot(br.crossVectors(ci,br));if(c<0)return null;const l=a*this.direction.dot(Ga.cross(ci));if(l<0||c+l>o)return null;const h=-a*ci.dot(Ha);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),li.crossVectors(n,on),li.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),li.crossVectors(n,on)),li.normalize(),Sr.crossVectors(on,li),s[0]=li.x,s[4]=Sr.x,s[8]=on.x,s[1]=li.y,s[5]=Sr.y,s[9]=on.y,s[2]=li.z,s[6]=Sr.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],E=n[7],M=n[11],L=n[15],w=s[0],T=s[4],S=s[8],x=s[12],v=s[1],y=s[5],R=s[9],P=s[13],A=s[2],D=s[6],N=s[10],G=s[14],k=s[3],j=s[7],it=s[11],ot=s[15];return r[0]=o*w+a*v+c*A+l*k,r[4]=o*T+a*y+c*D+l*j,r[8]=o*S+a*R+c*N+l*it,r[12]=o*x+a*P+c*G+l*ot,r[1]=h*w+u*v+f*A+d*k,r[5]=h*T+u*y+f*D+d*j,r[9]=h*S+u*R+f*N+d*it,r[13]=h*x+u*P+f*G+d*ot,r[2]=g*w+_*v+m*A+p*k,r[6]=g*T+_*y+m*D+p*j,r[10]=g*S+_*R+m*N+p*it,r[14]=g*x+_*P+m*G+p*ot,r[3]=b*w+E*v+M*A+L*k,r[7]=b*T+E*y+M*D+L*j,r[11]=b*S+E*R+M*N+L*it,r[15]=b*x+E*P+M*G+L*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,E=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,L=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,w=e*b+n*E+s*M+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=b*T,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*T,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=E*T,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*T,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*T,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=L*T,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=c*l,E=c*h,M=c*u,L=n.x,w=n.y,T=n.z;return s[0]=(1-(_+p))*L,s[1]=(d+M)*L,s[2]=(g-E)*L,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+E)*T,s[9]=(m-b)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);const l=1/r,h=1/o,u=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ca)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Vn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ca)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new B,Rn=new be,Wf=new B(0,0,0),Xf=new B(1,1,1),li=new B,Sr=new B,on=new B,Rl=new be,Cl=new fr;class si{constructor(t=0,e=0,n=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qf=0;const Pl=new B,ns=new fr,Yn=new be,wr=new B,zs=new B,$f=new B,Yf=new fr,Ll=new B(1,0,0),Il=new B(0,1,0),Dl=new B(0,0,1),Ul={type:"added"},Kf={type:"removed"},is={type:"childadded",child:null},Va={type:"childremoved",child:null};class je extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new B,e=new si,n=new fr,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ee}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(zs,wr,this.up):Yn.lookAt(wr,zs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Yn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new B(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new B,Kn=new B,Wa=new B,jn=new B,ss=new B,rs=new B,Nl=new B,Xa=new B,qa=new B,$a=new B,Ya=new Ae,Ka=new Ae,ja=new Ae;class bn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),Kn.subVectors(n,e),Wa.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(Kn),c=Cn.dot(Wa),l=Kn.dot(Kn),h=Kn.dot(Wa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ya.setScalar(0),Ka.setScalar(0),ja.setScalar(0),Ya.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(Ka,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Kn.subVectors(t,e),Cn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ss.subVectors(s,n),rs.subVectors(r,n),Xa.subVectors(t,n);const c=ss.dot(Xa),l=rs.dot(Xa);if(c<=0&&l<=0)return e.copy(n);qa.subVectors(t,s);const h=ss.dot(qa),u=rs.dot(qa);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ss,o);$a.subVectors(t,r);const d=ss.dot($a),g=rs.dot($a);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(rs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Nl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Nl,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Lc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ue.workingToColorSpace(Ve.copy(this),t),Math.round(ie(Ve.r*255,0,255))*65536+Math.round(ie(Ve.g*255,0,255))*256+Math.round(ie(Ve.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=We){ue.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Er);const n=Zs(hi.h,Er.h,e),s=Zs(hi.s,Er.s,e),r=Zs(hi.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new ae;ae.NAMES=ru;let jf=0;class Ds extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Ms,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=bo,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xa extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new B,Tr=new Rt;let Zf=0;class dn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}}class au extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ou extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Jf=0;const gn=new be,Ja=new je,as=new B,cn=new pr,Gs=new pr,Fe=new B;class Le extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?ou:au)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(cn.min,Gs.min),cn.expandByPoint(Fe),Fe.addVectors(cn.max,Gs.max),cn.expandByPoint(Fe)):(cn.expandByPoint(Gs.min),cn.expandByPoint(Gs.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(t,l),Fe.add(as)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new B,c[S]=new B;const l=new B,h=new B,u=new B,f=new Rt,d=new Rt,g=new Rt,_=new B,m=new B;function p(S,x,v){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,S),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const y=1/(d.x*g.y-g.x*d.y);isFinite(y)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(y),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(y),a[S].add(_),a[x].add(_),a[v].add(_),c[S].add(m),c[x].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,x=b.length;S<x;++S){const v=b[S],y=v.start,R=v.count;for(let P=y,A=y+R;P<A;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const E=new B,M=new B,L=new B,w=new B;function T(S){L.fromBufferAttribute(s,S),w.copy(L);const x=a[S];E.copy(x),E.sub(L.multiplyScalar(L.dot(x))).normalize(),M.crossVectors(w,x);const y=M.dot(c[S])<0?-1:1;o.setXYZW(S,E.x,E.y,E.z,y)}for(let S=0,x=b.length;S<x;++S){const v=b[S],y=v.start,R=v.count;for(let P=y,A=y+R;P<A;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new dn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fl=new be,Ai=new iu,Ar=new _a,Ol=new B,Rr=new B,Cr=new B,Pr=new B,Qa=new B,Lr=new B,kl=new B,Ir=new B;class qe extends je{constructor(t=new Le,e=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Qa.fromBufferAttribute(u,t),o?Lr.addScaledVector(Qa,h):Lr.addScaledVector(Qa.sub(e),h))}e.add(Lr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Ar.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ar,Ol)===null||Ai.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,L=E;M<L;M+=3){const w=a.getX(M),T=a.getX(M+1),S=a.getX(M+2);s=Dr(this,p,t,n,l,h,u,w,T,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=Dr(this,o,t,n,l,h,u,b,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,L=E;M<L;M+=3){const w=M,T=M+1,S=M+2;s=Dr(this,p,t,n,l,h,u,w,T,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,E=m+1,M=m+2;s=Dr(this,o,t,n,l,h,u,b,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Qf(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bi,a),c===null)return null;Ir.copy(a),Ir.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:i}}function Dr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Rr),i.getVertexPosition(c,Cr),i.getVertexPosition(l,Pr);const h=Qf(i,t,e,n,Rr,Cr,Pr,kl);if(h){const u=new B;bn.getBarycoord(kl,Rr,Cr,Pr,u),s&&(h.uv=bn.getInterpolatedAttribute(s,a,c,l,u,new Rt)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,c,l,u,new Rt)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new B,materialIndex:0};bn.getNormal(Rr,Cr,Pr,f.normal),h.face=f,h.barycoord=u}return h}class Hi extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,p,b,E,M,L,w,T,S,x){const v=M/T,y=L/S,R=M/2,P=L/2,A=w/2,D=T+1,N=S+1;let G=0,k=0;const j=new B;for(let it=0;it<N;it++){const ot=it*y-P;for(let ht=0;ht<D;ht++){const Lt=ht*v-R;j[_]=Lt*b,j[m]=ot*E,j[p]=A,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=w>0?1:-1,h.push(j.x,j.y,j.z),u.push(ht/T),u.push(1-it/S),G+=1}}for(let it=0;it<S;it++)for(let ot=0;ot<T;ot++){const ht=f+ot+D*it,Lt=f+ot+D*(it+1),Yt=f+(ot+1)+D*(it+1),J=f+(ot+1)+D*it;c.push(ht,Lt,J),c.push(Lt,Yt,J),k+=6}a.addGroup(d,k,x),d+=k,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function tp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const ep={clone:Ps,merge:Ke};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class lu extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new B,Bl=new Rt,zl=new Rt;class Xe extends lu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,zl),e.subVectors(zl,Bl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,cs=1;class sp extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xe(os,cs,t,e);s.layers=this.layers,this.add(s);const r=new Xe(os,cs,t,e);r.layers=this.layers,this.add(r);const o=new Xe(os,cs,t,e);o.layers=this.layers,this.add(o);const a=new Xe(os,cs,t,e);a.layers=this.layers,this.add(a);const c=new Xe(os,cs,t,e);c.layers=this.layers,this.add(c);const l=new Xe(os,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hu extends Be{constructor(t=[],e=As,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rp extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Mi});r.uniforms.tEquirect.value=e;const o=new qe(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=In),new sp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class De extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ap={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class lr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new lr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dc extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class op{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new B;class la{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new la(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Uc extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Hs=new B,hs=new B,us=new B,ds=new Rt,Vs=new Rt,uu=new be,Ur=new B,Ws=new B,Nr=new B,Gl=new Rt,eo=new Rt,Hl=new Rt;class ha extends je{constructor(t=new Uc){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new op(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new la(n,3,0,!1)),ls.setAttribute("uv",new la(n,2,3,!1))}this.geometry=ls,this.material=t,this.center=new Rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-us.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Fr(Ur.set(-.5,-.5,0),us,o,hs,s,r),Fr(Ws.set(.5,-.5,0),us,o,hs,s,r),Fr(Nr.set(.5,.5,0),us,o,hs,s,r),Gl.set(0,0),eo.set(1,0),Hl.set(1,1);let a=t.ray.intersectTriangle(Ur,Ws,Nr,!1,Hs);if(a===null&&(Fr(Ws.set(-.5,.5,0),us,o,hs,s,r),eo.set(0,1),a=t.ray.intersectTriangle(Ur,Nr,Ws,!1,Hs),a===null))return;const c=t.ray.origin.distanceTo(Hs);c<t.near||c>t.far||e.push({distance:c,point:Hs.clone(),uv:bn.getInterpolation(Hs,Ur,Ws,Nr,Gl,eo,Hl,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fr(i,t,e,n,s,r){ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vs.x=r*ds.x-s*ds.y,Vs.y=s*ds.x+r*ds.y):Vs.copy(ds),i.copy(t),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(uu)}class cp extends Be{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,h=un,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const no=new B,lp=new B,hp=new ee;class Ii{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=no.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(no),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hp.getNormalMatrix(t),s=this.coplanarPoint(no).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new _a,up=new Rt(.5,.5),Or=new B;class du{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],E=r[13],M=r[14],L=r[15];if(s[0].setComponents(l-o,d-h,p-g,L-b).normalize(),s[1].setComponents(l+o,d+h,p+g,L+b).normalize(),s[2].setComponents(l+a,d+u,p+_,L+E).normalize(),s[3].setComponents(l-a,d-u,p-_,L-E).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,p-m,L-M).normalize();else if(s[4].setComponents(l-c,d-f,p-m,L-M).normalize(),e===Vn)s[5].setComponents(l+c,d+f,p+m,L+M).normalize();else if(e===ca)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=up.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dp extends Ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new be,cc=new iu,kr=new _a,Br=new B;class fp extends je{constructor(t=new Le,e=new dp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;Vl.copy(s).invert(),cc.copy(t.ray).applyMatrix4(Vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=l.getX(g);Br.fromBufferAttribute(u,m),Wl(Br,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Br.fromBufferAttribute(u,g),Wl(Br,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wl(i,t,e,n,s,r,o){const a=cc.distanceSqToPoint(i);if(a<e){const c=new B;cc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class pp extends Be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fu extends Be{constructor(t,e,n=zi,s,r,o,a=un,c=un,l,h=sr,u=1){if(h!==sr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ic(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pu extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class en extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new B,h=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;b(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function b(){const M=new B,L=new B;let w=0;const T=(e-t)/n;for(let S=0;S<=r;S++){const x=[],v=S/r,y=v*(e-t)+t;for(let R=0;R<=s;R++){const P=R/s,A=P*c+a,D=Math.sin(A),N=Math.cos(A);L.x=y*D,L.y=-v*n+m,L.z=y*N,u.push(L.x,L.y,L.z),M.set(D,T,N).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-v),x.push(g++)}_.push(x)}for(let S=0;S<s;S++)for(let x=0;x<r;x++){const v=_[x][S],y=_[x+1][S],R=_[x+1][S+1],P=_[x][S+1];(t>0||x!==0)&&(h.push(v,y,P),w+=3),(e>0||x!==r-1)&&(h.push(y,R,P),w+=3)}l.addGroup(p,w,0),p+=w}function E(M){const L=g,w=new Rt,T=new B;let S=0;const x=M===!0?t:e,v=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;const y=g;for(let R=0;R<=s;R++){const A=R/s*c+a,D=Math.cos(A),N=Math.sin(A);T.x=x*N,T.y=m*v,T.z=x*D,u.push(T.x,T.y,T.z),f.push(0,v,0),w.x=D*.5+.5,w.y=N*.5*v+.5,d.push(w.x,w.y),g++}for(let R=0;R<s;R++){const P=L+R,A=y+R;M===!0?h.push(A,A+1,P):h.push(A+1,A,P),S+=3}l.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nc extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const E=new B,M=new B,L=new B;for(let w=0;w<e.length;w+=3)d(e[w+0],E),d(e[w+1],M),d(e[w+2],L),c(E,M,L,b)}function c(b,E,M,L){const w=L+1,T=[];for(let S=0;S<=w;S++){T[S]=[];const x=b.clone().lerp(M,S/w),v=E.clone().lerp(M,S/w),y=w-S;for(let R=0;R<=y;R++)R===0&&S===w?T[S][R]=x:T[S][R]=x.clone().lerp(v,R/y)}for(let S=0;S<w;S++)for(let x=0;x<2*(w-S)-1;x++){const v=Math.floor(x/2);x%2===0?(f(T[S][v+1]),f(T[S+1][v]),f(T[S][v])):(f(T[S][v+1]),f(T[S+1][v+1]),f(T[S+1][v]))}}function l(b){const E=new B;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(b),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){const b=new B;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];const M=m(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;o.push(M,1-L)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const E=o[b+0],M=o[b+2],L=o[b+4],w=Math.max(E,M,L),T=Math.min(E,M,L);w>.9&&T<.1&&(E<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),L<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,E){const M=b*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){const b=new B,E=new B,M=new B,L=new B,w=new Rt,T=new Rt,S=new Rt;for(let x=0,v=0;x<r.length;x+=9,v+=6){b.set(r[x+0],r[x+1],r[x+2]),E.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),w.set(o[v+0],o[v+1]),T.set(o[v+2],o[v+3]),S.set(o[v+4],o[v+5]),L.copy(b).add(E).add(M).divideScalar(3);const y=m(L);_(w,v+0,b,y),_(T,v+2,E,y),_(S,v+4,M,y)}}function _(b,E,M,L){L<0&&b.x===1&&(o[E]=b.x-1),M.x===0&&M.z===0&&(o[E]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.vertices,t.indices,t.radius,t.details)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],o=[],a=new B,c=new be;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mu extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mp extends mu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const zr=new B,io=new Fc,so=new Fc,ro=new Fc;class gu extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),l=zr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),io.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),so.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),ro.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(io.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),so.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ro.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(io.calc(c),so.calc(c),ro.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function gp(i,t){const e=1-i;return e*e*t}function vp(i,t){return 2*(1-i)*i*t}function _p(i,t){return i*i*t}function Js(i,t,e,n){return gp(i,t)+vp(i,e)+_p(i,n)}function xp(i,t){const e=1-i;return e*e*e*t}function Mp(i,t){const e=1-i;return 3*e*e*i*t}function yp(i,t){return 3*(1-i)*i*i*t}function bp(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return xp(i,t)+Mp(i,e)+yp(i,n)+bp(i,s)}class Sp extends ri{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wp extends ri{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ep extends ri{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends ri{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends ri{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends ri{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y),Js(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rp extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xl(a,c.x,l.x,h.x,u.x),Xl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}}var Cp=Object.freeze({__proto__:null,ArcCurve:mp,CatmullRomCurve3:gu,CubicBezierCurve:Sp,CubicBezierCurve3:wp,EllipseCurve:mu,LineCurve:Ep,LineCurve3:Tp,QuadraticBezierCurve:Ap,QuadraticBezierCurve3:vu,SplineCurve:Rp});class Ma extends Le{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new B,f=new Rt,d=new B,g=new B,_=new B;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){const E=n+b*h*s,M=Math.sin(E),L=Math.cos(E);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*L,o.push(u.x,u.y,u.z),f.x=b/e,f.y=w/(t.length-1),a.push(f.x,f.y);const T=c[3*w+0]*M,S=c[3*w+1],x=c[3*w+0]*L;l.push(T,S,x)}}for(let b=0;b<e;b++)for(let E=0;E<t.length-1;E++){const M=E+b*t.length,L=M,w=M+t.length,T=M+t.length+1,S=M+1;r.push(L,w,S),r.push(T,S,w)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.points,t.segments,t.phiStart,t.phiLength)}}class Oc extends Nc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oc(t.radius,t.detail)}}class Vi extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*f-o;for(let E=0;E<l;E++){const M=E*u-r;g.push(M,-b,0),_.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const E=b+l*p,M=b+l*(p+1),L=b+1+l*(p+1),w=b+1+l*p;d.push(E,M,w),d.push(M,L,w)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tn extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new B,f=new B,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const b=[],E=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const w=L/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+M,1-E),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const E=h[p][b+1],M=h[p][b],L=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&d.push(E,M,w),(p!==n-1||c<Math.PI)&&d.push(M,L,w)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class En extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kc extends Le{constructor(t=new vu(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,c=new B,l=new Rt;let h=new B;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function _(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),b(),p()}function m(E){h=t.getPointAt(E/e,h);const M=o.normals[E],L=o.binormals[E];for(let w=0;w<=s;w++){const T=w/s*Math.PI*2,S=Math.sin(T),x=-Math.cos(T);c.x=x*M.x+S*L.x,c.y=x*M.y+S*L.y,c.z=x*M.z+S*L.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){const L=(s+1)*(E-1)+(M-1),w=(s+1)*E+(M-1),T=(s+1)*E+M,S=(s+1)*(E-1)+M;g.push(L,w,S),g.push(w,T,S)}}function b(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)l.x=E/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new kc(new Cp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Pp extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lp extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ao={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ip{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Dp=new Ip;class Bc{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";const fs=new WeakMap;class _u extends Bc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ao.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=fs.get(o);u===void 0&&(u=[],fs.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=or("img");function c(){h(),e&&e(this);const u=fs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}fs.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),ao.remove(`image:${t}`);const f=fs.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ao.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class lc extends Bc{constructor(t){super(t)}load(t,e,n,s){const r=new Be,o=new _u(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Up extends lu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Np extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ql(i,t,e,n){const s=Fp(n);switch(e){case jh:return i*t;case Jh:return i*t/s.components*s.byteLength;case Rc:return i*t/s.components*s.byteLength;case Qh:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Pc:return i*t*4/s.components*s.byteLength;case jr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Fo:return Math.max(i,16)*Math.max(t,8)/4;case Do:case No:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fp(i){switch(i){case ii:case qh:return{byteLength:1,components:1};case nr:case $h:case dr:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case zi:case Ec:case Jn:return{byteLength:4,components:1};case Yh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);function xu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Op(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Om=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:kp,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:Gp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:$p,begin_vertex:Yp,beginnormal_vertex:Kp,bsdfs:jp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:am,common:om,cube_uv_reflection_fragment:cm,defaultnormal_vertex:lm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:fm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:vm,envmap_pars_fragment:_m,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Pm,envmap_vertex:Mm,fog_vertex:ym,fog_pars_vertex:bm,fog_fragment:Sm,fog_pars_fragment:wm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Im,lights_phong_fragment:Dm,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:km,lights_fragment_end:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Vm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:$m,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Km,morphinstance_vertex:jm,morphcolor_vertex:Zm,morphnormal_vertex:Jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:t1,normal_fragment_begin:e1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:h1,opaque_fragment:u1,packing:d1,premultiplied_alpha_fragment:f1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:M1,shadowmap_vertex:y1,shadowmask_pars_fragment:b1,skinbase_vertex:S1,skinning_pars_vertex:w1,skinning_vertex:E1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:R1,tonemapping_fragment:C1,tonemapping_pars_fragment:P1,transmission_fragment:L1,transmission_pars_fragment:I1,uv_pars_fragment:D1,uv_pars_vertex:U1,uv_vertex:N1,worldpos_vertex:F1,background_vert:O1,background_frag:k1,backgroundCube_vert:B1,backgroundCube_frag:z1,cube_vert:G1,cube_frag:H1,depth_vert:V1,depth_frag:W1,distanceRGBA_vert:X1,distanceRGBA_frag:q1,equirect_vert:$1,equirect_frag:Y1,linedashed_vert:K1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:J1,meshlambert_vert:Q1,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},wt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},zn={basic:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ke([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ke([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ke([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ke([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ke([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ke([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Ke([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Ke([wt.lights,wt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};zn.physical={uniforms:Ke([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Gr={r:0,b:0,g:0},Ci=new si,vg=new be;function _g(i,t,e,n,s,r,o){const a=new ae(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function _(E){let M=!1;const L=g(E);L===null?p(a,c):L&&L.isColor&&(p(L,1),M=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){const L=g(M);L&&(L.isCubeTexture||L.mapping===va)?(h===void 0&&(h=new qe(new Hi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ps(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(M.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(Ci)),h.material.toneMapped=ue.getTransfer(L.colorSpace)!==me,(u!==L||f!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new qe(new Vi(2,2),new sn({name:"BackgroundMaterial",uniforms:Ps(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(L.colorSpace)!==me,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,M){E.getRGB(Gr,cu(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m,dispose:b}}function xg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(v,y,R,P,A){let D=!1;const N=u(P,R,y);r!==N&&(r=N,l(r.object)),D=d(v,P,R,A),D&&g(v,P,R,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(v,y,R,P),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,y,R){const P=R.wireframe===!0;let A=n[v.id];A===void 0&&(A={},n[v.id]=A);let D=A[y.id];D===void 0&&(D={},A[y.id]=D);let N=D[P];return N===void 0&&(N=f(c()),D[P]=N),N}function f(v){const y=[],R=[],P=[];for(let A=0;A<e;A++)y[A]=0,R[A]=0,P[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:R,attributeDivisors:P,object:v,attributes:{},index:null}}function d(v,y,R,P){const A=r.attributes,D=y.attributes;let N=0;const G=R.getAttributes();for(const k in G)if(G[k].location>=0){const it=A[k];let ot=D[k];if(ot===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function g(v,y,R,P){const A={},D=y.attributes;let N=0;const G=R.getAttributes();for(const k in G)if(G[k].location>=0){let it=D[k];it===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(it=v.instanceColor));const ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),A[k]=ot,N++}r.attributes=A,r.attributesNum=N,r.index=P}function _(){const v=r.newAttributes;for(let y=0,R=v.length;y<R;y++)v[y]=0}function m(v){p(v,0)}function p(v,y){const R=r.newAttributes,P=r.enabledAttributes,A=r.attributeDivisors;R[v]=1,P[v]===0&&(i.enableVertexAttribArray(v),P[v]=1),A[v]!==y&&(i.vertexAttribDivisor(v,y),A[v]=y)}function b(){const v=r.newAttributes,y=r.enabledAttributes;for(let R=0,P=y.length;R<P;R++)y[R]!==v[R]&&(i.disableVertexAttribArray(R),y[R]=0)}function E(v,y,R,P,A,D,N){N===!0?i.vertexAttribIPointer(v,y,R,A,D):i.vertexAttribPointer(v,y,R,P,A,D)}function M(v,y,R,P){_();const A=P.attributes,D=R.getAttributes(),N=y.defaultAttributeValues;for(const G in D){const k=D[G];if(k.location>=0){let j=A[G];if(j===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){const it=j.normalized,ot=j.itemSize,ht=t.get(j);if(ht===void 0)continue;const Lt=ht.buffer,Yt=ht.type,J=ht.bytesPerElement,H=Yt===i.INT||Yt===i.UNSIGNED_INT||j.gpuType===Ec;if(j.isInterleavedBufferAttribute){const Q=j.data,_t=Q.stride,It=j.offset;if(Q.isInstancedInterleavedBuffer){for(let yt=0;yt<k.locationSize;yt++)p(k.location+yt,Q.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let yt=0;yt<k.locationSize;yt++)E(k.location+yt,ot/k.locationSize,Yt,it,_t*J,(It+ot/k.locationSize*yt)*J,H)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,j.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Q=0;Q<k.locationSize;Q++)E(k.location+Q,ot/k.locationSize,Yt,it,ot*J,ot/k.locationSize*Q*J,H)}}else if(N!==void 0){const it=N[G];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(k.location,it);break;case 3:i.vertexAttrib3fv(k.location,it);break;case 4:i.vertexAttrib4fv(k.location,it);break;default:i.vertexAttrib1fv(k.location,it)}}}}b()}function L(){S();for(const v in n){const y=n[v];for(const R in y){const P=y[R];for(const A in P)h(P[A].object),delete P[A];delete y[R]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const y=n[v.id];for(const R in y){const P=y[R];for(const A in P)h(P[A].object),delete P[A];delete y[R]}delete n[v.id]}function T(v){for(const y in n){const R=n[y];if(R[v.id]===void 0)continue;const P=R[v.id];for(const A in P)h(P[A].object),delete P[A];delete R[v.id]}}function S(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Mg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const S=T===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ii&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Jn&&!S)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:L,maxSamples:w}}function bg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ii,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const b=r?0:n,E=b*4;let M=p.clippingState||null;c.value=M,M=h(g,f,E,d);for(let L=0;L!==E;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=d;E!==_;++E,M+=4)o.copy(u[E]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Sg(i){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=As:a===Lo&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Po||a===Lo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new rp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const xs=4,$l=[.125,.215,.35,.446,.526,.582],Fi=20,oo=new Up,Yl=new ae;let co=null,lo=0,ho=0,uo=!1;const Di=(1+Math.sqrt(5))/2,ps=1/Di,Kl=[new B(-Di,ps,0),new B(Di,ps,0),new B(-ps,0,Di),new B(ps,0,Di),new B(0,Di,-ps),new B(0,Di,ps),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],wg=new B;class jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=wg}=r;co=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,lo,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:dr,format:Sn,colorSpace:Cs,depthBuffer:!1},s=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Tg(r,t,e)}return s}_compileMaterial(t){const e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,s,r){const c=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yl),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new xa({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new qe(new Hi,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Yl),p=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):M===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const L=this._cubeSize;Hr(s,M*L,E>2?L:0,L,L),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kl[(s-r-1)%Kl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new qe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);const p=[];let b=0;for(let T=0;T<Fi;++T){const S=T/_,x=Math.exp(-S*S/2);p.push(x),T===0?b+=x:T<m&&(b+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const M=this._sizeLods[s],L=3*M*(s>E-xs?s-E+xs:0),w=4*(this._cubeSize-M);Hr(e,L,w,3*M,2*M),c.setRenderTarget(e),c.render(u,oo)}}function Eg(i){const t=[],e=[],n=[];let s=i;const r=i-xs+1+$l.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xs?c=$l[o-i+xs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),E=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,S=w>2?0:-1,x=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];b.set(x,_*g*w),E.set(f,m*g*w);const v=[w,w,w,w,w,w];M.set(v,p*g*w)}const L=new Le;L.setAttribute("position",new dn(b,_)),L.setAttribute("uv",new dn(E,m)),L.setAttribute("faceIndex",new dn(M,p)),t.push(L),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(i,t,e){const n=new Wn(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tg(i,t,e){const n=new Float32Array(Fi),s=new B(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Jl(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ql(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function Ag(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Po||c===Lo,h=c===As||c===Rs;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new jl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new jl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cg(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let E=0,M=b.length;E<M;E+=3){const L=b[E+0],w=b[E+1],T=b[E+2];f.push(L,w,w,T,T,L)}}else if(g!==void 0){const b=g.array;_=g.version;for(let E=0,M=b.length/3-1;E<M;E+=3){const L=E+0,w=E+1,T=E+2;f.push(L,w,w,T,T,L)}}else return;const m=new(eu(f)?ou:au)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Pg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var d=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let L=a.attributes.position.count*M,w=1;L>t.maxTextureSize&&(w=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const T=new Float32Array(L*w*4*u),S=new nu(T,L,w,u);S.type=Jn,S.needsUpdate=!0;const x=M*4;for(let y=0;y<u;y++){const R=p[y],P=b[y],A=E[y],D=L*w*4*y;for(let N=0;N<R.count;N++){const G=N*x;g===!0&&(s.fromBufferAttribute(R,N),T[D+G+0]=s.x,T[D+G+1]=s.y,T[D+G+2]=s.z,T[D+G+3]=0),_===!0&&(s.fromBufferAttribute(P,N),T[D+G+4]=s.x,T[D+G+5]=s.y,T[D+G+6]=s.z,T[D+G+7]=0),m===!0&&(s.fromBufferAttribute(A,N),T[D+G+8]=s.x,T[D+G+9]=s.y,T[D+G+10]=s.z,T[D+G+11]=A.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new Rt(L,w)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Dg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Mu=new Be,th=new fu(1,1),yu=new nu,bu=new Hf,Su=new hu,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;rh.set(n),i.uniformMatrix2fv(this.addr,!1,rh),Ne(e,n)}}function Bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),Ne(e,n)}}function zg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),Ne(e,n)}}function Gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=tu,r=th):r=Mu,e.setTexture2D(t||r,s)}function jg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bu,s)}function Zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Su,s)}function Jg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yu,s)}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return kg;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return Gg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return $g;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function t2(i,t){i.uniform1fv(this.addr,t)}function e2(i,t){const e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function n2(i,t){const e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function i2(i,t){const e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function s2(i,t){const e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function r2(i,t){const e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a2(i,t){const e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o2(i,t){i.uniform1iv(this.addr,t)}function c2(i,t){i.uniform2iv(this.addr,t)}function l2(i,t){i.uniform3iv(this.addr,t)}function h2(i,t){i.uniform4iv(this.addr,t)}function u2(i,t){i.uniform1uiv(this.addr,t)}function d2(i,t){i.uniform2uiv(this.addr,t)}function f2(i,t){i.uniform3uiv(this.addr,t)}function p2(i,t){i.uniform4uiv(this.addr,t)}function m2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mu,r[o])}function g2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bu,r[o])}function v2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Su,r[o])}function _2(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yu,r[o])}function x2(i){switch(i){case 5126:return t2;case 35664:return e2;case 35665:return n2;case 35666:return i2;case 35674:return s2;case 35675:return r2;case 35676:return a2;case 5124:case 35670:return o2;case 35667:case 35671:return c2;case 35668:case 35672:return l2;case 35669:case 35673:return h2;case 5125:return u2;case 36294:return d2;case 36295:return f2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return _2}}class M2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}}class y2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x2(e.type)}}class b2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function ah(i,t){i.seq.push(t),i.map[t.id]=t}function S2(i,t,e){const n=i.name,s=n.length;for(fo.lastIndex=0;;){const r=fo.exec(n),o=fo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ah(e,l===void 0?new M2(a,i,t):new y2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new b2(a),ah(e,u)),e=u}}}class ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);S2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function oh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const w2=37297;let E2=0;function T2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ch=new ee;function A2(i){ue._getMatrix(ch,ue.workingColorSpace,i);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T2(i.getShaderSource(t),a)}else return r}function R2(i,t){const e=A2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C2(i,t){let e;switch(t){case J0:e="Linear";break;case Q0:e="Reinhard";break;case tf:e="Cineon";break;case ef:e="ACESFilmic";break;case sf:e="AgX";break;case rf:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vr=new B;function P2(){ue.getLuminanceCoefficients(Vr);const i=Vr.x.toFixed(4),t=Vr.y.toFixed(4),e=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function I2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ks(i){return i!==""}function hh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U2=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(U2,F2)}const N2=new Map;function F2(i,t){let e=ne[t];if(e===void 0){const n=N2.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}const O2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(O2,k2)}function k2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===L0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function z2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function H2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case j0:t="ENVMAP_BLENDING_MIX";break;case Z0:t="ENVMAP_BLENDING_ADD";break}return t}function V2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=B2(e),l=z2(e),h=G2(e),u=H2(e),f=V2(e),d=L2(e),g=I2(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ne.tonemapping_pars_fragment:"",e.toneMapping!==yi?C2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,R2("linearToOutputTexel",e.outputColorSpace),P2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=hc(o),o=hh(o,e),o=uh(o,e),a=hc(a),a=hh(a,e),a=uh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=b+m+o,M=b+p+a,L=oh(s,s.VERTEX_SHADER,E),w=oh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,L),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(y){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(L)||"",A=s.getShaderInfoLog(w)||"",D=R.trim(),N=P.trim(),G=A.trim();let k=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,w);else{const it=lh(s,L,"vertex"),ot=lh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+D+`
`+it+`
`+ot)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||G==="")&&(j=!1);j&&(y.diagnostics={runnable:k,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(L),s.deleteShader(w),S=new ta(s,_),x=D2(s,_)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,w2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}let X2=0;class q2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $2(t),e.set(t,n)),n}}class $2{constructor(t){this.id=X2++,this.code=t,this.usedTimes=0}}function Y2(i,t,e,n,s,r,o){const a=new su,c=new q2,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,y,R,P){const A=R.fog,D=P.geometry,N=x.isMeshStandardMaterial?R.environment:null,G=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),k=G&&G.mapping===va?G.image.height:null,j=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ot=it!==void 0?it.length:0;let ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let Lt,Yt,J,H;if(j){const de=zn[j];Lt=de.vertexShader,Yt=de.fragmentShader}else Lt=x.vertexShader,Yt=x.fragmentShader,c.update(x),J=c.getVertexShaderID(x),H=c.getFragmentShaderID(x);const Q=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),It=P.isInstancedMesh===!0,yt=P.isBatchedMesh===!0,Gt=!!x.map,ge=!!x.matcap,F=!!G,ce=!!x.aoMap,Zt=!!x.lightMap,at=!!x.bumpMap,lt=!!x.normalMap,Ft=!!x.displacementMap,xt=!!x.emissiveMap,kt=!!x.metalnessMap,$t=!!x.roughnessMap,Xt=x.anisotropy>0,U=x.clearcoat>0,C=x.dispersion>0,q=x.iridescence>0,Y=x.sheen>0,nt=x.transmission>0,et=Xt&&!!x.anisotropyMap,Ct=U&&!!x.clearcoatMap,gt=U&&!!x.clearcoatNormalMap,Dt=U&&!!x.clearcoatRoughnessMap,Bt=q&&!!x.iridescenceMap,dt=q&&!!x.iridescenceThicknessMap,vt=Y&&!!x.sheenColorMap,Ut=Y&&!!x.sheenRoughnessMap,Tt=!!x.specularMap,bt=!!x.specularColorMap,Qt=!!x.specularIntensityMap,z=nt&&!!x.transmissionMap,mt=nt&&!!x.thicknessMap,Mt=!!x.gradientMap,Pt=!!x.alphaMap,ft=x.alphaTest>0,ct=!!x.alphaHash,Ot=!!x.extensions;let te=yi;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(te=i.toneMapping);const _e={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:Yt,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:yt,batchingColor:yt&&P._colorsTexture!==null,instancing:It,instancingColor:It&&P.instanceColor!==null,instancingMorph:It&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Cs,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:ge,envMap:F,envMapMode:F&&G.mapping,envMapCubeUVHeight:k,aoMap:ce,lightMap:Zt,bumpMap:at,normalMap:lt,displacementMap:f&&Ft,emissiveMap:xt,normalMapObjectSpace:lt&&x.normalMapType===hf,normalMapTangentSpace:lt&&x.normalMapType===lf,metalnessMap:kt,roughnessMap:$t,anisotropy:Xt,anisotropyMap:et,clearcoat:U,clearcoatMap:Ct,clearcoatNormalMap:gt,clearcoatRoughnessMap:Dt,dispersion:C,iridescence:q,iridescenceMap:Bt,iridescenceThicknessMap:dt,sheen:Y,sheenColorMap:vt,sheenRoughnessMap:Ut,specularMap:Tt,specularColorMap:bt,specularIntensityMap:Qt,transmission:nt,transmissionMap:z,thicknessMap:mt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===Ms&&x.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ft,alphaHash:ct,combine:x.combine,mapUv:Gt&&_(x.map.channel),aoMapUv:ce&&_(x.aoMap.channel),lightMapUv:Zt&&_(x.lightMap.channel),bumpMapUv:at&&_(x.bumpMap.channel),normalMapUv:lt&&_(x.normalMap.channel),displacementMapUv:Ft&&_(x.displacementMap.channel),emissiveMapUv:xt&&_(x.emissiveMap.channel),metalnessMapUv:kt&&_(x.metalnessMap.channel),roughnessMapUv:$t&&_(x.roughnessMap.channel),anisotropyMapUv:et&&_(x.anisotropyMap.channel),clearcoatMapUv:Ct&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(x.sheenRoughnessMap.channel),specularMapUv:Tt&&_(x.specularMap.channel),specularColorMapUv:bt&&_(x.specularColorMap.channel),specularIntensityMapUv:Qt&&_(x.specularIntensityMap.channel),transmissionMapUv:z&&_(x.transmissionMap.channel),thicknessMapUv:mt&&_(x.thicknessMap.channel),alphaMapUv:Pt&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(lt||Xt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Gt||Pt),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:xt&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const y in x.defines)v.push(y),v.push(x.defines[y]);return x.isRawShaderMaterial===!1&&(b(v,x),E(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function b(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function E(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){const v=g[x.type];let y;if(v){const R=zn[v];y=ep.clone(R.uniforms)}else y=x.uniforms;return y}function L(x,v){let y;for(let R=0,P=h.length;R<P;R++){const A=h[R];if(A.cacheKey===v){y=A,++y.usedTimes;break}}return y===void 0&&(y=new W2(i,v,x,r),h.push(y)),y}function w(x){if(--x.usedTimes===0){const v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function T(x){c.remove(x)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:S}}function K2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||j2),n.length>1&&n.sort(f||ph),s.length>1&&s.sort(f||ph)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Z2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new mh,i.set(n,[o])):s>=r.length?(o=new mh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function J2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Q2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){const t=new J2,e=Q2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,r=new be,o=new be;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,E=0,M=0,L=0,w=0,T=0;l.sort(ev);for(let x=0,v=l.length;x<v;x++){const y=l[x],R=y.color,P=y.intensity,A=y.distance,D=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=R.r*P,u+=R.g*P,f+=R.b*P;else if(y.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(y.sh.coefficients[N],P);T++}else if(y.isDirectionalLight){const N=t.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const G=y.shadow,k=e.get(y);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=y.shadow.matrix,b++}n.directional[d]=N,d++}else if(y.isSpotLight){const N=t.get(y);N.position.setFromMatrixPosition(y.matrixWorld),N.color.copy(R).multiplyScalar(P),N.distance=A,N.coneCos=Math.cos(y.angle),N.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),N.decay=y.decay,n.spot[_]=N;const G=y.shadow;if(y.map&&(n.spotLightMap[L]=y.map,L++,G.updateMatrices(y),y.castShadow&&w++),n.spotLightMatrix[_]=G.matrix,y.castShadow){const k=e.get(y);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=D,M++}_++}else if(y.isRectAreaLight){const N=t.get(y);N.color.copy(R).multiplyScalar(P),N.halfWidth.set(y.width*.5,0,0),N.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=N,m++}else if(y.isPointLight){const N=t.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),N.distance=y.distance,N.decay=y.decay,y.castShadow){const G=y.shadow,k=e.get(y);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=y.shadow.matrix,E++}n.point[g]=N,g++}else if(y.isHemisphereLight){const N=t.get(y);N.skyColor.copy(y.color).multiplyScalar(P),N.groundColor.copy(y.groundColor).multiplyScalar(P),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const S=n.hash;(S.directionalLength!==d||S.pointLength!==g||S.spotLength!==_||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==b||S.numPointShadows!==E||S.numSpotShadows!==M||S.numSpotMaps!==L||S.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,S.directionalLength=d,S.pointLength=g,S.spotLength=_,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=b,S.numPointShadows=E,S.numSpotShadows=M,S.numSpotMaps=L,S.numLightProbes=T,n.version=tv++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const E=l[p];if(E.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(E.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function gh(i){const t=new nv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function iv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gh(i),t.set(s,[a])):r>=o.length?(a=new gh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function av(i,t,e){let n=new du;const s=new Rt,r=new Rt,o=new Ae,a=new Pp({depthPacking:cf}),c=new Lp,l={},h=e.maxTextureSize,u={[bi]:tn,[tn]:bi,[yn]:yn},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(w,T,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const x=i.getRenderTarget(),v=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Mi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const P=p!==Zn&&this.type===Zn,A=p===Zn&&this.type!==Zn;for(let D=0,N=w.length;D<N;D++){const G=w[D],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||P===!0||A===!0){const ot=this.type!==Zn?{minFilter:un,magFilter:un}:{};k.map!==null&&k.map.dispose(),k.map=new Wn(s.x,s.y,ot),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const it=k.getViewportCount();for(let ot=0;ot<it;ot++){const ht=k.getViewport(ot);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),R.viewport(o),k.updateMatrices(G,ot),n=k.getFrustum(),M(T,S,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Zn&&b(k,S),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,y)};function b(w,T){const S=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,S,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,S,d,_,null)}function E(w,T,S,x){let v=null;const y=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(y!==void 0)v=y;else if(v=S.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=v.uuid,P=T.uuid;let A=l[R];A===void 0&&(A={},l[R]=A);let D=A[P];D===void 0&&(D=v.clone(),A[P]=D,T.addEventListener("dispose",L)),v=D}if(v.visible=T.visible,v.wireframe=T.wireframe,x===Zn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const R=i.properties.get(v);R.light=S}return v}function M(w,T,S,x,v){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const P=t.update(w),A=w.material;if(Array.isArray(A)){const D=P.groups;for(let N=0,G=D.length;N<G;N++){const k=D[N],j=A[k.materialIndex];if(j&&j.visible){const it=E(w,j,x,v);w.onBeforeShadow(i,w,T,S,P,it,k),i.renderBufferDirect(S,null,P,it,w,k),w.onAfterShadow(i,w,T,S,P,it,k)}}}else if(A.visible){const D=E(w,A,x,v);w.onBeforeShadow(i,w,T,S,P,D,null),i.renderBufferDirect(S,null,P,D,w,null),w.onAfterShadow(i,w,T,S,P,D,null)}}const R=w.children;for(let P=0,A=R.length;P<A;P++)M(R[P],T,S,x,v)}function L(w){w.target.removeEventListener("dispose",L);for(const S in l){const x=l[S],v=w.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const ov={[So]:wo,[Eo]:Ro,[To]:Co,[Ts]:Ao,[wo]:So,[Ro]:Eo,[Co]:To,[Ao]:Ts};function cv(i,t){function e(){let z=!1;const mt=new Ae;let Mt=null;const Pt=new Ae(0,0,0,0);return{setMask:function(ft){Mt!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),Mt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,ct,Ot,te,_e){_e===!0&&(ft*=te,ct*=te,Ot*=te),mt.set(ft,ct,Ot,te),Pt.equals(mt)===!1&&(i.clearColor(ft,ct,Ot,te),Pt.copy(mt))},reset:function(){z=!1,Mt=null,Pt.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,Mt=null,Pt=null,ft=null;return{setReversed:function(ct){if(mt!==ct){const Ot=t.get("EXT_clip_control");ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),mt=ct;const te=ft;ft=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(ct){ct?Q(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(ct){Mt!==ct&&!z&&(i.depthMask(ct),Mt=ct)},setFunc:function(ct){if(mt&&(ct=ov[ct]),Pt!==ct){switch(ct){case So:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=ct}},setLocked:function(ct){z=ct},setClear:function(ct){ft!==ct&&(mt&&(ct=1-ct),i.clearDepth(ct),ft=ct)},reset:function(){z=!1,Mt=null,Pt=null,ft=null,mt=!1}}}function s(){let z=!1,mt=null,Mt=null,Pt=null,ft=null,ct=null,Ot=null,te=null,_e=null;return{setTest:function(de){z||(de?Q(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(de){mt!==de&&!z&&(i.stencilMask(de),mt=de)},setFunc:function(de,Xn,Bn){(Mt!==de||Pt!==Xn||ft!==Bn)&&(i.stencilFunc(de,Xn,Bn),Mt=de,Pt=Xn,ft=Bn)},setOp:function(de,Xn,Bn){(ct!==de||Ot!==Xn||te!==Bn)&&(i.stencilOp(de,Xn,Bn),ct=de,Ot=Xn,te=Bn)},setLocked:function(de){z=de},setClear:function(de){_e!==de&&(i.clearStencil(de),_e=de)},reset:function(){z=!1,mt=null,Mt=null,Pt=null,ft=null,ct=null,Ot=null,te=null,_e=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,E=null,M=null,L=null,w=null,T=new ae(0,0,0),S=0,x=!1,v=null,y=null,R=null,P=null,A=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,G=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=G>=2);let j=null,it={};const ot=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Lt=new Ae().fromArray(ot),Yt=new Ae().fromArray(ht);function J(z,mt,Mt,Pt){const ft=new Uint8Array(4),ct=i.createTexture();i.bindTexture(z,ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Mt;Ot++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ct}const H={};H[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ts),at(!1),lt(_l),Q(i.CULL_FACE),ce(Mi);function Q(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function _t(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function It(z,mt){return u[z]!==mt?(i.bindFramebuffer(z,mt),u[z]=mt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(z,mt){let Mt=d,Pt=!1;if(z){Mt=f.get(mt),Mt===void 0&&(Mt=[],f.set(mt,Mt));const ft=z.textures;if(Mt.length!==ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ot=ft.length;ct<Ot;ct++)Mt[ct]=i.COLOR_ATTACHMENT0+ct;Mt.length=ft.length,Pt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(Mt)}function Gt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ge={[Ni]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[U0]:i.FUNC_REVERSE_SUBTRACT};ge[N0]=i.MIN,ge[F0]=i.MAX;const F={[O0]:i.ZERO,[k0]:i.ONE,[B0]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[X0]:i.SRC_ALPHA_SATURATE,[V0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[z0]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[W0]:i.ONE_MINUS_DST_COLOR,[H0]:i.ONE_MINUS_DST_ALPHA,[q0]:i.CONSTANT_COLOR,[$0]:i.ONE_MINUS_CONSTANT_COLOR,[Y0]:i.CONSTANT_ALPHA,[K0]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(z,mt,Mt,Pt,ft,ct,Ot,te,_e,de){if(z===Mi){_===!0&&(_t(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),z!==I0){if(z!==m||de!==x){if((p!==Ni||M!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,M=Ni),de)switch(z){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,E=null,L=null,w=null,T.set(0,0,0),S=0,m=z,x=de}return}ft=ft||mt,ct=ct||Mt,Ot=Ot||Pt,(mt!==p||ft!==M)&&(i.blendEquationSeparate(ge[mt],ge[ft]),p=mt,M=ft),(Mt!==b||Pt!==E||ct!==L||Ot!==w)&&(i.blendFuncSeparate(F[Mt],F[Pt],F[ct],F[Ot]),b=Mt,E=Pt,L=ct,w=Ot),(te.equals(T)===!1||_e!==S)&&(i.blendColor(te.r,te.g,te.b,_e),T.copy(te),S=_e),m=z,x=!1}function Zt(z,mt){z.side===yn?_t(i.CULL_FACE):Q(i.CULL_FACE);let Mt=z.side===tn;mt&&(Mt=!Mt),at(Mt),z.blending===Ms&&z.transparent===!1?ce(Mi):ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Pt=z.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function lt(z){z!==C0?(Q(i.CULL_FACE),z!==y&&(z===_l?i.cullFace(i.BACK):z===P0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),y=z}function Ft(z){z!==R&&(N&&i.lineWidth(z),R=z)}function xt(z,mt,Mt){z?(Q(i.POLYGON_OFFSET_FILL),(P!==mt||A!==Mt)&&(i.polygonOffset(mt,Mt),P=mt,A=Mt)):_t(i.POLYGON_OFFSET_FILL)}function kt(z){z?Q(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function $t(z){z===void 0&&(z=i.TEXTURE0+D-1),j!==z&&(i.activeTexture(z),j=z)}function Xt(z,mt,Mt){Mt===void 0&&(j===null?Mt=i.TEXTURE0+D-1:Mt=j);let Pt=it[Mt];Pt===void 0&&(Pt={type:void 0,texture:void 0},it[Mt]=Pt),(Pt.type!==z||Pt.texture!==mt)&&(j!==Mt&&(i.activeTexture(Mt),j=Mt),i.bindTexture(z,mt||H[z]),Pt.type=z,Pt.texture=mt)}function U(){const z=it[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){Lt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Lt.copy(z))}function Ut(z){Yt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Yt.copy(z))}function Tt(z,mt){let Mt=l.get(mt);Mt===void 0&&(Mt=new WeakMap,l.set(mt,Mt));let Pt=Mt.get(z);Pt===void 0&&(Pt=i.getUniformBlockIndex(mt,z.name),Mt.set(z,Pt))}function bt(z,mt){const Pt=l.get(mt).get(z);c.get(mt)!==Pt&&(i.uniformBlockBinding(mt,Pt,z.__bindingPointIndex),c.set(mt,Pt))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,it={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,E=null,M=null,L=null,w=null,T=new ae(0,0,0),S=0,x=!1,v=null,y=null,R=null,P=null,A=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:_t,bindFramebuffer:It,drawBuffers:yt,useProgram:Gt,setBlending:ce,setMaterial:Zt,setFlipSided:at,setCullFace:lt,setLineWidth:Ft,setPolygonOffset:xt,setScissorTest:kt,activeTexture:$t,bindTexture:Xt,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:Bt,texImage3D:dt,updateUBOMapping:Tt,uniformBlockBinding:bt,texStorage2D:gt,texStorage3D:Dt,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:et,compressedTexSubImage3D:Ct,scissor:vt,viewport:Ut,reset:Qt}}function lv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return d?new OffscreenCanvas(U,C):or("canvas")}function _(U,C,q){let Y=1;const nt=Xt(U);if((nt.width>q||nt.height>q)&&(Y=q/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const et=Math.floor(Y*nt.width),Ct=Math.floor(Y*nt.height);u===void 0&&(u=g(et,Ct));const gt=C?g(et,Ct):u;return gt.width=et,gt.height=Ct,gt.getContext("2d").drawImage(U,0,0,et,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+et+"x"+Ct+")."),gt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(U,C,q,Y,nt=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let et=C;if(C===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),C===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),C===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),C===i.RGBA){const Ct=nt?oa:ue.getTransfer(Y);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=Ct===me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function M(U,C){let q;return U?C===null||C===zi||C===ir?q=i.DEPTH24_STENCIL8:C===Jn?q=i.DEPTH32F_STENCIL8:C===nr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===zi||C===ir?q=i.DEPTH_COMPONENT24:C===Jn?q=i.DEPTH_COMPONENT32F:C===nr&&(q=i.DEPTH_COMPONENT16),q}function L(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==un&&U.minFilter!==In?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function w(U){const C=U.target;C.removeEventListener("dispose",w),S(C),C.isVideoTexture&&h.delete(C)}function T(U){const C=U.target;C.removeEventListener("dispose",T),v(C)}function S(U){const C=n.get(U);if(C.__webglInit===void 0)return;const q=U.source,Y=f.get(q);if(Y){const nt=Y[C.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&x(U),Object.keys(Y).length===0&&f.delete(q)}n.remove(U)}function x(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const q=U.source,Y=f.get(q);delete Y[C.__cacheKey],o.memory.textures--}function v(U){const C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(C.__webglFramebuffer[Y]))for(let nt=0;nt<C.__webglFramebuffer[Y].length;nt++)i.deleteFramebuffer(C.__webglFramebuffer[Y][nt]);else i.deleteFramebuffer(C.__webglFramebuffer[Y]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Y])}else{if(Array.isArray(C.__webglFramebuffer))for(let Y=0;Y<C.__webglFramebuffer.length;Y++)i.deleteFramebuffer(C.__webglFramebuffer[Y]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Y=0;Y<C.__webglColorRenderbuffer.length;Y++)C.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Y]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const q=U.textures;for(let Y=0,nt=q.length;Y<nt;Y++){const et=n.get(q[Y]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(q[Y])}n.remove(U)}let y=0;function R(){y=0}function P(){const U=y;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),y+=1,U}function A(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function D(U,C){const q=n.get(U);if(U.isVideoTexture&&kt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){const Y=U.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,U,C);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function N(U,C){const q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){H(q,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function G(U,C){const q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){H(q,U,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function k(U,C){const q=n.get(U);if(U.version>0&&q.__version!==U.version){Q(q,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}const j={[ni]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},it={[un]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},ot={[uf]:i.NEVER,[vf]:i.ALWAYS,[df]:i.LESS,[tu]:i.LEQUAL,[ff]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function ht(U,C){if(C.type===Jn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===In||C.magFilter===Da||C.magFilter===vr||C.magFilter===_i||C.minFilter===In||C.minFilter===Da||C.minFilter===vr||C.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,j[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,j[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,j[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,it[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,it[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ot[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===un||C.minFilter!==vr&&C.minFilter!==_i||C.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Lt(U,C){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",w));const Y=C.source;let nt=f.get(Y);nt===void 0&&(nt={},f.set(Y,nt));const et=A(C);if(et!==U.__cacheKey){nt[et]===void 0&&(nt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),nt[et].usedTimes++;const Ct=nt[U.__cacheKey];Ct!==void 0&&(nt[U.__cacheKey].usedTimes--,Ct.usedTimes===0&&x(C)),U.__cacheKey=et,U.__webglTexture=nt[et].texture}return q}function Yt(U,C,q){return Math.floor(Math.floor(U/q)/C)}function J(U,C,q,Y){const et=U.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,q,Y,C.data);else{et.sort((dt,vt)=>dt.start-vt.start);let Ct=0;for(let dt=1;dt<et.length;dt++){const vt=et[Ct],Ut=et[dt],Tt=vt.start+vt.count,bt=Yt(Ut.start,C.width,4),Qt=Yt(vt.start,C.width,4);Ut.start<=Tt+1&&bt===Qt&&Yt(Ut.start+Ut.count-1,C.width,4)===bt?vt.count=Math.max(vt.count,Ut.start+Ut.count-vt.start):(++Ct,et[Ct]=Ut)}et.length=Ct+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let dt=0,vt=et.length;dt<vt;dt++){const Ut=et[dt],Tt=Math.floor(Ut.start/4),bt=Math.ceil(Ut.count/4),Qt=Tt%C.width,z=Math.floor(Tt/C.width),mt=bt,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,mt,Mt,q,Y,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function H(U,C,q){let Y=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Y=i.TEXTURE_3D);const nt=Lt(U,C),et=C.source;e.bindTexture(Y,U.__webglTexture,i.TEXTURE0+q);const Ct=n.get(et);if(et.version!==Ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);const gt=ue.getPrimaries(ue.workingColorSpace),Dt=C.colorSpace===gi?null:ue.getPrimaries(C.colorSpace),Bt=C.colorSpace===gi||gt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let dt=_(C.image,!1,s.maxTextureSize);dt=$t(C,dt);const vt=r.convert(C.format,C.colorSpace),Ut=r.convert(C.type);let Tt=E(C.internalFormat,vt,Ut,C.colorSpace,C.isVideoTexture);ht(Y,C);let bt;const Qt=C.mipmaps,z=C.isVideoTexture!==!0,mt=Ct.__version===void 0||nt===!0,Mt=et.dataReady,Pt=L(C,dt);if(C.isDepthTexture)Tt=M(C.format===rr,C.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Tt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Tt,dt.width,dt.height,0,vt,Ut,null));else if(C.isDataTexture)if(Qt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,Tt,Qt[0].width,Qt[0].height);for(let ft=0,ct=Qt.length;ft<ct;ft++)bt=Qt[ft],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,Ut,bt.data):e.texImage2D(i.TEXTURE_2D,ft,Tt,bt.width,bt.height,0,vt,Ut,bt.data);C.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,Pt,Tt,dt.width,dt.height),Mt&&J(C,dt,vt,Ut)):e.texImage2D(i.TEXTURE_2D,0,Tt,dt.width,dt.height,0,vt,Ut,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Tt,Qt[0].width,Qt[0].height,dt.depth);for(let ft=0,ct=Qt.length;ft<ct;ft++)if(bt=Qt[ft],C.format!==Sn)if(vt!==null)if(z){if(Mt)if(C.layerUpdates.size>0){const Ot=ql(bt.width,bt.height,C.format,C.type);for(const te of C.layerUpdates){const _e=bt.data.subarray(te*Ot/bt.data.BYTES_PER_ELEMENT,(te+1)*Ot/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,te,bt.width,bt.height,1,vt,_e)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,dt.depth,vt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Tt,bt.width,bt.height,dt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,dt.depth,vt,Ut,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Tt,bt.width,bt.height,dt.depth,0,vt,Ut,bt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,Tt,Qt[0].width,Qt[0].height);for(let ft=0,ct=Qt.length;ft<ct;ft++)bt=Qt[ft],C.format!==Sn?vt!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Tt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt.width,bt.height,vt,Ut,bt.data):e.texImage2D(i.TEXTURE_2D,ft,Tt,bt.width,bt.height,0,vt,Ut,bt.data)}else if(C.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Tt,dt.width,dt.height,dt.depth),Mt)if(C.layerUpdates.size>0){const ft=ql(dt.width,dt.height,C.format,C.type);for(const ct of C.layerUpdates){const Ot=dt.data.subarray(ct*ft/dt.data.BYTES_PER_ELEMENT,(ct+1)*ft/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,dt.width,dt.height,1,vt,Ut,Ot)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,vt,Ut,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,dt.width,dt.height,dt.depth,0,vt,Ut,dt.data);else if(C.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,Pt,Tt,dt.width,dt.height,dt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,vt,Ut,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,dt.width,dt.height,dt.depth,0,vt,Ut,dt.data);else if(C.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,Pt,Tt,dt.width,dt.height);else{let ft=dt.width,ct=dt.height;for(let Ot=0;Ot<Pt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Tt,ft,ct,0,vt,Ut,null),ft>>=1,ct>>=1}}else if(Qt.length>0){if(z&&mt){const ft=Xt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Tt,ft.width,ft.height)}for(let ft=0,ct=Qt.length;ft<ct;ft++)bt=Qt[ft],z?Mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,Ut,bt):e.texImage2D(i.TEXTURE_2D,ft,Tt,vt,Ut,bt);C.generateMipmaps=!1}else if(z){if(mt){const ft=Xt(dt);e.texStorage2D(i.TEXTURE_2D,Pt,Tt,ft.width,ft.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ut,dt)}else e.texImage2D(i.TEXTURE_2D,0,Tt,vt,Ut,dt);m(C)&&p(Y),Ct.__version=et.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Q(U,C,q){if(C.image.length!==6)return;const Y=Lt(U,C),nt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);const et=n.get(nt);if(nt.version!==et.__version||Y===!0){e.activeTexture(i.TEXTURE0+q);const Ct=ue.getPrimaries(ue.workingColorSpace),gt=C.colorSpace===gi?null:ue.getPrimaries(C.colorSpace),Dt=C.colorSpace===gi||Ct===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Bt=C.isCompressedTexture||C.image[0].isCompressedTexture,dt=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let ct=0;ct<6;ct++)!Bt&&!dt?vt[ct]=_(C.image[ct],!0,s.maxCubemapSize):vt[ct]=dt?C.image[ct].image:C.image[ct],vt[ct]=$t(C,vt[ct]);const Ut=vt[0],Tt=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),Qt=E(C.internalFormat,Tt,bt,C.colorSpace),z=C.isVideoTexture!==!0,mt=et.__version===void 0||Y===!0,Mt=nt.dataReady;let Pt=L(C,Ut);ht(i.TEXTURE_CUBE_MAP,C);let ft;if(Bt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Qt,Ut.width,Ut.height);for(let ct=0;ct<6;ct++){ft=vt[ct].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];C.format!==Sn?Tt!==null?z?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,0,0,te.width,te.height,Tt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,Qt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,0,0,te.width,te.height,Tt,bt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,Qt,te.width,te.height,0,Tt,bt,te.data)}}}else{if(ft=C.mipmaps,z&&mt){ft.length>0&&Pt++;const ct=Xt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Qt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(dt){z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,vt[ct].width,vt[ct].height,Tt,bt,vt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Qt,vt[ct].width,vt[ct].height,0,Tt,bt,vt[ct].data);for(let Ot=0;Ot<ft.length;Ot++){const _e=ft[Ot].image[ct].image;z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,0,0,_e.width,_e.height,Tt,bt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,Qt,_e.width,_e.height,0,Tt,bt,_e.data)}}else{z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Tt,bt,vt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Qt,Tt,bt,vt[ct]);for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];z?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,0,0,Tt,bt,te.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,Qt,Tt,bt,te.image[ct])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),et.__version=nt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function _t(U,C,q,Y,nt,et){const Ct=r.convert(q.format,q.colorSpace),gt=r.convert(q.type),Dt=E(q.internalFormat,Ct,gt,q.colorSpace),Bt=n.get(C),dt=n.get(q);if(dt.__renderTarget=C,!Bt.__hasExternalTextures){const vt=Math.max(1,C.width>>et),Ut=Math.max(1,C.height>>et);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,et,Dt,vt,Ut,C.depth,0,Ct,gt,null):e.texImage2D(nt,et,Dt,vt,Ut,0,Ct,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,nt,dt.__webglTexture,0,Ft(C)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,nt,dt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(U,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const Y=C.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,et=M(C.stencilBuffer,nt),Ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=Ft(C);xt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,et,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,U)}else{const Y=C.textures;for(let nt=0;nt<Y.length;nt++){const et=Y[nt],Ct=r.convert(et.format,et.colorSpace),gt=r.convert(et.type),Dt=E(et.internalFormat,Ct,gt,et.colorSpace),Bt=Ft(C);q&&xt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Dt,C.width,C.height):xt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Dt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(C.depthTexture);Y.__renderTarget=C,(!Y.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);const nt=Y.__webglTexture,et=Ft(C);if(C.depthTexture.format===sr)xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(C.depthTexture.format===rr)xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Gt(U){const C=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const Y=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Y){const nt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),C.__depthDisposeCallback=nt}C.__boundDepthTexture=Y}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const Y=U.texture.mipmaps;Y&&Y.length>0?yt(C.__webglFramebuffer[0],U):yt(C.__webglFramebuffer,U)}else if(q){C.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Y]),C.__webglDepthbuffer[Y]===void 0)C.__webglDepthbuffer[Y]=i.createRenderbuffer(),It(C.__webglDepthbuffer[Y],U,!1);else{const nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,et)}}else{const Y=U.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),It(C.__webglDepthbuffer,U,!1);else{const nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(U,C,q){const Y=n.get(U);C!==void 0&&_t(Y.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Gt(U)}function F(U){const C=U.texture,q=n.get(U),Y=n.get(C);U.addEventListener("dispose",T);const nt=U.textures,et=U.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=C.version,o.memory.textures++),et){q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[gt]=[];for(let Dt=0;Dt<C.mipmaps.length;Dt++)q.__webglFramebuffer[gt][Dt]=i.createFramebuffer()}else q.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)q.__webglFramebuffer[gt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let gt=0,Dt=nt.length;gt<Dt;gt++){const Bt=n.get(nt[gt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&xt(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){const Dt=nt[gt];q.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[gt]);const Bt=r.convert(Dt.format,Dt.colorSpace),dt=r.convert(Dt.type),vt=E(Dt.internalFormat,Bt,dt,Dt.colorSpace,U.isXRRenderTarget===!0),Ut=Ft(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,vt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,q.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ht(i.TEXTURE_CUBE_MAP,C);for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)_t(q.__webglFramebuffer[gt][Dt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt);else _t(q.__webglFramebuffer[gt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let gt=0,Dt=nt.length;gt<Dt;gt++){const Bt=nt[gt],dt=n.get(Bt);let vt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(vt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,dt.__webglTexture),ht(vt,Bt),_t(q.__webglFramebuffer,U,Bt,i.COLOR_ATTACHMENT0+gt,vt,0),m(Bt)&&p(vt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(gt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Y.__webglTexture),ht(gt,C),C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)_t(q.__webglFramebuffer[Dt],U,C,i.COLOR_ATTACHMENT0,gt,Dt);else _t(q.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,gt,0);m(C)&&p(gt),e.unbindTexture()}U.depthBuffer&&Gt(U)}function ce(U){const C=U.textures;for(let q=0,Y=C.length;q<Y;q++){const nt=C[q];if(m(nt)){const et=b(U),Ct=n.get(nt).__webglTexture;e.bindTexture(et,Ct),p(et),e.unbindTexture()}}}const Zt=[],at=[];function lt(U){if(U.samples>0){if(xt(U)===!1){const C=U.textures,q=U.width,Y=U.height;let nt=i.COLOR_BUFFER_BIT;const et=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(U),gt=C.length>1;if(gt)for(let Bt=0;Bt<C.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const Dt=U.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Bt=0;Bt<C.length;Bt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Bt]);const dt=n.get(C[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,q,Y,0,0,q,Y,nt,i.NEAREST),c===!0&&(Zt.length=0,at.length=0,Zt.push(i.COLOR_ATTACHMENT0+Bt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Zt.push(et),at.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Bt=0;Bt<C.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Bt]);const dt=n.get(C[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ft(U){return Math.min(s.maxSamples,U.samples)}function xt(U){const C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function kt(U){const C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function $t(U,C){const q=U.colorSpace,Y=U.format,nt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Cs&&q!==gi&&(ue.getTransfer(q)===me?(Y!==Sn||nt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Xt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=ge,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt}function hv(i,t){function e(n,s=gi){let r;const o=ue.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===$h)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===Sn)return i.RGBA;if(n===sr)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Qh)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===jr||n===Zr||n===Jr||n===Qr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Uo||n===No||n===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===ko||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===ko)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===Ko||n===jo||n===Zo||n===Jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`;class fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new pu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new sn({vertexShader:uv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pv extends Is{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new fv,p={},b=e.getContextAttributes();let E=null,M=null;const L=[],w=[],T=new Rt;let S=null;const x=new Xe;x.viewport=new Ae;const v=new Xe;v.viewport=new Ae;const y=[x,v],R=new Np;let P=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=L[H];return Q===void 0&&(Q=new to,L[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=L[H];return Q===void 0&&(Q=new to,L[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=L[H];return Q===void 0&&(Q=new to,L[H]=Q),Q.getHandSpace()};function D(H){const Q=w.indexOf(H.inputSource);if(Q===-1)return;const _t=L[Q];_t!==void 0&&(_t.update(H.inputSource,H.frame,l||o),_t.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let H=0;H<L.length;H++){const Q=w[H];Q!==null&&(w[H]=null,L[H].disconnect(Q))}P=null,A=null,m.reset();for(const H in p)delete p[H];t.setRenderTarget(E),d=null,f=null,u=null,s=null,M=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,It=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=b.stencil?rr:sr,It=b.stencil?ir:zi);const Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Wn(f.textureWidth,f.textureHeight,{format:Sn,type:ii,depthTexture:new fu(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Wn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(H){for(let Q=0;Q<H.removed.length;Q++){const _t=H.removed[Q],It=w.indexOf(_t);It>=0&&(w[It]=null,L[It].disconnect(_t))}for(let Q=0;Q<H.added.length;Q++){const _t=H.added[Q];let It=w.indexOf(_t);if(It===-1){for(let Gt=0;Gt<L.length;Gt++)if(Gt>=w.length){w.push(_t),It=Gt;break}else if(w[Gt]===null){w[Gt]=_t,It=Gt;break}if(It===-1)break}const yt=L[It];yt&&yt.connect(_t)}}const k=new B,j=new B;function it(H,Q,_t){k.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);const It=k.distanceTo(j),yt=Q.projectionMatrix.elements,Gt=_t.projectionMatrix.elements,ge=yt[14]/(yt[10]-1),F=yt[14]/(yt[10]+1),ce=(yt[9]+1)/yt[5],Zt=(yt[9]-1)/yt[5],at=(yt[8]-1)/yt[0],lt=(Gt[8]+1)/Gt[0],Ft=ge*at,xt=ge*lt,kt=It/(-at+lt),$t=kt*-at;if(Q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX($t),H.translateZ(kt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),yt[10]===-1)H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Xt=ge+kt,U=F+kt,C=Ft-$t,q=xt+(It-$t),Y=ce*F/U*Xt,nt=Zt*F/U*Xt;H.projectionMatrix.makePerspective(C,q,Y,nt,Xt,U),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ot(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,_t=H.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),R.near=v.near=x.near=Q,R.far=v.far=x.far=_t,(P!==R.near||A!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,A=R.far),R.layers.mask=H.layers.mask|6,x.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;const It=H.parent,yt=R.cameras;ot(R,It);for(let Gt=0;Gt<yt.length;Gt++)ot(yt[Gt],It);yt.length===2?it(R,x,v):R.projectionMatrix.copy(x.projectionMatrix),ht(H,R,It)};function ht(H,Q,_t){_t===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(_t.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ar*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(H){return p[H]};let Lt=null;function Yt(H,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;_t.length!==R.cameras.length&&(R.cameras.length=0,It=!0);for(let F=0;F<_t.length;F++){const ce=_t[F];let Zt=null;if(d!==null)Zt=d.getViewport(ce);else{const lt=u.getViewSubImage(f,ce);Zt=lt.viewport,F===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let at=y[F];at===void 0&&(at=new Xe,at.layers.enable(F),at.viewport=new Ae,y[F]=at),at.matrix.fromArray(ce.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ce.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),F===0&&(R.matrix.copy(at.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),It===!0&&R.cameras.push(at)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const F=u.getDepthInformation(_t[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<_t.length;F++){const ce=_t[F].camera;if(ce){let Zt=p[ce];Zt||(Zt=new pu,p[ce]=Zt);const at=u.getCameraImage(ce);Zt.sourceTexture=at}}}}for(let _t=0;_t<L.length;_t++){const It=w[_t],yt=L[_t];It!==null&&yt!==void 0&&yt.update(It,Q,l||o)}Lt&&Lt(H,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const J=new xu;J.setAnimationLoop(Yt),this.setAnimationLoop=function(H){Lt=H},this.dispose=function(){}}}const Pi=new si,mv=new be;function gv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,E,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),E=b.envMap,M=b.envMapRotation;E&&(m.envMap.value=E,Pi.copy(M),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(Pi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){const M=E.program;n.uniformBlockBinding(b,M)}function l(b,E){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));const L=E.program;n.updateUBOMapping(b,L);const w=t.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){const E=u();b.__bindingPointIndex=E;const M=i.createBuffer(),L=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const E=s[b.id],M=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,T=M.length;w<T;w++){const S=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,v=S.length;x<v;x++){const y=S[x];if(d(y,w,x,L)===!0){const R=y.__offset,P=Array.isArray(y.value)?y.value:[y.value];let A=0;for(let D=0;D<P.length;D++){const N=P[D],G=_(N);typeof N=="number"||typeof N=="boolean"?(y.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,R+A,y.__data)):N.isMatrix3?(y.__data[0]=N.elements[0],y.__data[1]=N.elements[1],y.__data[2]=N.elements[2],y.__data[3]=0,y.__data[4]=N.elements[3],y.__data[5]=N.elements[4],y.__data[6]=N.elements[5],y.__data[7]=0,y.__data[8]=N.elements[6],y.__data[9]=N.elements[7],y.__data[10]=N.elements[8],y.__data[11]=0):(N.toArray(y.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,E,M,L){const w=b.value,T=E+"_"+M;if(L[T]===void 0)return typeof w=="number"||typeof w=="boolean"?L[T]=w:L[T]=w.clone(),!0;{const S=L[T];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return L[T]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(b){const E=b.uniforms;let M=0;const L=16;for(let T=0,S=E.length;T<S;T++){const x=Array.isArray(E[T])?E[T]:[E[T]];for(let v=0,y=x.length;v<y;v++){const R=x[v],P=Array.isArray(R.value)?R.value:[R.value];for(let A=0,D=P.length;A<D;A++){const N=P[A],G=_(N),k=M%L,j=k%G.boundary,it=k+j;M+=j,it!==0&&L-it<G.storage&&(M+=L-it),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=G.storage}}}const w=M%L;return w>0&&(M+=L-w),b.__size=M,b.__cache={},this}function _(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){const E=b.target;E.removeEventListener("dispose",m);const M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class _v{constructor(t={}){const{canvas:e=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let L=!1;this._outputColorSpace=We;let w=0,T=0,S=null,x=-1,v=null;const y=new Ae,R=new Ae;let P=null;const A=new ae(0);let D=0,N=e.width,G=e.height,k=1,j=null,it=null;const ot=new Ae(0,0,N,G),ht=new Ae(0,0,N,G);let Lt=!1;const Yt=new du;let J=!1,H=!1;const Q=new be,_t=new B,It=new Ae,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ge(){return S===null?k:1}let F=n;function ce(I,W){return e.getContext(I,W)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){const W="webgl2";if(F=ce(W,I),F===null)throw ce(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Zt,at,lt,Ft,xt,kt,$t,Xt,U,C,q,Y,nt,et,Ct,gt,Dt,Bt,dt,vt,Ut,Tt,bt,Qt;function z(){Zt=new Rg(F),Zt.init(),Tt=new hv(F,Zt),at=new yg(F,Zt,t,Tt),lt=new cv(F,Zt),at.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),Ft=new Lg(F),xt=new K2,kt=new lv(F,Zt,lt,xt,at,Tt,Ft),$t=new Sg(M),Xt=new Ag(M),U=new Op(F),bt=new xg(F,U),C=new Cg(F,U,Ft,bt),q=new Dg(F,C,U,Ft),dt=new Ig(F,at,kt),gt=new bg(xt),Y=new Y2(M,$t,Xt,Zt,at,bt,gt),nt=new gv(M,xt),et=new Z2,Ct=new iv(Zt),Bt=new _g(M,$t,Xt,lt,q,d,c),Dt=new av(M,q,at),Qt=new vv(F,Ft,at,lt),vt=new Mg(F,Zt,Ft),Ut=new Pg(F,Zt,Ft),Ft.programs=Y.programs,M.capabilities=at,M.extensions=Zt,M.properties=xt,M.renderLists=et,M.shadowMap=Dt,M.state=lt,M.info=Ft}z();const mt=new pv(M,F);this.xr=mt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const I=Zt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Zt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(N,G,!1))},this.getSize=function(I){return I.set(N,G)},this.setSize=function(I,W,Z=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,G=W,e.width=Math.floor(I*k),e.height=Math.floor(W*k),Z===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(N*k,G*k).floor()},this.setDrawingBufferSize=function(I,W,Z){N=I,G=W,k=Z,e.width=Math.floor(I*Z),e.height=Math.floor(W*Z),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(y)},this.getViewport=function(I){return I.copy(ot)},this.setViewport=function(I,W,Z,tt){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,W,Z,tt),lt.viewport(y.copy(ot).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(ht)},this.setScissor=function(I,W,Z,tt){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,W,Z,tt),lt.scissor(R.copy(ht).multiplyScalar(k).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){lt.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){j=I},this.setTransparentSort=function(I){it=I},this.getClearColor=function(I){return I.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,Z=!0){let tt=0;if(I){let X=!1;if(S!==null){const pt=S.texture.format;X=pt===Pc||pt===Cc||pt===Rc}if(X){const pt=S.texture.type,Et=pt===ii||pt===zi||pt===nr||pt===ir||pt===Tc||pt===Ac,Nt=Bt.getClearColor(),At=Bt.getClearAlpha(),qt=Nt.r,Kt=Nt.g,Ht=Nt.b;Et?(g[0]=qt,g[1]=Kt,g[2]=Ht,g[3]=At,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=qt,_[1]=Kt,_[2]=Ht,_[3]=At,F.clearBufferiv(F.COLOR,0,_))}else tt|=F.COLOR_BUFFER_BIT}W&&(tt|=F.DEPTH_BUFFER_BIT),Z&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Bt.dispose(),et.dispose(),Ct.dispose(),xt.dispose(),$t.dispose(),Xt.dispose(),q.dispose(),bt.dispose(),Qt.dispose(),Y.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Bn),mt.removeEventListener("sessionend",Yc),Si.stop()};function Mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const I=Ft.autoReset,W=Dt.enabled,Z=Dt.autoUpdate,tt=Dt.needsUpdate,X=Dt.type;z(),Ft.autoReset=I,Dt.enabled=W,Dt.autoUpdate=Z,Dt.needsUpdate=tt,Dt.type=X}function ft(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ct(I){const W=I.target;W.removeEventListener("dispose",ct),Ot(W)}function Ot(I){te(I),xt.remove(I)}function te(I){const W=xt.get(I).programs;W!==void 0&&(W.forEach(function(Z){Y.releaseProgram(Z)}),I.isShaderMaterial&&Y.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,Z,tt,X,pt){W===null&&(W=yt);const Et=X.isMesh&&X.matrixWorld.determinant()<0,Nt=Fu(I,W,Z,tt,X);lt.setMaterial(tt,Et);let At=Z.index,qt=1;if(tt.wireframe===!0){if(At=C.getWireframeAttribute(Z),At===void 0)return;qt=2}const Kt=Z.drawRange,Ht=Z.attributes.position;let re=Kt.start*qt,pe=(Kt.start+Kt.count)*qt;pt!==null&&(re=Math.max(re,pt.start*qt),pe=Math.min(pe,(pt.start+pt.count)*qt)),At!==null?(re=Math.max(re,0),pe=Math.min(pe,At.count)):Ht!=null&&(re=Math.max(re,0),pe=Math.min(pe,Ht.count));const Te=pe-re;if(Te<0||Te===1/0)return;bt.setup(X,tt,Nt,Z,At);let Me,ve=vt;if(At!==null&&(Me=U.get(At),ve=Ut,ve.setIndex(Me)),X.isMesh)tt.wireframe===!0?(lt.setLineWidth(tt.wireframeLinewidth*ge()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(X.isLine){let Vt=tt.linewidth;Vt===void 0&&(Vt=1),lt.setLineWidth(Vt*ge()),X.isLineSegments?ve.setMode(F.LINES):X.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else X.isPoints?ve.setMode(F.POINTS):X.isSprite&&ve.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Vt=X._multiDrawStarts,Se=X._multiDrawCounts,le=X._multiDrawCount,rn=At?U.get(At).bytesPerElement:1,$i=xt.get(tt).currentProgram.getUniforms();for(let an=0;an<le;an++)$i.setValue(F,"_gl_DrawID",an),ve.render(Vt[an]/rn,Se[an])}else if(X.isInstancedMesh)ve.renderInstances(re,Te,X.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Se=Math.min(Z.instanceCount,Vt);ve.renderInstances(re,Te,Se)}else ve.render(re,Te)};function _e(I,W,Z){I.transparent===!0&&I.side===yn&&I.forceSinglePass===!1?(I.side=tn,I.needsUpdate=!0,gr(I,W,Z),I.side=bi,I.needsUpdate=!0,gr(I,W,Z),I.side=yn):gr(I,W,Z)}this.compile=function(I,W,Z=null){Z===null&&(Z=I),p=Ct.get(Z),p.init(W),E.push(p),Z.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==Z&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const tt=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pt=X.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Nt=pt[Et];_e(Nt,Z,X),tt.add(Nt)}else _e(pt,Z,X),tt.add(pt)}),p=E.pop(),tt},this.compileAsync=function(I,W,Z=null){const tt=this.compile(I,W,Z);return new Promise(X=>{function pt(){if(tt.forEach(function(Et){xt.get(Et).currentProgram.isReady()&&tt.delete(Et)}),tt.size===0){X(I);return}setTimeout(pt,10)}Zt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let de=null;function Xn(I){de&&de(I)}function Bn(){Si.stop()}function Yc(){Si.start()}const Si=new xu;Si.setAnimationLoop(Xn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(I){de=I,mt.setAnimationLoop(I),I===null?Si.stop():Si.start()},mt.addEventListener("sessionstart",Bn),mt.addEventListener("sessionend",Yc),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,W,S),p=Ct.get(I,E.length),p.init(W),E.push(p),Q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Yt.setFromProjectionMatrix(Q,Vn,W.reversedDepth),H=this.localClippingEnabled,J=gt.init(this.clippingPlanes,H),m=et.get(I,b.length),m.init(),b.push(m),mt.enabled===!0&&mt.isPresenting===!0){const pt=M.xr.getDepthSensingMesh();pt!==null&&Ta(pt,W,-1/0,M.sortObjects)}Ta(I,W,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(j,it),Gt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Gt&&Bt.addToRenderList(m,I),this.info.render.frame++,J===!0&&gt.beginShadows();const Z=p.state.shadowsArray;Dt.render(Z,I,W),J===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const pt=W.cameras;if(X.length>0)for(let Et=0,Nt=pt.length;Et<Nt;Et++){const At=pt[Et];jc(tt,X,I,At)}Gt&&Bt.render(I);for(let Et=0,Nt=pt.length;Et<Nt;Et++){const At=pt[Et];Kc(m,I,At,At.viewport)}}else X.length>0&&jc(tt,X,I,W),Gt&&Bt.render(I),Kc(m,I,W);S!==null&&T===0&&(kt.updateMultisampleRenderTarget(S),kt.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(M,I,W),bt.resetDefaultState(),x=-1,v=null,E.pop(),E.length>0?(p=E[E.length-1],J===!0&&gt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ta(I,W,Z,tt){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Yt.intersectsSprite(I)){tt&&It.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Q);const Et=q.update(I),Nt=I.material;Nt.visible&&m.push(I,Et,Nt,Z,It.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Yt.intersectsObject(I))){const Et=q.update(I),Nt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),It.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(I.matrixWorld).applyMatrix4(Q)),Array.isArray(Nt)){const At=Et.groups;for(let qt=0,Kt=At.length;qt<Kt;qt++){const Ht=At[qt],re=Nt[Ht.materialIndex];re&&re.visible&&m.push(I,Et,re,Z,It.z,Ht)}}else Nt.visible&&m.push(I,Et,Nt,Z,It.z,null)}}const pt=I.children;for(let Et=0,Nt=pt.length;Et<Nt;Et++)Ta(pt[Et],W,Z,tt)}function Kc(I,W,Z,tt){const X=I.opaque,pt=I.transmissive,Et=I.transparent;p.setupLightsView(Z),J===!0&&gt.setGlobalState(M.clippingPlanes,Z),tt&&lt.viewport(y.copy(tt)),X.length>0&&mr(X,W,Z),pt.length>0&&mr(pt,W,Z),Et.length>0&&mr(Et,W,Z),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function jc(I,W,Z,tt){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Wn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?dr:ii,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const pt=p.state.transmissionRenderTarget[tt.id],Et=tt.viewport||y;pt.setSize(Et.z*M.transmissionResolutionScale,Et.w*M.transmissionResolutionScale);const Nt=M.getRenderTarget(),At=M.getActiveCubeFace(),qt=M.getActiveMipmapLevel();M.setRenderTarget(pt),M.getClearColor(A),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),Gt&&Bt.render(Z);const Kt=M.toneMapping;M.toneMapping=yi;const Ht=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),J===!0&&gt.setGlobalState(M.clippingPlanes,tt),mr(I,Z,tt),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let pe=0,Te=W.length;pe<Te;pe++){const Me=W[pe],ve=Me.object,Vt=Me.geometry,Se=Me.material,le=Me.group;if(Se.side===yn&&ve.layers.test(tt.layers)){const rn=Se.side;Se.side=tn,Se.needsUpdate=!0,Zc(ve,Z,tt,Vt,Se,le),Se.side=rn,Se.needsUpdate=!0,re=!0}}re===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}M.setRenderTarget(Nt,At,qt),M.setClearColor(A,D),Ht!==void 0&&(tt.viewport=Ht),M.toneMapping=Kt}function mr(I,W,Z){const tt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pt=I.length;X<pt;X++){const Et=I[X],Nt=Et.object,At=Et.geometry,qt=Et.group;let Kt=Et.material;Kt.allowOverride===!0&&tt!==null&&(Kt=tt),Nt.layers.test(Z.layers)&&Zc(Nt,W,Z,At,Kt,qt)}}function Zc(I,W,Z,tt,X,pt){I.onBeforeRender(M,W,Z,tt,X,pt),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(M,W,Z,tt,I,pt),X.transparent===!0&&X.side===yn&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,M.renderBufferDirect(Z,W,tt,X,I,pt),X.side=bi,X.needsUpdate=!0,M.renderBufferDirect(Z,W,tt,X,I,pt),X.side=yn):M.renderBufferDirect(Z,W,tt,X,I,pt),I.onAfterRender(M,W,Z,tt,X,pt)}function gr(I,W,Z){W.isScene!==!0&&(W=yt);const tt=xt.get(I),X=p.state.lights,pt=p.state.shadowsArray,Et=X.state.version,Nt=Y.getParameters(I,X.state,pt,W,Z),At=Y.getProgramCacheKey(Nt);let qt=tt.programs;tt.environment=I.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(I.isMeshStandardMaterial?Xt:$t).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,qt===void 0&&(I.addEventListener("dispose",ct),qt=new Map,tt.programs=qt);let Kt=qt.get(At);if(Kt!==void 0){if(tt.currentProgram===Kt&&tt.lightsStateVersion===Et)return Qc(I,Nt),Kt}else Nt.uniforms=Y.getUniforms(I),I.onBeforeCompile(Nt,M),Kt=Y.acquireProgram(Nt,At),qt.set(At,Kt),tt.uniforms=Nt.uniforms;const Ht=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),Qc(I,Nt),tt.needsLights=ku(I),tt.lightsStateVersion=Et,tt.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=Kt,tt.uniformsList=null,Kt}function Jc(I){if(I.uniformsList===null){const W=I.currentProgram.getUniforms();I.uniformsList=ta.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Qc(I,W){const Z=xt.get(I);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function Fu(I,W,Z,tt,X){W.isScene!==!0&&(W=yt),kt.resetTextureUnits();const pt=W.fog,Et=tt.isMeshStandardMaterial?W.environment:null,Nt=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Cs,At=(tt.isMeshStandardMaterial?Xt:$t).get(tt.envMap||Et),qt=tt.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ht=!!Z.morphAttributes.position,re=!!Z.morphAttributes.normal,pe=!!Z.morphAttributes.color;let Te=yi;tt.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Te=M.toneMapping);const Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ve=Me!==void 0?Me.length:0,Vt=xt.get(tt),Se=p.state.lights;if(J===!0&&(H===!0||I!==v)){const $e=I===v&&tt.id===x;gt.setState(tt,I,$e)}let le=!1;tt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Se.state.version||Vt.outputColorSpace!==Nt||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==At||tt.fog===!0&&Vt.fog!==pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==gt.numPlanes||Vt.numIntersection!==gt.numIntersection)||Vt.vertexAlphas!==qt||Vt.vertexTangents!==Kt||Vt.morphTargets!==Ht||Vt.morphNormals!==re||Vt.morphColors!==pe||Vt.toneMapping!==Te||Vt.morphTargetsCount!==ve)&&(le=!0):(le=!0,Vt.__version=tt.version);let rn=Vt.currentProgram;le===!0&&(rn=gr(tt,W,X));let $i=!1,an=!1,Ns=!1;const we=rn.getUniforms(),pn=Vt.uniforms;if(lt.useProgram(rn.program)&&($i=!0,an=!0,Ns=!0),tt.id!==x&&(x=tt.id,an=!0),$i||v!==I){lt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",I.projectionMatrix),we.setValue(F,"viewMatrix",I.matrixWorldInverse);const Je=we.map.cameraPosition;Je!==void 0&&Je.setValue(F,_t.setFromMatrixPosition(I.matrixWorld)),at.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&we.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,an=!0,Ns=!0)}if(X.isSkinnedMesh){we.setOptional(F,X,"bindMatrix"),we.setOptional(F,X,"bindMatrixInverse");const $e=X.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),we.setValue(F,"boneTexture",$e.boneTexture,kt))}X.isBatchedMesh&&(we.setOptional(F,X,"batchingTexture"),we.setValue(F,"batchingTexture",X._matricesTexture,kt),we.setOptional(F,X,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",X._indirectTexture,kt),we.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",X._colorsTexture,kt));const mn=Z.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&dt.update(X,Z,rn),(an||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,we.setValue(F,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(pn.envMap.value=At,pn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(pn.envMapIntensity.value=W.environmentIntensity),an&&(we.setValue(F,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&Ou(pn,Ns),pt&&tt.fog===!0&&nt.refreshFogUniforms(pn,pt),nt.refreshMaterialUniforms(pn,tt,k,G,p.state.transmissionRenderTarget[I.id]),ta.upload(F,Jc(Vt),pn,kt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ta.upload(F,Jc(Vt),pn,kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&we.setValue(F,"center",X.center),we.setValue(F,"modelViewMatrix",X.modelViewMatrix),we.setValue(F,"normalMatrix",X.normalMatrix),we.setValue(F,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const $e=tt.uniformsGroups;for(let Je=0,Aa=$e.length;Je<Aa;Je++){const wi=$e[Je];Qt.update(wi,rn),Qt.bind(wi,rn)}}return rn}function Ou(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function ku(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,W,Z){const tt=xt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),xt.get(I.texture).__webglTexture=W,xt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Z,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){const Z=xt.get(I);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};const Bu=F.createFramebuffer();this.setRenderTarget=function(I,W=0,Z=0){S=I,w=W,T=Z;let tt=!0,X=null,pt=!1,Et=!1;if(I){const At=xt.get(I);if(At.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(F.FRAMEBUFFER,null),tt=!1;else if(At.__webglFramebuffer===void 0)kt.setupRenderTarget(I);else if(At.__hasExternalTextures)kt.rebindTextures(I,xt.get(I.texture).__webglTexture,xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ht=I.depthTexture;if(At.__boundDepthTexture!==Ht){if(Ht!==null&&xt.has(Ht)&&(I.width!==Ht.image.width||I.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(I)}}const qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Et=!0);const Kt=xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?X=Kt[W][Z]:X=Kt[W],pt=!0):I.samples>0&&kt.useMultisampledRTT(I)===!1?X=xt.get(I).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[Z]:X=Kt,y.copy(I.viewport),R.copy(I.scissor),P=I.scissorTest}else y.copy(ot).multiplyScalar(k).floor(),R.copy(ht).multiplyScalar(k).floor(),P=Lt;if(Z!==0&&(X=Bu),lt.bindFramebuffer(F.FRAMEBUFFER,X)&&tt&&lt.drawBuffers(I,X),lt.viewport(y),lt.scissor(R),lt.setScissorTest(P),pt){const At=xt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,Z)}else if(Et){const At=W;for(let qt=0;qt<I.textures.length;qt++){const Kt=xt.get(I.textures[qt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+qt,Kt.__webglTexture,Z,At)}}else if(I!==null&&Z!==0){const At=xt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,Z)}x=-1},this.readRenderTargetPixels=function(I,W,Z,tt,X,pt,Et,Nt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At){lt.bindFramebuffer(F.FRAMEBUFFER,At);try{const qt=I.textures[Nt],Kt=qt.format,Ht=qt.type;if(!at.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-tt&&Z>=0&&Z<=I.height-X&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt),F.readPixels(W,Z,tt,X,Tt.convert(Kt),Tt.convert(Ht),pt))}finally{const qt=S!==null?xt.get(S).__webglFramebuffer:null;lt.bindFramebuffer(F.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(I,W,Z,tt,X,pt,Et,Nt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At)if(W>=0&&W<=I.width-tt&&Z>=0&&Z<=I.height-X){lt.bindFramebuffer(F.FRAMEBUFFER,At);const qt=I.textures[Nt],Kt=qt.format,Ht=qt.type;if(!at.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt),F.readPixels(W,Z,tt,X,Tt.convert(Kt),Tt.convert(Ht),0);const pe=S!==null?xt.get(S).__webglFramebuffer:null;lt.bindFramebuffer(F.FRAMEBUFFER,pe);const Te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ff(F,Te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.deleteBuffer(re),F.deleteSync(Te),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,Z=0){const tt=Math.pow(2,-Z),X=Math.floor(I.image.width*tt),pt=Math.floor(I.image.height*tt),Et=W!==null?W.x:0,Nt=W!==null?W.y:0;kt.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Et,Nt,X,pt),lt.unbindTexture()};const zu=F.createFramebuffer(),Gu=F.createFramebuffer();this.copyTextureToTexture=function(I,W,Z=null,tt=null,X=0,pt=null){pt===null&&(X!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let Et,Nt,At,qt,Kt,Ht,re,pe,Te;const Me=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(Z!==null)Et=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,qt=Z.min.x,Kt=Z.min.y,Ht=Z.isBox3?Z.min.z:0;else{const mn=Math.pow(2,-X);Et=Math.floor(Me.width*mn),Nt=Math.floor(Me.height*mn),I.isDataArrayTexture?At=Me.depth:I.isData3DTexture?At=Math.floor(Me.depth*mn):At=1,qt=0,Kt=0,Ht=0}tt!==null?(re=tt.x,pe=tt.y,Te=tt.z):(re=0,pe=0,Te=0);const ve=Tt.convert(W.format),Vt=Tt.convert(W.type);let Se;W.isData3DTexture?(kt.setTexture3D(W,0),Se=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(kt.setTexture2DArray(W,0),Se=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(W,0),Se=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const le=F.getParameter(F.UNPACK_ROW_LENGTH),rn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),$i=F.getParameter(F.UNPACK_SKIP_PIXELS),an=F.getParameter(F.UNPACK_SKIP_ROWS),Ns=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ht);const we=I.isDataArrayTexture||I.isData3DTexture,pn=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){const mn=xt.get(I),$e=xt.get(W),Je=xt.get(mn.__renderTarget),Aa=xt.get($e.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Je.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Aa.__webglFramebuffer);for(let wi=0;wi<At;wi++)we&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,X,Ht+wi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.get(W).__webglTexture,pt,Te+wi)),F.blitFramebuffer(qt,Kt,Et,Nt,re,pe,Et,Nt,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||xt.has(I)){const mn=xt.get(I),$e=xt.get(W);lt.bindFramebuffer(F.READ_FRAMEBUFFER,zu),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gu);for(let Je=0;Je<At;Je++)we?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,X,Ht+Je):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,X),pn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,pt,Te+Je):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,pt),X!==0?F.blitFramebuffer(qt,Kt,Et,Nt,re,pe,Et,Nt,F.COLOR_BUFFER_BIT,F.NEAREST):pn?F.copyTexSubImage3D(Se,pt,re,pe,Te+Je,qt,Kt,Et,Nt):F.copyTexSubImage2D(Se,pt,re,pe,qt,Kt,Et,Nt);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Se,pt,re,pe,Te,Et,Nt,At,ve,Vt,Me.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,pt,re,pe,Te,Et,Nt,At,ve,Me.data):F.texSubImage3D(Se,pt,re,pe,Te,Et,Nt,At,ve,Vt,Me):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,re,pe,Et,Nt,ve,Vt,Me.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,re,pe,Me.width,Me.height,ve,Me.data):F.texSubImage2D(F.TEXTURE_2D,pt,re,pe,Et,Nt,ve,Vt,Me);F.pixelStorei(F.UNPACK_ROW_LENGTH,le),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,rn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$i),F.pixelStorei(F.UNPACK_SKIP_ROWS,an),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ns),pt===0&&W.generateMipmaps&&F.generateMipmap(Se),lt.unbindTexture()},this.initRenderTarget=function(I){xt.get(I).__webglFramebuffer===void 0&&kt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?kt.setTextureCube(I,0):I.isData3DTexture?kt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?kt.setTexture2DArray(I,0):kt.setTexture2D(I,0),lt.unbindTexture()},this.resetState=function(){w=0,T=0,S=null,lt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function wu(){const i=new Float32Array(13800);for(let s=0;s<i.length;s++)i[s]=Math.random();const t=new Le;t.setAttribute("position",new dn(i,3));const e=new sn({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0}},vertexShader:`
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
    }`}),n=new fp(t,e);return n.frustumCulled=!1,n.renderOrder=7,n}function xv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=vh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=vh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function vh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new dn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Xs=new B;function vn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xs.copy(t),Xs[n]=0,Xs.normalize();const l=.5*o/(o+a),h=1-Xs.angleTo(i)/c;return Math.sign(Xs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Gc extends Hi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new B,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[b+0]=vn(_,l,"z","y",r,n),d[b+1]=1-vn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[b+0]=1-vn(_,l,"z","y",r,n),d[b+1]=1-vn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[b+0]=1-vn(_,l,"x","z",r,t),d[b+1]=vn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[b+0]=1-vn(_,l,"x","z",r,t),d[b+1]=1-vn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[b+0]=1-vn(_,l,"x","y",r,t),d[b+1]=1-vn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[b+0]=vn(_,l,"x","y",r,t),d[b+1]=1-vn(_,l,"y","x",r,e);break}}static fromJSON(t){return new Gc(t.width,t.height,t.depth,t.segments,t.radius)}}function Ee(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new pp(n);return s.colorSpace=We,s.anisotropy=4,s}function zt(i,t){return new xa({color:i,map:t||null,side:yn})}function Wt(i,t,e,n=0,s=0,r=0){const o=new qe(t,e);return i.add(o),o.position.set(n,s,r),o}function $(i,t,e,n,s,r,o,a,c=0){return Wt(i,c?new Gc(r,o,a,2,c):new Hi(r,o,a),t,e,n,s)}function ze(i,t,e,n,s,r,o){return Wt(i,new Vi(r,o),t,e,n,s)}function Gi(i){const t=new Map;for(const e of[...i.children]){if(!(e instanceof qe))continue;const n=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new oe(new Float32Array(2*s.attributes.position.count),2)),n.push(s),t.set(e.material,n),i.remove(e)}t.forEach((e,n)=>{const s=xv(e);Wt(i,s,n);for(const r of e)r.dispose()})}const Mv=Ee(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);for(const[e,n]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});function ke(i,t,e,n,s,r,o,a=1){const c=new ha(new Uc({map:Mv,color:t,opacity:a,transparent:!0,depthWrite:!1,blending:aa}));return c.position.set(e,n,s),c.scale.set(r,o,1),i.add(c),c}function Eu(){const i=new Uint8Array(1048576);let t=877;for(let n=0;n<i.length;n++)t=Math.imul(t,1664525)+1013904223|0,i[n]=t>>>24;const e=new cp(i,512,512,Sn);return e.wrapS=e.wrapT=ni,e.magFilter=In,e.minFilter=_i,e.generateMipmaps=!0,e.needsUpdate=!0,e}const uc={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function yv(i){const{square:t,hatch:e,low:n}=i;return zt(16777215,Ee(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((a,c)=>r.addColorStop(c/6,a)),s.fillStyle=r,s.fillRect(0,0,512,128),i.vintage){const a=i.id==="shiden"||i.id==="kiri"?2:1;for(let c=0;c<a;c++){s.fillStyle="#141827",s.fillRect(403/a*c+5,9,403/a-4,110);const l=i.id==="nagi",h=s.createLinearGradient(0,16,0,112);(l?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((u,f)=>h.addColorStop(f/3,u)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=l?"#ff8211":"#ffeab3",s.fillRect(403/a*c+16,21,403/a-27,85),s.fillStyle=l?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/a*(c+.5),62,68/a,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let c=0;c<512;c+=8)s.fillRect(c,0,2,128);return}if(i.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const a=i.id==="guren"?4:i.id==="tsuki"?2:3;for(let c=0;c<a;c++){const l=320/a,h=76+c*l;s.fillStyle="#183652",s.fillRect(h,12,l-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,l-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,l-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(i.id==="sora"||i.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const o=n?3:2;for(let a=0;a<o;a++){const c=16+404*(a+.5)/o,l=404/o*.46,h=a===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(c-l,11,l*2,104,t?7:39),s.fill(),s.save(),s.translate(c,64),s.scale(t?1.49:e?1.26:1.13,1);const u=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,d])=>u.addColorStop(+f,String(d))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=u,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let a=0;a<9;a++)s.fillStyle=a%2?"#ff9a20":"#ffce7f",s.fillRect(436+a*7,15,6,93);s.fillStyle="#ffffff25";for(let a=0;a<508;a+=6)s.fillRect(a,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function bv(){const i=Ee(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return zt(16777215,i)}const Hc=new lc().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Hc.wrapS=ni;const Tu=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,K=(i,t,e)=>i+(t-i)*e,Pe=(i,t,e)=>Uf.smoothstep(e,i,t);function Au(i,t,e){return[K(i[0],t[0],e),K(i[1],t[1],e),K(i[2],t[2],e)]}function St(i,t=0,e=0,n=0){return[i[0]+t,i[1]+e,i[2]+n]}function ye(i){const t=i.slice(1).map(([n,s],r)=>(s-i[r][1])/(n-i[r][0])),e=i.map((n,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],o=t[s];return r*o<=0?0:2*r*o/(r+o)});return n=>{const s=i.findIndex(h=>h[0]>=n);if(s<1)return i[s===0?0:i.length-1][1];const[r,o]=i[s-1],[a,c]=i[s],l=(n-r)/(a-r);return K(o,c,l*l*(3-2*l))+(a-r)*l*(1-l)*((1-l)*e[s-1]-l*e[s])}}function st(i,t,e,n,s){const r=[],o=[],a=[];for(let l=0;l<=n;l++)for(let h=0;h<=e;h++){const u=h/e,f=l/n;if(r.push(...s(u,f)),o.push(u,f),h<e&&l<n){const d=l*(e+1)+h,g=d+e+1;a.push(d,d+1,g,g,d+1,g+1)}}const c=new Le;return c.setAttribute("position",new oe(r,3)),c.setAttribute("uv",new oe(o,2)),c.setIndex(a),c.computeVertexNormals(),Wt(i,c,t)}function ut(i,t,e,n,s){const r=new gu(Array.from({length:e+1},(o,a)=>new B(...s(a/e))));Wt(i,new kc(r,e,n,4,!1),t)}function ms(i,t,e){const n=e==="glass"||e==="windshield";return new sn({side:yn,uniforms:{garage:{value:Hc},studio:{value:!1},base:{value:new ae(i)},city:{value:t}},defines:{IS_GLASS:Number(n),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      ${Tu}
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
      }`})}function ea(i,t,e,n,s,r=.012){st(i,e,13,6,n);for(const o of[0,1,2,3])st(i,t,11,3,(c,l)=>{const h=(l-.3)*r*1.5;let[u,f]=[[c,-h],[1+h,c],[c,1+h],[-h,c]][o];return St(n(u,f),0,0,s*(.002+.013*Math.sin(Math.PI*l)))})}function Sv(i,t,e,n){const{snout:s,modern:r,gt:o,id:a,open:c,hatch:l,square:h,vintage:u,low:f,touring:d}=t,{paint:g,metal:_,trim:m,smoke:p}=e,b=a==="guren"||a==="enrai"||a==="hayate",E=a==="ibuki",M=a==="hakurei"||a==="kagero",L=(w,T)=>{const S=w*2-1,x=b?.496+.102*Math.sin(T*2.68):d?.491-.084*T:c?.455-.113*(1-T)**2:M?.552-.069*T:l?.406+.082*T:.518-.046*T,v=b?.015*S*S:c?.058*S*S:.006*S*S,y=b?.176:M?.19:.204,R=b?.511:c?.467:M?.456:u?.388:.43;return s(x*S*(1-(c?.128:.044)*(2*T-1)**6),K(y,R,T)+v*(1-.63*T),.018)};ea(i,o||c?m:g,n,L,-1,.031);for(let w=0;w<(u?3:5);w++)st(i,b?p:m,16,1,(T,S)=>St(L(T,.146+.138*w+.028*S),0,0,-.011));if(!f&&!b){const w=(T,S)=>{const x=uc[a]?uc[a][0]-.064:E?.307:d?.285:M?.244:l?.189:.246;return s((2*T-1)*(x+.041*S),.535+(d?.148:h?.124:.092)*S,.013)};if(ea(i,d?_:m,n,w,-1,.062),d&&!u)for(let T=0;T<10;T++)st(i,_,2,4,(S,x)=>St(w(.055+T*.097+.009*S,x),0,0,-.009));for(const T of[-1,1])$(i,_,.014*T,.587,-2.152,.018,.068,.021,.005).rotation.z=T*-.46}for(const w of[-1,1]){const T=(S,x)=>{const v=b?K(.555+.119*x,.922-.022*x,S):c?K(.563+.089*x,.814+.036*x,S):K(.578+.039*x,.866-.027*x,S),y=b?.181+.241*x+.061*S:E?.211+.234*x:.23+.158*x+.026*S;return s(w*(v-.018*(2*S-1)*(2*x-1)**4),y,.019)};if(ea(i,b?m:g,n,T,-1,.052),b||r||c)for(let S=0;S<(c?1:3);S++)st(i,S===2&&r?_:m,9,3,(x,v)=>St(T(x,(c?.54:.22+S*.256)+.069*v),0,0,-.015-.022*v));else{const S=E?.076:u?.035:.042,x=T(.522,.481);for(const[v,y]of[m,_,p].entries()){const R=Wt(i,new Tn(S*(1-v*.143),16,9),y,...St(x,0,0,.008-v*.011));R.scale.z=.52}}(o||r)&&st(i,m,16,5,(S,x)=>s(w*(.451+.534*S),.12+.046*x+.06*S**4,.045+.009*Math.sin(x*Math.PI)))}if(st(i,m,34,3,(w,T)=>s((2*w-1)*.99,.122+.036*T,o?.042:.017)),h&&!t.design)for(const w of[-1,1])for(let T=0;T<4;T++)st(i,m,4,2,(S,x)=>St(t.top(w*(.23+S*.23),-1.57+T*.08+x*.046),0,.006))}function wv(i,t,e,n,s,r,o,a){const c=(l,h)=>{for(let u=1;u<h.length;u++){const[f,d]=h[u-1],[g,_]=h[u];st(i,l,24,1,(m,p)=>{const b=Math.PI*m*2,E=r*K(f,g,p);return[e+E*Math.cos(b)*o,n+E*Math.sin(b),s+K(d,_,p)+.011*Math.sin(b)]})}};c(t.trim,[[.91,-.176],[1,-.031]]),c(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),c(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),a&&c(t.smoke,[[1.006,-.029],[1.007,-.012]])}function Ev(i,t,e,n){const{id:s,modern:r,gt:o,tail:a,touring:c,vintage:l,hatch:h}=t,{metal:u,trim:f,paint:d,black:g,light:_}=e,m=s==="guren"||s==="enrai",p=m||s==="hayate"||s==="tsuki",b=s==="guren",E=s==="momo",M=!E&&!l&&(r||m||t.gold||s==="homura"||s==="yoimi"),L=b?.046:r?.048:o?.061:l?.037:.049,w=l?.158:p?.212:.165,T=E?.08:b?.625:c?.637:p?.653:.591;if(p||E){const S=y=>{const R=Math.abs(y);return m?.26+.125*R**2+.095*R**8:r?.219+.144*R*R:E?.298-.106*R*R:.205+.082*R*R},x=(y,R)=>{const P=y*2-1;return a(P*(.946-.026*R),K(.114,S(P),R),.018)};st(i,f,38,9,x),ut(i,g,38,.007,y=>x(y,1)),(m||s==="hayate")&&(ut(i,d,34,.009,y=>St(x(y,.917),0,0,.006)),$(i,g,0,.18,2.206,.205,.07,.019,.008),E||$(i,_,0,.193,2.223,.145,.035,.013,.004));const v=E?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const y of v)st(i,f,10,5,(R,P)=>{const A=Math.PI*2*R;return[y*(1.158-.158*P)+.011*Math.sin(A),.086+P*(m?.149:.119),2.164+.126*Math.cos(A)-.026*P]})}(c||l)&&ut(i,u,39,.007,S=>a((S*2-1)*.969,.538,.01));for(const S of[-1,1]){if((!h||r)&&!l){const R=(P,A)=>{const D=m?.638+.215*P:.585+.224*P;return a(S*D,(m?.448:r?.386:.324)+.026*A+(m?.029:.008)*P,.023)};if(m){const P=(A,D)=>a(S*(.596+.263*A+.035*D),.361+(m?.143:.115)*D+.027*A,.018);ea(i,f,n,P,1,.053);for(let A=0;A<2;A++)st(i,f,8,2,(D,N)=>St(P(D,.216+A*.221+N*.075),0,0,.016))}st(i,g,10,2,R),st(i,_,9,1,(P,A)=>St(R(.047+.911*P,.164+.67*A),0,0,.003))}if(!E&&S>0&&!M)continue;const x=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,v=b?.147:L*x+.026,y=S*T;st(i,g,26,3,(R,P)=>{const A=2*Math.PI*R,D=y+Math.cos(A)*v*P;return a(D/(t.square?.904:.879),w+Math.sin(A)*(L+.026)*P,.025)});for(const R of b?[-.065,.065]:[0])wv(i,e,y+R,w,a((y+R)/.901,w)[2]+.085,L,x,m||o)}return{x:-T,y:w,twin:M||E}}function Tv(i,t,e){const{id:n,open:s,top:r,tail:o,side:a,snout:c,vintage:l,modern:h,wb:u,front:f,hatch:d}=t,{paint:g,trim:_,metal:m,black:p,smoke:b,light:E}=e,M=-1,L=u+.294;ut(i,_,24,.0029,S=>{const x=S*2*Math.PI,v=y=>l?Math.sign(y)*Math.abs(y)**.48:y;return St(a(M,L+.099*v(Math.cos(x)),.742+.066*v(Math.sin(x))),-.006)});for(const S of[-1,1]){ut(i,_,12,.003,v=>St(a(S,K(-1.836,-1.582,v),.548+v*.053),S*.004));const x=a(S,-.985,.659);h?$(i,m,1.026*S,.91,-.764,.115,.012,.019,.005).rotation.y=S*.245:($(i,_,...x,.025,.041,.093,.012),$(i,l?zt(13986069):m,...St(x,.011*S),.015,.028,.077,.009)),d&&ut(i,_,23,.004,v=>o(S*(.582+.112*v),.569+v*.331,.006))}const T=n==="fuji"||n==="shiden";if(s){st(i,_,28,13,(x,v)=>St(r((2*x-1)*(.92-.14*v**5),K(f+.052,.743,v)),0,.009)),$(i,p,0,.914,.184,1.308,.069,.858,.033),$(i,_,0,.941,f+.131,1.25,.067,.139,.024);const S=Wt(i,new En(.129,.013,5,23),p,.364,.963,-.018);S.rotation.x=-.298;for(const x of[-1,1])$(i,_,x*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,$(i,p,x*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,$(i,g,x*.369,1.079,.457,.27,.042,.039,.009),ut(i,n==="reika"?_:m,22,.026,y=>[x*.365+.183*Math.cos(y*Math.PI),.927+.312*Math.sin(y*Math.PI),.512]),st(i,b,8,14,(y,R)=>St(r(x*K(.991,.804,R),K(-1.035+.725*R,f+.044,y)),x*.013,.014)),Wt(i,new Tn(1,18,8),n==="reika"?g:_,x*.365,.88,.694).scale.set(.238,.149,.323);ut(i,_,24,.024,x=>St(r((2*x-1)*.802,f+.029),0,.014)),ut(i,E,12,.012,x=>St(r((2*x-1)*.249,.928),0,.012))}if(l){const S=n==="kiri",x=T?m:_;for(const v of[-1,1]){const y=u-t.archR-.002,R=u+t.archR+.002;for(const[P,A]of[[-1.84,-R],[-y,y],[R,1.84]]){const D=(N,G,k,j)=>st(i,N,21,4,(it,ot)=>St(a(v,K(P,A,it),K(G,k,ot)),v*j*(1-.97*Math.pow(Math.abs(K(P,A,it))/1.84,40))));S&&D(_,.145,.438,.013),D(_,S?.428:.405,S?.479:.467,.02),D(x,.445,.454,.023),(n==="shiden"||S||n==="anzu")&&D(S?_:m,.49,.508,.012),S&&P===-y&&D(_,.126,.239,.047)}if(n==="shiden"||n==="kiri")for(let P=0;P<4;P++)st(i,_,7,3,(A,D)=>{const N=K(.63,1.027,A)-.243*D;return St(r(v*(.97-.032*P-.022*D),N-.07*P),v*.025,.012)})}for(const v of[o,c]){const y=(R,P,A,D)=>st(i,R,70,6,(N,G)=>St(v(N*2-1,K(P,A,G),D),.003*(N*2-1)));y(_,.411,.479,.012),y(x,.452,.468,.016),S&&y(_,.145,.441,.009)}if(T){for(let v=0;v<3;v++)st(i,m,12,1,(y,R)=>c((2*y-1)*.232,.546+v*.036+.01*R,.021));ut(i,m,36,.009,v=>o((v*2-1)*.97,.559,.013))}if(n==="nagi"){const v=zt(15006207);for(const y of[-1,1]){const R=.556*y;$(i,_,R,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,$(i,g,R,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,$(i,m,R,.839,-1.903,.305,.124,.033,.011),$(i,v,R,.839,-1.926,.273,.097,.019,.008)}for(let y=0;y<8;y++){const R=.528+.135*y;st(i,_,22,3,(P,A)=>St(r((2*P-1)*.733,R+A*.098),0,.028+.009*A))}for(const y of[-1,1])ut(i,_,20,.014,R=>St(r(.733*y,.528+1.044*R),0,.03))}}if(n==="seto")for(const S of[-1,1]){ut(i,m,28,.021,x=>St(r(S*.656,K(-.54,1.348,x)),0,.016+.075*Math.sin(x*Math.PI)**.4));for(const x of[-.491,.453,1.29])$(i,_,...r(S*.656,x),.067,.123,.142,.015)}if(n==="ibuki"){$(i,g,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,$(i,_,0,.88,-1.71,.61,.087,.032,.012);for(const S of[-.228,-.075,.075,.228])$(i,p,S,.881,-1.731,.135,.066,.012,.004)}if(n==="enrai"){st(i,_,32,12,(S,x)=>St(r((2*S-1)*(.667+.077*x),K(-1.84,-1.142,x)),0,.008));for(const S of[-1,1])for(let x=0;x<4;x++){const v=-1.65+.091*x;st(i,p,8,3,(y,R)=>St(r(S*(.256+.295*y),v+.051*R-.047*y),0,.017)),st(i,_,8,1,(y,R)=>St(r(S*(.256+.295*y),v+.026*R-.047*y),0,.026+.015*R))}}if(h||n==="enrai"){for(const S of[-1,1]){if(n==="enrai"){const x=(v,y)=>{const R=.583+.227*v+.103*(1-y),P=.321+.236*y+.075*v-.051*v*(1-y);return St(a(S,R,P),S*(.011+.046*y*v))};st(i,_,16,8,x),ut(i,g,18,.018,v=>x(v,1)),ut(i,g,12,.015,v=>x(1,v));for(let v=0;v<3;v++)st(i,p,9,3,(y,R)=>St(x(y,.21+.196*v+.079*R),S*(.005+.013*R)))}else if(n==="guren"||n==="tsuki"){const x=(v,y)=>St(a(S,-.859+v*(n==="tsuki"?.342:.214)+.026*y,.674+.045*y-.024*v+.01*y*v),S*.016);st(i,_,12,5,x),ut(i,m,13,.006,v=>x(v,.922)),ut(i,b,13,.006,v=>x(v,.415))}t.gt&&st(i,_,20,4,(x,v)=>St(a(S,(x*2-1)*(u-.391),.113+.068*v+.105*v*x**6),.06*S)),n==="guren"&&st(i,g,16,1,(x,v)=>St(a(S,(x*2-1)*.89,.119+.012*v),.064*S))}t.gt&&st(i,_,34,5,(S,x)=>c((2*S-1)*.98,.106+.043*x,.048)),!d&&!s&&st(i,_,14,6,(S,x)=>{const v=S*Math.PI*2;return[.037*Math.sin(v)*(1-x),t.roof-.043+.107*x,t.rear-.124+.135*Math.cos(v)*(1-x)+.087*x]}),(n==="guren"||n==="tsuki")&&st(i,E,28,2,(S,x)=>o((2*S-1)*.298,.699+x*.014,.022))}}function Av(i,t){const e=new De;i.add(e);const n=.365;$(e,t.trim,n,.975,.205,.406,.19,.178,.07);for(const a of[-1,1])ut(e,t.trim,9,.044,c=>[n+a*(.183-.065*c),1.023-.049*Math.sin(c*Math.PI),.218-.212*c]),$(e,t.black,n+a*.112,1.023,.01,.058,.072,.064,.021);const s=zt(14805227);Wt(e,new Tn(1,24,14),t.metal,n,1.171,.173).scale.set(.132,.146,.152),Wt(e,new Tn(1,20,10),t.smoke,n,1.167,.119).scale.set(.135,.076,.128);for(const[a,c,l]of[[-.01,.104,t.trim],[.103,.115,t.paint],[.252,.05,s]])st(e,l,26,3,(h,u)=>{const f=h*Math.PI*2,d=a+u*c;return[n+.134*Math.cos(f)*Math.cos(d),1.171+.148*Math.sin(d),.173+.154*Math.sin(f)*Math.cos(d)]});return e}const Ru={shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.394,.561,1.12,1.333],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}};function Rv(i,t,e){const{front:n,rear:s,rearBase:r,roof:o,top:a,glassInset:c,doors:l,hatch:h,vintage:u,touring:f,modern:d}=t,{paint:g,trim:_,metal:m,black:p,window:b,backlight:E}=e,M=c+.012,L=.992,w=(A,D)=>A?r-.025-.065*D*D:-1.111+.078*D*D,T=(A,D)=>A?s-.069*D*D:n+.076*D*D,S=A=>K(M-.012,M-.046,A),x=f||u,v=(A,D,N=.009)=>ut(i,A,24,N,D);for(const A of[!1,!0]){const D=A?1:-1,N=S(0),G=w(A,1),k=(j,it)=>{const ot=2*j-1;return a(S(it)*ot,K(w(A,ot),T(A,ot),it))};st(i,g,52,19,(j,it)=>{const ot=2*j-1;return a(ot,K(D*1.84,w(A,Math.min(1,Math.abs(ot)/N)),it))}),st(i,A?E:b,28,12,k),v(_,j=>k(j,0),.016),v(_,j=>k(j,1),.013);for(const j of[-1,1])st(i,g,5,14,(it,ot)=>a(j*K(S(ot),M,it),K(G,T(A,1),ot))),v(_,it=>k((j+1)/2,it),.009),x&&v(m,it=>St(k((j+1)/2,it),.009*j,.005),.004);if(A)h&&(ut(i,_,12,.012,j=>St(k(.426+.321*j,.108+.058*j),0,.007,.016)),$(i,_,...St(k(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const j of[0,.418])ut(i,_,12,.008,it=>St(k(.037+j+it*.401,.049+.053*it),0,.008)),ut(i,_,6,.01,it=>St(k(.095+j+it*.226,.017+.066*it),0,.007))}const y=S(1);st(i,g,38,17,(A,D)=>{const N=M*(2*A-1),G=Math.min(1,Math.abs(N)/y);return a(N,K(T(!1,G),T(!0,G),D))});for(const A of[-1,1]){const D=w(!1,1),N=w(!0,1),G=ot=>K(-.946,n+.141,ot)+.063*ot**6,k=ot=>K(Math.min(N-(l?.127:.2),h?1.58:l?1.26:1.118),s-(h?.066:.142),ot)-.066*ot**6,j=(ot,ht)=>a(A*K(L,M,ht),ot),it=(ot,ht)=>j(K(G(ht),k(ht),ot),ht);st(i,b,31,12,it),st(i,g,5,14,(ot,ht)=>j(K(D,G(ht),ot),ht)),st(i,g,12,14,(ot,ht)=>j(K(k(ht),N,ot),ht)),st(i,g,33,2,(ot,ht)=>a(A*K(L,1,ht),K(D,N,ot)));for(const ot of[0,1])v(_,ht=>it(ot,ht),.014),v(_,ht=>it(ht,ot),.013),x&&v(m,ht=>St(it(ht,ot),A*.012,.006),.006);for(const ot of l&&h?[.062,.987]:l?[.062]:[.516]){const ht=(Lt,Yt)=>St(j(Math.min(k(Yt)-.008,ot+Yt*(l?.044:-.094))+(Lt-.5)*(l?.107:.058),Yt),A*.008,.004);(l||h||u||s>.56)&&(st(i,_,2,13,ht),v(p,Lt=>St(ht(.48,Lt),.004*A),.004))}v(_,ot=>St(a(A*K(.778,.885,ot),K(r,1.829,ot)),0,.004),.0034),v(_,ot=>St(a(A*K(.612,.772,ot),K(-1.84,-1.041,ot)),0,.004),.0038)}const R=o-.414;$(i,p,0,.743,.082,1.449,.108,2.26,.037),$(i,_,0,.814,-.781,1.316,.119,.418,.047),$(i,p,.34,.866,-.649,.435,.092,.152,.044),$(i,_,0,Math.max(.823,Math.min(.897,o-.357)),r*.706,1.297,.054,.559,.023),$(i,p,0,o-.164,n-.038,.243,.068,.045,.014),$(i,p,0,o-.111,n-.042,.021,.11,.023);for(const A of[-1,1]){$(i,_,A*.355,R+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const D of[-1,1])$(i,_,A*.355+D*.185,R+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const D of[-1,1])$(i,m,A*.355+D*.067,R+.197,.174,.011,.095,.011);$(i,_,A*.355,o-.168,.202,.256,.156,.131,.046).rotation.x=.163,$(i,p,A*.728,.782,0,.071,.133,1.829),l&&$(i,_,A*.36,o-.327,.897,.227,.178,.122,.041)}const P=Wt(i,new En(.158,.017,6,24),_,.346,.927,-.461);P.rotation.x=-.346,$(i,p,.346,.908,-.462,.263,.073,.042,.026),(d||f)&&$(i,p,0,.91,-.723,.253,.114,.055,.009)}function Cv(i,t,e){const{paint:n,trim:s,smoke:r,black:o}=e,{id:a,year:c}=t,l=Ru[a],h=c<1990,u=c>=2010,f=a==="wakaba"||l?.kind==="hatch"||l?.kind==="wagon",d=a==="hakurei"||h&&a!=="nagi"||a==="ibuki"||a==="seto"||a==="yoimi",g=a==="homura"||l?.kind==="open"||l?.kind==="fastback"&&!d,_=a==="raijin",m=l?.kind==="open",p=l?.kind==="sedan"||l?.kind==="wagon"||a==="hayate",b=1.84,E=a==="sora"||a==="yoimi"||a==="fuji"||a==="seto",M=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(a),L=a==="nagi"||a==="homura"||a==="reika",w=M||a==="kiri"||a==="hayate"||a==="shiden",T=u&&!m?.032:M?.02:0,S=M?.02:u?.013:w?.008:0,x=l?.scale??(f?[.874,1,.907]:d?[.918,1,1.039]:g?[.917,1,.98]:_?[.911,1,1.018]:[.905,1,1.01]),v=t.chassis.wheelbase/(2*x[2]),y=x[1]/x[2],R=ye([[-1.84,L?.693:d?.755:u?.729:.708],[-1.39,u||M?.818:.787],[-.83,.813],[.1,u&&!m?.848:.816],[.72,u?.904:M?.87:.849],[1.34,(u?.929:h?.856:g?.9:.872)+T],[1.84,(f?.907:d?.886:g?.853:.876)+T]]),[P,A,D,N]=l?.cabin??[d?-.54:f?-.58:g?-.286:-.404,f?1.202:d?.7:g?.388:_?.532:.581,f?1.818:d?1.398:g?1.746:_?1.612:1.573,f?1.432:d?1.362:g?1.232:_?1.29:1.313],G=N+(f?.019:L?.014:M?.012:0),k=h?.843:u?.874:.858,j=ye([[-1.84,R(-b)+.028],[-1.35,.812],[-1.13,k],[K(-1.13,P,.192),K(k,G,.17)],[K(-1.13,P,.79),K(k,G,.78)],[P,G-(h?.029:.066)],[K(P,A,.49),G],[A,G-(h?.022:.039)],[K(A,D,.216),K(G,R(D)+.045,.224)],[K(A,D,.834),K(G,R(D)+.045,.856)],[D,R(D)+.048],[1.84,R(b)+.032]]),it=ye([[-1.84,.872],[-1.34,(h?.929:.945)+S*.82],[-.78,.9],[-.06,.891],[.63,.916+S*.41],[v,(u&&!f?1.008:g?.992:f?.935:.97)+S],[1.84,(d?.927:.894)+S*.95]]),ot=ye([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),ht=t.wheelRadius/x[1],Lt=ht,Yt=ht+(E||f||h?.051:.039),J=Yt*y;function H(at,lt){const Ft=Math.abs(Math.abs(at)-v),xt=R(at),kt=xt-(u?.132-.042*at:.093),$t=(u?.023:.012)*Math.exp(-(((lt-kt)/.035)**2)),Xt=(M?.023:u?.018:h?.005:.009)*(1-Pe(.57,1.05,Math.abs(at)))*Math.exp(-(((lt-.377-.057*at)/.133)**2)),U=(u?1.4:h?.52:1)*Pe(.26,.65,lt)*(1-Pe(.29,.655,Ft))*(d?.018:.028);return it(at)+ot(lt)*(h?.58:1)+U+$t-Xt-(d?.041:.061)*Pe(xt-.079,xt,lt)}const Q=(at,lt,Ft)=>[at*H(lt,Ft),Ft,lt],_t=h?.812:f||E?.805:d?.792:M?.745:u?.738:.762,It=ye([[0,1],[.43,.983],[_t-.054,.954],[_t,.895],[K(_t,1,.75),.23],[1,0]]),yt=(at,lt)=>{const Ft=R(lt),xt=j(lt)-Ft,kt=H(lt,Ft),$t=Math.abs(at),Xt=Pe(.045,.204,xt),U=Pe(.81,1.44,lt)*(M?.058:g?.031:.012),C=It($t);let q=Ft+xt*K(1-$t*$t,C,Xt);const Y=1-Pe(-1.37,-1.085,lt);if(q+=Y*((u?.048:.024)*Math.exp(-((($t-.736)/.148)**2))-(L?.035:.015)*(1-$t*$t)),h||(q+=.024*(1-Pe(.43,.615,$t))*Y),!f&&M&&(q+=.034*Pe(.52,.821,$t)*(1-Pe(.83,1,$t))*Pe(.404,1.34,lt)),m){const et=1-Pe(P+.055,P+.087,lt),Ct=Ft+.043*(1-$t*$t);q=K(q,K(Ct,q,et),1-Pe(.785,1.12,lt))}const nt=f?.212*(1-$t**6)*Pe(1.06,1.826,lt):0;return[at*(kt-U*Xt*C),q,lt+nt]},Gt=ye([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),ge=ye([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function F(at,lt,Ft){const xt=Math.abs(lt),kt=at?b:-b,$t=(at?Gt:ge)(Ft)-b,Xt=h?.049:d?.106:m?.47:g?.37:.249,C=1-Xt*(lt*lt)-(1-Xt)*Math.pow(xt,h?32:d?19:12),q=u||M?(at?.027:.035)*Pe(.48,.812,xt)*(1-Pe(.89,.997,xt))*Math.sin(Math.PI*Pe(.24,.59,Ft)):0,Y=at?.063*(1-Pe(.218,.317,xt))*Pe(.243,.325,Ft)*(1-Pe(.502,.563,Ft)):0;return[lt*H(kt,Ft),Ft,kt+(at?1:-1)*($t*C-Y-q)]}const ce=(at,lt,Ft=0)=>St(F(!0,at,lt),0,0,Ft),Zt=(at,lt,Ft=0)=>St(F(!1,at,lt),0,0,-Ft);for(const at of[-1,1]){const lt=Y=>Math.abs(Math.abs(Y)-v),Ft=Y=>{const nt=lt(Y);return nt<J?Lt+Math.sqrt(J*J-nt*nt)/y:.145},xt=[-b,-v-J-.008,-v+J+.008,v-J-.008,v+J+.008,b];for(let Y=0;Y<5;Y++){const nt=Y%2,et=nt?34:Y===2?18:6,Ct=vt=>K(xt[Y],xt[Y+1],nt?(1-Math.cos(vt*Math.PI))*.5:vt);if(st(i,n,et,16,(vt,Ut)=>{const Tt=Ct(vt),bt=R(Tt),Qt=Ft(Tt),z=K(Qt,bt,1-(1-Ut)**1.32);return Q(at,Tt,z)}),!nt)continue;const gt=Y===1?-v:v,Dt=(vt,Ut)=>{const Tt=gt-Ut*Math.cos(vt*Math.PI),bt=Lt+Ut/y*Math.sin(vt*Math.PI);return Q(at,Tt,bt)};st(i,n,34,4,(vt,Ut)=>St(Dt(vt,J+.047*Ut),at*(.014*(1-Ut*Ut)+.001))),st(i,s,34,1,(vt,Ut)=>St(Dt(vt,J),at*(.014-.17*Ut)));for(const vt of[-1,1])st(i,s,1,2,(Ut,Tt)=>St(Q(at,gt+vt*(J+.003),K(.143,Lt,Tt)),-at*Ut*.184));const Bt=new en(Yt+.024,36),dt=Wt(i,Bt,o,at*.691,Lt,gt);dt.rotation.y=at*Math.PI/2,dt.scale.x=y}const kt=ye([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);st(i,n,18,6,(Y,nt)=>{const et=(2*Y-1)*(v-J-.008);return St(Q(at,et,.126+nt*(.138+.04*Y**5)),at*kt(nt))}),st(i,s,15,2,(Y,nt)=>{const et=(2*Y-1)*(v-J-.012);return St(Q(at,et,(h||E?.13:.107)+.037*nt),at*(.041-.008*nt))});for(const Y of p?[-.91,.066,.914]:[-.897,.645])ut(i,s,17,.0036,et=>{const Ct=Y+(Y>0?-.035:.068)*(1-et)**4+(Y>0?.059:.044)*Math.sin(et*Math.PI);return St(Q(at,Ct,K(.222,R(Ct)-.014,et)),at*.0036)});for(const Y of p?[-.082,.754]:[.498]){const nt=Q(at,Y,R(Y)-.129);$(i,s,nt[0],nt[1],nt[2],.021,.041,.153,.009),$(i,n,nt[0]+at*.011,nt[1]+.009,nt[2],.012,.019,.129,.005)}ut(i,s,28,.0034,Y=>{const nt=K(-.927,.712,Y);return St(Q(at,nt,R(nt)-.044),at*.001)});const $t=a==="shiden"||a==="fuji",Xt=$t?-1.54:u?-.713:f?-.786:-.804;if($t&&$(i,s,at*.853,.816,Xt,.039,.14,.046,.012),h){$t||$(i,s,at*.819,.846,Xt,.063,.114,.087,.019),$(i,s,at*.88,.875,Xt,.21,.038,.048,.012).rotation.z=at*.33,$(i,a==="fuji"?e.metal:s,at*.981,.948,Xt,.196,.115,.099,.029),$(i,r,at*.981,.948,Xt+.048,.172,.096,.018,.008);continue}const U=$(i,s,.884*at,.866,Xt,.226,.047,.077,.021);$(i,s,at*.818,.85,Xt,.072,.095,.124,.031),U.rotation.z=at*.264;const C=Wt(i,new Tn(1,18,10),n,at*.984,.908,Xt+.023);C.scale.set(.119,.069,.097),C.rotation.y=-at*.31;const q=Wt(i,new Tn(1,16,8),r,at*.991,.909,Xt+.072);q.scale.set(.105,.054,.039),q.rotation.y=-at*.31}for(const at of[!1,!0]){const lt=at?b:-b,Ft=R(lt),xt=at?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,Ft]:[.113,.18,.27,.45,.568,.656,Ft];for(let kt=0;kt<xt.length-1;kt++)st(i,kt===0?s:n,34,3,($t,Xt)=>F(at,$t*2-1,K(xt[kt],xt[kt+1],Xt)));st(i,n,34,6,(kt,$t)=>{const Xt=kt*2-1;return St(Au(F(at,Xt,Ft),yt(Xt,lt),$t),0,.029*Math.sin(Math.PI*$t)*(1-Xt*Xt))})}if($(i,o,0,.127,0,1.52,.045,4.12),!m)Rv(i,{top:yt,front:P,rear:A,rearBase:D,roof:G,glassInset:_t,doors:p,hatch:f,vintage:h,touring:E,modern:u},e);else{st(i,n,56,78,(lt,Ft)=>yt(2*lt-1,K(-b,b,Ft)));const at=(lt,Ft,xt,kt)=>{const $t=lt*2-1,Xt=1-$t*$t,U=K(-1.013-.13*Xt-xt,P+.048-.077*Xt+xt,Ft);return St(yt($t*(K(.791,_t-.028,Ft)+xt),U),0,kt)};st(i,s,26,18,(lt,Ft)=>at(lt,Ft,.022,.006)),st(i,r,26,18,(lt,Ft)=>at(lt,Ft,0,.011))}return ut(i,s,26,.0045,at=>ce(K(-.994,.994,at),.558,.004)),{id:a,design:l,vintage:h,modern:u,open:m,front:P,roof:G,rear:A,rearBase:D,tail:ce,snout:Zt,side:Q,top:yt,wb:v,wheelR:ht,wheelY:Lt,archR:J,gt:M,flared:w,touring:E,shoulderWidth:S,scale:x,zFactor:y,doors:p,hatch:f,square:d,gold:_,low:g}}function Cu(i,t,e){const{metal:n,trim:s,black:r}=e,{wheelR:o,wb:a,hatch:c,square:l,low:h}=t,u=zt(1184795),f=zt(c?14914836:10949403),d=[],g=n.clone();g.uniforms.garage.value=n.uniforms.garage.value,g.uniforms.city.value=n.uniforms.city.value,g.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:l?14872056:c?3422022:t.gold?6513785:12176606));const _=zt(16777215,Ee(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let p=0;p<35;p++)m.beginPath(),m.arc(0,0,55+p*2,0,2*Math.PI),m.strokeStyle=p%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let p=0;p<22;p++){m.rotate(Math.PI/11);for(const b of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(b,b-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const p=new De,b=(x,v,y=36)=>{const R=v.map(([A,D])=>new Rt(D,A*m)),P=Wt(p,new Ma(R,y),x);P.rotation.z=-Math.PI*.5},E=t.design?.rims[2]??(c?.188:h?.215:.213);b(u,[[-.127,E],[-.128,o-.032],[-.111,o-.008],[-.079,o],[.088,o],[.109,o-.007],[.119,o-.021],[.122,E+.032],[.117,E]]);for(const x of[-.067,-.02,.024,.071])b(r,[[x-.005,o+.001],[x+.005,o+.001]],28);b(s,[[.12,E+.009],[.124,E+.014],[.124,E+.022],[.121,E+.026]]),b(s,[[.042,E-.025],[.101,E-.024],[.11,E-.022]]),b(n,[[.105,E-.021],[.104,E-.021],[.127,E-.012],[.128,E-.004],[.121,E+.004],[.094,E+.007]]),b(s,[[.035,0],[.036,E-.017]]);for(const x of[E+.033,o-.029])b(s,[[.12,x-.005],[.125,x],[.119,x+.003]]);b(n,[[.125,E-.007],[.131,E-.004],[.127,E+.002]]);const M=Wt(p,new en(E*.805,32),_,.048*m,0,0);M.rotation.y=m*Math.PI/2;const L=t.design?.rims[0]??(c?6:l?-6:h?8:t.gold?-5:5),w=Math.abs(L),T=t.vintage||t.id==="kagero",S=["guren","reika","hayate","yoimi"].includes(t.id);for(let x=0;x<w;x++)for(const v of L<0?[-1,1]:[0]){const y=x*Math.PI*2/w,R=(P,A)=>{const D=K(.038,E-.008,P),N=K(.029,T?.023:S?.032:.022,P)*(v?S?.58:.51:w>=8?.63:h?.97:1),G=y+v*(S?.218:.149)*P**1.31+(l?.024:h?.05:T?.03:.172)*P+(A*2-1)*N/D;return[m*((t.vintage?.075:.087)+.031*P+.009*Math.sin(A*Math.PI)-.012*(1-P)**2),Math.cos(G)*D,Math.sin(G)*D]};st(p,g,6,4,R),S&&st(p,n,6,2,(P,A)=>St(R(P,.11+.285*A),m*.002));for(const P of[0,1])st(p,s,5,1,(A,D)=>St(R(A,P),-m*.023*D))}if(b(g,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),b(r,[[.109,0],[.11,.027]],18),b(n,[[.109,.028],[.113,.026],[.112,.023]],18),T)for(let x=0;x<16;x++){const v=x*Math.PI/8;Wt(p,new wn(.004,.005,.013,5),g,.123*m,(E-.013)*Math.cos(v),(E-.013)*Math.sin(v)).rotation.z=Math.PI/2}for(let x=0;x<5;x++){const v=x*2*Math.PI/5;Wt(p,new wn(.008,.008,.012,6),s,.108*m,Math.cos(v)*.041,Math.sin(v)*.041).rotation.z=Math.PI/2}Gi(p);for(const x of[-a,a]){const v=((x<0?.808:c?.795:h?.844:.827)+t.shoulderWidth*(x<0?.73:1.06))*m,y=p.clone();y.position.set(v,o,x);const R=new De;R.position.copy(y.position),R.scale.z=t.zFactor,y.position.set(0,0,0),R.add(y),i.add(R),d.push(y),$(i,f,v+.056*m,o+.032,x+E*.593,.031,.129,.074,.018).rotation.x=-.278}}return d}function Pv(i,t,e){const{paint:n,trim:s,light:r}=e,{hatch:o,square:a,low:c,gold:l}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const u=h==="race",f=t.id==="ibuki",d=f?n:s,g=f?1.153:t.id==="guren"?1.178:u?1.234:h==="deck"?.964:1.038,_=f?.763:u?.888:.766;st(i,d,26,12,(p,b)=>{const E=p*2-1,M=b*2*Math.PI;return[E*_,g+.025*Math.sin(M)+.023*Math.cos(M)+.034*E*E,2.024+(u?.156:.105)*Math.cos(M)-.081*E*E]});for(const p of[-1,1]){const b=f?.735:u?.496:.659;st(i,d,14,9,(E,M)=>{const L=E*2*Math.PI;return[p*(b+(.032+.015*(1-M))*Math.sin(L)+.011*M),K(.834,g+.023,M),1.874+M*.125+(.105-.041*Math.sin(M*Math.PI))*Math.cos(L)]}),$(i,s,p*b,.901,1.885,.13,.036,.273,.017),u&&(st(i,d,10,10,(E,M)=>{const L=2*Math.PI*E;return[p*(_+.018*Math.sin(L)),g-.066+M*.183,1.953+M*.041+Math.cos(L)*(.166+.036*Math.sin(M*Math.PI))]}),f||($(i,n,p*(_+.017),g+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&$(i,r,0,g+.023,2.182,.394,.019,.021);return}if(o){const u=t.roof-1.432,f=t.rear-1.202;for(const d of[-1,1])$(i,s,d*.55,1.38+u,1.32+f,.103,.082,.235,.034);st(i,n,20,12,(d,g)=>{const _=g*Math.PI*2,m=d*2-1;return[m*.708,1.416+u-.041*m*m+.028*Math.sin(_),1.376+f+.145*Math.cos(_)-.054*m*m]}),$(i,r,0,1.401+u,1.524+f,.361,.021,.014)}else if(l||c||h==="lip")st(i,n,30,12,(u,f)=>{const d=u*2-1,g=f*Math.PI*2;return[d*.84,.924+.045*Math.sin(g)+.043*Math.cos(g)-.041*d**4,2.001+.116*Math.cos(g)-.202*d**4]});else{const u=a?1.047:1.063;for(const d of[-1,1])st(i,n,18,9,(g,_)=>{const m=g*Math.PI*2,p=1.831+_*.092,b=.146-.078*Math.sin(Math.PI*_);return[d*(.701+.054*_+.043*Math.sin(m)),K(.84,u,_),p+b*Math.cos(m)]});const f=(d,g)=>{const _=d*2-1,m=g*Math.PI*2;return[.774*_,u+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-_*_),2.019-.094*_*_+.121*Math.cos(m)]};st(i,a?s:n,26,14,f);for(const d of[0,1])st(i,n,14,1,(g,_)=>Au(f(d,g),f(d,0),_));$(i,r,0,u+.043,2.14,.351,.017,.014)}}}function Lv(i,t,e,n){const{id:s,wheelRadius:r}=e,{paint:o,trim:a,metal:c,smoke:l,black:h}=n,u=s==="altair",f=s==="zenith",d=s==="astra",g=s==="lumen",_=s==="halo",m=e.chassis.wheelbase/2,p=f?2.414:g?2.046:2.256,b=u?-2.384:g?-2.129:-2.279,E=zt(d?1632511:_?16756279:16724036),M=zt(14811135),L=u?.49:_?-.091:f?-.343:d?-.247:0,w=d?1.049:u?1.268:f?1.078:1.146,T=d?.45:u?.753:f?.507:.683,S=ye([[b,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[p,_?.849:.671]]),x=ye([[b,.598],[-1.753,.847],[-m,.916],[-.12,d?.518:.768],[.674,.665],[m,.939],[p,.816]]),v=(k,j)=>[x(j)*k,S(j)-.078*k*k-.124*k**8,j];st(t,o,38,59,(k,j)=>v(2*k-1,K(b,p,j))),$(t,h,0,.174,0,1.358,.192,p-b-.144,.075);const y=(k,j,it=0)=>{const ot=j-L,ht=Math.max(0,1-(ot/(ot<0?1.27:1.489))**2),Lt=k*1.545;return[(T*Math.sqrt(ht)+it)*Math.sin(Lt),S(j)-.121+((w-.596)*ht+it)*Math.max(0,Math.cos(Lt))**(u?.47:.814),j]};st(t,l,42,48,(k,j)=>y(2*k-1,K(-1.24,1.478,j)+L)),d||st(t,o,24,23,(k,j)=>y((2*k-1)*(f?.391:.584),L+K(-.236+.164*(2*k-1)**2,.462,j),.009));const R=S(p),P=ye([[b,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,d?.311:u?.694:.518],[.635,.688],[m,.881],[p,R+.034]]),A=ye([[b,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,d?.836:.906],[m,1.044],[p,.94]]);for(const k of[-1,1]){const j=(J,H)=>{const Q=J*Math.PI*.5,_t=d||f?.228:.35;return[k*(A(H)-_t*(1-Math.sin(Q))),P(H)-.077*(1-Math.cos(Q))-.082*(1-Math.cos(Q))**4,H]};st(t,o,24,78,(J,H)=>j(2*J-1,K(b,p,H))),st(t,a,34,3,(J,H)=>{const Q=K(b,p,J);return St(j(-1,Q),-k*.069*H,-.335*H)});const it=r+.043,ot=(J,H)=>[k*(A(J)-.026*(1-H)),H,J];for(const[J,H,Q]of[[b,-m-it,0],[-m-it,-m+it,-m],[-m+it,m-it,0],[m-it,m+it,m],[m+it,p,0]]){const _t=(It,yt)=>{const Gt=K(J,H,It),ge=Q?r+Math.sqrt(Math.max(0,it*it-(Gt-Q)**2)):.096,F=j(1,Gt);return[F[0]-k*(Q?0:.12)*(1-yt)*(.42+Math.sin(yt*2.9)),K(ge,F[1],yt),Gt]};st(t,Q||u?o:a,46,9,_t),Q?(ut(t,a,44,.011,It=>_t(It,0)),st(t,h,44,2,(It,yt)=>St(_t(It,0),-k*.219*yt))):(st(t,o,25,4,(It,yt)=>St(_t(It,yt*.146),k*.037*(1-yt),.01)),ut(t,d?E:c,22,.008,It=>St(_t(It,.059),k*.044)))}st(t,o,32,12,(J,H)=>{const Q=K(-.928,.953-.417*(1-H),J);return[k*(A(Q)-(.035+.207*(1-J)*Math.sin(Math.PI*H))*(1-H*.28)),K(.168,P(Q)-.073,H),Q]});for(let J=0;J<(d?2:4);J++)ut(t,a,12,.014,H=>ot(.51+J*.063+.138*H,.222+.287*H));ut(t,o,36,d?.016:.025,J=>y(k*(.621+.251*J),L-.104-.892*J,.009)),ut(t,o,33,.036,J=>y(k*(.476+.412*J),L+.433+.571*J,.021)),d||(ut(t,a,13,.017,J=>[k*(.579+.297*J),.682+.187*J,L-.566-.083*J]),$(t,o,k*.921,.86,L-.658,.174,.064,.131,.026));const ht=(J,H)=>[k*(.143+.781*J),.123+H*(.253+.065*J),b+.163*J**3+.07*H];st(t,a,18,6,ht),ut(t,o,25,.038,J=>ht(J,1)),ut(t,a,25,.038,J=>ht(J,0));for(let J=0;J<(_?3:2);J++){const H=Q=>St(j(K(-.642,.676,Q),b+.072+.072*J+.158*Q),0,.012);ut(t,h,14,.032,H),ut(t,M,14,.013,Q=>St(H(Q),0,.021,-.015))}ke(t,8972287,k*.702,.542,b-.017,.901,.226,.591);for(let J=0;J<5;J++)ut(t,a,11,.013,H=>St(j(K(-.534,.24,H),-m-.141+J*.07),0,.006));const Lt=(J,H)=>[k*J*.947,.122+H*(R-.117-.056*J**7),p-.016*J+.013*Math.sin(H*Math.PI)];st(t,a,24,8,Lt),st(t,h,21,6,(J,H)=>St(Lt(J*.91,.083+H*.578),0,0,.008)),ut(t,o,24,.036,J=>Lt(J,1));for(let J=0;J<6;J++){const H=k*(.089+J*.151);$(t,a,H,.233,p+.011,.018,.272,.242).rotation.x=.212}const Yt=(J,H)=>{const Q=K(d?.022:u?.273:f?.169:.358,.943,J),_t=_?.071*Math.sin(J*Math.PI*2):u?.06*J:f?.133*Math.abs(J-.58):d?.1*J**6:-.041*J;return[k*Q,R-.127+_t-H*.047,p+.056-.022*J]};for(let J=0;J<(g?3:u?2:1);J++)ut(t,h,21,.033,H=>Yt(H,J)),ut(t,n.light,21,.019,H=>St(Yt(H,J),0,0,.022)),ut(t,zt(16757908),20,.006,H=>St(Yt(H,J),0,0,.039));if((d||f)&&ut(t,n.light,13,.016,J=>[k*(.949-.114*J),R-.027-.378*J,p+.048]),ke(t,16716043,k*.65,R-.112,p+.157,.912,.382,.617),f||g||d){const J=f?1.114:d?.867:.963;$(t,a,k*.59,(R+J)/2,p-.183,.035,J-R+.024,.126).rotation.x=.278,$(t,o,k*.485,J,p-.149,.974,.036,.226,.015).rotation.x=-.093,$(t,a,k*.97,J+.027,p-.138,.024,.148,.297,.009)}else ut(t,o,25,.048,J=>[k*J*.937,R+.036*J*J,p-.027]);for(const J of u||f?[-.062,.062]:[0]){const H=[k*(d?.101:_?.709:.528)+J,d?.463:.324,p+.068];Wt(t,new wn(.061,.061,.157,20),c,...H).rotation.x=Math.PI/2,Wt(t,new en(.051,20),h,H[0],H[1],H[2]+.08)}}for(let k=0;k<10;k++)$(t,a,0,.281+k*.022,p+.019,.696,.014,.035);const D=zt(16777215,Ee(512,80,k=>{k.fillStyle="#0a0e16",k.fillRect(0,0,512,80),k.fillStyle="#e7f7ff",k.font="italic bold 64px Arial",k.textAlign="center",k.fillText(e.name,256,65,484)}));return ze(t,D,0,d?.302:.395,p+.045,.436,.076),{wheels:Cu(i,{id:s,design:{rims:[_?-5:u?12:d?6:f?-8:5,d?3556180:_?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},n),pipes:{x:d?.101:_?.709:.528,y:d?.463:.324,twin:!0,z:p+.253},indicators:[]}}function Iv(i,t,e,n,s){const{paint:r,black:o,metal:a,trim:c}=t,l=e==="t35",h=e==="s76",u=e==="blitzen",f=e==="blower",d=f||e==="ssk",g=zt(d?7618600:3743259),_=zt(16772031),m=a,p=d?-2.036:l?-1.754:-1.889,b=d?1.935:l?2.02:2.23,E=h?1.301:l?.877:f?1.212:u?1.047:1.083,M=d?.647:l?.464:.517,L=ye([[p,.333],[-.483,.404],[-.014,M],[.933,M],[b-.23,d?.529:.242],[b,d?.503:.045]]),w=ye([[p,E],[-.42,E+.019],[.012,d?1.056:.982],[.798,d?.885:.837],[1.139,.962],[b,d?.869:.642]]),T=(v,y)=>[L(v)*Math.sin(y),.285+(w(v)-.285)*Math.max(0,Math.cos(y))**(h?.32:l?.62:.482),v];for(const[v,y,R]of[[p,.006,0],[.006,.953,1],[.953,b,0]])for(const P of[-1,1])st(i,r,16,32,(A,D)=>T(K(v,y,D),P*K(R?1.059:0,Math.PI/2,A))),R&&ut(i,g,16,.022,A=>T(K(v,y,A),P*1.059));$(i,c,0,.266,.022,M*1.83,.118,3.37,.032);for(const[v,y]of[[p,E],[.007,.963],[.948,.886],[b,w(b)]])st(i,v===p||v===b?r:c,28,3,(R,P)=>{const A=T(v,Math.PI*(R-.5));return[A[0],K(.285,Math.min(y,A[1]),P),v]});const S=v=>[.31*Math.sin(v),.317+(E-.349)*Math.max(Math.cos(v),0)**(l?.468:.23),p-.061];st(i,o,40,4,(v,y)=>{const R=S(Math.PI*(v-.5));return[R[0],K(.313,R[1],y),R[2]]}),ut(i,m,44,.032,v=>S(Math.PI*(v-.5)));for(let v=-17;v<=17;v++){const y=S(Math.asin(v*.055))[1]-.316;$(i,m,v*.01705,.317+y/2,p-.068,.004,y,.01)}$(i,m,0,.312,p-.065,.664,.04,.055,.012),$(i,m,0,E+.029,p+.021,.101,.064,.081,.014),$(i,g,0,.519,.536,M*1.56,.174,.657,.044),$(i,g,0,.732,.798,M*1.69,.458,.154,.059).rotation.x=.164;for(let v=-4;v<=4;v++)$(i,g,M*.169*v,.752,.746,M*.159,.413,.081,.034).rotation.x=.164;const x=l?.151:.264;Wt(i,new En(.192,.017,8,32),g,x,1.01,.245).rotation.x=-.582;for(let v=0;v<3;v++){const y=v*2*Math.PI/3;ut(i,a,3,.01,R=>[x+.19*R*Math.cos(y),1.01+.159*R*Math.sin(y),.245-.105*R*Math.sin(y)])}for(const v of[-1,1]){for(const A of[-s,s]){Wt(i,new wn(.045,.045,1.536,12),c,0,n,A).rotation.z=Math.PI/2;for(let D=0;D<3;D++)ut(i,a,14,.013,N=>[v*.599,.31+.11*Math.sin(Math.PI*N)+D*.022,A+(.5-N)*.892]);if(d){for(const D of[-1,1])ut(i,a,5,.013,N=>[v*(.437+.333*N),.338+.471*N,A+D*.251*N]);st(i,f?r:c,12,32,(D,N)=>{const G=K(-.54,3.49,N),k=n+.086+.021*Math.sin(Math.PI*D);return[v*(.593+.278*D),n+k*Math.sin(G),A+k*Math.cos(G)]})}}const y=d?1.299:1.134;!h&&!u&&($(i,t.window,v*M*.438,1.031+(y-1.031)/2,.017,M*.879,y-1.031,.022).rotation.x=.193,$(i,a,v*M*.438,y,.044,M*.9,.018,.022),$(i,a,v*M*.882,1.031+(y-1.031)/2,.017,.021,y-1.012,.022).rotation.x=.193);for(let A=0;A<21;A++){const D=p+.22+.047*A;ut(i,c,5,.009,N=>{const[G,k,j]=T(D-.053*N,v*(.82+.527*N));return[G+v*.006,k+.005,j]})}for(const A of[p+.124,-.497])ut(i,g,17,.016,D=>T(A,v*D*Math.PI/2));d&&(Wt(i,new wn(.151,.141,.212,24),a,v*.521,.824,p-.023).rotation.x=Math.PI/2,Wt(i,new en(.125,24),_,v*.521,.824,p-.131),ke(i,16768664,v*.521,.824,p-.15,.581,.438,.42),$(i,a,v*.528,.584,p+.016,.024,.473,.025),$(i,r,v*.614,.285,.073,.433,.044,1.92,.022));const R=d?.423:.184,P=b-(d?.009:.116);$(i,a,R*v,.456,P,.104,.118,.171,.034),Wt(i,new wn(.048,.048,.048,18),t.light,R*v,.456,P+.092).rotation.x=Math.PI/2,ke(i,16388900,R*v,.455,P+.156,.497,.352,.756)}for(let v=0;v<(l?2:4);v++){const y=-1.026+v*.183;ut(i,m,15,h?.058:.039,R=>[-.321-.323*Math.sin(R*Math.PI/2),K(E*.77,.331,R*R),y+.292*R*R])}Wt(i,new wn(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Wt(i,new en(.058,20),o,-.656,.329,1.798);for(let v=0;v<19;v++)Wt(i,new En(.072,.006,4,16),c,-.656,.329,.046+.043*v);if(d){for(const v of[.291,.345])Wt(i,new En(v,.073,8,36),c,0,.766,2.033);Wt(i,new En(.241,.026,8,36),a,0,.766,2.061);for(let v=0;v<24;v++)$(i,a,0,.766,2.062,.481,.006,.008).rotation.z=v*Math.PI/24;$(i,g,0,.766,2.11,.082,.841,.02),$(i,a,0,.766,2.121,.128,.084,.03)}else{const v=h?"76":l?"35":"09",y=zt(16777215,Ee(128,128,R=>{R.fillStyle="#efe9d9",R.fillRect(0,0,128,128),R.fillStyle="#171918",R.font="bold 77px Arial",R.textAlign="center",R.fillText(v,64,91)}));for(const R of[-1,1])Wt(i,new en(.169,32),y,R*(M+.008),.513,.471).rotation.set(0,R*Math.PI*.5,0);ut(i,a,33,.009,R=>T(K(.958,b,R),0))}if(f){$(i,a,0,.371,-2.19,.572,.238,.337,.044);for(let v=0;v<18;v++)$(i,c,v*.03-.253,.384,-2.361,.009,.186,.012);for(const v of[-1,1])ut(i,a,12,.048,y=>[v*(.196+.267*y),.37+.292*y,-2.251+.417*y*y])}}function Dv(i,t){const{paint:e,metal:n,window:s,trim:r,black:o}=t,a=zt(12596006),c=ye([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),l=h=>.623+.071*h/2;st(i,e,42,64,(h,u)=>{const f=K(-2.39,2.257,u),d=c(f),g=2*Math.PI*h;return[d*Math.cos(g),l(f)+d*Math.sin(g)*.922,f]}),Wt(i,new Tn(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),ut(i,n,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),$(i,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const u of[-1.225,1.225]){const f=u+.129;Wt(i,new Tn(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),$(i,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const d=f+.776;Wt(i,new wn(.112,.121,.166,32),n,h*.727,.46,d).rotation.x=Math.PI/2,Wt(i,new en(.095,32),u>0?t.light:r,h*.727,.46,d+.084),u>0&&ke(i,16722450,h*.727,.46,d+.142,.739,.56,.84),ut(i,a,26,.014,g=>[h*.727,.458+.33*Math.sin(g*Math.PI),f+.853*Math.cos(g*Math.PI)])}st(i,e,16,5,(u,f)=>[h*K(.286,1.097,u),.611+.127*u+.058*Math.sin(f*Math.PI),K(-.074+.619*u,1.319+.015*u,f)]),ut(i,n,23,.016,u=>[h*K(.286,1.097,u),.611+.127*u,-.074+.619*u]),st(i,e,4,13,(u,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*u),.874+f*.862,K(.875+f*.957,2.122+.087*f,u)]),st(i,a,8,2,(u,f)=>[h*.022,1.529+.047*f,K(1.596+.053*f,2.188+.006*f,u)]);for(let u=0;u<12;u++)$(i,r,h*.445,.747,.561+.026*u,.027,.217,.012).rotation.x=-.379}for(const[h,u,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Wt(i,new En(u,.026,10,40),n,0,l(h),h),Wt(i,new en(u,40),o,0,l(h),h);for(let d=0;d<27;d++){const g=d*Math.PI*2/27;$(i,r,.135*Math.cos(g),l(h)+.135*Math.sin(g),h+.009*f,.171,.011,.017).rotation.z=g+.272}Wt(i,new Tn(.077,16,10),n,0,l(h),h),f===1&&(Wt(i,new En(.213,.014,6,40),a,0,l(h),h+.021),ke(i,16733978,0,l(h),h+.165,.598,.565,.456))}}function Uv(i,t){const{metal:e,paint:n,trim:s,smoke:r,black:o}=t,a=zt(16772537),c=zt(16721944);function l(M,L,w,T,S,x,v){const y=Wt(i,new Tn(1,24,16),M,L,w,T);return y.scale.set(S,x,v),y}const h=ye([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),u=ye([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(M,L)=>[h(L)*Math.sin(M),.22+(u(L)-.22)*Math.pow(Math.max(0,Math.cos(M)),.638),L];st(i,n,39,81,(M,L)=>f((M-.5)*Math.PI,K(-2.19,2.353,L))),st(i,n,32,4,(M,L)=>{const w=f((M-.5)*Math.PI,-2.19);return[w[0]*L,K(.49,w[1],L),-2.19]}),$(i,o,0,.208,.03,.898,.095,3.88,.039);const d=ye([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),g=ye([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),_=(M,L,w=0)=>{const T=M*1.52,S=u(L)-.169;return[(g(L)+w)*Math.sin(T),S+(d(L)-S+w)*Math.max(0,Math.cos(T))**.661,L]};st(i,n,46,52,(M,L)=>_(2*M-1,K(-.27,2.191,L)));const m=M=>{st(i,r,23,14,M);for(const L of[0,1])ut(i,e,18,.009,w=>M(L,w)),ut(i,e,18,.009,w=>M(w,L))};for(const M of[-1,1]){m((v,y)=>_(M*(.011+.649*v-.027*v*(2*y-1)**6),K(-.228+.172*v**2,.058+.15*v**2,y),.011)),m((v,y)=>_(M*(.699+.222*y+.044*(2*v-1)**6*(1-2*y)),K(.216-.221*y+.039*(1-2*y)**6,.816+.246*y-.066*(1-2*y)**4,v),.011));const L=(v,y)=>_(M*(.258+.175*Math.cos(v)*y),1.393+.215*Math.sin(v)*y-.069*Math.cos(v)*y,.014);st(i,r,35,6,(v,y)=>L(v*Math.PI*2,y)),ut(i,e,34,.011,v=>L(2*Math.PI*v,1));const w=ye([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),T=ye([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),S=(v,y)=>[M*(.71+T(y)*Math.sin(v)),.164+(w(y)-.164)*Math.max(0,Math.cos(v))**.696,y];for(const[v,y,R]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])st(i,n,26,R?44:Math.ceil(19*(y-v)),(P,A)=>{const D=K(v,y,A),N=R?.365+Math.sqrt(Math.max(0,.405**2-(D-R)**2)):.164,G=Math.acos(Math.min(1,((N-.164)/(w(D)-.164))**(1/.696)));return S(K(-Math.PI/2,G,P),D)});for(const v of[-2.29,2.224])st(i,n,24,3,(y,R)=>{const P=S(Math.PI*(y-.5),v);return[P[0],K(.17,P[1],R),v]});const x=v=>{const y=-1.505+.405*Math.cos(v*Math.PI),R=.365+.405*Math.sin(v*Math.PI),P=Math.acos(Math.min(1,((R-.164)/(w(y)-.164))**(1/.696)));return S(P,y)};ut(i,e,36,.009,x),st(i,o,36,2,(v,y)=>St(x(v),-M*.255*y,-.012*y));for(const[v,y]of[[-2.28,-.27],[.628,2.19]])ut(i,n,42,.012,R=>S(0,K(v,y,R))),ut(i,e,42,.004,R=>St(S(0,K(v,y,R)),0,.011));Wt(i,new en(.405,42),o,M*.594,.365,-1.505).rotation.y=M*Math.PI/2;for(const v of[-1.91,-1.1])st(i,o,3,2,(y,R)=>[M*K(.526,.923,y),.149+.229*R,v]);ut(i,s,56,.004,v=>{const y=2*Math.PI*v,R=1.454+.416*Math.cos(y),P=.437+.262*Math.sin(y),A=Math.acos(Math.min(1,((P-.164)/(w(R)-.164))**(1/.696)));return St(S(A,R),M*.004)});for(let v=0;v<25;v++){const y=-1.476+.041*v;ut(i,s,6,.008,R=>St(f(M*(.648+.603*R),y-.083*R),M*.004,.004))}ut(i,e,28,.01,v=>St(f(M*.572,K(-2.18,-.255,v)),M*.005,.004));for(const v of[.056,.94])ut(i,s,14,.005,y=>St(f(M*K(.68,1.531,y),v+.081*y),M*.004));$(i,e,.67*M,.759,.859,.034,.026,.132,.012),$(i,e,.718*M,.211,.051,.294,.025,.875,.01),l(e,M*.448,.715,-1.978,.16,.16,.264),l(o,M*.448,.715,-2.121,.15,.15,.081),l(a,M*.448,.715,-2.17,.127,.127,.052),Wt(i,new En(.137,.014,8,30),e,M*.448,.715,-2.17);for(let v=-6;v<=6;v++){const y=v*.017,R=Math.sqrt(.122**2-y*y);ut(i,e,8,.0016,P=>[M*.448+y,.715+R*(2*P-1),-2.17-.052*Math.sqrt(1-(y*y+(R*(2*P-1))**2)/.127**2)])}ke(i,16769706,M*.448,.715,-2.266,.617,.557,.514),l(e,.713*M,.455,2.178,.073,.076,.068),l(c,.713*M,.455,2.223,.056,.058,.048),l(zt(16750192),.713*M,.455,2.261,.032,.033,.015),ke(i,16718089,.713*M,.455,2.324,.649,.517,.711),$(i,e,M*.701,.258,2.27,.416,.045,.056,.019),$(i,e,M*.69,.268,-2.32,.491,.042,.061,.019)}const p=M=>[0,(M<-.27||M>2.191?u(M):Math.max(u(M),d(M)))+.004,M],b=M=>.019+.046*Math.exp(-((M-1.59)**2)*2.41);for(const M of[-1,1])st(i,n,108,3,(L,w)=>{const T=K(-2.184,2.349,L),S=p(T);return[M*(.012-.007*w),S[1]-.014+w*(b(T)+.014),T]});ut(i,e,108,.006,M=>{const L=K(-2.184,2.349,M);return St(p(L),0,b(L))});for(let M=0;M<80;M++){const L=-2.126+.056*M;L>-.25&&L<.1||Wt(i,new Oc(.013),e,0,p(L)[1]+b(L)*.55,L).scale.set(1.37,.71,.71)}const E=M=>[.257*Math.sin(M),.528+.378*Math.cos(M),-2.249];st(i,o,44,3,(M,L)=>{const w=E(2*Math.PI*M);return[w[0]*L,K(.528,w[1],L),w[2]]}),ut(i,e,48,.024,M=>E(2*M*Math.PI));for(let M=-15;M<=15;M++){const L=M*.016;$(i,e,L,.528,-2.256,.005,.731*Math.sqrt(1-(L/.257)**2),.009)}$(i,e,0,.545,-2.27,.022,.716,.023,.007)}function Nv(i,t,e,n,s){const{metal:r,paint:o,trim:a,black:c,smoke:l,window:h}=t,u=zt(14094631),f=zt(16774614),d=zt(15499540),g=a,_=zt(e?3223610:12340512),m=e?1.126:1.225,p=e?2.055:2.156,b=e?.352:.361,E=ye(e?[[-p,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[p,.804]]:[[-p,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[p,.796]]),M=ye(e?[[-p,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[p,.865]]:[[-p,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[p,.816]]),L=P=>M(P)-(e?.092:.099),w=(P,A)=>[E(A)*P,M(A)-.022*P*P-(e?.07:.077)*P**16,A];st(i,o,40,63,(P,A)=>w(P*2-1,K(-p,p,A))),$(i,c,0,.151,0,1.418,.084,p*1.86,.036);for(const P of[-1,1]){const A=(N,G,k=0)=>[P*(E(N)+k-.223*Math.max(0,L(N)-G)**2),G,N],D=(N,G,k)=>{const j=ht=>k?.311+Math.sqrt(Math.max(0,b**2-(ht-k)**2)):.135+.095*Math.max(0,Math.abs(ht)-1.59),it=(ht,Lt)=>{const Yt=K(N,G,ht);return A(Yt,K(j(Yt),L(Yt),Lt))},ot=k?50:25;if(st(i,e?g:o,ot,10,it),k){for(let ht=0;ht<(e?11:3);ht++){const Lt=H=>{const Q=K(N,G,H);return A(Q,L(Q)-ht*(e?.021:.023),.009)},Yt=ht===0?e?u:a:e?o:a;let J=-1;for(let H=0;H<=36;H++){const Q=Lt((H+.5)/36);if(H<36&&Q[1]>j(Q[2])+.006)J<0&&(J=H);else if(J>=0){const _t=J;ut(i,Yt,Math.max(2,H-_t),ht===0?.014:e?.007:.01,It=>Lt(K(_t,H,It)/36)),J=-1}}}ut(i,o,ot,.014,ht=>St(it(ht,0),P*.004)),st(i,c,ot,2,(ht,Lt)=>St(it(ht,0),-P*.241*Lt,-Lt*.018));for(const ht of[N,G])ut(i,o,6,.013,Lt=>A(ht,.136+.176*Lt,.004)),st(i,c,4,1,(Lt,Yt)=>St(A(ht,.133+.178*Lt),-P*.212*Yt))}else{for(let ht=0;ht<(e?10:2);ht++)ut(i,e?o:ht?a:c,28,e?.007:.011,Yt=>{const J=K(N,G,Yt);return A(J,L(J)-.02-ht*(e?.021:.027),.008)});ut(i,e?u:a,30,.014,ht=>{const Lt=K(N,G,ht);return A(Lt,L(Lt)-.002,.009)}),ut(i,a,23,.018,ht=>St(it(ht,0),P*.003))}};if(D(-p,-m-b,0),D(-m-b,-m+b,-m),D(-m+b,m-b,0),D(m-b,m+b,m),D(m+b,p,0),e)for(let N=0;N<6;N++)ut(i,a,13,.008,G=>St(w(P*(.091+G*.529),-1.862+N*.039+.029*G),0,.005));else{for(const N of[-.789,.487])ut(i,a,12,.005,G=>A(N-.05*Math.sin(Math.PI*G),K(.165,.65,G),.006));for(let N=0;N<6;N++)ut(i,c,9,.014,G=>A(.531+N*.037+.054*G,.298+.25*G,.006));ut(i,r,6,.013,N=>A(.236+.135*N,.553,.018)),ut(i,a,28,.005,N=>{const G=N*2*Math.PI,k=j=>Math.sign(j)*Math.abs(j)**.31;return St(w(P*(.696+.154*k(Math.cos(G))),-1.969+.116*k(Math.sin(G))),0,.004)});for(let N=0;N<7;N++)ut(i,a,10,.012,G=>St(w(P*(.123+.271*G),-1.918+N*.046+.028*G),0,.004));$(i,a,P*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,$(i,o,P*.91,.775,-.731,.158,.074,.119,.031),$(i,l,P*.923,.78,-.675,.117,.049,.012,.006)}}$(i,a,0,.732,-.687,1.265,.076,.4,.035);for(const P of[-1,1])$(i,_,P*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,$(i,_,P*.328,.965,.185,.282,.116,.102,.044);Wt(i,new En(.128,.014,6,24),c,.335,.796,-.417).rotation.x=-.297;const T=e?-1.46:-1.317,S=e?1.976:2.055,x=ye(s?[[T,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[S,.81]]:e?[[T,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[S,.832]]:[[T,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[S,.81]]),v=ye(e?[[T,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[S,.57]]:[[T,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[S,.649]]),y=(P,A,D=0)=>{const N=M(A)-.05;return[(v(A)+D)*Math.sin(P*1.56),N+(x(A)-N+D)*Math.max(0,Math.cos(P*1.56))**(e?.834:.447),A]};if(st(i,a,32,2,(P,A)=>[K(-.754,.754,P),.679,K(-.851,.53,A)]),s)for(const P of[-1,1])st(i,l,27,6,(A,D)=>{const N=K(-.79+.173*(1-D),.79-.184*(1-D),A);return[P*(E(N)+.015-.027*(1-D)),K(.273,L(N)-.028,D),N]}),$(i,r,P*.859,.238,0,.054,.033,1.314),$(i,r,P*.353,.921,.789,.418,.356,.166,.066);const R=(P,A,D)=>{st(i,D,42,36,(N,G)=>y(2*N-1,K(P,A,G)))};R(T,.391,h),R(.391,s?1.032:S,s?h:e?l:o),s&&R(1.032,S,o);for(const P of[-1,1])if(ut(i,c,38,.019,A=>y(P*.892,K(T,.556,A),.01)),s){st(i,o,18,13,(A,D)=>y(P*A*.71,K(-.293+.161*A*A,1.074,D),.012));for(const A of[-.17,1.027])ut(i,r,21,.019,D=>y(P*(.701+.249*D),A+(A<0?-.708*D:.392*D),.016));ut(i,r,41,.02,A=>y(P*.701,K(-.129,1.052,A),.013)),ut(i,r,18,.013,A=>y(P*(.712+.215*A),.28,.016));for(let A=0;A<3;A++)$(i,f,P*(.124+A*.201),.429,-p-.026,.182,.079,.037,.014)}else if(e){ut(i,c,28,.013,A=>y(P*.839*A,.411,.009));for(let A=0;A<7;A++)ut(i,o,22,.014,D=>y(P*K(.676,.929,D),.621+.089*A+.103*D,.011))}else{st(i,o,34,13,(A,D)=>y(P*.698*A,K(-.245+.26*A*A,.512,D),.009)),ut(i,a,32,.022,A=>y(P*.719*A,-.252+.271*A*A,.012)),ut(i,a,13,.023,A=>y(P*K(.716,.901,A),.004-.931*A,.011)),ut(i,o,12,.03,A=>y(P*K(.651,.972,A),.39-.056*A,.013)),st(i,a,15,12,(A,D)=>y(P*K(.693,.974,D),K(.537,1.699-.264*D,A),.008));for(let A=0;A<14;A++)st(i,o,1,8,(D,N)=>y(P*K(.69,.959,N),.53+(.078*A+.031*D)*(1-.18*N),.021))}if(s){st(i,c,24,14,(P,A)=>y((P-.5)*1.495,1.047+.938*A,.011));for(let P=0;P<5;P++)for(let A=0;A<9;A++)ut(i,r,6,.011,D=>{const N=2*Math.PI*D;return y((A-4)*.148+P%2*.074+.077*Math.sin(N),1.172+P*.169+.107*Math.cos(N),.025)})}else{st(i,a,24,22,(P,A)=>y((P-.5)*(e?1.013:1.176),K(.538,S-.196,A),.009));for(let P=0;P<13;P++)st(i,e?a:r,24,2,(A,D)=>y((A-.5)*(e?1.026:1.18),.548+(.085*P+.045*D)*(S-.823),.018+.019*D));e||ut(i,o,33,.025,P=>y(0,K(.489,1.943,P),.035))}for(const P of[-1,1]){const A=P*p;st(i,e?g:o,36,13,(D,N)=>[(2*D-1)*K(E(A)-.051,E(A),N),K(.164,w(2*D-1,A)[1],N),A])}$(i,a,0,.275,-p-.009,1.321,.158,.033,.012),$(i,c,0,.264,-p-.028,.696,.103,.026,.008),$(i,c,0,.311,p+.006,1.481,.223,.032,.012);for(let P=-6;P<=6;P++)$(i,a,P*.099,.274,p+.046,.012,.169,.089);for(const P of[-1,1])$(i,f,P*.487,.293,-p-.033,.251,.061,.023,.008),$(i,d,P*.63,.293,-p-.034,.023,.057,.024),ke(i,16770744,P*.487,.29,-p-.065,.501,.241,.49);if(s){$(i,r,0,.623,p+.024,1.595,.217,.055,.015),$(i,a,0,.631,p+.058,1.544,.177,.035,.009);for(const P of[-1,1])for(let A=0;A<3;A++){const D=P*(.382+A*.147);Wt(i,new wn(.083,.083,.052,6),r,D,.635,p+.076).rotation.x=Math.PI/2,Wt(i,new en(.067,6),A===2?d:t.light,D,.635,p+.104),Wt(i,new en(.032,6),f,D,.635,p+.108)}$(i,r,0,.392,p+.036,1.63,.061,.096,.022)}else if(e){$(i,o,0,.73,p+.008,1.602,.219,.047,.023),$(i,a,0,.596,p+.025,1.576,.144,.053,.019);for(let P=0;P<4;P++){$(i,P===3?f:u,0,.548+P*.031,p+.052,1.51,.018,.009);for(const A of[-1,1])$(i,P===3?d:t.light,A*.565,.548+P*.031,p+.058,.365,.016,.006)}for(let P=0;P<6;P++)$(i,o,0,.692+.022*P,p+.03,1.562,.009,.016);$(i,o,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const P of[-1,1])$(i,a,P*.657,.848,1.926,.066,.077,.153)}else{$(i,a,0,.606,p+.007,1.547,.432,.03,.014),$(i,a,0,.651,p+.021,1.284,.298,.018,.009),$(i,u,0,.554,p+.032,1.276,.105,.021,.009);for(let P=0;P<7;P++)$(i,c,0,.646+.022*P,p+.036,1.205,.014,.013);n.push(zt(16722454),zt(6566156),zt(409385));for(const P of[-1,1]){$(i,r,.739*P,.609,p+.023,.171,.446,.068,.019),$(i,c,.739*P,.609,p+.056,.142,.419,.033,.01);for(let A=0;A<9;A++){const D=n[Math.floor(A/3)];$(i,D,.739*P,.436+.043*A,p+.073,.121,.036,.014,.005)}}}}function Fv(i){return i.chassis.wheelbase/2}function _h(i,t,e){const n=t.year<1935,s=t.year<=1935,r=t.id==="hpx",o=t.wheelRadius,a=s?.085:.113,c=s?.253:r?.213:.19,l=zt(1513501),h=zt(10977349),u=t.id==="aerolithe"?-.054:0,f=[u-t.chassis.wheelbase/2,u+t.chassis.wheelbase/2],d=[];for(const g of[-1,1]){const _=new De,m=(p,b)=>{const E=b.map(([M,L])=>new Rt(L,g*M));Wt(_,new Ma(E,40),p).rotation.z=-Math.PI*.5};if(m(l,[[-a,c],[-a,o-.035],[-a*.86,o-.009],[-a*.62,o],[a*.62,o],[a*.86,o-.01],[a,o-.044],[a+.002,c+.012],[a-.008,c]]),m(e.trim,[[a-.005,o-.067],[a+.004,o-.065],[a+.004,c+.025],[a-.005,c+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,c-.046],[a-.015,c-.019],[a,c-.012],[a,c],[a-.017,c+.002]]),m(e.black,[[.019,0],[.019,c-.021]]),r){m(e.paint,[[a+.005,.03],[a+.006,.12],[a,c-.017],[a-.018,c-.018]]);for(let p=0;p<24;p++){const b=p*Math.PI/12;$(_,e.trim,g*(a+.005),.161*Math.cos(b),.161*Math.sin(b),.004,.036,.015).rotation.x=b+.2}}else{const p=s&&(!n||t.year>1924),b=p?30:n&&t.id!=="t35"?12:8;for(let E=0;E<b;E++){const M=2*Math.PI*E/b;if(p)for(const L of[-1,1])ut(_,e.metal,2,.0031,w=>[g*K(.068+.019*L,.046,w),K(.045*Math.cos(M+.9*L),.237*Math.cos(M),w),K(.045*Math.sin(M+.9*L),.237*Math.sin(M),w)]);else{const L=Math.cos(M),w=Math.sin(M);$(_,n?e.paint:h,(n?.046:.073)*g,.109*L,.109*w,.06,n?.234:.159,n?.029:.039,.009).rotation.x=M,n||($(_,e.metal,.104*g,.102*L,.102*w,.003,.147,.012).rotation.x=M)}}}if(m(e.metal,[[a-.04,.054],[a,.05],[a+.019,.035],[a+.022,0]]),s)for(let p=0;p<2;p++)$(_,e.metal,g*(a+.018),0,0,.02,.018,.134,.008).rotation.x=p*Math.PI/2+.24;Gi(_);for(const p of f){const b=new De,E=_.clone();b.position.set(g*(s?.733:r?.743:.759),o,p),i.add(b),b.add(E),d.push(E)}}return d}function Ov(i,t,e,n){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const d=e.id==="firebird";return d?Dv(t,n):Iv(t,n,e.id,e.wheelRadius,Fv(e)),{wheels:_h(i,e,n),pipes:{x:d?0:-.656,y:d?.702:.329,twin:!1,z:d?2.41:1.942},indicators:[]}}const o=zt(16777215,Ee(512,128,d=>{d.fillStyle="#101623",d.fillRect(0,0,512,128),d.fillStyle="#eceee9",d.textAlign="center",d.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",d.fillText(e.name,256,94,454)})),a=[];s?Uv(t,n):Nv(t,n,r,a,e.id==="marzal");const[c,l,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];$(t,n.metal,0,c,l,h+.014,h*.25+.012,.026,.009),ze(t,o,0,c,l+.015,h,h*.25);const u=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const d of[-1,1]){const g=s?2.153:r?2.064:2.228;for(const _ of s?[0]:[-.057,.057]){const m=[d*u+_,f,g];Wt(t,new wn(.049,.049,.29,20),n.metal,...m).rotation.x=Math.PI*.5,Wt(t,new en(.041,20),n.black,m[0],f,g+.146)}s||ke(t,16717830,d*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:_h(i,e,n),pipes:{x:u,y:f,twin:!0},indicators:a}}function kv(i){const t=Ee(384,192,e=>{const n=e.createLinearGradient(0,0,0,192);n.addColorStop(0,"#90969f"),n.addColorStop(.19,"#fcfff6"),n.addColorStop(1,"#b5c5cb"),e.fillStyle=n,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(i.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(i.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return zt(16777215,t)}function Bv(i){return zt(16777215,Ee(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((o,a)=>e.addColorStop(a/5,o)),t.fillStyle=e,t.fillRect(0,0,768,256);function n(o,a,c,l,h,u="red"){const f=u==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:u==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(u!=="red"){t.save(),t.beginPath(),t.roundRect(o-c/2,a-l/2,c,l,h),t.clip();const d=t.createLinearGradient(0,a-l*.5,0,a+l*.5);(u==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((_,m)=>d.addColorStop(m/4,_)),t.fillStyle=d,t.fillRect(o-c/2,a-l/2,c,l);for(let _=0;_<c;_+=9)t.fillStyle="#1612255e",t.fillRect(o-c/2+_,a-l/2,3,l),t.fillStyle="#fff4ac70",t.fillRect(o-c/2+_+3,a-l/2,1.7,l);t.restore();return}for(const[d,g]of[39,23,12,4].entries())t.shadowBlur=g,t.fillStyle=t.shadowColor=f[d],t.beginPath(),t.roundRect(o-c/2+d*3,a-l/2+d*3,c-d*6,l-d*6,h),t.fill();t.shadowBlur=0}const s=Ru[i]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const o=s==="box"?2:s==="slat"?1:4;for(let a=0;a<o;a++){const c=553/o;n(52+c*(a+.5),100,c-19,s==="slat"?60:105,9)}n(672,119,103,157,9,"amber"),n(148,199,203,40,8,"white"),n(433,199,317,40,6)}else if(s==="bar"){for(const o of[62,138,205])n(345,o,578,38,9);n(693,111,62,133,6,"amber")}else if(s==="tower"){n(381,51,605,57,8,"amber");for(let o=0;o<3;o++)n(381,106+42*o,615,36,11);n(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let o=function(a){t.beginPath();for(const[c,l]of a)t.lineTo(c,l);for(const[c,l]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=c*1.48,t.shadowColor="#ff0003",t.strokeStyle=l,t.lineWidth=c,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const a of[0,1])o([[712,49+a*73],[273,49+a*73],[79,94+a*73],[262,135+a*73],[528,135+a*73]]);else if(s==="matrix"){o([[50,64],[626,64],[721,140]]);for(let a=0;a<5;a++)o([[121+a*115,129],[187+a*115,197]])}else if(s==="sport"){o([[15,133],[193,133],[323,52],[716,52]]);for(let a=0;a<3;a++)o([[336+131*a,193],[435+a*131,104]])}else s==="blade"?o([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(o(Array.from({length:28},(a,c)=>{const l=.49+c*.207;return[407+311*Math.cos(l),128+81*Math.sin(l)]})),n(491,122,243,33,6,"white"))}else if(s==="triple"){for(let o=0;o<3;o++)n(133+241*o,108,186,141,68,o===1?"white":"red");n(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||i==="kagero"||i==="homura"){const o=s==="oval"||i==="homura";for(const[a,c,l,h]of o?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const u=t.createRadialGradient(a-6,c-4,0,a,c,l*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,d])=>u.addColorStop(+f,String(d))),t.save(),t.translate(a,c),t.scale(1,h/l),t.translate(-a,-c),t.fillStyle=u,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(a,c,l*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const d=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(a+Math.cos(d)*l*.49,c+Math.sin(d)*l*.49),t.lineTo(a+Math.cos(d)*l*.96,c+Math.sin(d)*l*.96),t.stroke()}t.restore()}o||(n(694,85,85,88,16,"amber"),n(694,168,85,55,12,"white"))}else if(i==="hakurei"){for(let o=0;o<3;o++)n(129+o*216,108,183,94,17);n(158,198,196,38,8,"white"),n(643,196,168,41,8,"amber")}else if(i==="wakaba")n(385,47,661,50,16,"amber"),n(385,139,658,90,18),n(408,214,613,37,6,"white");else{for(const o of[68,147])n(350,o,597,47,22);n(697,92,76,115,16,"amber"),n(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let o=0;o<256;o+=6)t.fillRect(0,o,768,2);for(let o=0;o<768;o+=8)t.fillRect(o,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[o,a]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function zv(i,t,e,n){const{hatch:s,low:r,gold:o,square:a,tail:c,snout:l}=e,{metal:h,trim:u,black:f}=n,d=Bv(t.id),g=r||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?u:n.paint,_=s?.695:a?.704:r?.686:.691,m=e.design?e.design.panel[1]/2:s?.131:r?.086:a?.098:.114,p=e.design?.panel[0]??(s?.656:r?.227:a?.333:.315),b=zt(16777215,Ee(512,128,T=>{T.textAlign="center",T.font="italic bold 64px Arial";const S=t.name.split(" ")[0].split("").join(" ");T.fillStyle="#11141e",T.fillText(S,257,86,488),T.fillStyle="#dae5f4",T.fillText(S,256,80,488)}));b.transparent=!0;const E=yv(e),M=bv(),L=kv(t);s||st(i,g,44,8,(T,S)=>c((2*T-1)*(e.vintage?.91:1),_+K(-m,m,S),.003)),!e.vintage&&(r||o)&&ut(i,f,34,.005,T=>c((2*T-1)*.982,_-m,.005));for(const T of[-1,1]){const S=(A,D)=>(N,G)=>{const k=2*G-1,j=2*N-1,it=K(p-A,(e.vintage?.931:.984)+A,N)-k*k*(e.vintage?.005:.026)*j,ot=_+(e.modern?.084*N-.032:e.id==="homura"?.055*N-.019:.027*N-.012)*(a?0:1)+k*(m+A*.86)*(1-(a?.035:.186)*j**4);return c(T*it,ot,D+.009*(1-k*k)*(1-j*j))};st(i,f,16,7,S(.014,.009)),st(i,d,23,9,S(0,.017)),ut(i,u,20,.005,A=>S(.007,.02)(A,1)),e.vintage||ut(i,n.smoke,18,.004,A=>S(.007,.02)(A,0));const x=c(T*(p+.944)*.5,_,.107);ke(i,16713746,...x,s?.551:.991,.346,.471),ke(i,16718096,...x,1.11,.062,.209);const v=uc[e.id],y=(A,D)=>(N,G)=>{const k=K(v?.[0]??(e.modern?e.touring?.327:.381:a?.298:s?.247:r?.443:.359),e.modern?.967:.946,N)-(.009+(G-.5)**2*.1)*(N*2-1)+(e.modern?.085:r?.039:.014)*(1-G)*(1-N);return l(T*k,(v?.[1]??(e.id==="nagi"?.493:e.modern?.574:a?.606:s?.571:r?.61:.591))+(G-.5)*((v?.[2]??(e.id==="nagi"?.062:e.modern?.104:a?.146:s?.154:r?.091:.125))+A-.048*N**3)+(v?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*N,D)};st(i,u,12,3,y(.029,.009)),st(i,E,18,6,y(0,.017));const R=y(0,.106)(.396,.52);e.id!=="nagi"&&ke(i,e.vintage?16767636:10149375,...R,.893,.192,.307),e.modern&&ut(i,u,16,.005,A=>y(0,.021)(A,1));const P=c(.283*T,.391,.01);ut(i,u,9,.004,A=>c(T*(.25+.036*A),.289+.227*A,.006)),ke(i,12184319,...P,.211,.104,.11)}Sv(i,e,n,M);const w=r?-.278:s?.197:0;$(i,u,w,.397,-2.181,.372,.199,.037,.01),ze(i,L,w,.397,-2.202,.34,.173).rotation.y=Math.PI,st(i,b,10,3,(T,S)=>c((T-.5)*.343,.62+.075*S,.019));for(const T of[-1,1])$(i,h,T*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=T*-.44;return $(i,u,0,.406,2.147,.407,.224,.026,.012),$(i,h,0,.408,2.163,.352,.186,.012,.005),ze(i,L,0,.408,2.171,.344,.176),$(i,h,0,.528,2.16,.293,.012,.014),Ev(i,e,n,M)}function Wr(i,t){const e=new De,n=new De;e.add(n);const s={paint:ms(parseInt(i.color.slice(1),16),t,"paint"),smoke:ms(331291,t,"glass"),backlight:ms(264208,t,"windshield"),window:ms(198410,t,"glass"),trim:ms(1317157,t,"trim"),metal:ms(11976139,t,"metal"),black:zt(329228),light:zt(15868710)};for(const w of[s.backlight,s.window])w.transparent=!0,w.depthWrite=!1,w.forceSinglePass=!0;const r=[...ur,...Ss].some(w=>w.id===i.id),o=ua.some(w=>w.id===i.id),c=(()=>{if(o)return Lv(e,n,i,s);if(r)return Ov(e,n,i,s);const w=Cv(n,i,s),T=Cu(e,w,s);Pv(n,w,s);const S=zv(n,i,w,s);return Tv(n,w,s),e.scale.set(...w.scale),{wheels:T,pipes:S,sh:w,indicators:[]}})(),l="sh"in c?c.sh:void 0,{wheels:h,pipes:u,indicators:f}=c;Gi(n);const d=Av(n,s);if(r){const w=i.id==="aerolithe";d.scale.set(.81,w?.95:.837,.876),d.position.set(0,w?.051:-.06,w?.383:-.294),i.year<1935&&d.position.set(i.id==="t35"?-.144:-.036,.233,.414),i.id==="firebird"&&d.position.set(-.295,.238,-.473)}else l&&!l.open&&(d.scale.set(.955,.94,.96),d.position.set(.012,l.roof-1.315,-.271));Gi(d);const g="z"in u&&typeof u.z=="number"?u.z:2.46,_=[u.x,...u.twin?[-u.x]:[]].map(w=>[ke(e,16741433,w,u.y,g,.47,.417,0),ke(e,12443391,w,u.y+.009,g-.07,.25,.254,0)]),m=l?l.touring?.017:l.vintage||l.hatch?.008:l.gt?-.007:0:0,p=new Set;e.traverse(w=>{w instanceof qe&&w.material instanceof sn&&p.add(w.material)});const b=n.children.filter(w=>w instanceof ha&&w.position.z>1.4&&w.material.color.r>.8).map(w=>({m:w.material,base:w.material.opacity}));let E=!1,M=i.stockTire.widthMm,L=0;return{root:e,fitTires(w=i.stockTire.widthMm){if(M===w)return;M=w;const T=w/i.stockTire.widthMm;for(const S of h){S.scale.x=T;const x=Math.sign(S.parent.position.x);S.position.x=x*(1-T)*(i.year<1935?.058:.085)}},dispose(){e.removeFromParent();const w=new Set,T=new Set;e.traverse(S=>{S instanceof qe&&w.add(S.geometry),(S instanceof qe||S instanceof ha)&&T.add(S.material)}),w.forEach(S=>S.dispose()),T.forEach(S=>{S instanceof xa&&S.map?.dispose(),S.dispose()})},tick(w,T,S,x,v,y=!1,R=0,P=0,A=0){if(y!==E&&(E=y,p.forEach(N=>{N.uniforms.studio.value=y})),d.visible=!y&&!o,f.length){const N=y||T<.1||S<-.5?0:S>.5?2:1;f.forEach((G,k)=>G.color.setHex(k===N?[16722454,16755495,4063107][k]:[6557724,6566156,409385][k]))}const D=1-Math.exp(-14*v);n.rotation.x+=(S*.00176+(x>0?-.014:0)-n.rotation.x)*D,n.position.y+=(m+(x>0?.013:0)-n.position.y)*D,n.rotation.z+=(P*.0045-n.rotation.z)*D;for(const N of h)N.rotation.x=-w/i.wheelRadius,N.parent&&N.parent!==e&&N.parent.position.z<0&&(N.parent.rotation.y=-R);for(const{m:N,base:G}of b)N.opacity=G*(1+A*2.45);for(const[N,G]of _)x>0&&L===0&&T>8?(N.material.opacity=1.55,G.material.opacity=2):(N.material.opacity*=Math.exp(-v*16),G.material.opacity*=Math.exp(-v*14));L=x}}}const Gv=new B(0,1,0),dc=6586275;function Hv(){return new sn({side:yn,uniforms:{loop:{value:0},len:{value:xi},grain:{value:Eu()},weather:{value:0},brakes:{value:0},mist:{value:new ae(dc)},density:{value:.009}},vertexShader:`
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
      }`})}function Pn(i,t,e,n,s,r,o,a){const c=[],l=[],h=[];for(let f=e;f<=n;f+=2){const d=ki(f,i.userData.dir);for(const[_,m]of[[s,r],[o,a]])c.push(d.x+_*Math.cos(d.heading),d.y+m,d.z+_*Math.sin(d.heading)),l.push(_,f);const g=f-e;g&&h.push(g-2,g-1,g,g-1,g+1,g)}const u=new Le;u.setAttribute("position",new oe(c,3)),u.setAttribute("uv",new oe(l,2)),u.setIndex(h),Wt(i,u,t)}function Vv(){const i=Ee(256,512,e=>{let n=17;const s=()=>(n=Math.imul(48271,n)>>>0)/4294967296;e.fillStyle="#0b111e",e.fillRect(125,39,6,473);for(let r=406;r>10;r-=6+s()*10)for(const o of[-1,1]){const a=(4+Math.pow(r/415,.78)*100)*(.55+.58*s()),c=a*(.15+s()*.33),l=["#091421","#0d1b2a","#192a38","#24364a","#112037"][Math.floor(s()*5)];e.strokeStyle=l,e.lineWidth=3,e.beginPath();for(let h=0;h<23;h++){const u=h/23,f=128+o*u*a,d=r+c*u+(s()-.5)*9;e.moveTo(f,d),e.lineTo(f+o*(2+s()*15),d-4+s()*24),e.lineTo(f+o*2,d+14*s())}e.stroke(),e.strokeStyle="#6b82a060",e.lineWidth=1,e.beginPath();for(let h=0;h<16;h++){const u=s(),f=128+o*u*a,d=r+c*u+(s()-.5)*7;e.moveTo(f,d),e.lineTo(f+o*s()*12,d+s()*6)}e.stroke()}}),t=zt(16777215,i);return t.alphaTest=.45,t}function Wv(){return zt(16777215,Ee(256,192,i=>{i.fillStyle="#fff4d5",i.fillRect(0,0,256,192),i.fillStyle="#ed3819";for(const t of[-22,99]){i.beginPath();for(const[e,n]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])i.lineTo(e+t,n);i.fill()}}))}function Xv(){const i=Ee(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=-1;n<=8;n++){const s=n*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(n+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return i.wrapS=i.wrapT=ni,i.repeat.set(1/6,1/6),zt(12832478,i)}function qv(i,t,e,n){const s=n!=="up",r=ga(n).length-1,o=zt(1520950),a=zt(1581876),c=Ee(128,128,w=>{w.strokeStyle="#3e4859",w.lineWidth=1.4,w.beginPath();for(let T=-128;T<=256;T+=12)w.moveTo(T,0),w.lineTo(T+128,128),w.moveTo(T,0),w.lineTo(T-128,128);w.stroke()});c.wrapS=c.wrapT=ni,c.repeat.set(.51,.51);const l=zt(10270422,c);l.transparent=!0,l.depthWrite=!1,l.opacity=.55,l.forceSinglePass=!0;const h=zt(16777215,Ee(1024,128,w=>{w.fillStyle="#172341",w.fillRect(0,0,1024,128),w.fillStyle="#25ffdb",w.fillRect(0,113,1024,15),w.font="italic 900 73px Arial",w.textAlign="center",w.fillText("NIGHT RUN    //    RACING",512,83,940)})),u=zt(16777215,Ee(512,256,w=>{w.fillStyle="#13192b",w.fillRect(0,0,512,256);for(let x=0;x<32;x++)for(let v=0;v<14;v++)w.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(x*v+v+x*5)%7],w.fillRect(x*16,18*v,14,15);let T=145;const S=()=>(T=Math.imul(48271,T)>>>0)/4294967296;for(let x=0;x<16;x++)for(let v=0;v<43;v++){const y=v*12+2*S(),R=x*16+Math.floor(5*S());S()<.18||(w.fillStyle="#161a2b",w.fillRect(y,R,11,13),w.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(S()*6)],w.fillRect(y+1,R+3,8,8),w.fillStyle="#211727",w.fillRect(y+3,R-1,5,5))}w.fillStyle="#211f2d",w.fillRect(241,0,28,256),w.fillStyle="#9b8f90";for(let x=0;x<20;x++)w.fillRect(241,x*13,28,2);w.fillStyle="#fffdef",w.fillRect(0,0,512,6)})),f=zt(1845045),d=zt(8885161),g=zt(5398647),_=zt(14282491),m=zt(16764517),p=Wv(),b=Xv(),E=zt(16777215,Ee(1024,128,w=>{w.fillStyle="#121b2c",w.fillRect(0,0,1024,128),w.fillStyle="#33fbe6",w.fillRect(0,119,1024,9),w.font="italic 900 63px Arial",w.textAlign="center",w.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let T=0;T<8;T++)for(let S=0;S<4;S++)(T+S)%2===0&&(w.fillStyle="#e6efff",w.fillRect(T*30,30*S,30,30),w.fillRect(784+T*30,30*S,30,30))}));let M=433;const L=()=>(M=Math.imul(48271,M)>>>0)/4294967296;for(let w=s?0:-100;w<(s?r:r+100);w+=100){const T=new De,S=new De,x=s?Math.min(r,w+100):w+100;T.userData.dir=n,T.userData.mid=w+50,i.add(T),T.add(S),Pn(T,t,w,x,-5.4,0,5.4,0);const v=!s&&w>=100&&w<1400?Math.sign(ki(w+48,"up").k):0;for(const y of[-1,1]){const R=y*5.24;if(Pn(T,s?o:f,w,x,y*5.3,-.02,y*27,s?-.24:-5.4),s){const P=T.children.length;Pn(T,l,w,x,y*6.24,.2,y*6.38,2.7);const D=T.children[P].geometry.attributes.uv;for(let N=0;N<D.count;N++)D.setXY(N,D.getY(N),N%2*2.5);Pn(T,g,w,x,y*6.38,2.68,y*6.38,2.74),Pn(T,g,w,x,y*6.3,1.25,y*6.3,1.31)}else Pn(T,a,w,x,y*27,-5.4,y*27,-73),y===v&&Pn(T,f,w,x,y*7.4,4.53,y*23,-2.4);if(Pn(T,d,w,x,R,s?0:.4,R,s?.94:.68),Pn(T,g,w,x,R-y*.016,.445,R-y*.016,.519),Pn(T,_,w,x,R-y*.018,.659,R-y*.018,.686),y===v){const P=T.children.length;Pn(T,b,w,x,y*5.82,0,y*7.4,4.54);const D=T.children[P].geometry.attributes.uv;for(let N=0;N<D.count;N++)D.setXY(N,D.getY(N),N%2*4.54)}}for(let y=w;y<x;y+=2){const R=ki(y,n),P=(A,D,N,G=0)=>(A.position.set(R.x+D*Math.cos(R.heading),R.y+N,R.z+D*Math.sin(R.heading)),A.rotation.y=-R.heading+G,A);for(const A of[-1,1]){if(s&&y%6===0&&(P($(S,g,0,0,0,.072,2.81,.072),A*6.31,1.41),y%30===0&&P($(S,_,0,0,0,.15,.11,.14),A*6.31,2.82)),s&&y%10===0&&Math.abs(R.k)<.006&&(P(ze(S,h,0,0,0,9.94,.91),A*5.16,.49,Math.PI*.5).scale.x=-A),s&&y%20===0&&(y<132||y>r-100||Math.abs(R.k)>.006&&R.k*A<0&&y%120<80)){const D=P(ze(S,u,0,0,0,19.96,9),A*14,3.52,Math.PI*.5);D.rotation.order="YXZ",D.rotation.x=A*.81,P($(S,g,0,0,0,6.2,.32,20),A*15,9.6),P($(S,_,0,0,0,.29,.15,19.72),A*12.04,9.41),P($(S,f,0,0,0,.29,9.6,.29),A*16,4.8)}if(y%4===0&&(P($(S,g,0,0,0,.12,.84,.13),A*5.33,.4),y%8===0&&P($(S,m,0,0,0,.106,.12,.088),A*5.3,.87)),Math.abs(R.k)>.006&&A*R.k<0&&y%12===0&&(P($(S,g,0,0,0,.078,1,.08),A*5.31,1.04),P(ze(S,p,0,0,0,1.19,.88),A*5.29,1.63,-A*.59).scale.x=-A),!s&&(A===v||A*R.k>.001||y%6===0)&&(y>70&&y<1430||A===1)){const D=7+L()*12,N=8+L()*13,G=A===v?.3*(N-6):-4.5;P(ze(S,e,0,0,0,D*.55,D),A*N,G+D*.5,A*(L()*.63+.23)),P(ze(S,e,0,0,0,D*.49,D*.97),A*N,G+D*.485,-A*.86)}!s&&(y===0||y===xi)&&P($(S,f,0,0,0,.28,5.64,.32),A*5.06,2.82)}if(y===(s?20:0)||!s&&y===xi){if(s)for(const A of[-1,1])P($(S,g,0,0,0,.26,5.64,.32),A*5.29,2.82);P($(S,f,0,0,0,10.8,1.27,.32),0,5.55);for(const A of[-1,1])P(ze(S,E,0,0,0,10.32,1.22),0,5.55,A>0?0:Math.PI).translateZ(.17)}if((y-8)%32===0){const A=(y-8)%64===0?-1:1;P($(S,g,0,0,0,.113,7.8,.113),A*5.51,3.9),P($(S,g,0,0,0,2.25,.092,.12),A*4.42,7.82),P($(S,m,0,0,0,1.26,.11,.34),A*3.44,7.73);const D=R.x+A*3.44*Math.cos(R.heading),N=R.z+A*3.44*Math.sin(R.heading);ke(T,16758352,D,R.y+7.63,N,5.72,4.19,.65),ke(T,16773081,D,R.y+7.65,N,2.33,.38,1)}}Gi(S)}}class $v{constructor(){O(this,"scene",new Dc);O(this,"tracks",new Map);O(this,"track",new De);O(this,"camera",new Xe(52,1,.09,260));O(this,"road",Hv());O(this,"trees",Vv());O(this,"drops",wu());O(this,"fog",new lr(dc,.009));O(this,"city",new lc().load(he.venues[1].image));O(this,"sky",new lc().load(he.venues[3].image));this.city.colorSpace=this.sky.colorSpace=We,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,n,s){const r=n.loop?n.direction:"up";this.tracks.get(r)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(r)??new De,this.tracks.has(r)||(qv(this.track,this.road,this.trees,r),this.tracks.set(r,this.track)),this.scene.add(this.track));const{root:o}=e,a=n.car,c=n.at,l=c.heading;o.parent!==this.scene&&this.scene.add(o);const h=this.camera,u=c.x+n.offset*Math.cos(l),f=c.z+n.offset*Math.sin(l),d=ki(n.progress+8,n.direction),g=l+n.headingError*.57+d.k*3.3;this.track.rotation.y=g,this.track.position.set(-u,-c.y,-f).applyAxisAngle(Gv,g);for(const M of this.track.children){const L=Math.abs(M.userData.mid-n.position);M.visible=L<292||n.loop&&n.lapLength-L<292}o.position.set(0,.012,0),o.rotation.set(Math.atan(c.grade),g-l-n.headingError,0,"YXZ"),e.fitTires(a.spec.tireGeometry?.widthMm),e.tick(a.distance,a.speed,a.accel,a.shifting,s,!1,n.wheelAngle,n.lateral,n.brake),h.aspect=innerWidth/innerHeight,h.fov=51+Math.min(7,a.speed*.156)+Math.max(0,1-h.aspect)*26;const _=6.32+Math.max(0,1-h.aspect)*3.8;h.position.set(0,2.36-c.grade*_,_),h.lookAt(0,.91-Math.min(1,Math.max(0,(h.aspect-.62)*1.8))*1.74+d.grade*8,-8),h.updateProjectionMatrix();const m=n.weather,p=n.loop?this.city:this.sky;this.scene.background=p,p.repeat.set(Math.min(.89,.44*h.aspect),n.loop?1.79:1.08),p.offset.set((1-p.repeat.x)*(.5+.47*Math.sin(g)),1-p.repeat.y-(n.loop?.12:.11)),this.scene.backgroundIntensity=[1,.53,.9][m],this.fog.density=[.009,.012,.015][m],this.fog.color.setHex([dc,5531274,10202060][m]),this.trees.color.setHex(m===2?12114431:16777215);const b=this.road.uniforms,E=this.drops.material.uniforms;b.mist.value.copy(this.fog.color),b.density.value=this.fog.density,b.loop.value=+n.loop,b.len.value=n.lapLength,b.weather.value=m,b.brakes.value=n.brake,this.drops.visible=m!==0,E.snow.value=m===2,E.time.value+=s,E.size.value=t.getPixelRatio(),E.travel.value=a.distance,E.speed.value=a.speed/50,t.render(this.scene,h)}}class Yv{constructor(t,e){O(this,"renderer");O(this,"lookup");O(this,"scene",new Dc);O(this,"camera",new Xe(32,1,.08,90));O(this,"mirror",new Xe);O(this,"buffer",new Wn(768,432));O(this,"ground");O(this,"model");O(this,"thumbnails",new Map(Object.entries(Oh)));O(this,"thumbs",new Wn(448,218));O(this,"wall",Ee(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[n,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=We,this.scene.background=this.wall,this.ground=new qe(new Vi(130,130),new sn({uniforms:{image:{value:this.buffer.texture},transform:{value:new be},tint:{value:new ae},garage:{value:Hc},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${Tu}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e){const n=this.lookup(t);this.model&&n!==this.model&&this.scene.remove(this.model.root),this.model=n,n.root.position.set(0,0,0),n.root.rotation.set(0,0,0),n.fitTires(e),n.tick(0,0,0,0,1,!0),this.scene.add(n.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const n=this.camera;n.clearViewOffset();const{width:s,height:r}=this.thumbs;n.aspect=s/r,n.fov=25,n.position.set(-5.98,2.13,3.8),n.lookAt(0,.618,0),n.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const o=new Uint8Array(s*r*4),a=this.renderer,c=a.getClearColor(new ae).clone(),l=a.getClearAlpha();a.setClearColor(0,0),a.setRenderTarget(this.thumbs),a.render(this.scene,n),a.readRenderTargetPixels(this.thumbs,0,0,s,r,o),a.setRenderTarget(null),a.setClearColor(c,l);const h=document.createElement("canvas");h.width=s,h.height=r;const u=h.getContext("2d"),f=u.createImageData(s,r),d=s*4;for(let _=0;_<r;_++)f.data.set(o.subarray(_*d,(_+1)*d),(r-_-1)*d);u.putImageData(f,0,0);const g=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,g),this.scene.background=this.wall,this.ground.visible=!0,g}draw(t,e,n){this.use(t.id,t.tireGeometry?.widthMm);const s=window.innerWidth,r=window.innerHeight,o=s/r,a=o<1.1,c=this.renderer,l=this.camera,h=Math.min(a?.707:1.33,o*(a?1.135:.832));l.fov=2*Math.atan(.5/(h*1.17))*180/Math.PI;const u=a?.5:.643,f=a?.325:.4,d=8.38+Math.max(0,n-2.225)*.46;l.position.set(-Math.sin(e)*d,n,Math.cos(e)*d),l.lookAt(0,.671,0),l.setViewOffset(s,r,(.5-u)*s,(.5-f)*r,s,r),l.updateProjectionMatrix();const g=this.mirror;g.copy(l),g.position.y*=-1,g.lookAt(0,-.671,0),g.setViewOffset(s,r,(.5-u)*s,(f-.5)*r,s,r),g.updateProjectionMatrix(),g.updateMatrixWorld();const _=this.ground.material.uniforms,m=this.model.root.children.find(p=>p instanceof De&&p.position.z>0);_.axle.value=(m?.position.z??1.3)*this.model.root.scale.z,_.halfWidth.value=Math.abs(m?.position.x??.836)*this.model.root.scale.x,_.tint.value.set(t.color),_.transform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),this.ground.visible=!1,c.setRenderTarget(this.buffer),c.render(this.scene,g),c.setRenderTarget(null),this.ground.visible=!0,c.render(this.scene,l)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function Kv(){const i=Ee(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((n,s)=>e.addColorStop(s/6,n)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let n=0;n<4;n++){const s=n*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let n=16;n<1024;n+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(n,59,72,16),t.fillStyle="#ffefac",t.fillRect(n+5,64,62,5)});return i.wrapS=ni,i.repeat.x=60,zt(16777215,i)}function jv(){const i=Ee(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let n=-128;n<646;n+=12)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.moveTo(n,0),e.lineTo(n-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});i.wrapS=ni,i.repeat.x=90;const t=zt(16777215,i);return t.transparent=!0,t.depthWrite=!1,t}function gs(i,t,e){return zt(16777215,Ee(1024,160,n=>{n.fillStyle=e,n.fillRect(0,0,1024,160),n.fillStyle=t,n.fillRect(0,0,1024,7),n.fillRect(0,153,1024,7),n.textAlign="center",n.font="italic 900 102px Arial, sans-serif",n.shadowColor=t,n.shadowBlur=17,n.fillText(i,512,118,905),n.shadowBlur=0;for(let s=0;s<3;s++){n.beginPath();let r=24+s*18;n.moveTo(r,133),n.lineTo(r+31,29),n.lineTo(r+42,29),n.lineTo(r+11,133),n.fill()}}))}function Zv(i){const t=new De;i.add(t);const e=zt(2175313),n=zt(7835049),s=Kv(),r=jv(),o=zt(15137535),a=zt(16723535),c=[gs("夜  走  會","#f4fcff","#2b30aa"),gs("AXION    TIRES","#fafcff","#c51a34"),gs("K  A  I  T  O","#56fff2","#061938"),gs("流  星  工  業","#fff3d3","#b5284f")],l=[100,200,300].map(g=>gs(g+" M","#edffff","#086165")),h=[];for(const g of[-1,1]){const _=5.34*g;ze(t,s,_,.495,-270,600,1.01).rotation.y=-g*Math.PI*.5,ze(t,r,_+.05*g,1.528,-270,600,1.11).rotation.y=-g*Math.PI*.5;for(const m of[1,1.95])$(t,e,_,m,-270,.135,.065,600);for(let m=0;m<24;m++){const p=-15-m*24;if($(t,e,_,.8+2.8,p,.123,7.2,.142),$(t,n,_-.068*g,3.6,p,.035,7.2,.08),$(t,e,_-.85*g,7.315,p,1.86,.096,.136).rotation.z=-g*.19,$(t,n,_-1.91*g,7.48,p,.934,.14,.262),$(t,o,_-1.91*g,7.394,p,.881,.051,.254),h.push(new B(_-1.91*g,7.25,p+.08)),m%3!==1&&(ze(t,c[(m+(g>0?1:0))%4],_-.09*g,1.496,p+6,6.34,.93).rotation.y=-g*Math.PI*.5),m%4===1)for(let b=0;b<4;b++)$(t,a,_-.081*g,1.12,p+2.1+b*1.55,.052,.15,.48)}l.forEach((m,p)=>{ze(t,m,_-.5*g,2.24,-100*(p+1),2.15,.528),$(t,e,_,1.665,-100*(p+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){$(t,e,6.46*g,8,m,1.08,16,1.7),$(t,n,6.46*g,8,m+.88,.675,16,.05),$(t,a,6.46*g,16.12,m,.207,.175,.207),$(t,o,6.46*g,8,m+.926,.088,16,.073);for(const p of[-1,1])for(let b=1;b<6;b++){const E=5.8*b,M=12.85-b*.616;$(t,n,6.47*g,M/2+2,m+E*p/2,.07,Math.hypot(M,E),.07).rotation.x=-p*Math.atan2(E,M)}}}for(const g of[-84,-226,-368])$(t,e,0,13.67,g,13,.667,1.12),$(t,n,0,13.51,g+.56,13,.263,.05);for(const g of[-1,1])$(t,e,g*5.1,3,-402,.35,6,.48);ze(t,gs("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),Gi(t);const u=Ee(128,128,g=>{const _=g.createRadialGradient(64,64,0,64,64,64);for(const[m,p]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])_.addColorStop(m,p);g.fillStyle=_,g.fillRect(0,0,128,128)}),f=zt(16777215,u);f.transparent=!0,f.blending=aa,f.depthWrite=!1,f.forceSinglePass=!0;const d=new De;i.add(d);for(const g of h)ze(d,f,g.x,g.y,g.z,5.15,4.6),ze(d,f,g.x,g.y,g.z,8.715,.525);Gi(d)}function Jv(i){const t=new sn({uniforms:{noiseTex:{value:Eu()},reflectionMap:{value:i},surface:{value:0},mist:{value:new ae},mirror:{value:new be},cars:{value:new Ae}},vertexShader:`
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
      }`}),e=new qe(new Vi(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const po=(i,t,e)=>Math.min(e,Math.max(t,i)),Li=-1.64,xh=matchMedia("(prefers-reduced-motion: reduce)").matches;class Qv{constructor(t,e){O(this,"mountain");O(this,"renderer");O(this,"scene",new Dc);O(this,"studio");O(this,"camera",new Xe(47,1,.14,240));O(this,"rear",new Xe);O(this,"sky",new Be);O(this,"drops",wu());O(this,"venue",-1);O(this,"rivalId",_s.id);O(this,"player",Wr(On,this.sky));O(this,"rival",Wr(_s,this.sky));O(this,"models",new Map([[On.id,this.player]]));O(this,"buffer",new Wn(512,256,{depthBuffer:!0}));O(this,"road",Jv(this.buffer.texture));O(this,"particles",new De);O(this,"smoke",[]);O(this,"shake",0);O(this,"follow",0);O(this,"fov",0);O(this,"width",0);O(this,"height",0);O(this,"scale",1);O(this,"frame",0);O(this,"fpsTime",0);O(this,"fpsCount",0);O(this,"normalFrames",0);O(this,"quality","auto");O(this,"resized",!0);O(this,"elapsed",0);O(this,"lastPos",0);O(this,"mirrorFrame",-1);O(this,"aim",0);this.renderer=new _v({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new Yv(this.renderer,s=>this.model(s)),this.scene.fog=new lr(4221347,.0082),this.sky.colorSpace=We,this.sky.wrapT=this.sky.wrapS=vi,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),Zv(this.scene);const n=Ee(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new ha(new Uc({map:n,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??Wr(hn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[n,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(n);break}}return e}preview(t,e,n){this.resized&&this.resize(),this.studio.draw(t,e,n)}conditions(t){const{venue:e,weather:n}=t.conditions;this.venue!==e&&(this.venue=e,new _u().load(he.venues[e].image,o=>{this.venue===e&&(this.sky.image=o,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=Wr(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=n===2?"#929ebd":he.venues[e].fog;this.scene.fog=new lr(s,.0082+n*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=n,this.drops.visible=n!==0,this.drops.material.uniforms.snow.value=n===2,this.scene.backgroundIntensity=[1,.69,.85][n],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,n=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const s=po(Math.round(t*n*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((n,s)=>{const r=(s/7+this.elapsed*1.54)%1,o=s<7?t.player:t.rival;n.material.opacity=(1-r)*o.slip*.73,n.visible=n.material.opacity>.009,n.visible&&(n.position.set((s<7?Li:-Li)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(o.spec.drive==="FF"||o.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-o.distance+r*1.85),n.material.rotation+=e*(.55+s*.37),n.scale.setScalar(.7+r*1.67))})}renderPass(t,e,n){this.prepare(e,n),this.mountain??(this.mountain=new $v),this.mountain.draw(this.renderer,this.player,t,e)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=po(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const n=this.resized;return n&&this.resize(),n}render(t,e,n){const s=t.player,r=t.rival,o=this.prepare(e,n);this.elapsed+=e;const a=this.width/this.height<1.02,c=1-Math.exp(-e*4.25),l=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*c*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,c*3),this.fov+=((xh?0:l*.095+Math.max(0,s.accel)*.006)-this.fov)*c,this.aim+=(po((r.distance-s.distance)/8,-1,1)-this.aim)*c;const h=this.follow,u=this.camera,f=u.aspect,d=Math.min(1.16,f*(a?.688:.655))*(1-this.fov);u.fov=2*Math.atan(.5/d)*180/Math.PI;const _=(a?.27:.342)*(1-h)+.012*h,m=a?.31:.374,p=1.586+.238*h+(xh?0:this.shake),b=d/f,E=a?4.85:4.4;u.position.set(Li-(a?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,p,-s.distance+2.2+E+h*.77),u.rotation.set(0,-_,0);const M=a?.38:.353,L=m+b*.044+(a?.157:.105)*h;u.setViewOffset(this.width,this.height,(.5-L)*this.width,(.5-M)*this.height,this.width,this.height),u.updateProjectionMatrix(),u.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*f/1.5+.1),1/(M+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Li,0,-s.distance),this.rival.root.position.set(-Li,0,-r.distance),this.player.fitTires(s.spec.tireGeometry?.widthMm),this.rival.fitTires(r.spec.tireGeometry?.widthMm),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e),this.smokeStep(t,e);const w=this.road.material.uniforms;w.cars.value.set(Li,-s.distance,-Li,-r.distance);const T=this.drops.material.uniforms;if(T.time.value=this.elapsed,T.speed.value=l,T.travel.value=s.distance,T.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,o||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:n?1:4)){this.mirrorFrame=this.frame;const S=this.rear;S.copy(u),S.position.y*=-1,S.setViewOffset(this.width,this.height,(.5-L)*this.width,(M-.5)*this.height,this.width,this.height),S.updateProjectionMatrix(),S.updateMatrixWorld(),w.mirror.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,S),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,u)}}const Mh=i=>Math.min(1,Math.max(0,i));class t_{constructor(t){O(this,"b");O(this,"keys",new Set);O(this,"left",-1);O(this,"right",-1);O(this,"gas",0);O(this,"pedal",0);O(this,"change",0);O(this,"shiftClutch",0);O(this,"originX",0);O(this,"originY",0);O(this,"rightY",0);O(this,"moved",!1);O(this,"span",100);O(this,"starting",!1);O(this,"changed",!1);this.b=t;const e=V("#left"),n=V("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),o=s.clientX-this.originX,a=s.clientY-this.originY,c=r.phase==="racing"&&r.player.speed>2;!this.changed&&c&&Math.abs(a)>this.span*.21&&Math.abs(a)>Math.abs(o)&&(this.changed=!0,this.shift(a<0?1:-1)),this.pedal=Mh(1-o/(this.span*.86))}),n.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(n,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),n.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=Mh((this.starting?.57:1)+r/this.span*1.45))});for(const s of[n,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,o=>{this.left===o.pointerId&&(this.left=-1,this.pedal=0),this.right===o.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const n=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,n),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const fi=Ie.tireWidth.filter(i=>i.id!=="stock"),mo=i=>{const t=Dn({...rt.tuning,tireWidth:i},hn(rt.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},yh=()=>Ie.tireWidth.some(i=>i.id===rt.tuning.tireWidth)?rt.tuning.tireWidth:"stock";function e_(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${fi.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function n_(i){const t=document.querySelector(".width-panel");if(!t)return;let e=yh();const n=mo("stock"),s=fi.map(({id:a,widthMm:c})=>({id:a,widthMm:c}));s.some(a=>a.widthMm===n)||(s.push({id:"stock",widthMm:n}),s.sort((a,c)=>a.widthMm-c.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const o=()=>{const a=hn(rt.car),c=Dn(rt.tuning,a),l=Dn({...rt.tuning,tireWidth:e},a),h=mo(e);r.value=String(s.findIndex(g=>g.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+n+" mm";const u=t.querySelector(".width-tread");u.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Oi.map(g=>{const _=ws(c,g),m=ws(l,g),p=_?(m/_-1)*100:0,b=Math.abs(p)<.05?"±0.0%":`${p>0?"+":""}${p.toFixed(1)}%`;return`<div><b>${g.name}</b><span>100 → ${(100+p).toFixed(1)}</span><strong class="${p>.05?"up":p<-.05?"down":""}">${b}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=fi[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=fi.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===yh(),f.textContent=f.disabled?"装着中":"無料で適用";const d=t.closest("#sheet")?.querySelector('button[value="test"]');d&&(d.textContent=f.disabled?"試走":"適用して試走",d.dataset.width=f.disabled?"":e)};t.addEventListener("click",a=>{a.stopPropagation();const c=a.target.closest("button");if(!c)return;const l=mo(e);if(c.hasAttribute("data-width-stock")&&(e="stock"),c.hasAttribute("data-width-minus")&&(e=[...fi].reverse().find(h=>h.widthMm<l)?.id??fi[0].id),c.hasAttribute("data-width-plus")&&(e=fi.find(h=>h.widthMm>l)?.id??fi.at(-1).id),c.hasAttribute("data-width-apply")){i(e);return}o()}),r.addEventListener("input",a=>{a.stopPropagation(),e=s[Number(r.value)].id,o()}),r.addEventListener("change",a=>a.stopPropagation()),o()}const di=i=>"¥"+i.toLocaleString("ja-JP"),Pu={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},i_=i=>i.length?i.map(t=>Pu[t]).join(" / "):"変速なし",bh={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},s_={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class r_{constructor(t){O(this,"actions");O(this,"bg",V("#overlay"));O(this,"sheet",V("#sheet"));O(this,"tab","settings");O(this,"cat","engine");O(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||n.disabled)return;const[s,r]=n.value.split(":"),o=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="test")return n.dataset.width&&Ca("tireWidth",n.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Jt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){_c(s==="story"),t.restart(),jt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(Mn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const a=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!a&&!Mn()&&(rt[s]=Number(r),Un(),t.rebuild()),s==="mode"&&!a&&(rt.mode=r,Un(),t.rebuild()),s==="quality"&&(rt.quality=r,Un(),t.rebuild()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!a&&(Ca(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const c=this.sheet.querySelector(".content");c&&(c.scrollTop=o)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),n=e.phase!=="staged",s=(c,l)=>c===l?'class="selected"':"",r=Object.keys(qs).map(c=>`<button value="mode:${c}" ${n?"disabled":""} ${s(rt.mode,c)}>${qs[c].name}</button>`).join(""),o=["auto","high","low"].map((c,l)=>`<button value="quality:${c}" ${s(rt.quality,c)}>${["自動","高画質","軽量"][l]}</button>`).join(""),a={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${n?"モード変更はリトライ後にできます。":qs[rt.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${o}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${rt.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${n?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${n?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(bh).map(c=>`<button value="tab:${c}" ${s(t,c)} ${n&&(c==="parts"||c==="track")?"disabled":""}>${bh[c]}</button>`).join("")}</nav>
      <div class="content">${a[t]}</div>
      <footer><button value="home">タイトル</button>${Jt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':n?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&jt&&!n?'<button value="test">試走</button>':""}<button class="primary" value="close">${n?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!n&&n_(c=>{const h=V("#sheet .content").scrollTop;Ca("tireWidth",c),this.actions.rebuild(),this.open("parts"),V("#sheet .content").scrollTop=h})}story(){const t=ud(),e=he.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span><button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${he.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+he.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?he.venues[e.venue].name+"　/　"+he.weather[e.weather].name+"　　VS　"+e.driver+"　"+hn(e.rival).name:"全8章クリア　/　所有 "+rt.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${he.stages.map((n,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${jt?'<div class="carName"><b>'+hn(rt.car).name+"　/　所有 "+rt.collection.length+" 台</b><strong>所持金 "+di(rt.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+di(e.bonus)+"</b></div>":""}
        ${jt&&e&&!Es()?"<small>おすすめ　"+hn(e.pick).name+"　"+(pi(e.pick)?"所有済み":di(Ui(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${jt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Es()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`}track(){const{venue:t,weather:e}=this.actions.race().conditions,n=Mn()?"disabled":"";return`<div class="venues">${he.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+n+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${he.weather.map((s,r)=>"<button "+n+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${Mn()?"この章ではコースと天候が固定されます。 ":""}${he.weather[e].help}　${he.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,n=hn(rt.car),s=Ie.tires.find(l=>l.id===rt.tuning.tires)??Ie.tires[0],r=l=>{const h=Dn({...rt.tuning,tires:l.id},n).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},o=l=>{const h=Dn({...rt.tuning,tires:l},n),u=Dn({...rt.tuning,tires:"stock",tireWidth:"stock"},n);return'<small class="tire-scores">純正比　'+he.weather.map(f=>{const d=Math.round(100*h.grip*ws(h,f)/(u.grip*ws(u,f)));return f.name+' <em class="'+(d>100?"plus":d<100?"minus":"")+'">'+d+"%</em>"}).join("　")+"</small>"},a=s.id==="stock"?n.stockTire.name:s.name,c=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${jt?di(rt.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${Eh(e)} Nm　<strong>${da(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${n.gears.length}速 / 装着 ${e.gears.length}速　｜　${a}（${r(s)}）</div>
    <div class="options category">${Th.map(l=>`<button value="cat:${l}" class="${l===t?"selected":""}">${s_[l]??l}</button>`).join("")}</div>
    `;return t==="tireWidth"?c+e_():c+`<div class="stock">${Ie[t].map(l=>{const h=Uh(t,l.id),u=rt.tuning[t]===l.id;return`<div><span><b>${l.name}</b><small>${("description"in l?l.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(l)?"　/　"+r(l):""}</small>${t==="tires"?o(l.id):""}</span><button value="part:${l.id}" ${u||!h&&rt.cash<l.price?"disabled":""}>${u?"装着中":l.id==="stock"?"純正に戻す":h?"装着":"購入 "+di(l.price)}</button></div>`}).join("")}</div>`}result(t,e,n){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Jt?"試走結果　／　賞金・章・本番の記録は変わりません":jt?(Gn?"「"+Gn.title+"」クリア　初回ボーナス "+di(Gn.bonus)+" 込み":Mn()?.goal??"全章クリア")+"　所持金 "+di(rt.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${qs[rt.mode].name}</span>
       <span class="cash">${Jt?"試走":jt?"＋"+di(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${mi(t.finishTime)} <small>s</small></strong><div><span>${e?(Jt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+mi(s)+" s":Jt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?mi(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?mi(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":mi(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Pu[t.launchGrade]}</b></div>
        <div>シフト <b>${i_(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${n?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Jt?'<button value="official">本番に戻る</button>':'<button value="'+(jt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${jt&&!Jt?'<button value="story" class="primary">'+(Gn?Mn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Jt?'<button class="primary" value="retry">再試走　↻</button>':!jt||!Gn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`}}class a_{constructor(){O(this,"ctx");O(this,"master");O(this,"drive");O(this,"tone");O(this,"engine",[]);O(this,"engineGains",[]);O(this,"rival");O(this,"rivalGain");O(this,"road");O(this,"roadFilter");O(this,"tire");O(this,"turbo");O(this,"turboGain");O(this,"noise");O(this,"muted",!1);O(this,"paused",!1);O(this,"lastShift",!1);O(this,"lastRpm",0);O(this,"lastPop",-10);O(this,"persistent",[]);O(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted||this.paused?0:.62;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=20,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,e.connect(n).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const o=t.createWaveShaper(),a=new Float32Array(1024);for(let T=0;T<a.length;T++){const S=T*2/(a.length-1)-1;a[T]=Math.tanh(S*1.8)/Math.tanh(1.8)}o.curve=a,o.oversample="2x",o.connect(r).connect(s);const c=["sine","triangle","sawtooth","sine","triangle"],l=[.23,.29,.13,.09,.045];for(let T=0;T<c.length;T++){const S=t.createOscillator(),x=t.createGain();S.type=c[T],S.frequency.value=30,x.gain.value=l[T],S.connect(x).connect(o),S.start(),this.engine.push(S),this.engineGains.push(x)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),u=h.getChannelData(0);let f=2463534242;for(let T=0;T<u.length;T++)f^=f<<13,f^=f>>>17,f^=f<<5,u[T]=(f>>>0)/2147483648-1;this.noise=h;const d=()=>{const T=t.createBufferSource();return T.buffer=h,T.loop=!0,T.start(),this.persistent.push(T),T},g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=350,this.roadFilter=g;const _=t.createGain();_.gain.value=0,this.road=_,d().connect(g).connect(_).connect(e);const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=1750,m.Q.value=2.1;const p=t.createGain();p.gain.value=0,this.tire=p,d().connect(m).connect(p).connect(e);const b=t.createOscillator();b.type="sine",b.frequency.value=600;const E=t.createGain();E.gain.value=0,b.connect(E).connect(e),b.start(),this.turbo=b,this.turboGain=E;const M=t.createOscillator();M.type="triangle";const L=t.createBiquadFilter();L.type="lowpass",L.frequency.value=700;const w=t.createGain();w.gain.value=0,M.connect(L).connect(w).connect(e),M.start(),this.rival=M,this.rivalGain=w,this.persistent.push(e,n,s,r,o,g,_,m,p,b,E,M,L,w)}target(t,e,n=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}mute(t){this.muted=t,t&&this.stopTransients(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t||this.paused?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,this.ctx&&this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t||this.muted?0:.62,this.ctx.currentTime),t&&(this.stopTransients(),this.lastShift=!1,this.lastRpm=0))}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused)return;const e=(E,M=1)=>Number.isFinite(E)?Math.max(0,Math.min(M,E)):0,n=e(t.rpm,1e4),s=e(t.speed,120),r=e(t.throttle),o=e(t.boost),a=e(t.slip),c=t.slow?.72:1,l=Math.max(12,n/60)*c,h=[1,2,4,6,8];this.engine.forEach((E,M)=>this.target(E.frequency,l*h[M],.035)),this.target(this.drive.gain,t.stalled?0:(t.shifting?.09:.22+r*.53)*(t.slow?.8:1)),this.target(this.tone.frequency,420+n*.31+r*850,.07);const u=t.pass,f=u?e(u.weather,2):0,d=u?e(u.brake):0,g=u&&Number.isFinite(u.lateral)?Math.min(1,Math.abs(u.lateral)/10):0,_=u?e(u.slide):0,m=u?1+d*.18+(f===1?.24:f===2?.09:0):1;this.target(this.road.gain,Math.min(.23,s*.0022*m)*(t.slow?.7:1),.18);const p=180+s*12+d*180+(f===1?560:f===2?-90:0);this.target(this.roadFilter.frequency,Math.max(120,p),.14),this.target(this.tire.gain,u?Math.min(.25,g*.075+_*.2):a*.21,.055),this.target(this.turbo.frequency,(420+n*.16+o*1250)*c,.08),this.target(this.turboGain.gain,t.stalled?0:o*r*.046,.09);const b=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,e(t.rivalRpm,1e4)/30)*c,.09),this.target(this.rivalGain.gain,u||t.stalled?0:.13/(1+b*.075),.16),t.shifting&&!this.lastShift&&!t.stalled?(this.hiss(.19,.16,3200,950),this.pop(.065)):this.lastRpm>4800&&n<this.lastRpm-350&&r<.25&&!t.stalled&&(this.hiss(.25,.1,2500,850),this.pop(.045)),this.lastShift=t.shifting,this.lastRpm=n}hiss(t,e,n,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const o=r.currentTime,a=r.createBufferSource();a.buffer=this.noise;const c=r.createBiquadFilter();c.type="bandpass",c.Q.value=.8,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(s,o+t);const l=r.createGain();l.gain.setValueAtTime(.001,o),l.gain.exponentialRampToValueAtTime(e,o+.012),l.gain.exponentialRampToValueAtTime(.001,o+t),a.connect(c).connect(l).connect(this.master),this.transientSources.add(a),a.onended=()=>{this.transientSources.delete(a),a.disconnect(),c.disconnect(),l.disconnect()},a.start(o),a.stop(o+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx;if(!e||!this.master||this.muted||this.paused)return;const n={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},s=t==="click"?.045:t==="count"?.13:.16;n[t].forEach((r,o)=>{const a=e.currentTime+o*s*.78,c=e.createOscillator(),l=e.createGain();c.type="sine",c.frequency.value=r,l.gain.setValueAtTime(.001,a),l.gain.exponentialRampToValueAtTime(t==="click"?.035:.14,a+.008),l.gain.exponentialRampToValueAtTime(.001,a+s),c.connect(l).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),l.disconnect()},c.start(a),c.stop(a+s+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.lastRpm=0,this.lastPop=-10,this.paused=!1}}function o_(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.update().catch(()=>{})})}).catch(i=>console.warn("Offline support could not be registered:",i))})}o_();bd();const Vc=V("#track"),xe=new a_;let se=new gc(rt.mode,rt.tuning,rt.car,Bi());const Hn=new Sd;function c_(){try{return new Qv(Vc,rt.quality)}catch(i){throw V("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',i}}const Nn=c_();let fc=0,hr=performance.now(),na=0,ia=0,pc=3,bs=null,ba=!1,Xr=0;const Fn=new wd(Nn,()=>{Xi(),Ze.active&&Ze.reset()},()=>xe.beep("click"),Iu);function Wc(i){se.phase!=="staged"||Fn.opened||(nn.clear(),xe.unlock(),xe.pause(!0),Fn.open(!1,i,Ze.active))}V("#cars").onclick=()=>Jt?Xc(!0):Wc();const Wi=new d0(vs,(i,t,e)=>{Wi.close(),nn.clear(),xe.unlock(),xe.pause(!0),Fn.open(!1,t,!1,{index:i,finish:n=>{n&&md(i,n),e()}})}),Ge=new r_({trial:Iu,endTrial:Xc,home:Sa,cars:Wc,race:()=>se,restart:Xi,close:$c,mute:wa,config:qi,rebuild:Du});V("#story").onclick=()=>{if(Jt)return Xc(!1);qi(),Ge.story()};V("#conditions").onclick=()=>{qi(),Ge.open("track")};const nn=new t_({race:()=>se,blocked:()=>Wi.active||ba||Ze.active||Fn.opened||Ge.showing!=="none"||se.phase==="finished",unlock:()=>xe.unlock(),start:()=>{pc=3,se.start(),xe.beep("count")},menu:()=>{Ge.showing==="none"?qi():Ge.showing==="menu"&&$c()},retry:Xi,sound:wa}),Ze=new R0(Nn,xe,{tune:()=>{V("#overlay").classList.add("pass-parts"),xe.pause(!0),Ge.open("parts")},cars:()=>Wc(),exit:Sa,sound:wa});function Lu(i){Fn.opened||Ze.active||Ge.showing!=="none"||se.phase!=="staged"||(nn.clear(),Ze.open(i))}V("#home").onclick=Sa;V("#mountain").onclick=()=>Lu("up");function Iu(){if(!jt||Jt)return;er(!0);const i=V("#overlay").classList.contains("pass-parts");Xi(),Ze.active&&!i&&Ze.reset()}function Xc(i){Jt&&(er(!1),Xi(),i&&(xe.pause(!0),Ge.open("parts")))}function Sa(){er(!1),Xi(),nn.clear(),xe.pause(!0),Wi.open()}function vs(i,t="up"){Wi.close(),_c(i==="drag"||i==="road"),(i==="drag"||i==="road")&&Un(),Nn.setQuality(rt.quality),qc(),Xi(),i==="road"||i==="practiceRoad"?Lu(t):i==="drag"&&(Nn.render(se,0,!1),qi(),Ge.story())}function qc(){xe.mute(rt.muted),V("#sound").innerHTML=ra(rt.muted),V("#sound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ")}function wa(){xe.unlock(),rt.muted=!rt.muted,Un(),qc(),rt.muted||xe.beep("click"),V("#sound").blur()}function Du(){Nn.select(rt.car),Nn.setQuality(rt.quality),se.phase==="staged"&&(se=new gc(rt.mode,rt.tuning,rt.car,Bi()),Nn.conditions(se),Hn.reset(rt.mode,ma()),Hn.update(se,nn.read()))}function Xi(){nn.clear(),se=new gc(rt.mode,rt.tuning,rt.car,Bi()),Nn.select(rt.car),Nn.conditions(se),fc=0,bs=null,ia=0,Hn.reset(rt.mode,ma()),$c(),Hn.update(se,nn.read())}function qi(){se.phase==="finished"||Ge.showing!=="none"||(nn.clear(),xe.pause(!0),Ge.open())}function $c(){nn.clear(),Ge.hide(),xe.pause(!1),V("#overlay").classList.contains("pass-parts")&&(V("#overlay").classList.remove("pass-parts"),Ze.reset()),V("#settings").blur(),hr=performance.now(),na=0}V("#settings").onclick=()=>{xe.unlock(),xe.beep("click"),qi()};V("#sound").onclick=wa;qc();Du();Wi.open();function Uu(){if(Ze.active||Fn.opened||Ge.showing!=="none"||se.phase!=="staged")return;const i=location.hash;if(["#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(i)){i==="#title"?Sa():i==="#story"?vs("drag"):i==="#roadstory"?vs("road"):i==="#drag"?vs("practiceDrag"):vs("practiceRoad",i==="#east"?"east":i==="#circuit"?"bay":i==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||Fn.opened||Ge.showing!=="none"||se.phase!=="staged"||(vs("practiceDrag"),nn.clear(),xe.pause(!0),Fn.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",Uu);window.addEventListener("hashchange",Uu);function Ea(){if(Ze.active){Ze.pause();return}nn.clear(),(se.phase==="racing"||se.phase==="countdown")&&qi()}document.addEventListener("visibilitychange",()=>{document.hidden?(Ea(),xe.pause(!0)):(hr=performance.now(),xe.pause(Wi.active||Ze.paused||Fn.opened||Ge.showing!=="none"))});window.addEventListener("blur",Ea);window.matchMedia("(orientation: portrait)").addEventListener("change",Ea);Vc.addEventListener("webglcontextlost",i=>{i.preventDefault(),ba=!0,Ea()});Vc.addEventListener("webglcontextrestored",()=>{ba=!1,hr=performance.now(),Nn.setQuality(rt.quality)});function l_(i){if(i.car!=="rival")switch(i.type){case"green":xe.beep("go");break;case"shift":Hn.flash(i.grade==="OVERREV"?"OVER REV":i.grade==="EARLY"?"EARLY SHIFT":i.grade+" SHIFT",i.grade==="PERFECT"||i.grade==="GOOD");break;case"miss":Hn.flash("SHIFT MISS",!1);break;case"stall":Hn.flash("STALL",!1);break;case"restart":Hn.flash("RESTART");break;case"overrev":se.phase==="racing"&&Hn.flash("OVER REV",!1);break;case"finish":se.result&&!bs&&(bs=gd(se.result));break}}const qr=1/120;function Nu(i){requestAnimationFrame(Nu);const t=Math.min(.25,Math.max(0,(i-hr)/1e3));if(hr=i,Wi.active||ba||document.hidden||Ge.showing!=="none")return;if(Fn.opened){Fn.draw();return}if(Ze.active){Ze.frame(t);return}const e=!!se.result,n=se.phase!=="staged";for(ia+=t*(e?.24:1);ia>=qr;){se.step(qr,nn.sample());for(const c of se.events)l_(c);se.phase==="countdown"&&Math.ceil(-se.time)<pc&&(pc--,xe.beep("count")),ia-=qr}if(se.result&&bs&&(fc+=t,fc>=1.25)){nn.clear(),xe.pause(!0),xe.beep(se.result.victory?"win":"lose");for(let c=0;c<1200&&se.result.rivalTime===null;c++)se.step(qr);Ge.result(se.result,bs.best,bs.saved);return}const s=nn.read(),r=se.player,o=se.rival;Xr+=t;const a=n||s.clutch>0||s.throttle>0?1/60:1/20;(Xr>=a-3e-4||na===0)&&(Xr=Math.min(a,Math.max(0,Xr-a)),Hn.update(se,s),Nn.render(se,Math.min(.12,(i-na)*.001),n),na=i,xe.update({rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:o.rpm,gap:o.distance-r.distance,slow:e}))}requestAnimationFrame(Nu);
