var xd=Object.defineProperty;var Md=(i,t,e)=>t in i?xd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var U=(i,t,e)=>Md(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const yd={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},bd={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},Sd=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),wd=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],Td=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],Ed=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],Ad=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],Rd=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],Cd={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},Pd={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},vn={player:yd,rival:bd,extraCars:Sd,showCars:wd,historicCars:Td,futureCars:Ed,rivalSetups:Ad,weather:Rd,drives:Cd,parts:Pd},Ld={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},Id=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],Dd={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},Ud="shiden",Nd=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],Fd={rewards:Ld,venues:Id,prices:Dd,starter:Ud,stages:Nd},Es=vn.weather,kd=vn.drives,zn=vn.player,ys=vn.rival,ya=vn.futureCars,As=[...vn.showCars].sort((i,t)=>i.year-t.year),vr=vn.historicCars,Xh=[zn,...vn.extraCars],ni=[...Xh,...As,...vr,...ya],mn=i=>ni.find(t=>t.id===i)??zn,Ue=vn.parts,fc=zn.optimalRpm,Od=zn.redline,Al={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},js={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},sn=(i,t,e)=>Math.max(t,Math.min(e,i)),ka=i=>Number.isFinite(i)?sn(i,0,1):0,Bs=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Ro=60/(2*Math.PI);function ba(i){return i.mass/i.hp}const Sa=i=>vn.drives[i.drive];function qh(i,t){const e=sn((t/i.redline-.59)/.37,0,1),n=1+sn(Math.log2(i.displacement/2e3)*.069,-.074,.114)*e*e,s=i.torqueCurve;for(let r=1;r<s.length;r++){const[o,a]=s[r-1],[l,c]=s[r];if(t<=l)return n*(a+(c-a)*sn((t-o)/(l-o),0,1))}return n*s[s.length-1][1]}function $h(i){return Math.round(Math.max(...i.torqueCurve.map(([t])=>Math.min(qh(i,t),i.hp*745.7*Ro/t))))}function Nn(i,t=zn){const e=Ue.weight.find(m=>m.id===i.weight)??Ue.weight[0],n=Ue.engine.find(m=>m.id===i.engine)??Ue.engine[0],s=Ue.tires.find(m=>m.id===i.tires)??Ue.tires[0],r=Ue.gearing.find(m=>m.id===i.gearing)??Ue.gearing[0],o=Ue.gearbox.find(m=>m.id===i.gearbox)??Ue.gearbox[0],a=s.id==="stock"?t.stockTire:s,c=Ue.tireWidth.find(m=>m.id===i.tireWidth)?.widthMm||a.widthMm,{wetGrip:h,snowGrip:d,treadMm:f,pattern:u}=a,v="count"in o?o.count:0,g=v?Array.from({length:v},(m,p)=>{const y=p/(v-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],y)}):t.gears;return{...t,mass:t.mass+Sa(t).mass+e.mass+n.mass+s.mass+r.mass,hp:t.hp*n.torque,torqueCurve:t.torqueCurve.map(([m,p])=>[m,p*n.torque]),spoolTime:t.spoolTime*n.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:f,pattern:u},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function Rs(i,t=vn.weather[0]){const e=t.name==="雨",n=t.name==="雪",s=e?i.tireWeatherGrip?.wetGrip??i.stockTire.wetGrip:n?i.tireWeatherGrip?.snowGrip??i.stockTire.snowGrip:1,r=i.tireGeometry?.widthMm??i.stockTire.widthMm,o=i.tireGeometry?.treadMm??i.stockTire.treadMm;if(e){const a=sn(.78+o*.035,.8,1.12),l=sn(1.08-(r-220)*.0012,.88,1.12);return s*a*l}if(n){const a=sn(Math.sqrt(220/r),.84,1.16),l=sn(.8+o*.03,.85,1.12);return s*a*l}return Math.sqrt(sn(r,155,295)/i.stockTire.widthMm)}class Co{constructor(t,e=vn.weather[0]){U(this,"spec");U(this,"surface");U(this,"distance",0);U(this,"speed",0);U(this,"gear",1);U(this,"rpm");U(this,"accel",0);U(this,"boost",0);U(this,"slip",0);U(this,"shifting",0);U(this,"stalled",!1);U(this,"finishTime",null);U(this,"sprint",null);U(this,"trapSpeed",0);U(this,"loadShift",0);U(this,"traction");U(this,"launchRpm",0);U(this,"launchSlip",0);U(this,"launchClock",0);U(this,"reaction",null);U(this,"shiftGrades",[]);U(this,"pendingGear",1);U(this,"launchEngagement",0);U(this,"rpmAtShift",0);U(this,"revCut",0);U(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*Rs(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,n,s,r,o,a,l){const c=this.spec,h=ka(e.throttle),d=ka(e.clutch),f=n==="expert",u=n!=="beginner",v=h**1.2,g=(Ht,ve)=>a.push({type:Ht,car:o,grade:ve});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,g("restart")),s&&this.shifting<=0&&e.shift){const Ht=this.gear+e.shift;if(Ht>=1&&Ht<=c.gears.length&&(e.shift>0||u||l)){const ve=this.rpm-c.optimalRpm,O=this.coupledRpm()*c.gears[Ht-1]/c.gears[this.gear-1],le=this.rpm>=c.redline+45||O>c.redline+45?"OVERREV":ve<-850?"EARLY":Math.abs(ve)<=380?"PERFECT":"GOOD";f&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=Ht,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(le==="PERFECT"?.89:le==="OVERREV"?1.7:1),this.shiftGrades.push(le),g("shift",le))}}let m=v;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const p=this.stalled?0:m*sn((this.rpm-1700)/2550,0,1);this.boost=Bs(this.boost,p,1/c.spoolTime,t);let y=0;s&&this.shifting===0&&(f||u&&!this.moving?y=1-d:u?y=1:(this.launchEngagement=Bs(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),y=this.launchEngagement));const w=this.coupledRpm(),M=f||u?c.redline+600:c.launchRpm,C=c.idle+(M-c.idle)*m,T=f?c.idle*(y>.92?.55:1):c.idle+((u?2350:c.launchRpm*.84)-c.idle)*m,R=Math.max(w*(1+this.slip*this.surface.spin),T),b=Math.min(c.redline+1050,C+(R-C)*y);this.rpm=this.stalled?0:Bs(this.rpm,b,8,t),f&&y>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const _=Math.max(this.rpm,c.idle),x=this.stalled?0:qh(c,_)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,S=Math.min(x,c.hp*745.7/(_/Ro)),P=c.gears[this.gear-1]*c.finalRatio,E=Sa(c),A=S*P*y*E.efficiency/c.wheelRadius;this.loadShift=Bs(this.loadShift,sn(this.accel/9.81*E.transfer,-.09,.18),15,t);const D=E.rear+this.loadShift,F=l?1/Math.hypot(1,l.grade):1,G=l?sn(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*F),0,.995):0,k=this.traction*F*Math.sqrt(1-G*G),Y=E.rearTorque;let Z=k*(Y===1?D:1-D);if(Y>0&&Y<1){const Ht=(1-D)/(1-Y),ve=D/Y;Z=k*(.64+.36*Math.min(Ht,ve))*.924}const lt=sn((A/Z-1)*1.8,0,1);this.slip=Bs(this.slip,lt,17,t);const ft=Math.min(A,Z)*(1-this.slip*this.surface.loss),Mt=Math.max(0,w-c.redline-160),Wt=(h<.02?260:0)+Math.min(2700,Mt*1.4),j=(this.stalled?450:Wt)*y,W=.5*1.225*c.dragArea*this.speed**2,Q=c.mass*9.81*.014*F,_t=l?c.mass*9.81*l.grade*F:0,Dt=l?Math.min(k,c.chassis.brakeForce*ka(l.brake)):0,bt=this.speed;if(this.speed=Math.max(0,this.speed+(ft-W-Q-j-Dt-_t)/c.mass*t),this.accel=(this.speed-bt)/t,s){const Ht=16.666666666666668;this.sprint===null&&this.speed>=Ht&&bt<Ht&&(this.sprint=r-t+t*(Ht-bt)/(this.speed-bt)),this.distance+=(bt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*sn((.2-bt)/(this.speed-bt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*Ro}}const he={...Fd,drives:kd,weather:Es},pc=400,mc={throttle:0,clutch:0,shift:0},Bd=(i,t,e)=>Math.max(t,Math.min(e,i));function zd(i){const t=vn.rivalSetups.find(r=>i.year>=r.since&&i.hp>=r.minHp);if(!t)return ys;const{hp:e,grip:n,shiftTime:s}=t;return{...ys,hp:e,grip:n,shiftTime:s,torqueCurve:ys.torqueCurve.map(([r,o])=>[r,o*e/ys.hp])}}class Rl{constructor(t="beginner",e=Al,n=zn.id,s={venue:0,weather:0}){U(this,"mode");U(this,"conditions");U(this,"phase","staged");U(this,"time",-3);U(this,"player");U(this,"rival");U(this,"result",null);U(this,"events",[]);this.mode=t,this.conditions=s;const r=mn(n),o=he.weather[s.weather];this.player=new Co(Nn(e,r),o);const a=s.rival?mn(s.rival):zd(r),l=s.power??1;this.rival=new Co({...Nn({},a),hp:a.hp*l,torqueCurve:a.torqueCurve.map(([c,h])=>[c,h*l])},o)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=mc){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const n=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const o of r){const{state:a}=o,l=a.distance,c=a.speed;if(a.update(t,a.finishTime===null?o.input:{...mc,clutch:1},o.mode,n&&(o.id==="player"||this.time>=.25),this.time,o.id,this.events),a.finishTime===null&&a.distance>=pc){const h=Bd((pc-l)/(a.distance-l),0,1);a.finishTime=this.time-t+t*h,a.trapSpeed=c+(a.speed-c)*h,this.events.push({type:"finish",car:o.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:o,trapSpeed:a,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,f=this.rival.finishTime,u=f===null||o<=f,v=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?g="青信号に合わせて発進しよう。":c<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:u,finishTime:o,sprint:this.player.sprint,trapSpeed:a,reaction:l,launchGrade:v,shiftGrades:[...d],prize:u?18e3:6500,advice:g,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Yh=Object.keys(Ue),gc="nr400-profile-v1",vc="nr400-story-v1",Cl="nr400-active-slot-v1",wa=3,Kh={best:{},car:zn.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[he.starter],venue:0,weather:0,owned:[],tuning:{...Al},mode:"beginner",muted:!1,quality:"auto"};function jh(i){return i===1?gc:`${gc}-slot-${i}`}function Zh(i){return i===1?vc:`${vc}-slot-${i}`}function ar(i){try{return localStorage.getItem(i)}catch{return null}}function ta(i,t){try{return localStorage.setItem(i,t),!0}catch{return!1}}function Po(i){const t=i&&typeof i=="object"?i:{},e={...Al};for(const n of Yh){const s=t[n];typeof s=="string"&&Ue[n].some(r=>r.id===s)&&(e[n]=s)}return e}function _c(i,t){const e=structuredClone(Kh);t&&(e.car=he.starter);try{const n=JSON.parse(ar(i)??"null");if(!n||!Object.hasOwn(js,n.mode)||!Array.isArray(n.owned)||!Number.isFinite(n.cash)||!n.best||typeof n.best!="object")return e;const s={...e,...n};s.tuning=Po(n.tuning),ni.some(o=>o.id===s.car)||(s.car=e.car);const r=n.builds&&typeof n.builds=="object"&&!Array.isArray(n.builds)?n.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([o,a])=>[o,Po(a)])),s.chapter=Number.isFinite(n.chapter)?Math.max(0,Math.floor(n.chapter)):0,s.roadChapter=Number.isFinite(n.roadChapter)?Math.max(0,Math.floor(n.roadChapter)):0,s.rallyChapter=Number.isFinite(n.rallyChapter)?Math.max(0,Math.floor(n.rallyChapter)):0,s.collection=Array.isArray(n.collection)?n.collection.filter(o=>typeof o=="string"):[he.starter],s.owned=n.owned.filter(o=>typeof o=="string"),s.best=n.best,s.cash=Math.max(0,n.cash),s}catch{return e}}function Gd(i){const t=jh(i),e=Zh(i);return{free:_c(t,!1),story:_c(e,!0),used:ar(t)!==null||ar(e)!==null}}const Rn=Array.from({length:wa},(i,t)=>Gd(t+1));let Zs=Number(ar(Cl)??1);(!Number.isInteger(Zs)||Zs<1||Zs>wa)&&(Zs=1);let Ne=Zs,Zt=!1;function or(i){Zt=Kt&&i,Vn=void 0}const xc=new Map;function Jh(i,t){const e=t0(rt.car+"-"+i),n=xc.get(e)??null;return xc.set(e,t),n}let Kt=ar("nr400-play")==="story",rt=Kt?Rn[Ne-1].story:Rn[Ne-1].free;const Hd=()=>Rn[Ne-1].story.chapter,Qh=()=>Rn[Ne-1].story.rallyChapter,Vd=()=>Rn[Ne-1].story.roadChapter;function t0(i){return Ne===1?i:`${i}-slot-${Ne}`}function Mc(i){const t=Number.isInteger(i)&&i>=1&&i<=wa?Rn[i-1]:void 0,e=t?.story??Kh;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Wd(i){!Number.isInteger(i)||i<1||i>wa||(Zt=!1,Ne=i,rt=Kt?Rn[i-1].story:Rn[i-1].free,Vn=void 0,ta(Cl,String(i)))}const Bi=i=>he.prices[i],_i=i=>!Kt||rt.collection.includes(i),Sn=()=>Kt?he.stages[rt.chapter]:void 0,Hi=()=>Sn()??{weather:rt.weather,venue:rt.venue};function Cs(i=rt.car){const t=Sn()?.group;return!t||t==="any"?!0:t==="starter"?i===he.starter:t==="bought"?i!==he.starter:t==="classic"?vr.some(e=>e.id===i):t==="show"?As.some(e=>e.id===i):Math.floor((ni.find(e=>e.id===i)?.year??0)/10)*10===Number(t)&&!As.some(e=>e.id===i)}function Pl(i){if(Zt=!1,i===Kt)return;const t=rt;Kt=i,rt=i?Rn[Ne-1].story:Rn[Ne-1].free,rt.muted=t.muted,rt.mode=t.mode,rt.quality=t.quality,Vn=void 0,Fn()}function Xd(i){const t=Bi(i);return!Kt||_i(i)||!t||rt.cash<t?!1:(rt.cash-=t,rt.collection.push(i),Il(i),!0)}let Vn;function Fn(){const i=Kt?Zh(Ne):jh(Ne),t=ta(i,JSON.stringify(rt));return t&&(Rn[Ne-1].used=!0),ta("nr400-play",Kt?"story":"free"),ta(Cl,String(Ne)),t}function Ta(i=rt.car){return rt.best[e0(i)]??null}function e0(i){const t=i===zn.id?rt.mode:i+"-"+rt.mode;return Hi().weather?t+"-w"+Hi().weather:t}function ua(i){return i===rt.car?rt.tuning:Po(rt.builds[i])}const qd=[zn.id,"anzu","hakurei"];function Ll(){const i=Rn[Ne-1].free,t=Array.isArray(i.practiceCars)?i.practiceCars:[],e=[...new Set([...t,...qd])].filter(n=>ni.some(s=>s.id===n)).slice(0,3);if(!e.includes(i.car)){const n=ni.find(r=>r.id===i.car)?.drive,s=e.findIndex(r=>ni.find(o=>o.id===r)?.drive===n);e[Math.max(0,s)]=i.car}return e}function $d(i,t){if(Kt||!Number.isInteger(i)||i<0||i>2||!ni.some(s=>s.id===t))return;const e=Ll(),n=e.indexOf(t);n!==-1&&(e[n]=e[i]),e[i]=t,rt.practiceCars=e,e.includes(rt.car)?Fn():n0(t)}function Il(i){if(!(!_i(i)||!ni.some(t=>t.id===i))){if(!Kt){const t=Ll();t.includes(i)||(t[t.indexOf(rt.car)]=i),rt.practiceCars=t}n0(i)}}function n0(i){rt.builds[rt.car]={...rt.tuning},rt.tuning={...ua(i)},rt.car=i,Fn()}function Yd(i){if(Zt){i.prize=0;const{venue:n,weather:s}=Hi();return{best:Jh(["drag",rt.mode,n,s].join("-"),i.finishTime),saved:!0}}const t=Ta();(!t||i.finishTime<t)&&(rt.best[e0(rt.car)]=i.finishTime),Vn=void 0;const e=Sn();return e&&i.victory&&Cs()&&(Vn=e,rt.chapter++,i.prize+=e.bonus),Kt||(i.prize=0),rt.cash+=i.prize,{best:t,saved:Fn()}}function i0(i,t){return!Kt||t==="stock"||rt.owned.includes(i+"/"+t)}function Oa(i,t){const e=Ue[i].find(n=>n.id===t);if(e){if(Kt&&e.price>0&&!i0(i,t)){if(e.price>rt.cash)return;rt.cash-=e.price,rt.owned.push(i+"/"+t)}rt.tuning[i]=t,Fn()}}const Kd={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},jd={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function Zd(i){let t=0;const e=jd[i],n=[...i].map(o=>{const[a,l]=Kd[o],c=`<path transform="translate(${t})" d="${l}"/>`;return t+=a+1.4,c}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${n}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const Ba=new Map;function Jd(i){return Ba.has(i)||Ba.set(i,Zd(i)),Ba.get(i)}const yi=i=>Number.isFinite(i)?i:0;function Qd(i){const t=yi(i.car.speed),e=Math.abs(yi(i.lateral)),n=Math.max(1,yi(i.setup.grip)),s=yi(i.slide),r=e/n;return i.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function tu(i){const t=yi(i.car.speed),e=yi(i.slide);return i.phase!=="running"?null:i.car.slip>.38&&t>1.2&&t<14&&!i.drifting?"SPIN":t<9?null:i.direction==="rally"&&i.drifting&&Math.abs(i.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(i.lateral)>.68*i.setup.grip&&i.advice?.brake&&t*3.6>i.advice.limit*1.1?"SKID":null}function eu(i){const t=i.player;return i.phase!=="racing"||yi(t.speed)<2.6||yi(t.slip)<.32?null:"SPIN"}function nu(i){const e=(i.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),i.appendChild(e),e}class s0{constructor(t,e){U(this,"kind");U(this,"bubble");U(this,"hideTimer");U(this,"cooldownUntil",0);U(this,"lastSignal","");U(this,"lastHits",0);U(this,"nextSide","left");this.kind=e,this.bubble=nu(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(eu(t),this.nextSide))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=tu(t)??Qd(t));const n=t.lateral>=0?"left":"right";this.update(e,n)}update(t,e){if(!t){this.lastSignal="";return}if(t===this.lastSignal)return;const n=performance.now(),s=t==="HIT"||t==="DRIFT"||t==="SKID";t!=="HIT"&&n<this.cooldownUntil-(s?1120:0)||(this.lastSignal=t,this.show(t,e,n))}show(t,e,n){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.style.backgroundImage=Jd(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.cooldownUntil=n+1500,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},680),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,this.cooldownUntil=0,this.lastSignal="",this.lastHits=0,this.nextSide="left"}}const H=i=>document.querySelector(i),Ns=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+i+"</svg>",iu=Ns('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),su=Ns('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),r0=Ns('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),fa=i=>Ns('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(i?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),ru=Ns('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),au='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',a0=Ns('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),yc=Array.from({length:54},(i,t)=>"<i"+(t*9e3/54>=Od?' class="red"':"")+"></i>").join(""),ou=Array.from({length:10},(i,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function lu(){H("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${iu}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${su}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${fa(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${r0}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${ru}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${au}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${fc.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${yc}</div><div id="fill" class="segments">${yc}</div><div id="point" style="left:${fc/90}%"></div></div>
          <div class="numbers">${ou}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const xi=i=>i.toFixed(3),bc=new Intl.NumberFormat("en-US"),Le=(i,t)=>{i.textContent!==t&&(i.textContent=t)};class cu{constructor(){U(this,"time",H("#time"));U(this,"speed",H("#speed b"));U(this,"gear",H("#gear b"));U(this,"rpm",H("#rpm"));U(this,"fill",H("#fill"));U(this,"signal",H("#signal"));U(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));U(this,"status",H("#status"));U(this,"bubbles",new s0(H("#hud"),"drag"));U(this,"feedback",H("#feedback"));U(this,"shift",H("#left"));U(this,"gas",H("#gas"));U(this,"hud",H("#hud"));U(this,"msg",H("#message"));U(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));U(this,"until",0);U(this,"stage","");U(this,"phase","");U(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",Le(H("#pb b"),e?xi(e):"--.---"),this.hud.dataset.mode=t;const n=t!=="beginner";Le(H("#leftWord"),n?"CLUTCH":"SHIFT UP"),H("#leftCaption").innerHTML=n?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",n?"クラッチと上下スワイプ変速":"シフトアップ"),H("#settings").innerHTML=r0,H("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Le(this.feedback,t),this.feedback.className=e?"positive":"negative",this.until=performance.now()+740}update(t,e){const n=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(Le(this.time,xi(s)),Le(this.speed,String(Math.round((t.result?.trapSpeed??n.speed)*3.6))),Le(H("#gear em"),"全"+n.spec.gears.length+"速"),Le(this.gear,n.shifting>0?"–":String(n.gear)),Le(this.rpm,bc.format(Math.round(n.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-n.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:u},v)=>{const g=Math.min(400,v===0?n.distance:t.rival.distance);Le(u,Math.floor(g)+" m"),f.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,H("#cars").hidden=t.phase!=="staged",H("#modes").hidden=t.phase!=="staged";const f=Sn();Le(H("#story"),Zt?"本番へ戻る ›":Kt?(f?"第"+(rt.chapter+1)+"章 "+(Cs()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+rt.cash.toLocaleString()+" ›":"ストーリーへ ›"),Le(H("#conditions"),he.venues[t.conditions.venue].name+"  /  "+he.weather[t.conditions.weather].name+" ›"),Le(H("#mountain"),Kt?"峠編 ›":"峠・周回 ›"),H("#hud").classList.toggle("practice",!Kt),H("#hud").classList.toggle("testing",Zt),H("#mountain").hidden=Zt,Le(H("#cars b"),Zt?"再調整":"車種選択"),H("#cars").setAttribute("aria-label",Zt?"試走を終えて再調整":"車種選択"),Le(H(".rival b"),f?.driver??"RIVAL"),Le(H("#cars span"),n.spec.name),H("#point").style.left=n.spec.optimalRpm/90+"%",Le(H("#shiftPoint b"),bc.format(n.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((u,v)=>u.classList.toggle("red",v*1e3>=n.spec.redline)),document.querySelectorAll(".segments").forEach(u=>Array.from(u.children).forEach((v,g)=>v.classList.toggle("red",g*9e3/54>=n.spec.redline))),t.phase==="countdown"&&(H("#settings").innerHTML=a0,H("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",o=this.phase==="racing",a=this.phase==="countdown",l=r?"READY":a?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=o?"green":a?"count":"",this.lights.forEach((f,u)=>f.className=o||a&&u<4+Math.floor(t.time)?"on":""),Le(this.status,l));const c=o&&n.gear<n.spec.gears.length&&n.rpm>n.spec.optimalRpm-470&&!n.shifting&&!n.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",n.rpm>=n.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||n.shifting>0),t.mode!=="beginner"?(Le(H("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Le(H("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Le(H("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":n.stalled?"エンスト　クラッチ ＋ アクセル":a&&h?"青でクラッチを離す":o&&h&&n.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":o&&n.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&n.speed<1?"アクセルを長押し":"";Le(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||a||t.phase==="finished",H("#rush").style.opacity=String(Math.max(0,(n.speed-27)/90))}}const Dl="180",hu=0,Sc=1,du=2,o0=1,uu=2,ti=3,Ai=0,rn=1,pn=2,wi=0,Ss=1,pa=2,wc=3,Tc=4,fu=5,zi=100,pu=101,mu=102,gu=103,vu=104,_u=200,xu=201,Mu=202,yu=203,Lo=204,Io=205,bu=206,Su=207,wu=208,Tu=209,Eu=210,Au=211,Ru=212,Cu=213,Pu=214,Do=0,Uo=1,No=2,Ps=3,Fo=4,ko=5,Oo=6,Bo=7,l0=0,Lu=1,Iu=2,Ti=0,Du=1,Uu=2,Nu=3,Fu=4,ku=5,Ou=6,Bu=7,c0=300,Ls=301,Is=302,zo=303,Go=304,Ea=306,ri=1e3,bi=1001,Ho=1002,gn=1003,zu=1004,wr=1005,Un=1006,za=1007,Si=1008,ai=1009,h0=1010,d0=1011,lr=1012,Ul=1013,Vi=1014,ei=1015,_r=1016,Nl=1017,Fl=1018,cr=1020,u0=35902,f0=35899,p0=1021,m0=1022,Tn=1023,hr=1026,dr=1027,g0=1028,kl=1029,v0=1030,Ol=1031,Bl=1033,ea=33776,na=33777,ia=33778,sa=33779,Vo=35840,Wo=35841,Xo=35842,qo=35843,$o=36196,Yo=37492,Ko=37496,jo=37808,Zo=37809,Jo=37810,Qo=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,dl=36494,ul=36495,fl=36283,pl=36284,ml=36285,gl=36286,Gu=3200,Hu=3201,_0=0,Vu=1,Mi="",Ve="srgb",Ds="srgb-linear",ma="linear",me="srgb",Zi=7680,Ec=519,Wu=512,Xu=513,qu=514,x0=515,$u=516,Yu=517,Ku=518,ju=519,vl=35044,Ac="300 es",Xn=2e3,ga=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rc=1234567;const tr=Math.PI/180,ur=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function zl(i,t){return(i%t+t)%t}function Zu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ju(i,t,e){return i!==t?(e-i)/(t-i):0}function er(i,t,e){return(1-e)*i+e*t}function Qu(i,t,e,n){return er(i,t,1-Math.exp(-e*n))}function tf(i,t=1){return t-Math.abs(zl(i,t*2)-t)}function ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rf(i,t){return i+Math.random()*(t-i)}function af(i){return i*(.5-Math.random())}function of(i){i!==void 0&&(Rc=i);let t=Rc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lf(i){return i*tr}function cf(i){return i*ur}function hf(i){return(i&i-1)===0&&i!==0}function df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ff(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const M0={DEG2RAD:tr,RAD2DEG:ur,generateUUID:ii,clamp:se,euclideanModulo:zl,mapLinear:Zu,inverseLerp:Ju,lerp:er,damp:Qu,pingpong:tf,smoothstep:ef,smootherstep:nf,randInt:sf,randFloat:rf,randFloatSpread:af,seededRandom:of,degToRad:lf,radToDeg:cf,isPowerOfTwo:hf,ceilPowerOfTwo:df,floorPowerOfTwo:uf,setQuaternionFromProperEuler:ff,normalize:fe,denormalize:Dn};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[o+0],u=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=v,t[e+3]=g;return}if(d!==g||l!==f||c!==u||h!==v){let m=1-a;const p=l*f+c*u+h*v+d*g,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const C=Math.sqrt(w),T=Math.atan2(C,p*y);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const M=a*y;if(l=l*m+f*M,c=c*m+u*M,h=h*m+v*M,d=d*m+g*M,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],v=r[o+3];return t[e]=a*v+h*d+l*u-c*f,t[e+1]=l*v+h*f+c*d-a*u,t[e+2]=c*v+h*u+a*f-l*d,t[e+3]=h*v-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"YXZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"ZXY":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"ZYX":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"YZX":this._x=f*h*d+c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d-f*u*v;break;case"XZY":this._x=f*h*d-c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d+f*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new B,Cc=new xr;class ee{constructor(t,e,n,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],v=n[8],g=s[0],m=s[3],p=s[6],y=s[1],w=s[4],M=s[7],C=s[2],T=s[5],R=s[8];return r[0]=o*g+a*y+l*C,r[3]=o*m+a*w+l*T,r[6]=o*p+a*M+l*R,r[1]=c*g+h*y+d*C,r[4]=c*m+h*w+d*T,r[7]=c*p+h*M+d*R,r[2]=f*g+u*y+v*C,r[5]=f*m+u*w+v*T,r[8]=f*p+u*M+v*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,v=e*d+n*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new ee;function y0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){const i=fr("canvas");return i.style.display="block",i}const Pc={};function pr(i){i in Pc||(Pc[i]=!0,console.warn(i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Lc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){const i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const de=gf();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class vf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=fr("canvas")),Ji.width=t.width,Ji.height=t.height;const s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _f=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Va(s[o].image)):r.push(Va(s[o]))}else r=Va(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xf=0;const Wa=new B;class Ge extends Fs{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=bi,s=bi,r=Un,o=Si,a=Tn,l=ai,c=Ge.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ii(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==c0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=c0;Ge.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(u+1)/2,C=(p+1)/2,T=(h+f)/4,R=(d+g)/4,b=(v+m)/4;return w>M&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=R/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(d-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mf extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Mf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class b0 extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yf extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mr{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Er.subVectors(this.max,zs),Qi.subVectors(t.a,zs),ts.subVectors(t.b,zs),es.subVectors(t.c,zs),ci.subVectors(ts,Qi),hi.subVectors(es,ts),Pi.subVectors(Qi,es);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Pi.z,Pi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Pi.z,0,-Pi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Pi.y,Pi.x,0];return!Xa(e,Qi,ts,es,Er)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Qi,ts,es,Er))?!1:(Ar.crossVectors(ci,hi),e=[Ar.x,Ar.y,Ar.z],Xa(e,Qi,ts,es,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,Tr=new Mr,Qi=new B,ts=new B,es=new B,ci=new B,hi=new B,Pi=new B,zs=new B,Er=new B,Ar=new B,Li=new B;function Xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const bf=new Mr,Gs=new B,qa=new B;class Aa{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(qa)),this.expandByPoint(Gs.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new B,$a=new B,Rr=new B,di=new B,Ya=new B,Cr=new B,Ka=new B;class S0{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),di.copy(this.origin).sub($a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=di.dot(this.direction),l=-di.dot(Rr),c=di.lengthSq(),h=Math.abs(1-o*o);let d,f,u,v;if(h>0)if(d=o*l-a,f=o*a-l,v=r*h,d>=0)if(f>=-v)if(f<=v){const g=1/h;d*=g,f*=g,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($a).addScaledVector(Rr,f),u}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){Ya.subVectors(e,t),Cr.subVectors(n,t),Ka.crossVectors(Ya,Cr);let o=this.direction.dot(Ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);const l=a*this.direction.dot(Cr.crossVectors(di,Cr));if(l<0)return null;const c=a*this.direction.dot(Ya.cross(di));if(c<0||l+c>o)return null;const h=-a*di.dot(Ka);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,v,g,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,v,g,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,v=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+v*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=v+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,v=c*h,g=c*d;e[0]=f+g*a,e[4]=v*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-v,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,v=c*h,g=c*d;e[0]=f-g*a,e[4]=-o*d,e[8]=v+u*a,e[1]=u+v*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,v=a*h,g=a*d;e[0]=l*h,e[4]=v*c-u,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=u*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-f*d,e[8]=v*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+v,e[10]=f-g*d}else if(t.order==="XZY"){const f=o*l,u=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=o*h,e[9]=u*d-v,e[2]=v*d-u,e[6]=a*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,wf)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(n,dn),ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(n,dn)),ui.normalize(),Pr.crossVectors(dn,ui),s[0]=ui.x,s[4]=Pr.x,s[8]=dn.x,s[1]=ui.y,s[5]=Pr.y,s[9]=dn.y,s[2]=ui.z,s[6]=Pr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],v=n[2],g=n[6],m=n[10],p=n[14],y=n[3],w=n[7],M=n[11],C=n[15],T=s[0],R=s[4],b=s[8],_=s[12],x=s[1],S=s[5],P=s[9],E=s[13],A=s[2],D=s[6],F=s[10],G=s[14],k=s[3],Y=s[7],Z=s[11],lt=s[15];return r[0]=o*T+a*x+l*A+c*k,r[4]=o*R+a*S+l*D+c*Y,r[8]=o*b+a*P+l*F+c*Z,r[12]=o*_+a*E+l*G+c*lt,r[1]=h*T+d*x+f*A+u*k,r[5]=h*R+d*S+f*D+u*Y,r[9]=h*b+d*P+f*F+u*Z,r[13]=h*_+d*E+f*G+u*lt,r[2]=v*T+g*x+m*A+p*k,r[6]=v*R+g*S+m*D+p*Y,r[10]=v*b+g*P+m*F+p*Z,r[14]=v*_+g*E+m*G+p*lt,r[3]=y*T+w*x+M*A+C*k,r[7]=y*R+w*S+M*D+C*Y,r[11]=y*b+w*P+M*F+C*Z,r[15]=y*_+w*E+M*G+C*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*u-n*l*u)+g*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+m*(+e*c*d-e*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],v=t[12],g=t[13],m=t[14],p=t[15],y=d*m*c-g*f*c+g*l*u-a*m*u-d*l*p+a*f*p,w=v*f*c-h*m*c-v*l*u+o*m*u+h*l*p-o*f*p,M=h*g*c-v*d*c+v*a*u-o*g*u-h*a*p+o*d*p,C=v*d*l-h*g*l-v*a*f+o*g*f+h*a*m-o*d*m,T=e*y+n*w+s*M+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=y*R,t[1]=(g*f*r-d*m*r-g*s*u+n*m*u+d*s*p-n*f*p)*R,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*u-n*l*u)*R,t[4]=w*R,t[5]=(h*m*r-v*f*r+v*s*u-e*m*u-h*s*p+e*f*p)*R,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*R,t[8]=M*R,t[9]=(v*d*r-h*g*r-v*n*u+e*g*u+h*n*p-e*d*p)*R,t[10]=(o*g*r-v*a*r+v*n*c-e*g*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*u-e*a*u)*R,t[12]=C*R,t[13]=(h*g*s-v*d*s+v*n*f-e*g*f-h*n*m+e*d*m)*R,t[14]=(v*a*s-o*g*s-v*n*l+e*g*l+o*n*m-e*a*m)*R,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,v=r*d,g=o*h,m=o*d,p=a*d,y=l*c,w=l*h,M=l*d,C=n.x,T=n.y,R=n.z;return s[0]=(1-(g+p))*C,s[1]=(u+M)*C,s[2]=(v-w)*C,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(v+w)*R,s[9]=(m-y)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const c=1/r,h=1/o,d=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let v,g;if(l)v=r/(o-r),g=o*r/(o-r);else if(a===Xn)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ga)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let v,g;if(l)v=1/(o-r),g=o/(o-r);else if(a===Xn)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===ga)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new B,Pn=new we,Sf=new B(0,0,0),wf=new B(1,1,1),ui=new B,Pr=new B,dn=new B,Dc=new we,Uc=new xr;class oi{constructor(t=0,e=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class w0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tf=0;const Nc=new B,is=new xr,Zn=new we,Lr=new B,Hs=new B,Ef=new B,Af=new xr,Fc=new B(1,0,0),kc=new B(0,1,0),Oc=new B(0,0,1),Bc={type:"added"},Rf={type:"removed"},ss={type:"childadded",child:null},ja={type:"childremoved",child:null};class Qe extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new B,e=new oi,n=new xr,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ee}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new w0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Hs,Lr,this.up):Zn.lookAt(Lr,Hs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Zn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bc),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Qe.DEFAULT_UP=new B(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new B,Jn=new B,Za=new B,Qn=new B,rs=new B,as=new B,zc=new B,Ja=new B,Qa=new B,to=new B,eo=new Pe,no=new Pe,io=new Pe;class wn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),Jn.subVectors(n,e),Za.subVectors(t,e);const o=Ln.dot(Ln),a=Ln.dot(Jn),l=Ln.dot(Za),c=Jn.dot(Jn),h=Jn.dot(Za),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-u-v,v,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return eo.setScalar(0),no.setScalar(0),io.setScalar(0),eo.fromBufferAttribute(t,e),no.fromBufferAttribute(t,n),io.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eo,r.x),o.addScaledVector(no,r.y),o.addScaledVector(io,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),Jn.subVectors(t,e),Ln.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Ln.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;rs.subVectors(s,n),as.subVectors(r,n),Ja.subVectors(t,n);const l=rs.dot(Ja),c=as.dot(Ja);if(l<=0&&c<=0)return e.copy(n);Qa.subVectors(t,s);const h=rs.dot(Qa),d=as.dot(Qa);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rs,o);to.subVectors(t,r);const u=rs.dot(to),v=as.dot(to);if(v>=0&&u<=v)return e.copy(r);const g=u*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(as,a);const m=h*v-u*d;if(m<=0&&d-h>=0&&u-v>=0)return zc.subVectors(r,s),a=(d-h)/(d-h+(u-v)),e.copy(s).addScaledVector(zc,a);const p=1/(m+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(rs,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function so(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=zl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=so(o,r,t+1/3),this.g=so(o,r,t),this.b=so(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=T0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return de.workingToColorSpace(qe.copy(this),t),Math.round(se(qe.r*255,0,255))*65536+Math.round(se(qe.g*255,0,255))*256+Math.round(se(qe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ve){de.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ir);const n=er(fi.h,Ir.h,e),s=er(fi.s,Ir.s,e),r=er(fi.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new ie;ie.NAMES=T0;let Cf=0;class Wi extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ss,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Io,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ra extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=l0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new B,Dr=new Pt;let Pf=0;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class E0 extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class A0 extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lf=0;const Mn=new we,ro=new Qe,os=new B,un=new Mr,Vs=new Mr,Oe=new B;class Re extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(y0(t)?A0:E0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return ro.lookAt(t),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(un.min,Vs.min),un.expandByPoint(Oe),Oe.addVectors(un.max,Vs.max),un.expandByPoint(Oe)):(un.expandByPoint(Vs.min),un.expandByPoint(Vs.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(t,c),Oe.add(os)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new B,l[b]=new B;const c=new B,h=new B,d=new B,f=new Pt,u=new Pt,v=new Pt,g=new B,m=new B;function p(b,_,x){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,b),u.fromBufferAttribute(r,_),v.fromBufferAttribute(r,x),h.sub(c),d.sub(c),u.sub(f),v.sub(f);const S=1/(u.x*v.y-v.x*u.y);isFinite(S)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(S),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-v.x).multiplyScalar(S),a[b].add(g),a[_].add(g),a[x].add(g),l[b].add(m),l[_].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let b=0,_=y.length;b<_;++b){const x=y[b],S=x.start,P=x.count;for(let E=S,A=S+P;E<A;E+=3)p(t.getX(E+0),t.getX(E+1),t.getX(E+2))}const w=new B,M=new B,C=new B,T=new B;function R(b){C.fromBufferAttribute(s,b),T.copy(C);const _=a[b];w.copy(_),w.sub(C.multiplyScalar(C.dot(_))).normalize(),M.crossVectors(T,_);const S=M.dot(l[b])<0?-1:1;o.setXYZW(b,w.x,w.y,w.z,S)}for(let b=0,_=y.length;b<_;++b){const x=y[b],S=x.start,P=x.count;for(let E=S,A=S+P;E<A;E+=3)R(t.getX(E+0)),R(t.getX(E+1)),R(t.getX(E+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){const v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let p=0;p<h;p++)f[v++]=c[u++]}return new an(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new we,Ii=new S0,Ur=new Aa,Hc=new B,Nr=new B,Fr=new B,kr=new B,ao=new B,Or=new B,Vc=new B,Br=new B;class Ye extends Qe{constructor(t=new Re,e=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(ao.fromBufferAttribute(d,t),o?Or.addScaledVector(ao,h):Or.addScaledVector(ao.sub(e),h))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Ur.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Ur,Hc)===null||Ii.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,C=w;M<C;M+=3){const T=a.getX(M),R=a.getX(M+1),b=a.getX(M+2);s=zr(this,p,t,n,c,h,d,T,R,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=v,p=g;m<p;m+=3){const y=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=zr(this,o,t,n,c,h,d,y,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,C=w;M<C;M+=3){const T=M,R=M+1,b=M+2;s=zr(this,p,t,n,c,h,d,T,R,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=v,p=g;m<p;m+=3){const y=m,w=m+1,M=m+2;s=zr(this,o,t,n,c,h,d,y,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function If(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ai,a),l===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function zr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Nr),i.getVertexPosition(l,Fr),i.getVertexPosition(c,kr);const h=If(i,t,e,n,Nr,Fr,kr,Vc);if(h){const d=new B;wn.getBarycoord(Vc,Nr,Fr,kr,d),s&&(h.uv=wn.getInterpolatedAttribute(s,a,l,c,d,new Pt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,a,l,c,d,new Pt)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new B,materialIndex:0};wn.getNormal(Nr,Fr,kr,f.normal),h.face=f,h.barycoord=d}return h}class Xi extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function v(g,m,p,y,w,M,C,T,R,b,_){const x=M/R,S=C/b,P=M/2,E=C/2,A=T/2,D=R+1,F=b+1;let G=0,k=0;const Y=new B;for(let Z=0;Z<F;Z++){const lt=Z*S-E;for(let ft=0;ft<D;ft++){const Mt=ft*x-P;Y[g]=Mt*y,Y[m]=lt*w,Y[p]=A,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[p]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(ft/R),d.push(1-Z/b),G+=1}}for(let Z=0;Z<b;Z++)for(let lt=0;lt<R;lt++){const ft=f+lt+D*Z,Mt=f+lt+D*(Z+1),Wt=f+(lt+1)+D*(Z+1),j=f+(lt+1)+D*Z;l.push(ft,Mt,j),l.push(Mt,Wt,j),k+=6}a.addGroup(u,k,_),u+=k,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function Df(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function R0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Uf={clone:Us,merge:Je};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class C0 extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new B,Wc=new Pt,Xc=new Pt;class $e extends C0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,cs=1;class kf extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(ls,cs,t,e);s.layers=this.layers,this.add(s);const r=new $e(ls,cs,t,e);r.layers=this.layers,this.add(r);const o=new $e(ls,cs,t,e);o.layers=this.layers,this.add(o);const a=new $e(ls,cs,t,e);a.layers=this.layers,this.add(a);const l=new $e(ls,cs,t,e);l.layers=this.layers,this.add(l);const c=new $e(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class P0 extends Ge{constructor(t=[],e=Ls,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Of extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new P0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:wi});r.uniforms.tEquirect.value=e;const o=new Ye(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Un),new kf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class xe extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bf={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,v=.005;c.inputState.pinching&&f>u+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class mr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new mr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hl extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new B;class va{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new va(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vl extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const Ws=new B,ds=new B,us=new B,fs=new Pt,Xs=new Pt,L0=new we,Gr=new B,qs=new B,Hr=new B,qc=new Pt,lo=new Pt,$c=new Pt;class _a extends Qe{constructor(t=new Vl){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zf(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new va(n,3,0,!1)),hs.setAttribute("uv",new va(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),L0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-us.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Vr(Gr.set(-.5,-.5,0),us,o,ds,s,r),Vr(qs.set(.5,-.5,0),us,o,ds,s,r),Vr(Hr.set(.5,.5,0),us,o,ds,s,r),qc.set(0,0),lo.set(1,0),$c.set(1,1);let a=t.ray.intersectTriangle(Gr,qs,Hr,!1,Ws);if(a===null&&(Vr(qs.set(-.5,.5,0),us,o,ds,s,r),lo.set(0,1),a=t.ray.intersectTriangle(Gr,Hr,qs,!1,Ws),a===null))return;const l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:wn.getInterpolation(Ws,Gr,qs,Hr,qc,lo,$c,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vr(i,t,e,n,s,r){fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xs.x=r*fs.x-s*fs.y,Xs.y=s*fs.x+r*fs.y):Xs.copy(fs),i.copy(t),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(L0)}class Gf extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const co=new B,Hf=new B,Vf=new ee;class ki{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=co.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Aa,Wf=new Pt(.5,.5),Wr=new B;class I0{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],v=r[8],g=r[9],m=r[10],p=r[11],y=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,u-h,p-v,C-y).normalize(),s[1].setComponents(c+o,u+h,p+v,C+y).normalize(),s[2].setComponents(c+a,u+d,p+g,C+w).normalize(),s[3].setComponents(c-a,u-d,p-g,C-w).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,u-f,p-m,C-M).normalize();else if(s[4].setComponents(c-l,u-f,p-m,C-M).normalize(),e===Xn)s[5].setComponents(c+l,u+f,p+m,C+M).normalize();else if(e===ga)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);const e=Wf.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class D0 extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new we,_l=new S0,Xr=new Aa,qr=new B;class U0 extends Qe{constructor(t=new Re,e=new D0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Yc.copy(s).invert(),_l.copy(t.ray).applyMatrix4(Yc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let v=f,g=u;v<g;v++){const m=c.getX(v);qr.fromBufferAttribute(d,m),Kc(qr,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let v=f,g=u;v<g;v++)qr.fromBufferAttribute(d,v),Kc(qr,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kc(i,t,e,n,s,r,o){const a=_l.distanceSqToPoint(i);if(a<e){const l=new B;_l.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Xf extends Ge{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class N0 extends Ge{constructor(t,e,n=Vi,s,r,o,a=gn,l=gn,c,h=hr,d=1){if(h!==hr&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class F0 extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xa extends Re{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,v=n*2+r,g=s+1,m=new B,p=new B;for(let y=0;y<=v;y++){let w=0,M=0,C=0,T=0;if(y<=n){const _=y/n,x=_*Math.PI/2;M=-h-t*Math.cos(x),C=t*Math.sin(x),T=-t*Math.cos(x),w=_*d}else if(y<=n+r){const _=(y-n)/r;M=-h+_*e,C=t,T=0,w=d+_*f}else{const _=(y-n-r)/n,x=_*Math.PI/2;M=h+t*Math.sin(x),C=t*Math.cos(x),T=t*Math.sin(x),w=d+f+_*d}const R=Math.max(0,Math.min(1,w/u));let b=0;y===0?b=.5/s:y===v&&(b=-.5/s);for(let _=0;_<=s;_++){const x=_/s,S=x*Math.PI*2,P=Math.sin(S),E=Math.cos(S);p.x=-C*E,p.y=M,p.z=C*P,a.push(p.x,p.y,p.z),m.set(-C*E,T,C*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(x+b,R)}if(y>0){const _=(y-1)*g;for(let x=0;x<s;x++){const S=_+x,P=_+x+1,E=y*g+x,A=y*g+x+1;o.push(S,P,E),o.push(P,A,E)}}}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class on extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new B,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let v=0;const g=[],m=n/2;let p=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(u,2));function y(){const M=new B,C=new B;let T=0;const R=(e-t)/n;for(let b=0;b<=r;b++){const _=[],x=b/r,S=x*(e-t)+t;for(let P=0;P<=s;P++){const E=P/s,A=E*l+a,D=Math.sin(A),F=Math.cos(A);C.x=S*D,C.y=-x*n+m,C.z=S*F,d.push(C.x,C.y,C.z),M.set(D,R,F).normalize(),f.push(M.x,M.y,M.z),u.push(E,1-x),_.push(v++)}g.push(_)}for(let b=0;b<s;b++)for(let _=0;_<r;_++){const x=g[_][b],S=g[_+1][b],P=g[_+1][b+1],E=g[_][b+1];(t>0||_!==0)&&(h.push(x,S,E),T+=3),(e>0||_!==r-1)&&(h.push(S,P,E),T+=3)}c.addGroup(p,T,0),p+=T}function w(M){const C=v,T=new Pt,R=new B;let b=0;const _=M===!0?t:e,x=M===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*x,0),f.push(0,x,0),u.push(.5,.5),v++;const S=v;for(let P=0;P<=s;P++){const A=P/s*l+a,D=Math.cos(A),F=Math.sin(A);R.x=_*F,R.y=m*x,R.z=_*D,d.push(R.x,R.y,R.z),f.push(0,x,0),T.x=D*.5+.5,T.y=F*.5*x+.5,u.push(T.x,T.y),v++}for(let P=0;P<s;P++){const E=C+P,A=S+P;M===!0?h.push(A,A+1,E):h.push(A+1,A,E),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wl extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const w=new B,M=new B,C=new B;for(let T=0;T<e.length;T+=3)u(e[T+0],w),u(e[T+1],M),u(e[T+2],C),l(w,M,C,y)}function l(y,w,M,C){const T=C+1,R=[];for(let b=0;b<=T;b++){R[b]=[];const _=y.clone().lerp(M,b/T),x=w.clone().lerp(M,b/T),S=T-b;for(let P=0;P<=S;P++)P===0&&b===T?R[b][P]=_:R[b][P]=_.clone().lerp(x,P/S)}for(let b=0;b<T;b++)for(let _=0;_<2*(T-b)-1;_++){const x=Math.floor(_/2);_%2===0?(f(R[b][x+1]),f(R[b+1][x]),f(R[b][x])):(f(R[b][x+1]),f(R[b+1][x+1]),f(R[b+1][x]))}}function c(y){const w=new B;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){const y=new B;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];const M=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(M,1-C)}v(),d()}function d(){for(let y=0;y<o.length;y+=6){const w=o[y+0],M=o[y+2],C=o[y+4],T=Math.max(w,M,C),R=Math.min(w,M,C);T>.9&&R<.1&&(w<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,w){const M=y*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function v(){const y=new B,w=new B,M=new B,C=new B,T=new Pt,R=new Pt,b=new Pt;for(let _=0,x=0;_<r.length;_+=9,x+=6){y.set(r[_+0],r[_+1],r[_+2]),w.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),T.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),b.set(o[x+4],o[x+5]),C.copy(y).add(w).add(M).divideScalar(3);const S=m(C);g(T,x+0,y,S),g(R,x+2,w,S),g(b,x+4,M,S)}}function g(y,w,M,C){C<0&&y.x===1&&(o[w]=y.x-1),M.x===0&&M.z===0&&(o[w]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.vertices,t.indices,t.radius,t.details)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],o=[],a=new B,l=new we;for(let u=0;u<=t;u++){const v=u/t;s[u]=this.getTangentAt(v,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,v))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],u*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class k0 extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qf extends k0{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const $r=new B,ho=new Xl,uo=new Xl,fo=new Xl;class O0 extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),ho.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,v,g,m),uo.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,v,g,m),fo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),uo.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),fo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(ho.calc(l),uo.calc(l),fo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function $f(i,t){const e=1-i;return e*e*t}function Yf(i,t){return 2*(1-i)*i*t}function Kf(i,t){return i*i*t}function nr(i,t,e,n){return $f(i,t)+Yf(i,e)+Kf(i,n)}function jf(i,t){const e=1-i;return e*e*e*t}function Zf(i,t){const e=1-i;return 3*e*e*i*t}function Jf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function ir(i,t,e,n,s){return jf(i,t)+Zf(i,e)+Jf(i,n)+Qf(i,s)}class tp extends li{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ep extends li{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y),ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class np extends li{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ip extends li{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sp extends li{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B0 extends li{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y),nr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rp extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(jc(a,l.x,c.x,h.x,d.x),jc(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var ap=Object.freeze({__proto__:null,ArcCurve:qf,CatmullRomCurve3:O0,CubicBezierCurve:tp,CubicBezierCurve3:ep,EllipseCurve:k0,LineCurve:np,LineCurve3:ip,QuadraticBezierCurve:sp,QuadraticBezierCurve3:B0,SplineCurve:rp});class Ca extends Re{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new B,f=new Pt,u=new B,v=new B,g=new B;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(v)}for(let y=0;y<=e;y++){const w=n+y*h*s,M=Math.sin(w),C=Math.cos(w);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*C,o.push(d.x,d.y,d.z),f.x=y/e,f.y=T/(t.length-1),a.push(f.x,f.y);const R=l[3*T+0]*M,b=l[3*T+1],_=l[3*T+0]*C;c.push(R,b,_)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){const M=w+y*t.length,C=M,T=M+t.length,R=M+t.length+1,b=M+1;r.push(C,T,b),r.push(R,b,T)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.points,t.segments,t.phiStart,t.phiLength)}}class ql extends Wl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ql(t.radius,t.detail)}}class qi extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let w=0;w<c;w++){const M=w*d-r;v.push(M,-y,0),g.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const w=y+c*p,M=y+c*(p+1),C=y+1+c*(p+1),T=y+1+c*p;u.push(w,M,T),u.push(M,C,T)}this.setIndex(u),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.width,t.height,t.widthSegments,t.heightSegments)}}class En extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new B,f=new B,u=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const y=[],w=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){const T=C/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+w*a),d.y=t*Math.cos(o+w*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+w*a),v.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(T+M,1-w),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const w=h[p][y+1],M=h[p][y],C=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&u.push(w,M,T),(p!==n-1||l<Math.PI)&&u.push(M,C,T)}this.setIndex(u),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qn extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new B,d=new B,f=new B;for(let u=0;u<=n;u++)for(let v=0;v<=s;v++){const g=v/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let v=1;v<=s;v++){const g=(s+1)*u+v-1,m=(s+1)*(u-1)+v-1,p=(s+1)*(u-1)+v,y=(s+1)*u+v;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $l extends Re{constructor(t=new B0(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,l=new B,c=new Pt;let h=new B;const d=[],f=[],u=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(u,2));function g(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),y(),p()}function m(w){h=t.getPointAt(w/e,h);const M=o.normals[w],C=o.binormals[w];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,b=Math.sin(R),_=-Math.cos(R);l.x=_*M.x+b*C.x,l.y=_*M.y+b*C.y,l.z=_*M.z+b*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){const C=(s+1)*(w-1)+(M-1),T=(s+1)*w+(M-1),R=(s+1)*w+M,b=(s+1)*(w-1)+M;v.push(C,T,b),v.push(T,R,b)}}function y(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $l(new ap[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class op extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lp extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Js extends Wi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_0,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const po={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class cp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],v=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const hp=new cp;class Yl{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ps=new WeakMap;class z0 extends Yl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=po.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=ps.get(o);d===void 0&&(d=[],ps.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=fr("img");function l(){h(),e&&e(this);const d=ps.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),po.remove(`image:${t}`);const f=ps.get(this)||[];for(let u=0;u<f.length;u++){const v=f[u];v.onError&&v.onError(d)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),po.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Ma extends Yl{constructor(t){super(t)}load(t,e,n,s){const r=new Ge,o=new z0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class dp extends C0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class up extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Zc(i,t,e,n){const s=fp(n);switch(e){case p0:return i*t;case g0:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case v0:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case m0:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case $o:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hl:case dl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case ai:case h0:return{byteLength:1,components:1};case lr:case d0:case _r:return{byteLength:2,components:1};case Nl:case Fl:return{byteLength:2,components:4};case Vi:case Ul:case ei:return{byteLength:4,components:1};case u0:case f0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);function G0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,v)=>u.start-v.start);let f=0;for(let u=1;u<d.length;u++){const v=d[f],g=d[u];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,v=d.length;u<v;u++){const g=d[u];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,n1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,S1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,I1=`#define MATCAP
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
}`,D1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,F1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,G1=`#define TOON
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
}`,H1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 color;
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
}`,q1=`uniform float rotation;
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
}`,$1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:xp,alphatest_pars_fragment:Mp,aomap_fragment:yp,aomap_pars_fragment:bp,batching_pars_vertex:Sp,batching_vertex:wp,begin_vertex:Tp,beginnormal_vertex:Ep,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Dp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:kp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Hp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:$p,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Kp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:om,envmap_vertex:Zp,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:dm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:Mm,map_fragment:ym,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:wm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Im,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Gm,opaque_fragment:Hm,packing:Vm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:$m,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Qm,skinbase_vertex:t1,skinning_pars_vertex:e1,skinning_vertex:n1,skinnormal_vertex:i1,specularmap_fragment:s1,specularmap_pars_fragment:r1,tonemapping_fragment:a1,tonemapping_pars_fragment:o1,transmission_fragment:l1,transmission_pars_fragment:c1,uv_pars_fragment:h1,uv_pars_vertex:d1,uv_vertex:u1,worldpos_vertex:f1,background_vert:p1,background_frag:m1,backgroundCube_vert:g1,backgroundCube_frag:v1,cube_vert:_1,cube_frag:x1,depth_vert:M1,depth_frag:y1,distanceRGBA_vert:b1,distanceRGBA_frag:S1,equirect_vert:w1,equirect_frag:T1,linedashed_vert:E1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:P1,meshlambert_frag:L1,meshmatcap_vert:I1,meshmatcap_frag:D1,meshnormal_vert:U1,meshnormal_frag:N1,meshphong_vert:F1,meshphong_frag:k1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:z1,meshtoon_frag:G1,points_vert:H1,points_frag:V1,shadow_vert:W1,shadow_frag:X1,sprite_vert:q1,sprite_frag:$1},Tt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Hn={basic:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Je([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Je([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Je([Tt.points,Tt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Je([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Je([Tt.common,Tt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Je([Tt.sprite,Tt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Je([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Je([Tt.lights,Tt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Hn.physical={uniforms:Je([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Yr={r:0,b:0,g:0},Ui=new oi,Y1=new we;function K1(i,t,e,n,s,r,o){const a=new ie(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function v(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function g(w){let M=!1;const C=v(w);C===null?p(a,l):C&&C.isColor&&(p(C,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){const C=v(M);C&&(C.isCubeTexture||C.mapping===Ea)?(h===void 0&&(h=new Ye(new Xi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Us(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(M.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(Ui)),h.material.toneMapped=de.getTransfer(C.colorSpace)!==me,(d!==C||f!==C.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,f=C.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ye(new qi(2,2),new tn({name:"BackgroundMaterial",uniforms:Us(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=de.getTransfer(C.colorSpace)!==me,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,f=C.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(Yr,R0(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:g,addToRenderList:m,dispose:y}}function j1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,S,P,E,A){let D=!1;const F=d(E,P,S);r!==F&&(r=F,c(r.object)),D=u(x,E,P,A),D&&v(x,E,P,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(x,S,P,E),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,S,P){const E=P.wireframe===!0;let A=n[x.id];A===void 0&&(A={},n[x.id]=A);let D=A[S.id];D===void 0&&(D={},A[S.id]=D);let F=D[E];return F===void 0&&(F=f(l()),D[E]=F),F}function f(x){const S=[],P=[],E=[];for(let A=0;A<e;A++)S[A]=0,P[A]=0,E[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:P,attributeDivisors:E,object:x,attributes:{},index:null}}function u(x,S,P,E){const A=r.attributes,D=S.attributes;let F=0;const G=P.getAttributes();for(const k in G)if(G[k].location>=0){const Z=A[k];let lt=D[k];if(lt===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),Z===void 0||Z.attribute!==lt||lt&&Z.data!==lt.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function v(x,S,P,E){const A={},D=S.attributes;let F=0;const G=P.getAttributes();for(const k in G)if(G[k].location>=0){let Z=D[k];Z===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));const lt={};lt.attribute=Z,Z&&Z.data&&(lt.data=Z.data),A[k]=lt,F++}r.attributes=A,r.attributesNum=F,r.index=E}function g(){const x=r.newAttributes;for(let S=0,P=x.length;S<P;S++)x[S]=0}function m(x){p(x,0)}function p(x,S){const P=r.newAttributes,E=r.enabledAttributes,A=r.attributeDivisors;P[x]=1,E[x]===0&&(i.enableVertexAttribArray(x),E[x]=1),A[x]!==S&&(i.vertexAttribDivisor(x,S),A[x]=S)}function y(){const x=r.newAttributes,S=r.enabledAttributes;for(let P=0,E=S.length;P<E;P++)S[P]!==x[P]&&(i.disableVertexAttribArray(P),S[P]=0)}function w(x,S,P,E,A,D,F){F===!0?i.vertexAttribIPointer(x,S,P,A,D):i.vertexAttribPointer(x,S,P,E,A,D)}function M(x,S,P,E){g();const A=E.attributes,D=P.getAttributes(),F=S.defaultAttributeValues;for(const G in D){const k=D[G];if(k.location>=0){let Y=A[G];if(Y===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Y!==void 0){const Z=Y.normalized,lt=Y.itemSize,ft=t.get(Y);if(ft===void 0)continue;const Mt=ft.buffer,Wt=ft.type,j=ft.bytesPerElement,W=Wt===i.INT||Wt===i.UNSIGNED_INT||Y.gpuType===Ul;if(Y.isInterleavedBufferAttribute){const Q=Y.data,_t=Q.stride,Dt=Y.offset;if(Q.isInstancedInterleavedBuffer){for(let bt=0;bt<k.locationSize;bt++)p(k.location+bt,Q.meshPerAttribute);x.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<k.locationSize;bt++)m(k.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let bt=0;bt<k.locationSize;bt++)w(k.location+bt,lt/k.locationSize,Wt,Z,_t*j,(Dt+lt/k.locationSize*bt)*j,W)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,Y.meshPerAttribute);x.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Q=0;Q<k.locationSize;Q++)w(k.location+Q,lt/k.locationSize,Wt,Z,lt*j,lt/k.locationSize*Q*j,W)}}else if(F!==void 0){const Z=F[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}y()}function C(){b();for(const x in n){const S=n[x];for(const P in S){const E=S[P];for(const A in E)h(E[A].object),delete E[A];delete S[P]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const S=n[x.id];for(const P in S){const E=S[P];for(const A in E)h(E[A].object),delete E[A];delete S[P]}delete n[x.id]}function R(x){for(const S in n){const P=n[S];if(P[x.id]===void 0)continue;const E=P[x.id];for(const A in E)h(E[A].object),delete E[A];delete P[x.id]}}function b(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Z1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let v=0;v<d;v++)u+=h[v];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*f[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function J1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Tn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const b=R===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!b)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:C,maxSamples:T}}function Q1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ki,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,w=y*4;let M=p.clippingState||null;l.value=M,M=h(v,f,w,u);for(let C=0;C!==w;++C)M[C]=e[C];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=u+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=u;w!==g;++w,M+=4)o.copy(d[w]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function tg(i){let t=new WeakMap;function e(o,a){return a===zo?o.mapping=Ls:a===Go&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===zo||a===Go)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Of(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const bs=4,Jc=[.125,.215,.35,.446,.526,.582],Gi=20,mo=new dp,Qc=new ie;let go=null,vo=0,_o=0,xo=!1;const Oi=(1+Math.sqrt(5))/2,ms=1/Oi,th=[new B(-Oi,ms,0),new B(Oi,ms,0),new B(-ms,0,Oi),new B(ms,0,Oi),new B(0,Oi,-ms),new B(0,Oi,ms),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],eg=new B;class eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=eg}=r;go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(go,vo,_o),this._renderer.xr.enabled=xo,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:_r,format:Tn,colorSpace:Ds,depthBuffer:!1},s=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){const e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,mo)}_sceneToCubeUV(t,e,n,s,r){const l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Qc),d.toneMapping=Ti,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new Ra({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new Ye(new Xi,g);let p=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,p=!0):(g.color.copy(Qc),p=!0);for(let w=0;w<6;w++){const M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));const C=this._cubeSize;Kr(s,M*C,w>2?C:0,C,C),d.setRenderTarget(s),p&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ls||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Kr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=th[(s-r-1)%th.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ye(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Gi-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const p=[];let y=0;for(let R=0;R<Gi;++R){const b=R/g,_=Math.exp(-b*b/2);p.push(_),R===0?y+=_:R<m&&(y+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=v,f.mipInt.value=w-n;const M=this._sizeLods[s],C=3*M*(s>w-bs?s-w+bs:0),T=4*(this._cubeSize-M);Kr(e,C,T,3*M,2*M),l.setRenderTarget(e),l.render(d,mo)}}function ng(i){const t=[],e=[],n=[];let s=i;const r=i-bs+1+Jc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-bs?l=Jc[o-i+bs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,v=6,g=3,m=2,p=1,y=new Float32Array(g*v*u),w=new Float32Array(m*v*u),M=new Float32Array(p*v*u);for(let T=0;T<u;T++){const R=T%3*2/3-1,b=T>2?0:-1,_=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];y.set(_,g*v*T),w.set(f,m*v*T);const x=[T,T,T,T,T,T];M.set(x,p*v*T)}const C=new Re;C.setAttribute("position",new an(y,g)),C.setAttribute("uv",new an(w,m)),C.setAttribute("faceIndex",new an(M,p)),t.push(C),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nh(i,t,e){const n=new $n(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ig(i,t,e){const n=new Float32Array(Gi),s=new B(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ih(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function sh(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function sg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===zo||l===Go,h=l===Ls||l===Is;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new eh(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new eh(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,t,e,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,v=d.attributes.position;let g=0;if(u!==null){const y=u.array;g=u.version;for(let w=0,M=y.length;w<M;w+=3){const C=y[w+0],T=y[w+1],R=y[w+2];f.push(C,T,T,R,R,C)}}else if(v!==void 0){const y=v.array;g=v.version;for(let w=0,M=y.length/3-1;w<M;w+=3){const C=w+0,T=w+1,R=w+2;f.push(C,T,T,R,R,C)}}else return;const m=new(y0(f)?A0:E0)(f,1);m.version=g;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function og(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,v){v!==0&&(i.drawElementsInstanced(n,u,r,f*o,v),e.update(u,n,v))}function h(f,u,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,v);let m=0;for(let p=0;p<v;p++)m+=u[p];e.update(m,n,1)}function d(f,u,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,g,0,v);let p=0;for(let y=0;y<v;y++)p+=u[y]*g[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let x=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var u=x;f!==void 0&&f.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let C=a.attributes.position.count*M,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*T*4*d),b=new b0(R,C,T,d);b.type=ei,b.needsUpdate=!0;const _=M*4;for(let S=0;S<d;S++){const P=p[S],E=y[S],A=w[S],D=C*T*4*S;for(let F=0;F<P.count;F++){const G=F*_;v===!0&&(s.fromBufferAttribute(P,F),R[D+G+0]=s.x,R[D+G+1]=s.y,R[D+G+2]=s.z,R[D+G+3]=0),g===!0&&(s.fromBufferAttribute(E,F),R[D+G+4]=s.x,R[D+G+5]=s.y,R[D+G+6]=s.z,R[D+G+7]=0),m===!0&&(s.fromBufferAttribute(A,F),R[D+G+8]=s.x,R[D+G+9]=s.y,R[D+G+10]=s.z,R[D+G+11]=A.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new Pt(C,T)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const H0=new Ge,rh=new N0(1,1),V0=new b0,W0=new yf,X0=new P0,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),ke(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),ke(e,n)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),ke(e,n)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=x0,r=rh):r=H0,e.setTexture2D(t||r,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||W0,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||X0,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||V0,s)}function Pg(i){switch(i){case 5126:return dg;case 35664:return ug;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return _g;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return Sg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){const e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){const e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){const e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){const e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){const e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){const e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function zg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function Hg(i,t){i.uniform1uiv(this.addr,t)}function Vg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||H0,r[o])}function $g(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||W0,r[o])}function Yg(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||X0,r[o])}function Kg(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||V0,r[o])}function jg(i){switch(i){case 5126:return Lg;case 35664:return Ig;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return kg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Gg;case 5125:return Hg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Kg}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Mo=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function t2(i,t,e){const n=i.name,s=n.length;for(Mo.lastIndex=0;;){const r=Mo.exec(n),o=Mo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dh(e,c===void 0?new Zg(a,i,t):new Jg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Qg(a),dh(e,d)),e=d}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function uh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const e2=37297;let n2=0;function i2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const fh=new ee;function s2(i){de._getMatrix(fh,de.workingColorSpace,i);const t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i2(i.getShaderSource(t),a)}else return r}function r2(i,t){const e=s2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a2(i,t){let e;switch(t){case Du:e="Linear";break;case Uu:e="Reinhard";break;case Nu:e="Cineon";break;case Fu:e="ACESFilmic";break;case Ou:e="AgX";break;case Bu:e="Neutral";break;case ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new B;function o2(){de.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function c2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qs(i){return i!==""}function mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(d2,f2)}const u2=new Map;function f2(i,t){let e=ne[t];if(e===void 0){const n=u2.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xl(e)}const p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(p2,m2)}function m2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function g2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===o0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function v2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Is:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function x2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case l0:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Iu:t="ENVMAP_BLENDING_ADD";break}return t}function M2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=g2(e),c=v2(e),h=_2(e),d=x2(e),f=M2(e),u=l2(e),v=c2(r),g=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ti?a2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,r2("linearToOutputTexel",e.outputColorSpace),o2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),o=xl(o),o=mh(o,e),o=gh(o,e),a=xl(a),a=mh(a,e),a=gh(a,e),o=vh(o),a=vh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=y+m+o,M=y+p+a,C=uh(s,s.VERTEX_SHADER,w),T=uh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,C),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(S){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",E=s.getShaderInfoLog(C)||"",A=s.getShaderInfoLog(T)||"",D=P.trim(),F=E.trim(),G=A.trim();let k=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,T);else{const Z=ph(s,C,"vertex"),lt=ph(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+Z+`
`+lt)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||G==="")&&(Y=!1);Y&&(S.diagnostics={runnable:k,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(C),s.deleteShader(T),b=new ra(s,g),_=h2(s,g)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,e2)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=T,this}let b2=0;class S2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w2(t),e.set(t,n)),n}}class w2{constructor(t){this.id=b2++,this.code=t,this.usedTimes=0}}function T2(i,t,e,n,s,r,o){const a=new w0,l=new S2,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,S,P,E){const A=P.fog,D=E.geometry,F=_.isMeshStandardMaterial?P.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),k=G&&G.mapping===Ea?G.image.height:null,Y=v[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,lt=Z!==void 0?Z.length:0;let ft=0;D.morphAttributes.position!==void 0&&(ft=1),D.morphAttributes.normal!==void 0&&(ft=2),D.morphAttributes.color!==void 0&&(ft=3);let Mt,Wt,j,W;if(Y){const ue=Hn[Y];Mt=ue.vertexShader,Wt=ue.fragmentShader}else Mt=_.vertexShader,Wt=_.fragmentShader,l.update(_),j=l.getVertexShaderID(_),W=l.getFragmentShaderID(_);const Q=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Dt=E.isInstancedMesh===!0,bt=E.isBatchedMesh===!0,Ht=!!_.map,ve=!!_.matcap,O=!!G,le=!!_.aoMap,Jt=!!_.lightMap,at=!!_.bumpMap,ct=!!_.normalMap,kt=!!_.displacementMap,xt=!!_.emissiveMap,Bt=!!_.metalnessMap,Yt=!!_.roughnessMap,qt=_.anisotropy>0,N=_.clearcoat>0,L=_.dispersion>0,$=_.iridescence>0,K=_.sheen>0,it=_.transmission>0,nt=qt&&!!_.anisotropyMap,Lt=N&&!!_.clearcoatMap,gt=N&&!!_.clearcoatNormalMap,Ut=N&&!!_.clearcoatRoughnessMap,zt=$&&!!_.iridescenceMap,dt=$&&!!_.iridescenceThicknessMap,vt=K&&!!_.sheenColorMap,Nt=K&&!!_.sheenRoughnessMap,At=!!_.specularMap,St=!!_.specularColorMap,Qt=!!_.specularIntensityMap,z=it&&!!_.transmissionMap,mt=it&&!!_.thicknessMap,yt=!!_.gradientMap,It=!!_.alphaMap,ut=_.alphaTest>0,ot=!!_.alphaHash,Ot=!!_.extensions;let te=Ti;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(te=i.toneMapping);const Me={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Mt,fragmentShader:Wt,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:bt,batchingColor:bt&&E._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&E.instanceColor!==null,instancingMorph:Dt&&E.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ds,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:ve,envMap:O,envMapMode:O&&G.mapping,envMapCubeUVHeight:k,aoMap:le,lightMap:Jt,bumpMap:at,normalMap:ct,displacementMap:f&&kt,emissiveMap:xt,normalMapObjectSpace:ct&&_.normalMapType===Vu,normalMapTangentSpace:ct&&_.normalMapType===_0,metalnessMap:Bt,roughnessMap:Yt,anisotropy:qt,anisotropyMap:nt,clearcoat:N,clearcoatMap:Lt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ut,dispersion:L,iridescence:$,iridescenceMap:zt,iridescenceThicknessMap:dt,sheen:K,sheenColorMap:vt,sheenRoughnessMap:Nt,specularMap:At,specularColorMap:St,specularIntensityMap:Qt,transmission:it,transmissionMap:z,thicknessMap:mt,gradientMap:yt,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:It,alphaTest:ut,alphaHash:ot,combine:_.combine,mapUv:Ht&&g(_.map.channel),aoMapUv:le&&g(_.aoMap.channel),lightMapUv:Jt&&g(_.lightMap.channel),bumpMapUv:at&&g(_.bumpMap.channel),normalMapUv:ct&&g(_.normalMap.channel),displacementMapUv:kt&&g(_.displacementMap.channel),emissiveMapUv:xt&&g(_.emissiveMap.channel),metalnessMapUv:Bt&&g(_.metalnessMap.channel),roughnessMapUv:Yt&&g(_.roughnessMap.channel),anisotropyMapUv:nt&&g(_.anisotropyMap.channel),clearcoatMapUv:Lt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(_.sheenRoughnessMap.channel),specularMapUv:At&&g(_.specularMap.channel),specularColorMapUv:St&&g(_.specularColorMap.channel),specularIntensityMapUv:Qt&&g(_.specularIntensityMap.channel),transmissionMapUv:z&&g(_.transmissionMap.channel),thicknessMapUv:mt&&g(_.thicknessMap.channel),alphaMapUv:It&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ct||qt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(Ht||It),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:E.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ft,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ot&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&_.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function p(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const S in _.defines)x.push(S),x.push(_.defines[S]);return _.isRawShaderMaterial===!1&&(y(x,_),w(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function y(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function w(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){const x=v[_.type];let S;if(x){const P=Hn[x];S=Uf.clone(P.uniforms)}else S=_.uniforms;return S}function C(_,x){let S;for(let P=0,E=h.length;P<E;P++){const A=h[P];if(A.cacheKey===x){S=A,++S.usedTimes;break}}return S===void 0&&(S=new y2(i,x,_,r),h.push(S)),S}function T(_){if(--_.usedTimes===0){const x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function R(_){l.remove(_)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:b}}function E2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,u,v,g,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=g,p.group=m),t++,p}function a(d,f,u,v,g,m){const p=o(d,f,u,v,g,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,v,g,m){const p=o(d,f,u,v,g,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||A2),n.length>1&&n.sort(f||xh),s.length>1&&s.sort(f||xh)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function R2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Mh,i.set(n,[o])):s>=r.length?(o=new Mh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function P2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let L2=0;function I2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D2(i){const t=new C2,e=P2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new we,o=new we;function a(c){let h=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,v=0,g=0,m=0,p=0,y=0,w=0,M=0,C=0,T=0,R=0;c.sort(I2);for(let _=0,x=c.length;_<x;_++){const S=c[_],P=S.color,E=S.intensity,A=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=P.r*E,d+=P.g*E,f+=P.b*E;else if(S.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(S.sh.coefficients[F],E);R++}else if(S.isDirectionalLight){const F=t.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const G=S.shadow,k=e.get(S);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=D,n.directionalShadowMatrix[u]=S.shadow.matrix,y++}n.directional[u]=F,u++}else if(S.isSpotLight){const F=t.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(P).multiplyScalar(E),F.distance=A,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,n.spot[g]=F;const G=S.shadow;if(S.map&&(n.spotLightMap[C]=S.map,C++,G.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[g]=G.matrix,S.castShadow){const k=e.get(S);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=D,M++}g++}else if(S.isRectAreaLight){const F=t.get(S);F.color.copy(P).multiplyScalar(E),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=F,m++}else if(S.isPointLight){const F=t.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){const G=S.shadow,k=e.get(S);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=D,n.pointShadowMatrix[v]=S.shadow.matrix,w++}n.point[v]=F,v++}else if(S.isHemisphereLight){const F=t.get(S);F.skyColor.copy(S.color).multiplyScalar(E),F.groundColor.copy(S.groundColor).multiplyScalar(E),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const b=n.hash;(b.directionalLength!==u||b.pointLength!==v||b.spotLength!==g||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==y||b.numPointShadows!==w||b.numSpotShadows!==M||b.numSpotMaps!==C||b.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,b.directionalLength=u,b.pointLength=v,b.spotLength=g,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=y,b.numPointShadows=w,b.numSpotShadows=M,b.numSpotMaps=C,b.numLightProbes=R,n.version=L2++)}function l(c,h){let d=0,f=0,u=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const w=c[p];if(w.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(w.isSpotLight){const M=n.spot[u];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(w.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function yh(i){const t=new D2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function U2(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new yh(i),t.set(s,[a])):r>=o.length?(a=new yh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const N2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F2=`uniform sampler2D shadow_pass;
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
}`;function k2(i,t,e){let n=new I0;const s=new Pt,r=new Pt,o=new Pe,a=new op({depthPacking:Hu}),l=new lp,c={},h=e.maxTextureSize,d={[Ai]:rn,[rn]:Ai,[pn]:pn},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:N2,fragmentShader:F2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const v=new Re;v.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ye(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=o0;let p=this.type;this.render=function(T,R,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const _=i.getRenderTarget(),x=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),P=i.state;P.setBlending(wi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const E=p!==ti&&this.type===ti,A=p===ti&&this.type!==ti;for(let D=0,F=T.length;D<F;D++){const G=T[D],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||E===!0||A===!0){const lt=this.type!==ti?{minFilter:gn,magFilter:gn}:{};k.map!==null&&k.map.dispose(),k.map=new $n(s.x,s.y,lt),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let lt=0;lt<Z;lt++){const ft=k.getViewport(lt);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),P.viewport(o),k.updateMatrices(G,lt),n=k.getFrustum(),M(R,b,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===ti&&y(k,b),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,x,S)};function y(T,R){const b=t.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new $n(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,b,f,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,b,u,g,null)}function w(T,R,b,_){let x=null;const S=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)x=S;else if(x=b.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const P=x.uuid,E=R.uuid;let A=c[P];A===void 0&&(A={},c[P]=A);let D=A[E];D===void 0&&(D=x.clone(),A[E]=D,R.addEventListener("dispose",C)),x=D}if(x.visible=R.visible,x.wireframe=R.wireframe,_===ti?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:d[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=i.properties.get(x);P.light=b}return x}function M(T,R,b,_,x){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===ti)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const E=t.update(T),A=T.material;if(Array.isArray(A)){const D=E.groups;for(let F=0,G=D.length;F<G;F++){const k=D[F],Y=A[k.materialIndex];if(Y&&Y.visible){const Z=w(T,Y,_,x);T.onBeforeShadow(i,T,R,b,E,Z,k),i.renderBufferDirect(b,null,E,Z,T,k),T.onAfterShadow(i,T,R,b,E,Z,k)}}}else if(A.visible){const D=w(T,A,_,x);T.onBeforeShadow(i,T,R,b,E,D,null),i.renderBufferDirect(b,null,E,D,T,null),T.onAfterShadow(i,T,R,b,E,D,null)}}const P=T.children;for(let E=0,A=P.length;E<A;E++)M(P[E],R,b,_,x)}function C(T){T.target.removeEventListener("dispose",C);for(const b in c){const _=c[b],x=T.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const O2={[Do]:Uo,[No]:Oo,[Fo]:Bo,[Ps]:ko,[Uo]:Do,[Oo]:No,[Bo]:Fo,[ko]:Ps};function B2(i,t){function e(){let z=!1;const mt=new Pe;let yt=null;const It=new Pe(0,0,0,0);return{setMask:function(ut){yt!==ut&&!z&&(i.colorMask(ut,ut,ut,ut),yt=ut)},setLocked:function(ut){z=ut},setClear:function(ut,ot,Ot,te,Me){Me===!0&&(ut*=te,ot*=te,Ot*=te),mt.set(ut,ot,Ot,te),It.equals(mt)===!1&&(i.clearColor(ut,ot,Ot,te),It.copy(mt))},reset:function(){z=!1,yt=null,It.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,yt=null,It=null,ut=null;return{setReversed:function(ot){if(mt!==ot){const Ot=t.get("EXT_clip_control");ot?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),mt=ot;const te=ut;ut=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(ot){ot?Q(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(ot){yt!==ot&&!z&&(i.depthMask(ot),yt=ot)},setFunc:function(ot){if(mt&&(ot=O2[ot]),It!==ot){switch(ot){case Do:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=ot}},setLocked:function(ot){z=ot},setClear:function(ot){ut!==ot&&(mt&&(ot=1-ot),i.clearDepth(ot),ut=ot)},reset:function(){z=!1,yt=null,It=null,ut=null,mt=!1}}}function s(){let z=!1,mt=null,yt=null,It=null,ut=null,ot=null,Ot=null,te=null,Me=null;return{setTest:function(ue){z||(ue?Q(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!z&&(i.stencilMask(ue),mt=ue)},setFunc:function(ue,Yn,Gn){(yt!==ue||It!==Yn||ut!==Gn)&&(i.stencilFunc(ue,Yn,Gn),yt=ue,It=Yn,ut=Gn)},setOp:function(ue,Yn,Gn){(ot!==ue||Ot!==Yn||te!==Gn)&&(i.stencilOp(ue,Yn,Gn),ot=ue,Ot=Yn,te=Gn)},setLocked:function(ue){z=ue},setClear:function(ue){Me!==ue&&(i.clearStencil(ue),Me=ue)},reset:function(){z=!1,mt=null,yt=null,It=null,ut=null,ot=null,Ot=null,te=null,Me=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],v=null,g=!1,m=null,p=null,y=null,w=null,M=null,C=null,T=null,R=new ie(0,0,0),b=0,_=!1,x=null,S=null,P=null,E=null,A=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=G>=2);let Y=null,Z={};const lt=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Mt=new Pe().fromArray(lt),Wt=new Pe().fromArray(ft);function j(z,mt,yt,It){const ut=new Uint8Array(4),ot=i.createTexture();i.bindTexture(z,ot),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<yt;Ot++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ot}const W={};W[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ps),at(!1),ct(Sc),Q(i.CULL_FACE),le(wi);function Q(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function _t(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Dt(z,mt){return d[z]!==mt?(i.bindFramebuffer(z,mt),d[z]=mt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function bt(z,mt){let yt=u,It=!1;if(z){yt=f.get(mt),yt===void 0&&(yt=[],f.set(mt,yt));const ut=z.textures;if(yt.length!==ut.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Ot=ut.length;ot<Ot;ot++)yt[ot]=i.COLOR_ATTACHMENT0+ot;yt.length=ut.length,It=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,It=!0);It&&i.drawBuffers(yt)}function Ht(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const ve={[zi]:i.FUNC_ADD,[pu]:i.FUNC_SUBTRACT,[mu]:i.FUNC_REVERSE_SUBTRACT};ve[gu]=i.MIN,ve[vu]=i.MAX;const O={[_u]:i.ZERO,[xu]:i.ONE,[Mu]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function le(z,mt,yt,It,ut,ot,Ot,te,Me,ue){if(z===wi){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),z!==fu){if(z!==m||ue!==_){if((p!==zi||M!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,M=zi),ue)switch(z){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pa:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,w=null,C=null,T=null,R.set(0,0,0),b=0,m=z,_=ue}return}ut=ut||mt,ot=ot||yt,Ot=Ot||It,(mt!==p||ut!==M)&&(i.blendEquationSeparate(ve[mt],ve[ut]),p=mt,M=ut),(yt!==y||It!==w||ot!==C||Ot!==T)&&(i.blendFuncSeparate(O[yt],O[It],O[ot],O[Ot]),y=yt,w=It,C=ot,T=Ot),(te.equals(R)===!1||Me!==b)&&(i.blendColor(te.r,te.g,te.b,Me),R.copy(te),b=Me),m=z,_=!1}function Jt(z,mt){z.side===pn?_t(i.CULL_FACE):Q(i.CULL_FACE);let yt=z.side===rn;mt&&(yt=!yt),at(yt),z.blending===Ss&&z.transparent===!1?le(wi):le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const It=z.stencilWrite;a.setTest(It),It&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(z){x!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),x=z)}function ct(z){z!==hu?(Q(i.CULL_FACE),z!==S&&(z===Sc?i.cullFace(i.BACK):z===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),S=z}function kt(z){z!==P&&(F&&i.lineWidth(z),P=z)}function xt(z,mt,yt){z?(Q(i.POLYGON_OFFSET_FILL),(E!==mt||A!==yt)&&(i.polygonOffset(mt,yt),E=mt,A=yt)):_t(i.POLYGON_OFFSET_FILL)}function Bt(z){z?Q(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+D-1),Y!==z&&(i.activeTexture(z),Y=z)}function qt(z,mt,yt){yt===void 0&&(Y===null?yt=i.TEXTURE0+D-1:yt=Y);let It=Z[yt];It===void 0&&(It={type:void 0,texture:void 0},Z[yt]=It),(It.type!==z||It.texture!==mt)&&(Y!==yt&&(i.activeTexture(yt),Y=yt),i.bindTexture(z,mt||W[z]),It.type=z,It.texture=mt)}function N(){const z=Z[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){Mt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Mt.copy(z))}function Nt(z){Wt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Wt.copy(z))}function At(z,mt){let yt=c.get(mt);yt===void 0&&(yt=new WeakMap,c.set(mt,yt));let It=yt.get(z);It===void 0&&(It=i.getUniformBlockIndex(mt,z.name),yt.set(z,It))}function St(z,mt){const It=c.get(mt).get(z);l.get(mt)!==It&&(i.uniformBlockBinding(mt,It,z.__bindingPointIndex),l.set(mt,It))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,Z={},d={},f=new WeakMap,u=[],v=null,g=!1,m=null,p=null,y=null,w=null,M=null,C=null,T=null,R=new ie(0,0,0),b=0,_=!1,x=null,S=null,P=null,E=null,A=null,Mt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:_t,bindFramebuffer:Dt,drawBuffers:bt,useProgram:Ht,setBlending:le,setMaterial:Jt,setFlipSided:at,setCullFace:ct,setLineWidth:kt,setPolygonOffset:xt,setScissorTest:Bt,activeTexture:Yt,bindTexture:qt,unbindTexture:N,compressedTexImage2D:L,compressedTexImage3D:$,texImage2D:zt,texImage3D:dt,updateUBOMapping:At,uniformBlockBinding:St,texStorage2D:gt,texStorage3D:Ut,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:nt,compressedTexSubImage3D:Lt,scissor:vt,viewport:Nt,reset:Qt}}function z2(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,L){return u?new OffscreenCanvas(N,L):fr("canvas")}function g(N,L,$){let K=1;const it=qt(N);if((it.width>$||it.height>$)&&(K=$/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const nt=Math.floor(K*it.width),Lt=Math.floor(K*it.height);d===void 0&&(d=v(nt,Lt));const gt=L?v(nt,Lt):d;return gt.width=nt,gt.height=Lt,gt.getContext("2d").drawImage(N,0,0,nt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+nt+"x"+Lt+")."),gt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,L,$,K,it=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let nt=L;if(L===i.RED&&($===i.FLOAT&&(nt=i.R32F),$===i.HALF_FLOAT&&(nt=i.R16F),$===i.UNSIGNED_BYTE&&(nt=i.R8)),L===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.R8UI),$===i.UNSIGNED_SHORT&&(nt=i.R16UI),$===i.UNSIGNED_INT&&(nt=i.R32UI),$===i.BYTE&&(nt=i.R8I),$===i.SHORT&&(nt=i.R16I),$===i.INT&&(nt=i.R32I)),L===i.RG&&($===i.FLOAT&&(nt=i.RG32F),$===i.HALF_FLOAT&&(nt=i.RG16F),$===i.UNSIGNED_BYTE&&(nt=i.RG8)),L===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RG8UI),$===i.UNSIGNED_SHORT&&(nt=i.RG16UI),$===i.UNSIGNED_INT&&(nt=i.RG32UI),$===i.BYTE&&(nt=i.RG8I),$===i.SHORT&&(nt=i.RG16I),$===i.INT&&(nt=i.RG32I)),L===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),$===i.UNSIGNED_INT&&(nt=i.RGB32UI),$===i.BYTE&&(nt=i.RGB8I),$===i.SHORT&&(nt=i.RGB16I),$===i.INT&&(nt=i.RGB32I)),L===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),$===i.UNSIGNED_INT&&(nt=i.RGBA32UI),$===i.BYTE&&(nt=i.RGBA8I),$===i.SHORT&&(nt=i.RGBA16I),$===i.INT&&(nt=i.RGBA32I)),L===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),L===i.RGBA){const Lt=it?ma:de.getTransfer(K);$===i.FLOAT&&(nt=i.RGBA32F),$===i.HALF_FLOAT&&(nt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(nt=Lt===me?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(N,L){let $;return N?L===null||L===Vi||L===cr?$=i.DEPTH24_STENCIL8:L===ei?$=i.DEPTH32F_STENCIL8:L===lr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Vi||L===cr?$=i.DEPTH_COMPONENT24:L===ei?$=i.DEPTH_COMPONENT32F:L===lr&&($=i.DEPTH_COMPONENT16),$}function C(N,L){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==gn&&N.minFilter!==Un?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function T(N){const L=N.target;L.removeEventListener("dispose",T),b(L),L.isVideoTexture&&h.delete(L)}function R(N){const L=N.target;L.removeEventListener("dispose",R),x(L)}function b(N){const L=n.get(N);if(L.__webglInit===void 0)return;const $=N.source,K=f.get($);if(K){const it=K[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(N),Object.keys(K).length===0&&f.delete($)}n.remove(N)}function _(N){const L=n.get(N);i.deleteTexture(L.__webglTexture);const $=N.source,K=f.get($);delete K[L.__cacheKey],o.memory.textures--}function x(N){const L=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(L.__webglFramebuffer[K]))for(let it=0;it<L.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(L.__webglFramebuffer[K][it]);else i.deleteFramebuffer(L.__webglFramebuffer[K]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[K])}else{if(Array.isArray(L.__webglFramebuffer))for(let K=0;K<L.__webglFramebuffer.length;K++)i.deleteFramebuffer(L.__webglFramebuffer[K]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let K=0;K<L.__webglColorRenderbuffer.length;K++)L.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[K]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const $=N.textures;for(let K=0,it=$.length;K<it;K++){const nt=n.get($[K]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove($[K])}n.remove(N)}let S=0;function P(){S=0}function E(){const N=S;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),S+=1,N}function A(N){const L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function D(N,L){const $=n.get(N);if(N.isVideoTexture&&Bt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const K=N.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W($,N,L);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+L)}function F(N,L){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){W($,N,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+L)}function G(N,L){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){W($,N,L);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+L)}function k(N,L){const $=n.get(N);if(N.version>0&&$.__version!==N.version){Q($,N,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+L)}const Y={[ri]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},Z={[gn]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},lt={[Wu]:i.NEVER,[ju]:i.ALWAYS,[Xu]:i.LESS,[x0]:i.LEQUAL,[qu]:i.EQUAL,[Ku]:i.GEQUAL,[$u]:i.GREATER,[Yu]:i.NOTEQUAL};function ft(N,L){if(L.type===ei&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Un||L.magFilter===za||L.magFilter===wr||L.magFilter===Si||L.minFilter===Un||L.minFilter===za||L.minFilter===wr||L.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Y[L.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Y[L.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Y[L.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Z[L.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Z[L.minFilter]),L.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,lt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===gn||L.minFilter!==wr&&L.minFilter!==Si||L.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Mt(N,L){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",T));const K=L.source;let it=f.get(K);it===void 0&&(it={},f.set(K,it));const nt=A(L);if(nt!==N.__cacheKey){it[nt]===void 0&&(it[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),it[nt].usedTimes++;const Lt=it[N.__cacheKey];Lt!==void 0&&(it[N.__cacheKey].usedTimes--,Lt.usedTimes===0&&_(L)),N.__cacheKey=nt,N.__webglTexture=it[nt].texture}return $}function Wt(N,L,$){return Math.floor(Math.floor(N/$)/L)}function j(N,L,$,K){const nt=N.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,$,K,L.data);else{nt.sort((dt,vt)=>dt.start-vt.start);let Lt=0;for(let dt=1;dt<nt.length;dt++){const vt=nt[Lt],Nt=nt[dt],At=vt.start+vt.count,St=Wt(Nt.start,L.width,4),Qt=Wt(vt.start,L.width,4);Nt.start<=At+1&&St===Qt&&Wt(Nt.start+Nt.count-1,L.width,4)===St?vt.count=Math.max(vt.count,Nt.start+Nt.count-vt.start):(++Lt,nt[Lt]=Nt)}nt.length=Lt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let dt=0,vt=nt.length;dt<vt;dt++){const Nt=nt[dt],At=Math.floor(Nt.start/4),St=Math.ceil(Nt.count/4),Qt=At%L.width,z=Math.floor(At/L.width),mt=St,yt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,mt,yt,$,K,L.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function W(N,L,$){let K=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(K=i.TEXTURE_3D);const it=Mt(N,L),nt=L.source;e.bindTexture(K,N.__webglTexture,i.TEXTURE0+$);const Lt=n.get(nt);if(nt.version!==Lt.__version||it===!0){e.activeTexture(i.TEXTURE0+$);const gt=de.getPrimaries(de.workingColorSpace),Ut=L.colorSpace===Mi?null:de.getPrimaries(L.colorSpace),zt=L.colorSpace===Mi||gt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let dt=g(L.image,!1,s.maxTextureSize);dt=Yt(L,dt);const vt=r.convert(L.format,L.colorSpace),Nt=r.convert(L.type);let At=w(L.internalFormat,vt,Nt,L.colorSpace,L.isVideoTexture);ft(K,L);let St;const Qt=L.mipmaps,z=L.isVideoTexture!==!0,mt=Lt.__version===void 0||it===!0,yt=nt.dataReady,It=C(L,dt);if(L.isDepthTexture)At=M(L.format===dr,L.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,At,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,At,dt.width,dt.height,0,vt,Nt,null));else if(L.isDataTexture)if(Qt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,It,At,Qt[0].width,Qt[0].height);for(let ut=0,ot=Qt.length;ut<ot;ut++)St=Qt[ut],z?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,vt,Nt,St.data):e.texImage2D(i.TEXTURE_2D,ut,At,St.width,St.height,0,vt,Nt,St.data);L.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,It,At,dt.width,dt.height),yt&&j(L,dt,vt,Nt)):e.texImage2D(i.TEXTURE_2D,0,At,dt.width,dt.height,0,vt,Nt,dt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,At,Qt[0].width,Qt[0].height,dt.depth);for(let ut=0,ot=Qt.length;ut<ot;ut++)if(St=Qt[ut],L.format!==Tn)if(vt!==null)if(z){if(yt)if(L.layerUpdates.size>0){const Ot=Zc(St.width,St.height,L.format,L.type);for(const te of L.layerUpdates){const Me=St.data.subarray(te*Ot/St.data.BYTES_PER_ELEMENT,(te+1)*Ot/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,te,St.width,St.height,1,vt,Me)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,dt.depth,vt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,At,St.width,St.height,dt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,dt.depth,vt,Nt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,At,St.width,St.height,dt.depth,0,vt,Nt,St.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,It,At,Qt[0].width,Qt[0].height);for(let ut=0,ot=Qt.length;ut<ot;ut++)St=Qt[ut],L.format!==Tn?vt!==null?z?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,vt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,At,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,vt,Nt,St.data):e.texImage2D(i.TEXTURE_2D,ut,At,St.width,St.height,0,vt,Nt,St.data)}else if(L.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,At,dt.width,dt.height,dt.depth),yt)if(L.layerUpdates.size>0){const ut=Zc(dt.width,dt.height,L.format,L.type);for(const ot of L.layerUpdates){const Ot=dt.data.subarray(ot*ut/dt.data.BYTES_PER_ELEMENT,(ot+1)*ut/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,vt,Nt,Ot)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,vt,Nt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,dt.width,dt.height,dt.depth,0,vt,Nt,dt.data);else if(L.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,It,At,dt.width,dt.height,dt.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,vt,Nt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,At,dt.width,dt.height,dt.depth,0,vt,Nt,dt.data);else if(L.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,It,At,dt.width,dt.height);else{let ut=dt.width,ot=dt.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,At,ut,ot,0,vt,Nt,null),ut>>=1,ot>>=1}}else if(Qt.length>0){if(z&&mt){const ut=qt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,It,At,ut.width,ut.height)}for(let ut=0,ot=Qt.length;ut<ot;ut++)St=Qt[ut],z?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,vt,Nt,St):e.texImage2D(i.TEXTURE_2D,ut,At,vt,Nt,St);L.generateMipmaps=!1}else if(z){if(mt){const ut=qt(dt);e.texStorage2D(i.TEXTURE_2D,It,At,ut.width,ut.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,dt)}else e.texImage2D(i.TEXTURE_2D,0,At,vt,Nt,dt);m(L)&&p(K),Lt.__version=nt.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Q(N,L,$){if(L.image.length!==6)return;const K=Mt(N,L),it=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);const nt=n.get(it);if(it.version!==nt.__version||K===!0){e.activeTexture(i.TEXTURE0+$);const Lt=de.getPrimaries(de.workingColorSpace),gt=L.colorSpace===Mi?null:de.getPrimaries(L.colorSpace),Ut=L.colorSpace===Mi||Lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const zt=L.isCompressedTexture||L.image[0].isCompressedTexture,dt=L.image[0]&&L.image[0].isDataTexture,vt=[];for(let ot=0;ot<6;ot++)!zt&&!dt?vt[ot]=g(L.image[ot],!0,s.maxCubemapSize):vt[ot]=dt?L.image[ot].image:L.image[ot],vt[ot]=Yt(L,vt[ot]);const Nt=vt[0],At=r.convert(L.format,L.colorSpace),St=r.convert(L.type),Qt=w(L.internalFormat,At,St,L.colorSpace),z=L.isVideoTexture!==!0,mt=nt.__version===void 0||K===!0,yt=it.dataReady;let It=C(L,Nt);ft(i.TEXTURE_CUBE_MAP,L);let ut;if(zt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Qt,Nt.width,Nt.height);for(let ot=0;ot<6;ot++){ut=vt[ot].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const te=ut[Ot];L.format!==Tn?At!==null?z?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot,0,0,te.width,te.height,At,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot,Qt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot,0,0,te.width,te.height,At,St,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot,Qt,te.width,te.height,0,At,St,te.data)}}}else{if(ut=L.mipmaps,z&&mt){ut.length>0&&It++;const ot=qt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,vt[ot].width,vt[ot].height,At,St,vt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,vt[ot].width,vt[ot].height,0,At,St,vt[ot].data);for(let Ot=0;Ot<ut.length;Ot++){const Me=ut[Ot].image[ot].image;z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot+1,0,0,Me.width,Me.height,At,St,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot+1,Qt,Me.width,Me.height,0,At,St,Me.data)}}else{z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,At,St,vt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,At,St,vt[ot]);for(let Ot=0;Ot<ut.length;Ot++){const te=ut[Ot];z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot+1,0,0,At,St,te.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot+1,Qt,At,St,te.image[ot])}}}m(L)&&p(i.TEXTURE_CUBE_MAP),nt.__version=it.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function _t(N,L,$,K,it,nt){const Lt=r.convert($.format,$.colorSpace),gt=r.convert($.type),Ut=w($.internalFormat,Lt,gt,$.colorSpace),zt=n.get(L),dt=n.get($);if(dt.__renderTarget=L,!zt.__hasExternalTextures){const vt=Math.max(1,L.width>>nt),Nt=Math.max(1,L.height>>nt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,nt,Ut,vt,Nt,L.depth,0,Lt,gt,null):e.texImage2D(it,nt,Ut,vt,Nt,0,Lt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,dt.__webglTexture,0,kt(L)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,dt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(N,L,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),L.depthBuffer){const K=L.depthTexture,it=K&&K.isDepthTexture?K.type:null,nt=M(L.stencilBuffer,it),Lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=kt(L);xt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,nt,L.width,L.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,nt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,nt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,N)}else{const K=L.textures;for(let it=0;it<K.length;it++){const nt=K[it],Lt=r.convert(nt.format,nt.colorSpace),gt=r.convert(nt.type),Ut=w(nt.internalFormat,Lt,gt,nt.colorSpace),zt=kt(L);$&&xt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ut,L.width,L.height):xt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Ut,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(N,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(L.depthTexture);K.__renderTarget=L,(!K.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),D(L.depthTexture,0);const it=K.__webglTexture,nt=kt(L);if(L.depthTexture.format===hr)xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(L.depthTexture.format===dr)xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ht(N){const L=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==N.depthTexture){const K=N.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),K){const it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=K}if(N.depthTexture&&!L.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const K=N.texture.mipmaps;K&&K.length>0?bt(L.__webglFramebuffer[0],N):bt(L.__webglFramebuffer,N)}else if($){L.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[K]),L.__webglDepthbuffer[K]===void 0)L.__webglDepthbuffer[K]=i.createRenderbuffer(),Dt(L.__webglDepthbuffer[K],N,!1);else{const it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=L.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}}else{const K=N.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Dt(L.__webglDepthbuffer,N,!1);else{const it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(N,L,$){const K=n.get(N);L!==void 0&&_t(K.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ht(N)}function O(N){const L=N.texture,$=n.get(N),K=n.get(L);N.addEventListener("dispose",R);const it=N.textures,nt=N.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=L.version,o.memory.textures++),nt){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let Ut=0;Ut<L.mipmaps.length;Ut++)$.__webglFramebuffer[gt][Ut]=i.createFramebuffer()}else $.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<L.mipmaps.length;gt++)$.__webglFramebuffer[gt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let gt=0,Ut=it.length;gt<Ut;gt++){const zt=n.get(it[gt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&xt(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const Ut=it[gt];$.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);const zt=r.convert(Ut.format,Ut.colorSpace),dt=r.convert(Ut.type),vt=w(Ut.internalFormat,zt,dt,Ut.colorSpace,N.isXRRenderTarget===!0),Nt=kt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,vt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ft(i.TEXTURE_CUBE_MAP,L);for(let gt=0;gt<6;gt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)_t($.__webglFramebuffer[gt][Ut],N,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ut);else _t($.__webglFramebuffer[gt],N,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(L)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,Ut=it.length;gt<Ut;gt++){const zt=it[gt],dt=n.get(zt);let vt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(vt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,dt.__webglTexture),ft(vt,zt),_t($.__webglFramebuffer,N,zt,i.COLOR_ATTACHMENT0+gt,vt,0),m(zt)&&p(vt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(gt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),ft(gt,L),L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)_t($.__webglFramebuffer[Ut],N,L,i.COLOR_ATTACHMENT0,gt,Ut);else _t($.__webglFramebuffer,N,L,i.COLOR_ATTACHMENT0,gt,0);m(L)&&p(gt),e.unbindTexture()}N.depthBuffer&&Ht(N)}function le(N){const L=N.textures;for(let $=0,K=L.length;$<K;$++){const it=L[$];if(m(it)){const nt=y(N),Lt=n.get(it).__webglTexture;e.bindTexture(nt,Lt),p(nt),e.unbindTexture()}}}const Jt=[],at=[];function ct(N){if(N.samples>0){if(xt(N)===!1){const L=N.textures,$=N.width,K=N.height;let it=i.COLOR_BUFFER_BIT;const nt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(N),gt=L.length>1;if(gt)for(let zt=0;zt<L.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Ut=N.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let zt=0;zt<L.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[zt]);const dt=n.get(L[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,$,K,0,0,$,K,it,i.NEAREST),l===!0&&(Jt.length=0,at.length=0,Jt.push(i.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Jt.push(nt),at.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let zt=0;zt<L.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[zt]);const dt=n.get(L[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const L=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function kt(N){return Math.min(s.maxSamples,N.samples)}function xt(N){const L=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Bt(N){const L=o.render.frame;h.get(N)!==L&&(h.set(N,L),N.update())}function Yt(N,L){const $=N.colorSpace,K=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Ds&&$!==Mi&&(de.getTransfer($)===me?(K!==Tn||it!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),L}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=O,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt}function G2(i,t){function e(n,s=Mi){let r;const o=de.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===u0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===f0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===h0)return i.BYTE;if(n===d0)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===p0)return i.ALPHA;if(n===m0)return i.RGB;if(n===Tn)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===g0)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===v0)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Yo||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Yo)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Zo||n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===dl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const H2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`;class W2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new F0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:H2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X2 extends Fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,v=null;const g=typeof XRWebGLBinding<"u",m=new W2,p={},y=e.getContextAttributes();let w=null,M=null;const C=[],T=[],R=new Pt;let b=null;const _=new $e;_.viewport=new Pe;const x=new $e;x.viewport=new Pe;const S=[_,x],P=new up;let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=C[W];return Q===void 0&&(Q=new oo,C[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=C[W];return Q===void 0&&(Q=new oo,C[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=C[W];return Q===void 0&&(Q=new oo,C[W]=Q),Q.getHandSpace()};function D(W){const Q=T.indexOf(W.inputSource);if(Q===-1)return;const _t=C[Q];_t!==void 0&&(_t.update(W.inputSource,W.frame,c||o),_t.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let W=0;W<C.length;W++){const Q=T[W];Q!==null&&(T[W]=null,C[W].disconnect(Q))}E=null,A=null,m.reset();for(const W in p)delete p[W];t.setRenderTarget(w),u=null,f=null,d=null,s=null,M=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Dt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?dr:hr,Dt=y.stencil?cr:Vi);const Ht={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new $n(f.textureWidth,f.textureHeight,{format:Tn,type:ai,depthTexture:new N0(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new $n(u.framebufferWidth,u.framebufferHeight,{format:Tn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(W){for(let Q=0;Q<W.removed.length;Q++){const _t=W.removed[Q],Dt=T.indexOf(_t);Dt>=0&&(T[Dt]=null,C[Dt].disconnect(_t))}for(let Q=0;Q<W.added.length;Q++){const _t=W.added[Q];let Dt=T.indexOf(_t);if(Dt===-1){for(let Ht=0;Ht<C.length;Ht++)if(Ht>=T.length){T.push(_t),Dt=Ht;break}else if(T[Ht]===null){T[Ht]=_t,Dt=Ht;break}if(Dt===-1)break}const bt=C[Dt];bt&&bt.connect(_t)}}const k=new B,Y=new B;function Z(W,Q,_t){k.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(_t.matrixWorld);const Dt=k.distanceTo(Y),bt=Q.projectionMatrix.elements,Ht=_t.projectionMatrix.elements,ve=bt[14]/(bt[10]-1),O=bt[14]/(bt[10]+1),le=(bt[9]+1)/bt[5],Jt=(bt[9]-1)/bt[5],at=(bt[8]-1)/bt[0],ct=(Ht[8]+1)/Ht[0],kt=ve*at,xt=ve*ct,Bt=Dt/(-at+ct),Yt=Bt*-at;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Yt),W.translateZ(Bt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),bt[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const qt=ve+Bt,N=O+Bt,L=kt-Yt,$=xt+(Dt-Yt),K=le*O/N*qt,it=Jt*O/N*qt;W.projectionMatrix.makePerspective(L,$,K,it,qt,N),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function lt(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,_t=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),P.near=x.near=_.near=Q,P.far=x.far=_.far=_t,(E!==P.near||A!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,A=P.far),P.layers.mask=W.layers.mask|6,_.layers.mask=P.layers.mask&3,x.layers.mask=P.layers.mask&5;const Dt=W.parent,bt=P.cameras;lt(P,Dt);for(let Ht=0;Ht<bt.length;Ht++)lt(bt[Ht],Dt);bt.length===2?Z(P,_,x):P.projectionMatrix.copy(_.projectionMatrix),ft(W,P,Dt)};function ft(W,Q,_t){_t===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(_t.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ur*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(W){return p[W]};let Mt=null;function Wt(W,Q){if(h=Q.getViewerPose(c||o),v=Q,h!==null){const _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Dt=!1;_t.length!==P.cameras.length&&(P.cameras.length=0,Dt=!0);for(let O=0;O<_t.length;O++){const le=_t[O];let Jt=null;if(u!==null)Jt=u.getViewport(le);else{const ct=d.getViewSubImage(f,le);Jt=ct.viewport,O===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let at=S[O];at===void 0&&(at=new $e,at.layers.enable(O),at.viewport=new Pe,S[O]=at),at.matrix.fromArray(le.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(le.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),O===0&&(P.matrix.copy(at.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Dt===!0&&P.cameras.push(at)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const O=d.getDepthInformation(_t[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let O=0;O<_t.length;O++){const le=_t[O].camera;if(le){let Jt=p[le];Jt||(Jt=new F0,p[le]=Jt);const at=d.getCameraImage(le);Jt.sourceTexture=at}}}}for(let _t=0;_t<C.length;_t++){const Dt=T[_t],bt=C[_t];Dt!==null&&bt!==void 0&&bt.update(Dt,Q,c||o)}Mt&&Mt(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),v=null}const j=new G0;j.setAnimationLoop(Wt),this.setAnimationLoop=function(W){Mt=W},this.dispose=function(){}}}const Ni=new oi,q2=new we;function $2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,R0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,Ni.copy(M),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(Ni)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y2(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const M=w.program;n.uniformBlockBinding(y,M)}function c(y,w){let M=s[y.id];M===void 0&&(v(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const C=w.program;n.updateUBOMapping(y,C);const T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){const w=d();y.__bindingPointIndex=w;const M=i.createBuffer(),C=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const w=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,R=M.length;T<R;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let _=0,x=b.length;_<x;_++){const S=b[_];if(u(S,T,_,C)===!0){const P=S.__offset,E=Array.isArray(S.value)?S.value:[S.value];let A=0;for(let D=0;D<E.length;D++){const F=E[D],G=g(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+A,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,C){const T=y.value,R=w+"_"+M;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:C[R]=T.clone(),!0;{const b=C[R];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return C[R]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function v(y){const w=y.uniforms;let M=0;const C=16;for(let R=0,b=w.length;R<b;R++){const _=Array.isArray(w[R])?w[R]:[w[R]];for(let x=0,S=_.length;x<S;x++){const P=_[x],E=Array.isArray(P.value)?P.value:[P.value];for(let A=0,D=E.length;A<D;A++){const F=E[A],G=g(F),k=M%C,Y=k%G.boundary,Z=k+Y;M+=Y,Z!==0&&C-Z<G.storage&&(M+=C-Z),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=G.storage}}}const T=M%C;return T>0&&(M+=C-T),y.__size=M,y.__cache={},this}function g(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){const w=y.target;w.removeEventListener("dispose",m);const M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class K2{constructor(t={}){const{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let C=!1;this._outputColorSpace=Ve;let T=0,R=0,b=null,_=-1,x=null;const S=new Pe,P=new Pe;let E=null;const A=new ie(0);let D=0,F=e.width,G=e.height,k=1,Y=null,Z=null;const lt=new Pe(0,0,F,G),ft=new Pe(0,0,F,G);let Mt=!1;const Wt=new I0;let j=!1,W=!1;const Q=new we,_t=new B,Dt=new Pe,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function ve(){return b===null?k:1}let O=n;function le(I,X){return e.getContext(I,X)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){const X="webgl2";if(O=le(X,I),O===null)throw le(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Jt,at,ct,kt,xt,Bt,Yt,qt,N,L,$,K,it,nt,Lt,gt,Ut,zt,dt,vt,Nt,At,St,Qt;function z(){Jt=new rg(O),Jt.init(),At=new G2(O,Jt),at=new J1(O,Jt,t,At),ct=new B2(O,Jt),at.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),kt=new lg(O),xt=new E2,Bt=new z2(O,Jt,ct,xt,at,At,kt),Yt=new tg(M),qt=new sg(M),N=new pp(O),St=new j1(O,N),L=new ag(O,N,kt,St),$=new hg(O,L,N,kt),dt=new cg(O,at,Bt),gt=new Q1(xt),K=new T2(M,Yt,qt,Jt,at,St,gt),it=new $2(M,xt),nt=new R2,Lt=new U2(Jt),zt=new K1(M,Yt,qt,ct,$,u,l),Ut=new k2(M,$,at),Qt=new Y2(O,kt,at,ct),vt=new Z1(O,Jt,kt),Nt=new og(O,Jt,kt),kt.programs=K.programs,M.capabilities=at,M.extensions=Jt,M.properties=xt,M.renderLists=nt,M.shadowMap=Ut,M.state=ct,M.info=kt}z();const mt=new X2(M,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=Jt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Jt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(F,G,!1))},this.getSize=function(I){return I.set(F,G)},this.setSize=function(I,X,tt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,G=X,e.width=Math.floor(I*k),e.height=Math.floor(X*k),tt===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(F*k,G*k).floor()},this.setDrawingBufferSize=function(I,X,tt){F=I,G=X,k=tt,e.width=Math.floor(I*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(S)},this.getViewport=function(I){return I.copy(lt)},this.setViewport=function(I,X,tt,et){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,X,tt,et),ct.viewport(S.copy(lt).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,X,tt,et){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,X,tt,et),ct.scissor(P.copy(ft).multiplyScalar(k).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){ct.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){Y=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,tt=!0){let et=0;if(I){let q=!1;if(b!==null){const pt=b.texture.format;q=pt===Bl||pt===Ol||pt===kl}if(q){const pt=b.texture.type,Et=pt===ai||pt===Vi||pt===lr||pt===cr||pt===Nl||pt===Fl,Ft=zt.getClearColor(),Rt=zt.getClearAlpha(),$t=Ft.r,jt=Ft.g,Vt=Ft.b;Et?(v[0]=$t,v[1]=jt,v[2]=Vt,v[3]=Rt,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=$t,g[1]=jt,g[2]=Vt,g[3]=Rt,O.clearBufferiv(O.COLOR,0,g))}else et|=O.COLOR_BUFFER_BIT}X&&(et|=O.DEPTH_BUFFER_BIT),tt&&(et|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),zt.dispose(),nt.dispose(),Lt.dispose(),xt.dispose(),Yt.dispose(),qt.dispose(),$.dispose(),St.dispose(),Qt.dispose(),K.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Gn),mt.removeEventListener("sessionend",oc),Ri.stop()};function yt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const I=kt.autoReset,X=Ut.enabled,tt=Ut.autoUpdate,et=Ut.needsUpdate,q=Ut.type;z(),kt.autoReset=I,Ut.enabled=X,Ut.autoUpdate=tt,Ut.needsUpdate=et,Ut.type=q}function ut(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ot(I){const X=I.target;X.removeEventListener("dispose",ot),Ot(X)}function Ot(I){te(I),xt.remove(I)}function te(I){const X=xt.get(I).programs;X!==void 0&&(X.forEach(function(tt){K.releaseProgram(tt)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,tt,et,q,pt){X===null&&(X=bt);const Et=q.isMesh&&q.matrixWorld.determinant()<0,Ft=fd(I,X,tt,et,q);ct.setMaterial(et,Et);let Rt=tt.index,$t=1;if(et.wireframe===!0){if(Rt=L.getWireframeAttribute(tt),Rt===void 0)return;$t=2}const jt=tt.drawRange,Vt=tt.attributes.position;let oe=jt.start*$t,pe=(jt.start+jt.count)*$t;pt!==null&&(oe=Math.max(oe,pt.start*$t),pe=Math.min(pe,(pt.start+pt.count)*$t)),Rt!==null?(oe=Math.max(oe,0),pe=Math.min(pe,Rt.count)):Vt!=null&&(oe=Math.max(oe,0),pe=Math.min(pe,Vt.count));const Ce=pe-oe;if(Ce<0||Ce===1/0)return;St.setup(q,et,Ft,tt,Rt);let be,_e=vt;if(Rt!==null&&(be=N.get(Rt),_e=Nt,_e.setIndex(be)),q.isMesh)et.wireframe===!0?(ct.setLineWidth(et.wireframeLinewidth*ve()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(q.isLine){let Xt=et.linewidth;Xt===void 0&&(Xt=1),ct.setLineWidth(Xt*ve()),q.isLineSegments?_e.setMode(O.LINES):q.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else q.isPoints?_e.setMode(O.POINTS):q.isSprite&&_e.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))_e.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Xt=q._multiDrawStarts,Te=q._multiDrawCounts,ce=q._multiDrawCount,cn=Rt?N.get(Rt).bytesPerElement:1,ji=xt.get(et).currentProgram.getUniforms();for(let hn=0;hn<ce;hn++)ji.setValue(O,"_gl_DrawID",hn),_e.render(Xt[hn]/cn,Te[hn])}else if(q.isInstancedMesh)_e.renderInstances(oe,Ce,q.count);else if(tt.isInstancedBufferGeometry){const Xt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Te=Math.min(tt.instanceCount,Xt);_e.renderInstances(oe,Ce,Te)}else _e.render(oe,Ce)};function Me(I,X,tt){I.transparent===!0&&I.side===pn&&I.forceSinglePass===!1?(I.side=rn,I.needsUpdate=!0,Sr(I,X,tt),I.side=Ai,I.needsUpdate=!0,Sr(I,X,tt),I.side=pn):Sr(I,X,tt)}this.compile=function(I,X,tt=null){tt===null&&(tt=I),p=Lt.get(tt),p.init(X),w.push(p),tt.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==tt&&I.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const et=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const pt=q.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Ft=pt[Et];Me(Ft,tt,q),et.add(Ft)}else Me(pt,tt,q),et.add(pt)}),p=w.pop(),et},this.compileAsync=function(I,X,tt=null){const et=this.compile(I,X,tt);return new Promise(q=>{function pt(){if(et.forEach(function(Et){xt.get(Et).currentProgram.isReady()&&et.delete(Et)}),et.size===0){q(I);return}setTimeout(pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ue=null;function Yn(I){ue&&ue(I)}function Gn(){Ri.stop()}function oc(){Ri.start()}const Ri=new G0;Ri.setAnimationLoop(Yn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(I){ue=I,mt.setAnimationLoop(I),I===null?Ri.stop():Ri.start()},mt.addEventListener("sessionstart",Gn),mt.addEventListener("sessionend",oc),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(X),X=mt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,X,b),p=Lt.get(I,w.length),p.init(X),w.push(p),Q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Wt.setFromProjectionMatrix(Q,Xn,X.reversedDepth),W=this.localClippingEnabled,j=gt.init(this.clippingPlanes,W),m=nt.get(I,y.length),m.init(),y.push(m),mt.enabled===!0&&mt.isPresenting===!0){const pt=M.xr.getDepthSensingMesh();pt!==null&&Na(pt,X,-1/0,M.sortObjects)}Na(I,X,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Y,Z),Ht=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ht&&zt.addToRenderList(m,I),this.info.render.frame++,j===!0&&gt.beginShadows();const tt=p.state.shadowsArray;Ut.render(tt,I,X),j===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){const pt=X.cameras;if(q.length>0)for(let Et=0,Ft=pt.length;Et<Ft;Et++){const Rt=pt[Et];cc(et,q,I,Rt)}Ht&&zt.render(I);for(let Et=0,Ft=pt.length;Et<Ft;Et++){const Rt=pt[Et];lc(m,I,Rt,Rt.viewport)}}else q.length>0&&cc(et,q,I,X),Ht&&zt.render(I),lc(m,I,X);b!==null&&R===0&&(Bt.updateMultisampleRenderTarget(b),Bt.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(M,I,X),St.resetDefaultState(),_=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],j===!0&&gt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Na(I,X,tt,et){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)tt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Wt.intersectsSprite(I)){et&&Dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Q);const Et=$.update(I),Ft=I.material;Ft.visible&&m.push(I,Et,Ft,tt,Dt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Wt.intersectsObject(I))){const Et=$.update(I),Ft=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Dt.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Dt.copy(Et.boundingSphere.center)),Dt.applyMatrix4(I.matrixWorld).applyMatrix4(Q)),Array.isArray(Ft)){const Rt=Et.groups;for(let $t=0,jt=Rt.length;$t<jt;$t++){const Vt=Rt[$t],oe=Ft[Vt.materialIndex];oe&&oe.visible&&m.push(I,Et,oe,tt,Dt.z,Vt)}}else Ft.visible&&m.push(I,Et,Ft,tt,Dt.z,null)}}const pt=I.children;for(let Et=0,Ft=pt.length;Et<Ft;Et++)Na(pt[Et],X,tt,et)}function lc(I,X,tt,et){const q=I.opaque,pt=I.transmissive,Et=I.transparent;p.setupLightsView(tt),j===!0&&gt.setGlobalState(M.clippingPlanes,tt),et&&ct.viewport(S.copy(et)),q.length>0&&br(q,X,tt),pt.length>0&&br(pt,X,tt),Et.length>0&&br(Et,X,tt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function cc(I,X,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new $n(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?_r:ai,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const pt=p.state.transmissionRenderTarget[et.id],Et=et.viewport||S;pt.setSize(Et.z*M.transmissionResolutionScale,Et.w*M.transmissionResolutionScale);const Ft=M.getRenderTarget(),Rt=M.getActiveCubeFace(),$t=M.getActiveMipmapLevel();M.setRenderTarget(pt),M.getClearColor(A),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),Ht&&zt.render(tt);const jt=M.toneMapping;M.toneMapping=Ti;const Vt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),j===!0&&gt.setGlobalState(M.clippingPlanes,et),br(I,tt,et),Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let pe=0,Ce=X.length;pe<Ce;pe++){const be=X[pe],_e=be.object,Xt=be.geometry,Te=be.material,ce=be.group;if(Te.side===pn&&_e.layers.test(et.layers)){const cn=Te.side;Te.side=rn,Te.needsUpdate=!0,hc(_e,tt,et,Xt,Te,ce),Te.side=cn,Te.needsUpdate=!0,oe=!0}}oe===!0&&(Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt))}M.setRenderTarget(Ft,Rt,$t),M.setClearColor(A,D),Vt!==void 0&&(et.viewport=Vt),M.toneMapping=jt}function br(I,X,tt){const et=X.isScene===!0?X.overrideMaterial:null;for(let q=0,pt=I.length;q<pt;q++){const Et=I[q],Ft=Et.object,Rt=Et.geometry,$t=Et.group;let jt=Et.material;jt.allowOverride===!0&&et!==null&&(jt=et),Ft.layers.test(tt.layers)&&hc(Ft,X,tt,Rt,jt,$t)}}function hc(I,X,tt,et,q,pt){I.onBeforeRender(M,X,tt,et,q,pt),I.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(M,X,tt,et,I,pt),q.transparent===!0&&q.side===pn&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,M.renderBufferDirect(tt,X,et,q,I,pt),q.side=Ai,q.needsUpdate=!0,M.renderBufferDirect(tt,X,et,q,I,pt),q.side=pn):M.renderBufferDirect(tt,X,et,q,I,pt),I.onAfterRender(M,X,tt,et,q,pt)}function Sr(I,X,tt){X.isScene!==!0&&(X=bt);const et=xt.get(I),q=p.state.lights,pt=p.state.shadowsArray,Et=q.state.version,Ft=K.getParameters(I,q.state,pt,X,tt),Rt=K.getProgramCacheKey(Ft);let $t=et.programs;et.environment=I.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(I.isMeshStandardMaterial?qt:Yt).get(I.envMap||et.environment),et.envMapRotation=et.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",ot),$t=new Map,et.programs=$t);let jt=$t.get(Rt);if(jt!==void 0){if(et.currentProgram===jt&&et.lightsStateVersion===Et)return uc(I,Ft),jt}else Ft.uniforms=K.getUniforms(I),I.onBeforeCompile(Ft,M),jt=K.acquireProgram(Ft,Rt),$t.set(Rt,jt),et.uniforms=Ft.uniforms;const Vt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Vt.clippingPlanes=gt.uniform),uc(I,Ft),et.needsLights=md(I),et.lightsStateVersion=Et,et.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.lightProbe.value=q.state.probe,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.directionalShadowMap.value=q.state.directionalShadowMap,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotShadowMap.value=q.state.spotShadowMap,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMap.value=q.state.pointShadowMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=jt,et.uniformsList=null,jt}function dc(I){if(I.uniformsList===null){const X=I.currentProgram.getUniforms();I.uniformsList=ra.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function uc(I,X){const tt=xt.get(I);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function fd(I,X,tt,et,q){X.isScene!==!0&&(X=bt),Bt.resetTextureUnits();const pt=X.fog,Et=et.isMeshStandardMaterial?X.environment:null,Ft=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ds,Rt=(et.isMeshStandardMaterial?qt:Yt).get(et.envMap||Et),$t=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,jt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Vt=!!tt.morphAttributes.position,oe=!!tt.morphAttributes.normal,pe=!!tt.morphAttributes.color;let Ce=Ti;et.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ce=M.toneMapping);const be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,_e=be!==void 0?be.length:0,Xt=xt.get(et),Te=p.state.lights;if(j===!0&&(W===!0||I!==x)){const Ke=I===x&&et.id===_;gt.setState(et,I,Ke)}let ce=!1;et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Te.state.version||Xt.outputColorSpace!==Ft||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==Rt||et.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==$t||Xt.vertexTangents!==jt||Xt.morphTargets!==Vt||Xt.morphNormals!==oe||Xt.morphColors!==pe||Xt.toneMapping!==Ce||Xt.morphTargetsCount!==_e)&&(ce=!0):(ce=!0,Xt.__version=et.version);let cn=Xt.currentProgram;ce===!0&&(cn=Sr(et,X,q));let ji=!1,hn=!1,Os=!1;const Ee=cn.getUniforms(),_n=Xt.uniforms;if(ct.useProgram(cn.program)&&(ji=!0,hn=!0,Os=!0),et.id!==_&&(_=et.id,hn=!0),ji||x!==I){ct.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ee.setValue(O,"projectionMatrix",I.projectionMatrix),Ee.setValue(O,"viewMatrix",I.matrixWorldInverse);const nn=Ee.map.cameraPosition;nn!==void 0&&nn.setValue(O,_t.setFromMatrixPosition(I.matrixWorld)),at.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,hn=!0,Os=!0)}if(q.isSkinnedMesh){Ee.setOptional(O,q,"bindMatrix"),Ee.setOptional(O,q,"bindMatrixInverse");const Ke=q.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ee.setValue(O,"boneTexture",Ke.boneTexture,Bt))}q.isBatchedMesh&&(Ee.setOptional(O,q,"batchingTexture"),Ee.setValue(O,"batchingTexture",q._matricesTexture,Bt),Ee.setOptional(O,q,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",q._indirectTexture,Bt),Ee.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",q._colorsTexture,Bt));const xn=tt.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&dt.update(q,tt,cn),(hn||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,Ee.setValue(O,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(_n.envMap.value=Rt,_n.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(_n.envMapIntensity.value=X.environmentIntensity),hn&&(Ee.setValue(O,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&pd(_n,Os),pt&&et.fog===!0&&it.refreshFogUniforms(_n,pt),it.refreshMaterialUniforms(_n,et,k,G,p.state.transmissionRenderTarget[I.id]),ra.upload(O,dc(Xt),_n,Bt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ra.upload(O,dc(Xt),_n,Bt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ee.setValue(O,"center",q.center),Ee.setValue(O,"modelViewMatrix",q.modelViewMatrix),Ee.setValue(O,"normalMatrix",q.normalMatrix),Ee.setValue(O,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Ke=et.uniformsGroups;for(let nn=0,Fa=Ke.length;nn<Fa;nn++){const Ci=Ke[nn];Qt.update(Ci,cn),Qt.bind(Ci,cn)}}return cn}function pd(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function md(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,X,tt){const et=xt.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),xt.get(I.texture).__webglTexture=X,xt.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){const tt=xt.get(I);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0};const gd=O.createFramebuffer();this.setRenderTarget=function(I,X=0,tt=0){b=I,T=X,R=tt;let et=!0,q=null,pt=!1,Et=!1;if(I){const Rt=xt.get(I);if(Rt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(O.FRAMEBUFFER,null),et=!1;else if(Rt.__webglFramebuffer===void 0)Bt.setupRenderTarget(I);else if(Rt.__hasExternalTextures)Bt.rebindTextures(I,xt.get(I.texture).__webglTexture,xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Vt=I.depthTexture;if(Rt.__boundDepthTexture!==Vt){if(Vt!==null&&xt.has(Vt)&&(I.width!==Vt.image.width||I.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(I)}}const $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);const jt=xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[X])?q=jt[X][tt]:q=jt[X],pt=!0):I.samples>0&&Bt.useMultisampledRTT(I)===!1?q=xt.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?q=jt[tt]:q=jt,S.copy(I.viewport),P.copy(I.scissor),E=I.scissorTest}else S.copy(lt).multiplyScalar(k).floor(),P.copy(ft).multiplyScalar(k).floor(),E=Mt;if(tt!==0&&(q=gd),ct.bindFramebuffer(O.FRAMEBUFFER,q)&&et&&ct.drawBuffers(I,q),ct.viewport(S),ct.scissor(P),ct.setScissorTest(E),pt){const Rt=xt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Rt.__webglTexture,tt)}else if(Et){const Rt=X;for(let $t=0;$t<I.textures.length;$t++){const jt=xt.get(I.textures[$t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+$t,jt.__webglTexture,tt,Rt)}}else if(I!==null&&tt!==0){const Rt=xt.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,tt)}_=-1},this.readRenderTargetPixels=function(I,X,tt,et,q,pt,Et,Ft=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){ct.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const $t=I.textures[Ft],jt=$t.format,Vt=$t.type;if(!at.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-et&&tt>=0&&tt<=I.height-q&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(X,tt,et,q,At.convert(jt),At.convert(Vt),pt))}finally{const $t=b!==null?xt.get(b).__webglFramebuffer:null;ct.bindFramebuffer(O.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,X,tt,et,q,pt,Et,Ft=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt)if(X>=0&&X<=I.width-et&&tt>=0&&tt<=I.height-q){ct.bindFramebuffer(O.FRAMEBUFFER,Rt);const $t=I.textures[Ft],jt=$t.format,Vt=$t.type;if(!at.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(X,tt,et,q,At.convert(jt),At.convert(Vt),0);const pe=b!==null?xt.get(b).__webglFramebuffer:null;ct.bindFramebuffer(O.FRAMEBUFFER,pe);const Ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mf(O,Ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.deleteBuffer(oe),O.deleteSync(Ce),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,tt=0){const et=Math.pow(2,-tt),q=Math.floor(I.image.width*et),pt=Math.floor(I.image.height*et),Et=X!==null?X.x:0,Ft=X!==null?X.y:0;Bt.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,tt,0,0,Et,Ft,q,pt),ct.unbindTexture()};const vd=O.createFramebuffer(),_d=O.createFramebuffer();this.copyTextureToTexture=function(I,X,tt=null,et=null,q=0,pt=null){pt===null&&(q!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=q,q=0):pt=0);let Et,Ft,Rt,$t,jt,Vt,oe,pe,Ce;const be=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(tt!==null)Et=tt.max.x-tt.min.x,Ft=tt.max.y-tt.min.y,Rt=tt.isBox3?tt.max.z-tt.min.z:1,$t=tt.min.x,jt=tt.min.y,Vt=tt.isBox3?tt.min.z:0;else{const xn=Math.pow(2,-q);Et=Math.floor(be.width*xn),Ft=Math.floor(be.height*xn),I.isDataArrayTexture?Rt=be.depth:I.isData3DTexture?Rt=Math.floor(be.depth*xn):Rt=1,$t=0,jt=0,Vt=0}et!==null?(oe=et.x,pe=et.y,Ce=et.z):(oe=0,pe=0,Ce=0);const _e=At.convert(X.format),Xt=At.convert(X.type);let Te;X.isData3DTexture?(Bt.setTexture3D(X,0),Te=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Bt.setTexture2DArray(X,0),Te=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(X,0),Te=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const ce=O.getParameter(O.UNPACK_ROW_LENGTH),cn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ji=O.getParameter(O.UNPACK_SKIP_PIXELS),hn=O.getParameter(O.UNPACK_SKIP_ROWS),Os=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,be.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$t),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Vt);const Ee=I.isDataArrayTexture||I.isData3DTexture,_n=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){const xn=xt.get(I),Ke=xt.get(X),nn=xt.get(xn.__renderTarget),Fa=xt.get(Ke.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,nn.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let Ci=0;Ci<Rt;Ci++)Ee&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,q,Vt+Ci),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(X).__webglTexture,pt,Ce+Ci)),O.blitFramebuffer($t,jt,Et,Ft,oe,pe,Et,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||xt.has(I)){const xn=xt.get(I),Ke=xt.get(X);ct.bindFramebuffer(O.READ_FRAMEBUFFER,vd),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,_d);for(let nn=0;nn<Rt;nn++)Ee?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xn.__webglTexture,q,Vt+nn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xn.__webglTexture,q),_n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.__webglTexture,pt,Ce+nn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ke.__webglTexture,pt),q!==0?O.blitFramebuffer($t,jt,Et,Ft,oe,pe,Et,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):_n?O.copyTexSubImage3D(Te,pt,oe,pe,Ce+nn,$t,jt,Et,Ft):O.copyTexSubImage2D(Te,pt,oe,pe,$t,jt,Et,Ft);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _n?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Te,pt,oe,pe,Ce,Et,Ft,Rt,_e,Xt,be.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,pt,oe,pe,Ce,Et,Ft,Rt,_e,be.data):O.texSubImage3D(Te,pt,oe,pe,Ce,Et,Ft,Rt,_e,Xt,be):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,oe,pe,Et,Ft,_e,Xt,be.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,oe,pe,be.width,be.height,_e,be.data):O.texSubImage2D(O.TEXTURE_2D,pt,oe,pe,Et,Ft,_e,Xt,be);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,cn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ji),O.pixelStorei(O.UNPACK_SKIP_ROWS,hn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Os),pt===0&&X.generateMipmaps&&O.generateMipmap(Te),ct.unbindTexture()},this.initRenderTarget=function(I){xt.get(I).__webglFramebuffer===void 0&&Bt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Bt.setTextureCube(I,0):I.isData3DTexture?Bt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Bt.setTexture2DArray(I,0):Bt.setTexture2D(I,0),ct.unbindTexture()},this.resetState=function(){T=0,R=0,b=null,ct.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const jl=new Ma().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});jl.wrapS=ri;const q0=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`;function j2(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let v=0;v<u.count;++v)d.push(u.getX(v)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=bh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let g=0;g<o[h].length;++g)u.push(o[h][g][f]);const v=bh(u);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function bh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new an(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let v=0;v<e;v++){const g=h.getComponent(f,v);a.setComponent(f+d,v,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const $s=new B;function yn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$s.copy(t),$s[n]=0,$s.normalize();const c=.5*o/(o+a),h=1-$s.angleTo(i)/l;return Math.sign($s[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Zl extends Xi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,v=d.length/6,g=new B,m=.5/o;for(let p=0,y=0;p<d.length;p+=3,y+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/v)){case 0:g.set(1,0,0),u[y+0]=yn(g,c,"z","y",r,n),u[y+1]=1-yn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[y+0]=1-yn(g,c,"z","y",r,n),u[y+1]=1-yn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[y+0]=1-yn(g,c,"x","z",r,t),u[y+1]=yn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[y+0]=1-yn(g,c,"x","z",r,t),u[y+1]=1-yn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[y+0]=1-yn(g,c,"x","y",r,t),u[y+1]=1-yn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[y+0]=yn(g,c,"x","y",r,t),u[y+1]=1-yn(g,c,"y","x",r,e);break}}static fromJSON(t){return new Zl(t.width,t.height,t.depth,t.segments,t.radius)}}function ge(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Xf(n);return s.colorSpace=Ve,s.anisotropy=4,s}function Ct(i,t){return new Ra({color:i,map:t||null,side:pn})}function Gt(i,t,e,n=0,s=0,r=0){const o=new Ye(t,e);return i.add(o),o.position.set(n,s,r),o}function V(i,t,e,n,s,r,o,a,l=0){return Gt(i,l?new Zl(r,o,a,2,l):new Xi(r,o,a),t,e,n,s)}function Ae(i,t,e,n,s,r,o){return Gt(i,new qi(r,o),t,e,n,s)}function An(i){const t=new Map;for(const e of[...i.children]){if(!(e instanceof Ye))continue;const n=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new re(new Float32Array(2*s.attributes.position.count),2)),n.push(s),t.set(e.material,n),i.remove(e)}t.forEach((e,n)=>{const s=j2(e);Gt(i,s,n);for(const r of e)r.dispose()})}const Z2=ge(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);for(const[e,n]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});function ze(i,t,e,n,s,r,o,a=1){const l=new _a(new Vl({map:Z2,color:t,opacity:a,transparent:!0,depthWrite:!1,blending:pa}));return l.position.set(e,n,s),l.scale.set(r,o,1),i.add(l),l}function Jl(){const i=new Uint8Array(1048576);let t=877;for(let n=0;n<i.length;n++)t=Math.imul(t,1664525)+1013904223|0,i[n]=t>>>24;const e=new Gf(i,512,512,Tn);return e.wrapS=e.wrapT=ri,e.magFilter=Un,e.minFilter=Si,e.generateMipmaps=!0,e.needsUpdate=!0,e}const J=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>M0.smoothstep(e,i,t);function $0(i,t,e){return[J(i[0],t[0],e),J(i[1],t[1],e),J(i[2],t[2],e)]}function wt(i,t=0,e=0,n=0){return[i[0]+t,i[1]+e,i[2]+n]}function Se(i){const t=i.slice(1).map(([n,s],r)=>(s-i[r][1])/(n-i[r][0])),e=i.map((n,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],o=t[s];return r*o<=0?0:2*r*o/(r+o)});return n=>{const s=i.findIndex(h=>h[0]>=n);if(s<1)return i[s===0?0:i.length-1][1];const[r,o]=i[s-1],[a,l]=i[s],c=(n-r)/(a-r);return J(o,l,c*c*(3-2*c))+(a-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function st(i,t,e,n,s){const r=[],o=[],a=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){const d=h/e,f=c/n;if(r.push(...s(d,f)),o.push(d,f),h<e&&c<n){const u=c*(e+1)+h,v=u+e+1;a.push(u,u+1,v,v,u+1,v+1)}}const l=new Re;return l.setAttribute("position",new re(r,3)),l.setAttribute("uv",new re(o,2)),l.setIndex(a),l.computeVertexNormals(),Gt(i,l,t)}function ht(i,t,e,n,s){const r=new O0(Array.from({length:e+1},(o,a)=>new B(...s(a/e))));Gt(i,new $l(r,e,n,4,!1),t)}function gs(i,t,e){const n=e==="glass"||e==="windshield";return new tn({side:pn,uniforms:{garage:{value:jl},studio:{value:!1},base:{value:new ie(i)},city:{value:t}},defines:{IS_GLASS:Number(n),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      ${q0}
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
      }`})}const Ms=(i,t=1)=>Math.min(t,Math.max(-t,i)),vs=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Y0=(i,t)=>Ms(i-t*.52,.49);class J2{constructor(){U(this,"time",0);U(this,"previousShift",!1);U(this,"reachTime",1);U(this,"lastPreview",!1);U(this,"moving",!1);U(this,"finishTime",0);U(this,"wheel",0);U(this,"torsoRoll",0);U(this,"torsoPitch",0);U(this,"gaze",0);U(this,"nod",0);U(this,"tilt",0);U(this,"lift",0);U(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const n=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=n;const s=this.time,r=!this.moving&&!e.reduced,o=r?Math.sin(2.18*s):0,a=s%8.6,l=(M,C)=>Math.exp(-(((a-M)/C)**2)),c=r?.47*l(1.72,.52)-.34*l(5.72,.6):0,h=e.preview&&r?-.64*l(3.35,.47)+.49*l(4.3,.44):0,d=Ms(e.lateral/9.81),f=Ms(e.accel/9.81),u=this.moving?Math.max(Ms(e.brake),-f):0;this.finishTime=e.won?this.finishTime+n:0;const v=this.finishTime,g=!e.reduced&&v>0&&v<.7?Math.sin(Math.PI*v/.7)**2:0,m=e.hit&&!e.reduced?1:0,p=e.shifting&&this.moving;p&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=p,this.reachTime+=n;const y=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=y*y;const w=Y0(e.steering,e.drift);this.wheel=vs(this.wheel,h-Ms(w*10.6,1.08),24,n),this.torsoRoll=vs(this.torsoRoll,.102*d-.045*this.reach,8,n),this.torsoPitch=vs(this.torsoPitch,.065*Math.max(0,f)-.125*u-.053*this.reach+.009*o-.08*m,9,n),this.lift=.004*o,this.gaze=vs(this.gaze,c+h*.23-Ms(e.steering*1.4+d*.245-e.drift*.93,.55),10,n),this.nod=vs(this.nod,.069*f-.095*u-(p?.1:0)-.08*this.reach+.017*o-.175*g-.128*m,14,n),this.tilt=vs(this.tilt,-.162*d+c*.12+.042*e.drift,11,n)}}const Ql={shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.394,.561,1.12,1.333],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},aa=i=>i.year<1935||Ql[i.id]?.kind==="open";function Q2(i,t){const e=(n,s,r,o,a,l,c,h)=>({origin:new B(n,s,r),column:new B(o-n,a-s,l-r),radius:c,rake:h});if(i.year<1935){const n=i.id==="t35"?.151:.264;return e(n,1.066,.615,n,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):i.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):i.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function tv(i,t){const e=new xe;Gt(e,new En(1,28,18),new Js({color:16252159})).scale.set(.133,.149,.155);const s=(r,o,a,l,c=Math.PI)=>{st(e,l,36,4,(h,d)=>{const f=(2*h-1)*c,u=r+o*d;return[(.134+a)*Math.sin(f)*Math.cos(u),(.15+a)*Math.sin(u),-(.156+a)*Math.cos(f)*Math.cos(u)]})};s(-.69,.09,.001,i.trim),s(-.59,.05,.001,i.paint),s(.082,.128,.001,i.paint),s(.22,.044,.001,t);for(const[r,o,a]of[[-.23,.3,i.paint],[.105,.059,t]])st(e,a,4,30,(l,c)=>{const h=r+o*l,d=.32+c*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,i.black,1.43),s(-.371,.596,.006,i.smoke,1.36),s(.13,.045,.008,i.metal,1.23);for(const r of[-1,1])Gt(e,new Be(.022,.022,.012,12),i.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Gt(e,new Be(.009,.009,.013,10),i.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return V(e,i.trim,0,-.082,-.127,.074,.019,.027,.007),An(e),e.name="helmet",e}const ev=new B(0,1,0);function Sh(i,t,e,n,s,r){const o=Gt(i,new xa(.057,.146,4,12),s),a=Gt(i,new xa(.048,.16,4,12),s);for(const g of[o,a]){const m=g.geometry.getAttribute("position"),p=new Float32Array(3*m.count),y=new ie(3426402),w=new ie(13031140);for(let M=0;M<m.count;M++){const C=m.getY(M);((g===o?C<-.085&&C>-.118:C>.072&&C<.103)?w:y).toArray(p,M*3)}g.geometry.setAttribute("color",new an(p,3))}const l=new xe;l.name=t>0?"right-glove":"left-glove",i.add(l),V(l,n,0,0,0,.081,.09,.088,.027),V(l,e.trim,t*.008,.003,.038,.052,.054,.014,.006),V(l,e.paint,t*.037,.002,0,.015,.054,.056,.006),V(l,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),An(l);const c=new B,h=new B,d=new B,f=new B,u=new B;function v(g,m,p){u.subVectors(p,m),g.position.lerpVectors(m,p,.5),g.scale.y=(u.length()+.052)/.256,g.quaternion.setFromUnitVectors(ev,u.normalize())}return(g,m,p,y)=>{c.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const w=l.position;w.set(t*p*.977,p*.213,0).applyMatrix4(m.matrix),l.quaternion.copy(m.quaternion),t<0&&y>0&&(w.lerp(r,y),w.z+=.052*Math.sin(Math.PI*y),l.rotateX(.56*y)),d.subVectors(w,c);const M=d.length();d.normalize(),f.set(.41*t,-1,.43),f.addScaledVector(d,-d.dot(f)).normalize(),h.lerpVectors(c,w,.5).addScaledVector(f,Math.sqrt(Math.max(.001,.259**2-M**2*.25))),v(o,c,h),v(a,h,w)}}function nv(i,t,e,n){const s=new xe,r=new xe,o=new xe,a=new xe;s.name="driver",r.name="torso",a.name="steering-wheel";const{origin:l,column:c,radius:h,rake:d}=Q2(e,n);s.position.copy(l),i.add(s),s.add(r,a);const f=new Js({color:15922943}),u=new Js({vertexColors:!0}),v=new Js({color:3426402}),g=new Js({color:3356489}),m=e.year<1935,p=new B(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),y=new xe;if(s.add(y),m){V(y,v,0,-.31,.005,.319,.274,.192,.065);for(const _ of[-1,1])V(y,v,_*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,V(y,v,_*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const w=m?.31:.17,M=Gt(y,new Be(.025,.031,w,12),g);M.position.copy(c),M.rotation.x=Math.PI/2+d,M.translateY(-w*.5),Gt(y,new Be(.009,.016,.21,8),t.metal,p.x,p.y-.103,p.z),Gt(y,new En(.032,10,8),g,p.x,p.y,p.z),An(y),V(r,v,0,.131,-.014,.354,.283,.171,.064),V(r,v,0,.224,-.034,.405,.127,.162,.052),Gt(r,new Be(.077,.089,.085,14),t.black,0,.291,-.056);for(const _ of[-1,1])V(r,t.paint,_*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-_*.22,V(r,f,_*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;An(r),r.add(o),o.position.set(0,.297,-.052);const C=tv(t,f);o.add(C),C.position.set(0,.111,-.043),a.position.copy(c),Gt(a,new qn(h,.016,7,36),g),Gt(a,new Be(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const _ of[0,Math.PI,-Math.PI/2])V(a,m?t.metal:v,h*.5*Math.cos(_),h*.5*Math.sin(_),0,h,.022,.017).rotation.z=_;V(a,f,0,h,0,.018,.032,.032,.005),An(a);const T=Sh(s,-1,t,f,u,p),R=Sh(s,1,t,f,u,p),b=new J2;return{root:s,pose:b,update(_,x){b.step(_,x),r.position.set(0,-.245+b.lift,.04),r.rotation.set(b.torsoPitch,b.gaze*.145,b.torsoRoll,"YXZ"),o.rotation.set(b.nod,b.gaze,b.tilt,"YXZ"),a.rotation.set(d,0,b.wheel),r.updateMatrix(),a.updateMatrix(),T(r,a,h,b.reach),R(r,a,h,0)}}}const oa=-1,Ml=-2,yl=-3,bn=[...Xh].sort((i,t)=>i.year-t.year).concat(As,vr,ya),la=i=>As.some(t=>t.id===i.id)?oa:vr.some(t=>t.id===i.id)?Ml:ya.some(t=>t.id===i.id)?yl:Math.floor(i.year/10)*10,_s=[...new Set(bn.map(la))];class iv{constructor(t,e,n,s){U(this,"view");U(this,"finish");U(this,"click");U(this,"trial");U(this,"page",document.createElement("section"));U(this,"road",!1);U(this,"swap");U(this,"previewCar",bn[0]);U(this,"index",0);U(this,"confirmBuy",!1);U(this,"activeEra",0);U(this,"lastSeen",new Map);U(this,"angle",.954);U(this,"elevation",2.225);U(this,"lastY",0);U(this,"spinning",!1);U(this,"lastDraw",0);U(this,"cockpit",!1);U(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));U(this,"pointer",-1);U(this,"last",0);U(this,"dirty",!0);U(this,"canvas");U(this,"opened",!1);this.view=t,this.finish=e,this.click=n,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div>`,H("#game").append(this.page),H("#exitCars").onclick=()=>this.close(!1),H("#chooseCar").onclick=()=>this.close(!0),H("#tryCar").onclick=()=>{!Kt||!_i(bn[this.index].id)||(this.close(!0),this.trial())},H("#turnL").onclick=()=>this.rotate(-Math.PI/4),H("#turnR").onclick=()=>this.rotate(Math.PI/4),H("#autoSpin").onclick=()=>this.spin(!this.spinning),H("#resetView").onclick=()=>this.resetView(),H("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),H("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},H("#turn").querySelectorAll("[data-angle]").forEach(r=>r.onclick=()=>{this.resetView(),this.angle=Number(r.dataset.angle)*Math.PI/180});for(const r of _s){const o=document.createElement("button");o.textContent=r===oa?"SHOW":r===Ml?"CLASSIC":r===yl?"FUTURE":r+"s",o.setAttribute("aria-label",r===oa?"モーターショーのコンセプトカー":r===Ml?"クラシックカー":r===yl?"未来のGTコンセプト":r+"年代"),o.onclick=()=>{this.showEra(r),o.blur()},H("#eras").append(o)}this.canvas=H("#spinZone"),this.canvas.onpointerdown=r=>{this.pointer===-1&&(this.spin(!1),this.lastY=r.clientY,this.pointer=r.pointerId,this.last=r.clientX,this.canvas.setPointerCapture(r.pointerId))},this.canvas.onpointermove=r=>{r.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(r.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=r.clientY,this.rotate((r.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=r.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",r=>{if(this.opened&&["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(r.code)){if(r.stopImmediatePropagation(),r.preventDefault(),r.repeat)return;if(r.code==="KeyQ"&&this.rotate(-Math.PI/4),r.code==="KeyE"&&this.rotate(Math.PI/4),r.code==="KeyT"&&this.spin(!this.spinning),r.code==="Home"&&this.resetView(),r.code==="Escape"&&this.close(!1),(r.code==="Enter"||r.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),r.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),r.code==="ArrowUp"||r.code==="ArrowDown"){const o=_s.indexOf(this.activeEra)+(r.code==="ArrowDown"?1:-1);this.showEra(_s[(o+_s.length)%_s.length])}(r.code==="ArrowLeft"||r.code==="ArrowRight")&&this.set((this.index+bn.length+(r.code==="ArrowLeft"?-1:1))%bn.length)}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),H("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=H("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),H("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,n=!1,s){if(this.swap=s,this.road=n,this.opened=!0,this.page.hidden=!1,H("#hud").hidden=!0,H("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",Kt),e)return this.set(Math.max(0,bn.findIndex(r=>r.id===e)));if(t)return this.showEra(oa);this.set(Math.max(0,bn.findIndex(r=>rt.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??bn.findIndex(e=>la(e)===t))}tabs(t){this.activeEra=t,Array.from(H("#eras").children).forEach((n,s)=>n.setAttribute("aria-pressed",String(t===_s[s])));const e=H("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),bn.forEach((n,s)=>{if(la(n)!==t)return;const r=document.createElement("button");r.dataset.id=n.id,Kt&&r.classList.toggle("eligible",!this.road&&Cs(n.id)),r.style.setProperty("--body-color",n.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(n.id)}"><div><small>${Kt?_i(n.id)?"所有済み":"¥"+Bi(n.id).toLocaleString():n.year+" / "+n.drive}</small><strong>${n.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=bn[t],n=Nn(ua(e.id),e),s=Ta(e.id);this.cockpit&&!aa(n)&&this.resetView(),H("#seatView").hidden=!aa(n),this.previewCar=n;const r=la(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),H("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+bn.length;const o=Bi(e.id),a=H("#chooseCar"),l=_i(e.id);H("#tryCar").hidden=!Kt||!l,a.disabled=!l&&rt.cash<o,a.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":a.disabled?"あと ¥"+(o-rt.cash).toLocaleString()+" 必要":"購入して乗る　¥"+o.toLocaleString(),Kt?(H("#carCount").textContent="¥"+rt.cash.toLocaleString(),H("#garage header span").textContent="所有 "+rt.collection.length+" 台"):H("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(H("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),H("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${r<0?"<small>ゲーム仕様</small>":""}${ua(e.id).tireWidth!=="stock"?"<small>幅 "+n.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${Kt&&!this.road&&Sn()?"<em>"+(Cs(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(_i(e.id)?"所有済み":"¥"+Bi(e.id).toLocaleString())+"<br>"+Sn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",n.drive,"純正"+e.gears.length+"速 / 装着"+n.gears.length+"速"],["排気量",n.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(n.hp),"HP"],["最大トルク",$h(n),"Nm"],["車両重量",n.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",ba(n).toFixed(2),"kg/HP"],["シフト目安",n.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?xi(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,n=aa(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!n||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=bn[this.index];if(t&&!_i(e.id)){if(rt.cash<Bi(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,H("#chooseCar").textContent="¥"+Bi(e.id).toLocaleString()+" で購入を確定";return}if(!Xd(e.id))return}else t&&!this.swap&&Il(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,H("#hud").hidden=!1,H("#shade").hidden=!1;const n=this.swap;this.swap=void 0,n?n.finish(t?e.id:void 0):this.finish()}}const sv="./previews/shiden.webp",rv="./previews/fuji.webp",av="./previews/kiri.webp",ov="./previews/nagi.webp",lv="./previews/anzu.webp",cv="./previews/yoimi.webp",hv="./previews/hakurei.webp",dv="./previews/kagero.webp",uv="./previews/homura.webp",fv="./previews/wakaba.webp",pv="./previews/ibuki.webp",mv="./previews/akari.webp",gv="./previews/seto.webp",vv="./previews/enrai.webp",_v="./previews/momo.webp",xv="./previews/reika.webp",Mv="./previews/sora.webp",yv="./previews/hayate.webp",bv="./previews/tsuki.webp",Sv="./previews/guren.webp",wv="./previews/aerolithe.webp",Tv="./previews/firebird.webp",Ev="./previews/marzal.webp",Av="./previews/rx500.webp",Rv="./previews/hpx.webp",Cv="./previews/blitzen.webp",Pv="./previews/s76.webp",Lv="./previews/t35.webp",Iv="./previews/ssk.webp",Dv="./previews/blower.webp",Uv="./previews/lumen.webp",Nv="./previews/altair.webp",Fv="./previews/astra.webp",kv="./previews/halo.webp",Ov="./previews/zenith.webp",K0={shiden:sv,fuji:rv,kiri:av,nagi:ov,anzu:lv,yoimi:cv,hakurei:hv,kagero:dv,homura:uv,wakaba:fv,ibuki:pv,akari:mv,seto:gv,enrai:vv,momo:_v,reika:xv,sora:Mv,hayate:yv,tsuki:bv,guren:Sv,aerolithe:wv,firebird:Tv,marzal:Ev,rx500:Av,hpx:Rv,blitzen:Cv,s76:Pv,t35:Lv,ssk:Iv,blower:Dv,lumen:Uv,altair:Nv,astra:Fv,halo:kv,zenith:Ov};class Bv{constructor(t,e,n,s){U(this,"host");U(this,"drive");U(this,"back");U(this,"swap");U(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=n,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){Pl(!1);const n=Ll();this.setVisible(!0);const s=n.map((r,o)=>{const a=mn(r),l=Nn(ua(r),a);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][o]}">
        <button class="test-car" data-drive="${r}" ${r===rt.car?'aria-current="true"':""} aria-label="${a.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${a.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${K0[r]}"></span>
          <strong>${a.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${ba(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${o}" aria-label="${a.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${ni.length}台から入れ替え可能</span><span>セーブ 0${Ne}　/　練習用</span></footer>
      </div>`,H("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,o)=>{r.onclick=()=>{Il(n[o]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,o)=>{r.onclick=()=>this.swap(o,n[o],()=>this.open(t,o))}),this.choices[e??n.indexOf(rt.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const zv=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],Gv=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],j0=zv,Z0=Gv;function Hv(i,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(i.minDrift??0)&&(i.limit===null||t.total<=i.limit)&&(i.maxHits===null||t.hits<=i.maxHits)}const Vv='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',Wv='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',Xv='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',yo=i=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i+"</svg>",qv=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span></div>
    <button class="episode" id="storyDrag">${yo(Vv)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${yo(Wv)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${yo(Xv)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class $v{constructor(t,e){U(this,"page",document.createElement("section"));U(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=qv,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new Bv(this.page,t,()=>this.open(),(n,s,r)=>{e(n,s,()=>{this.open(),r()})}),H("#storyDrag").onclick=()=>t("drag"),H("#storyRoad").onclick=()=>t("road"),H("#storyRally").onclick=()=>t("rally"),H("#practiceRally").onclick=()=>this.picker.open("practiceRally"),H("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),H("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),H("#slotList").onclick=n=>{const s=n.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",n=>{if(!(!this.active||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),!n.repeat)){if(this.picker.active)return this.picker.key(n);["Digit1","Digit2","Digit3"].includes(n.code)&&this.select(Number(n.code.slice(-1))),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(n.preventDefault(),this.select(1+(Ne-1+(n.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Wd(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=Mc(Ne),e=(n,s)=>n>=s.length?"全章クリア　/　クリア後の世界":(n?"続きから　":"")+"第"+(n+1)+"章　"+s[n].title;H("#dragHeadline").textContent=e(t.chapter,he.stages),H("#rallyHeadline").textContent=e(Qh(),j0),H("#roadHeadline").textContent=e(t.roadChapter,Z0),H("#slotList").innerHTML=[1,2,3].map(n=>{const s=Mc(n),r=mn(s.car);return`<button data-slot="${n}" aria-pressed="${n===Ne}"><strong>0${n}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),H("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,H("#game").hidden=!1}}const Yv="Feature",Kv={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},jv={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},J0={type:Yv,properties:Kv,geometry:jv},fn=2240,bo=Math.PI*2,wh=63710088e-1*Math.PI/180,Th=J0.geometry.coordinates;function Zv(i,t){return Math.hypot(t.x-i.x,t.z-i.z)}function Eh(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Zv(i[e-1],i[e]));return t}function Ah(i,t,e){let n=0,s=t.length-1;for(;s-n>1;){const l=n+s>>1;t[l]<=e?n=l:s=l}const r=i[n],o=i[s],a=(e-t[n])/(t[s]-t[n]);return{x:r.x+(o.x-r.x)*a,z:r.z+(o.z-r.z)*a}}function Jv(){const[i,t]=Th[0],e=wh*Math.cos(t*Math.PI/180),n=Th.map(([b,_])=>({x:(b-i)*e,z:(t-_)*wh})),s=Eh(n),r=s.at(-1);let o=0,a=0;for(let b=1;b<n.length;b++){const _=s[b]-s[b-1];_>a&&(a=_,o=(s[b]+s[b-1])/2)}const l=Array.from({length:fn},(b,_)=>Ah(n,s,(o+_*r/fn)%r)),c=24,h=Array.from({length:c*2+1},(b,_)=>Math.exp(-.5*((_-c)/8)**2)),d=h.reduce((b,_)=>b+_,0),f=l.map((b,_)=>{let x=0,S=0;for(let P=0;P<h.length;P++){const E=l[(_+P-c+fn)%fn];x+=E.x*h[P],S+=E.z*h[P]}return{x:x/d,z:S/d}});f.push(f[0]);const u=Eh(f),v=u.at(-1),g=fn/v,m=Array.from({length:fn},(b,_)=>Ah(f,u,_/g)),p=m.map((b,_)=>{const x=m[(_+fn-1)%fn],S=m[(_+1)%fn];return Math.atan2(S.x-x.x,x.z-S.z)}),y=p[0],w=p.map((b,_)=>{if(_===0)return 0;const x=b-p[_-1];return Math.atan2(Math.sin(x),Math.cos(x))});for(let b=1;b<w.length;b++)w[b]+=w[b-1];const M=m[0],C=Math.cos(y),T=Math.sin(y),R=m.map(({x:b,z:_},x)=>{const S=x===0?w[fn-1]-bo:w[x-1],P=x===fn-1?bo:w[x+1],E=g*(b-M.x),A=g*(_-M.z);return{x:E*C+A*T,z:-E*T+A*C,y:0,heading:w[x],grade:0,k:(P-S)/2}});return R.push({...R[0],heading:bo}),R}const tc=Jv();function Qv(){const i=[];let t=0,e=0,n=0;for(let s=0;s<=fn;s++){const r=tc[s].k,o=Math.abs(r)>=.0014,a=o&&Math.sign(r)===Math.sign(e);e&&(s-n>12||o&&!a)&&(n-t>=8&&Math.abs(e)>=.0022&&i.push({start:t,end:n+1,k:e}),e=0),o&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),n=s)}return i}const t3=Qv(),Q0=1800,Rh=5.6,Ys=4.8,e3=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],sr=e3.map(([i,t,e])=>({start:i,end:i+t,k:e*Math.PI/180/(t-19)}));function Ch(i){for(const{start:t,end:e,k:n}of sr){if(i<=t||i>=e)continue;const s=Math.min(1,Math.min(i-t,e-i)/19);return n*s**2*(3-2*s)}return 0}function Ph(i){return .005+.023*Math.sin(i/80)+.014*Math.sin(i/39)+.01*Math.cos(i/21)}function n3(){const i=[];let t=0,e=0,n=0,s=0;for(let r=0;r<=Q0;r++){i.push({x:t,y:e,z:n,heading:s,k:Ch(r),grade:Ph(r)});const o=Ph(r+.5),a=1/Math.hypot(1,o),l=Ch(r+.5)*a;t+=a*Math.sin(s+l/2),e+=a*o,n-=a*Math.cos(s+l/2),s+=l}return i}const i3=n3(),Ei=1500,ec=1200,s3=3.9,He=(i,t,e)=>Math.min(e,Math.max(t,i)),r3=i=>i*i*(3-2*i),a3=3,Lh=48,So=8.5,Ih=.0015,Dh=.25,td=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],Uh=[[104,126,100],[268,82,-44],[396,164,124]],ed=[...Uh,...Uh.map(([i,t,e])=>[i+ec/2,t,e])];function Nh(i,t=!1){for(const[e,n,s]of t?ed:td){const r=Math.min(i-e,e+n-i);if(r<=0)continue;const o=Math.min(23,t?Math.round(n*.2):n*.2);return s*Math.PI/180/(n-o)*r3(Math.min(r/o,1))}return 0}function Fh(i){return .071+.024*Math.sin(i/121)+.016*Math.cos(i/52)+.007*Math.sin(i/26)}function nd(i=!1){const t=[];let e=0,n=0,s=0,r=0;for(let o=0;o<=(i?ec:Ei);o++){const a=Nh(o,i),l=i?0:Fh(o);t.push({x:e,y:n,z:s,k:a,grade:l,heading:r});const c=i?0:Fh(o+.5),h=1/Math.hypot(1,c),d=Nh(o+.5,i)*h;e+=h*Math.sin(r+d/2),n+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const id=nd(),o3=nd(!0);function yr(i){return i==="east"?tc:i==="bay"?o3:i==="rally"?i3:id}const l3=id[Ei].y;function kn(i,t){const e=yr(t),n=e.length-1,s=t!=="down",o=t==="bay"||t==="east"?Math.floor(i/n):0,a=s?i-o*n:n-i,l=He(Math.floor(a),0,n-1),c=a-l,h=e[l],d=e[l+1],f=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+o*Math.PI*2,grade:f*(h.grade+(d.grade-h.grade)*c),k:f*(h.k+(d.k-h.k)*c)}}function c3(i,t=0){const{chassis:e,mass:n}=i,s=Sa(i),r=n*e.yawRadius**2,o=He(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),a=i.grip*Rs(i,Es[t])*e.cornerGrip*(1265/n)**.275*Es[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:o,mu:a,grip:9.81*a*l,braking:Math.min(9.81*a,e.brakeForce/n)}}class h3{constructor(t,e,n=0,s=!0){U(this,"spec");U(this,"direction");U(this,"weather");U(this,"assisted");U(this,"loop");U(this,"lapLength");U(this,"length");U(this,"car");U(this,"setup");U(this,"phase","ready");U(this,"time",0);U(this,"progress",0);U(this,"offset",0);U(this,"headingError",0);U(this,"yaw",0);U(this,"lateral",0);U(this,"wheelAngle",0);U(this,"steering",0);U(this,"contact",0);U(this,"hits",0);U(this,"peakG",0);U(this,"vmax",0);U(this,"slide",0);U(this,"gas",0);U(this,"brake",0);U(this,"driftAngle",0);U(this,"drifting",!1);U(this,"driftPoints",0);U(this,"driftBonus",0);U(this,"line");U(this,"lock",0);U(this,"climbThrottle",1);U(this,"impacted",!1);U(this,"driftCornerMetres",0);U(this,"driftCorner",-1);U(this,"pullTime",0);U(this,"driftReady",!1);U(this,"counterTime",0);U(this,"scoring",!1);U(this,"eastSpeedPlan");U(this,"events",[]);U(this,"splits",[]);U(this,"turns");this.spec=t,this.direction=e,this.weather=n,this.assisted=s;const r=Es[n],o=e==="rally"?.91:1;this.car=new Co(t,e==="rally"?{...r,grip:r.grip*o,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=c3(t,n),this.setup.mu*=o,this.setup.grip*=o,this.setup.braking*=o,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?fn:e==="bay"?ec:e==="rally"?Q0:Ei,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?t3:e==="rally"?sr:(e==="bay"?ed:td).map(([c,h])=>{const d=e==="down"?Ei-c-h:c;return{start:d,end:d+h,k:kn(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Es[n].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),n=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let o=this.length;o>=0;o--){const a=Math.abs(tc[o%this.lapLength].k);r=Math.min(r+2*s,n/Math.max(a,1e-6)),e[o]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?Ei-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return kn(this.progress,this.direction)}get total(){return this.time+this.hits*a3-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=So||this.driftCornerMetres>=Lh&&sr[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=Dh?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>Ih?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const a=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[a],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const n=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*n),r=this.brake>.08,o=t.speed*(r?.96:1.025);return{brake:this.car.speed>o&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,n,s,r,o){const a=Math.sign(n),l=He(this.steering*2.2,-1,1),c=s&&e>6&&Math.abs(l)>.22,h=e>So&&Math.abs(n)>Ih&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&l*a>.22:(!h||this.driftAngle*a<.09)&&(this.driftReady=!1),s||!this.driftReady||r*a>.1?this.counterTime=0:this.steering*a<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,f=c?l*(.31+o*.12):d?a*(.19+this.gas*.075):0,u=c?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(f-this.driftAngle)*(1-Math.exp(-t*u)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const n=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=He(e.brake,0,1),this.gas=He(e.gas,0,1)*(1-this.brake),this.steering+=(He(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,o=n.speed,a=this.phase==="running",l=this.direction==="rally",c=l&&a&&!!e.handbrake,h=a?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&a&&r.grade>.06&&n.speed<11;this.climbThrottle=d?He(this.climbThrottle+(.15-n.slip)*t*2.8,.16,1):1;const f=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),u=this.assisted&&Math.abs(r.k)>.001?f:1,v=c?.17:0;if(n.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",a,this.time,"player",this.events,{grade:a?r.grade:0,brake:Math.max(this.brake*u,v),lateral:this.lateral}),!a)return;if(l&&Math.abs(this.offset)>Ys){const Y=He((Math.abs(this.offset)-Ys)/(Rh-Ys),0,1);n.speed*=Math.exp(-t*(.24+.66*Y))}const g=(o+n.speed)*.5,m=this.setup,p=this.spec.chassis.wheelbase,y=m.grip/Math.hypot(1,r.grade),w=Sa(this.spec),M=l&&this.updateDrift(t,g,r.k,c,e.steer,w.rearTorque),C=He((n.accel+9.81*r.grade)/y,-1,1),T=C**2*(C<0?.9:.93-.39*w.rearTorque),R=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),b=y*Math.sqrt(Math.max(.085,1-T))*(1-n.slip*.21)*(R&&M?1.1:1),_=kn(this.progress+Math.min(12,g*.24),this.direction),x=Math.min(.42,1.48*p*y/Math.max(145,g**2));let S=Math.tan(x*this.steering+this.driftAngle*.36)/p;if(this.assisted){const Y=_.k/(1-_.k*this.offset),Z=Math.max(5.6,g*.58),lt=Math.abs(e.steer)<.055?0:He(e.steer,-1,1),ft=this.line??this.offset,Mt=l&&(c||this.drifting),Wt=Math.min(g*.32,4.5)*lt*t*(Mt?.16:1),j=l?Ys+.25:3.05;this.line=He(ft+Wt,-j,j);const W=(this.line-ft)/Math.max(.001,t*g),Q=2.08*(this.line-this.offset)/Z**2+(1.33*W-2.28*this.headingError)/Z;S=Y+Q}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(S+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=He(Math.atan(p*S),-.49,.49);const P=g*Math.tan(this.wheelAngle)/p,E=b/Math.max(g,.7),A=m.response*(1+g/99)*(1+Math.max(0,C)*(.24-.2*w.rearTorque));this.yaw+=(He(P,-E,E)-this.yaw)*(1-Math.exp(-t/A)),this.yaw=He(this.yaw,-E,E),this.lateral=g*this.yaw,this.slide=He(Math.max((Math.abs(P)-E)*g/y,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,n.speed);const D=g*Math.cos(this.headingError)/(1-r.k*this.offset),F=D/Math.hypot(1,r.grade);this.headingError=He(this.headingError+(this.yaw-r.k*F)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const G=l?Rh:s3;if(Math.abs(this.offset)>G){const Y=Math.sign(this.offset);this.impacted||(n.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),n.speed*=Math.exp(-1.15*t),this.offset=Y*G,this.headingError=-Y*.082,this.yaw=r.k*n.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<G-.46&&(this.impacted=!1);if(this.scoring=!1,l&&R&&M&&!c&&this.gas>Dh&&g>So&&this.contact===0&&Math.abs(this.offset)<Ys-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const Y=sr.findIndex(({start:ft,end:Mt})=>this.progress>=ft&&this.progress<Mt);this.driftCorner!==Y&&(this.driftCorner=Y,this.driftCornerMetres=0);const Z=Math.min(D*t,Lh-this.driftCornerMetres);this.scoring=Z>0;const lt=He((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=Z,this.driftPoints+=Z*(2+5*lt),this.driftBonus+=Z*(.007+.014*lt)}this.progress+=D*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(D,.001),this.progress=this.length,this.phase="finished");const k=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=k&&this.splits.push(this.time-(this.progress-k)/Math.max(D,.001))}}const Ks=i=>{const t=Math.round(Math.max(0,i)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},sd=i=>[Math.round((i.x*.7-i.z*.714)*.1),Math.round((i.z*.7+i.x*.714)*.1)],wo={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function d3(i){const e=yr(i).filter((o,a)=>a%5===0).map(sd),n=e.map(o=>o[0]),s=e.map(o=>o[1]);return`<svg id="passMap" viewBox="${[Math.min(...n)-6,Math.min(...s)-6,Math.max(...n)-Math.min(...n)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const u3=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pSound"></button><button id="pPause" aria-label="一時停止">${a0}</button><button id="pLeave">タイトル</button></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class f3{constructor(t,e,n){U(this,"view");U(this,"audio");U(this,"actions");U(this,"active",!1);U(this,"paused",!1);U(this,"page",document.createElement("section"));U(this,"run");U(this,"direction","up");U(this,"weather",0);U(this,"assist",!0);U(this,"budget",0);U(this,"acc",0);U(this,"keys",new Set);U(this,"touches",new Map);U(this,"padState",0);U(this,"padPresent",!1);U(this,"stageIndex",-1);U(this,"rallyBook",!1);U(this,"best",0);U(this,"bubbles");U(this,"dots");this.view=t,this.audio=e,this.actions=n,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=u3,H("#game").append(this.page),this.bubbles=new s0(H("#pLive"),"road"),H("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(J0));const s=(r,o)=>{H("#p"+r).onclick=()=>{this.audio.unlock(),o()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),n.cars()});for(const[r,o]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=o,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Zt?this.official():this.brief()),s("Home",()=>this.exit()),s("Continue",()=>{H("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Zt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const o=H("#p"+r);o.onpointerdown=a=>{a.button!==0||this.paused||(a.preventDefault(),o.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,r),r==="Gas"&&this.start())},o.onpointermove=a=>{if(!this.touches.has(a.pointerId))return;const l=o.parentElement.getBoundingClientRect(),c=(a.clientX-l.left)/l.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&a.clientY<l.top+l.height*.09){this.touches.set(a.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(a.pointerId,h?c<.45?"Left":c>.55?"Right":"":c<.46?"Brake":"Gas")},o.onpointercancel=o.onpointerup=o.onlostpointercapture=a=>{this.touches.delete(a.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const o=r.code;if(!H("#pBrief").hidden){o==="Tab"&&(r.preventDefault(),H(r.target===H("#pContinue")?"#pHome":"#pContinue").focus({preventScroll:!0})),o==="Escape"&&this.exit(),o==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),H("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(o)&&!(o==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(o==="KeyR")return this.retry();if(o==="KeyM")return this.sound();if(o==="KeyP"||o==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Zt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){o==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(o),["Space","KeyW","ArrowUp","Enter"].includes(o)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get book(){return this.rallyBook?j0:Z0}get progress(){return this.rallyBook?Qh():Vd()}get stage(){return Kt?this.book[this.stageIndex]:void 0}bestKey(){return t0(["nr-pass-v1",Kt?"story":"free",rt.car,this.direction,this.weather,+this.assist].join("-"))}sound(){this.actions.sound(),H("#pSound").innerHTML=fa(rt.muted),H("#pSound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=Kt&&t==="rally",this.stageIndex=Kt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(Kt?0:Hi().weather),this.active=!0,this.reset(),Kt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,or(!1),this.actions.tune()}official(){or(!1),this.reset()}setup(){if(Zt)return this.tune();if(Kt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,n=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");H("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${n}</div>
      <b>${t?wo[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+he.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${mn(rt.car).name}　/　所有 ${rt.collection.length} 台　　所持金 ¥${rt.cash.toLocaleString("ja-JP")}</div>`,H("#pBrief").hidden=!1,H("#pContinue").focus({preventScroll:!0})}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),H("#pBrief").hidden=!0,H("#pChapter").hidden=!t,H("#pLeave").textContent=H("#pExit").textContent=Zt?"本番に戻る":"タイトル",H("#pAgain").textContent=Zt?"再試走":"リトライ",H("#pCars").disabled=Zt,H("#pTune").textContent=Zt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,H("#pDrift").hidden=H("#pHand").hidden=!e,H(".p-course").hidden=!!t||this.rallyBook,H("#pWeather").hidden=!!t,t&&(H("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Zt&&t&&(H("#pChapter").textContent="試走中　／　賞金・記録なし"),H("#pSetup").textContent=Zt?"チューニング":t?"走行準備へ":"コース設定",H("#pAgain").hidden=!1,H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!0,H("#pLive").hidden=H("#pDialog").hidden=H("#pPause").hidden=!0,H("#pLeave").hidden=H("#pStart").hidden=!1,this.acc=0,this.budget=1;const n=this.run=new h3(Nn(rt.tuning,mn(rt.car)),this.direction,this.weather,this.assist);H("#pMap").innerHTML=d3(this.direction),this.dots=this.page.querySelector("#carDot"),H("#pTitle").textContent=(Zt?"試走　":"")+wo[this.direction],H("#pMode").textContent=(Zt?"試走　":Kt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":n.loop?"CIRCUIT　 /　"+(n.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[o,a]of[["Hill",!n.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])H("#p"+o).setAttribute("aria-pressed",String(a));H("#pCredit").hidden=this.direction!=="east",H("#pDirection").hidden=n.loop||!!t||e;const s=n.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}H("#pSound").innerHTML=fa(rt.muted),H("#pSound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ"),H("#pCars").textContent=s.name+(Zt?"":"　›"),H("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+ba(s).toFixed(2)+" kg/HP　回頭 "+Math.round(n.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",H("#pBest").textContent="BEST　"+(this.best?Ks(this.best):"—"),H("#pRoute").textContent=(e?"RALLY SS":n.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+he.weather[this.weather].name,H("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(l3)+" m",H("#pWeather").textContent="天候　"+he.weather[this.weather].name+" ›",H("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",n.loop),H("#pClock").textContent=Ks(0),this.pin(this.page.querySelector("#destination"),r||e?n.lapLength:0),this.update()}help(){if(this.direction==="rally"){H("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}H("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!H("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),H("#pStart").hidden=H("#pLeave").hidden=!0,this.page.classList.add("live"),H("#pLive").hidden=H("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){this.clear(),!(this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")&&(this.paused=!0,this.audio.pause(!0),H("#pDialog").hidden=H("#pResume").hidden=!1,H("#pSummary").innerHTML="<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2>")}resume(){this.audio.pause(!1),this.paused=!1,H("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,n=this.stage,s=!!n&&Hv(n,t);this.audio.beep(n&&!s?"lose":"win");const r=!Zt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?rt.rallyChapter++:rt.roadChapter++);const o=Kt&&!Zt?he.rewards[this.direction]+(t.hits===0?he.rewards.clean:0)+(r?n.bonus:0):0;n&&this.progress>this.stageIndex&&(H("#pAgain").hidden=!0,H("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),rt.cash+=o;const a=Zt?Jh(this.bestKey(),t.total):null;let l=Zt||Fn();if(e&&!Zt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}H("#pDialog").hidden=!1,H("#pResume").hidden=!0;const c=Zt?a:this.best,h=l?c?(Zt?"前回の試走比　":"前のベスト比　")+(t.total>=c?"+":"−")+Math.abs(t.total-c).toFixed(3)+" 秒":Zt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",f=t.splits.map((m,p)=>`<span>${t.loop?"L":"S"}${p+1} <b>${(m-(t.splits[p-1]||0)).toFixed(2)}</b></span>`).join(""),u=d&&t.driftPoints<(n?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",v=Zt?"試走結果　／　賞金・章・本番記録に影響なし":Kt?"獲得賞金　＋¥"+o.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",g=n?(s?Zt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+n.goal:"";H("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Zt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${wo[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${he.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${Ks(t.total)}</h2>
        <b class="${c&&t.total<c?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${Ks(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${f}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${v}</span></div>
      <div class="p-hint">${u}</div>
    </section>`}pin(t,e){const[n,s]=sd(yr(this.direction)[Math.round(e)]);t.setAttribute("cx",String(n)),t.setAttribute("cy",String(s))}update(){const t=this.run,e=t.at,n=t.car,s=(l,c)=>{const h=H("#p"+l);h.textContent!==c&&(h.textContent=c)};if(this.pin(this.dots,t.position),H("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t);const r=t.bend,o=t.advice,a=o.brake;if(H("#pNavi").classList.toggle("braking",a),s("Navi b",r?r.k>0?"↱":"↰":"⚑"),s("Navi span",r?(a?"ブレーキ":o.dist?o.dist+" m":"旋回中")+"　"+o.limit+" km/h":"FINISH"),s("Clock",Ks(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const l=t.driftCue,c=l==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=l==="counter"||l==="pull"?c>0?"right":"left":"";this.page.dataset.cue!==l&&(this.page.dataset.cue=l),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=c>0?"右":"左",f=l==="pull"?d+" ＋ サイド":l==="counter"?d+"へ切り返す":l==="power"?"アクセル ON":l==="score"?"加点中":"";s("Drift label",f||"DRIFT"),H("#pDrift").classList.toggle("on",l==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),H("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+n.gear),s("Speed",String(Math.round(n.speed*3.6))),H("#pRev i").style.width=Math.min(100,100*n.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(f=>!!f&&f.connected&&f.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=f=>t?.buttons[f]?.value||0,n=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=n&~this.padState;this.padState=n,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(f,...u)=>u.some(v=>this.keys.has(v))||Array.from(this.touches.values()).includes(f),o=t?.axes[0]||0,a=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(o)*Math.max(0,(Math.abs(o)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[f,u]of[["Left",a<0],["Right",a>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])H("#p"+f).classList.toggle("held",u);return{gas:h,brake:d,steer:a,handbrake:c}}frame(t){const e=H("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},n=this.run,s=!this.paused&&(n.phase==="running"||n.phase==="countdown");if(s){this.acc+=t;const l=Math.ceil(-n.time);for(;this.acc>=1/120;)n.step(1/120,e),this.acc-=1/120;l>0&&Math.ceil(-n.time)<l&&this.audio.beep(n.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||n.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&n.progress===n.length))return;const o=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(n,o,s),!s)return;if(this.update(),n.progress===n.length)return this.finish();const a=n.car;this.audio.update({spec:a.spec,rpm:a.rpm,speed:a.speed,throttle:n.gas,slip:a.slip,boost:a.boost,shifting:a.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{gravel:n.direction==="rally",drift:Math.abs(n.driftAngle),lateral:n.lateral,brake:n.brake,slide:n.slide,weather:n.weather}})}}function rd(){const i=new Float32Array(13800);for(let s=0;s<i.length;s++)i[s]=Math.random();const t=new Re;t.setAttribute("position",new an(i,3));const e=new tn({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0}},vertexShader:`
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
    }`}),n=new U0(t,e);return n.frustumCulled=!1,n.renderOrder=7,n}const bl={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function p3(i){const{square:t,hatch:e,low:n}=i;return Ct(16777215,ge(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((a,l)=>r.addColorStop(l/6,a)),s.fillStyle=r,s.fillRect(0,0,512,128),i.vintage){const a=i.id==="shiden"||i.id==="kiri"?2:1;for(let l=0;l<a;l++){s.fillStyle="#141827",s.fillRect(403/a*l+5,9,403/a-4,110);const c=i.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,f)=>h.addColorStop(f/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/a*l+16,21,403/a-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/a*(l+.5),62,68/a,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(i.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const a=i.id==="guren"?4:i.id==="tsuki"?2:3;for(let l=0;l<a;l++){const c=320/a,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(i.id==="sora"||i.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const o=n?3:2;for(let a=0;a<o;a++){const l=16+404*(a+.5)/o,c=404/o*.46,h=a===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let a=0;a<9;a++)s.fillStyle=a%2?"#ff9a20":"#ffce7f",s.fillRect(436+a*7,15,6,93);s.fillStyle="#ffffff25";for(let a=0;a<508;a+=6)s.fillRect(a,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function m3(){const i=ge(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Ct(16777215,i)}function ca(i,t,e,n,s,r=.012){st(i,e,13,6,n);for(const o of[0,1,2,3])st(i,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,f]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][o];return wt(n(d,f),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function g3(i,t,e,n){const{snout:s,modern:r,gt:o,id:a,open:l,hatch:c,square:h,vintage:d,low:f,touring:u}=t,{paint:v,metal:g,trim:m,smoke:p}=e,y=a==="guren"||a==="enrai"||a==="hayate",w=a==="ibuki",M=a==="hakurei"||a==="kagero",C=(T,R)=>{const b=T*2-1,_=y?.496+.102*Math.sin(R*2.68):u?.491-.084*R:l?.455-.113*(1-R)**2:M?.552-.069*R:c?.406+.082*R:.518-.046*R,x=y?.015*b*b:l?.058*b*b:.006*b*b,S=y?.176:M?.19:.204,P=y?.511:l?.467:M?.456:d?.388:.43;return s(_*b*(1-(l?.128:.044)*(2*R-1)**6),J(S,P,R)+x*(1-.63*R),.018)};ca(i,o||l?m:v,n,C,-1,.031);for(let T=0;T<(d?3:5);T++)st(i,y?p:m,16,1,(R,b)=>wt(C(R,.146+.138*T+.028*b),0,0,-.011));if(!f&&!y){const T=(R,b)=>{const _=bl[a]?bl[a][0]-.064:w?.307:u?.285:M?.244:c?.189:.246;return s((2*R-1)*(_+.041*b),.535+(u?.148:h?.124:.092)*b,.013)};if(ca(i,u?g:m,n,T,-1,.062),u&&!d)for(let R=0;R<10;R++)st(i,g,2,4,(b,_)=>wt(T(.055+R*.097+.009*b,_),0,0,-.009));for(const R of[-1,1])V(i,g,.014*R,.587,-2.152,.018,.068,.021,.005).rotation.z=R*-.46}for(const T of[-1,1]){const R=(b,_)=>{const x=y?J(.555+.119*_,.922-.022*_,b):l?J(.563+.089*_,.814+.036*_,b):J(.578+.039*_,.866-.027*_,b),S=y?.181+.241*_+.061*b:w?.211+.234*_:.23+.158*_+.026*b;return s(T*(x-.018*(2*b-1)*(2*_-1)**4),S,.019)};if(ca(i,y?m:v,n,R,-1,.052),y||r||l)for(let b=0;b<(l?1:3);b++)st(i,b===2&&r?g:m,9,3,(_,x)=>wt(R(_,(l?.54:.22+b*.256)+.069*x),0,0,-.015-.022*x));else{const b=w?.076:d?.035:.042,_=R(.522,.481);for(const[x,S]of[m,g,p].entries()){const P=Gt(i,new En(b*(1-x*.143),16,9),S,...wt(_,0,0,.008-x*.011));P.scale.z=.52}}(o||r)&&st(i,m,16,5,(b,_)=>s(T*(.451+.534*b),.12+.046*_+.06*b**4,.045+.009*Math.sin(_*Math.PI)))}if(st(i,m,34,3,(T,R)=>s((2*T-1)*.99,.122+.036*R,o?.042:.017)),h&&!t.design)for(const T of[-1,1])for(let R=0;R<4;R++)st(i,m,4,2,(b,_)=>wt(t.top(T*(.23+b*.23),-1.57+R*.08+_*.046),0,.006))}function v3(i,t,e,n,s,r,o,a){const l=(c,h)=>{for(let d=1;d<h.length;d++){const[f,u]=h[d-1],[v,g]=h[d];st(i,c,24,1,(m,p)=>{const y=Math.PI*m*2,w=r*J(f,v,p);return[e+w*Math.cos(y)*o,n+w*Math.sin(y),s+J(u,g,p)+.011*Math.sin(y)]})}};l(t.trim,[[.91,-.176],[1,-.031]]),l(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),l(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),a&&l(t.smoke,[[1.006,-.029],[1.007,-.012]])}function _3(i,t,e,n){const{id:s,modern:r,gt:o,tail:a,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:f,paint:u,black:v,light:g}=e,m=s==="guren"||s==="enrai",p=m||s==="hayate"||s==="tsuki",y=s==="guren",w=s==="momo",M=!w&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),C=y?.046:r?.048:o?.061:c?.037:.049,T=c?.158:p?.212:.165,R=w?.08:y?.625:l?.637:p?.653:.591;if(p||w){const b=S=>{const P=Math.abs(S);return m?.26+.125*P**2+.095*P**8:r?.219+.144*P*P:w?.298-.106*P*P:.205+.082*P*P},_=(S,P)=>{const E=S*2-1;return a(E*(.946-.026*P),J(.114,b(E),P),.018)};st(i,f,38,9,_),ht(i,v,38,.007,S=>_(S,1)),(m||s==="hayate")&&(ht(i,u,34,.009,S=>wt(_(S,.917),0,0,.006)),V(i,v,0,.18,2.206,.205,.07,.019,.008),w||V(i,g,0,.193,2.223,.145,.035,.013,.004));const x=w?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const S of x)st(i,f,10,5,(P,E)=>{const A=Math.PI*2*P;return[S*(1.158-.158*E)+.011*Math.sin(A),.086+E*(m?.149:.119),2.164+.126*Math.cos(A)-.026*E]})}(l||c)&&ht(i,d,39,.007,b=>a((b*2-1)*.969,.538,.01));for(const b of[-1,1]){if((!h||r)&&!c){const P=(E,A)=>{const D=m?.638+.215*E:.585+.224*E;return a(b*D,(m?.448:r?.386:.324)+.026*A+(m?.029:.008)*E,.023)};if(m){const E=(A,D)=>a(b*(.596+.263*A+.035*D),.361+(m?.143:.115)*D+.027*A,.018);ca(i,f,n,E,1,.053);for(let A=0;A<2;A++)st(i,f,8,2,(D,F)=>wt(E(D,.216+A*.221+F*.075),0,0,.016))}st(i,v,10,2,P),st(i,g,9,1,(E,A)=>wt(P(.047+.911*E,.164+.67*A),0,0,.003))}if(!w&&b>0&&!M)continue;const _=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,x=y?.147:C*_+.026,S=b*R;st(i,v,26,3,(P,E)=>{const A=2*Math.PI*P,D=S+Math.cos(A)*x*E;return a(D/(t.square?.904:.879),T+Math.sin(A)*(C+.026)*E,.025)});for(const P of y?[-.065,.065]:[0])v3(i,e,S+P,T,a((S+P)/.901,T)[2]+.085,C,_,m||o)}return{x:-R,y:T,twin:M||w}}function x3(i,t,e){const{id:n,open:s,top:r,tail:o,side:a,snout:l,vintage:c,modern:h,wb:d,front:f,hatch:u}=t,{paint:v,trim:g,metal:m,black:p,smoke:y,light:w}=e,M=-1,C=d+.294;ht(i,g,24,.0029,b=>{const _=b*2*Math.PI,x=S=>c?Math.sign(S)*Math.abs(S)**.48:S;return wt(a(M,C+.099*x(Math.cos(_)),.742+.066*x(Math.sin(_))),-.006)});for(const b of[-1,1]){ht(i,g,12,.003,x=>wt(a(b,J(-1.836,-1.582,x),.548+x*.053),b*.004));const _=a(b,-.985,.659);h?V(i,m,1.026*b,.91,-.764,.115,.012,.019,.005).rotation.y=b*.245:(V(i,g,..._,.025,.041,.093,.012),V(i,c?Ct(13986069):m,...wt(_,.011*b),.015,.028,.077,.009)),u&&ht(i,g,23,.004,x=>o(b*(.582+.112*x),.569+x*.331,.006))}const R=n==="fuji"||n==="shiden";if(s){st(i,g,28,13,(b,_)=>wt(r((2*b-1)*(.92-.14*_**5),J(f+.052,.743,_)),0,.009)),V(i,p,0,.914,.184,1.308,.069,.858,.033),V(i,g,0,.941,f+.131,1.25,.067,.139,.024);for(const b of[-1,1])V(i,g,b*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,V(i,p,b*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,V(i,v,b*.369,1.079,.457,.27,.042,.039,.009),ht(i,n==="reika"?g:m,22,.026,x=>[b*.365+.183*Math.cos(x*Math.PI),.927+.312*Math.sin(x*Math.PI),.512]),st(i,y,8,14,(x,S)=>wt(r(b*J(.991,.804,S),J(-1.035+.725*S,f+.044,x)),b*.013,.014)),Gt(i,new En(1,18,8),n==="reika"?v:g,b*.365,.88,.694).scale.set(.238,.149,.323);ht(i,g,24,.024,b=>wt(r((2*b-1)*.802,f+.029),0,.014)),ht(i,w,12,.012,b=>wt(r((2*b-1)*.249,.928),0,.012))}if(c){const b=n==="kiri",_=R?m:g;for(const x of[-1,1]){const S=d-t.archR-.002,P=d+t.archR+.002;for(const[E,A]of[[-1.84,-P],[-S,S],[P,1.84]]){const D=(F,G,k,Y)=>st(i,F,21,4,(Z,lt)=>wt(a(x,J(E,A,Z),J(G,k,lt)),x*Y*(1-.97*Math.pow(Math.abs(J(E,A,Z))/1.84,40))));b&&D(g,.145,.438,.013),D(g,b?.428:.405,b?.479:.467,.02),D(_,.445,.454,.023),(n==="shiden"||b||n==="anzu")&&D(b?g:m,.49,.508,.012),b&&E===-S&&D(g,.126,.239,.047)}if(n==="shiden"||n==="kiri")for(let E=0;E<4;E++)st(i,g,7,3,(A,D)=>{const F=J(.63,1.027,A)-.243*D;return wt(r(x*(.97-.032*E-.022*D),F-.07*E),x*.025,.012)})}for(const x of[o,l]){const S=(P,E,A,D)=>st(i,P,70,6,(F,G)=>wt(x(F*2-1,J(E,A,G),D),.003*(F*2-1)));S(g,.411,.479,.012),S(_,.452,.468,.016),b&&S(g,.145,.441,.009)}if(R){for(let x=0;x<3;x++)st(i,m,12,1,(S,P)=>l((2*S-1)*.232,.546+x*.036+.01*P,.021));ht(i,m,36,.009,x=>o((x*2-1)*.97,.559,.013))}if(n==="nagi"){const x=Ct(15006207);for(const S of[-1,1]){const P=.556*S;V(i,g,P,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,V(i,v,P,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,V(i,m,P,.839,-1.903,.305,.124,.033,.011),V(i,x,P,.839,-1.926,.273,.097,.019,.008)}for(let S=0;S<8;S++){const P=.528+.135*S;st(i,g,22,3,(E,A)=>wt(r((2*E-1)*.733,P+A*.098),0,.028+.009*A))}for(const S of[-1,1])ht(i,g,20,.014,P=>wt(r(.733*S,.528+1.044*P),0,.03))}}if(n==="seto")for(const b of[-1,1]){ht(i,m,28,.021,_=>wt(r(b*.656,J(-.54,1.348,_)),0,.016+.075*Math.sin(_*Math.PI)**.4));for(const _ of[-.491,.453,1.29])V(i,g,...r(b*.656,_),.067,.123,.142,.015)}if(n==="ibuki"){V(i,v,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,V(i,g,0,.88,-1.71,.61,.087,.032,.012);for(const b of[-.228,-.075,.075,.228])V(i,p,b,.881,-1.731,.135,.066,.012,.004)}if(n==="enrai"){st(i,g,32,12,(b,_)=>wt(r((2*b-1)*(.667+.077*_),J(-1.84,-1.142,_)),0,.008));for(const b of[-1,1])for(let _=0;_<4;_++){const x=-1.65+.091*_;st(i,p,8,3,(S,P)=>wt(r(b*(.256+.295*S),x+.051*P-.047*S),0,.017)),st(i,g,8,1,(S,P)=>wt(r(b*(.256+.295*S),x+.026*P-.047*S),0,.026+.015*P))}}if(h||n==="enrai"){for(const b of[-1,1]){if(n==="enrai"){const _=(x,S)=>{const P=.583+.227*x+.103*(1-S),E=.321+.236*S+.075*x-.051*x*(1-S);return wt(a(b,P,E),b*(.011+.046*S*x))};st(i,g,16,8,_),ht(i,v,18,.018,x=>_(x,1)),ht(i,v,12,.015,x=>_(1,x));for(let x=0;x<3;x++)st(i,p,9,3,(S,P)=>wt(_(S,.21+.196*x+.079*P),b*(.005+.013*P)))}else if(n==="guren"||n==="tsuki"){const _=(x,S)=>wt(a(b,-.859+x*(n==="tsuki"?.342:.214)+.026*S,.674+.045*S-.024*x+.01*S*x),b*.016);st(i,g,12,5,_),ht(i,m,13,.006,x=>_(x,.922)),ht(i,y,13,.006,x=>_(x,.415))}t.gt&&st(i,g,20,4,(_,x)=>wt(a(b,(_*2-1)*(d-.391),.113+.068*x+.105*x*_**6),.06*b)),n==="guren"&&st(i,v,16,1,(_,x)=>wt(a(b,(_*2-1)*.89,.119+.012*x),.064*b))}t.gt&&st(i,g,34,5,(b,_)=>l((2*b-1)*.98,.106+.043*_,.048)),!u&&!s&&st(i,g,14,6,(b,_)=>{const x=b*Math.PI*2;return[.037*Math.sin(x)*(1-_),t.roof-.043+.107*_,t.rear-.124+.135*Math.cos(x)*(1-_)+.087*_]}),(n==="guren"||n==="tsuki")&&st(i,w,28,2,(b,_)=>o((2*b-1)*.298,.699+_*.014,.022))}}function M3(i,t,e){const{front:n,rear:s,rearBase:r,roof:o,top:a,glassInset:l,doors:c,hatch:h,vintage:d,touring:f,modern:u}=t,{paint:v,trim:g,metal:m,black:p,window:y,backlight:w}=e,M=l+.012,C=.992,T=(E,A)=>E?r-.025-.065*A*A:-1.111+.078*A*A,R=(E,A)=>E?s-.069*A*A:n+.076*A*A,b=E=>J(M-.012,M-.046,E),_=f||d,x=(E,A,D=.009)=>ht(i,E,24,D,A);for(const E of[!1,!0]){const A=E?1:-1,D=b(0),F=T(E,1),G=(k,Y)=>{const Z=2*k-1;return a(b(Y)*Z,J(T(E,Z),R(E,Z),Y))};st(i,v,52,19,(k,Y)=>{const Z=2*k-1;return a(Z,J(A*1.84,T(E,Math.min(1,Math.abs(Z)/D)),Y))}),st(i,E?w:y,28,12,G),x(g,k=>G(k,0),.016),x(g,k=>G(k,1),.013);for(const k of[-1,1])st(i,v,5,14,(Y,Z)=>a(k*J(b(Z),M,Y),J(F,R(E,1),Z))),x(g,Y=>G((k+1)/2,Y),.009),_&&x(m,Y=>wt(G((k+1)/2,Y),.009*k,.005),.004);if(E)h&&(ht(i,g,12,.012,k=>wt(G(.426+.321*k,.108+.058*k),0,.007,.016)),V(i,g,...wt(G(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const k of[0,.418])ht(i,g,12,.008,Y=>wt(G(.037+k+Y*.401,.049+.053*Y),0,.008)),ht(i,g,6,.01,Y=>wt(G(.095+k+Y*.226,.017+.066*Y),0,.007))}const S=b(1);st(i,v,38,17,(E,A)=>{const D=M*(2*E-1),F=Math.min(1,Math.abs(D)/S);return a(D,J(R(!1,F),R(!0,F),A))});for(const E of[-1,1]){const A=T(!1,1),D=T(!0,1),F=Z=>J(-.946,n+.141,Z)+.063*Z**6,G=Z=>J(Math.min(D-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),Z)-.066*Z**6,k=(Z,lt)=>a(E*J(C,M,lt),Z),Y=(Z,lt)=>k(J(F(lt),G(lt),Z),lt);st(i,y,31,12,Y),st(i,v,5,14,(Z,lt)=>k(J(A,F(lt),Z),lt)),st(i,v,12,14,(Z,lt)=>k(J(G(lt),D,Z),lt)),st(i,v,33,2,(Z,lt)=>a(E*J(C,1,lt),J(A,D,Z)));for(const Z of[0,1])x(g,lt=>Y(Z,lt),.014),x(g,lt=>Y(lt,Z),.013),_&&x(m,lt=>wt(Y(lt,Z),E*.012,.006),.006);for(const Z of c&&h?[.062,.987]:c?[.062]:[.516]){const lt=(ft,Mt)=>wt(k(Math.min(G(Mt)-.008,Z+Mt*(c?.044:-.094))+(ft-.5)*(c?.107:.058),Mt),E*.008,.004);(c||h||d||s>.56)&&(st(i,g,2,13,lt),x(p,ft=>wt(lt(.48,ft),.004*E),.004))}x(g,Z=>wt(a(E*J(.778,.885,Z),J(r,1.829,Z)),0,.004),.0034),x(g,Z=>wt(a(E*J(.612,.772,Z),J(-1.84,-1.041,Z)),0,.004),.0038)}const P=o-.414;V(i,p,0,.743,.082,1.449,.108,2.26,.037),V(i,g,0,.814,-.781,1.316,.119,.418,.047),V(i,p,.34,.866,-.649,.435,.092,.152,.044),V(i,g,0,Math.max(.823,Math.min(.897,o-.357)),r*.706,1.297,.054,.559,.023),V(i,p,0,o-.164,n-.038,.243,.068,.045,.014),V(i,p,0,o-.111,n-.042,.021,.11,.023);for(const E of[-1,1]){V(i,g,E*.355,P+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const A of[-1,1])V(i,g,E*.355+A*.185,P+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const A of[-1,1])V(i,m,E*.355+A*.067,P+.197,.174,.011,.095,.011);V(i,g,E*.355,o-.168,.202,.256,.156,.131,.046).rotation.x=.163,V(i,p,E*.728,.782,0,.071,.133,1.829),c&&V(i,g,E*.36,o-.327,.897,.227,.178,.122,.041)}(u||f)&&V(i,p,0,.91,-.723,.253,.114,.055,.009)}function y3(i,t,e){const{paint:n,trim:s,smoke:r,black:o}=e,{id:a,year:l}=t,c=Ql[a],h=l<1990,d=l>=2010,f=a==="wakaba"||c?.kind==="hatch"||c?.kind==="wagon",u=a==="hakurei"||h&&a!=="nagi"||a==="ibuki"||a==="seto"||a==="yoimi",v=a==="homura"||c?.kind==="open"||c?.kind==="fastback"&&!u,g=a==="raijin",m=c?.kind==="open",p=c?.kind==="sedan"||c?.kind==="wagon"||a==="hayate",y=1.84,w=a==="sora"||a==="yoimi"||a==="fuji"||a==="seto",M=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(a),C=a==="nagi"||a==="homura"||a==="reika",T=M||a==="kiri"||a==="hayate"||a==="shiden",R=d&&!m?.032:M?.02:0,b=M?.02:d?.013:T?.008:0,_=c?.scale??(f?[.874,1,.907]:u?[.918,1,1.039]:v?[.917,1,.98]:g?[.911,1,1.018]:[.905,1,1.01]),x=t.chassis.wheelbase/(2*_[2]),S=_[1]/_[2],P=Se([[-1.84,C?.693:u?.755:d?.729:.708],[-1.39,d||M?.818:.787],[-.83,.813],[.1,d&&!m?.848:.816],[.72,d?.904:M?.87:.849],[1.34,(d?.929:h?.856:v?.9:.872)+R],[1.84,(f?.907:u?.886:v?.853:.876)+R]]),[E,A,D,F]=c?.cabin??[u?-.54:f?-.58:v?-.286:-.404,f?1.202:u?.7:v?.388:g?.532:.581,f?1.818:u?1.398:v?1.746:g?1.612:1.573,f?1.432:u?1.362:v?1.232:g?1.29:1.313],G=F+(f?.019:C?.014:M?.012:0),k=h?.843:d?.874:.858,Y=Se([[-1.84,P(-y)+.028],[-1.35,.812],[-1.13,k],[J(-1.13,E,.192),J(k,G,.17)],[J(-1.13,E,.79),J(k,G,.78)],[E,G-(h?.029:.066)],[J(E,A,.49),G],[A,G-(h?.022:.039)],[J(A,D,.216),J(G,P(D)+.045,.224)],[J(A,D,.834),J(G,P(D)+.045,.856)],[D,P(D)+.048],[1.84,P(y)+.032]]),Z=Se([[-1.84,.872],[-1.34,(h?.929:.945)+b*.82],[-.78,.9],[-.06,.891],[.63,.916+b*.41],[x,(d&&!f?1.008:v?.992:f?.935:.97)+b],[1.84,(u?.927:.894)+b*.95]]),lt=Se([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),ft=t.wheelRadius/_[1],Mt=ft,Wt=ft+(w||f||h?.051:.039),j=Wt*S;function W(at,ct){const kt=Math.abs(Math.abs(at)-x),xt=P(at),Bt=xt-(d?.132-.042*at:.093),Yt=(d?.023:.012)*Math.exp(-(((ct-Bt)/.035)**2)),qt=(M?.023:d?.018:h?.005:.009)*(1-De(.57,1.05,Math.abs(at)))*Math.exp(-(((ct-.377-.057*at)/.133)**2)),N=(d?1.4:h?.52:1)*De(.26,.65,ct)*(1-De(.29,.655,kt))*(u?.018:.028);return Z(at)+lt(ct)*(h?.58:1)+N+Yt-qt-(u?.041:.061)*De(xt-.079,xt,ct)}const Q=(at,ct,kt)=>[at*W(ct,kt),kt,ct],_t=h?.812:f||w?.805:u?.792:M?.745:d?.738:.762,Dt=Se([[0,1],[.43,.983],[_t-.054,.954],[_t,.895],[J(_t,1,.75),.23],[1,0]]),bt=(at,ct)=>{const kt=P(ct),xt=Y(ct)-kt,Bt=W(ct,kt),Yt=Math.abs(at),qt=De(.045,.204,xt),N=De(.81,1.44,ct)*(M?.058:v?.031:.012),L=Dt(Yt);let $=kt+xt*J(1-Yt*Yt,L,qt);const K=1-De(-1.37,-1.085,ct);if($+=K*((d?.048:.024)*Math.exp(-(((Yt-.736)/.148)**2))-(C?.035:.015)*(1-Yt*Yt)),h||($+=.024*(1-De(.43,.615,Yt))*K),!f&&M&&($+=.034*De(.52,.821,Yt)*(1-De(.83,1,Yt))*De(.404,1.34,ct)),m){const nt=1-De(E+.055,E+.087,ct),Lt=kt+.043*(1-Yt*Yt);$=J($,J(Lt,$,nt),1-De(.785,1.12,ct))}const it=f?.212*(1-Yt**6)*De(1.06,1.826,ct):0;return[at*(Bt-N*qt*L),$,ct+it]},Ht=Se([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),ve=Se([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function O(at,ct,kt){const xt=Math.abs(ct),Bt=at?y:-y,Yt=(at?Ht:ve)(kt)-y,qt=h?.049:u?.106:m?.47:v?.37:.249,L=1-qt*(ct*ct)-(1-qt)*Math.pow(xt,h?32:u?19:12),$=d||M?(at?.027:.035)*De(.48,.812,xt)*(1-De(.89,.997,xt))*Math.sin(Math.PI*De(.24,.59,kt)):0,K=at?.063*(1-De(.218,.317,xt))*De(.243,.325,kt)*(1-De(.502,.563,kt)):0;return[ct*W(Bt,kt),kt,Bt+(at?1:-1)*(Yt*L-K-$)]}const le=(at,ct,kt=0)=>wt(O(!0,at,ct),0,0,kt),Jt=(at,ct,kt=0)=>wt(O(!1,at,ct),0,0,-kt);for(const at of[-1,1]){const ct=K=>Math.abs(Math.abs(K)-x),kt=K=>{const it=ct(K);return it<j?Mt+Math.sqrt(j*j-it*it)/S:.145},xt=[-y,-x-j-.008,-x+j+.008,x-j-.008,x+j+.008,y];for(let K=0;K<5;K++){const it=K%2,nt=it?34:K===2?18:6,Lt=vt=>J(xt[K],xt[K+1],it?(1-Math.cos(vt*Math.PI))*.5:vt);if(st(i,n,nt,16,(vt,Nt)=>{const At=Lt(vt),St=P(At),Qt=kt(At),z=J(Qt,St,1-(1-Nt)**1.32);return Q(at,At,z)}),!it)continue;const gt=K===1?-x:x,Ut=(vt,Nt)=>{const At=gt-Nt*Math.cos(vt*Math.PI),St=Mt+Nt/S*Math.sin(vt*Math.PI);return Q(at,At,St)};st(i,n,34,4,(vt,Nt)=>wt(Ut(vt,j+.047*Nt),at*(.014*(1-Nt*Nt)+.001))),st(i,s,34,1,(vt,Nt)=>wt(Ut(vt,j),at*(.014-.17*Nt)));for(const vt of[-1,1])st(i,s,1,2,(Nt,At)=>wt(Q(at,gt+vt*(j+.003),J(.143,Mt,At)),-at*Nt*.184));const zt=new on(Wt+.024,36),dt=Gt(i,zt,o,at*.691,Mt,gt);dt.rotation.y=at*Math.PI/2,dt.scale.x=S}const Bt=Se([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);st(i,n,18,6,(K,it)=>{const nt=(2*K-1)*(x-j-.008);return wt(Q(at,nt,.126+it*(.138+.04*K**5)),at*Bt(it))}),st(i,s,15,2,(K,it)=>{const nt=(2*K-1)*(x-j-.012);return wt(Q(at,nt,(h||w?.13:.107)+.037*it),at*(.041-.008*it))});for(const K of p?[-.91,.066,.914]:[-.897,.645])ht(i,s,17,.0036,nt=>{const Lt=K+(K>0?-.035:.068)*(1-nt)**4+(K>0?.059:.044)*Math.sin(nt*Math.PI);return wt(Q(at,Lt,J(.222,P(Lt)-.014,nt)),at*.0036)});for(const K of p?[-.082,.754]:[.498]){const it=Q(at,K,P(K)-.129);V(i,s,it[0],it[1],it[2],.021,.041,.153,.009),V(i,n,it[0]+at*.011,it[1]+.009,it[2],.012,.019,.129,.005)}ht(i,s,28,.0034,K=>{const it=J(-.927,.712,K);return wt(Q(at,it,P(it)-.044),at*.001)});const Yt=a==="shiden"||a==="fuji",qt=Yt?-1.54:d?-.713:f?-.786:-.804;if(Yt&&V(i,s,at*.853,.816,qt,.039,.14,.046,.012),h){Yt||V(i,s,at*.819,.846,qt,.063,.114,.087,.019),V(i,s,at*.88,.875,qt,.21,.038,.048,.012).rotation.z=at*.33,V(i,a==="fuji"?e.metal:s,at*.981,.948,qt,.196,.115,.099,.029),V(i,r,at*.981,.948,qt+.048,.172,.096,.018,.008);continue}const N=V(i,s,.884*at,.866,qt,.226,.047,.077,.021);V(i,s,at*.818,.85,qt,.072,.095,.124,.031),N.rotation.z=at*.264;const L=Gt(i,new En(1,18,10),n,at*.984,.908,qt+.023);L.scale.set(.119,.069,.097),L.rotation.y=-at*.31;const $=Gt(i,new En(1,16,8),r,at*.991,.909,qt+.072);$.scale.set(.105,.054,.039),$.rotation.y=-at*.31}for(const at of[!1,!0]){const ct=at?y:-y,kt=P(ct),xt=at?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,kt]:[.113,.18,.27,.45,.568,.656,kt];for(let Bt=0;Bt<xt.length-1;Bt++)st(i,Bt===0?s:n,34,3,(Yt,qt)=>O(at,Yt*2-1,J(xt[Bt],xt[Bt+1],qt)));st(i,n,34,6,(Bt,Yt)=>{const qt=Bt*2-1;return wt($0(O(at,qt,kt),bt(qt,ct),Yt),0,.029*Math.sin(Math.PI*Yt)*(1-qt*qt))})}if(V(i,o,0,.127,0,1.52,.045,4.12),!m)M3(i,{top:bt,front:E,rear:A,rearBase:D,roof:G,glassInset:_t,doors:p,hatch:f,vintage:h,touring:w,modern:d},e);else{st(i,n,56,78,(ct,kt)=>bt(2*ct-1,J(-y,y,kt)));const at=(ct,kt,xt,Bt)=>{const Yt=ct*2-1,qt=1-Yt*Yt,N=J(-1.013-.13*qt-xt,E+.048-.077*qt+xt,kt);return wt(bt(Yt*(J(.791,_t-.028,kt)+xt),N),0,Bt)};st(i,s,26,18,(ct,kt)=>at(ct,kt,.022,.006)),st(i,r,26,18,(ct,kt)=>at(ct,kt,0,.011))}return ht(i,s,26,.0045,at=>le(J(-.994,.994,at),.558,.004)),{id:a,design:c,vintage:h,modern:d,open:m,front:E,roof:G,rear:A,rearBase:D,tail:le,snout:Jt,side:Q,top:bt,wb:x,wheelR:ft,wheelY:Mt,archR:j,gt:M,flared:T,touring:w,shoulderWidth:b,scale:_,zFactor:S,doors:p,hatch:f,square:u,gold:g,low:v}}function ad(i,t,e){const{metal:n,trim:s,black:r}=e,{wheelR:o,wb:a,hatch:l,square:c,low:h}=t,d=Ct(1184795),f=Ct(l?14914836:10949403),u=[],v=n.clone();v.uniforms.garage.value=n.uniforms.garage.value,v.uniforms.city.value=n.uniforms.city.value,v.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const g=Ct(16777215,ge(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let p=0;p<35;p++)m.beginPath(),m.arc(0,0,55+p*2,0,2*Math.PI),m.strokeStyle=p%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let p=0;p<22;p++){m.rotate(Math.PI/11);for(const y of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(y,y-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const p=new xe,y=(_,x,S=36)=>{const P=x.map(([A,D])=>new Pt(D,A*m)),E=Gt(p,new Ca(P,S),_);E.rotation.z=-Math.PI*.5},w=t.design?.rims[2]??(l?.188:h?.215:.213);y(d,[[-.127,w],[-.128,o-.032],[-.111,o-.008],[-.079,o],[.088,o],[.109,o-.007],[.119,o-.021],[.122,w+.032],[.117,w]]);for(const _ of[-.067,-.02,.024,.071])y(r,[[_-.005,o+.001],[_+.005,o+.001]],28);y(s,[[.12,w+.009],[.124,w+.014],[.124,w+.022],[.121,w+.026]]),y(s,[[.042,w-.025],[.101,w-.024],[.11,w-.022]]),y(n,[[.105,w-.021],[.104,w-.021],[.127,w-.012],[.128,w-.004],[.121,w+.004],[.094,w+.007]]),y(s,[[.035,0],[.036,w-.017]]);for(const _ of[w+.033,o-.029])y(s,[[.12,_-.005],[.125,_],[.119,_+.003]]);y(n,[[.125,w-.007],[.131,w-.004],[.127,w+.002]]);const M=Gt(p,new on(w*.805,32),g,.048*m,0,0);M.rotation.y=m*Math.PI/2;const C=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),T=Math.abs(C),R=t.vintage||t.id==="kagero",b=["guren","reika","hayate","yoimi"].includes(t.id);for(let _=0;_<T;_++)for(const x of C<0?[-1,1]:[0]){const S=_*Math.PI*2/T,P=(E,A)=>{const D=J(.038,w-.008,E),F=J(.029,R?.023:b?.032:.022,E)*(x?b?.58:.51:T>=8?.63:h?.97:1),G=S+x*(b?.218:.149)*E**1.31+(c?.024:h?.05:R?.03:.172)*E+(A*2-1)*F/D;return[m*((t.vintage?.075:.087)+.031*E+.009*Math.sin(A*Math.PI)-.012*(1-E)**2),Math.cos(G)*D,Math.sin(G)*D]};st(p,v,6,4,P),b&&st(p,n,6,2,(E,A)=>wt(P(E,.11+.285*A),m*.002));for(const E of[0,1])st(p,s,5,1,(A,D)=>wt(P(A,E),-m*.023*D))}if(y(v,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),y(r,[[.109,0],[.11,.027]],18),y(n,[[.109,.028],[.113,.026],[.112,.023]],18),R)for(let _=0;_<16;_++){const x=_*Math.PI/8;Gt(p,new Be(.004,.005,.013,5),v,.123*m,(w-.013)*Math.cos(x),(w-.013)*Math.sin(x)).rotation.z=Math.PI/2}for(let _=0;_<5;_++){const x=_*2*Math.PI/5;Gt(p,new Be(.008,.008,.012,6),s,.108*m,Math.cos(x)*.041,Math.sin(x)*.041).rotation.z=Math.PI/2}An(p);for(const _ of[-a,a]){const x=((_<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(_<0?.73:1.06))*m,S=p.clone();S.position.set(x,o,_);const P=new xe;P.position.copy(S.position),P.scale.z=t.zFactor,S.position.set(0,0,0),P.add(S),i.add(P),u.push(S),V(i,f,x+.056*m,o+.032,_+w*.593,.031,.129,.074,.018).rotation.x=-.278}}return u}function b3(i,t,e){const{paint:n,trim:s,light:r}=e,{hatch:o,square:a,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",f=t.id==="ibuki",u=f?n:s,v=f?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=f?.763:d?.888:.766;st(i,u,26,12,(p,y)=>{const w=p*2-1,M=y*2*Math.PI;return[w*g,v+.025*Math.sin(M)+.023*Math.cos(M)+.034*w*w,2.024+(d?.156:.105)*Math.cos(M)-.081*w*w]});for(const p of[-1,1]){const y=f?.735:d?.496:.659;st(i,u,14,9,(w,M)=>{const C=w*2*Math.PI;return[p*(y+(.032+.015*(1-M))*Math.sin(C)+.011*M),J(.834,v+.023,M),1.874+M*.125+(.105-.041*Math.sin(M*Math.PI))*Math.cos(C)]}),V(i,s,p*y,.901,1.885,.13,.036,.273,.017),d&&(st(i,u,10,10,(w,M)=>{const C=2*Math.PI*w;return[p*(g+.018*Math.sin(C)),v-.066+M*.183,1.953+M*.041+Math.cos(C)*(.166+.036*Math.sin(M*Math.PI))]}),f||(V(i,n,p*(g+.017),v+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&V(i,r,0,v+.023,2.182,.394,.019,.021);return}if(o){const d=t.roof-1.432,f=t.rear-1.202;for(const u of[-1,1])V(i,s,u*.55,1.38+d,1.32+f,.103,.082,.235,.034);st(i,n,20,12,(u,v)=>{const g=v*Math.PI*2,m=u*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+f+.145*Math.cos(g)-.054*m*m]}),V(i,r,0,1.401+d,1.524+f,.361,.021,.014)}else if(c||l||h==="lip")st(i,n,30,12,(d,f)=>{const u=d*2-1,v=f*Math.PI*2;return[u*.84,.924+.045*Math.sin(v)+.043*Math.cos(v)-.041*u**4,2.001+.116*Math.cos(v)-.202*u**4]});else{const d=a?1.047:1.063;for(const u of[-1,1])st(i,n,18,9,(v,g)=>{const m=v*Math.PI*2,p=1.831+g*.092,y=.146-.078*Math.sin(Math.PI*g);return[u*(.701+.054*g+.043*Math.sin(m)),J(.84,d,g),p+y*Math.cos(m)]});const f=(u,v)=>{const g=u*2-1,m=v*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};st(i,a?s:n,26,14,f);for(const u of[0,1])st(i,n,14,1,(v,g)=>$0(f(u,v),f(u,0),g));V(i,r,0,d+.043,2.14,.351,.017,.014)}}}function S3(i,t,e,n){const{id:s,wheelRadius:r}=e,{paint:o,trim:a,metal:l,smoke:c,black:h}=n,d=s==="altair",f=s==="zenith",u=s==="astra",v=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,p=f?2.414:v?2.046:2.256,y=d?-2.384:v?-2.129:-2.279,w=Ct(u?1632511:g?16756279:16724036),M=Ct(14811135),C=d?.49:g?-.091:f?-.343:u?-.247:0,T=u?1.049:d?1.268:f?1.078:1.146,R=u?.45:d?.753:f?.507:.683,b=Se([[y,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[p,g?.849:.671]]),_=Se([[y,.598],[-1.753,.847],[-m,.916],[-.12,u?.518:.768],[.674,.665],[m,.939],[p,.816]]),x=(k,Y)=>[_(Y)*k,b(Y)-.078*k*k-.124*k**8,Y];st(t,o,38,59,(k,Y)=>x(2*k-1,J(y,p,Y))),V(t,h,0,.174,0,1.358,.192,p-y-.144,.075);const S=(k,Y,Z=0)=>{const lt=Y-C,ft=Math.max(0,1-(lt/(lt<0?1.27:1.489))**2),Mt=k*1.545;return[(R*Math.sqrt(ft)+Z)*Math.sin(Mt),b(Y)-.121+((T-.596)*ft+Z)*Math.max(0,Math.cos(Mt))**(d?.47:.814),Y]};st(t,c,42,48,(k,Y)=>S(2*k-1,J(-1.24,1.478,Y)+C)),u||st(t,o,24,23,(k,Y)=>S((2*k-1)*(f?.391:.584),C+J(-.236+.164*(2*k-1)**2,.462,Y),.009));const P=b(p),E=Se([[y,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,u?.311:d?.694:.518],[.635,.688],[m,.881],[p,P+.034]]),A=Se([[y,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,u?.836:.906],[m,1.044],[p,.94]]);for(const k of[-1,1]){const Y=(j,W)=>{const Q=j*Math.PI*.5,_t=u||f?.228:.35;return[k*(A(W)-_t*(1-Math.sin(Q))),E(W)-.077*(1-Math.cos(Q))-.082*(1-Math.cos(Q))**4,W]};st(t,o,24,78,(j,W)=>Y(2*j-1,J(y,p,W))),st(t,a,34,3,(j,W)=>{const Q=J(y,p,j);return wt(Y(-1,Q),-k*.069*W,-.335*W)});const Z=r+.043,lt=(j,W)=>[k*(A(j)-.026*(1-W)),W,j];for(const[j,W,Q]of[[y,-m-Z,0],[-m-Z,-m+Z,-m],[-m+Z,m-Z,0],[m-Z,m+Z,m],[m+Z,p,0]]){const _t=(Dt,bt)=>{const Ht=J(j,W,Dt),ve=Q?r+Math.sqrt(Math.max(0,Z*Z-(Ht-Q)**2)):.096,O=Y(1,Ht);return[O[0]-k*(Q?0:.12)*(1-bt)*(.42+Math.sin(bt*2.9)),J(ve,O[1],bt),Ht]};st(t,Q||d?o:a,46,9,_t),Q?(ht(t,a,44,.011,Dt=>_t(Dt,0)),st(t,h,44,2,(Dt,bt)=>wt(_t(Dt,0),-k*.219*bt))):(st(t,o,25,4,(Dt,bt)=>wt(_t(Dt,bt*.146),k*.037*(1-bt),.01)),ht(t,u?w:l,22,.008,Dt=>wt(_t(Dt,.059),k*.044)))}st(t,o,32,12,(j,W)=>{const Q=J(-.928,.953-.417*(1-W),j);return[k*(A(Q)-(.035+.207*(1-j)*Math.sin(Math.PI*W))*(1-W*.28)),J(.168,E(Q)-.073,W),Q]});for(let j=0;j<(u?2:4);j++)ht(t,a,12,.014,W=>lt(.51+j*.063+.138*W,.222+.287*W));ht(t,o,36,u?.016:.025,j=>S(k*(.621+.251*j),C-.104-.892*j,.009)),ht(t,o,33,.036,j=>S(k*(.476+.412*j),C+.433+.571*j,.021)),u||(ht(t,a,13,.017,j=>[k*(.579+.297*j),.682+.187*j,C-.566-.083*j]),V(t,o,k*.921,.86,C-.658,.174,.064,.131,.026));const ft=(j,W)=>[k*(.143+.781*j),.123+W*(.253+.065*j),y+.163*j**3+.07*W];st(t,a,18,6,ft),ht(t,o,25,.038,j=>ft(j,1)),ht(t,a,25,.038,j=>ft(j,0));for(let j=0;j<(g?3:2);j++){const W=Q=>wt(Y(J(-.642,.676,Q),y+.072+.072*j+.158*Q),0,.012);ht(t,h,14,.032,W),ht(t,M,14,.013,Q=>wt(W(Q),0,.021,-.015))}ze(t,8972287,k*.702,.542,y-.017,.901,.226,.591);for(let j=0;j<5;j++)ht(t,a,11,.013,W=>wt(Y(J(-.534,.24,W),-m-.141+j*.07),0,.006));const Mt=(j,W)=>[k*j*.947,.122+W*(P-.117-.056*j**7),p-.016*j+.013*Math.sin(W*Math.PI)];st(t,a,24,8,Mt),st(t,h,21,6,(j,W)=>wt(Mt(j*.91,.083+W*.578),0,0,.008)),ht(t,o,24,.036,j=>Mt(j,1));for(let j=0;j<6;j++){const W=k*(.089+j*.151);V(t,a,W,.233,p+.011,.018,.272,.242).rotation.x=.212}const Wt=(j,W)=>{const Q=J(u?.022:d?.273:f?.169:.358,.943,j),_t=g?.071*Math.sin(j*Math.PI*2):d?.06*j:f?.133*Math.abs(j-.58):u?.1*j**6:-.041*j;return[k*Q,P-.127+_t-W*.047,p+.056-.022*j]};for(let j=0;j<(v?3:d?2:1);j++)ht(t,h,21,.033,W=>Wt(W,j)),ht(t,n.light,21,.019,W=>wt(Wt(W,j),0,0,.022)),ht(t,Ct(16757908),20,.006,W=>wt(Wt(W,j),0,0,.039));if((u||f)&&ht(t,n.light,13,.016,j=>[k*(.949-.114*j),P-.027-.378*j,p+.048]),ze(t,16716043,k*.65,P-.112,p+.157,.912,.382,.617),f||v||u){const j=f?1.114:u?.867:.963;V(t,a,k*.59,(P+j)/2,p-.183,.035,j-P+.024,.126).rotation.x=.278,V(t,o,k*.485,j,p-.149,.974,.036,.226,.015).rotation.x=-.093,V(t,a,k*.97,j+.027,p-.138,.024,.148,.297,.009)}else ht(t,o,25,.048,j=>[k*j*.937,P+.036*j*j,p-.027]);for(const j of d||f?[-.062,.062]:[0]){const W=[k*(u?.101:g?.709:.528)+j,u?.463:.324,p+.068];Gt(t,new Be(.061,.061,.157,20),l,...W).rotation.x=Math.PI/2,Gt(t,new on(.051,20),h,W[0],W[1],W[2]+.08)}}for(let k=0;k<10;k++)V(t,a,0,.281+k*.022,p+.019,.696,.014,.035);const D=Ct(16777215,ge(512,80,k=>{k.fillStyle="#0a0e16",k.fillRect(0,0,512,80),k.fillStyle="#e7f7ff",k.font="italic bold 64px Arial",k.textAlign="center",k.fillText(e.name,256,65,484)}));return Ae(t,D,0,u?.302:.395,p+.045,.436,.076),{wheels:ad(i,{id:s,design:{rims:[g?-5:d?12:u?6:f?-8:5,u?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},n),pipes:{x:u?.101:g?.709:.528,y:u?.463:.324,twin:!0,z:p+.253},indicators:[]}}function w3(i,t,e,n,s){const{paint:r,black:o,metal:a,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",f=e==="blower",u=f||e==="ssk",v=Ct(u?7618600:3743259),g=Ct(16772031),m=a,p=u?-2.036:c?-1.754:-1.889,y=u?1.935:c?2.02:2.23,w=h?1.301:c?.877:f?1.212:d?1.047:1.083,M=u?.647:c?.464:.517,C=Se([[p,.333],[-.483,.404],[-.014,M],[.933,M],[y-.23,u?.529:.242],[y,u?.503:.045]]),T=Se([[p,w],[-.42,w+.019],[.012,u?1.056:.982],[.798,u?.885:.837],[1.139,.962],[y,u?.869:.642]]),R=(_,x)=>[C(_)*Math.sin(x),.285+(T(_)-.285)*Math.max(0,Math.cos(x))**(h?.32:c?.62:.482),_];for(const[_,x,S]of[[p,.006,0],[.006,.953,1],[.953,y,0]])for(const P of[-1,1])st(i,r,16,32,(E,A)=>R(J(_,x,A),P*J(S?1.059:0,Math.PI/2,E))),S&&ht(i,v,16,.022,E=>R(J(_,x,E),P*1.059));V(i,l,0,.266,.022,M*1.83,.118,3.37,.032);for(const[_,x]of[[p,w],[.007,.963],[.948,.886],[y,T(y)]])st(i,_===p||_===y?r:l,28,3,(S,P)=>{const E=R(_,Math.PI*(S-.5));return[E[0],J(.285,Math.min(x,E[1]),P),_]});const b=_=>[.31*Math.sin(_),.317+(w-.349)*Math.max(Math.cos(_),0)**(c?.468:.23),p-.061];st(i,o,40,4,(_,x)=>{const S=b(Math.PI*(_-.5));return[S[0],J(.313,S[1],x),S[2]]}),ht(i,m,44,.032,_=>b(Math.PI*(_-.5)));for(let _=-17;_<=17;_++){const x=b(Math.asin(_*.055))[1]-.316;V(i,m,_*.01705,.317+x/2,p-.068,.004,x,.01)}V(i,m,0,.312,p-.065,.664,.04,.055,.012),V(i,m,0,w+.029,p+.021,.101,.064,.081,.014),V(i,v,0,.519,.536,M*1.56,.174,.657,.044),V(i,v,0,.732,.798,M*1.69,.458,.154,.059).rotation.x=.164;for(let _=-4;_<=4;_++)V(i,v,M*.169*_,.752,.746,M*.159,.413,.081,.034).rotation.x=.164;for(const _ of[-1,1]){for(const E of[-s,s]){Gt(i,new Be(.045,.045,1.536,12),l,0,n,E).rotation.z=Math.PI/2;for(let A=0;A<3;A++)ht(i,a,14,.013,D=>[_*.599,.31+.11*Math.sin(Math.PI*D)+A*.022,E+(.5-D)*.892]);if(u){for(const A of[-1,1])ht(i,a,5,.013,D=>[_*(.437+.333*D),.338+.471*D,E+A*.251*D]);st(i,f?r:l,12,32,(A,D)=>{const F=J(-.54,3.49,D),G=n+.086+.021*Math.sin(Math.PI*A);return[_*(.593+.278*A),n+G*Math.sin(F),E+G*Math.cos(F)]})}}const x=u?1.299:1.134;!h&&!d&&(V(i,t.window,_*M*.438,1.031+(x-1.031)/2,.017,M*.879,x-1.031,.022).rotation.x=.193,V(i,a,_*M*.438,x,.044,M*.9,.018,.022),V(i,a,_*M*.882,1.031+(x-1.031)/2,.017,.021,x-1.012,.022).rotation.x=.193);for(let E=0;E<21;E++){const A=p+.22+.047*E;ht(i,l,5,.009,D=>{const[F,G,k]=R(A-.053*D,_*(.82+.527*D));return[F+_*.006,G+.005,k]})}for(const E of[p+.124,-.497])ht(i,v,17,.016,A=>R(E,_*A*Math.PI/2));u&&(Gt(i,new Be(.151,.141,.212,24),a,_*.521,.824,p-.023).rotation.x=Math.PI/2,Gt(i,new on(.125,24),g,_*.521,.824,p-.131),ze(i,16768664,_*.521,.824,p-.15,.581,.438,.42),V(i,a,_*.528,.584,p+.016,.024,.473,.025),V(i,r,_*.614,.285,.073,.433,.044,1.92,.022));const S=u?.423:.184,P=y-(u?.009:.116);V(i,a,S*_,.456,P,.104,.118,.171,.034),Gt(i,new Be(.048,.048,.048,18),t.light,S*_,.456,P+.092).rotation.x=Math.PI/2,ze(i,16388900,S*_,.455,P+.156,.497,.352,.756)}for(let _=0;_<(c?2:4);_++){const x=-1.026+_*.183;ht(i,m,15,h?.058:.039,S=>[-.321-.323*Math.sin(S*Math.PI/2),J(w*.77,.331,S*S),x+.292*S*S])}Gt(i,new Be(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Gt(i,new on(.058,20),o,-.656,.329,1.798);for(let _=0;_<19;_++)Gt(i,new qn(.072,.006,4,16),l,-.656,.329,.046+.043*_);if(u){for(const _ of[.291,.345])Gt(i,new qn(_,.073,8,36),l,0,.766,2.033);Gt(i,new qn(.241,.026,8,36),a,0,.766,2.061);for(let _=0;_<24;_++)V(i,a,0,.766,2.062,.481,.006,.008).rotation.z=_*Math.PI/24;V(i,v,0,.766,2.11,.082,.841,.02),V(i,a,0,.766,2.121,.128,.084,.03)}else{const _=h?"76":c?"35":"09",x=Ct(16777215,ge(128,128,S=>{S.fillStyle="#efe9d9",S.fillRect(0,0,128,128),S.fillStyle="#171918",S.font="bold 77px Arial",S.textAlign="center",S.fillText(_,64,91)}));for(const S of[-1,1])Gt(i,new on(.169,32),x,S*(M+.008),.513,.471).rotation.set(0,S*Math.PI*.5,0);ht(i,a,33,.009,S=>R(J(.958,y,S),0))}if(f){V(i,a,0,.371,-2.19,.572,.238,.337,.044);for(let _=0;_<18;_++)V(i,l,_*.03-.253,.384,-2.361,.009,.186,.012);for(const _ of[-1,1])ht(i,a,12,.048,x=>[_*(.196+.267*x),.37+.292*x,-2.251+.417*x*x])}}function T3(i,t){const{paint:e,metal:n,window:s,trim:r,black:o}=t,a=Ct(12596006),l=Se([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;st(i,e,42,64,(h,d)=>{const f=J(-2.39,2.257,d),u=l(f),v=2*Math.PI*h;return[u*Math.cos(v),c(f)+u*Math.sin(v)*.922,f]}),Gt(i,new En(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),ht(i,n,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),V(i,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const f=d+.129;Gt(i,new En(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),V(i,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const u=f+.776;Gt(i,new Be(.112,.121,.166,32),n,h*.727,.46,u).rotation.x=Math.PI/2,Gt(i,new on(.095,32),d>0?t.light:r,h*.727,.46,u+.084),d>0&&ze(i,16722450,h*.727,.46,u+.142,.739,.56,.84),ht(i,a,26,.014,v=>[h*.727,.458+.33*Math.sin(v*Math.PI),f+.853*Math.cos(v*Math.PI)])}st(i,e,16,5,(d,f)=>[h*J(.286,1.097,d),.611+.127*d+.058*Math.sin(f*Math.PI),J(-.074+.619*d,1.319+.015*d,f)]),ht(i,n,23,.016,d=>[h*J(.286,1.097,d),.611+.127*d,-.074+.619*d]),st(i,e,4,13,(d,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*d),.874+f*.862,J(.875+f*.957,2.122+.087*f,d)]),st(i,a,8,2,(d,f)=>[h*.022,1.529+.047*f,J(1.596+.053*f,2.188+.006*f,d)]);for(let d=0;d<12;d++)V(i,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Gt(i,new qn(d,.026,10,40),n,0,c(h),h),Gt(i,new on(d,40),o,0,c(h),h);for(let u=0;u<27;u++){const v=u*Math.PI*2/27;V(i,r,.135*Math.cos(v),c(h)+.135*Math.sin(v),h+.009*f,.171,.011,.017).rotation.z=v+.272}Gt(i,new En(.077,16,10),n,0,c(h),h),f===1&&(Gt(i,new qn(.213,.014,6,40),a,0,c(h),h+.021),ze(i,16733978,0,c(h),h+.165,.598,.565,.456))}}function E3(i,t){const{metal:e,paint:n,trim:s,smoke:r,black:o}=t,a=Ct(16772537),l=Ct(16721944);function c(M,C,T,R,b,_,x){const S=Gt(i,new En(1,24,16),M,C,T,R);return S.scale.set(b,_,x),S}const h=Se([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Se([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(M,C)=>[h(C)*Math.sin(M),.22+(d(C)-.22)*Math.pow(Math.max(0,Math.cos(M)),.638),C];st(i,n,39,81,(M,C)=>f((M-.5)*Math.PI,J(-2.19,2.353,C))),st(i,n,32,4,(M,C)=>{const T=f((M-.5)*Math.PI,-2.19);return[T[0]*C,J(.49,T[1],C),-2.19]}),V(i,o,0,.208,.03,.898,.095,3.88,.039);const u=Se([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),v=Se([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(M,C,T=0)=>{const R=M*1.52,b=d(C)-.169;return[(v(C)+T)*Math.sin(R),b+(u(C)-b+T)*Math.max(0,Math.cos(R))**.661,C]};st(i,n,46,52,(M,C)=>g(2*M-1,J(-.27,2.191,C)));const m=M=>{st(i,r,23,14,M);for(const C of[0,1])ht(i,e,18,.009,T=>M(C,T)),ht(i,e,18,.009,T=>M(T,C))};for(const M of[-1,1]){m((x,S)=>g(M*(.011+.649*x-.027*x*(2*S-1)**6),J(-.228+.172*x**2,.058+.15*x**2,S),.011)),m((x,S)=>g(M*(.699+.222*S+.044*(2*x-1)**6*(1-2*S)),J(.216-.221*S+.039*(1-2*S)**6,.816+.246*S-.066*(1-2*S)**4,x),.011));const C=(x,S)=>g(M*(.258+.175*Math.cos(x)*S),1.393+.215*Math.sin(x)*S-.069*Math.cos(x)*S,.014);st(i,r,35,6,(x,S)=>C(x*Math.PI*2,S)),ht(i,e,34,.011,x=>C(2*Math.PI*x,1));const T=Se([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),R=Se([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),b=(x,S)=>[M*(.71+R(S)*Math.sin(x)),.164+(T(S)-.164)*Math.max(0,Math.cos(x))**.696,S];for(const[x,S,P]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])st(i,n,26,P?44:Math.ceil(19*(S-x)),(E,A)=>{const D=J(x,S,A),F=P?.365+Math.sqrt(Math.max(0,.405**2-(D-P)**2)):.164,G=Math.acos(Math.min(1,((F-.164)/(T(D)-.164))**(1/.696)));return b(J(-Math.PI/2,G,E),D)});for(const x of[-2.29,2.224])st(i,n,24,3,(S,P)=>{const E=b(Math.PI*(S-.5),x);return[E[0],J(.17,E[1],P),x]});const _=x=>{const S=-1.505+.405*Math.cos(x*Math.PI),P=.365+.405*Math.sin(x*Math.PI),E=Math.acos(Math.min(1,((P-.164)/(T(S)-.164))**(1/.696)));return b(E,S)};ht(i,e,36,.009,_),st(i,o,36,2,(x,S)=>wt(_(x),-M*.255*S,-.012*S));for(const[x,S]of[[-2.28,-.27],[.628,2.19]])ht(i,n,42,.012,P=>b(0,J(x,S,P))),ht(i,e,42,.004,P=>wt(b(0,J(x,S,P)),0,.011));Gt(i,new on(.405,42),o,M*.594,.365,-1.505).rotation.y=M*Math.PI/2;for(const x of[-1.91,-1.1])st(i,o,3,2,(S,P)=>[M*J(.526,.923,S),.149+.229*P,x]);ht(i,s,56,.004,x=>{const S=2*Math.PI*x,P=1.454+.416*Math.cos(S),E=.437+.262*Math.sin(S),A=Math.acos(Math.min(1,((E-.164)/(T(P)-.164))**(1/.696)));return wt(b(A,P),M*.004)});for(let x=0;x<25;x++){const S=-1.476+.041*x;ht(i,s,6,.008,P=>wt(f(M*(.648+.603*P),S-.083*P),M*.004,.004))}ht(i,e,28,.01,x=>wt(f(M*.572,J(-2.18,-.255,x)),M*.005,.004));for(const x of[.056,.94])ht(i,s,14,.005,S=>wt(f(M*J(.68,1.531,S),x+.081*S),M*.004));V(i,e,.67*M,.759,.859,.034,.026,.132,.012),V(i,e,.718*M,.211,.051,.294,.025,.875,.01),c(e,M*.448,.715,-1.978,.16,.16,.264),c(o,M*.448,.715,-2.121,.15,.15,.081),c(a,M*.448,.715,-2.17,.127,.127,.052),Gt(i,new qn(.137,.014,8,30),e,M*.448,.715,-2.17);for(let x=-6;x<=6;x++){const S=x*.017,P=Math.sqrt(.122**2-S*S);ht(i,e,8,.0016,E=>[M*.448+S,.715+P*(2*E-1),-2.17-.052*Math.sqrt(1-(S*S+(P*(2*E-1))**2)/.127**2)])}ze(i,16769706,M*.448,.715,-2.266,.617,.557,.514),c(e,.713*M,.455,2.178,.073,.076,.068),c(l,.713*M,.455,2.223,.056,.058,.048),c(Ct(16750192),.713*M,.455,2.261,.032,.033,.015),ze(i,16718089,.713*M,.455,2.324,.649,.517,.711),V(i,e,M*.701,.258,2.27,.416,.045,.056,.019),V(i,e,M*.69,.268,-2.32,.491,.042,.061,.019)}const p=M=>[0,(M<-.27||M>2.191?d(M):Math.max(d(M),u(M)))+.004,M],y=M=>.019+.046*Math.exp(-((M-1.59)**2)*2.41);for(const M of[-1,1])st(i,n,108,3,(C,T)=>{const R=J(-2.184,2.349,C),b=p(R);return[M*(.012-.007*T),b[1]-.014+T*(y(R)+.014),R]});ht(i,e,108,.006,M=>{const C=J(-2.184,2.349,M);return wt(p(C),0,y(C))});for(let M=0;M<80;M++){const C=-2.126+.056*M;C>-.25&&C<.1||Gt(i,new ql(.013),e,0,p(C)[1]+y(C)*.55,C).scale.set(1.37,.71,.71)}const w=M=>[.257*Math.sin(M),.528+.378*Math.cos(M),-2.249];st(i,o,44,3,(M,C)=>{const T=w(2*Math.PI*M);return[T[0]*C,J(.528,T[1],C),T[2]]}),ht(i,e,48,.024,M=>w(2*M*Math.PI));for(let M=-15;M<=15;M++){const C=M*.016;V(i,e,C,.528,-2.256,.005,.731*Math.sqrt(1-(C/.257)**2),.009)}V(i,e,0,.545,-2.27,.022,.716,.023,.007)}function A3(i,t,e,n,s){const{metal:r,paint:o,trim:a,black:l,smoke:c,window:h}=t,d=Ct(14094631),f=Ct(16774614),u=Ct(15499540),v=a,g=Ct(e?3223610:12340512),m=e?1.126:1.225,p=e?2.055:2.156,y=e?.352:.361,w=Se(e?[[-p,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[p,.804]]:[[-p,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[p,.796]]),M=Se(e?[[-p,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[p,.865]]:[[-p,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[p,.816]]),C=E=>M(E)-(e?.092:.099),T=(E,A)=>[w(A)*E,M(A)-.022*E*E-(e?.07:.077)*E**16,A];st(i,o,40,63,(E,A)=>T(E*2-1,J(-p,p,A))),V(i,l,0,.151,0,1.418,.084,p*1.86,.036);for(const E of[-1,1]){const A=(F,G,k=0)=>[E*(w(F)+k-.223*Math.max(0,C(F)-G)**2),G,F],D=(F,G,k)=>{const Y=ft=>k?.311+Math.sqrt(Math.max(0,y**2-(ft-k)**2)):.135+.095*Math.max(0,Math.abs(ft)-1.59),Z=(ft,Mt)=>{const Wt=J(F,G,ft);return A(Wt,J(Y(Wt),C(Wt),Mt))},lt=k?50:25;if(st(i,e?v:o,lt,10,Z),k){for(let ft=0;ft<(e?11:3);ft++){const Mt=W=>{const Q=J(F,G,W);return A(Q,C(Q)-ft*(e?.021:.023),.009)},Wt=ft===0?e?d:a:e?o:a;let j=-1;for(let W=0;W<=36;W++){const Q=Mt((W+.5)/36);if(W<36&&Q[1]>Y(Q[2])+.006)j<0&&(j=W);else if(j>=0){const _t=j;ht(i,Wt,Math.max(2,W-_t),ft===0?.014:e?.007:.01,Dt=>Mt(J(_t,W,Dt)/36)),j=-1}}}ht(i,o,lt,.014,ft=>wt(Z(ft,0),E*.004)),st(i,l,lt,2,(ft,Mt)=>wt(Z(ft,0),-E*.241*Mt,-Mt*.018));for(const ft of[F,G])ht(i,o,6,.013,Mt=>A(ft,.136+.176*Mt,.004)),st(i,l,4,1,(Mt,Wt)=>wt(A(ft,.133+.178*Mt),-E*.212*Wt))}else{for(let ft=0;ft<(e?10:2);ft++)ht(i,e?o:ft?a:l,28,e?.007:.011,Wt=>{const j=J(F,G,Wt);return A(j,C(j)-.02-ft*(e?.021:.027),.008)});ht(i,e?d:a,30,.014,ft=>{const Mt=J(F,G,ft);return A(Mt,C(Mt)-.002,.009)}),ht(i,a,23,.018,ft=>wt(Z(ft,0),E*.003))}};if(D(-p,-m-y,0),D(-m-y,-m+y,-m),D(-m+y,m-y,0),D(m-y,m+y,m),D(m+y,p,0),e)for(let F=0;F<6;F++)ht(i,a,13,.008,G=>wt(T(E*(.091+G*.529),-1.862+F*.039+.029*G),0,.005));else{for(const F of[-.789,.487])ht(i,a,12,.005,G=>A(F-.05*Math.sin(Math.PI*G),J(.165,.65,G),.006));for(let F=0;F<6;F++)ht(i,l,9,.014,G=>A(.531+F*.037+.054*G,.298+.25*G,.006));ht(i,r,6,.013,F=>A(.236+.135*F,.553,.018)),ht(i,a,28,.005,F=>{const G=F*2*Math.PI,k=Y=>Math.sign(Y)*Math.abs(Y)**.31;return wt(T(E*(.696+.154*k(Math.cos(G))),-1.969+.116*k(Math.sin(G))),0,.004)});for(let F=0;F<7;F++)ht(i,a,10,.012,G=>wt(T(E*(.123+.271*G),-1.918+F*.046+.028*G),0,.004));V(i,a,E*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,V(i,o,E*.91,.775,-.731,.158,.074,.119,.031),V(i,c,E*.923,.78,-.675,.117,.049,.012,.006)}}V(i,a,0,.732,-.687,1.265,.076,.4,.035);for(const E of[-1,1])V(i,g,E*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,V(i,g,E*.328,.965,.185,.282,.116,.102,.044);Gt(i,new qn(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const R=e?-1.46:-1.317,b=e?1.976:2.055,_=Se(s?[[R,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[b,.81]]:e?[[R,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[b,.832]]:[[R,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[b,.81]]),x=Se(e?[[R,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[b,.57]]:[[R,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[b,.649]]),S=(E,A,D=0)=>{const F=M(A)-.05;return[(x(A)+D)*Math.sin(E*1.56),F+(_(A)-F+D)*Math.max(0,Math.cos(E*1.56))**(e?.834:.447),A]};if(st(i,a,32,2,(E,A)=>[J(-.754,.754,E),.679,J(-.851,.53,A)]),s)for(const E of[-1,1])st(i,c,27,6,(A,D)=>{const F=J(-.79+.173*(1-D),.79-.184*(1-D),A);return[E*(w(F)+.015-.027*(1-D)),J(.273,C(F)-.028,D),F]}),V(i,r,E*.859,.238,0,.054,.033,1.314),V(i,r,E*.353,.921,.789,.418,.356,.166,.066);const P=(E,A,D)=>{st(i,D,42,36,(F,G)=>S(2*F-1,J(E,A,G)))};P(R,.391,h),P(.391,s?1.032:b,s?h:e?c:o),s&&P(1.032,b,o);for(const E of[-1,1])if(ht(i,l,38,.019,A=>S(E*.892,J(R,.556,A),.01)),s){st(i,o,18,13,(A,D)=>S(E*A*.71,J(-.293+.161*A*A,1.074,D),.012));for(const A of[-.17,1.027])ht(i,r,21,.019,D=>S(E*(.701+.249*D),A+(A<0?-.708*D:.392*D),.016));ht(i,r,41,.02,A=>S(E*.701,J(-.129,1.052,A),.013)),ht(i,r,18,.013,A=>S(E*(.712+.215*A),.28,.016));for(let A=0;A<3;A++)V(i,f,E*(.124+A*.201),.429,-p-.026,.182,.079,.037,.014)}else if(e){ht(i,l,28,.013,A=>S(E*.839*A,.411,.009));for(let A=0;A<7;A++)ht(i,o,22,.014,D=>S(E*J(.676,.929,D),.621+.089*A+.103*D,.011))}else{st(i,o,34,13,(A,D)=>S(E*.698*A,J(-.245+.26*A*A,.512,D),.009)),ht(i,a,32,.022,A=>S(E*.719*A,-.252+.271*A*A,.012)),ht(i,a,13,.023,A=>S(E*J(.716,.901,A),.004-.931*A,.011)),ht(i,o,12,.03,A=>S(E*J(.651,.972,A),.39-.056*A,.013)),st(i,a,15,12,(A,D)=>S(E*J(.693,.974,D),J(.537,1.699-.264*D,A),.008));for(let A=0;A<14;A++)st(i,o,1,8,(D,F)=>S(E*J(.69,.959,F),.53+(.078*A+.031*D)*(1-.18*F),.021))}if(s){st(i,l,24,14,(E,A)=>S((E-.5)*1.495,1.047+.938*A,.011));for(let E=0;E<5;E++)for(let A=0;A<9;A++)ht(i,r,6,.011,D=>{const F=2*Math.PI*D;return S((A-4)*.148+E%2*.074+.077*Math.sin(F),1.172+E*.169+.107*Math.cos(F),.025)})}else{st(i,a,24,22,(E,A)=>S((E-.5)*(e?1.013:1.176),J(.538,b-.196,A),.009));for(let E=0;E<13;E++)st(i,e?a:r,24,2,(A,D)=>S((A-.5)*(e?1.026:1.18),.548+(.085*E+.045*D)*(b-.823),.018+.019*D));e||ht(i,o,33,.025,E=>S(0,J(.489,1.943,E),.035))}for(const E of[-1,1]){const A=E*p;st(i,e?v:o,36,13,(D,F)=>[(2*D-1)*J(w(A)-.051,w(A),F),J(.164,T(2*D-1,A)[1],F),A])}V(i,a,0,.275,-p-.009,1.321,.158,.033,.012),V(i,l,0,.264,-p-.028,.696,.103,.026,.008),V(i,l,0,.311,p+.006,1.481,.223,.032,.012);for(let E=-6;E<=6;E++)V(i,a,E*.099,.274,p+.046,.012,.169,.089);for(const E of[-1,1])V(i,f,E*.487,.293,-p-.033,.251,.061,.023,.008),V(i,u,E*.63,.293,-p-.034,.023,.057,.024),ze(i,16770744,E*.487,.29,-p-.065,.501,.241,.49);if(s){V(i,r,0,.623,p+.024,1.595,.217,.055,.015),V(i,a,0,.631,p+.058,1.544,.177,.035,.009);for(const E of[-1,1])for(let A=0;A<3;A++){const D=E*(.382+A*.147);Gt(i,new Be(.083,.083,.052,6),r,D,.635,p+.076).rotation.x=Math.PI/2,Gt(i,new on(.067,6),A===2?u:t.light,D,.635,p+.104),Gt(i,new on(.032,6),f,D,.635,p+.108)}V(i,r,0,.392,p+.036,1.63,.061,.096,.022)}else if(e){V(i,o,0,.73,p+.008,1.602,.219,.047,.023),V(i,a,0,.596,p+.025,1.576,.144,.053,.019);for(let E=0;E<4;E++){V(i,E===3?f:d,0,.548+E*.031,p+.052,1.51,.018,.009);for(const A of[-1,1])V(i,E===3?u:t.light,A*.565,.548+E*.031,p+.058,.365,.016,.006)}for(let E=0;E<6;E++)V(i,o,0,.692+.022*E,p+.03,1.562,.009,.016);V(i,o,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const E of[-1,1])V(i,a,E*.657,.848,1.926,.066,.077,.153)}else{V(i,a,0,.606,p+.007,1.547,.432,.03,.014),V(i,a,0,.651,p+.021,1.284,.298,.018,.009),V(i,d,0,.554,p+.032,1.276,.105,.021,.009);for(let E=0;E<7;E++)V(i,l,0,.646+.022*E,p+.036,1.205,.014,.013);n.push(Ct(16722454),Ct(6566156),Ct(409385));for(const E of[-1,1]){V(i,r,.739*E,.609,p+.023,.171,.446,.068,.019),V(i,l,.739*E,.609,p+.056,.142,.419,.033,.01);for(let A=0;A<9;A++){const D=n[Math.floor(A/3)];V(i,D,.739*E,.436+.043*A,p+.073,.121,.036,.014,.005)}}}}function R3(i){return i.chassis.wheelbase/2}function kh(i,t,e){const n=t.year<1935,s=t.year<=1935,r=t.id==="hpx",o=t.wheelRadius,a=s?.085:.113,l=s?.253:r?.213:.19,c=Ct(1513501),h=Ct(10977349),d=t.id==="aerolithe"?-.054:0,f=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],u=[];for(const v of[-1,1]){const g=new xe,m=(p,y)=>{const w=y.map(([M,C])=>new Pt(C,v*M));Gt(g,new Ca(w,40),p).rotation.z=-Math.PI*.5};if(m(c,[[-a,l],[-a,o-.035],[-a*.86,o-.009],[-a*.62,o],[a*.62,o],[a*.86,o-.01],[a,o-.044],[a+.002,l+.012],[a-.008,l]]),m(e.trim,[[a-.005,o-.067],[a+.004,o-.065],[a+.004,l+.025],[a-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[a-.015,l-.019],[a,l-.012],[a,l],[a-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[a+.005,.03],[a+.006,.12],[a,l-.017],[a-.018,l-.018]]);for(let p=0;p<24;p++){const y=p*Math.PI/12;V(g,e.trim,v*(a+.005),.161*Math.cos(y),.161*Math.sin(y),.004,.036,.015).rotation.x=y+.2}}else{const p=s&&(!n||t.year>1924),y=p?30:n&&t.id!=="t35"?12:8;for(let w=0;w<y;w++){const M=2*Math.PI*w/y;if(p)for(const C of[-1,1])ht(g,e.metal,2,.0031,T=>[v*J(.068+.019*C,.046,T),J(.045*Math.cos(M+.9*C),.237*Math.cos(M),T),J(.045*Math.sin(M+.9*C),.237*Math.sin(M),T)]);else{const C=Math.cos(M),T=Math.sin(M);V(g,n?e.paint:h,(n?.046:.073)*v,.109*C,.109*T,.06,n?.234:.159,n?.029:.039,.009).rotation.x=M,n||(V(g,e.metal,.104*v,.102*C,.102*T,.003,.147,.012).rotation.x=M)}}}if(m(e.metal,[[a-.04,.054],[a,.05],[a+.019,.035],[a+.022,0]]),s)for(let p=0;p<2;p++)V(g,e.metal,v*(a+.018),0,0,.02,.018,.134,.008).rotation.x=p*Math.PI/2+.24;An(g);for(const p of f){const y=new xe,w=g.clone();y.position.set(v*(s?.733:r?.743:.759),o,p),i.add(y),y.add(w),u.push(w)}}return u}function C3(i,t,e,n){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const u=e.id==="firebird";return u?T3(t,n):w3(t,n,e.id,e.wheelRadius,R3(e)),{wheels:kh(i,e,n),pipes:{x:u?0:-.656,y:u?.702:.329,twin:!1,z:u?2.41:1.942},indicators:[]}}const o=Ct(16777215,ge(512,128,u=>{u.fillStyle="#101623",u.fillRect(0,0,512,128),u.fillStyle="#eceee9",u.textAlign="center",u.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",u.fillText(e.name,256,94,454)})),a=[];s?E3(t,n):A3(t,n,r,a,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];V(t,n.metal,0,l,c,h+.014,h*.25+.012,.026,.009),Ae(t,o,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const u of[-1,1]){const v=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[u*d+g,f,v];Gt(t,new Be(.049,.049,.29,20),n.metal,...m).rotation.x=Math.PI*.5,Gt(t,new on(.041,20),n.black,m[0],f,v+.146)}s||ze(t,16717830,u*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:kh(i,e,n),pipes:{x:d,y:f,twin:!0},indicators:a}}function P3(i){const t=ge(384,192,e=>{const n=e.createLinearGradient(0,0,0,192);n.addColorStop(0,"#90969f"),n.addColorStop(.19,"#fcfff6"),n.addColorStop(1,"#b5c5cb"),e.fillStyle=n,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(i.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(i.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Ct(16777215,t)}function L3(i){return Ct(16777215,ge(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((o,a)=>e.addColorStop(a/5,o)),t.fillStyle=e,t.fillRect(0,0,768,256);function n(o,a,l,c,h,d="red"){const f=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(o-l/2,a-c/2,l,c,h),t.clip();const u=t.createLinearGradient(0,a-c*.5,0,a+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>u.addColorStop(m/4,g)),t.fillStyle=u,t.fillRect(o-l/2,a-c/2,l,c);for(let g=0;g<l;g+=9)t.fillStyle="#1612255e",t.fillRect(o-l/2+g,a-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(o-l/2+g+3,a-c/2,1.7,c);t.restore();return}for(const[u,v]of[39,23,12,4].entries())t.shadowBlur=v,t.fillStyle=t.shadowColor=f[u],t.beginPath(),t.roundRect(o-l/2+u*3,a-c/2+u*3,l-u*6,c-u*6,h),t.fill();t.shadowBlur=0}const s=Ql[i]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const o=s==="box"?2:s==="slat"?1:4;for(let a=0;a<o;a++){const l=553/o;n(52+l*(a+.5),100,l-19,s==="slat"?60:105,9)}n(672,119,103,157,9,"amber"),n(148,199,203,40,8,"white"),n(433,199,317,40,6)}else if(s==="bar"){for(const o of[62,138,205])n(345,o,578,38,9);n(693,111,62,133,6,"amber")}else if(s==="tower"){n(381,51,605,57,8,"amber");for(let o=0;o<3;o++)n(381,106+42*o,615,36,11);n(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let o=function(a){t.beginPath();for(const[l,c]of a)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const a of[0,1])o([[712,49+a*73],[273,49+a*73],[79,94+a*73],[262,135+a*73],[528,135+a*73]]);else if(s==="matrix"){o([[50,64],[626,64],[721,140]]);for(let a=0;a<5;a++)o([[121+a*115,129],[187+a*115,197]])}else if(s==="sport"){o([[15,133],[193,133],[323,52],[716,52]]);for(let a=0;a<3;a++)o([[336+131*a,193],[435+a*131,104]])}else s==="blade"?o([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(o(Array.from({length:28},(a,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),n(491,122,243,33,6,"white"))}else if(s==="triple"){for(let o=0;o<3;o++)n(133+241*o,108,186,141,68,o===1?"white":"red");n(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||i==="kagero"||i==="homura"){const o=s==="oval"||i==="homura";for(const[a,l,c,h]of o?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(a-6,l-4,0,a,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),t.save(),t.translate(a,l),t.scale(1,h/c),t.translate(-a,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(a,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const u=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(a+Math.cos(u)*c*.49,l+Math.sin(u)*c*.49),t.lineTo(a+Math.cos(u)*c*.96,l+Math.sin(u)*c*.96),t.stroke()}t.restore()}o||(n(694,85,85,88,16,"amber"),n(694,168,85,55,12,"white"))}else if(i==="hakurei"){for(let o=0;o<3;o++)n(129+o*216,108,183,94,17);n(158,198,196,38,8,"white"),n(643,196,168,41,8,"amber")}else if(i==="wakaba")n(385,47,661,50,16,"amber"),n(385,139,658,90,18),n(408,214,613,37,6,"white");else{for(const o of[68,147])n(350,o,597,47,22);n(697,92,76,115,16,"amber"),n(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let o=0;o<256;o+=6)t.fillRect(0,o,768,2);for(let o=0;o<768;o+=8)t.fillRect(o,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[o,a]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function I3(i,t,e,n){const{hatch:s,low:r,gold:o,square:a,tail:l,snout:c}=e,{metal:h,trim:d,black:f}=n,u=L3(t.id),v=r||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?d:n.paint,g=s?.695:a?.704:r?.686:.691,m=e.design?e.design.panel[1]/2:s?.131:r?.086:a?.098:.114,p=e.design?.panel[0]??(s?.656:r?.227:a?.333:.315),y=Ct(16777215,ge(512,128,R=>{R.textAlign="center",R.font="italic bold 64px Arial";const b=t.name.split(" ")[0].split("").join(" ");R.fillStyle="#11141e",R.fillText(b,257,86,488),R.fillStyle="#dae5f4",R.fillText(b,256,80,488)}));y.transparent=!0;const w=p3(e),M=m3(),C=P3(t);s||st(i,v,44,8,(R,b)=>l((2*R-1)*(e.vintage?.91:1),g+J(-m,m,b),.003)),!e.vintage&&(r||o)&&ht(i,f,34,.005,R=>l((2*R-1)*.982,g-m,.005));for(const R of[-1,1]){const b=(A,D)=>(F,G)=>{const k=2*G-1,Y=2*F-1,Z=J(p-A,(e.vintage?.931:.984)+A,F)-k*k*(e.vintage?.005:.026)*Y,lt=g+(e.modern?.084*F-.032:e.id==="homura"?.055*F-.019:.027*F-.012)*(a?0:1)+k*(m+A*.86)*(1-(a?.035:.186)*Y**4);return l(R*Z,lt,D+.009*(1-k*k)*(1-Y*Y))};st(i,f,16,7,b(.014,.009)),st(i,u,23,9,b(0,.017)),ht(i,d,20,.005,A=>b(.007,.02)(A,1)),e.vintage||ht(i,n.smoke,18,.004,A=>b(.007,.02)(A,0));const _=l(R*(p+.944)*.5,g,.107);ze(i,16713746,..._,s?.551:.991,.346,.471),ze(i,16718096,..._,1.11,.062,.209);const x=bl[e.id],S=(A,D)=>(F,G)=>{const k=J(x?.[0]??(e.modern?e.touring?.327:.381:a?.298:s?.247:r?.443:.359),e.modern?.967:.946,F)-(.009+(G-.5)**2*.1)*(F*2-1)+(e.modern?.085:r?.039:.014)*(1-G)*(1-F);return c(R*k,(x?.[1]??(e.id==="nagi"?.493:e.modern?.574:a?.606:s?.571:r?.61:.591))+(G-.5)*((x?.[2]??(e.id==="nagi"?.062:e.modern?.104:a?.146:s?.154:r?.091:.125))+A-.048*F**3)+(x?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*F,D)};st(i,d,12,3,S(.029,.009)),st(i,w,18,6,S(0,.017));const P=S(0,.106)(.396,.52);e.id!=="nagi"&&ze(i,e.vintage?16767636:10149375,...P,.893,.192,.307),e.modern&&ht(i,d,16,.005,A=>S(0,.021)(A,1));const E=l(.283*R,.391,.01);ht(i,d,9,.004,A=>l(R*(.25+.036*A),.289+.227*A,.006)),ze(i,12184319,...E,.211,.104,.11)}g3(i,e,n,M);const T=r?-.278:s?.197:0;V(i,d,T,.397,-2.181,.372,.199,.037,.01),Ae(i,C,T,.397,-2.202,.34,.173).rotation.y=Math.PI,st(i,y,10,3,(R,b)=>l((R-.5)*.343,.62+.075*b,.019));for(const R of[-1,1])V(i,h,R*.011,.748,l(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=R*-.44;return V(i,d,0,.406,2.147,.407,.224,.026,.012),V(i,h,0,.408,2.163,.352,.186,.012,.005),Ae(i,C,0,.408,2.171,.344,.176),V(i,h,0,.528,2.16,.293,.012,.014),_3(i,e,n,M)}function Zr(i,t){const e=new xe,n=new xe;e.add(n);const s={paint:gs(parseInt(i.color.slice(1),16),t,"paint"),smoke:gs(331291,t,"glass"),backlight:gs(264208,t,"windshield"),window:gs(198410,t,"glass"),trim:gs(1317157,t,"trim"),metal:gs(11976139,t,"metal"),black:Ct(329228),light:Ct(15868710)};for(const b of[s.backlight,s.window])b.transparent=!0,b.depthWrite=!1,b.forceSinglePass=!0;const r=[...vr,...As].some(b=>b.id===i.id),o=ya.some(b=>b.id===i.id),l=(()=>{if(o)return S3(e,n,i,s);if(r)return C3(e,n,i,s);const b=y3(n,i,s),_=ad(e,b,s);b3(n,b,s);const x=I3(n,i,b,s);return x3(n,b,s),e.scale.set(...b.scale),{wheels:_,pipes:x,sh:b,indicators:[]}})(),c="sh"in l?l.sh:void 0,{wheels:h,pipes:d,indicators:f}=l;An(n);const u=o?void 0:nv(n,s,i,c),v=aa(i),g=matchMedia("(prefers-reduced-motion: reduce)"),m="z"in d&&typeof d.z=="number"?d.z:2.46,p=[d.x,...d.twin?[-d.x]:[]].map(b=>[ze(e,16741433,b,d.y,m,.47,.417,0),ze(e,12443391,b,d.y+.009,m-.07,.25,.254,0)]),y=c?c.touring?.017:c.vintage||c.hatch?.008:c.gt?-.007:0:0,w=new Set;e.traverse(b=>{b instanceof Ye&&b.material instanceof tn&&w.add(b.material)});const M=n.children.filter(b=>b instanceof _a&&b.position.z>1.4&&b.material.color.r>.8).map(b=>({m:b.material,base:b.material.opacity}));let C=!1,T=i.stockTire.widthMm,R=0;return{root:e,fitTires(b=i.stockTire.widthMm){if(T===b)return;T=b;const _=b/i.stockTire.widthMm;for(const x of h){x.scale.x=_;const S=Math.sign(x.parent.position.x);x.position.x=S*(1-_)*(i.year<1935?.058:.085)}},dispose(){e.removeFromParent();const b=new Set,_=new Set;e.traverse(x=>{x instanceof Ye&&b.add(x.geometry),(x instanceof Ye||x instanceof _a)&&_.add(x.material)}),b.forEach(x=>x.dispose()),_.forEach(x=>{x instanceof Ra&&x.map?.dispose(),x.dispose()})},tick(b,_,x,S,P,{preview:E=!1,thumbnail:A=!1,steer:D=0,lateral:F=0,brake:G=0,drift:k=0,manual:Y=!1,hit:Z=!1,won:lt=!1}={}){if(E!==C&&(C=E,w.forEach(Mt=>{Mt.uniforms.studio.value=E})),u&&(u.root.visible=!A,A||u.update(P,{speed:_,accel:x,steering:D,lateral:F,brake:G,drift:k,shifting:S>0,manual:Y,preview:E,hit:Z,won:lt,reduced:g.matches||E&&!v})),f.length){const Mt=E||_<.1||x<-.5?0:x>.5?2:1;f.forEach((Wt,j)=>Wt.color.setHex(j===Mt?[16722454,16755495,4063107][j]:[6557724,6566156,409385][j]))}const ft=1-Math.exp(-14*P);n.rotation.x+=(x*.00176+(S>0?-.014:0)-n.rotation.x)*ft,n.position.y+=(y+(S>0?.013:0)-n.position.y)*ft,n.rotation.z+=(F*.0045-n.rotation.z)*ft;for(const Mt of h)Mt.rotation.x=-b/i.wheelRadius,Mt.parent&&Mt.parent!==e&&Mt.parent.position.z<0&&(Mt.parent.rotation.y=E&&u&&!A?-u.pose.roadWheel:-Y0(D,k));for(const{m:Mt,base:Wt}of M)Mt.opacity=Wt*(1+G*2.45);for(const[Mt,Wt]of p)S>0&&R===0&&_>8?(Mt.material.opacity=1.55,Wt.material.opacity=2):(Mt.material.opacity*=Math.exp(-P*16),Wt.material.opacity*=Math.exp(-P*14));R=S}}}const rr="rally",D3=Jl();function U3(){return new tn({side:pn,uniforms:{grain:{value:D3},weather:{value:0},carYaw:{value:0},brake:{value:0},mist:{value:new ie(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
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
}`})}function Oh(i,t,e,n,s,r,o,a){const l=[],c=[],h=[];for(let f=e,u=0;f<=n;f+=2,u++){const v=kn(f,rr);for(const[g,m]of[[s,r],[o,a]])l.push(v.x+g*Math.cos(v.heading),v.y+m,v.z+g*Math.sin(v.heading)),c.push(g,f);if(u){const g=u*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new Re;d.setAttribute("position",new re(l,3)),d.setAttribute("uv",new re(c,2)),d.setIndex(h),Gt(i,d,t)}function od(i){const t=new Ma().load(i);return t.colorSpace=Ve,t}function N3(){const i=Ct(16777215,od("./cedar.webp"));return i.alphaTest=.42,i}function Bh(i){return Ct(16777215,ge(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let n=0;n<6;n++)for(let s=0;s<4;s++)(n+s)%2===0&&t.fillRect(e+n*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(i,702,86,206),t.restore()}))}function F3(){return Ct(16777215,ge(128,96,i=>{i.fillStyle="#15192a",i.fillRect(0,0,128,96),i.fillStyle="#ffbe38",i.fillRect(3,3,122,90),i.fillStyle="#15192a";for(const t of[9,62]){i.beginPath(),i.moveTo(t,9);for(const[e,n]of[[29,9],[58,48],[29,87],[0,87],[28,48]])i.lineTo(t+e,n);i.fill()}}))}function zh(i){const t=kn(i,rr);return(e,n,s,r=0)=>(e.position.set(t.x+n*Math.cos(t.heading),t.y+s,t.z+n*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function k3(){const i=Ct(16777215,ge(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return i.alphaTest=.55,i}class O3{constructor(){U(this,"road",U3());U(this,"sky",od("./dusk.webp"));U(this,"trees",N3());U(this,"dust");U(this,"clock",0);U(this,"cloud",0);U(this,"grass");const t=ge(64,64,n=>{const s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64)}),e=new Re;e.setAttribute("position",new re(new Float32Array(162),3)),this.dust=new U0(e,new D0({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,n=Ct(14075042),s=Ct(13843758),r=Ct(15653827),o=this.trees,a=this.grass=Ct(9008448,ge(128,64,p=>{p.strokeStyle="#b2b478",p.lineWidth=1.65;for(let y=0;y<120;y++){const w=10+y*43%108,M=Math.abs(w-64)*.83;p.beginPath(),p.moveTo(w*.74+16,64),p.quadraticCurveTo(w,53,w+Math.sin(y*2)*13,Math.min(62,M+5+y%23*1.85)),p.stroke()}}));a.alphaTest=.34;const l=F3(),c=k3(),h=Bh("RALLY"),d=Bh("FINISH"),f=Ct(1450033),u=Ct(16759603);let v=48197;const g=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,m=yr(rr).length-1;for(let p=-100;p<m+100;p+=100){const y=new xe,w=new xe;y.userData.mid=p+50,t.add(y),y.add(w),Oh(y,this.road,p,p+100,-6.5,0,6.5,0);for(const M of[-1,1]){Oh(y,e,p,p+100,M*6.5,0,M*32,2.65);const C=M*7.18;for(let T=p;T<p+100;T+=5){const R=zh(T),b=sr.some(P=>T>P.start&&T<P.end&&Math.sign(P.k)===-M);if(b||T<55||T>=1740||Math.abs(T-600)<26||Math.abs(T-1200)<26){R(V(w,n,0,0,0,.085,1.05,.085),C,.54);const P=kn(T,rr),E=kn(T+5,rr),A=E.x-P.x+C*(Math.cos(E.heading)-Math.cos(P.heading)),D=E.z-P.z+C*(Math.sin(E.heading)-Math.sin(P.heading)),F=Ae(w,Math.abs(T/5)%2===1?s:r,0,0,0,Math.hypot(A,E.y-P.y,D)+.018,.115);F.position.set(P.x+C*Math.cos(P.heading)+A/2,(P.y+E.y)/2+.93,P.z+C*Math.sin(P.heading)+D/2),F.rotation.set(0,Math.atan2(-D,A),Math.atan2(E.y-P.y,Math.hypot(A,D)),"YXZ")}if(b&&T%20===0){R(V(w,f,0,0,0,.11,1.75,.11),M*6.93,.9);const P=R(Ae(w,l,0,0,0,1.86,1.36),M*6.93,1.71,-M*.46);P.scale.x=-M,P.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(T)&&(R(V(w,f,0,0,0,.065,3.75,.065),C,1.86),R(Ae(w,c,0,0,0,.88,3.52),C+M*.42,2.06,-M*.28));const x=M===1?T<59||Math.sin(.012*T+1.8)>.55:Math.sin(.017*T-2.9)>.68,S=(P,E,A,D)=>{const G=R(Ae(w,o,0,0,0,E*[.51,.64,.69][A],E),M*P,E*.45+.085*(P-6.5),D).geometry.getAttribute("uv");for(let k=0;k<G.count;k++)G.setX(k,(A+.012+G.getX(k)*.976)/3)};if(!x||g()<.19){const P=g()<.25?2:g()<.55?1:0,E=(P===2?6.4:9)+g()*6.6,A=10.2+g()*4;S(A,E,P,-M*(.22+g()*.57)),S(16+g()*7,11+g()*10,g()<.54?0:1,-M*.5)}g()<.86&&S(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-M*.64),x&&S(21+g()*7,2.6+g()*3.8,g()<.22?2:1,-M*.6);for(let P=0;P<3;P++){const E=R(Ae(w,a,0,0,0,1.2+g()*1.3,.28+g()*.65),M*(6.95+g()*1.9),.136,-M*g()*1.7);E.translateX(g()-.5),E.translateZ(g()*1.28)}}}for(const M of[30,1800]){if(M<p||M>=p+100)continue;const C=zh(M);for(const T of[-1,1]){C(V(w,f,0,0,0,.54,5.1,.65),T*6.7,2.5),C(V(w,u,0,0,0,.65,1.4,.76),T*6.7,.72);for(const R of[1.7,2.1])C(V(w,u,0,0,0,.55,.16,.67),T*6.7,R)}C(V(w,f,0,0,0,14.06,1.73,.49),0,4.99),C(Ae(w,M===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}An(w)}}update(t,e){this.clock+=Math.min(e,.1);const n=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const s=n.speed>4?Math.max(Math.min(.12,n.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+n.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:M0.damp(this.cloud,s,s>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const r=this.dust.material;r.color.setHex(t.weather===2?14411492:t.weather===1?10781803:14921340),r.opacity=this.cloud*(t.weather===1?.28:.52);const o=this.dust.geometry.getAttribute("position");for(let a=0;a<o.count;a++){const l=(this.clock*(1.26+Math.min(n.speed,40)*.041)+a*.371)%1,c=a%2?1:-1,h=l*1.72;o.setXYZ(a,c*(.78+h*(.3+a*17%11/11))-t.driftAngle*(1.48+l*4.1),.1+l*(.48+a%7*.13),1.36+l*3.32)}o.needsUpdate=!0}}const B3=new B(0,1,0),Sl=6586275;function z3(){return new tn({side:pn,uniforms:{loop:{value:0},len:{value:Ei},grain:{value:Jl()},weather:{value:0},brakes:{value:0},mist:{value:new ie(Sl)},density:{value:.009}},vertexShader:`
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
      }`})}function In(i,t,e,n,s,r,o,a){const l=[],c=[],h=[];for(let f=e;f<=n;f+=2){const u=kn(f,i.userData.dir);for(const[g,m]of[[s,r],[o,a]])l.push(u.x+g*Math.cos(u.heading),u.y+m,u.z+g*Math.sin(u.heading)),c.push(g,f);const v=f-e;v&&h.push(v-2,v-1,v,v-1,v+1,v)}const d=new Re;d.setAttribute("position",new re(l,3)),d.setAttribute("uv",new re(c,2)),d.setIndex(h),Gt(i,d,t)}function G3(){const i=ge(256,512,e=>{let n=17;const s=()=>(n=Math.imul(48271,n)>>>0)/4294967296;e.fillStyle="#0b111e",e.fillRect(125,39,6,473);for(let r=406;r>10;r-=6+s()*10)for(const o of[-1,1]){const a=(4+Math.pow(r/415,.78)*100)*(.55+.58*s()),l=a*(.15+s()*.33),c=["#091421","#0d1b2a","#192a38","#24364a","#112037"][Math.floor(s()*5)];e.strokeStyle=c,e.lineWidth=3,e.beginPath();for(let h=0;h<23;h++){const d=h/23,f=128+o*d*a,u=r+l*d+(s()-.5)*9;e.moveTo(f,u),e.lineTo(f+o*(2+s()*15),u-4+s()*24),e.lineTo(f+o*2,u+14*s())}e.stroke(),e.strokeStyle="#6b82a060",e.lineWidth=1,e.beginPath();for(let h=0;h<16;h++){const d=s(),f=128+o*d*a,u=r+l*d+(s()-.5)*7;e.moveTo(f,u),e.lineTo(f+o*s()*12,u+s()*6)}e.stroke()}}),t=Ct(16777215,i);return t.alphaTest=.45,t}function H3(){return Ct(16777215,ge(256,192,i=>{i.fillStyle="#fff4d5",i.fillRect(0,0,256,192),i.fillStyle="#ed3819";for(const t of[-22,99]){i.beginPath();for(const[e,n]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])i.lineTo(e+t,n);i.fill()}}))}function V3(){const i=ge(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=-1;n<=8;n++){const s=n*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(n+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return i.wrapS=i.wrapT=ri,i.repeat.set(1/6,1/6),Ct(12832478,i)}function W3(i,t,e,n){const s=n!=="up",r=yr(n).length-1,o=Ct(1520950),a=Ct(1581876),l=ge(128,128,T=>{T.strokeStyle="#3e4859",T.lineWidth=1.4,T.beginPath();for(let R=-128;R<=256;R+=12)T.moveTo(R,0),T.lineTo(R+128,128),T.moveTo(R,0),T.lineTo(R-128,128);T.stroke()});l.wrapS=l.wrapT=ri,l.repeat.set(.51,.51);const c=Ct(10270422,l);c.transparent=!0,c.depthWrite=!1,c.opacity=.55,c.forceSinglePass=!0;const h=Ct(16777215,ge(1024,128,T=>{T.fillStyle="#172341",T.fillRect(0,0,1024,128),T.fillStyle="#25ffdb",T.fillRect(0,113,1024,15),T.font="italic 900 73px Arial",T.textAlign="center",T.fillText("NIGHT RUN    //    RACING",512,83,940)})),d=Ct(16777215,ge(512,256,T=>{T.fillStyle="#13192b",T.fillRect(0,0,512,256);for(let _=0;_<32;_++)for(let x=0;x<14;x++)T.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(_*x+x+_*5)%7],T.fillRect(_*16,18*x,14,15);let R=145;const b=()=>(R=Math.imul(48271,R)>>>0)/4294967296;for(let _=0;_<16;_++)for(let x=0;x<43;x++){const S=x*12+2*b(),P=_*16+Math.floor(5*b());b()<.18||(T.fillStyle="#161a2b",T.fillRect(S,P,11,13),T.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(b()*6)],T.fillRect(S+1,P+3,8,8),T.fillStyle="#211727",T.fillRect(S+3,P-1,5,5))}T.fillStyle="#211f2d",T.fillRect(241,0,28,256),T.fillStyle="#9b8f90";for(let _=0;_<20;_++)T.fillRect(241,_*13,28,2);T.fillStyle="#fffdef",T.fillRect(0,0,512,6)})),f=Ct(1845045),u=Ct(8885161),v=Ct(5398647),g=Ct(14282491),m=Ct(16764517),p=H3(),y=V3(),w=Ct(16777215,ge(1024,128,T=>{T.fillStyle="#121b2c",T.fillRect(0,0,1024,128),T.fillStyle="#33fbe6",T.fillRect(0,119,1024,9),T.font="italic 900 63px Arial",T.textAlign="center",T.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let R=0;R<8;R++)for(let b=0;b<4;b++)(R+b)%2===0&&(T.fillStyle="#e6efff",T.fillRect(R*30,30*b,30,30),T.fillRect(784+R*30,30*b,30,30))}));let M=433;const C=()=>(M=Math.imul(48271,M)>>>0)/4294967296;for(let T=s?0:-100;T<(s?r:r+100);T+=100){const R=new xe,b=new xe,_=s?Math.min(r,T+100):T+100;R.userData.dir=n,R.userData.mid=T+50,i.add(R),R.add(b),In(R,t,T,_,-5.4,0,5.4,0);const x=!s&&T>=100&&T<1400?Math.sign(kn(T+48,"up").k):0;for(const S of[-1,1]){const P=S*5.24;if(In(R,s?o:f,T,_,S*5.3,-.02,S*27,s?-.24:-5.4),s){const E=R.children.length;In(R,c,T,_,S*6.24,.2,S*6.38,2.7);const D=R.children[E].geometry.attributes.uv;for(let F=0;F<D.count;F++)D.setXY(F,D.getY(F),F%2*2.5);In(R,v,T,_,S*6.38,2.68,S*6.38,2.74),In(R,v,T,_,S*6.3,1.25,S*6.3,1.31)}else In(R,a,T,_,S*27,-5.4,S*27,-73),S===x&&In(R,f,T,_,S*7.4,4.53,S*23,-2.4);if(In(R,u,T,_,P,s?0:.4,P,s?.94:.68),In(R,v,T,_,P-S*.016,.445,P-S*.016,.519),In(R,g,T,_,P-S*.018,.659,P-S*.018,.686),S===x){const E=R.children.length;In(R,y,T,_,S*5.82,0,S*7.4,4.54);const D=R.children[E].geometry.attributes.uv;for(let F=0;F<D.count;F++)D.setXY(F,D.getY(F),F%2*4.54)}}for(let S=T;S<_;S+=2){const P=kn(S,n),E=(A,D,F,G=0)=>(A.position.set(P.x+D*Math.cos(P.heading),P.y+F,P.z+D*Math.sin(P.heading)),A.rotation.y=-P.heading+G,A);for(const A of[-1,1]){if(s&&S%6===0&&(E(V(b,v,0,0,0,.072,2.81,.072),A*6.31,1.41),S%30===0&&E(V(b,g,0,0,0,.15,.11,.14),A*6.31,2.82)),s&&S%10===0&&Math.abs(P.k)<.006&&(E(Ae(b,h,0,0,0,9.94,.91),A*5.16,.49,Math.PI*.5).scale.x=-A),s&&S%20===0&&(S<132||S>r-100||Math.abs(P.k)>.006&&P.k*A<0&&S%120<80)){const D=E(Ae(b,d,0,0,0,19.96,9),A*14,3.52,Math.PI*.5);D.rotation.order="YXZ",D.rotation.x=A*.81,E(V(b,v,0,0,0,6.2,.32,20),A*15,9.6),E(V(b,g,0,0,0,.29,.15,19.72),A*12.04,9.41),E(V(b,f,0,0,0,.29,9.6,.29),A*16,4.8)}if(S%4===0&&(E(V(b,v,0,0,0,.12,.84,.13),A*5.33,.4),S%8===0&&E(V(b,m,0,0,0,.106,.12,.088),A*5.3,.87)),Math.abs(P.k)>.006&&A*P.k<0&&S%12===0&&(E(V(b,v,0,0,0,.078,1,.08),A*5.31,1.04),E(Ae(b,p,0,0,0,1.19,.88),A*5.29,1.63,-A*.59).scale.x=-A),!s&&(A===x||A*P.k>.001||S%6===0)&&(S>70&&S<1430||A===1)){const D=7+C()*12,F=8+C()*13,G=A===x?.3*(F-6):-4.5;E(Ae(b,e,0,0,0,D*.55,D),A*F,G+D*.5,A*(C()*.63+.23)),E(Ae(b,e,0,0,0,D*.49,D*.97),A*F,G+D*.485,-A*.86)}!s&&(S===0||S===Ei)&&E(V(b,f,0,0,0,.28,5.64,.32),A*5.06,2.82)}if(S===(s?20:0)||!s&&S===Ei){if(s)for(const A of[-1,1])E(V(b,v,0,0,0,.26,5.64,.32),A*5.29,2.82);E(V(b,f,0,0,0,10.8,1.27,.32),0,5.55);for(const A of[-1,1])E(Ae(b,w,0,0,0,10.32,1.22),0,5.55,A>0?0:Math.PI).translateZ(.17)}if((S-8)%32===0){const A=(S-8)%64===0?-1:1;E(V(b,v,0,0,0,.113,7.8,.113),A*5.51,3.9),E(V(b,v,0,0,0,2.25,.092,.12),A*4.42,7.82),E(V(b,m,0,0,0,1.26,.11,.34),A*3.44,7.73);const D=P.x+A*3.44*Math.cos(P.heading),F=P.z+A*3.44*Math.sin(P.heading);ze(R,16758352,D,P.y+7.63,F,5.72,4.19,.65),ze(R,16773081,D,P.y+7.65,F,2.33,.38,1)}}An(b)}}class X3{constructor(){U(this,"scene",new Hl);U(this,"tracks",new Map);U(this,"track",new xe);U(this,"camera",new $e(52,1,.09,260));U(this,"road",z3());U(this,"trees",G3());U(this,"drops",rd());U(this,"fog",new mr(Sl,.009));U(this,"rally");U(this,"city",new Ma().load(he.venues[1].image));U(this,"sky",new Ma().load(he.venues[3].image));this.city.colorSpace=this.sky.colorSpace=Ve,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,n,s){const r=n.direction==="rally";r&&!this.rally&&(this.rally=new O3,this.scene.add(this.rally.dust));const o=r||n.loop?n.direction:"up";this.tracks.get(o)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(o)??new xe,this.tracks.has(o)||(r?this.rally.build(this.track):W3(this.track,this.road,this.trees,o),this.tracks.set(o,this.track)),this.scene.add(this.track));const{root:a}=e,l=n.car,c=n.at,h=c.heading;a.parent!==this.scene&&this.scene.add(a);const d=this.camera,f=c.x+n.offset*Math.cos(h),u=c.z+n.offset*Math.sin(h),v=kn(n.progress+8,n.direction),g=n.driftAngle,m=r?h+n.headingError*.68+v.k*2.1+g*.16:h+n.headingError*.57+v.k*3.3;this.track.rotation.y=m,this.track.position.set(-f,-c.y,-u).applyAxisAngle(B3,m);for(const T of this.track.children){const R=Math.abs(T.userData.mid-n.position);T.visible=R<(r?190:292)||n.loop&&n.lapLength-R<292}a.position.set(0,.012,0),a.rotation.set(Math.atan(c.grade),m-h-n.headingError-g,0,"YXZ"),e.fitTires(l.spec.tireGeometry?.widthMm),e.tick(l.distance,l.speed,l.accel,l.shifting,s,{steer:n.wheelAngle,lateral:n.lateral,brake:n.brake,drift:n.driftAngle,hit:n.contact>.76}),d.aspect=innerWidth/innerHeight,d.fov=51+Math.min(7,l.speed*.156)+Math.max(0,1-d.aspect)*26;const p=(r?6.56:6.32)+Math.max(0,1-d.aspect)*3.8;d.position.set(0,(r?2.18:2.36)-c.grade*p,p),d.lookAt(0,(r?1.14:.91)-Math.min(1,Math.max(0,(d.aspect-.62)*1.8))*1.74+v.grade*8,-8),d.updateProjectionMatrix();const y=n.weather,w=r?this.rally.sky:n.loop?this.city:this.sky;if(this.scene.background=w,r?(w.repeat.set(Math.min(.93,.356*d.aspect),1.05),w.offset.set((1-w.repeat.x)*(.74+.25*Math.sin(m)),1-w.repeat.y-.23)):(w.repeat.set(Math.min(.89,.44*d.aspect),n.loop?1.79:1.08),w.offset.set((1-w.repeat.x)*(.5+.47*Math.sin(m)),1-w.repeat.y-(n.loop?.12:.11))),this.scene.backgroundIntensity=r?[1,.76,.88][y]:[1,.53,.9][y],this.fog.density=[.009,.012,.015][y],this.fog.color.setHex(r?[11240832,8814214,10790058][y]:[Sl,5531274,10202060][y]),this.rally&&(this.rally.dust.visible=!1,r)){this.rally.update(n,s);const T=this.rally.road.uniforms;T.mist.value.copy(this.fog.color),T.density.value=this.fog.density,T.weather.value=y,T.carYaw.value=a.rotation.y,T.brake.value=n.brake}this.trees.color.setHex(y===2?12114431:16777215);const M=this.road.uniforms,C=this.drops.material.uniforms;M.mist.value.copy(this.fog.color),M.density.value=this.fog.density,M.loop.value=+n.loop,M.len.value=n.lapLength,M.weather.value=y,M.brakes.value=n.brake,this.drops.visible=y!==0,C.snow.value=y===2,C.time.value+=s,C.size.value=t.getPixelRatio(),C.travel.value=l.distance,C.speed.value=l.speed/50,t.render(this.scene,d)}}class q3{constructor(t,e){U(this,"renderer");U(this,"lookup");U(this,"scene",new Hl);U(this,"camera",new $e(32,1,.08,90));U(this,"mirror",new $e);U(this,"buffer",new $n(768,432));U(this,"ground");U(this,"model");U(this,"thumbnails",new Map(Object.entries(K0)));U(this,"thumbs",new $n(448,218));U(this,"wall",ge(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[n,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=Ve,this.scene.background=this.wall,this.ground=new Ye(new qi(130,130),new tn({uniforms:{image:{value:this.buffer.texture},transform:{value:new we},tint:{value:new ie},garage:{value:jl},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${q0}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,n=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,n,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const n=this.camera;n.clearViewOffset();const{width:s,height:r}=this.thumbs;n.aspect=s/r,n.fov=25,n.position.set(-5.98,2.13,3.8),n.lookAt(0,.618,0),n.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const o=new Uint8Array(s*r*4),a=this.renderer,l=a.getClearColor(new ie).clone(),c=a.getClearAlpha();a.setClearColor(0,0),a.setRenderTarget(this.thumbs),a.render(this.scene,n),a.readRenderTargetPixels(this.thumbs,0,0,s,r,o),a.setRenderTarget(null),a.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),f=d.createImageData(s,r),u=s*4;for(let g=0;g<r;g++)f.data.set(o.subarray(g*u,(g+1)*u),(r-g-1)*u);d.putImageData(f,0,0);const v=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,v),this.scene.background=this.wall,this.ground.visible=!0,v}draw(t,e,n,s,r){this.use(t.id,t.tireGeometry?.widthMm,s,!1);const o=window.innerWidth,a=window.innerHeight,l=o/a,c=l<1.1,h=this.renderer,d=this.camera,f=Math.min(c?.707:1.33,l*(c?1.135:.832));d.fov=2*Math.atan(.5/(f*1.17))*180/Math.PI;const u=c?.5:.643,v=c?.325:.4,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new B):new B(0,.671,0);g&&(m.y+=.09,m.z-=.085);const p=(g?2.31:8.38)+Math.max(0,n-2.225)*.46;d.position.set(m.x-Math.sin(e)*p,g?m.y+.76+(n-2.225)*.62:n,m.z+Math.cos(e)*p),d.lookAt(m),d.setViewOffset(o,a,(.5-u)*o,(.5-v)*a,o,a),d.updateProjectionMatrix();const y=this.mirror;y.copy(d),y.position.y*=-1,y.lookAt(m.x,-m.y,m.z),y.setViewOffset(o,a,(.5-u)*o,(v-.5)*a,o,a),y.updateProjectionMatrix(),y.updateMatrixWorld();const w=this.ground.material.uniforms,M=this.model.root.children.find(C=>C instanceof xe&&C.position.z>0);w.axle.value=(M?.position.z??1.3)*this.model.root.scale.z,w.halfWidth.value=Math.abs(M?.position.x??.836)*this.model.root.scale.x,w.tint.value.set(t.color),w.transform.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,y),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function $3(){const i=ge(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((n,s)=>e.addColorStop(s/6,n)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let n=0;n<4;n++){const s=n*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let n=16;n<1024;n+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(n,59,72,16),t.fillStyle="#ffefac",t.fillRect(n+5,64,62,5)});return i.wrapS=ri,i.repeat.x=60,Ct(16777215,i)}function Y3(){const i=ge(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let n=-128;n<646;n+=12)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.moveTo(n,0),e.lineTo(n-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});i.wrapS=ri,i.repeat.x=90;const t=Ct(16777215,i);return t.transparent=!0,t.depthWrite=!1,t}function xs(i,t,e){return Ct(16777215,ge(1024,160,n=>{n.fillStyle=e,n.fillRect(0,0,1024,160),n.fillStyle=t,n.fillRect(0,0,1024,7),n.fillRect(0,153,1024,7),n.textAlign="center",n.font="italic 900 102px Arial, sans-serif",n.shadowColor=t,n.shadowBlur=17,n.fillText(i,512,118,905),n.shadowBlur=0;for(let s=0;s<3;s++){n.beginPath();let r=24+s*18;n.moveTo(r,133),n.lineTo(r+31,29),n.lineTo(r+42,29),n.lineTo(r+11,133),n.fill()}}))}function K3(i){const t=new xe;i.add(t);const e=Ct(2175313),n=Ct(7835049),s=$3(),r=Y3(),o=Ct(15137535),a=Ct(16723535),l=[xs("夜  走  會","#f4fcff","#2b30aa"),xs("AXION    TIRES","#fafcff","#c51a34"),xs("K  A  I  T  O","#56fff2","#061938"),xs("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(v=>xs(v+" M","#edffff","#086165")),h=[];for(const v of[-1,1]){const g=5.34*v;Ae(t,s,g,.495,-270,600,1.01).rotation.y=-v*Math.PI*.5,Ae(t,r,g+.05*v,1.528,-270,600,1.11).rotation.y=-v*Math.PI*.5;for(const m of[1,1.95])V(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const p=-15-m*24;if(V(t,e,g,.8+2.8,p,.123,7.2,.142),V(t,n,g-.068*v,3.6,p,.035,7.2,.08),V(t,e,g-.85*v,7.315,p,1.86,.096,.136).rotation.z=-v*.19,V(t,n,g-1.91*v,7.48,p,.934,.14,.262),V(t,o,g-1.91*v,7.394,p,.881,.051,.254),h.push(new B(g-1.91*v,7.25,p+.08)),m%3!==1&&(Ae(t,l[(m+(v>0?1:0))%4],g-.09*v,1.496,p+6,6.34,.93).rotation.y=-v*Math.PI*.5),m%4===1)for(let y=0;y<4;y++)V(t,a,g-.081*v,1.12,p+2.1+y*1.55,.052,.15,.48)}c.forEach((m,p)=>{Ae(t,m,g-.5*v,2.24,-100*(p+1),2.15,.528),V(t,e,g,1.665,-100*(p+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){V(t,e,6.46*v,8,m,1.08,16,1.7),V(t,n,6.46*v,8,m+.88,.675,16,.05),V(t,a,6.46*v,16.12,m,.207,.175,.207),V(t,o,6.46*v,8,m+.926,.088,16,.073);for(const p of[-1,1])for(let y=1;y<6;y++){const w=5.8*y,M=12.85-y*.616;V(t,n,6.47*v,M/2+2,m+w*p/2,.07,Math.hypot(M,w),.07).rotation.x=-p*Math.atan2(w,M)}}}for(const v of[-84,-226,-368])V(t,e,0,13.67,v,13,.667,1.12),V(t,n,0,13.51,v+.56,13,.263,.05);for(const v of[-1,1])V(t,e,v*5.1,3,-402,.35,6,.48);Ae(t,xs("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),An(t);const d=ge(128,128,v=>{const g=v.createRadialGradient(64,64,0,64,64,64);for(const[m,p]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,p);v.fillStyle=g,v.fillRect(0,0,128,128)}),f=Ct(16777215,d);f.transparent=!0,f.blending=pa,f.depthWrite=!1,f.forceSinglePass=!0;const u=new xe;i.add(u);for(const v of h)Ae(u,f,v.x,v.y,v.z,5.15,4.6),Ae(u,f,v.x,v.y,v.z,8.715,.525);An(u)}function j3(i){const t=new tn({uniforms:{noiseTex:{value:Jl()},reflectionMap:{value:i},surface:{value:0},mist:{value:new ie},mirror:{value:new we},cars:{value:new Pe}},vertexShader:`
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
      }`}),e=new Ye(new qi(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const To=(i,t,e)=>Math.min(e,Math.max(t,i)),Fi=-1.64,Gh=matchMedia("(prefers-reduced-motion: reduce)").matches;class Z3{constructor(t,e){U(this,"mountain");U(this,"renderer");U(this,"scene",new Hl);U(this,"studio");U(this,"camera",new $e(47,1,.14,240));U(this,"rear",new $e);U(this,"sky",new Ge);U(this,"drops",rd());U(this,"venue",-1);U(this,"rivalId",ys.id);U(this,"player",Zr(zn,this.sky));U(this,"rival",Zr(ys,this.sky));U(this,"models",new Map([[zn.id,this.player]]));U(this,"buffer",new $n(512,256,{depthBuffer:!0}));U(this,"road",j3(this.buffer.texture));U(this,"particles",new xe);U(this,"smoke",[]);U(this,"shake",0);U(this,"follow",0);U(this,"fov",0);U(this,"width",0);U(this,"height",0);U(this,"scale",1);U(this,"frame",0);U(this,"fpsTime",0);U(this,"fpsCount",0);U(this,"normalFrames",0);U(this,"quality","auto");U(this,"resized",!0);U(this,"elapsed",0);U(this,"lastPos",0);U(this,"mirrorFrame",-1);U(this,"aim",0);this.renderer=new K2({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new q3(this.renderer,s=>this.model(s)),this.scene.fog=new mr(4221347,.0082),this.sky.colorSpace=Ve,this.sky.wrapT=this.sky.wrapS=bi,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),K3(this.scene);const n=ge(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new _a(new Vl({map:n,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??Zr(mn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[n,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(n);break}}return e}preview(t,e,n,s,r){this.resized&&this.resize(),this.studio.draw(t,e,n,s,r)}conditions(t){const{venue:e,weather:n}=t.conditions;this.venue!==e&&(this.venue=e,new z0().load(he.venues[e].image,o=>{this.venue===e&&(this.sky.image=o,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=Zr(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=n===2?"#929ebd":he.venues[e].fog;this.scene.fog=new mr(s,.0082+n*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=n,this.drops.visible=n!==0,this.drops.material.uniforms.snow.value=n===2,this.scene.backgroundIntensity=[1,.69,.85][n],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,n=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const s=To(Math.round(t*n*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((n,s)=>{const r=(s/7+this.elapsed*1.54)%1,o=s<7?t.player:t.rival;n.material.opacity=(1-r)*o.slip*.73,n.visible=n.material.opacity>.009,n.visible&&(n.position.set((s<7?Fi:-Fi)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(o.spec.drive==="FF"||o.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-o.distance+r*1.85),n.material.rotation+=e*(.55+s*.37),n.scale.setScalar(.7+r*1.67))})}renderPass(t,e,n){this.prepare(e,n),this.mountain??(this.mountain=new X3),this.mountain.draw(this.renderer,this.player,t,e)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=To(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const n=this.resized;return n&&this.resize(),n}render(t,e,n){const s=t.player,r=t.rival,o=this.prepare(e,n);this.elapsed+=e;const a=this.width/this.height<1.02,l=1-Math.exp(-e*4.25),c=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*l*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,l*3),this.fov+=((Gh?0:c*.095+Math.max(0,s.accel)*.006)-this.fov)*l,this.aim+=(To((r.distance-s.distance)/8,-1,1)-this.aim)*l;const h=this.follow,d=this.camera,f=d.aspect,u=Math.min(1.16,f*(a?.688:.655))*(1-this.fov);d.fov=2*Math.atan(.5/u)*180/Math.PI;const g=(a?.27:.342)*(1-h)+.012*h,m=a?.31:.374,p=1.586+.238*h+(Gh?0:this.shake),y=u/f,w=a?4.85:4.4;d.position.set(Fi-(a?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,p,-s.distance+2.2+w+h*.77),d.rotation.set(0,-g,0);const M=a?.38:.353,C=m+y*.044+(a?.157:.105)*h;d.setViewOffset(this.width,this.height,(.5-C)*this.width,(.5-M)*this.height,this.width,this.height),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*f/1.5+.1),1/(M+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Fi,0,-s.distance),this.rival.root.position.set(-Fi,0,-r.distance),this.player.fitTires(s.spec.tireGeometry?.widthMm),this.rival.fitTires(r.spec.tireGeometry?.widthMm),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e,{manual:!0,won:t.result?.victory}),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e,{manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const T=this.road.material.uniforms;T.cars.value.set(Fi,-s.distance,-Fi,-r.distance);const R=this.drops.material.uniforms;if(R.time.value=this.elapsed,R.speed.value=c,R.travel.value=s.distance,R.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,o||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:n?1:4)){this.mirrorFrame=this.frame;const b=this.rear;b.copy(d),b.position.y*=-1,b.setViewOffset(this.width,this.height,(.5-C)*this.width,(M-.5)*this.height,this.width,this.height),b.updateProjectionMatrix(),b.updateMatrixWorld(),T.mirror.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,b),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,d)}}const Hh=i=>Math.min(1,Math.max(0,i));class J3{constructor(t){U(this,"b");U(this,"keys",new Set);U(this,"left",-1);U(this,"right",-1);U(this,"gas",0);U(this,"pedal",0);U(this,"change",0);U(this,"shiftClutch",0);U(this,"originX",0);U(this,"originY",0);U(this,"rightY",0);U(this,"moved",!1);U(this,"span",100);U(this,"starting",!1);U(this,"changed",!1);this.b=t;const e=H("#left"),n=H("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),o=s.clientX-this.originX,a=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(a)>this.span*.21&&Math.abs(a)>Math.abs(o)&&(this.changed=!0,this.shift(a<0?1:-1)),this.pedal=Hh(1-o/(this.span*.86))}),n.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(n,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),n.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=Hh((this.starting?.57:1)+r/this.span*1.45))});for(const s of[n,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,o=>{this.left===o.pointerId&&(this.left=-1,this.pedal=0),this.right===o.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const n=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,n),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const gi=Ue.tireWidth.filter(i=>i.id!=="stock"),Eo=i=>{const t=Nn({...rt.tuning,tireWidth:i},mn(rt.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},Vh=()=>Ue.tireWidth.some(i=>i.id===rt.tuning.tireWidth)?rt.tuning.tireWidth:"stock";function Q3(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${gi.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function t_(i){const t=document.querySelector(".width-panel");if(!t)return;let e=Vh();const n=Eo("stock"),s=gi.map(({id:a,widthMm:l})=>({id:a,widthMm:l}));s.some(a=>a.widthMm===n)||(s.push({id:"stock",widthMm:n}),s.sort((a,l)=>a.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const o=()=>{const a=mn(rt.car),l=Nn(rt.tuning,a),c=Nn({...rt.tuning,tireWidth:e},a),h=Eo(e);r.value=String(s.findIndex(v=>v.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+n+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Es.map(v=>{const g=Rs(l,v),m=Rs(c,v),p=g?(m/g-1)*100:0,y=Math.abs(p)<.05?"±0.0%":`${p>0?"+":""}${p.toFixed(1)}%`;return`<div><b>${v.name}</b><span>100 → ${(100+p).toFixed(1)}</span><strong class="${p>.05?"up":p<-.05?"down":""}">${y}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=gi[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=gi.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===Vh(),f.textContent=f.disabled?"装着中":"無料で適用";const u=t.closest("#sheet")?.querySelector('button[value="test"]');u&&(u.textContent=f.disabled?"試走":"適用して試走",u.dataset.width=f.disabled?"":e)};t.addEventListener("click",a=>{a.stopPropagation();const l=a.target.closest("button");if(!l)return;const c=Eo(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...gi].reverse().find(h=>h.widthMm<c)?.id??gi[0].id),l.hasAttribute("data-width-plus")&&(e=gi.find(h=>h.widthMm>c)?.id??gi.at(-1).id),l.hasAttribute("data-width-apply")){i(e);return}o()}),r.addEventListener("input",a=>{a.stopPropagation(),e=s[Number(r.value)].id,o()}),r.addEventListener("change",a=>a.stopPropagation()),o()}const mi=i=>"¥"+i.toLocaleString("ja-JP"),ld={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},e_=i=>i.length?i.map(t=>ld[t]).join(" / "):"変速なし",Wh={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},n_={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class i_{constructor(t){U(this,"actions");U(this,"bg",H("#overlay"));U(this,"sheet",H("#sheet"));U(this,"tab","settings");U(this,"cat","engine");U(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||n.disabled)return;const[s,r]=n.value.split(":"),o=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="test")return n.dataset.width&&Oa("tireWidth",n.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Zt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){Pl(s==="story"),t.restart(),Kt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(Sn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const a=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!a&&!Sn()&&(rt[s]=Number(r),Fn(),t.rebuild()),s==="mode"&&!a&&(rt.mode=r,Fn(),t.rebuild()),s==="quality"&&(rt.quality=r,Fn(),t.rebuild()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!a&&(Oa(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=o)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),n=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys(js).map(l=>`<button value="mode:${l}" ${n?"disabled":""} ${s(rt.mode,l)}>${js[l].name}</button>`).join(""),o=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(rt.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),a={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${n?"モード変更はリトライ後にできます。":js[rt.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${o}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${rt.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${n?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${n?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(Wh).map(l=>`<button value="tab:${l}" ${s(t,l)} ${n&&(l==="parts"||l==="track")?"disabled":""}>${Wh[l]}</button>`).join("")}</nav>
      <div class="content">${a[t]}</div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':n?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&Kt&&!n?'<button value="test">試走</button>':""}<button class="primary" value="close">${n?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!n&&t_(l=>{const h=H("#sheet .content").scrollTop;Oa("tireWidth",l),this.actions.rebuild(),this.open("parts"),H("#sheet .content").scrollTop=h})}story(){const t=Hd(),e=he.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span><button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${he.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+he.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?he.venues[e.venue].name+"　/　"+he.weather[e.weather].name+"　　VS　"+e.driver+"　"+mn(e.rival).name:"全8章クリア　/　所有 "+rt.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${he.stages.map((n,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${Kt?'<div class="carName"><b>'+mn(rt.car).name+"　/　所有 "+rt.collection.length+" 台</b><strong>所持金 "+mi(rt.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+mi(e.bonus)+"</b></div>":""}
        ${Kt&&e&&!Cs()?"<small>おすすめ　"+mn(e.pick).name+"　"+(_i(e.pick)?"所有済み":mi(Bi(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Cs()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`}track(){const{venue:t,weather:e}=this.actions.race().conditions,n=Sn()?"disabled":"";return`<div class="venues">${he.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+n+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${he.weather.map((s,r)=>"<button "+n+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${Sn()?"この章ではコースと天候が固定されます。 ":""}${he.weather[e].help}　${he.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,n=mn(rt.car),s=Ue.tires.find(c=>c.id===rt.tuning.tires)??Ue.tires[0],r=c=>{const h=Nn({...rt.tuning,tires:c.id},n).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},o=c=>{const h=Nn({...rt.tuning,tires:c},n),d=Nn({...rt.tuning,tires:"stock",tireWidth:"stock"},n);return'<small class="tire-scores">純正比　'+he.weather.map(f=>{const u=Math.round(100*h.grip*Rs(h,f)/(d.grip*Rs(d,f)));return f.name+' <em class="'+(u>100?"plus":u<100?"minus":"")+'">'+u+"%</em>"}).join("　")+"</small>"},a=s.id==="stock"?n.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${Kt?mi(rt.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${$h(e)} Nm　<strong>${ba(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${n.gears.length}速 / 装着 ${e.gears.length}速　｜　${a}（${r(s)}）</div>
    <div class="options category">${Yh.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${n_[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+Q3():l+`<div class="stock">${Ue[t].map(c=>{const h=i0(t,c.id),d=rt.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?o(c.id):""}</span><button value="part:${c.id}" ${d||!h&&rt.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+mi(c.price)}</button></div>`}).join("")}</div>`}result(t,e,n){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Zt?"試走結果　／　賞金・章・本番の記録は変わりません":Kt?(Vn?"「"+Vn.title+"」クリア　初回ボーナス "+mi(Vn.bonus)+" 込み":Sn()?.goal??"全章クリア")+"　所持金 "+mi(rt.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${js[rt.mode].name}</span>
       <span class="cash">${Zt?"試走":Kt?"＋"+mi(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${xi(t.finishTime)} <small>s</small></strong><div><span>${e?(Zt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+xi(s)+" s":Zt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?xi(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?xi(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":xi(t.reaction)+" s"}</b></div>
        <div>スタート <b>${ld[t.launchGrade]}</b></div>
        <div>シフト <b>${e_(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${n?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button>':'<button value="'+(Kt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${Kt&&!Zt?'<button value="story" class="primary">'+(Vn?Sn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Zt?'<button class="primary" value="retry">再試走　↻</button>':!Kt||!Vn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`}}const Ze=(i,t=1)=>Number.isFinite(i)?Math.max(0,Math.min(t,i)):0;function Ao(i){const t=i?.displacement??2e3,e=(i?.redline??7500)<6e3,n=Ze((t-1200)/4e3),s=i?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(i?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+n*.095,.29-n*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*n,turbo:e?0:1,grit:e?.1:.049+n*.029}}class s_{constructor(){U(this,"ctx");U(this,"master");U(this,"drive");U(this,"tone");U(this,"engine",[]);U(this,"engineGains",[]);U(this,"rival");U(this,"rivalGain");U(this,"road");U(this,"roadFilter");U(this,"tire");U(this,"tireFilter");U(this,"gravel");U(this,"grit");U(this,"gravelFilter");U(this,"intake");U(this,"intakeFilter");U(this,"timbre",Ao());U(this,"currentSpec");U(this,"lastThrottle",0);U(this,"lastBoost",0);U(this,"lastVent",-10);U(this,"raceGains",[]);U(this,"turbo");U(this,"turboGain");U(this,"noise");U(this,"muted",!1);U(this,"paused",!1);U(this,"lastShift",!1);U(this,"lastPop",-10);U(this,"persistent",[]);U(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=20,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,e.connect(n).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const o=t.createWaveShaper(),a=new Float32Array(1024);for(let A=0;A<a.length;A++){const D=A*2/(a.length-1)-1;a[A]=Math.tanh(D*1.8)/Math.tanh(1.8)}o.curve=a,o.oversample="2x",o.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=this.timbre.gains;for(let A=0;A<l.length;A++){const D=t.createOscillator(),F=t.createGain();D.type=l[A],D.frequency.value=30,F.gain.value=c[A],D.detune.value=[0,0,-1.8,1.3,-3.2][A],D.connect(F).connect(o),D.start(),this.engine.push(D),this.engineGains.push(F)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let f=2463534242;for(let A=0;A<d.length;A++)f^=f<<13,f^=f>>>17,f^=f<<5,d[A]=(f>>>0)/2147483648-1;this.noise=h;const u=t.createBuffer(1,d.length,t.sampleRate),v=u.getChannelData(0);for(let A=80;A<d.length-70;){const D=d[A];for(let F=0;F<70;F++){const G=1-F/70;v[A+F]=D*G*G*(.48*d[A+F]+.52*Math.sin(F*.29))}A+=Math.floor((.002+(1+d[A-2])*.003)*t.sampleRate)}const g=(A=h,D=0)=>{const F=t.createBufferSource();return F.buffer=A,F.loop=!0,F.start(0,D),this.persistent.push(F),F},m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=350,this.roadFilter=m;const p=t.createGain();p.gain.value=0,this.road=p,g().connect(m).connect(p).connect(e);const y=t.createBiquadFilter();y.type="bandpass",y.frequency.value=1750,y.Q.value=1.45,this.tireFilter=y;const w=t.createGain();w.gain.value=0,this.tire=w,g(h,.65).connect(y).connect(w).connect(e);const M=this.grit=g(u),C=this.gravel=t.createGain(),T=this.gravelFilter=t.createBiquadFilter();T.type="lowpass",T.Q.value=.5,C.gain.value=0,M.connect(T).connect(C).connect(e);const R=this.intake=t.createGain(),b=this.intakeFilter=t.createBiquadFilter();b.type="bandpass",b.Q.value=1.15,R.gain.value=0,g(h,1.32).connect(b).connect(R).connect(e);const _=t.createOscillator();_.type="sine",_.frequency.value=600;const x=t.createGain();x.gain.value=0,_.connect(x).connect(e),_.start(),this.turbo=_,this.turboGain=x;const S=t.createOscillator();S.type="triangle";const P=t.createBiquadFilter();P.type="lowpass",P.frequency.value=700;const E=t.createGain();E.gain.value=0,S.connect(P).connect(E).connect(e),S.start(),this.rival=S,this.rivalGain=E,this.raceGains=[s,p,w,x,E,R,C],this.persistent.push(R,b,C,T,e,n,s,r,o,m,p,y,w,_,x,S,P,E)}target(t,e,n=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=Ao(t.spec),this.engineGains.forEach(({gain:S},P)=>this.target(S,this.timbre.gains[P],.018)));const e=Ze(t.rpm,1e4),n=Ze(t.speed,120),s=t.stalled?0:Ze(t.throttle),r=this.timbre.turbo*Ze(t.boost),o=Ze(t.slip),a=t.slow?.72:1,l=Math.max(12,e/60)*a;for(let S=0;S<this.engine.length;S++)this.target(this.engine[S].frequency,l*this.timbre.orders[S],.032);const c=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+c*.5)*(t.slow?.8:1),t.shifting?.02:.045),this.target(this.tone.frequency,340+(e*.2+c*740)*this.timbre.cutoff,.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*a),this.target(this.intake.gain,this.timbre.grit*c*(.36+Ze(e/6600)*.64));const h=t.pass,d=Ze(h?.weather??t.weather??0,2),f=d===1,u=d===2,v=Ze(h?.brake??0),g=Ze(Math.abs(h?.lateral??0)/10),m=Ze(h?.slide??0),p=Ze(Math.abs(h?.drift??0)/.3),y=!!h?.gravel,w=Ze(n/22),M=n*.0023*(1+v*.16)*(f?1.36:u?.75:1);this.target(this.road.gain,Math.min(.22,M)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+n*13+v*150+(f?850:u?-140:0)),.12);const C=Math.max(o,Math.max(0,g-.22)*.46+m*.87);this.target(this.tireFilter.frequency,(y?740:1120)+w*330+C*235,.065),this.target(this.tire.gain,Math.min(1,C)*(y?.075:u?.094:.155),.04),y&&(this.target(this.grit.playbackRate,a*(.48+Ze(n/38)*.88),.12),this.target(this.gravelFilter.frequency,(u?1250:f?1710:2230)+w*565+p*510,.09));const T=Math.min(.31,w*.125+o*.07+p*.16+m*.055);this.target(this.gravel.gain,y?T*(u?.69:f?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*a,.1),this.target(this.turboGain.gain,r*c*.016,.07);const R=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,Ze(t.rivalRpm,1e4)/30)*a,.09),this.target(this.rivalGain.gain,h||t.stalled?0:.12/(1+R*.075),.12);const b=t.shifting&&!this.lastShift,_=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,x=Math.max(this.lastBoost,r);(b||_)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(x>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+x*.155,.052+.145*x,1720+x*1150,620+x*210)),(b||e>4600)&&this.pop(b?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}hiss(t,e,n,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const o=r.currentTime,a=r.createBufferSource();a.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+t);const c=r.createGain();c.gain.setValueAtTime(.001,o),c.gain.exponentialRampToValueAtTime(e,o+.012),c.gain.exponentialRampToValueAtTime(.001,o+t),a.connect(l).connect(c).connect(this.master),this.transientSources.add(a),a.onended=()=>{this.transientSources.delete(a),a.disconnect(),l.disconnect(),c.disconnect()},a.start(o),a.stop(o+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,n=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!n)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((o,a)=>{const l=e.currentTime+a*r*.78,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.value=o,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(t==="click"?.035:n?.088:.14,l+.008),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(h).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),h.disconnect()},c.start(l),c.stop(l+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=Ao(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function r_(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.update().catch(()=>{})})}).catch(i=>console.warn("Offline support could not be registered:",i))})}r_();lu();const nc=H("#track"),ye=new s_;let ae=new Rl(rt.mode,rt.tuning,rt.car,Hi());const Wn=new cu;function a_(){try{return new Z3(nc,rt.quality)}catch(i){throw H("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',i}}const On=a_();let wl=0,gr=performance.now(),ha=0,da=0,Tl=3,Ts=null,La=!1,Jr=0;const Bn=new iv(On,()=>{Yi(),en.active&&en.reset()},()=>ye.beep("click"),cd);function ic(i){ae.phase!=="staged"||Bn.opened||(ln.clear(),ye.unlock(),ye.pause(!0),Bn.open(!1,i,en.active))}H("#cars").onclick=()=>Zt?sc(!0):ic();const $i=new $v(vi,(i,t,e)=>{$i.close(),ln.clear(),ye.unlock(),ye.pause(!0),Bn.open(!1,t,!1,{index:i,finish:n=>{n&&$d(i,n),e()}})}),We=new i_({trial:cd,endTrial:sc,home:Ia,cars:ic,race:()=>ae,restart:Yi,close:ac,mute:Da,config:Ki,rebuild:hd});H("#story").onclick=()=>{if(Zt)return sc(!1);Ki(),We.story()};H("#conditions").onclick=()=>{Ki(),We.open("track")};const ln=new J3({race:()=>ae,blocked:()=>$i.active||La||en.active||Bn.opened||We.showing!=="none"||ae.phase==="finished",unlock:()=>ye.unlock(),start:()=>{Tl=3,ae.start(),ye.beep("count")},menu:()=>{We.showing==="none"?Ki():We.showing==="menu"&&ac()},retry:Yi,sound:Da}),en=new f3(On,ye,{tune:()=>{H("#overlay").classList.add("pass-parts"),ye.pause(!0),We.open("parts")},cars:()=>ic(),exit:Ia,sound:Da});function El(i){Bn.opened||en.active||We.showing!=="none"||ae.phase!=="staged"||(ln.clear(),en.open(i))}H("#home").onclick=Ia;H("#mountain").onclick=()=>El("up");function cd(){if(!Kt||Zt)return;or(!0);const i=H("#overlay").classList.contains("pass-parts");Yi(),en.active&&!i&&en.reset()}function sc(i){Zt&&(or(!1),Yi(),i&&(ye.pause(!0),We.open("parts")))}function Ia(){or(!1),Yi(),ln.clear(),ye.pause(!0),$i.open()}function vi(i,t="up"){$i.close(),Pl(i==="drag"||i==="road"||i==="rally"),Kt&&Fn(),On.setQuality(rt.quality),rc(),Yi(),i==="rally"||i==="practiceRally"?El("rally"):i==="road"||i==="practiceRoad"?El(t):i==="drag"&&(On.render(ae,0,!1),Ki(),We.story())}function rc(){ye.mute(rt.muted),H("#sound").innerHTML=fa(rt.muted),H("#sound").setAttribute("aria-label",rt.muted?"音をオン":"音をオフ")}function Da(){ye.unlock(),rt.muted=!rt.muted,Fn(),rc(),rt.muted||ye.beep("click"),H("#sound").blur()}function hd(){On.select(rt.car),On.setQuality(rt.quality),ae.phase==="staged"&&(ae=new Rl(rt.mode,rt.tuning,rt.car,Hi()),On.conditions(ae),Wn.reset(rt.mode,Ta()),Wn.update(ae,ln.read()))}function Yi(){ln.clear(),ae=new Rl(rt.mode,rt.tuning,rt.car,Hi()),On.select(rt.car),On.conditions(ae),wl=0,Ts=null,da=0,Wn.reset(rt.mode,Ta()),ac(),Wn.update(ae,ln.read())}function Ki(){ae.phase==="finished"||We.showing!=="none"||(ln.clear(),ye.pause(!0),We.open())}function ac(){ln.clear(),We.hide(),ye.pause(!1),H("#overlay").classList.contains("pass-parts")&&(H("#overlay").classList.remove("pass-parts"),en.reset()),H("#settings").blur(),gr=performance.now(),ha=0}H("#settings").onclick=()=>{ye.unlock(),ye.beep("click"),Ki()};H("#sound").onclick=Da;rc();hd();$i.open();function dd(){if(en.active||Bn.opened||We.showing!=="none"||ae.phase!=="staged")return;const i=location.hash;if(["#rally","#rallystory","#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(i)){i==="#title"?Ia():i==="#story"?vi("drag"):i==="#roadstory"?vi("road"):i==="#rally"?vi("practiceRally"):i==="#rallystory"?vi("rally"):i==="#drag"?vi("practiceDrag"):vi("practiceRoad",i==="#east"?"east":i==="#circuit"?"bay":i==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||Bn.opened||We.showing!=="none"||ae.phase!=="staged"||(vi("practiceDrag"),ln.clear(),ye.pause(!0),Bn.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",dd);window.addEventListener("hashchange",dd);function Ua(){if(en.active){en.pause();return}ln.clear(),(ae.phase==="racing"||ae.phase==="countdown")&&Ki()}document.addEventListener("visibilitychange",()=>{document.hidden?(Ua(),ye.pause(!0)):(gr=performance.now(),ye.pause($i.active||en.paused||Bn.opened||We.showing!=="none"))});window.addEventListener("blur",Ua);window.matchMedia("(orientation: portrait)").addEventListener("change",Ua);nc.addEventListener("webglcontextlost",i=>{i.preventDefault(),La=!0,Ua()});nc.addEventListener("webglcontextrestored",()=>{La=!1,gr=performance.now(),On.setQuality(rt.quality)});function o_(i){if(i.car!=="rival")switch(i.type){case"green":ye.beep("go");break;case"shift":Wn.flash(i.grade==="OVERREV"?"OVER REV":i.grade==="EARLY"?"EARLY SHIFT":i.grade+" SHIFT",i.grade==="PERFECT"||i.grade==="GOOD");break;case"miss":Wn.flash("SHIFT MISS",!1);break;case"stall":Wn.flash("STALL",!1);break;case"restart":Wn.flash("RESTART");break;case"overrev":ae.phase==="racing"&&Wn.flash("OVER REV",!1);break;case"finish":ae.result&&!Ts&&(Ts=Yd(ae.result));break}}const Qr=1/120;function ud(i){requestAnimationFrame(ud);const t=Math.min(.25,Math.max(0,(i-gr)/1e3));if(gr=i,$i.active||La||document.hidden||We.showing!=="none")return;if(Bn.opened){Bn.draw();return}if(en.active){en.frame(t);return}const e=!!ae.result,n=ae.phase!=="staged";for(da+=t*(e?.24:1);da>=Qr;){ae.step(Qr,ln.sample());for(const l of ae.events)o_(l);ae.phase==="countdown"&&Math.ceil(-ae.time)<Tl&&(Tl--,ye.beep("count")),da-=Qr}if(ae.result&&Ts&&(wl+=t,wl>=1.25)){ln.clear(),ye.pause(!0),ye.beep(ae.result.victory?"win":"lose");for(let l=0;l<1200&&ae.result.rivalTime===null;l++)ae.step(Qr);We.result(ae.result,Ts.best,Ts.saved);return}const s=ln.read(),r=ae.player,o=ae.rival;Jr+=t;const a=n||s.clutch>0||s.throttle>0?1/60:1/20;(Jr>=a-3e-4||ha===0)&&(Jr=Math.min(a,Math.max(0,Jr-a)),Wn.update(ae,s),On.render(ae,Math.min(.12,(i-ha)*.001),n),ha=i,ye.update({spec:r.spec,weather:ae.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:o.rpm,gap:o.distance-r.distance,slow:e}))}requestAnimationFrame(ud);
