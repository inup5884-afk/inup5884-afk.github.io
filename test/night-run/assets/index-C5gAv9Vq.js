var cu=Object.defineProperty;var hu=(n,t,e)=>t in n?cu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var N=(n,t,e)=>hu(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const du={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},uu={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},fu=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),pu=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],mu=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],gu=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],vu=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],_u=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],xu={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},Mu={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},Mn={player:du,rival:uu,extraCars:fu,showCars:pu,historicCars:mu,futureCars:gu,rivalSetups:vu,weather:_u,drives:xu,parts:Mu},bu={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},yu=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],Su={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},wu="shiden",Tu=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],E0={rewards:bu,venues:yu,prices:Su,starter:wu,stages:Tu},Ns=Mn.weather,Eu=Mn.drives,Yn=Mn.player,Ps=Mn.rival,ka=Mn.futureCars,Fs=[...Mn.showCars].sort((n,t)=>n.year-t.year),Cr=Mn.historicCars,A0=[Yn,...Mn.extraCars],hi=[...A0,...Fs,...Cr,...ka],vn=n=>hi.find(t=>t.id===n)??Yn,Fe=Mn.parts,Vc=Yn.optimalRpm,Au=Yn.redline,Yl={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},or={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},on=(n,t,e)=>Math.max(t,Math.min(e,n)),no=n=>Number.isFinite(n)?on(n,0,1):0,js=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),Yo=60/(2*Math.PI);function Oa(n){return n.mass/n.hp}const Ba=n=>Mn.drives[n.drive];function R0(n,t){const e=on((t/n.redline-.59)/.37,0,1),i=1+on(Math.log2(n.displacement/2e3)*.069,-.074,.114)*e*e,s=n.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[c,l]=s[r];if(t<=c)return i*(o+(l-o)*on((t-a)/(c-a),0,1))}return i*s[s.length-1][1]}function C0(n){return Math.round(Math.max(...n.torqueCurve.map(([t])=>Math.min(R0(n,t),n.hp*745.7*Yo/t))))}function Hn(n,t=Yn){const e=Fe.weight.find(m=>m.id===n.weight)??Fe.weight[0],i=Fe.engine.find(m=>m.id===n.engine)??Fe.engine[0],s=Fe.tires.find(m=>m.id===n.tires)??Fe.tires[0],r=Fe.gearing.find(m=>m.id===n.gearing)??Fe.gearing[0],a=Fe.gearbox.find(m=>m.id===n.gearbox)??Fe.gearbox[0],o=s.id==="stock"?t.stockTire:s,l=Fe.tireWidth.find(m=>m.id===n.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:p,pattern:f}=o,v="count"in a?a.count:0,g=v?Array.from({length:v},(m,u)=>{const b=u/(v-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],b)}):t.gears;return{...t,mass:t.mass+Ba(t).mass+e.mass+i.mass+s.mass+r.mass,hp:t.hp*i.torque,torqueCurve:t.torqueCurve.map(([m,u])=>[m,u*i.torque]),spoolTime:t.spoolTime*i.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:l,treadMm:p,pattern:f},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function ks(n,t=Mn.weather[0]){const e=t.name==="雨",i=t.name==="雪",s=e?n.tireWeatherGrip?.wetGrip??n.stockTire.wetGrip:i?n.tireWeatherGrip?.snowGrip??n.stockTire.snowGrip:1,r=n.tireGeometry?.widthMm??n.stockTire.widthMm,a=n.tireGeometry?.treadMm??n.stockTire.treadMm;if(e){const o=on(.78+a*.035,.8,1.12),c=on(1.08-(r-220)*.0012,.88,1.12);return s*o*c}if(i){const o=on(Math.sqrt(220/r),.84,1.16),c=on(.8+a*.03,.85,1.12);return s*o*c}return Math.sqrt(on(r,155,295)/n.stockTire.widthMm)}class Ko{constructor(t,e=Mn.weather[0]){N(this,"spec");N(this,"surface");N(this,"distance",0);N(this,"speed",0);N(this,"gear",1);N(this,"rpm");N(this,"accel",0);N(this,"boost",0);N(this,"slip",0);N(this,"shifting",0);N(this,"stalled",!1);N(this,"finishTime",null);N(this,"sprint",null);N(this,"trapSpeed",0);N(this,"loadShift",0);N(this,"traction");N(this,"launchRpm",0);N(this,"launchSlip",0);N(this,"launchClock",0);N(this,"reaction",null);N(this,"shiftGrades",[]);N(this,"pendingGear",1);N(this,"launchEngagement",0);N(this,"rpmAtShift",0);N(this,"revCut",0);N(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*ks(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,i,s,r,a,o,c){const l=this.spec,h=no(e.throttle),d=no(e.clutch),p=i==="expert",f=i!=="beginner",v=h**1.2,g=(Gt,ve)=>o.push({type:Gt,car:a,grade:ve});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=l.idle,g("restart")),s&&this.shifting<=0&&e.shift){const Gt=this.gear+e.shift;if(Gt>=1&&Gt<=l.gears.length&&(e.shift>0||f||c)){const ve=this.rpm-l.optimalRpm,O=this.coupledRpm()*l.gears[Gt-1]/l.gears[this.gear-1],le=this.rpm>=l.redline+45||O>l.redline+45?"OVERREV":ve<-850?"EARLY":Math.abs(ve)<=380?"PERFECT":"GOOD";p&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=l.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=Gt,this.rpmAtShift=this.rpm,this.shifting=l.shiftTime*(le==="PERFECT"?.89:le==="OVERREV"?1.7:1),this.shiftGrades.push(le),g("shift",le))}}let m=v;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),p||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,p||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const u=this.stalled?0:m*on((this.rpm-1700)/2550,0,1);this.boost=js(this.boost,u,1/l.spoolTime,t);let b=0;s&&this.shifting===0&&(p||f&&!this.moving?b=1-d:f?b=1:(this.launchEngagement=js(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),b=this.launchEngagement));const S=this.coupledRpm(),x=p||f?l.redline+600:l.launchRpm,A=l.idle+(x-l.idle)*m,T=p?l.idle*(b>.92?.55:1):l.idle+((f?2350:l.launchRpm*.84)-l.idle)*m,C=Math.max(S*(1+this.slip*this.surface.spin),T),w=Math.min(l.redline+1050,A+(C-A)*b);this.rpm=this.stalled?0:js(this.rpm,w,8,t),p&&b>.89&&!this.stalled&&this.rpm<l.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=l.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<l.redline-180?0:Math.max(0,this.revCut-t);const _=Math.max(this.rpm,l.idle),M=this.stalled?0:R0(l,_)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,y=Math.min(M,l.hp*745.7/(_/Yo)),P=l.gears[this.gear-1]*l.finalRatio,E=Ba(l),R=y*P*b*E.efficiency/l.wheelRadius;this.loadShift=js(this.loadShift,on(this.accel/9.81*E.transfer,-.09,.18),15,t);const D=E.rear+this.loadShift,F=c?1/Math.hypot(1,c.grade):1,V=c?on(Math.abs(c.lateral)/(this.traction/l.mass*l.chassis.cornerGrip*F),0,.995):0,k=this.traction*F*Math.sqrt(1-V*V),Y=E.rearTorque;let Z=k*(Y===1?D:1-D);if(Y>0&&Y<1){const Gt=(1-D)/(1-Y),ve=D/Y;Z=k*(.64+.36*Math.min(Gt,ve))*.924}const ht=on((R/Z-1)*1.8,0,1);this.slip=js(this.slip,ht,17,t);const _t=Math.min(R,Z)*(1-this.slip*this.surface.loss),At=Math.max(0,S-l.redline-160),Xt=(h<.02?260:0)+Math.min(2700,At*1.4),et=(this.stalled?450:Xt)*b,z=.5*1.225*l.dragArea*this.speed**2,J=l.mass*9.81*.014*F,mt=c?l.mass*9.81*c.grade*F:0,Rt=c?Math.min(k,l.chassis.brakeForce*no(c.brake)):0,yt=this.speed;if(this.speed=Math.max(0,this.speed+(_t-z-J-et-Rt-mt)/l.mass*t),this.accel=(this.speed-yt)/t,s){const Gt=16.666666666666668;this.sprint===null&&this.speed>=Gt&&yt<Gt&&(this.sprint=r-t+t*(Gt-yt)/(this.speed-yt)),this.distance+=(yt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*on((.2-yt)/(this.speed-yt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*Yo}}const he={...E0,drives:Eu,weather:Ns},Wc=400,Xc={throttle:0,clutch:0,shift:0},Ru=(n,t,e)=>Math.max(t,Math.min(e,n));function Cu(n){const t=Mn.rivalSetups.find(r=>n.year>=r.since&&n.hp>=r.minHp);if(!t)return Ps;const{hp:e,grip:i,shiftTime:s}=t;return{...Ps,hp:e,grip:i,shiftTime:s,torqueCurve:Ps.torqueCurve.map(([r,a])=>[r,a*e/Ps.hp])}}class Kl{constructor(t="beginner",e=Yl,i=Yn.id,s={venue:0,weather:0}){N(this,"mode");N(this,"conditions");N(this,"phase","staged");N(this,"time",-3);N(this,"player");N(this,"rival");N(this,"result",null);N(this,"events",[]);this.mode=t,this.conditions=s;const r=vn(i),a=he.weather[s.weather];this.player=new Ko(Hn(e,r),a);const o=s.rival?vn(s.rival):Cu(r),c=s.power??1;this.rival=new Ko({...Hn({},o),hp:o.hp*c,torqueCurve:o.torqueCurve.map(([l,h])=>[l,h*c])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=Xc){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const i=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,c=o.distance,l=o.speed;if(o.update(t,o.finishTime===null?a.input:{...Xc,clutch:1},a.mode,i&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=Wc){const h=Ru((Wc-c)/(o.distance-c),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=l+(o.speed-l)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:c,launchRpm:l,launchSlip:h,shiftGrades:d}=this.player,p=this.rival.finishTime,f=p===null||a<=p,v=(c??1/0)<=.28&&l>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(c??1/0)<=.55&&l>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(c??1/0)>.55?g="青信号に合わせて発進しよう。":l<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:f,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:c,launchGrade:v,shiftGrades:[...d],prize:f?18e3:6500,advice:g,rivalTime:p},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const P0=Object.keys(Fe),qc="nr400-profile-v1",$c="nr400-story-v1",jl="nr400-active-slot-v1",za=3,L0={best:{},car:Yn.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[he.starter],venue:0,weather:0,owned:[],tuning:{...Yl},mode:"beginner",muted:!1,quality:"auto"};function I0(n){return n===1?qc:`${qc}-slot-${n}`}function D0(n){return n===1?$c:`${$c}-slot-${n}`}function vr(n){try{return localStorage.getItem(n)}catch{return null}}function pa(n,t){try{return localStorage.setItem(n,t),!0}catch{return!1}}function jo(n){const t=n&&typeof n=="object"?n:{},e={...Yl};for(const i of P0){const s=t[i];typeof s=="string"&&Fe[i].some(r=>r.id===s)&&(e[i]=s)}return e}function Yc(n,t){const e=structuredClone(L0);t&&(e.car=he.starter);try{const i=JSON.parse(vr(n)??"null");if(!i||!Object.hasOwn(or,i.mode)||!Array.isArray(i.owned)||!Number.isFinite(i.cash)||!i.best||typeof i.best!="object")return e;const s={...e,...i};s.tuning=jo(i.tuning),hi.some(a=>a.id===s.car)||(s.car=e.car);const r=i.builds&&typeof i.builds=="object"&&!Array.isArray(i.builds)?i.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,jo(o)])),s.chapter=Number.isFinite(i.chapter)?Math.max(0,Math.floor(i.chapter)):0,s.roadChapter=Number.isFinite(i.roadChapter)?Math.max(0,Math.floor(i.roadChapter)):0,s.rallyChapter=Number.isFinite(i.rallyChapter)?Math.max(0,Math.floor(i.rallyChapter)):0,s.collection=Array.isArray(i.collection)?i.collection.filter(a=>typeof a=="string"):[he.starter],s.owned=i.owned.filter(a=>typeof a=="string"),s.best=i.best,s.cash=Math.max(0,i.cash),s}catch{return e}}function Pu(n){const t=I0(n),e=D0(n);return{free:Yc(t,!1),story:Yc(e,!0),used:vr(t)!==null||vr(e)!==null}}const Dn=Array.from({length:za},(n,t)=>Pu(t+1));let lr=Number(vr(jl)??1);(!Number.isInteger(lr)||lr<1||lr>za)&&(lr=1);let ke=lr,Zt=!1;function _r(n){Zt=$t&&n,Zn=void 0}const Kc=new Map;function U0(n,t){const e=Jl(at.car+"-"+n),i=Kc.get(e)??null;return Kc.set(e,t),i}let $t=vr("nr400-play")==="story",at=$t?Dn[ke-1].story:Dn[ke-1].free;const N0=()=>Dn[ke-1].story.chapter,Zl=()=>Dn[ke-1].story.rallyChapter,F0=()=>Dn[ke-1].story.roadChapter;function Jl(n){return ke===1?n:`${n}-slot-${ke}`}function jc(n){const t=Number.isInteger(n)&&n>=1&&n<=za?Dn[n-1]:void 0,e=t?.story??L0;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Lu(n){!Number.isInteger(n)||n<1||n>za||(Zt=!1,ke=n,at=$t?Dn[n-1].story:Dn[n-1].free,Zn=void 0,pa(jl,String(n)))}const Yi=n=>he.prices[n],Ei=n=>!$t||at.collection.includes(n),En=()=>$t?he.stages[at.chapter]:void 0,Zi=()=>En()??{weather:at.weather,venue:at.venue};function Os(n=at.car){const t=En()?.group;return!t||t==="any"?!0:t==="starter"?n===he.starter:t==="bought"?n!==he.starter:t==="classic"?Cr.some(e=>e.id===n):t==="show"?Fs.some(e=>e.id===n):Math.floor((hi.find(e=>e.id===n)?.year??0)/10)*10===Number(t)&&!Fs.some(e=>e.id===n)}function Ql(n){if(Zt=!1,n===$t)return;const t=at;$t=n,at=n?Dn[ke-1].story:Dn[ke-1].free,at.muted=t.muted,at.mode=t.mode,at.quality=t.quality,Zn=void 0,Vn()}function Iu(n){const t=Yi(n);return!$t||Ei(n)||!t||at.cash<t?!1:(at.cash-=t,at.collection.push(n),ec(n),!0)}let Zn;function Vn(){const n=$t?D0(ke):I0(ke),t=pa(n,JSON.stringify(at));return t&&(Dn[ke-1].used=!0),pa("nr400-play",$t?"story":"free"),pa(jl,String(ke)),t}function Ga(n=at.car){return at.best[k0(n)]??null}function k0(n){const t=n===Yn.id?at.mode:n+"-"+at.mode;return Zi().weather?t+"-w"+Zi().weather:t}function Ra(n){return n===at.car?at.tuning:jo(at.builds[n])}const Du=[Yn.id,"anzu","hakurei"];function tc(){const n=Dn[ke-1].free,t=Array.isArray(n.practiceCars)?n.practiceCars:[],e=[...new Set([...t,...Du])].filter(i=>hi.some(s=>s.id===i)).slice(0,3);if(!e.includes(n.car)){const i=hi.find(r=>r.id===n.car)?.drive,s=e.findIndex(r=>hi.find(a=>a.id===r)?.drive===i);e[Math.max(0,s)]=n.car}return e}function Uu(n,t){if($t||!Number.isInteger(n)||n<0||n>2||!hi.some(s=>s.id===t))return;const e=tc(),i=e.indexOf(t);i!==-1&&(e[i]=e[n]),e[n]=t,at.practiceCars=e,e.includes(at.car)?Vn():O0(t)}function ec(n){if(!(!Ei(n)||!hi.some(t=>t.id===n))){if(!$t){const t=tc();t.includes(n)||(t[t.indexOf(at.car)]=n),at.practiceCars=t}O0(n)}}function O0(n){at.builds[at.car]={...at.tuning},at.tuning={...Ra(n)},at.car=n,Vn()}function Nu(n){if(Zt){n.prize=0;const{venue:i,weather:s}=Zi();return{best:U0(["drag",at.mode,i,s].join("-"),n.finishTime),saved:!0}}const t=Ga();(!t||n.finishTime<t)&&(at.best[k0(at.car)]=n.finishTime),Zn=void 0;const e=En();return e&&n.victory&&Os()&&(Zn=e,at.chapter++,n.prize+=e.bonus),$t||(n.prize=0),at.cash+=n.prize,{best:t,saved:Vn()}}function B0(n,t){return!$t||t==="stock"||at.owned.includes(n+"/"+t)}function io(n,t){const e=Fe[n].find(i=>i.id===t);if(e){if($t&&e.price>0&&!B0(n,t)){if(e.price>at.cash)return;at.cash-=e.price,at.owned.push(n+"/"+t)}at.tuning[n]=t,Vn()}}const Fu=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],ku=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],nc=Fu,ic=ku;function Ou(n,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(n.minDrift??0)&&(n.limit===null||t.total<=n.limit)&&(n.maxHits===null||t.hits<=n.maxHits)}const Bu={pit:"./comic/pit.webp",motion:"./comic/motion.webp",cast:"./comic/cast.webp",bay:"./comic/bay.webp",pass:"./comic/pass.webp",detail:"./comic/detail.webp",flag:"./comic/flag.webp"},Zc={pit:["window","exhibit","ticket","camera","radio","timing","coffee","sketch","driver"],motion:["study","hairpin","highfive","listen","call","drawing","start","photo","powder"],cast:["yu","rei","shige","nao","mitsu","natsu","rival","eyes","laugh"],bay:["shop","port","classic","ninety","show","alpine","factory","grid","dawn"],pass:["ridge","down","circuit","mist","esses","frost","dirt","puddle","white"],detail:["key","ignition","book","rpm","shift","rubber","watch","wheel","pencil"],flag:["launch","line","return","spray","summit","flag","note","tracks","pair"]},z0=new Map;for(const n of Object.keys(Zc))Zc[n].forEach((t,e)=>z0.set(t,{sheet:n,index:e}));const zu={shop:"key",book:"pencil",dirt:"note"},Gu=[[["shop",`閉店まで、あと五分。
兄が古いカバーを引き剥がした。`,"yu","ユウ",`動くよ。
お前、まだ乗りたいか？`],["key",`飛んできた鍵には、
錆と兄の指の油がついていた。`,"eyes","俺",`兄貴、今日は俺が先に着く。
ゴールで待ってるよ。`],["launch",`初めて兄の車が、
ミラーの中で小さくなった。`,"laugh","ユウ",`賞金、全部使うなよ。
埠頭のレイに会ってこい。`]],[["port",`値札の裏に、どれも違う
タイムが書いてある。`,"rei","レイ",`全部、私の記録。
一台、選んでみる？`],["ignition",`買ったばかりの車の鍵は、
驚くほど軽い。`,"window","レイ",`うちの店の決まり。
納車の一本目は、私と。`],["watch",`レイが値札の数字を消した。
代わりに俺のタイムを書く。`,"rei","レイ",`これ、帳面に貼っといて。
工場長なら分かるから。`]],[["book",`工場長の机の奥。革の表紙に
祖父の名前が彫ってあった。`,"shige","シゲ",`お前の爺さんはな、
靴の底まで記録した。`],["classic",`細いタイヤ。むき出しの腕。
足の裏が、路面に近い。`,"sketch","シゲ",`最初のひと踏みで
路面のほうから話しかけてくる。`],["pencil",`欄外に「右足、力みすぎ」と
書いたら、写真が一枚落ちた。`,"eyes","俺",`これ……若い頃の兄貴だ。
隣の人は誰だ？`]],[["ninety",`あの写真と同じ雨の湾岸。
九〇年代のエンジンが唸る。`,"nao","ナオ",`写真を撮ったのは私。
隣で笑ってるのは、あなたよ。`],["wheel",`助手席から見ていた光景だ。
雨粒でテールが八つに見えた。`,"radio","ナオ",`あの日のユウは空転で負けた。
あなたはどう出る？`],["line",`ゴールの先で、ずぶ濡れの
ナオがカメラを構えていた。`,"camera","ナオ",`一枚、撮り直そうか。
今日は運転席で。`]],[["show",`横浜の展示棟。閉館のベルで
係員がロープを外した。`,"exhibit","レイ",`ライト、もう消していい？
ここからが走行会よ。`],["shift",`展示台では見えなかった。
シフトノブの革はすり減ってる。`,"eyes","俺",`こいつ、ずいぶん
走り込んでるじゃないか。`],["flag",`観客が一斉に振り向いた。
初めて聞く排気音だったらしい。`,"rei","レイ",`いい顔。あの車を仕上げた
雪国の職人にも見せたかった。`]],[["alpine",`白馬。二〇〇〇年代の車が
粉雪を盛大に巻き上げた。`,"mitsu","ミツ",`派手だろ？　あれで
まだ三メートルしか進んでない。`],["rubber",`雪を払い、一本ずつ溝を見る。
溶けた水が軍手に染みた。`,"shift","ミツ",`空転するならギアを一段上げろ。
今度は俺も隣で出るぞ。`],["tracks",`二本の跡が、今年初めて
四百メートル先までつながった。`,"coffee","ミツ",`おい、電話だ。ナオが
夜勤のあとで走りたいってさ。`]],[["factory",`夜明け前の工業地帯。
二〇一〇年代の車に雨が踊る。`,"timing","ナオ",`ユウを呼んでほしい？
じゃあ、私に勝って。`],["watch",`スタートまであと十秒。
ナオが無線を切ろうとしない。`,"radio","ナオ",`あいつ、あなたのタイムを
毎晩聞きに来るのよ。`],["rpm",`回転が落ちると、無線の奥に
聞き慣れた声が混じった。`,"rival","ユウ",`鍵、持ってこい。
あの夜と同じ場所だ。`]],[["grid",`東京湾岸。最初の夜と同じ
白線に、今夜は二人で立つ。`,"yu","ユウ",`どの鍵でもいい。
お前が選んだ車と走りたい。`],["return",`あの日の鍵は今もポケットにある。
角が少し、丸くなった。`,"driver","俺",`今度はちゃんと見てくれ。
俺の、最後の一本だ。`],["dawn",`朝焼けの中、錆びた鍵を返した。
兄はそれを自分の車に挿した。`,"laugh","ユウ",`返すのは鍵だけだぞ。
今度は俺が追いかける番だ。`]]],Hu=[[["book",`助手席の記録帳に、
坂本ミツから届いた手紙を挟む。`,"mitsu","ミツの手紙",`坂の上で待ってる。
冷める前に来い。`],["ridge",`封筒の底から、喫茶店の
コーヒー券が二枚出てきた。`,"eyes","俺",`タイムの欄は空っぽだ。
まずは頂上まで、か。`],["summit",`頂上で缶コーヒーを渡された。
喫茶店は十年前に閉まったそうだ。`,"coffee","ミツ",`券は取っとけ。
あの店、レイの実家だよ。`]],[["down",`ガードレールの向こうに
小さな店の赤い屋根が見える。`,"window","レイ",`私の下りは接触三回。
三つ目、見える？`],["wheel",`きつい右の手前に、
黒い線が二本残っていた。`,"eyes","俺",`あの屋根、つい見ちゃうな。
……手前で減速だ。`],["pencil",`記録帳の下りの欄に、
レイが小さな丸をつけた。`,"rei","レイ",`次は港で二周。
同じ景色が二度来るよ。`]],[["circuit",`港の時計は、もう何年も
十二時を指したままだ。`,"nao","ナオ",`だから私が計時係。
湾岸二周、私の記録は二分。`],["watch",`ナオの時計の裏には、
祖父の工場の刻印があった。`,"radio","ナオ",`一度当てると三秒足すよ。
時計はおまけしてくれない。`],["flag",`二周目のチェッカー。
止まった針を、二人で覗く。`,"nao","ナオ",`この時計、預けるね。
ミツの記録も測ってきて。`]],[["mist",`峠に戻ると、霧の下は雨だった。
記録帳のインクが滲む。`,"coffee","ミツ",`読めない？　一分二十九秒。
そこだけは覚えてる。`],["rubber",`タイヤの溝を指でなぞる。
その先から水が抜けた。`,"mitsu","ミツ",`深い溝で水を逃がせる。
減速も、いつもより早めだ。`],["book",`濡れたページを一枚ずつ乾かす。
下から鉛筆の跡が浮いた。`,"eyes","俺",`Ｓ字の絵だ。
二本目だけ、線が違う。`]],[["esses",`鈴鹿東。あの鉛筆の線が
目の前のＳ字に重なった。`,"shige","シゲ",`一本目は爺さんの線だ。
二本目は……わしのだよ。`],["wheel",`最初のカーブに目を奪われると、
次の入口が急に狭くなる。`,"driver","俺",`次の次まで見るんだ。
二周で二分五十九秒、いける。`],["pencil",`二本の線のそばに、
シゲが俺の走りを描き足した。`,"sketch","シゲ",`消しゴムは使うなよ。
三本とも、残すんだ。`]],[["frost",`雪の下り。閉鎖区間に残る
細い轍は、レイのものだ。`,"rei","レイ",`一分四十四秒。
細めの冬タイヤで出したの。`],["down",`前にここを走ったときは、
あの赤い屋根が見えていた。`,"window","レイ",`今日はもう真っ白。
下りは足を戻すだけじゃ危ない。`],["summit",`ゴールでレイに古い券を見せた。
彼女は片方だけ受け取った。`,"ticket","レイ",`もう一枚は持ってて。
いつか店を開けるから。`]],[["spray",`埠頭に戻った。計時台の窓に
雨が横から叩きつける。`,"timing","ナオ",`二分五秒。あの晴れた日と
五秒しか違わないんだよ。`],["watch",`時計を返すと、ナオは
ピットの出口を指さした。`,"radio","ナオ",`入口までに減速を済ませて。
出口で、もう一度踏めるように。`],["flag",`チェッカーの奥で兄が手を上げた。
いつから、そこにいたんだ。`,"rival","ユウ",`帳面、あと一行だけ空いてるぞ。
次は俺が測る。`]],[["esses",`鈴鹿東。兄が最後の欄に
三分八秒と書き込んだ。`,"yu","ユウ",`雨の二周。接触はゼロ。
車はお前が決めろ。`],["spray",`しぶきの向こうに、
祖父とシゲの二本の線が見える。`,"driver","俺",`その間に、もう一本。
俺の線を引く。`],["pencil",`最後の欄に自分の名前を入れた。
裏表紙に、券を一枚挟んで。`,"coffee","ミツ",`次は誰に渡そうか。
ほら、あの店に灯りがついた。`]]],Vu=[[["dirt",`夕凪林道、開通初日。
赤土に引かれた二本の轍。`,"natsu","ナツ",`聞こえる？　私が右って言ったら
右に曲がってね。`],["note",`ノートには矢印がぎっしり。
最初の角だけ、絵がない。`,"study","ナツ",`そこで砂利の上のブレーキを
試してほしいんだ。行こう！`],["hairpin",`ゴールのあとも、笑い声だけが
ヘッドセットに残っていた。`,"highfive","ナツ",`最初の角、描いといたよ。
ほら、ちょっと横向き！`]],[["puddle",`雨の林道。昨日の線は、
泥の中に沈んでいた。`,"listen","ナツ",`今日は横を向いた分だけ
時計を巻き戻せるよ。`],["wheel",`ハンドルを切る。
無線の声が一拍だけ止む。`,"call","ナツ",`今、サイドを一瞬！
逆に切って、出口を見て！`],["note",`泥だらけのノートに、
同じ矢印が二つ、並んでいる。`,"drawing","ナツ",`左が私、右がきみ。
雪が降ったら答え合わせしよう。`]],[["white",`雪がエンジンの音まで吸い込む。
最後の一本は、先頭スタート。`,"start","ナツ",`私の記録は二分半。
ドリフトも百五十点、いける？`],["powder",`二本の轍が、大きく弧を描いた。
ノートの矢印を思い出す。`,"eyes","俺",`出口でまっすぐ踏める角度。
……ナツ、次のコーナーは？`],["pair",`ナツが渡した写真には、
雪に描いた二本の弧があった。`,"photo","ナツ",`次は私が運転する。
右って、ちゃんと言ってよね。`]]],Ii={drag:{name:"ゼロヨン編",stages:E0.stages,pages:Gu},road:{name:"峠・サーキット編",stages:ic,pages:Hu},rally:{name:"ラリー編",stages:nc,pages:Vu}},Bs={drag:N0,road:F0,rally:Zl},G0=n=>String(n).padStart(2,"0"),Wu=Object.keys(Ii),Ha=n=>Math.min(Ii[n].pages.length*3,Bs[n]()*3+2)-1,H0=n=>Jl("nr400-manga-v1-"+n),V0=new Map;function Xu(n){const t=H0(n),e=V0.get(t)??qu(t),i=Bs[n](),s=Ha(n),[r,a]=e.split("/").map(Number),o=Math.min(s,i*3);return r===i&&Number.isInteger(a)&&(a===-1||a>=Math.max(0,o-1)&&a<=s)?a:i>0&&r===i-1?Math.min(s,3*i-1):o}function qu(n){try{return localStorage.getItem(n)??"new"}catch{return"new"}}function sc(n,t){const e=H0(n),i=Bs[n]()+"/"+t;V0.set(e,i);try{localStorage.setItem(e,i)}catch{}}const qe=document.createElement("dialog");qe.id="comic";qe.setAttribute("aria-label","NIGHT RUN 漫画");qe.innerHTML=`<section class="inkBook">
 <header><button id="comicIndex" aria-label="目次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>目次</button>
 <button id="toPaper" hidden>読書に戻る</button><div id="comicTitle"></div><button id="comicSkip"></button></header>
 <div id="leaves" aria-live="polite" aria-atomic="true" tabindex="-1"></div>
 <footer><button id="comicNext"></button><div id="comicCount"></div><button id="comicPrev">前へ <b>→</b></button></footer>
 <section id="contents" hidden></section>
 </section>`;document.body.append(qe);const _n=n=>qe.querySelector(n),We=_n("#leaves"),di=_n("#contents"),W0=_n("#comicNext"),X0=_n("#comicPrev"),rc=_n("#comicSkip"),$u=matchMedia("(prefers-reduced-motion: reduce)");let Pn="drag",An=0,Bn=!1,Pr=0,Zo="drag",zn,ma;const Yu=()=>!$u.matches&&typeof We.animate=="function";function ga(n){const{sheet:t,index:e}=z0.get(n);return`<div class="inkFrame"><img alt="" draggable="false" src="${Bu[t]}" style="--x:${-(e%3+.5)*100/3}%;--y:${-(Math.floor(e/3)+.5)*100/3}%"></div>`}function Ku(n){const t=Ii[Pn],e=Math.floor(n/3),i=n%3,[s,r,a,o,c]=t.pages[e][i],l=document.createElement("article");l.className="leaf layout-"+i,l.dataset.episode=String(e+1),l.dataset.page=String(i+1),l.dataset.route=Pn,l.dataset.scene=s;const h=i===0?zu[s]:void 0;return l.innerHTML=`
  <div class="inkScene">${ga(s)}<p class="narration">${r}</p></div>
  <div class="inkVoice">${ga(a)}<div class="voice"><strong>${o}</strong><p>${c}</p></div></div>
  ${h?'<div class="inset">'+ga(h)+"</div>":""}
  ${i===2&&e===t.pages.length-1?'<span class="finalSeal">完</span>':""}`,l}function Va(n=0){zn=void 0,di.hidden=!0,_n("#toPaper").hidden=!0,qe.classList.remove("contentsOpen");const t=Ii[Pn],e=Math.floor(An/3),i=An%3,s=Ha(Pn),r=An===s,a=i===2,o="第"+(e+1)+"章";_n("#comicTitle").innerHTML=`<span>${t.name}</span><em>${a?"第"+(e+1)+"章　結末":o}</em><h2>${t.stages[e].title}</h2>`,rc.textContent=Bn?"スキップ　»":"閉じる　×",X0.disabled=An<=Pr,W0.innerHTML=r?(Bn?"章の確認へ":"目次に戻る")+"　»":"<b>←</b> "+(a?"次の章":"次のページ"),_n("#comicCount").innerHTML=`<div class="inkPages">${[0,1,2].map(h=>'<i class="'+(i===h?"reading":e*3+h>s?"sealed":"")+'"></i>').join("")}<span>${G0(i+1)} / 03</span></div><small>${r&&!a?"クリアで結末が開きます":a?"章クリア":"左をタップ ・ 右へスワイプ"}</small>`;const c=Ku(An);ma?.cancel(),We.querySelectorAll(".turning").forEach(h=>h.remove());const l=We.firstElementChild;if(We.replaceChildren(c),l&&n&&Yu()){const h=n>0?l:c;We.replaceChildren(n>0?c:l,h),l.classList.add("turning"),l.setAttribute("aria-hidden","true"),ma=h.animate([{transform:"perspective(3650px) rotateY(0deg)",filter:"brightness(1)",boxShadow:"0 0 0 #0000"},{transform:"perspective(3650px) rotateY(-37deg)",filter:"brightness(.88)",boxShadow:"-26px 3px 26px #08081088",offset:.48},{transform:"perspective(3650px) rotateY(-90deg)",filter:"brightness(.5)",boxShadow:"-8px 0 24px #08081077"}],{duration:355,easing:"cubic-bezier(.45,0,.18,1)",direction:n>0?"normal":"reverse",fill:"both"}),ma.onfinish=()=>{l.remove(),h.getAnimations().forEach(d=>d.cancel())}}Bn&&sc(Pn,An),qe.dataset.mode=Bn?"story":"archive"}function ac(){zn=void 0,Bn&&sc(Pn,-1),ma?.cancel(),qe.close(),We.replaceChildren(),di.replaceChildren()}function zs(n){if(!(!qe.open||!di.hidden)){if(An+n>Ha(Pn)){Bn?ac():Wa(Pn);return}An+n<Pr||(An+=n,Va(n))}}function Wa(n){zn=void 0,Zo=n,qe.classList.add("contentsOpen"),di.hidden=!1;const t=Bs[n]();_n("#toPaper").hidden=!We.childElementCount,rc.textContent=Bn?"スキップ　»":"閉じる　×",_n("#comicTitle").innerHTML="<span>NIGHT RUN</span><h2>漫画を読む</h2>",di.innerHTML=`<nav>${Wu.map(e=>`<button data-book="${e}" aria-pressed="${n===e}">${Ii[e].name}</button>`).join("")}</nav>
 <div class="shelf">${Ii[n].stages.map((e,i)=>{const s=i<=t;return`<button data-read="${i}" ${s?"":"disabled"}>${s?ga(Ii[n].pages[i][0][0]):'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'}<div><small>第${i+1}章</small><b>${e.title}</b></div><span>${i<t?"全3ページ":s?"前半を読む":"未開放"}</span></button>`}).join("")}</div>
 <p>セーブ ${G0(ke)}　／　レースをクリアすると結末と次の章が開きます。</p>`,di.scrollTop=0,_n("[data-book][aria-pressed=true]").focus({preventScroll:!0})}di.onclick=n=>{const t=n.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.book)Wa(t.dataset.book);else if(t.dataset.read!==void 0){const e=Number(t.dataset.read)*3;if(e>Ha(Zo))return;Bn&&sc(Pn,-1),Bn=!1,Pn=Zo,Pr=0,An=e,Va(),We.focus({preventScroll:!0})}}};function oc(){!di.hidden&&We.childElementCount?(Va(),We.focus({preventScroll:!0})):ac()}W0.onclick=()=>zs(1);X0.onclick=()=>zs(-1);_n("#toPaper").onclick=oc;rc.onclick=ac;_n("#comicIndex").onclick=()=>Wa(Pn);qe.oncancel=n=>{n.preventDefault(),oc()};We.onpointerdown=n=>{zn||!n.isPrimary||n.button!==0||(zn={id:n.pointerId,x:n.clientX,y:n.clientY},We.setPointerCapture(n.pointerId))};We.onlostpointercapture=We.onpointercancel=n=>{zn?.id===n.pointerId&&(zn=void 0)};We.onpointerup=n=>{if(zn?.id!==n.pointerId)return;const t=n.clientX-zn.x,e=n.clientY-zn.y;if(zn=void 0,!(Math.abs(e)>Math.max(18,Math.abs(t)))){if(Math.abs(t)>32)zs(t>0?1:-1);else if(Math.abs(t)<14){const i=We.getBoundingClientRect();zs(An>Pr&&n.clientX-i.left>i.width*.67?-1:1)}}};window.addEventListener("keydown",n=>{if(!(!qe.open||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),n.code!=="Tab")){if(n.code==="Escape"){n.preventDefault(),n.repeat||oc();return}di.hidden&&((n.code==="Space"||n.code==="Enter")&&n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible")||(n.preventDefault(),!n.repeat&&(["ArrowLeft","Enter","Space","PageDown"].includes(n.code)&&zs(1),["ArrowRight","PageUp"].includes(n.code)&&zs(-1))))}},!0);function Ca(n,t=!1){if(qe.open)return;const e=t?Math.min(Bs[n](),Ii[n].pages.length-1)*3:Xu(n);e<0||(Pn=n,Pr=t?0:Math.max(0,Math.min(e,Bs[n]()*3)),An=e,Bn=!t,Va(),qe.showModal(),We.focus({preventScroll:!0}))}function ju(){qe.open||(Bn=!1,Wa("drag"),qe.showModal())}function q0(){return qe.open}const Zu={title:"Nissan SKYLINE 2000TURBO RS-X (R30) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_front.JPG",sha256:"e013720883b3e64d6c862b4c0a3491dec9b5593602d71a8580f8e2d2d6725887"},Ju={title:"Nissan SKYLINE 2000TURBO RS-X (R30) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_rear.JPG",sha256:"9111585fcb3e11b346e321a59aa4b3e924e553f3159a376adf52078b5514d533"},Qu={title:"1989-1991 Nissan Skyline GT-R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1989-1991_Nissan_Skyline_GT-R_rear.jpg",sha256:"850e261a640ce7c5284a3b5de2289dc97464c3540e59f41b7f1f22cde3f3e34b"},tf={title:"1990 Nissan Skyline GT-R front left.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1990_Nissan_Skyline_GT-R_front_left.jpg",sha256:"5f4a495448270327304ec48aa808f570e69144de294a5377c4ec8b484908091c"},ef={title:"The rearview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"03fe536de82ec45d714cb3da394a4776edd7ae5f2b4433c503b3a3fabfa41329"},nf={title:"The frontview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"f92bfc4ef8fd12f889abb4145c7b500ffe160e1213c8bd6405d2d2ff05d98717"},sf={title:"Nissan SKYLINE GTS (R33) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_front.JPG",sha256:"c0c5e76ea19e8533d532358011e95a49c46311306fc3afb3bbf45119e9c4d91b"},rf={title:"Nissan SKYLINE GTS (R33) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_rear.JPG",sha256:"bd433fea64b9040d76399539ebaffee6c60d7e5be6796dd63374e8cf7066e718"},af={title:"Tuned Mazda RX-7 (FD3S) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Tuned_Mazda_RX-7_(FD3S)_front.jpg",sha256:"7aee365a85f2b621a84867e92e91f5ef35573a677747daea3d0fd3fde0fd713f"},of={title:"Mazda RX-7 (FD3S) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Mazda_RX-7_(FD3S)_rear.JPG",sha256:"bbebb7a75c44912d83eff8000631154b790f1a5337f45146672966e359c7d328"},lf={title:"The rearview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"9acf2815dcdbd2bc3e58a8ddfd767aa2eeee0ca17b76f55fa04333ce51a748b9"},cf={title:"The frontview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"4141c032dc22208a1b2cd8ac6e844fcc2af55b8d3b67aba7c825f76715202b64"},hf={title:"Honda CIVIC SiR (E-EF9) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_front.jpg",sha256:"7a7f07af2610a017b32e8f96fc0e0c482433c18b67e1a20e43ab88243007ad2b"},df={title:"Honda CIVIC SiR (E-EF9) rear.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_rear.jpg",sha256:"3a6910d89a80092bba04d8eb816ea8b947434886e039db5b454e12c8d2c3cbb4"},uf={title:"1998-2001 Honda Civic Type R.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R.jpg",sha256:"2d1f7e4e27d459e87dd28224614ddde4aff2033c15cb36c55f9115c073fa6c6a"},ff={title:"1998-2001 Honda Civic Type R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R_rear.jpg",sha256:"a79c027f48ba06dc95a2d21a843a4637bab3e2f7f3a71009885e66431a59097f"},so={r3033:Zu,r3034:Ju,gtr0:Qu,gtr11:tf,skyR2:ef,skyF2:nf,r33F:sf,r33R:rf,rx7159:af,fdR:of,suR:lf,suF2:cf,efF:hf,efR:df,cvF:uf,cvR:ff};const lc="180",pf=0,Jc=1,mf=2,$0=1,gf=2,li=3,Fi=0,cn=1,ln=2,Di=0,Is=1,Pa=2,Qc=3,th=4,vf=5,Ki=100,_f=101,xf=102,Mf=103,bf=104,yf=200,Sf=201,wf=202,Tf=203,Jo=204,Qo=205,Ef=206,Af=207,Rf=208,Cf=209,Pf=210,Lf=211,If=212,Df=213,Uf=214,tl=0,el=1,nl=2,Gs=3,il=4,sl=5,rl=6,al=7,Y0=0,Nf=1,Ff=2,Ui=0,kf=1,Of=2,Bf=3,zf=4,Gf=5,Hf=6,Vf=7,K0=300,Hs=301,Vs=302,ol=303,ll=304,Xa=306,ti=1e3,Ci=1001,cl=1002,xn=1003,Wf=1004,Or=1005,Gn=1006,ro=1007,Pi=1008,pi=1009,j0=1010,Z0=1011,xr=1012,cc=1013,Ji=1014,ci=1015,Lr=1016,hc=1017,dc=1018,Mr=1020,J0=35902,Q0=35899,td=1021,ed=1022,Cn=1023,br=1026,yr=1027,nd=1028,uc=1029,id=1030,fc=1031,pc=1033,va=33776,_a=33777,xa=33778,Ma=33779,hl=35840,dl=35841,ul=35842,fl=35843,pl=36196,ml=37492,gl=37496,vl=37808,_l=37809,xl=37810,Ml=37811,bl=37812,yl=37813,Sl=37814,wl=37815,Tl=37816,El=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Ll=36492,Il=36494,Dl=36495,Ul=36283,Nl=36284,Fl=36285,kl=36286,Xf=3200,qf=3201,sd=0,$f=1,Ai="",Ve="srgb",Ws="srgb-linear",La="linear",ge="srgb",as=7680,eh=519,Yf=512,Kf=513,jf=514,rd=515,Zf=516,Jf=517,Qf=518,tp=519,Ol=35044,nh="300 es",Qn=2e3,Ia=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const dr=Math.PI/180,Sr=180/Math.PI;function ui(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function mc(n,t){return(n%t+t)%t}function ep(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function np(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function ip(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function sp(n,t=1){return t-Math.abs(mc(n,t*2)-t)}function rp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ap(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function op(n,t){return n+Math.floor(Math.random()*(t-n+1))}function lp(n,t){return n+Math.random()*(t-n)}function cp(n){return n*(.5-Math.random())}function hp(n){n!==void 0&&(ih=n);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(n){return n*dr}function up(n){return n*Sr}function fp(n){return(n&n-1)===0&&n!==0}function pp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gp(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),p=a((t-i)/2),f=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*d,c*p,o*l);break;case"YZY":n.set(c*p,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*p,o*h,o*l);break;case"XZX":n.set(o*h,c*v,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*v,o*l);break;case"ZYZ":n.set(c*v,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const gc={DEG2RAD:dr,RAD2DEG:Sr,generateUUID:ui,clamp:se,euclideanModulo:mc,mapLinear:ep,inverseLerp:np,lerp:ur,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:dp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:pe,denormalize:On};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ir{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3];const p=r[a+0],f=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(d!==g||c!==p||l!==f||h!==v){let m=1-o;const u=c*p+l*f+h*v+d*g,b=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const A=Math.sqrt(S),T=Math.atan2(A,u*b);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}const x=o*b;if(c=c*m+p*x,l=l*m+f*x,h=h*m+v*x,d=d*m+g*x,m===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],p=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*d+c*f-l*p,t[e+1]=c*v+h*p+l*d-o*f,t[e+2]=l*v+h*f+o*p-c*d,t[e+3]=h*v-o*d-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),p=c(i/2),f=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=p*h*d+l*f*v,this._y=l*f*d-p*h*v,this._z=l*h*v+p*f*d,this._w=l*h*d-p*f*v;break;case"YXZ":this._x=p*h*d+l*f*v,this._y=l*f*d-p*h*v,this._z=l*h*v-p*f*d,this._w=l*h*d+p*f*v;break;case"ZXY":this._x=p*h*d-l*f*v,this._y=l*f*d+p*h*v,this._z=l*h*v+p*f*d,this._w=l*h*d-p*f*v;break;case"ZYX":this._x=p*h*d-l*f*v,this._y=l*f*d+p*h*v,this._z=l*h*v-p*f*d,this._w=l*h*d+p*f*v;break;case"YZX":this._x=p*h*d+l*f*v,this._y=l*f*d+p*h*v,this._z=l*h*v-p*f*d,this._w=l*h*d-p*f*v;break;case"XZY":this._x=p*h*d-l*f*v,this._y=l*f*d-p*h*v,this._z=l*h*v+p*f*d,this._w=l*h*d+p*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=i+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new B,sh=new Ir;class ee{constructor(t,e,i,s,r,a,o,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],p=i[2],f=i[5],v=i[8],g=s[0],m=s[3],u=s[6],b=s[1],S=s[4],x=s[7],A=s[2],T=s[5],C=s[8];return r[0]=a*g+o*b+c*A,r[3]=a*m+o*S+c*T,r[6]=a*u+o*x+c*C,r[1]=l*g+h*b+d*A,r[4]=l*m+h*S+d*T,r[7]=l*u+h*x+d*C,r[2]=p*g+f*b+v*A,r[5]=p*m+f*S+v*T,r[8]=p*u+f*x+v*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,p=o*c-h*r,f=l*r-a*c,v=e*d+i*p+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*l-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new ee;function ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vp(){const n=wr("canvas");return n.style.display="block",n}const rh={};function Tr(n){n in rh||(rh[n]=!0,console.warn(n))}function _p(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const ah=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:t,whitePoint:i,transfer:La,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}const de=xp();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let os;class Mp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=wr("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bp=0;class vc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lo(s[a].image)):r.push(lo(s[a]))}else r=lo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function lo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yp=0;const co=new B;class Ge extends qs{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,i=Ci,s=Ci,r=Gn,a=Pi,o=Cn,c=pi,l=Ge.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ui(),this.name="",this.source=new vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==K0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=K0;Ge.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],v=c[9],g=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,x=(f+1)/2,A=(u+1)/2,T=(h+p)/4,C=(d+g)/4,w=(v+m)/4;return S>x&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=C/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(d-g)/b,this.z=(p-h)/b,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sp extends qs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ge(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new vc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Sp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class od extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dr{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Br.copy(i.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),zr.subVectors(this.max,Zs),ls.subVectors(t.a,Zs),cs.subVectors(t.b,Zs),hs.subVectors(t.c,Zs),vi.subVectors(cs,ls),_i.subVectors(hs,cs),Bi.subVectors(ls,hs);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Bi.z,Bi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Bi.z,0,-Bi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Bi.y,Bi.x,0];return!ho(e,ls,cs,hs,zr)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,ls,cs,hs,zr))?!1:(Gr.crossVectors(vi,_i),e=[Gr.x,Gr.y,Gr.z],ho(e,ls,cs,hs,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new B,new B,new B,new B,new B,new B,new B,new B],Un=new B,Br=new Dr,ls=new B,cs=new B,hs=new B,vi=new B,_i=new B,Bi=new B,Zs=new B,zr=new B,Gr=new B,zi=new B;function ho(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zi.fromArray(n,r);const o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Tp=new Dr,Js=new B,uo=new B;class qa{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Tp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(uo)),this.expandByPoint(Js.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const si=new B,fo=new B,Hr=new B,xi=new B,po=new B,Vr=new B,mo=new B;class ld{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fo.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(fo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=xi.dot(this.direction),c=-xi.dot(Hr),l=xi.lengthSq(),h=Math.abs(1-a*a);let d,p,f,v;if(h>0)if(d=a*c-o,p=a*o-c,v=r*h,d>=0)if(p>=-v)if(p<=v){const g=1/h;d*=g,p*=g,f=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p<=-v?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=v?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fo).addScaledVector(Hr,p),f}intersectSphere(t,e){si.subVectors(t.center,this.origin);const i=si.dot(this.direction),s=si.dot(si)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,r){po.subVectors(e,t),Vr.subVectors(i,t),mo.crossVectors(po,Vr);let a=this.direction.dot(mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);const c=o*this.direction.dot(Vr.crossVectors(xi,Vr));if(c<0)return null;const l=o*this.direction.dot(po.cross(xi));if(l<0||c+l>a)return null;const h=-o*xi.dot(mo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,s,r,a,o,c,l,h,d,p,f,v,g,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,p,f,v,g,m)}set(t,e,i,s,r,a,o,c,l,h,d,p,f,v,g,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=v,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=a*h,f=a*d,v=o*h,g=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+v*l,e[5]=p-g*l,e[9]=-o*c,e[2]=g-p*l,e[6]=v+f*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*h,f=c*d,v=l*h,g=l*d;e[0]=p+g*o,e[4]=v*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=g+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*h,f=c*d,v=l*h,g=l*d;e[0]=p-g*o,e[4]=-a*d,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=g-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*h,f=a*d,v=o*h,g=o*d;e[0]=c*h,e[4]=v*l-f,e[8]=p*l+g,e[1]=c*d,e[5]=g*l+p,e[9]=f*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,f=a*l,v=o*c,g=o*l;e[0]=c*h,e[4]=g-p*d,e[8]=v*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+v,e[10]=p-g*d}else if(t.order==="XZY"){const p=a*c,f=a*l,v=o*c,g=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+g,e[5]=a*h,e[9]=f*d-v,e[2]=v*d-f,e[6]=o*h,e[10]=g*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,i){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Mi.crossVectors(i,pn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Mi.crossVectors(i,pn)),Mi.normalize(),Wr.crossVectors(pn,Mi),s[0]=Mi.x,s[4]=Wr.x,s[8]=pn.x,s[1]=Mi.y,s[5]=Wr.y,s[9]=pn.y,s[2]=Mi.z,s[6]=Wr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],p=i[9],f=i[13],v=i[2],g=i[6],m=i[10],u=i[14],b=i[3],S=i[7],x=i[11],A=i[15],T=s[0],C=s[4],w=s[8],_=s[12],M=s[1],y=s[5],P=s[9],E=s[13],R=s[2],D=s[6],F=s[10],V=s[14],k=s[3],Y=s[7],Z=s[11],ht=s[15];return r[0]=a*T+o*M+c*R+l*k,r[4]=a*C+o*y+c*D+l*Y,r[8]=a*w+o*P+c*F+l*Z,r[12]=a*_+o*E+c*V+l*ht,r[1]=h*T+d*M+p*R+f*k,r[5]=h*C+d*y+p*D+f*Y,r[9]=h*w+d*P+p*F+f*Z,r[13]=h*_+d*E+p*V+f*ht,r[2]=v*T+g*M+m*R+u*k,r[6]=v*C+g*y+m*D+u*Y,r[10]=v*w+g*P+m*F+u*Z,r[14]=v*_+g*E+m*V+u*ht,r[3]=b*T+S*M+x*R+A*k,r[7]=b*C+S*y+x*D+A*Y,r[11]=b*w+S*P+x*F+A*Z,r[15]=b*_+S*E+x*V+A*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],f=t[14],v=t[3],g=t[7],m=t[11],u=t[15];return v*(+r*c*d-s*l*d-r*o*p+i*l*p+s*o*f-i*c*f)+g*(+e*c*f-e*l*p+r*a*p-s*a*f+s*l*h-r*c*h)+m*(+e*l*d-e*o*f-r*a*d+i*a*f+r*o*h-i*l*h)+u*(-s*o*h-e*c*d+e*o*p+s*a*d-i*a*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],f=t[11],v=t[12],g=t[13],m=t[14],u=t[15],b=d*m*l-g*p*l+g*c*f-o*m*f-d*c*u+o*p*u,S=v*p*l-h*m*l-v*c*f+a*m*f+h*c*u-a*p*u,x=h*g*l-v*d*l+v*o*f-a*g*f-h*o*u+a*d*u,A=v*d*c-h*g*c-v*o*p+a*g*p+h*o*m-a*d*m,T=e*b+i*S+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=b*C,t[1]=(g*p*r-d*m*r-g*s*f+i*m*f+d*s*u-i*p*u)*C,t[2]=(o*m*r-g*c*r+g*s*l-i*m*l-o*s*u+i*c*u)*C,t[3]=(d*c*r-o*p*r-d*s*l+i*p*l+o*s*f-i*c*f)*C,t[4]=S*C,t[5]=(h*m*r-v*p*r+v*s*f-e*m*f-h*s*u+e*p*u)*C,t[6]=(v*c*r-a*m*r-v*s*l+e*m*l+a*s*u-e*c*u)*C,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*f+e*c*f)*C,t[8]=x*C,t[9]=(v*d*r-h*g*r-v*i*f+e*g*f+h*i*u-e*d*u)*C,t[10]=(a*g*r-v*o*r+v*i*l-e*g*l-a*i*u+e*o*u)*C,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*f-e*o*f)*C,t[12]=A*C,t[13]=(h*g*s-v*d*s+v*i*p-e*g*p-h*i*m+e*d*m)*C,t[14]=(v*o*s-a*g*s-v*i*c+e*g*c+a*i*m-e*o*m)*C,t[15]=(a*d*s-h*o*s+h*i*c-e*d*c-a*i*p+e*o*p)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,p=r*l,f=r*h,v=r*d,g=a*h,m=a*d,u=o*d,b=c*l,S=c*h,x=c*d,A=i.x,T=i.y,C=i.z;return s[0]=(1-(g+u))*A,s[1]=(f+x)*A,s[2]=(v-S)*A,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(p+u))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(v+S)*C,s[9]=(m-b)*C,s[10]=(1-(p+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ds.set(s[0],s[1],s[2]).length();const a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);const l=1/r,h=1/a,d=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Qn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s);let v,g;if(c)v=r/(a-r),g=a*r/(a-r);else if(o===Qn)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ia)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Qn,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s);let v,g;if(c)v=1/(a-r),g=a/(a-r);else if(o===Qn)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ia)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ds=new B,Nn=new Ee,Ep=new B(0,0,0),Ap=new B(1,1,1),Mi=new B,Wr=new B,pn=new B,lh=new Ee,ch=new Ir;class mi{constructor(t=0,e=0,i=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class cd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rp=0;const hh=new B,us=new Ir,ri=new Ee,Xr=new B,Qs=new B,Cp=new B,Pp=new Ir,dh=new B(1,0,0),uh=new B(0,1,0),fh=new B(0,0,1),ph={type:"added"},Lp={type:"removed"},fs={type:"childadded",child:null},go={type:"childremoved",child:null};class nn extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new B,e=new mi,i=new Ir,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ee}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xr.copy(t):Xr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Qs,Xr,this.up):ri.lookAt(Xr,Qs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ri),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}nn.DEFAULT_UP=new B(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new B,ai=new B,vo=new B,oi=new B,ps=new B,ms=new B,mh=new B,_o=new B,xo=new B,Mo=new B,bo=new we,yo=new we,So=new we;class Rn{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),ai.subVectors(i,e),vo.subVectors(t,e);const a=Fn.dot(Fn),o=Fn.dot(ai),c=Fn.dot(vo),l=ai.dot(ai),h=ai.dot(vo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,f=(l*c-o*h)*p,v=(a*h-o*c)*p;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return bo.setScalar(0),yo.setScalar(0),So.setScalar(0),bo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,i),So.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),ai.subVectors(t,e),Fn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Rn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ps.subVectors(s,i),ms.subVectors(r,i),_o.subVectors(t,i);const c=ps.dot(_o),l=ms.dot(_o);if(c<=0&&l<=0)return e.copy(i);xo.subVectors(t,s);const h=ps.dot(xo),d=ms.dot(xo);if(h>=0&&d<=h)return e.copy(s);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(ps,a);Mo.subVectors(t,r);const f=ps.dot(Mo),v=ms.dot(Mo);if(v>=0&&f<=v)return e.copy(r);const g=f*l-c*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(i).addScaledVector(ms,o);const m=h*v-f*d;if(m<=0&&d-h>=0&&f-v>=0)return mh.subVectors(r,s),o=(d-h)/(d-h+(f-v)),e.copy(s).addScaledVector(mh,o);const u=1/(m+g+p);return a=g*u,o=p*u,e.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function wo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=mc(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wo(a,r,t+1/3),this.g=wo(a,r,t),this.b=wo(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return de.workingToColorSpace(Ye.copy(this),t),Math.round(se(Ye.r*255,0,255))*65536+Math.round(se(Ye.g*255,0,255))*256+Math.round(se(Ye.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Ye.copy(this),e);const i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Ve){de.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,s=Ye.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(qr);const i=ur(bi.h,qr.h,e),s=ur(bi.s,qr.s,e),r=ur(bi.l,qr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new ie;ie.NAMES=hd;let Ip=0;class Qi extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Is,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Qo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jo&&(i.blendSrc=this.blendSrc),this.blendDst!==Qo&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $a extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new B,$r=new Lt;let Dp=0;class hn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ol,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}}class dd extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ud extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Up=0;const Sn=new Ee,To=new nn,gs=new B,mn=new Dr,tr=new Dr,ze=new B;class Ce extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?ud:dd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(mn.min,tr.min),mn.expandByPoint(ze),ze.addVectors(mn.max,tr.max),mn.expandByPoint(ze)):(mn.expandByPoint(tr.min),mn.expandByPoint(tr.max))}mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ze.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(t,l),ze.add(gs)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<i.count;w++)o[w]=new B,c[w]=new B;const l=new B,h=new B,d=new B,p=new Lt,f=new Lt,v=new Lt,g=new B,m=new B;function u(w,_,M){l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),p.fromBufferAttribute(r,w),f.fromBufferAttribute(r,_),v.fromBufferAttribute(r,M),h.sub(l),d.sub(l),f.sub(p),v.sub(p);const y=1/(f.x*v.y-v.x*f.y);isFinite(y)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(y),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(y),o[w].add(g),o[_].add(g),o[M].add(g),c[w].add(m),c[_].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,_=b.length;w<_;++w){const M=b[w],y=M.start,P=M.count;for(let E=y,R=y+P;E<R;E+=3)u(t.getX(E+0),t.getX(E+1),t.getX(E+2))}const S=new B,x=new B,A=new B,T=new B;function C(w){A.fromBufferAttribute(s,w),T.copy(A);const _=o[w];S.copy(_),S.sub(A.multiplyScalar(A.dot(_))).normalize(),x.crossVectors(T,_);const y=x.dot(c[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,y)}for(let w=0,_=b.length;w<_;++w){const M=b[w],y=M.start,P=M.count;for(let E=y,R=y+P;E<R;E+=3)C(t.getX(E+0)),C(t.getX(E+1)),C(t.getX(E+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let p=0,f=t.count;p<f;p+=3){const v=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h);let f=0,v=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let u=0;u<h;u++)p[v++]=l[f++]}return new hn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const p=l[h],f=t(p,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new Ee,Gi=new ld,Yr=new qa,vh=new B,Kr=new B,jr=new B,Zr=new B,Eo=new B,Jr=new B,_h=new B,Qr=new B;class je extends nn{constructor(t=new Ce,e=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Eo.fromBufferAttribute(d,t),a?Jr.addScaledVector(Eo,h):Jr.addScaledVector(Eo.sub(e),h))}e.add(Jr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Yr,vh)===null||Gi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(gh),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=p.length;v<g;v++){const m=p[v],u=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=S;x<A;x+=3){const T=o.getX(x),C=o.getX(x+1),w=o.getX(x+2);s=ta(this,u,t,i,l,h,d,T,C,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,u=g;m<u;m+=3){const b=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=ta(this,a,t,i,l,h,d,b,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,g=p.length;v<g;v++){const m=p[v],u=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=S;x<A;x+=3){const T=x,C=x+1,w=x+2;s=ta(this,u,t,i,l,h,d,T,C,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=v,u=g;m<u;m+=3){const b=m,S=m+1,x=m+2;s=ta(this,a,t,i,l,h,d,b,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Np(n,t,e,i,s,r,a,o){let c;if(t.side===cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Fi,o),c===null)return null;Qr.copy(o),Qr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Qr);return l<e.near||l>e.far?null:{distance:l,point:Qr.clone(),object:n}}function ta(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Kr),n.getVertexPosition(c,jr),n.getVertexPosition(l,Zr);const h=Np(n,t,e,i,Kr,jr,Zr,_h);if(h){const d=new B;Rn.getBarycoord(_h,Kr,jr,Zr,d),s&&(h.uv=Rn.getInterpolatedAttribute(s,o,c,l,d,new Lt)),r&&(h.uv1=Rn.getInterpolatedAttribute(r,o,c,l,d,new Lt)),a&&(h.normal=Rn.getInterpolatedAttribute(a,o,c,l,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new B,materialIndex:0};Rn.getNormal(Kr,jr,Zr,p.normal),h.face=p,h.barycoord=d}return h}class ts extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let p=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function v(g,m,u,b,S,x,A,T,C,w,_){const M=x/C,y=A/w,P=x/2,E=A/2,R=T/2,D=C+1,F=w+1;let V=0,k=0;const Y=new B;for(let Z=0;Z<F;Z++){const ht=Z*y-E;for(let _t=0;_t<D;_t++){const At=_t*M-P;Y[g]=At*b,Y[m]=ht*S,Y[u]=R,l.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[u]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(_t/C),d.push(1-Z/w),V+=1}}for(let Z=0;Z<w;Z++)for(let ht=0;ht<C;ht++){const _t=p+ht+D*Z,At=p+ht+D*(Z+1),Xt=p+(ht+1)+D*(Z+1),et=p+(ht+1)+D*Z;c.push(_t,At,et),c.push(At,Xt,et),k+=6}o.addGroup(f,k,_),f+=k,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){const t={};for(let e=0;e<n.length;e++){const i=Xs(n[e]);for(const s in i)t[s]=i[s]}return t}function Fp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const kp={clone:Xs,merge:en};var Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pd extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new B,xh=new Lt,Mh=new Lt;class Ke extends pd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,xh,Mh),e.subVectors(Mh,xh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(dr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vs=-90,_s=1;class zp extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ke(vs,_s,t,e);s.layers=this.layers,this.add(s);const r=new Ke(vs,_s,t,e);r.layers=this.layers,this.add(r);const a=new Ke(vs,_s,t,e);a.layers=this.layers,this.add(a);const o=new Ke(vs,_s,t,e);o.layers=this.layers,this.add(o);const c=new Ke(vs,_s,t,e);c.layers=this.layers,this.add(c);const l=new Ke(vs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class md extends Ge{constructor(t=[],e=Hs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gp extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new md(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Di});r.uniforms.tEquirect.value=e;const a=new je(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Gn),new zp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class xe extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),u=this._getHandJoint(l,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,v=.005;l.inputState.pinching&&p>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Er{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new Er(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _c extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new B;class Da{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Da(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xc extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xs;const er=new B,Ms=new B,bs=new B,ys=new Lt,nr=new Lt,gd=new Ee,ea=new B,ir=new B,na=new B,bh=new Lt,Ro=new Lt,yh=new Lt;class Ua extends nn{constructor(t=new xc){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vp(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Da(i,3,0,!1)),xs.setAttribute("uv",new Da(i,2,3,!1))}this.geometry=xs,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-bs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;ia(ea.set(-.5,-.5,0),bs,a,Ms,s,r),ia(ir.set(.5,-.5,0),bs,a,Ms,s,r),ia(na.set(.5,.5,0),bs,a,Ms,s,r),bh.set(0,0),Ro.set(1,0),yh.set(1,1);let o=t.ray.intersectTriangle(ea,ir,na,!1,er);if(o===null&&(ia(ir.set(-.5,.5,0),bs,a,Ms,s,r),Ro.set(0,1),o=t.ray.intersectTriangle(ea,na,ir,!1,er),o===null))return;const c=t.ray.origin.distanceTo(er);c<t.near||c>t.far||e.push({distance:c,point:er.clone(),uv:Rn.getInterpolation(er,ea,ir,na,bh,Ro,yh,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ia(n,t,e,i,s,r){ys.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(nr.x=r*ys.x-s*ys.y,nr.y=s*ys.x+r*ys.y):nr.copy(ys),n.copy(t),n.x+=nr.x,n.y+=nr.y,n.applyMatrix4(gd)}class Wp extends Ge{constructor(t=null,e=1,i=1,s,r,a,o,c,l=xn,h=xn,d,p){super(null,a,o,c,l,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Co=new B,Xp=new B,qp=new ee;class qi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Co.subVectors(i,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qp.getNormalMatrix(t),s=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new qa,$p=new Lt(.5,.5),sa=new B;class vd{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],f=r[7],v=r[8],g=r[9],m=r[10],u=r[11],b=r[12],S=r[13],x=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,u-v,A-b).normalize(),s[1].setComponents(l+a,f+h,u+v,A+b).normalize(),s[2].setComponents(l+o,f+d,u+g,A+S).normalize(),s[3].setComponents(l-o,f-d,u-g,A-S).normalize(),i)s[4].setComponents(c,p,m,x).normalize(),s[5].setComponents(l-c,f-p,u-m,A-x).normalize();else if(s[4].setComponents(l-c,f-p,u-m,A-x).normalize(),e===Qn)s[5].setComponents(l+c,f+p,u+m,A+x).normalize();else if(e===Ia)s[5].setComponents(c,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=$p.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _d extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sh=new Ee,Bl=new ld,ra=new qa,aa=new B;class xd extends nn{constructor(t=new Ce,e=new _d){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Sh.copy(s).invert(),Bl.copy(t.ray).applyMatrix4(Sh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const p=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let v=p,g=f;v<g;v++){const m=l.getX(v);aa.fromBufferAttribute(d,m),wh(aa,m,c,s,t,e,this)}}else{const p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=p,g=f;v<g;v++)aa.fromBufferAttribute(d,v),wh(aa,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wh(n,t,e,i,s,r,a){const o=Bl.distanceSqToPoint(n);if(o<e){const c=new B;Bl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Yp extends Ge{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Md extends Ge{constructor(t,e,i=Ji,s,r,a,o=xn,c=xn,l,h=br,d=1){if(h!==br&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:d};super(p,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bd extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Na extends Ce{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,p=e,f=2*d+p,v=i*2+r,g=s+1,m=new B,u=new B;for(let b=0;b<=v;b++){let S=0,x=0,A=0,T=0;if(b<=i){const _=b/i,M=_*Math.PI/2;x=-h-t*Math.cos(M),A=t*Math.sin(M),T=-t*Math.cos(M),S=_*d}else if(b<=i+r){const _=(b-i)/r;x=-h+_*e,A=t,T=0,S=d+_*p}else{const _=(b-i-r)/i,M=_*Math.PI/2;x=h+t*Math.sin(M),A=t*Math.cos(M),T=t*Math.sin(M),S=d+p+_*d}const C=Math.max(0,Math.min(1,S/f));let w=0;b===0?w=.5/s:b===v&&(w=-.5/s);for(let _=0;_<=s;_++){const M=_/s,y=M*Math.PI*2,P=Math.sin(y),E=Math.cos(y);u.x=-A*E,u.y=x,u.z=A*P,o.push(u.x,u.y,u.z),m.set(-A*E,T,A*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+w,C)}if(b>0){const _=(b-1)*g;for(let M=0;M<s;M++){const y=_+M,P=_+M+1,E=b*g+M,R=b*g+M+1;a.push(y,P,E),a.push(P,R,E)}}}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class sn extends Ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new B,h=new Lt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],p=[],f=[];let v=0;const g=[],m=i/2;let u=0;b(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(f,2));function b(){const x=new B,A=new B;let T=0;const C=(e-t)/i;for(let w=0;w<=r;w++){const _=[],M=w/r,y=M*(e-t)+t;for(let P=0;P<=s;P++){const E=P/s,R=E*c+o,D=Math.sin(R),F=Math.cos(R);A.x=y*D,A.y=-M*i+m,A.z=y*F,d.push(A.x,A.y,A.z),x.set(D,C,F).normalize(),p.push(x.x,x.y,x.z),f.push(E,1-M),_.push(v++)}g.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){const M=g[_][w],y=g[_+1][w],P=g[_+1][w+1],E=g[_][w+1];(t>0||_!==0)&&(h.push(M,y,E),T+=3),(e>0||_!==r-1)&&(h.push(y,P,E),T+=3)}l.addGroup(u,T,0),u+=T}function S(x){const A=v,T=new Lt,C=new B;let w=0;const _=x===!0?t:e,M=x===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),v++;const y=v;for(let P=0;P<=s;P++){const R=P/s*c+o,D=Math.cos(R),F=Math.sin(R);C.x=_*F,C.y=m*M,C.z=_*D,d.push(C.x,C.y,C.z),p.push(0,M,0),T.x=D*.5+.5,T.y=F*.5*M+.5,f.push(T.x,T.y),v++}for(let P=0;P<s;P++){const E=A+P,R=y+P;x===!0?h.push(R,R+1,E):h.push(R+1,R,E),w+=3}l.addGroup(u,w,x===!0?1:2),u+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mc extends Ce{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new B,x=new B,A=new B;for(let T=0;T<e.length;T+=3)f(e[T+0],S),f(e[T+1],x),f(e[T+2],A),c(S,x,A,b)}function c(b,S,x,A){const T=A+1,C=[];for(let w=0;w<=T;w++){C[w]=[];const _=b.clone().lerp(x,w/T),M=S.clone().lerp(x,w/T),y=T-w;for(let P=0;P<=y;P++)P===0&&w===T?C[w][P]=_:C[w][P]=_.clone().lerp(M,P/y)}for(let w=0;w<T;w++)for(let _=0;_<2*(T-w)-1;_++){const M=Math.floor(_/2);_%2===0?(p(C[w][M+1]),p(C[w+1][M]),p(C[w][M])):(p(C[w][M+1]),p(C[w+1][M+1]),p(C[w+1][M]))}}function l(b){const S=new B;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(b),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const b=new B;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];const x=m(b)/2/Math.PI+.5,A=u(b)/Math.PI+.5;a.push(x,1-A)}v(),d()}function d(){for(let b=0;b<a.length;b+=6){const S=a[b+0],x=a[b+2],A=a[b+4],T=Math.max(S,x,A),C=Math.min(S,x,A);T>.9&&C<.1&&(S<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function f(b,S){const x=b*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function v(){const b=new B,S=new B,x=new B,A=new B,T=new Lt,C=new Lt,w=new Lt;for(let _=0,M=0;_<r.length;_+=9,M+=6){b.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),T.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),w.set(a[M+4],a[M+5]),A.copy(b).add(S).add(x).divideScalar(3);const y=m(A);g(T,M+0,b,y),g(C,M+2,S,y),g(w,M+4,x,y)}}function g(b,S,x,A){A<0&&b.x===1&&(a[S]=b.x-1),x.x===0&&x.z===0&&(a[S]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.vertices,t.indices,t.radius,t.details)}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],p=i[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Lt:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new B,s=[],r=[],a=[],o=new B,c=new Ee;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yd extends gi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Lt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*d+this.aX,l=p*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kp extends yd{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,f*=h,s(a,o,p,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const oa=new B,Po=new bc,Lo=new bc,Io=new bc;class Sd extends gi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(oa.subVectors(s[0],s[1]).add(s[0]),l=oa);const d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Po.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,v,g,m),Lo.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,v,g,m),Io.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Lo.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Io.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return i.set(Po.calc(c),Lo.calc(c),Io.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Th(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function jp(n,t){const e=1-n;return e*e*t}function Zp(n,t){return 2*(1-n)*n*t}function Jp(n,t){return n*n*t}function fr(n,t,e,i){return jp(n,t)+Zp(n,e)+Jp(n,i)}function Qp(n,t){const e=1-n;return e*e*e*t}function tm(n,t){const e=1-n;return 3*e*e*n*t}function em(n,t){return 3*(1-n)*n*n*t}function nm(n,t){return n*n*n*t}function pr(n,t,e,i,s){return Qp(n,t)+tm(n,e)+em(n,i)+nm(n,s)}class im extends gi{constructor(t=new Lt,e=new Lt,i=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Lt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sm extends gi{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y),pr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rm extends gi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class am extends gi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends gi{constructor(t=new Lt,e=new Lt,i=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Lt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wd extends gi{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Th(o,c.x,l.x,h.x,d.x),Th(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}}var cm=Object.freeze({__proto__:null,ArcCurve:Kp,CatmullRomCurve3:Sd,CubicBezierCurve:im,CubicBezierCurve3:sm,EllipseCurve:yd,LineCurve:rm,LineCurve3:am,QuadraticBezierCurve:om,QuadraticBezierCurve3:wd,SplineCurve:lm});class Ya extends Ce{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,d=new B,p=new Lt,f=new B,v=new B,g=new B;let m=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,f.x=u*1,f.y=-m,f.z=u*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,f.x=u*1,f.y=-m,f.z=u*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(v)}for(let b=0;b<=e;b++){const S=i+b*h*s,x=Math.sin(S),A=Math.cos(S);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*x,d.y=t[T].y,d.z=t[T].x*A,a.push(d.x,d.y,d.z),p.x=b/e,p.y=T/(t.length-1),o.push(p.x,p.y);const C=c[3*T+0]*x,w=c[3*T+1],_=c[3*T+0]*A;l.push(C,w,_)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){const x=S+b*t.length,A=x,T=x+t.length,C=x+t.length+1,w=x+1;r.push(A,T,w),r.push(C,w,T)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.points,t.segments,t.phiStart,t.phiLength)}}class yc extends Mc{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yc(t.radius,t.detail)}}class es extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,p=e/c,f=[],v=[],g=[],m=[];for(let u=0;u<h;u++){const b=u*p-a;for(let S=0;S<l;S++){const x=S*d-r;v.push(x,-b,0),g.push(0,0,1),m.push(S/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let b=0;b<o;b++){const S=b+l*u,x=b+l*(u+1),A=b+1+l*(u+1),T=b+1+l*u;f.push(S,x,T),f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ln extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new B,p=new B,f=[],v=[],g=[],m=[];for(let u=0;u<=i;u++){const b=[],S=u/i;let x=0;u===0&&a===0?x=.5/e:u===i&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const T=A/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+S*o),d.y=t*Math.cos(a+S*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+S*o),v.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(T+x,1-S),b.push(l++)}h.push(b)}for(let u=0;u<i;u++)for(let b=0;b<e;b++){const S=h[u][b+1],x=h[u][b],A=h[u+1][b],T=h[u+1][b+1];(u!==0||a>0)&&f.push(S,x,T),(u!==i-1||c<Math.PI)&&f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends Ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new B,d=new B,p=new B;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const g=v/s*r,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(v/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const g=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,u=(s+1)*(f-1)+v,b=(s+1)*f+v;a.push(g,m,b),a.push(m,u,b)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sc extends Ce{constructor(t=new wd(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,c=new B,l=new Lt;let h=new B;const d=[],p=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(f,2));function g(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),b(),u()}function m(S){h=t.getPointAt(S/e,h);const x=a.normals[S],A=a.binormals[S];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,w=Math.sin(C),_=-Math.cos(C);c.x=_*x.x+w*A.x,c.y=_*x.y+w*A.y,c.z=_*x.z+w*A.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function u(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){const A=(s+1)*(S-1)+(x-1),T=(s+1)*S+(x-1),C=(s+1)*S+x,w=(s+1)*(S-1)+x;v.push(A,T,w),v.push(T,C,w)}}function b(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)l.x=S/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sc(new cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class hm extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dm extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class cr extends Qi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sd,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Do={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class um{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){const f=l[d],v=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fm=new um;class wc{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}wc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ss=new WeakMap;class Td extends wc{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Do.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ss.get(a);d===void 0&&(d=[],Ss.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=wr("img");function c(){h(),e&&e(this);const d=Ss.get(this)||[];for(let p=0;p<d.length;p++){const f=d[p];f.onLoad&&f.onLoad(this)}Ss.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),Do.remove(`image:${t}`);const p=Ss.get(this)||[];for(let f=0;f<p.length;f++){const v=p[f];v.onError&&v.onError(d)}Ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Do.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Ar extends wc{constructor(t){super(t)}load(t,e,i,s){const r=new Ge,a=new Td(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class pm extends pd{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mm extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Eh(n,t,e,i){const s=gm(i);switch(e){case td:return n*t;case nd:return n*t/s.components*s.byteLength;case uc:return n*t/s.components*s.byteLength;case id:return n*t*2/s.components*s.byteLength;case fc:return n*t*2/s.components*s.byteLength;case ed:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case pc:return n*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:case fl:return Math.max(n,16)*Math.max(t,8)/4;case hl:case ul:return Math.max(n,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Il:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ul:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(n){switch(n){case pi:case j0:return{byteLength:1,components:1};case xr:case Z0:case Lr:return{byteLength:2,components:1};case hc:case dc:return{byteLength:2,components:4};case Ji:case cc:case ci:return{byteLength:4,components:1};case J0:case Q0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);function Ed(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vm(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,v)=>f.start-v.start);let p=0;for(let f=1;f<d.length;f++){const v=d[p],g=d[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,v=d.length;f<v;f++){const g=d[f];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`struct PhysicalMaterial {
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
}`,v1=`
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A1=`#if defined( USE_POINTS_UV )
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
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:_m,alphahash_pars_fragment:xm,alphamap_fragment:Mm,alphamap_pars_fragment:bm,alphatest_fragment:ym,alphatest_pars_fragment:Sm,aomap_fragment:wm,aomap_pars_fragment:Tm,batching_pars_vertex:Em,batching_vertex:Am,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:km,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:zm,common:Gm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:$m,colorspace_fragment:Ym,colorspace_pars_fragment:Km,envmap_fragment:jm,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h1,envmap_vertex:t1,fog_vertex:e1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:a1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:l1,lights_pars_begin:c1,lights_toon_fragment:d1,lights_toon_pars_fragment:u1,lights_phong_fragment:f1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:v1,lights_fragment_maps:_1,lights_fragment_end:x1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:S1,map_fragment:w1,map_pars_fragment:T1,map_particle_fragment:E1,map_particle_pars_fragment:A1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:C1,morphinstance_vertex:P1,morphcolor_vertex:L1,morphnormal_vertex:I1,morphtarget_pars_vertex:D1,morphtarget_vertex:U1,normal_fragment_begin:N1,normal_fragment_maps:F1,normal_pars_fragment:k1,normal_pars_vertex:O1,normal_vertex:B1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:$1,project_vertex:Y1,dithering_fragment:K1,dithering_pars_fragment:j1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:dg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:vg,background_frag:_g,backgroundCube_vert:xg,backgroundCube_frag:Mg,cube_vert:bg,cube_frag:yg,depth_vert:Sg,depth_frag:wg,distanceRGBA_vert:Tg,distanceRGBA_frag:Eg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Ig,meshlambert_vert:Dg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:kg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:Gg,meshphysical_frag:Hg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:$g,shadow_frag:Yg,sprite_vert:Kg,sprite_frag:jg},bt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},jn={basic:{uniforms:en([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:en([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:en([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:en([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:en([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:en([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:en([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:en([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:en([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:en([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:en([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:en([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:en([bt.lights,bt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const la={r:0,b:0,g:0},Vi=new mi,Zg=new Ee;function Jg(n,t,e,i,s,r,a){const o=new ie(0);let c=r===!0?0:1,l,h,d=null,p=0,f=null;function v(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function g(S){let x=!1;const A=v(S);A===null?u(o,c):A&&A.isColor&&(u(A,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,x){const A=v(x);A&&(A.isCubeTexture||A.mapping===Xa)?(h===void 0&&(h=new je(new ts(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Xs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(x.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Vi)),h.material.toneMapped=de.getTransfer(A.colorSpace)!==ge,(d!==A||p!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,p=A.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new je(new es(2,2),new Ze({name:"BackgroundMaterial",uniforms:Xs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=de.getTransfer(A.colorSpace)!==ge,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||p!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=A,p=A.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,x){S.getRGB(la,fd(n)),i.buffers.color.setClear(la.r,la.g,la.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),c=x,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,u(o,c)},render:g,addToRenderList:m,dispose:b}}function Qg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(M,y,P,E,R){let D=!1;const F=d(E,P,y);r!==F&&(r=F,l(r.object)),D=f(M,E,P,R),D&&v(M,E,P,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(M,y,P,E),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,y,P){const E=P.wireframe===!0;let R=i[M.id];R===void 0&&(R={},i[M.id]=R);let D=R[y.id];D===void 0&&(D={},R[y.id]=D);let F=D[E];return F===void 0&&(F=p(c()),D[E]=F),F}function p(M){const y=[],P=[],E=[];for(let R=0;R<e;R++)y[R]=0,P[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:P,attributeDivisors:E,object:M,attributes:{},index:null}}function f(M,y,P,E){const R=r.attributes,D=y.attributes;let F=0;const V=P.getAttributes();for(const k in V)if(V[k].location>=0){const Z=R[k];let ht=D[k];if(ht===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),Z===void 0||Z.attribute!==ht||ht&&Z.data!==ht.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function v(M,y,P,E){const R={},D=y.attributes;let F=0;const V=P.getAttributes();for(const k in V)if(V[k].location>=0){let Z=D[k];Z===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const ht={};ht.attribute=Z,Z&&Z.data&&(ht.data=Z.data),R[k]=ht,F++}r.attributes=R,r.attributesNum=F,r.index=E}function g(){const M=r.newAttributes;for(let y=0,P=M.length;y<P;y++)M[y]=0}function m(M){u(M,0)}function u(M,y){const P=r.newAttributes,E=r.enabledAttributes,R=r.attributeDivisors;P[M]=1,E[M]===0&&(n.enableVertexAttribArray(M),E[M]=1),R[M]!==y&&(n.vertexAttribDivisor(M,y),R[M]=y)}function b(){const M=r.newAttributes,y=r.enabledAttributes;for(let P=0,E=y.length;P<E;P++)y[P]!==M[P]&&(n.disableVertexAttribArray(P),y[P]=0)}function S(M,y,P,E,R,D,F){F===!0?n.vertexAttribIPointer(M,y,P,R,D):n.vertexAttribPointer(M,y,P,E,R,D)}function x(M,y,P,E){g();const R=E.attributes,D=P.getAttributes(),F=y.defaultAttributeValues;for(const V in D){const k=D[V];if(k.location>=0){let Y=R[V];if(Y===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){const Z=Y.normalized,ht=Y.itemSize,_t=t.get(Y);if(_t===void 0)continue;const At=_t.buffer,Xt=_t.type,et=_t.bytesPerElement,z=Xt===n.INT||Xt===n.UNSIGNED_INT||Y.gpuType===cc;if(Y.isInterleavedBufferAttribute){const J=Y.data,mt=J.stride,Rt=Y.offset;if(J.isInstancedInterleavedBuffer){for(let yt=0;yt<k.locationSize;yt++)u(k.location+yt,J.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let yt=0;yt<k.locationSize;yt++)S(k.location+yt,ht/k.locationSize,Xt,Z,mt*et,(Rt+ht/k.locationSize*yt)*et,z)}else{if(Y.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)u(k.location+J,Y.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,At);for(let J=0;J<k.locationSize;J++)S(k.location+J,ht/k.locationSize,Xt,Z,ht*et,ht/k.locationSize*J*et,z)}}else if(F!==void 0){const Z=F[V];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(k.location,Z);break;case 3:n.vertexAttrib3fv(k.location,Z);break;case 4:n.vertexAttrib4fv(k.location,Z);break;default:n.vertexAttrib1fv(k.location,Z)}}}}b()}function A(){w();for(const M in i){const y=i[M];for(const P in y){const E=y[P];for(const R in E)h(E[R].object),delete E[R];delete y[P]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const y=i[M.id];for(const P in y){const E=y[P];for(const R in E)h(E[R].object),delete E[R];delete y[P]}delete i[M.id]}function C(M){for(const y in i){const P=i[y];if(P[M.id]===void 0)continue;const E=P[M.id];for(const R in E)h(E[R].object),delete E[R];delete P[M.id]}}function w(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function t2(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let v=0;v<d;v++)f+=h[v];e.update(f,i,1)}function c(l,h,d,p){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)a(l[v],h[v],p[v]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*p[g];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function e2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Cn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const w=C===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==pi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ci&&!w)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function n2(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new qi,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):l();else{const b=r?0:i,S=b*4;let x=u.clippingState||null;c.value=x,x=h(v,p,S,f);for(let A=0;A!==S;++A)x[A]=e[A];u.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,f,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=c.value,v!==!0||m===null){const u=f+g*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,x=f;S!==g;++S,x+=4)a.copy(d[S]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function i2(n){let t=new WeakMap;function e(a,o){return o===ol?a.mapping=Hs:o===ll&&(a.mapping=Vs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ol||o===ll)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Gp(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ls=4,Ah=[.125,.215,.35,.446,.526,.582],ji=20,Uo=new pm,Rh=new ie;let No=null,Fo=0,ko=0,Oo=!1;const $i=(1+Math.sqrt(5))/2,ws=1/$i,Ch=[new B(-$i,ws,0),new B($i,ws,0),new B(-ws,0,$i),new B(ws,0,$i),new B(0,$i,-ws),new B(0,$i,ws),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],s2=new B;class Ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=s2}=r;No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(No,Fo,ko),this._renderer.xr.enabled=Oo,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Lr,format:Cn,colorSpace:Ws,depthBuffer:!1},s=Lh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(r)),this._blurMaterial=a2(r,t,e)}return s}_compileMaterial(t){const e=new je(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,i,s,r){const c=new Ke(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Rh),d.toneMapping=Ui,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new $a({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new je(new ts,g);let u=!1;const b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,u=!0):(g.color.copy(Rh),u=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));const A=this._cubeSize;ca(s,x*A,S>2?A:0,A,A),d.setRenderTarget(s),u&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ca(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Uo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ch[(s-r-1)%Ch.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new je(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const u=[];let b=0;for(let C=0;C<ji;++C){const w=C/g,_=Math.exp(-w*w/2);u.push(_),C===0?b+=_:C<m&&(b+=2*_)}for(let C=0;C<u.length;C++)u[C]=u[C]/b;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:S}=this;p.dTheta.value=v,p.mipInt.value=S-i;const x=this._sizeLods[s],A=3*x*(s>S-Ls?s-S+Ls:0),T=4*(this._cubeSize-x);ca(e,A,T,3*x,2*x),c.setRenderTarget(e),c.render(d,Uo)}}function r2(n){const t=[],e=[],i=[];let s=n;const r=n-Ls+1+Ah.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Ls?c=Ah[a-n+Ls-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,v=6,g=3,m=2,u=1,b=new Float32Array(g*v*f),S=new Float32Array(m*v*f),x=new Float32Array(u*v*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,w=T>2?0:-1,_=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];b.set(_,g*v*T),S.set(p,m*v*T);const M=[T,T,T,T,T,T];x.set(M,u*v*T)}const A=new Ce;A.setAttribute("position",new hn(b,g)),A.setAttribute("uv",new hn(S,m)),A.setAttribute("faceIndex",new hn(x,u)),t.push(A),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lh(n,t,e){const i=new ei(n,t,e);return i.texture.mapping=Xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function a2(n,t,e){const i=new Float32Array(ji),s=new B(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ih(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Dh(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function o2(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===ol||c===ll,h=c===Hs||c===Vs;if(l||h){let d=t.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ph(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ph(n)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function l2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function c2(n,t,e,i){const s={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const f in p)t.update(p[f],n.ARRAY_BUFFER)}function l(d){const p=[],f=d.index,v=d.attributes.position;let g=0;if(f!==null){const b=f.array;g=f.version;for(let S=0,x=b.length;S<x;S+=3){const A=b[S+0],T=b[S+1],C=b[S+2];p.push(A,T,T,C,C,A)}}else if(v!==void 0){const b=v.array;g=v.version;for(let S=0,x=b.length/3-1;S<x;S+=3){const A=S+0,T=S+1,C=S+2;p.push(A,T,T,C,C,A)}}else return;const m=new(ad(p)?ud:dd)(p,1);m.version=g;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){const p=r.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function h2(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){n.drawElements(i,f,r,p*a),e.update(f,i,1)}function l(p,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,p*a,v),e.update(f,i,v))}function h(p,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,v);let m=0;for(let u=0;u<v;u++)m+=f[u];e.update(m,i,1)}function d(p,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/a,f[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,g,0,v);let u=0;for(let b=0;b<v;b++)u+=f[b]*g[b];e.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function d2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function u2(n,t,e){const i=new WeakMap,s=new we;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let M=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;p!==void 0&&p.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;v===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*T*4*d),w=new od(C,A,T,d);w.type=ci,w.needsUpdate=!0;const _=x*4;for(let y=0;y<d;y++){const P=u[y],E=b[y],R=S[y],D=A*T*4*y;for(let F=0;F<P.count;F++){const V=F*_;v===!0&&(s.fromBufferAttribute(P,F),C[D+V+0]=s.x,C[D+V+1]=s.y,C[D+V+2]=s.z,C[D+V+3]=0),g===!0&&(s.fromBufferAttribute(E,F),C[D+V+4]=s.x,C[D+V+5]=s.y,C[D+V+6]=s.z,C[D+V+7]=0),m===!0&&(s.fromBufferAttribute(R,F),C[D+V+8]=s.x,C[D+V+9]=s.y,C[D+V+10]=s.z,C[D+V+11]=R.itemSize===4?s.w:1)}}p={count:d,texture:w,size:new Lt(A,T)},i.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const g=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function f2(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Ad=new Ge,Uh=new Md(1,1),Rd=new od,Cd=new wp,Pd=new md,Nh=[],Fh=[],kh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function $s(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ka(n,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function p2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function m2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function g2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function v2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function _2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Bh.set(i),n.uniformMatrix2fv(this.addr,!1,Bh),Be(e,i)}}function x2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Oh.set(i),n.uniformMatrix3fv(this.addr,!1,Oh),Be(e,i)}}function M2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;kh.set(i),n.uniformMatrix4fv(this.addr,!1,kh),Be(e,i)}}function b2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function y2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function S2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function w2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function T2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function A2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function R2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function C2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Uh.compareFunction=rd,r=Uh):r=Ad,e.setTexture2D(t||r,s)}function P2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cd,s)}function L2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Pd,s)}function I2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rd,s)}function D2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return v2;case 35674:return _2;case 35675:return x2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return y2;case 35668:case 35672:return S2;case 35669:case 35673:return w2;case 5125:return T2;case 36294:return E2;case 36295:return A2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return I2}}function U2(n,t){n.uniform1fv(this.addr,t)}function N2(n,t){const e=$s(t,this.size,2);n.uniform2fv(this.addr,e)}function F2(n,t){const e=$s(t,this.size,3);n.uniform3fv(this.addr,e)}function k2(n,t){const e=$s(t,this.size,4);n.uniform4fv(this.addr,e)}function O2(n,t){const e=$s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B2(n,t){const e=$s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function z2(n,t){const e=$s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function G2(n,t){n.uniform1iv(this.addr,t)}function H2(n,t){n.uniform2iv(this.addr,t)}function V2(n,t){n.uniform3iv(this.addr,t)}function W2(n,t){n.uniform4iv(this.addr,t)}function X2(n,t){n.uniform1uiv(this.addr,t)}function q2(n,t){n.uniform2uiv(this.addr,t)}function $2(n,t){n.uniform3uiv(this.addr,t)}function Y2(n,t){n.uniform4uiv(this.addr,t)}function K2(n,t,e){const i=this.cache,s=t.length,r=Ka(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ad,r[a])}function j2(n,t,e){const i=this.cache,s=t.length,r=Ka(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cd,r[a])}function Z2(n,t,e){const i=this.cache,s=t.length,r=Ka(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Pd,r[a])}function J2(n,t,e){const i=this.cache,s=t.length,r=Ka(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rd,r[a])}function Q2(n){switch(n){case 5126:return U2;case 35664:return N2;case 35665:return F2;case 35666:return k2;case 35674:return O2;case 35675:return B2;case 35676:return z2;case 5124:case 35670:return G2;case 35667:case 35671:return H2;case 35668:case 35672:return V2;case 35669:case 35673:return W2;case 5125:return X2;case 36294:return q2;case 36295:return $2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return J2}}class tv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D2(e.type)}}class ev{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q2(e.type)}}class nv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function zh(n,t){n.seq.push(t),n.map[t.id]=t}function iv(n,t,e){const i=n.name,s=i.length;for(Bo.lastIndex=0;;){const r=Bo.exec(i),a=Bo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zh(e,l===void 0?new tv(o,n,t):new ev(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new nv(o),zh(e,d)),e=d}}}class ba{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);iv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Gh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const sv=37297;let rv=0;function av(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Hh=new ee;function ov(n){de._getMatrix(Hh,de.workingColorSpace,n);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case La:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+av(n.getShaderSource(t),o)}else return r}function lv(n,t){const e=ov(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cv(n,t){let e;switch(t){case kf:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case zf:e="ACESFilmic";break;case Hf:e="AgX";break;case Vf:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ha=new B;function hv(){de.getLuminanceCoefficients(ha);const n=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function uv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function hr(n){return n!==""}function Wh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(n){return n.replace(pv,gv)}const mv=new Map;function gv(n,t){let e=ne[t];if(e===void 0){const i=mv.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zl(e)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(vv,_v)}function _v(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Mv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function yv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Y0:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function Sv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function wv(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=xv(e),l=Mv(e),h=bv(e),d=yv(e),p=Sv(e),f=dv(e),v=uv(r),g=s.createProgram();let m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(hr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(hr).join(`
`),u.length>0&&(u+=`
`)):(m=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),u=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ui?cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=zl(a),a=Wh(a,e),a=Xh(a,e),o=zl(o),o=Wh(o,e),o=Xh(o,e),a=qh(a),o=qh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=b+m+a,x=b+u+o,A=Gh(s,s.VERTEX_SHADER,S),T=Gh(s,s.FRAGMENT_SHADER,x);s.attachShader(g,A),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(y){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",E=s.getShaderInfoLog(A)||"",R=s.getShaderInfoLog(T)||"",D=P.trim(),F=E.trim(),V=R.trim();let k=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,T);else{const Z=Vh(s,A,"vertex"),ht=Vh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+D+`
`+Z+`
`+ht)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||V==="")&&(Y=!1);Y&&(y.diagnostics={runnable:k,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:u}})}s.deleteShader(A),s.deleteShader(T),w=new ba(s,g),_=fv(s,g)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,sv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=T,this}let Tv=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Av(t),e.set(t,i)),i}}class Av{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}}function Rv(n,t,e,i,s,r,a){const o=new cd,c=new Ev,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,y,P,E){const R=P.fog,D=E.geometry,F=_.isMeshStandardMaterial?P.environment:null,V=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),k=V&&V.mapping===Xa?V.image.height:null,Y=v[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ht=Z!==void 0?Z.length:0;let _t=0;D.morphAttributes.position!==void 0&&(_t=1),D.morphAttributes.normal!==void 0&&(_t=2),D.morphAttributes.color!==void 0&&(_t=3);let At,Xt,et,z;if(Y){const ue=jn[Y];At=ue.vertexShader,Xt=ue.fragmentShader}else At=_.vertexShader,Xt=_.fragmentShader,c.update(_),et=c.getVertexShaderID(_),z=c.getFragmentShaderID(_);const J=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Rt=E.isInstancedMesh===!0,yt=E.isBatchedMesh===!0,Gt=!!_.map,ve=!!_.matcap,O=!!V,le=!!_.aoMap,Jt=!!_.lightMap,Yt=!!_.bumpMap,rt=!!_.normalMap,Et=!!_.displacementMap,lt=!!_.emissiveMap,Dt=!!_.metalnessMap,te=!!_.roughnessMap,kt=_.anisotropy>0,U=_.clearcoat>0,L=_.dispersion>0,$=_.iridescence>0,nt=_.sheen>0,it=_.transmission>0,K=kt&&!!_.anisotropyMap,Tt=U&&!!_.clearcoatMap,ft=U&&!!_.clearcoatNormalMap,Nt=U&&!!_.clearcoatRoughnessMap,zt=$&&!!_.iridescenceMap,dt=$&&!!_.iridescenceThicknessMap,St=nt&&!!_.sheenColorMap,qt=nt&&!!_.sheenRoughnessMap,Ot=!!_.specularMap,vt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,G=it&&!!_.transmissionMap,ut=it&&!!_.thicknessMap,Mt=!!_.gradientMap,Ct=!!_.alphaMap,pt=_.alphaTest>0,ot=!!_.alphaHash,Bt=!!_.extensions;let Qt=Ui;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const Me={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:Xt,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:yt,batchingColor:yt&&E._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&E.instanceColor!==null,instancingMorph:Rt&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ws,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:ve,envMap:O,envMapMode:O&&V.mapping,envMapCubeUVHeight:k,aoMap:le,lightMap:Jt,bumpMap:Yt,normalMap:rt,displacementMap:p&&Et,emissiveMap:lt,normalMapObjectSpace:rt&&_.normalMapType===$f,normalMapTangentSpace:rt&&_.normalMapType===sd,metalnessMap:Dt,roughnessMap:te,anisotropy:kt,anisotropyMap:K,clearcoat:U,clearcoatMap:Tt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Nt,dispersion:L,iridescence:$,iridescenceMap:zt,iridescenceThicknessMap:dt,sheen:nt,sheenColorMap:St,sheenRoughnessMap:qt,specularMap:Ot,specularColorMap:vt,specularIntensityMap:Ht,transmission:it,transmissionMap:G,thicknessMap:ut,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:pt,alphaHash:ot,combine:_.combine,mapUv:Gt&&g(_.map.channel),aoMapUv:le&&g(_.aoMap.channel),lightMapUv:Jt&&g(_.lightMap.channel),bumpMapUv:Yt&&g(_.bumpMap.channel),normalMapUv:rt&&g(_.normalMap.channel),displacementMapUv:Et&&g(_.displacementMap.channel),emissiveMapUv:lt&&g(_.emissiveMap.channel),metalnessMapUv:Dt&&g(_.metalnessMap.channel),roughnessMapUv:te&&g(_.roughnessMap.channel),anisotropyMapUv:K&&g(_.anisotropyMap.channel),clearcoatMapUv:Tt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:qt&&g(_.sheenRoughnessMap.channel),specularMapUv:Ot&&g(_.specularMap.channel),specularColorMapUv:vt&&g(_.specularColorMap.channel),specularIntensityMapUv:Ht&&g(_.specularIntensityMap.channel),transmissionMapUv:G&&g(_.transmissionMap.channel),thicknessMapUv:ut&&g(_.thicknessMap.channel),alphaMapUv:Ct&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(rt||kt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(Gt||Ct),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:E.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:_t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function u(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const y in _.defines)M.push(y),M.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(b(M,_),S(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function S(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const M=v[_.type];let y;if(M){const P=jn[M];y=kp.clone(P.uniforms)}else y=_.uniforms;return y}function A(_,M){let y;for(let P=0,E=h.length;P<E;P++){const R=h[P];if(R.cacheKey===M){y=R,++y.usedTimes;break}}return y===void 0&&(y=new wv(n,M,_,r),h.push(y)),y}function T(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:w}}function Cv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Pv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Yh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,p,f,v,g,m){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=g,u.group=m),t++,u}function o(d,p,f,v,g,m){const u=a(d,p,f,v,g,m);f.transmission>0?i.push(u):f.transparent===!0?s.push(u):e.push(u)}function c(d,p,f,v,g,m){const u=a(d,p,f,v,g,m);f.transmission>0?i.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,p){e.length>1&&e.sort(d||Pv),i.length>1&&i.sort(p||Yh),s.length>1&&s.sort(p||Yh)}function h(){for(let d=t,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Lv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Kh,n.set(i,[a])):s>=r.length?(a=new Kh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Dv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Uv=0;function Nv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fv(n){const t=new Iv,e=Dv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const s=new B,r=new Ee,a=new Ee;function o(l){let h=0,d=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,v=0,g=0,m=0,u=0,b=0,S=0,x=0,A=0,T=0,C=0;l.sort(Nv);for(let _=0,M=l.length;_<M;_++){const y=l[_],P=y.color,E=y.intensity,R=y.distance,D=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=P.r*E,d+=P.g*E,p+=P.b*E;else if(y.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(y.sh.coefficients[F],E);C++}else if(y.isDirectionalLight){const F=t.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const V=y.shadow,k=e.get(y);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=y.shadow.matrix,b++}i.directional[f]=F,f++}else if(y.isSpotLight){const F=t.get(y);F.position.setFromMatrixPosition(y.matrixWorld),F.color.copy(P).multiplyScalar(E),F.distance=R,F.coneCos=Math.cos(y.angle),F.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),F.decay=y.decay,i.spot[g]=F;const V=y.shadow;if(y.map&&(i.spotLightMap[A]=y.map,A++,V.updateMatrices(y),y.castShadow&&T++),i.spotLightMatrix[g]=V.matrix,y.castShadow){const k=e.get(y);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=D,x++}g++}else if(y.isRectAreaLight){const F=t.get(y);F.color.copy(P).multiplyScalar(E),F.halfWidth.set(y.width*.5,0,0),F.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=F,m++}else if(y.isPointLight){const F=t.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),F.distance=y.distance,F.decay=y.decay,y.castShadow){const V=y.shadow,k=e.get(y);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,i.pointShadow[v]=k,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=y.shadow.matrix,S++}i.point[v]=F,v++}else if(y.isHemisphereLight){const F=t.get(y);F.skyColor.copy(y.color).multiplyScalar(E),F.groundColor.copy(y.groundColor).multiplyScalar(E),i.hemi[u]=F,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;const w=i.hash;(w.directionalLength!==f||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==u||w.numDirectionalShadows!==b||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==A||w.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,w.directionalLength=f,w.pointLength=v,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=u,w.numDirectionalShadows=b,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=A,w.numLightProbes=C,i.version=Uv++)}function c(l,h){let d=0,p=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let u=0,b=l.length;u<b;u++){const S=l[u];if(S.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(S.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function jh(n){const t=new Fv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function kv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new jh(n),t.set(s,[o])):r>=a.length?(o=new jh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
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
}`;function zv(n,t,e){let i=new vd;const s=new Lt,r=new Lt,a=new we,o=new hm({depthPacking:qf}),c=new dm,l={},h=e.maxTextureSize,d={[Fi]:cn,[cn]:Fi,[ln]:ln},p=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ce;v.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new je(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$0;let u=this.type;this.render=function(T,C,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const _=n.getRenderTarget(),M=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const E=u!==li&&this.type===li,R=u===li&&this.type!==li;for(let D=0,F=T.length;D<F;D++){const V=T[D],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||E===!0||R===!0){const ht=this.type!==li?{minFilter:xn,magFilter:xn}:{};k.map!==null&&k.map.dispose(),k.map=new ei(s.x,s.y,ht),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const Z=k.getViewportCount();for(let ht=0;ht<Z;ht++){const _t=k.getViewport(ht);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),P.viewport(a),k.updateMatrices(V,ht),i=k.getFrustum(),x(C,w,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===li&&b(k,w),k.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(_,M,y)};function b(T,C){const w=t.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ei(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,w,p,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,w,f,g,null)}function S(T,C,w,_){let M=null;const y=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(y!==void 0)M=y;else if(M=w.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const P=M.uuid,E=C.uuid;let R=l[P];R===void 0&&(R={},l[P]=R);let D=R[E];D===void 0&&(D=M.clone(),R[E]=D,C.addEventListener("dispose",A)),M=D}if(M.visible=C.visible,M.wireframe=C.wireframe,_===li?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=n.properties.get(M);P.light=w}return M}function x(T,C,w,_,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===li)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const E=t.update(T),R=T.material;if(Array.isArray(R)){const D=E.groups;for(let F=0,V=D.length;F<V;F++){const k=D[F],Y=R[k.materialIndex];if(Y&&Y.visible){const Z=S(T,Y,_,M);T.onBeforeShadow(n,T,C,w,E,Z,k),n.renderBufferDirect(w,null,E,Z,T,k),T.onAfterShadow(n,T,C,w,E,Z,k)}}}else if(R.visible){const D=S(T,R,_,M);T.onBeforeShadow(n,T,C,w,E,D,null),n.renderBufferDirect(w,null,E,D,T,null),T.onAfterShadow(n,T,C,w,E,D,null)}}const P=T.children;for(let E=0,R=P.length;E<R;E++)x(P[E],C,w,_,M)}function A(T){T.target.removeEventListener("dispose",A);for(const w in l){const _=l[w],M=T.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const Gv={[tl]:el,[nl]:rl,[il]:al,[Gs]:sl,[el]:tl,[rl]:nl,[al]:il,[sl]:Gs};function Hv(n,t){function e(){let G=!1;const ut=new we;let Mt=null;const Ct=new we(0,0,0,0);return{setMask:function(pt){Mt!==pt&&!G&&(n.colorMask(pt,pt,pt,pt),Mt=pt)},setLocked:function(pt){G=pt},setClear:function(pt,ot,Bt,Qt,Me){Me===!0&&(pt*=Qt,ot*=Qt,Bt*=Qt),ut.set(pt,ot,Bt,Qt),Ct.equals(ut)===!1&&(n.clearColor(pt,ot,Bt,Qt),Ct.copy(ut))},reset:function(){G=!1,Mt=null,Ct.set(-1,0,0,0)}}}function i(){let G=!1,ut=!1,Mt=null,Ct=null,pt=null;return{setReversed:function(ot){if(ut!==ot){const Bt=t.get("EXT_clip_control");ot?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ut=ot;const Qt=pt;pt=null,this.setClear(Qt)}},getReversed:function(){return ut},setTest:function(ot){ot?J(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(ot){Mt!==ot&&!G&&(n.depthMask(ot),Mt=ot)},setFunc:function(ot){if(ut&&(ot=Gv[ot]),Ct!==ot){switch(ot){case tl:n.depthFunc(n.NEVER);break;case el:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=ot}},setLocked:function(ot){G=ot},setClear:function(ot){pt!==ot&&(ut&&(ot=1-ot),n.clearDepth(ot),pt=ot)},reset:function(){G=!1,Mt=null,Ct=null,pt=null,ut=!1}}}function s(){let G=!1,ut=null,Mt=null,Ct=null,pt=null,ot=null,Bt=null,Qt=null,Me=null;return{setTest:function(ue){G||(ue?J(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(ue){ut!==ue&&!G&&(n.stencilMask(ue),ut=ue)},setFunc:function(ue,ni,Kn){(Mt!==ue||Ct!==ni||pt!==Kn)&&(n.stencilFunc(ue,ni,Kn),Mt=ue,Ct=ni,pt=Kn)},setOp:function(ue,ni,Kn){(ot!==ue||Bt!==ni||Qt!==Kn)&&(n.stencilOp(ue,ni,Kn),ot=ue,Bt=ni,Qt=Kn)},setLocked:function(ue){G=ue},setClear:function(ue){Me!==ue&&(n.clearStencil(ue),Me=ue)},reset:function(){G=!1,ut=null,Mt=null,Ct=null,pt=null,ot=null,Bt=null,Qt=null,Me=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},p=new WeakMap,f=[],v=null,g=!1,m=null,u=null,b=null,S=null,x=null,A=null,T=null,C=new ie(0,0,0),w=0,_=!1,M=null,y=null,P=null,E=null,R=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,V=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=V>=2);let Y=null,Z={};const ht=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),At=new we().fromArray(ht),Xt=new we().fromArray(_t);function et(G,ut,Mt,Ct){const pt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(G,ot),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Mt;Bt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ut+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ot}const z={};z[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(Gs),Yt(!1),rt(Jc),J(n.CULL_FACE),le(Di);function J(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function mt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Rt(G,ut){return d[G]!==ut?(n.bindFramebuffer(G,ut),d[G]=ut,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ut),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function yt(G,ut){let Mt=f,Ct=!1;if(G){Mt=p.get(ut),Mt===void 0&&(Mt=[],p.set(ut,Mt));const pt=G.textures;if(Mt.length!==pt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Bt=pt.length;ot<Bt;ot++)Mt[ot]=n.COLOR_ATTACHMENT0+ot;Mt.length=pt.length,Ct=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(Mt)}function Gt(G){return v!==G?(n.useProgram(G),v=G,!0):!1}const ve={[Ki]:n.FUNC_ADD,[_f]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};ve[Mf]=n.MIN,ve[bf]=n.MAX;const O={[yf]:n.ZERO,[Sf]:n.ONE,[wf]:n.SRC_COLOR,[Jo]:n.SRC_ALPHA,[Pf]:n.SRC_ALPHA_SATURATE,[Rf]:n.DST_COLOR,[Ef]:n.DST_ALPHA,[Tf]:n.ONE_MINUS_SRC_COLOR,[Qo]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[Af]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Df]:n.CONSTANT_ALPHA,[Uf]:n.ONE_MINUS_CONSTANT_ALPHA};function le(G,ut,Mt,Ct,pt,ot,Bt,Qt,Me,ue){if(G===Di){g===!0&&(mt(n.BLEND),g=!1);return}if(g===!1&&(J(n.BLEND),g=!0),G!==vf){if(G!==m||ue!==_){if((u!==Ki||x!==Ki)&&(n.blendEquation(n.FUNC_ADD),u=Ki,x=Ki),ue)switch(G){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pa:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,S=null,A=null,T=null,C.set(0,0,0),w=0,m=G,_=ue}return}pt=pt||ut,ot=ot||Mt,Bt=Bt||Ct,(ut!==u||pt!==x)&&(n.blendEquationSeparate(ve[ut],ve[pt]),u=ut,x=pt),(Mt!==b||Ct!==S||ot!==A||Bt!==T)&&(n.blendFuncSeparate(O[Mt],O[Ct],O[ot],O[Bt]),b=Mt,S=Ct,A=ot,T=Bt),(Qt.equals(C)===!1||Me!==w)&&(n.blendColor(Qt.r,Qt.g,Qt.b,Me),C.copy(Qt),w=Me),m=G,_=!1}function Jt(G,ut){G.side===ln?mt(n.CULL_FACE):J(n.CULL_FACE);let Mt=G.side===cn;ut&&(Mt=!Mt),Yt(Mt),G.blending===Is&&G.transparent===!1?le(Di):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const Ct=G.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),lt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function rt(G){G!==pf?(J(n.CULL_FACE),G!==y&&(G===Jc?n.cullFace(n.BACK):G===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),y=G}function Et(G){G!==P&&(F&&n.lineWidth(G),P=G)}function lt(G,ut,Mt){G?(J(n.POLYGON_OFFSET_FILL),(E!==ut||R!==Mt)&&(n.polygonOffset(ut,Mt),E=ut,R=Mt)):mt(n.POLYGON_OFFSET_FILL)}function Dt(G){G?J(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function te(G){G===void 0&&(G=n.TEXTURE0+D-1),Y!==G&&(n.activeTexture(G),Y=G)}function kt(G,ut,Mt){Mt===void 0&&(Y===null?Mt=n.TEXTURE0+D-1:Mt=Y);let Ct=Z[Mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},Z[Mt]=Ct),(Ct.type!==G||Ct.texture!==ut)&&(Y!==Mt&&(n.activeTexture(Mt),Y=Mt),n.bindTexture(G,ut||z[G]),Ct.type=G,Ct.texture=ut)}function U(){const G=Z[Y];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(G){At.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),At.copy(G))}function qt(G){Xt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Xt.copy(G))}function Ot(G,ut){let Mt=l.get(ut);Mt===void 0&&(Mt=new WeakMap,l.set(ut,Mt));let Ct=Mt.get(G);Ct===void 0&&(Ct=n.getUniformBlockIndex(ut,G.name),Mt.set(G,Ct))}function vt(G,ut){const Ct=l.get(ut).get(G);c.get(ut)!==Ct&&(n.uniformBlockBinding(ut,Ct,G.__bindingPointIndex),c.set(ut,Ct))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,Z={},d={},p=new WeakMap,f=[],v=null,g=!1,m=null,u=null,b=null,S=null,x=null,A=null,T=null,C=new ie(0,0,0),w=0,_=!1,M=null,y=null,P=null,E=null,R=null,At.set(0,0,n.canvas.width,n.canvas.height),Xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:mt,bindFramebuffer:Rt,drawBuffers:yt,useProgram:Gt,setBlending:le,setMaterial:Jt,setFlipSided:Yt,setCullFace:rt,setLineWidth:Et,setPolygonOffset:lt,setScissorTest:Dt,activeTexture:te,bindTexture:kt,unbindTexture:U,compressedTexImage2D:L,compressedTexImage3D:$,texImage2D:zt,texImage3D:dt,updateUBOMapping:Ot,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Tt,scissor:St,viewport:qt,reset:Ht}}function Vv(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,L){return f?new OffscreenCanvas(U,L):wr("canvas")}function g(U,L,$){let nt=1;const it=kt(U);if((it.width>$||it.height>$)&&(nt=$/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const K=Math.floor(nt*it.width),Tt=Math.floor(nt*it.height);d===void 0&&(d=v(K,Tt));const ft=L?v(K,Tt):d;return ft.width=K,ft.height=Tt,ft.getContext("2d").drawImage(U,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Tt+")."),ft}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function m(U){return U.generateMipmaps}function u(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,L,$,nt,it=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let K=L;if(L===n.RED&&($===n.FLOAT&&(K=n.R32F),$===n.HALF_FLOAT&&(K=n.R16F),$===n.UNSIGNED_BYTE&&(K=n.R8)),L===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(K=n.R8UI),$===n.UNSIGNED_SHORT&&(K=n.R16UI),$===n.UNSIGNED_INT&&(K=n.R32UI),$===n.BYTE&&(K=n.R8I),$===n.SHORT&&(K=n.R16I),$===n.INT&&(K=n.R32I)),L===n.RG&&($===n.FLOAT&&(K=n.RG32F),$===n.HALF_FLOAT&&(K=n.RG16F),$===n.UNSIGNED_BYTE&&(K=n.RG8)),L===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(K=n.RG8UI),$===n.UNSIGNED_SHORT&&(K=n.RG16UI),$===n.UNSIGNED_INT&&(K=n.RG32UI),$===n.BYTE&&(K=n.RG8I),$===n.SHORT&&(K=n.RG16I),$===n.INT&&(K=n.RG32I)),L===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(K=n.RGB8UI),$===n.UNSIGNED_SHORT&&(K=n.RGB16UI),$===n.UNSIGNED_INT&&(K=n.RGB32UI),$===n.BYTE&&(K=n.RGB8I),$===n.SHORT&&(K=n.RGB16I),$===n.INT&&(K=n.RGB32I)),L===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),$===n.UNSIGNED_INT&&(K=n.RGBA32UI),$===n.BYTE&&(K=n.RGBA8I),$===n.SHORT&&(K=n.RGBA16I),$===n.INT&&(K=n.RGBA32I)),L===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),L===n.RGBA){const Tt=it?La:de.getTransfer(nt);$===n.FLOAT&&(K=n.RGBA32F),$===n.HALF_FLOAT&&(K=n.RGBA16F),$===n.UNSIGNED_BYTE&&(K=Tt===ge?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(U,L){let $;return U?L===null||L===Ji||L===Mr?$=n.DEPTH24_STENCIL8:L===ci?$=n.DEPTH32F_STENCIL8:L===xr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ji||L===Mr?$=n.DEPTH_COMPONENT24:L===ci?$=n.DEPTH_COMPONENT32F:L===xr&&($=n.DEPTH_COMPONENT16),$}function A(U,L){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==Gn?Math.log2(Math.max(L.width,L.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?L.mipmaps.length:1}function T(U){const L=U.target;L.removeEventListener("dispose",T),w(L),L.isVideoTexture&&h.delete(L)}function C(U){const L=U.target;L.removeEventListener("dispose",C),M(L)}function w(U){const L=i.get(U);if(L.__webglInit===void 0)return;const $=U.source,nt=p.get($);if(nt){const it=nt[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(U),Object.keys(nt).length===0&&p.delete($)}i.remove(U)}function _(U){const L=i.get(U);n.deleteTexture(L.__webglTexture);const $=U.source,nt=p.get($);delete nt[L.__cacheKey],a.memory.textures--}function M(U){const L=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(L.__webglFramebuffer[nt]))for(let it=0;it<L.__webglFramebuffer[nt].length;it++)n.deleteFramebuffer(L.__webglFramebuffer[nt][it]);else n.deleteFramebuffer(L.__webglFramebuffer[nt]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[nt])}else{if(Array.isArray(L.__webglFramebuffer))for(let nt=0;nt<L.__webglFramebuffer.length;nt++)n.deleteFramebuffer(L.__webglFramebuffer[nt]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let nt=0;nt<L.__webglColorRenderbuffer.length;nt++)L.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[nt]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const $=U.textures;for(let nt=0,it=$.length;nt<it;nt++){const K=i.get($[nt]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove($[nt])}i.remove(U)}let y=0;function P(){y=0}function E(){const U=y;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),y+=1,U}function R(U){const L=[];return L.push(U.wrapS),L.push(U.wrapT),L.push(U.wrapR||0),L.push(U.magFilter),L.push(U.minFilter),L.push(U.anisotropy),L.push(U.internalFormat),L.push(U.format),L.push(U.type),L.push(U.generateMipmaps),L.push(U.premultiplyAlpha),L.push(U.flipY),L.push(U.unpackAlignment),L.push(U.colorSpace),L.join()}function D(U,L){const $=i.get(U);if(U.isVideoTexture&&Dt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){const nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z($,U,L);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+L)}function F(U,L){const $=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){z($,U,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+L)}function V(U,L){const $=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){z($,U,L);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+L)}function k(U,L){const $=i.get(U);if(U.version>0&&$.__version!==U.version){J($,U,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+L)}const Y={[ti]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},Z={[xn]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},ht={[Yf]:n.NEVER,[tp]:n.ALWAYS,[Kf]:n.LESS,[rd]:n.LEQUAL,[jf]:n.EQUAL,[Qf]:n.GEQUAL,[Zf]:n.GREATER,[Jf]:n.NOTEQUAL};function _t(U,L){if(L.type===ci&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Gn||L.magFilter===ro||L.magFilter===Or||L.magFilter===Pi||L.minFilter===Gn||L.minFilter===ro||L.minFilter===Or||L.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Y[L.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Y[L.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Y[L.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Z[L.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Z[L.minFilter]),L.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ht[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===xn||L.minFilter!==Or&&L.minFilter!==Pi||L.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function At(U,L){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,L.addEventListener("dispose",T));const nt=L.source;let it=p.get(nt);it===void 0&&(it={},p.set(nt,it));const K=R(L);if(K!==U.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),it[K].usedTimes++;const Tt=it[U.__cacheKey];Tt!==void 0&&(it[U.__cacheKey].usedTimes--,Tt.usedTimes===0&&_(L)),U.__cacheKey=K,U.__webglTexture=it[K].texture}return $}function Xt(U,L,$){return Math.floor(Math.floor(U/$)/L)}function et(U,L,$,nt){const K=U.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,$,nt,L.data);else{K.sort((dt,St)=>dt.start-St.start);let Tt=0;for(let dt=1;dt<K.length;dt++){const St=K[Tt],qt=K[dt],Ot=St.start+St.count,vt=Xt(qt.start,L.width,4),Ht=Xt(St.start,L.width,4);qt.start<=Ot+1&&vt===Ht&&Xt(qt.start+qt.count-1,L.width,4)===vt?St.count=Math.max(St.count,qt.start+qt.count-St.start):(++Tt,K[Tt]=qt)}K.length=Tt+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let dt=0,St=K.length;dt<St;dt++){const qt=K[dt],Ot=Math.floor(qt.start/4),vt=Math.ceil(qt.count/4),Ht=Ot%L.width,G=Math.floor(Ot/L.width),ut=vt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Ht,G,ut,Mt,$,nt,L.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,zt)}}function z(U,L,$){let nt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(nt=n.TEXTURE_3D);const it=At(U,L),K=L.source;e.bindTexture(nt,U.__webglTexture,n.TEXTURE0+$);const Tt=i.get(K);if(K.version!==Tt.__version||it===!0){e.activeTexture(n.TEXTURE0+$);const ft=de.getPrimaries(de.workingColorSpace),Nt=L.colorSpace===Ai?null:de.getPrimaries(L.colorSpace),zt=L.colorSpace===Ai||ft===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let dt=g(L.image,!1,s.maxTextureSize);dt=te(L,dt);const St=r.convert(L.format,L.colorSpace),qt=r.convert(L.type);let Ot=S(L.internalFormat,St,qt,L.colorSpace,L.isVideoTexture);_t(nt,L);let vt;const Ht=L.mipmaps,G=L.isVideoTexture!==!0,ut=Tt.__version===void 0||it===!0,Mt=K.dataReady,Ct=A(L,dt);if(L.isDepthTexture)Ot=x(L.format===yr,L.type),ut&&(G?e.texStorage2D(n.TEXTURE_2D,1,Ot,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Ot,dt.width,dt.height,0,St,qt,null));else if(L.isDataTexture)if(Ht.length>0){G&&ut&&e.texStorage2D(n.TEXTURE_2D,Ct,Ot,Ht[0].width,Ht[0].height);for(let pt=0,ot=Ht.length;pt<ot;pt++)vt=Ht[pt],G?Mt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,vt.width,vt.height,St,qt,vt.data):e.texImage2D(n.TEXTURE_2D,pt,Ot,vt.width,vt.height,0,St,qt,vt.data);L.generateMipmaps=!1}else G?(ut&&e.texStorage2D(n.TEXTURE_2D,Ct,Ot,dt.width,dt.height),Mt&&et(L,dt,St,qt)):e.texImage2D(n.TEXTURE_2D,0,Ot,dt.width,dt.height,0,St,qt,dt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){G&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ot,Ht[0].width,Ht[0].height,dt.depth);for(let pt=0,ot=Ht.length;pt<ot;pt++)if(vt=Ht[pt],L.format!==Cn)if(St!==null)if(G){if(Mt)if(L.layerUpdates.size>0){const Bt=Eh(vt.width,vt.height,L.format,L.type);for(const Qt of L.layerUpdates){const Me=vt.data.subarray(Qt*Bt/vt.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Qt,vt.width,vt.height,1,St,Me)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,vt.width,vt.height,dt.depth,St,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Ot,vt.width,vt.height,dt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,vt.width,vt.height,dt.depth,St,qt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Ot,vt.width,vt.height,dt.depth,0,St,qt,vt.data)}else{G&&ut&&e.texStorage2D(n.TEXTURE_2D,Ct,Ot,Ht[0].width,Ht[0].height);for(let pt=0,ot=Ht.length;pt<ot;pt++)vt=Ht[pt],L.format!==Cn?St!==null?G?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Ot,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Mt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,vt.width,vt.height,St,qt,vt.data):e.texImage2D(n.TEXTURE_2D,pt,Ot,vt.width,vt.height,0,St,qt,vt.data)}else if(L.isDataArrayTexture)if(G){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ot,dt.width,dt.height,dt.depth),Mt)if(L.layerUpdates.size>0){const pt=Eh(dt.width,dt.height,L.format,L.type);for(const ot of L.layerUpdates){const Bt=dt.data.subarray(ot*pt/dt.data.BYTES_PER_ELEMENT,(ot+1)*pt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,St,qt,Bt)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,St,qt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,dt.width,dt.height,dt.depth,0,St,qt,dt.data);else if(L.isData3DTexture)G?(ut&&e.texStorage3D(n.TEXTURE_3D,Ct,Ot,dt.width,dt.height,dt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,St,qt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,dt.width,dt.height,dt.depth,0,St,qt,dt.data);else if(L.isFramebufferTexture){if(ut)if(G)e.texStorage2D(n.TEXTURE_2D,Ct,Ot,dt.width,dt.height);else{let pt=dt.width,ot=dt.height;for(let Bt=0;Bt<Ct;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Ot,pt,ot,0,St,qt,null),pt>>=1,ot>>=1}}else if(Ht.length>0){if(G&&ut){const pt=kt(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Ot,pt.width,pt.height)}for(let pt=0,ot=Ht.length;pt<ot;pt++)vt=Ht[pt],G?Mt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,St,qt,vt):e.texImage2D(n.TEXTURE_2D,pt,Ot,St,qt,vt);L.generateMipmaps=!1}else if(G){if(ut){const pt=kt(dt);e.texStorage2D(n.TEXTURE_2D,Ct,Ot,pt.width,pt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,qt,dt)}else e.texImage2D(n.TEXTURE_2D,0,Ot,St,qt,dt);m(L)&&u(nt),Tt.__version=K.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function J(U,L,$){if(L.image.length!==6)return;const nt=At(U,L),it=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+$);const K=i.get(it);if(it.version!==K.__version||nt===!0){e.activeTexture(n.TEXTURE0+$);const Tt=de.getPrimaries(de.workingColorSpace),ft=L.colorSpace===Ai?null:de.getPrimaries(L.colorSpace),Nt=L.colorSpace===Ai||Tt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const zt=L.isCompressedTexture||L.image[0].isCompressedTexture,dt=L.image[0]&&L.image[0].isDataTexture,St=[];for(let ot=0;ot<6;ot++)!zt&&!dt?St[ot]=g(L.image[ot],!0,s.maxCubemapSize):St[ot]=dt?L.image[ot].image:L.image[ot],St[ot]=te(L,St[ot]);const qt=St[0],Ot=r.convert(L.format,L.colorSpace),vt=r.convert(L.type),Ht=S(L.internalFormat,Ot,vt,L.colorSpace),G=L.isVideoTexture!==!0,ut=K.__version===void 0||nt===!0,Mt=it.dataReady;let Ct=A(L,qt);_t(n.TEXTURE_CUBE_MAP,L);let pt;if(zt){G&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Ht,qt.width,qt.height);for(let ot=0;ot<6;ot++){pt=St[ot].mipmaps;for(let Bt=0;Bt<pt.length;Bt++){const Qt=pt[Bt];L.format!==Cn?Ot!==null?G?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,0,0,Qt.width,Qt.height,Ot,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,Ht,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,0,0,Qt.width,Qt.height,Ot,vt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,Ht,Qt.width,Qt.height,0,Ot,vt,Qt.data)}}}else{if(pt=L.mipmaps,G&&ut){pt.length>0&&Ct++;const ot=kt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Ht,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){G?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,St[ot].width,St[ot].height,Ot,vt,St[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ht,St[ot].width,St[ot].height,0,Ot,vt,St[ot].data);for(let Bt=0;Bt<pt.length;Bt++){const Me=pt[Bt].image[ot].image;G?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,0,0,Me.width,Me.height,Ot,vt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,Ht,Me.width,Me.height,0,Ot,vt,Me.data)}}else{G?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ot,vt,St[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ht,Ot,vt,St[ot]);for(let Bt=0;Bt<pt.length;Bt++){const Qt=pt[Bt];G?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,0,0,Ot,vt,Qt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,Ht,Ot,vt,Qt.image[ot])}}}m(L)&&u(n.TEXTURE_CUBE_MAP),K.__version=it.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function mt(U,L,$,nt,it,K){const Tt=r.convert($.format,$.colorSpace),ft=r.convert($.type),Nt=S($.internalFormat,Tt,ft,$.colorSpace),zt=i.get(L),dt=i.get($);if(dt.__renderTarget=L,!zt.__hasExternalTextures){const St=Math.max(1,L.width>>K),qt=Math.max(1,L.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Nt,St,qt,L.depth,0,Tt,ft,null):e.texImage2D(it,K,Nt,St,qt,0,Tt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),lt(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,it,dt.__webglTexture,0,Et(L)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,it,dt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(U,L,$){if(n.bindRenderbuffer(n.RENDERBUFFER,U),L.depthBuffer){const nt=L.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,K=x(L.stencilBuffer,it),Tt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Et(L);lt(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,K,L.width,L.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,K,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,K,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,U)}else{const nt=L.textures;for(let it=0;it<nt.length;it++){const K=nt[it],Tt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),Nt=S(K.internalFormat,Tt,ft,K.colorSpace),zt=Et(L);$&&lt(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Nt,L.width,L.height):lt(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,Nt,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(U,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(L.depthTexture);nt.__renderTarget=L,(!nt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),D(L.depthTexture,0);const it=nt.__webglTexture,K=Et(L);if(L.depthTexture.format===br)lt(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(L.depthTexture.format===yr)lt(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(U){const L=i.get(U),$=U.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==U.depthTexture){const nt=U.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),nt){const it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=nt}if(U.depthTexture&&!L.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const nt=U.texture.mipmaps;nt&&nt.length>0?yt(L.__webglFramebuffer[0],U):yt(L.__webglFramebuffer,U)}else if($){L.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[nt]),L.__webglDepthbuffer[nt]===void 0)L.__webglDepthbuffer[nt]=n.createRenderbuffer(),Rt(L.__webglDepthbuffer[nt],U,!1);else{const it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else{const nt=U.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),Rt(L.__webglDepthbuffer,U,!1);else{const it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(U,L,$){const nt=i.get(U);L!==void 0&&mt(nt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Gt(U)}function O(U){const L=U.texture,$=i.get(U),nt=i.get(L);U.addEventListener("dispose",C);const it=U.textures,K=U.isWebGLCubeRenderTarget===!0,Tt=it.length>1;if(Tt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=L.version,a.memory.textures++),K){$.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer[ft]=[];for(let Nt=0;Nt<L.mipmaps.length;Nt++)$.__webglFramebuffer[ft][Nt]=n.createFramebuffer()}else $.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer=[];for(let ft=0;ft<L.mipmaps.length;ft++)$.__webglFramebuffer[ft]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ft=0,Nt=it.length;ft<Nt;ft++){const zt=i.get(it[ft]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&lt(U)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){const Nt=it[ft];$.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ft]);const zt=r.convert(Nt.format,Nt.colorSpace),dt=r.convert(Nt.type),St=S(Nt.internalFormat,zt,dt,Nt.colorSpace,U.isXRRenderTarget===!0),qt=Et(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,St,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,$.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt($.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),_t(n.TEXTURE_CUBE_MAP,L);for(let ft=0;ft<6;ft++)if(L.mipmaps&&L.mipmaps.length>0)for(let Nt=0;Nt<L.mipmaps.length;Nt++)mt($.__webglFramebuffer[ft][Nt],U,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt);else mt($.__webglFramebuffer[ft],U,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(L)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,Nt=it.length;ft<Nt;ft++){const zt=it[ft],dt=i.get(zt);let St=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(St=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,dt.__webglTexture),_t(St,zt),mt($.__webglFramebuffer,U,zt,n.COLOR_ATTACHMENT0+ft,St,0),m(zt)&&u(St)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ft=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),_t(ft,L),L.mipmaps&&L.mipmaps.length>0)for(let Nt=0;Nt<L.mipmaps.length;Nt++)mt($.__webglFramebuffer[Nt],U,L,n.COLOR_ATTACHMENT0,ft,Nt);else mt($.__webglFramebuffer,U,L,n.COLOR_ATTACHMENT0,ft,0);m(L)&&u(ft),e.unbindTexture()}U.depthBuffer&&Gt(U)}function le(U){const L=U.textures;for(let $=0,nt=L.length;$<nt;$++){const it=L[$];if(m(it)){const K=b(U),Tt=i.get(it).__webglTexture;e.bindTexture(K,Tt),u(K),e.unbindTexture()}}}const Jt=[],Yt=[];function rt(U){if(U.samples>0){if(lt(U)===!1){const L=U.textures,$=U.width,nt=U.height;let it=n.COLOR_BUFFER_BIT;const K=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(U),ft=L.length>1;if(ft)for(let zt=0;zt<L.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const Nt=U.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let zt=0;zt<L.length;zt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[zt]);const dt=i.get(L[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,$,nt,0,0,$,nt,it,n.NEAREST),c===!0&&(Jt.length=0,Yt.length=0,Jt.push(n.COLOR_ATTACHMENT0+zt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Jt.push(K),Yt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let zt=0;zt<L.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[zt]);const dt=i.get(L[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const L=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Et(U){return Math.min(s.maxSamples,U.samples)}function lt(U){const L=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Dt(U){const L=a.render.frame;h.get(U)!==L&&(h.set(U,L),U.update())}function te(U,L){const $=U.colorSpace,nt=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==Ws&&$!==Ai&&(de.getTransfer($)===ge?(nt!==Cn||it!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),L}function kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=O,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=lt}function Wv(n,t){function e(i,s=Ai){let r;const a=de.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===J0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Q0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===j0)return n.BYTE;if(i===Z0)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===cc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Lr)return n.HALF_FLOAT;if(i===td)return n.ALPHA;if(i===ed)return n.RGB;if(i===Cn)return n.RGBA;if(i===br)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===nd)return n.RED;if(i===uc)return n.RED_INTEGER;if(i===id)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===va||i===_a||i===xa||i===Ma)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===dl||i===ul||i===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pl||i===ml)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vl||i===_l||i===xl||i===Ml||i===bl||i===yl||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Il||i===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Nl||i===Fl||i===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`;class $v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new bd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ze({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yv extends qs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,v=null;const g=typeof XRWebGLBinding<"u",m=new $v,u={},b=e.getContextAttributes();let S=null,x=null;const A=[],T=[],C=new Lt;let w=null;const _=new Ke;_.viewport=new we;const M=new Ke;M.viewport=new we;const y=[_,M],P=new mm;let E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let J=A[z];return J===void 0&&(J=new Ao,A[z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(z){let J=A[z];return J===void 0&&(J=new Ao,A[z]=J),J.getGripSpace()},this.getHand=function(z){let J=A[z];return J===void 0&&(J=new Ao,A[z]=J),J.getHandSpace()};function D(z){const J=T.indexOf(z.inputSource);if(J===-1)return;const mt=A[J];mt!==void 0&&(mt.update(z.inputSource,z.frame,l||a),mt.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let z=0;z<A.length;z++){const J=T[z];J!==null&&(T[z]=null,A[z].disconnect(J))}E=null,R=null,m.reset();for(const z in u)delete u[z];t.setRenderTarget(S),f=null,p=null,d=null,s=null,x=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Rt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=b.stencil?yr:br,Rt=b.stencil?Mr:Ji);const Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Gt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new ei(p.textureWidth,p.textureHeight,{format:Cn,type:pi,depthTexture:new Md(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const mt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ei(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(z){for(let J=0;J<z.removed.length;J++){const mt=z.removed[J],Rt=T.indexOf(mt);Rt>=0&&(T[Rt]=null,A[Rt].disconnect(mt))}for(let J=0;J<z.added.length;J++){const mt=z.added[J];let Rt=T.indexOf(mt);if(Rt===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=T.length){T.push(mt),Rt=Gt;break}else if(T[Gt]===null){T[Gt]=mt,Rt=Gt;break}if(Rt===-1)break}const yt=A[Rt];yt&&yt.connect(mt)}}const k=new B,Y=new B;function Z(z,J,mt){k.setFromMatrixPosition(J.matrixWorld),Y.setFromMatrixPosition(mt.matrixWorld);const Rt=k.distanceTo(Y),yt=J.projectionMatrix.elements,Gt=mt.projectionMatrix.elements,ve=yt[14]/(yt[10]-1),O=yt[14]/(yt[10]+1),le=(yt[9]+1)/yt[5],Jt=(yt[9]-1)/yt[5],Yt=(yt[8]-1)/yt[0],rt=(Gt[8]+1)/Gt[0],Et=ve*Yt,lt=ve*rt,Dt=Rt/(-Yt+rt),te=Dt*-Yt;if(J.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(te),z.translateZ(Dt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),yt[10]===-1)z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const kt=ve+Dt,U=O+Dt,L=Et-te,$=lt+(Rt-te),nt=le*O/U*kt,it=Jt*O/U*kt;z.projectionMatrix.makePerspective(L,$,nt,it,kt,U),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ht(z,J){J===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(J.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let J=z.near,mt=z.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),P.near=M.near=_.near=J,P.far=M.far=_.far=mt,(E!==P.near||R!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,R=P.far),P.layers.mask=z.layers.mask|6,_.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const Rt=z.parent,yt=P.cameras;ht(P,Rt);for(let Gt=0;Gt<yt.length;Gt++)ht(yt[Gt],Rt);yt.length===2?Z(P,_,M):P.projectionMatrix.copy(_.projectionMatrix),_t(z,P,Rt)};function _t(z,J,mt){mt===null?z.matrix.copy(J.matrixWorld):(z.matrix.copy(mt.matrixWorld),z.matrix.invert(),z.matrix.multiply(J.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Sr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(z){c=z,p!==null&&(p.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(z){return u[z]};let At=null;function Xt(z,J){if(h=J.getViewerPose(l||a),v=J,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Rt=!1;mt.length!==P.cameras.length&&(P.cameras.length=0,Rt=!0);for(let O=0;O<mt.length;O++){const le=mt[O];let Jt=null;if(f!==null)Jt=f.getViewport(le);else{const rt=d.getViewSubImage(p,le);Jt=rt.viewport,O===0&&(t.setRenderTargetTextures(x,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(x))}let Yt=y[O];Yt===void 0&&(Yt=new Ke,Yt.layers.enable(O),Yt.viewport=new we,y[O]=Yt),Yt.matrix.fromArray(le.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(le.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),O===0&&(P.matrix.copy(Yt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Rt===!0&&P.cameras.push(Yt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const O=d.getDepthInformation(mt[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(yt&&yt.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let O=0;O<mt.length;O++){const le=mt[O].camera;if(le){let Jt=u[le];Jt||(Jt=new bd,u[le]=Jt);const Yt=d.getCameraImage(le);Jt.sourceTexture=Yt}}}}for(let mt=0;mt<A.length;mt++){const Rt=T[mt],yt=A[mt];Rt!==null&&yt!==void 0&&yt.update(Rt,J,l||a)}At&&At(z,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),v=null}const et=new Ed;et.setAnimationLoop(Xt),this.setAnimationLoop=function(z){At=z},this.dispose=function(){}}}const Wi=new mi,Kv=new Ee;function jv(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,fd(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,S,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,b,S):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===cn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===cn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const b=t.get(u),S=b.envMap,x=b.envMapRotation;S&&(m.envMap.value=S,Wi.copy(x),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(Wi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,b,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===cn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){const b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){const x=S.program;i.uniformBlockBinding(b,x)}function l(b,S){let x=s[b.id];x===void 0&&(v(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));const A=S.program;i.updateUBOMapping(b,A);const T=t.render.frame;r[b.id]!==T&&(p(b),r[b.id]=T)}function h(b){const S=d();b.__bindingPointIndex=S;const x=n.createBuffer(),A=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const S=s[b.id],x=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,C=x.length;T<C;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let _=0,M=w.length;_<M;_++){const y=w[_];if(f(y,T,_,A)===!0){const P=y.__offset,E=Array.isArray(y.value)?y.value:[y.value];let R=0;for(let D=0;D<E.length;D++){const F=E[D],V=g(F);typeof F=="number"||typeof F=="boolean"?(y.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+R,y.__data)):F.isMatrix3?(y.__data[0]=F.elements[0],y.__data[1]=F.elements[1],y.__data[2]=F.elements[2],y.__data[3]=0,y.__data[4]=F.elements[3],y.__data[5]=F.elements[4],y.__data[6]=F.elements[5],y.__data[7]=0,y.__data[8]=F.elements[6],y.__data[9]=F.elements[7],y.__data[10]=F.elements[8],y.__data[11]=0):(F.toArray(y.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,S,x,A){const T=b.value,C=S+"_"+x;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const w=A[C];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return A[C]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function v(b){const S=b.uniforms;let x=0;const A=16;for(let C=0,w=S.length;C<w;C++){const _=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,y=_.length;M<y;M++){const P=_[M],E=Array.isArray(P.value)?P.value:[P.value];for(let R=0,D=E.length;R<D;R++){const F=E[R],V=g(F),k=x%A,Y=k%V.boundary,Z=k+Y;x+=Y,Z!==0&&A-Z<V.storage&&(x+=A-Z),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=V.storage}}}const T=x%A;return T>0&&(x+=A-T),b.__size=x,b.__cache={},this}function g(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){const S=b.target;S.removeEventListener("dispose",m);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}class Jv{constructor(t={}){const{canvas:e=vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,u=null;const b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Ve;let T=0,C=0,w=null,_=-1,M=null;const y=new we,P=new we;let E=null;const R=new ie(0);let D=0,F=e.width,V=e.height,k=1,Y=null,Z=null;const ht=new we(0,0,F,V),_t=new we(0,0,F,V);let At=!1;const Xt=new vd;let et=!1,z=!1;const J=new Ee,mt=new B,Rt=new we,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ve(){return w===null?k:1}let O=i;function le(I,X){return e.getContext(I,X)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",pt,!1),O===null){const X="webgl2";if(O=le(X,I),O===null)throw le(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Jt,Yt,rt,Et,lt,Dt,te,kt,U,L,$,nt,it,K,Tt,ft,Nt,zt,dt,St,qt,Ot,vt,Ht;function G(){Jt=new l2(O),Jt.init(),Ot=new Wv(O,Jt),Yt=new e2(O,Jt,t,Ot),rt=new Hv(O,Jt),Yt.reversedDepthBuffer&&p&&rt.buffers.depth.setReversed(!0),Et=new d2(O),lt=new Cv,Dt=new Vv(O,Jt,rt,lt,Yt,Ot,Et),te=new i2(x),kt=new o2(x),U=new vm(O),vt=new Qg(O,U),L=new c2(O,U,Et,vt),$=new f2(O,L,U,Et),dt=new u2(O,Yt,Dt),ft=new n2(lt),nt=new Rv(x,te,kt,Jt,Yt,vt,ft),it=new jv(x,lt),K=new Lv,Tt=new kv(Jt),zt=new Jg(x,te,kt,rt,$,f,c),Nt=new zv(x,$,Yt),Ht=new Zv(O,Et,Yt,rt),St=new t2(O,Jt,Et),qt=new h2(O,Jt,Et),Et.programs=nt.programs,x.capabilities=Yt,x.extensions=Jt,x.properties=lt,x.renderLists=K,x.shadowMap=Nt,x.state=rt,x.info=Et}G();const ut=new Yv(x,O);this.xr=ut,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=Jt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Jt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(F,V,!1))},this.getSize=function(I){return I.set(F,V)},this.setSize=function(I,X,Q=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,V=X,e.width=Math.floor(I*k),e.height=Math.floor(X*k),Q===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(F*k,V*k).floor()},this.setDrawingBufferSize=function(I,X,Q){F=I,V=X,k=Q,e.width=Math.floor(I*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(y)},this.getViewport=function(I){return I.copy(ht)},this.setViewport=function(I,X,Q,tt){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,X,Q,tt),rt.viewport(y.copy(ht).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,X,Q,tt){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,X,Q,tt),rt.scissor(P.copy(_t).multiplyScalar(k).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(I){rt.setScissorTest(At=I)},this.setOpaqueSort=function(I){Y=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,Q=!0){let tt=0;if(I){let q=!1;if(w!==null){const gt=w.texture.format;q=gt===pc||gt===fc||gt===uc}if(q){const gt=w.texture.type,wt=gt===pi||gt===Ji||gt===xr||gt===Mr||gt===hc||gt===dc,Ft=zt.getClearColor(),Pt=zt.getClearAlpha(),Kt=Ft.r,jt=Ft.g,Vt=Ft.b;wt?(v[0]=Kt,v[1]=jt,v[2]=Vt,v[3]=Pt,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=Kt,g[1]=jt,g[2]=Vt,g[3]=Pt,O.clearBufferiv(O.COLOR,0,g))}else tt|=O.COLOR_BUFFER_BIT}X&&(tt|=O.DEPTH_BUFFER_BIT),Q&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),zt.dispose(),K.dispose(),Tt.dispose(),lt.dispose(),te.dispose(),kt.dispose(),$.dispose(),vt.dispose(),Ht.dispose(),nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Kn),ut.removeEventListener("sessionend",kc),ki.stop()};function Mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=Et.autoReset,X=Nt.enabled,Q=Nt.autoUpdate,tt=Nt.needsUpdate,q=Nt.type;G(),Et.autoReset=I,Nt.enabled=X,Nt.autoUpdate=Q,Nt.needsUpdate=tt,Nt.type=q}function pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ot(I){const X=I.target;X.removeEventListener("dispose",ot),Bt(X)}function Bt(I){Qt(I),lt.remove(I)}function Qt(I){const X=lt.get(I).programs;X!==void 0&&(X.forEach(function(Q){nt.releaseProgram(Q)}),I.isShaderMaterial&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,Q,tt,q,gt){X===null&&(X=yt);const wt=q.isMesh&&q.matrixWorld.determinant()<0,Ft=iu(I,X,Q,tt,q);rt.setMaterial(tt,wt);let Pt=Q.index,Kt=1;if(tt.wireframe===!0){if(Pt=L.getWireframeAttribute(Q),Pt===void 0)return;Kt=2}const jt=Q.drawRange,Vt=Q.attributes.position;let oe=jt.start*Kt,me=(jt.start+jt.count)*Kt;gt!==null&&(oe=Math.max(oe,gt.start*Kt),me=Math.min(me,(gt.start+gt.count)*Kt)),Pt!==null?(oe=Math.max(oe,0),me=Math.min(me,Pt.count)):Vt!=null&&(oe=Math.max(oe,0),me=Math.min(me,Vt.count));const Pe=me-oe;if(Pe<0||Pe===1/0)return;vt.setup(q,tt,Ft,Q,Pt);let ye,_e=St;if(Pt!==null&&(ye=U.get(Pt),_e=qt,_e.setIndex(ye)),q.isMesh)tt.wireframe===!0?(rt.setLineWidth(tt.wireframeLinewidth*ve()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(q.isLine){let Wt=tt.linewidth;Wt===void 0&&(Wt=1),rt.setLineWidth(Wt*ve()),q.isLineSegments?_e.setMode(O.LINES):q.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else q.isPoints?_e.setMode(O.POINTS):q.isSprite&&_e.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))_e.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Wt=q._multiDrawStarts,Ae=q._multiDrawCounts,ce=q._multiDrawCount,un=Pt?U.get(Pt).bytesPerElement:1,rs=lt.get(tt).currentProgram.getUniforms();for(let fn=0;fn<ce;fn++)rs.setValue(O,"_gl_DrawID",fn),_e.render(Wt[fn]/un,Ae[fn])}else if(q.isInstancedMesh)_e.renderInstances(oe,Pe,q.count);else if(Q.isInstancedBufferGeometry){const Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ae=Math.min(Q.instanceCount,Wt);_e.renderInstances(oe,Pe,Ae)}else _e.render(oe,Pe)};function Me(I,X,Q){I.transparent===!0&&I.side===ln&&I.forceSinglePass===!1?(I.side=cn,I.needsUpdate=!0,kr(I,X,Q),I.side=Fi,I.needsUpdate=!0,kr(I,X,Q),I.side=ln):kr(I,X,Q)}this.compile=function(I,X,Q=null){Q===null&&(Q=I),u=Tt.get(Q),u.init(X),S.push(u),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),I!==Q&&I.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();const tt=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const gt=q.material;if(gt)if(Array.isArray(gt))for(let wt=0;wt<gt.length;wt++){const Ft=gt[wt];Me(Ft,Q,q),tt.add(Ft)}else Me(gt,Q,q),tt.add(gt)}),u=S.pop(),tt},this.compileAsync=function(I,X,Q=null){const tt=this.compile(I,X,Q);return new Promise(q=>{function gt(){if(tt.forEach(function(wt){lt.get(wt).currentProgram.isReady()&&tt.delete(wt)}),tt.size===0){q(I);return}setTimeout(gt,10)}Jt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let ue=null;function ni(I){ue&&ue(I)}function Kn(){ki.stop()}function kc(){ki.start()}const ki=new Ed;ki.setAnimationLoop(ni),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(I){ue=I,ut.setAnimationLoop(I),I===null?ki.stop():ki.start()},ut.addEventListener("sessionstart",Kn),ut.addEventListener("sessionend",kc),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(X),X=ut.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,X,w),u=Tt.get(I,S.length),u.init(X),S.push(u),J.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Xt.setFromProjectionMatrix(J,Qn,X.reversedDepth),z=this.localClippingEnabled,et=ft.init(this.clippingPlanes,z),m=K.get(I,b.length),m.init(),b.push(m),ut.enabled===!0&&ut.isPresenting===!0){const gt=x.xr.getDepthSensingMesh();gt!==null&&to(gt,X,-1/0,x.sortObjects)}to(I,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,Z),Gt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Gt&&zt.addToRenderList(m,I),this.info.render.frame++,et===!0&&ft.beginShadows();const Q=u.state.shadowsArray;Nt.render(Q,I,X),et===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,q=m.transmissive;if(u.setupLights(),X.isArrayCamera){const gt=X.cameras;if(q.length>0)for(let wt=0,Ft=gt.length;wt<Ft;wt++){const Pt=gt[wt];Bc(tt,q,I,Pt)}Gt&&zt.render(I);for(let wt=0,Ft=gt.length;wt<Ft;wt++){const Pt=gt[wt];Oc(m,I,Pt,Pt.viewport)}}else q.length>0&&Bc(tt,q,I,X),Gt&&zt.render(I),Oc(m,I,X);w!==null&&C===0&&(Dt.updateMultisampleRenderTarget(w),Dt.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,X),vt.resetDefaultState(),_=-1,M=null,S.pop(),S.length>0?(u=S[S.length-1],et===!0&&ft.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function to(I,X,Q,tt){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Xt.intersectsSprite(I)){tt&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);const wt=$.update(I),Ft=I.material;Ft.visible&&m.push(I,wt,Ft,Q,Rt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Xt.intersectsObject(I))){const wt=$.update(I),Ft=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Rt.copy(wt.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(Ft)){const Pt=wt.groups;for(let Kt=0,jt=Pt.length;Kt<jt;Kt++){const Vt=Pt[Kt],oe=Ft[Vt.materialIndex];oe&&oe.visible&&m.push(I,wt,oe,Q,Rt.z,Vt)}}else Ft.visible&&m.push(I,wt,Ft,Q,Rt.z,null)}}const gt=I.children;for(let wt=0,Ft=gt.length;wt<Ft;wt++)to(gt[wt],X,Q,tt)}function Oc(I,X,Q,tt){const q=I.opaque,gt=I.transmissive,wt=I.transparent;u.setupLightsView(Q),et===!0&&ft.setGlobalState(x.clippingPlanes,Q),tt&&rt.viewport(y.copy(tt)),q.length>0&&Fr(q,X,Q),gt.length>0&&Fr(gt,X,Q),wt.length>0&&Fr(wt,X,Q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Bc(I,X,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[tt.id]===void 0&&(u.state.transmissionRenderTarget[tt.id]=new ei(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Lr:pi,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const gt=u.state.transmissionRenderTarget[tt.id],wt=tt.viewport||y;gt.setSize(wt.z*x.transmissionResolutionScale,wt.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Pt=x.getActiveCubeFace(),Kt=x.getActiveMipmapLevel();x.setRenderTarget(gt),x.getClearColor(R),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&zt.render(Q);const jt=x.toneMapping;x.toneMapping=Ui;const Vt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),u.setupLightsView(tt),et===!0&&ft.setGlobalState(x.clippingPlanes,tt),Fr(I,Q,tt),Dt.updateMultisampleRenderTarget(gt),Dt.updateRenderTargetMipmap(gt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let me=0,Pe=X.length;me<Pe;me++){const ye=X[me],_e=ye.object,Wt=ye.geometry,Ae=ye.material,ce=ye.group;if(Ae.side===ln&&_e.layers.test(tt.layers)){const un=Ae.side;Ae.side=cn,Ae.needsUpdate=!0,zc(_e,Q,tt,Wt,Ae,ce),Ae.side=un,Ae.needsUpdate=!0,oe=!0}}oe===!0&&(Dt.updateMultisampleRenderTarget(gt),Dt.updateRenderTargetMipmap(gt))}x.setRenderTarget(Ft,Pt,Kt),x.setClearColor(R,D),Vt!==void 0&&(tt.viewport=Vt),x.toneMapping=jt}function Fr(I,X,Q){const tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,gt=I.length;q<gt;q++){const wt=I[q],Ft=wt.object,Pt=wt.geometry,Kt=wt.group;let jt=wt.material;jt.allowOverride===!0&&tt!==null&&(jt=tt),Ft.layers.test(Q.layers)&&zc(Ft,X,Q,Pt,jt,Kt)}}function zc(I,X,Q,tt,q,gt){I.onBeforeRender(x,X,Q,tt,q,gt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(x,X,Q,tt,I,gt),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=cn,q.needsUpdate=!0,x.renderBufferDirect(Q,X,tt,q,I,gt),q.side=Fi,q.needsUpdate=!0,x.renderBufferDirect(Q,X,tt,q,I,gt),q.side=ln):x.renderBufferDirect(Q,X,tt,q,I,gt),I.onAfterRender(x,X,Q,tt,q,gt)}function kr(I,X,Q){X.isScene!==!0&&(X=yt);const tt=lt.get(I),q=u.state.lights,gt=u.state.shadowsArray,wt=q.state.version,Ft=nt.getParameters(I,q.state,gt,X,Q),Pt=nt.getProgramCacheKey(Ft);let Kt=tt.programs;tt.environment=I.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(I.isMeshStandardMaterial?kt:te).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Kt===void 0&&(I.addEventListener("dispose",ot),Kt=new Map,tt.programs=Kt);let jt=Kt.get(Pt);if(jt!==void 0){if(tt.currentProgram===jt&&tt.lightsStateVersion===wt)return Hc(I,Ft),jt}else Ft.uniforms=nt.getUniforms(I),I.onBeforeCompile(Ft,x),jt=nt.acquireProgram(Ft,Pt),Kt.set(Pt,jt),tt.uniforms=Ft.uniforms;const Vt=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Vt.clippingPlanes=ft.uniform),Hc(I,Ft),tt.needsLights=ru(I),tt.lightsStateVersion=wt,tt.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.lightProbe.value=q.state.probe,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.directionalShadowMap.value=q.state.directionalShadowMap,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotShadowMap.value=q.state.spotShadowMap,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMap.value=q.state.pointShadowMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=jt,tt.uniformsList=null,jt}function Gc(I){if(I.uniformsList===null){const X=I.currentProgram.getUniforms();I.uniformsList=ba.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Hc(I,X){const Q=lt.get(I);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function iu(I,X,Q,tt,q){X.isScene!==!0&&(X=yt),Dt.resetTextureUnits();const gt=X.fog,wt=tt.isMeshStandardMaterial?X.environment:null,Ft=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ws,Pt=(tt.isMeshStandardMaterial?kt:te).get(tt.envMap||wt),Kt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!Q.morphAttributes.position,oe=!!Q.morphAttributes.normal,me=!!Q.morphAttributes.color;let Pe=Ui;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Pe=x.toneMapping);const ye=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_e=ye!==void 0?ye.length:0,Wt=lt.get(tt),Ae=u.state.lights;if(et===!0&&(z===!0||I!==M)){const Je=I===M&&tt.id===_;ft.setState(tt,I,Je)}let ce=!1;tt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ae.state.version||Wt.outputColorSpace!==Ft||q.isBatchedMesh&&Wt.batching===!1||!q.isBatchedMesh&&Wt.batching===!0||q.isBatchedMesh&&Wt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Wt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Wt.instancing===!1||!q.isInstancedMesh&&Wt.instancing===!0||q.isSkinnedMesh&&Wt.skinning===!1||!q.isSkinnedMesh&&Wt.skinning===!0||q.isInstancedMesh&&Wt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Wt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Wt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Wt.instancingMorph===!1&&q.morphTexture!==null||Wt.envMap!==Pt||tt.fog===!0&&Wt.fog!==gt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ft.numPlanes||Wt.numIntersection!==ft.numIntersection)||Wt.vertexAlphas!==Kt||Wt.vertexTangents!==jt||Wt.morphTargets!==Vt||Wt.morphNormals!==oe||Wt.morphColors!==me||Wt.toneMapping!==Pe||Wt.morphTargetsCount!==_e)&&(ce=!0):(ce=!0,Wt.__version=tt.version);let un=Wt.currentProgram;ce===!0&&(un=kr(tt,X,q));let rs=!1,fn=!1,Ks=!1;const Re=un.getUniforms(),bn=Wt.uniforms;if(rt.useProgram(un.program)&&(rs=!0,fn=!0,Ks=!0),tt.id!==_&&(_=tt.id,fn=!0),rs||M!==I){rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Re.setValue(O,"projectionMatrix",I.projectionMatrix),Re.setValue(O,"viewMatrix",I.matrixWorldInverse);const an=Re.map.cameraPosition;an!==void 0&&an.setValue(O,mt.setFromMatrixPosition(I.matrixWorld)),Yt.logarithmicDepthBuffer&&Re.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Re.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,fn=!0,Ks=!0)}if(q.isSkinnedMesh){Re.setOptional(O,q,"bindMatrix"),Re.setOptional(O,q,"bindMatrixInverse");const Je=q.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Re.setValue(O,"boneTexture",Je.boneTexture,Dt))}q.isBatchedMesh&&(Re.setOptional(O,q,"batchingTexture"),Re.setValue(O,"batchingTexture",q._matricesTexture,Dt),Re.setOptional(O,q,"batchingIdTexture"),Re.setValue(O,"batchingIdTexture",q._indirectTexture,Dt),Re.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(O,"batchingColorTexture",q._colorsTexture,Dt));const yn=Q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&dt.update(q,Q,un),(fn||Wt.receiveShadow!==q.receiveShadow)&&(Wt.receiveShadow=q.receiveShadow,Re.setValue(O,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(bn.envMap.value=Pt,bn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(bn.envMapIntensity.value=X.environmentIntensity),fn&&(Re.setValue(O,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&su(bn,Ks),gt&&tt.fog===!0&&it.refreshFogUniforms(bn,gt),it.refreshMaterialUniforms(bn,tt,k,V,u.state.transmissionRenderTarget[I.id]),ba.upload(O,Gc(Wt),bn,Dt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ba.upload(O,Gc(Wt),bn,Dt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Re.setValue(O,"center",q.center),Re.setValue(O,"modelViewMatrix",q.modelViewMatrix),Re.setValue(O,"normalMatrix",q.normalMatrix),Re.setValue(O,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Je=tt.uniformsGroups;for(let an=0,eo=Je.length;an<eo;an++){const Oi=Je[an];Ht.update(Oi,un),Ht.bind(Oi,un)}}return un}function su(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function ru(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,X,Q){const tt=lt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),lt.get(I.texture).__webglTexture=X,lt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){const Q=lt.get(I);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};const au=O.createFramebuffer();this.setRenderTarget=function(I,X=0,Q=0){w=I,T=X,C=Q;let tt=!0,q=null,gt=!1,wt=!1;if(I){const Pt=lt.get(I);if(Pt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(O.FRAMEBUFFER,null),tt=!1;else if(Pt.__webglFramebuffer===void 0)Dt.setupRenderTarget(I);else if(Pt.__hasExternalTextures)Dt.rebindTextures(I,lt.get(I.texture).__webglTexture,lt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Vt=I.depthTexture;if(Pt.__boundDepthTexture!==Vt){if(Vt!==null&&lt.has(Vt)&&(I.width!==Vt.image.width||I.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(I)}}const Kt=I.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(wt=!0);const jt=lt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[X])?q=jt[X][Q]:q=jt[X],gt=!0):I.samples>0&&Dt.useMultisampledRTT(I)===!1?q=lt.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?q=jt[Q]:q=jt,y.copy(I.viewport),P.copy(I.scissor),E=I.scissorTest}else y.copy(ht).multiplyScalar(k).floor(),P.copy(_t).multiplyScalar(k).floor(),E=At;if(Q!==0&&(q=au),rt.bindFramebuffer(O.FRAMEBUFFER,q)&&tt&&rt.drawBuffers(I,q),rt.viewport(y),rt.scissor(P),rt.setScissorTest(E),gt){const Pt=lt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,Q)}else if(wt){const Pt=X;for(let Kt=0;Kt<I.textures.length;Kt++){const jt=lt.get(I.textures[Kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Kt,jt.__webglTexture,Q,Pt)}}else if(I!==null&&Q!==0){const Pt=lt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,Q)}_=-1},this.readRenderTargetPixels=function(I,X,Q,tt,q,gt,wt,Ft=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){rt.bindFramebuffer(O.FRAMEBUFFER,Pt);try{const Kt=I.textures[Ft],jt=Kt.format,Vt=Kt.type;if(!Yt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-tt&&Q>=0&&Q<=I.height-q&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(X,Q,tt,q,Ot.convert(jt),Ot.convert(Vt),gt))}finally{const Kt=w!==null?lt.get(w).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(I,X,Q,tt,q,gt,wt,Ft=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt)if(X>=0&&X<=I.width-tt&&Q>=0&&Q<=I.height-q){rt.bindFramebuffer(O.FRAMEBUFFER,Pt);const Kt=I.textures[Ft],jt=Kt.format,Vt=Kt.type;if(!Yt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(X,Q,tt,q,Ot.convert(jt),Ot.convert(Vt),0);const me=w!==null?lt.get(w).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,me);const Pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await _p(O,Pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.deleteBuffer(oe),O.deleteSync(Pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,Q=0){const tt=Math.pow(2,-Q),q=Math.floor(I.image.width*tt),gt=Math.floor(I.image.height*tt),wt=X!==null?X.x:0,Ft=X!==null?X.y:0;Dt.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,wt,Ft,q,gt),rt.unbindTexture()};const ou=O.createFramebuffer(),lu=O.createFramebuffer();this.copyTextureToTexture=function(I,X,Q=null,tt=null,q=0,gt=null){gt===null&&(q!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=q,q=0):gt=0);let wt,Ft,Pt,Kt,jt,Vt,oe,me,Pe;const ye=I.isCompressedTexture?I.mipmaps[gt]:I.image;if(Q!==null)wt=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,Kt=Q.min.x,jt=Q.min.y,Vt=Q.isBox3?Q.min.z:0;else{const yn=Math.pow(2,-q);wt=Math.floor(ye.width*yn),Ft=Math.floor(ye.height*yn),I.isDataArrayTexture?Pt=ye.depth:I.isData3DTexture?Pt=Math.floor(ye.depth*yn):Pt=1,Kt=0,jt=0,Vt=0}tt!==null?(oe=tt.x,me=tt.y,Pe=tt.z):(oe=0,me=0,Pe=0);const _e=Ot.convert(X.format),Wt=Ot.convert(X.type);let Ae;X.isData3DTexture?(Dt.setTexture3D(X,0),Ae=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Dt.setTexture2DArray(X,0),Ae=O.TEXTURE_2D_ARRAY):(Dt.setTexture2D(X,0),Ae=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const ce=O.getParameter(O.UNPACK_ROW_LENGTH),un=O.getParameter(O.UNPACK_IMAGE_HEIGHT),rs=O.getParameter(O.UNPACK_SKIP_PIXELS),fn=O.getParameter(O.UNPACK_SKIP_ROWS),Ks=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Kt),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Vt);const Re=I.isDataArrayTexture||I.isData3DTexture,bn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){const yn=lt.get(I),Je=lt.get(X),an=lt.get(yn.__renderTarget),eo=lt.get(Je.__renderTarget);rt.bindFramebuffer(O.READ_FRAMEBUFFER,an.__webglFramebuffer),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,eo.__webglFramebuffer);for(let Oi=0;Oi<Pt;Oi++)Re&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.get(I).__webglTexture,q,Vt+Oi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.get(X).__webglTexture,gt,Pe+Oi)),O.blitFramebuffer(Kt,jt,wt,Ft,oe,me,wt,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||lt.has(I)){const yn=lt.get(I),Je=lt.get(X);rt.bindFramebuffer(O.READ_FRAMEBUFFER,ou),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,lu);for(let an=0;an<Pt;an++)Re?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yn.__webglTexture,q,Vt+an):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yn.__webglTexture,q),bn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.__webglTexture,gt,Pe+an):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Je.__webglTexture,gt),q!==0?O.blitFramebuffer(Kt,jt,wt,Ft,oe,me,wt,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):bn?O.copyTexSubImage3D(Ae,gt,oe,me,Pe+an,Kt,jt,wt,Ft):O.copyTexSubImage2D(Ae,gt,oe,me,Kt,jt,wt,Ft);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bn?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ae,gt,oe,me,Pe,wt,Ft,Pt,_e,Wt,ye.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Ae,gt,oe,me,Pe,wt,Ft,Pt,_e,ye.data):O.texSubImage3D(Ae,gt,oe,me,Pe,wt,Ft,Pt,_e,Wt,ye):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,oe,me,wt,Ft,_e,Wt,ye.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,oe,me,ye.width,ye.height,_e,ye.data):O.texSubImage2D(O.TEXTURE_2D,gt,oe,me,wt,Ft,_e,Wt,ye);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,un),O.pixelStorei(O.UNPACK_SKIP_PIXELS,rs),O.pixelStorei(O.UNPACK_SKIP_ROWS,fn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ks),gt===0&&X.generateMipmaps&&O.generateMipmap(Ae),rt.unbindTexture()},this.initRenderTarget=function(I){lt.get(I).__webglFramebuffer===void 0&&Dt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Dt.setTextureCube(I,0):I.isData3DTexture?Dt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Dt.setTexture2DArray(I,0):Dt.setTexture2D(I,0),rt.unbindTexture()},this.resetState=function(){T=0,C=0,w=null,rt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function Qv(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ce;let l=0;for(let h=0;h<n.length;++h){const d=n[h];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let p=0;p<n.length;++p){const f=n[p].index;for(let v=0;v<f.count;++v)d.push(f.getX(v)+h);h+=n[p].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Zh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){const f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][p]);const v=Zh(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Zh(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new hn(a,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let p=0,f=h.count;p<f;p++)for(let v=0;v<e;v++){const g=h.getComponent(p,v);o.setComponent(p+d,v,g)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const sr=new B;function wn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;sr.copy(t),sr[i]=0,sr.normalize();const l=.5*a/(a+o),h=1-sr.angleTo(n)/c;return Math.sign(sr[e])===1?h*l:o/(a+o)+l+l*(1-h)}class Ec extends ts{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new B,l=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,v=d.length/6,g=new B,m=.5/a;for(let u=0,b=0;u<d.length;u+=3,b+=2)switch(c.fromArray(d,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[u+0]=h.x*Math.sign(c.x)+l.x*r,d[u+1]=h.y*Math.sign(c.y)+l.y*r,d[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/v)){case 0:g.set(1,0,0),f[b+0]=wn(g,l,"z","y",r,i),f[b+1]=1-wn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[b+0]=1-wn(g,l,"z","y",r,i),f[b+1]=1-wn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[b+0]=1-wn(g,l,"x","z",r,t),f[b+1]=wn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[b+0]=1-wn(g,l,"x","z",r,t),f[b+1]=1-wn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[b+0]=1-wn(g,l,"x","y",r,t),f[b+1]=1-wn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[b+0]=wn(g,l,"x","y",r,t),f[b+1]=1-wn(g,l,"y","x",r,e);break}}static fromJSON(t){return new Ec(t.width,t.height,t.depth,t.segments,t.radius)}}function fe(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Yp(i);return s.colorSpace=Ve,s.anisotropy=4,s}function It(n,t){return new $a({color:n,map:t||null,side:ln})}function Ut(n,t,e,i=0,s=0,r=0){const a=new je(t,e);return n.add(a),a.position.set(i,s,r),a}function W(n,t,e,i,s,r,a,o,c=0){return Ut(n,c?new Ec(r,a,o,2,c):new ts(r,a,o),t,e,i,s)}function Te(n,t,e,i,s,r,a){return Ut(n,new es(r,a),t,e,i,s)}function In(n){const t=new Map;for(const e of[...n.children]){if(!(e instanceof je))continue;const i=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new re(new Float32Array(2*s.attributes.position.count),2)),i.push(s),t.set(e.material,i),n.remove(e)}t.forEach((e,i)=>{const s=Qv(e);Ut(n,s,i);for(const r of e)r.dispose()})}const t3=fe(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function Ue(n,t,e,i,s,r,a,o=1){const c=new Ua(new xc({map:t3,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:Pa}));return c.position.set(e,i,s),c.scale.set(r,a,1),n.add(c),c}function Ac(){const n=new Uint8Array(1048576);let t=877;for(let i=0;i<n.length;i++)t=Math.imul(t,1664525)+1013904223|0,n[i]=t>>>24;const e=new Wp(n,512,512,Cn);return e.wrapS=e.wrapT=ti,e.magFilter=Gn,e.minFilter=Pi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const Rc=new Ar().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Rc.wrapS=ti;const Ld=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,j=(n,t,e)=>n+(t-n)*e,Le=(n,t,e)=>gc.smoothstep(e,n,t);function Id(n,t,e){return[j(n[0],t[0],e),j(n[1],t[1],e),j(n[2],t[2],e)]}function xt(n,t=0,e=0,i=0){return[n[0]+t,n[1]+e,n[2]+i]}function Se(n){const t=n.slice(1).map(([i,s],r)=>(s-n[r][1])/(i-n[r][0])),e=n.map((i,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return i=>{const s=n.findIndex(h=>h[0]>=i);if(s<1)return n[s===0?0:n.length-1][1];const[r,a]=n[s-1],[o,c]=n[s],l=(i-r)/(o-r);return j(a,c,l*l*(3-2*l))+(o-r)*l*(1-l)*((1-l)*e[s-1]-l*e[s])}}function st(n,t,e,i,s){const r=[],a=[],o=[];for(let l=0;l<=i;l++)for(let h=0;h<=e;h++){const d=h/e,p=l/i;if(r.push(...s(d,p)),a.push(d,p),h<e&&l<i){const f=l*(e+1)+h,v=f+e+1;o.push(f,f+1,v,v,f+1,v+1)}}const c=new Ce;return c.setAttribute("position",new re(r,3)),c.setAttribute("uv",new re(a,2)),c.setIndex(o),c.computeVertexNormals(),Ut(n,c,t)}function ct(n,t,e,i,s){const r=new Sd(Array.from({length:e+1},(a,o)=>new B(...s(o/e))));Ut(n,new Sc(r,e,i,4,!1),t)}function Ts(n,t,e){const i=e==="glass"||e==="windshield";return new Ze({side:ln,uniforms:{garage:{value:Rc},studio:{value:!1},base:{value:new ie(n)},city:{value:t}},defines:{IS_GLASS:Number(i),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
      varying vec3 world,n;
      varying vec2 tex;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        n=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        tex=uv;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform vec3 base;
      uniform bool studio;
      #ifdef PHOTO_PANELS
      uniform sampler2D photograph;
      uniform float braking,deckHeight;
      uniform vec4 bulbs, sockets;
      #endif
      uniform sampler2D city;
      ${Ld}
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
          vec3 hdr=radiance(uv,.91);
          vec3 broad=radiance(uv,4.1);
          env=hdr/(1.+hdr*.087);
          float key=L.y-.23*L.x+.214*L.z;
          float soft=1.-smoothstep(.047,.142,abs(key-.706));
          float rim=L.y-.163+.175*L.z;
          float sky=band(L.y-.920,.046);
          vec3 lamp=vec3(.865,.935,1.);
          refl=env*.89+broad/(1.+broad)*.22;
          // Tall panels at the ends of the bay, with a warm strip opposite
          // the skylight. A moving highlight reads as a rounded panel edge.
          float arc=L.y+.115*abs(L.x)-.341;
          float window=band(arc,.106)*smoothstep(.24,.95,abs(L.z));
          refl+=vec3(1.,.84,.68)*window*.69;
          refl+=vec3(.52,.75,1.)*band(arc-.102,.015)*.74;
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
          float coat=.065+.54*fres;
          float rim=smoothstep(.77,.968,1.-dot(V,N));
          float flip=smoothstep(.03,.87,1.-abs(dot(V,N)));
          vec3 flake=mix(base*.88,base*1.185+vec3(.017,.022,.03),flip);
          c=(flake*light+refl*coat+refl*base*.168)*ao+rim*strip*.13;
          float metallic=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          c*=.981+.038*metallic;
        }
        #if IS_GLASS == 1
          c=base+env*.115+refl*(.075+.132*fres)+vec3(.006,.016,.031)*N.y;
          c+=vec3(.045,.077,.091)*band(R.y+.42*R.x-.67,.096);
          c*=.67+.33*smoothstep(.69,1.18,world.y);
          if(studio){
            c=base*.193+vec3(.001,.003,.008)*N.y+refl*(.061+.188*fres);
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
        #ifdef PHOTO_PANELS
        // Curved lamp covers use the corresponding part of the same photo.
        bool cover=tex.y>1.5;
        vec2 panelCoord=tex-vec2(0.,cover?2.:0.);
        vec4 samplePanel=texture2D(photograph,panelCoord);
        float kind=samplePanel.a, x=abs(tex.x*2.-1.);
        bool door=panelCoord.y>.75;
        float rawAmount=smoothstep(.29,.475,kind);
        float ink=clamp(samplePanel.r*2.,.19,1.87);
        float fade=door ? (1.-smoothstep(.62,1.,x))*.79:1.-smoothstep(.928,.999,x);
        vec3 coat=c*mix(1.,ink*ink,fade*(door?.30:.49));
        vec3 rgb=samplePanel.rgb;
        vec3 detail=rgb*rgb*(studio?1.02:.742)+.034*refl;
        if(kind>.61&&kind<.882) {
          float lens=max(rgb.g,rgb.b);
          detail+=vec3(.52,.67,.89)*lens*lens*(studio?.20:1.49)+refl*(.085+.14*fres);
        }
        if(cover){
          float y=mix(deckHeight,.115,panelCoord.y*1024./416.);
          bool outer=x>(bulbs.x+bulbs.y)*.5;
          vec2 center=outer?vec2(bulbs.y,sockets.y):vec2(bulbs.x,sockets.x);
          vec2 q=(vec2(x,y)-center)*vec2(.90,1.)/(outer?sockets.w:sockets.z);
          float r=length(q);
          float core=1.-smoothstep(.025,.41,r);
          float ring=1.-smoothstep(.074,.218,abs(r-.638));
          float radial=1.-smoothstep(.02,.07,abs(r-.806));
          float edge=1.-smoothstep(.84,1.,r);
          float rib=sin(85.*r)*max(0.,1.-fwidth(r)*22.);
          float bevel=band(r-.886,.042)+.55*band(r-.357,.04);
          float shine=band(q.y-.368+.226*q.x,.106);
          vec3 housing=vec3(.048,.002,.005)+rgb*rgb*vec3(.36,.10,.082);
          vec3 bulb=vec3(1.,.017,.004)*(.095*core+.29*ring+.119*radial+.027*bevel);
          vec3 energy=vec3(1.,.037,.009)*(.079+.46*core+.716*ring+.11*radial);
          energy+=vec3(.51,.158,.025)*(core*core+.32*ring);
          detail=(housing+bulb+(studio?vec3(0.):energy*(.85+2.4*braking)))*(.42+.58*edge)*(1.+.082*rib);
          detail+=vec3(.89,.55,.39)*shine*edge*.107+refl*(.075+.14*fres);
          rawAmount=1.;
        }else if(kind>.872){
          float y=mix(deckHeight,.115,clamp(tex.y*1024./416.,0.,1.));
          float d=length(vec2(min(abs(x-bulbs.x),abs(x-bulbs.y))*.91,y-bulbs.z))/bulbs.w;
          float filament=exp(-2.8*d*d);
          float ring=1.-smoothstep(.09,.31,abs(d-.684));
          float energy=(.59*filament+.56*ring+.093*(1.-smoothstep(.75,1.,d)))*(studio?.061:.87);
          detail*=studio?vec3(1.,.95,.95):vec3(1.,.65,.55);
          detail+=vec3(1.,.035,.009)*energy*(.96+braking*2.38);
          detail+=vec3(.36,.051,.018)*filament*(studio?.038:1.+braking);
        }
        c=mix(coat,detail,rawAmount);
        #endif
        #if IS_GLASS == 1
        gl_FragColor=vec4(c,.628+.269*fres+.06*float(REAR_WINDOW));
        #else
        c=c/(1.+.321*c);
        gl_FragColor=vec4(c,1.);
        #endif
        #include <colorspace_fragment>
      }`})}const Ur={shiden:{photos:["r3033","r3034"],file:"./panels/shiden.webp",source:"Skyline RS-X · R30",front:.754,rear:.908,roll:.07,plate:.644,lights:[.518,.77,.682,.098],sockets:[.679,.679,.094,.094],spoiler:"lip"},kagero:{photos:["skyF2","skyR2"],file:"./panels/kagero.webp",source:"Skyline GT-R · R34",front:.752,rear:.946,roll:.23,plate:.362,lights:[.484,.79,.735,.112],sockets:[.718,.747,.094,.122],spoiler:"blade"},hakurei:{photos:["gtr11","gtr0"],file:"./panels/hakurei.webp",source:"Skyline GT-R · R32",front:.697,rear:.909,roll:.21,plate:.355,lights:[.512,.785,.695,.095],sockets:[.699,.702,.103,.103],spoiler:"bridge"},homura:{photos:["rx7159","fdR"],file:"./panels/homura.webp",source:"RX-7 · FD3S",front:.64,rear:.851,roll:.48,plate:.318,lights:[.59,.765,.735,.077],spoiler:"bridge"},yoimi:{photos:["r33F","r33R"],file:"./panels/yoimi.webp",source:"Skyline GTS · R33",front:.728,rear:.934,roll:.28,plate:.307,lights:[.478,.767,.689,.099],sockets:[.689,.696,.091,.104]},raijin:{photos:["suF2","suR"],file:"./panels/raijin.webp",source:"Supra RZ · A80",front:.652,rear:.913,roll:.429,plate:.366,lights:[.582,.758,.683,.068],spoiler:"arch"},wakaba:{photos:["cvF","cvR"],file:"./panels/wakaba.webp",source:"Civic Type R · EK",front:.713,rear:.953,roll:.27,plate:.724,lights:[.774,.898,.737,.084]},anzu:{photos:["efF","efR"],file:"./panels/anzu.webp",source:"Civic SiR · EF9",front:.738,rear:.943,roll:.11,plate:.316,lights:[.525,.707,.72,.081]}},Jh=new Map;function e3(n){const t=Jh.get(n);if(t)return t;const e=new Ar().load(n,()=>{window.dispatchEvent(new Event("probeloaded"))});return e.flipY=!1,e.anisotropy=4,Jh.set(n,e),e}function n3(n,t){const e=n.clone();return e.uniforms.city=n.uniforms.city,e.uniforms.garage=n.uniforms.garage,e.uniforms.photograph={value:e3(t.file)},e.uniforms.braking={value:0},e.uniforms.bulbs={value:new we(...t.lights)},e.uniforms.sockets={value:t.sockets?new we(...t.sockets):new we},e.uniforms.deckHeight={value:t.rear},e.defines.PHOTO_PANELS=1,e}function Qh(n,t,e){const i=n.geometry.getAttribute("uv"),s=t==="rear"?0:t==="front"?416:768,r=t==="rear"?416:t==="front"?768:1024;for(let a=0;a<i.count;a++){const o=i.getX(a),c=e(o,i.getY(a));i.setXY(a,(2+o*1020)/1024,(s+2+(r-s-4)*c)/1024)}}function i3(n,t,e,i){const s=t?n.rear:n.front,r=(s-i)/(s-.115),a=Math.abs(e),o=n.roll*(t?.8:1),c=1-o*e*e-(1-o)*a**(n.roll<.14?34:16),l=(p,f)=>Math.exp(-(((r-p)/f)**2)),h=t?.058*l((s-n.plate)/(s-.115),.163)*(1-gc.smoothstep(a,.234,.321)):0;return((t?.313+.048*l(.634,.149)-.053*l(.996,.126)-.074*l(0,.102):.294+.049*l(.42,.102)+.059*l(.935,.083)-.092*l(.004,.219)-.034*l(.707,.147))-h)*c}function s3(n,t,e,i){const{tail:s}=t,r=i.sockets;if(!(!r||!e.panels))for(const a of[-1,1])for(const o of[0,1]){const c=r[o],l=i.lights[o],h=r[o+2],d=(g,m)=>{const u=g*2*Math.PI;return[a*(l+Math.cos(u)*h*m/.9),c+Math.sin(u)*h*m]},p=(g,m,u,b,S)=>{st(n,g,36,3,(x,A)=>{const[T,C]=d(x,j(m,u,A));return s(T,C,b+S*Math.sin(Math.PI*A))})};p(e.trim,.957,1.122,.008,.011),p(t.vintage?e.metal:e.paint,1.065,1.107,.009,.004);const v=st(n,e.panels,36,6,(g,m)=>{const[u,b]=d(g,m);return s(u,b,.014+.021*(1-m*m))}).geometry.getAttribute("uv");for(let g=0;g<v.count;g++){const[m,u]=d(v.getX(g),v.getY(g));v.setXY(g,.5+.5*m,2+(i.rear-u)/(i.rear-.115)*416/1024)}}}function r3(n,t,e,i){const s=fe(480,64,a=>{const o=a.createLinearGradient(0,6,0,59);o.addColorStop(0,"#81909b"),o.addColorStop(.37,"#f1f4ff"),o.addColorStop(.51,"#b2c7dd"),o.addColorStop(.52,"#677891"),o.addColorStop(1,"#e5e8ef"),a.font="italic 900 52px Arial",a.textAlign="center";const c=e.split(" ")[0].split("").join("  ");a.lineWidth=6,a.strokeStyle="#10131c",a.strokeText(c,240,54,454),a.fillStyle=o,a.fillText(c,240,52,454)}),r=It(16777215,s);r.alphaTest=.32,st(n,r,16,3,(a,o)=>t.tail(.568*(a-.5),i+.06*(o-.5),.009))}function a3(n,t,e,i,s){const r=Ur[t.id],{front:a,rear:o,spoiler:c,lights:l}=r,{tail:h,snout:d,top:p}=t;if(s3(n,t,e,r),r.sockets&&!t.vintage){r3(n,t,s,.591),ct(n,e.trim,54,.0044,m=>h((m*2-1)*.978,.538+.018*(2*m-1)**2,.005));for(const m of[-1,1])ct(n,e.trim,20,.004,u=>h(m*(.322+.037*u+.009*Math.sin(u*Math.PI)),j(.542,o-.012,u),.005)),ct(n,e.trim,16,.0035,u=>xt(p(m*(.37+.32*u),j(1.84,t.rearBase+.023,u)),0,.004))}if(t.id==="kagero"||t.id==="hakurei")for(const m of[-1,1]){const u=(b,S,x,A)=>{st(n,b,14,5,(T,C)=>{const w=2*T-1,_=2*C-1;return h(m*(.633+S*w*(1-.045*_*_)),.427+x*_*(1-.063*w*w),A+.009*(1-w*w))})};u(e.trim,.13,.048,.012),u(t.id==="kagero"&&m<0?e.light:e.metal,.11,.035,.018);for(let b=0;b<3;b++)ct(n,e.trim,8,.0024,S=>h(m*(.527+.209*S),.408+.018*b,.031))}if(t.id==="kagero"||t.id==="hakurei"||t.id==="shiden"){const m=a-(t.id==="shiden"?.101:.12),u=t.id==="hakurei"?.298:.349,b=(S,x,A)=>d((2*S-1)*u*(.936+.067*x),m+(x-.5)*.134+.012*(2*S-1)**2,A);st(n,e.black,22,8,(S,x)=>b(S,x,.01));for(let S=0;S<4;S++)st(n,e.trim,20,2,(x,A)=>b(x,.077+.241*S+.092*A,.017+A*.007));for(const S of[0,1])ct(n,S===1?e.paint:e.trim,20,.008,x=>b(x,S,.017))}if(t.id==="homura")for(const m of[-1,1]){const u=(b,S)=>xt(p(m*(.403+.433*b+.048*S-.043*b*S),-1.816+.396*S+.035*b),0,.005);for(const b of[0,1])ct(n,e.trim,12,.005,S=>u(S,b)),ct(n,e.trim,11,.004,S=>u(b,S));st(n,e.trim,8,8,(b,S)=>xt(t.side(m,-.835+.031*S+.099*b*(1-S*.46),.245+.327*S+.039*b),m*.011))}for(const m of[!0,!1]){const u=m?r.plate:a*.54,b=m?h:d,S=m?1:-1,x=S*(Math.max(...[-.101,0,.101].map(C=>S*b(.185,u+C)[2]))+.012);W(n,e.trim,0,u,x,.438,.223,.039,.011),Te(n,i,0,u,x+S*.021,.396,.199).rotation.y=m?0:Math.PI;const A=m?.118:.105;st(n,e.trim,46,4,(C,w)=>b((2*C-1)*.995,A+w*.046,.009+.022*Math.sin(w*Math.PI)));const T=m?r.plate>.5?.845:r.sockets?.75:.69:a*.857;for(const C of[-1,1])W(n,e.metal,C*.013,T,b(0,T,m?.014:.033)[2],.023,.059,.014,.005).rotation.z=-C*.54}for(const m of[-1,1]){const u=h(m*(l[0]+l[1])*.5,l[2],.097);Ue(n,16717584,...u,.816,.296,.147),Ue(n,16716291,...u,.56,.114,.092);const b=d(.72*m,a-.106,.076);Ue(n,10078975,...b,.758,.257,.096),t.id==="homura"?ct(n,e.trim,16,.0035,S=>xt(p(m*(.451+.12*S),j(-1.42,-1.123,S)),0,.005)):ct(n,e.trim,22,.0035,S=>xt(p(m*(.644+.126*S),j(-1.838,-1.045,S)),0,.006))}const f=t.id==="homura"?.574:-.614,v=.195,g=h(f,v)[2]+.068;if(Ut(n,new De(.065,.065,.213,24,1,!0),e.metal,f,v,g-.098).rotation.x=Math.PI/2,Ut(n,new De(.06,.057,.047,24,1,!0),e.trim,f,v,g-.024).rotation.x=Math.PI/2,Ut(n,new Wn(.061,.0045,6,28),e.metal,f,v,g),Ut(n,new sn(.061,28),e.black,f,v,g-.038),c){const m=c==="arch"?1.168:c==="lip"?o+.038:c==="blade"?1.148:1.047,u=c==="blade"?.806:.757,b=c==="lip"?e.trim:e.paint;st(n,b,38,14,(S,x)=>{const A=S*2-1,T=x*Math.PI*2;return[u*A,m+.027*Math.sin(T)+.024*Math.cos(T)-.041*A*A,1.998+.112*Math.cos(T)-.102*A*A]});for(const S of[-1,1]){const x=c==="blade"?.598:.698;st(n,b,16,12,(A,T)=>{const C=A*Math.PI*2;return[S*(x+.035*T+(.052-.029*Math.sin(T*Math.PI))*Math.cos(C)),j(o-.048,m-.012,T),1.87+.071*T+(.14-.054*Math.sin(T*Math.PI))*Math.sin(C)]}),c==="blade"&&(W(n,e.paint,S*u,m-.017,1.914,.025,.107,.272,.009).rotation.x=.053)}c==="blade"&&st(n,e.trim,32,5,(S,x)=>{const A=S*2-1;return[.787*A,m+.035-.04*A*A+.005*Math.sin(Math.PI*x),1.931+.128*x-.097*A*A]}),c!=="lip"&&W(n,e.light,0,m+.021,2.11,.357,.012,.019,.004)}return{x:f,y:v,z:g+.159,twin:!1}}function t0(n){const{source:t,photos:e}=Ur[n],{author:i,license:s}=so[e[0]];return`<section><h3>${n==="raijin"?"ライバル　":""}${t}</h3>
 <div>${i} · <a target="_blank" rel="noopener noreferrer" href="${s==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/by-sa/4.0/"}">${s}</a></div>
 ${e.map((a,o)=>`<a target="_blank" rel="noopener noreferrer" href="${so[a].url}">${o?"後":"前"}　${so[a].title}</a>`).join("")}
 </section>`}function o3(n,t){n.innerHTML=`<form method="dialog"><button aria-label="出典を閉じる">×</button></form>
 <h2 id="creditsTitle">実写素材　<span>Wikimedia Commons</span></h2>
 ${t0(t)}${t0("raijin")}
 <p>実車写真を切り出し、遠近補正・左右補完・色調整をして立体の車体に投影しました。ナンバー、車名、走行性能はゲーム用です。</p>
 <p>ANZU XR と RAIJIN GT の加工済み外装テクスチャ、ANZU XR のサムネイルは <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> で配布しています。</p>`,n.showModal(),n.scrollTop=0}const l3={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},c3={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function h3(n){let t=0;const e=c3[n],i=[...n].map(a=>{const[o,c]=l3[a],l=`<path transform="translate(${t})" d="${c}"/>`;return t+=o+1.4,l}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${i}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const zo=new Map;function d3(n){return zo.has(n)||zo.set(n,h3(n)),zo.get(n)}const Li=n=>Number.isFinite(n)?n:0;function u3(n){const t=Li(n.car.speed),e=Math.abs(Li(n.lateral)),i=Math.max(1,Li(n.setup.grip)),s=Li(n.slide),r=e/i;return n.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function f3(n){const t=Li(n.car.speed),e=Li(n.slide);return n.phase!=="running"?null:n.car.slip>.38&&t>1.2&&t<14&&!n.drifting?"SPIN":t<9?null:n.direction==="rally"&&n.drifting&&Math.abs(n.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(n.lateral)>.68*n.setup.grip&&n.advice?.brake&&t*3.6>n.advice.limit*1.1?"SKID":null}function p3(n){const t=n.player;return n.phase!=="racing"||Li(t.speed)<2.6||Li(t.slip)<.32?null:"SPIN"}function m3(n){const e=(n.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),n.appendChild(e),e}class Dd{constructor(t,e){N(this,"kind");N(this,"bubble");N(this,"hideTimer");N(this,"cooldownUntil",0);N(this,"lastSignal","");N(this,"lastHits",0);N(this,"nextSide","left");this.kind=e,this.bubble=m3(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(p3(t),this.nextSide))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=f3(t)??u3(t));const i=t.lateral>=0?"left":"right";this.update(e,i)}update(t,e){if(!t){this.lastSignal="";return}if(t===this.lastSignal)return;const i=performance.now(),s=t==="HIT"||t==="DRIFT"||t==="SKID";t!=="HIT"&&i<this.cooldownUntil-(s?1120:0)||(this.lastSignal=t,this.show(t,e,i))}show(t,e,i){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.style.backgroundImage=d3(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.cooldownUntil=i+1500,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},680),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,this.cooldownUntil=0,this.lastSignal="",this.lastHits=0,this.nextSide="left"}}const H=n=>document.querySelector(n),Ys=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n+"</svg>",g3=Ys('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),v3=Ys('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),Ud=Ys('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),Fa=n=>Ys('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(n?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),_3=Ys('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),x3='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',Nd=Ys('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),e0=Array.from({length:54},(n,t)=>"<i"+(t*9e3/54>=Au?' class="red"':"")+"></i>").join(""),M3=Array.from({length:10},(n,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function b3(){H("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${g3}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${v3}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${Fa(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${Ud}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${_3}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${x3}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${Vc.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${e0}</div><div id="fill" class="segments">${e0}</div><div id="point" style="left:${Vc/90}%"></div></div>
          <div class="numbers">${M3}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const Ri=n=>n.toFixed(3),n0=new Intl.NumberFormat("en-US"),Ie=(n,t)=>{n.textContent!==t&&(n.textContent=t)};class y3{constructor(){N(this,"time",H("#time"));N(this,"speed",H("#speed b"));N(this,"gear",H("#gear b"));N(this,"rpm",H("#rpm"));N(this,"fill",H("#fill"));N(this,"signal",H("#signal"));N(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));N(this,"status",H("#status"));N(this,"bubbles",new Dd(H("#hud"),"drag"));N(this,"feedback",H("#feedback"));N(this,"shift",H("#left"));N(this,"gas",H("#gas"));N(this,"hud",H("#hud"));N(this,"msg",H("#message"));N(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));N(this,"until",0);N(this,"stage","");N(this,"phase","");N(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",Ie(H("#pb b"),e?Ri(e):"--.---"),this.hud.dataset.mode=t;const i=t!=="beginner";Ie(H("#leftWord"),i?"CLUTCH":"SHIFT UP"),H("#leftCaption").innerHTML=i?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",i?"クラッチと上下スワイプ変速":"シフトアップ"),H("#settings").innerHTML=Ud,H("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Ie(this.feedback,t),this.feedback.className=e?"positive":"negative",this.until=performance.now()+740}update(t,e){const i=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(Ie(this.time,Ri(s)),Ie(this.speed,String(Math.round((t.result?.trapSpeed??i.speed)*3.6))),Ie(H("#gear em"),"全"+i.spec.gears.length+"速"),Ie(this.gear,i.shifting>0?"–":String(i.gear)),Ie(this.rpm,n0.format(Math.round(i.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-i.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:p,value:f},v)=>{const g=Math.min(400,v===0?i.distance:t.rival.distance);Ie(f,Math.floor(g)+" m"),p.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,H("#cars").hidden=t.phase!=="staged",H("#modes").hidden=t.phase!=="staged";const p=En();Ie(H("#story"),Zt?"本番へ戻る ›":$t?(p?"第"+(at.chapter+1)+"章 "+(Os()?p.title:"車を選ぶ"):"全章クリア")+"　¥"+at.cash.toLocaleString()+" ›":"ストーリーへ ›"),Ie(H("#conditions"),he.venues[t.conditions.venue].name+"  /  "+he.weather[t.conditions.weather].name+" ›"),Ie(H("#mountain"),$t?"峠編 ›":"峠・周回 ›"),H("#hud").classList.toggle("practice",!$t),H("#hud").classList.toggle("testing",Zt),H("#mountain").hidden=Zt,Ie(H("#cars b"),Zt?"再調整":"車種選択"),H("#cars").setAttribute("aria-label",Zt?"試走を終えて再調整":"車種選択"),Ie(H(".rival b"),p?.driver??"RIVAL"),Ie(H("#cars span"),i.spec.name),H("#point").style.left=i.spec.optimalRpm/90+"%",Ie(H("#shiftPoint b"),n0.format(i.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((f,v)=>f.classList.toggle("red",v*1e3>=i.spec.redline)),document.querySelectorAll(".segments").forEach(f=>Array.from(f.children).forEach((v,g)=>v.classList.toggle("red",g*9e3/54>=i.spec.redline))),t.phase==="countdown"&&(H("#settings").innerHTML=Nd,H("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",c=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==c&&(this.stage=c,this.signal.hidden=!c,this.signal.className=a?"green":o?"count":"",this.lights.forEach((p,f)=>p.className=a||o&&f<4+Math.floor(t.time)?"on":""),Ie(this.status,c));const l=a&&i.gear<i.spec.gears.length&&i.rpm>i.spec.optimalRpm-470&&!i.shifting&&!i.stalled;l!==this.shiftNow&&(this.shiftNow=l,this.hud.classList.toggle("shiftNow",l)),this.hud.classList.toggle("redline",i.rpm>=i.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||i.shifting>0),t.mode!=="beginner"?(Ie(H("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Ie(H("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Ie(H("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":i.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&i.speed<1&&e.clutch>.9?"クラッチを離す":l?"SHIFT UP":a&&i.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&i.speed<1?"アクセルを長押し":"";Ie(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",H("#rush").style.opacity=String(Math.max(0,(i.speed-27)/90))}}const Cs=(n,t=1)=>Math.min(t,Math.max(-t,n)),Es=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Fd=(n,t)=>Cs(n-t*.52,.49);class S3{constructor(){N(this,"time",0);N(this,"previousShift",!1);N(this,"reachTime",1);N(this,"lastPreview",!1);N(this,"moving",!1);N(this,"finishTime",0);N(this,"wheel",0);N(this,"torsoRoll",0);N(this,"torsoPitch",0);N(this,"gaze",0);N(this,"nod",0);N(this,"tilt",0);N(this,"lift",0);N(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const i=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=i;const s=this.time,r=!this.moving&&!e.reduced,a=r?Math.sin(2.18*s):0,o=s%8.6,c=(x,A)=>Math.exp(-(((o-x)/A)**2)),l=r?.47*c(1.72,.52)-.34*c(5.72,.6):0,h=e.preview&&r?-.64*c(3.35,.47)+.49*c(4.3,.44):0,d=Cs(e.lateral/9.81),p=Cs(e.accel/9.81),f=this.moving?Math.max(Cs(e.brake),-p):0;this.finishTime=e.won?this.finishTime+i:0;const v=this.finishTime,g=!e.reduced&&v>0&&v<.7?Math.sin(Math.PI*v/.7)**2:0,m=e.hit&&!e.reduced?1:0,u=e.shifting&&this.moving;u&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=u,this.reachTime+=i;const b=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=b*b;const S=Fd(e.steering,e.drift);this.wheel=Es(this.wheel,h-Cs(S*10.6,1.08),24,i),this.torsoRoll=Es(this.torsoRoll,.102*d-.045*this.reach,8,i),this.torsoPitch=Es(this.torsoPitch,.065*Math.max(0,p)-.125*f-.053*this.reach+.009*a-.08*m,9,i),this.lift=.004*a,this.gaze=Es(this.gaze,l+h*.23-Cs(e.steering*1.4+d*.245-e.drift*.93,.55),10,i),this.nod=Es(this.nod,.069*p-.095*f-(u?.1:0)-.08*this.reach+.017*a-.175*g-.128*m,14,i),this.tilt=Es(this.tilt,-.162*d+l*.12+.042*e.drift,11,i)}}const Cc={kagero:{kind:"notch",scale:[.918,1,1.047],cabin:[-.464,.59,1.449,1.339],rims:[6,8752021,.213],aero:"blade",lights:"round",panel:[.315,.218]},hakurei:{kind:"notch",scale:[.903,1,1.04],cabin:[-.376,.483,1.52,1.307],rims:[5,7698305,.197],aero:"blade",lights:"round",panel:[.39,.207]},raijin:{kind:"fastback",scale:[.94,1,1.027],cabin:[-.336,.442,1.659,1.276],rims:[5,12435656,.208],aero:"race",lights:"oval",panel:[.284,.17]},homura:{kind:"fastback",scale:[.914,.99,.993],cabin:[-.271,.391,1.691,1.223],rims:[-5,11909565,.203],aero:"blade",lights:"arc",panel:[.38,.208]},wakaba:{kind:"hatch",scale:[.86,.985,.954],cabin:[-.57,1.19,1.82,1.39],rims:[7,15592940,.184],aero:"roof",lights:"tower",panel:[.655,.34]},shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.53,.72,1.34,1.354],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},ya=n=>n.year<1935||Cc[n.id]?.kind==="open";function w3(n,t){const e=(i,s,r,a,o,c,l,h)=>({origin:new B(i,s,r),column:new B(a-i,o-s,c-r),radius:l,rake:h});if(n.year<1935){const i=n.id==="t35"?.151:.264;return e(i,1.066,.615,i,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):n.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):n.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function T3(n,t){const e=new xe;Ut(e,new Ln(1,28,18),new cr({color:16252159})).scale.set(.133,.149,.155);const s=(r,a,o,c,l=Math.PI)=>{st(e,c,36,4,(h,d)=>{const p=(2*h-1)*l,f=r+a*d;return[(.134+o)*Math.sin(p)*Math.cos(f),(.15+o)*Math.sin(f),-(.156+o)*Math.cos(p)*Math.cos(f)]})};s(-.69,.09,.001,n.trim),s(-.59,.05,.001,n.paint),s(.082,.128,.001,n.paint),s(.22,.044,.001,t);for(const[r,a,o]of[[-.23,.3,n.paint],[.105,.059,t]])st(e,o,4,30,(c,l)=>{const h=r+a*c,d=.32+l*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,n.black,1.43),s(-.371,.596,.006,n.smoke,1.36),s(.13,.045,.008,n.metal,1.23);for(const r of[-1,1])Ut(e,new De(.022,.022,.012,12),n.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Ut(e,new De(.009,.009,.013,10),n.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return W(e,n.trim,0,-.082,-.127,.074,.019,.027,.007),In(e),e.name="helmet",e}const E3=new B(0,1,0);function i0(n,t,e,i,s,r){const a=Ut(n,new Na(.057,.146,4,12),s),o=Ut(n,new Na(.048,.16,4,12),s);for(const g of[a,o]){const m=g.geometry.getAttribute("position"),u=new Float32Array(3*m.count),b=new ie(3426402),S=new ie(13031140);for(let x=0;x<m.count;x++){const A=m.getY(x);((g===a?A<-.085&&A>-.118:A>.072&&A<.103)?S:b).toArray(u,x*3)}g.geometry.setAttribute("color",new hn(u,3))}const c=new xe;c.name=t>0?"right-glove":"left-glove",n.add(c),W(c,i,0,0,0,.081,.09,.088,.027),W(c,e.trim,t*.008,.003,.038,.052,.054,.014,.006),W(c,e.paint,t*.037,.002,0,.015,.054,.056,.006),W(c,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),In(c);const l=new B,h=new B,d=new B,p=new B,f=new B;function v(g,m,u){f.subVectors(u,m),g.position.lerpVectors(m,u,.5),g.scale.y=(f.length()+.052)/.256,g.quaternion.setFromUnitVectors(E3,f.normalize())}return(g,m,u,b)=>{l.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const S=c.position;S.set(t*u*.977,u*.213,0).applyMatrix4(m.matrix),c.quaternion.copy(m.quaternion),t<0&&b>0&&(S.lerp(r,b),S.z+=.052*Math.sin(Math.PI*b),c.rotateX(.56*b)),d.subVectors(S,l);const x=d.length();d.normalize(),p.set(.41*t,-1,.43),p.addScaledVector(d,-d.dot(p)).normalize(),h.lerpVectors(l,S,.5).addScaledVector(p,Math.sqrt(Math.max(.001,.259**2-x**2*.25))),v(a,l,h),v(o,h,S)}}function A3(n,t,e,i){const s=new xe,r=new xe,a=new xe,o=new xe;s.name="driver",r.name="torso",o.name="steering-wheel";const{origin:c,column:l,radius:h,rake:d}=w3(e,i);s.position.copy(c),n.add(s),s.add(r,o);const p=new cr({color:15922943}),f=new cr({vertexColors:!0}),v=new cr({color:3426402}),g=new cr({color:3356489}),m=e.year<1935,u=new B(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),b=new xe;if(s.add(b),m){W(b,v,0,-.31,.005,.319,.274,.192,.065);for(const _ of[-1,1])W(b,v,_*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,W(b,v,_*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const S=m?.31:.17,x=Ut(b,new De(.025,.031,S,12),g);x.position.copy(l),x.rotation.x=Math.PI/2+d,x.translateY(-S*.5),Ut(b,new De(.009,.016,.21,8),t.metal,u.x,u.y-.103,u.z),Ut(b,new Ln(.032,10,8),g,u.x,u.y,u.z),In(b),W(r,v,0,.131,-.014,.354,.283,.171,.064),W(r,v,0,.224,-.034,.405,.127,.162,.052),Ut(r,new De(.077,.089,.085,14),t.black,0,.291,-.056);for(const _ of[-1,1])W(r,t.paint,_*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-_*.22,W(r,p,_*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;In(r),r.add(a),a.position.set(0,.297,-.052);const A=T3(t,p);a.add(A),A.position.set(0,.111,-.043),o.position.copy(l),Ut(o,new Wn(h,.016,7,36),g),Ut(o,new De(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const _ of[0,Math.PI,-Math.PI/2])W(o,m?t.metal:v,h*.5*Math.cos(_),h*.5*Math.sin(_),0,h,.022,.017).rotation.z=_;W(o,p,0,h,0,.018,.032,.032,.005),In(o);const T=i0(s,-1,t,p,f,u),C=i0(s,1,t,p,f,u),w=new S3;return{root:s,pose:w,update(_,M){w.step(_,M),r.position.set(0,-.245+w.lift,.04),r.rotation.set(w.torsoPitch,w.gaze*.145,w.torsoRoll,"YXZ"),a.rotation.set(w.nod,w.gaze,w.tilt,"YXZ"),o.rotation.set(d,0,w.wheel),r.updateMatrix(),o.updateMatrix(),T(r,o,h,w.reach),C(r,o,h,0)}}}const Sa=-1,Gl=-2,Hl=-3,Tn=[...A0].sort((n,t)=>n.year-t.year).concat(Fs,Cr,ka),wa=n=>Fs.some(t=>t.id===n.id)?Sa:Cr.some(t=>t.id===n.id)?Gl:ka.some(t=>t.id===n.id)?Hl:Math.floor(n.year/10)*10,As=[...new Set(Tn.map(wa))];class R3{constructor(t,e,i,s){N(this,"view");N(this,"finish");N(this,"click");N(this,"trial");N(this,"page",document.createElement("section"));N(this,"road",!1);N(this,"swap");N(this,"previewCar",Tn[0]);N(this,"index",0);N(this,"confirmBuy",!1);N(this,"activeEra",0);N(this,"lastSeen",new Map);N(this,"angle",.954);N(this,"elevation",2.225);N(this,"lastY",0);N(this,"spinning",!1);N(this,"lastDraw",0);N(this,"cockpit",!1);N(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));N(this,"pointer",-1);N(this,"last",0);N(this,"dirty",!0);N(this,"canvas");N(this,"opened",!1);this.view=t,this.finish=e,this.click=i,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div><dialog id="photoCredits" aria-labelledby="creditsTitle"></dialog>`,H("#game").append(this.page);const r=H("#photoCredits");H("#details").onclick=a=>{a.target instanceof Element&&a.target.closest("#photoInfo")&&o3(r,this.previewCar.id)},H("#exitCars").onclick=()=>this.close(!1),H("#chooseCar").onclick=()=>this.close(!0),H("#tryCar").onclick=()=>{!$t||!Ei(Tn[this.index].id)||(this.close(!0),this.trial())},H("#turnL").onclick=()=>this.rotate(-Math.PI/4),H("#turnR").onclick=()=>this.rotate(Math.PI/4),H("#autoSpin").onclick=()=>this.spin(!this.spinning),H("#resetView").onclick=()=>this.resetView(),H("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),H("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},H("#turn").querySelectorAll("[data-angle]").forEach(a=>a.onclick=()=>{this.resetView(),this.angle=Number(a.dataset.angle)*Math.PI/180});for(const a of As){const o=document.createElement("button");o.textContent=a===Sa?"SHOW":a===Gl?"CLASSIC":a===Hl?"FUTURE":a+"s",o.setAttribute("aria-label",a===Sa?"モーターショーのコンセプトカー":a===Gl?"クラシックカー":a===Hl?"未来のGTコンセプト":a+"年代"),o.onclick=()=>{this.showEra(a),o.blur()},H("#eras").append(o)}this.canvas=H("#spinZone"),this.canvas.onpointerdown=a=>{this.pointer===-1&&(this.spin(!1),this.lastY=a.clientY,this.pointer=a.pointerId,this.last=a.clientX,this.canvas.setPointerCapture(a.pointerId))},this.canvas.onpointermove=a=>{a.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(a.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=a.clientY,this.rotate((a.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=a.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",a=>{if(this.opened){if(r.open){a.stopImmediatePropagation();return}if(["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(a.code)){if(a.stopImmediatePropagation(),a.preventDefault(),a.repeat)return;if(a.code==="KeyQ"&&this.rotate(-Math.PI/4),a.code==="KeyE"&&this.rotate(Math.PI/4),a.code==="KeyT"&&this.spin(!this.spinning),a.code==="Home"&&this.resetView(),a.code==="Escape"&&this.close(!1),(a.code==="Enter"||a.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),a.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),a.code==="ArrowUp"||a.code==="ArrowDown"){const o=As.indexOf(this.activeEra)+(a.code==="ArrowDown"?1:-1);this.showEra(As[(o+As.length)%As.length])}(a.code==="ArrowLeft"||a.code==="ArrowRight")&&this.set((this.index+Tn.length+(a.code==="ArrowLeft"?-1:1))%Tn.length)}}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),H("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=H("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),H("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,i=!1,s){if(this.swap=s,this.road=i,this.opened=!0,this.page.hidden=!1,H("#hud").hidden=!0,H("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",$t),e)return this.set(Math.max(0,Tn.findIndex(r=>r.id===e)));if(t)return this.showEra(Sa);this.set(Math.max(0,Tn.findIndex(r=>at.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??Tn.findIndex(e=>wa(e)===t))}tabs(t){this.activeEra=t,Array.from(H("#eras").children).forEach((i,s)=>i.setAttribute("aria-pressed",String(t===As[s])));const e=H("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),Tn.forEach((i,s)=>{if(wa(i)!==t)return;const r=document.createElement("button");r.dataset.id=i.id,$t&&r.classList.toggle("eligible",!this.road&&Os(i.id)),r.style.setProperty("--body-color",i.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(i.id)}"><div><small>${$t?Ei(i.id)?"所有済み":"¥"+Yi(i.id).toLocaleString():i.year+" / "+i.drive}</small><strong>${i.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=Tn[t],i=Hn(Ra(e.id),e),s=Ga(e.id);this.cockpit&&!ya(i)&&this.resetView(),H("#seatView").hidden=!ya(i),this.previewCar=i;const r=wa(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),H("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+Tn.length;const a=Yi(e.id),o=H("#chooseCar"),c=Ei(e.id);H("#tryCar").hidden=!$t||!c,o.disabled=!c&&at.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":c?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-at.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),$t?(H("#carCount").textContent="¥"+at.cash.toLocaleString(),H("#garage header span").textContent="所有 "+at.collection.length+" 台"):H("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(H("#lineup").children).forEach(l=>l.setAttribute("aria-pressed",String(e.id===l.getAttribute("data-id")))),H("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${Ur[e.id]?'<button id="photoInfo" aria-haspopup="dialog">実写素材 ⓘ</button>':r<0?"<small>ゲーム仕様</small>":""}${Ra(e.id).tireWidth!=="stock"?"<small>幅 "+i.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${$t&&!this.road&&En()?"<em>"+(Os(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(Ei(e.id)?"所有済み":"¥"+Yi(e.id).toLocaleString())+"<br>"+En().goal:e.note}</p>
      <dl>${[["駆動 / 変速",i.drive,"純正"+e.gears.length+"速 / 装着"+i.gears.length+"速"],["排気量",i.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(i.hp),"HP"],["最大トルク",C0(i),"Nm"],["車両重量",i.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",Oa(i).toFixed(2),"kg/HP"],["シフト目安",i.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?Ri(s):"--.---","s"]].map(([l,h,d])=>`<div><dt>${l}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,i=ya(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!i||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=Tn[this.index];if(t&&!Ei(e.id)){if(at.cash<Yi(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,H("#chooseCar").textContent="¥"+Yi(e.id).toLocaleString()+" で購入を確定";return}if(!Iu(e.id))return}else t&&!this.swap&&ec(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,H("#hud").hidden=!1,H("#shade").hidden=!1;const i=this.swap;this.swap=void 0,i?i.finish(t?e.id:void 0):this.finish()}}const C3="./previews/shiden.webp",P3="./previews/fuji.webp",L3="./previews/kiri.webp",I3="./previews/nagi.webp",D3="./previews/anzu.webp",U3="./previews/yoimi.webp",N3="./previews/hakurei.webp",F3="./previews/kagero.webp",k3="./previews/homura.webp",O3="./previews/wakaba.webp",B3="./previews/ibuki.webp",z3="./previews/akari.webp",G3="./previews/seto.webp",H3="./previews/enrai.webp",V3="./previews/momo.webp",W3="./previews/reika.webp",X3="./previews/sora.webp",q3="./previews/hayate.webp",$3="./previews/tsuki.webp",Y3="./previews/guren.webp",K3="./previews/aerolithe.webp",j3="./previews/firebird.webp",Z3="./previews/marzal.webp",J3="./previews/rx500.webp",Q3="./previews/hpx.webp",t_="./previews/blitzen.webp",e_="./previews/s76.webp",n_="./previews/t35.webp",i_="./previews/ssk.webp",s_="./previews/blower.webp",r_="./previews/lumen.webp",a_="./previews/altair.webp",o_="./previews/astra.webp",l_="./previews/halo.webp",c_="./previews/zenith.webp",kd={shiden:C3,fuji:P3,kiri:L3,nagi:I3,anzu:D3,yoimi:U3,hakurei:N3,kagero:F3,homura:k3,wakaba:O3,ibuki:B3,akari:z3,seto:G3,enrai:H3,momo:V3,reika:W3,sora:X3,hayate:q3,tsuki:$3,guren:Y3,aerolithe:K3,firebird:j3,marzal:Z3,rx500:J3,hpx:Q3,blitzen:t_,s76:e_,t35:n_,ssk:i_,blower:s_,lumen:r_,altair:a_,astra:o_,halo:l_,zenith:c_};class h_{constructor(t,e,i,s){N(this,"host");N(this,"drive");N(this,"back");N(this,"swap");N(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=i,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){Ql(!1);const i=tc();this.setVisible(!0);const s=i.map((r,a)=>{const o=vn(r),c=Hn(Ra(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===at.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${c.drive}</b><small>${o.year}　/　${c.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${kd[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(c.hp)} <small>HP</small></span><span>${c.mass.toLocaleString("en-US")} <small>kg</small></span><span>${Oa(c).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${hi.length}台から入れ替え可能</span><span>セーブ 0${ke}　/　練習用</span></footer>
      </div>`,H("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{ec(i[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,i[a],()=>this.open(t,a))}),this.choices[e??i.indexOf(at.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const d_='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',u_='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',f_='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',Go=n=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+n+"</svg>",p_=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span><button id="comicLibrary" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q7 1 1 3v14q6-2 11 1 5-3 11-1V3q-6-2-11 2v13"/></svg>漫画を読む</button></div>
    <button class="episode" id="storyDrag">${Go(d_)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${Go(u_)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${Go(f_)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class m_{constructor(t,e){N(this,"page",document.createElement("section"));N(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=p_,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new h_(this.page,t,()=>this.open(),(i,s,r)=>{e(i,s,()=>{this.open(),r()})}),H("#comicLibrary").onclick=ju,H("#storyDrag").onclick=()=>t("drag"),H("#storyRoad").onclick=()=>t("road"),H("#storyRally").onclick=()=>t("rally"),H("#practiceRally").onclick=()=>this.picker.open("practiceRally"),H("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),H("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),H("#slotList").onclick=i=>{const s=i.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",i=>{if(!(!this.active||i.ctrlKey||i.metaKey||i.altKey)&&(i.stopImmediatePropagation(),!i.repeat)){if(this.picker.active)return this.picker.key(i);["Digit1","Digit2","Digit3"].includes(i.code)&&this.select(Number(i.code.slice(-1))),(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),this.select(1+(ke-1+(i.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Lu(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=jc(ke),e=(i,s)=>i>=s.length?"全章クリア　/　クリア後の世界":(i?"続きから　":"")+"第"+(i+1)+"章　"+s[i].title;H("#dragHeadline").textContent=e(t.chapter,he.stages),H("#rallyHeadline").textContent=e(Zl(),nc),H("#roadHeadline").textContent=e(t.roadChapter,ic),H("#slotList").innerHTML=[1,2,3].map(i=>{const s=jc(i),r=vn(s.car);return`<button data-slot="${i}" aria-pressed="${i===ke}"><strong>0${i}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),H("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,H("#game").hidden=!1}}const g_="Feature",v_={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},__={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},Od={type:g_,properties:v_,geometry:__},gn=2240,Ho=Math.PI*2,s0=63710088e-1*Math.PI/180,r0=Od.geometry.coordinates;function x_(n,t){return Math.hypot(t.x-n.x,t.z-n.z)}function a0(n){const t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+x_(n[e-1],n[e]));return t}function o0(n,t,e){let i=0,s=t.length-1;for(;s-i>1;){const c=i+s>>1;t[c]<=e?i=c:s=c}const r=n[i],a=n[s],o=(e-t[i])/(t[s]-t[i]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function M_(){const[n,t]=r0[0],e=s0*Math.cos(t*Math.PI/180),i=r0.map(([w,_])=>({x:(w-n)*e,z:(t-_)*s0})),s=a0(i),r=s.at(-1);let a=0,o=0;for(let w=1;w<i.length;w++){const _=s[w]-s[w-1];_>o&&(o=_,a=(s[w]+s[w-1])/2)}const c=Array.from({length:gn},(w,_)=>o0(i,s,(a+_*r/gn)%r)),l=24,h=Array.from({length:l*2+1},(w,_)=>Math.exp(-.5*((_-l)/8)**2)),d=h.reduce((w,_)=>w+_,0),p=c.map((w,_)=>{let M=0,y=0;for(let P=0;P<h.length;P++){const E=c[(_+P-l+gn)%gn];M+=E.x*h[P],y+=E.z*h[P]}return{x:M/d,z:y/d}});p.push(p[0]);const f=a0(p),v=f.at(-1),g=gn/v,m=Array.from({length:gn},(w,_)=>o0(p,f,_/g)),u=m.map((w,_)=>{const M=m[(_+gn-1)%gn],y=m[(_+1)%gn];return Math.atan2(y.x-M.x,M.z-y.z)}),b=u[0],S=u.map((w,_)=>{if(_===0)return 0;const M=w-u[_-1];return Math.atan2(Math.sin(M),Math.cos(M))});for(let w=1;w<S.length;w++)S[w]+=S[w-1];const x=m[0],A=Math.cos(b),T=Math.sin(b),C=m.map(({x:w,z:_},M)=>{const y=M===0?S[gn-1]-Ho:S[M-1],P=M===gn-1?Ho:S[M+1],E=g*(w-x.x),R=g*(_-x.z);return{x:E*A+R*T,z:-E*T+R*A,y:0,heading:S[M],grade:0,k:(P-y)/2}});return C.push({...C[0],heading:Ho}),C}const Pc=M_();function b_(){const n=[];let t=0,e=0,i=0;for(let s=0;s<=gn;s++){const r=Pc[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-i>12||a&&!o)&&(i-t>=8&&Math.abs(e)>=.0022&&n.push({start:t,end:i+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),i=s)}return n}const y_=b_(),Bd=1800,l0=5.6,rr=4.8,S_=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],mr=S_.map(([n,t,e])=>({start:n,end:n+t,k:e*Math.PI/180/(t-19)}));function c0(n){for(const{start:t,end:e,k:i}of mr){if(n<=t||n>=e)continue;const s=Math.min(1,Math.min(n-t,e-n)/19);return i*s**2*(3-2*s)}return 0}function h0(n){return .005+.023*Math.sin(n/80)+.014*Math.sin(n/39)+.01*Math.cos(n/21)}function w_(){const n=[];let t=0,e=0,i=0,s=0;for(let r=0;r<=Bd;r++){n.push({x:t,y:e,z:i,heading:s,k:c0(r),grade:h0(r)});const a=h0(r+.5),o=1/Math.hypot(1,a),c=c0(r+.5)*o;t+=o*Math.sin(s+c/2),e+=o*a,i-=o*Math.cos(s+c/2),s+=c}return n}const T_=w_(),Ni=1500,Lc=1200,E_=3.9,He=(n,t,e)=>Math.min(e,Math.max(t,n)),A_=n=>n*n*(3-2*n),R_=3,d0=48,Vo=8.5,u0=.0015,f0=.25,zd=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],p0=[[104,126,100],[268,82,-44],[396,164,124]],Gd=[...p0,...p0.map(([n,t,e])=>[n+Lc/2,t,e])];function m0(n,t=!1){for(const[e,i,s]of t?Gd:zd){const r=Math.min(n-e,e+i-n);if(r<=0)continue;const a=Math.min(23,t?Math.round(i*.2):i*.2);return s*Math.PI/180/(i-a)*A_(Math.min(r/a,1))}return 0}function g0(n){return .071+.024*Math.sin(n/121)+.016*Math.cos(n/52)+.007*Math.sin(n/26)}function Hd(n=!1){const t=[];let e=0,i=0,s=0,r=0;for(let a=0;a<=(n?Lc:Ni);a++){const o=m0(a,n),c=n?0:g0(a);t.push({x:e,y:i,z:s,k:o,grade:c,heading:r});const l=n?0:g0(a+.5),h=1/Math.hypot(1,l),d=m0(a+.5,n)*h;e+=h*Math.sin(r+d/2),i+=h*l,s-=h*Math.cos(r+d/2),r+=d}return t}const Vd=Hd(),C_=Hd(!0);function Nr(n){return n==="east"?Pc:n==="bay"?C_:n==="rally"?T_:Vd}const P_=Vd[Ni].y;function Xn(n,t){const e=Nr(t),i=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(n/i):0,o=s?n-a*i:i-n,c=He(Math.floor(o),0,i-1),l=o-c,h=e[c],d=e[c+1],p=s?1:-1;return{x:h.x+(d.x-h.x)*l,y:h.y+(d.y-h.y)*l,z:h.z+(d.z-h.z)*l,heading:h.heading+(d.heading-h.heading)*l+(s?0:Math.PI)+a*Math.PI*2,grade:p*(h.grade+(d.grade-h.grade)*l),k:p*(h.k+(d.k-h.k)*l)}}function L_(n,t=0){const{chassis:e,mass:i}=n,s=Ba(n),r=i*e.yawRadius**2,a=He(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=n.grip*ks(n,Ns[t])*e.cornerGrip*(1265/i)**.275*Ns[t].grip,c=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*c,braking:Math.min(9.81*o,e.brakeForce/i)}}class I_{constructor(t,e,i=0,s=!0){N(this,"spec");N(this,"direction");N(this,"weather");N(this,"assisted");N(this,"loop");N(this,"lapLength");N(this,"length");N(this,"car");N(this,"setup");N(this,"phase","ready");N(this,"time",0);N(this,"progress",0);N(this,"offset",0);N(this,"headingError",0);N(this,"yaw",0);N(this,"lateral",0);N(this,"wheelAngle",0);N(this,"steering",0);N(this,"contact",0);N(this,"hits",0);N(this,"peakG",0);N(this,"vmax",0);N(this,"slide",0);N(this,"gas",0);N(this,"brake",0);N(this,"driftAngle",0);N(this,"drifting",!1);N(this,"driftPoints",0);N(this,"driftBonus",0);N(this,"line");N(this,"lock",0);N(this,"climbThrottle",1);N(this,"impacted",!1);N(this,"driftCornerMetres",0);N(this,"driftCorner",-1);N(this,"pullTime",0);N(this,"driftReady",!1);N(this,"counterTime",0);N(this,"scoring",!1);N(this,"eastSpeedPlan");N(this,"events",[]);N(this,"splits",[]);N(this,"turns");this.spec=t,this.direction=e,this.weather=i,this.assisted=s;const r=Ns[i],a=e==="rally"?.91:1;this.car=new Ko(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=L_(t,i),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?gn:e==="bay"?Lc:e==="rally"?Bd:Ni,this.length=this.lapLength*(this.loop?2:1);const c=(e==="east"?y_:e==="rally"?mr:(e==="bay"?Gd:zd).map(([l,h])=>{const d=e==="down"?Ni-l-h:l;return{start:d,end:d+h,k:Xn(d+h/2,e).k}})).map(l=>({...l,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(l.k))})).sort((l,h)=>l.start-h.start);this.turns=this.loop?c.concat(c.map(l=>({...l,start:l.start+this.lapLength,end:l.end+this.lapLength}))):c,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Ns[i].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),i=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs(Pc[a%this.lapLength].k);r=Math.min(r+2*s,i/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?Ni-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return Xn(this.progress,this.direction)}get total(){return this.time+this.hits*R_-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=Vo||this.driftCornerMetres>=d0&&mr[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=f0?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>u0?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),c=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),l=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[c]),h=this.car.speed>l*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(l,80):t.speed)*3.6),dist:Math.round(e)}}const i=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*i),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,i,s,r,a){const o=Math.sign(i),c=He(this.steering*2.2,-1,1),l=s&&e>6&&Math.abs(c)>.22,h=e>Vo&&Math.abs(i)>u0&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&c*o>.22:(!h||this.driftAngle*o<.09)&&(this.driftReady=!1),s||!this.driftReady||r*o>.1?this.counterTime=0:this.steering*o<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,p=l?c*(.31+a*.12):d?o*(.19+this.gas*.075):0,f=l?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(p-this.driftAngle)*(1-Math.exp(-t*f)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const i=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=He(e.brake,0,1),this.gas=He(e.gas,0,1)*(1-this.brake),this.steering+=(He(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=i.speed,o=this.phase==="running",c=this.direction==="rally",l=c&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&i.speed<11;this.climbThrottle=d?He(this.climbThrottle+(.15-i.slip)*t*2.8,.16,1):1;const p=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),f=this.assisted&&Math.abs(r.k)>.001?p:1,v=l?.17:0;if(i.update(t,{throttle:Math.min(this.gas*(l?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*f,v),lateral:this.lateral}),!o)return;if(c&&Math.abs(this.offset)>rr){const Y=He((Math.abs(this.offset)-rr)/(l0-rr),0,1);i.speed*=Math.exp(-t*(.24+.66*Y))}const g=(a+i.speed)*.5,m=this.setup,u=this.spec.chassis.wheelbase,b=m.grip/Math.hypot(1,r.grade),S=Ba(this.spec),x=c&&this.updateDrift(t,g,r.k,l,e.steer,S.rearTorque),A=He((i.accel+9.81*r.grade)/b,-1,1),T=A**2*(A<0?.9:.93-.39*S.rearTorque),C=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),w=b*Math.sqrt(Math.max(.085,1-T))*(1-i.slip*.21)*(C&&x?1.1:1),_=Xn(this.progress+Math.min(12,g*.24),this.direction),M=Math.min(.42,1.48*u*b/Math.max(145,g**2));let y=Math.tan(M*this.steering+this.driftAngle*.36)/u;if(this.assisted){const Y=_.k/(1-_.k*this.offset),Z=Math.max(5.6,g*.58),ht=Math.abs(e.steer)<.055?0:He(e.steer,-1,1),_t=this.line??this.offset,At=c&&(l||this.drifting),Xt=Math.min(g*.32,4.5)*ht*t*(At?.16:1),et=c?rr+.25:3.05;this.line=He(_t+Xt,-et,et);const z=(this.line-_t)/Math.max(.001,t*g),J=2.08*(this.line-this.offset)/Z**2+(1.33*z-2.28*this.headingError)/Z;y=Y+J}this.assisted&&c&&Math.abs(this.driftAngle)>.035&&(y+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=He(Math.atan(u*y),-.49,.49);const P=g*Math.tan(this.wheelAngle)/u,E=w/Math.max(g,.7),R=m.response*(1+g/99)*(1+Math.max(0,A)*(.24-.2*S.rearTorque));this.yaw+=(He(P,-E,E)-this.yaw)*(1-Math.exp(-t/R)),this.yaw=He(this.yaw,-E,E),this.lateral=g*this.yaw,this.slide=He(Math.max((Math.abs(P)-E)*g/b,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,i.speed);const D=g*Math.cos(this.headingError)/(1-r.k*this.offset),F=D/Math.hypot(1,r.grade);this.headingError=He(this.headingError+(this.yaw-r.k*F)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const V=c?l0:E_;if(Math.abs(this.offset)>V){const Y=Math.sign(this.offset);this.impacted||(i.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),i.speed*=Math.exp(-1.15*t),this.offset=Y*V,this.headingError=-Y*.082,this.yaw=r.k*i.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<V-.46&&(this.impacted=!1);if(this.scoring=!1,c&&C&&x&&!l&&this.gas>f0&&g>Vo&&this.contact===0&&Math.abs(this.offset)<rr-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const Y=mr.findIndex(({start:_t,end:At})=>this.progress>=_t&&this.progress<At);this.driftCorner!==Y&&(this.driftCorner=Y,this.driftCornerMetres=0);const Z=Math.min(D*t,d0-this.driftCornerMetres);this.scoring=Z>0;const ht=He((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=Z,this.driftPoints+=Z*(2+5*ht),this.driftBonus+=Z*(.007+.014*ht)}this.progress+=D*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(D,.001),this.progress=this.length,this.phase="finished");const k=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=k&&this.splits.push(this.time-(this.progress-k)/Math.max(D,.001))}}const ar=n=>{const t=Math.round(Math.max(0,n)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},Wd=n=>[Math.round((n.x*.7-n.z*.714)*.1),Math.round((n.z*.7+n.x*.714)*.1)],Wo={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function D_(n){const e=Nr(n).filter((a,o)=>o%5===0).map(Wd),i=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...i)-6,Math.min(...s)-6,Math.max(...i)-Math.min(...i)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const U_=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pSound"></button><button id="pPause" aria-label="一時停止">${Nd}</button><button id="pLeave">タイトル</button></div>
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
    <div class="p-chapter-buttons"><button id="pHome">タイトル</button><button id="pRead">漫画を読む</button><button id="pContinue">走行準備へ　›</button></div>
  </section></div>
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class N_{constructor(t,e,i){N(this,"view");N(this,"audio");N(this,"actions");N(this,"active",!1);N(this,"paused",!1);N(this,"page",document.createElement("section"));N(this,"run");N(this,"direction","up");N(this,"weather",0);N(this,"assist",!0);N(this,"budget",0);N(this,"acc",0);N(this,"keys",new Set);N(this,"touches",new Map);N(this,"padState",0);N(this,"padPresent",!1);N(this,"stageIndex",-1);N(this,"rallyBook",!1);N(this,"best",0);N(this,"bubbles");N(this,"dots");this.view=t,this.audio=e,this.actions=i,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=U_,H("#game").append(this.page),this.bubbles=new Dd(H("#pLive"),"road"),H("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(Od));const s=(r,a)=>{H("#p"+r).onclick=()=>{this.audio.unlock(),a()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),i.cars()});for(const[r,a]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=a,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Zt?this.official():this.brief()),s("Home",()=>this.exit()),s("Read",()=>Ca(this.rallyBook?"rally":"road",!0)),s("Continue",()=>{H("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Zt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const a=H("#p"+r);a.onpointerdown=o=>{o.button!==0||this.paused||(o.preventDefault(),a.setPointerCapture(o.pointerId),this.touches.set(o.pointerId,r),r==="Gas"&&this.start())},a.onpointermove=o=>{if(!this.touches.has(o.pointerId))return;const c=a.parentElement.getBoundingClientRect(),l=(o.clientX-c.left)/c.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&o.clientY<c.top+c.height*.09){this.touches.set(o.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(o.pointerId,h?l<.45?"Left":l>.55?"Right":"":l<.46?"Brake":"Gas")},a.onpointercancel=a.onpointerup=a.onlostpointercapture=o=>{this.touches.delete(o.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const a=r.code;if(!H("#pBrief").hidden){if(a==="Tab"){r.preventDefault();const o=["#pHome","#pRead","#pContinue"],c=o.findIndex(l=>H(l)===r.target);H(o[(c+(r.shiftKey?2:1))%3]).focus({preventScroll:!0})}a==="Escape"&&this.exit(),a==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),H("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(a)&&!(a==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(a==="KeyR")return this.retry();if(a==="KeyM")return this.sound();if(a==="KeyP"||a==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Zt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){a==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(a),["Space","KeyW","ArrowUp","Enter"].includes(a)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get book(){return this.rallyBook?nc:ic}get progress(){return this.rallyBook?Zl():F0()}get stage(){return $t?this.book[this.stageIndex]:void 0}bestKey(){return Jl(["nr-pass-v1",$t?"story":"free",at.car,this.direction,this.weather,+this.assist].join("-"))}sound(){this.actions.sound(),H("#pSound").innerHTML=Fa(at.muted),H("#pSound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=$t&&t==="rally",this.stageIndex=$t?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??($t?0:Zi().weather),this.active=!0,this.reset(),$t&&this.brief()}tune(){this.clear(),this.page.hidden=!0,_r(!1),this.actions.tune()}official(){_r(!1),this.reset()}setup(){if(Zt)return this.tune();if($t&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,i=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");H("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${i}</div>
      <b>${t?Wo[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+he.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${vn(at.car).name}　/　所有 ${at.collection.length} 台　　所持金 ¥${at.cash.toLocaleString("ja-JP")}</div>`,H("#pBrief").hidden=!1,H("#pContinue").focus({preventScroll:!0}),Ca(this.rallyBook?"rally":"road")}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),H("#pBrief").hidden=!0,H("#pChapter").hidden=!t,H("#pLeave").textContent=H("#pExit").textContent=Zt?"本番に戻る":"タイトル",H("#pAgain").textContent=Zt?"再試走":"リトライ",H("#pCars").disabled=Zt,H("#pTune").textContent=Zt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,H("#pDrift").hidden=H("#pHand").hidden=!e,H(".p-course").hidden=!!t||this.rallyBook,H("#pWeather").hidden=!!t,t&&(H("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Zt&&t&&(H("#pChapter").textContent="試走中　／　賞金・記録なし"),H("#pSetup").textContent=Zt?"チューニング":t?"走行準備へ":"コース設定",H("#pAgain").hidden=!1,H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!0,H("#pLive").hidden=H("#pDialog").hidden=H("#pPause").hidden=!0,H("#pLeave").hidden=H("#pStart").hidden=!1,this.acc=0,this.budget=1;const i=this.run=new I_(Hn(at.tuning,vn(at.car)),this.direction,this.weather,this.assist);H("#pMap").innerHTML=D_(this.direction),this.dots=this.page.querySelector("#carDot"),H("#pTitle").textContent=(Zt?"試走　":"")+Wo[this.direction],H("#pMode").textContent=(Zt?"試走　":$t?"":"練習　")+(e?"RALLY SS　 /　1.80 km":i.loop?"CIRCUIT　 /　"+(i.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[a,o]of[["Hill",!i.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])H("#p"+a).setAttribute("aria-pressed",String(o));H("#pCredit").hidden=this.direction!=="east",H("#pDirection").hidden=i.loop||!!t||e;const s=i.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}H("#pSound").innerHTML=Fa(at.muted),H("#pSound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ"),H("#pCars").textContent=s.name+(Zt?"":"　›"),H("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+Oa(s).toFixed(2)+" kg/HP　回頭 "+Math.round(i.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",H("#pBest").textContent="BEST　"+(this.best?ar(this.best):"—"),H("#pRoute").textContent=(e?"RALLY SS":i.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+he.weather[this.weather].name,H("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(P_)+" m",H("#pWeather").textContent="天候　"+he.weather[this.weather].name+" ›",H("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",i.loop),H("#pClock").textContent=ar(0),this.pin(this.page.querySelector("#destination"),r||e?i.lapLength:0),this.update()}help(){if(this.direction==="rally"){H("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}H("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!H("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),H("#pStart").hidden=H("#pLeave").hidden=!0,this.page.classList.add("live"),H("#pLive").hidden=H("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){this.clear(),!(this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")&&(this.paused=!0,this.audio.pause(!0),H("#pDialog").hidden=H("#pResume").hidden=!1,H("#pSummary").innerHTML="<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2>")}resume(){this.audio.pause(!1),this.paused=!1,H("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,i=this.stage,s=!!i&&Ou(i,t);this.audio.beep(i&&!s?"lose":"win");const r=!Zt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?at.rallyChapter++:at.roadChapter++);const a=$t&&!Zt?he.rewards[this.direction]+(t.hits===0?he.rewards.clean:0)+(r?i.bonus:0):0;i&&this.progress>this.stageIndex&&(H("#pAgain").hidden=!0,H("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),at.cash+=a;const o=Zt?U0(this.bestKey(),t.total):null;let c=Zt||Vn();if(e&&!Zt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{c=!1}H("#pDialog").hidden=!1,H("#pResume").hidden=!0;const l=Zt?o:this.best,h=c?l?(Zt?"前回の試走比　":"前のベスト比　")+(t.total>=l?"+":"−")+Math.abs(t.total-l).toFixed(3)+" 秒":Zt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",p=t.splits.map((m,u)=>`<span>${t.loop?"L":"S"}${u+1} <b>${(m-(t.splits[u-1]||0)).toFixed(2)}</b></span>`).join(""),f=d&&t.driftPoints<(i?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",v=Zt?"試走結果　／　賞金・章・本番記録に影響なし":$t?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",g=i?(s?Zt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+i.goal:"";H("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Zt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${Wo[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${he.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${ar(t.total)}</h2>
        <b class="${l&&t.total<l?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${ar(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${p}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${v}</span></div>
      <div class="p-hint">${f}</div>
    </section>`}pin(t,e){const[i,s]=Wd(Nr(this.direction)[Math.round(e)]);t.setAttribute("cx",String(i)),t.setAttribute("cy",String(s))}update(){const t=this.run,e=t.at,i=t.car,s=(c,l)=>{const h=H("#p"+c);h.textContent!==l&&(h.textContent=l)};if(this.pin(this.dots,t.position),H("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t);const r=t.bend,a=t.advice,o=a.brake;if(H("#pNavi").classList.toggle("braking",o),s("Navi b",r?r.k>0?"↱":"↰":"⚑"),s("Navi span",r?(o?"ブレーキ":a.dist?a.dist+" m":"旋回中")+"　"+a.limit+" km/h":"FINISH"),s("Clock",ar(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const c=t.driftCue,l=c==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=c==="counter"||c==="pull"?l>0?"right":"left":"";this.page.dataset.cue!==c&&(this.page.dataset.cue=c),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=l>0?"右":"左",p=c==="pull"?d+" ＋ サイド":c==="counter"?d+"へ切り返す":c==="power"?"アクセル ON":c==="score"?"加点中":"";s("Drift label",p||"DRIFT"),H("#pDrift").classList.toggle("on",c==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),H("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+i.gear),s("Speed",String(Math.round(i.speed*3.6))),H("#pRev i").style.width=Math.min(100,100*i.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(p=>!!p&&p.connected&&p.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=p=>t?.buttons[p]?.value||0,i=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=i&~this.padState;this.padState=i,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(p,...f)=>f.some(v=>this.keys.has(v))||Array.from(this.touches.values()).includes(p),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),c=r("Slide"),l=this.direction==="rally"&&(c||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=c||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[p,f]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",l]])H("#p"+p).classList.toggle("held",f);return{gas:h,brake:d,steer:o,handbrake:l}}frame(t){const e=H("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},i=this.run,s=!this.paused&&(i.phase==="running"||i.phase==="countdown");if(s){this.acc+=t;const c=Math.ceil(-i.time);for(;this.acc>=1/120;)i.step(1/120,e),this.acc-=1/120;c>0&&Math.ceil(-i.time)<c&&this.audio.beep(i.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||i.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&i.progress===i.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(i,a,s),!s)return;if(this.update(),i.progress===i.length)return this.finish();const o=i.car;this.audio.update({spec:o.spec,rpm:o.rpm,speed:o.speed,throttle:i.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{gravel:i.direction==="rally",drift:Math.abs(i.driftAngle),lateral:i.lateral,brake:i.brake,slide:i.slide,weather:i.weather}})}}function Xd(){const n=new Float32Array(13800);for(let s=0;s<n.length;s++)n[s]=Math.random();const t=new Ce;t.setAttribute("position",new hn(n,3));const e=new Ze({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0}},vertexShader:`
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
    }`}),i=new xd(t,e);return i.frustumCulled=!1,i.renderOrder=7,i}function F_(n){const t=fe(1024,256,e=>{const i=e.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#111218"],[.16,"#2c2c31"],[.31,"#333539"],[.64,"#34363a"],[.75,"#292b31"],[.82,"#3a3b40"],[.89,"#27292e"],[1,"#14151a"]])i.addColorStop(a,o);e.fillStyle=i,e.fillRect(0,0,1024,256);const s=(a,o,c,l)=>{e.fillStyle="#101117",e.fillRect(a,o,c,l),e.fillStyle="#54555a",e.fillRect(a,o+l,c,1.15)},r=n==="race"?[87,137]:n==="wet"?[56,84,112,140,168]:n==="snow"?[79,144]:n==="sport"?[64,104,130,163]:[64,94,126,156];for(const a of r)s(0,a,1024,n==="race"?3:n==="wet"?10:6);for(const a of[201,206,239,249])s(0,a,1024,1.7);for(let a=-2;a<66;a++){const o=a*16;if(n!=="race"){if(n==="snow"){for(const c of[0,7]){e.lineWidth=c===0?4:1.2,e.strokeStyle="#0d0e12",e.beginPath();for(let l=0;l<20;l++)e.lineTo(o+c+3*(l%2)+.105*Math.abs(10-l)**2,36+8*l);e.stroke()}continue}for(const c of[-1,1]){if(n==="sport"&&c===-1&&a%2===0)continue;const l=c===1?158:68;e.beginPath(),e.moveTo(o+7,l-c*21),e.lineTo(o+1,l),e.lineTo(o-1,l+c*15),e.lineTo(o+5,l+c*35),e.lineWidth=n==="wet"?6:3.8,e.strokeStyle="#101118",e.stroke(),e.lineWidth=1,e.strokeStyle="#020309",e.stroke()}a%2===0&&(e.beginPath(),e.moveTo(o,94),e.lineTo(o+10,108),e.lineTo(o,126),e.strokeStyle="#191b20",e.lineWidth=3,e.stroke())}}e.textAlign="center",e.font="italic 900 24px Arial";for(let a=0;a<2;a++){const o=124+512*a;for(const[c,l]of[[-1,"#101217"],[1,"#77777a"],[0,"#42444b"]])e.fillStyle=l,e.fillText("AXION",o,232+c),e.fillText(n==="race"?"RACE":n==="wet"?"RAIN":n==="snow"?"SNOW":n==="sport"?"SPORT":"RADIAL",o+256,232+c);for(let c=0;c<2;c++)for(let l=0;l<17;l++)e.fillStyle=l%2?"#24262b":"#4a4c52",e.fillRect(o+97+4*l+c*256,218,2,9)}});return t.flipY=!1,t.wrapS=ti,t.anisotropy=2,t}function qd(n,t){const e=[0,.08,.151,.228,.66,.752,.814,.917,1],i=n.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,t>0?1-i.getX(s):i.getX(s),e[s%e.length])}const v0=new Map;function $d(n){const t=Fe.tires.find(i=>i.pattern===n)?.id??"stock";let e=v0.get(t);return e||(e=F_(t),v0.set(t,e)),e}function Yd(){return new Ze({side:ln,uniforms:{rubber:{value:$d()},studio:{value:!1}},vertexShader:`
    varying vec2 st;
    varying vec3 wn,wp;
    void main(){
      st=uv;
      wn=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
      vec4 pos=modelMatrix*vec4(position,1.);
      wp=pos.xyz;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,fragmentShader:`
    varying vec2 st;
    varying vec3 wn,wp;
    uniform bool studio;
    uniform sampler2D rubber;
    void main(){
      vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
      if(dot(N,V)<0.)N=-N;
      float sheen=pow(1.-clamp(dot(N,V),0.,1.),3.);
      float h=smoothstep(.002,.239,wp.y);
      vec3 t=texture2D(rubber,st).rgb;
      float lambert=.33+.40*max(N.y,0.)+.23*abs(N.x);
      float edge=smoothstep(.76,.88,st.y)*(1.-smoothstep(.89,.97,st.y));
      vec3 c=(t*lambert*(studio?.967:.825)+vec3(.50,.64,.85)*(.02*sheen+.007*edge))*(.26+.74*h);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`})}const Vl={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function k_(n){const{square:t,hatch:e,low:i}=n;return It(16777215,fe(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,c)=>r.addColorStop(c/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),n.vintage){const o=n.id==="shiden"||n.id==="kiri"?2:1;for(let c=0;c<o;c++){s.fillStyle="#141827",s.fillRect(403/o*c+5,9,403/o-4,110);const l=n.id==="nagi",h=s.createLinearGradient(0,16,0,112);(l?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,p)=>h.addColorStop(p/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=l?"#ff8211":"#ffeab3",s.fillRect(403/o*c+16,21,403/o-27,85),s.fillStyle=l?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(c+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let c=0;c<512;c+=8)s.fillRect(c,0,2,128);return}if(n.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=n.id==="guren"?4:n.id==="tsuki"?2:3;for(let c=0;c<o;c++){const l=320/o,h=76+c*l;s.fillStyle="#183652",s.fillRect(h,12,l-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,l-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,l-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(n.id==="sora"||n.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=i?3:2;for(let o=0;o<a;o++){const c=16+404*(o+.5)/a,l=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(c-l,11,l*2,104,t?7:39),s.fill(),s.save(),s.translate(c,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([p,f])=>d.addColorStop(+p,String(f))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function O_(){const n=fe(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return It(16777215,n)}function Ta(n,t,e,i,s,r=.012){st(n,e,13,6,i);for(const a of[0,1,2,3])st(n,t,11,3,(c,l)=>{const h=(l-.3)*r*1.5;let[d,p]=[[c,-h],[1+h,c],[c,1+h],[-h,c]][a];return xt(i(d,p),0,0,s*(.002+.013*Math.sin(Math.PI*l)))})}function B_(n,t,e,i){const{snout:s,modern:r,gt:a,id:o,open:c,hatch:l,square:h,vintage:d,low:p,touring:f}=t,{paint:v,metal:g,trim:m,smoke:u}=e,b=o==="guren"||o==="enrai"||o==="hayate",S=o==="ibuki",x=o==="hakurei"||o==="kagero",A=(T,C)=>{const w=T*2-1,_=b?.496+.102*Math.sin(C*2.68):f?.491-.084*C:c?.455-.113*(1-C)**2:x?.552-.069*C:l?.406+.082*C:.518-.046*C,M=b?.015*w*w:c?.058*w*w:.006*w*w,y=b?.176:x?.19:.204,P=b?.511:c?.467:x?.456:d?.388:.43;return s(_*w*(1-(c?.128:.044)*(2*C-1)**6),j(y,P,C)+M*(1-.63*C),.018)};Ta(n,a||c?m:v,i,A,-1,.031);for(let T=0;T<(d?3:5);T++)st(n,b?u:m,16,1,(C,w)=>xt(A(C,.146+.138*T+.028*w),0,0,-.011));if(!p&&!b){const T=(C,w)=>{const _=Vl[o]?Vl[o][0]-.064:S?.307:f?.285:x?.244:l?.189:.246;return s((2*C-1)*(_+.041*w),.535+(f?.148:h?.124:.092)*w,.013)};if(Ta(n,f?g:m,i,T,-1,.062),f&&!d)for(let C=0;C<10;C++)st(n,g,2,4,(w,_)=>xt(T(.055+C*.097+.009*w,_),0,0,-.009));for(const C of[-1,1])W(n,g,.014*C,.587,-2.152,.018,.068,.021,.005).rotation.z=C*-.46}for(const T of[-1,1]){const C=(w,_)=>{const M=b?j(.555+.119*_,.922-.022*_,w):c?j(.563+.089*_,.814+.036*_,w):j(.578+.039*_,.866-.027*_,w),y=b?.181+.241*_+.061*w:S?.211+.234*_:.23+.158*_+.026*w;return s(T*(M-.018*(2*w-1)*(2*_-1)**4),y,.019)};if(Ta(n,b?m:v,i,C,-1,.052),b||r||c)for(let w=0;w<(c?1:3);w++)st(n,w===2&&r?g:m,9,3,(_,M)=>xt(C(_,(c?.54:.22+w*.256)+.069*M),0,0,-.015-.022*M));else{const w=S?.076:d?.035:.042,_=C(.522,.481);for(const[M,y]of[m,g,u].entries()){const P=Ut(n,new Ln(w*(1-M*.143),16,9),y,...xt(_,0,0,.008-M*.011));P.scale.z=.52}}(a||r)&&st(n,m,16,5,(w,_)=>s(T*(.451+.534*w),.12+.046*_+.06*w**4,.045+.009*Math.sin(_*Math.PI)))}if(st(n,m,34,3,(T,C)=>s((2*T-1)*.99,.122+.036*C,a?.042:.017)),h&&!t.design)for(const T of[-1,1])for(let C=0;C<4;C++)st(n,m,4,2,(w,_)=>xt(t.top(T*(.23+w*.23),-1.57+C*.08+_*.046),0,.006))}function z_(n,t,e,i,s,r,a,o){const c=(l,h)=>{for(let d=1;d<h.length;d++){const[p,f]=h[d-1],[v,g]=h[d];st(n,l,24,1,(m,u)=>{const b=Math.PI*m*2,S=r*j(p,v,u);return[e+S*Math.cos(b)*a,i+S*Math.sin(b),s+j(f,g,u)+.011*Math.sin(b)]})}};c(t.trim,[[.91,-.176],[1,-.031]]),c(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),c(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),o&&c(t.smoke,[[1.006,-.029],[1.007,-.012]])}function G_(n,t,e,i){const{id:s,modern:r,gt:a,tail:o,touring:c,vintage:l,hatch:h}=t,{metal:d,trim:p,paint:f,black:v,light:g}=e,m=s==="guren"||s==="enrai",u=m||s==="hayate"||s==="tsuki",b=s==="guren",S=s==="momo",x=!S&&!l&&(r||m||t.gold||s==="homura"||s==="yoimi"),A=b?.046:r?.048:a?.061:l?.037:.049,T=l?.158:u?.212:.165,C=S?.08:b?.625:c?.637:u?.653:.591;if(u||S){const w=y=>{const P=Math.abs(y);return m?.26+.125*P**2+.095*P**8:r?.219+.144*P*P:S?.298-.106*P*P:.205+.082*P*P},_=(y,P)=>{const E=y*2-1;return o(E*(.946-.026*P),j(.114,w(E),P),.018)};st(n,p,38,9,_),ct(n,v,38,.007,y=>_(y,1)),(m||s==="hayate")&&(ct(n,f,34,.009,y=>xt(_(y,.917),0,0,.006)),W(n,v,0,.18,2.206,.205,.07,.019,.008),S||W(n,g,0,.193,2.223,.145,.035,.013,.004));const M=S?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const y of M)st(n,p,10,5,(P,E)=>{const R=Math.PI*2*P;return[y*(1.158-.158*E)+.011*Math.sin(R),.086+E*(m?.149:.119),2.164+.126*Math.cos(R)-.026*E]})}(c||l)&&ct(n,d,39,.007,w=>o((w*2-1)*.969,.538,.01));for(const w of[-1,1]){if((!h||r)&&!l){const P=(E,R)=>{const D=m?.638+.215*E:.585+.224*E;return o(w*D,(m?.448:r?.386:.324)+.026*R+(m?.029:.008)*E,.023)};if(m){const E=(R,D)=>o(w*(.596+.263*R+.035*D),.361+(m?.143:.115)*D+.027*R,.018);Ta(n,p,i,E,1,.053);for(let R=0;R<2;R++)st(n,p,8,2,(D,F)=>xt(E(D,.216+R*.221+F*.075),0,0,.016))}st(n,v,10,2,P),st(n,g,9,1,(E,R)=>xt(P(.047+.911*E,.164+.67*R),0,0,.003))}if(!S&&w>0&&!x)continue;const _=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,M=b?.147:A*_+.026,y=w*C;st(n,v,26,3,(P,E)=>{const R=2*Math.PI*P,D=y+Math.cos(R)*M*E;return o(D/(t.square?.904:.879),T+Math.sin(R)*(A+.026)*E,.025)});for(const P of b?[-.065,.065]:[0])z_(n,e,y+P,T,o((y+P)/.901,T)[2]+.085,A,_,m||a)}return{x:-C,y:T,twin:x||S}}function H_(n,t,e){const{id:i,open:s,top:r,tail:a,side:o,snout:c,vintage:l,modern:h,wb:d,front:p,hatch:f}=t,{paint:v,trim:g,metal:m,black:u,smoke:b,light:S}=e,x=-1,A=d+.294;ct(n,g,24,.0029,w=>{const _=w*2*Math.PI,M=y=>l?Math.sign(y)*Math.abs(y)**.48:y;return xt(o(x,A+.099*M(Math.cos(_)),.742+.066*M(Math.sin(_))),-.006)});for(const w of[-1,1]){ct(n,g,12,.003,M=>xt(o(w,j(-1.836,-1.582,M),.548+M*.053),w*.004));const _=o(w,-.985,.659);h?W(n,m,1.026*w,.91,-.764,.115,.012,.019,.005).rotation.y=w*.245:(W(n,g,..._,.025,.041,.093,.012),W(n,l?It(13986069):m,...xt(_,.011*w),.015,.028,.077,.009)),f&&ct(n,g,23,.004,M=>a(w*(.582+.112*M),.569+M*.331,.006))}const C=i==="fuji"||i==="shiden";if(s){st(n,g,28,13,(w,_)=>xt(r((2*w-1)*(.92-.14*_**5),j(p+.052,.743,_)),0,.009)),W(n,u,0,.914,.184,1.308,.069,.858,.033),W(n,g,0,.941,p+.131,1.25,.067,.139,.024);for(const w of[-1,1])W(n,g,w*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,W(n,u,w*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,W(n,v,w*.369,1.079,.457,.27,.042,.039,.009),ct(n,i==="reika"?g:m,22,.026,M=>[w*.365+.183*Math.cos(M*Math.PI),.927+.312*Math.sin(M*Math.PI),.512]),st(n,b,8,14,(M,y)=>xt(r(w*j(.991,.804,y),j(-1.035+.725*y,p+.044,M)),w*.013,.014)),Ut(n,new Ln(1,18,8),i==="reika"?v:g,w*.365,.88,.694).scale.set(.238,.149,.323);ct(n,g,24,.024,w=>xt(r((2*w-1)*.802,p+.029),0,.014)),ct(n,S,12,.012,w=>xt(r((2*w-1)*.249,.928),0,.012))}if(l){const w=i==="kiri",_=C?m:g;for(const M of[-1,1]){const y=d-t.archR-.002,P=d+t.archR+.002;for(const[E,R]of[[-1.84,-P],[-y,y],[P,1.84]]){const D=(F,V,k,Y)=>st(n,F,21,4,(Z,ht)=>xt(o(M,j(E,R,Z),j(V,k,ht)),M*Y*(1-.97*Math.pow(Math.abs(j(E,R,Z))/1.84,40))));w&&D(g,.145,.438,.013),D(g,w?.428:.405,w?.479:.467,.02),D(_,.445,.454,.023),(i==="shiden"||w||i==="anzu")&&D(w?g:m,.49,.508,.012),w&&E===-y&&D(g,.126,.239,.047)}if(i==="shiden"||i==="kiri")for(let E=0;E<4;E++)st(n,g,7,3,(R,D)=>{const F=j(.63,1.027,R)-.243*D;return xt(r(M*(.97-.032*E-.022*D),F-.07*E),M*.025,.012)})}if(!e.panels)for(const M of[a,c]){const y=(P,E,R,D)=>st(n,P,70,6,(F,V)=>xt(M(F*2-1,j(E,R,V),D),.003*(F*2-1)));y(g,.411,.479,.012),y(_,.452,.468,.016),w&&y(g,.145,.441,.009)}if(C&&!e.panels){for(let M=0;M<3;M++)st(n,m,12,1,(y,P)=>c((2*y-1)*.232,.546+M*.036+.01*P,.021));ct(n,m,36,.009,M=>a((M*2-1)*.97,.559,.013))}if(i==="nagi"){const M=It(15006207);for(const y of[-1,1]){const P=.556*y;W(n,g,P,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,W(n,v,P,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,W(n,m,P,.839,-1.903,.305,.124,.033,.011),W(n,M,P,.839,-1.926,.273,.097,.019,.008)}for(let y=0;y<8;y++){const P=.528+.135*y;st(n,g,22,3,(E,R)=>xt(r((2*E-1)*.733,P+R*.098),0,.028+.009*R))}for(const y of[-1,1])ct(n,g,20,.014,P=>xt(r(.733*y,.528+1.044*P),0,.03))}}if(i==="seto")for(const w of[-1,1]){ct(n,m,28,.021,_=>xt(r(w*.656,j(-.54,1.348,_)),0,.016+.075*Math.sin(_*Math.PI)**.4));for(const _ of[-.491,.453,1.29])W(n,g,...r(w*.656,_),.067,.123,.142,.015)}if(i==="ibuki"){W(n,v,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,W(n,g,0,.88,-1.71,.61,.087,.032,.012);for(const w of[-.228,-.075,.075,.228])W(n,u,w,.881,-1.731,.135,.066,.012,.004)}if(i==="enrai"){st(n,g,32,12,(w,_)=>xt(r((2*w-1)*(.667+.077*_),j(-1.84,-1.142,_)),0,.008));for(const w of[-1,1])for(let _=0;_<4;_++){const M=-1.65+.091*_;st(n,u,8,3,(y,P)=>xt(r(w*(.256+.295*y),M+.051*P-.047*y),0,.017)),st(n,g,8,1,(y,P)=>xt(r(w*(.256+.295*y),M+.026*P-.047*y),0,.026+.015*P))}}if(h||i==="enrai"){for(const w of[-1,1]){if(i==="enrai"){const _=(M,y)=>{const P=.583+.227*M+.103*(1-y),E=.321+.236*y+.075*M-.051*M*(1-y);return xt(o(w,P,E),w*(.011+.046*y*M))};st(n,g,16,8,_),ct(n,v,18,.018,M=>_(M,1)),ct(n,v,12,.015,M=>_(1,M));for(let M=0;M<3;M++)st(n,u,9,3,(y,P)=>xt(_(y,.21+.196*M+.079*P),w*(.005+.013*P)))}else if(i==="guren"||i==="tsuki"){const _=(M,y)=>xt(o(w,-.859+M*(i==="tsuki"?.342:.214)+.026*y,.674+.045*y-.024*M+.01*y*M),w*.016);st(n,g,12,5,_),ct(n,m,13,.006,M=>_(M,.922)),ct(n,b,13,.006,M=>_(M,.415))}t.gt&&st(n,g,20,4,(_,M)=>xt(o(w,(_*2-1)*(d-.391),.113+.068*M+.105*M*_**6),.06*w)),i==="guren"&&st(n,v,16,1,(_,M)=>xt(o(w,(_*2-1)*.89,.119+.012*M),.064*w))}t.gt&&st(n,g,34,5,(w,_)=>c((2*w-1)*.98,.106+.043*_,.048)),!f&&!s&&st(n,g,14,6,(w,_)=>{const M=w*Math.PI*2;return[.037*Math.sin(M)*(1-_),t.roof-.043+.107*_,t.rear-.124+.135*Math.cos(M)*(1-_)+.087*_]}),(i==="guren"||i==="tsuki")&&st(n,S,28,2,(w,_)=>a((2*w-1)*.298,.699+_*.014,.022))}}function V_(n,t,e){const{front:i,rear:s,rearBase:r,roof:a,top:o,glassInset:c,doors:l,hatch:h,vintage:d,touring:p,modern:f}=t,{paint:v,trim:g,metal:m,black:u,window:b,backlight:S}=e,x=c+.012,A=.992,T=(E,R)=>E?r-.025-.065*R*R:-1.111+.078*R*R,C=(E,R)=>E?s-.069*R*R:i+.076*R*R,w=E=>j(x-.012,x-.046,E),_=p||d,M=(E,R,D=.009)=>ct(n,E,24,D,R);for(const E of[!1,!0]){const R=E?1:-1,D=w(0),F=T(E,1),V=(k,Y)=>{const Z=2*k-1;return o(w(Y)*Z,j(T(E,Z),C(E,Z),Y))};st(n,v,52,19,(k,Y)=>{const Z=2*k-1;return o(Z,j(R*1.84,T(E,Math.min(1,Math.abs(Z)/D)),Y))}),st(n,E?S:b,28,12,V),M(g,k=>V(k,0),.016),M(g,k=>V(k,1),.013);for(const k of[-1,1])st(n,v,5,14,(Y,Z)=>o(k*j(w(Z),x,Y),j(F,C(E,1),Z))),M(g,Y=>V((k+1)/2,Y),.009),_&&M(m,Y=>xt(V((k+1)/2,Y),.009*k,.005),.004);if(E)h&&(ct(n,g,12,.012,k=>xt(V(.426+.321*k,.108+.058*k),0,.007,.016)),W(n,g,...xt(V(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const k of[0,.418])ct(n,g,12,.008,Y=>xt(V(.037+k+Y*.401,.049+.053*Y),0,.008)),ct(n,g,6,.01,Y=>xt(V(.095+k+Y*.226,.017+.066*Y),0,.007))}const y=w(1);st(n,v,38,17,(E,R)=>{const D=x*(2*E-1),F=Math.min(1,Math.abs(D)/y);return o(D,j(C(!1,F),C(!0,F),R))});for(const E of[-1,1]){const R=T(!1,1),D=T(!0,1),F=Z=>j(-.946,i+.141,Z)+.063*Z**6,V=Z=>j(Math.min(D-(l?.127:.2),h?1.58:l?1.26:1.118),s-(h?.066:.142),Z)-.066*Z**6,k=(Z,ht)=>o(E*j(A,x,ht),Z),Y=(Z,ht)=>k(j(F(ht),V(ht),Z),ht);st(n,b,31,12,Y),st(n,v,5,14,(Z,ht)=>k(j(R,F(ht),Z),ht)),st(n,v,12,14,(Z,ht)=>k(j(V(ht),D,Z),ht)),st(n,v,33,2,(Z,ht)=>o(E*j(A,1,ht),j(R,D,Z)));for(const Z of[0,1])M(g,ht=>Y(Z,ht),.014),M(g,ht=>Y(ht,Z),.013),_&&M(m,ht=>xt(Y(ht,Z),E*.012,.006),.006);for(const Z of l&&h?[.062,.987]:l?[.062]:[.516]){const ht=(_t,At)=>xt(k(Math.min(V(At)-.008,Z+At*(l?.044:-.094))+(_t-.5)*(l?.107:.058),At),E*.008,.004);(l||h||d||s>.56)&&(st(n,g,2,13,ht),M(u,_t=>xt(ht(.48,_t),.004*E),.004))}M(g,Z=>xt(o(E*j(.778,.885,Z),j(r,1.829,Z)),0,.004),.0034),e.panels||M(g,Z=>xt(o(E*j(.612,.772,Z),j(-1.84,-1.041,Z)),0,.004),.0038)}const P=a-.414;W(n,u,0,.743,.082,1.449,.108,2.26,.037),W(n,g,0,.814,-.781,1.316,.119,.418,.047),W(n,u,.34,.866,-.649,.435,.092,.152,.044),W(n,g,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),W(n,u,0,a-.164,i-.038,.243,.068,.045,.014),W(n,u,0,a-.111,i-.042,.021,.11,.023);for(const E of[-1,1]){W(n,g,E*.355,P+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const R of[-1,1])W(n,g,E*.355+R*.185,P+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const R of[-1,1])W(n,m,E*.355+R*.067,P+.197,.174,.011,.095,.011);W(n,g,E*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,W(n,u,E*.728,.782,0,.071,.133,1.829),l&&W(n,g,E*.36,a-.327,.897,.227,.178,.122,.041)}(f||p)&&W(n,u,0,.91,-.723,.253,.114,.055,.009)}function W_(n,t,e){const{paint:i,trim:s,smoke:r,black:a}=e,{id:o,year:c}=t,l=Ur[o],h=Cc[o],d=c<1990,p=c>=2010,f=o==="wakaba"||h?.kind==="hatch"||h?.kind==="wagon",v=o==="hakurei"||d&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||h?.kind==="open"||h?.kind==="fastback"&&!v,m=o==="raijin",u=h?.kind==="open",b=h?.kind==="sedan"||h?.kind==="wagon"||o==="hayate",S=1.84,x=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",A=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),T=o==="nagi"||o==="homura"||o==="reika",C=A||o==="kiri"||o==="hayate"||o==="shiden",w=p&&!u?.032:A?.02:0,_=A?.02:p?.013:C?.008:0,M=h?.scale??(f?[.874,1,.907]:v?[.918,1,1.039]:g?[.917,1,.98]:m?[.911,1,1.018]:[.905,1,1.01]),y=t.chassis.wheelbase/(2*M[2]),P=M[1]/M[2],E=Se([[-1.84,l?.front??(T?.693:v?.755:p?.729:.708)],[-1.39,p||A?.818:.787],[-.83,.813],[.1,p&&!u?.848:.816],[.72,p?.904:A?.87:.849],[1.34,(p?.929:d?.856:g?.9:.872)+w],[1.84,l?.rear??(f?.907:v?.886:g?.853:.876)+w]]),[R,D,F,V]=h?.cabin??[v?-.54:f?-.58:g?-.286:-.404,f?1.202:v?.7:g?.388:m?.532:.581,f?1.818:v?1.398:g?1.746:m?1.612:1.573,f?1.432:v?1.362:g?1.232:m?1.29:1.313],k=V+(f?.019:T?.014:A?.012:0),Y=d?.843:p?.874:.858,Z=Se([[-1.84,E(-S)+.028],[-1.35,.812],[-1.13,Y],[j(-1.13,R,.192),j(Y,k,.17)],[j(-1.13,R,.79),j(Y,k,.78)],[R,k-(d?.029:.066)],[j(R,D,.49),k],[D,k-(d?.022:.039)],[j(D,F,.216),j(k,E(F)+.045,.224)],[j(D,F,.834),j(k,E(F)+.045,.856)],[F,E(F)+.048],[1.84,E(S)+.032]]),ht=Se([[-1.84,.872],[-1.34,(d?.929:.945)+_*.82],[-.78,.9],[-.06,.891],[.63,.916+_*.41],[y,(p&&!f?1.008:g?.992:f?.935:.97)+_],[1.84,(v?.927:.894)+_*.95]]),_t=Se([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),At=t.wheelRadius/M[1],Xt=At,et=At+(x||f||d?.051:.039),z=et*P;function J(rt,Et){const lt=Math.abs(Math.abs(rt)-y),Dt=E(rt),te=Dt-(p?.132-.042*rt:.093),kt=(p?.023:.012)*Math.exp(-(((Et-te)/.035)**2)),U=(A?.023:p?.018:d?.005:.009)*(1-Le(.57,1.05,Math.abs(rt)))*Math.exp(-(((Et-.377-.057*rt)/.133)**2)),L=(p?1.4:d?.52:1)*Le(.26,.65,Et)*(1-Le(.29,.655,lt))*(v?.018:.028);return ht(rt)+_t(Et)*(d?.58:1)+L+kt-U-(v?.041:.061)*Le(Dt-.079,Dt,Et)}const mt=(rt,Et,lt)=>[rt*J(Et,lt),lt,Et],Rt=d?.812:f||x?.805:v?.792:A?.745:p?.738:.762,yt=Se([[0,1],[.43,.983],[Rt-.054,.954],[Rt,.895],[j(Rt,1,.75),.23],[1,0]]),Gt=(rt,Et)=>{const lt=E(Et),Dt=Z(Et)-lt,te=J(Et,lt),kt=Math.abs(rt),U=Le(.045,.204,Dt),L=Le(.81,1.44,Et)*(A?.058:g?.031:.012),$=yt(kt);let nt=lt+Dt*j(1-kt*kt,$,U);const it=1-Le(-1.37,-1.085,Et);if(nt+=it*((p?.048:.024)*Math.exp(-(((kt-.736)/.148)**2))-(T?.035:.015)*(1-kt*kt)),d||(nt+=.024*(1-Le(.43,.615,kt))*it),!f&&A&&(nt+=.034*Le(.52,.821,kt)*(1-Le(.83,1,kt))*Le(.404,1.34,Et)),u){const Tt=1-Le(R+.055,R+.087,Et),ft=lt+.043*(1-kt*kt);nt=j(nt,j(ft,nt,Tt),1-Le(.785,1.12,Et))}const K=f?.212*(1-kt**6)*Le(1.06,1.826,Et):0;return[rt*(te-L*U*$),nt,Et+K]},ve=Se([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),O=Se([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function le(rt,Et,lt){const Dt=Math.abs(Et),te=rt?S:-S;if(l){const K=J(te,lt),Tt=J(te,Math.min(lt,.62)),ft=j(K,Tt,.56*(1-Le(.77,.99,Dt))*(1-Le(E(te)-.09,E(te),lt)));return[Et*ft,lt,te+(rt?1:-1)*i3(l,rt,Et,lt)]}const kt=(rt?ve:O)(lt)-S,U=d?.049:v?.106:u?.47:g?.37:.249,$=1-U*(Et*Et)-(1-U)*Math.pow(Dt,d?32:v?19:12),nt=p||A?(rt?.027:.035)*Le(.48,.812,Dt)*(1-Le(.89,.997,Dt))*Math.sin(Math.PI*Le(.24,.59,lt)):0,it=rt?.063*(1-Le(.218,.317,Dt))*Le(.243,.325,lt)*(1-Le(.502,.563,lt)):0;return[Et*J(te,lt),lt,te+(rt?1:-1)*(kt*$-it-nt)]}const Jt=(rt,Et,lt=0)=>xt(le(!0,rt,Et),0,0,lt),Yt=(rt,Et,lt=0)=>xt(le(!1,rt,Et),0,0,-lt);for(const rt of[-1,1]){const Et=it=>Math.abs(Math.abs(it)-y),lt=it=>{const K=Et(it);return K<z?Xt+Math.sqrt(z*z-K*K)/P:.145},Dt=[-S,-y-z-.008,-y+z+.008,y-z-.008,y+z+.008,S];for(let it=0;it<5;it++){const K=it%2,Tt=K?34:it===2?18:6,ft=vt=>j(Dt[it],Dt[it+1],K?(1-Math.cos(vt*Math.PI))*.5:vt),Nt=it===2&&e.panels&&o!=="raijin"?e.panels:void 0,zt=st(n,Nt??i,Tt,16,(vt,Ht)=>{const G=ft(vt),ut=E(G),Mt=lt(G),Ct=j(Mt,ut,1-(1-Ht)**1.32);return mt(rt,G,Ct)});if(Nt&&Qh(zt,"side",(vt,Ht)=>(1-Ht)**1.32),!K)continue;const dt=it===1?-y:y,St=(vt,Ht)=>{const G=dt-Ht*Math.cos(vt*Math.PI),ut=Xt+Ht/P*Math.sin(vt*Math.PI);return mt(rt,G,ut)};st(n,i,34,4,(vt,Ht)=>xt(St(vt,z+.047*Ht),rt*(.014*(1-Ht*Ht)+.001))),st(n,s,34,1,(vt,Ht)=>xt(St(vt,z),rt*(.014-.17*Ht)));for(const vt of[-1,1])st(n,s,1,2,(Ht,G)=>xt(mt(rt,dt+vt*(z+.003),j(.143,Xt,G)),-rt*Ht*.184));const qt=new sn(et+.024,36),Ot=Ut(n,qt,a,rt*.691,Xt,dt);Ot.rotation.y=rt*Math.PI/2,Ot.scale.x=P}const te=Se([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);st(n,i,18,6,(it,K)=>{const Tt=(2*it-1)*(y-z-.008);return xt(mt(rt,Tt,.126+K*(.138+.04*it**5)),rt*te(K))}),st(n,s,15,2,(it,K)=>{const Tt=(2*it-1)*(y-z-.012);return xt(mt(rt,Tt,(d||x?.13:.107)+.037*K),rt*(.041-.008*K))});for(const it of b?[-.91,.066,.914]:[-.897,.645])ct(n,s,17,.0036,Tt=>{const ft=it+(it>0?-.035:.068)*(1-Tt)**4+(it>0?.059:.044)*Math.sin(Tt*Math.PI);return xt(mt(rt,ft,j(.222,E(ft)-.014,Tt)),rt*.0036)});for(const it of b?[-.082,.754]:[.498]){const K=mt(rt,it,E(it)-.129);W(n,s,K[0],K[1],K[2],.021,.041,.153,.009),W(n,i,K[0]+rt*.011,K[1]+.009,K[2],.012,.019,.129,.005)}ct(n,s,28,.0034,it=>{const K=j(-.927,.712,it);return xt(mt(rt,K,E(K)-.044),rt*.001)});const kt=o==="fuji",U=kt?-1.54:p?-.713:f?-.786:-.804;if(kt&&W(n,s,rt*.853,.816,U,.039,.14,.046,.012),d){kt||W(n,s,rt*.819,.846,U,.063,.114,.087,.019),W(n,s,rt*.88,.875,U,.21,.038,.048,.012).rotation.z=rt*.33,W(n,o==="fuji"?e.metal:s,rt*.981,.948,U,.196,.115,.099,.029),W(n,r,rt*.981,.948,U+.048,.172,.096,.018,.008);continue}const L=W(n,s,.884*rt,.866,U,.226,.047,.077,.021);W(n,s,rt*.818,.85,U,.072,.095,.124,.031),L.rotation.z=rt*.264;const $=Ut(n,new Ln(1,18,10),i,rt*.984,.908,U+.023);$.scale.set(.119,.069,.097),$.rotation.y=-rt*.31;const nt=Ut(n,new Ln(1,16,8),r,rt*.991,.909,U+.072);nt.scale.set(.105,.054,.039),nt.rotation.y=-rt*.31}for(const rt of[!1,!0]){const Et=rt?S:-S,lt=E(Et),Dt=rt?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,lt]:[.113,.18,.27,.45,.568,.656,lt];if(l&&e.panels){const te=st(n,e.panels,68,rt?36:27,(kt,U)=>le(rt,kt*2-1,j(Dt[0],lt,U)));Qh(te,rt?"rear":"front",(kt,U)=>1-U)}else{const te=Dt.slice(0,-1).filter(kt=>kt<lt).concat(lt);for(let kt=0;kt<te.length-1;kt++)st(n,kt===0?s:i,34,3,(U,L)=>le(rt,2*U-1,j(te[kt],te[kt+1],L)))}st(n,i,34,6,(te,kt)=>{const U=te*2-1;return xt(Id(le(rt,U,lt),Gt(U,Et),kt),0,.029*Math.sin(Math.PI*kt)*(1-U*U))})}if(W(n,a,0,.127,0,1.52,.045,4.12),!u)V_(n,{top:Gt,front:R,rear:D,rearBase:F,roof:k,glassInset:Rt,doors:b,hatch:f,vintage:d,touring:x,modern:p},e);else{st(n,i,56,78,(Et,lt)=>Gt(2*Et-1,j(-S,S,lt)));const rt=(Et,lt,Dt,te)=>{const kt=Et*2-1,U=1-kt*kt,L=j(-1.013-.13*U-Dt,R+.048-.077*U+Dt,lt);return xt(Gt(kt*(j(.791,Rt-.028,lt)+Dt),L),0,te)};st(n,s,26,18,(Et,lt)=>rt(Et,lt,.022,.006)),st(n,r,26,18,(Et,lt)=>rt(Et,lt,0,.011))}return l||ct(n,s,26,.0045,rt=>Jt(j(-.994,.994,rt),.558,.004)),{id:o,design:h,vintage:d,modern:p,open:u,front:R,roof:k,rear:D,rearBase:F,tail:Jt,snout:Yt,side:mt,top:Gt,wb:y,wheelR:At,wheelY:Xt,archR:z,gt:A,flared:C,touring:x,shoulderWidth:_,scale:M,zFactor:P,doors:b,hatch:f,square:v,gold:m,low:g}}function Kd(n,t,e){const{metal:i,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:c,square:l,low:h}=t,d=Yd(),p=It(c?14914836:10949403),f=[],v=i.clone();v.uniforms.garage.value=i.uniforms.garage.value,v.uniforms.city.value=i.uniforms.city.value,v.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:l?14872056:c?3422022:t.gold?6513785:12176606));const g=It(16777215,fe(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let u=0;u<35;u++)m.beginPath(),m.arc(0,0,55+u*2,0,2*Math.PI),m.strokeStyle=u%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let u=0;u<22;u++){m.rotate(Math.PI/11);for(const b of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(b,b-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const u=new xe,b=(y,P,E=36)=>{const R=P.map(([V,k])=>new Lt(k,V*m)),D=new Ya(R,E);y===d&&qd(D,m);const F=Ut(u,D,y);F.rotation.z=-Math.PI*.5},S=t.design?.rims[2]??(c?.188:h?.215:.213);b(d,[[-.127,S],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.125,S+.026],[.118,S]],48),b(s,[[.12,S+.009],[.124,S+.014],[.124,S+.022],[.121,S+.026]]),b(s,[[.042,S-.025],[.101,S-.024],[.11,S-.022]]),b(i,[[.105,S-.021],[.104,S-.021],[.127,S-.012],[.128,S-.004],[.121,S+.004],[.094,S+.007]]),b(s,[[.035,0],[.036,S-.017]]),b(i,[[.125,S-.007],[.131,S-.004],[.127,S+.002]]);const x=Ut(u,new sn(S*.805,32),g,.048*m,0,0);x.rotation.y=m*Math.PI/2;const A=t.design?.rims[0]??(c?6:l?-6:h?8:t.gold?-5:5),T=Math.abs(A),C=t.vintage||t.id==="kagero"||t.id==="hakurei",w=["hakurei","kagero","wakaba","raijin","anzu","ibuki"].includes(t.id),_=["guren","reika","hayate","yoimi"].includes(t.id);for(let y=0;y<T;y++)for(const P of A<0?[-1,1]:[0]){const E=y*Math.PI*2/T,R=(D,F)=>{const V=j(.038,S-.008,D),k=(j(w?.034:.029,C?.021:_?.032:.022,D)+.012*D**7-.004*Math.sin(D*Math.PI))*(P?_?.58:.51:T>=8?.63:h?.97:1),Y=E+P*(_?.218:.149)*D**1.31+(w?.01:l?.024:h?.05:C?.03:.172)*D+(F*2-1)*k/V;return[m*((C?.078:.09)+(.121-(C?.078:.09))*D+.006*Math.sin(F*Math.PI)-.008*Math.abs(2*F-1)**5+(w?.003:.01)*Math.sin(D*Math.PI)-.009*D**8),Math.cos(Y)*V,Math.sin(Y)*V]};st(u,v,6,6,R),(_||w)&&st(u,i,6,2,(D,F)=>xt(R(D,.08+(_?.285:.089)*F),m*.0016));for(const D of[0,1])st(u,s,5,1,(F,V)=>xt(R(F,D),-m*.023*V))}if(b(v,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),b(r,[[.109,0],[.11,.027]],18),b(i,[[.109,.028],[.113,.026],[.112,.023]],18),C&&t.vintage)for(let y=0;y<16;y++){const P=y*Math.PI/8;Ut(u,new De(.004,.005,.013,5),v,.123*m,(S-.013)*Math.cos(P),(S-.013)*Math.sin(P)).rotation.z=Math.PI/2}const M=t.vintage||t.hatch?4:5;for(let y=0;y<M;y++){const P=y*2*Math.PI/M;Ut(u,new De(.0115,.0115,.009,9),r,.106*m,Math.cos(P)*.041,Math.sin(P)*.041).rotation.z=Math.PI/2,Ut(u,new De(.008,.008,.012,6),i,.113*m,Math.cos(P)*.041,Math.sin(P)*.041).rotation.z=Math.PI/2}In(u);for(const y of[-o,o]){const P=((y<0?.808:c?.795:h?.844:.827)+t.shoulderWidth*(y<0?.73:1.06))*m,E=u.clone();E.position.set(P,a,y);const R=new xe;R.position.copy(E.position),R.scale.z=t.zFactor,E.position.set(0,0,0),R.add(E),n.add(R),f.push(E),W(R,p,.056*m,.032,S*.593,.031,.129,.074,.018).rotation.x=-.278}}return f}function X_(n,t,e){const{paint:i,trim:s,light:r}=e,{hatch:a,square:o,low:c,gold:l}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",p=t.id==="ibuki",f=p?i:s,v=p?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=p?.763:d?.888:.766;st(n,f,26,12,(u,b)=>{const S=u*2-1,x=b*2*Math.PI;return[S*g,v+.025*Math.sin(x)+.023*Math.cos(x)+.034*S*S,2.024+(d?.156:.105)*Math.cos(x)-.081*S*S]});for(const u of[-1,1]){const b=p?.735:d?.496:.659;st(n,f,14,9,(S,x)=>{const A=S*2*Math.PI;return[u*(b+(.032+.015*(1-x))*Math.sin(A)+.011*x),j(.834,v+.023,x),1.874+x*.125+(.105-.041*Math.sin(x*Math.PI))*Math.cos(A)]}),W(n,s,u*b,.901,1.885,.13,.036,.273,.017),d&&(st(n,f,10,10,(S,x)=>{const A=2*Math.PI*S;return[u*(g+.018*Math.sin(A)),v-.066+x*.183,1.953+x*.041+Math.cos(A)*(.166+.036*Math.sin(x*Math.PI))]}),p||(W(n,i,u*(g+.017),v+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}p&&W(n,r,0,v+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,p=t.rear-1.202;for(const f of[-1,1])W(n,s,f*.55,1.38+d,1.32+p,.103,.082,.235,.034);st(n,i,20,12,(f,v)=>{const g=v*Math.PI*2,m=f*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+p+.145*Math.cos(g)-.054*m*m]}),W(n,r,0,1.401+d,1.524+p,.361,.021,.014)}else if(l||c||h==="lip")st(n,i,30,12,(d,p)=>{const f=d*2-1,v=p*Math.PI*2;return[f*.84,.924+.045*Math.sin(v)+.043*Math.cos(v)-.041*f**4,2.001+.116*Math.cos(v)-.202*f**4]});else{const d=o?1.047:1.063;for(const f of[-1,1])st(n,i,18,9,(v,g)=>{const m=v*Math.PI*2,u=1.831+g*.092,b=.146-.078*Math.sin(Math.PI*g);return[f*(.701+.054*g+.043*Math.sin(m)),j(.84,d,g),u+b*Math.cos(m)]});const p=(f,v)=>{const g=f*2-1,m=v*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};st(n,o?s:i,26,14,p);for(const f of[0,1])st(n,i,14,1,(v,g)=>Id(p(f,v),p(f,0),g));W(n,r,0,d+.043,2.14,.351,.017,.014)}}}function q_(n,t,e,i){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:c,smoke:l,black:h}=i,d=s==="altair",p=s==="zenith",f=s==="astra",v=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,u=p?2.414:v?2.046:2.256,b=d?-2.384:v?-2.129:-2.279,S=It(f?1632511:g?16756279:16724036),x=It(14811135),A=d?.49:g?-.091:p?-.343:f?-.247:0,T=f?1.049:d?1.268:p?1.078:1.146,C=f?.45:d?.753:p?.507:.683,w=Se([[b,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[u,g?.849:.671]]),_=Se([[b,.598],[-1.753,.847],[-m,.916],[-.12,f?.518:.768],[.674,.665],[m,.939],[u,.816]]),M=(k,Y)=>[_(Y)*k,w(Y)-.078*k*k-.124*k**8,Y];st(t,a,38,59,(k,Y)=>M(2*k-1,j(b,u,Y))),W(t,h,0,.174,0,1.358,.192,u-b-.144,.075);const y=(k,Y,Z=0)=>{const ht=Y-A,_t=Math.max(0,1-(ht/(ht<0?1.27:1.489))**2),At=k*1.545;return[(C*Math.sqrt(_t)+Z)*Math.sin(At),w(Y)-.121+((T-.596)*_t+Z)*Math.max(0,Math.cos(At))**(d?.47:.814),Y]};st(t,l,42,48,(k,Y)=>y(2*k-1,j(-1.24,1.478,Y)+A)),f||st(t,a,24,23,(k,Y)=>y((2*k-1)*(p?.391:.584),A+j(-.236+.164*(2*k-1)**2,.462,Y),.009));const P=w(u),E=Se([[b,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,f?.311:d?.694:.518],[.635,.688],[m,.881],[u,P+.034]]),R=Se([[b,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,f?.836:.906],[m,1.044],[u,.94]]);for(const k of[-1,1]){const Y=(et,z)=>{const J=et*Math.PI*.5,mt=f||p?.228:.35;return[k*(R(z)-mt*(1-Math.sin(J))),E(z)-.077*(1-Math.cos(J))-.082*(1-Math.cos(J))**4,z]};st(t,a,24,78,(et,z)=>Y(2*et-1,j(b,u,z))),st(t,o,34,3,(et,z)=>{const J=j(b,u,et);return xt(Y(-1,J),-k*.069*z,-.335*z)});const Z=r+.043,ht=(et,z)=>[k*(R(et)-.026*(1-z)),z,et];for(const[et,z,J]of[[b,-m-Z,0],[-m-Z,-m+Z,-m],[-m+Z,m-Z,0],[m-Z,m+Z,m],[m+Z,u,0]]){const mt=(Rt,yt)=>{const Gt=j(et,z,Rt),ve=J?r+Math.sqrt(Math.max(0,Z*Z-(Gt-J)**2)):.096,O=Y(1,Gt);return[O[0]-k*(J?0:.12)*(1-yt)*(.42+Math.sin(yt*2.9)),j(ve,O[1],yt),Gt]};st(t,J||d?a:o,46,9,mt),J?(ct(t,o,44,.011,Rt=>mt(Rt,0)),st(t,h,44,2,(Rt,yt)=>xt(mt(Rt,0),-k*.219*yt))):(st(t,a,25,4,(Rt,yt)=>xt(mt(Rt,yt*.146),k*.037*(1-yt),.01)),ct(t,f?S:c,22,.008,Rt=>xt(mt(Rt,.059),k*.044)))}st(t,a,32,12,(et,z)=>{const J=j(-.928,.953-.417*(1-z),et);return[k*(R(J)-(.035+.207*(1-et)*Math.sin(Math.PI*z))*(1-z*.28)),j(.168,E(J)-.073,z),J]});for(let et=0;et<(f?2:4);et++)ct(t,o,12,.014,z=>ht(.51+et*.063+.138*z,.222+.287*z));ct(t,a,36,f?.016:.025,et=>y(k*(.621+.251*et),A-.104-.892*et,.009)),ct(t,a,33,.036,et=>y(k*(.476+.412*et),A+.433+.571*et,.021)),f||(ct(t,o,13,.017,et=>[k*(.579+.297*et),.682+.187*et,A-.566-.083*et]),W(t,a,k*.921,.86,A-.658,.174,.064,.131,.026));const _t=(et,z)=>[k*(.143+.781*et),.123+z*(.253+.065*et),b+.163*et**3+.07*z];st(t,o,18,6,_t),ct(t,a,25,.038,et=>_t(et,1)),ct(t,o,25,.038,et=>_t(et,0));for(let et=0;et<(g?3:2);et++){const z=J=>xt(Y(j(-.642,.676,J),b+.072+.072*et+.158*J),0,.012);ct(t,h,14,.032,z),ct(t,x,14,.013,J=>xt(z(J),0,.021,-.015))}Ue(t,8972287,k*.702,.542,b-.017,.901,.226,.591);for(let et=0;et<5;et++)ct(t,o,11,.013,z=>xt(Y(j(-.534,.24,z),-m-.141+et*.07),0,.006));const At=(et,z)=>[k*et*.947,.122+z*(P-.117-.056*et**7),u-.016*et+.013*Math.sin(z*Math.PI)];st(t,o,24,8,At),st(t,h,21,6,(et,z)=>xt(At(et*.91,.083+z*.578),0,0,.008)),ct(t,a,24,.036,et=>At(et,1));for(let et=0;et<6;et++){const z=k*(.089+et*.151);W(t,o,z,.233,u+.011,.018,.272,.242).rotation.x=.212}const Xt=(et,z)=>{const J=j(f?.022:d?.273:p?.169:.358,.943,et),mt=g?.071*Math.sin(et*Math.PI*2):d?.06*et:p?.133*Math.abs(et-.58):f?.1*et**6:-.041*et;return[k*J,P-.127+mt-z*.047,u+.056-.022*et]};for(let et=0;et<(v?3:d?2:1);et++)ct(t,h,21,.033,z=>Xt(z,et)),ct(t,i.light,21,.019,z=>xt(Xt(z,et),0,0,.022)),ct(t,It(16757908),20,.006,z=>xt(Xt(z,et),0,0,.039));if((f||p)&&ct(t,i.light,13,.016,et=>[k*(.949-.114*et),P-.027-.378*et,u+.048]),Ue(t,16716043,k*.65,P-.112,u+.157,.912,.382,.617),p||v||f){const et=p?1.114:f?.867:.963;W(t,o,k*.59,(P+et)/2,u-.183,.035,et-P+.024,.126).rotation.x=.278,W(t,a,k*.485,et,u-.149,.974,.036,.226,.015).rotation.x=-.093,W(t,o,k*.97,et+.027,u-.138,.024,.148,.297,.009)}else ct(t,a,25,.048,et=>[k*et*.937,P+.036*et*et,u-.027]);for(const et of d||p?[-.062,.062]:[0]){const z=[k*(f?.101:g?.709:.528)+et,f?.463:.324,u+.068];Ut(t,new De(.061,.061,.157,20),c,...z).rotation.x=Math.PI/2,Ut(t,new sn(.051,20),h,z[0],z[1],z[2]+.08)}}for(let k=0;k<10;k++)W(t,o,0,.281+k*.022,u+.019,.696,.014,.035);const D=It(16777215,fe(512,80,k=>{k.fillStyle="#0a0e16",k.fillRect(0,0,512,80),k.fillStyle="#e7f7ff",k.font="italic bold 64px Arial",k.textAlign="center",k.fillText(e.name,256,65,484)}));return Te(t,D,0,f?.302:.395,u+.045,.436,.076),{wheels:Kd(n,{id:s,design:{rims:[g?-5:d?12:f?6:p?-8:5,f?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},i),pipes:{x:f?.101:g?.709:.528,y:f?.463:.324,twin:!0,z:u+.253},indicators:[]}}function $_(n,t,e,i,s){const{paint:r,black:a,metal:o,trim:c}=t,l=e==="t35",h=e==="s76",d=e==="blitzen",p=e==="blower",f=p||e==="ssk",v=It(f?7618600:3743259),g=It(16772031),m=o,u=f?-2.036:l?-1.754:-1.889,b=f?1.935:l?2.02:2.23,S=h?1.301:l?.877:p?1.212:d?1.047:1.083,x=f?.647:l?.464:.517,A=Se([[u,.333],[-.483,.404],[-.014,x],[.933,x],[b-.23,f?.529:.242],[b,f?.503:.045]]),T=Se([[u,S],[-.42,S+.019],[.012,f?1.056:.982],[.798,f?.885:.837],[1.139,.962],[b,f?.869:.642]]),C=(_,M)=>[A(_)*Math.sin(M),.285+(T(_)-.285)*Math.max(0,Math.cos(M))**(h?.32:l?.62:.482),_];for(const[_,M,y]of[[u,.006,0],[.006,.953,1],[.953,b,0]])for(const P of[-1,1])st(n,r,16,32,(E,R)=>C(j(_,M,R),P*j(y?1.059:0,Math.PI/2,E))),y&&ct(n,v,16,.022,E=>C(j(_,M,E),P*1.059));W(n,c,0,.266,.022,x*1.83,.118,3.37,.032);for(const[_,M]of[[u,S],[.007,.963],[.948,.886],[b,T(b)]])st(n,_===u||_===b?r:c,28,3,(y,P)=>{const E=C(_,Math.PI*(y-.5));return[E[0],j(.285,Math.min(M,E[1]),P),_]});const w=_=>[.31*Math.sin(_),.317+(S-.349)*Math.max(Math.cos(_),0)**(l?.468:.23),u-.061];st(n,a,40,4,(_,M)=>{const y=w(Math.PI*(_-.5));return[y[0],j(.313,y[1],M),y[2]]}),ct(n,m,44,.032,_=>w(Math.PI*(_-.5)));for(let _=-17;_<=17;_++){const M=w(Math.asin(_*.055))[1]-.316;W(n,m,_*.01705,.317+M/2,u-.068,.004,M,.01)}W(n,m,0,.312,u-.065,.664,.04,.055,.012),W(n,m,0,S+.029,u+.021,.101,.064,.081,.014),W(n,v,0,.519,.536,x*1.56,.174,.657,.044),W(n,v,0,.732,.798,x*1.69,.458,.154,.059).rotation.x=.164;for(let _=-4;_<=4;_++)W(n,v,x*.169*_,.752,.746,x*.159,.413,.081,.034).rotation.x=.164;for(const _ of[-1,1]){for(const E of[-s,s]){Ut(n,new De(.045,.045,1.536,12),c,0,i,E).rotation.z=Math.PI/2;for(let R=0;R<3;R++)ct(n,o,14,.013,D=>[_*.599,.31+.11*Math.sin(Math.PI*D)+R*.022,E+(.5-D)*.892]);if(f){for(const R of[-1,1])ct(n,o,5,.013,D=>[_*(.437+.333*D),.338+.471*D,E+R*.251*D]);st(n,p?r:c,12,32,(R,D)=>{const F=j(-.54,3.49,D),V=i+.086+.021*Math.sin(Math.PI*R);return[_*(.593+.278*R),i+V*Math.sin(F),E+V*Math.cos(F)]})}}const M=f?1.299:1.134;!h&&!d&&(W(n,t.window,_*x*.438,1.031+(M-1.031)/2,.017,x*.879,M-1.031,.022).rotation.x=.193,W(n,o,_*x*.438,M,.044,x*.9,.018,.022),W(n,o,_*x*.882,1.031+(M-1.031)/2,.017,.021,M-1.012,.022).rotation.x=.193);for(let E=0;E<21;E++){const R=u+.22+.047*E;ct(n,c,5,.009,D=>{const[F,V,k]=C(R-.053*D,_*(.82+.527*D));return[F+_*.006,V+.005,k]})}for(const E of[u+.124,-.497])ct(n,v,17,.016,R=>C(E,_*R*Math.PI/2));f&&(Ut(n,new De(.151,.141,.212,24),o,_*.521,.824,u-.023).rotation.x=Math.PI/2,Ut(n,new sn(.125,24),g,_*.521,.824,u-.131),Ue(n,16768664,_*.521,.824,u-.15,.581,.438,.42),W(n,o,_*.528,.584,u+.016,.024,.473,.025),W(n,r,_*.614,.285,.073,.433,.044,1.92,.022));const y=f?.423:.184,P=b-(f?.009:.116);W(n,o,y*_,.456,P,.104,.118,.171,.034),Ut(n,new De(.048,.048,.048,18),t.light,y*_,.456,P+.092).rotation.x=Math.PI/2,Ue(n,16388900,y*_,.455,P+.156,.497,.352,.756)}for(let _=0;_<(l?2:4);_++){const M=-1.026+_*.183;ct(n,m,15,h?.058:.039,y=>[-.321-.323*Math.sin(y*Math.PI/2),j(S*.77,.331,y*y),M+.292*y*y])}Ut(n,new De(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Ut(n,new sn(.058,20),a,-.656,.329,1.798);for(let _=0;_<19;_++)Ut(n,new Wn(.072,.006,4,16),c,-.656,.329,.046+.043*_);if(f){for(const _ of[.291,.345])Ut(n,new Wn(_,.073,8,36),c,0,.766,2.033);Ut(n,new Wn(.241,.026,8,36),o,0,.766,2.061);for(let _=0;_<24;_++)W(n,o,0,.766,2.062,.481,.006,.008).rotation.z=_*Math.PI/24;W(n,v,0,.766,2.11,.082,.841,.02),W(n,o,0,.766,2.121,.128,.084,.03)}else{const _=h?"76":l?"35":"09",M=It(16777215,fe(128,128,y=>{y.fillStyle="#efe9d9",y.fillRect(0,0,128,128),y.fillStyle="#171918",y.font="bold 77px Arial",y.textAlign="center",y.fillText(_,64,91)}));for(const y of[-1,1])Ut(n,new sn(.169,32),M,y*(x+.008),.513,.471).rotation.set(0,y*Math.PI*.5,0);ct(n,o,33,.009,y=>C(j(.958,b,y),0))}if(p){W(n,o,0,.371,-2.19,.572,.238,.337,.044);for(let _=0;_<18;_++)W(n,c,_*.03-.253,.384,-2.361,.009,.186,.012);for(const _ of[-1,1])ct(n,o,12,.048,M=>[_*(.196+.267*M),.37+.292*M,-2.251+.417*M*M])}}function Y_(n,t){const{paint:e,metal:i,window:s,trim:r,black:a}=t,o=It(12596006),c=Se([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),l=h=>.623+.071*h/2;st(n,e,42,64,(h,d)=>{const p=j(-2.39,2.257,d),f=c(p),v=2*Math.PI*h;return[f*Math.cos(v),l(p)+f*Math.sin(v)*.922,p]}),Ut(n,new Ln(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),ct(n,i,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),W(n,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const p=d+.129;Ut(n,new Ln(1,34,18),e,h*.727,.458,p).scale.set(.223,.331,.856),W(n,e,h*.458,.491,p,.65,.118,1.103,.058).rotation.y=h*-.256;const f=p+.776;Ut(n,new De(.112,.121,.166,32),i,h*.727,.46,f).rotation.x=Math.PI/2,Ut(n,new sn(.095,32),d>0?t.light:r,h*.727,.46,f+.084),d>0&&Ue(n,16722450,h*.727,.46,f+.142,.739,.56,.84),ct(n,o,26,.014,v=>[h*.727,.458+.33*Math.sin(v*Math.PI),p+.853*Math.cos(v*Math.PI)])}st(n,e,16,5,(d,p)=>[h*j(.286,1.097,d),.611+.127*d+.058*Math.sin(p*Math.PI),j(-.074+.619*d,1.319+.015*d,p)]),ct(n,i,23,.016,d=>[h*j(.286,1.097,d),.611+.127*d,-.074+.619*d]),st(n,e,4,13,(d,p)=>[h*(.048-.039*p)*Math.sin(Math.PI*d),.874+p*.862,j(.875+p*.957,2.122+.087*p,d)]),st(n,o,8,2,(d,p)=>[h*.022,1.529+.047*p,j(1.596+.053*p,2.188+.006*p,d)]);for(let d=0;d<12;d++)W(n,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,p]of[[-2.39,.229,-1],[2.257,.271,1]]){Ut(n,new Wn(d,.026,10,40),i,0,l(h),h),Ut(n,new sn(d,40),a,0,l(h),h);for(let f=0;f<27;f++){const v=f*Math.PI*2/27;W(n,r,.135*Math.cos(v),l(h)+.135*Math.sin(v),h+.009*p,.171,.011,.017).rotation.z=v+.272}Ut(n,new Ln(.077,16,10),i,0,l(h),h),p===1&&(Ut(n,new Wn(.213,.014,6,40),o,0,l(h),h+.021),Ue(n,16733978,0,l(h),h+.165,.598,.565,.456))}}function K_(n,t){const{metal:e,paint:i,trim:s,smoke:r,black:a}=t,o=It(16772537),c=It(16721944);function l(x,A,T,C,w,_,M){const y=Ut(n,new Ln(1,24,16),x,A,T,C);return y.scale.set(w,_,M),y}const h=Se([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Se([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),p=(x,A)=>[h(A)*Math.sin(x),.22+(d(A)-.22)*Math.pow(Math.max(0,Math.cos(x)),.638),A];st(n,i,39,81,(x,A)=>p((x-.5)*Math.PI,j(-2.19,2.353,A))),st(n,i,32,4,(x,A)=>{const T=p((x-.5)*Math.PI,-2.19);return[T[0]*A,j(.49,T[1],A),-2.19]}),W(n,a,0,.208,.03,.898,.095,3.88,.039);const f=Se([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),v=Se([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(x,A,T=0)=>{const C=x*1.52,w=d(A)-.169;return[(v(A)+T)*Math.sin(C),w+(f(A)-w+T)*Math.max(0,Math.cos(C))**.661,A]};st(n,i,46,52,(x,A)=>g(2*x-1,j(-.27,2.191,A)));const m=x=>{st(n,r,23,14,x);for(const A of[0,1])ct(n,e,18,.009,T=>x(A,T)),ct(n,e,18,.009,T=>x(T,A))};for(const x of[-1,1]){m((M,y)=>g(x*(.011+.649*M-.027*M*(2*y-1)**6),j(-.228+.172*M**2,.058+.15*M**2,y),.011)),m((M,y)=>g(x*(.699+.222*y+.044*(2*M-1)**6*(1-2*y)),j(.216-.221*y+.039*(1-2*y)**6,.816+.246*y-.066*(1-2*y)**4,M),.011));const A=(M,y)=>g(x*(.258+.175*Math.cos(M)*y),1.393+.215*Math.sin(M)*y-.069*Math.cos(M)*y,.014);st(n,r,35,6,(M,y)=>A(M*Math.PI*2,y)),ct(n,e,34,.011,M=>A(2*Math.PI*M,1));const T=Se([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),C=Se([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),w=(M,y)=>[x*(.71+C(y)*Math.sin(M)),.164+(T(y)-.164)*Math.max(0,Math.cos(M))**.696,y];for(const[M,y,P]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])st(n,i,26,P?44:Math.ceil(19*(y-M)),(E,R)=>{const D=j(M,y,R),F=P?.365+Math.sqrt(Math.max(0,.405**2-(D-P)**2)):.164,V=Math.acos(Math.min(1,((F-.164)/(T(D)-.164))**(1/.696)));return w(j(-Math.PI/2,V,E),D)});for(const M of[-2.29,2.224])st(n,i,24,3,(y,P)=>{const E=w(Math.PI*(y-.5),M);return[E[0],j(.17,E[1],P),M]});const _=M=>{const y=-1.505+.405*Math.cos(M*Math.PI),P=.365+.405*Math.sin(M*Math.PI),E=Math.acos(Math.min(1,((P-.164)/(T(y)-.164))**(1/.696)));return w(E,y)};ct(n,e,36,.009,_),st(n,a,36,2,(M,y)=>xt(_(M),-x*.255*y,-.012*y));for(const[M,y]of[[-2.28,-.27],[.628,2.19]])ct(n,i,42,.012,P=>w(0,j(M,y,P))),ct(n,e,42,.004,P=>xt(w(0,j(M,y,P)),0,.011));Ut(n,new sn(.405,42),a,x*.594,.365,-1.505).rotation.y=x*Math.PI/2;for(const M of[-1.91,-1.1])st(n,a,3,2,(y,P)=>[x*j(.526,.923,y),.149+.229*P,M]);ct(n,s,56,.004,M=>{const y=2*Math.PI*M,P=1.454+.416*Math.cos(y),E=.437+.262*Math.sin(y),R=Math.acos(Math.min(1,((E-.164)/(T(P)-.164))**(1/.696)));return xt(w(R,P),x*.004)});for(let M=0;M<25;M++){const y=-1.476+.041*M;ct(n,s,6,.008,P=>xt(p(x*(.648+.603*P),y-.083*P),x*.004,.004))}ct(n,e,28,.01,M=>xt(p(x*.572,j(-2.18,-.255,M)),x*.005,.004));for(const M of[.056,.94])ct(n,s,14,.005,y=>xt(p(x*j(.68,1.531,y),M+.081*y),x*.004));W(n,e,.67*x,.759,.859,.034,.026,.132,.012),W(n,e,.718*x,.211,.051,.294,.025,.875,.01),l(e,x*.448,.715,-1.978,.16,.16,.264),l(a,x*.448,.715,-2.121,.15,.15,.081),l(o,x*.448,.715,-2.17,.127,.127,.052),Ut(n,new Wn(.137,.014,8,30),e,x*.448,.715,-2.17);for(let M=-6;M<=6;M++){const y=M*.017,P=Math.sqrt(.122**2-y*y);ct(n,e,8,.0016,E=>[x*.448+y,.715+P*(2*E-1),-2.17-.052*Math.sqrt(1-(y*y+(P*(2*E-1))**2)/.127**2)])}Ue(n,16769706,x*.448,.715,-2.266,.617,.557,.514),l(e,.713*x,.455,2.178,.073,.076,.068),l(c,.713*x,.455,2.223,.056,.058,.048),l(It(16750192),.713*x,.455,2.261,.032,.033,.015),Ue(n,16718089,.713*x,.455,2.324,.649,.517,.711),W(n,e,x*.701,.258,2.27,.416,.045,.056,.019),W(n,e,x*.69,.268,-2.32,.491,.042,.061,.019)}const u=x=>[0,(x<-.27||x>2.191?d(x):Math.max(d(x),f(x)))+.004,x],b=x=>.019+.046*Math.exp(-((x-1.59)**2)*2.41);for(const x of[-1,1])st(n,i,108,3,(A,T)=>{const C=j(-2.184,2.349,A),w=u(C);return[x*(.012-.007*T),w[1]-.014+T*(b(C)+.014),C]});ct(n,e,108,.006,x=>{const A=j(-2.184,2.349,x);return xt(u(A),0,b(A))});for(let x=0;x<80;x++){const A=-2.126+.056*x;A>-.25&&A<.1||Ut(n,new yc(.013),e,0,u(A)[1]+b(A)*.55,A).scale.set(1.37,.71,.71)}const S=x=>[.257*Math.sin(x),.528+.378*Math.cos(x),-2.249];st(n,a,44,3,(x,A)=>{const T=S(2*Math.PI*x);return[T[0]*A,j(.528,T[1],A),T[2]]}),ct(n,e,48,.024,x=>S(2*x*Math.PI));for(let x=-15;x<=15;x++){const A=x*.016;W(n,e,A,.528,-2.256,.005,.731*Math.sqrt(1-(A/.257)**2),.009)}W(n,e,0,.545,-2.27,.022,.716,.023,.007)}function j_(n,t,e,i,s){const{metal:r,paint:a,trim:o,black:c,smoke:l,window:h}=t,d=It(14094631),p=It(16774614),f=It(15499540),v=o,g=It(e?3223610:12340512),m=e?1.126:1.225,u=e?2.055:2.156,b=e?.352:.361,S=Se(e?[[-u,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[u,.804]]:[[-u,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[u,.796]]),x=Se(e?[[-u,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[u,.865]]:[[-u,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[u,.816]]),A=E=>x(E)-(e?.092:.099),T=(E,R)=>[S(R)*E,x(R)-.022*E*E-(e?.07:.077)*E**16,R];st(n,a,40,63,(E,R)=>T(E*2-1,j(-u,u,R))),W(n,c,0,.151,0,1.418,.084,u*1.86,.036);for(const E of[-1,1]){const R=(F,V,k=0)=>[E*(S(F)+k-.223*Math.max(0,A(F)-V)**2),V,F],D=(F,V,k)=>{const Y=_t=>k?.311+Math.sqrt(Math.max(0,b**2-(_t-k)**2)):.135+.095*Math.max(0,Math.abs(_t)-1.59),Z=(_t,At)=>{const Xt=j(F,V,_t);return R(Xt,j(Y(Xt),A(Xt),At))},ht=k?50:25;if(st(n,e?v:a,ht,10,Z),k){for(let _t=0;_t<(e?11:3);_t++){const At=z=>{const J=j(F,V,z);return R(J,A(J)-_t*(e?.021:.023),.009)},Xt=_t===0?e?d:o:e?a:o;let et=-1;for(let z=0;z<=36;z++){const J=At((z+.5)/36);if(z<36&&J[1]>Y(J[2])+.006)et<0&&(et=z);else if(et>=0){const mt=et;ct(n,Xt,Math.max(2,z-mt),_t===0?.014:e?.007:.01,Rt=>At(j(mt,z,Rt)/36)),et=-1}}}ct(n,a,ht,.014,_t=>xt(Z(_t,0),E*.004)),st(n,c,ht,2,(_t,At)=>xt(Z(_t,0),-E*.241*At,-At*.018));for(const _t of[F,V])ct(n,a,6,.013,At=>R(_t,.136+.176*At,.004)),st(n,c,4,1,(At,Xt)=>xt(R(_t,.133+.178*At),-E*.212*Xt))}else{for(let _t=0;_t<(e?10:2);_t++)ct(n,e?a:_t?o:c,28,e?.007:.011,Xt=>{const et=j(F,V,Xt);return R(et,A(et)-.02-_t*(e?.021:.027),.008)});ct(n,e?d:o,30,.014,_t=>{const At=j(F,V,_t);return R(At,A(At)-.002,.009)}),ct(n,o,23,.018,_t=>xt(Z(_t,0),E*.003))}};if(D(-u,-m-b,0),D(-m-b,-m+b,-m),D(-m+b,m-b,0),D(m-b,m+b,m),D(m+b,u,0),e)for(let F=0;F<6;F++)ct(n,o,13,.008,V=>xt(T(E*(.091+V*.529),-1.862+F*.039+.029*V),0,.005));else{for(const F of[-.789,.487])ct(n,o,12,.005,V=>R(F-.05*Math.sin(Math.PI*V),j(.165,.65,V),.006));for(let F=0;F<6;F++)ct(n,c,9,.014,V=>R(.531+F*.037+.054*V,.298+.25*V,.006));ct(n,r,6,.013,F=>R(.236+.135*F,.553,.018)),ct(n,o,28,.005,F=>{const V=F*2*Math.PI,k=Y=>Math.sign(Y)*Math.abs(Y)**.31;return xt(T(E*(.696+.154*k(Math.cos(V))),-1.969+.116*k(Math.sin(V))),0,.004)});for(let F=0;F<7;F++)ct(n,o,10,.012,V=>xt(T(E*(.123+.271*V),-1.918+F*.046+.028*V),0,.004));W(n,o,E*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,W(n,a,E*.91,.775,-.731,.158,.074,.119,.031),W(n,l,E*.923,.78,-.675,.117,.049,.012,.006)}}W(n,o,0,.732,-.687,1.265,.076,.4,.035);for(const E of[-1,1])W(n,g,E*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,W(n,g,E*.328,.965,.185,.282,.116,.102,.044);Ut(n,new Wn(.128,.014,6,24),c,.335,.796,-.417).rotation.x=-.297;const C=e?-1.46:-1.317,w=e?1.976:2.055,_=Se(s?[[C,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[w,.81]]:e?[[C,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[w,.832]]:[[C,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[w,.81]]),M=Se(e?[[C,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[w,.57]]:[[C,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[w,.649]]),y=(E,R,D=0)=>{const F=x(R)-.05;return[(M(R)+D)*Math.sin(E*1.56),F+(_(R)-F+D)*Math.max(0,Math.cos(E*1.56))**(e?.834:.447),R]};if(st(n,o,32,2,(E,R)=>[j(-.754,.754,E),.679,j(-.851,.53,R)]),s)for(const E of[-1,1])st(n,l,27,6,(R,D)=>{const F=j(-.79+.173*(1-D),.79-.184*(1-D),R);return[E*(S(F)+.015-.027*(1-D)),j(.273,A(F)-.028,D),F]}),W(n,r,E*.859,.238,0,.054,.033,1.314),W(n,r,E*.353,.921,.789,.418,.356,.166,.066);const P=(E,R,D)=>{st(n,D,42,36,(F,V)=>y(2*F-1,j(E,R,V)))};P(C,.391,h),P(.391,s?1.032:w,s?h:e?l:a),s&&P(1.032,w,a);for(const E of[-1,1])if(ct(n,c,38,.019,R=>y(E*.892,j(C,.556,R),.01)),s){st(n,a,18,13,(R,D)=>y(E*R*.71,j(-.293+.161*R*R,1.074,D),.012));for(const R of[-.17,1.027])ct(n,r,21,.019,D=>y(E*(.701+.249*D),R+(R<0?-.708*D:.392*D),.016));ct(n,r,41,.02,R=>y(E*.701,j(-.129,1.052,R),.013)),ct(n,r,18,.013,R=>y(E*(.712+.215*R),.28,.016));for(let R=0;R<3;R++)W(n,p,E*(.124+R*.201),.429,-u-.026,.182,.079,.037,.014)}else if(e){ct(n,c,28,.013,R=>y(E*.839*R,.411,.009));for(let R=0;R<7;R++)ct(n,a,22,.014,D=>y(E*j(.676,.929,D),.621+.089*R+.103*D,.011))}else{st(n,a,34,13,(R,D)=>y(E*.698*R,j(-.245+.26*R*R,.512,D),.009)),ct(n,o,32,.022,R=>y(E*.719*R,-.252+.271*R*R,.012)),ct(n,o,13,.023,R=>y(E*j(.716,.901,R),.004-.931*R,.011)),ct(n,a,12,.03,R=>y(E*j(.651,.972,R),.39-.056*R,.013)),st(n,o,15,12,(R,D)=>y(E*j(.693,.974,D),j(.537,1.699-.264*D,R),.008));for(let R=0;R<14;R++)st(n,a,1,8,(D,F)=>y(E*j(.69,.959,F),.53+(.078*R+.031*D)*(1-.18*F),.021))}if(s){st(n,c,24,14,(E,R)=>y((E-.5)*1.495,1.047+.938*R,.011));for(let E=0;E<5;E++)for(let R=0;R<9;R++)ct(n,r,6,.011,D=>{const F=2*Math.PI*D;return y((R-4)*.148+E%2*.074+.077*Math.sin(F),1.172+E*.169+.107*Math.cos(F),.025)})}else{st(n,o,24,22,(E,R)=>y((E-.5)*(e?1.013:1.176),j(.538,w-.196,R),.009));for(let E=0;E<13;E++)st(n,e?o:r,24,2,(R,D)=>y((R-.5)*(e?1.026:1.18),.548+(.085*E+.045*D)*(w-.823),.018+.019*D));e||ct(n,a,33,.025,E=>y(0,j(.489,1.943,E),.035))}for(const E of[-1,1]){const R=E*u;st(n,e?v:a,36,13,(D,F)=>[(2*D-1)*j(S(R)-.051,S(R),F),j(.164,T(2*D-1,R)[1],F),R])}W(n,o,0,.275,-u-.009,1.321,.158,.033,.012),W(n,c,0,.264,-u-.028,.696,.103,.026,.008),W(n,c,0,.311,u+.006,1.481,.223,.032,.012);for(let E=-6;E<=6;E++)W(n,o,E*.099,.274,u+.046,.012,.169,.089);for(const E of[-1,1])W(n,p,E*.487,.293,-u-.033,.251,.061,.023,.008),W(n,f,E*.63,.293,-u-.034,.023,.057,.024),Ue(n,16770744,E*.487,.29,-u-.065,.501,.241,.49);if(s){W(n,r,0,.623,u+.024,1.595,.217,.055,.015),W(n,o,0,.631,u+.058,1.544,.177,.035,.009);for(const E of[-1,1])for(let R=0;R<3;R++){const D=E*(.382+R*.147);Ut(n,new De(.083,.083,.052,6),r,D,.635,u+.076).rotation.x=Math.PI/2,Ut(n,new sn(.067,6),R===2?f:t.light,D,.635,u+.104),Ut(n,new sn(.032,6),p,D,.635,u+.108)}W(n,r,0,.392,u+.036,1.63,.061,.096,.022)}else if(e){W(n,a,0,.73,u+.008,1.602,.219,.047,.023),W(n,o,0,.596,u+.025,1.576,.144,.053,.019);for(let E=0;E<4;E++){W(n,E===3?p:d,0,.548+E*.031,u+.052,1.51,.018,.009);for(const R of[-1,1])W(n,E===3?f:t.light,R*.565,.548+E*.031,u+.058,.365,.016,.006)}for(let E=0;E<6;E++)W(n,a,0,.692+.022*E,u+.03,1.562,.009,.016);W(n,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const E of[-1,1])W(n,o,E*.657,.848,1.926,.066,.077,.153)}else{W(n,o,0,.606,u+.007,1.547,.432,.03,.014),W(n,o,0,.651,u+.021,1.284,.298,.018,.009),W(n,d,0,.554,u+.032,1.276,.105,.021,.009);for(let E=0;E<7;E++)W(n,c,0,.646+.022*E,u+.036,1.205,.014,.013);i.push(It(16722454),It(6566156),It(409385));for(const E of[-1,1]){W(n,r,.739*E,.609,u+.023,.171,.446,.068,.019),W(n,c,.739*E,.609,u+.056,.142,.419,.033,.01);for(let R=0;R<9;R++){const D=i[Math.floor(R/3)];W(n,D,.739*E,.436+.043*R,u+.073,.121,.036,.014,.005)}}}}function Z_(n){return n.chassis.wheelbase/2}function _0(n,t,e){const i=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,c=s?.253:r?.213:.19,l=Yd(),h=It(10977349),d=t.id==="aerolithe"?-.054:0,p=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],f=[];for(const v of[-1,1]){const g=new xe,m=(u,b)=>{const S=b.map(([A,T])=>new Lt(T,v*A)),x=new Ya(S,40);u===l&&qd(x,v),Ut(g,x,u).rotation.z=-Math.PI*.5};if(m(l,[[-o,c],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,c+.012],[o-.008,c]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,c+.025],[o-.005,c+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,c-.046],[o-.015,c-.019],[o,c-.012],[o,c],[o-.017,c+.002]]),m(e.black,[[.019,0],[.019,c-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,c-.017],[o-.018,c-.018]]);for(let u=0;u<24;u++){const b=u*Math.PI/12;W(g,e.trim,v*(o+.005),.161*Math.cos(b),.161*Math.sin(b),.004,.036,.015).rotation.x=b+.2}}else{const u=s&&(!i||t.year>1924),b=u?30:i&&t.id!=="t35"?12:8;for(let S=0;S<b;S++){const x=2*Math.PI*S/b;if(u)for(const A of[-1,1])ct(g,e.metal,2,.0031,T=>[v*j(.068+.019*A,.046,T),j(.045*Math.cos(x+.9*A),.237*Math.cos(x),T),j(.045*Math.sin(x+.9*A),.237*Math.sin(x),T)]);else{const A=Math.cos(x),T=Math.sin(x);W(g,i?e.paint:h,(i?.046:.073)*v,.109*A,.109*T,.06,i?.234:.159,i?.029:.039,.009).rotation.x=x,i||(W(g,e.metal,.104*v,.102*A,.102*T,.003,.147,.012).rotation.x=x)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let u=0;u<2;u++)W(g,e.metal,v*(o+.018),0,0,.02,.018,.134,.008).rotation.x=u*Math.PI/2+.24;In(g);for(const u of p){const b=new xe,S=g.clone();b.position.set(v*(s?.733:r?.743:.759),a,u),n.add(b),b.add(S),f.push(S)}}return f}function J_(n,t,e,i){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const f=e.id==="firebird";return f?Y_(t,i):$_(t,i,e.id,e.wheelRadius,Z_(e)),{wheels:_0(n,e,i),pipes:{x:f?0:-.656,y:f?.702:.329,twin:!1,z:f?2.41:1.942},indicators:[]}}const a=It(16777215,fe(512,128,f=>{f.fillStyle="#101623",f.fillRect(0,0,512,128),f.fillStyle="#eceee9",f.textAlign="center",f.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",f.fillText(e.name,256,94,454)})),o=[];s?K_(t,i):j_(t,i,r,o,e.id==="marzal");const[c,l,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];W(t,i.metal,0,c,l,h+.014,h*.25+.012,.026,.009),Te(t,a,0,c,l+.015,h,h*.25);const d=s?.39:r?.477:.572,p=s?.24:r?.241:.304;for(const f of[-1,1]){const v=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[f*d+g,p,v];Ut(t,new De(.049,.049,.29,20),i.metal,...m).rotation.x=Math.PI*.5,Ut(t,new sn(.041,20),i.black,m[0],p,v+.146)}s||Ue(t,16717830,f*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:_0(n,e,i),pipes:{x:d,y:p,twin:!0},indicators:o}}function jd(n){const t=fe(384,192,e=>{const i=e.createLinearGradient(0,0,0,192);i.addColorStop(0,"#90969f"),i.addColorStop(.19,"#fcfff6"),i.addColorStop(1,"#b5c5cb"),e.fillStyle=i,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(n.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(n.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return It(16777215,t)}function Q_(n){return It(16777215,fe(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function i(a,o,c,l,h,d="red"){const p=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-c/2,o-l/2,c,l,h),t.clip();const f=t.createLinearGradient(0,o-l*.5,0,o+l*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>f.addColorStop(m/4,g)),t.fillStyle=f,t.fillRect(a-c/2,o-l/2,c,l);for(let g=0;g<c;g+=9)t.fillStyle="#1612255e",t.fillRect(a-c/2+g,o-l/2,3,l),t.fillStyle="#fff4ac70",t.fillRect(a-c/2+g+3,o-l/2,1.7,l);t.restore();return}for(const[f,v]of[39,23,12,4].entries())t.shadowBlur=v,t.fillStyle=t.shadowColor=p[f],t.beginPath(),t.roundRect(a-c/2+f*3,o-l/2+f*3,c-f*6,l-f*6,h),t.fill();t.shadowBlur=0}const s=Cc[n]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const c=553/a;i(52+c*(o+.5),100,c-19,s==="slat"?60:105,9)}i(672,119,103,157,9,"amber"),i(148,199,203,40,8,"white"),i(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])i(345,a,578,38,9);i(693,111,62,133,6,"amber")}else if(s==="tower"){i(381,51,605,57,8,"amber");for(let a=0;a<3;a++)i(381,106+42*a,615,36,11);i(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[c,l]of o)t.lineTo(c,l);for(const[c,l]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=c*1.48,t.shadowColor="#ff0003",t.strokeStyle=l,t.lineWidth=c,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,c)=>{const l=.49+c*.207;return[407+311*Math.cos(l),128+81*Math.sin(l)]})),i(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)i(133+241*a,108,186,141,68,a===1?"white":"red");i(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||n==="kagero"||n==="homura"){const a=s==="oval"||n==="homura";for(const[o,c,l,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,c-4,0,o,c,l*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([p,f])=>d.addColorStop(+p,String(f))),t.save(),t.translate(o,c),t.scale(1,h/l),t.translate(-o,-c),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,c,l*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let p=0;p<44;p++){const f=p*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(f)*l*.49,c+Math.sin(f)*l*.49),t.lineTo(o+Math.cos(f)*l*.96,c+Math.sin(f)*l*.96),t.stroke()}t.restore()}a||(i(694,85,85,88,16,"amber"),i(694,168,85,55,12,"white"))}else if(n==="hakurei"){for(let a=0;a<3;a++)i(129+a*216,108,183,94,17);i(158,198,196,38,8,"white"),i(643,196,168,41,8,"amber")}else if(n==="wakaba")i(385,47,661,50,16,"amber"),i(385,139,658,90,18),i(408,214,613,37,6,"white");else{for(const a of[68,147])i(350,a,597,47,22);i(697,92,76,115,16,"amber"),i(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function tx(n,t,e,i){const{hatch:s,low:r,gold:a,square:o,tail:c,snout:l}=e,{metal:h,trim:d,black:p}=i,f=Q_(t.id),v=r||a||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?d:i.paint,g=s?.695:o?.704:r?.686:.691,m=e.design?e.design.panel[1]/2:s?.131:r?.086:o?.098:.114,u=e.design?.panel[0]??(s?.656:r?.227:o?.333:.315),b=It(16777215,fe(512,128,C=>{C.textAlign="center",C.font="italic bold 64px Arial";const w=t.name.split(" ")[0].split("").join(" ");C.fillStyle="#11141e",C.fillText(w,257,86,488),C.fillStyle="#dae5f4",C.fillText(w,256,80,488)}));b.transparent=!0;const S=k_(e),x=O_(),A=jd(t);s||st(n,v,44,8,(C,w)=>c((2*C-1)*(e.vintage?.91:1),g+j(-m,m,w),.003)),!e.vintage&&(r||a)&&ct(n,p,34,.005,C=>c((2*C-1)*.982,g-m,.005));for(const C of[-1,1]){const w=(R,D)=>(F,V)=>{const k=2*V-1,Y=2*F-1,Z=j(u-R,(e.vintage?.931:.984)+R,F)-k*k*(e.vintage?.005:.026)*Y,ht=g+(e.modern?.084*F-.032:e.id==="homura"?.055*F-.019:.027*F-.012)*(o?0:1)+k*(m+R*.86)*(1-(o?.035:.186)*Y**4);return c(C*Z,ht,D+.009*(1-k*k)*(1-Y*Y))};st(n,p,16,7,w(.014,.009)),st(n,f,23,9,w(0,.017)),ct(n,d,20,.005,R=>w(.007,.02)(R,1)),e.vintage||ct(n,i.smoke,18,.004,R=>w(.007,.02)(R,0));const _=c(C*(u+.944)*.5,g,.107);Ue(n,16713746,..._,s?.551:.991,.346,.471),Ue(n,16718096,..._,1.11,.062,.209);const M=Vl[e.id],y=(R,D)=>(F,V)=>{const k=j(M?.[0]??(e.modern?e.touring?.327:.381:o?.298:s?.247:r?.443:.359),e.modern?.967:.946,F)-(.009+(V-.5)**2*.1)*(F*2-1)+(e.modern?.085:r?.039:.014)*(1-V)*(1-F);return l(C*k,(M?.[1]??(e.id==="nagi"?.493:e.modern?.574:o?.606:s?.571:r?.61:.591))+(V-.5)*((M?.[2]??(e.id==="nagi"?.062:e.modern?.104:o?.146:s?.154:r?.091:.125))+R-.048*F**3)+(M?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*F,D)};st(n,d,12,3,y(.029,.009)),st(n,S,18,6,y(0,.017));const P=y(0,.106)(.396,.52);e.id!=="nagi"&&Ue(n,e.vintage?16767636:10149375,...P,.893,.192,.307),e.modern&&ct(n,d,16,.005,R=>y(0,.021)(R,1));const E=c(.283*C,.391,.01);ct(n,d,9,.004,R=>c(C*(.25+.036*R),.289+.227*R,.006)),Ue(n,12184319,...E,.211,.104,.11)}B_(n,e,i,x);const T=r?-.278:s?.197:0;W(n,d,T,.397,-2.181,.372,.199,.037,.01),Te(n,A,T,.397,-2.202,.34,.173).rotation.y=Math.PI,st(n,b,10,3,(C,w)=>c((C-.5)*.343,.62+.075*w,.019));for(const C of[-1,1])W(n,h,C*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=C*-.44;return W(n,d,0,.406,2.147,.407,.224,.026,.012),W(n,h,0,.408,2.163,.352,.186,.012,.005),Te(n,A,0,.408,2.171,.344,.176),W(n,h,0,.528,2.16,.293,.012,.014),G_(n,e,i,x)}function da(n,t){const e=new xe,i=new xe;e.add(i);const s={paint:Ts(parseInt(n.color.slice(1),16),t,"paint"),smoke:Ts(331291,t,"glass"),backlight:Ts(264208,t,"windshield"),window:Ts(198410,t,"glass"),trim:Ts(1317157,t,"trim"),metal:Ts(11976139,t,"metal"),black:It(329228),light:It(15868710)};for(const y of[s.backlight,s.window])y.transparent=!0,y.depthWrite=!1,y.forceSinglePass=!0;const r=[...Cr,...Fs].some(y=>y.id===n.id),a=ka.some(y=>y.id===n.id),c=(()=>{if(a)return q_(e,i,n,s);if(r)return J_(e,i,n,s);const y=Ur[n.id];y&&(s.panels=n3(s.paint,y));const P=W_(i,n,s),E=Kd(e,P,s);(!y||P.hatch)&&X_(i,P,s);const R=y?a3(i,P,s,jd(n),n.name):tx(i,n,P,s);return H_(i,P,s),e.scale.set(...P.scale),{wheels:E,pipes:R,sh:P,indicators:[]}})(),l="sh"in c?c.sh:void 0,{wheels:h,pipes:d,indicators:p}=c;In(i);const f=a?void 0:A3(i,s,n,l),v=ya(n),g=matchMedia("(prefers-reduced-motion: reduce)"),m="z"in d&&typeof d.z=="number"?d.z:2.46,u=[d.x,...d.twin?[-d.x]:[]].map(y=>[Ue(e,16741433,y,d.y,m,.47,.417,0),Ue(e,12443391,y,d.y+.009,m-.07,.25,.254,0)]),b=l?l.touring?.017:l.vintage||l.hatch?.008:l.gt?-.007:0:0,S=new Set;e.traverse(y=>{y instanceof je&&y.material instanceof Ze&&S.add(y.material)});const x=i.children.filter(y=>y instanceof Ua&&y.position.z>1.4&&y.material.color.r>.8).map(y=>({m:y.material,base:y.material.opacity}));let A=!1,T=n.stockTire.widthMm,C=n.stockTire.pattern;const w=Array.from(S).filter(y=>y.uniforms.rubber),_=h.map(y=>({mount:y.parent,x:y.parent.position.x}));let M=0;return{root:e,fitTires(y){const{widthMm:P,pattern:E}=y??n.stockTire;if(E!==C){C=E;for(const D of w)D.uniforms.rubber.value=$d(E)}if(T===P)return;T=P;const R=P/n.stockTire.widthMm;for(const{mount:D,x:F}of _)D.scale.x=R,D.position.x=F+Math.sign(F)*(1-R)*(n.year<1935?.058:.085)},dispose(){e.removeFromParent();const y=new Set,P=new Set;e.traverse(E=>{E instanceof je&&y.add(E.geometry),(E instanceof je||E instanceof Ua)&&P.add(E.material)}),y.forEach(E=>E.dispose()),P.forEach(E=>{E instanceof $a&&E.map?.dispose(),E.dispose()})},tick(y,P,E,R,D,{preview:F=!1,thumbnail:V=!1,steer:k=0,lateral:Y=0,brake:Z=0,drift:ht=0,manual:_t=!1,hit:At=!1,won:Xt=!1}={}){if(F!==A&&(A=F,S.forEach(z=>{z.uniforms.studio.value=F})),f&&(f.root.visible=!V,V||f.update(D,{speed:P,accel:E,steering:k,lateral:Y,brake:Z,drift:ht,shifting:R>0,manual:_t,preview:F,hit:At,won:Xt,reduced:g.matches||F&&!v})),p.length){const z=F||P<.1||E<-.5?0:E>.5?2:1;p.forEach((J,mt)=>J.color.setHex(mt===z?[16722454,16755495,4063107][mt]:[6557724,6566156,409385][mt]))}const et=1-Math.exp(-14*D);i.rotation.x+=(E*.00176+(R>0?-.014:0)-i.rotation.x)*et,i.position.y+=(b+(R>0?.013:0)-i.position.y)*et,i.rotation.z+=(Y*.0045-i.rotation.z)*et;for(const z of h)z.rotation.x=-y/n.wheelRadius,z.parent&&z.parent!==e&&z.parent.position.z<0&&(z.parent.rotation.y=F&&f&&!V?-f.pose.roadWheel:-Fd(k,ht));s.panels&&(s.panels.uniforms.braking.value=Z);for(const{m:z,base:J}of x)z.opacity=F&&s.panels?0:J*(1+Z*2.45);for(const[z,J]of u)R>0&&M===0&&P>8?(z.material.opacity=1.55,J.material.opacity=2):(z.material.opacity*=Math.exp(-D*16),J.material.opacity*=Math.exp(-D*14));M=R}}}const gr="rally",ex=Ac();function nx(){return new Ze({side:ln,uniforms:{grain:{value:ex},weather:{value:0},carYaw:{value:0},brake:{value:0},mist:{value:new ie(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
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
}`})}function x0(n,t,e,i,s,r,a,o){const c=[],l=[],h=[];for(let p=e,f=0;p<=i;p+=2,f++){const v=Xn(p,gr);for(const[g,m]of[[s,r],[a,o]])c.push(v.x+g*Math.cos(v.heading),v.y+m,v.z+g*Math.sin(v.heading)),l.push(g,p);if(f){const g=f*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new Ce;d.setAttribute("position",new re(c,3)),d.setAttribute("uv",new re(l,2)),d.setIndex(h),Ut(n,d,t)}function Zd(n){const t=new Ar().load(n);return t.colorSpace=Ve,t}function ix(){const n=It(16777215,Zd("./cedar.webp"));return n.alphaTest=.42,n}function M0(n){return It(16777215,fe(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let i=0;i<6;i++)for(let s=0;s<4;s++)(i+s)%2===0&&t.fillRect(e+i*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(n,702,86,206),t.restore()}))}function sx(){return It(16777215,fe(128,96,n=>{n.fillStyle="#15192a",n.fillRect(0,0,128,96),n.fillStyle="#ffbe38",n.fillRect(3,3,122,90),n.fillStyle="#15192a";for(const t of[9,62]){n.beginPath(),n.moveTo(t,9);for(const[e,i]of[[29,9],[58,48],[29,87],[0,87],[28,48]])n.lineTo(t+e,i);n.fill()}}))}function b0(n){const t=Xn(n,gr);return(e,i,s,r=0)=>(e.position.set(t.x+i*Math.cos(t.heading),t.y+s,t.z+i*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function rx(){const n=It(16777215,fe(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return n.alphaTest=.55,n}class ax{constructor(){N(this,"road",nx());N(this,"sky",Zd("./dusk.webp"));N(this,"trees",ix());N(this,"dust");N(this,"clock",0);N(this,"cloud",0);N(this,"grass");const t=fe(64,64,i=>{const s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64)}),e=new Ce;e.setAttribute("position",new re(new Float32Array(162),3)),this.dust=new xd(e,new _d({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,i=It(14075042),s=It(13843758),r=It(15653827),a=this.trees,o=this.grass=It(9008448,fe(128,64,u=>{u.strokeStyle="#b2b478",u.lineWidth=1.65;for(let b=0;b<120;b++){const S=10+b*43%108,x=Math.abs(S-64)*.83;u.beginPath(),u.moveTo(S*.74+16,64),u.quadraticCurveTo(S,53,S+Math.sin(b*2)*13,Math.min(62,x+5+b%23*1.85)),u.stroke()}}));o.alphaTest=.34;const c=sx(),l=rx(),h=M0("RALLY"),d=M0("FINISH"),p=It(1450033),f=It(16759603);let v=48197;const g=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,m=Nr(gr).length-1;for(let u=-100;u<m+100;u+=100){const b=new xe,S=new xe;b.userData.mid=u+50,t.add(b),b.add(S),x0(b,this.road,u,u+100,-6.5,0,6.5,0);for(const x of[-1,1]){x0(b,e,u,u+100,x*6.5,0,x*32,2.65);const A=x*7.18;for(let T=u;T<u+100;T+=5){const C=b0(T),w=mr.some(P=>T>P.start&&T<P.end&&Math.sign(P.k)===-x);if(w||T<55||T>=1740||Math.abs(T-600)<26||Math.abs(T-1200)<26){C(W(S,i,0,0,0,.085,1.05,.085),A,.54);const P=Xn(T,gr),E=Xn(T+5,gr),R=E.x-P.x+A*(Math.cos(E.heading)-Math.cos(P.heading)),D=E.z-P.z+A*(Math.sin(E.heading)-Math.sin(P.heading)),F=Te(S,Math.abs(T/5)%2===1?s:r,0,0,0,Math.hypot(R,E.y-P.y,D)+.018,.115);F.position.set(P.x+A*Math.cos(P.heading)+R/2,(P.y+E.y)/2+.93,P.z+A*Math.sin(P.heading)+D/2),F.rotation.set(0,Math.atan2(-D,R),Math.atan2(E.y-P.y,Math.hypot(R,D)),"YXZ")}if(w&&T%20===0){C(W(S,p,0,0,0,.11,1.75,.11),x*6.93,.9);const P=C(Te(S,c,0,0,0,1.86,1.36),x*6.93,1.71,-x*.46);P.scale.x=-x,P.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(T)&&(C(W(S,p,0,0,0,.065,3.75,.065),A,1.86),C(Te(S,l,0,0,0,.88,3.52),A+x*.42,2.06,-x*.28));const M=x===1?T<59||Math.sin(.012*T+1.8)>.55:Math.sin(.017*T-2.9)>.68,y=(P,E,R,D)=>{const V=C(Te(S,a,0,0,0,E*[.51,.64,.69][R],E),x*P,E*.45+.085*(P-6.5),D).geometry.getAttribute("uv");for(let k=0;k<V.count;k++)V.setX(k,(R+.012+V.getX(k)*.976)/3)};if(!M||g()<.19){const P=g()<.25?2:g()<.55?1:0,E=(P===2?6.4:9)+g()*6.6,R=10.2+g()*4;y(R,E,P,-x*(.22+g()*.57)),y(16+g()*7,11+g()*10,g()<.54?0:1,-x*.5)}g()<.86&&y(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-x*.64),M&&y(21+g()*7,2.6+g()*3.8,g()<.22?2:1,-x*.6);for(let P=0;P<3;P++){const E=C(Te(S,o,0,0,0,1.2+g()*1.3,.28+g()*.65),x*(6.95+g()*1.9),.136,-x*g()*1.7);E.translateX(g()-.5),E.translateZ(g()*1.28)}}}for(const x of[30,1800]){if(x<u||x>=u+100)continue;const A=b0(x);for(const T of[-1,1]){A(W(S,p,0,0,0,.54,5.1,.65),T*6.7,2.5),A(W(S,f,0,0,0,.65,1.4,.76),T*6.7,.72);for(const C of[1.7,2.1])A(W(S,f,0,0,0,.55,.16,.67),T*6.7,C)}A(W(S,p,0,0,0,14.06,1.73,.49),0,4.99),A(Te(S,x===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}In(S)}}update(t,e){this.clock+=Math.min(e,.1);const i=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const s=i.speed>4?Math.max(Math.min(.12,i.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+i.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:gc.damp(this.cloud,s,s>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const r=this.dust.material;r.color.setHex(t.weather===2?14411492:t.weather===1?10781803:14921340),r.opacity=this.cloud*(t.weather===1?.28:.52);const a=this.dust.geometry.getAttribute("position");for(let o=0;o<a.count;o++){const c=(this.clock*(1.26+Math.min(i.speed,40)*.041)+o*.371)%1,l=o%2?1:-1,h=c*1.72;a.setXYZ(o,l*(.78+h*(.3+o*17%11/11))-t.driftAngle*(1.48+c*4.1),.1+c*(.48+o%7*.13),1.36+c*3.32)}a.needsUpdate=!0}}const ox=new B(0,1,0),Wl=6586275;function lx(){return new Ze({side:ln,uniforms:{loop:{value:0},len:{value:Ni},grain:{value:Ac()},weather:{value:0},brakes:{value:0},mist:{value:new ie(Wl)},density:{value:.009}},vertexShader:`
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
      }`})}function kn(n,t,e,i,s,r,a,o){const c=[],l=[],h=[];for(let p=e;p<=i;p+=2){const f=Xn(p,n.userData.dir);for(const[g,m]of[[s,r],[a,o]])c.push(f.x+g*Math.cos(f.heading),f.y+m,f.z+g*Math.sin(f.heading)),l.push(g,p);const v=p-e;v&&h.push(v-2,v-1,v,v-1,v+1,v)}const d=new Ce;d.setAttribute("position",new re(c,3)),d.setAttribute("uv",new re(l,2)),d.setIndex(h),Ut(n,d,t)}function cx(){const n=fe(256,512,e=>{let i=17;const s=()=>(i=Math.imul(48271,i)>>>0)/4294967296;e.fillStyle="#0b111e",e.fillRect(125,39,6,473);for(let r=406;r>10;r-=6+s()*10)for(const a of[-1,1]){const o=(4+Math.pow(r/415,.78)*100)*(.55+.58*s()),c=o*(.15+s()*.33),l=["#091421","#0d1b2a","#192a38","#24364a","#112037"][Math.floor(s()*5)];e.strokeStyle=l,e.lineWidth=3,e.beginPath();for(let h=0;h<23;h++){const d=h/23,p=128+a*d*o,f=r+c*d+(s()-.5)*9;e.moveTo(p,f),e.lineTo(p+a*(2+s()*15),f-4+s()*24),e.lineTo(p+a*2,f+14*s())}e.stroke(),e.strokeStyle="#6b82a060",e.lineWidth=1,e.beginPath();for(let h=0;h<16;h++){const d=s(),p=128+a*d*o,f=r+c*d+(s()-.5)*7;e.moveTo(p,f),e.lineTo(p+a*s()*12,f+s()*6)}e.stroke()}}),t=It(16777215,n);return t.alphaTest=.45,t}function hx(){return It(16777215,fe(256,192,n=>{n.fillStyle="#fff4d5",n.fillRect(0,0,256,192),n.fillStyle="#ed3819";for(const t of[-22,99]){n.beginPath();for(const[e,i]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])n.lineTo(e+t,i);n.fill()}}))}function dx(){const n=fe(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let i=-1;i<=8;i++){const s=i*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(i+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return n.wrapS=n.wrapT=ti,n.repeat.set(1/6,1/6),It(12832478,n)}function ux(n,t,e,i){const s=i!=="up",r=Nr(i).length-1,a=It(1520950),o=It(1581876),c=fe(128,128,T=>{T.strokeStyle="#3e4859",T.lineWidth=1.4,T.beginPath();for(let C=-128;C<=256;C+=12)T.moveTo(C,0),T.lineTo(C+128,128),T.moveTo(C,0),T.lineTo(C-128,128);T.stroke()});c.wrapS=c.wrapT=ti,c.repeat.set(.51,.51);const l=It(10270422,c);l.transparent=!0,l.depthWrite=!1,l.opacity=.55,l.forceSinglePass=!0;const h=It(16777215,fe(1024,128,T=>{T.fillStyle="#172341",T.fillRect(0,0,1024,128),T.fillStyle="#25ffdb",T.fillRect(0,113,1024,15),T.font="italic 900 73px Arial",T.textAlign="center",T.fillText("NIGHT RUN    //    RACING",512,83,940)})),d=It(16777215,fe(512,256,T=>{T.fillStyle="#13192b",T.fillRect(0,0,512,256);for(let _=0;_<32;_++)for(let M=0;M<14;M++)T.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(_*M+M+_*5)%7],T.fillRect(_*16,18*M,14,15);let C=145;const w=()=>(C=Math.imul(48271,C)>>>0)/4294967296;for(let _=0;_<16;_++)for(let M=0;M<43;M++){const y=M*12+2*w(),P=_*16+Math.floor(5*w());w()<.18||(T.fillStyle="#161a2b",T.fillRect(y,P,11,13),T.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(w()*6)],T.fillRect(y+1,P+3,8,8),T.fillStyle="#211727",T.fillRect(y+3,P-1,5,5))}T.fillStyle="#211f2d",T.fillRect(241,0,28,256),T.fillStyle="#9b8f90";for(let _=0;_<20;_++)T.fillRect(241,_*13,28,2);T.fillStyle="#fffdef",T.fillRect(0,0,512,6)})),p=It(1845045),f=It(8885161),v=It(5398647),g=It(14282491),m=It(16764517),u=hx(),b=dx(),S=It(16777215,fe(1024,128,T=>{T.fillStyle="#121b2c",T.fillRect(0,0,1024,128),T.fillStyle="#33fbe6",T.fillRect(0,119,1024,9),T.font="italic 900 63px Arial",T.textAlign="center",T.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let C=0;C<8;C++)for(let w=0;w<4;w++)(C+w)%2===0&&(T.fillStyle="#e6efff",T.fillRect(C*30,30*w,30,30),T.fillRect(784+C*30,30*w,30,30))}));let x=433;const A=()=>(x=Math.imul(48271,x)>>>0)/4294967296;for(let T=s?0:-100;T<(s?r:r+100);T+=100){const C=new xe,w=new xe,_=s?Math.min(r,T+100):T+100;C.userData.dir=i,C.userData.mid=T+50,n.add(C),C.add(w),kn(C,t,T,_,-5.4,0,5.4,0);const M=!s&&T>=100&&T<1400?Math.sign(Xn(T+48,"up").k):0;for(const y of[-1,1]){const P=y*5.24;if(kn(C,s?a:p,T,_,y*5.3,-.02,y*27,s?-.24:-5.4),s){const E=C.children.length;kn(C,l,T,_,y*6.24,.2,y*6.38,2.7);const D=C.children[E].geometry.attributes.uv;for(let F=0;F<D.count;F++)D.setXY(F,D.getY(F),F%2*2.5);kn(C,v,T,_,y*6.38,2.68,y*6.38,2.74),kn(C,v,T,_,y*6.3,1.25,y*6.3,1.31)}else kn(C,o,T,_,y*27,-5.4,y*27,-73),y===M&&kn(C,p,T,_,y*7.4,4.53,y*23,-2.4);if(kn(C,f,T,_,P,s?0:.4,P,s?.94:.68),kn(C,v,T,_,P-y*.016,.445,P-y*.016,.519),kn(C,g,T,_,P-y*.018,.659,P-y*.018,.686),y===M){const E=C.children.length;kn(C,b,T,_,y*5.82,0,y*7.4,4.54);const D=C.children[E].geometry.attributes.uv;for(let F=0;F<D.count;F++)D.setXY(F,D.getY(F),F%2*4.54)}}for(let y=T;y<_;y+=2){const P=Xn(y,i),E=(R,D,F,V=0)=>(R.position.set(P.x+D*Math.cos(P.heading),P.y+F,P.z+D*Math.sin(P.heading)),R.rotation.y=-P.heading+V,R);for(const R of[-1,1]){if(s&&y%6===0&&(E(W(w,v,0,0,0,.072,2.81,.072),R*6.31,1.41),y%30===0&&E(W(w,g,0,0,0,.15,.11,.14),R*6.31,2.82)),s&&y%10===0&&Math.abs(P.k)<.006&&(E(Te(w,h,0,0,0,9.94,.91),R*5.16,.49,Math.PI*.5).scale.x=-R),s&&y%20===0&&(y<132||y>r-100||Math.abs(P.k)>.006&&P.k*R<0&&y%120<80)){const D=E(Te(w,d,0,0,0,19.96,9),R*14,3.52,Math.PI*.5);D.rotation.order="YXZ",D.rotation.x=R*.81,E(W(w,v,0,0,0,6.2,.32,20),R*15,9.6),E(W(w,g,0,0,0,.29,.15,19.72),R*12.04,9.41),E(W(w,p,0,0,0,.29,9.6,.29),R*16,4.8)}if(y%4===0&&(E(W(w,v,0,0,0,.12,.84,.13),R*5.33,.4),y%8===0&&E(W(w,m,0,0,0,.106,.12,.088),R*5.3,.87)),Math.abs(P.k)>.006&&R*P.k<0&&y%12===0&&(E(W(w,v,0,0,0,.078,1,.08),R*5.31,1.04),E(Te(w,u,0,0,0,1.19,.88),R*5.29,1.63,-R*.59).scale.x=-R),!s&&(R===M||R*P.k>.001||y%6===0)&&(y>70&&y<1430||R===1)){const D=7+A()*12,F=8+A()*13,V=R===M?.3*(F-6):-4.5;E(Te(w,e,0,0,0,D*.55,D),R*F,V+D*.5,R*(A()*.63+.23)),E(Te(w,e,0,0,0,D*.49,D*.97),R*F,V+D*.485,-R*.86)}!s&&(y===0||y===Ni)&&E(W(w,p,0,0,0,.28,5.64,.32),R*5.06,2.82)}if(y===(s?20:0)||!s&&y===Ni){if(s)for(const R of[-1,1])E(W(w,v,0,0,0,.26,5.64,.32),R*5.29,2.82);E(W(w,p,0,0,0,10.8,1.27,.32),0,5.55);for(const R of[-1,1])E(Te(w,S,0,0,0,10.32,1.22),0,5.55,R>0?0:Math.PI).translateZ(.17)}if((y-8)%32===0){const R=(y-8)%64===0?-1:1;E(W(w,v,0,0,0,.113,7.8,.113),R*5.51,3.9),E(W(w,v,0,0,0,2.25,.092,.12),R*4.42,7.82),E(W(w,m,0,0,0,1.26,.11,.34),R*3.44,7.73);const D=P.x+R*3.44*Math.cos(P.heading),F=P.z+R*3.44*Math.sin(P.heading);Ue(C,16758352,D,P.y+7.63,F,5.72,4.19,.65),Ue(C,16773081,D,P.y+7.65,F,2.33,.38,1)}}In(w)}}class fx{constructor(){N(this,"scene",new _c);N(this,"tracks",new Map);N(this,"track",new xe);N(this,"camera",new Ke(52,1,.09,260));N(this,"road",lx());N(this,"trees",cx());N(this,"drops",Xd());N(this,"fog",new Er(Wl,.009));N(this,"rally");N(this,"city",new Ar().load(he.venues[1].image));N(this,"sky",new Ar().load(he.venues[3].image));this.city.colorSpace=this.sky.colorSpace=Ve,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,i,s){const r=i.direction==="rally";r&&!this.rally&&(this.rally=new ax,this.scene.add(this.rally.dust));const a=r||i.loop?i.direction:"up";this.tracks.get(a)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(a)??new xe,this.tracks.has(a)||(r?this.rally.build(this.track):ux(this.track,this.road,this.trees,a),this.tracks.set(a,this.track)),this.scene.add(this.track));const{root:o}=e,c=i.car,l=i.at,h=l.heading;o.parent!==this.scene&&this.scene.add(o);const d=this.camera,p=l.x+i.offset*Math.cos(h),f=l.z+i.offset*Math.sin(h),v=Xn(i.progress+8,i.direction),g=i.driftAngle,m=r?h+i.headingError*.68+v.k*2.1+g*.16:h+i.headingError*.57+v.k*3.3;this.track.rotation.y=m,this.track.position.set(-p,-l.y,-f).applyAxisAngle(ox,m);for(const T of this.track.children){const C=Math.abs(T.userData.mid-i.position);T.visible=C<(r?190:292)||i.loop&&i.lapLength-C<292}o.position.set(0,.012,0),o.rotation.set(Math.atan(l.grade),m-h-i.headingError-g,0,"YXZ"),e.fitTires(c.spec.tireGeometry),e.tick(c.distance,c.speed,c.accel,c.shifting,s,{steer:i.wheelAngle,lateral:i.lateral,brake:i.brake,drift:i.driftAngle,hit:i.contact>.76}),d.aspect=innerWidth/innerHeight,d.fov=51+Math.min(7,c.speed*.156)+Math.max(0,1-d.aspect)*26;const u=(r?6.56:6.32)+Math.max(0,1-d.aspect)*3.8;d.position.set(0,(r?2.18:2.36)-l.grade*u,u),d.lookAt(0,(r?1.14:.91)-Math.min(1,Math.max(0,(d.aspect-.62)*1.8))*1.74+v.grade*8,-8),d.updateProjectionMatrix();const b=i.weather,S=r?this.rally.sky:i.loop?this.city:this.sky;if(this.scene.background=S,r?(S.repeat.set(Math.min(.93,.356*d.aspect),1.05),S.offset.set((1-S.repeat.x)*(.74+.25*Math.sin(m)),1-S.repeat.y-.23)):(S.repeat.set(Math.min(.89,.44*d.aspect),i.loop?1.79:1.08),S.offset.set((1-S.repeat.x)*(.5+.47*Math.sin(m)),1-S.repeat.y-(i.loop?.12:.11))),this.scene.backgroundIntensity=r?[1,.76,.88][b]:[1,.53,.9][b],this.fog.density=[.009,.012,.015][b],this.fog.color.setHex(r?[11240832,8814214,10790058][b]:[Wl,5531274,10202060][b]),this.rally&&(this.rally.dust.visible=!1,r)){this.rally.update(i,s);const T=this.rally.road.uniforms;T.mist.value.copy(this.fog.color),T.density.value=this.fog.density,T.weather.value=b,T.carYaw.value=o.rotation.y,T.brake.value=i.brake}this.trees.color.setHex(b===2?12114431:16777215);const x=this.road.uniforms,A=this.drops.material.uniforms;x.mist.value.copy(this.fog.color),x.density.value=this.fog.density,x.loop.value=+i.loop,x.len.value=i.lapLength,x.weather.value=b,x.brakes.value=i.brake,this.drops.visible=b!==0,A.snow.value=b===2,A.time.value+=s,A.size.value=t.getPixelRatio(),A.travel.value=c.distance,A.speed.value=c.speed/50,t.render(this.scene,d)}}class px{constructor(t,e){N(this,"renderer");N(this,"lookup");N(this,"scene",new _c);N(this,"camera",new Ke(32,1,.08,90));N(this,"mirror",new Ke);N(this,"buffer",new ei(768,432));N(this,"ground");N(this,"model");N(this,"thumbnails",new Map(Object.entries(kd)));N(this,"thumbs",new ei(448,218));N(this,"wall",fe(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[i,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=Ve,this.scene.background=this.wall,this.ground=new je(new es(130,130),new Ze({uniforms:{image:{value:this.buffer.texture},transform:{value:new Ee},tint:{value:new ie},garage:{value:Rc},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${Ld}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,i=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,i,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const i=this.camera;i.clearViewOffset();const{width:s,height:r}=this.thumbs;i.aspect=s/r,i.fov=25,i.position.set(-5.98,2.13,3.8),i.lookAt(0,.618,0),i.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,c=o.getClearColor(new ie).clone(),l=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,i),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(c,l);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),p=d.createImageData(s,r),f=s*4;for(let g=0;g<r;g++)p.data.set(a.subarray(g*f,(g+1)*f),(r-g-1)*f);d.putImageData(p,0,0);const v=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,v),this.scene.background=this.wall,this.ground.visible=!0,v}draw(t,e,i,s,r){this.use(t.id,t.tireGeometry,s,!1);const a=window.innerWidth,o=window.innerHeight,c=a/o,l=c<1.1,h=this.renderer,d=this.camera,p=Math.min(l?.707:1.33,c*(l?1.135:.832));d.fov=2*Math.atan(.5/(p*1.17))*180/Math.PI;const f=l?.5:.643,v=l?.325:r?.4:.383,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new B):new B(0,.671,0);g&&(m.y+=.09,m.z-=.085);const u=l?0:.27+.49*Math.cos(e)**4,b=(g?2.31:8.38-u)+Math.max(0,i-2.225)*.46;d.position.set(m.x-Math.sin(e)*b,g?m.y+.76+(i-2.225)*.62:i,m.z+Math.cos(e)*b),d.lookAt(m),d.setViewOffset(a,o,(.5-f)*a,(.5-v)*o,a,o),d.updateProjectionMatrix();const S=this.mirror;S.copy(d),S.position.y*=-1,S.lookAt(m.x,-m.y,m.z),S.setViewOffset(a,o,(.5-f)*a,(v-.5)*o,a,o),S.updateProjectionMatrix(),S.updateMatrixWorld();const x=this.ground.material.uniforms,A=this.model.root.children.find(T=>T instanceof xe&&T.position.z>0);x.axle.value=(A?.position.z??1.3)*this.model.root.scale.z,x.halfWidth.value=Math.abs(A?.position.x??.836)*this.model.root.scale.x,x.tint.value.set(t.color),x.transform.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,S),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function mx(){const n=fe(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((i,s)=>e.addColorStop(s/6,i)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let i=0;i<4;i++){const s=i*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let i=16;i<1024;i+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(i,59,72,16),t.fillStyle="#ffefac",t.fillRect(i+5,64,62,5)});return n.wrapS=ti,n.repeat.x=60,It(16777215,n)}function gx(){const n=fe(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let i=-128;i<646;i+=12)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.moveTo(i,0),e.lineTo(i-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});n.wrapS=ti,n.repeat.x=90;const t=It(16777215,n);return t.transparent=!0,t.depthWrite=!1,t}function Rs(n,t,e){return It(16777215,fe(1024,160,i=>{i.fillStyle=e,i.fillRect(0,0,1024,160),i.fillStyle=t,i.fillRect(0,0,1024,7),i.fillRect(0,153,1024,7),i.textAlign="center",i.font="italic 900 102px Arial, sans-serif",i.shadowColor=t,i.shadowBlur=17,i.fillText(n,512,118,905),i.shadowBlur=0;for(let s=0;s<3;s++){i.beginPath();let r=24+s*18;i.moveTo(r,133),i.lineTo(r+31,29),i.lineTo(r+42,29),i.lineTo(r+11,133),i.fill()}}))}function vx(n){const t=new xe;n.add(t);const e=It(2175313),i=It(7835049),s=mx(),r=gx(),a=It(15137535),o=It(16723535),c=[Rs("夜  走  會","#f4fcff","#2b30aa"),Rs("AXION    TIRES","#fafcff","#c51a34"),Rs("K  A  I  T  O","#56fff2","#061938"),Rs("流  星  工  業","#fff3d3","#b5284f")],l=[100,200,300].map(v=>Rs(v+" M","#edffff","#086165")),h=[];for(const v of[-1,1]){const g=5.34*v;Te(t,s,g,.495,-270,600,1.01).rotation.y=-v*Math.PI*.5,Te(t,r,g+.05*v,1.528,-270,600,1.11).rotation.y=-v*Math.PI*.5;for(const m of[1,1.95])W(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const u=-15-m*24;if(W(t,e,g,.8+2.8,u,.123,7.2,.142),W(t,i,g-.068*v,3.6,u,.035,7.2,.08),W(t,e,g-.85*v,7.315,u,1.86,.096,.136).rotation.z=-v*.19,W(t,i,g-1.91*v,7.48,u,.934,.14,.262),W(t,a,g-1.91*v,7.394,u,.881,.051,.254),h.push(new B(g-1.91*v,7.25,u+.08)),m%3!==1&&(Te(t,c[(m+(v>0?1:0))%4],g-.09*v,1.496,u+6,6.34,.93).rotation.y=-v*Math.PI*.5),m%4===1)for(let b=0;b<4;b++)W(t,o,g-.081*v,1.12,u+2.1+b*1.55,.052,.15,.48)}l.forEach((m,u)=>{Te(t,m,g-.5*v,2.24,-100*(u+1),2.15,.528),W(t,e,g,1.665,-100*(u+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){W(t,e,6.46*v,8,m,1.08,16,1.7),W(t,i,6.46*v,8,m+.88,.675,16,.05),W(t,o,6.46*v,16.12,m,.207,.175,.207),W(t,a,6.46*v,8,m+.926,.088,16,.073);for(const u of[-1,1])for(let b=1;b<6;b++){const S=5.8*b,x=12.85-b*.616;W(t,i,6.47*v,x/2+2,m+S*u/2,.07,Math.hypot(x,S),.07).rotation.x=-u*Math.atan2(S,x)}}}for(const v of[-84,-226,-368])W(t,e,0,13.67,v,13,.667,1.12),W(t,i,0,13.51,v+.56,13,.263,.05);for(const v of[-1,1])W(t,e,v*5.1,3,-402,.35,6,.48);Te(t,Rs("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),In(t);const d=fe(128,128,v=>{const g=v.createRadialGradient(64,64,0,64,64,64);for(const[m,u]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,u);v.fillStyle=g,v.fillRect(0,0,128,128)}),p=It(16777215,d);p.transparent=!0,p.blending=Pa,p.depthWrite=!1,p.forceSinglePass=!0;const f=new xe;n.add(f);for(const v of h)Te(f,p,v.x,v.y,v.z,5.15,4.6),Te(f,p,v.x,v.y,v.z,8.715,.525);In(f)}function _x(n){const t=new Ze({uniforms:{noiseTex:{value:Ac()},reflectionMap:{value:n},surface:{value:0},mist:{value:new ie},mirror:{value:new Ee},cars:{value:new we}},vertexShader:`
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
      }`}),e=new je(new es(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const Xo=(n,t,e)=>Math.min(e,Math.max(t,n)),Xi=-1.64,y0=matchMedia("(prefers-reduced-motion: reduce)").matches;class xx{constructor(t,e){N(this,"mountain");N(this,"renderer");N(this,"scene",new _c);N(this,"studio");N(this,"camera",new Ke(47,1,.14,240));N(this,"rear",new Ke);N(this,"sky",new Ge);N(this,"drops",Xd());N(this,"venue",-1);N(this,"rivalId",Ps.id);N(this,"player",da(Yn,this.sky));N(this,"rival",da(Ps,this.sky));N(this,"models",new Map([[Yn.id,this.player]]));N(this,"buffer",new ei(512,256,{depthBuffer:!0}));N(this,"road",_x(this.buffer.texture));N(this,"particles",new xe);N(this,"smoke",[]);N(this,"shake",0);N(this,"follow",0);N(this,"fov",0);N(this,"width",0);N(this,"height",0);N(this,"scale",1);N(this,"frame",0);N(this,"fpsTime",0);N(this,"fpsCount",0);N(this,"normalFrames",0);N(this,"quality","auto");N(this,"resized",!0);N(this,"elapsed",0);N(this,"lastPos",0);N(this,"mirrorFrame",-1);N(this,"aim",0);this.renderer=new Jv({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new px(this.renderer,s=>this.model(s)),this.scene.fog=new Er(4221347,.0082),this.sky.colorSpace=Ve,this.sky.wrapT=this.sky.wrapS=Ci,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),vx(this.scene);const i=fe(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new Ua(new xc({map:i,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??da(vn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[i,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(i);break}}return e}preview(t,e,i,s,r){this.resized&&this.resize(),this.studio.draw(t,e,i,s,r)}conditions(t){const{venue:e,weather:i}=t.conditions;this.venue!==e&&(this.venue=e,new Td().load(he.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=da(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=i===2?"#929ebd":he.venues[e].fog;this.scene.fog=new Er(s,.0082+i*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=i,this.drops.visible=i!==0,this.drops.material.uniforms.snow.value=i===2,this.scene.backgroundIntensity=[1,.69,.85][i],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,i=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);const s=Xo(Math.round(t*i*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((i,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;i.material.opacity=(1-r)*a.slip*.73,i.visible=i.material.opacity>.009,i.visible&&(i.position.set((s<7?Xi:-Xi)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),i.material.rotation+=e*(.55+s*.37),i.scale.setScalar(.7+r*1.67))})}renderPass(t,e,i){this.prepare(e,i),this.mountain??(this.mountain=new fx),this.mountain.draw(this.renderer,this.player,t,e)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=Xo(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const i=this.resized;return i&&this.resize(),i}render(t,e,i){const s=t.player,r=t.rival,a=this.prepare(e,i);this.elapsed+=e;const o=this.width/this.height<1.02,c=1-Math.exp(-e*4.25),l=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*c*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,c*3),this.fov+=((y0?0:l*.095+Math.max(0,s.accel)*.006)-this.fov)*c,this.aim+=(Xo((r.distance-s.distance)/8,-1,1)-this.aim)*c;const h=this.follow,d=this.camera,p=d.aspect,f=Math.min(1.16,p*(o?.688:.655))*(1-this.fov);d.fov=2*Math.atan(.5/f)*180/Math.PI;const g=(o?.27:.342)*(1-h)+.012*h,m=o?.31:.374,u=1.586+.238*h+(y0?0:this.shake),b=f/p,S=o?4.85:4.4;d.position.set(Xi-(o?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,u,-s.distance+2.2+S+h*.77),d.rotation.set(0,-g,0);const x=o?.38:.353,A=m+b*.044+(o?.157:.105)*h;d.setViewOffset(this.width,this.height,(.5-A)*this.width,(.5-x)*this.height,this.width,this.height),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*p/1.5+.1),1/(x+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Xi,0,-s.distance),this.rival.root.position.set(-Xi,0,-r.distance),this.player.fitTires(s.spec.tireGeometry),this.rival.fitTires(r.spec.tireGeometry),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e,{manual:!0,won:t.result?.victory}),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e,{manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const T=this.road.material.uniforms;T.cars.value.set(Xi,-s.distance,-Xi,-r.distance);const C=this.drops.material.uniforms;if(C.time.value=this.elapsed,C.speed.value=l,C.travel.value=s.distance,C.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,a||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:i?1:4)){this.mirrorFrame=this.frame;const w=this.rear;w.copy(d),w.position.y*=-1,w.setViewOffset(this.width,this.height,(.5-A)*this.width,(x-.5)*this.height,this.width,this.height),w.updateProjectionMatrix(),w.updateMatrixWorld(),T.mirror.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,w),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,d)}}const S0=n=>Math.min(1,Math.max(0,n));class Mx{constructor(t){N(this,"b");N(this,"keys",new Set);N(this,"left",-1);N(this,"right",-1);N(this,"gas",0);N(this,"pedal",0);N(this,"change",0);N(this,"shiftClutch",0);N(this,"originX",0);N(this,"originY",0);N(this,"rightY",0);N(this,"moved",!1);N(this,"span",100);N(this,"starting",!1);N(this,"changed",!1);this.b=t;const e=H("#left"),i=H("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,c=r.phase==="racing"&&r.player.speed>2;!this.changed&&c&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=S0(1-a/(this.span*.86))}),i.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(i,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),i.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=S0((this.starting?.57:1)+r/this.span*1.45))});for(const s of[i,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const i=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,i),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const wi=Fe.tireWidth.filter(n=>n.id!=="stock"),qo=n=>{const t=Hn({...at.tuning,tireWidth:n},vn(at.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},w0=()=>Fe.tireWidth.some(n=>n.id===at.tuning.tireWidth)?at.tuning.tireWidth:"stock";function bx(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${wi.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function yx(n){const t=document.querySelector(".width-panel");if(!t)return;let e=w0();const i=qo("stock"),s=wi.map(({id:o,widthMm:c})=>({id:o,widthMm:c}));s.some(o=>o.widthMm===i)||(s.push({id:"stock",widthMm:i}),s.sort((o,c)=>o.widthMm-c.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=vn(at.car),c=Hn(at.tuning,o),l=Hn({...at.tuning,tireWidth:e},o),h=qo(e);r.value=String(s.findIndex(v=>v.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+i+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Ns.map(v=>{const g=ks(c,v),m=ks(l,v),u=g?(m/g-1)*100:0,b=Math.abs(u)<.05?"±0.0%":`${u>0?"+":""}${u.toFixed(1)}%`;return`<div><b>${v.name}</b><span>100 → ${(100+u).toFixed(1)}</span><strong class="${u>.05?"up":u<-.05?"down":""}">${b}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=wi[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=wi.at(-1).widthMm;const p=t.querySelector("[data-width-apply]");p.disabled=e===w0(),p.textContent=p.disabled?"装着中":"無料で適用";const f=t.closest("#sheet")?.querySelector('button[value="test"]');f&&(f.textContent=p.disabled?"試走":"適用して試走",f.dataset.width=p.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const c=o.target.closest("button");if(!c)return;const l=qo(e);if(c.hasAttribute("data-width-stock")&&(e="stock"),c.hasAttribute("data-width-minus")&&(e=[...wi].reverse().find(h=>h.widthMm<l)?.id??wi[0].id),c.hasAttribute("data-width-plus")&&(e=wi.find(h=>h.widthMm>l)?.id??wi.at(-1).id),c.hasAttribute("data-width-apply")){n(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const Si=n=>"¥"+n.toLocaleString("ja-JP"),Jd={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},Sx=n=>n.length?n.map(t=>Jd[t]).join(" / "):"変速なし",T0={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},wx={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class Tx{constructor(t){N(this,"actions");N(this,"bg",H("#overlay"));N(this,"sheet",H("#sheet"));N(this,"tab","settings");N(this,"cat","engine");N(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const i=e.target.closest("button");if(!i||i.disabled)return;const[s,r]=i.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="manga")return Ca("drag",!0);if(s==="test")return i.dataset.width&&io("tireWidth",i.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Zt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){Ql(s==="story"),t.restart(),$t&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(En()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!En()&&(at[s]=Number(r),Vn(),t.rebuild()),s==="mode"&&!o&&(at.mode=r,Vn(),t.rebuild()),s==="quality"&&(at.quality=r,Vn(),t.rebuild()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!o&&(io(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const c=this.sheet.querySelector(".content");c&&(c.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),i=e.phase!=="staged",s=(c,l)=>c===l?'class="selected"':"",r=Object.keys(or).map(c=>`<button value="mode:${c}" ${i?"disabled":""} ${s(at.mode,c)}>${or[c].name}</button>`).join(""),a=["auto","high","low"].map((c,l)=>`<button value="quality:${c}" ${s(at.quality,c)}>${["自動","高画質","軽量"][l]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${i?"モード変更はリトライ後にできます。":or[at.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${at.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${i?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${i?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(T0).map(c=>`<button value="tab:${c}" ${s(t,c)} ${i&&(c==="parts"||c==="track")?"disabled":""}>${T0[c]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':i?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&$t&&!i?'<button value="test">試走</button>':""}<button class="primary" value="close">${i?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!i&&yx(c=>{const h=H("#sheet .content").scrollTop;io("tireWidth",c),this.actions.rebuild(),this.open("parts"),H("#sheet .content").scrollTop=h})}story(){const t=N0(),e=he.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span>${$t?'<button value="manga" id="readDrag">漫画を読む</button>':""}<button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${he.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+he.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?he.venues[e.venue].name+"　/　"+he.weather[e.weather].name+"　　VS　"+e.driver+"　"+vn(e.rival).name:"全8章クリア　/　所有 "+at.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${he.stages.map((i,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${$t?'<div class="carName"><b>'+vn(at.car).name+"　/　所有 "+at.collection.length+" 台</b><strong>所持金 "+Si(at.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+Si(e.bonus)+"</b></div>":""}
        ${$t&&e&&!Os()?"<small>おすすめ　"+vn(e.pick).name+"　"+(Ei(e.pick)?"所有済み":Si(Yi(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${$t?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Os()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`,$t&&Ca("drag")}track(){const{venue:t,weather:e}=this.actions.race().conditions,i=En()?"disabled":"";return`<div class="venues">${he.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+i+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${he.weather.map((s,r)=>"<button "+i+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${En()?"この章ではコースと天候が固定されます。 ":""}${he.weather[e].help}　${he.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,i=vn(at.car),s=Fe.tires.find(l=>l.id===at.tuning.tires)??Fe.tires[0],r=l=>{const h=Hn({...at.tuning,tires:l.id},i).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=l=>{const h=Hn({...at.tuning,tires:l},i),d=Hn({...at.tuning,tires:"stock",tireWidth:"stock"},i);return'<small class="tire-scores">純正比　'+he.weather.map(p=>{const f=Math.round(100*h.grip*ks(h,p)/(d.grip*ks(d,p)));return p.name+' <em class="'+(f>100?"plus":f<100?"minus":"")+'">'+f+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?i.stockTire.name:s.name,c=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${$t?Si(at.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${C0(e)} Nm　<strong>${Oa(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${i.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${P0.map(l=>`<button value="cat:${l}" class="${l===t?"selected":""}">${wx[l]??l}</button>`).join("")}</div>
    `;return t==="tireWidth"?c+bx():c+`<div class="stock">${Fe[t].map(l=>{const h=B0(t,l.id),d=at.tuning[t]===l.id;return`<div><span><b>${l.name}</b><small>${("description"in l?l.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(l)?"　/　"+r(l):""}</small>${t==="tires"?a(l.id):""}</span><button value="part:${l.id}" ${d||!h&&at.cash<l.price?"disabled":""}>${d?"装着中":l.id==="stock"?"純正に戻す":h?"装着":"購入 "+Si(l.price)}</button></div>`}).join("")}</div>`}result(t,e,i){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Zt?"試走結果　／　賞金・章・本番の記録は変わりません":$t?(Zn?"「"+Zn.title+"」クリア　初回ボーナス "+Si(Zn.bonus)+" 込み":En()?.goal??"全章クリア")+"　所持金 "+Si(at.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${or[at.mode].name}</span>
       <span class="cash">${Zt?"試走":$t?"＋"+Si(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${Ri(t.finishTime)} <small>s</small></strong><div><span>${e?(Zt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+Ri(s)+" s":Zt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?Ri(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?Ri(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":Ri(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Jd[t.launchGrade]}</b></div>
        <div>シフト <b>${Sx(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${i?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button>':'<button value="'+($t?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${$t&&!Zt?'<button value="story" class="primary">'+(Zn?En()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Zt?'<button class="primary" value="retry">再試走　↻</button>':!$t||!Zn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`}}const tn=(n,t=1)=>Number.isFinite(n)?Math.max(0,Math.min(t,n)):0;function $o(n){const t=n?.displacement??2e3,e=(n?.redline??7500)<6e3,i=tn((t-1200)/4e3),s=n?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(n?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+i*.095,.29-i*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*i,turbo:e?0:1,grit:e?.1:.049+i*.029}}class Ex{constructor(){N(this,"ctx");N(this,"master");N(this,"drive");N(this,"tone");N(this,"engine",[]);N(this,"engineGains",[]);N(this,"rival");N(this,"rivalGain");N(this,"road");N(this,"roadFilter");N(this,"tire");N(this,"tireFilter");N(this,"gravel");N(this,"grit");N(this,"gravelFilter");N(this,"intake");N(this,"intakeFilter");N(this,"timbre",$o());N(this,"currentSpec");N(this,"lastThrottle",0);N(this,"lastBoost",0);N(this,"lastVent",-10);N(this,"raceGains",[]);N(this,"turbo");N(this,"turboGain");N(this,"noise");N(this,"muted",!1);N(this,"paused",!1);N(this,"lastShift",!1);N(this,"lastPop",-10);N(this,"persistent",[]);N(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=4,i.attack.value=.006,i.release.value=.18,e.connect(i).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let R=0;R<o.length;R++){const D=R*2/(o.length-1)-1;o[R]=Math.tanh(D*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const c=["sine","triangle","sawtooth","sine","triangle"],l=this.timbre.gains;for(let R=0;R<c.length;R++){const D=t.createOscillator(),F=t.createGain();D.type=c[R],D.frequency.value=30,F.gain.value=l[R],D.detune.value=[0,0,-1.8,1.3,-3.2][R],D.connect(F).connect(a),D.start(),this.engine.push(D),this.engineGains.push(F)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let p=2463534242;for(let R=0;R<d.length;R++)p^=p<<13,p^=p>>>17,p^=p<<5,d[R]=(p>>>0)/2147483648-1;this.noise=h;const f=t.createBuffer(1,d.length,t.sampleRate),v=f.getChannelData(0);for(let R=80;R<d.length-70;){const D=d[R];for(let F=0;F<70;F++){const V=1-F/70;v[R+F]=D*V*V*(.48*d[R+F]+.52*Math.sin(F*.29))}R+=Math.floor((.002+(1+d[R-2])*.003)*t.sampleRate)}const g=(R=h,D=0)=>{const F=t.createBufferSource();return F.buffer=R,F.loop=!0,F.start(0,D),this.persistent.push(F),F},m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=350,this.roadFilter=m;const u=t.createGain();u.gain.value=0,this.road=u,g().connect(m).connect(u).connect(e);const b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=1750,b.Q.value=1.45,this.tireFilter=b;const S=t.createGain();S.gain.value=0,this.tire=S,g(h,.65).connect(b).connect(S).connect(e);const x=this.grit=g(f),A=this.gravel=t.createGain(),T=this.gravelFilter=t.createBiquadFilter();T.type="lowpass",T.Q.value=.5,A.gain.value=0,x.connect(T).connect(A).connect(e);const C=this.intake=t.createGain(),w=this.intakeFilter=t.createBiquadFilter();w.type="bandpass",w.Q.value=1.15,C.gain.value=0,g(h,1.32).connect(w).connect(C).connect(e);const _=t.createOscillator();_.type="sine",_.frequency.value=600;const M=t.createGain();M.gain.value=0,_.connect(M).connect(e),_.start(),this.turbo=_,this.turboGain=M;const y=t.createOscillator();y.type="triangle";const P=t.createBiquadFilter();P.type="lowpass",P.frequency.value=700;const E=t.createGain();E.gain.value=0,y.connect(P).connect(E).connect(e),y.start(),this.rival=y,this.rivalGain=E,this.raceGains=[s,u,S,M,E,C,A],this.persistent.push(C,w,A,T,e,i,s,r,a,m,u,b,S,_,M,y,P,E)}target(t,e,i=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,i)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=$o(t.spec),this.engineGains.forEach(({gain:y},P)=>this.target(y,this.timbre.gains[P],.018)));const e=tn(t.rpm,1e4),i=tn(t.speed,120),s=t.stalled?0:tn(t.throttle),r=this.timbre.turbo*tn(t.boost),a=tn(t.slip),o=t.slow?.72:1,c=Math.max(12,e/60)*o;for(let y=0;y<this.engine.length;y++)this.target(this.engine[y].frequency,c*this.timbre.orders[y],.032);const l=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+l*.5)*(t.slow?.8:1),t.shifting?.02:.045),this.target(this.tone.frequency,340+(e*.2+l*740)*this.timbre.cutoff,.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*o),this.target(this.intake.gain,this.timbre.grit*l*(.36+tn(e/6600)*.64));const h=t.pass,d=tn(h?.weather??t.weather??0,2),p=d===1,f=d===2,v=tn(h?.brake??0),g=tn(Math.abs(h?.lateral??0)/10),m=tn(h?.slide??0),u=tn(Math.abs(h?.drift??0)/.3),b=!!h?.gravel,S=tn(i/22),x=i*.0023*(1+v*.16)*(p?1.36:f?.75:1);this.target(this.road.gain,Math.min(.22,x)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+i*13+v*150+(p?850:f?-140:0)),.12);const A=Math.max(a,Math.max(0,g-.22)*.46+m*.87);this.target(this.tireFilter.frequency,(b?740:1120)+S*330+A*235,.065),this.target(this.tire.gain,Math.min(1,A)*(b?.075:f?.094:.155),.04),b&&(this.target(this.grit.playbackRate,o*(.48+tn(i/38)*.88),.12),this.target(this.gravelFilter.frequency,(f?1250:p?1710:2230)+S*565+u*510,.09));const T=Math.min(.31,S*.125+a*.07+u*.16+m*.055);this.target(this.gravel.gain,b?T*(f?.69:p?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*o,.1),this.target(this.turboGain.gain,r*l*.016,.07);const C=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,tn(t.rivalRpm,1e4)/30)*o,.09),this.target(this.rivalGain.gain,h||t.stalled?0:.12/(1+C*.075),.12);const w=t.shifting&&!this.lastShift,_=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,M=Math.max(this.lastBoost,r);(w||_)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(M>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+M*.155,.052+.145*M,1720+M*1150,620+M*210)),(w||e>4600)&&this.pop(w?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}hiss(t,e,i,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const c=r.createBiquadFilter();c.type="bandpass",c.Q.value=.8,c.frequency.setValueAtTime(i,a),c.frequency.exponentialRampToValueAtTime(s,a+t);const l=r.createGain();l.gain.setValueAtTime(.001,a),l.gain.exponentialRampToValueAtTime(e,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(c).connect(l).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),c.disconnect(),l.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,i=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!i)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((a,o)=>{const c=e.currentTime+o*r*.78,l=e.createOscillator(),h=e.createGain();l.type="sine",l.frequency.value=a,h.gain.setValueAtTime(.001,c),h.gain.exponentialRampToValueAtTime(t==="click"?.035:i?.088:.14,c+.008),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(this.master),this.transientSources.add(l),l.onended=()=>{this.transientSources.delete(l),l.disconnect(),h.disconnect()},l.start(c),l.stop(c+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=$o(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function Ax(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&n.update().catch(()=>{})})}).catch(n=>console.warn("Offline support could not be registered:",n))})}Ax();b3();const Ic=H("#track"),be=new Ex;let ae=new Kl(at.mode,at.tuning,at.car,Zi());const Jn=new y3;function Rx(){try{return new xx(Ic,at.quality)}catch(n){throw H("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',n}}const qn=Rx();let Xl=0,Rr=performance.now(),Ea=0,Aa=0,ql=3,Us=null,ja=!1,ua=0;const $n=new R3(qn,()=>{is(),rn.active&&rn.reset()},()=>be.beep("click"),Qd);function Dc(n){ae.phase!=="staged"||$n.opened||(dn.clear(),be.unlock(),be.pause(!0),$n.open(!1,n,rn.active))}H("#cars").onclick=()=>Zt?Uc(!0):Dc();const ns=new m_(Ti,(n,t,e)=>{ns.close(),dn.clear(),be.unlock(),be.pause(!0),$n.open(!1,t,!1,{index:n,finish:i=>{i&&Uu(n,i),e()}})}),Xe=new Tx({trial:Qd,endTrial:Uc,home:Za,cars:Dc,race:()=>ae,restart:is,close:Fc,mute:Ja,config:ss,rebuild:tu});H("#story").onclick=()=>{if(Zt)return Uc(!1);ss(),Xe.story()};H("#conditions").onclick=()=>{ss(),Xe.open("track")};const dn=new Mx({race:()=>ae,blocked:()=>ns.active||ja||rn.active||$n.opened||Xe.showing!=="none"||ae.phase==="finished",unlock:()=>be.unlock(),start:()=>{ql=3,ae.start(),be.beep("count")},menu:()=>{Xe.showing==="none"?ss():Xe.showing==="menu"&&Fc()},retry:is,sound:Ja}),rn=new N_(qn,be,{tune:()=>{H("#overlay").classList.add("pass-parts"),be.pause(!0),Xe.open("parts")},cars:()=>Dc(),exit:Za,sound:Ja});function $l(n){$n.opened||rn.active||Xe.showing!=="none"||ae.phase!=="staged"||(dn.clear(),rn.open(n))}H("#home").onclick=Za;H("#mountain").onclick=()=>$l("up");function Qd(){if(!$t||Zt)return;_r(!0);const n=H("#overlay").classList.contains("pass-parts");is(),rn.active&&!n&&rn.reset()}function Uc(n){Zt&&(_r(!1),is(),n&&(be.pause(!0),Xe.open("parts")))}function Za(){_r(!1),is(),dn.clear(),be.pause(!0),ns.open()}function Ti(n,t="up"){ns.close(),Ql(n==="drag"||n==="road"||n==="rally"),$t&&Vn(),qn.setQuality(at.quality),Nc(),is(),n==="rally"||n==="practiceRally"?$l("rally"):n==="road"||n==="practiceRoad"?$l(t):n==="drag"&&(qn.render(ae,0,!1),ss(),Xe.story())}function Nc(){be.mute(at.muted),H("#sound").innerHTML=Fa(at.muted),H("#sound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ")}function Ja(){be.unlock(),at.muted=!at.muted,Vn(),Nc(),at.muted||be.beep("click"),H("#sound").blur()}function tu(){qn.select(at.car),qn.setQuality(at.quality),ae.phase==="staged"&&(ae=new Kl(at.mode,at.tuning,at.car,Zi()),qn.conditions(ae),Jn.reset(at.mode,Ga()),Jn.update(ae,dn.read()))}function is(){dn.clear(),ae=new Kl(at.mode,at.tuning,at.car,Zi()),qn.select(at.car),qn.conditions(ae),Xl=0,Us=null,Aa=0,Jn.reset(at.mode,Ga()),Fc(),Jn.update(ae,dn.read())}function ss(){ae.phase==="finished"||Xe.showing!=="none"||(dn.clear(),be.pause(!0),Xe.open())}function Fc(){dn.clear(),Xe.hide(),be.pause(!1),H("#overlay").classList.contains("pass-parts")&&(H("#overlay").classList.remove("pass-parts"),rn.reset()),H("#settings").blur(),Rr=performance.now(),Ea=0}H("#settings").onclick=()=>{be.unlock(),be.beep("click"),ss()};H("#sound").onclick=Ja;Nc();tu();ns.open();function eu(){if(q0()||rn.active||$n.opened||Xe.showing!=="none"||ae.phase!=="staged")return;const n=location.hash;if(["#rally","#rallystory","#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(n)){n==="#title"?Za():n==="#story"?Ti("drag"):n==="#roadstory"?Ti("road"):n==="#rally"?Ti("practiceRally"):n==="#rallystory"?Ti("rally"):n==="#drag"?Ti("practiceDrag"):Ti("practiceRoad",n==="#east"?"east":n==="#circuit"?"bay":n==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||$n.opened||Xe.showing!=="none"||ae.phase!=="staged"||(Ti("practiceDrag"),dn.clear(),be.pause(!0),$n.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",eu);window.addEventListener("hashchange",eu);function Qa(){if(rn.active){rn.pause();return}dn.clear(),(ae.phase==="racing"||ae.phase==="countdown")&&ss()}document.addEventListener("visibilitychange",()=>{document.hidden?(Qa(),be.pause(!0)):(Rr=performance.now(),be.pause(ns.active||rn.paused||$n.opened||Xe.showing!=="none"))});window.addEventListener("blur",Qa);window.matchMedia("(orientation: portrait)").addEventListener("change",Qa);Ic.addEventListener("webglcontextlost",n=>{n.preventDefault(),ja=!0,Qa()});Ic.addEventListener("webglcontextrestored",()=>{ja=!1,Rr=performance.now(),qn.setQuality(at.quality)});function Cx(n){if(n.car!=="rival")switch(n.type){case"green":be.beep("go");break;case"shift":Jn.flash(n.grade==="OVERREV"?"OVER REV":n.grade==="EARLY"?"EARLY SHIFT":n.grade+" SHIFT",n.grade==="PERFECT"||n.grade==="GOOD");break;case"miss":Jn.flash("SHIFT MISS",!1);break;case"stall":Jn.flash("STALL",!1);break;case"restart":Jn.flash("RESTART");break;case"overrev":ae.phase==="racing"&&Jn.flash("OVER REV",!1);break;case"finish":ae.result&&!Us&&(Us=Nu(ae.result));break}}const fa=1/120;function nu(n){requestAnimationFrame(nu);const t=Math.min(.25,Math.max(0,(n-Rr)/1e3));if(Rr=n,q0()||ns.active||ja||document.hidden||Xe.showing!=="none")return;if($n.opened){$n.draw();return}if(rn.active){rn.frame(t);return}const e=!!ae.result,i=ae.phase!=="staged";for(Aa+=t*(e?.24:1);Aa>=fa;){ae.step(fa,dn.sample());for(const c of ae.events)Cx(c);ae.phase==="countdown"&&Math.ceil(-ae.time)<ql&&(ql--,be.beep("count")),Aa-=fa}if(ae.result&&Us&&(Xl+=t,Xl>=1.25)){dn.clear(),be.pause(!0),be.beep(ae.result.victory?"win":"lose");for(let c=0;c<1200&&ae.result.rivalTime===null;c++)ae.step(fa);Xe.result(ae.result,Us.best,Us.saved);return}const s=dn.read(),r=ae.player,a=ae.rival;ua+=t;const o=i||s.clutch>0||s.throttle>0?1/60:1/20;(ua>=o-3e-4||Ea===0)&&(ua=Math.min(o,Math.max(0,ua-o)),Jn.update(ae,s),qn.render(ae,Math.min(.12,(n-Ea)*.001),i),Ea=n,be.update({spec:r.spec,weather:ae.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame(nu);
