var Gu=Object.defineProperty;var Hu=(i,t,e)=>t in i?Gu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var U=(i,t,e)=>Hu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Vu=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],Wu=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],dc=Vu,uc=Wu;function K0(i,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(i.minDrift??0)&&(i.limit===null||t.total<=i.limit)&&(i.maxHits===null||t.hits<=i.maxHits)}const Xu={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},qu=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],$u={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},Yu="shiden",ju=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],Z0={rewards:Xu,venues:qu,prices:$u,starter:Yu,stages:ju},Ku={crew:"./comic/crew.webp",after:"./comic/after.webp",pit:"./comic/pit.webp",motion:"./comic/motion.webp",cast:"./comic/cast.webp",bay:"./comic/bay.webp",pass:"./comic/pass.webp",detail:"./comic/detail.webp",flag:"./comic/flag.webp"},ah={crew:["brother","dealer","foreman","timekeeper","wrench","navigator","downcast","helmet","brothers"],after:["cans","gloves","lot","dial","pedals","burnout","guardrail","slip","sideways"],pit:["window","exhibit","ticket","camera","radio","timing","coffee","sketch","driver"],motion:["study","hairpin","highfive","listen","call","drawing","start","photo","powder"],cast:["yu","rei","shige","nao","mitsu","natsu","rival","eyes","laugh"],bay:["shop","port","classic","ninety","show","alpine","factory","grid","dawn"],pass:["ridge","down","circuit","mist","esses","frost","dirt","puddle","white"],detail:["key","ignition","book","rpm","shift","rubber","watch","wheel","pencil"],flag:["launch","line","return","spray","summit","flag","note","tracks","pair"]},J0=new Map;for(const i of Object.keys(ah))ah[i].forEach((t,e)=>J0.set(t,{sheet:i,index:e}));const Zu={shop:"key",book:"pencil",dirt:"note"},Ju=[[["shop",`閉店まで、あと五分。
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
今度は俺が追いかける番だ。`]]],Qu=[[["book",`助手席の記録帳に、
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
ほら、あの店に灯りがついた。`]]],tf=[[["dirt",`夕凪林道、開通初日。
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
右って、ちゃんと言ってよね。`]]],Je={drag:{name:"ゼロヨン編",stages:Z0.stages,pages:Ju},road:{name:"峠・サーキット編",stages:uc,pages:Qu},rally:{name:"ラリー編",stages:dc,pages:tf}},Q0={ユウ:["brother","rival","yu"],レイ:["dealer","window","rei"],シゲ:["foreman","shige","sketch"],ナオ:["timekeeper","radio","nao"],ミツ:["wrench","mitsu","coffee"],ナツ:["navigator","call","drawing"]},td={drag:[[`いつの間に、俺の背中を
追い越したんだよ。`,`おい、鍵を返すには
まだ早いぞ。`,"cans",`ぬるい缶を一本、渡された。
兄はいつも二本買う。`,`お前が来なくなってからもさ、
一本じゃ妙に軽くてな。`],[`納車の一本目で負けたの、
久しぶりだな。`,`納車したてだもの。
癖が分かるまで付き合うよ。`,"lot",`商談の済んだ車を、レイは
一台ずつ撫でて歩く。`,`買い手の顔は忘れてもね、
テールランプは覚えてる。`],[`いい靴底になったな。
少し見せてごらん。`,`古い車は口が悪いだろう。
聞いてやってくれ。`,"gloves",`助手席の革手袋は、
右と左で色褪せ方が違う。`,`右は爺さんの、左はわしの。
二人とも片っぽ失くしてな。`],[`その顔、撮れたよ。
自分でも笑ったの、分かる？`,`写真、見ていかない？
雨の粒まで写ったよ。`,"camera",`カメラの底に貼ってあったのは、
色の抜けた小さな絆創膏だ。`,`小さい頃、あなたが貼ったの。
落としたカメラにね。`],[`いまの一本、展示台より
ずっと人を集めたね。`,`ショーはまだ終わらないよ。
もう一度、ライトつけようか。`,"show",`閉館した展示棟のガラスに
助手席のレイが映った。`,`小さい頃の夢？　閉館したら
こっそり一台、走らせること。`],[`よし。手、あっためてけ。
指が震えてるぞ。`,`雪で消える前にさ、
二人の跡を見に行こう。`,"tracks",`雪に刻まれた轍を、ミツは
しゃがみこんで写真に撮った。`,`娘に送るんだ。タイヤの跡で
どの車か当てるんだよ。`],[`約束どおり、呼ぶね。
あの人、もう起きてるから。`,`夜勤は明けたばかりだし、
あと一本くらい平気だよ。`,"factory",`潮風に混じって、遠くから
聞き慣れた排気音がした。`,`ユウなら、もう来てるよ。
気づかないふりしてあげて。`],[`負けた。……ちょっと待て。
ちゃんと顔を見て言わせろ。`,`こっち見ろよ。
俺も膝が震えてんだ。`,"brothers",`兄のつなぎの背中に、
昔と同じ油の跡があった。`,`工場、来月から看板を替える。
お前の名前も入れていいか？`]],road:[[`時間なんかいいんだ。
登り切った顔を見たかった。`,`まだ頂上で待ってるぞ。
焦らず上がってこい。`,"cans",`自販機の前に、古い椅子が
二脚並べてあった。`,`爺さんとここで朝まで喋った。
片方は今夜、お前の席だ。`],[`屋根、ちゃんと見えた？
今度は歩いて連れてくよ。`,`下まで来たね。
ぶつけた所、一緒に見よう。`,"ticket",`レイは喫茶店の券の裏に
小さな地図を描いた。`,`裏口の鍵、まだ持ってるんだ。
中はあの日のままだよ。`],[`二周とも見てたよ。
時計、押し忘れそうだった。`,`もう一度、時計を戻すね。
手はまだ冷えてない？`,"watch",`ストップウォッチの裏。
磨きすぎて刻印が薄い。`,`初めて測ったのは父の走り。
私、止め方を知らなくてね。`],[`この雨でよくやったな。
先に帳面を拭いてくれ。`,`雨音で聞こえなかったか？
もう一度、ここで話そう。`,"book",`ミツのタオルに、記録帳の
数字が青く移った。`,`その数字、俺が初めて
お前の爺さんに勝った日だ。`],[`三本目の線が引けるな。
鉛筆を貸してごらん。`,`Ｓ字は最初のひとつで
最後まで決まるんだよ。`,"pencil",`机の隅に、ナイフで削った
短い鉛筆が二本並んでいる。`,`爺さんとわし、どっちが先に
使い切るか競争してたんだ。`],[`寒いのに汗びっしょり。
ちょっと寄ってく？`,`今日は店の屋根も真っ白。
タイヤの音、聞こえた？`,"ticket",`差し出した券の隅に、レイが
小さな穴をあけた。`,`開店したら最初のお客さんは
あなたって、今決めた。`],[`ほら、時計を見て。
雨の中で出した数字だよ。`,`水たまり、深くなったね。
次の一本の前に話そう。`,"slip",`濡れた計時表を丁寧に畳んで、
ナオは胸ポケットに入れた。`,`いい記録は本人に渡すの。
悔しいのだけ、私が持ってる。`],[`最後の一行、空けといて
よかったな。`,`帳面は閉じるなよ。
まだ一行、残ってる。`,"book",`裏表紙の隅に、幼い字で
俺の名前が書いてあった。`,`それ、お前の字だぞ。
五歳でもう、予約してたんだ。`]],rally:[[`笑い声、聞こえてた？
マイク切り忘れちゃった。`,`一回、深呼吸しよっか。
私も息を止めてた。`,"note",`ナツのノートの最初のページ。
矢印の隣に小さな星がある。`,`星はね、もう一度一緒に
走りたい人の印なんだ。`],[`泥が天井にまでついてる！
どこ飛んだの、私たち。`,`ねえ。次はもう少しだけ
横向いたまま走ってみない？`,"note",`乾いた泥を払うと、矢印の下に
消しゴムの跡が残っていた。`,`「怖い」って書いて消したの。
声に出したら、笑えたから。`],[`ゴールで声が裏返ったの、
誰にも言わないでね。`,`指、まだ動く？
次はもう少し早く読むね。`,"photo",`ナツは写真を裏返して、
日付の横に丸を二つ描いた。`,`私たちのヘルメット。ほら、
次は座る場所を入れ替えよう。`]]};function ed(i,t){const e=Je[i].stages[t].driver,[,,n,s,r]=td[i][t];return[n,s,Q0[e][2],e,r]}function dl(i,t,e,n,s){const r=Je[i].stages[t].driver,[a,o]=Q0[r],[l,c]=td[i][t],[h,d,f]=n;return{route:i,chapter:t,action:e,opening:[h,d,a,r,f||(e==="ending"?l:c)],driving:[s[0],s[1],o,r,s[2]],memory:ed(i,t)}}const pi=i=>i>0&&i<.001?"0.001秒未満":i.toFixed(3)+"秒";function ef(i,t,e){const n=Je.drag.stages[i],{victory:s,finishTime:r,rivalTime:a}=t,o=a===null?"ゴールの先で待つ。":r===a?"同着。判定は俺の勝ち。":pi(Math.abs(r-a))+(s?"のリード。":"届かなかった。"),l=[s?"line":"downcast","400m、"+pi(r)+`。
`+o,""];if(e){const c=Math.max(0,e.cost-e.cash),h=e.owned?`この車なら持ってるね。
車種選択で乗り換えよう。`:c?"あと"+c.toLocaleString("ja-JP")+`円。
今の車でも賞金を稼げるよ。`:`今の所持金で手が届くよ。
車種選択で見てみよう。`;return dl("drag",i,"pick",["lot",(s?"勝負には勝った。":"タイムは"+pi(r)+"。")+`
でも、車が条件と違う。`,`次の条件を見てみよう。
「`+n.goal+"」だよ。"],["ignition",`条件に合う一台。
`+e.name,h])}return dl("drag",i,s?"ending":"retry",l,nf(t,n.weather))}function nf(i,t){const e=i.shiftGrades,n=i.optimalRpm.toLocaleString("ja-JP")+"回転",s=r=>"変速の記録、"+(e.indexOf(r)+1)+"回目。";return e.length?e.includes("MISS")?["pedals",s("MISS")+`
ギアが入らなかった。`,`クラッチを奥まで踏んでから
ギアを入れてみよう。`]:i.reaction!==null&&i.reaction>.55?["launch",`青から動き出すまでに
`+pi(i.reaction)+"かかった。",i.mode==="beginner"?`カウント中から踏んでおこう。
青で自動発進するよ。`:`回転を上げて待とう。
青でクラッチをつないで。`]:i.launchSlip>.68&&(t||i.mode!=="beginner")?["burnout",`発進の一瞬、タイヤが空転。
回転だけが先に上がった。`,t===2?`雪なら細めの冬タイヤ。
まずは幅を一段絞ってみて。`:t===1?`雨なら溝の深いタイヤで。
水の逃げ道を作ろう。`:`クラッチを少しずつ戻そう。
タイヤが食いつくまで待って。`]:e.includes("OVERREV")?["dial",s("OVERREV")+`
回転計の針が赤に入った。`,`赤まで引っ張らずに、
`+n+"で次の段へ。"]:e.includes("EARLY")?["dial",s("EARLY")+`
回転が上がりきっていない。`,`あと少しだけ待って。
目安は`+n+"だよ。"]:i.launchRpm<2600?["pedals",`発進したときの回転数は
`+Math.round(i.launchRpm).toLocaleString("ja-JP")+"回転。",`青の前から回転を上げて、
出だしで差をつけよう。`]:e.every(r=>r==="PERFECT")?["gloves","変速は全"+e.length+`回、
すべて狙いどおりだった。`,i.victory?`その手の感覚を覚えておこう。
次も今のリズムで。`:`変速は文句なし。次は車だ。
軽量化で加速を稼ごう。`]:["dial",`水色の目印は、
`+n+"のところだ。",`針が目印と重なる瞬間に
次のギアに入れてみよう。`]:["shift",`ギアは一速のまま。
変速の記録がひとつもない。`,i.mode==="beginner"?`水色の目印で左をタップ。
キーボードなら上矢印だ。`:`水色の目印まで回ったら、
左のパッドを上に払おう。`]}function sf(i,t,e){const n=Je[i].stages[t],s=K0(n,e),r=i==="rally",a=Math.floor(e.driftPoints),o=Math.max(0,(n.minDrift??0)-a),l=n.limit===null?0:Math.max(0,e.total-n.limit),c=n.maxHits!==null&&e.hits>n.maxHits,h="公式記録、"+pi(e.total)+"。",d=o?"ドリフトはあと"+o+"点。":c?"接触は"+e.hits+"回。上限は"+n.maxHits+"回。":l?"目標まであと"+pi(l)+"。":r?"ドリフトは"+a+"点。":e.hits?"接触は"+e.hits+"回。":"接触は一度もなかった。";let f;if(o)f=["sideways",a+"点。目標は"+n.minDrift+`点。
サイドを引くのは一瞬だ。`,`砂利で車が横を向いたら、
逆に切ってアクセルを踏んで！`];else if(c||e.hits&&l)f=["guardrail","接触"+e.hits+"回で、"+e.hits*3+`秒加算。
タイムの欄を見直した。`,n.direction==="down"?`下りは思ったより止まらない。
赤い表示の手前で減速しよう。`:`曲がる前に減速を済ませよう。
出口が見えたら踏み直して。`];else if(r&&e.driftPoints>0)f=["sideways",`ドリフトで縮めた時間は
`+pi(e.driftBonus)+"だった。",l?`点は足りてる。出口に向けて
早めにまっすぐ戻してみて。`:`横を向けて逆に切る。
出口で踏める角度を覚えてね。`];else if(r)f=["wheel",`初めての林道を走り切った。
今度は砂利を味方につけたい。`,`次はカーブで一瞬サイドを。
流れたら逆に切って加速だよ。`];else if(n.direction==="east"||n.direction==="bay"){const[p,v]=e.splits;f=["slip",p&&v?"一周目　"+pi(p)+`
二周目　`+pi(v-p):`二周を終えて、
計時表をもう一度開いた。`,n.direction==="east"?`Ｓ字は二つ先の出口を見よう。
ひとつ目で欲張らない。`:`直線の終わりで減速して、
出口で早く踏み直そう。`]}else f=[n.weather===2?"frost":n.weather===1?"mist":n.direction==="down"?"down":"ridge",`今日の最高速度は
時速`+Math.round(e.vmax*3.6)+"キロ。",n.weather===2?`雪の下りは細い冬タイヤで。
ブレーキはいつもより手前。`:n.weather===1?`雨の上りは溝の深いタイヤで。
立ち上がりは丁寧に。`:n.direction==="down"?`下りは足を離しても速い。
入口でしっかり減速しよう。`:`上りは出口で速度を残そう。
曲がる前に減速を済ませて。`];return dl(i,t,s?"ending":"retry",[s?"helmet":"downcast",h+`
`+d,""],f)}const rf={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},af={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},of=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),lf=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],cf=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],hf=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],df=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],uf=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],ff={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},pf={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},Cn={player:rf,rival:af,extraCars:of,showCars:lf,historicCars:cf,futureCars:hf,rivalSetups:df,weather:uf,drives:ff,parts:pf},Vs=Cn.weather,mf=Cn.drives,Qn=Cn.player,Fs=Cn.rival,Ja=Cn.futureCars,Ws=[...Cn.showCars].sort((i,t)=>i.year-t.year),Gr=Cn.historicCars,nd=[Qn,...Cn.extraCars],_i=[...nd,...Ws,...Gr,...Ja],pn=i=>_i.find(t=>t.id===i)??Qn,ze=Cn.parts,oh=Qn.optimalRpm,gf=Qn.redline,fc={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},gr={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},mn=(i,t,e)=>Math.max(t,Math.min(e,i)),vo=i=>Number.isFinite(i)?mn(i,0,1):0,sr=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),ul=60/(2*Math.PI);function Qa(i){return i.mass/i.hp}const to=i=>Cn.drives[i.drive];function id(i,t){const e=mn((t/i.redline-.59)/.37,0,1),n=1+mn(Math.log2(i.displacement/2e3)*.069,-.074,.114)*e*e,s=i.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[l,c]=s[r];if(t<=l)return n*(o+(c-o)*mn((t-a)/(l-a),0,1))}return n*s[s.length-1][1]}function sd(i){return Math.round(Math.max(...i.torqueCurve.map(([t])=>Math.min(id(i,t),i.hp*745.7*ul/t))))}function Yn(i,t=Qn){const e=ze.weight.find(m=>m.id===i.weight)??ze.weight[0],n=ze.engine.find(m=>m.id===i.engine)??ze.engine[0],s=ze.tires.find(m=>m.id===i.tires)??ze.tires[0],r=ze.gearing.find(m=>m.id===i.gearing)??ze.gearing[0],a=ze.gearbox.find(m=>m.id===i.gearbox)??ze.gearbox[0],o=s.id==="stock"?t.stockTire:s,c=ze.tireWidth.find(m=>m.id===i.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:f,pattern:p}=o,v="count"in a?a.count:0,g=v?Array.from({length:v},(m,u)=>{const b=u/(v-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],b)}):t.gears;return{...t,mass:t.mass+to(t).mass+e.mass+n.mass+s.mass+r.mass,hp:t.hp*n.torque,torqueCurve:t.torqueCurve.map(([m,u])=>[m,u*n.torque]),spoolTime:t.spoolTime*n.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:f,pattern:p},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function Xs(i,t=Cn.weather[0]){const e=t.name==="雨",n=t.name==="雪",s=e?i.tireWeatherGrip?.wetGrip??i.stockTire.wetGrip:n?i.tireWeatherGrip?.snowGrip??i.stockTire.snowGrip:1,r=i.tireGeometry?.widthMm??i.stockTire.widthMm,a=i.tireGeometry?.treadMm??i.stockTire.treadMm;if(e){const o=mn(.78+a*.035,.8,1.12),l=mn(1.08-(r-220)*.0012,.88,1.12);return s*o*l}if(n){const o=mn(Math.sqrt(220/r),.84,1.16),l=mn(.8+a*.03,.85,1.12);return s*o*l}return Math.sqrt(mn(r,155,295)/i.stockTire.widthMm)}class fl{constructor(t,e=Cn.weather[0]){U(this,"spec");U(this,"surface");U(this,"distance",0);U(this,"speed",0);U(this,"gear",1);U(this,"rpm");U(this,"accel",0);U(this,"boost",0);U(this,"slip",0);U(this,"shifting",0);U(this,"stalled",!1);U(this,"finishTime",null);U(this,"sprint",null);U(this,"trapSpeed",0);U(this,"loadShift",0);U(this,"traction");U(this,"launchRpm",0);U(this,"launchSlip",0);U(this,"launchClock",0);U(this,"reaction",null);U(this,"shiftGrades",[]);U(this,"pendingGear",1);U(this,"launchEngagement",0);U(this,"rpmAtShift",0);U(this,"revCut",0);U(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*Xs(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,n,s,r,a,o,l){const c=this.spec,h=vo(e.throttle),d=vo(e.clutch),f=n==="expert",p=n!=="beginner",v=h**1.2,g=(Bt,ue)=>o.push({type:Bt,car:a,grade:ue});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,g("restart")),s&&this.shifting<=0&&e.shift){const Bt=this.gear+e.shift;if(Bt>=1&&Bt<=c.gears.length&&(e.shift>0||p||l)){const ue=this.rpm-c.optimalRpm,O=this.coupledRpm()*c.gears[Bt-1]/c.gears[this.gear-1],te=this.rpm>=c.redline+45||O>c.redline+45?"OVERREV":ue<-850?"EARLY":Math.abs(ue)<=380?"PERFECT":"GOOD";f&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=Bt,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(te==="PERFECT"?.89:te==="OVERREV"?1.7:1),this.shiftGrades.push(te),g("shift",te))}}let m=v;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const u=this.stalled?0:m*mn((this.rpm-1700)/2550,0,1);this.boost=sr(this.boost,u,1/c.spoolTime,t);let b=0;s&&this.shifting===0&&(f||p&&!this.moving?b=1-d:p?b=1:(this.launchEngagement=sr(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),b=this.launchEngagement));const y=this.coupledRpm(),M=f||p?c.redline+600:c.launchRpm,A=c.idle+(M-c.idle)*m,R=f?c.idle*(b>.92?.55:1):c.idle+((p?2350:c.launchRpm*.84)-c.idle)*m,E=Math.max(y*(1+this.slip*this.surface.spin),R),w=Math.min(c.redline+1050,A+(E-A)*b);this.rpm=this.stalled?0:sr(this.rpm,w,8,t),f&&b>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const _=Math.max(this.rpm,c.idle),x=this.stalled?0:id(c,_)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,T=Math.min(x,c.hp*745.7/(_/ul)),C=c.gears[this.gear-1]*c.finalRatio,S=to(c),P=T*C*b*S.efficiency/c.wheelRadius;this.loadShift=sr(this.loadShift,mn(this.accel/9.81*S.transfer,-.09,.18),15,t);const I=S.rear+this.loadShift,N=l?1/Math.hypot(1,l.grade):1,G=l?mn(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*N),0,.995):0,F=this.traction*N*Math.sqrt(1-G*G),X=S.rearTorque;let j=F*(X===1?I:1-I);if(X>0&&X<1){const Bt=(1-I)/(1-X),ue=I/X;j=F*(.64+.36*Math.min(Bt,ue))*.924}const ot=mn((P/j-1)*1.8,0,1);this.slip=sr(this.slip,ot,17,t);const dt=Math.min(P,j)*(1-this.slip*this.surface.loss),wt=Math.max(0,y-c.redline-160),Vt=(h<.02?260:0)+Math.min(2700,wt*1.4),et=(this.stalled?450:Vt)*b,V=.5*1.225*c.dragArea*this.speed**2,J=c.mass*9.81*.014*N,vt=l?c.mass*9.81*l.grade*N:0,Rt=l?Math.min(F,c.chassis.brakeForce*vo(l.brake)):0,bt=this.speed;if(this.speed=Math.max(0,this.speed+(dt-V-J-et-Rt-vt)/c.mass*t),this.accel=(this.speed-bt)/t,s){const Bt=16.666666666666668;this.sprint===null&&this.speed>=Bt&&bt<Bt&&(this.sprint=r-t+t*(Bt-bt)/(this.speed-bt)),this.distance+=(bt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*mn((.2-bt)/(this.speed-bt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*ul}}const ce={...Z0,drives:mf,weather:Vs},lh=400,ch={throttle:0,clutch:0,shift:0},vf=(i,t,e)=>Math.max(t,Math.min(e,i));function _f(i){const t=Cn.rivalSetups.find(r=>i.year>=r.since&&i.hp>=r.minHp);if(!t)return Fs;const{hp:e,grip:n,shiftTime:s}=t;return{...Fs,hp:e,grip:n,shiftTime:s,torqueCurve:Fs.torqueCurve.map(([r,a])=>[r,a*e/Fs.hp])}}class pc{constructor(t="beginner",e=fc,n=Qn.id,s={venue:0,weather:0}){U(this,"mode");U(this,"conditions");U(this,"phase","staged");U(this,"time",-3);U(this,"player");U(this,"rival");U(this,"result",null);U(this,"events",[]);this.mode=t,this.conditions=s;const r=pn(n),a=ce.weather[s.weather];this.player=new fl(Yn(e,r),a);const o=s.rival?pn(s.rival):_f(r),l=s.power??1;this.rival=new fl({...Yn({},o),hp:o.hp*l,torqueCurve:o.torqueCurve.map(([c,h])=>[c,h*l])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=ch){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const n=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,l=o.distance,c=o.speed;if(o.update(t,o.finishTime===null?a.input:{...ch,clutch:1},a.mode,n&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=lh){const h=vf((lh-l)/(o.distance-l),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=c+(o.speed-c)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,f=this.rival.finishTime,p=f===null||a<=f,v=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?g="青信号に合わせて発進しよう。":c<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:p,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:l,launchGrade:v,shiftGrades:[...d],prize:p?18e3:6500,advice:g,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Ga={ink:"漫画",latin:"英字",off:"OFF"},rd=Object.keys(ze),hh="nr400-profile-v1",dh="nr400-story-v1",mc="nr400-active-slot-v1",eo=3,ad={best:{},car:Qn.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[ce.starter],venue:0,weather:0,owned:[],tuning:{...fc},mode:"beginner",muted:!1,night:!0,quality:"auto",lettering:"ink"};function od(i){return i===1?hh:`${hh}-slot-${i}`}function ld(i){return i===1?dh:`${dh}-slot-${i}`}function Ar(i){try{return localStorage.getItem(i)}catch{return null}}function Aa(i,t){try{return localStorage.setItem(i,t),!0}catch{return!1}}function pl(i){const t=i&&typeof i=="object"?i:{},e={...fc};for(const n of rd){const s=t[n];typeof s=="string"&&ze[n].some(r=>r.id===s)&&(e[n]=s)}return e}function uh(i,t){const e=structuredClone(ad);t&&(e.car=ce.starter);try{const n=JSON.parse(Ar(i)??"null");if(!n||!Object.hasOwn(gr,n.mode)||!Array.isArray(n.owned)||!Number.isFinite(n.cash)||!n.best||typeof n.best!="object")return e;const s={...e,...n};typeof s.night!="boolean"&&(s.night=e.night),Object.hasOwn(Ga,s.lettering)||(s.lettering=e.lettering),s.tuning=pl(n.tuning),_i.some(a=>a.id===s.car)||(s.car=e.car);const r=n.builds&&typeof n.builds=="object"&&!Array.isArray(n.builds)?n.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,pl(o)])),s.chapter=Number.isFinite(n.chapter)?Math.max(0,Math.floor(n.chapter)):0,s.roadChapter=Number.isFinite(n.roadChapter)?Math.max(0,Math.floor(n.roadChapter)):0,s.rallyChapter=Number.isFinite(n.rallyChapter)?Math.max(0,Math.floor(n.rallyChapter)):0,s.collection=Array.isArray(n.collection)?n.collection.filter(a=>typeof a=="string"):[ce.starter],s.owned=n.owned.filter(a=>typeof a=="string"),s.best=n.best,s.cash=Math.max(0,n.cash),s}catch{return e}}function xf(i){const t=od(i),e=ld(i);return{free:uh(t,!1),story:uh(e,!0),used:Ar(t)!==null||Ar(e)!==null}}const Vn=Array.from({length:eo},(i,t)=>xf(t+1));let vr=Number(Ar(mc)??1);(!Number.isInteger(vr)||vr<1||vr>eo)&&(vr=1);let Be=vr,Zt=!1;function Rr(i){Zt=qt&&i,kn=void 0}const fh=new Map;function cd(i,t){const e=vc(nt.car+"-"+i),n=fh.get(e)??null;return fh.set(e,t),n}let qt=Ar("nr400-play")==="story",nt=qt?Vn[Be-1].story:Vn[Be-1].free;const hd=()=>Vn[Be-1].story.chapter,gc=()=>Vn[Be-1].story.rallyChapter,dd=()=>Vn[Be-1].story.roadChapter;function vc(i){return Be===1?i:`${i}-slot-${Be}`}function ph(i){const t=Number.isInteger(i)&&i>=1&&i<=eo?Vn[i-1]:void 0,e=t?.story??ad;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Mf(i){!Number.isInteger(i)||i<1||i>eo||(Zt=!1,Be=i,nt=qt?Vn[i-1].story:Vn[i-1].free,kn=void 0,Aa(mc,String(i)))}const Di=i=>ce.prices[i],mi=i=>!qt||nt.collection.includes(i),Tn=()=>qt?ce.stages[nt.chapter]:void 0,is=()=>Tn()??{weather:nt.weather,venue:nt.venue};function ns(i=nt.car){const t=Tn()?.group;return!t||t==="any"?!0:t==="starter"?i===ce.starter:t==="bought"?i!==ce.starter:t==="classic"?Gr.some(e=>e.id===i):t==="show"?Ws.some(e=>e.id===i):Math.floor((_i.find(e=>e.id===i)?.year??0)/10)*10===Number(t)&&!Ws.some(e=>e.id===i)}function _c(i){if(Zt=!1,i===qt)return;const t=nt;qt=i,nt=i?Vn[Be-1].story:Vn[Be-1].free,nt.muted=t.muted,nt.mode=t.mode,nt.night=t.night,nt.quality=t.quality,nt.lettering=t.lettering,kn=void 0,vn()}function bf(i){const t=Di(i);return!qt||mi(i)||!t||nt.cash<t?!1:(nt.cash-=t,nt.collection.push(i),Mc(i),!0)}let kn;function vn(){const i=qt?ld(Be):od(Be),t=Aa(i,JSON.stringify(nt));return t&&(Vn[Be-1].used=!0),Aa("nr400-play",qt?"story":"free"),Aa(mc,String(Be)),t}function no(i=nt.car){return nt.best[ud(i)]??null}function ud(i){const t=i===Qn.id?nt.mode:i+"-"+nt.mode;return is().weather?t+"-w"+is().weather:t}function Ha(i){return i===nt.car?nt.tuning:pl(nt.builds[i])}const yf=[Qn.id,"anzu","hakurei"];function xc(){const i=Vn[Be-1].free,t=Array.isArray(i.practiceCars)?i.practiceCars:[],e=[...new Set([...t,...yf])].filter(n=>_i.some(s=>s.id===n)).slice(0,3);if(!e.includes(i.car)){const n=_i.find(r=>r.id===i.car)?.drive,s=e.findIndex(r=>_i.find(a=>a.id===r)?.drive===n);e[Math.max(0,s)]=i.car}return e}function wf(i,t){if(qt||!Number.isInteger(i)||i<0||i>2||!_i.some(s=>s.id===t))return;const e=xc(),n=e.indexOf(t);n!==-1&&(e[n]=e[i]),e[i]=t,nt.practiceCars=e,e.includes(nt.car)?vn():fd(t)}function Mc(i){if(!(!mi(i)||!_i.some(t=>t.id===i))){if(!qt){const t=xc();t.includes(i)||(t[t.indexOf(nt.car)]=i),nt.practiceCars=t}fd(i)}}function fd(i){nt.builds[nt.car]={...nt.tuning},nt.tuning={...Ha(i)},nt.car=i,vn()}function Sf(i){if(Zt){i.prize=0;const{venue:n,weather:s}=is();return{best:cd(["drag",nt.mode,n,s].join("-"),i.finishTime),saved:!0}}const t=no();(!t||i.finishTime<t)&&(nt.best[ud(nt.car)]=i.finishTime),kn=void 0;const e=Tn();return e&&i.victory&&ns()&&(kn=e,nt.chapter++,i.prize+=e.bonus),qt||(i.prize=0),nt.cash+=i.prize,{best:t,saved:vn()}}function pd(i,t){return!qt||t==="stock"||nt.owned.includes(i+"/"+t)}function _o(i,t){const e=ze[i].find(n=>n.id===t);if(e){if(qt&&e.price>0&&!pd(i,t)){if(e.price>nt.cash)return;nt.cash-=e.price,nt.owned.push(i+"/"+t)}nt.tuning[i]=t,vn()}}const ss={drag:hd,road:dd,rally:gc},md=i=>String(i).padStart(2,"0"),Tf=Object.keys(Je),Cr=i=>Math.min(Je[i].pages.length*3,ss[i]()*3+2)-1,gd=i=>vc("nr400-manga-v1-"+i),vd=new Map;function Ef(i){const t=gd(i),e=vd.get(t)??Af(t),n=ss[i](),s=Cr(i),[r,a]=e.split("/").map(Number),o=Math.min(s,n*3);return r===n&&Number.isInteger(a)&&(a===-1||a>=Math.max(0,o-1)&&a<=s)?a:n>0&&r===n-1?Math.min(s,3*n-1):o}function Af(i){try{return localStorage.getItem(i)??"new"}catch{return"new"}}function bc(i,t){const e=gd(i),n=ss[i]()+"/"+t;vd.set(e,n);try{localStorage.setItem(e,n)}catch{}}const Me=document.createElement("dialog");Me.id="comic";Me.setAttribute("aria-label","NIGHT RUN 漫画");Me.innerHTML=`<section class="inkBook">
 <header><button id="comicIndex" aria-label="目次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>目次</button>
 <button id="toPaper" hidden>読書に戻る</button><div id="comicTitle"></div><button id="comicSkip"></button></header>
 <div id="leaves" aria-live="polite" aria-atomic="true" tabindex="-1"></div>
 <footer><button id="comicNext"></button><div id="comicCount"></div><button id="comicPrev">前へ <b>→</b></button></footer>
 <section id="contents" hidden></section>
 </section>`;document.body.append(Me);const Ne=i=>Me.querySelector(i),Ge=Ne("#leaves"),jn=Ne("#contents"),io=Ne("#comicNext"),Bi=Ne("#comicPrev"),Hr=Ne("#comicSkip"),Rf=matchMedia("(prefers-reduced-motion: reduce)");let He="drag",fn=0,Fn=!1,Vr=0,Ra="drag",Qs=!1,En,Ca;const Cf=()=>!Rf.matches&&typeof Ge.animate=="function";function zs(i){const{sheet:t,index:e}=J0.get(i);return`<div class="inkFrame"><img alt="" draggable="false" src="${Ku[t]}" style="--x:${-(e%3+.5)*100/3}%;--y:${-(Math.floor(e/3)+.5)*100/3}%"></div>`}function yc(i,t){const e=Je[He],n=Math.floor(i/3),s=i%3,[r,a,o,l,c]=t??e.pages[n][s],h=document.createElement("article");h.className="leaf layout-"+s,h.dataset.episode=String(n+1),h.dataset.page=String(s+1),h.dataset.route=He,h.dataset.scene=r;const d=!t&&s===0?Zu[r]:void 0;return h.innerHTML=`
  <div class="inkScene">${zs(r)}<p class="narration">${a}</p></div>
  <div class="inkVoice">${zs(o)}<div class="voice"><strong>${l}</strong><p>${c}</p></div></div>
  ${d?'<div class="inset">'+zs(d)+"</div>":""}
  ${s===2&&n===e.pages.length-1?'<span class="finalSeal">完</span>':""}`,h}function _d(){const i=Math.floor(fn/3);if(i>=ss[He]())return;const t=ed(He,i);Qs=!0,En=void 0,jn.hidden=!0,Me.classList.remove("contentsOpen"),Me.dataset.mode="memory",Ne("#toPaper").hidden=!0,Ne("#comicTitle").innerHTML="<span>"+Je[He].name+"</span><em>第"+(i+1)+"章　番外</em><h2>"+t[3]+"の本音</h2>",Hr.textContent="閉じる　×",Bi.disabled=!1,Bi.innerHTML="本編へ <b>→</b>",io.innerHTML="<b>←</b> 目次へ",Ne("#comicCount").innerHTML="<strong>"+Je[He].stages[i].title+"</strong>";const e=yc(fn+1,t);e.dataset.subject="memory",wc(e,0)}function Pr(i=0){Qs=!1,Bi.innerHTML="前へ <b>→</b>",En=void 0,jn.hidden=!0,Ne("#toPaper").hidden=!0,Me.classList.remove("contentsOpen");const t=Je[He],e=Math.floor(fn/3),n=fn%3,s=Cr(He),r=fn===s,a=n===2,o="第"+(e+1)+"章";Ne("#comicTitle").innerHTML=`<span>${t.name}</span><em>${a?"第"+(e+1)+"章　結末":o}</em><h2>${t.stages[e].title}</h2>`,Hr.textContent=Fn?"スキップ　»":"閉じる　×",Bi.disabled=fn<=Vr,io.innerHTML=r?(Fn?"章の確認へ":"目次に戻る")+"　»":"<b>←</b> "+(a?"次の章":"次のページ"),Ne("#comicCount").innerHTML=`<div class="inkPages">${[0,1,2].map(l=>'<i class="'+(n===l?"reading":e*3+l>s?"sealed":"")+'"></i>').join("")}<span>${md(n+1)} / 03</span></div><small>${r&&!a?"クリアで結末が開きます":a?"章クリア":"左をタップ ・ 右へスワイプ"}</small>`,wc(yc(fn),i),Fn&&bc(He,fn),Me.dataset.mode=Fn?"story":"archive"}function wc(i,t){Ca?.cancel(),Ge.querySelectorAll(".turning").forEach(n=>n.remove());const e=Ge.firstElementChild;if(Ge.replaceChildren(i),e&&t&&Cf()){const n=t>0?e:i;Ge.replaceChildren(t>0?i:e,n),e.classList.add("turning"),e.setAttribute("aria-hidden","true"),Ca=n.animate([{transform:"perspective(3650px) rotateY(0deg)",filter:"brightness(1)",boxShadow:"0 0 0 #0000"},{transform:"perspective(3650px) rotateY(-37deg)",filter:"brightness(.88)",boxShadow:"-26px 3px 26px #08081088",offset:.48},{transform:"perspective(3650px) rotateY(-90deg)",filter:"brightness(.5)",boxShadow:"-8px 0 24px #08081077"}],{duration:355,easing:"cubic-bezier(.45,0,.18,1)",direction:t>0?"normal":"reverse",fill:"both"}),Ca.onfinish=()=>{e.remove(),n.getAnimations().forEach(s=>s.cancel())}}}let Bn;function xd(i,t,e){const n=document.createElement("button");n.className="talkButton",n.setAttribute("aria-haspopup","dialog"),n.innerHTML=zs(t.opening[2])+"<span><small>レース後の漫画</small>"+t.opening[3]+'と話す</span><b aria-hidden="true">›</b>';const s=document.createElement("div");s.className="reviewStrip",i.replaceWith(s),s.append(n,i),n.onclick=r=>{r.stopPropagation(),!Me.open&&(Bn={talk:t,subject:"opening",proceed:e},He=t.route,Fn=!1,Me.classList.remove("contentsOpen"),jn.hidden=!0,Ne("#toPaper").hidden=!0,Ne("#comicIndex").hidden=!0,Me.dataset.mode="talk",Hr.textContent="結果に戻る　×",Bi.disabled=!1,ml("opening"),Me.showModal(),Ge.focus({preventScroll:!0}))}}function ml(i,t=0){if(!Bn)return;En=void 0,Bn.subject=i;const{talk:e}=Bn,n=i==="opening",s=yc(e.chapter*3+(n?0:1),e[i]);s.dataset.subject=i;const r={retry:"リトライ",pick:"車を選ぶ",ending:"結末を読む"}[e.action],a=e.opening[3];Ne("#comicTitle").innerHTML="<span>"+Je[He].name+"</span><em>第"+(e.chapter+1)+"章　走行後</em><h2>"+a+"と話す</h2>",Me.dataset.subject=i,Ne("#comicCount").innerHTML=n?"<strong>何を聞く？</strong><small>どちらも選べます</small>":"<strong>"+(i==="driving"?"走りのコツ":a+"の本音")+"</strong><small>02　/　02</small>",io.innerHTML=n?"<b>←</b> 走りのコツ":r+"　›",Bi.innerHTML=n?"本音を聞く <b>→</b>":"質問に戻る <b>→</b>",wc(s,t),Me.open&&Ge.focus({preventScroll:!0})}function Md(i,t=!1){if(!Bn)return;if(Bn.subject==="opening")return ml(i>0?"driving":"memory",1);if(i<0)return ml("opening",-1);const e=Bn.proceed;so(),t&&e()}function so(){En=void 0,Fn&&bc(He,-1),Ca?.cancel(),Bn&&(Bn=void 0,Ne("#comicIndex").hidden=!1,Bi.innerHTML="前へ <b>→</b>",delete Me.dataset.subject,delete Me.dataset.mode),Qs=!1,Me.close(),Ge.replaceChildren(),jn.replaceChildren()}function qs(i){if(!(!Me.open||!jn.hidden)){if(Bn)return Md(i);if(Qs)return i>0?Lr(He):Pr(-1);if(fn+i>Cr(He)){Fn?so():Lr(He);return}fn+i<Vr||(fn+=i,Pr(i))}}function Lr(i){En=void 0,Ra=i,Me.classList.add("contentsOpen"),jn.hidden=!1;const t=ss[i]();Ne("#toPaper").hidden=!Ge.childElementCount,Hr.textContent=Fn?"スキップ　»":"閉じる　×",Ne("#comicTitle").innerHTML="<span>NIGHT RUN</span><h2>漫画を読む</h2>",jn.innerHTML=`<nav>${Tf.map(e=>`<button data-book="${e}" aria-pressed="${i===e}">${Je[e].name}</button>`).join("")}</nav>
 <div class="shelf">${Je[i].stages.map((e,n)=>{if(n<t)return`<div class="collected"><button data-read="${n}">${zs(Je[i].pages[n][0][0])}<div><small>第${n+1}章　全3ページ</small><b>${e.title}</b></div></button><button data-memory="${n}" aria-label="第${n+1}章　${e.driver}の本音"><small>番外</small><b>${e.driver}の本音 ›</b></button></div>`;const s=n===t;return`<button data-read="${n}" ${s?"":"disabled"}>${s?zs(Je[i].pages[n][0][0]):'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'}<div><small>第${n+1}章</small><b>${e.title}</b></div><span>${s?"前半を読む":"未開放"}</span></button>`}).join("")}</div>
 <p>セーブ ${md(Be)}　／　 ${t===Je[i].stages.length?"全章クリア。番外から本音を読み返せます。":"クリアで結末・番外・次の章が開きます。"}</p>`,jn.scrollTop=0,Ne("[data-book][aria-pressed=true]").focus({preventScroll:!0})}jn.onclick=i=>{const t=i.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.book)Lr(t.dataset.book);else if(t.dataset.read!==void 0||t.dataset.memory!==void 0){const e=t.dataset.memory!==void 0,n=Number(t.dataset.memory??t.dataset.read)*3;if(e&&n+2>Cr(Ra)||n>Cr(Ra))return;Fn&&bc(He,-1),Fn=!1,He=Ra,Vr=0,fn=n,e?_d():Pr(),Ge.focus({preventScroll:!0})}}};function Sc(){!jn.hidden&&Ge.childElementCount?(Qs?_d():Pr(),Ge.focus({preventScroll:!0})):so()}io.onclick=()=>Bn?Md(1,!0):qs(1);Bi.onclick=()=>qs(-1);Ne("#toPaper").onclick=Sc;Hr.onclick=so;Ne("#comicIndex").onclick=()=>Lr(He);Me.oncancel=i=>{i.preventDefault(),Sc()};Ge.onpointerdown=i=>{En||!i.isPrimary||i.button!==0||(En={id:i.pointerId,x:i.clientX,y:i.clientY},Ge.setPointerCapture(i.pointerId))};Ge.onlostpointercapture=Ge.onpointercancel=i=>{En?.id===i.pointerId&&(En=void 0)};Ge.onpointerup=i=>{if(En?.id!==i.pointerId)return;const t=i.clientX-En.x,e=i.clientY-En.y;if(En=void 0,!(Math.abs(e)>Math.max(18,Math.abs(t)))){if(Math.abs(t)>32)qs(t>0?1:-1);else if(Math.abs(t)<14){const n=Ge.getBoundingClientRect();qs((Bn||Qs||fn>Vr)&&i.clientX-n.left>n.width*.67?-1:1)}}};window.addEventListener("keydown",i=>{if(!(!Me.open||i.ctrlKey||i.metaKey||i.altKey)&&(i.stopImmediatePropagation(),i.code!=="Tab")){if(i.code==="Escape"){i.preventDefault(),i.repeat||Sc();return}jn.hidden&&((i.code==="Space"||i.code==="Enter")&&i.target instanceof HTMLButtonElement&&i.target.matches(":focus-visible")||(i.preventDefault(),!i.repeat&&(["ArrowLeft","Enter","Space","PageDown"].includes(i.code)&&qs(1),["ArrowRight","PageUp"].includes(i.code)&&qs(-1))))}},!0);function Va(i,t=!1){if(Me.open)return;const e=t?Math.min(ss[i](),Je[i].pages.length-1)*3:Ef(i);e<0||(He=i,Vr=t?0:Math.max(0,Math.min(e,ss[i]()*3)),fn=e,Fn=!t,Pr(),Me.showModal(),Ge.focus({preventScroll:!0}))}function Pf(){Me.open||(Fn=!1,Lr("drag"),Me.showModal())}function bd(){return Me.open}const Lf={title:"Nissan SKYLINE 2000TURBO RS-X (R30) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_front.JPG",sha256:"e013720883b3e64d6c862b4c0a3491dec9b5593602d71a8580f8e2d2d6725887"},If={title:"Nissan SKYLINE 2000TURBO RS-X (R30) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_rear.JPG",sha256:"9111585fcb3e11b346e321a59aa4b3e924e553f3159a376adf52078b5514d533"},Df={title:"1989-1991 Nissan Skyline GT-R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1989-1991_Nissan_Skyline_GT-R_rear.jpg",sha256:"850e261a640ce7c5284a3b5de2289dc97464c3540e59f41b7f1f22cde3f3e34b"},Uf={title:"1990 Nissan Skyline GT-R front left.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1990_Nissan_Skyline_GT-R_front_left.jpg",sha256:"5f4a495448270327304ec48aa808f570e69144de294a5377c4ec8b484908091c"},kf={title:"The rearview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"03fe536de82ec45d714cb3da394a4776edd7ae5f2b4433c503b3a3fabfa41329"},Nf={title:"The frontview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"f92bfc4ef8fd12f889abb4145c7b500ffe160e1213c8bd6405d2d2ff05d98717"},Ff={title:"Nissan SKYLINE GTS (R33) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_front.JPG",sha256:"c0c5e76ea19e8533d532358011e95a49c46311306fc3afb3bbf45119e9c4d91b"},Of={title:"Nissan SKYLINE GTS (R33) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_rear.JPG",sha256:"bd433fea64b9040d76399539ebaffee6c60d7e5be6796dd63374e8cf7066e718"},zf={title:"Tuned Mazda RX-7 (FD3S) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Tuned_Mazda_RX-7_(FD3S)_front.jpg",sha256:"7aee365a85f2b621a84867e92e91f5ef35573a677747daea3d0fd3fde0fd713f"},Bf={title:"Mazda RX-7 (FD3S) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Mazda_RX-7_(FD3S)_rear.JPG",sha256:"bbebb7a75c44912d83eff8000631154b790f1a5337f45146672966e359c7d328"},Gf={title:"The rearview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"9acf2815dcdbd2bc3e58a8ddfd767aa2eeee0ca17b76f55fa04333ce51a748b9"},Hf={title:"The frontview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"4141c032dc22208a1b2cd8ac6e844fcc2af55b8d3b67aba7c825f76715202b64"},Vf={title:"Honda CIVIC SiR (E-EF9) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_front.jpg",sha256:"7a7f07af2610a017b32e8f96fc0e0c482433c18b67e1a20e43ab88243007ad2b"},Wf={title:"Honda CIVIC SiR (E-EF9) rear.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_rear.jpg",sha256:"3a6910d89a80092bba04d8eb816ea8b947434886e039db5b454e12c8d2c3cbb4"},Xf={title:"1998-2001 Honda Civic Type R.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R.jpg",sha256:"2d1f7e4e27d459e87dd28224614ddde4aff2033c15cb36c55f9115c073fa6c6a"},qf={title:"1998-2001 Honda Civic Type R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R_rear.jpg",sha256:"a79c027f48ba06dc95a2d21a843a4637bab3e2f7f3a71009885e66431a59097f"},xo={r3033:Lf,r3034:If,gtr0:Df,gtr11:Uf,skyR2:kf,skyF2:Nf,r33F:Ff,r33R:Of,rx7159:zf,fdR:Bf,suR:Gf,suF2:Hf,efF:Vf,efR:Wf,cvF:Xf,cvR:qf};const Tc="180",$f=0,mh=1,Yf=2,yd=1,jf=2,fi=3,Gi=0,_n=1,sn=2,Fi=0,Bs=1,Wa=2,gh=3,vh=4,Kf=5,ts=100,Zf=101,Jf=102,Qf=103,tp=104,ep=200,np=201,ip=202,sp=203,gl=204,vl=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,dp=212,up=213,fp=214,_l=0,xl=1,Ml=2,$s=3,bl=4,yl=5,wl=6,Sl=7,wd=0,pp=1,mp=2,Oi=0,gp=1,vp=2,_p=3,xp=4,Mp=5,bp=6,yp=7,Sd=300,Ys=301,js=302,Tl=303,El=304,ro=306,Rn=1e3,Ni=1001,Xa=1002,An=1003,wp=1004,Zr=1005,On=1006,Mo=1007,gi=1008,bi=1009,Td=1010,Ed=1011,Ir=1012,Ec=1013,rs=1014,vi=1015,Wr=1016,Ac=1017,Rc=1018,Dr=1020,Ad=35902,Rd=35899,Cd=1021,Pd=1022,zn=1023,Ur=1026,kr=1027,Ld=1028,Cc=1029,Id=1030,Pc=1031,Lc=1033,Pa=33776,La=33777,Ia=33778,Da=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Ll=36196,Il=37492,Dl=37496,Ul=37808,kl=37809,Nl=37810,Fl=37811,Ol=37812,zl=37813,Bl=37814,Gl=37815,Hl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,$l=37821,Yl=36492,jl=36494,Kl=36495,Zl=36283,Jl=36284,Ql=36285,tc=36286,Sp=3200,Tp=3201,Dd=0,Ep=1,Ui="",$e="srgb",Ks="srgb-linear",qa="linear",ve="srgb",us=7680,_h=519,Ap=512,Rp=513,Cp=514,Ud=515,Pp=516,Lp=517,Ip=518,Dp=519,ec=35044,xh=35048,Mh="300 es",ii=2e3,$a=2001;class tr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bh=1234567;const br=Math.PI/180,Nr=180/Math.PI;function xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Ic(i,t){return(i%t+t)%t}function Up(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kp(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function Np(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function Fp(i,t=1){return t-Math.abs(Ic(i,t*2)-t)}function Op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gp(i,t){return i+Math.random()*(t-i)}function Hp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(bh=i);let t=bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wp(i){return i*br}function Xp(i){return i*Nr}function qp(i){return(i&i-1)===0&&i!==0}function $p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const gn={DEG2RAD:br,RAD2DEG:Nr,generateUUID:xi,clamp:ae,euclideanModulo:Ic,mapLinear:Up,inverseLerp:kp,lerp:yr,damp:Np,pingpong:Fp,smoothstep:Op,smootherstep:zp,randInt:Bp,randFloat:Gp,randFloatSpread:Hp,seededRandom:Vp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:$p,floorPowerOfTwo:Yp,setQuaternionFromProperEuler:jp,normalize:me,denormalize:$n};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],p=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(d!==g||l!==f||c!==p||h!==v){let m=1-o;const u=l*f+c*p+h*v+d*g,b=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const A=Math.sqrt(y),R=Math.atan2(A,u*b);m=Math.sin(m*R)/A,o=Math.sin(o*R)/A}const M=o*b;if(l=l*m+f*M,c=c*m+p*M,h=h*m+v*M,d=d*m+g*M,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+h*d+l*p-c*f,t[e+1]=l*v+h*f+c*d-o*p,t[e+2]=c*v+h*p+o*f-l*d,t[e+3]=h*v-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"YXZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"ZXY":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"ZYX":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"YZX":this._x=f*h*d+c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d-f*p*v;break;case"XZY":this._x=f*h*d-c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bo=new z,yh=new Xr;class ie{constructor(t,e,n,s,r,a,o,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],v=n[8],g=s[0],m=s[3],u=s[6],b=s[1],y=s[4],M=s[7],A=s[2],R=s[5],E=s[8];return r[0]=a*g+o*b+l*A,r[3]=a*m+o*y+l*R,r[6]=a*u+o*M+l*E,r[1]=c*g+h*b+d*A,r[4]=c*m+h*y+d*R,r[7]=c*u+h*M+d*E,r[2]=f*g+p*b+v*A,r[5]=f*m+p*y+v*R,r[8]=f*u+p*M+v*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,v=e*d+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new ie;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){const i=Fr("canvas");return i.style.display="block",i}const wh={};function Or(i){i in wh||(wh[i]=!0,console.warn(i))}function Zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Sh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:qa,toXYZ:Sh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Sh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const de=Jp();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fs;class Qp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Fr("canvas")),fs.width=t.width,fs.height=t.height;const s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tm=0;class Dc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wo(s[a].image)):r.push(wo(s[a]))}else r=wo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let em=0;const So=new z;class Ye extends tr{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Ni,s=Ni,r=On,a=gi,o=zn,l=bi,c=Ye.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=xi(),this.name="",this.source=new Dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(So).x}get height(){return this.source.getSize(So).y}get depth(){return this.source.getSize(So).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Sd;Ye.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],v=l[9],g=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,A=(u+1)/2,R=(h+f)/4,E=(d+g)/4,w=(v+m)/4;return y>M&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=E/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=w/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(d-g)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends tr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ye(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends nm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nd extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qr{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Qr.subVectors(this.max,rr),ps.subVectors(t.a,rr),ms.subVectors(t.b,rr),gs.subVectors(t.c,rr),Si.subVectors(ms,ps),Ti.subVectors(gs,ms),Xi.subVectors(ps,gs);let e=[0,-Si.z,Si.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,Si.z,0,-Si.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-Si.y,Si.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!To(e,ps,ms,gs,Qr)||(e=[1,0,0,0,1,0,0,0,1],!To(e,ps,ms,gs,Qr))?!1:(ta.crossVectors(Si,Ti),e=[ta.x,ta.y,ta.z],To(e,ps,ms,gs,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new z,new z,new z,new z,new z,new z,new z,new z],Wn=new z,Jr=new qr,ps=new z,ms=new z,gs=new z,Si=new z,Ti=new z,Xi=new z,rr=new z,Qr=new z,ta=new z,qi=new z;function To(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);const o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const sm=new qr,ar=new z,Eo=new z;class ao{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);const e=ar.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Eo)),this.expandByPoint(ar.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const li=new z,Ao=new z,ea=new z,Ei=new z,Ro=new z,na=new z,Co=new z;class Fd{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ao.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Ao);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=Ei.dot(this.direction),l=-Ei.dot(ea),c=Ei.lengthSq(),h=Math.abs(1-a*a);let d,f,p,v;if(h>0)if(d=a*l-o,f=a*o-l,v=r*h,d>=0)if(f>=-v)if(f<=v){const g=1/h;d*=g,f*=g,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ao).addScaledVector(ea,f),p}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Ro.subVectors(e,t),na.subVectors(n,t),Co.crossVectors(Ro,na);let a=this.direction.dot(Co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);const l=o*this.direction.dot(na.crossVectors(Ei,na));if(l<0)return null;const c=o*this.direction.dot(Ro.cross(Ei));if(c<0||l+c>a)return null;const h=-o*Ei.dot(Co);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,n,s,r,a,o,l,c,h,d,f,p,v,g,m){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,p,v,g,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,p,v,g,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=v,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+v*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=v+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*d,v=c*h,g=c*d;e[0]=f+g*o,e[4]=v*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-v,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*d,v=c*h,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=v*c-p,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=p*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-f*d,e[8]=v*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+v,e[10]=f-g*d}else if(t.order==="XZY"){const f=a*l,p=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=a*h,e[9]=p*d-v,e[2]=v*d-p,e[6]=o*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,am)}lookAt(t,e,n){const s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ai.crossVectors(n,yn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ai.crossVectors(n,yn)),Ai.normalize(),ia.crossVectors(yn,Ai),s[0]=Ai.x,s[4]=ia.x,s[8]=yn.x,s[1]=Ai.y,s[5]=ia.y,s[9]=yn.y,s[2]=Ai.z,s[6]=ia.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],v=n[2],g=n[6],m=n[10],u=n[14],b=n[3],y=n[7],M=n[11],A=n[15],R=s[0],E=s[4],w=s[8],_=s[12],x=s[1],T=s[5],C=s[9],S=s[13],P=s[2],I=s[6],N=s[10],G=s[14],F=s[3],X=s[7],j=s[11],ot=s[15];return r[0]=a*R+o*x+l*P+c*F,r[4]=a*E+o*T+l*I+c*X,r[8]=a*w+o*C+l*N+c*j,r[12]=a*_+o*S+l*G+c*ot,r[1]=h*R+d*x+f*P+p*F,r[5]=h*E+d*T+f*I+p*X,r[9]=h*w+d*C+f*N+p*j,r[13]=h*_+d*S+f*G+p*ot,r[2]=v*R+g*x+m*P+u*F,r[6]=v*E+g*T+m*I+u*X,r[10]=v*w+g*C+m*N+u*j,r[14]=v*_+g*S+m*G+u*ot,r[3]=b*R+y*x+M*P+A*F,r[7]=b*E+y*T+M*I+A*X,r[11]=b*w+y*C+M*N+A*j,r[15]=b*_+y*S+M*G+A*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],v=t[3],g=t[7],m=t[11],u=t[15];return v*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+g*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],v=t[12],g=t[13],m=t[14],u=t[15],b=d*m*c-g*f*c+g*l*p-o*m*p-d*l*u+o*f*u,y=v*f*c-h*m*c-v*l*p+a*m*p+h*l*u-a*f*u,M=h*g*c-v*d*c+v*o*p-a*g*p-h*o*u+a*d*u,A=v*d*l-h*g*l-v*o*f+a*g*f+h*o*m-a*d*m,R=e*b+n*y+s*M+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return t[0]=b*E,t[1]=(g*f*r-d*m*r-g*s*p+n*m*p+d*s*u-n*f*u)*E,t[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*u+n*l*u)*E,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*E,t[4]=y*E,t[5]=(h*m*r-v*f*r+v*s*p-e*m*p-h*s*u+e*f*u)*E,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*u-e*l*u)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*E,t[8]=M*E,t[9]=(v*d*r-h*g*r-v*n*p+e*g*p+h*n*u-e*d*u)*E,t[10]=(a*g*r-v*o*r+v*n*c-e*g*c-a*n*u+e*o*u)*E,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*E,t[12]=A*E,t[13]=(h*g*s-v*d*s+v*n*f-e*g*f-h*n*m+e*d*m)*E,t[14]=(v*o*s-a*g*s-v*n*l+e*g*l+a*n*m-e*o*m)*E,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,v=r*d,g=a*h,m=a*d,u=o*d,b=l*c,y=l*h,M=l*d,A=n.x,R=n.y,E=n.z;return s[0]=(1-(g+u))*A,s[1]=(p+M)*A,s[2]=(v-y)*A,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(f+u))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(v+y)*E,s[9]=(m-b)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);const c=1/r,h=1/a,d=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ii,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s);let v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===ii)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===$a)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ii,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s);let v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===ii)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===$a)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vs=new z,Xn=new Ae,rm=new z(0,0,0),am=new z(1,1,1),Ai=new z,ia=new z,yn=new z,Eh=new Ae,Ah=new Xr;class yi{constructor(t=0,e=0,n=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Od{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let om=0;const Rh=new z,_s=new Xr,ci=new Ae,sa=new z,or=new z,lm=new z,cm=new Xr,Ch=new z(1,0,0),Ph=new z(0,1,0),Lh=new z(0,0,1),Ih={type:"added"},hm={type:"removed"},xs={type:"childadded",child:null},Po={type:"childremoved",child:null};class ln extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new z,e=new yi,n=new Xr,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ie}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(or,sa,this.up):ci.lookAt(sa,or,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ci),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ln.DEFAULT_UP=new z(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new z,hi=new z,Lo=new z,di=new z,Ms=new z,bs=new z,Dh=new z,Io=new z,Do=new z,Uo=new z,ko=new Ee,No=new Ee,Fo=new Ee;class Nn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),hi.subVectors(n,e),Lo.subVectors(t,e);const a=qn.dot(qn),o=qn.dot(hi),l=qn.dot(Lo),c=hi.dot(hi),h=hi.dot(Lo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ko.setScalar(0),No.setScalar(0),Fo.setScalar(0),ko.fromBufferAttribute(t,e),No.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),hi.subVectors(t,e),qn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),qn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ms.subVectors(s,n),bs.subVectors(r,n),Io.subVectors(t,n);const l=Ms.dot(Io),c=bs.dot(Io);if(l<=0&&c<=0)return e.copy(n);Do.subVectors(t,s);const h=Ms.dot(Do),d=bs.dot(Do);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);Uo.subVectors(t,r);const p=Ms.dot(Uo),v=bs.dot(Uo);if(v>=0&&p<=v)return e.copy(r);const g=p*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(bs,o);const m=h*v-p*d;if(m<=0&&d-h>=0&&p-v>=0)return Dh.subVectors(r,s),o=(d-h)/(d-h+(p-v)),e.copy(s).addScaledVector(Dh,o);const u=1/(m+g+f);return a=g*u,o=f*u,e.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Ic(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return de.workingToColorSpace(en.copy(this),t),Math.round(ae(en.r*255,0,255))*65536+Math.round(ae(en.g*255,0,255))*256+Math.round(ae(en.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(en.copy(this),e);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=$e){de.workingToColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(ra);const n=yr(Ri.h,ra.h,e),s=yr(Ri.s,ra.s,e),r=yr(Ri.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new re;re.NAMES=zd;let dm=0;class as extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Bs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oo extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new z,aa=new Ct;let um=0;class je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}}class Bd extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gd extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let fm=0;const In=new Ae,zo=new ln,ys=new z,wn=new qr,lr=new qr,qe=new z;class we extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Gd:Bd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(wn.min,lr.min),wn.expandByPoint(qe),qe.addVectors(wn.max,lr.max),wn.expandByPoint(qe)):(wn.expandByPoint(lr.min),wn.expandByPoint(lr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),qe.add(ys)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new z,l[w]=new z;const c=new z,h=new z,d=new z,f=new Ct,p=new Ct,v=new Ct,g=new z,m=new z;function u(w,_,x){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),v.fromBufferAttribute(r,x),h.sub(c),d.sub(c),p.sub(f),v.sub(f);const T=1/(p.x*v.y-v.x*p.y);isFinite(T)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(T),o[w].add(g),o[_].add(g),o[x].add(g),l[w].add(m),l[_].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,_=b.length;w<_;++w){const x=b[w],T=x.start,C=x.count;for(let S=T,P=T+C;S<P;S+=3)u(t.getX(S+0),t.getX(S+1),t.getX(S+2))}const y=new z,M=new z,A=new z,R=new z;function E(w){A.fromBufferAttribute(s,w),R.copy(A);const _=o[w];y.copy(_),y.sub(A.multiplyScalar(A.dot(_))).normalize(),M.crossVectors(R,_);const T=M.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,T)}for(let w=0,_=b.length;w<_;++w){const x=b[w],T=x.start,C=x.count;for(let S=T,P=T+C;S<P;S+=3)E(t.getX(S+0)),E(t.getX(S+1)),E(t.getX(S+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){const v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let u=0;u<h;u++)f[v++]=c[p++]}return new je(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uh=new Ae,$i=new Fd,oa=new ao,kh=new z,la=new z,ca=new z,ha=new z,Bo=new z,da=new z,Nh=new z,ua=new z;class Ve extends ln{constructor(t=new we,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Bo.fromBufferAttribute(d,t),a?da.addScaledVector(Bo,h):da.addScaledVector(Bo.sub(e),h))}e.add(da)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(oa.containsPoint($i.origin)===!1&&($i.intersectSphere(oa,kh)===null||$i.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],u=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,A=y;M<A;M+=3){const R=o.getX(M),E=o.getX(M+1),w=o.getX(M+2);s=fa(this,u,t,n,c,h,d,R,E,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=v,u=g;m<u;m+=3){const b=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=fa(this,a,t,n,c,h,d,b,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],u=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,A=y;M<A;M+=3){const R=M,E=M+1,w=M+2;s=fa(this,u,t,n,c,h,d,R,E,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=v,u=g;m<u;m+=3){const b=m,y=m+1,M=m+2;s=fa(this,a,t,n,c,h,d,b,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pm(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:i}}function fa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);const h=pm(i,t,e,n,la,ca,ha,Nh);if(h){const d=new z;Nn.getBarycoord(Nh,la,ca,ha,d),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,l,c,d,new Ct)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,d,new Ct)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new z,materialIndex:0};Nn.getNormal(la,ca,ha,f.normal),h.face=f,h.barycoord=d}return h}class os extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function v(g,m,u,b,y,M,A,R,E,w,_){const x=M/E,T=A/w,C=M/2,S=A/2,P=R/2,I=E+1,N=w+1;let G=0,F=0;const X=new z;for(let j=0;j<N;j++){const ot=j*T-S;for(let dt=0;dt<I;dt++){const wt=dt*x-C;X[g]=wt*b,X[m]=ot*y,X[u]=P,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[u]=R>0?1:-1,h.push(X.x,X.y,X.z),d.push(dt/E),d.push(1-j/w),G+=1}}for(let j=0;j<w;j++)for(let ot=0;ot<E;ot++){const dt=f+ot+I*j,wt=f+ot+I*(j+1),Vt=f+(ot+1)+I*(j+1),et=f+(ot+1)+I*j;l.push(dt,wt,et),l.push(wt,Vt,et),F+=6}o.addGroup(p,F,_),p+=F,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=Zs(i[e]);for(const s in n)t[s]=n[s]}return t}function mm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const gm={clone:Zs,merge:on};var vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vd extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new z,Fh=new Ct,Oh=new Ct;class nn extends Vd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Ss=1;class xm extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(ws,Ss,t,e);s.layers=this.layers,this.add(s);const r=new nn(ws,Ss,t,e);r.layers=this.layers,this.add(r);const a=new nn(ws,Ss,t,e);a.layers=this.layers,this.add(a);const o=new nn(ws,Ss,t,e);o.layers=this.layers,this.add(o);const l=new nn(ws,Ss,t,e);l.layers=this.layers,this.add(l);const c=new nn(ws,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wd extends Ye{constructor(t=[],e=Ys,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mm extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Fi});r.uniforms.tEquirect.value=e;const a=new Ve(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=On),new xm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class xe extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bm={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),u=this._getHandJoint(c,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new zr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uc extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ym{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new z;class Ya{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ya(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class kc extends as{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const cr=new z,Es=new z,As=new z,Rs=new Ct,hr=new Ct,Xd=new Ae,pa=new z,dr=new z,ma=new z,zh=new Ct,Ho=new Ct,Bh=new Ct;class ja extends ln{constructor(t=new kc){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ym(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Ya(n,3,0,!1)),Ts.setAttribute("uv",new Ya(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ga(pa.set(-.5,-.5,0),As,a,Es,s,r),ga(dr.set(.5,-.5,0),As,a,Es,s,r),ga(ma.set(.5,.5,0),As,a,Es,s,r),zh.set(0,0),Ho.set(1,0),Bh.set(1,1);let o=t.ray.intersectTriangle(pa,dr,ma,!1,cr);if(o===null&&(ga(dr.set(-.5,.5,0),As,a,Es,s,r),Ho.set(0,1),o=t.ray.intersectTriangle(pa,ma,dr,!1,cr),o===null))return;const l=t.ray.origin.distanceTo(cr);l<t.near||l>t.far||e.push({distance:l,point:cr.clone(),uv:Nn.getInterpolation(cr,pa,dr,ma,zh,Ho,Bh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ga(i,t,e,n,s,r){Rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*Rs.x-s*Rs.y,hr.y=s*Rs.x+r*Rs.y):hr.copy(Rs),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(Xd)}class qd extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,l,c=An,h=An,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vo=new z,wm=new z,Sm=new ie;class Ji{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vo.subVectors(n,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(Vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new ao,Tm=new Ct(.5,.5),va=new z;class $d{constructor(t=new Ji,e=new Ji,n=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],v=r[8],g=r[9],m=r[10],u=r[11],b=r[12],y=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,u-v,A-b).normalize(),s[1].setComponents(c+a,p+h,u+v,A+b).normalize(),s[2].setComponents(c+o,p+d,u+g,A+y).normalize(),s[3].setComponents(c-o,p-d,u-g,A-y).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,u-m,A-M).normalize();else if(s[4].setComponents(c-l,p-f,u-m,A-M).normalize(),e===ii)s[5].setComponents(c+l,p+f,u+m,A+M).normalize();else if(e===$a)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);const e=Tm.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yd extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gh=new Ae,nc=new Fd,_a=new ao,xa=new z;class Nc extends ln{constructor(t=new we,e=new Yd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Gh.copy(s).invert(),nc.copy(t.ray).applyMatrix4(Gh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,g=p;v<g;v++){const m=c.getX(v);xa.fromBufferAttribute(d,m),Hh(xa,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p;v<g;v++)xa.fromBufferAttribute(d,v),Hh(xa,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hh(i,t,e,n,s,r,a){const o=nc.distanceSqToPoint(i);if(o<e){const l=new z;nc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Em extends Ye{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jd extends Ye{constructor(t,e,n=rs,s,r,a,o=An,l=An,c,h=Ur,d=1){if(h!==Ur&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Kd extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ka extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,p=2*d+f,v=n*2+r,g=s+1,m=new z,u=new z;for(let b=0;b<=v;b++){let y=0,M=0,A=0,R=0;if(b<=n){const _=b/n,x=_*Math.PI/2;M=-h-t*Math.cos(x),A=t*Math.sin(x),R=-t*Math.cos(x),y=_*d}else if(b<=n+r){const _=(b-n)/r;M=-h+_*e,A=t,R=0,y=d+_*f}else{const _=(b-n-r)/n,x=_*Math.PI/2;M=h+t*Math.sin(x),A=t*Math.cos(x),R=t*Math.sin(x),y=d+f+_*d}const E=Math.max(0,Math.min(1,y/p));let w=0;b===0?w=.5/s:b===v&&(w=-.5/s);for(let _=0;_<=s;_++){const x=_/s,T=x*Math.PI*2,C=Math.sin(T),S=Math.cos(T);u.x=-A*S,u.y=M,u.z=A*C,o.push(u.x,u.y,u.z),m.set(-A*S,R,A*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(x+w,E)}if(b>0){const _=(b-1)*g;for(let x=0;x<s;x++){const T=_+x,C=_+x+1,S=b*g+x,P=b*g+x+1;a.push(T,C,S),a.push(C,P,S)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class cn extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new z,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ue extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],p=[];let v=0;const g=[],m=n/2;let u=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function b(){const M=new z,A=new z;let R=0;const E=(e-t)/n;for(let w=0;w<=r;w++){const _=[],x=w/r,T=x*(e-t)+t;for(let C=0;C<=s;C++){const S=C/s,P=S*l+o,I=Math.sin(P),N=Math.cos(P);A.x=T*I,A.y=-x*n+m,A.z=T*N,d.push(A.x,A.y,A.z),M.set(I,E,N).normalize(),f.push(M.x,M.y,M.z),p.push(S,1-x),_.push(v++)}g.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){const x=g[_][w],T=g[_+1][w],C=g[_+1][w+1],S=g[_][w+1];(t>0||_!==0)&&(h.push(x,T,S),R+=3),(e>0||_!==r-1)&&(h.push(T,C,S),R+=3)}c.addGroup(u,R,0),u+=R}function y(M){const A=v,R=new Ct,E=new z;let w=0;const _=M===!0?t:e,x=M===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),v++;const T=v;for(let C=0;C<=s;C++){const P=C/s*l+o,I=Math.cos(P),N=Math.sin(P);E.x=_*N,E.y=m*x,E.z=_*I,d.push(E.x,E.y,E.z),f.push(0,x,0),R.x=I*.5+.5,R.y=N*.5*x+.5,p.push(R.x,R.y),v++}for(let C=0;C<s;C++){const S=A+C,P=T+C;M===!0?h.push(P,P+1,S):h.push(P+1,P,S),w+=3}c.addGroup(u,w,M===!0?1:2),u+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const y=new z,M=new z,A=new z;for(let R=0;R<e.length;R+=3)p(e[R+0],y),p(e[R+1],M),p(e[R+2],A),l(y,M,A,b)}function l(b,y,M,A){const R=A+1,E=[];for(let w=0;w<=R;w++){E[w]=[];const _=b.clone().lerp(M,w/R),x=y.clone().lerp(M,w/R),T=R-w;for(let C=0;C<=T;C++)C===0&&w===R?E[w][C]=_:E[w][C]=_.clone().lerp(x,C/T)}for(let w=0;w<R;w++)for(let _=0;_<2*(R-w)-1;_++){const x=Math.floor(_/2);_%2===0?(f(E[w][x+1]),f(E[w+1][x]),f(E[w][x])):(f(E[w][x+1]),f(E[w+1][x+1]),f(E[w+1][x]))}}function c(b){const y=new z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const b=new z;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];const M=m(b)/2/Math.PI+.5,A=u(b)/Math.PI+.5;a.push(M,1-A)}v(),d()}function d(){for(let b=0;b<a.length;b+=6){const y=a[b+0],M=a[b+2],A=a[b+4],R=Math.max(y,M,A),E=Math.min(y,M,A);R>.9&&E<.1&&(y<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,y){const M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function v(){const b=new z,y=new z,M=new z,A=new z,R=new Ct,E=new Ct,w=new Ct;for(let _=0,x=0;_<r.length;_+=9,x+=6){b.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),R.set(a[x+0],a[x+1]),E.set(a[x+2],a[x+3]),w.set(a[x+4],a[x+5]),A.copy(b).add(y).add(M).divideScalar(3);const T=m(A);g(R,x+0,b,T),g(E,x+2,y,T),g(w,x+4,M,T)}}function g(b,y,M,A){A<0&&b.x===1&&(a[y]=b.x-1),M.x===0&&M.z===0&&(a[y]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new z,s=[],r=[],a=[],o=new z,l=new Ae;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zd extends wi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Am extends Zd{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ma=new z,Wo=new Oc,Xo=new Oc,qo=new Oc;class Jd extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),c=Ma);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Wo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,v,g,m),Xo.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,v,g,m),qo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Xo.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),qo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Wo.calc(l),Xo.calc(l),qo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Rm(i,t){const e=1-i;return e*e*t}function Cm(i,t){return 2*(1-i)*i*t}function Pm(i,t){return i*i*t}function wr(i,t,e,n){return Rm(i,t)+Cm(i,e)+Pm(i,n)}function Lm(i,t){const e=1-i;return e*e*e*t}function Im(i,t){const e=1-i;return 3*e*e*i*t}function Dm(i,t){return 3*(1-i)*i*i*t}function Um(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return Lm(i,t)+Im(i,e)+Dm(i,n)+Um(i,s)}class km extends wi{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nm extends wi{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y),Sr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fm extends wi{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Om extends wi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zm extends wi{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qd extends wi{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y),wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bm extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vh(o,l.x,c.x,h.x,d.x),Vh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}}var Gm=Object.freeze({__proto__:null,ArcCurve:Am,CatmullRomCurve3:Jd,CubicBezierCurve:km,CubicBezierCurve3:Nm,EllipseCurve:Zd,LineCurve:Fm,LineCurve3:Om,QuadraticBezierCurve:zm,QuadraticBezierCurve3:Qd,SplineCurve:Bm});class lo extends we{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,f=new Ct,p=new z,v=new z,g=new z;let m=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,p.x=u*1,p.y=-m,p.z=u*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let b=0;b<=e;b++){const y=n+b*h*s,M=Math.sin(y),A=Math.cos(y);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*M,d.y=t[R].y,d.z=t[R].x*A,a.push(d.x,d.y,d.z),f.x=b/e,f.y=R/(t.length-1),o.push(f.x,f.y);const E=l[3*R+0]*M,w=l[3*R+1],_=l[3*R+0]*A;c.push(E,w,_)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){const M=y+b*t.length,A=M,R=M+t.length,E=M+t.length+1,w=M+1;r.push(A,R,w),r.push(E,w,R)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.points,t.segments,t.phiStart,t.phiLength)}}class zc extends Fc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zc(t.radius,t.detail)}}class Hi extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],v=[],g=[],m=[];for(let u=0;u<h;u++){const b=u*f-a;for(let y=0;y<c;y++){const M=y*d-r;v.push(M,-b,0),g.push(0,0,1),m.push(y/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){const y=b+c*u,M=b+c*(u+1),A=b+1+c*(u+1),R=b+1+c*u;p.push(y,M,R),p.push(M,A,R)}this.setIndex(p),this.setAttribute("position",new ne(v,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gn extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new z,f=new z,p=[],v=[],g=[],m=[];for(let u=0;u<=n;u++){const b=[],y=u/n;let M=0;u===0&&a===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){const R=A/e;d.x=-t*Math.cos(s+R*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+R*r)*Math.sin(a+y*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(R+M,1-y),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){const y=h[u][b+1],M=h[u][b],A=h[u+1][b],R=h[u+1][b+1];(u!==0||a>0)&&p.push(y,M,R),(u!==n-1||l<Math.PI)&&p.push(M,A,R)}this.setIndex(p),this.setAttribute("position",new ne(v,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kn extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new z,d=new z,f=new z;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const g=v/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const g=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,u=(s+1)*(p-1)+v,b=(s+1)*p+v;a.push(g,m,b),a.push(m,u,b)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bc extends we{constructor(t=new Qd(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new z,l=new z,c=new Ct;let h=new z;const d=[],f=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),u()}function m(y){h=t.getPointAt(y/e,h);const M=a.normals[y],A=a.binormals[y];for(let R=0;R<=s;R++){const E=R/s*Math.PI*2,w=Math.sin(E),_=-Math.cos(E);l.x=_*M.x+w*A.x,l.y=_*M.y+w*A.y,l.z=_*M.z+w*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function u(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const A=(s+1)*(y-1)+(M-1),R=(s+1)*y+(M-1),E=(s+1)*y+M,w=(s+1)*(y-1)+M;v.push(A,R,w),v.push(R,E,w)}}function b(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bc(new Gm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Hm extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vm extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _r extends as{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new re(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const $o={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Wm{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Xm=new Wm;class Gc{constructor(t){this.manager=t!==void 0?t:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cs=new WeakMap;class tu extends Gc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=$o.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Cs.get(a);d===void 0&&(d=[],Cs.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=Fr("img");function l(){h(),e&&e(this);const d=Cs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}Cs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),$o.remove(`image:${t}`);const f=Cs.get(this)||[];for(let p=0;p<f.length;p++){const v=f[p];v.onError&&v.onError(d)}Cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$o.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Js extends Gc{constructor(t){super(t)}load(t,e,n,s){const r=new Ye,a=new tu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class qm extends Vd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $m extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Wh(i,t,e,n){const s=Ym(n);switch(e){case Cd:return i*t;case Ld:return i*t/s.components*s.byteLength;case Cc:return i*t/s.components*s.byteLength;case Id:return i*t*2/s.components*s.byteLength;case Pc:return i*t*2/s.components*s.byteLength;case Pd:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Lc:return i*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case bi:case Td:return{byteLength:1,components:1};case Ir:case Ed:case Wr:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case rs:case Ec:case vi:return{byteLength:4,components:1};case Ad:case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);function eu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){const v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){const g=d[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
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
#endif`,Y1=`struct PhysicalMaterial {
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
}`,j1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,u2=`#define LAMBERT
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
}`,f2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,v2=`#define PHONG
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
}`,_2=`#define PHONG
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
}`,x2=`#define STANDARD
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
}`,M2=`#define STANDARD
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
}`,b2=`#define TOON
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
}`,y2=`#define TOON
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
}`,w2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,A2=`uniform float rotation;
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
}`,R2=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Km,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:t1,alphatest_pars_fragment:e1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:a1,beginnormal_vertex:o1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:v1,color_vertex:_1,common:x1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:b1,displacementmap_pars_vertex:y1,displacementmap_vertex:w1,emissivemap_fragment:S1,emissivemap_pars_fragment:T1,colorspace_fragment:E1,colorspace_pars_fragment:A1,envmap_fragment:R1,envmap_common_pars_fragment:C1,envmap_pars_fragment:P1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:H1,envmap_vertex:I1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:k1,fog_pars_fragment:N1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:O1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:B1,lights_pars_begin:G1,lights_toon_fragment:V1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:$1,lights_physical_pars_fragment:Y1,lights_fragment_begin:j1,lights_fragment_maps:K1,lights_fragment_end:Z1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:dg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:vg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:yg,opaque_fragment:wg,packing:Sg,premultiplied_alpha_fragment:Tg,project_vertex:Eg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ug,skinbase_vertex:kg,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:$g,worldpos_vertex:Yg,background_vert:jg,background_frag:Kg,backgroundCube_vert:Zg,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:t2,depth_vert:e2,depth_frag:n2,distanceRGBA_vert:i2,distanceRGBA_frag:s2,equirect_vert:r2,equirect_frag:a2,linedashed_vert:o2,linedashed_frag:l2,meshbasic_vert:c2,meshbasic_frag:h2,meshlambert_vert:d2,meshlambert_frag:u2,meshmatcap_vert:f2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:v2,meshphong_frag:_2,meshphysical_vert:x2,meshphysical_frag:M2,meshtoon_vert:b2,meshtoon_frag:y2,points_vert:w2,points_frag:S2,shadow_vert:T2,shadow_frag:E2,sprite_vert:A2,sprite_frag:R2},yt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ei={basic:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new re(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:on([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:on([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new re(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:on([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:on([yt.points,yt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:on([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:on([yt.common,yt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:on([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:on([yt.sprite,yt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:on([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:on([yt.lights,yt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ei.physical={uniforms:on([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const ba={r:0,b:0,g:0},ji=new yi,C2=new Ae;function P2(i,t,e,n,s,r,a){const o=new re(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function v(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1;const A=v(y);A===null?u(o,l):A&&A.isColor&&(u(A,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){const A=v(M);A&&(A.isCubeTexture||A.mapping===ro)?(h===void 0&&(h=new Ve(new os(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Zs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(M.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(ji)),h.material.toneMapped=de.getTransfer(A.colorSpace)!==ve,(d!==A||f!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=A,f=A.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ve(new Hi(2,2),new Fe({name:"BackgroundMaterial",uniforms:Zs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=de.getTransfer(A.colorSpace)!==ve,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=A,f=A.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,M){y.getRGB(ba,Hd(i)),n.buffers.color.setClear(ba.r,ba.g,ba.b,M,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(o,l)},render:g,addToRenderList:m,dispose:b}}function L2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,T,C,S,P){let I=!1;const N=d(S,C,T);r!==N&&(r=N,c(r.object)),I=p(x,S,C,P),I&&v(x,S,C,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(x,T,C,S),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,T,C){const S=C.wireframe===!0;let P=n[x.id];P===void 0&&(P={},n[x.id]=P);let I=P[T.id];I===void 0&&(I={},P[T.id]=I);let N=I[S];return N===void 0&&(N=f(l()),I[S]=N),N}function f(x){const T=[],C=[],S=[];for(let P=0;P<e;P++)T[P]=0,C[P]=0,S[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:S,object:x,attributes:{},index:null}}function p(x,T,C,S){const P=r.attributes,I=T.attributes;let N=0;const G=C.getAttributes();for(const F in G)if(G[F].location>=0){const j=P[F];let ot=I[F];if(ot===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),j===void 0||j.attribute!==ot||ot&&j.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==S}function v(x,T,C,S){const P={},I=T.attributes;let N=0;const G=C.getAttributes();for(const F in G)if(G[F].location>=0){let j=I[F];j===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(j=x.instanceColor));const ot={};ot.attribute=j,j&&j.data&&(ot.data=j.data),P[F]=ot,N++}r.attributes=P,r.attributesNum=N,r.index=S}function g(){const x=r.newAttributes;for(let T=0,C=x.length;T<C;T++)x[T]=0}function m(x){u(x,0)}function u(x,T){const C=r.newAttributes,S=r.enabledAttributes,P=r.attributeDivisors;C[x]=1,S[x]===0&&(i.enableVertexAttribArray(x),S[x]=1),P[x]!==T&&(i.vertexAttribDivisor(x,T),P[x]=T)}function b(){const x=r.newAttributes,T=r.enabledAttributes;for(let C=0,S=T.length;C<S;C++)T[C]!==x[C]&&(i.disableVertexAttribArray(C),T[C]=0)}function y(x,T,C,S,P,I,N){N===!0?i.vertexAttribIPointer(x,T,C,P,I):i.vertexAttribPointer(x,T,C,S,P,I)}function M(x,T,C,S){g();const P=S.attributes,I=C.getAttributes(),N=T.defaultAttributeValues;for(const G in I){const F=I[G];if(F.location>=0){let X=P[G];if(X===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),X!==void 0){const j=X.normalized,ot=X.itemSize,dt=t.get(X);if(dt===void 0)continue;const wt=dt.buffer,Vt=dt.type,et=dt.bytesPerElement,V=Vt===i.INT||Vt===i.UNSIGNED_INT||X.gpuType===Ec;if(X.isInterleavedBufferAttribute){const J=X.data,vt=J.stride,Rt=X.offset;if(J.isInstancedInterleavedBuffer){for(let bt=0;bt<F.locationSize;bt++)u(F.location+bt,J.meshPerAttribute);x.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let bt=0;bt<F.locationSize;bt++)m(F.location+bt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let bt=0;bt<F.locationSize;bt++)y(F.location+bt,ot/F.locationSize,Vt,j,vt*et,(Rt+ot/F.locationSize*bt)*et,V)}else{if(X.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)u(F.location+J,X.meshPerAttribute);x.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<F.locationSize;J++)m(F.location+J);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let J=0;J<F.locationSize;J++)y(F.location+J,ot/F.locationSize,Vt,j,ot*et,ot/F.locationSize*J*et,V)}}else if(N!==void 0){const j=N[G];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}b()}function A(){w();for(const x in n){const T=n[x];for(const C in T){const S=T[C];for(const P in S)h(S[P].object),delete S[P];delete T[C]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const T=n[x.id];for(const C in T){const S=T[C];for(const P in S)h(S[P].object),delete S[P];delete T[C]}delete n[x.id]}function E(x){for(const T in n){const C=n[T];if(C[x.id]===void 0)continue;const S=C[x.id];for(const P in S)h(S[P].object),delete S[P];delete C[x.id]}}function w(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function I2(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];e.update(p,n,1)}function l(c,h,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*f[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function D2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const w=E===Wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==bi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vi&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:A,maxSamples:R}}function U2(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ji,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,y=b*4;let M=u.clippingState||null;l.value=M,M=h(v,f,y,p);for(let A=0;A!==y;++A)M[A]=e[A];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const u=p+g*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,M=p;y!==g;++y,M+=4)a.copy(d[y]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function k2(i){let t=new WeakMap;function e(a,o){return o===Tl?a.mapping=Ys:o===El&&(a.mapping=js),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Tl||o===El)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Mm(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Os=4,Xh=[.125,.215,.35,.446,.526,.582],es=20,Yo=new qm,qh=new re;let jo=null,Ko=0,Zo=0,Jo=!1;const Qi=(1+Math.sqrt(5))/2,Ps=1/Qi,$h=[new z(-Qi,Ps,0),new z(Qi,Ps,0),new z(-Ps,0,Qi),new z(Ps,0,Qi),new z(0,Qi,-Ps),new z(0,Qi,Ps),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],N2=new z;class Yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=N2}=r;jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Ko,Zo),this._renderer.xr.enabled=Jo,t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Wr,format:zn,colorSpace:Ks,depthBuffer:!1},s=jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F2(r)),this._blurMaterial=O2(r,t,e)}return s}_compileMaterial(t){const e=new Ve(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s,r){const l=new nn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(qh),d.toneMapping=Oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new oo({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new Ve(new os,g);let u=!1;const b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,u=!0):(g.color.copy(qh),u=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;ya(s,M*A,y>2?A:0,A,A),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ys||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ya(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$h[(s-r-1)%$h.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ve(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*es-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);const u=[];let b=0;for(let E=0;E<es;++E){const w=E/g,_=Math.exp(-w*w/2);u.push(_),E===0?b+=_:E<m&&(b+=2*_)}for(let E=0;E<u.length;E++)u[E]=u[E]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-n;const M=this._sizeLods[s],A=3*M*(s>y-Os?s-y+Os:0),R=4*(this._cubeSize-M);ya(e,A,R,3*M,2*M),l.setRenderTarget(e),l.render(d,Yo)}}function F2(i){const t=[],e=[],n=[];let s=i;const r=i-Os+1+Xh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Os?l=Xh[a-i+Os-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,v=6,g=3,m=2,u=1,b=new Float32Array(g*v*p),y=new Float32Array(m*v*p),M=new Float32Array(u*v*p);for(let R=0;R<p;R++){const E=R%3*2/3-1,w=R>2?0:-1,_=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];b.set(_,g*v*R),y.set(f,m*v*R);const x=[R,R,R,R,R,R];M.set(x,u*v*R)}const A=new we;A.setAttribute("position",new je(b,g)),A.setAttribute("uv",new je(y,m)),A.setAttribute("faceIndex",new je(M,u)),t.push(A),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jh(i,t,e){const n=new ri(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function O2(i,t,e){const n=new Float32Array(es),s=new z(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Kh(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zh(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function z2(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Tl||l===El,h=l===Ys||l===js;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Yh(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Yh(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function B2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G2(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,v=d.attributes.position;let g=0;if(p!==null){const b=p.array;g=p.version;for(let y=0,M=b.length;y<M;y+=3){const A=b[y+0],R=b[y+1],E=b[y+2];f.push(A,R,R,E,E,A)}}else if(v!==void 0){const b=v.array;g=v.version;for(let y=0,M=b.length/3-1;y<M;y+=3){const A=y+0,R=y+1,E=y+2;f.push(A,R,R,E,E,A)}}else return;const m=new(kd(f)?Gd:Bd)(f,1);m.version=g;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function H2(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,f*a,v),e.update(p,n,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let m=0;for(let u=0;u<v;u++)m+=p[u];e.update(m,n,1)}function d(f,p,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,v);let u=0;for(let b=0;b<v;b++)u+=p[b]*g[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function V2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W2(i,t,e){const n=new WeakMap,s=new Ee;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let x=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let A=o.attributes.position.count*M,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*R*4*d),w=new Nd(E,A,R,d);w.type=vi,w.needsUpdate=!0;const _=M*4;for(let T=0;T<d;T++){const C=u[T],S=b[T],P=y[T],I=A*R*4*T;for(let N=0;N<C.count;N++){const G=N*_;v===!0&&(s.fromBufferAttribute(C,N),E[I+G+0]=s.x,E[I+G+1]=s.y,E[I+G+2]=s.z,E[I+G+3]=0),g===!0&&(s.fromBufferAttribute(S,N),E[I+G+4]=s.x,E[I+G+5]=s.y,E[I+G+6]=s.z,E[I+G+7]=0),m===!0&&(s.fromBufferAttribute(P,N),E[I+G+8]=s.x,E[I+G+9]=s.y,E[I+G+10]=s.z,E[I+G+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Ct(A,R)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function X2(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const nu=new Ye,Jh=new jd(1,1),iu=new Nd,su=new im,ru=new Wd,Qh=[],t0=[],e0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function co(i,t){let e=t0[t];e===void 0&&(e=new Int32Array(t),t0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Y2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function j2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function K2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;i0.set(n),i.uniformMatrix2fv(this.addr,!1,i0),Xe(e,n)}}function Z2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;n0.set(n),i.uniformMatrix3fv(this.addr,!1,n0),Xe(e,n)}}function J2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;e0.set(n),i.uniformMatrix4fv(this.addr,!1,e0),Xe(e,n)}}function Q2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function iv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jh.compareFunction=Ud,r=Jh):r=nu,e.setTexture2D(t||r,s)}function lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||su,s)}function cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ru,s)}function hv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||iu,s)}function dv(i){switch(i){case 5126:return q2;case 35664:return $2;case 35665:return Y2;case 35666:return j2;case 35674:return K2;case 35675:return Z2;case 35676:return J2;case 5124:case 35670:return Q2;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function uv(i,t){i.uniform1fv(this.addr,t)}function fv(i,t){const e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function pv(i,t){const e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function mv(i,t){const e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function gv(i,t){const e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vv(i,t){const e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _v(i,t){const e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xv(i,t){i.uniform1iv(this.addr,t)}function Mv(i,t){i.uniform2iv(this.addr,t)}function bv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function wv(i,t){i.uniform1uiv(this.addr,t)}function Sv(i,t){i.uniform2uiv(this.addr,t)}function Tv(i,t){i.uniform3uiv(this.addr,t)}function Ev(i,t){i.uniform4uiv(this.addr,t)}function Av(i,t,e){const n=this.cache,s=t.length,r=co(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||nu,r[a])}function Rv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||su,r[a])}function Cv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ru,r[a])}function Pv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||iu,r[a])}function Lv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return Mv;case 35668:case 35672:return bv;case 35669:case 35673:return yv;case 5125:return wv;case 36294:return Sv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}class Iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}}class Dv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lv(e.type)}}class Uv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function s0(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){const n=i.name,s=n.length;for(Qo.lastIndex=0;;){const r=Qo.exec(n),a=Qo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){s0(e,c===void 0?new Iv(o,i,t):new Dv(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Uv(o),s0(e,d)),e=d}}}class Ua{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function r0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Nv=37297;let Fv=0;function Ov(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const a0=new ie;function zv(i){de._getMatrix(a0,de.workingColorSpace,i);const t=`mat3( ${a0.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function o0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ov(i.getShaderSource(t),o)}else return r}function Bv(i,t){const e=zv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gv(i,t){let e;switch(t){case gp:e="Linear";break;case vp:e="Reinhard";break;case _p:e="Cineon";break;case xp:e="ACESFilmic";break;case bp:e="AgX";break;case yp:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wa=new z;function Hv(){de.getLuminanceCoefficients(wa);const i=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Wv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xr(i){return i!==""}function l0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function c0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(qv,Yv)}const $v=new Map;function Yv(i,t){let e=se[t];if(e===void 0){const n=$v.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ic(e)}const jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(i){return i.replace(jv,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case js:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function t3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wd:t="ENVMAP_BLENDING_MULTIPLY";break;case pp:t="ENVMAP_BLENDING_MIX";break;case mp:t="ENVMAP_BLENDING_ADD";break}return t}function e3(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n3(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Zv(e),c=Jv(e),h=Qv(e),d=t3(e),f=e3(e),p=Vv(e),v=Wv(r),g=s.createProgram();let m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xr).join(`
`),u.length>0&&(u+=`
`)):(m=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),u=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?se.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=ic(a),a=l0(a,e),a=c0(a,e),o=ic(o),o=l0(o,e),o=c0(o,e),a=h0(a),o=h0(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=b+m+a,M=b+u+o,A=r0(s,s.VERTEX_SHADER,y),R=r0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,A),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(T){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",S=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(R)||"",I=C.trim(),N=S.trim(),G=P.trim();let F=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,R);else{const j=o0(s,A,"vertex"),ot=o0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+j+`
`+ot)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||G==="")&&(X=!1);X&&(T.diagnostics={runnable:F,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:u}})}s.deleteShader(A),s.deleteShader(R),w=new Ua(s,g),_=Xv(s,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,Nv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=R,this}let i3=0;class s3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new r3(t),e.set(t,n)),n}}class r3{constructor(t){this.id=i3++,this.code=t,this.usedTimes=0}}function a3(i,t,e,n,s,r,a){const o=new Od,l=new s3,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,T,C,S){const P=C.fog,I=S.geometry,N=_.isMeshStandardMaterial?C.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||N),F=G&&G.mapping===ro?G.image.height:null,X=v[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ot=j!==void 0?j.length:0;let dt=0;I.morphAttributes.position!==void 0&&(dt=1),I.morphAttributes.normal!==void 0&&(dt=2),I.morphAttributes.color!==void 0&&(dt=3);let wt,Vt,et,V;if(X){const pe=ei[X];wt=pe.vertexShader,Vt=pe.fragmentShader}else wt=_.vertexShader,Vt=_.fragmentShader,l.update(_),et=l.getVertexShaderID(_),V=l.getFragmentShaderID(_);const J=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Rt=S.isInstancedMesh===!0,bt=S.isBatchedMesh===!0,Bt=!!_.map,ue=!!_.matcap,O=!!G,te=!!_.aoMap,Yt=!!_.lightMap,jt=!!_.bumpMap,at=!!_.normalMap,At=!!_.displacementMap,ct=!!_.emissiveMap,It=!!_.metalnessMap,ee=!!_.roughnessMap,Ft=_.anisotropy>0,k=_.clearcoat>0,L=_.dispersion>0,Y=_.iridescence>0,it=_.sheen>0,st=_.transmission>0,K=Ft&&!!_.anisotropyMap,Et=k&&!!_.clearcoatMap,pt=k&&!!_.clearcoatNormalMap,Ut=k&&!!_.clearcoatRoughnessMap,Gt=Y&&!!_.iridescenceMap,ut=Y&&!!_.iridescenceThicknessMap,St=it&&!!_.sheenColorMap,$t=it&&!!_.sheenRoughnessMap,Ot=!!_.specularMap,_t=!!_.specularColorMap,Ht=!!_.specularIntensityMap,H=st&&!!_.transmissionMap,ft=st&&!!_.thicknessMap,Mt=!!_.gradientMap,Pt=!!_.alphaMap,mt=_.alphaTest>0,lt=!!_.alphaHash,zt=!!_.extensions;let Qt=Oi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const be={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:Vt,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:V,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:bt,batchingColor:bt&&S._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&S.instanceColor!==null,instancingMorph:Rt&&S.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ks,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:ue,envMap:O,envMapMode:O&&G.mapping,envMapCubeUVHeight:F,aoMap:te,lightMap:Yt,bumpMap:jt,normalMap:at,displacementMap:f&&At,emissiveMap:ct,normalMapObjectSpace:at&&_.normalMapType===Ep,normalMapTangentSpace:at&&_.normalMapType===Dd,metalnessMap:It,roughnessMap:ee,anisotropy:Ft,anisotropyMap:K,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ut,dispersion:L,iridescence:Y,iridescenceMap:Gt,iridescenceThicknessMap:ut,sheen:it,sheenColorMap:St,sheenRoughnessMap:$t,specularMap:Ot,specularColorMap:_t,specularIntensityMap:Ht,transmission:st,transmissionMap:H,thicknessMap:ft,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===Bs&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:mt,alphaHash:lt,combine:_.combine,mapUv:Bt&&g(_.map.channel),aoMapUv:te&&g(_.aoMap.channel),lightMapUv:Yt&&g(_.lightMap.channel),bumpMapUv:jt&&g(_.bumpMap.channel),normalMapUv:at&&g(_.normalMap.channel),displacementMapUv:At&&g(_.displacementMap.channel),emissiveMapUv:ct&&g(_.emissiveMap.channel),metalnessMapUv:It&&g(_.metalnessMap.channel),roughnessMapUv:ee&&g(_.roughnessMap.channel),anisotropyMapUv:K&&g(_.anisotropyMap.channel),clearcoatMapUv:Et&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:pt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:$t&&g(_.sheenRoughnessMap.channel),specularMapUv:Ot&&g(_.specularMap.channel),specularColorMapUv:_t&&g(_.specularColorMap.channel),specularIntensityMapUv:Ht&&g(_.specularIntensityMap.channel),transmissionMapUv:H&&g(_.transmissionMap.channel),thicknessMapUv:ft&&g(_.thicknessMap.channel),alphaMapUv:Pt&&g(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||Ft),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!I.attributes.uv&&(Bt||Pt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:S.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:zt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&_.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function u(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(b(x,_),y(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function b(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function y(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function M(_){const x=v[_.type];let T;if(x){const C=ei[x];T=gm.clone(C.uniforms)}else T=_.uniforms;return T}function A(_,x){let T;for(let C=0,S=h.length;C<S;C++){const P=h[C];if(P.cacheKey===x){T=P,++T.usedTimes;break}}return T===void 0&&(T=new n3(i,x,_,r),h.push(T)),T}function R(_){if(--_.usedTimes===0){const x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:A,releaseProgram:R,releaseShaderCache:E,programs:h,dispose:w}}function o3(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function u0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function f0(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,v,g,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=g,u.group=m),t++,u}function o(d,f,p,v,g,m){const u=a(d,f,p,v,g,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,v,g,m){const u=a(d,f,p,v,g,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||l3),n.length>1&&n.sort(f||u0),s.length>1&&s.sort(f||u0)}function h(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function c3(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new f0,i.set(n,[a])):s>=r.length?(a=new f0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function h3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new re};break;case"SpotLight":e={position:new z,direction:new z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function d3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let u3=0;function f3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p3(i){const t=new h3,e=d3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new Ae,a=new Ae;function o(c){let h=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,v=0,g=0,m=0,u=0,b=0,y=0,M=0,A=0,R=0,E=0;c.sort(f3);for(let _=0,x=c.length;_<x;_++){const T=c[_],C=T.color,S=T.intensity,P=T.distance,I=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*S,d+=C.g*S,f+=C.b*S;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],S);E++}else if(T.isDirectionalLight){const N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const G=T.shadow,F=e.get(T);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=T.shadow.matrix,b++}n.directional[p]=N,p++}else if(T.isSpotLight){const N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(C).multiplyScalar(S),N.distance=P,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[g]=N;const G=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,G.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[g]=G.matrix,T.castShadow){const F=e.get(T);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=I,M++}g++}else if(T.isRectAreaLight){const N=t.get(T);N.color.copy(C).multiplyScalar(S),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=N,m++}else if(T.isPointLight){const N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){const G=T.shadow,F=e.get(T);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[v]=F,n.pointShadowMap[v]=I,n.pointShadowMatrix[v]=T.shadow.matrix,y++}n.point[v]=N,v++}else if(T.isHemisphereLight){const N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(S),N.groundColor.copy(T.groundColor).multiplyScalar(S),n.hemi[u]=N,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==p||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==u||w.numDirectionalShadows!==b||w.numPointShadows!==y||w.numSpotShadows!==M||w.numSpotMaps!==A||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,w.directionalLength=p,w.pointLength=v,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=u,w.numDirectionalShadows=b,w.numPointShadows=y,w.numSpotShadows=M,w.numSpotMaps=A,w.numLightProbes=E,n.version=u3++)}function l(c,h){let d=0,f=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const y=c[u];if(y.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function p0(i){const t=new p3(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function m3(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new p0(i),t.set(s,[o])):r>=a.length?(o=new p0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v3=`uniform sampler2D shadow_pass;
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
}`;function _3(i,t,e){let n=new $d;const s=new Ct,r=new Ct,a=new Ee,o=new Hm({depthPacking:Tp}),l=new Vm,c={},h=e.maxTextureSize,d={[Gi]:_n,[_n]:Gi,[sn]:sn},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:g3,fragmentShader:v3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new we;v.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ve(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let u=this.type;this.render=function(R,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const _=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Fi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const S=u!==fi&&this.type===fi,P=u===fi&&this.type!==fi;for(let I=0,N=R.length;I<N;I++){const G=R[I],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||S===!0||P===!0){const ot=this.type!==fi?{minFilter:An,magFilter:An}:{};F.map!==null&&F.map.dispose(),F.map=new ri(s.x,s.y,ot),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const j=F.getViewportCount();for(let ot=0;ot<j;ot++){const dt=F.getViewport(ot);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),C.viewport(a),F.updateMatrices(G,ot),n=F.getFrustum(),M(E,w,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===fi&&b(F,w),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(_,x,T)};function b(R,E){const w=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ri(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,w,f,g,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,w,p,g,null)}function y(R,E,w,_){let x=null;const T=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)x=T;else if(x=w.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=x.uuid,S=E.uuid;let P=c[C];P===void 0&&(P={},c[C]=P);let I=P[S];I===void 0&&(I=x.clone(),P[S]=I,E.addEventListener("dispose",A)),x=I}if(x.visible=E.visible,x.wireframe=E.wireframe,_===fi?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:d[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const C=i.properties.get(x);C.light=w}return x}function M(R,E,w,_,x){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===fi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const S=t.update(R),P=R.material;if(Array.isArray(P)){const I=S.groups;for(let N=0,G=I.length;N<G;N++){const F=I[N],X=P[F.materialIndex];if(X&&X.visible){const j=y(R,X,_,x);R.onBeforeShadow(i,R,E,w,S,j,F),i.renderBufferDirect(w,null,S,j,R,F),R.onAfterShadow(i,R,E,w,S,j,F)}}}else if(P.visible){const I=y(R,P,_,x);R.onBeforeShadow(i,R,E,w,S,I,null),i.renderBufferDirect(w,null,S,I,R,null),R.onAfterShadow(i,R,E,w,S,I,null)}}const C=R.children;for(let S=0,P=C.length;S<P;S++)M(C[S],E,w,_,x)}function A(R){R.target.removeEventListener("dispose",A);for(const w in c){const _=c[w],x=R.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const x3={[_l]:xl,[Ml]:wl,[bl]:Sl,[$s]:yl,[xl]:_l,[wl]:Ml,[Sl]:bl,[yl]:$s};function M3(i,t){function e(){let H=!1;const ft=new Ee;let Mt=null;const Pt=new Ee(0,0,0,0);return{setMask:function(mt){Mt!==mt&&!H&&(i.colorMask(mt,mt,mt,mt),Mt=mt)},setLocked:function(mt){H=mt},setClear:function(mt,lt,zt,Qt,be){be===!0&&(mt*=Qt,lt*=Qt,zt*=Qt),ft.set(mt,lt,zt,Qt),Pt.equals(ft)===!1&&(i.clearColor(mt,lt,zt,Qt),Pt.copy(ft))},reset:function(){H=!1,Mt=null,Pt.set(-1,0,0,0)}}}function n(){let H=!1,ft=!1,Mt=null,Pt=null,mt=null;return{setReversed:function(lt){if(ft!==lt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),ft=lt;const Qt=mt;mt=null,this.setClear(Qt)}},getReversed:function(){return ft},setTest:function(lt){lt?J(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!H&&(i.depthMask(lt),Mt=lt)},setFunc:function(lt){if(ft&&(lt=x3[lt]),Pt!==lt){switch(lt){case _l:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=lt}},setLocked:function(lt){H=lt},setClear:function(lt){mt!==lt&&(ft&&(lt=1-lt),i.clearDepth(lt),mt=lt)},reset:function(){H=!1,Mt=null,Pt=null,mt=null,ft=!1}}}function s(){let H=!1,ft=null,Mt=null,Pt=null,mt=null,lt=null,zt=null,Qt=null,be=null;return{setTest:function(pe){H||(pe?J(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(pe){ft!==pe&&!H&&(i.stencilMask(pe),ft=pe)},setFunc:function(pe,ai,ti){(Mt!==pe||Pt!==ai||mt!==ti)&&(i.stencilFunc(pe,ai,ti),Mt=pe,Pt=ai,mt=ti)},setOp:function(pe,ai,ti){(lt!==pe||zt!==ai||Qt!==ti)&&(i.stencilOp(pe,ai,ti),lt=pe,zt=ai,Qt=ti)},setLocked:function(pe){H=pe},setClear:function(pe){be!==pe&&(i.clearStencil(pe),be=pe)},reset:function(){H=!1,ft=null,Mt=null,Pt=null,mt=null,lt=null,zt=null,Qt=null,be=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,u=null,b=null,y=null,M=null,A=null,R=null,E=new re(0,0,0),w=0,_=!1,x=null,T=null,C=null,S=null,P=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,G=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=G>=2);let X=null,j={};const ot=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),wt=new Ee().fromArray(ot),Vt=new Ee().fromArray(dt);function et(H,ft,Mt,Pt){const mt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(H,lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Mt;zt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ft+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return lt}const V={};V[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc($s),jt(!1),at(mh),J(i.CULL_FACE),te(Fi);function J(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function vt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Rt(H,ft){return d[H]!==ft?(i.bindFramebuffer(H,ft),d[H]=ft,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function bt(H,ft){let Mt=p,Pt=!1;if(H){Mt=f.get(ft),Mt===void 0&&(Mt=[],f.set(ft,Mt));const mt=H.textures;if(Mt.length!==mt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,zt=mt.length;lt<zt;lt++)Mt[lt]=i.COLOR_ATTACHMENT0+lt;Mt.length=mt.length,Pt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(Mt)}function Bt(H){return v!==H?(i.useProgram(H),v=H,!0):!1}const ue={[ts]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};ue[Qf]=i.MIN,ue[tp]=i.MAX;const O={[ep]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function te(H,ft,Mt,Pt,mt,lt,zt,Qt,be,pe){if(H===Fi){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),H!==Kf){if(H!==m||pe!==_){if((u!==ts||M!==ts)&&(i.blendEquation(i.FUNC_ADD),u=ts,M=ts),pe)switch(H){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wa:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,y=null,A=null,R=null,E.set(0,0,0),w=0,m=H,_=pe}return}mt=mt||ft,lt=lt||Mt,zt=zt||Pt,(ft!==u||mt!==M)&&(i.blendEquationSeparate(ue[ft],ue[mt]),u=ft,M=mt),(Mt!==b||Pt!==y||lt!==A||zt!==R)&&(i.blendFuncSeparate(O[Mt],O[Pt],O[lt],O[zt]),b=Mt,y=Pt,A=lt,R=zt),(Qt.equals(E)===!1||be!==w)&&(i.blendColor(Qt.r,Qt.g,Qt.b,be),E.copy(Qt),w=be),m=H,_=!1}function Yt(H,ft){H.side===sn?vt(i.CULL_FACE):J(i.CULL_FACE);let Mt=H.side===_n;ft&&(Mt=!Mt),jt(Mt),H.blending===Bs&&H.transparent===!1?te(Fi):te(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Pt=H.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(H){x!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),x=H)}function at(H){H!==$f?(J(i.CULL_FACE),H!==T&&(H===mh?i.cullFace(i.BACK):H===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),T=H}function At(H){H!==C&&(N&&i.lineWidth(H),C=H)}function ct(H,ft,Mt){H?(J(i.POLYGON_OFFSET_FILL),(S!==ft||P!==Mt)&&(i.polygonOffset(ft,Mt),S=ft,P=Mt)):vt(i.POLYGON_OFFSET_FILL)}function It(H){H?J(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function ee(H){H===void 0&&(H=i.TEXTURE0+I-1),X!==H&&(i.activeTexture(H),X=H)}function Ft(H,ft,Mt){Mt===void 0&&(X===null?Mt=i.TEXTURE0+I-1:Mt=X);let Pt=j[Mt];Pt===void 0&&(Pt={type:void 0,texture:void 0},j[Mt]=Pt),(Pt.type!==H||Pt.texture!==ft)&&(X!==Mt&&(i.activeTexture(Mt),X=Mt),i.bindTexture(H,ft||V[H]),Pt.type=H,Pt.texture=ft)}function k(){const H=j[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Gt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(H){wt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),wt.copy(H))}function $t(H){Vt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Vt.copy(H))}function Ot(H,ft){let Mt=c.get(ft);Mt===void 0&&(Mt=new WeakMap,c.set(ft,Mt));let Pt=Mt.get(H);Pt===void 0&&(Pt=i.getUniformBlockIndex(ft,H.name),Mt.set(H,Pt))}function _t(H,ft){const Pt=c.get(ft).get(H);l.get(ft)!==Pt&&(i.uniformBlockBinding(ft,Pt,H.__bindingPointIndex),l.set(ft,Pt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,j={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,u=null,b=null,y=null,M=null,A=null,R=null,E=new re(0,0,0),w=0,_=!1,x=null,T=null,C=null,S=null,P=null,wt.set(0,0,i.canvas.width,i.canvas.height),Vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:vt,bindFramebuffer:Rt,drawBuffers:bt,useProgram:Bt,setBlending:te,setMaterial:Yt,setFlipSided:jt,setCullFace:at,setLineWidth:At,setPolygonOffset:ct,setScissorTest:It,activeTexture:ee,bindTexture:Ft,unbindTexture:k,compressedTexImage2D:L,compressedTexImage3D:Y,texImage2D:Gt,texImage3D:ut,updateUBOMapping:Ot,uniformBlockBinding:_t,texStorage2D:pt,texStorage3D:Ut,texSubImage2D:it,texSubImage3D:st,compressedTexSubImage2D:K,compressedTexSubImage3D:Et,scissor:St,viewport:$t,reset:Ht}}function b3(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,L){return p?new OffscreenCanvas(k,L):Fr("canvas")}function g(k,L,Y){let it=1;const st=Ft(k);if((st.width>Y||st.height>Y)&&(it=Y/Math.max(st.width,st.height)),it<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const K=Math.floor(it*st.width),Et=Math.floor(it*st.height);d===void 0&&(d=v(K,Et));const pt=L?v(K,Et):d;return pt.width=K,pt.height=Et,pt.getContext("2d").drawImage(k,0,0,K,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+K+"x"+Et+")."),pt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),k;return k}function m(k){return k.generateMipmaps}function u(k){i.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(k,L,Y,it,st=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let K=L;if(L===i.RED&&(Y===i.FLOAT&&(K=i.R32F),Y===i.HALF_FLOAT&&(K=i.R16F),Y===i.UNSIGNED_BYTE&&(K=i.R8)),L===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.R8UI),Y===i.UNSIGNED_SHORT&&(K=i.R16UI),Y===i.UNSIGNED_INT&&(K=i.R32UI),Y===i.BYTE&&(K=i.R8I),Y===i.SHORT&&(K=i.R16I),Y===i.INT&&(K=i.R32I)),L===i.RG&&(Y===i.FLOAT&&(K=i.RG32F),Y===i.HALF_FLOAT&&(K=i.RG16F),Y===i.UNSIGNED_BYTE&&(K=i.RG8)),L===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RG8UI),Y===i.UNSIGNED_SHORT&&(K=i.RG16UI),Y===i.UNSIGNED_INT&&(K=i.RG32UI),Y===i.BYTE&&(K=i.RG8I),Y===i.SHORT&&(K=i.RG16I),Y===i.INT&&(K=i.RG32I)),L===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGB16UI),Y===i.UNSIGNED_INT&&(K=i.RGB32UI),Y===i.BYTE&&(K=i.RGB8I),Y===i.SHORT&&(K=i.RGB16I),Y===i.INT&&(K=i.RGB32I)),L===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),Y===i.UNSIGNED_INT&&(K=i.RGBA32UI),Y===i.BYTE&&(K=i.RGBA8I),Y===i.SHORT&&(K=i.RGBA16I),Y===i.INT&&(K=i.RGBA32I)),L===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),L===i.RGBA){const Et=st?qa:de.getTransfer(it);Y===i.FLOAT&&(K=i.RGBA32F),Y===i.HALF_FLOAT&&(K=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(K=Et===ve?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(k,L){let Y;return k?L===null||L===rs||L===Dr?Y=i.DEPTH24_STENCIL8:L===vi?Y=i.DEPTH32F_STENCIL8:L===Ir&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===rs||L===Dr?Y=i.DEPTH_COMPONENT24:L===vi?Y=i.DEPTH_COMPONENT32F:L===Ir&&(Y=i.DEPTH_COMPONENT16),Y}function A(k,L){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==An&&k.minFilter!==On?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function R(k){const L=k.target;L.removeEventListener("dispose",R),w(L),L.isVideoTexture&&h.delete(L)}function E(k){const L=k.target;L.removeEventListener("dispose",E),x(L)}function w(k){const L=n.get(k);if(L.__webglInit===void 0)return;const Y=k.source,it=f.get(Y);if(it){const st=it[L.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(k),Object.keys(it).length===0&&f.delete(Y)}n.remove(k)}function _(k){const L=n.get(k);i.deleteTexture(L.__webglTexture);const Y=k.source,it=f.get(Y);delete it[L.__cacheKey],a.memory.textures--}function x(k){const L=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(L.__webglFramebuffer[it]))for(let st=0;st<L.__webglFramebuffer[it].length;st++)i.deleteFramebuffer(L.__webglFramebuffer[it][st]);else i.deleteFramebuffer(L.__webglFramebuffer[it]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[it])}else{if(Array.isArray(L.__webglFramebuffer))for(let it=0;it<L.__webglFramebuffer.length;it++)i.deleteFramebuffer(L.__webglFramebuffer[it]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let it=0;it<L.__webglColorRenderbuffer.length;it++)L.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[it]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const Y=k.textures;for(let it=0,st=Y.length;it<st;it++){const K=n.get(Y[it]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(Y[it])}n.remove(k)}let T=0;function C(){T=0}function S(){const k=T;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),T+=1,k}function P(k){const L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function I(k,L){const Y=n.get(k);if(k.isVideoTexture&&It(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){const it=k.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,k,L);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+L)}function N(k,L){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){V(Y,k,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+L)}function G(k,L){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){V(Y,k,L);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+L)}function F(k,L){const Y=n.get(k);if(k.version>0&&Y.__version!==k.version){J(Y,k,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+L)}const X={[Rn]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},j={[An]:i.NEAREST,[wp]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ot={[Ap]:i.NEVER,[Dp]:i.ALWAYS,[Rp]:i.LESS,[Ud]:i.LEQUAL,[Cp]:i.EQUAL,[Ip]:i.GEQUAL,[Pp]:i.GREATER,[Lp]:i.NOTEQUAL};function dt(k,L){if(L.type===vi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===On||L.magFilter===Mo||L.magFilter===Zr||L.magFilter===gi||L.minFilter===On||L.minFilter===Mo||L.minFilter===Zr||L.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,X[L.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,X[L.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,X[L.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,j[L.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,j[L.minFilter]),L.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ot[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===An||L.minFilter!==Zr&&L.minFilter!==gi||L.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function wt(k,L){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",R));const it=L.source;let st=f.get(it);st===void 0&&(st={},f.set(it,st));const K=P(L);if(K!==k.__cacheKey){st[K]===void 0&&(st[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),st[K].usedTimes++;const Et=st[k.__cacheKey];Et!==void 0&&(st[k.__cacheKey].usedTimes--,Et.usedTimes===0&&_(L)),k.__cacheKey=K,k.__webglTexture=st[K].texture}return Y}function Vt(k,L,Y){return Math.floor(Math.floor(k/Y)/L)}function et(k,L,Y,it){const K=k.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,Y,it,L.data);else{K.sort((ut,St)=>ut.start-St.start);let Et=0;for(let ut=1;ut<K.length;ut++){const St=K[Et],$t=K[ut],Ot=St.start+St.count,_t=Vt($t.start,L.width,4),Ht=Vt(St.start,L.width,4);$t.start<=Ot+1&&_t===Ht&&Vt($t.start+$t.count-1,L.width,4)===_t?St.count=Math.max(St.count,$t.start+$t.count-St.start):(++Et,K[Et]=$t)}K.length=Et+1;const pt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),Gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let ut=0,St=K.length;ut<St;ut++){const $t=K[ut],Ot=Math.floor($t.start/4),_t=Math.ceil($t.count/4),Ht=Ot%L.width,H=Math.floor(Ot/L.width),ft=_t,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Ht,H,ft,Mt,Y,it,L.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function V(k,L,Y){let it=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(it=i.TEXTURE_3D);const st=wt(k,L),K=L.source;e.bindTexture(it,k.__webglTexture,i.TEXTURE0+Y);const Et=n.get(K);if(K.version!==Et.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);const pt=de.getPrimaries(de.workingColorSpace),Ut=L.colorSpace===Ui?null:de.getPrimaries(L.colorSpace),Gt=L.colorSpace===Ui||pt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let ut=g(L.image,!1,s.maxTextureSize);ut=ee(L,ut);const St=r.convert(L.format,L.colorSpace),$t=r.convert(L.type);let Ot=y(L.internalFormat,St,$t,L.colorSpace,L.isVideoTexture);dt(it,L);let _t;const Ht=L.mipmaps,H=L.isVideoTexture!==!0,ft=Et.__version===void 0||st===!0,Mt=K.dataReady,Pt=A(L,ut);if(L.isDepthTexture)Ot=M(L.format===kr,L.type),ft&&(H?e.texStorage2D(i.TEXTURE_2D,1,Ot,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Ot,ut.width,ut.height,0,St,$t,null));else if(L.isDataTexture)if(Ht.length>0){H&&ft&&e.texStorage2D(i.TEXTURE_2D,Pt,Ot,Ht[0].width,Ht[0].height);for(let mt=0,lt=Ht.length;mt<lt;mt++)_t=Ht[mt],H?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,_t.width,_t.height,St,$t,_t.data):e.texImage2D(i.TEXTURE_2D,mt,Ot,_t.width,_t.height,0,St,$t,_t.data);L.generateMipmaps=!1}else H?(ft&&e.texStorage2D(i.TEXTURE_2D,Pt,Ot,ut.width,ut.height),Mt&&et(L,ut,St,$t)):e.texImage2D(i.TEXTURE_2D,0,Ot,ut.width,ut.height,0,St,$t,ut.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){H&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Ot,Ht[0].width,Ht[0].height,ut.depth);for(let mt=0,lt=Ht.length;mt<lt;mt++)if(_t=Ht[mt],L.format!==zn)if(St!==null)if(H){if(Mt)if(L.layerUpdates.size>0){const zt=Wh(_t.width,_t.height,L.format,L.type);for(const Qt of L.layerUpdates){const be=_t.data.subarray(Qt*zt/_t.data.BYTES_PER_ELEMENT,(Qt+1)*zt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Qt,_t.width,_t.height,1,St,be)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,_t.width,_t.height,ut.depth,St,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,Ot,_t.width,_t.height,ut.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,_t.width,_t.height,ut.depth,St,$t,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,Ot,_t.width,_t.height,ut.depth,0,St,$t,_t.data)}else{H&&ft&&e.texStorage2D(i.TEXTURE_2D,Pt,Ot,Ht[0].width,Ht[0].height);for(let mt=0,lt=Ht.length;mt<lt;mt++)_t=Ht[mt],L.format!==zn?St!==null?H?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,_t.width,_t.height,St,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,_t.width,_t.height,St,$t,_t.data):e.texImage2D(i.TEXTURE_2D,mt,Ot,_t.width,_t.height,0,St,$t,_t.data)}else if(L.isDataArrayTexture)if(H){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Ot,ut.width,ut.height,ut.depth),Mt)if(L.layerUpdates.size>0){const mt=Wh(ut.width,ut.height,L.format,L.type);for(const lt of L.layerUpdates){const zt=ut.data.subarray(lt*mt/ut.data.BYTES_PER_ELEMENT,(lt+1)*mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ut.width,ut.height,1,St,$t,zt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,St,$t,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,ut.width,ut.height,ut.depth,0,St,$t,ut.data);else if(L.isData3DTexture)H?(ft&&e.texStorage3D(i.TEXTURE_3D,Pt,Ot,ut.width,ut.height,ut.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,St,$t,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,ut.width,ut.height,ut.depth,0,St,$t,ut.data);else if(L.isFramebufferTexture){if(ft)if(H)e.texStorage2D(i.TEXTURE_2D,Pt,Ot,ut.width,ut.height);else{let mt=ut.width,lt=ut.height;for(let zt=0;zt<Pt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ot,mt,lt,0,St,$t,null),mt>>=1,lt>>=1}}else if(Ht.length>0){if(H&&ft){const mt=Ft(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Ot,mt.width,mt.height)}for(let mt=0,lt=Ht.length;mt<lt;mt++)_t=Ht[mt],H?Mt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,St,$t,_t):e.texImage2D(i.TEXTURE_2D,mt,Ot,St,$t,_t);L.generateMipmaps=!1}else if(H){if(ft){const mt=Ft(ut);e.texStorage2D(i.TEXTURE_2D,Pt,Ot,mt.width,mt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,$t,ut)}else e.texImage2D(i.TEXTURE_2D,0,Ot,St,$t,ut);m(L)&&u(it),Et.__version=K.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function J(k,L,Y){if(L.image.length!==6)return;const it=wt(k,L),st=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Y);const K=n.get(st);if(st.version!==K.__version||it===!0){e.activeTexture(i.TEXTURE0+Y);const Et=de.getPrimaries(de.workingColorSpace),pt=L.colorSpace===Ui?null:de.getPrimaries(L.colorSpace),Ut=L.colorSpace===Ui||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Gt=L.isCompressedTexture||L.image[0].isCompressedTexture,ut=L.image[0]&&L.image[0].isDataTexture,St=[];for(let lt=0;lt<6;lt++)!Gt&&!ut?St[lt]=g(L.image[lt],!0,s.maxCubemapSize):St[lt]=ut?L.image[lt].image:L.image[lt],St[lt]=ee(L,St[lt]);const $t=St[0],Ot=r.convert(L.format,L.colorSpace),_t=r.convert(L.type),Ht=y(L.internalFormat,Ot,_t,L.colorSpace),H=L.isVideoTexture!==!0,ft=K.__version===void 0||it===!0,Mt=st.dataReady;let Pt=A(L,$t);dt(i.TEXTURE_CUBE_MAP,L);let mt;if(Gt){H&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ht,$t.width,$t.height);for(let lt=0;lt<6;lt++){mt=St[lt].mipmaps;for(let zt=0;zt<mt.length;zt++){const Qt=mt[zt];L.format!==zn?Ot!==null?H?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Qt.width,Qt.height,Ot,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,Ht,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Qt.width,Qt.height,Ot,_t,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,Ht,Qt.width,Qt.height,0,Ot,_t,Qt.data)}}}else{if(mt=L.mipmaps,H&&ft){mt.length>0&&Pt++;const lt=Ft(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ht,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ut){H?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St[lt].width,St[lt].height,Ot,_t,St[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ht,St[lt].width,St[lt].height,0,Ot,_t,St[lt].data);for(let zt=0;zt<mt.length;zt++){const be=mt[zt].image[lt].image;H?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,be.width,be.height,Ot,_t,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,Ht,be.width,be.height,0,Ot,_t,be.data)}}else{H?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ot,_t,St[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ht,Ot,_t,St[lt]);for(let zt=0;zt<mt.length;zt++){const Qt=mt[zt];H?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Ot,_t,Qt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,Ht,Ot,_t,Qt.image[lt])}}}m(L)&&u(i.TEXTURE_CUBE_MAP),K.__version=st.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function vt(k,L,Y,it,st,K){const Et=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),Ut=y(Y.internalFormat,Et,pt,Y.colorSpace),Gt=n.get(L),ut=n.get(Y);if(ut.__renderTarget=L,!Gt.__hasExternalTextures){const St=Math.max(1,L.width>>K),$t=Math.max(1,L.height>>K);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,K,Ut,St,$t,L.depth,0,Et,pt,null):e.texImage2D(st,K,Ut,St,$t,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),ct(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,st,ut.__webglTexture,0,At(L)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,st,ut.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(k,L,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,k),L.depthBuffer){const it=L.depthTexture,st=it&&it.isDepthTexture?it.type:null,K=M(L.stencilBuffer,st),Et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=At(L);ct(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,K,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,K,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,K,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,k)}else{const it=L.textures;for(let st=0;st<it.length;st++){const K=it[st],Et=r.convert(K.format,K.colorSpace),pt=r.convert(K.type),Ut=y(K.internalFormat,Et,pt,K.colorSpace),Gt=At(L);Y&&ct(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Ut,L.width,L.height):ct(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,Ut,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(L.depthTexture);it.__renderTarget=L,(!it.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),I(L.depthTexture,0);const st=it.__webglTexture,K=At(L);if(L.depthTexture.format===Ur)ct(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(L.depthTexture.format===kr)ct(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Bt(k){const L=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){const it=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),it){const st=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,it.removeEventListener("dispose",st)};it.addEventListener("dispose",st),L.__depthDisposeCallback=st}L.__boundDepthTexture=it}if(k.depthTexture&&!L.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const it=k.texture.mipmaps;it&&it.length>0?bt(L.__webglFramebuffer[0],k):bt(L.__webglFramebuffer,k)}else if(Y){L.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[it]),L.__webglDepthbuffer[it]===void 0)L.__webglDepthbuffer[it]=i.createRenderbuffer(),Rt(L.__webglDepthbuffer[it],k,!1);else{const st=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,K)}}else{const it=k.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Rt(L.__webglDepthbuffer,k,!1);else{const st=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(k,L,Y){const it=n.get(k);L!==void 0&&vt(it.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Bt(k)}function O(k){const L=k.texture,Y=n.get(k),it=n.get(L);k.addEventListener("dispose",E);const st=k.textures,K=k.isWebGLCubeRenderTarget===!0,Et=st.length>1;if(Et||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=L.version,a.memory.textures++),K){Y.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(L.mipmaps&&L.mipmaps.length>0){Y.__webglFramebuffer[pt]=[];for(let Ut=0;Ut<L.mipmaps.length;Ut++)Y.__webglFramebuffer[pt][Ut]=i.createFramebuffer()}else Y.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pt=0;pt<L.mipmaps.length;pt++)Y.__webglFramebuffer[pt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Et)for(let pt=0,Ut=st.length;pt<Ut;pt++){const Gt=n.get(st[pt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&ct(k)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){const Ut=st[pt];Y.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);const Gt=r.convert(Ut.format,Ut.colorSpace),ut=r.convert(Ut.type),St=y(Ut.internalFormat,Gt,ut,Ut.colorSpace,k.isXRRenderTarget===!0),$t=At(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,St,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),dt(i.TEXTURE_CUBE_MAP,L);for(let pt=0;pt<6;pt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)vt(Y.__webglFramebuffer[pt][Ut],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut);else vt(Y.__webglFramebuffer[pt],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(L)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,Ut=st.length;pt<Ut;pt++){const Gt=st[pt],ut=n.get(Gt);let St=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(St=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ut.__webglTexture),dt(St,Gt),vt(Y.__webglFramebuffer,k,Gt,i.COLOR_ATTACHMENT0+pt,St,0),m(Gt)&&u(St)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(pt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),dt(pt,L),L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)vt(Y.__webglFramebuffer[Ut],k,L,i.COLOR_ATTACHMENT0,pt,Ut);else vt(Y.__webglFramebuffer,k,L,i.COLOR_ATTACHMENT0,pt,0);m(L)&&u(pt),e.unbindTexture()}k.depthBuffer&&Bt(k)}function te(k){const L=k.textures;for(let Y=0,it=L.length;Y<it;Y++){const st=L[Y];if(m(st)){const K=b(k),Et=n.get(st).__webglTexture;e.bindTexture(K,Et),u(K),e.unbindTexture()}}}const Yt=[],jt=[];function at(k){if(k.samples>0){if(ct(k)===!1){const L=k.textures,Y=k.width,it=k.height;let st=i.COLOR_BUFFER_BIT;const K=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(k),pt=L.length>1;if(pt)for(let Gt=0;Gt<L.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const Ut=k.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Gt=0;Gt<L.length;Gt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Gt]);const ut=n.get(L[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,Y,it,0,0,Y,it,st,i.NEAREST),l===!0&&(Yt.length=0,jt.length=0,Yt.push(i.COLOR_ATTACHMENT0+Gt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Yt.push(K),jt.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Gt=0;Gt<L.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Gt]);const ut=n.get(L[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function At(k){return Math.min(s.maxSamples,k.samples)}function ct(k){const L=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function It(k){const L=a.render.frame;h.get(k)!==L&&(h.set(k,L),k.update())}function ee(k,L){const Y=k.colorSpace,it=k.format,st=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==Ks&&Y!==Ui&&(de.getTransfer(Y)===ve?(it!==zn||st!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),L}function Ft(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=S,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=ue,this.setupRenderTarget=O,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ct}function y3(i,t){function e(n,s=Ui){let r;const a=de.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Td)return i.BYTE;if(n===Ed)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===Cd)return i.ALPHA;if(n===Pd)return i.RGB;if(n===zn)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Ld)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Id)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Ia||n===Da)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Il||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Il)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ul||n===kl||n===Nl||n===Fl||n===Ol||n===zl||n===Bl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S3=`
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

}`;class T3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Kd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:w3,fragmentShader:S3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E3 extends tr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,v=null;const g=typeof XRWebGLBinding<"u",m=new T3,u={},b=e.getContextAttributes();let y=null,M=null;const A=[],R=[],E=new Ct;let w=null;const _=new nn;_.viewport=new Ee;const x=new nn;x.viewport=new Ee;const T=[_,x],C=new $m;let S=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=A[V];return J===void 0&&(J=new Go,A[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=A[V];return J===void 0&&(J=new Go,A[V]=J),J.getGripSpace()},this.getHand=function(V){let J=A[V];return J===void 0&&(J=new Go,A[V]=J),J.getHandSpace()};function I(V){const J=R.indexOf(V.inputSource);if(J===-1)return;const vt=A[J];vt!==void 0&&(vt.update(V.inputSource,V.frame,c||a),vt.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let V=0;V<A.length;V++){const J=R[V];J!==null&&(R[V]=null,A[V].disconnect(J))}S=null,P=null,m.reset();for(const V in u)delete u[V];t.setRenderTarget(y),p=null,f=null,d=null,s=null,M=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Rt=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?kr:Ur,Rt=b.stencil?Dr:rs);const Bt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ri(f.textureWidth,f.textureHeight,{format:zn,type:bi,depthTexture:new jd(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ri(p.framebufferWidth,p.framebufferHeight,{format:zn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(V){for(let J=0;J<V.removed.length;J++){const vt=V.removed[J],Rt=R.indexOf(vt);Rt>=0&&(R[Rt]=null,A[Rt].disconnect(vt))}for(let J=0;J<V.added.length;J++){const vt=V.added[J];let Rt=R.indexOf(vt);if(Rt===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=R.length){R.push(vt),Rt=Bt;break}else if(R[Bt]===null){R[Bt]=vt,Rt=Bt;break}if(Rt===-1)break}const bt=A[Rt];bt&&bt.connect(vt)}}const F=new z,X=new z;function j(V,J,vt){F.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(vt.matrixWorld);const Rt=F.distanceTo(X),bt=J.projectionMatrix.elements,Bt=vt.projectionMatrix.elements,ue=bt[14]/(bt[10]-1),O=bt[14]/(bt[10]+1),te=(bt[9]+1)/bt[5],Yt=(bt[9]-1)/bt[5],jt=(bt[8]-1)/bt[0],at=(Bt[8]+1)/Bt[0],At=ue*jt,ct=ue*at,It=Rt/(-jt+at),ee=It*-jt;if(J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ee),V.translateZ(It),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),bt[10]===-1)V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ft=ue+It,k=O+It,L=At-ee,Y=ct+(Rt-ee),it=te*O/k*Ft,st=Yt*O/k*Ft;V.projectionMatrix.makePerspective(L,Y,it,st,Ft,k),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ot(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let J=V.near,vt=V.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),C.near=x.near=_.near=J,C.far=x.far=_.far=vt,(S!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),S=C.near,P=C.far),C.layers.mask=V.layers.mask|6,_.layers.mask=C.layers.mask&3,x.layers.mask=C.layers.mask&5;const Rt=V.parent,bt=C.cameras;ot(C,Rt);for(let Bt=0;Bt<bt.length;Bt++)ot(bt[Bt],Rt);bt.length===2?j(C,_,x):C.projectionMatrix.copy(_.projectionMatrix),dt(V,C,Rt)};function dt(V,J,vt){vt===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(vt.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Nr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(V){return u[V]};let wt=null;function Vt(V,J){if(h=J.getViewerPose(c||a),v=J,h!==null){const vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Rt=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,Rt=!0);for(let O=0;O<vt.length;O++){const te=vt[O];let Yt=null;if(p!==null)Yt=p.getViewport(te);else{const at=d.getViewSubImage(f,te);Yt=at.viewport,O===0&&(t.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(M))}let jt=T[O];jt===void 0&&(jt=new nn,jt.layers.enable(O),jt.viewport=new Ee,T[O]=jt),jt.matrix.fromArray(te.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(te.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),O===0&&(C.matrix.copy(jt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Rt===!0&&C.cameras.push(jt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const O=d.getDepthInformation(vt[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let O=0;O<vt.length;O++){const te=vt[O].camera;if(te){let Yt=u[te];Yt||(Yt=new Kd,u[te]=Yt);const jt=d.getCameraImage(te);Yt.sourceTexture=jt}}}}for(let vt=0;vt<A.length;vt++){const Rt=R[vt],bt=A[vt];Rt!==null&&bt!==void 0&&bt.update(Rt,J,c||a)}wt&&wt(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),v=null}const et=new eu;et.setAnimationLoop(Vt),this.setAnimationLoop=function(V){wt=V},this.dispose=function(){}}}const Ki=new yi,A3=new Ae;function R3(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Hd(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,y):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===_n&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===_n&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const b=t.get(u),y=b.envMap,M=b.envMapRotation;y&&(m.envMap.value=y,Ki.copy(M),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(A3.makeRotationFromEuler(Ki)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=y*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===_n&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){const b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C3(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=s[b.id];M===void 0&&(v(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(b,A);const R=t.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){const y=d();b.__bindingPointIndex=y;const M=i.createBuffer(),A=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=s[b.id],M=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,E=M.length;R<E;R++){const w=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,x=w.length;_<x;_++){const T=w[_];if(p(T,R,_,A)===!0){const C=T.__offset,S=Array.isArray(T.value)?T.value:[T.value];let P=0;for(let I=0;I<S.length;I++){const N=S[I],G=g(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,C+P,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,M,A){const R=b.value,E=y+"_"+M;if(A[E]===void 0)return typeof R=="number"||typeof R=="boolean"?A[E]=R:A[E]=R.clone(),!0;{const w=A[E];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return A[E]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function v(b){const y=b.uniforms;let M=0;const A=16;for(let E=0,w=y.length;E<w;E++){const _=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,T=_.length;x<T;x++){const C=_[x],S=Array.isArray(C.value)?C.value:[C.value];for(let P=0,I=S.length;P<I;P++){const N=S[P],G=g(N),F=M%A,X=F%G.boundary,j=F+X;M+=X,j!==0&&A-j<G.storage&&(M+=A-j),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=G.storage}}}const R=M%A;return R>0&&(M+=A-R),b.__size=M,b.__cache={},this}function g(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class P3{constructor(t={}){const{canvas:e=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,u=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=$e;let R=0,E=0,w=null,_=-1,x=null;const T=new Ee,C=new Ee;let S=null;const P=new re(0);let I=0,N=e.width,G=e.height,F=1,X=null,j=null;const ot=new Ee(0,0,N,G),dt=new Ee(0,0,N,G);let wt=!1;const Vt=new $d;let et=!1,V=!1;const J=new Ae,vt=new z,Rt=new Ee,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function ue(){return w===null?F:1}let O=n;function te(D,q){return e.getContext(D,q)}try{const D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){const q="webgl2";if(O=te(q,D),O===null)throw te(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Yt,jt,at,At,ct,It,ee,Ft,k,L,Y,it,st,K,Et,pt,Ut,Gt,ut,St,$t,Ot,_t,Ht;function H(){Yt=new B2(O),Yt.init(),Ot=new y3(O,Yt),jt=new D2(O,Yt,t,Ot),at=new M3(O,Yt),jt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),At=new V2(O),ct=new o3,It=new b3(O,Yt,at,ct,jt,Ot,At),ee=new k2(M),Ft=new z2(M),k=new jm(O),_t=new L2(O,k),L=new G2(O,k,At,_t),Y=new X2(O,L,k,At),ut=new W2(O,jt,It),pt=new U2(ct),it=new a3(M,ee,Ft,Yt,jt,_t,pt),st=new R3(M,ct),K=new c3,Et=new m3(Yt),Gt=new P2(M,ee,Ft,at,Y,p,l),Ut=new _3(M,Y,jt),Ht=new C3(O,At,jt,at),St=new I2(O,Yt,At),$t=new H2(O,Yt,At),At.programs=it.programs,M.capabilities=jt,M.extensions=Yt,M.properties=ct,M.renderLists=K,M.shadowMap=Ut,M.state=at,M.info=At}H();const ft=new E3(M,O);this.xr=ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const D=Yt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Yt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(N,G,!1))},this.getSize=function(D){return D.set(N,G)},this.setSize=function(D,q,Q=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=D,G=q,e.width=Math.floor(D*F),e.height=Math.floor(q*F),Q===!0&&(e.style.width=D+"px",e.style.height=q+"px"),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(N*F,G*F).floor()},this.setDrawingBufferSize=function(D,q,Q){N=D,G=q,F=Q,e.width=Math.floor(D*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,D,q)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy(ot)},this.setViewport=function(D,q,Q,tt){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,q,Q,tt),at.viewport(T.copy(ot).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(dt)},this.setScissor=function(D,q,Q,tt){D.isVector4?dt.set(D.x,D.y,D.z,D.w):dt.set(D,q,Q,tt),at.scissor(C.copy(dt).multiplyScalar(F).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(D){at.setScissorTest(wt=D)},this.setOpaqueSort=function(D){X=D},this.setTransparentSort=function(D){j=D},this.getClearColor=function(D){return D.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,Q=!0){let tt=0;if(D){let $=!1;if(w!==null){const gt=w.texture.format;$=gt===Lc||gt===Pc||gt===Cc}if($){const gt=w.texture.type,Tt=gt===bi||gt===rs||gt===Ir||gt===Dr||gt===Ac||gt===Rc,kt=Gt.getClearColor(),Lt=Gt.getClearAlpha(),Kt=kt.r,Jt=kt.g,Wt=kt.b;Tt?(v[0]=Kt,v[1]=Jt,v[2]=Wt,v[3]=Lt,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=Kt,g[1]=Jt,g[2]=Wt,g[3]=Lt,O.clearBufferiv(O.COLOR,0,g))}else tt|=O.COLOR_BUFFER_BIT}q&&(tt|=O.DEPTH_BUFFER_BIT),Q&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Gt.dispose(),K.dispose(),Et.dispose(),ct.dispose(),ee.dispose(),Ft.dispose(),Y.dispose(),_t.dispose(),Ht.dispose(),it.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ti),ft.removeEventListener("sessionend",th),Vi.stop()};function Mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const D=At.autoReset,q=Ut.enabled,Q=Ut.autoUpdate,tt=Ut.needsUpdate,$=Ut.type;H(),At.autoReset=D,Ut.enabled=q,Ut.autoUpdate=Q,Ut.needsUpdate=tt,Ut.type=$}function mt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function lt(D){const q=D.target;q.removeEventListener("dispose",lt),zt(q)}function zt(D){Qt(D),ct.remove(D)}function Qt(D){const q=ct.get(D).programs;q!==void 0&&(q.forEach(function(Q){it.releaseProgram(Q)}),D.isShaderMaterial&&it.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,Q,tt,$,gt){q===null&&(q=bt);const Tt=$.isMesh&&$.matrixWorld.determinant()<0,kt=ku(D,q,Q,tt,$);at.setMaterial(tt,Tt);let Lt=Q.index,Kt=1;if(tt.wireframe===!0){if(Lt=L.getWireframeAttribute(Q),Lt===void 0)return;Kt=2}const Jt=Q.drawRange,Wt=Q.attributes.position;let le=Jt.start*Kt,ge=(Jt.start+Jt.count)*Kt;gt!==null&&(le=Math.max(le,gt.start*Kt),ge=Math.min(ge,(gt.start+gt.count)*Kt)),Lt!==null?(le=Math.max(le,0),ge=Math.min(ge,Lt.count)):Wt!=null&&(le=Math.max(le,0),ge=Math.min(ge,Wt.count));const Le=ge-le;if(Le<0||Le===1/0)return;_t.setup($,tt,kt,Q,Lt);let Se,_e=St;if(Lt!==null&&(Se=k.get(Lt),_e=$t,_e.setIndex(Se)),$.isMesh)tt.wireframe===!0?(at.setLineWidth(tt.wireframeLinewidth*ue()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if($.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),at.setLineWidth(Xt*ue()),$.isLineSegments?_e.setMode(O.LINES):$.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else $.isPoints?_e.setMode(O.POINTS):$.isSprite&&_e.setMode(O.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))_e.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Xt=$._multiDrawStarts,Re=$._multiDrawCounts,he=$._multiDrawCount,Mn=Lt?k.get(Lt).bytesPerElement:1,ds=ct.get(tt).currentProgram.getUniforms();for(let bn=0;bn<he;bn++)ds.setValue(O,"_gl_DrawID",bn),_e.render(Xt[bn]/Mn,Re[bn])}else if($.isInstancedMesh)_e.renderInstances(le,Le,$.count);else if(Q.isInstancedBufferGeometry){const Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Re=Math.min(Q.instanceCount,Xt);_e.renderInstances(le,Le,Re)}else _e.render(le,Le)};function be(D,q,Q){D.transparent===!0&&D.side===sn&&D.forceSinglePass===!1?(D.side=_n,D.needsUpdate=!0,Kr(D,q,Q),D.side=Gi,D.needsUpdate=!0,Kr(D,q,Q),D.side=sn):Kr(D,q,Q)}this.compile=function(D,q,Q=null){Q===null&&(Q=D),u=Et.get(Q),u.init(q),y.push(u),Q.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),D!==Q&&D.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),u.setupLights();const tt=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const gt=$.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){const kt=gt[Tt];be(kt,Q,$),tt.add(kt)}else be(gt,Q,$),tt.add(gt)}),u=y.pop(),tt},this.compileAsync=function(D,q,Q=null){const tt=this.compile(D,q,Q);return new Promise($=>{function gt(){if(tt.forEach(function(Tt){ct.get(Tt).currentProgram.isReady()&&tt.delete(Tt)}),tt.size===0){$(D);return}setTimeout(gt,10)}Yt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let pe=null;function ai(D){pe&&pe(D)}function ti(){Vi.stop()}function th(){Vi.start()}const Vi=new eu;Vi.setAnimationLoop(ai),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(D){pe=D,ft.setAnimationLoop(D),D===null?Vi.stop():Vi.start()},ft.addEventListener("sessionstart",ti),ft.addEventListener("sessionend",th),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(q),q=ft.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,q,w),u=Et.get(D,y.length),u.init(q),y.push(u),J.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Vt.setFromProjectionMatrix(J,ii,q.reversedDepth),V=this.localClippingEnabled,et=pt.init(this.clippingPlanes,V),m=K.get(D,b.length),m.init(),b.push(m),ft.enabled===!0&&ft.isPresenting===!0){const gt=M.xr.getDepthSensingMesh();gt!==null&&mo(gt,q,-1/0,M.sortObjects)}mo(D,q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(X,j),Bt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Bt&&Gt.addToRenderList(m,D),this.info.render.frame++,et===!0&&pt.beginShadows();const Q=u.state.shadowsArray;Ut.render(Q,D,q),et===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,$=m.transmissive;if(u.setupLights(),q.isArrayCamera){const gt=q.cameras;if($.length>0)for(let Tt=0,kt=gt.length;Tt<kt;Tt++){const Lt=gt[Tt];nh(tt,$,D,Lt)}Bt&&Gt.render(D);for(let Tt=0,kt=gt.length;Tt<kt;Tt++){const Lt=gt[Tt];eh(m,D,Lt,Lt.viewport)}}else $.length>0&&nh(tt,$,D,q),Bt&&Gt.render(D),eh(m,D,q);w!==null&&E===0&&(It.updateMultisampleRenderTarget(w),It.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(M,D,q),_t.resetDefaultState(),_=-1,x=null,y.pop(),y.length>0?(u=y[y.length-1],et===!0&&pt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function mo(D,q,Q,tt){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)u.pushLight(D),D.castShadow&&u.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Vt.intersectsSprite(D)){tt&&Rt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(J);const Tt=Y.update(D),kt=D.material;kt.visible&&m.push(D,Tt,kt,Q,Rt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Vt.intersectsObject(D))){const Tt=Y.update(D),kt=D.material;if(tt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Rt.copy(D.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Rt.copy(Tt.boundingSphere.center)),Rt.applyMatrix4(D.matrixWorld).applyMatrix4(J)),Array.isArray(kt)){const Lt=Tt.groups;for(let Kt=0,Jt=Lt.length;Kt<Jt;Kt++){const Wt=Lt[Kt],le=kt[Wt.materialIndex];le&&le.visible&&m.push(D,Tt,le,Q,Rt.z,Wt)}}else kt.visible&&m.push(D,Tt,kt,Q,Rt.z,null)}}const gt=D.children;for(let Tt=0,kt=gt.length;Tt<kt;Tt++)mo(gt[Tt],q,Q,tt)}function eh(D,q,Q,tt){const $=D.opaque,gt=D.transmissive,Tt=D.transparent;u.setupLightsView(Q),et===!0&&pt.setGlobalState(M.clippingPlanes,Q),tt&&at.viewport(T.copy(tt)),$.length>0&&jr($,q,Q),gt.length>0&&jr(gt,q,Q),Tt.length>0&&jr(Tt,q,Q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function nh(D,q,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[tt.id]===void 0&&(u.state.transmissionRenderTarget[tt.id]=new ri(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Wr:bi,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const gt=u.state.transmissionRenderTarget[tt.id],Tt=tt.viewport||T;gt.setSize(Tt.z*M.transmissionResolutionScale,Tt.w*M.transmissionResolutionScale);const kt=M.getRenderTarget(),Lt=M.getActiveCubeFace(),Kt=M.getActiveMipmapLevel();M.setRenderTarget(gt),M.getClearColor(P),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),Bt&&Gt.render(Q);const Jt=M.toneMapping;M.toneMapping=Oi;const Wt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),u.setupLightsView(tt),et===!0&&pt.setGlobalState(M.clippingPlanes,tt),jr(D,Q,tt),It.updateMultisampleRenderTarget(gt),It.updateRenderTargetMipmap(gt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ge=0,Le=q.length;ge<Le;ge++){const Se=q[ge],_e=Se.object,Xt=Se.geometry,Re=Se.material,he=Se.group;if(Re.side===sn&&_e.layers.test(tt.layers)){const Mn=Re.side;Re.side=_n,Re.needsUpdate=!0,ih(_e,Q,tt,Xt,Re,he),Re.side=Mn,Re.needsUpdate=!0,le=!0}}le===!0&&(It.updateMultisampleRenderTarget(gt),It.updateRenderTargetMipmap(gt))}M.setRenderTarget(kt,Lt,Kt),M.setClearColor(P,I),Wt!==void 0&&(tt.viewport=Wt),M.toneMapping=Jt}function jr(D,q,Q){const tt=q.isScene===!0?q.overrideMaterial:null;for(let $=0,gt=D.length;$<gt;$++){const Tt=D[$],kt=Tt.object,Lt=Tt.geometry,Kt=Tt.group;let Jt=Tt.material;Jt.allowOverride===!0&&tt!==null&&(Jt=tt),kt.layers.test(Q.layers)&&ih(kt,q,Q,Lt,Jt,Kt)}}function ih(D,q,Q,tt,$,gt){D.onBeforeRender(M,q,Q,tt,$,gt),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(M,q,Q,tt,D,gt),$.transparent===!0&&$.side===sn&&$.forceSinglePass===!1?($.side=_n,$.needsUpdate=!0,M.renderBufferDirect(Q,q,tt,$,D,gt),$.side=Gi,$.needsUpdate=!0,M.renderBufferDirect(Q,q,tt,$,D,gt),$.side=sn):M.renderBufferDirect(Q,q,tt,$,D,gt),D.onAfterRender(M,q,Q,tt,$,gt)}function Kr(D,q,Q){q.isScene!==!0&&(q=bt);const tt=ct.get(D),$=u.state.lights,gt=u.state.shadowsArray,Tt=$.state.version,kt=it.getParameters(D,$.state,gt,q,Q),Lt=it.getProgramCacheKey(kt);let Kt=tt.programs;tt.environment=D.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(D.isMeshStandardMaterial?Ft:ee).get(D.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,Kt===void 0&&(D.addEventListener("dispose",lt),Kt=new Map,tt.programs=Kt);let Jt=Kt.get(Lt);if(Jt!==void 0){if(tt.currentProgram===Jt&&tt.lightsStateVersion===Tt)return rh(D,kt),Jt}else kt.uniforms=it.getUniforms(D),D.onBeforeCompile(kt,M),Jt=it.acquireProgram(kt,Lt),Kt.set(Lt,Jt),tt.uniforms=kt.uniforms;const Wt=tt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Wt.clippingPlanes=pt.uniform),rh(D,kt),tt.needsLights=Fu(D),tt.lightsStateVersion=Tt,tt.needsLights&&(Wt.ambientLightColor.value=$.state.ambient,Wt.lightProbe.value=$.state.probe,Wt.directionalLights.value=$.state.directional,Wt.directionalLightShadows.value=$.state.directionalShadow,Wt.spotLights.value=$.state.spot,Wt.spotLightShadows.value=$.state.spotShadow,Wt.rectAreaLights.value=$.state.rectArea,Wt.ltc_1.value=$.state.rectAreaLTC1,Wt.ltc_2.value=$.state.rectAreaLTC2,Wt.pointLights.value=$.state.point,Wt.pointLightShadows.value=$.state.pointShadow,Wt.hemisphereLights.value=$.state.hemi,Wt.directionalShadowMap.value=$.state.directionalShadowMap,Wt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Wt.spotShadowMap.value=$.state.spotShadowMap,Wt.spotLightMatrix.value=$.state.spotLightMatrix,Wt.spotLightMap.value=$.state.spotLightMap,Wt.pointShadowMap.value=$.state.pointShadowMap,Wt.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.currentProgram=Jt,tt.uniformsList=null,Jt}function sh(D){if(D.uniformsList===null){const q=D.currentProgram.getUniforms();D.uniformsList=Ua.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function rh(D,q){const Q=ct.get(D);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function ku(D,q,Q,tt,$){q.isScene!==!0&&(q=bt),It.resetTextureUnits();const gt=q.fog,Tt=tt.isMeshStandardMaterial?q.environment:null,kt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ks,Lt=(tt.isMeshStandardMaterial?Ft:ee).get(tt.envMap||Tt),Kt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Wt=!!Q.morphAttributes.position,le=!!Q.morphAttributes.normal,ge=!!Q.morphAttributes.color;let Le=Oi;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Le=M.toneMapping);const Se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_e=Se!==void 0?Se.length:0,Xt=ct.get(tt),Re=u.state.lights;if(et===!0&&(V===!0||D!==x)){const rn=D===x&&tt.id===_;pt.setState(tt,D,rn)}let he=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Re.state.version||Xt.outputColorSpace!==kt||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==Lt||tt.fog===!0&&Xt.fog!==gt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==pt.numPlanes||Xt.numIntersection!==pt.numIntersection)||Xt.vertexAlphas!==Kt||Xt.vertexTangents!==Jt||Xt.morphTargets!==Wt||Xt.morphNormals!==le||Xt.morphColors!==ge||Xt.toneMapping!==Le||Xt.morphTargetsCount!==_e)&&(he=!0):(he=!0,Xt.__version=tt.version);let Mn=Xt.currentProgram;he===!0&&(Mn=Kr(tt,q,$));let ds=!1,bn=!1,ir=!1;const Ce=Mn.getUniforms(),Pn=Xt.uniforms;if(at.useProgram(Mn.program)&&(ds=!0,bn=!0,ir=!0),tt.id!==_&&(_=tt.id,bn=!0),ds||x!==D){at.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ce.setValue(O,"projectionMatrix",D.projectionMatrix),Ce.setValue(O,"viewMatrix",D.matrixWorldInverse);const un=Ce.map.cameraPosition;un!==void 0&&un.setValue(O,vt.setFromMatrixPosition(D.matrixWorld)),jt.logarithmicDepthBuffer&&Ce.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ce.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),x!==D&&(x=D,bn=!0,ir=!0)}if($.isSkinnedMesh){Ce.setOptional(O,$,"bindMatrix"),Ce.setOptional(O,$,"bindMatrixInverse");const rn=$.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ce.setValue(O,"boneTexture",rn.boneTexture,It))}$.isBatchedMesh&&(Ce.setOptional(O,$,"batchingTexture"),Ce.setValue(O,"batchingTexture",$._matricesTexture,It),Ce.setOptional(O,$,"batchingIdTexture"),Ce.setValue(O,"batchingIdTexture",$._indirectTexture,It),Ce.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&Ce.setValue(O,"batchingColorTexture",$._colorsTexture,It));const Ln=Q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ut.update($,Q,Mn),(bn||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,Ce.setValue(O,"receiveShadow",$.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Pn.envMap.value=Lt,Pn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&q.environment!==null&&(Pn.envMapIntensity.value=q.environmentIntensity),bn&&(Ce.setValue(O,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&Nu(Pn,ir),gt&&tt.fog===!0&&st.refreshFogUniforms(Pn,gt),st.refreshMaterialUniforms(Pn,tt,F,G,u.state.transmissionRenderTarget[D.id]),Ua.upload(O,sh(Xt),Pn,It)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ua.upload(O,sh(Xt),Pn,It),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ce.setValue(O,"center",$.center),Ce.setValue(O,"modelViewMatrix",$.modelViewMatrix),Ce.setValue(O,"normalMatrix",$.normalMatrix),Ce.setValue(O,"modelMatrix",$.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const rn=tt.uniformsGroups;for(let un=0,go=rn.length;un<go;un++){const Wi=rn[un];Ht.update(Wi,Mn),Ht.bind(Wi,Mn)}}return Mn}function Nu(D,q){D.ambientLightColor.needsUpdate=q,D.lightProbe.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function Fu(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,q,Q){const tt=ct.get(D);tt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ct.get(D.texture).__webglTexture=q,ct.get(D.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){const Q=ct.get(D);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0};const Ou=O.createFramebuffer();this.setRenderTarget=function(D,q=0,Q=0){w=D,R=q,E=Q;let tt=!0,$=null,gt=!1,Tt=!1;if(D){const Lt=ct.get(D);if(Lt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(O.FRAMEBUFFER,null),tt=!1;else if(Lt.__webglFramebuffer===void 0)It.setupRenderTarget(D);else if(Lt.__hasExternalTextures)It.rebindTextures(D,ct.get(D.texture).__webglTexture,ct.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Wt=D.depthTexture;if(Lt.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(D.width!==Wt.image.width||D.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(D)}}const Kt=D.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Tt=!0);const Jt=ct.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?$=Jt[q][Q]:$=Jt[q],gt=!0):D.samples>0&&It.useMultisampledRTT(D)===!1?$=ct.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?$=Jt[Q]:$=Jt,T.copy(D.viewport),C.copy(D.scissor),S=D.scissorTest}else T.copy(ot).multiplyScalar(F).floor(),C.copy(dt).multiplyScalar(F).floor(),S=wt;if(Q!==0&&($=Ou),at.bindFramebuffer(O.FRAMEBUFFER,$)&&tt&&at.drawBuffers(D,$),at.viewport(T),at.scissor(C),at.setScissorTest(S),gt){const Lt=ct.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,Q)}else if(Tt){const Lt=q;for(let Kt=0;Kt<D.textures.length;Kt++){const Jt=ct.get(D.textures[Kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Kt,Jt.__webglTexture,Q,Lt)}}else if(D!==null&&Q!==0){const Lt=ct.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,Q)}_=-1},this.readRenderTargetPixels=function(D,q,Q,tt,$,gt,Tt,kt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){at.bindFramebuffer(O.FRAMEBUFFER,Lt);try{const Kt=D.textures[kt],Jt=Kt.format,Wt=Kt.type;if(!jt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-tt&&Q>=0&&Q<=D.height-$&&(D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+kt),O.readPixels(q,Q,tt,$,Ot.convert(Jt),Ot.convert(Wt),gt))}finally{const Kt=w!==null?ct.get(w).__webglFramebuffer:null;at.bindFramebuffer(O.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(D,q,Q,tt,$,gt,Tt,kt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt)if(q>=0&&q<=D.width-tt&&Q>=0&&Q<=D.height-$){at.bindFramebuffer(O.FRAMEBUFFER,Lt);const Kt=D.textures[kt],Jt=Kt.format,Wt=Kt.type;if(!jt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+kt),O.readPixels(q,Q,tt,$,Ot.convert(Jt),Ot.convert(Wt),0);const ge=w!==null?ct.get(w).__webglFramebuffer:null;at.bindFramebuffer(O.FRAMEBUFFER,ge);const Le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zp(O,Le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.deleteBuffer(le),O.deleteSync(Le),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,Q=0){const tt=Math.pow(2,-Q),$=Math.floor(D.image.width*tt),gt=Math.floor(D.image.height*tt),Tt=q!==null?q.x:0,kt=q!==null?q.y:0;It.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Tt,kt,$,gt),at.unbindTexture()};const zu=O.createFramebuffer(),Bu=O.createFramebuffer();this.copyTextureToTexture=function(D,q,Q=null,tt=null,$=0,gt=null){gt===null&&($!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=$,$=0):gt=0);let Tt,kt,Lt,Kt,Jt,Wt,le,ge,Le;const Se=D.isCompressedTexture?D.mipmaps[gt]:D.image;if(Q!==null)Tt=Q.max.x-Q.min.x,kt=Q.max.y-Q.min.y,Lt=Q.isBox3?Q.max.z-Q.min.z:1,Kt=Q.min.x,Jt=Q.min.y,Wt=Q.isBox3?Q.min.z:0;else{const Ln=Math.pow(2,-$);Tt=Math.floor(Se.width*Ln),kt=Math.floor(Se.height*Ln),D.isDataArrayTexture?Lt=Se.depth:D.isData3DTexture?Lt=Math.floor(Se.depth*Ln):Lt=1,Kt=0,Jt=0,Wt=0}tt!==null?(le=tt.x,ge=tt.y,Le=tt.z):(le=0,ge=0,Le=0);const _e=Ot.convert(q.format),Xt=Ot.convert(q.type);let Re;q.isData3DTexture?(It.setTexture3D(q,0),Re=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(It.setTexture2DArray(q,0),Re=O.TEXTURE_2D_ARRAY):(It.setTexture2D(q,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);const he=O.getParameter(O.UNPACK_ROW_LENGTH),Mn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ds=O.getParameter(O.UNPACK_SKIP_PIXELS),bn=O.getParameter(O.UNPACK_SKIP_ROWS),ir=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Kt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);const Ce=D.isDataArrayTexture||D.isData3DTexture,Pn=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){const Ln=ct.get(D),rn=ct.get(q),un=ct.get(Ln.__renderTarget),go=ct.get(rn.__renderTarget);at.bindFramebuffer(O.READ_FRAMEBUFFER,un.__webglFramebuffer),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,go.__webglFramebuffer);for(let Wi=0;Wi<Lt;Wi++)Ce&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.get(D).__webglTexture,$,Wt+Wi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.get(q).__webglTexture,gt,Le+Wi)),O.blitFramebuffer(Kt,Jt,Tt,kt,le,ge,Tt,kt,O.DEPTH_BUFFER_BIT,O.NEAREST);at.bindFramebuffer(O.READ_FRAMEBUFFER,null),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||ct.has(D)){const Ln=ct.get(D),rn=ct.get(q);at.bindFramebuffer(O.READ_FRAMEBUFFER,zu),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bu);for(let un=0;un<Lt;un++)Ce?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ln.__webglTexture,$,Wt+un):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ln.__webglTexture,$),Pn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,gt,Le+un):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,gt),$!==0?O.blitFramebuffer(Kt,Jt,Tt,kt,le,ge,Tt,kt,O.COLOR_BUFFER_BIT,O.NEAREST):Pn?O.copyTexSubImage3D(Re,gt,le,ge,Le+un,Kt,Jt,Tt,kt):O.copyTexSubImage2D(Re,gt,le,ge,Kt,Jt,Tt,kt);at.bindFramebuffer(O.READ_FRAMEBUFFER,null),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Pn?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Re,gt,le,ge,Le,Tt,kt,Lt,_e,Xt,Se.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,gt,le,ge,Le,Tt,kt,Lt,_e,Se.data):O.texSubImage3D(Re,gt,le,ge,Le,Tt,kt,Lt,_e,Xt,Se):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,le,ge,Tt,kt,_e,Xt,Se.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,le,ge,Se.width,Se.height,_e,Se.data):O.texSubImage2D(O.TEXTURE_2D,gt,le,ge,Tt,kt,_e,Xt,Se);O.pixelStorei(O.UNPACK_ROW_LENGTH,he),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ds),O.pixelStorei(O.UNPACK_SKIP_ROWS,bn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ir),gt===0&&q.generateMipmaps&&O.generateMipmap(Re),at.unbindTexture()},this.initRenderTarget=function(D){ct.get(D).__webglFramebuffer===void 0&&It.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?It.setTextureCube(D,0):D.isData3DTexture?It.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?It.setTexture2DArray(D,0):It.setTexture2D(D,0),at.unbindTexture()},this.resetState=function(){R=0,E=0,w=null,at.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function L3(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=m0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][f]);const v=m0(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function m0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new je(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,p=h.count;f<p;f++)for(let v=0;v<e;v++){const g=h.getComponent(f,v);o.setComponent(f+d,v,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const ur=new z;function Dn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ur.copy(t),ur[n]=0,ur.normalize();const c=.5*a/(a+o),h=1-ur.angleTo(i)/l;return Math.sign(ur[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Vc extends os{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,g=new z,m=.5/a;for(let u=0,b=0;u<d.length;u+=3,b+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*r,d[u+1]=h.y*Math.sign(l.y)+c.y*r,d[u+2]=h.z*Math.sign(l.z)+c.z*r,f[u+0]=c.x,f[u+1]=c.y,f[u+2]=c.z,Math.floor(u/v)){case 0:g.set(1,0,0),p[b+0]=Dn(g,c,"z","y",r,n),p[b+1]=1-Dn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),p[b+0]=1-Dn(g,c,"z","y",r,n),p[b+1]=1-Dn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),p[b+0]=1-Dn(g,c,"x","z",r,t),p[b+1]=Dn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),p[b+0]=1-Dn(g,c,"x","z",r,t),p[b+1]=1-Dn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),p[b+0]=1-Dn(g,c,"x","y",r,t),p[b+1]=1-Dn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),p[b+0]=Dn(g,c,"x","y",r,t),p[b+1]=1-Dn(g,c,"y","x",r,e);break}}static fromJSON(t){return new Vc(t.width,t.height,t.depth,t.segments,t.radius)}}function fe(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Em(n);return s.colorSpace=$e,s.anisotropy=4,s}function Nt(i,t){return new oo({color:i,map:t||null,side:sn})}function Dt(i,t,e,n=0,s=0,r=0){const a=new Ve(t,e);return i.add(a),a.position.set(n,s,r),a}function W(i,t,e,n,s,r,a,o,l=0){return Dt(i,l?new Vc(r,a,o,2,l):new os(r,a,o),t,e,n,s)}function Pe(i,t,e,n,s,r,a){return Dt(i,new Hi(r,a),t,e,n,s)}function Hn(i){const t=new Map;for(const e of[...i.children]){if(!(e instanceof Ve))continue;const n=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new ne(new Float32Array(2*s.attributes.position.count),2)),n.push(s),t.set(e.material,n),i.remove(e)}t.forEach((e,n)=>{const s=L3(e);Dt(i,s,n);for(const r of e)r.dispose()})}const I3=fe(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);for(const[e,n]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});function ke(i,t,e,n,s,r,a,o=1){const l=new ja(new kc({map:I3,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:Wa}));return l.position.set(e,n,s),l.scale.set(r,a,1),i.add(l),l}function Wc(){const i=new Uint8Array(1048576);let t=877;for(let n=0;n<i.length;n++)t=Math.imul(t,1664525)+1013904223|0,i[n]=t>>>24;const e=new qd(i,512,512,zn);return e.wrapS=e.wrapT=Rn,e.magFilter=On,e.minFilter=gi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const Xc=new Js().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Xc.wrapS=Rn;const au=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,Z=(i,t,e)=>i+(t-i)*e,Ie=(i,t,e)=>gn.smoothstep(e,i,t);function ou(i,t,e){return[Z(i[0],t[0],e),Z(i[1],t[1],e),Z(i[2],t[2],e)]}function xt(i,t=0,e=0,n=0){return[i[0]+t,i[1]+e,i[2]+n]}function Te(i){const t=i.slice(1).map(([n,s],r)=>(s-i[r][1])/(n-i[r][0])),e=i.map((n,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return n=>{const s=i.findIndex(h=>h[0]>=n);if(s<1)return i[s===0?0:i.length-1][1];const[r,a]=i[s-1],[o,l]=i[s],c=(n-r)/(o-r);return Z(a,l,c*c*(3-2*c))+(o-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function rt(i,t,e,n,s){const r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){const d=h/e,f=c/n;if(r.push(...s(d,f)),a.push(d,f),h<e&&c<n){const p=c*(e+1)+h,v=p+e+1;o.push(p,p+1,v,v,p+1,v+1)}}const l=new we;return l.setAttribute("position",new ne(r,3)),l.setAttribute("uv",new ne(a,2)),l.setIndex(o),l.computeVertexNormals(),Dt(i,l,t)}function ht(i,t,e,n,s){const r=new Jd(Array.from({length:e+1},(a,o)=>new z(...s(o/e))));Dt(i,new Bc(r,e,n,4,!1),t)}function D3(){const t=new Uint8Array(262144);for(let r=0;r<t.length;r+=4)t[r]=t[r+1]=128,t[r+3]=255;let e=1211;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<1250;r++){const a=n()*256,o=n()*256,l=.63+2.57*n()**4,c=1+.6*n();for(let h=Math.floor(o-l*c);h<=o+l*c;h++)for(let d=Math.floor(a-l);d<=a+l;d++){const f=(d-a)/l,p=(h-o)/(l*c),v=f*f+p*p;if(v>=1)continue;const g=4*((d&255)+256*(h&255));t[g]=128+f*126,t[g+1]=128+p*126,t[g+2]=Math.min(255,(1-v)*650)}}const s=new qd(t,256,256);return s.wrapS=s.wrapT=Rn,s.minFilter=gi,s.magFilter=On,s.generateMipmaps=!0,s.needsUpdate=!0,s}let g0;function Ls(i,t,e){const n=e==="glass"||e==="windshield";return new Fe({side:sn,uniforms:{garage:{value:Xc},studio:{value:!1},wetness:{value:0},travel:{value:0},scenery:{value:0},night:{value:!1},lantern:{value:new z},braking:{value:0},drops:{value:g0??(g0=D3())},base:{value:new re(i)},city:{value:t}},defines:{IS_GLASS:Number(n),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
      varying vec3 world,n;
      varying vec2 tex;
      varying vec3 localPoint;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        n=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        tex=uv;
        // Body-space coordinates follow pitched, steered and rolled cars.
        localPoint=position;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform vec3 base;
      uniform bool studio;
      uniform bool night;
      uniform vec3 lantern;
      uniform float braking;
      uniform float wetness,travel,scenery;
      uniform sampler2D drops;
      #ifdef PHOTO_PANELS
      uniform sampler2D photograph;
      uniform float deckHeight;
      uniform vec4 bulbs, sockets;
      #endif
      uniform sampler2D city;
      ${au}
      varying vec3 world,n;
      varying vec2 tex;
      varying vec3 localPoint;
      float band(float d,float w){
        // Keep a thin reflection stable when it falls between adjacent pixels.
        float width=max(w,min(.28,fwidth(d)*.66));
        return (1.-smoothstep(0.,width,abs(d)))*w/width;
      }
      void main(){
        vec3 V=normalize(cameraPosition-world);
        vec3 N=normalize(n);
        if(dot(N,V)<0.) N=-N;
        float wet=studio?0.:wetness;
        vec3 bead=vec3(0.);
        #if IS_TRIM == 0 && IS_METAL == 0
          if(wet>.0){
            // Project onto the dominant local plane, so doors and bumpers
            // retain round beads without stretching at vertical edges.
            vec3 face=abs(cross(dFdx(localPoint),dFdy(localPoint)));
            vec2 waterUv=face.y>max(face.x,face.z)?localPoint.xz:
                         face.z>face.x?localPoint.xy:localPoint.zy;
            bead=texture2D(drops,waterUv*1.062).rgb;
            bead.xy=bead.xy*2.-1.;
            bead.z*=wet;
            vec3 tangent=vec3(bead.x,bead.y,-bead.y);
            N=normalize(N+(tangent-N*dot(tangent,N))*.34*bead.z);
          }
        #endif
        vec3 R=reflect(-V,N);
        float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
        // Long studio softboxes are intersected in reflection space. The
        // apparent width changes continuously as shoulders turn away.
        float pool=0.;
        float lit=0.;
        vec3 env=vec3(0.);
        vec3 refl=vec3(0.);
        float k=R.y;
        vec3 strip=vec3(.62,.82,1.);
        if(studio){
          // Box-projected lookups preserve parallax across the car. A compact
          // tone curve rolls the probe's fluorescent highlights off into white.
          vec3 L=normalize(R+vec3(world.x*.135,(world.y-.91)*.23,world.z*.126));
          vec2 uv=vec2(.284+atan(L.x,L.z)*.15915494,.5+asin(clamp(L.y,-1.,1.))*.31830989);
          vec3 hdr=radiance(uv,.32);
          vec3 broad=radiance(uv,3.86);
          env=hdr/(1.+hdr*.054);
          refl=env*1.50+broad/(1.+broad)*.056;
          // Two banks of ceiling luminaires and their aluminium surrounds.
          // Ray-plane intersection keeps the lights still in the bay while
          // their reflections run the length of the fender as the camera turns.
          vec2 hit=world.xz+R.xz*((3.08-world.y)/max(R.y,.12));
          float edge=abs(hit.x)-2.13;
          float end=(1.-smoothstep(2.76,3.18,abs(hit.y)))*smoothstep(.12,.39,R.y);
          float bar=band(edge,.145)+band(edge-.258,.034)*.67;
          vec3 lamp=mix(vec3(.65,.86,1.),vec3(1.,.9,.77),step(0.,hit.x));
          refl+=lamp*end*(bar*6.15+band(edge,.688)*.52);
          float aisle=L.y+.086*L.z;
          refl+=vec3(.81,.93,1.)*(band(aisle+.024,.039)*.84+band(aisle+.004,.175)*.325);
          // Lower panels catch the lit edge of the adjoining service bay.
          float skirt=L.y+.047*L.z+.348;
          refl+=vec3(.432,.652,.91)*(band(skirt,.086)*.355+band(skirt+.067,.012)*.517)*abs(L.x);
          float window=L.y+.094*abs(L.x)-.312;
          refl+=vec3(1.,.804,.617)*band(window,.13)*smoothstep(.3,.94,abs(L.z))*.88;
          refl+=strip*(band(window-.118,.022)*1.09+band(L.y-.18+.147*L.z,.051)*.82);
          refl+=vec3(.714,.84,1.)*band(L.y-.23*L.x+.214*L.z-.65,.142)*.458;
          refl+=vec3(.47,.77,1.)*band(L.y+.136+.118*L.z,.024)*.84;
          refl+=vec3(.244,.52,.791)*fres*.52;
          pool=.3;
        }else{
          float u=atan(R.x,R.z)*.15915494+.5;
          float side=abs(R.x);
          k=R.y+.012*sin(45.*u);
          // Close foliage and kerbs move past the car. The sky stays at
          // infinity. On winding tracks the car remains at the world origin.
          bool hills=scenery==1.||scenery==3.;
          float along=scenery==0.?world.z:world.z-travel;
          float elevation=hills?.026:.04;
          vec2 uv=vec2(abs(fract(u*2.)*2.-1.),clamp((k+elevation)*(hills?1.06:1.48),.002,.998));
          env=texture2D(city,uv,.18).rgb;
          env*=smoothstep(-.055,.08,k)*(1.-smoothstep(.54,.86,k));
          #if IS_GLASS == 1
            // Far windows and clouds reflected by the curved rear glass.
            vec2 high=vec2(.5+.41*R.x+.08*R.z,clamp(.08+.44*k,.022,.93));
            env+=texture2D(city,high,.8).rgb*(hills?1.25:1.)*smoothstep(.29,.78,k);
          #endif
          float line=k+.23*side;
          if(hills){
            float forest=(along+R.z*7./max(side,.22))*.64;
            float canopy=.315+.146*sin(forest)+.071*sin(forest*2.78);
            float gap=smoothstep(canopy-.035,canopy+.05,k);
            vec3 sky=night?vec3(.135,.32,.68):scenery==3.?vec3(1.,.566,.31):vec3(.203,.371,.71);
            env*=mix(.14,1.,gap);
            refl=env*(night?2.65:1.57)+sky*(.046+.24*gap+.18*band(k-.66,.29));
            refl+=sky*(band(line-.098,.032)*.925+.12*band(line-.12,.088));
            refl+=sky*band(k+.15*R.x-.62,.042)*.85;
            if(night){
              // Thin blue rim at the treeline and a cool broken reflection
              // of the horizon on the rear glass, interrupted by branches.
              refl*=.55;
              refl+=strip*(.68*band(k-canopy,.024)+.12*band(k-canopy,.113));
              refl+=vec3(.31,.59,1.)*band(k+.23*R.x-.75,.038)*gap*.54;
              #if IS_GLASS == 1
                // At grazing incidence the treetops sweep across the curved glass.
                float treetop=k-.66*side-.14*R.z-.48;
                float shade=smoothstep(-.05,.09,treetop+(canopy-.315)*.47);
                refl+=vec3(.084,.182,.312)*(.28+.72*shade)*max(0.,k);
                refl+=vec3(.128,.254,.411)*band(treetop,.033)*gap;
              #endif
              pool=.077+.056*gap;
              if(lantern.y>0.){
                // The same pole illuminates the road. Fade smoothly to zero
                // before switching poles, even when approaching a hairpin.
                vec3 delta=lantern-world;
                vec3 L=normalize(delta);
                float falloff=(1.-smoothstep(58.,222.,dot(delta.xz,delta.xz)))*55./max(36.,dot(delta,delta));
                lit=max(0.,dot(N,L))*falloff;
                float spec=max(0.,dot(R,L));
                vec3 sodium=vec3(1.,.512,.172);
                refl+=sodium*(pow(spec,266.)*6.3+pow(spec,18.)*.79)*falloff;
                #if IS_GLASS == 1
                  // Reflect the full width of the luminaire across the glass.
                  float arc=R.z-L.z;
                  float spread=1.-smoothstep(.07,.47,abs(R.x-L.x));
                  refl+=sodium*spread*(band(arc,.052)*1.94+band(arc,.16)*.59)*falloff*max(k,0.);
                #endif
              }
            }else pool=.42+.14*sin(along*.395);
          }else{
            refl=env*1.62+vec3(.01,.026,.061)*max(k,0.);
            refl+=strip*(band(line+.02,.018)*.91+band(line+.035,.065)*.15+band(line-.15,.015)*.39);
            float marker=mod(along+R.z*4.8/max(.24,side)+2.,4.)-2.;
            refl+=vec3(1.,.086,.037)*band(line+.12,.026)*(.27+1.3*band(marker,.647));
            refl+=strip*band(k-.53,.106)*(.18+.43*side);
            refl+=vec3(.38,.63,1.)*band(k-.73,.32)*.22;
            for(int i=0;i<2;i++){
              float x=i==0?-3.43:3.43;
              vec3 d=vec3(x-world.x,7.39-world.y,mod(-15.-along+12.,24.)-12.);
              vec3 lightDir=normalize(d);
              float spec=max(0.,dot(R,lightDir));
              float sq=spec*spec;
              float falloff=1.-smoothstep(7.,12.,abs(d.z));
              vec3 hue=i==0?strip:vec3(1.,.84,.69);
              refl+=hue*(pow(sq,212.)*7.4+pow(sq,23.)*.65)*falloff;
              pool+=max(dot(N,lightDir),0.)*falloff*.46;
            }
            float ribbon=R.y-.21*R.x-.23;
            refl+=strip*(band(ribbon,.024)*.58+band(ribbon,.095)*.14);
          }
          refl+=vec3(.18,.43,1.)*fres*.268;
        }
        float ao=.116+.884*smoothstep(.083,.609,world.y);
        float ledge=band(world.y-.748,.087)*abs(N.x);
        float hemi=smoothstep(-.08,.96,N.y);
        float light=.053+.34*hemi+.074*abs(N.x)+.09*abs(N.z)+.058*ledge;
        light+=.137*smoothstep(.47,.834,world.y)*abs(N.x);
        light+=.091*max(dot(N,vec3(-.653,.43,.619)),0.);
        light+=pool*.414;
        light*=.61+.39*smoothstep(.17,.72,world.y);
        light*=.288+.712*smoothstep(.165,.837,world.y);
        float rim=smoothstep(.77,.968,1.-dot(V,N));
        float flip=smoothstep(.017,.76,1.-abs(dot(V,N)));
        // Dielectric clear lacquer over a more diffuse pigmented flake layer.
        vec3 pigment=mix(base*.741,base*1.16+vec3(.004,.006,.013),flip);
        if(night) pigment*=vec3(.465,.56,.672)+vec3(1.51,.82,.32)*lit;
        float lacquer=(studio?.085:.183)+fres*.59+wet*.052;
        vec3 c=(pigment*light*(1.-fres*.53)+refl*(lacquer+base*.195))*ao+rim*strip*.09;
        c*=1.-.08*wet;
        #if IS_GLASS == 1
          c=base*.344+vec3(.002,.005,.009)*max(0.,N.y);
          c+=refl*((studio?.088:.132)+.316*fres+.06*wet);
          c*=.65+.35*smoothstep(.66,1.18,world.y);
          c+=vec3(.008,.014,.025)*band(R.y-.47+.58*R.z,.104);
          #if REAR_WINDOW == 1
            c+=vec3(.027,.015,.009)*band(fract(tex.y*13.)-.5,.034);
            if(night) c+=vec3(.119,.002,.001)*braking*band(world.y-.85,.12)*band(localPoint.x,.45);
          #endif
        #elif IS_TRIM == 1
          c=base*(.34+.24*N.y)+refl*(studio?.016:.042)*ao;
        #elif IS_METAL == 1
          float face=.09+.38*max(0.,N.y)+.13*band(k+.34,.19)+.113*abs(N.z);
          c=base*face*.82+refl*(base*.79+.13)*(studio?.73:.89);
          if(night)c*=vec3(.54,.61,.72)+lit*vec3(.81,.48,.18);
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
        if(night)detail*=vec3(.47,.57,.71)+lit*vec3(.88,.46,.14);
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
          float ring=1.-smoothstep(.048,.183,abs(r-.63));
          float radial=1.-smoothstep(.021,.081,abs(r-.806));
          float edge=1.-smoothstep(.84,1.,r);
          // Moulded radial prisms split the bulb reflection around the lens.
          float theta=atan(q.y,q.x+1.e-5);
          float rib=sin(80.*r)*max(0.,1.-fwidth(r)*14.);
          float facet=cos(theta*21.)*max(0.,1.-fwidth(theta)*4.);
          float bevel=band(r-.886,.042)+.55*band(r-.357,.04);
          float shine=band(q.y-.368+.226*q.x,.106);
          vec3 housing=vec3(.029,.001,.002)+rgb*rgb*vec3(.28,.051,.042);
          vec3 bulb=vec3(1.,.018,.004)*(.094*core+.196*ring+.126*radial+.037*bevel);
          vec3 energy=vec3(1.,.009,.007)*(.036+.38*core+.977*ring+.14*radial);
          energy+=vec3(.61,.109,.019)*(core*core+.32*ring*ring);
          detail=(housing+bulb+(studio?vec3(0.):energy*((night?1.16:.85)+2.4*braking)))*(.41+.59*edge)*(1.+.089*rib+.175*facet);
          detail+=vec3(.89,.55,.39)*shine*edge*.067+refl*(.088+.14*fres);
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
        if(night&&!door&&panelCoord.y<.406){
          float y=mix(deckHeight,.115,panelCoord.y*1024./416.);
          vec2 offset=vec2(min(abs(x-bulbs.x),abs(x-bulbs.y))*.91,y-bulbs.z);
          float spill=1.-smoothstep(.04,.244,length(offset));
          c+=vec3(.054,.001,.0006)*spill*(1.+braking*2.5);
        }
        #endif
        #if IS_TRIM == 0 && IS_METAL == 0
          c*=1.-bead.z*.48;
          c+=vec3(.22,.32,.415)*bead.z*smoothstep(.06,.52,bead.y-.42*bead.x)*(night?.44+.78*lit:1.);
        #endif
        #if IS_GLASS == 1
        gl_FragColor=vec4(c,.542+.329*fres+.045*float(REAR_WINDOW)+bead.z*.125);
        #else
        c=c/(1.+.321*c);
        gl_FragColor=vec4(c,1.);
        #endif
        #include <colorspace_fragment>
      }`})}const $r={shiden:{photos:["r3033","r3034"],file:"./panels/shiden.webp",source:"Skyline RS-X · R30",front:.754,rear:.908,roll:.07,plate:.644,lights:[.518,.77,.682,.098],sockets:[.679,.679,.094,.094],spoiler:"lip"},kagero:{photos:["skyF2","skyR2"],file:"./panels/kagero.webp",source:"Skyline GT-R · R34",front:.752,rear:.946,roll:.23,plate:.362,lights:[.484,.79,.735,.112],sockets:[.718,.747,.094,.122],spoiler:"blade"},hakurei:{photos:["gtr11","gtr0"],file:"./panels/hakurei.webp",source:"Skyline GT-R · R32",front:.697,rear:.909,roll:.21,plate:.355,lights:[.512,.785,.695,.095],sockets:[.699,.702,.103,.103],spoiler:"bridge"},homura:{photos:["rx7159","fdR"],file:"./panels/homura.webp",source:"RX-7 · FD3S",front:.64,rear:.851,roll:.48,plate:.318,lights:[.59,.765,.735,.077],spoiler:"bridge"},yoimi:{photos:["r33F","r33R"],file:"./panels/yoimi.webp",source:"Skyline GTS · R33",front:.728,rear:.934,roll:.28,plate:.307,lights:[.478,.767,.689,.099],sockets:[.689,.696,.091,.104]},raijin:{photos:["suF2","suR"],file:"./panels/raijin.webp",source:"Supra RZ · A80",front:.652,rear:.913,roll:.429,plate:.366,lights:[.582,.758,.683,.068],spoiler:"arch"},wakaba:{photos:["cvF","cvR"],file:"./panels/wakaba.webp",source:"Civic Type R · EK",front:.713,rear:.953,roll:.27,plate:.724,lights:[.774,.898,.737,.084]},anzu:{photos:["efF","efR"],file:"./panels/anzu.webp",source:"Civic SiR · EF9",front:.738,rear:.943,roll:.11,plate:.316,lights:[.525,.707,.72,.081]}},v0=new Map;function U3(i){const t=v0.get(i);if(t)return t;const e=new Js().load(i,()=>{window.dispatchEvent(new Event("probeloaded"))});return e.flipY=!1,e.anisotropy=4,v0.set(i,e),e}function k3(i,t){const e=i.clone();return e.uniforms.city=i.uniforms.city,e.uniforms.garage=i.uniforms.garage,e.uniforms.photograph={value:U3(t.file)},e.uniforms.braking={value:0},e.uniforms.bulbs={value:new Ee(...t.lights)},e.uniforms.sockets={value:t.sockets?new Ee(...t.sockets):new Ee},e.uniforms.deckHeight={value:t.rear},e.defines.PHOTO_PANELS=1,e}function _0(i,t,e){const n=i.geometry.getAttribute("uv"),s=t==="rear"?0:t==="front"?416:768,r=t==="rear"?416:t==="front"?768:1024;for(let a=0;a<n.count;a++){const o=n.getX(a),l=e(o,n.getY(a));n.setXY(a,(2+o*1020)/1024,(s+2+(r-s-4)*l)/1024)}}function N3(i,t,e,n){const s=t?i.rear:i.front,r=(s-n)/(s-.115),a=Math.abs(e),o=i.roll*(t?.8:1),l=1-o*e*e-(1-o)*a**(i.roll<.14?34:16),c=(f,p)=>Math.exp(-(((r-f)/p)**2)),h=t?.058*c((s-i.plate)/(s-.115),.163)*(1-gn.smoothstep(a,.234,.321)):0;return((t?.313+.048*c(.634,.149)-.053*c(.996,.126)-.074*c(0,.102):.294+.049*c(.42,.102)+.059*c(.935,.083)-.092*c(.004,.219)-.034*c(.707,.147))-h)*l}function F3(i,t,e,n){const{tail:s}=t,r=n.sockets;if(!(!r||!e.panels))for(const a of[-1,1])for(const o of[0,1]){const l=r[o],c=n.lights[o],h=r[o+2],d=(g,m)=>{const u=g*2*Math.PI;return[a*(c+Math.cos(u)*h*m/.9),l+Math.sin(u)*h*m]},f=(g,m,u,b,y)=>{rt(i,g,36,3,(M,A)=>{const[R,E]=d(M,Z(m,u,A));return s(R,E,b+y*Math.sin(Math.PI*A))})};f(e.trim,.957,1.122,.008,.011),f(t.vintage?e.metal:e.paint,1.065,1.107,.009,.004);const v=rt(i,e.panels,36,6,(g,m)=>{const[u,b]=d(g,m);return s(u,b,.014+.021*(1-m*m))}).geometry.getAttribute("uv");for(let g=0;g<v.count;g++){const[m,u]=d(v.getX(g),v.getY(g));v.setXY(g,.5+.5*m,2+(n.rear-u)/(n.rear-.115)*416/1024)}}}function O3(i,t,e,n){const s=fe(480,64,a=>{const o=a.createLinearGradient(0,6,0,59);o.addColorStop(0,"#81909b"),o.addColorStop(.37,"#f1f4ff"),o.addColorStop(.51,"#b2c7dd"),o.addColorStop(.52,"#677891"),o.addColorStop(1,"#e5e8ef"),a.font="italic 900 52px Arial",a.textAlign="center";const l=e.split(" ")[0].split("").join("  ");a.lineWidth=6,a.strokeStyle="#10131c",a.strokeText(l,240,54,454),a.fillStyle=o,a.fillText(l,240,52,454)}),r=Nt(16777215,s);r.alphaTest=.32,rt(i,r,16,3,(a,o)=>t.tail(.568*(a-.5),n+.06*(o-.5),.009))}function z3(i,t,e,n,s){const r=$r[t.id],{front:a,rear:o,spoiler:l,lights:c}=r,{tail:h,snout:d,top:f}=t;if(F3(i,t,e,r),r.sockets&&!t.vintage){O3(i,t,s,.591),ht(i,e.trim,54,.0044,m=>h((m*2-1)*.978,.538+.018*(2*m-1)**2,.005));for(const m of[-1,1])ht(i,e.trim,20,.004,u=>h(m*(.322+.037*u+.009*Math.sin(u*Math.PI)),Z(.542,o-.012,u),.005)),ht(i,e.trim,16,.0035,u=>xt(f(m*(.37+.32*u),Z(1.84,t.rearBase+.023,u)),0,.004))}if(t.id==="kagero"||t.id==="hakurei")for(const m of[-1,1]){const u=(b,y,M,A)=>{rt(i,b,14,5,(R,E)=>{const w=2*R-1,_=2*E-1;return h(m*(.633+y*w*(1-.045*_*_)),.427+M*_*(1-.063*w*w),A+.009*(1-w*w))})};u(e.trim,.13,.048,.012),u(t.id==="kagero"&&m<0?e.light:e.metal,.11,.035,.018);for(let b=0;b<3;b++)ht(i,e.trim,8,.0024,y=>h(m*(.527+.209*y),.408+.018*b,.031))}if(t.id==="kagero"||t.id==="hakurei"||t.id==="shiden"){const m=a-(t.id==="shiden"?.101:.12),u=t.id==="hakurei"?.298:.349,b=(y,M,A)=>d((2*y-1)*u*(.936+.067*M),m+(M-.5)*.134+.012*(2*y-1)**2,A);rt(i,e.black,22,8,(y,M)=>b(y,M,.01));for(let y=0;y<4;y++)rt(i,e.trim,20,2,(M,A)=>b(M,.077+.241*y+.092*A,.017+A*.007));for(const y of[0,1])ht(i,y===1?e.paint:e.trim,20,.008,M=>b(M,y,.017))}if(t.id==="homura")for(const m of[-1,1]){const u=(b,y)=>xt(f(m*(.403+.433*b+.048*y-.043*b*y),-1.816+.396*y+.035*b),0,.005);for(const b of[0,1])ht(i,e.trim,12,.005,y=>u(y,b)),ht(i,e.trim,11,.004,y=>u(b,y));rt(i,e.trim,8,8,(b,y)=>xt(t.side(m,-.835+.031*y+.099*b*(1-y*.46),.245+.327*y+.039*b),m*.011))}for(const m of[!0,!1]){const u=m?r.plate:a*.54,b=m?h:d,y=m?1:-1,M=y*(Math.max(...[-.101,0,.101].map(E=>y*b(.185,u+E)[2]))+.012);W(i,e.trim,0,u,M,.438,.223,.039,.011),Pe(i,n,0,u,M+y*.021,.396,.199).rotation.y=m?0:Math.PI;const A=m?.118:.105;rt(i,e.trim,46,4,(E,w)=>b((2*E-1)*.995,A+w*.046,.009+.022*Math.sin(w*Math.PI)));const R=m?r.plate>.5?.845:r.sockets?.75:.69:a*.857;for(const E of[-1,1])W(i,e.metal,E*.013,R,b(0,R,m?.014:.033)[2],.023,.059,.014,.005).rotation.z=-E*.54}for(const m of[-1,1]){const u=h(m*(c[0]+c[1])*.5,c[2],.097);ke(i,16717584,...u,.816,.296,.147),ke(i,16716291,...u,.56,.114,.092);const b=d(.72*m,a-.106,.076);ke(i,10078975,...b,.758,.257,.096),t.id==="homura"?ht(i,e.trim,16,.0035,y=>xt(f(m*(.451+.12*y),Z(-1.42,-1.123,y)),0,.005)):ht(i,e.trim,22,.0035,y=>xt(f(m*(.644+.126*y),Z(-1.838,-1.045,y)),0,.006))}const p=t.id==="homura"?.574:-.614,v=.195,g=h(p,v)[2]+.068;if(Dt(i,new Ue(.065,.065,.213,24,1,!0),e.metal,p,v,g-.098).rotation.x=Math.PI/2,Dt(i,new Ue(.06,.057,.047,24,1,!0),e.trim,p,v,g-.024).rotation.x=Math.PI/2,Dt(i,new Kn(.061,.0045,6,28),e.metal,p,v,g),Dt(i,new cn(.061,28),e.black,p,v,g-.038),l){const m=l==="arch"?1.168:l==="lip"?o+.038:l==="blade"?1.148:1.047,u=l==="blade"?.806:.757,b=l==="lip"?e.trim:e.paint;rt(i,b,38,14,(y,M)=>{const A=y*2-1,R=M*Math.PI*2;return[u*A,m+.027*Math.sin(R)+.024*Math.cos(R)-.041*A*A,1.998+.112*Math.cos(R)-.102*A*A]});for(const y of[-1,1]){const M=l==="blade"?.598:.698;rt(i,b,16,12,(A,R)=>{const E=A*Math.PI*2;return[y*(M+.035*R+(.052-.029*Math.sin(R*Math.PI))*Math.cos(E)),Z(o-.048,m-.012,R),1.87+.071*R+(.14-.054*Math.sin(R*Math.PI))*Math.sin(E)]}),l==="blade"&&(W(i,e.paint,y*u,m-.017,1.914,.025,.107,.272,.009).rotation.x=.053)}l==="blade"&&rt(i,e.trim,32,5,(y,M)=>{const A=y*2-1;return[.787*A,m+.035-.04*A*A+.005*Math.sin(Math.PI*M),1.931+.128*M-.097*A*A]}),l!=="lip"&&W(i,e.light,0,m+.021,2.11,.357,.012,.019,.004)}return{x:p,y:v,z:g+.159,twin:!1}}function x0(i){const{source:t,photos:e}=$r[i],{author:n,license:s}=xo[e[0]];return`<section><h3>${i==="raijin"?"ライバル　":""}${t}</h3>
 <div>${n} · <a target="_blank" rel="noopener noreferrer" href="${s==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/by-sa/4.0/"}">${s}</a></div>
 ${e.map((a,o)=>`<a target="_blank" rel="noopener noreferrer" href="${xo[a].url}">${o?"後":"前"}　${xo[a].title}</a>`).join("")}
 </section>`}function B3(i,t){i.innerHTML=`<form method="dialog"><button aria-label="出典を閉じる">×</button></form>
 <h2 id="creditsTitle">実写素材　<span>Wikimedia Commons</span></h2>
 ${x0(t)}${x0("raijin")}
 <p>実車写真を切り出し、遠近補正・左右補完・色調整をして立体の車体に投影しました。ナンバー、車名、走行性能はゲーム用です。</p>
 <p>ANZU XR と RAIJIN GT の加工済み外装テクスチャ、ANZU XR のサムネイルは <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> で配布しています。</p>`,i.showModal(),i.scrollTop=0}let tl;function G3(){if(tl)return tl;let i=53;const t=()=>(i=i*16807%2147483647)/2147483647,e=[];for(let s=0;s<46;s++){const r=60+s*19+10*t(),a=.85+5.5*t()**3,o=.045+.29*t()**2,l=Math.round(1e3*o),c=Math.round(r+(404-r)*o),h=(.27+t()*.68).toFixed(2);e.push(`<path opacity="${h}" d="M0 ${Math.round(r)}L${l} ${c}L0 ${Math.round(r+a)}Z"/>`)}const n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 1000" preserveAspectRatio="none" fill="#f4faff">${e.join("")}</svg>`;return tl='url("data:image/svg+xml,'+encodeURIComponent(n)+'")'}class lu{constructor(t){U(this,"arms");U(this,"strength",[0,0]);this.arms=[0,1].map(()=>{const e=document.createElement("i");return e.className="pen-speed",e.setAttribute("aria-hidden","true"),e.style.backgroundImage=G3(),t.prepend(e),e})}draw(t,e=0,n=0,s=!1){const r=Math.max(0,s?(t-15)/43:(t-21)/53);for(let a=0;a<2;a++){const o=Math.max(0,(a===0?1:-1)*e),l=Math.round(28*Math.min(.8,r+o*.21+n*.32));this.strength[a]!==l&&(this.strength[a]=l,this.arms[a].style.opacity=String(l/28))}}}const el="M64 0L77 -5L84 13L75 9L75 14ZM85 -2L98 -6L102 10L95 6L95 12Z",M0="M8 27L85 15L79 28L86 28L9 46L14 41L3 44ZM0 57L99 36L90 50L98 49L4 79L11 72L2 75ZM23 6L46 0Q50 32 76 102L64 89L69 103L58 97L60 105Q38 60 23 6Z",H3="M-3 34L101 17L94 26L101 27L0 54L9 47L1 50ZM13 13L37 7L38 69L29 63L26 71ZM54 5L75 0Q81 76 10 104L22 91L3 100Q59 64 54 5Z",V3={キ:M0,ギ:M0+el,ザ:H3+el,ガ:"M4 32L76 17L95 28Q95 57 80 100L71 95L74 104L38 77L63 81Q69 66 72 39L-1 57L7 47L-2 52ZM28 4L55 -3Q52 66 -3 104L6 89L-6 100Q27 59 28 4Z"+el,ュ:"M8 26L74 14L86 21L76 85L54 89L60 38L6 49L11 42L3 44ZM-2 82L106 67L97 78L107 81L-3 106L6 96L-5 99Z",ッ:"M-1 29L18 18L32 62L23 58L24 67ZM28 15L48 5L56 50L51 45L46 55ZM75 9L100 1Q91 74 10 104L25 88L7 100Q68 55 75 9Z",ャ:"M-3 38L85 11L101 20L58 69L67 42L-4 62L5 53L-5 57ZM9 8L34 -1Q39 35 69 105L56 95L58 105Q28 69 9 8Z",ァ:"M3 21L88 0L103 11L50 55L68 28L1 42L9 35L-2 38ZM28 45L55 36Q49 91 -4 104L10 93L-6 99Q27 75 28 45Z",ル:"M16 11L40 2Q40 77 -6 105L2 89L-8 99Q17 61 16 11ZM47 6L74 -1L60 71L107 35L94 57L105 50L54 106L38 97Z",ン:"M0 12L27 0L51 39L36 33L40 42ZM-2 76Q51 76 103 3L95 23L107 8Q75 83 1 105L6 98Z","!":"M21 0L60 -4L21 69L8 74ZM5 83L28 75L21 99L-4 106Z"},W3={GRIP:["#5cffe5",[["ギ",0,0,110,102],["ュ",103,25,81,71],["ッ",190,20,79,75],["!",266,14,68,75]]],SKID:["#ff5537",[["ギ",0,0,96,103],["ャ",88,17,68,81],["ァ",153,22,69,70],["ッ",216,22,63,65],["!",275,9,62,73]]],SPIN:["#ffbd37",[["キ",0,3,91,99],["ュ",83,27,66,71],["ル",151,7,76,86],["ッ",227,19,77,68]]],DRIFT:["#ffc34f",[["ザ",0,0,100,104],["ザ",90,7,92,92],["ァ",172,26,69,69],["ッ",238,16,66,70]]],HIT:["#ff3752",[["ガ",0,0,109,99],["ン",109,9,86,91],["ッ",188,22,69,70],["!",252,5,56,86],["!",279,2,57,84]]]},nl=new Map;function X3(i){if(nl.has(i))return nl.get(i);const[t,e]=W3[i],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 378 142">
    <defs>
      <g id="brush">${e.map(([a,o,l,c,h])=>`<path transform="translate(${o} ${l}) scale(${c/100} ${h/100})" d="${V3[a]}"/>`).join("")}</g>
      <path id="flick" d="M-15 105L96 84L40 101L236 87L128 101L287 91L222 102L265 100L33 118L62 109L-13 113ZM-22 91L58 73L-6 94ZM-9 120L84 113L4 124ZM87 37L195 17L157 28ZM115 12L231 3L127 15ZM294 15L339 -2L322 14Z"/>
      <linearGradient id="paper" x2="0" y2="1"><stop offset=".54" stop-color="#fff"/><stop offset="1" stop-color="#fffae9"/></linearGradient>
    </defs>
    <g transform="translate(49 14) skewX(-14)" stroke-linejoin="round" fill="#06070e">
      <use href="#flick" stroke="#070917" stroke-width="3"/>
      <use href="#flick" fill="${t}"/>
      <use href="#brush" transform="translate(-4 5)" stroke="#080a14" stroke-width="10"/>
      <use href="#brush" transform="translate(-3 4)" fill="${t}" stroke="${t}" stroke-width="5"/>
      <use href="#brush" stroke="#050710" stroke-width="9"/>
      <use href="#brush" fill="url(#paper)"/>
      <path d="M4 42L23 38L4 45ZM4 73L64 55L7 76ZM39 23L40 29L51 66ZM110 78L160 66L129 75ZM245 53L280 39L254 52ZM166 44L231 28L194 40ZM52 91L96 81L45 95Z"/>
      <path fill="#fff" d="M-20 81L34 66L19 72ZM-12 56L81 36L10 54ZM184 74L322 53L249 67ZM58 108L222 89L125 104ZM255 106L310 91L289 101Z"/>
    </g>
  </svg>`,r='url("data:image/svg+xml,'+encodeURIComponent(s)+'")';return nl.set(i,r),r}const q3={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},$3={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function Y3(i){let t=0;const e=$3[i],n=[...i].map(a=>{const[o,l]=q3[a],c=`<path transform="translate(${t})" d="${l}"/>`;return t+=o+1.4,c}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${n}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const il=new Map;function j3(i){return il.has(i)||il.set(i,Y3(i)),il.get(i)}const si=i=>Number.isFinite(i)?i:0;function K3(i){const t=si(i.car.speed),e=Math.abs(si(i.lateral)),n=Math.max(1,si(i.setup.grip)),s=si(i.slide),r=e/n;return i.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function Z3(i){const t=si(i.car.speed),e=si(i.slide);return i.phase!=="running"?null:i.car.slip>.38&&t>1.2&&t<14&&!i.drifting?"SPIN":t<9?null:i.direction==="rally"&&i.drifting&&Math.abs(i.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(i.lateral)>.68*i.setup.grip&&i.advice?.brake&&t*3.6>i.advice.limit*1.1?"SKID":null}function J3(i){const t=i.player;return i.phase!=="racing"||si(t.speed)<2.6||si(t.slip)<.32?null:"SPIN"}function Q3(i){const e=(i.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),i.appendChild(e),e}class cu{constructor(t,e,n=()=>"ink"){U(this,"kind");U(this,"mode");U(this,"bubble");U(this,"hideTimer");U(this,"shownAt",-1/0);U(this,"lastSignal","");U(this,"lastHits",0);U(this,"nextSide","left");this.kind=e,this.mode=n,this.bubble=Q3(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(J3(t),this.nextSide,si(t.player.slip)))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=Z3(t)??K3(t));const n=t.lateral>=0?"left":"right",s=e==="DRIFT"?Math.abs(t.driftAngle)*2.8:e==="GRIP"?Math.abs(t.lateral)/t.setup.grip:e==="SPIN"?t.car.slip:t.slide;this.update(e,n,si(s))}update(t,e,n){const s=this.mode();if(s==="off"){this.bubble.hidden||this.reset(this.lastHits);return}if(t&&!this.bubble.hidden&&t===this.lastSignal&&this.pressure(n),!t){this.lastSignal="";return}if(t===this.lastSignal)return;const r=performance.now(),a=this.bubble.dataset.effect,l=t==="DRIFT"&&a!=="HIT"||t==="SKID"&&a==="GRIP"?135:t==="SKID"||t==="DRIFT"?490:1250;t!=="HIT"&&r-this.shownAt<l||(this.lastSignal=t,this.show(t,e,r,s),this.pressure(n))}pressure(t){const e=t>.57?"hard":"light";this.bubble.dataset.load!==e&&(this.bubble.dataset.load=e)}show(t,e,n,s){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.dataset.lettering=s,this.bubble.dataset.effect=t;const r={GRIP:630,SKID:900,SPIN:765,DRIFT:1040,HIT:520}[t];this.bubble.style.animationDuration=r+"ms",this.bubble.style.backgroundImage=s==="ink"?X3(t):j3(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.shownAt=n,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},r),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(t=0){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,delete this.bubble.dataset.effect,delete this.bubble.dataset.load,delete this.bubble.dataset.lettering,this.shownAt=-1/0,this.lastSignal="",this.lastHits=t,this.nextSide="left"}}const B=i=>document.querySelector(i),nr=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+i+"</svg>",t_=nr('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),e_=nr('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),hu=nr('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),Za=i=>nr('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(i?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),n_=nr('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),i_='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',du=nr('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),b0=Array.from({length:54},(i,t)=>"<i"+(t*9e3/54>=gf?' class="red"':"")+"></i>").join(""),s_=Array.from({length:10},(i,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function r_(){B("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${t_}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${e_}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${Za(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${hu}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${n_}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${i_}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${oh.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${b0}</div><div id="fill" class="segments">${b0}</div><div id="point" style="left:${oh/90}%"></div></div>
          <div class="numbers">${s_}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const ki=i=>i.toFixed(3),y0=new Intl.NumberFormat("en-US"),De=(i,t)=>{i.textContent!==t&&(i.textContent=t)};class a_{constructor(){U(this,"time",B("#time"));U(this,"speed",B("#speed b"));U(this,"gear",B("#gear b"));U(this,"rpm",B("#rpm"));U(this,"fill",B("#fill"));U(this,"signal",B("#signal"));U(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));U(this,"status",B("#status"));U(this,"rush",new lu(B("#rush")));U(this,"bubbles",new cu(B("#hud"),"drag",()=>nt.lettering));U(this,"feedback",B("#feedback"));U(this,"shift",B("#left"));U(this,"gas",B("#gas"));U(this,"hud",B("#hud"));U(this,"msg",B("#message"));U(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));U(this,"until",0);U(this,"stage","");U(this,"phase","");U(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",De(B("#pb b"),e?ki(e):"--.---"),this.hud.dataset.mode=t;const n=t!=="beginner";De(B("#leftWord"),n?"CLUTCH":"SHIFT UP"),B("#leftCaption").innerHTML=n?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",n?"クラッチと上下スワイプ変速":"シフトアップ"),B("#settings").innerHTML=hu,B("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){De(this.feedback,t),this.feedback.className=e?"positive":"negative";for(const n of this.feedback.getAnimations())n.currentTime=0;this.until=performance.now()+740}update(t,e){const n=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(De(this.time,ki(s)),De(this.speed,String(Math.round((t.result?.trapSpeed??n.speed)*3.6))),De(B("#gear em"),"全"+n.spec.gears.length+"速"),De(this.gear,n.shifting>0?"–":String(n.gear)),De(this.rpm,y0.format(Math.round(n.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-n.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:p},v)=>{const g=Math.min(400,v===0?n.distance:t.rival.distance);De(p,Math.floor(g)+" m"),f.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,B("#cars").hidden=t.phase!=="staged",B("#modes").hidden=t.phase!=="staged";const f=Tn();De(B("#story"),Zt?"本番へ戻る ›":qt?(f?"第"+(nt.chapter+1)+"章 "+(ns()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+nt.cash.toLocaleString()+" ›":"ストーリーへ ›"),De(B("#conditions"),ce.venues[t.conditions.venue].name+"  /  "+ce.weather[t.conditions.weather].name+" ›"),De(B("#mountain"),qt?"峠編 ›":"峠・周回 ›"),B("#hud").classList.toggle("practice",!qt),B("#hud").classList.toggle("testing",Zt),B("#mountain").hidden=Zt,De(B("#cars b"),Zt?"再調整":"車種選択"),B("#cars").setAttribute("aria-label",Zt?"試走を終えて再調整":"車種選択"),De(B(".rival b"),f?.driver??"RIVAL"),De(B("#cars span"),n.spec.name),B("#point").style.left=n.spec.optimalRpm/90+"%",De(B("#shiftPoint b"),y0.format(n.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((p,v)=>p.classList.toggle("red",v*1e3>=n.spec.redline)),document.querySelectorAll(".segments").forEach(p=>Array.from(p.children).forEach((v,g)=>v.classList.toggle("red",g*9e3/54>=n.spec.redline))),t.phase==="countdown"&&(B("#settings").innerHTML=du,B("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",l=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=a?"green":o?"count":"",this.lights.forEach((f,p)=>f.className=a||o&&p<4+Math.floor(t.time)?"on":""),De(this.status,l));const c=a&&n.gear<n.spec.gears.length&&n.rpm>n.spec.optimalRpm-470&&!n.shifting&&!n.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",n.rpm>=n.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||n.shifting>0),t.mode!=="beginner"?(De(B("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),De(B("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):De(B("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":n.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&n.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":a&&n.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&n.speed<1?"アクセルを長押し":"";De(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",this.rush.draw(n.speed,0,n.slip)}}const ks=(i,t=1)=>Math.min(t,Math.max(-t,i)),Is=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),uu=(i,t)=>ks(i-t*.52,.49);class o_{constructor(){U(this,"time",0);U(this,"previousShift",!1);U(this,"reachTime",1);U(this,"lastPreview",!1);U(this,"moving",!1);U(this,"finishTime",0);U(this,"wheel",0);U(this,"torsoRoll",0);U(this,"torsoPitch",0);U(this,"gaze",0);U(this,"nod",0);U(this,"tilt",0);U(this,"lift",0);U(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const n=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=n;const s=this.time,r=!this.moving&&!e.reduced,a=r?Math.sin(2.18*s):0,o=s%8.6,l=(M,A)=>Math.exp(-(((o-M)/A)**2)),c=r?.47*l(1.72,.52)-.34*l(5.72,.6):0,h=e.preview&&r?-.64*l(3.35,.47)+.49*l(4.3,.44):0,d=ks(e.lateral/9.81),f=ks(e.accel/9.81),p=this.moving?Math.max(ks(e.brake),-f):0;this.finishTime=e.won?this.finishTime+n:0;const v=this.finishTime,g=!e.reduced&&v>0&&v<.7?Math.sin(Math.PI*v/.7)**2:0,m=e.hit&&!e.reduced?1:0,u=e.shifting&&this.moving;u&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=u,this.reachTime+=n;const b=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=b*b;const y=uu(e.steering,e.drift);this.wheel=Is(this.wheel,h-ks(y*10.6,1.08),24,n),this.torsoRoll=Is(this.torsoRoll,.102*d-.045*this.reach,8,n),this.torsoPitch=Is(this.torsoPitch,.065*Math.max(0,f)-.125*p-.053*this.reach+.009*a-.08*m,9,n),this.lift=.004*a,this.gaze=Is(this.gaze,c+h*.23-ks(e.steering*1.4+d*.245-e.drift*.93,.55),10,n),this.nod=Is(this.nod,.069*f-.095*p-(u?.1:0)-.08*this.reach+.017*a-.175*g-.128*m,14,n),this.tilt=Is(this.tilt,-.162*d+c*.12+.042*e.drift,11,n)}}const qc={kagero:{kind:"notch",scale:[.918,1,1.047],cabin:[-.464,.59,1.449,1.339],rims:[6,8752021,.213],aero:"blade",lights:"round",panel:[.315,.218]},hakurei:{kind:"notch",scale:[.903,1,1.04],cabin:[-.376,.483,1.52,1.307],rims:[5,7698305,.197],aero:"blade",lights:"round",panel:[.39,.207]},raijin:{kind:"fastback",scale:[.94,1,1.027],cabin:[-.336,.442,1.659,1.276],rims:[5,12435656,.208],aero:"race",lights:"oval",panel:[.284,.17]},homura:{kind:"fastback",scale:[.914,.99,.993],cabin:[-.271,.391,1.691,1.223],rims:[-5,11909565,.203],aero:"blade",lights:"arc",panel:[.38,.208]},wakaba:{kind:"hatch",scale:[.86,.985,.954],cabin:[-.57,1.19,1.82,1.39],rims:[7,15592940,.184],aero:"roof",lights:"tower",panel:[.655,.34]},shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.53,.72,1.34,1.354],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},ka=i=>i.year<1935||qc[i.id]?.kind==="open";function l_(i,t){const e=(n,s,r,a,o,l,c,h)=>({origin:new z(n,s,r),column:new z(a-n,o-s,l-r),radius:c,rake:h});if(i.year<1935){const n=i.id==="t35"?.151:.264;return e(n,1.066,.615,n,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):i.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):i.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function c_(i,t){const e=new xe;Dt(e,new Gn(1,28,18),new _r({color:16252159})).scale.set(.133,.149,.155);const s=(r,a,o,l,c=Math.PI)=>{rt(e,l,36,4,(h,d)=>{const f=(2*h-1)*c,p=r+a*d;return[(.134+o)*Math.sin(f)*Math.cos(p),(.15+o)*Math.sin(p),-(.156+o)*Math.cos(f)*Math.cos(p)]})};s(-.69,.09,.001,i.trim),s(-.59,.05,.001,i.paint),s(.082,.128,.001,i.paint),s(.22,.044,.001,t);for(const[r,a,o]of[[-.23,.3,i.paint],[.105,.059,t]])rt(e,o,4,30,(l,c)=>{const h=r+a*l,d=.32+c*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,i.black,1.43),s(-.371,.596,.006,i.smoke,1.36),s(.13,.045,.008,i.metal,1.23);for(const r of[-1,1])Dt(e,new Ue(.022,.022,.012,12),i.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Dt(e,new Ue(.009,.009,.013,10),i.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return W(e,i.trim,0,-.082,-.127,.074,.019,.027,.007),Hn(e),e.name="helmet",e}const h_=new z(0,1,0);function w0(i,t,e,n,s,r){const a=Dt(i,new Ka(.057,.146,4,12),s),o=Dt(i,new Ka(.048,.16,4,12),s);for(const g of[a,o]){const m=g.geometry.getAttribute("position"),u=new Float32Array(3*m.count),b=new re(3426402),y=new re(13031140);for(let M=0;M<m.count;M++){const A=m.getY(M);((g===a?A<-.085&&A>-.118:A>.072&&A<.103)?y:b).toArray(u,M*3)}g.geometry.setAttribute("color",new je(u,3))}const l=new xe;l.name=t>0?"right-glove":"left-glove",i.add(l),W(l,n,0,0,0,.081,.09,.088,.027),W(l,e.trim,t*.008,.003,.038,.052,.054,.014,.006),W(l,e.paint,t*.037,.002,0,.015,.054,.056,.006),W(l,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),Hn(l);const c=new z,h=new z,d=new z,f=new z,p=new z;function v(g,m,u){p.subVectors(u,m),g.position.lerpVectors(m,u,.5),g.scale.y=(p.length()+.052)/.256,g.quaternion.setFromUnitVectors(h_,p.normalize())}return(g,m,u,b)=>{c.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const y=l.position;y.set(t*u*.977,u*.213,0).applyMatrix4(m.matrix),l.quaternion.copy(m.quaternion),t<0&&b>0&&(y.lerp(r,b),y.z+=.052*Math.sin(Math.PI*b),l.rotateX(.56*b)),d.subVectors(y,c);const M=d.length();d.normalize(),f.set(.41*t,-1,.43),f.addScaledVector(d,-d.dot(f)).normalize(),h.lerpVectors(c,y,.5).addScaledVector(f,Math.sqrt(Math.max(.001,.259**2-M**2*.25))),v(a,c,h),v(o,h,y)}}function d_(i,t,e,n){const s=new xe,r=new xe,a=new xe,o=new xe;s.name="driver",r.name="torso",o.name="steering-wheel";const{origin:l,column:c,radius:h,rake:d}=l_(e,n);s.position.copy(l),i.add(s),s.add(r,o);const f=new _r({color:15922943}),p=new _r({vertexColors:!0}),v=new _r({color:3426402}),g=new _r({color:3356489}),m=e.year<1935,u=new z(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),b=new xe;if(s.add(b),m){W(b,v,0,-.31,.005,.319,.274,.192,.065);for(const _ of[-1,1])W(b,v,_*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,W(b,v,_*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const y=m?.31:.17,M=Dt(b,new Ue(.025,.031,y,12),g);M.position.copy(c),M.rotation.x=Math.PI/2+d,M.translateY(-y*.5),Dt(b,new Ue(.009,.016,.21,8),t.metal,u.x,u.y-.103,u.z),Dt(b,new Gn(.032,10,8),g,u.x,u.y,u.z),Hn(b),W(r,v,0,.131,-.014,.354,.283,.171,.064),W(r,v,0,.224,-.034,.405,.127,.162,.052),Dt(r,new Ue(.077,.089,.085,14),t.black,0,.291,-.056);for(const _ of[-1,1])W(r,t.paint,_*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-_*.22,W(r,f,_*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;Hn(r),r.add(a),a.position.set(0,.297,-.052);const A=c_(t,f);a.add(A),A.position.set(0,.111,-.043),o.position.copy(c),Dt(o,new Kn(h,.016,7,36),g),Dt(o,new Ue(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const _ of[0,Math.PI,-Math.PI/2])W(o,m?t.metal:v,h*.5*Math.cos(_),h*.5*Math.sin(_),0,h,.022,.017).rotation.z=_;W(o,f,0,h,0,.018,.032,.032,.005),Hn(o);const R=w0(s,-1,t,f,p,u),E=w0(s,1,t,f,p,u),w=new o_;return{root:s,pose:w,update(_,x){w.step(_,x),r.position.set(0,-.245+w.lift,.04),r.rotation.set(w.torsoPitch,w.gaze*.145,w.torsoRoll,"YXZ"),a.rotation.set(w.nod,w.gaze,w.tilt,"YXZ"),o.rotation.set(d,0,w.wheel),r.updateMatrix(),o.updateMatrix(),R(r,o,h,w.reach),E(r,o,h,0)}}}const Na=-1,sc=-2,rc=-3,Un=[...nd].sort((i,t)=>i.year-t.year).concat(Ws,Gr,Ja),Fa=i=>Ws.some(t=>t.id===i.id)?Na:Gr.some(t=>t.id===i.id)?sc:Ja.some(t=>t.id===i.id)?rc:Math.floor(i.year/10)*10,Ds=[...new Set(Un.map(Fa))];class u_{constructor(t,e,n,s){U(this,"view");U(this,"finish");U(this,"click");U(this,"trial");U(this,"page",document.createElement("section"));U(this,"road",!1);U(this,"swap");U(this,"previewCar",Un[0]);U(this,"index",0);U(this,"confirmBuy",!1);U(this,"activeEra",0);U(this,"lastSeen",new Map);U(this,"angle",.954);U(this,"elevation",2.225);U(this,"lastY",0);U(this,"spinning",!1);U(this,"lastDraw",0);U(this,"cockpit",!1);U(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));U(this,"pointer",-1);U(this,"last",0);U(this,"dirty",!0);U(this,"canvas");U(this,"opened",!1);this.view=t,this.finish=e,this.click=n,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div><dialog id="photoCredits" aria-labelledby="creditsTitle"></dialog>`,B("#game").append(this.page);const r=B("#photoCredits");B("#details").onclick=a=>{a.target instanceof Element&&a.target.closest("#photoInfo")&&B3(r,this.previewCar.id)},B("#exitCars").onclick=()=>this.close(!1),B("#chooseCar").onclick=()=>this.close(!0),B("#tryCar").onclick=()=>{!qt||!mi(Un[this.index].id)||(this.close(!0),this.trial())},B("#turnL").onclick=()=>this.rotate(-Math.PI/4),B("#turnR").onclick=()=>this.rotate(Math.PI/4),B("#autoSpin").onclick=()=>this.spin(!this.spinning),B("#resetView").onclick=()=>this.resetView(),B("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),B("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},B("#turn").querySelectorAll("[data-angle]").forEach(a=>a.onclick=()=>{this.resetView(),this.angle=Number(a.dataset.angle)*Math.PI/180});for(const a of Ds){const o=document.createElement("button");o.textContent=a===Na?"SHOW":a===sc?"CLASSIC":a===rc?"FUTURE":a+"s",o.setAttribute("aria-label",a===Na?"モーターショーのコンセプトカー":a===sc?"クラシックカー":a===rc?"未来のGTコンセプト":a+"年代"),o.onclick=()=>{this.showEra(a),o.blur()},B("#eras").append(o)}this.canvas=B("#spinZone"),this.canvas.onpointerdown=a=>{this.pointer===-1&&(this.spin(!1),this.lastY=a.clientY,this.pointer=a.pointerId,this.last=a.clientX,this.canvas.setPointerCapture(a.pointerId))},this.canvas.onpointermove=a=>{a.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(a.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=a.clientY,this.rotate((a.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=a.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",a=>{if(this.opened){if(r.open){a.stopImmediatePropagation();return}if(["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(a.code)){if(a.stopImmediatePropagation(),a.preventDefault(),a.repeat)return;if(a.code==="KeyQ"&&this.rotate(-Math.PI/4),a.code==="KeyE"&&this.rotate(Math.PI/4),a.code==="KeyT"&&this.spin(!this.spinning),a.code==="Home"&&this.resetView(),a.code==="Escape"&&this.close(!1),(a.code==="Enter"||a.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),a.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),a.code==="ArrowUp"||a.code==="ArrowDown"){const o=Ds.indexOf(this.activeEra)+(a.code==="ArrowDown"?1:-1);this.showEra(Ds[(o+Ds.length)%Ds.length])}(a.code==="ArrowLeft"||a.code==="ArrowRight")&&this.set((this.index+Un.length+(a.code==="ArrowLeft"?-1:1))%Un.length)}}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),B("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=B("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),B("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,n=!1,s){if(this.swap=s,this.road=n,this.opened=!0,this.page.hidden=!1,B("#hud").hidden=!0,B("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",qt),e)return this.set(Math.max(0,Un.findIndex(r=>r.id===e)));if(t)return this.showEra(Na);this.set(Math.max(0,Un.findIndex(r=>nt.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??Un.findIndex(e=>Fa(e)===t))}tabs(t){this.activeEra=t,Array.from(B("#eras").children).forEach((n,s)=>n.setAttribute("aria-pressed",String(t===Ds[s])));const e=B("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),Un.forEach((n,s)=>{if(Fa(n)!==t)return;const r=document.createElement("button");r.dataset.id=n.id,qt&&r.classList.toggle("eligible",!this.road&&ns(n.id)),r.style.setProperty("--body-color",n.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(n.id)}"><div><small>${qt?mi(n.id)?"所有済み":"¥"+Di(n.id).toLocaleString():n.year+" / "+n.drive}</small><strong>${n.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=Un[t],n=Yn(Ha(e.id),e),s=no(e.id);this.cockpit&&!ka(n)&&this.resetView(),B("#seatView").hidden=!ka(n),this.previewCar=n;const r=Fa(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),B("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+Un.length;const a=Di(e.id),o=B("#chooseCar"),l=mi(e.id);B("#tryCar").hidden=!qt||!l,o.disabled=!l&&nt.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-nt.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),qt?(B("#carCount").textContent="¥"+nt.cash.toLocaleString(),B("#garage header span").textContent="所有 "+nt.collection.length+" 台"):B("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(B("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),B("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${$r[e.id]?'<button id="photoInfo" aria-haspopup="dialog">実写素材 ⓘ</button>':r<0?"<small>ゲーム仕様</small>":""}${Ha(e.id).tireWidth!=="stock"?"<small>幅 "+n.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${qt&&!this.road&&Tn()?"<em>"+(ns(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(mi(e.id)?"所有済み":"¥"+Di(e.id).toLocaleString())+"<br>"+Tn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",n.drive,"純正"+e.gears.length+"速 / 装着"+n.gears.length+"速"],["排気量",n.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(n.hp),"HP"],["最大トルク",sd(n),"Nm"],["車両重量",n.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",Qa(n).toFixed(2),"kg/HP"],["シフト目安",n.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?ki(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,n=ka(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!n||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=Un[this.index];if(t&&!mi(e.id)){if(nt.cash<Di(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,B("#chooseCar").textContent="¥"+Di(e.id).toLocaleString()+" で購入を確定";return}if(!bf(e.id))return}else t&&!this.swap&&Mc(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,B("#hud").hidden=!1,B("#shade").hidden=!1;const n=this.swap;this.swap=void 0,n?n.finish(t?e.id:void 0):this.finish()}}const f_="./previews/shiden.webp",p_="./previews/fuji.webp",m_="./previews/kiri.webp",g_="./previews/nagi.webp",v_="./previews/anzu.webp",__="./previews/yoimi.webp",x_="./previews/hakurei.webp",M_="./previews/kagero.webp",b_="./previews/homura.webp",y_="./previews/wakaba.webp",w_="./previews/ibuki.webp",S_="./previews/akari.webp",T_="./previews/seto.webp",E_="./previews/enrai.webp",A_="./previews/momo.webp",R_="./previews/reika.webp",C_="./previews/sora.webp",P_="./previews/hayate.webp",L_="./previews/tsuki.webp",I_="./previews/guren.webp",D_="./previews/aerolithe.webp",U_="./previews/firebird.webp",k_="./previews/marzal.webp",N_="./previews/rx500.webp",F_="./previews/hpx.webp",O_="./previews/blitzen.webp",z_="./previews/s76.webp",B_="./previews/t35.webp",G_="./previews/ssk.webp",H_="./previews/blower.webp",V_="./previews/lumen.webp",W_="./previews/altair.webp",X_="./previews/astra.webp",q_="./previews/halo.webp",$_="./previews/zenith.webp",fu={shiden:f_,fuji:p_,kiri:m_,nagi:g_,anzu:v_,yoimi:__,hakurei:x_,kagero:M_,homura:b_,wakaba:y_,ibuki:w_,akari:S_,seto:T_,enrai:E_,momo:A_,reika:R_,sora:C_,hayate:P_,tsuki:L_,guren:I_,aerolithe:D_,firebird:U_,marzal:k_,rx500:N_,hpx:F_,blitzen:O_,s76:z_,t35:B_,ssk:G_,blower:H_,lumen:V_,altair:W_,astra:X_,halo:q_,zenith:$_};class Y_{constructor(t,e,n,s){U(this,"host");U(this,"drive");U(this,"back");U(this,"swap");U(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=n,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){_c(!1);const n=xc();this.setVisible(!0);const s=n.map((r,a)=>{const o=pn(r),l=Yn(Ha(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===nt.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${o.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${fu[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${Qa(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${_i.length}台から入れ替え可能</span><span>セーブ 0${Be}　/　練習用</span></footer>
      </div>`,B("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{Mc(n[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,n[a],()=>this.open(t,a))}),this.choices[e??n.indexOf(nt.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const j_='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',K_='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',Z_='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',sl=i=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i+"</svg>",J_=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span><button id="comicLibrary" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q7 1 1 3v14q6-2 11 1 5-3 11-1V3q-6-2-11 2v13"/></svg>漫画を読む</button></div>
    <button class="episode" id="storyDrag">${sl(j_)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${sl(K_)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${sl(Z_)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class Q_{constructor(t,e){U(this,"page",document.createElement("section"));U(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=J_,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new Y_(this.page,t,()=>this.open(),(n,s,r)=>{e(n,s,()=>{this.open(),r()})}),B("#comicLibrary").onclick=Pf,B("#storyDrag").onclick=()=>t("drag"),B("#storyRoad").onclick=()=>t("road"),B("#storyRally").onclick=()=>t("rally"),B("#practiceRally").onclick=()=>this.picker.open("practiceRally"),B("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),B("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),B("#slotList").onclick=n=>{const s=n.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",n=>{if(!(!this.active||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),!n.repeat)){if(this.picker.active)return this.picker.key(n);["Digit1","Digit2","Digit3"].includes(n.code)&&this.select(Number(n.code.slice(-1))),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(n.preventDefault(),this.select(1+(Be-1+(n.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Mf(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=ph(Be),e=(n,s)=>n>=s.length?"全章クリア　/　クリア後の世界":(n?"続きから　":"")+"第"+(n+1)+"章　"+s[n].title;B("#dragHeadline").textContent=e(t.chapter,ce.stages),B("#rallyHeadline").textContent=e(gc(),dc),B("#roadHeadline").textContent=e(t.roadChapter,uc),B("#slotList").innerHTML=[1,2,3].map(n=>{const s=ph(n),r=pn(s.car);return`<button data-slot="${n}" aria-pressed="${n===Be}"><strong>0${n}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),B("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,B("#game").hidden=!1}}const tx="Feature",ex={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},nx={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},pu={type:tx,properties:ex,geometry:nx},Sn=2240,rl=Math.PI*2,S0=63710088e-1*Math.PI/180,T0=pu.geometry.coordinates;function ix(i,t){return Math.hypot(t.x-i.x,t.z-i.z)}function E0(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+ix(i[e-1],i[e]));return t}function A0(i,t,e){let n=0,s=t.length-1;for(;s-n>1;){const l=n+s>>1;t[l]<=e?n=l:s=l}const r=i[n],a=i[s],o=(e-t[n])/(t[s]-t[n]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function sx(){const[i,t]=T0[0],e=S0*Math.cos(t*Math.PI/180),n=T0.map(([w,_])=>({x:(w-i)*e,z:(t-_)*S0})),s=E0(n),r=s.at(-1);let a=0,o=0;for(let w=1;w<n.length;w++){const _=s[w]-s[w-1];_>o&&(o=_,a=(s[w]+s[w-1])/2)}const l=Array.from({length:Sn},(w,_)=>A0(n,s,(a+_*r/Sn)%r)),c=24,h=Array.from({length:c*2+1},(w,_)=>Math.exp(-.5*((_-c)/8)**2)),d=h.reduce((w,_)=>w+_,0),f=l.map((w,_)=>{let x=0,T=0;for(let C=0;C<h.length;C++){const S=l[(_+C-c+Sn)%Sn];x+=S.x*h[C],T+=S.z*h[C]}return{x:x/d,z:T/d}});f.push(f[0]);const p=E0(f),v=p.at(-1),g=Sn/v,m=Array.from({length:Sn},(w,_)=>A0(f,p,_/g)),u=m.map((w,_)=>{const x=m[(_+Sn-1)%Sn],T=m[(_+1)%Sn];return Math.atan2(T.x-x.x,x.z-T.z)}),b=u[0],y=u.map((w,_)=>{if(_===0)return 0;const x=w-u[_-1];return Math.atan2(Math.sin(x),Math.cos(x))});for(let w=1;w<y.length;w++)y[w]+=y[w-1];const M=m[0],A=Math.cos(b),R=Math.sin(b),E=m.map(({x:w,z:_},x)=>{const T=x===0?y[Sn-1]-rl:y[x-1],C=x===Sn-1?rl:y[x+1],S=g*(w-M.x),P=g*(_-M.z);return{x:S*A+P*R,z:-S*R+P*A,y:0,heading:y[x],grade:0,k:(C-T)/2}});return E.push({...E[0],heading:rl}),E}const $c=sx();function rx(){const i=[];let t=0,e=0,n=0;for(let s=0;s<=Sn;s++){const r=$c[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-n>12||a&&!o)&&(n-t>=8&&Math.abs(e)>=.0022&&i.push({start:t,end:n+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),n=s)}return i}const ax=rx(),mu=1800,R0=5.6,fr=4.8,ox=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],Tr=ox.map(([i,t,e])=>({start:i,end:i+t,k:e*Math.PI/180/(t-19)}));function C0(i){for(const{start:t,end:e,k:n}of Tr){if(i<=t||i>=e)continue;const s=Math.min(1,Math.min(i-t,e-i)/19);return n*s**2*(3-2*s)}return 0}function P0(i){return .005+.023*Math.sin(i/80)+.014*Math.sin(i/39)+.01*Math.cos(i/21)}function lx(){const i=[];let t=0,e=0,n=0,s=0;for(let r=0;r<=mu;r++){i.push({x:t,y:e,z:n,heading:s,k:C0(r),grade:P0(r)});const a=P0(r+.5),o=1/Math.hypot(1,a),l=C0(r+.5)*o;t+=o*Math.sin(s+l/2),e+=o*a,n-=o*Math.cos(s+l/2),s+=l}return i}const cx=lx(),zi=1500,Yc=1200,hx=3.9,Ze=(i,t,e)=>Math.min(e,Math.max(t,i)),dx=i=>i*i*(3-2*i),ux=3,L0=48,al=8.5,I0=.0015,D0=.25,gu=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],U0=[[104,126,100],[268,82,-44],[396,164,124]],vu=[...U0,...U0.map(([i,t,e])=>[i+Yc/2,t,e])];function k0(i,t=!1){for(const[e,n,s]of t?vu:gu){const r=Math.min(i-e,e+n-i);if(r<=0)continue;const a=Math.min(23,t?Math.round(n*.2):n*.2);return s*Math.PI/180/(n-a)*dx(Math.min(r/a,1))}return 0}function N0(i){return .071+.024*Math.sin(i/121)+.016*Math.cos(i/52)+.007*Math.sin(i/26)}function _u(i=!1){const t=[];let e=0,n=0,s=0,r=0;for(let a=0;a<=(i?Yc:zi);a++){const o=k0(a,i),l=i?0:N0(a);t.push({x:e,y:n,z:s,k:o,grade:l,heading:r});const c=i?0:N0(a+.5),h=1/Math.hypot(1,c),d=k0(a+.5,i)*h;e+=h*Math.sin(r+d/2),n+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const xu=_u(),fx=_u(!0);function Yr(i){return i==="east"?$c:i==="bay"?fx:i==="rally"?cx:xu}const px=xu[zi].y;function hn(i,t){const e=Yr(t),n=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(i/n):0,o=s?i-a*n:n-i,l=Ze(Math.floor(o),0,n-1),c=o-l,h=e[l],d=e[l+1],f=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+a*Math.PI*2,grade:f*(h.grade+(d.grade-h.grade)*c),k:f*(h.k+(d.k-h.k)*c)}}function mx(i,t=0){const{chassis:e,mass:n}=i,s=to(i),r=n*e.yawRadius**2,a=Ze(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=i.grip*Xs(i,Vs[t])*e.cornerGrip*(1265/n)**.275*Vs[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*l,braking:Math.min(9.81*o,e.brakeForce/n)}}class gx{constructor(t,e,n=0,s=!0){U(this,"spec");U(this,"direction");U(this,"weather");U(this,"assisted");U(this,"loop");U(this,"lapLength");U(this,"length");U(this,"car");U(this,"setup");U(this,"phase","ready");U(this,"time",0);U(this,"progress",0);U(this,"offset",0);U(this,"headingError",0);U(this,"yaw",0);U(this,"lateral",0);U(this,"wheelAngle",0);U(this,"steering",0);U(this,"contact",0);U(this,"hits",0);U(this,"peakG",0);U(this,"vmax",0);U(this,"slide",0);U(this,"gas",0);U(this,"brake",0);U(this,"driftAngle",0);U(this,"drifting",!1);U(this,"driftPoints",0);U(this,"driftBonus",0);U(this,"line");U(this,"lock",0);U(this,"climbThrottle",1);U(this,"impacted",!1);U(this,"driftCornerMetres",0);U(this,"driftCorner",-1);U(this,"pullTime",0);U(this,"driftReady",!1);U(this,"counterTime",0);U(this,"scoring",!1);U(this,"eastSpeedPlan");U(this,"events",[]);U(this,"splits",[]);U(this,"turns");this.spec=t,this.direction=e,this.weather=n,this.assisted=s;const r=Vs[n],a=e==="rally"?.91:1;this.car=new fl(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=mx(t,n),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?Sn:e==="bay"?Yc:e==="rally"?mu:zi,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?ax:e==="rally"?Tr:(e==="bay"?vu:gu).map(([c,h])=>{const d=e==="down"?zi-c-h:c;return{start:d,end:d+h,k:hn(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Vs[n].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),n=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs($c[a%this.lapLength].k);r=Math.min(r+2*s,n/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?zi-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return hn(this.progress,this.direction)}get total(){return this.time+this.hits*ux-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=al||this.driftCornerMetres>=L0&&Tr[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=D0?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>I0?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const n=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*n),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,n,s,r,a){const o=Math.sign(n),l=Ze(this.steering*2.2,-1,1),c=s&&e>6&&Math.abs(l)>.22,h=e>al&&Math.abs(n)>I0&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&l*o>.22:(!h||this.driftAngle*o<.09)&&(this.driftReady=!1),s||!this.driftReady||r*o>.1?this.counterTime=0:this.steering*o<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,f=c?l*(.31+a*.12):d?o*(.19+this.gas*.075):0,p=c?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(f-this.driftAngle)*(1-Math.exp(-t*p)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const n=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=Ze(e.brake,0,1),this.gas=Ze(e.gas,0,1)*(1-this.brake),this.steering+=(Ze(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=n.speed,o=this.phase==="running",l=this.direction==="rally",c=l&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&n.speed<11;this.climbThrottle=d?Ze(this.climbThrottle+(.15-n.slip)*t*2.8,.16,1):1;const f=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),p=this.assisted&&Math.abs(r.k)>.001?f:1,v=c?.17:0;if(n.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*p,v),lateral:this.lateral}),!o)return;if(l&&Math.abs(this.offset)>fr){const X=Ze((Math.abs(this.offset)-fr)/(R0-fr),0,1);n.speed*=Math.exp(-t*(.24+.66*X))}const g=(a+n.speed)*.5,m=this.setup,u=this.spec.chassis.wheelbase,b=m.grip/Math.hypot(1,r.grade),y=to(this.spec),M=l&&this.updateDrift(t,g,r.k,c,e.steer,y.rearTorque),A=Ze((n.accel+9.81*r.grade)/b,-1,1),R=A**2*(A<0?.9:.93-.39*y.rearTorque),E=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),w=b*Math.sqrt(Math.max(.085,1-R))*(1-n.slip*.21)*(E&&M?1.1:1),_=hn(this.progress+Math.min(12,g*.24),this.direction),x=Math.min(.42,1.48*u*b/Math.max(145,g**2));let T=Math.tan(x*this.steering+this.driftAngle*.36)/u;if(this.assisted){const X=_.k/(1-_.k*this.offset),j=Math.max(5.6,g*.58),ot=Math.abs(e.steer)<.055?0:Ze(e.steer,-1,1),dt=this.line??this.offset,wt=l&&(c||this.drifting),Vt=Math.min(g*.32,4.5)*ot*t*(wt?.16:1),et=l?fr+.25:3.05;this.line=Ze(dt+Vt,-et,et);const V=(this.line-dt)/Math.max(.001,t*g),J=2.08*(this.line-this.offset)/j**2+(1.33*V-2.28*this.headingError)/j;T=X+J}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(T+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=Ze(Math.atan(u*T),-.49,.49);const C=g*Math.tan(this.wheelAngle)/u,S=w/Math.max(g,.7),P=m.response*(1+g/99)*(1+Math.max(0,A)*(.24-.2*y.rearTorque));this.yaw+=(Ze(C,-S,S)-this.yaw)*(1-Math.exp(-t/P)),this.yaw=Ze(this.yaw,-S,S),this.lateral=g*this.yaw,this.slide=Ze(Math.max((Math.abs(C)-S)*g/b,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,n.speed);const I=g*Math.cos(this.headingError)/(1-r.k*this.offset),N=I/Math.hypot(1,r.grade);this.headingError=Ze(this.headingError+(this.yaw-r.k*N)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const G=l?R0:hx;if(Math.abs(this.offset)>G){const X=Math.sign(this.offset);this.impacted||(n.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),n.speed*=Math.exp(-1.15*t),this.offset=X*G,this.headingError=-X*.082,this.yaw=r.k*n.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<G-.46&&(this.impacted=!1);if(this.scoring=!1,l&&E&&M&&!c&&this.gas>D0&&g>al&&this.contact===0&&Math.abs(this.offset)<fr-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const X=Tr.findIndex(({start:dt,end:wt})=>this.progress>=dt&&this.progress<wt);this.driftCorner!==X&&(this.driftCorner=X,this.driftCornerMetres=0);const j=Math.min(I*t,L0-this.driftCornerMetres);this.scoring=j>0;const ot=Ze((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=j,this.driftPoints+=j*(2+5*ot),this.driftBonus+=j*(.007+.014*ot)}this.progress+=I*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(I,.001),this.progress=this.length,this.phase="finished");const F=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=F&&this.splits.push(this.time-(this.progress-F)/Math.max(I,.001))}}const pr=i=>{const t=Math.round(Math.max(0,i)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},Mr=i=>[Math.round((i.x*.7-i.z*.714)*.1),Math.round((i.z*.7+i.x*.714)*.1)],ol={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function vx(i){const e=Yr(i).filter((a,o)=>o%5===0).map(Mr),n=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...n)-6,Math.min(...s)-6,Math.max(...n)-Math.min(...n)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><polyline id="nextBend" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.6"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const Mu={sweep:"M3 30V26Q3 14 16 8L13 2H30L24 19L20 14Q10 18 10 26V30Z",turn:"M2 30V19C2 12 7 8 14 8H19V1L31 11L19 22V15H14Q9 15 9 20V30Z",hairpin:"M1 31V13a13 13 0 0 1 26 0v4h5l-8.5 12L15 17H20V13a6 6 0 0 0-12 0V31Z"},_x=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pLight"></button><button id="pSound"></button><button id="pPause" aria-label="一時停止">${du}</button><button id="pLeave">タイトル</button></div>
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
    <div id="pNavi"><b aria-hidden="true"><svg viewBox="0 0 32 32"><path fill="currentColor" d="${Mu.turn}"/></svg></b><span></span><strong></strong><small>km/h</small></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class xx{constructor(t,e,n){U(this,"view");U(this,"audio");U(this,"actions");U(this,"active",!1);U(this,"paused",!1);U(this,"page",document.createElement("section"));U(this,"run");U(this,"direction","up");U(this,"weather",0);U(this,"assist",!0);U(this,"budget",0);U(this,"acc",0);U(this,"keys",new Set);U(this,"touches",new Map);U(this,"padState",0);U(this,"padPresent",!1);U(this,"stageIndex",-1);U(this,"rallyBook",!1);U(this,"mappedBend");U(this,"best",0);U(this,"rush");U(this,"bubbles");U(this,"dots");this.view=t,this.audio=e,this.actions=n,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=_x,B("#game").append(this.page),this.rush=new lu(B("#pLive")),this.bubbles=new cu(B("#pLive"),"road",()=>nt.lettering),B("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(pu));const s=(r,a)=>{B("#p"+r).onclick=()=>{this.audio.unlock(),a()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),n.cars()});for(const[r,a]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=a,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Light",()=>{this.run.loop||this.run.phase!=="ready"||(nt.night=!nt.night,vn(),this.lightLabel(),this.budget=1)}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Zt?this.official():this.brief()),s("Home",()=>this.exit()),s("Read",()=>Va(this.rallyBook?"rally":"road",!0)),s("Continue",()=>{B("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Zt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const a=B("#p"+r);a.onpointerdown=o=>{o.button!==0||this.paused||(o.preventDefault(),a.setPointerCapture(o.pointerId),this.touches.set(o.pointerId,r),r==="Gas"&&this.start())},a.onpointermove=o=>{if(!this.touches.has(o.pointerId))return;const l=a.parentElement.getBoundingClientRect(),c=(o.clientX-l.left)/l.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&o.clientY<l.top+l.height*.09){this.touches.set(o.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(o.pointerId,h?c<.45?"Left":c>.55?"Right":"":c<.46?"Brake":"Gas")},a.onpointercancel=a.onpointerup=a.onlostpointercapture=o=>{this.touches.delete(o.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const a=r.code;if(!B("#pBrief").hidden){if(a==="Tab"){r.preventDefault();const o=["#pHome","#pRead","#pContinue"],l=o.findIndex(c=>B(c)===r.target);B(o[(l+(r.shiftKey?2:1))%3]).focus({preventScroll:!0})}a==="Escape"&&this.exit(),a==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),B("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(a)&&!(a==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(a==="KeyR")return this.retry();if(a==="KeyM")return this.sound();if(a==="KeyP"||a==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Zt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){a==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(a),["Space","KeyW","ArrowUp","Enter"].includes(a)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get book(){return this.rallyBook?dc:uc}get progress(){return this.rallyBook?gc():dd()}get stage(){return qt?this.book[this.stageIndex]:void 0}bestKey(){return vc(["nr-pass-v1",qt?"story":"free",nt.car,this.direction,this.weather,+this.assist].join("-"))}lightLabel(){const t=B("#pLight");t.hidden=this.run.loop||this.run.phase!=="ready",!t.hidden&&(t.setAttribute("aria-label",nt.night?"深夜から夕景に切り替え":"夕景から深夜に切り替え"),t.innerHTML=nt.night?'<svg viewBox="0 0 24 24"><path d="M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12M17 2l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="currentColor"/></svg><span>深夜</span>':'<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" fill="none" d="M2 17h20M6 21h12M12 2v4m-9 0 3 3m15-3-3 3M6 16a6 6 0 1 1 12 0"/></svg><span>夕景</span>',t.setAttribute("aria-pressed",String(nt.night)))}sound(){this.actions.sound(),B("#pSound").innerHTML=Za(nt.muted),B("#pSound").setAttribute("aria-label",nt.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=qt&&t==="rally",this.stageIndex=qt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(qt?0:is().weather),this.active=!0,this.reset(),qt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,Rr(!1),this.actions.tune()}official(){Rr(!1),this.reset()}setup(){if(Zt)return this.tune();if(qt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,n=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");B("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${n}</div>
      <b>${t?ol[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+ce.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${pn(nt.car).name}　/　所有 ${nt.collection.length} 台　　所持金 ¥${nt.cash.toLocaleString("ja-JP")}</div>`,B("#pBrief").hidden=!1,B("#pContinue").focus({preventScroll:!0}),Va(this.rallyBook?"rally":"road")}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),B("#pBrief").hidden=!0,B("#pChapter").hidden=!t,B("#pLeave").textContent=B("#pExit").textContent=Zt?"本番に戻る":"タイトル",B("#pAgain").textContent=Zt?"再試走":"リトライ",B("#pCars").disabled=Zt,B("#pTune").textContent=Zt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,B("#pDrift").hidden=B("#pHand").hidden=!e,B(".p-course").hidden=!!t||this.rallyBook,B("#pWeather").hidden=!!t,t&&(B("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Zt&&t&&(B("#pChapter").textContent="試走中　／　賞金・記録なし"),B("#pSetup").textContent=Zt?"チューニング":t?"走行準備へ":"コース設定",B("#pAgain").hidden=!1,B("#hud").hidden=B("#shade").hidden=B("#rush").hidden=!0,B("#pLive").hidden=B("#pDialog").hidden=B("#pPause").hidden=!0,B("#pLeave").hidden=B("#pStart").hidden=!1,this.acc=0,this.budget=1;const n=this.run=new gx(Yn(nt.tuning,pn(nt.car)),this.direction,this.weather,this.assist);this.lightLabel(),B("#pTrack").classList.remove("slow"),B("#pMap").innerHTML=vx(this.direction),this.dots=this.page.querySelector("#carDot"),B("#pTitle").textContent=(Zt?"試走　":"")+ol[this.direction],B("#pMode").textContent=(Zt?"試走　":qt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":n.loop?"CIRCUIT　 /　"+(n.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[a,o]of[["Hill",!n.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])B("#p"+a).setAttribute("aria-pressed",String(o));B("#pCredit").hidden=this.direction!=="east",B("#pDirection").hidden=n.loop||!!t||e;const s=n.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}B("#pSound").innerHTML=Za(nt.muted),B("#pSound").setAttribute("aria-label",nt.muted?"音をオン":"音をオフ"),B("#pCars").textContent=s.name+(Zt?"":"　›"),B("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+Qa(s).toFixed(2)+" kg/HP　回頭 "+Math.round(n.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",B("#pBest").textContent="BEST　"+(this.best?pr(this.best):"—"),B("#pRoute").textContent=(e?"RALLY SS":n.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+ce.weather[this.weather].name,B("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(px)+" m",B("#pWeather").textContent="天候　"+ce.weather[this.weather].name+" ›",B("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",n.loop),B("#pClock").textContent=pr(0),this.pin(this.page.querySelector("#destination"),r||e?n.lapLength:0),this.update()}help(){if(this.direction==="rally"){B("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}B("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),B("#hud").hidden=B("#shade").hidden=B("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!B("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),B("#pStart").hidden=B("#pLeave").hidden=!0,this.page.classList.add("live"),B("#pLight").hidden=!0,B("#pLive").hidden=B("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){if(this.clear(),this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")return;this.paused=!0,this.audio.pause(!0),B("#pDialog").hidden=B("#pResume").hidden=!1,B("#pSummary").innerHTML='<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2><button id="pLettering"></button>',this.bubbles.reset(this.run.hits);const t=B("#pLettering"),e=()=>{t.textContent="擬音表示　"+Ga[nt.lettering]+"　›"};e(),t.onclick=()=>{nt.lettering=nt.lettering==="ink"?"latin":nt.lettering==="latin"?"off":"ink",vn(),e()}}resume(){this.audio.pause(!1),this.paused=!1,B("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,n=this.stage,s=!!n&&K0(n,t);this.audio.beep(n&&!s?"lose":"win");const r=!Zt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?nt.rallyChapter++:nt.roadChapter++);const a=qt&&!Zt?ce.rewards[this.direction]+(t.hits===0?ce.rewards.clean:0)+(r?n.bonus:0):0;n&&this.progress>this.stageIndex&&(B("#pAgain").hidden=!0,B("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),nt.cash+=a;const o=Zt?cd(this.bestKey(),t.total):null;let l=Zt||vn();if(e&&!Zt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}B("#pDialog").hidden=!1,B("#pResume").hidden=!0;const c=Zt?o:this.best,h=l?c?(Zt?"前回の試走比　":"前のベスト比　")+(t.total>=c?"+":"−")+Math.abs(t.total-c).toFixed(3)+" 秒":Zt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",f=t.splits.map((m,u)=>`<span>${t.loop?"L":"S"}${u+1} <b>${(m-(t.splits[u-1]||0)).toFixed(2)}</b></span>`).join(""),p=d&&t.driftPoints<(n?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",v=Zt?"試走結果　／　賞金・章・本番記録に影響なし":qt?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",g=n?(s?Zt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+n.goal:"";if(B("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Zt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${ol[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${ce.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${pr(t.total)}</h2>
        <b class="${c&&t.total<c?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${pr(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${f}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${v}</span></div>
      <div class="p-hint">${p}</div>
    </section>`,n&&!Zt){const m=sf(this.rallyBook?"rally":"road",this.stageIndex,t);xd(B("#pSummary .p-hint"),m,()=>s?this.setup():this.retry())}}pin(t,e){const[n,s]=Mr(Yr(this.direction)[Math.round(e)]);t.setAttribute("cx",String(n)),t.setAttribute("cy",String(s))}showBend(t){const e=t.bend;if(e===this.mappedBend)return;this.mappedBend=e;const n=B("#pNavi"),s=B("#nextBend");if(!e){s.removeAttribute("points"),n.dataset.turn="end",n.setAttribute("aria-label","ゴール");return}const{start:r,end:a,k:o}=e,l=hn(r,t.direction),c=hn(a,t.direction),h=Math.abs(c.heading-l.heading),d=h<1.13?"sweep":h>1.94?"hairpin":"turn",f=[Mr(l)];for(let p=r+5;p<a;p+=5)f.push(Mr(hn(p,t.direction)));f.push(Mr(c)),s.setAttribute("points",f.join(" ")),n.dataset.turn=o>0?"right":"left",n.dataset.bend=d,n.setAttribute("aria-label",(o>0?"右":"左")+(d==="hairpin"?"ヘアピン":d==="sweep"?"緩いカーブ":"カーブ")),B("#pNavi path").setAttribute("d",Mu[d])}update(){const t=this.run,e=t.at,n=t.car,s=(l,c)=>{const h=B("#p"+l);h.textContent!==c&&(h.textContent=c)};if(this.pin(this.dots,t.position),this.showBend(t),B("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t),this.rush.draw(n.speed,t.lateral/Math.max(t.setup.grip,1),Math.max(t.slide,Math.abs(t.driftAngle)),!0);const r=t.bend,a=t.advice,o=a.brake;if(B("#pNavi").classList.toggle("braking",o),B("#pTrack").classList.toggle("slow",o),s("Navi span",r?o?"ブレーキ":a.dist?a.dist+" m":"旋回中":"FINISH"),s("Navi strong",r?String(a.limit):""),s("Clock",pr(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const l=t.driftCue,c=l==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=l==="counter"||l==="pull"?c>0?"right":"left":"";this.page.dataset.cue!==l&&(this.page.dataset.cue=l),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=c>0?"右":"左",f=l==="pull"?d+" ＋ サイド":l==="counter"?d+"へ切り返す":l==="power"?"アクセル ON":l==="score"?"加点中":"";s("Drift label",f||"DRIFT"),B("#pDrift").classList.toggle("on",l==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),B("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+n.gear),s("Speed",String(Math.round(n.speed*3.6))),B("#pRev i").style.width=Math.min(100,100*n.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),B("#pAlert").classList.toggle("contact",t.time>=.79&&t.contact>0),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(f=>!!f&&f.connected&&f.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=f=>t?.buttons[f]?.value||0,n=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=n&~this.padState;this.padState=n,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(f,...p)=>p.some(v=>this.keys.has(v))||Array.from(this.touches.values()).includes(f),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[f,p]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])B("#p"+f).classList.toggle("held",p);return{gas:h,brake:d,steer:o,handbrake:c}}frame(t){const e=B("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},n=this.run,s=!this.paused&&(n.phase==="running"||n.phase==="countdown");if(s){this.acc+=t;const l=Math.ceil(-n.time),c=n.hits;for(;this.acc>=1/120;)n.step(1/120,e),this.acc-=1/120;n.hits>c&&this.audio.impact(n.car.speed),l>0&&Math.ceil(-n.time)<l&&this.audio.beep(n.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||n.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&n.progress===n.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(n,a,s,!n.loop&&nt.night),!s)return;if(this.update(),n.progress===n.length)return this.finish();const o=n.car;this.audio.update({spec:o.spec,rpm:o.rpm,speed:o.speed,throttle:n.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{gravel:n.direction==="rally",drift:Math.abs(n.driftAngle),lateral:n.lateral,brake:n.brake,slide:n.slide,weather:n.weather}})}}function bu(){const i=new Float32Array(13800);for(let s=0;s<i.length;s++)i[s]=Math.random();const t=new we;t.setAttribute("position",new je(i,3));const e=new Fe({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0},night:{value:!1},turn:{value:0}},vertexShader:`
    uniform float time,travel,size,speed,turn;
    uniform bool night;
    uniform bool snow;
    varying float alpha;
    varying vec2 direction;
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
      gl_PointSize=clamp((snow?24.:102.+speed*35.)*size/max(1.,-pos.z),1.6,snow?9.:38.);
      // Rain fans out from the vanishing point and shifts in crosswind.
      vec2 outward=gl_Position.xy/max(.1,gl_Position.w);
      float streak=clamp(speed,0.,1.2);
      direction=normalize(vec2(.065+.17*turn-outward.x*streak*.78,1.-.48*outward.y*streak));
      alpha=smoothstep(1.1,4.,-pos.z)*(1.-smoothstep(14.,32.,-pos.z))*k;
      if(night){
        float lit=(1.-smoothstep(1.1,3.7,world.y))*smoothstep(5.,10.,-pos.z);
        alpha*=.36+.73*lit;
      }
    }`,fragmentShader:`
    uniform bool snow;
    varying float alpha;
    varying vec2 direction;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float across=abs(direction.y*p.x-direction.x*p.y);
      float mask=snow?1.-smoothstep(.11,.5,length(p)):(1.-smoothstep(.014,.087,across))*(1.-smoothstep(.09,.25,dot(p,p)));
      gl_FragColor=vec4(.79,.89,1.,mask*alpha*(snow?.95:.72));
    }`}),n=new Nc(t,e);return n.frustumCulled=!1,n.renderOrder=7,n}function Mx(i){const t=fe(1024,256,e=>{const n=e.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#111218"],[.16,"#2c2c31"],[.31,"#333539"],[.64,"#34363a"],[.75,"#292b31"],[.82,"#3a3b40"],[.89,"#27292e"],[1,"#14151a"]])n.addColorStop(a,o);e.fillStyle=n,e.fillRect(0,0,1024,256);const s=(a,o,l,c)=>{e.fillStyle="#101117",e.fillRect(a,o,l,c),e.fillStyle="#54555a",e.fillRect(a,o+c,l,1.15)},r=i==="race"?[87,137]:i==="wet"?[56,84,112,140,168]:i==="snow"?[79,144]:i==="sport"?[64,104,130,163]:[64,94,126,156];for(const a of r)s(0,a,1024,i==="race"?3:i==="wet"?10:6);for(const a of[201,206,239,249])s(0,a,1024,1.7);for(let a=-2;a<66;a++){const o=a*16;if(i!=="race"){if(i==="snow"){for(const l of[0,7]){e.lineWidth=l===0?4:1.2,e.strokeStyle="#0d0e12",e.beginPath();for(let c=0;c<20;c++)e.lineTo(o+l+3*(c%2)+.105*Math.abs(10-c)**2,36+8*c);e.stroke()}continue}for(const l of[-1,1]){if(i==="sport"&&l===-1&&a%2===0)continue;const c=l===1?158:68;e.beginPath(),e.moveTo(o+7,c-l*21),e.lineTo(o+1,c),e.lineTo(o-1,c+l*15),e.lineTo(o+5,c+l*35),e.lineWidth=i==="wet"?6:3.8,e.strokeStyle="#101118",e.stroke(),e.lineWidth=1,e.strokeStyle="#020309",e.stroke()}a%2===0&&(e.beginPath(),e.moveTo(o,94),e.lineTo(o+10,108),e.lineTo(o,126),e.strokeStyle="#191b20",e.lineWidth=3,e.stroke())}}e.textAlign="center",e.font="italic 900 24px Arial";for(let a=0;a<2;a++){const o=124+512*a;for(const[l,c]of[[-1,"#101217"],[1,"#77777a"],[0,"#42444b"]])e.fillStyle=c,e.fillText("AXION",o,232+l),e.fillText(i==="race"?"RACE":i==="wet"?"RAIN":i==="snow"?"SNOW":i==="sport"?"SPORT":"RADIAL",o+256,232+l);for(let l=0;l<2;l++)for(let c=0;c<17;c++)e.fillStyle=c%2?"#24262b":"#4a4c52",e.fillRect(o+97+4*c+l*256,218,2,9)}});return t.flipY=!1,t.wrapS=Rn,t.anisotropy=2,t}function yu(i,t){const e=[0,.08,.151,.228,.66,.752,.814,.917,1],n=i.getAttribute("uv");for(let s=0;s<n.count;s++)n.setXY(s,t>0?1-n.getX(s):n.getX(s),e[s%e.length])}const F0=new Map;function wu(i){const t=ze.tires.find(n=>n.pattern===i)?.id??"stock";let e=F0.get(t);return e||(e=Mx(t),F0.set(t,e)),e}function Su(){return new Fe({side:sn,uniforms:{rubber:{value:wu()},studio:{value:!1}},vertexShader:`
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
    }`})}const ac={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function bx(i){const{square:t,hatch:e,low:n}=i;return Nt(16777215,fe(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,l)=>r.addColorStop(l/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),i.vintage){const o=i.id==="shiden"||i.id==="kiri"?2:1;for(let l=0;l<o;l++){s.fillStyle="#141827",s.fillRect(403/o*l+5,9,403/o-4,110);const c=i.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,f)=>h.addColorStop(f/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/o*l+16,21,403/o-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(l+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(i.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=i.id==="guren"?4:i.id==="tsuki"?2:3;for(let l=0;l<o;l++){const c=320/o,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(i.id==="sora"||i.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=n?3:2;for(let o=0;o<a;o++){const l=16+404*(o+.5)/a,c=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,p])=>d.addColorStop(+f,String(p))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function yx(){const i=fe(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Nt(16777215,i)}function Oa(i,t,e,n,s,r=.012){rt(i,e,13,6,n);for(const a of[0,1,2,3])rt(i,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,f]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][a];return xt(n(d,f),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function wx(i,t,e,n){const{snout:s,modern:r,gt:a,id:o,open:l,hatch:c,square:h,vintage:d,low:f,touring:p}=t,{paint:v,metal:g,trim:m,smoke:u}=e,b=o==="guren"||o==="enrai"||o==="hayate",y=o==="ibuki",M=o==="hakurei"||o==="kagero",A=(R,E)=>{const w=R*2-1,_=b?.496+.102*Math.sin(E*2.68):p?.491-.084*E:l?.455-.113*(1-E)**2:M?.552-.069*E:c?.406+.082*E:.518-.046*E,x=b?.015*w*w:l?.058*w*w:.006*w*w,T=b?.176:M?.19:.204,C=b?.511:l?.467:M?.456:d?.388:.43;return s(_*w*(1-(l?.128:.044)*(2*E-1)**6),Z(T,C,E)+x*(1-.63*E),.018)};Oa(i,a||l?m:v,n,A,-1,.031);for(let R=0;R<(d?3:5);R++)rt(i,b?u:m,16,1,(E,w)=>xt(A(E,.146+.138*R+.028*w),0,0,-.011));if(!f&&!b){const R=(E,w)=>{const _=ac[o]?ac[o][0]-.064:y?.307:p?.285:M?.244:c?.189:.246;return s((2*E-1)*(_+.041*w),.535+(p?.148:h?.124:.092)*w,.013)};if(Oa(i,p?g:m,n,R,-1,.062),p&&!d)for(let E=0;E<10;E++)rt(i,g,2,4,(w,_)=>xt(R(.055+E*.097+.009*w,_),0,0,-.009));for(const E of[-1,1])W(i,g,.014*E,.587,-2.152,.018,.068,.021,.005).rotation.z=E*-.46}for(const R of[-1,1]){const E=(w,_)=>{const x=b?Z(.555+.119*_,.922-.022*_,w):l?Z(.563+.089*_,.814+.036*_,w):Z(.578+.039*_,.866-.027*_,w),T=b?.181+.241*_+.061*w:y?.211+.234*_:.23+.158*_+.026*w;return s(R*(x-.018*(2*w-1)*(2*_-1)**4),T,.019)};if(Oa(i,b?m:v,n,E,-1,.052),b||r||l)for(let w=0;w<(l?1:3);w++)rt(i,w===2&&r?g:m,9,3,(_,x)=>xt(E(_,(l?.54:.22+w*.256)+.069*x),0,0,-.015-.022*x));else{const w=y?.076:d?.035:.042,_=E(.522,.481);for(const[x,T]of[m,g,u].entries()){const C=Dt(i,new Gn(w*(1-x*.143),16,9),T,...xt(_,0,0,.008-x*.011));C.scale.z=.52}}(a||r)&&rt(i,m,16,5,(w,_)=>s(R*(.451+.534*w),.12+.046*_+.06*w**4,.045+.009*Math.sin(_*Math.PI)))}if(rt(i,m,34,3,(R,E)=>s((2*R-1)*.99,.122+.036*E,a?.042:.017)),h&&!t.design)for(const R of[-1,1])for(let E=0;E<4;E++)rt(i,m,4,2,(w,_)=>xt(t.top(R*(.23+w*.23),-1.57+E*.08+_*.046),0,.006))}function Sx(i,t,e,n,s,r,a,o){const l=(c,h)=>{for(let d=1;d<h.length;d++){const[f,p]=h[d-1],[v,g]=h[d];rt(i,c,24,1,(m,u)=>{const b=Math.PI*m*2,y=r*Z(f,v,u);return[e+y*Math.cos(b)*a,n+y*Math.sin(b),s+Z(p,g,u)+.011*Math.sin(b)]})}};l(t.trim,[[.91,-.176],[1,-.031]]),l(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),l(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),o&&l(t.smoke,[[1.006,-.029],[1.007,-.012]])}function Tx(i,t,e,n){const{id:s,modern:r,gt:a,tail:o,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:f,paint:p,black:v,light:g}=e,m=s==="guren"||s==="enrai",u=m||s==="hayate"||s==="tsuki",b=s==="guren",y=s==="momo",M=!y&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),A=b?.046:r?.048:a?.061:c?.037:.049,R=c?.158:u?.212:.165,E=y?.08:b?.625:l?.637:u?.653:.591;if(u||y){const w=T=>{const C=Math.abs(T);return m?.26+.125*C**2+.095*C**8:r?.219+.144*C*C:y?.298-.106*C*C:.205+.082*C*C},_=(T,C)=>{const S=T*2-1;return o(S*(.946-.026*C),Z(.114,w(S),C),.018)};rt(i,f,38,9,_),ht(i,v,38,.007,T=>_(T,1)),(m||s==="hayate")&&(ht(i,p,34,.009,T=>xt(_(T,.917),0,0,.006)),W(i,v,0,.18,2.206,.205,.07,.019,.008),y||W(i,g,0,.193,2.223,.145,.035,.013,.004));const x=y?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const T of x)rt(i,f,10,5,(C,S)=>{const P=Math.PI*2*C;return[T*(1.158-.158*S)+.011*Math.sin(P),.086+S*(m?.149:.119),2.164+.126*Math.cos(P)-.026*S]})}(l||c)&&ht(i,d,39,.007,w=>o((w*2-1)*.969,.538,.01));for(const w of[-1,1]){if((!h||r)&&!c){const C=(S,P)=>{const I=m?.638+.215*S:.585+.224*S;return o(w*I,(m?.448:r?.386:.324)+.026*P+(m?.029:.008)*S,.023)};if(m){const S=(P,I)=>o(w*(.596+.263*P+.035*I),.361+(m?.143:.115)*I+.027*P,.018);Oa(i,f,n,S,1,.053);for(let P=0;P<2;P++)rt(i,f,8,2,(I,N)=>xt(S(I,.216+P*.221+N*.075),0,0,.016))}rt(i,v,10,2,C),rt(i,g,9,1,(S,P)=>xt(C(.047+.911*S,.164+.67*P),0,0,.003))}if(!y&&w>0&&!M)continue;const _=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,x=b?.147:A*_+.026,T=w*E;rt(i,v,26,3,(C,S)=>{const P=2*Math.PI*C,I=T+Math.cos(P)*x*S;return o(I/(t.square?.904:.879),R+Math.sin(P)*(A+.026)*S,.025)});for(const C of b?[-.065,.065]:[0])Sx(i,e,T+C,R,o((T+C)/.901,R)[2]+.085,A,_,m||a)}return{x:-E,y:R,twin:M||y}}function Ex(i,t,e){const{id:n,open:s,top:r,tail:a,side:o,snout:l,vintage:c,modern:h,wb:d,front:f,hatch:p}=t,{paint:v,trim:g,metal:m,black:u,smoke:b,light:y}=e,M=-1,A=d+.294;ht(i,g,24,.0029,w=>{const _=w*2*Math.PI,x=T=>c?Math.sign(T)*Math.abs(T)**.48:T;return xt(o(M,A+.099*x(Math.cos(_)),.742+.066*x(Math.sin(_))),-.006)});for(const w of[-1,1]){ht(i,g,12,.003,x=>xt(o(w,Z(-1.836,-1.582,x),.548+x*.053),w*.004));const _=o(w,-.985,.659);h?W(i,m,1.026*w,.91,-.764,.115,.012,.019,.005).rotation.y=w*.245:(W(i,g,..._,.025,.041,.093,.012),W(i,c?Nt(13986069):m,...xt(_,.011*w),.015,.028,.077,.009)),p&&ht(i,g,23,.004,x=>a(w*(.582+.112*x),.569+x*.331,.006))}const E=n==="fuji"||n==="shiden";if(s){rt(i,g,28,13,(w,_)=>xt(r((2*w-1)*(.92-.14*_**5),Z(f+.052,.743,_)),0,.009)),W(i,u,0,.914,.184,1.308,.069,.858,.033),W(i,g,0,.941,f+.131,1.25,.067,.139,.024);for(const w of[-1,1])W(i,g,w*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,W(i,u,w*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,W(i,v,w*.369,1.079,.457,.27,.042,.039,.009),ht(i,n==="reika"?g:m,22,.026,x=>[w*.365+.183*Math.cos(x*Math.PI),.927+.312*Math.sin(x*Math.PI),.512]),rt(i,b,8,14,(x,T)=>xt(r(w*Z(.991,.804,T),Z(-1.035+.725*T,f+.044,x)),w*.013,.014)),Dt(i,new Gn(1,18,8),n==="reika"?v:g,w*.365,.88,.694).scale.set(.238,.149,.323);ht(i,g,24,.024,w=>xt(r((2*w-1)*.802,f+.029),0,.014)),ht(i,y,12,.012,w=>xt(r((2*w-1)*.249,.928),0,.012))}if(c){const w=n==="kiri",_=E?m:g;for(const x of[-1,1]){const T=d-t.archR-.002,C=d+t.archR+.002;for(const[S,P]of[[-1.84,-C],[-T,T],[C,1.84]]){const I=(N,G,F,X)=>rt(i,N,21,4,(j,ot)=>xt(o(x,Z(S,P,j),Z(G,F,ot)),x*X*(1-.97*Math.pow(Math.abs(Z(S,P,j))/1.84,40))));w&&I(g,.145,.438,.013),I(g,w?.428:.405,w?.479:.467,.02),I(_,.445,.454,.023),(n==="shiden"||w||n==="anzu")&&I(w?g:m,.49,.508,.012),w&&S===-T&&I(g,.126,.239,.047)}if(n==="shiden"||n==="kiri")for(let S=0;S<4;S++)rt(i,g,7,3,(P,I)=>{const N=Z(.63,1.027,P)-.243*I;return xt(r(x*(.97-.032*S-.022*I),N-.07*S),x*.025,.012)})}if(!e.panels)for(const x of[a,l]){const T=(C,S,P,I)=>rt(i,C,70,6,(N,G)=>xt(x(N*2-1,Z(S,P,G),I),.003*(N*2-1)));T(g,.411,.479,.012),T(_,.452,.468,.016),w&&T(g,.145,.441,.009)}if(E&&!e.panels){for(let x=0;x<3;x++)rt(i,m,12,1,(T,C)=>l((2*T-1)*.232,.546+x*.036+.01*C,.021));ht(i,m,36,.009,x=>a((x*2-1)*.97,.559,.013))}if(n==="nagi"){const x=Nt(15006207);for(const T of[-1,1]){const C=.556*T;W(i,g,C,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,W(i,v,C,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,W(i,m,C,.839,-1.903,.305,.124,.033,.011),W(i,x,C,.839,-1.926,.273,.097,.019,.008)}for(let T=0;T<8;T++){const C=.528+.135*T;rt(i,g,22,3,(S,P)=>xt(r((2*S-1)*.733,C+P*.098),0,.028+.009*P))}for(const T of[-1,1])ht(i,g,20,.014,C=>xt(r(.733*T,.528+1.044*C),0,.03))}}if(n==="seto")for(const w of[-1,1]){ht(i,m,28,.021,_=>xt(r(w*.656,Z(-.54,1.348,_)),0,.016+.075*Math.sin(_*Math.PI)**.4));for(const _ of[-.491,.453,1.29])W(i,g,...r(w*.656,_),.067,.123,.142,.015)}if(n==="ibuki"){W(i,v,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,W(i,g,0,.88,-1.71,.61,.087,.032,.012);for(const w of[-.228,-.075,.075,.228])W(i,u,w,.881,-1.731,.135,.066,.012,.004)}if(n==="enrai"){rt(i,g,32,12,(w,_)=>xt(r((2*w-1)*(.667+.077*_),Z(-1.84,-1.142,_)),0,.008));for(const w of[-1,1])for(let _=0;_<4;_++){const x=-1.65+.091*_;rt(i,u,8,3,(T,C)=>xt(r(w*(.256+.295*T),x+.051*C-.047*T),0,.017)),rt(i,g,8,1,(T,C)=>xt(r(w*(.256+.295*T),x+.026*C-.047*T),0,.026+.015*C))}}if(h||n==="enrai"){for(const w of[-1,1]){if(n==="enrai"){const _=(x,T)=>{const C=.583+.227*x+.103*(1-T),S=.321+.236*T+.075*x-.051*x*(1-T);return xt(o(w,C,S),w*(.011+.046*T*x))};rt(i,g,16,8,_),ht(i,v,18,.018,x=>_(x,1)),ht(i,v,12,.015,x=>_(1,x));for(let x=0;x<3;x++)rt(i,u,9,3,(T,C)=>xt(_(T,.21+.196*x+.079*C),w*(.005+.013*C)))}else if(n==="guren"||n==="tsuki"){const _=(x,T)=>xt(o(w,-.859+x*(n==="tsuki"?.342:.214)+.026*T,.674+.045*T-.024*x+.01*T*x),w*.016);rt(i,g,12,5,_),ht(i,m,13,.006,x=>_(x,.922)),ht(i,b,13,.006,x=>_(x,.415))}t.gt&&rt(i,g,20,4,(_,x)=>xt(o(w,(_*2-1)*(d-.391),.113+.068*x+.105*x*_**6),.06*w)),n==="guren"&&rt(i,v,16,1,(_,x)=>xt(o(w,(_*2-1)*.89,.119+.012*x),.064*w))}t.gt&&rt(i,g,34,5,(w,_)=>l((2*w-1)*.98,.106+.043*_,.048)),!p&&!s&&rt(i,g,14,6,(w,_)=>{const x=w*Math.PI*2;return[.037*Math.sin(x)*(1-_),t.roof-.043+.107*_,t.rear-.124+.135*Math.cos(x)*(1-_)+.087*_]}),(n==="guren"||n==="tsuki")&&rt(i,y,28,2,(w,_)=>a((2*w-1)*.298,.699+_*.014,.022))}}function Ax(i,t,e){const{front:n,rear:s,rearBase:r,roof:a,top:o,glassInset:l,doors:c,hatch:h,vintage:d,touring:f,modern:p}=t,{paint:v,trim:g,metal:m,black:u,window:b,backlight:y}=e,M=l+.012,A=.992,R=(S,P)=>S?r-.025-.065*P*P:-1.111+.078*P*P,E=(S,P)=>S?s-.069*P*P:n+.076*P*P,w=S=>Z(M-.012,M-.046,S),_=f||d,x=(S,P,I=.009)=>ht(i,S,24,I,P);for(const S of[!1,!0]){const P=S?1:-1,I=w(0),N=R(S,1),G=(F,X)=>{const j=2*F-1;return o(w(X)*j,Z(R(S,j),E(S,j),X))};rt(i,v,52,19,(F,X)=>{const j=2*F-1;return o(j,Z(P*1.84,R(S,Math.min(1,Math.abs(j)/I)),X))}),rt(i,S?y:b,28,12,G),x(g,F=>G(F,0),.016),x(g,F=>G(F,1),.013);for(const F of[-1,1])rt(i,v,5,14,(X,j)=>o(F*Z(w(j),M,X),Z(N,E(S,1),j))),x(g,X=>G((F+1)/2,X),.009),_&&x(m,X=>xt(G((F+1)/2,X),.009*F,.005),.004);if(S)h&&(ht(i,g,12,.012,F=>xt(G(.426+.321*F,.108+.058*F),0,.007,.016)),W(i,g,...xt(G(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const F of[0,.418])ht(i,g,12,.008,X=>xt(G(.037+F+X*.401,.049+.053*X),0,.008)),ht(i,g,6,.01,X=>xt(G(.095+F+X*.226,.017+.066*X),0,.007))}const T=w(1);rt(i,v,38,17,(S,P)=>{const I=M*(2*S-1),N=Math.min(1,Math.abs(I)/T);return o(I,Z(E(!1,N),E(!0,N),P))});for(const S of[-1,1]){const P=R(!1,1),I=R(!0,1),N=j=>Z(-.946,n+.141,j)+.063*j**6,G=j=>Z(Math.min(I-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),j)-.066*j**6,F=(j,ot)=>o(S*Z(A,M,ot),j),X=(j,ot)=>F(Z(N(ot),G(ot),j),ot);rt(i,b,31,12,X),rt(i,v,5,14,(j,ot)=>F(Z(P,N(ot),j),ot)),rt(i,v,12,14,(j,ot)=>F(Z(G(ot),I,j),ot)),rt(i,v,33,2,(j,ot)=>o(S*Z(A,1,ot),Z(P,I,j)));for(const j of[0,1])x(g,ot=>X(j,ot),.014),x(g,ot=>X(ot,j),.013),_&&x(m,ot=>xt(X(ot,j),S*.012,.006),.006);for(const j of c&&h?[.062,.987]:c?[.062]:[.516]){const ot=(dt,wt)=>xt(F(Math.min(G(wt)-.008,j+wt*(c?.044:-.094))+(dt-.5)*(c?.107:.058),wt),S*.008,.004);(c||h||d||s>.56)&&(rt(i,g,2,13,ot),x(u,dt=>xt(ot(.48,dt),.004*S),.004))}x(g,j=>xt(o(S*Z(.778,.885,j),Z(r,1.829,j)),0,.004),.0034),e.panels||x(g,j=>xt(o(S*Z(.612,.772,j),Z(-1.84,-1.041,j)),0,.004),.0038)}const C=a-.414;W(i,u,0,.743,.082,1.449,.108,2.26,.037),W(i,g,0,.814,-.781,1.316,.119,.418,.047),W(i,u,.34,.866,-.649,.435,.092,.152,.044),W(i,g,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),W(i,u,0,a-.164,n-.038,.243,.068,.045,.014),W(i,u,0,a-.111,n-.042,.021,.11,.023);for(const S of[-1,1]){W(i,g,S*.355,C+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const P of[-1,1])W(i,g,S*.355+P*.185,C+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const P of[-1,1])W(i,m,S*.355+P*.067,C+.197,.174,.011,.095,.011);W(i,g,S*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,W(i,u,S*.728,.782,0,.071,.133,1.829),c&&W(i,g,S*.36,a-.327,.897,.227,.178,.122,.041)}(p||f)&&W(i,u,0,.91,-.723,.253,.114,.055,.009)}function Rx(i,t,e){const{paint:n,trim:s,smoke:r,black:a}=e,{id:o,year:l}=t,c=$r[o],h=qc[o],d=l<1990,f=l>=2010,p=o==="wakaba"||h?.kind==="hatch"||h?.kind==="wagon",v=o==="hakurei"||d&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||h?.kind==="open"||h?.kind==="fastback"&&!v,m=o==="raijin",u=h?.kind==="open",b=h?.kind==="sedan"||h?.kind==="wagon"||o==="hayate",y=1.84,M=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",A=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),R=o==="nagi"||o==="homura"||o==="reika",E=A||o==="kiri"||o==="hayate"||o==="shiden",w=f&&!u?.032:A?.02:0,_=A?.02:f?.013:E?.008:0,x=h?.scale??(p?[.874,1,.907]:v?[.918,1,1.039]:g?[.917,1,.98]:m?[.911,1,1.018]:[.905,1,1.01]),T=t.chassis.wheelbase/(2*x[2]),C=x[1]/x[2],S=Te([[-1.84,c?.front??(R?.693:v?.755:f?.729:.708)],[-1.39,f||A?.818:.787],[-.83,.813],[.1,f&&!u?.848:.816],[.72,f?.904:A?.87:.849],[1.34,(f?.929:d?.856:g?.9:.872)+w],[1.84,c?.rear??(p?.907:v?.886:g?.853:.876)+w]]),[P,I,N,G]=h?.cabin??[v?-.54:p?-.58:g?-.286:-.404,p?1.202:v?.7:g?.388:m?.532:.581,p?1.818:v?1.398:g?1.746:m?1.612:1.573,p?1.432:v?1.362:g?1.232:m?1.29:1.313],F=G+(p?.019:R?.014:A?.012:0),X=d?.843:f?.874:.858,j=Te([[-1.84,S(-y)+.028],[-1.35,.812],[-1.13,X],[Z(-1.13,P,.192),Z(X,F,.17)],[Z(-1.13,P,.79),Z(X,F,.78)],[P,F-(d?.029:.066)],[Z(P,I,.49),F],[I,F-(d?.022:.039)],[Z(I,N,.216),Z(F,S(N)+.045,.224)],[Z(I,N,.834),Z(F,S(N)+.045,.856)],[N,S(N)+.048],[1.84,S(y)+.032]]),ot=Te([[-1.84,.872],[-1.34,(d?.929:.945)+_*.82],[-.78,.9],[-.06,.891],[.63,.916+_*.41],[T,(f&&!p?1.008:g?.992:p?.935:.97)+_],[1.84,(v?.927:.894)+_*.95]]),dt=Te([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),wt=t.wheelRadius/x[1],Vt=wt,et=wt+(M||p||d?.051:.039),V=et*C;function J(at,At){const ct=Math.abs(Math.abs(at)-T),It=S(at),ee=It-(f?.132-.042*at:.093),Ft=(f?.023:.012)*Math.exp(-(((At-ee)/.035)**2)),k=(A?.023:f?.018:d?.005:.009)*(1-Ie(.57,1.05,Math.abs(at)))*Math.exp(-(((At-.377-.057*at)/.133)**2)),L=(f?1.4:d?.52:1)*Ie(.26,.65,At)*(1-Ie(.29,.655,ct))*(v?.018:.028);return ot(at)+dt(At)*(d?.58:1)+L+Ft-k-(v?.041:.061)*Ie(It-.079,It,At)}const vt=(at,At,ct)=>[at*J(At,ct),ct,At],Rt=d?.812:p||M?.805:v?.792:A?.745:f?.738:.762,bt=Te([[0,1],[.43,.983],[Rt-.054,.954],[Rt,.895],[Z(Rt,1,.75),.23],[1,0]]),Bt=(at,At)=>{const ct=S(At),It=j(At)-ct,ee=J(At,ct),Ft=Math.abs(at),k=Ie(.045,.204,It),L=Ie(.81,1.44,At)*(A?.058:g?.031:.012),Y=bt(Ft);let it=ct+It*Z(1-Ft*Ft,Y,k);const st=1-Ie(-1.37,-1.085,At);if(it+=st*((f?.048:.024)*Math.exp(-(((Ft-.736)/.148)**2))-(R?.035:.015)*(1-Ft*Ft)),d||(it+=.024*(1-Ie(.43,.615,Ft))*st),!p&&A&&(it+=.034*Ie(.52,.821,Ft)*(1-Ie(.83,1,Ft))*Ie(.404,1.34,At)),u){const Et=1-Ie(P+.055,P+.087,At),pt=ct+.043*(1-Ft*Ft);it=Z(it,Z(pt,it,Et),1-Ie(.785,1.12,At))}const K=p?.212*(1-Ft**6)*Ie(1.06,1.826,At):0;return[at*(ee-L*k*Y),it,At+K]},ue=Te([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),O=Te([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function te(at,At,ct){const It=Math.abs(At),ee=at?y:-y;if(c){const K=J(ee,ct),Et=J(ee,Math.min(ct,.62)),pt=Z(K,Et,.56*(1-Ie(.77,.99,It))*(1-Ie(S(ee)-.09,S(ee),ct)));return[At*pt,ct,ee+(at?1:-1)*N3(c,at,At,ct)]}const Ft=(at?ue:O)(ct)-y,k=d?.049:v?.106:u?.47:g?.37:.249,Y=1-k*(At*At)-(1-k)*Math.pow(It,d?32:v?19:12),it=f||A?(at?.027:.035)*Ie(.48,.812,It)*(1-Ie(.89,.997,It))*Math.sin(Math.PI*Ie(.24,.59,ct)):0,st=at?.063*(1-Ie(.218,.317,It))*Ie(.243,.325,ct)*(1-Ie(.502,.563,ct)):0;return[At*J(ee,ct),ct,ee+(at?1:-1)*(Ft*Y-st-it)]}const Yt=(at,At,ct=0)=>xt(te(!0,at,At),0,0,ct),jt=(at,At,ct=0)=>xt(te(!1,at,At),0,0,-ct);for(const at of[-1,1]){const At=st=>Math.abs(Math.abs(st)-T),ct=st=>{const K=At(st);return K<V?Vt+Math.sqrt(V*V-K*K)/C:.145},It=[-y,-T-V-.008,-T+V+.008,T-V-.008,T+V+.008,y];for(let st=0;st<5;st++){const K=st%2,Et=K?34:st===2?18:6,pt=_t=>Z(It[st],It[st+1],K?(1-Math.cos(_t*Math.PI))*.5:_t),Ut=st===2&&e.panels&&o!=="raijin"?e.panels:void 0,Gt=rt(i,Ut??n,Et,16,(_t,Ht)=>{const H=pt(_t),ft=S(H),Mt=ct(H),Pt=Z(Mt,ft,1-(1-Ht)**1.32);return vt(at,H,Pt)});if(Ut&&_0(Gt,"side",(_t,Ht)=>(1-Ht)**1.32),!K)continue;const ut=st===1?-T:T,St=(_t,Ht)=>{const H=ut-Ht*Math.cos(_t*Math.PI),ft=Vt+Ht/C*Math.sin(_t*Math.PI);return vt(at,H,ft)};rt(i,n,34,4,(_t,Ht)=>xt(St(_t,V+.047*Ht),at*(.014*(1-Ht*Ht)+.001))),rt(i,s,34,1,(_t,Ht)=>xt(St(_t,V),at*(.014-.17*Ht)));for(const _t of[-1,1])rt(i,s,1,2,(Ht,H)=>xt(vt(at,ut+_t*(V+.003),Z(.143,Vt,H)),-at*Ht*.184));const $t=new cn(et+.024,36),Ot=Dt(i,$t,a,at*.691,Vt,ut);Ot.rotation.y=at*Math.PI/2,Ot.scale.x=C}const ee=Te([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);rt(i,n,18,6,(st,K)=>{const Et=(2*st-1)*(T-V-.008);return xt(vt(at,Et,.126+K*(.138+.04*st**5)),at*ee(K))}),rt(i,s,15,2,(st,K)=>{const Et=(2*st-1)*(T-V-.012);return xt(vt(at,Et,(d||M?.13:.107)+.037*K),at*(.041-.008*K))});for(const st of b?[-.91,.066,.914]:[-.897,.645])ht(i,s,17,.0036,Et=>{const pt=st+(st>0?-.035:.068)*(1-Et)**4+(st>0?.059:.044)*Math.sin(Et*Math.PI);return xt(vt(at,pt,Z(.222,S(pt)-.014,Et)),at*.0036)});for(const st of b?[-.082,.754]:[.498]){const K=vt(at,st,S(st)-.129);W(i,s,K[0],K[1],K[2],.021,.041,.153,.009),W(i,n,K[0]+at*.011,K[1]+.009,K[2],.012,.019,.129,.005)}ht(i,s,28,.0034,st=>{const K=Z(-.927,.712,st);return xt(vt(at,K,S(K)-.044),at*.001)});const Ft=o==="fuji",k=Ft?-1.54:f?-.713:p?-.786:-.804;if(Ft&&W(i,s,at*.853,.816,k,.039,.14,.046,.012),d){Ft||W(i,s,at*.819,.846,k,.063,.114,.087,.019),W(i,s,at*.88,.875,k,.21,.038,.048,.012).rotation.z=at*.33,W(i,o==="fuji"?e.metal:s,at*.981,.948,k,.196,.115,.099,.029),W(i,r,at*.981,.948,k+.048,.172,.096,.018,.008);continue}const L=W(i,s,.884*at,.866,k,.226,.047,.077,.021);W(i,s,at*.818,.85,k,.072,.095,.124,.031),L.rotation.z=at*.264;const Y=Dt(i,new Gn(1,18,10),n,at*.984,.908,k+.023);Y.scale.set(.119,.069,.097),Y.rotation.y=-at*.31;const it=Dt(i,new Gn(1,16,8),r,at*.991,.909,k+.072);it.scale.set(.105,.054,.039),it.rotation.y=-at*.31}for(const at of[!1,!0]){const At=at?y:-y,ct=S(At),It=at?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,ct]:[.113,.18,.27,.45,.568,.656,ct];if(c&&e.panels){const ee=rt(i,e.panels,68,at?36:27,(Ft,k)=>te(at,Ft*2-1,Z(It[0],ct,k)));_0(ee,at?"rear":"front",(Ft,k)=>1-k)}else{const ee=It.slice(0,-1).filter(Ft=>Ft<ct).concat(ct);for(let Ft=0;Ft<ee.length-1;Ft++)rt(i,Ft===0?s:n,34,3,(k,L)=>te(at,2*k-1,Z(ee[Ft],ee[Ft+1],L)))}rt(i,n,34,6,(ee,Ft)=>{const k=ee*2-1;return xt(ou(te(at,k,ct),Bt(k,At),Ft),0,.029*Math.sin(Math.PI*Ft)*(1-k*k))})}if(W(i,a,0,.127,0,1.52,.045,4.12),!u)Ax(i,{top:Bt,front:P,rear:I,rearBase:N,roof:F,glassInset:Rt,doors:b,hatch:p,vintage:d,touring:M,modern:f},e);else{rt(i,n,56,78,(At,ct)=>Bt(2*At-1,Z(-y,y,ct)));const at=(At,ct,It,ee)=>{const Ft=At*2-1,k=1-Ft*Ft,L=Z(-1.013-.13*k-It,P+.048-.077*k+It,ct);return xt(Bt(Ft*(Z(.791,Rt-.028,ct)+It),L),0,ee)};rt(i,s,26,18,(At,ct)=>at(At,ct,.022,.006)),rt(i,r,26,18,(At,ct)=>at(At,ct,0,.011))}return c||ht(i,s,26,.0045,at=>Yt(Z(-.994,.994,at),.558,.004)),{id:o,design:h,vintage:d,modern:f,open:u,front:P,roof:F,rear:I,rearBase:N,tail:Yt,snout:jt,side:vt,top:Bt,wb:T,wheelR:wt,wheelY:Vt,archR:V,gt:A,flared:E,touring:M,shoulderWidth:_,scale:x,zFactor:C,doors:b,hatch:p,square:v,gold:m,low:g}}function Tu(i,t,e){const{metal:n,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:l,square:c,low:h}=t,d=Su(),f=Nt(l?14914836:10949403),p=[],v=n.clone();v.uniforms.garage.value=n.uniforms.garage.value,v.uniforms.city.value=n.uniforms.city.value,v.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const g=Nt(16777215,fe(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let u=0;u<35;u++)m.beginPath(),m.arc(0,0,55+u*2,0,2*Math.PI),m.strokeStyle=u%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let u=0;u<22;u++){m.rotate(Math.PI/11);for(const b of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(b,b-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const u=new xe,b=(T,C,S=36)=>{const P=C.map(([G,F])=>new Ct(F,G*m)),I=new lo(P,S);T===d&&yu(I,m);const N=Dt(u,I,T);N.rotation.z=-Math.PI*.5},y=t.design?.rims[2]??(l?.188:h?.215:.213);b(d,[[-.127,y],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.125,y+.026],[.118,y]],48),b(s,[[.12,y+.009],[.124,y+.014],[.124,y+.022],[.121,y+.026]]),b(s,[[.042,y-.025],[.101,y-.024],[.11,y-.022]]),b(n,[[.105,y-.021],[.104,y-.021],[.127,y-.012],[.128,y-.004],[.121,y+.004],[.094,y+.007]]),b(s,[[.035,0],[.036,y-.017]]),b(n,[[.125,y-.007],[.131,y-.004],[.127,y+.002]]);const M=Dt(u,new cn(y*.805,32),g,.048*m,0,0);M.rotation.y=m*Math.PI/2;const A=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),R=Math.abs(A),E=t.vintage||t.id==="kagero"||t.id==="hakurei",w=["hakurei","kagero","wakaba","raijin","anzu","ibuki"].includes(t.id),_=["guren","reika","hayate","yoimi"].includes(t.id);for(let T=0;T<R;T++)for(const C of A<0?[-1,1]:[0]){const S=T*Math.PI*2/R,P=(I,N)=>{const G=Z(.038,y-.008,I),F=(Z(w?.034:.029,E?.021:_?.032:.022,I)+.012*I**7-.004*Math.sin(I*Math.PI))*(C?_?.58:.51:R>=8?.63:h?.97:1),X=S+C*(_?.218:.149)*I**1.31+(w?.01:c?.024:h?.05:E?.03:.172)*I+(N*2-1)*F/G;return[m*((E?.078:.09)+(.121-(E?.078:.09))*I+.006*Math.sin(N*Math.PI)-.008*Math.abs(2*N-1)**5+(w?.003:.01)*Math.sin(I*Math.PI)-.009*I**8),Math.cos(X)*G,Math.sin(X)*G]};rt(u,v,6,6,P),(_||w)&&rt(u,n,6,2,(I,N)=>xt(P(I,.08+(_?.285:.089)*N),m*.0016));for(const I of[0,1])rt(u,s,5,1,(N,G)=>xt(P(N,I),-m*.023*G))}if(b(v,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),b(r,[[.109,0],[.11,.027]],18),b(n,[[.109,.028],[.113,.026],[.112,.023]],18),E&&t.vintage)for(let T=0;T<16;T++){const C=T*Math.PI/8;Dt(u,new Ue(.004,.005,.013,5),v,.123*m,(y-.013)*Math.cos(C),(y-.013)*Math.sin(C)).rotation.z=Math.PI/2}const x=t.vintage||t.hatch?4:5;for(let T=0;T<x;T++){const C=T*2*Math.PI/x;Dt(u,new Ue(.0115,.0115,.009,9),r,.106*m,Math.cos(C)*.041,Math.sin(C)*.041).rotation.z=Math.PI/2,Dt(u,new Ue(.008,.008,.012,6),n,.113*m,Math.cos(C)*.041,Math.sin(C)*.041).rotation.z=Math.PI/2}Hn(u);for(const T of[-o,o]){const C=((T<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(T<0?.73:1.06))*m,S=u.clone();S.position.set(C,a,T);const P=new xe;P.position.copy(S.position),P.scale.z=t.zFactor,S.position.set(0,0,0),P.add(S),i.add(P),p.push(S),W(P,f,.056*m,.032,y*.593,.031,.129,.074,.018).rotation.x=-.278}}return p}function Cx(i,t,e){const{paint:n,trim:s,light:r}=e,{hatch:a,square:o,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",f=t.id==="ibuki",p=f?n:s,v=f?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=f?.763:d?.888:.766;rt(i,p,26,12,(u,b)=>{const y=u*2-1,M=b*2*Math.PI;return[y*g,v+.025*Math.sin(M)+.023*Math.cos(M)+.034*y*y,2.024+(d?.156:.105)*Math.cos(M)-.081*y*y]});for(const u of[-1,1]){const b=f?.735:d?.496:.659;rt(i,p,14,9,(y,M)=>{const A=y*2*Math.PI;return[u*(b+(.032+.015*(1-M))*Math.sin(A)+.011*M),Z(.834,v+.023,M),1.874+M*.125+(.105-.041*Math.sin(M*Math.PI))*Math.cos(A)]}),W(i,s,u*b,.901,1.885,.13,.036,.273,.017),d&&(rt(i,p,10,10,(y,M)=>{const A=2*Math.PI*y;return[u*(g+.018*Math.sin(A)),v-.066+M*.183,1.953+M*.041+Math.cos(A)*(.166+.036*Math.sin(M*Math.PI))]}),f||(W(i,n,u*(g+.017),v+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&W(i,r,0,v+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,f=t.rear-1.202;for(const p of[-1,1])W(i,s,p*.55,1.38+d,1.32+f,.103,.082,.235,.034);rt(i,n,20,12,(p,v)=>{const g=v*Math.PI*2,m=p*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+f+.145*Math.cos(g)-.054*m*m]}),W(i,r,0,1.401+d,1.524+f,.361,.021,.014)}else if(c||l||h==="lip")rt(i,n,30,12,(d,f)=>{const p=d*2-1,v=f*Math.PI*2;return[p*.84,.924+.045*Math.sin(v)+.043*Math.cos(v)-.041*p**4,2.001+.116*Math.cos(v)-.202*p**4]});else{const d=o?1.047:1.063;for(const p of[-1,1])rt(i,n,18,9,(v,g)=>{const m=v*Math.PI*2,u=1.831+g*.092,b=.146-.078*Math.sin(Math.PI*g);return[p*(.701+.054*g+.043*Math.sin(m)),Z(.84,d,g),u+b*Math.cos(m)]});const f=(p,v)=>{const g=p*2-1,m=v*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};rt(i,o?s:n,26,14,f);for(const p of[0,1])rt(i,n,14,1,(v,g)=>ou(f(p,v),f(p,0),g));W(i,r,0,d+.043,2.14,.351,.017,.014)}}}function Px(i,t,e,n){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:l,smoke:c,black:h}=n,d=s==="altair",f=s==="zenith",p=s==="astra",v=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,u=f?2.414:v?2.046:2.256,b=d?-2.384:v?-2.129:-2.279,y=Nt(p?1632511:g?16756279:16724036),M=Nt(14811135),A=d?.49:g?-.091:f?-.343:p?-.247:0,R=p?1.049:d?1.268:f?1.078:1.146,E=p?.45:d?.753:f?.507:.683,w=Te([[b,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[u,g?.849:.671]]),_=Te([[b,.598],[-1.753,.847],[-m,.916],[-.12,p?.518:.768],[.674,.665],[m,.939],[u,.816]]),x=(F,X)=>[_(X)*F,w(X)-.078*F*F-.124*F**8,X];rt(t,a,38,59,(F,X)=>x(2*F-1,Z(b,u,X))),W(t,h,0,.174,0,1.358,.192,u-b-.144,.075);const T=(F,X,j=0)=>{const ot=X-A,dt=Math.max(0,1-(ot/(ot<0?1.27:1.489))**2),wt=F*1.545;return[(E*Math.sqrt(dt)+j)*Math.sin(wt),w(X)-.121+((R-.596)*dt+j)*Math.max(0,Math.cos(wt))**(d?.47:.814),X]};rt(t,c,42,48,(F,X)=>T(2*F-1,Z(-1.24,1.478,X)+A)),p||rt(t,a,24,23,(F,X)=>T((2*F-1)*(f?.391:.584),A+Z(-.236+.164*(2*F-1)**2,.462,X),.009));const C=w(u),S=Te([[b,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,p?.311:d?.694:.518],[.635,.688],[m,.881],[u,C+.034]]),P=Te([[b,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,p?.836:.906],[m,1.044],[u,.94]]);for(const F of[-1,1]){const X=(et,V)=>{const J=et*Math.PI*.5,vt=p||f?.228:.35;return[F*(P(V)-vt*(1-Math.sin(J))),S(V)-.077*(1-Math.cos(J))-.082*(1-Math.cos(J))**4,V]};rt(t,a,24,78,(et,V)=>X(2*et-1,Z(b,u,V))),rt(t,o,34,3,(et,V)=>{const J=Z(b,u,et);return xt(X(-1,J),-F*.069*V,-.335*V)});const j=r+.043,ot=(et,V)=>[F*(P(et)-.026*(1-V)),V,et];for(const[et,V,J]of[[b,-m-j,0],[-m-j,-m+j,-m],[-m+j,m-j,0],[m-j,m+j,m],[m+j,u,0]]){const vt=(Rt,bt)=>{const Bt=Z(et,V,Rt),ue=J?r+Math.sqrt(Math.max(0,j*j-(Bt-J)**2)):.096,O=X(1,Bt);return[O[0]-F*(J?0:.12)*(1-bt)*(.42+Math.sin(bt*2.9)),Z(ue,O[1],bt),Bt]};rt(t,J||d?a:o,46,9,vt),J?(ht(t,o,44,.011,Rt=>vt(Rt,0)),rt(t,h,44,2,(Rt,bt)=>xt(vt(Rt,0),-F*.219*bt))):(rt(t,a,25,4,(Rt,bt)=>xt(vt(Rt,bt*.146),F*.037*(1-bt),.01)),ht(t,p?y:l,22,.008,Rt=>xt(vt(Rt,.059),F*.044)))}rt(t,a,32,12,(et,V)=>{const J=Z(-.928,.953-.417*(1-V),et);return[F*(P(J)-(.035+.207*(1-et)*Math.sin(Math.PI*V))*(1-V*.28)),Z(.168,S(J)-.073,V),J]});for(let et=0;et<(p?2:4);et++)ht(t,o,12,.014,V=>ot(.51+et*.063+.138*V,.222+.287*V));ht(t,a,36,p?.016:.025,et=>T(F*(.621+.251*et),A-.104-.892*et,.009)),ht(t,a,33,.036,et=>T(F*(.476+.412*et),A+.433+.571*et,.021)),p||(ht(t,o,13,.017,et=>[F*(.579+.297*et),.682+.187*et,A-.566-.083*et]),W(t,a,F*.921,.86,A-.658,.174,.064,.131,.026));const dt=(et,V)=>[F*(.143+.781*et),.123+V*(.253+.065*et),b+.163*et**3+.07*V];rt(t,o,18,6,dt),ht(t,a,25,.038,et=>dt(et,1)),ht(t,o,25,.038,et=>dt(et,0));for(let et=0;et<(g?3:2);et++){const V=J=>xt(X(Z(-.642,.676,J),b+.072+.072*et+.158*J),0,.012);ht(t,h,14,.032,V),ht(t,M,14,.013,J=>xt(V(J),0,.021,-.015))}ke(t,8972287,F*.702,.542,b-.017,.901,.226,.591);for(let et=0;et<5;et++)ht(t,o,11,.013,V=>xt(X(Z(-.534,.24,V),-m-.141+et*.07),0,.006));const wt=(et,V)=>[F*et*.947,.122+V*(C-.117-.056*et**7),u-.016*et+.013*Math.sin(V*Math.PI)];rt(t,o,24,8,wt),rt(t,h,21,6,(et,V)=>xt(wt(et*.91,.083+V*.578),0,0,.008)),ht(t,a,24,.036,et=>wt(et,1));for(let et=0;et<6;et++){const V=F*(.089+et*.151);W(t,o,V,.233,u+.011,.018,.272,.242).rotation.x=.212}const Vt=(et,V)=>{const J=Z(p?.022:d?.273:f?.169:.358,.943,et),vt=g?.071*Math.sin(et*Math.PI*2):d?.06*et:f?.133*Math.abs(et-.58):p?.1*et**6:-.041*et;return[F*J,C-.127+vt-V*.047,u+.056-.022*et]};for(let et=0;et<(v?3:d?2:1);et++)ht(t,h,21,.033,V=>Vt(V,et)),ht(t,n.light,21,.019,V=>xt(Vt(V,et),0,0,.022)),ht(t,Nt(16757908),20,.006,V=>xt(Vt(V,et),0,0,.039));if((p||f)&&ht(t,n.light,13,.016,et=>[F*(.949-.114*et),C-.027-.378*et,u+.048]),ke(t,16716043,F*.65,C-.112,u+.157,.912,.382,.617),f||v||p){const et=f?1.114:p?.867:.963;W(t,o,F*.59,(C+et)/2,u-.183,.035,et-C+.024,.126).rotation.x=.278,W(t,a,F*.485,et,u-.149,.974,.036,.226,.015).rotation.x=-.093,W(t,o,F*.97,et+.027,u-.138,.024,.148,.297,.009)}else ht(t,a,25,.048,et=>[F*et*.937,C+.036*et*et,u-.027]);for(const et of d||f?[-.062,.062]:[0]){const V=[F*(p?.101:g?.709:.528)+et,p?.463:.324,u+.068];Dt(t,new Ue(.061,.061,.157,20),l,...V).rotation.x=Math.PI/2,Dt(t,new cn(.051,20),h,V[0],V[1],V[2]+.08)}}for(let F=0;F<10;F++)W(t,o,0,.281+F*.022,u+.019,.696,.014,.035);const I=Nt(16777215,fe(512,80,F=>{F.fillStyle="#0a0e16",F.fillRect(0,0,512,80),F.fillStyle="#e7f7ff",F.font="italic bold 64px Arial",F.textAlign="center",F.fillText(e.name,256,65,484)}));return Pe(t,I,0,p?.302:.395,u+.045,.436,.076),{wheels:Tu(i,{id:s,design:{rims:[g?-5:d?12:p?6:f?-8:5,p?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},n),pipes:{x:p?.101:g?.709:.528,y:p?.463:.324,twin:!0,z:u+.253},indicators:[]}}function Lx(i,t,e,n,s){const{paint:r,black:a,metal:o,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",f=e==="blower",p=f||e==="ssk",v=Nt(p?7618600:3743259),g=Nt(16772031),m=o,u=p?-2.036:c?-1.754:-1.889,b=p?1.935:c?2.02:2.23,y=h?1.301:c?.877:f?1.212:d?1.047:1.083,M=p?.647:c?.464:.517,A=Te([[u,.333],[-.483,.404],[-.014,M],[.933,M],[b-.23,p?.529:.242],[b,p?.503:.045]]),R=Te([[u,y],[-.42,y+.019],[.012,p?1.056:.982],[.798,p?.885:.837],[1.139,.962],[b,p?.869:.642]]),E=(_,x)=>[A(_)*Math.sin(x),.285+(R(_)-.285)*Math.max(0,Math.cos(x))**(h?.32:c?.62:.482),_];for(const[_,x,T]of[[u,.006,0],[.006,.953,1],[.953,b,0]])for(const C of[-1,1])rt(i,r,16,32,(S,P)=>E(Z(_,x,P),C*Z(T?1.059:0,Math.PI/2,S))),T&&ht(i,v,16,.022,S=>E(Z(_,x,S),C*1.059));W(i,l,0,.266,.022,M*1.83,.118,3.37,.032);for(const[_,x]of[[u,y],[.007,.963],[.948,.886],[b,R(b)]])rt(i,_===u||_===b?r:l,28,3,(T,C)=>{const S=E(_,Math.PI*(T-.5));return[S[0],Z(.285,Math.min(x,S[1]),C),_]});const w=_=>[.31*Math.sin(_),.317+(y-.349)*Math.max(Math.cos(_),0)**(c?.468:.23),u-.061];rt(i,a,40,4,(_,x)=>{const T=w(Math.PI*(_-.5));return[T[0],Z(.313,T[1],x),T[2]]}),ht(i,m,44,.032,_=>w(Math.PI*(_-.5)));for(let _=-17;_<=17;_++){const x=w(Math.asin(_*.055))[1]-.316;W(i,m,_*.01705,.317+x/2,u-.068,.004,x,.01)}W(i,m,0,.312,u-.065,.664,.04,.055,.012),W(i,m,0,y+.029,u+.021,.101,.064,.081,.014),W(i,v,0,.519,.536,M*1.56,.174,.657,.044),W(i,v,0,.732,.798,M*1.69,.458,.154,.059).rotation.x=.164;for(let _=-4;_<=4;_++)W(i,v,M*.169*_,.752,.746,M*.159,.413,.081,.034).rotation.x=.164;for(const _ of[-1,1]){for(const S of[-s,s]){Dt(i,new Ue(.045,.045,1.536,12),l,0,n,S).rotation.z=Math.PI/2;for(let P=0;P<3;P++)ht(i,o,14,.013,I=>[_*.599,.31+.11*Math.sin(Math.PI*I)+P*.022,S+(.5-I)*.892]);if(p){for(const P of[-1,1])ht(i,o,5,.013,I=>[_*(.437+.333*I),.338+.471*I,S+P*.251*I]);rt(i,f?r:l,12,32,(P,I)=>{const N=Z(-.54,3.49,I),G=n+.086+.021*Math.sin(Math.PI*P);return[_*(.593+.278*P),n+G*Math.sin(N),S+G*Math.cos(N)]})}}const x=p?1.299:1.134;!h&&!d&&(W(i,t.window,_*M*.438,1.031+(x-1.031)/2,.017,M*.879,x-1.031,.022).rotation.x=.193,W(i,o,_*M*.438,x,.044,M*.9,.018,.022),W(i,o,_*M*.882,1.031+(x-1.031)/2,.017,.021,x-1.012,.022).rotation.x=.193);for(let S=0;S<21;S++){const P=u+.22+.047*S;ht(i,l,5,.009,I=>{const[N,G,F]=E(P-.053*I,_*(.82+.527*I));return[N+_*.006,G+.005,F]})}for(const S of[u+.124,-.497])ht(i,v,17,.016,P=>E(S,_*P*Math.PI/2));p&&(Dt(i,new Ue(.151,.141,.212,24),o,_*.521,.824,u-.023).rotation.x=Math.PI/2,Dt(i,new cn(.125,24),g,_*.521,.824,u-.131),ke(i,16768664,_*.521,.824,u-.15,.581,.438,.42),W(i,o,_*.528,.584,u+.016,.024,.473,.025),W(i,r,_*.614,.285,.073,.433,.044,1.92,.022));const T=p?.423:.184,C=b-(p?.009:.116);W(i,o,T*_,.456,C,.104,.118,.171,.034),Dt(i,new Ue(.048,.048,.048,18),t.light,T*_,.456,C+.092).rotation.x=Math.PI/2,ke(i,16388900,T*_,.455,C+.156,.497,.352,.756)}for(let _=0;_<(c?2:4);_++){const x=-1.026+_*.183;ht(i,m,15,h?.058:.039,T=>[-.321-.323*Math.sin(T*Math.PI/2),Z(y*.77,.331,T*T),x+.292*T*T])}Dt(i,new Ue(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Dt(i,new cn(.058,20),a,-.656,.329,1.798);for(let _=0;_<19;_++)Dt(i,new Kn(.072,.006,4,16),l,-.656,.329,.046+.043*_);if(p){for(const _ of[.291,.345])Dt(i,new Kn(_,.073,8,36),l,0,.766,2.033);Dt(i,new Kn(.241,.026,8,36),o,0,.766,2.061);for(let _=0;_<24;_++)W(i,o,0,.766,2.062,.481,.006,.008).rotation.z=_*Math.PI/24;W(i,v,0,.766,2.11,.082,.841,.02),W(i,o,0,.766,2.121,.128,.084,.03)}else{const _=h?"76":c?"35":"09",x=Nt(16777215,fe(128,128,T=>{T.fillStyle="#efe9d9",T.fillRect(0,0,128,128),T.fillStyle="#171918",T.font="bold 77px Arial",T.textAlign="center",T.fillText(_,64,91)}));for(const T of[-1,1])Dt(i,new cn(.169,32),x,T*(M+.008),.513,.471).rotation.set(0,T*Math.PI*.5,0);ht(i,o,33,.009,T=>E(Z(.958,b,T),0))}if(f){W(i,o,0,.371,-2.19,.572,.238,.337,.044);for(let _=0;_<18;_++)W(i,l,_*.03-.253,.384,-2.361,.009,.186,.012);for(const _ of[-1,1])ht(i,o,12,.048,x=>[_*(.196+.267*x),.37+.292*x,-2.251+.417*x*x])}}function Ix(i,t){const{paint:e,metal:n,window:s,trim:r,black:a}=t,o=Nt(12596006),l=Te([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;rt(i,e,42,64,(h,d)=>{const f=Z(-2.39,2.257,d),p=l(f),v=2*Math.PI*h;return[p*Math.cos(v),c(f)+p*Math.sin(v)*.922,f]}),Dt(i,new Gn(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),ht(i,n,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),W(i,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const f=d+.129;Dt(i,new Gn(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),W(i,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const p=f+.776;Dt(i,new Ue(.112,.121,.166,32),n,h*.727,.46,p).rotation.x=Math.PI/2,Dt(i,new cn(.095,32),d>0?t.light:r,h*.727,.46,p+.084),d>0&&ke(i,16722450,h*.727,.46,p+.142,.739,.56,.84),ht(i,o,26,.014,v=>[h*.727,.458+.33*Math.sin(v*Math.PI),f+.853*Math.cos(v*Math.PI)])}rt(i,e,16,5,(d,f)=>[h*Z(.286,1.097,d),.611+.127*d+.058*Math.sin(f*Math.PI),Z(-.074+.619*d,1.319+.015*d,f)]),ht(i,n,23,.016,d=>[h*Z(.286,1.097,d),.611+.127*d,-.074+.619*d]),rt(i,e,4,13,(d,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*d),.874+f*.862,Z(.875+f*.957,2.122+.087*f,d)]),rt(i,o,8,2,(d,f)=>[h*.022,1.529+.047*f,Z(1.596+.053*f,2.188+.006*f,d)]);for(let d=0;d<12;d++)W(i,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Dt(i,new Kn(d,.026,10,40),n,0,c(h),h),Dt(i,new cn(d,40),a,0,c(h),h);for(let p=0;p<27;p++){const v=p*Math.PI*2/27;W(i,r,.135*Math.cos(v),c(h)+.135*Math.sin(v),h+.009*f,.171,.011,.017).rotation.z=v+.272}Dt(i,new Gn(.077,16,10),n,0,c(h),h),f===1&&(Dt(i,new Kn(.213,.014,6,40),o,0,c(h),h+.021),ke(i,16733978,0,c(h),h+.165,.598,.565,.456))}}function Dx(i,t){const{metal:e,paint:n,trim:s,smoke:r,black:a}=t,o=Nt(16772537),l=Nt(16721944);function c(M,A,R,E,w,_,x){const T=Dt(i,new Gn(1,24,16),M,A,R,E);return T.scale.set(w,_,x),T}const h=Te([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Te([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(M,A)=>[h(A)*Math.sin(M),.22+(d(A)-.22)*Math.pow(Math.max(0,Math.cos(M)),.638),A];rt(i,n,39,81,(M,A)=>f((M-.5)*Math.PI,Z(-2.19,2.353,A))),rt(i,n,32,4,(M,A)=>{const R=f((M-.5)*Math.PI,-2.19);return[R[0]*A,Z(.49,R[1],A),-2.19]}),W(i,a,0,.208,.03,.898,.095,3.88,.039);const p=Te([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),v=Te([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(M,A,R=0)=>{const E=M*1.52,w=d(A)-.169;return[(v(A)+R)*Math.sin(E),w+(p(A)-w+R)*Math.max(0,Math.cos(E))**.661,A]};rt(i,n,46,52,(M,A)=>g(2*M-1,Z(-.27,2.191,A)));const m=M=>{rt(i,r,23,14,M);for(const A of[0,1])ht(i,e,18,.009,R=>M(A,R)),ht(i,e,18,.009,R=>M(R,A))};for(const M of[-1,1]){m((x,T)=>g(M*(.011+.649*x-.027*x*(2*T-1)**6),Z(-.228+.172*x**2,.058+.15*x**2,T),.011)),m((x,T)=>g(M*(.699+.222*T+.044*(2*x-1)**6*(1-2*T)),Z(.216-.221*T+.039*(1-2*T)**6,.816+.246*T-.066*(1-2*T)**4,x),.011));const A=(x,T)=>g(M*(.258+.175*Math.cos(x)*T),1.393+.215*Math.sin(x)*T-.069*Math.cos(x)*T,.014);rt(i,r,35,6,(x,T)=>A(x*Math.PI*2,T)),ht(i,e,34,.011,x=>A(2*Math.PI*x,1));const R=Te([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),E=Te([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),w=(x,T)=>[M*(.71+E(T)*Math.sin(x)),.164+(R(T)-.164)*Math.max(0,Math.cos(x))**.696,T];for(const[x,T,C]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])rt(i,n,26,C?44:Math.ceil(19*(T-x)),(S,P)=>{const I=Z(x,T,P),N=C?.365+Math.sqrt(Math.max(0,.405**2-(I-C)**2)):.164,G=Math.acos(Math.min(1,((N-.164)/(R(I)-.164))**(1/.696)));return w(Z(-Math.PI/2,G,S),I)});for(const x of[-2.29,2.224])rt(i,n,24,3,(T,C)=>{const S=w(Math.PI*(T-.5),x);return[S[0],Z(.17,S[1],C),x]});const _=x=>{const T=-1.505+.405*Math.cos(x*Math.PI),C=.365+.405*Math.sin(x*Math.PI),S=Math.acos(Math.min(1,((C-.164)/(R(T)-.164))**(1/.696)));return w(S,T)};ht(i,e,36,.009,_),rt(i,a,36,2,(x,T)=>xt(_(x),-M*.255*T,-.012*T));for(const[x,T]of[[-2.28,-.27],[.628,2.19]])ht(i,n,42,.012,C=>w(0,Z(x,T,C))),ht(i,e,42,.004,C=>xt(w(0,Z(x,T,C)),0,.011));Dt(i,new cn(.405,42),a,M*.594,.365,-1.505).rotation.y=M*Math.PI/2;for(const x of[-1.91,-1.1])rt(i,a,3,2,(T,C)=>[M*Z(.526,.923,T),.149+.229*C,x]);ht(i,s,56,.004,x=>{const T=2*Math.PI*x,C=1.454+.416*Math.cos(T),S=.437+.262*Math.sin(T),P=Math.acos(Math.min(1,((S-.164)/(R(C)-.164))**(1/.696)));return xt(w(P,C),M*.004)});for(let x=0;x<25;x++){const T=-1.476+.041*x;ht(i,s,6,.008,C=>xt(f(M*(.648+.603*C),T-.083*C),M*.004,.004))}ht(i,e,28,.01,x=>xt(f(M*.572,Z(-2.18,-.255,x)),M*.005,.004));for(const x of[.056,.94])ht(i,s,14,.005,T=>xt(f(M*Z(.68,1.531,T),x+.081*T),M*.004));W(i,e,.67*M,.759,.859,.034,.026,.132,.012),W(i,e,.718*M,.211,.051,.294,.025,.875,.01),c(e,M*.448,.715,-1.978,.16,.16,.264),c(a,M*.448,.715,-2.121,.15,.15,.081),c(o,M*.448,.715,-2.17,.127,.127,.052),Dt(i,new Kn(.137,.014,8,30),e,M*.448,.715,-2.17);for(let x=-6;x<=6;x++){const T=x*.017,C=Math.sqrt(.122**2-T*T);ht(i,e,8,.0016,S=>[M*.448+T,.715+C*(2*S-1),-2.17-.052*Math.sqrt(1-(T*T+(C*(2*S-1))**2)/.127**2)])}ke(i,16769706,M*.448,.715,-2.266,.617,.557,.514),c(e,.713*M,.455,2.178,.073,.076,.068),c(l,.713*M,.455,2.223,.056,.058,.048),c(Nt(16750192),.713*M,.455,2.261,.032,.033,.015),ke(i,16718089,.713*M,.455,2.324,.649,.517,.711),W(i,e,M*.701,.258,2.27,.416,.045,.056,.019),W(i,e,M*.69,.268,-2.32,.491,.042,.061,.019)}const u=M=>[0,(M<-.27||M>2.191?d(M):Math.max(d(M),p(M)))+.004,M],b=M=>.019+.046*Math.exp(-((M-1.59)**2)*2.41);for(const M of[-1,1])rt(i,n,108,3,(A,R)=>{const E=Z(-2.184,2.349,A),w=u(E);return[M*(.012-.007*R),w[1]-.014+R*(b(E)+.014),E]});ht(i,e,108,.006,M=>{const A=Z(-2.184,2.349,M);return xt(u(A),0,b(A))});for(let M=0;M<80;M++){const A=-2.126+.056*M;A>-.25&&A<.1||Dt(i,new zc(.013),e,0,u(A)[1]+b(A)*.55,A).scale.set(1.37,.71,.71)}const y=M=>[.257*Math.sin(M),.528+.378*Math.cos(M),-2.249];rt(i,a,44,3,(M,A)=>{const R=y(2*Math.PI*M);return[R[0]*A,Z(.528,R[1],A),R[2]]}),ht(i,e,48,.024,M=>y(2*M*Math.PI));for(let M=-15;M<=15;M++){const A=M*.016;W(i,e,A,.528,-2.256,.005,.731*Math.sqrt(1-(A/.257)**2),.009)}W(i,e,0,.545,-2.27,.022,.716,.023,.007)}function Ux(i,t,e,n,s){const{metal:r,paint:a,trim:o,black:l,smoke:c,window:h}=t,d=Nt(14094631),f=Nt(16774614),p=Nt(15499540),v=o,g=Nt(e?3223610:12340512),m=e?1.126:1.225,u=e?2.055:2.156,b=e?.352:.361,y=Te(e?[[-u,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[u,.804]]:[[-u,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[u,.796]]),M=Te(e?[[-u,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[u,.865]]:[[-u,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[u,.816]]),A=S=>M(S)-(e?.092:.099),R=(S,P)=>[y(P)*S,M(P)-.022*S*S-(e?.07:.077)*S**16,P];rt(i,a,40,63,(S,P)=>R(S*2-1,Z(-u,u,P))),W(i,l,0,.151,0,1.418,.084,u*1.86,.036);for(const S of[-1,1]){const P=(N,G,F=0)=>[S*(y(N)+F-.223*Math.max(0,A(N)-G)**2),G,N],I=(N,G,F)=>{const X=dt=>F?.311+Math.sqrt(Math.max(0,b**2-(dt-F)**2)):.135+.095*Math.max(0,Math.abs(dt)-1.59),j=(dt,wt)=>{const Vt=Z(N,G,dt);return P(Vt,Z(X(Vt),A(Vt),wt))},ot=F?50:25;if(rt(i,e?v:a,ot,10,j),F){for(let dt=0;dt<(e?11:3);dt++){const wt=V=>{const J=Z(N,G,V);return P(J,A(J)-dt*(e?.021:.023),.009)},Vt=dt===0?e?d:o:e?a:o;let et=-1;for(let V=0;V<=36;V++){const J=wt((V+.5)/36);if(V<36&&J[1]>X(J[2])+.006)et<0&&(et=V);else if(et>=0){const vt=et;ht(i,Vt,Math.max(2,V-vt),dt===0?.014:e?.007:.01,Rt=>wt(Z(vt,V,Rt)/36)),et=-1}}}ht(i,a,ot,.014,dt=>xt(j(dt,0),S*.004)),rt(i,l,ot,2,(dt,wt)=>xt(j(dt,0),-S*.241*wt,-wt*.018));for(const dt of[N,G])ht(i,a,6,.013,wt=>P(dt,.136+.176*wt,.004)),rt(i,l,4,1,(wt,Vt)=>xt(P(dt,.133+.178*wt),-S*.212*Vt))}else{for(let dt=0;dt<(e?10:2);dt++)ht(i,e?a:dt?o:l,28,e?.007:.011,Vt=>{const et=Z(N,G,Vt);return P(et,A(et)-.02-dt*(e?.021:.027),.008)});ht(i,e?d:o,30,.014,dt=>{const wt=Z(N,G,dt);return P(wt,A(wt)-.002,.009)}),ht(i,o,23,.018,dt=>xt(j(dt,0),S*.003))}};if(I(-u,-m-b,0),I(-m-b,-m+b,-m),I(-m+b,m-b,0),I(m-b,m+b,m),I(m+b,u,0),e)for(let N=0;N<6;N++)ht(i,o,13,.008,G=>xt(R(S*(.091+G*.529),-1.862+N*.039+.029*G),0,.005));else{for(const N of[-.789,.487])ht(i,o,12,.005,G=>P(N-.05*Math.sin(Math.PI*G),Z(.165,.65,G),.006));for(let N=0;N<6;N++)ht(i,l,9,.014,G=>P(.531+N*.037+.054*G,.298+.25*G,.006));ht(i,r,6,.013,N=>P(.236+.135*N,.553,.018)),ht(i,o,28,.005,N=>{const G=N*2*Math.PI,F=X=>Math.sign(X)*Math.abs(X)**.31;return xt(R(S*(.696+.154*F(Math.cos(G))),-1.969+.116*F(Math.sin(G))),0,.004)});for(let N=0;N<7;N++)ht(i,o,10,.012,G=>xt(R(S*(.123+.271*G),-1.918+N*.046+.028*G),0,.004));W(i,o,S*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,W(i,a,S*.91,.775,-.731,.158,.074,.119,.031),W(i,c,S*.923,.78,-.675,.117,.049,.012,.006)}}W(i,o,0,.732,-.687,1.265,.076,.4,.035);for(const S of[-1,1])W(i,g,S*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,W(i,g,S*.328,.965,.185,.282,.116,.102,.044);Dt(i,new Kn(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const E=e?-1.46:-1.317,w=e?1.976:2.055,_=Te(s?[[E,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[w,.81]]:e?[[E,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[w,.832]]:[[E,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[w,.81]]),x=Te(e?[[E,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[w,.57]]:[[E,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[w,.649]]),T=(S,P,I=0)=>{const N=M(P)-.05;return[(x(P)+I)*Math.sin(S*1.56),N+(_(P)-N+I)*Math.max(0,Math.cos(S*1.56))**(e?.834:.447),P]};if(rt(i,o,32,2,(S,P)=>[Z(-.754,.754,S),.679,Z(-.851,.53,P)]),s)for(const S of[-1,1])rt(i,c,27,6,(P,I)=>{const N=Z(-.79+.173*(1-I),.79-.184*(1-I),P);return[S*(y(N)+.015-.027*(1-I)),Z(.273,A(N)-.028,I),N]}),W(i,r,S*.859,.238,0,.054,.033,1.314),W(i,r,S*.353,.921,.789,.418,.356,.166,.066);const C=(S,P,I)=>{rt(i,I,42,36,(N,G)=>T(2*N-1,Z(S,P,G)))};C(E,.391,h),C(.391,s?1.032:w,s?h:e?c:a),s&&C(1.032,w,a);for(const S of[-1,1])if(ht(i,l,38,.019,P=>T(S*.892,Z(E,.556,P),.01)),s){rt(i,a,18,13,(P,I)=>T(S*P*.71,Z(-.293+.161*P*P,1.074,I),.012));for(const P of[-.17,1.027])ht(i,r,21,.019,I=>T(S*(.701+.249*I),P+(P<0?-.708*I:.392*I),.016));ht(i,r,41,.02,P=>T(S*.701,Z(-.129,1.052,P),.013)),ht(i,r,18,.013,P=>T(S*(.712+.215*P),.28,.016));for(let P=0;P<3;P++)W(i,f,S*(.124+P*.201),.429,-u-.026,.182,.079,.037,.014)}else if(e){ht(i,l,28,.013,P=>T(S*.839*P,.411,.009));for(let P=0;P<7;P++)ht(i,a,22,.014,I=>T(S*Z(.676,.929,I),.621+.089*P+.103*I,.011))}else{rt(i,a,34,13,(P,I)=>T(S*.698*P,Z(-.245+.26*P*P,.512,I),.009)),ht(i,o,32,.022,P=>T(S*.719*P,-.252+.271*P*P,.012)),ht(i,o,13,.023,P=>T(S*Z(.716,.901,P),.004-.931*P,.011)),ht(i,a,12,.03,P=>T(S*Z(.651,.972,P),.39-.056*P,.013)),rt(i,o,15,12,(P,I)=>T(S*Z(.693,.974,I),Z(.537,1.699-.264*I,P),.008));for(let P=0;P<14;P++)rt(i,a,1,8,(I,N)=>T(S*Z(.69,.959,N),.53+(.078*P+.031*I)*(1-.18*N),.021))}if(s){rt(i,l,24,14,(S,P)=>T((S-.5)*1.495,1.047+.938*P,.011));for(let S=0;S<5;S++)for(let P=0;P<9;P++)ht(i,r,6,.011,I=>{const N=2*Math.PI*I;return T((P-4)*.148+S%2*.074+.077*Math.sin(N),1.172+S*.169+.107*Math.cos(N),.025)})}else{rt(i,o,24,22,(S,P)=>T((S-.5)*(e?1.013:1.176),Z(.538,w-.196,P),.009));for(let S=0;S<13;S++)rt(i,e?o:r,24,2,(P,I)=>T((P-.5)*(e?1.026:1.18),.548+(.085*S+.045*I)*(w-.823),.018+.019*I));e||ht(i,a,33,.025,S=>T(0,Z(.489,1.943,S),.035))}for(const S of[-1,1]){const P=S*u;rt(i,e?v:a,36,13,(I,N)=>[(2*I-1)*Z(y(P)-.051,y(P),N),Z(.164,R(2*I-1,P)[1],N),P])}W(i,o,0,.275,-u-.009,1.321,.158,.033,.012),W(i,l,0,.264,-u-.028,.696,.103,.026,.008),W(i,l,0,.311,u+.006,1.481,.223,.032,.012);for(let S=-6;S<=6;S++)W(i,o,S*.099,.274,u+.046,.012,.169,.089);for(const S of[-1,1])W(i,f,S*.487,.293,-u-.033,.251,.061,.023,.008),W(i,p,S*.63,.293,-u-.034,.023,.057,.024),ke(i,16770744,S*.487,.29,-u-.065,.501,.241,.49);if(s){W(i,r,0,.623,u+.024,1.595,.217,.055,.015),W(i,o,0,.631,u+.058,1.544,.177,.035,.009);for(const S of[-1,1])for(let P=0;P<3;P++){const I=S*(.382+P*.147);Dt(i,new Ue(.083,.083,.052,6),r,I,.635,u+.076).rotation.x=Math.PI/2,Dt(i,new cn(.067,6),P===2?p:t.light,I,.635,u+.104),Dt(i,new cn(.032,6),f,I,.635,u+.108)}W(i,r,0,.392,u+.036,1.63,.061,.096,.022)}else if(e){W(i,a,0,.73,u+.008,1.602,.219,.047,.023),W(i,o,0,.596,u+.025,1.576,.144,.053,.019);for(let S=0;S<4;S++){W(i,S===3?f:d,0,.548+S*.031,u+.052,1.51,.018,.009);for(const P of[-1,1])W(i,S===3?p:t.light,P*.565,.548+S*.031,u+.058,.365,.016,.006)}for(let S=0;S<6;S++)W(i,a,0,.692+.022*S,u+.03,1.562,.009,.016);W(i,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const S of[-1,1])W(i,o,S*.657,.848,1.926,.066,.077,.153)}else{W(i,o,0,.606,u+.007,1.547,.432,.03,.014),W(i,o,0,.651,u+.021,1.284,.298,.018,.009),W(i,d,0,.554,u+.032,1.276,.105,.021,.009);for(let S=0;S<7;S++)W(i,l,0,.646+.022*S,u+.036,1.205,.014,.013);n.push(Nt(16722454),Nt(6566156),Nt(409385));for(const S of[-1,1]){W(i,r,.739*S,.609,u+.023,.171,.446,.068,.019),W(i,l,.739*S,.609,u+.056,.142,.419,.033,.01);for(let P=0;P<9;P++){const I=n[Math.floor(P/3)];W(i,I,.739*S,.436+.043*P,u+.073,.121,.036,.014,.005)}}}}function kx(i){return i.chassis.wheelbase/2}function O0(i,t,e){const n=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,l=s?.253:r?.213:.19,c=Su(),h=Nt(10977349),d=t.id==="aerolithe"?-.054:0,f=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],p=[];for(const v of[-1,1]){const g=new xe,m=(u,b)=>{const y=b.map(([A,R])=>new Ct(R,v*A)),M=new lo(y,40);u===c&&yu(M,v),Dt(g,M,u).rotation.z=-Math.PI*.5};if(m(c,[[-o,l],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,l+.012],[o-.008,l]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,l+.025],[o-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[o-.015,l-.019],[o,l-.012],[o,l],[o-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,l-.017],[o-.018,l-.018]]);for(let u=0;u<24;u++){const b=u*Math.PI/12;W(g,e.trim,v*(o+.005),.161*Math.cos(b),.161*Math.sin(b),.004,.036,.015).rotation.x=b+.2}}else{const u=s&&(!n||t.year>1924),b=u?30:n&&t.id!=="t35"?12:8;for(let y=0;y<b;y++){const M=2*Math.PI*y/b;if(u)for(const A of[-1,1])ht(g,e.metal,2,.0031,R=>[v*Z(.068+.019*A,.046,R),Z(.045*Math.cos(M+.9*A),.237*Math.cos(M),R),Z(.045*Math.sin(M+.9*A),.237*Math.sin(M),R)]);else{const A=Math.cos(M),R=Math.sin(M);W(g,n?e.paint:h,(n?.046:.073)*v,.109*A,.109*R,.06,n?.234:.159,n?.029:.039,.009).rotation.x=M,n||(W(g,e.metal,.104*v,.102*A,.102*R,.003,.147,.012).rotation.x=M)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let u=0;u<2;u++)W(g,e.metal,v*(o+.018),0,0,.02,.018,.134,.008).rotation.x=u*Math.PI/2+.24;Hn(g);for(const u of f){const b=new xe,y=g.clone();b.position.set(v*(s?.733:r?.743:.759),a,u),i.add(b),b.add(y),p.push(y)}}return p}function Nx(i,t,e,n){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const p=e.id==="firebird";return p?Ix(t,n):Lx(t,n,e.id,e.wheelRadius,kx(e)),{wheels:O0(i,e,n),pipes:{x:p?0:-.656,y:p?.702:.329,twin:!1,z:p?2.41:1.942},indicators:[]}}const a=Nt(16777215,fe(512,128,p=>{p.fillStyle="#101623",p.fillRect(0,0,512,128),p.fillStyle="#eceee9",p.textAlign="center",p.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",p.fillText(e.name,256,94,454)})),o=[];s?Dx(t,n):Ux(t,n,r,o,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];W(t,n.metal,0,l,c,h+.014,h*.25+.012,.026,.009),Pe(t,a,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const p of[-1,1]){const v=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[p*d+g,f,v];Dt(t,new Ue(.049,.049,.29,20),n.metal,...m).rotation.x=Math.PI*.5,Dt(t,new cn(.041,20),n.black,m[0],f,v+.146)}s||ke(t,16717830,p*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:O0(i,e,n),pipes:{x:d,y:f,twin:!0},indicators:o}}function Fx(i){const t=fe(384,192,e=>{const n=e.createLinearGradient(0,0,0,192);n.addColorStop(0,"#90969f"),n.addColorStop(.19,"#fcfff6"),n.addColorStop(1,"#b5c5cb"),e.fillStyle=n,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(i.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(i.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Nt(16777215,t)}function Ox(i){return Nt(16777215,fe(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function n(a,o,l,c,h,d="red"){const f=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-l/2,o-c/2,l,c,h),t.clip();const p=t.createLinearGradient(0,o-c*.5,0,o+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>p.addColorStop(m/4,g)),t.fillStyle=p,t.fillRect(a-l/2,o-c/2,l,c);for(let g=0;g<l;g+=9)t.fillStyle="#1612255e",t.fillRect(a-l/2+g,o-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(a-l/2+g+3,o-c/2,1.7,c);t.restore();return}for(const[p,v]of[39,23,12,4].entries())t.shadowBlur=v,t.fillStyle=t.shadowColor=f[p],t.beginPath(),t.roundRect(a-l/2+p*3,o-c/2+p*3,l-p*6,c-p*6,h),t.fill();t.shadowBlur=0}const s=qc[i]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const l=553/a;n(52+l*(o+.5),100,l-19,s==="slat"?60:105,9)}n(672,119,103,157,9,"amber"),n(148,199,203,40,8,"white"),n(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])n(345,a,578,38,9);n(693,111,62,133,6,"amber")}else if(s==="tower"){n(381,51,605,57,8,"amber");for(let a=0;a<3;a++)n(381,106+42*a,615,36,11);n(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[l,c]of o)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),n(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)n(133+241*a,108,186,141,68,a===1?"white":"red");n(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||i==="kagero"||i==="homura"){const a=s==="oval"||i==="homura";for(const[o,l,c,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,l-4,0,o,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,p])=>d.addColorStop(+f,String(p))),t.save(),t.translate(o,l),t.scale(1,h/c),t.translate(-o,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const p=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(p)*c*.49,l+Math.sin(p)*c*.49),t.lineTo(o+Math.cos(p)*c*.96,l+Math.sin(p)*c*.96),t.stroke()}t.restore()}a||(n(694,85,85,88,16,"amber"),n(694,168,85,55,12,"white"))}else if(i==="hakurei"){for(let a=0;a<3;a++)n(129+a*216,108,183,94,17);n(158,198,196,38,8,"white"),n(643,196,168,41,8,"amber")}else if(i==="wakaba")n(385,47,661,50,16,"amber"),n(385,139,658,90,18),n(408,214,613,37,6,"white");else{for(const a of[68,147])n(350,a,597,47,22);n(697,92,76,115,16,"amber"),n(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function zx(i,t,e,n,s){const{hatch:r,low:a,gold:o,square:l,tail:c,snout:h}=e,{metal:d,trim:f,black:p}=n,v=Ox(t.id),g=a||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?f:n.paint,m=r?.695:l?.704:a?.686:.691,u=e.design?e.design.panel[1]/2:r?.131:a?.086:l?.098:.114,b=e.design?.panel[0]??(r?.656:a?.227:l?.333:.315),y=Nt(16777215,fe(512,128,E=>{E.textAlign="center",E.font="italic bold 64px Arial";const w=t.name.split(" ")[0].split("").join(" ");E.fillStyle="#11141e",E.fillText(w,257,86,488),E.fillStyle="#dae5f4",E.fillText(w,256,80,488)}));y.transparent=!0;const M=bx(e),A=yx();r||rt(i,g,44,8,(E,w)=>c((2*E-1)*(e.vintage?.91:1),m+Z(-u,u,w),.003)),!e.vintage&&(a||o)&&ht(i,p,34,.005,E=>c((2*E-1)*.982,m-u,.005));for(const E of[-1,1]){const w=(P,I)=>(N,G)=>{const F=2*G-1,X=2*N-1,j=Z(b-P,(e.vintage?.931:.984)+P,N)-F*F*(e.vintage?.005:.026)*X,ot=m+(e.modern?.084*N-.032:e.id==="homura"?.055*N-.019:.027*N-.012)*(l?0:1)+F*(u+P*.86)*(1-(l?.035:.186)*X**4);return c(E*j,ot,I+.009*(1-F*F)*(1-X*X))};rt(i,p,16,7,w(.014,.009)),rt(i,v,23,9,w(0,.017)),ht(i,f,20,.005,P=>w(.007,.02)(P,1)),e.vintage||ht(i,n.smoke,18,.004,P=>w(.007,.02)(P,0));const _=c(E*(b+.944)*.5,m,.107);ke(i,16713746,..._,r?.551:.991,.346,.471),ke(i,16718096,..._,1.11,.062,.209);const x=ac[e.id],T=(P,I)=>(N,G)=>{const F=Z(x?.[0]??(e.modern?e.touring?.327:.381:l?.298:r?.247:a?.443:.359),e.modern?.967:.946,N)-(.009+(G-.5)**2*.1)*(N*2-1)+(e.modern?.085:a?.039:.014)*(1-G)*(1-N);return h(E*F,(x?.[1]??(e.id==="nagi"?.493:e.modern?.574:l?.606:r?.571:a?.61:.591))+(G-.5)*((x?.[2]??(e.id==="nagi"?.062:e.modern?.104:l?.146:r?.154:a?.091:.125))+P-.048*N**3)+(x?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*N,I)};rt(i,f,12,3,T(.029,.009)),rt(i,M,18,6,T(0,.017));const C=T(0,.106)(.396,.52);e.id!=="nagi"&&ke(i,e.vintage?16767636:10149375,...C,.893,.192,.307),e.modern&&ht(i,f,16,.005,P=>T(0,.021)(P,1));const S=c(.283*E,.391,.01);ht(i,f,9,.004,P=>c(E*(.25+.036*P),.289+.227*P,.006)),ke(i,12184319,...S,.211,.104,.11)}wx(i,e,n,A);const R=a?-.278:r?.197:0;W(i,f,R,.397,-2.181,.372,.199,.037,.01),Pe(i,s,R,.397,-2.202,.34,.173).rotation.y=Math.PI,rt(i,y,10,3,(E,w)=>c((E-.5)*.343,.62+.075*w,.019));for(const E of[-1,1])W(i,d,E*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=E*-.44;return W(i,f,0,.406,2.147,.407,.224,.026,.012),W(i,d,0,.408,2.163,.352,.186,.012,.005),Pe(i,s,0,.408,2.171,.344,.176),W(i,d,0,.528,2.16,.293,.012,.014),Tx(i,e,n,A)}function Sa(i,t){const e=new xe,n=new xe;e.add(n);const s={paint:Ls(parseInt(i.color.slice(1),16),t,"paint"),smoke:Ls(331291,t,"glass"),backlight:Ls(264208,t,"windshield"),window:Ls(198410,t,"glass"),trim:Ls(1317157,t,"trim"),metal:Ls(11976139,t,"metal"),black:Nt(329228),light:Nt(15868710)};for(const S of[s.backlight,s.window])S.transparent=!0,S.depthWrite=!1,S.forceSinglePass=!0;const r=[...Gr,...Ws].some(S=>S.id===i.id),a=Ja.some(S=>S.id===i.id);let o;const c=(()=>{if(a)return Px(e,n,i,s);if(r)return Nx(e,n,i,s);const S=$r[i.id];S&&(s.panels=k3(s.paint,S));const P=Rx(n,i,s),I=Tu(e,P,s);(!S||P.hatch)&&Cx(n,P,s),o=Fx(i);const N=S?z3(n,P,s,o,i.name):zx(n,i,P,s,o);return Ex(n,P,s),e.scale.set(...P.scale),{wheels:I,pipes:N,sh:P,indicators:[]}})(),h="sh"in c?c.sh:void 0,{wheels:d,pipes:f,indicators:p}=c;Hn(n);const v=a?void 0:d_(n,s,i,h),g=ka(i),m=matchMedia("(prefers-reduced-motion: reduce)"),u="z"in f&&typeof f.z=="number"?f.z:2.46,b=[f.x,...f.twin?[-f.x]:[]].map(S=>[ke(e,16741433,S,f.y,u,.47,.417,0),ke(e,12443391,S,f.y+.009,u-.07,.25,.254,0)]),y=h?h.touring?.017:h.vintage||h.hatch?.008:h.gt?-.007:0:0,M=new Set;e.traverse(S=>{S instanceof Ve&&S.material instanceof Fe&&M.add(S.material)});const A=n.children.filter(S=>S instanceof ja&&S.position.z>1.4&&S.material.color.r>.8).map(S=>({m:S.material,base:S.material.opacity})),R=Array.from(M,S=>S.uniforms).filter(S=>S.wetness);let E=!1,w=i.stockTire.widthMm,_=i.stockTire.pattern;const x=Array.from(M).filter(S=>S.uniforms.rubber),T=d.map(S=>({mount:S.parent,x:S.parent.position.x}));let C=0;return{root:e,fitTires(S){const{widthMm:P,pattern:I}=S??i.stockTire;if(I!==_){_=I;for(const G of x)G.uniforms.rubber.value=wu(I)}if(w===P)return;w=P;const N=P/i.stockTire.widthMm;for(const{mount:G,x:F}of T)G.scale.x=N,G.position.x=F+Math.sign(F)*(1-N)*(i.year<1935?.058:.085)},dispose(){e.removeFromParent();const S=new Set,P=new Set;e.traverse(I=>{I instanceof Ve&&S.add(I.geometry),(I instanceof Ve||I instanceof ja)&&P.add(I.material)}),S.forEach(I=>I.dispose()),P.forEach(I=>{I instanceof oo&&I.map?.dispose(),I.dispose()})},tick(S,P,I,N,G,{night:F=!1,lamp:X,panorama:j=t,scenery:ot=0,wetness:dt=0,preview:wt=!1,thumbnail:Vt=!1,steer:et=0,lateral:V=0,brake:J=0,drift:vt=0,manual:Rt=!1,hit:bt=!1,won:Bt=!1}={}){for(const O of R)O.night.value=F,X&&F?O.lantern.value.copy(X):O.lantern.value.set(0,0,0),O.braking.value=J,O.wetness.value=dt,O.scenery.value=ot,O.city.value=j,O.travel.value=S;if(wt!==E&&(E=wt,M.forEach(O=>{O.uniforms.studio.value=wt})),v&&(v.root.visible=!Vt,Vt||v.update(G,{speed:P,accel:I,steering:et,lateral:V,brake:J,drift:vt,shifting:N>0,manual:Rt,preview:wt,hit:bt,won:Bt,reduced:m.matches||wt&&!g})),p.length){const O=wt||P<.1||I<-.5?0:I>.5?2:1;p.forEach((te,Yt)=>te.color.setHex(Yt===O?[16722454,16755495,4063107][Yt]:[6557724,6566156,409385][Yt]))}const ue=1-Math.exp(-14*G);n.rotation.x+=(I*.00176+(N>0?-.014:0)-n.rotation.x)*ue,n.position.y+=(y+(N>0?.013:0)-n.position.y)*ue,n.rotation.z+=(V*.0045-n.rotation.z)*ue;for(const O of d)O.rotation.x=-S/i.wheelRadius,O.parent&&O.parent!==e&&O.parent.position.z<0&&(O.parent.rotation.y=wt&&v&&!Vt?-v.pose.roadWheel:-uu(et,vt));o&&(F?o.color.setRGB(.57+.05*J,.58,.54):o.color.setRGB(1,1,1));for(const{m:O,base:te}of A)O.opacity=wt&&s.panels?0:te*(1+J*2.45)*(F?(s.panels?1.58:1.09)+dt*.25:1);for(const[O,te]of b)N>0&&C===0&&P>8?(O.material.opacity=1.55,te.material.opacity=2):(O.material.opacity*=Math.exp(-G*16),te.material.opacity*=Math.exp(-G*14));C=N}}}class Bx{constructor(t,e){U(this,"map",new Js().load("./midnight.webp"));U(this,"uniforms");U(this,"layer");U(this,"forward",new z);this.map.colorSpace=$e,this.map.wrapS=Xa,this.uniforms={valley:{value:this.map},grain:{value:e},heading:{value:0},lens:{value:new Ct},weather:{value:0},hour:{value:0}};const n=new Fe({depthWrite:!1,uniforms:this.uniforms,vertexShader:`
        uniform float heading;
        uniform vec2 lens;
        varying vec2 land;
        void main(){
          land.x=.472+.318309886*heading+position.x*lens.x;
          land.y=.967-(1.-uv.y)*lens.y;
          gl_Position=vec4(position.xy,.999999,1.);
        }`,fragmentShader:`
        varying vec2 land;
        uniform sampler2D valley,grain;
        uniform float weather,hour;
        void main(){
          vec3 color=texture2D(valley,land).rgb;
          // Only one side of the panorama carries the moon.
          float back=step(1.,mod(land.x,2.));
          if(back>.5 && land.y>.55){
            float center=abs(fract(land.x)-.704);
            float fade=(1.-smoothstep(.018,.084,center))*smoothstep(.62,.8,land.y);
            color=mix(color,texture2D(valley,land+vec2(.119,-.009)).rgb,fade);
          }
          if(weather>.5){
            vec2 coord=land*vec2(.046,.051)+vec2(hour*.00039,.0);
            float clouds=texture2D(grain,coord).r*.72+texture2D(grain,coord*3.1).b*.28;
            vec3 fog=weather>1.5?vec3(.065,.124,.24):vec3(.008,.024,.062);
            float overcast=smoothstep(.29,.705,land.y);
            color=mix(color*.45+fog*.56,fog*(.36+.78*clouds),overcast);
          }
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`});this.layer=new Ve(new Hi(2,2),n),this.layer.frustumCulled=!1,this.layer.renderOrder=99,t.add(this.layer)}update(t,e,n,s,r){if(this.layer.visible=t,!t)return;e.getWorldDirection(this.forward);const a=Math.tan(gn.degToRad(e.fov*.5)),o=this.uniforms,l=Math.min(1.87,1.42*a/.51);o.lens.value.set(l*e.aspect/6,l),o.heading.value=n+Math.atan2(this.forward.x,-this.forward.z),o.weather.value=s,o.hour.value=r}}const Ns=36;function Gx(i){const t=new we,e=[],n=[];for(let a=0;a<Ns;a++)for(const o of[0,2]){const l=a*4+o;n.push(0,a/(Ns-1),1,a/(Ns-1)),a&&e.push(l-4,l-3,l,l,l-3,l+1)}t.setIndex(e),t.setAttribute("uv",new ne(n,2)),t.setAttribute("position",new je(new Float32Array(Ns*12),3).setUsage(xh)),t.setAttribute("weight",new je(new Float32Array(Ns*4),1).setUsage(xh));const s=new Fe({uniforms:{grain:{value:i},gravel:{value:!1}},transparent:!0,depthWrite:!1,side:sn,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`
      attribute float weight;
      varying vec2 ground;
      varying vec2 at;
      void main(){
        ground=position.xz;
        at=vec2(uv.x,weight*(1.-smoothstep(.62,1.,uv.y)));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 ground,at;
      uniform sampler2D grain;
      uniform bool gravel;
      void main(){
        vec2 grainSample=texture2D(grain,ground*.089).rg;
        float x=abs(at.x-.5+.077*(grainSample.r-.5));
        float edge=1.-smoothstep(gravel?.16:.26,.5,x);
        float grooves=.68+.32*smoothstep(.014,.052,abs(x-.16));
        float alpha=at.y*edge*grooves*(.46+.94*grainSample.g);
        gl_FragColor=vec4(gravel?vec3(.047,.024,.013):vec3(.006,.009,.014),alpha);
        #include <colorspace_fragment>
      }`});s.forceSinglePass=!0;const r=new Ve(t,s);return r.frustumCulled=!1,r}function Hx(){const i=[],t=[],e=[];let n=29;const s=()=>(n=n*16807%2147483647)/2147483647;for(let l=0;l<32;l++){const c=4*l,h=[s(),s(),s(),s()];i.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);for(let d=0;d<4;d++)t.push(...h);e.push(c,c+1,c+2,c+2,c+1,c+3)}const r=new we;r.setIndex(e),r.setAttribute("position",new ne(i,3)),r.setAttribute("seed",new ne(t,4));const a=new Fe({transparent:!0,depthWrite:!1,uniforms:{gravel:{value:!1},side:{value:0},age:{value:0},speed:{value:0},grade:{value:0}},vertexShader:`
      attribute vec4 seed;
      uniform float side,age,speed,grade;
      uniform bool gravel;
      varying vec2 v;
      varying float strength;
      void main(){
        v=position.xy;
        float t=age-.104*seed.x;
        float life=.151+.16*seed.w;
        strength=smoothstep(-.011,.012,t)*(1.-smoothstep(.44*life,life,t))*(.36+.64*speed);
        t=max(t,0.);
        float vz=(5.4+9.*speed)*(.79+.56*seed.w);
        float vx=side*(.26+2.26*seed.y);
        float vy=gravel?1.5+2.23*seed.z:-.98+3.50*seed.z;
        float z=(gravel?1.17:-.24)+seed.z*.59+vz*t;
        float y=(gravel?.055:.40)+vy*t-4.905*t*t;
        strength*=1.-smoothstep(3.42,4.67,z);
        vec3 p=vec3(side*(1.065+.08*seed.y)+vx*t,max(y,-y*.28)+.033-z*grade,z);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 velocity=mat3(modelViewMatrix)*vec3(vx,(vy-9.81*t)*(y<0.?-.28:1.)-vz*grade,vz);
        vec2 dir=normalize(velocity.xy*abs(mv.z)+velocity.z*mv.xy+vec2(.001));
        float len=gravel?.02+.025*seed.y:.072+.172*seed.w;
        float width=gravel?.014+.017*seed.z:.012+.014*seed.y;
        mv.xy+=dir*v.x*len+vec2(-dir.y,dir.x)*v.y*width;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform bool gravel;
      varying vec2 v;
      varying float strength;
      void main(){
        float radial=abs(v.y)+.49*abs(v.x);
        float fleck=1.-smoothstep(.52,1.,radial);
        float light=smoothstep(-1.,.3,v.x);
        vec3 color=gravel?mix(vec3(.044,.023,.014),vec3(.54,.29,.13),smoothstep(.08,.8,v.y)):
           mix(vec3(1.,.069,.002),vec3(1.,.94,.59),light*light*(1.-radial*.70));
        float fade=gravel?1.:.18+.82*light;
        gl_FragColor=vec4(color,strength*fleck*fade);
        #include <colorspace_fragment>
      }`}),o=new Ve(r,a);return o.frustumCulled=!1,o.renderOrder=5,o}function Vx(i){const t=new Float32Array(288);for(let r=0;r<96;r++)t[r*3]=r,t[r*3+1]=r*.75487766%1,t[r*3+2]=r*.56984029%1;const e=new we;e.setAttribute("position",new je(t,3));const n=new Fe({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},grade:{value:0},wet:{value:0},amount:{value:0},front:{value:!1},grain:{value:i},night:{value:!1},brake:{value:0},height:{value:0},load:{value:0}},vertexShader:`
      uniform float time,grade,wet,amount,brake,height,load;
      uniform bool front,night;
      varying vec4 shade;
      varying vec2 seed;
      varying float fleck;
      void main(){
        seed=position.yz;
        fleck=step(40.,position.x);
        float side=mod(position.x,2.)*2.-1.;
        float t=fract(.379*position.x+time*(.78+.45*seed.y));
        float z=(front?-1.12:1.35)+t*(front?5.2:2.58);
        float x=side*(.82+t*(.137+.78*seed.x))-load*t*t*.84;
        float rise=t*(.29+.73*seed.y);
        if (wet>0.) rise*=1.15-.64*t;
        if (fleck>0.) rise=(1.24+seed.y*1.55)*t*(1.-t);
        vec4 p=modelViewMatrix*vec4(x,.098+rise-grade*z,z,1.);
        gl_Position=projectionMatrix*p;
        float size=mix(.29,.96,t)*(.72+.58*seed.x);
        if(fleck>0.) size=.012+.021*seed.x;
        gl_PointSize=clamp(height*size/max(1.,-p.z),1.4,162.);
        float alpha=smoothstep(.0,.096,t)*(1.-smoothstep(.34,.98,t));
        vec3 color=wet>1.5?vec3(.82,.90,1.):vec3(.44,.54,.67);
        color*=night?.39:.87;
        color+=vec3(1.,.026,.007)*(.073+brake*.47)*exp(-abs(z-2.19)*1.95);
        float density=wet==1.?.185:.3;
        shade=vec4(color,amount*alpha*(fleck>0.?.78:density));
      }`,fragmentShader:`
      uniform sampler2D grain;
      varying vec4 shade;
      varying vec2 seed;
      varying float fleck;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float power=1.-smoothstep(.03,.50,length(q));
        if(fleck<.5){
          vec2 n=texture2D(grain,seed+q*.017).rg;
          power*=.24+.44*n.r+.62*n.g;
        }
        gl_FragColor=vec4(shade.rgb,power*shade.a);
        #include <colorspace_fragment>
      }`}),s=new Nc(e,n);return s.frustumCulled=!1,s}class Wx{constructor(t,e){U(this,"marks");U(this,"cloud");U(this,"burst",Hx());U(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));U(this,"previousTime",0);U(this,"samples",0);U(this,"last",-1);U(this,"epoch",0);U(this,"amount",0);U(this,"axle",0);this.marks=Gx(e),this.cloud=Vx(e),this.cloud.onBeforeRender=n=>{this.cloud.material.uniforms.height.value=n.domElement.height*.87},t.add(this.marks,this.cloud,this.burst)}draw(t,e,n,s,r=!1){const a=t.car,o=t.at,l=t.direction==="rally";this.marks.material.uniforms.gravel.value=l;const c=l||t.weather===2,h=Math.max(t.slide,Math.abs(t.driftAngle)*2.25),d=gn.smoothstep(Math.max(a.slip,h),.14,.74),f=gn.smoothstep(a.speed,1,23),p=(c?.22*f:0)+d*(c?.36:t.weather===1?.32:.77);if(t.phase!=="running"||t.progress<this.last){this.last=-1,this.amount=this.samples=0,this.previousTime=0,this.marks.visible=this.cloud.visible=this.burst.visible=!1;return}const v=a.spec.drive==="FF"&&a.slip>.16&&a.slip>h,g=(v?-1:1)*a.spec.chassis.wheelbase*.5;if((g!==this.axle||t.progress-this.last>6)&&(this.samples=0),this.axle=g,t.progress-this.last>.19&&(p>.01||this.samples)){const b=this.marks.geometry.getAttribute("position"),y=this.marks.geometry.getAttribute("weight"),M=(a.spec.tireGeometry??a.spec.stockTire).widthMm*58e-5,A=o.heading+t.headingError+t.driftAngle,R=Math.cos(A),E=Math.sin(A),w=o.x+t.offset*Math.cos(o.heading)-g*E,_=o.z+t.offset*Math.sin(o.heading)+g*R;b.array.copyWithin(12,0),y.array.copyWithin(4,0);for(let x=0;x<4;x++){const T=(x<2?-.765:.765)+(x%2?M:-M),C=g*Math.cos(A-o.heading)-T*Math.sin(A-o.heading);b.setXYZ(x,w+T*R,o.y+.024-C*o.grade,_+T*E),y.setX(x,p)}this.samples=Math.min(Ns,this.samples+1),p<.01&&!y.array.some(x=>x>.01)&&(this.samples=0),this.last=t.progress,b.needsUpdate=y.needsUpdate=!0,this.marks.geometry.setDrawRange(0,12*Math.max(0,this.samples-1))}if(this.marks.visible=this.samples>1,this.marks.position.copy(e.position),this.marks.rotation.copy(e.rotation),this.reduced.matches){this.cloud.visible=this.burst.visible=!1;return}if(this.burst.visible=t.contact>.56&&a.speed>1.6,this.burst.visible){const b=this.burst.material.uniforms;b.gravel.value=l,b.speed.value=Math.min(1,a.speed/25),b.age.value=.93-t.contact+.048,b.side.value=Math.sign(t.offset),b.grade.value=o.grade,this.burst.rotation.y=n}const m=l?0:Math.min(1,d*.86+(t.weather?.58*f:0));if(s=Math.max(0,Math.min(s,t.time-this.previousTime)),this.previousTime=t.time,this.amount=l?0:gn.damp(this.amount,m,m>this.amount?14:6,s),this.cloud.visible=this.amount>.02,!this.cloud.visible)return;this.epoch+=s*(1.29+Math.min(2.9,a.speed*.072));const u=this.cloud.material.uniforms;u.time.value=this.epoch,u.amount.value=this.amount,u.grade.value=o.grade,u.wet.value=t.weather,u.front.value=v&&t.weather===0,u.brake.value=t.brake,u.night.value=r,u.load.value=gn.clamp(t.lateral/9.81,-1,1),this.cloud.geometry.setDrawRange(0,t.weather?96:40),this.cloud.rotation.y=n}}const Er="rally",Xx=Wc(),Eu=`
  uniform float carYaw;
  uniform bool midnight;
  vec2 headlights(vec3 p){
    float cs=cos(carYaw),sn=sin(carYaw);
    return mat2(cs,-sn,-sn,-cs)*p.xz;
  }
`;function qx(){return new Fe({side:sn,uniforms:{grain:{value:Xx},weather:{value:0},midnight:{value:!1},carYaw:{value:0},brake:{value:0},mist:{value:new re(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
    ${Eu}
    uniform float brake;
    void main(){
      float x=abs(vRoad.x), s=vRoad.y;
      vec3 gravel=texture2D(grain,vRoad*vec2(.086,.067)).rgb;
      vec3 dirt=texture2D(grain,vRoad*vec2(.0096,.0025)).rgb;
      vec3 mottling=texture2D(grain,vec2(vRoad.x*.0009,s*.00063)).rgb;
      float wet=step(.5,weather)-step(1.5,weather),snow=step(1.5,weather);
      float lane=abs(x-2.05-.28*sin(.052*s)-.05*dirt.r);
      float rut=(lane-.77)*3.95;
      float tracks=exp(-rut*rut)*(1.12-dirt.r*.38);
      float worn=exp(-abs(rut+(dirt.g-.5)*.38)*2.45);
      float shoulder=smoothstep(4.25,6.15,x+dirt.b*.32);
      // Pale crushed stone over the darker wheel tracks, then a rough, mossy verge.
      vec3 soil=mix(vec3(.19,.101,.076),vec3(.53,.314,.161),.52*dirt.r+.39*gravel.g+.22*mottling.b);
      soil*=.76+gravel.r*.43+.19*(dirt.g-.53)-tracks*.29;
      soil*=1.04-.17*worn+.18*(mottling.b-.5);
      soil+=vec3(.16,.132,.087)*smoothstep(.72,.95,gravel.b)*(.34+shoulder);
      soil=mix(soil,vec3(.22,.149,.093)*(.46+dirt.g),shoulder*.72);
      vec3 moss=mix(vec3(.031,.033,.017),vec3(.16,.116,.048),mottling.g)*(.20+dirt.b*.60+gravel.g);
      float fringe=smoothstep(5.65,6.32,x+gravel.g*.21+mottling.r*.37+dirt.r*.34);
      soil=mix(soil,moss,fringe);
      // Broken bands of loose stone collect between the ruts and on the
      // shoulder. Blend into shaded soil under the forest canopy.
      vec2 stone=texture2D(grain,vRoad*vec2(.039,.031)).rg;
      float chip=smoothstep(.71,.96,stone.x);
      float deposit=(.41+shoulder*.68)*(1.-fringe)*(1.-.88*tracks);
      soil*=1.+deposit*(chip*.48-.53*smoothstep(.68,.96,stone.y));
      soil*=1.-fringe*(.18+.19*(1.-stone.y)+.28*dirt.b);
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
      vec2 car=headlights(vWorld);
      float z=car.y,w=abs(car.x);
      if(midnight){
        // Moonlit gravel, a wide low-beam spill and two narrow driving
        // lights. The deep surface absorbs light, damp ruts reflect it.
        float f=max(z-1.85,0.);
        float apron=smoothstep(0.,2.45,f);
        float outer=abs(w-.79)/(.56+.45*f);
        float spill=(1.-smoothstep(.32,1.35,outer))*(1.-smoothstep(8.,28.,f));
        float lens=abs(w-.71-f*.042)/(.39+f*.159);
        float core=(1.-smoothstep(.07,1.26,lens))*(1.-smoothstep(11.,56.,f));
        float falloff=apron*(.57*spill+.99*core);
        vec3 ambient=vec3(.039,.088,.238)*(.61+.69*mottling.r);
        vec3 shine=vec3(.87,1.,1.27)*falloff;
        soil*=ambient+shine*(.64+.61*gravel.r);
        soil+=vec3(.007,.019,.052)*(.43+.49*gravel.g)*(1.-fringe);
        soil+=vec3(.41,.51,.71)*wet*puddle*(.084+falloff*.46)*(.5+stone.x);
        soil+=vec3(.125,.126,.10)*chip*falloff*deposit;
        soil=soil/(1.+soil*.54);
      }else{
        float lamp=(1.-smoothstep(.19,1.25,abs(w-.79)/max(.1,.57+.265*z)))*smoothstep(1.75,4.6,z)*(1.-smoothstep(5.,28.,z));
        soil+=vec3(.121,.12,.099)*lamp*(.46+gravel.g)*(.55+.38*wet);
      }
      vec2 q=max(abs(car)-vec2(.64,1.42),vec2(0.));
      soil*=.067+.933*smoothstep(.06,.92,length(q*vec2(1.55,.88)));
      float tire=length((abs(car)-vec2(.80,1.31))*vec2(3.75,2.32));
      soil*=.20+.80*smoothstep(.3,1.83,tire);
      float tail=exp(-abs(w-.72)*3.84-abs(z+2.35)*(.92-wet*.42))*smoothstep(1.45,2.3,-z);
      float tailPower=(midnight?.131:.044)+wet*(.087+puddle*.18)+brake*.4;
      soil+=vec3(1.,.026,.014)*tail*tailPower*(.39+.51*gravel.r+.72*stone.g);
      soil=mix(soil,mist,1.-exp(-density*density*depth*depth));gl_FragColor=vec4(soil,1.);
#include <colorspace_fragment>
}`})}function z0(i,t,e=!1){const n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-rally-beam-"+Number(e),i.onBeforeCompile=(r,a)=>{n.call(i,r,a),r.uniforms.midnight=t.uniforms.midnight,r.uniforms.carYaw=t.uniforms.carYaw,r.vertexShader=Eu+`
varying vec3 illumination;
`+r.vertexShader.replace("#include <project_vertex>",`
      illumination=vec3(1.);
      if(midnight){
        vec3 at=(modelMatrix*vec4(transformed,1.)).xyz;
        vec2 p=headlights(at);
        float spread=abs(p.x)/max(1.,.7+p.y*.36);
        float lit=(1.-smoothstep(.34,1.44,spread))*smoothstep(0.,3.,p.y);
        lit*=(1.-smoothstep(15.,${e?"76.":"45."},p.y));
        lit*=(1.-smoothstep(1.3,6.2,at.y-.052*p.y));
        illumination=${e?"vec3(.22,.25,.35)+vec3(1.2)*lit":"vec3(.046,.083,.18)+vec3(.61,.67,.75)*lit"};
      }
      #include <project_vertex>
    `),r.fragmentShader=`varying vec3 illumination;
`+r.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=illumination;
#include <opaque_fragment>`)}}function B0(i,t,e,n,s,r,a,o){const l=[],c=[],h=[];for(let f=e,p=0;f<=n;f+=2,p++){const v=hn(f,Er);for(const[g,m]of[[s,r],[a,o]])l.push(v.x+g*Math.cos(v.heading),v.y+m,v.z+g*Math.sin(v.heading)),c.push(g,f);if(p){const g=p*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new we;d.setAttribute("position",new ne(l,3)),d.setAttribute("uv",new ne(c,2)),d.setIndex(h),Dt(i,d,t)}function Au(i){const t=new Js().load(i);return t.colorSpace=$e,t}let G0;function Ru(){const i=Nt(16777215,G0??(G0=Au("./cedar.webp")));return i.alphaTest=.42,i.onBeforeCompile=t=>{t.vertexShader=`attribute float branchX;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + branchX * vec3(modelViewMatrix[0].x, 0., modelViewMatrix[2].x);")},i}function Cu(i,t){const e=i.geometry.getAttribute("uv"),n=i.geometry.getAttribute("position"),s=new Float32Array(n.count),r=Math.sin(i.position.z*17)>0?-1:1;for(let a=0;a<e.count;a++)e.setX(a,(t+.012+e.getX(a)*.976)/3),s[a]=n.getX(a)*r,n.setX(a,0);i.geometry.setAttribute("branchX",new je(s,1))}function H0(i){return Nt(16777215,fe(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let n=0;n<6;n++)for(let s=0;s<4;s++)(n+s)%2===0&&t.fillRect(e+n*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(i,702,86,206),t.restore()}))}function $x(){return Nt(16777215,fe(128,96,i=>{i.fillStyle="#15192a",i.fillRect(0,0,128,96),i.fillStyle="#ffbe38",i.fillRect(3,3,122,90),i.fillStyle="#15192a";for(const t of[9,62]){i.beginPath(),i.moveTo(t,9);for(const[e,n]of[[29,9],[58,48],[29,87],[0,87],[28,48]])i.lineTo(t+e,n);i.fill()}}))}function V0(i){const t=hn(i,Er);return(e,n,s,r=0)=>(e.position.set(t.x+n*Math.cos(t.heading),t.y+s,t.z+n*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function Yx(){const i=Nt(16777215,fe(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return i.alphaTest=.55,i}class jx{constructor(){U(this,"road",qx());U(this,"sky",Au("./dusk.webp"));U(this,"trees",Ru());U(this,"dust");U(this,"clock",0);U(this,"cloud",0);U(this,"grass");const t=fe(64,64,n=>{const s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64)}),e=new we;e.setAttribute("position",new ne(new Float32Array(162),3)),this.dust=new Nc(e,new Yd({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,n=Nt(14075042),s=Nt(13843758),r=Nt(15653827),a=this.trees,o=this.grass=Nt(9008448,fe(128,64,u=>{u.strokeStyle="#b2b478",u.lineWidth=1.65;for(let b=0;b<120;b++){const y=10+b*43%108,M=Math.abs(y-64)*.83;u.beginPath(),u.moveTo(y*.74+16,64),u.quadraticCurveTo(y,53,y+Math.sin(b*2)*13,Math.min(62,M+5+b%23*1.85)),u.stroke()}}));o.alphaTest=.34;const l=$x(),c=Yx(),h=H0("RALLY"),d=H0("FINISH"),f=Nt(1450033),p=Nt(16759603);for(const u of[a,o,f,n,s,r,c])z0(u,e);for(const u of[l,h,d,p])z0(u,e,!0);let v=48197;const g=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,m=Yr(Er).length-1;for(let u=-100;u<m+100;u+=100){const b=new xe,y=new xe;b.userData.mid=u+50,t.add(b),b.add(y),B0(b,this.road,u,u+100,-6.5,0,6.5,0);for(const M of[-1,1]){B0(b,e,u,u+100,M*6.5,0,M*32,2.65);const A=M*7.18;for(let R=u;R<u+100;R+=5){const E=V0(R),w=Tr.some(C=>R>C.start&&R<C.end&&Math.sign(C.k)===-M);if(w||R<55||R>=1740||Math.abs(R-600)<26||Math.abs(R-1200)<26){E(W(y,n,0,0,0,.085,1.05,.085),A,.54),E(W(y,p,0,0,0,.095,.122,.095),A,1.033);const C=hn(R,Er),S=hn(R+5,Er),P=S.x-C.x+A*(Math.cos(S.heading)-Math.cos(C.heading)),I=S.z-C.z+A*(Math.sin(S.heading)-Math.sin(C.heading)),N=Pe(y,Math.abs(R/5)%2===1?s:r,0,0,0,Math.hypot(P,S.y-C.y,I)+.018,.115);N.position.set(C.x+A*Math.cos(C.heading)+P/2,(C.y+S.y)/2+.93,C.z+A*Math.sin(C.heading)+I/2),N.rotation.set(0,Math.atan2(-I,P),Math.atan2(S.y-C.y,Math.hypot(P,I)),"YXZ")}if(w&&R%20===0){E(W(y,f,0,0,0,.11,1.12,.11),M*6.93,.56);const C=E(Pe(y,l,0,0,0,1.86,1.36),M*6.93,1.71,-M*.46);C.scale.x=-M,C.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(R)&&(E(W(y,f,0,0,0,.065,3.75,.065),A,1.86),E(Pe(y,c,0,0,0,.88,3.52),A+M*.42,2.06,-M*.28));const x=M===1?R<59||Math.sin(.012*R+1.8)>.55:R<32||Math.sin(.017*R-2.9)>.68,T=(C,S,P,I)=>{M<0&&R<82&&(S*=.29+.71*gn.smoothstep(R,45,82));const N=E(Pe(y,a,0,0,0,S*[.51,.64,.69][P],S),M*C,S*.45+.085*(C-6.5),I);Cu(N,P)};if(!x||R>32&&g()<.12){const C=g()<.25?2:g()<.55?1:0,S=(C===2?6.4:9)+g()*6.6,P=10.2+g()*4;T(P,S,C,-M*(.22+g()*.57)),T(16+g()*7,11+g()*10,g()<.54?0:1,-M*.5)}g()<.86&&T(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-M*.64),x&&T(21+g()*7,1.8+g()*2.7,g()<.22?2:1,-M*.6);for(let C=0;C<3;C++){const S=E(Pe(y,o,0,0,0,1.2+g()*1.3,.28+g()*.65),M*(6.95+g()*1.9),.136,-M*g()*1.7);S.translateX(g()-.5),S.translateZ(g()*1.28)}}}for(const M of[30,1800]){if(M<u||M>=u+100)continue;const A=V0(M);for(const R of[-1,1]){A(W(y,f,0,0,0,.54,5.1,.65),R*6.7,2.5),A(W(y,p,0,0,0,.65,1.4,.76),R*6.7,.72);for(const E of[1.7,2.1])A(W(y,p,0,0,0,.55,.16,.67),R*6.7,E)}A(W(y,f,0,0,0,14.06,1.73,.49),0,4.99),A(Pe(y,M===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}Hn(y)}}update(t,e,n=!1){this.road.uniforms.midnight.value=n,this.clock+=Math.min(e,.1);const s=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const r=s.speed>4?Math.max(Math.min(.12,s.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+s.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:gn.damp(this.cloud,r,r>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const a=this.dust.material;a.color.setHex(n?t.brake>.2?12546660:[8877445,7761282,11717101][t.weather]:[14921340,10781803,14411492][t.weather]),a.opacity=this.cloud*(t.weather===1?.28:n?.43:.47);const o=this.dust.geometry.getAttribute("position"),l=t.at.grade;for(let c=0;c<o.count;c++){const h=(this.clock*(1.26+Math.min(s.speed,40)*.041)+c*.371)%1,d=c%2?1:-1,f=h*1.72,p=1.36+h*3.32;o.setXYZ(c,d*(.78+f*(.3+c*17%11/11))-t.driftAngle*(1.48+h*4.1),.1+h*(.48+c%7*.13)-l*p,p)}o.needsUpdate=!0}}const W0=new z(0,1,0),oc=4543862;function Kx(){return new Fe({side:sn,uniforms:{loop:{value:0},len:{value:zi},grain:{value:Wc()},weather:{value:0},night:{value:0},brakes:{value:0},axis:{value:new Ct(1,0)},mist:{value:new re(oc)},density:{value:.009}},vertexShader:`
      varying vec2 road;
      varying vec3 world;
      void main(){
        road=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float weather,brakes,density,loop,len,night;
      uniform vec3 mist;
      uniform vec2 axis;
      varying vec2 road;
      varying vec3 world;
      float mark(float d,float width){return 1.-smoothstep(width,width+fwidth(d)+.005,abs(d));}
      void main(){
        float x=abs(road.x),s=road.y,d=length(world-cameraPosition);
        float wet=step(.5,weather)-step(1.5,weather),snow=step(1.5,weather);
        vec3 a=texture2D(grain,road*.078).rgb;
        vec3 b=texture2D(grain,road*vec2(.009,.003)).rgb;
        float r=texture2D(grain,road*vec2(.25,.019)).x;
        // Traffic polishes the wheel paths. Larger, low-frequency seams break
        // up the sheen without depending on view angle or screen resolution.
        vec2 paving=texture2D(grain,road*vec2(.0015,.00047)).rg;
        float track=abs(abs(x-2.35-.26*(paving.x-.5))-.82);
        float rut=smoothstep(.09,.66,track+.17*(b.x-.5));
        vec3 c=mix(vec3(.031,.042,.069),vec3(.049,.072,.115),rut);
        c*=.33+.7*a.g+.28*b.x+.28*r;
        c*=.73*(.68+.47*paving.y)*(1.-.44*wet);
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
        // Worn paint, expansion joints, dark shoulders and post shadows.
        c*=.91+.15*a.b+.07*b.x;
        c*=1.-.64*smoothstep(4.46,5.42,x);
        c*=1.-.36*smoothstep(4.42,5.22,x)*mark(mod(s+.27*(5.25-x)+2.,4.)-2.,.097);
        float lamp=abs(mod(s+8.,32.)-16.);
        float side=mod(floor((s+8.)/32.),2.)*2.-1.;
        float l=road.x-side*3.65;
        // Fade both light lobes before the nearest pole alternates sides.
        float falloff=1.-smoothstep(10.,16.,lamp);
        float pool=exp(-.026*l*l-.013*lamp*lamp)*falloff;
        float water=wet*smoothstep(.32,.82,.55*paving.x+.24*b.x+.21*r+.17*(1.-rut));
        // Keep a low, blue ambient level between isolated sodium lights.
        if(night>.5)c*=vec3(.126,.167,.241)+pool*vec3(.54,.32,.14);
        c+=pool*vec3(.113,.055,.022)*(.4+a.r)*(1.-.32*wet)*(1.+night*.55);
        // Broken specular streaks underneath the amber sodium lamps.
        float glint=l+(b.y-.5)*.57+(a.y-.5)*.69;
        float spec=exp(-.54*glint*glint-.007*lamp*lamp)*falloff;
        c+=spec*vec3(1.,.61,.24)*(.008+wet*.054+.56*water)*(.04+a.r+r);
        c+=water*vec3(.087,.118,.207)*(.44+.56*paving.y)*(1.-.68*night);
        // Lights and contact shadow follow the chassis, including yaw in a slide.
        vec2 car=mat2(axis.x,axis.y,-axis.y,axis.x)*world.xz;
        float z=-car.y,w=abs(car.x);
        float cone=abs(w-.78-z*.041)/max(.12,.48+.245*z);
        float beam=(1.-smoothstep(.34,1.32,cone))*smoothstep(1.68,4.35,z)*(1.-smoothstep(7.,41.,z));
        float focus=(1.-smoothstep(.17,.59,cone))*(1.-smoothstep(2.,15.,abs(z-10.)));
        if(night>.5){
          // Two main beams, a wider spill and the raised left shoulder
          // of a left-traffic low beam. All terms stay on the car axis.
          float span=max(.1,.52+.123*z);
          vec2 lobes=(car.x+vec2(.68,-.68)+.016*z)/span;
          vec2 core=1.-smoothstep(vec2(.11),vec2(1.17),abs(lobes));
          float range=smoothstep(1.52,3.4,z)*(1.-smoothstep(14.,45.-.8*car.x,z));
          float cut=1.-smoothstep(29.,31.5,z+.59*car.x);
          float throwLight=(.31+.69*cut)*range*(core.x+core.y)*.52;
          float fill=beam*(.29+.19*focus);
          float gain=(throwLight+fill)*(.52+.51*a.g+.21*r);
          c+=gain*(c*2.6+vec3(.145,.175,.215)*(1.-wet*.4+snow*.83));
          float edgePaint=mark(x-4.57,.073);
          float stripe=mark(x-.106,.044);
          c+=gain*(edgePaint*vec3(.68,.81,1.)+stripe*vec3(.86,.395,.049));
          // Reflective centre studs. The halo remains legible when the
          // body of the stud has fallen below one screen pixel.
          float along=abs(mod(s+3.,6.)-3.);
          float pin=dot(vec2(x,along)*vec2(9.,5.),vec2(x,along)*vec2(9.,5.));
          float eye=1.-smoothstep(.08,1.86,pin);
          float shine=(.23+gain)*smoothstep(0.,4.,z);
          c+=vec3(1.,.44,.08)*shine*(2.4*eye+.47/(1.+.51*pin));
          c+=vec3(.39,.68,1.)*wet*gain*gain*pow(a.r,5.)*.14;
        }else c+=beam*(vec3(.101,.134,.196)+c*.34)*(.44+a.g)*(.92+.66*focus);
        float tail=exp(-abs(w-.72)*4.2-abs(z+2.3)*(.86-wet*.49))*smoothstep(1.4,2.34,-z);
        c+=vec3(1.,.018,.009)*tail*(.077+.09*night+wet*.26+brakes*.64)*(.25+r+.39*a.g);
        vec2 q=max(abs(car)-vec2(.66,1.49),vec2(0.));
        float occlusion=smoothstep(.01,1.1,length(q*vec2(1.49,.93)));
        float tire=length((abs(car)-vec2(.80,1.31))*vec2(3.9,2.43));
        c*=(.048+.952*occlusion)*(.17+.83*smoothstep(.4,1.76,tire));
        c=mix(c,mist,1.-exp(-density*density*d*d));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})}function ui(i,t,e,n,s,r,a,o,l=!1){const c=[],h=[],d=[];for(let p=e;p<=n;p+=2){const v=hn(p,i.userData.dir);for(const[m,u]of[[s,r],[a,o]])c.push(v.x+m*Math.cos(v.heading),v.y+u,v.z+m*Math.sin(v.heading)),h.push(l?u:m,p);const g=p-e;g&&d.push(g-2,g-1,g,g-1,g+1,g)}const f=new we;f.setAttribute("position",new ne(c,3)),f.setAttribute("uv",new ne(h,2)),f.setIndex(d),Dt(i,f,t)}function Zx(){return Nt(16777215,fe(256,192,i=>{i.fillStyle="#172239",i.fillRect(0,0,256,192);const t=i.createLinearGradient(0,0,0,192);t.addColorStop(0,"#8396ab"),t.addColorStop(.43,"#fff9d9"),t.addColorStop(1,"#c4b5a1"),i.fillStyle=t,i.fillRect(5,5,246,182),i.fillStyle="#df3219";for(const e of[-22,99]){i.beginPath();for(const[n,s]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])i.lineTo(n+e,s);i.fill()}}))}function Jx(){const i=fe(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=-1;n<=8;n++){const s=n*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(n+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return i.wrapS=i.wrapT=Rn,i}function Qx(){const i=fe(512,64,t=>{const e=t.createLinearGradient(0,0,0,64),n=["#e0efff","#8391ae","#43516b","#a7b6c9","#657490","#35435d","#20293d","#8797af","#c2d6e3","#6a7f97","#3f4d64","#7184a0","#202835"];n.forEach((s,r)=>e.addColorStop(r/(n.length-1),s)),t.fillStyle=e,t.fillRect(0,0,512,64),t.fillStyle="#0009189a",t.fillRect(0,0,3,64),t.fillStyle="#e7eeffa6",t.fillRect(3,0,1,64);for(const s of[9,21])for(const r of[16,33,48])t.fillStyle="#0f1524",t.fillRect(s-2,r-2,6,6),t.fillStyle="#a8b6ca",t.fillRect(s-2,r-2,5,3)});return i.wrapS=Rn,i}function X0(i,t,e,n){const{mist:s,density:r,axis:a,night:o,weather:l}=i.uniforms;return new Fe({uniforms:{surface:{value:t},mist:s,density:r,axis:a,night:o,weather:l},side:sn,vertexShader:i.vertexShader,fragmentShader:`
      uniform sampler2D surface;
      uniform vec3 mist;
      uniform vec2 axis;
      uniform float density,night,weather;
      varying vec2 road;
      varying vec3 world;
      void main(){
        float y=road.x,s=road.y;
        vec2 st=${e?"vec2(s,y)/6.":n?"vec2(s*.25,y/.94)":"vec2(s*.25,(y-.386)/.30)"};
        vec3 c=texture2D(surface,st).rgb;
        float d=length(world-cameraPosition);
        float lamp=mod(s+8.,32.)-16.;
        float amber=exp(-.035*lamp*lamp);
        vec2 car=mat2(axis.x,axis.y,-axis.y,axis.x)*world.xz;
        float z=-car.y;
        float beam=(1.-smoothstep(.22,.43,abs(car.x)/max(.2,z))) * (1.-smoothstep(17.,43.,z));
        beam*=1.-smoothstep(.5,2.45,y);
        if(night>.5){
          float slope=abs(car.x)/max(.2,z);
          float fringe=1.-smoothstep(.22,.54,slope);
          float cutoff=1.-smoothstep(.66,1.48,y+z*.006+car.x*.052);
          float spill=fringe*(.18+.82*cutoff)*(1.-smoothstep(18.,53.,z));
          c*=vec3(.046,.069,.126)+vec3(.94,.52,.22)*amber+vec3(.74,.97,1.28)*spill;
          float wet=step(.5,weather)-step(1.5,weather);
          float rim=1.-smoothstep(.015,.056,abs(y-.65));
          c+=vec3(.37,.66,.95)*rim*(.018+spill*.52+wet*.1);
        }else c*=vec3(.29,.32,.43)+vec3(.93,.51,.19)*amber+vec3(.64,.79,1.)*beam;
        c*=.29+.71*smoothstep(0.,.58,y);
        gl_FragColor=vec4(mix(c,mist,1.-exp(-density*density*d*d)),1.);
        #include <colorspace_fragment>
      }`})}function mr(i,t,e=!1){i.customProgramCacheKey=()=>"pass-reflector-"+Number(e),i.onBeforeCompile=n=>{n.uniforms.axis=t.uniforms.axis,n.uniforms.night=t.uniforms.night,n.vertexShader=`uniform float night; uniform vec2 axis; varying vec3 bounce;
`+n.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec3 point=(modelMatrix*vec4(transformed,1.)).xyz;
      vec2 xy=mat2(axis.x,axis.y,-axis.y,axis.x)*point.xz;
      float z=-xy.y;
      float cone=1.-smoothstep(.2,.59,abs(xy.x)/max(1.,z));
      float lights=cone*(1.-smoothstep(29.,62.,z));
      bounce=mix(vec3(1.),${e?"vec3(.27,.34,.49)+lights*vec3(1.81,1.93,2.08)":"vec3(.105,.143,.235)+lights*vec3(.58,.64,.72)"},night);
    `),n.fragmentShader=`varying vec3 bounce;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=bounce;`)}}function tM(i,t,e,n){const s=n!=="up",r=Yr(n).length-1,a=fe(256,256,E=>{let w=532;const _=()=>(w=Math.imul(w,48271)>>>0)/4294967296;E.fillStyle="#465158",E.fillRect(0,0,256,256);for(let x=0;x<12e3;x++)E.fillStyle=x%2?"#11173150":"#96876c50",E.fillRect(_()*256,_()*256,1+_()*4,1+_()*7)});a.wrapS=a.wrapT=Rn,a.repeat.set(.27,.25);const o=Nt(s?4691572:4742528,a),l=Nt(1581876),c=fe(128,128,E=>{E.strokeStyle="#3e4859",E.lineWidth=1.4,E.beginPath();for(let w=-128;w<=256;w+=12)E.moveTo(w,0),E.lineTo(w+128,128),E.moveTo(w,0),E.lineTo(w-128,128);E.stroke()});c.wrapS=c.wrapT=Rn,c.repeat.set(.51,.51);const h=Nt(10270422,c);h.transparent=!0,h.depthWrite=!1,h.opacity=.55,h.forceSinglePass=!0;const d=Nt(16777215,fe(1024,128,E=>{E.fillStyle="#172341",E.fillRect(0,0,1024,128),E.fillStyle="#25ffdb",E.fillRect(0,113,1024,15),E.font="italic 900 73px Arial",E.textAlign="center",E.fillText("NIGHT RUN    //    RACING",512,83,940)})),f=Nt(16777215,fe(512,256,E=>{E.fillStyle="#13192b",E.fillRect(0,0,512,256);for(let x=0;x<32;x++)for(let T=0;T<14;T++)E.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(x*T+T+x*5)%7],E.fillRect(x*16,18*T,14,15);let w=145;const _=()=>(w=Math.imul(48271,w)>>>0)/4294967296;for(let x=0;x<16;x++)for(let T=0;T<43;T++){const C=T*12+2*_(),S=x*16+Math.floor(5*_());_()<.18||(E.fillStyle="#161a2b",E.fillRect(C,S,11,13),E.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(_()*6)],E.fillRect(C+1,S+3,8,8),E.fillStyle="#211727",E.fillRect(C+3,S-1,5,5))}E.fillStyle="#211f2d",E.fillRect(241,0,28,256),E.fillStyle="#9b8f90";for(let x=0;x<20;x++)E.fillRect(241,x*13,28,2);E.fillStyle="#fffdef",E.fillRect(0,0,512,6)})),p=Nt(1845045),v=X0(t,Qx(),!1,s),g=Nt(5398647),m=Nt(14282491),u=Nt(16764517),b=Zx(),y=X0(t,Jx(),!0,s),M=Nt(16777215,fe(1024,128,E=>{E.fillStyle="#121b2c",E.fillRect(0,0,1024,128),E.fillStyle="#33fbe6",E.fillRect(0,119,1024,9),E.font="italic 900 63px Arial",E.textAlign="center",E.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let w=0;w<8;w++)for(let _=0;_<4;_++)(w+_)%2===0&&(E.fillStyle="#e6efff",E.fillRect(w*30,30*_,30,30),E.fillRect(784+w*30,30*_,30,30))}));s||(mr(b,t,!0),mr(M,t,!0),mr(g,t),mr(o,t),mr(l,t));let A=433;const R=()=>(A=Math.imul(48271,A)>>>0)/4294967296;for(let E=s?0:-100;E<(s?r:r+100);E+=100){const w=new xe,_=new xe,x=s?Math.min(r,E+100):E+100;w.userData.dir=n,w.userData.mid=E+50,i.add(w),w.add(_),ui(w,t,E,x,-5.4,0,5.4,0);const T=!s&&E>=100&&E<1400?Math.sign(hn(E+48,"up").k):0;for(const C of[-1,1]){const S=C*5.24;if(ui(w,o,E,x,C*5.3,-.02,C*27,s?-.24:-5.4),s){const P=w.children.length;ui(w,h,E,x,C*6.24,.2,C*6.38,2.7);const N=w.children[P].geometry.attributes.uv;for(let G=0;G<N.count;G++)N.setXY(G,N.getY(G),G%2*2.5);ui(w,g,E,x,C*6.38,2.68,C*6.38,2.74),ui(w,g,E,x,C*6.3,1.25,C*6.3,1.31)}else ui(w,l,E,x,C*27,-5.4,C*27,-73),C===T&&ui(w,o,E,x,C*7.4,4.53,C*23,-2.4);ui(w,v,E,x,S,s?0:.386,S,s?.94:.686,!0),C===T&&ui(w,y,E,x,C*5.82,0,C*7.4,4.54,!0)}for(let C=E;C<x;C+=2){const S=hn(C,n),P=(I,N,G,F=0)=>(I.position.set(S.x+N*Math.cos(S.heading),S.y+G,S.z+N*Math.sin(S.heading)),I.rotation.y=-S.heading+F,I);for(const I of[-1,1]){if(s&&C%6===0&&(P(W(_,g,0,0,0,.072,2.81,.072),I*6.31,1.41),C%30===0&&P(W(_,m,0,0,0,.15,.11,.14),I*6.31,2.82)),s&&C%10===0&&Math.abs(S.k)<.006&&(P(Pe(_,d,0,0,0,9.94,.91),I*5.16,.49,Math.PI*.5).scale.x=-I),s&&C%20===0&&(C<132||C>r-100||Math.abs(S.k)>.006&&S.k*I<0&&C%120<80)){const N=P(Pe(_,f,0,0,0,19.96,9),I*14,3.52,Math.PI*.5);N.rotation.order="YXZ",N.rotation.x=I*.81,P(W(_,g,0,0,0,6.2,.32,20),I*15,9.6),P(W(_,m,0,0,0,.29,.15,19.72),I*12.04,9.41),P(W(_,p,0,0,0,.29,9.6,.29),I*16,4.8)}if(C%4===0&&(P(W(_,g,0,0,0,.12,.84,.13),I*5.33,.4),C%8===0&&P(W(_,u,0,0,0,.106,.12,.088),I*5.3,.87)),Math.abs(S.k)>.006&&I*S.k<0&&C%12===0&&(P(W(_,g,0,0,0,.078,.66,.08),I*5.31,.86),P(Pe(_,b,0,0,0,1.19,.88),I*5.29,1.63,-I*.59).scale.x=-I),!s&&(I===T||I*S.k>.001||C%6===0)&&(C>70&&C<1430||I===1)){const N=(X,j,ot,dt)=>{const wt=I===T?4.53-(X-7.4)*.4442307692307692:-.02-(X-5.3)*.247926267281106,Vt=P(Pe(_,e,0,0,0,j*(ot?.68:.58),j),I*X,wt+j*.425,dt);Cu(Vt,ot)},G=R()<.16?2:R()<.34?1:0,F=(G===0?7:5)+R()*(G===0?11:6);N(10.7+R()*10.8,F,G,-I*(.26+.73*R())),N(8.1+R()*2.1,1.6+R()*4.4,R()<.25?2:0,-I*(.2+R()*.86))}!s&&(C===0||C===zi)&&P(W(_,p,0,0,0,.28,5.64,.32),I*5.06,2.82)}if(C===(s?20:0)||!s&&C===zi){if(s)for(const I of[-1,1])P(W(_,g,0,0,0,.26,5.64,.32),I*5.29,2.82);P(W(_,p,0,0,0,10.8,1.27,.32),0,5.55);for(const I of[-1,1])P(Pe(_,M,0,0,0,10.32,1.22),0,5.55,I>0?0:Math.PI).translateZ(.17)}if((C-8)%32===0){const I=(C-8)%64===0?-1:1;P(W(_,g,0,0,0,.113,7.8,.113),I*5.51,3.9),P(W(_,g,0,0,0,2.25,.092,.12),I*4.42,7.82),P(W(_,u,0,0,0,1.26,.11,.34),I*3.44,7.73);const N=S.x+I*3.44*Math.cos(S.heading),G=S.z+I*3.44*Math.sin(S.heading);ke(w,16758352,N,S.y+7.63,G,5.72,4.19,.65),ke(w,16773081,N,S.y+7.65,G,2.33,.38,1)}}Hn(_)}}class eM{constructor(){U(this,"scene",new Uc);U(this,"tracks",new Map);U(this,"track",new xe);U(this,"load",0);U(this,"surge",0);U(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));U(this,"camera",new nn(52,1,.09,260));U(this,"road",Kx());U(this,"wake",new Wx(this.scene,this.road.uniforms.grain.value));U(this,"trees",Ru());U(this,"drops",bu());U(this,"fog",new zr(oc,.009));U(this,"rally");U(this,"city",new Js().load(ce.venues[1].image));U(this,"midnight",new Bx(this.scene,this.road.uniforms.grain.value));U(this,"lamp",new z);U(this,"sky",new Js().load(ce.venues[3].image));this.city.colorSpace=this.sky.colorSpace=$e,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,n,s,r=!1){const a=n.direction==="rally";a&&!this.rally&&(this.rally=new jx,this.scene.add(this.rally.dust));const o=a||n.loop?n.direction:"up";this.tracks.get(o)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(o)??new xe,this.tracks.has(o)||(a?this.rally.build(this.track):tM(this.track,this.road,this.trees,o),this.tracks.set(o,this.track)),this.scene.add(this.track));const{root:l}=e,c=n.car,h=n.at,d=h.heading;l.parent!==this.scene&&this.scene.add(l);const f=this.camera,p=h.x+n.offset*Math.cos(d),v=h.z+n.offset*Math.sin(d),g=hn(n.progress+8,n.direction),m=n.driftAngle,u=a?d+n.headingError*.68+g.k*2.1+m*.16:d+n.headingError*.57+g.k*3.3;this.track.rotation.y=u,this.track.position.set(-p,-h.y,-v).applyAxisAngle(W0,u);for(const w of this.track.children){const _=Math.abs(w.userData.mid-n.position);w.visible=_<(a?190:292)||n.loop&&n.lapLength-_<292}l.position.set(0,.012,0),l.rotation.set(Math.atan(h.grade),u-d-n.headingError-m,0,"YXZ"),this.wake.draw(n,this.track,l.rotation.y,s,r),e.fitTires(c.spec.tireGeometry);const b=r?this.midnight.map:a?this.rally.sky:n.loop?this.city:this.sky;if(r&&!a){const w=Math.round((n.position-8)/32),_=hn(8+w*32,"up"),x=w%2===0?-3.44:3.44;this.lamp.set(_.x+x*Math.cos(_.heading)-p,_.y-h.y+7.73,_.z+x*Math.sin(_.heading)-v).applyAxisAngle(W0,u)}e.tick(c.distance,c.speed,c.accel,c.shifting,s,{night:r,lamp:r&&!a?this.lamp:void 0,steer:n.wheelAngle,wetness:n.weather===1?1:0,scenery:a?3:n.loop?2:1,panorama:b,lateral:n.lateral,brake:n.brake,drift:n.driftAngle,hit:n.contact>.76}),n.phase!=="running"||this.reduced.matches?this.load=this.surge=0:(this.load=gn.damp(this.load,gn.clamp(n.lateral/9.81,-1,1),5.8,s),this.surge=gn.damp(this.surge,gn.clamp(c.accel/9.81,-1,1),5.1,s)),f.aspect=innerWidth/innerHeight,f.fov=51+Math.min(7,c.speed*.156)+Math.max(0,1-f.aspect)*26;const y=(a?6.56:6.32)+Math.max(0,1-f.aspect)*3.8+this.surge*.24,M=Math.sign(n.offset)*gn.smoothstep(Math.abs(n.offset),a?4:2.45,a?5.6:3.9);f.position.set(-this.load*.22-M*1.04,(a?2.18:2.36)-h.grade*y-this.surge*.073,y),f.lookAt(this.load*.19+M*1.42,(a?1.14:.91)-Math.min(1,Math.max(0,(f.aspect-.62)*1.8))*1.74+g.grade*8,-8),f.rotateZ(this.load*.012),f.updateProjectionMatrix();const A=n.weather;if(this.scene.background=r?null:b,this.midnight.update(r,f,u,A,n.time),!r&&a?(b.repeat.set(Math.min(.93,.356*f.aspect),1.05),b.offset.set((1-b.repeat.x)*(.74+.25*Math.sin(u)),1-b.repeat.y-.23)):r||(b.repeat.set(Math.min(.89,.44*f.aspect),n.loop?1.79:1.08),b.offset.set((1-b.repeat.x)*(.5+.47*Math.sin(u)),1-b.repeat.y-(n.loop?.12:.11))),this.scene.backgroundIntensity=a?[1,.76,.88][A]:[1,.53,.9][A],this.fog.density=r?[.01,.016,.02][A]:[.009,.012,.015][A],this.fog.color.setHex(r?[1320777,1716562,4940937][A]:a?[11240832,8814214,10790058][A]:[oc,5531274,10202060][A]),this.rally&&(this.rally.dust.visible=!1,a)){this.rally.update(n,s,r);const w=this.rally.road.uniforms;w.mist.value.copy(this.fog.color),w.density.value=this.fog.density,w.weather.value=A,w.carYaw.value=l.rotation.y,w.brake.value=n.brake}this.trees.color.setHex(r?[1913439,1519698,5796258][A]:[5465754,4018550,10664674][A]);const R=this.road.uniforms,E=this.drops.material.uniforms;R.mist.value.copy(this.fog.color),R.density.value=this.fog.density,R.loop.value=+n.loop,R.len.value=n.lapLength,R.night.value=+r,R.weather.value=A,R.brakes.value=n.brake,R.axis.value.set(Math.cos(l.rotation.y),Math.sin(l.rotation.y)),this.drops.visible=A!==0,E.snow.value=A===2,E.time.value+=s,E.size.value=Math.min(2.1,t.getPixelRatio()*innerHeight/720),E.travel.value=c.distance,E.speed.value=c.speed/50,E.night.value=r,E.turn.value=this.load,t.render(this.scene,f)}}class nM{constructor(t,e){U(this,"renderer");U(this,"lookup");U(this,"scene",new Uc);U(this,"camera",new nn(32,1,.08,90));U(this,"mirror",new nn);U(this,"buffer",new ri(768,432));U(this,"ground");U(this,"model");U(this,"thumbnails",new Map(Object.entries(fu)));U(this,"thumbs",new ri(448,218));U(this,"wall",fe(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[n,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=$e,this.scene.background=this.wall,this.ground=new Ve(new Hi(130,130),new Fe({uniforms:{image:{value:this.buffer.texture},transform:{value:new Ae},tint:{value:new re},garage:{value:Xc},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${au}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,n=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,n,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const n=this.camera;n.clearViewOffset();const{width:s,height:r}=this.thumbs;n.aspect=s/r,n.fov=25,n.position.set(-5.98,2.13,3.8),n.lookAt(0,.618,0),n.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,l=o.getClearColor(new re).clone(),c=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,n),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),f=d.createImageData(s,r),p=s*4;for(let g=0;g<r;g++)f.data.set(a.subarray(g*p,(g+1)*p),(r-g-1)*p);d.putImageData(f,0,0);const v=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,v),this.scene.background=this.wall,this.ground.visible=!0,v}draw(t,e,n,s,r){this.use(t.id,t.tireGeometry,s,!1);const a=window.innerWidth,o=window.innerHeight,l=a/o,c=l<1.1,h=this.renderer,d=this.camera,f=Math.min(c?.707:1.33,l*(c?1.135:.832));d.fov=2*Math.atan(.5/(f*1.17))*180/Math.PI;const p=c?.5:.643,v=c?.325:r?.4:.383,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new z):new z(0,.671,0);g&&(m.y+=.09,m.z-=.085);const u=c?0:.27+.49*Math.cos(e)**4,b=(g?2.31:8.38-u)+Math.max(0,n-2.225)*.46;d.position.set(m.x-Math.sin(e)*b,g?m.y+.76+(n-2.225)*.62:n,m.z+Math.cos(e)*b),d.lookAt(m),d.setViewOffset(a,o,(.5-p)*a,(.5-v)*o,a,o),d.updateProjectionMatrix();const y=this.mirror;y.copy(d),y.position.y*=-1,y.lookAt(m.x,-m.y,m.z),y.setViewOffset(a,o,(.5-p)*a,(v-.5)*o,a,o),y.updateProjectionMatrix(),y.updateMatrixWorld();const M=this.ground.material.uniforms,A=this.model.root.children.find(R=>R instanceof xe&&R.position.z>0);M.axle.value=(A?.position.z??1.3)*this.model.root.scale.z,M.halfWidth.value=Math.abs(A?.position.x??.836)*this.model.root.scale.x,M.tint.value.set(t.color),M.transform.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,y),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function iM(){const i=fe(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((n,s)=>e.addColorStop(s/6,n)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let n=0;n<4;n++){const s=n*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let n=16;n<1024;n+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(n,59,72,16),t.fillStyle="#ffefac",t.fillRect(n+5,64,62,5)});return i.wrapS=Rn,i.repeat.x=60,Nt(16777215,i)}function sM(){const i=fe(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let n=-128;n<646;n+=12)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.moveTo(n,0),e.lineTo(n-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});i.wrapS=Rn,i.repeat.x=90;const t=Nt(16777215,i);return t.transparent=!0,t.depthWrite=!1,t}function Us(i,t,e){return Nt(16777215,fe(1024,160,n=>{n.fillStyle=e,n.fillRect(0,0,1024,160),n.fillStyle=t,n.fillRect(0,0,1024,7),n.fillRect(0,153,1024,7),n.textAlign="center",n.font="italic 900 102px Arial, sans-serif",n.shadowColor=t,n.shadowBlur=17,n.fillText(i,512,118,905),n.shadowBlur=0;for(let s=0;s<3;s++){n.beginPath();let r=24+s*18;n.moveTo(r,133),n.lineTo(r+31,29),n.lineTo(r+42,29),n.lineTo(r+11,133),n.fill()}}))}function rM(i){const t=new xe;i.add(t);const e=Nt(2175313),n=Nt(7835049),s=iM(),r=sM(),a=Nt(15137535),o=Nt(16723535),l=[Us("夜  走  會","#f4fcff","#2b30aa"),Us("AXION    TIRES","#fafcff","#c51a34"),Us("K  A  I  T  O","#56fff2","#061938"),Us("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(v=>Us(v+" M","#edffff","#086165")),h=[];for(const v of[-1,1]){const g=5.34*v;Pe(t,s,g,.495,-270,600,1.01).rotation.y=-v*Math.PI*.5,Pe(t,r,g+.05*v,1.528,-270,600,1.11).rotation.y=-v*Math.PI*.5;for(const m of[1,1.95])W(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const u=-15-m*24;if(W(t,e,g,.8+2.8,u,.123,7.2,.142),W(t,n,g-.068*v,3.6,u,.035,7.2,.08),W(t,e,g-.85*v,7.315,u,1.86,.096,.136).rotation.z=-v*.19,W(t,n,g-1.91*v,7.48,u,.934,.14,.262),W(t,a,g-1.91*v,7.394,u,.881,.051,.254),h.push(new z(g-1.91*v,7.25,u+.08)),m%3!==1&&(Pe(t,l[(m+(v>0?1:0))%4],g-.09*v,1.496,u+6,6.34,.93).rotation.y=-v*Math.PI*.5),m%4===1)for(let b=0;b<4;b++)W(t,o,g-.081*v,1.12,u+2.1+b*1.55,.052,.15,.48)}c.forEach((m,u)=>{Pe(t,m,g-.5*v,2.24,-100*(u+1),2.15,.528),W(t,e,g,1.665,-100*(u+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){W(t,e,6.46*v,8,m,1.08,16,1.7),W(t,n,6.46*v,8,m+.88,.675,16,.05),W(t,o,6.46*v,16.12,m,.207,.175,.207),W(t,a,6.46*v,8,m+.926,.088,16,.073);for(const u of[-1,1])for(let b=1;b<6;b++){const y=5.8*b,M=12.85-b*.616;W(t,n,6.47*v,M/2+2,m+y*u/2,.07,Math.hypot(M,y),.07).rotation.x=-u*Math.atan2(y,M)}}}for(const v of[-84,-226,-368])W(t,e,0,13.67,v,13,.667,1.12),W(t,n,0,13.51,v+.56,13,.263,.05);for(const v of[-1,1])W(t,e,v*5.1,3,-402,.35,6,.48);Pe(t,Us("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),Hn(t);const d=fe(128,128,v=>{const g=v.createRadialGradient(64,64,0,64,64,64);for(const[m,u]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,u);v.fillStyle=g,v.fillRect(0,0,128,128)}),f=Nt(16777215,d);f.transparent=!0,f.blending=Wa,f.depthWrite=!1,f.forceSinglePass=!0;const p=new xe;i.add(p);for(const v of h)Pe(p,f,v.x,v.y,v.z,5.15,4.6),Pe(p,f,v.x,v.y,v.z,8.715,.525);Hn(p)}function aM(i){const t=new Fe({uniforms:{noiseTex:{value:Wc()},reflectionMap:{value:i},surface:{value:0},mist:{value:new re},mirror:{value:new Ae},cars:{value:new Ee}},vertexShader:`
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
        // Underbody occlusion fades beyond the bumpers. A narrow second
        // lobe holds the sidewalls down even on bright lane paint.
        vec2 q=max(at-vec2(.715,1.645),0.);
        float footprint=1.-smoothstep(.065,.86,length(q*vec2(1.41,1.)));
        vec2 hub=(at-vec2(.79,1.34))*vec2(1.,.67);
        float tyre=1.-smoothstep(.115,.302,length(hub));
        return max(footprint*.94,tyre);
      }
      vec3 tail(vec2 p,float sheen){
        vec2 q=vec2((abs(p.x)-.617)*4.55,(p.y-3.08)*.62);
        float d=dot(q,q);
        float spread=.26*exp(-d*.69);
        float streak=exp(-dot(q*q,vec2(4.05,.24)));
        return vec3(.87,.007,.011)*smoothstep(2.13,2.68,p.y)*(spread+sheen*.46*streak);
      }
      float beam(vec2 p){
        float f=-p.y-1.9;
        vec2 q=vec2((abs(p.x)-.61)/max(.48,.743+.095*f), (f-4.1)*.147);
        float pool=1.-smoothstep(.12,1.52,dot(q,q));
        return pool*smoothstep(-.1,2.5,f)*(1.-smoothstep(8.,12.,f+.38*p.x));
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
        float rain=step(.5,surface)-step(1.5,surface);
        offset*=clamp(10./dist,.16,1.)*(1.-rain*.42);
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
          wet*=.15;
        }else if(surface>.5){
          color*=.62;
          wet=1.09;
        }else wet*=.34;
        float grazing=smoothstep(5.,26.,dist);
        color+=wet*refl*(.16+spark*.50+side*.44+grazing*.28);
        color+=(tail(car,wet)+tail(other,wet))*(.13+grain.g*.64+spark*.31);
        color+=vec3(.093,.139,.194)*(beam(car)+beam(other))*(.63+.72*grain.r);
        color*=1.-.989*max(contact(car),contact(other));
        gl_FragColor=vec4(mix(color,mist,smoothstep(31.,157.-surface*28.,dist)),1.);
        #include <colorspace_fragment>
      }`}),e=new Ve(new Hi(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const ll=(i,t,e)=>Math.min(e,Math.max(t,i)),Zi=-1.64,q0=matchMedia("(prefers-reduced-motion: reduce)").matches;class oM{constructor(t,e){U(this,"mountain");U(this,"renderer");U(this,"scene",new Uc);U(this,"studio");U(this,"camera",new nn(47,1,.14,240));U(this,"rear",new nn);U(this,"sky",new Ye);U(this,"drops",bu());U(this,"venue",-1);U(this,"rivalId",Fs.id);U(this,"player",Sa(Qn,this.sky));U(this,"rival",Sa(Fs,this.sky));U(this,"models",new Map([[Qn.id,this.player]]));U(this,"buffer",new ri(512,256,{depthBuffer:!0}));U(this,"road",aM(this.buffer.texture));U(this,"particles",new xe);U(this,"smoke",[]);U(this,"shake",0);U(this,"follow",0);U(this,"fov",0);U(this,"width",0);U(this,"height",0);U(this,"scale",1);U(this,"frame",0);U(this,"fpsTime",0);U(this,"fpsCount",0);U(this,"normalFrames",0);U(this,"quality","auto");U(this,"resized",!0);U(this,"elapsed",0);U(this,"lastPos",0);U(this,"mirrorFrame",-1);U(this,"aim",0);this.renderer=new P3({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new nM(this.renderer,s=>this.model(s)),this.scene.fog=new zr(4221347,.0082),this.sky.colorSpace=$e,this.sky.wrapT=this.sky.wrapS=Ni,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),rM(this.scene);const n=fe(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new ja(new kc({map:n,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??Sa(pn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[n,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(n);break}}return e}preview(t,e,n,s,r){this.resized&&this.resize(),this.studio.draw(t,e,n,s,r)}conditions(t){const{venue:e,weather:n}=t.conditions;this.venue!==e&&(this.venue=e,new tu().load(ce.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=Sa(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=n===2?"#929ebd":ce.venues[e].fog;this.scene.fog=new zr(s,.0082+n*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=n,this.drops.visible=n!==0,this.drops.material.uniforms.snow.value=n===2,this.scene.backgroundIntensity=[1,.69,.85][n],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,n=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const s=ll(Math.round(t*n*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((n,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;n.material.opacity=(1-r)*a.slip*.73,n.visible=n.material.opacity>.009,n.visible&&(n.position.set((s<7?Zi:-Zi)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),n.material.rotation+=e*(.55+s*.37),n.scale.setScalar(.7+r*1.67))})}renderPass(t,e,n,s=!1){this.prepare(e,n),this.mountain??(this.mountain=new eM),this.mountain.draw(this.renderer,this.player,t,e,s)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=ll(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const n=this.resized;return n&&this.resize(),n}render(t,e,n){const s=t.player,r=t.rival,a=this.prepare(e,n);this.elapsed+=e;const o=this.width/this.height<1.02,l=1-Math.exp(-e*4.25),c=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*l*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,l*3),this.fov+=((q0?0:c*.095+Math.max(0,s.accel)*.006)-this.fov)*l,this.aim+=(ll((r.distance-s.distance)/8,-1,1)-this.aim)*l;const h=this.follow,d=this.camera,f=d.aspect,p=Math.min(1.16,f*(o?.688:.655))*(1-this.fov);d.fov=2*Math.atan(.5/p)*180/Math.PI;const g=(o?.27:.342)*(1-h)+.012*h,m=o?.31:.374,u=1.586+.238*h+(q0?0:this.shake),b=p/f,y=o?4.85:4.4;d.position.set(Zi-(o?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,u,-s.distance+2.2+y+h*.77),d.rotation.set(0,-g,0);const M=o?.38:.353,A=m+b*.044+(o?.157:.105)*h;d.setViewOffset(this.width,this.height,(.5-A)*this.width,(.5-M)*this.height,this.width,this.height),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*f/1.5+.1),1/(M+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Zi,0,-s.distance),this.rival.root.position.set(-Zi,0,-r.distance),this.player.fitTires(s.spec.tireGeometry),this.rival.fitTires(r.spec.tireGeometry),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory}),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const R=this.road.material.uniforms;R.cars.value.set(Zi,-s.distance,-Zi,-r.distance);const E=this.drops.material.uniforms;if(E.time.value=this.elapsed,E.speed.value=c,E.travel.value=s.distance,E.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,a||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:n?1:4)){this.mirrorFrame=this.frame;const w=this.rear;w.copy(d),w.position.y*=-1,w.setViewOffset(this.width,this.height,(.5-A)*this.width,(M-.5)*this.height,this.width,this.height),w.updateProjectionMatrix(),w.updateMatrixWorld(),R.mirror.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,w),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,d)}}const $0=i=>Math.min(1,Math.max(0,i));class lM{constructor(t){U(this,"b");U(this,"keys",new Set);U(this,"left",-1);U(this,"right",-1);U(this,"gas",0);U(this,"pedal",0);U(this,"change",0);U(this,"shiftClutch",0);U(this,"originX",0);U(this,"originY",0);U(this,"rightY",0);U(this,"moved",!1);U(this,"span",100);U(this,"starting",!1);U(this,"changed",!1);this.b=t;const e=B("#left"),n=B("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=$0(1-a/(this.span*.86))}),n.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(n,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),n.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=$0((this.starting?.57:1)+r/this.span*1.45))});for(const s of[n,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const n=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,n),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const Li=ze.tireWidth.filter(i=>i.id!=="stock"),cl=i=>{const t=Yn({...nt.tuning,tireWidth:i},pn(nt.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},Y0=()=>ze.tireWidth.some(i=>i.id===nt.tuning.tireWidth)?nt.tuning.tireWidth:"stock";function cM(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${Li.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function hM(i){const t=document.querySelector(".width-panel");if(!t)return;let e=Y0();const n=cl("stock"),s=Li.map(({id:o,widthMm:l})=>({id:o,widthMm:l}));s.some(o=>o.widthMm===n)||(s.push({id:"stock",widthMm:n}),s.sort((o,l)=>o.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=pn(nt.car),l=Yn(nt.tuning,o),c=Yn({...nt.tuning,tireWidth:e},o),h=cl(e);r.value=String(s.findIndex(v=>v.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+n+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Vs.map(v=>{const g=Xs(l,v),m=Xs(c,v),u=g?(m/g-1)*100:0,b=Math.abs(u)<.05?"±0.0%":`${u>0?"+":""}${u.toFixed(1)}%`;return`<div><b>${v.name}</b><span>100 → ${(100+u).toFixed(1)}</span><strong class="${u>.05?"up":u<-.05?"down":""}">${b}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=Li[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=Li.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===Y0(),f.textContent=f.disabled?"装着中":"無料で適用";const p=t.closest("#sheet")?.querySelector('button[value="test"]');p&&(p.textContent=f.disabled?"試走":"適用して試走",p.dataset.width=f.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const l=o.target.closest("button");if(!l)return;const c=cl(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...Li].reverse().find(h=>h.widthMm<c)?.id??Li[0].id),l.hasAttribute("data-width-plus")&&(e=Li.find(h=>h.widthMm>c)?.id??Li.at(-1).id),l.hasAttribute("data-width-apply")){i(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const Pi=i=>"¥"+i.toLocaleString("ja-JP"),Pu={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},dM=i=>i.length?i.map(t=>Pu[t]).join(" / "):"変速なし",j0={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},uM={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class fM{constructor(t){U(this,"actions");U(this,"bg",B("#overlay"));U(this,"sheet",B("#sheet"));U(this,"tab","settings");U(this,"cat","engine");U(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const n=e.target.closest("button");if(!n||n.disabled)return;const[s,r]=n.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="manga")return Va("drag",!0);if(s==="test")return n.dataset.width&&_o("tireWidth",n.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Zt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){_c(s==="story"),t.restart(),qt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(Tn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!Tn()&&(nt[s]=Number(r),vn(),t.rebuild()),s==="mode"&&!o&&(nt.mode=r,vn(),t.rebuild()),s==="quality"&&(nt.quality=r,vn(),t.rebuild()),s==="lettering"&&Object.hasOwn(Ga,r)&&(nt.lettering=r,vn()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!o&&(_o(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),n=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys(gr).map(l=>`<button value="mode:${l}" ${n?"disabled":""} ${s(nt.mode,l)}>${gr[l].name}</button>`).join(""),a=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(nt.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${n?"モード変更はリトライ後にできます。":gr[nt.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>擬音表示</label><div class="options">${Object.entries(Ga).map(([l,c])=>`<button value="lettering:${l}" ${s(nt.lettering,l)}>${c}</button>`).join("")}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${nt.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${n?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${n?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(j0).map(l=>`<button value="tab:${l}" ${s(t,l)} ${n&&(l==="parts"||l==="track")?"disabled":""}>${j0[l]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':n?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&qt&&!n?'<button value="test">試走</button>':""}<button class="primary" value="close">${n?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!n&&hM(l=>{const h=B("#sheet .content").scrollTop;_o("tireWidth",l),this.actions.rebuild(),this.open("parts"),B("#sheet .content").scrollTop=h})}story(){const t=hd(),e=ce.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span>${qt?'<button value="manga" id="readDrag">漫画を読む</button>':""}<button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${ce.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+ce.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?ce.venues[e.venue].name+"　/　"+ce.weather[e.weather].name+"　　VS　"+e.driver+"　"+pn(e.rival).name:"全8章クリア　/　所有 "+nt.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${ce.stages.map((n,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${qt?'<div class="carName"><b>'+pn(nt.car).name+"　/　所有 "+nt.collection.length+" 台</b><strong>所持金 "+Pi(nt.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+Pi(e.bonus)+"</b></div>":""}
        ${qt&&e&&!ns()?"<small>おすすめ　"+pn(e.pick).name+"　"+(mi(e.pick)?"所有済み":Pi(Di(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${qt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(ns()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`,qt&&Va("drag")}track(){const{venue:t,weather:e}=this.actions.race().conditions,n=Tn()?"disabled":"";return`<div class="venues">${ce.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+n+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${ce.weather.map((s,r)=>"<button "+n+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${Tn()?"この章ではコースと天候が固定されます。 ":""}${ce.weather[e].help}　${ce.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,n=pn(nt.car),s=ze.tires.find(c=>c.id===nt.tuning.tires)??ze.tires[0],r=c=>{const h=Yn({...nt.tuning,tires:c.id},n).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=c=>{const h=Yn({...nt.tuning,tires:c},n),d=Yn({...nt.tuning,tires:"stock",tireWidth:"stock"},n);return'<small class="tire-scores">純正比　'+ce.weather.map(f=>{const p=Math.round(100*h.grip*Xs(h,f)/(d.grip*Xs(d,f)));return f.name+' <em class="'+(p>100?"plus":p<100?"minus":"")+'">'+p+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?n.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${qt?Pi(nt.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${sd(e)} Nm　<strong>${Qa(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${n.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${rd.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${uM[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+cM():l+`<div class="stock">${ze[t].map(c=>{const h=pd(t,c.id),d=nt.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?a(c.id):""}</span><button value="part:${c.id}" ${d||!h&&nt.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+Pi(c.price)}</button></div>`}).join("")}</div>`}result(t,e,n){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Zt?"試走結果　／　賞金・章・本番の記録は変わりません":qt?(kn?"「"+kn.title+"」クリア　初回ボーナス "+Pi(kn.bonus)+" 込み":Tn()?.goal??"全章クリア")+"　所持金 "+Pi(nt.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${gr[nt.mode].name}</span>
       <span class="cash">${Zt?"試走":qt?"＋"+Pi(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${ki(t.finishTime)} <small>s</small></strong><div><span>${e?(Zt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+ki(s)+" s":Zt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?ki(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?ki(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":ki(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Pu[t.launchGrade]}</b></div>
        <div>シフト <b>${dM(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${n?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Zt?'<button value="official">本番に戻る</button>':'<button value="'+(qt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${qt&&!Zt?'<button value="story" class="primary">'+(kn?Tn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Zt?'<button class="primary" value="retry">再試走　↻</button>':!qt||!kn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`;const a=kn??Tn();if(qt&&!Zt&&a){const{mode:o,player:l}=this.actions.race(),c=!kn&&!ns(),h=ef(ce.stages.indexOf(a),{...t,mode:o,launchSlip:l.launchSlip,launchRpm:l.launchRpm,optimalRpm:l.spec.optimalRpm},c?{name:pn(a.pick).name,cost:Di(a.pick),cash:nt.cash,owned:mi(a.pick)}:void 0),d=h.action==="ending"?"story":h.action;xd(B("#sheet .advice"),h,()=>B("#sheet footer [value="+d+"]").click())}}}const Ke=(i,t=1)=>Number.isFinite(i)?Math.max(0,Math.min(t,i)):0;function hl(i){const t=i?.displacement??2e3,e=(i?.redline??7500)<6e3,n=Ke((t-1200)/4e3),s=i?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(i?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+n*.095,.29-n*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*n,turbo:e?0:1,grit:e?.1:.049+n*.029}}class pM{constructor(){U(this,"ctx");U(this,"master");U(this,"drive");U(this,"tone");U(this,"engine",[]);U(this,"engineGains",[]);U(this,"rival");U(this,"rivalGain");U(this,"road");U(this,"roadFilter");U(this,"tirePan");U(this,"howl");U(this,"howlFilter");U(this,"tire");U(this,"tireFilter");U(this,"gravel");U(this,"grit");U(this,"gravelFilter");U(this,"intake");U(this,"intakeFilter");U(this,"timbre",hl());U(this,"currentSpec");U(this,"lastThrottle",0);U(this,"lastBoost",0);U(this,"lastVent",-10);U(this,"raceGains",[]);U(this,"turbo");U(this,"turboGain");U(this,"noise");U(this,"muted",!1);U(this,"paused",!1);U(this,"lastShift",!1);U(this,"lastPop",-10);U(this,"persistent",[]);U(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=20,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,e.connect(n).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let X=0;X<o.length;X++){const j=X*2/(o.length-1)-1;o[X]=Math.tanh(j*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=this.timbre.gains;for(let X=0;X<l.length;X++){const j=t.createOscillator(),ot=t.createGain();j.type=l[X],j.frequency.value=30,ot.gain.value=c[X],j.detune.value=[0,0,-1.8,1.3,-3.2][X],j.connect(ot).connect(a),j.start(),this.engine.push(j),this.engineGains.push(ot)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let f=2463534242;for(let X=0;X<d.length;X++)f^=f<<13,f^=f>>>17,f^=f<<5,d[X]=(f>>>0)/2147483648-1;this.noise=h;const p=t.createBuffer(1,d.length,t.sampleRate),v=p.getChannelData(0);for(let X=80;X<d.length-70;){const j=d[X];for(let ot=0;ot<70;ot++){const dt=1-ot/70;v[X+ot]=j*dt*dt*(.48*d[X+ot]+.52*Math.sin(ot*.29))}X+=Math.floor((.002+(1+d[X-2])*.003)*t.sampleRate)}const g=(X=h,j=0)=>{const ot=t.createBufferSource();return ot.buffer=X,ot.loop=!0,ot.start(0,j),this.persistent.push(ot),ot},m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=350,this.roadFilter=m;const u=t.createGain();u.gain.value=0,this.road=u,g().connect(m).connect(u).connect(e);const b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=1750,b.Q.value=1.45,this.tireFilter=b;const y=t.createGain();y.gain.value=0,this.tire=y;const M=g(h,.65),A=t.createStereoPanner?.();A&&(this.tirePan=A,A.connect(e),this.persistent.push(A)),M.connect(b).connect(y).connect(A??e);const R=this.howl=t.createGain();R.gain.value=0;const E=this.howlFilter=t.createBiquadFilter();E.type="bandpass",E.Q.value=13,M.connect(E).connect(R).connect(A??e),this.persistent.push(R,E);const w=this.grit=g(p),_=this.gravel=t.createGain(),x=this.gravelFilter=t.createBiquadFilter();x.type="lowpass",x.Q.value=.5,_.gain.value=0,w.connect(x).connect(_).connect(A??e);const T=this.intake=t.createGain(),C=this.intakeFilter=t.createBiquadFilter();C.type="bandpass",C.Q.value=1.15,T.gain.value=0,g(h,1.32).connect(C).connect(T).connect(e);const S=t.createOscillator();S.type="sine",S.frequency.value=600;const P=t.createGain();P.gain.value=0,S.connect(P).connect(e),S.start(),this.turbo=S,this.turboGain=P;const I=t.createOscillator();I.type="triangle";const N=t.createBiquadFilter();N.type="lowpass",N.frequency.value=700;const G=t.createGain();G.gain.value=0;const F=t.createStereoPanner?.();F&&(F.pan.value=.4,F.connect(e),this.persistent.push(F)),I.connect(N).connect(G).connect(F??e),I.start(),this.rival=I,this.rivalGain=G,this.raceGains=[s,u,y,P,G,T,_,R],this.persistent.push(T,C,_,x,e,n,s,r,a,m,u,b,y,S,P,I,N,G)}target(t,e,n=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=hl(t.spec),this.engineGains.forEach(({gain:S},P)=>this.target(S,this.timbre.gains[P],.018)));const e=Ke(t.rpm,1e4),n=Ke(t.speed,120),s=t.stalled?0:Ke(t.throttle),r=this.timbre.turbo*Ke(t.boost),a=Ke(t.slip),o=t.slow?.72:1,l=Math.max(12,e/60)*o;for(let S=0;S<this.engine.length;S++)this.target(this.engine[S].frequency,l*this.timbre.orders[S],.032);const c=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+c*.5)*(t.slow?.8:1),t.shifting?.02:.045),this.target(this.tone.frequency,340+(e*.2+c*740)*this.timbre.cutoff,.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*o),this.target(this.intake.gain,this.timbre.grit*c*(.36+Ke(e/6600)*.64));const h=t.pass,d=Ke(h?.weather??t.weather??0,2),f=d===1,p=d===2,v=Ke(h?.brake??0),g=Ke(Math.abs(h?.lateral??0)/10),m=Ke(h?.slide??0),u=Ke(Math.abs(h?.drift??0)/.3),b=!!h?.gravel,y=Ke(n/22),M=n*.0023*(1+v*.16)*(f?1.36:p?.75:1);this.target(this.road.gain,Math.min(.22,M)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+n*13+v*150+(f?850:p?-140:0)),.12);const A=Math.max(a,Math.max(0,g-.22)*.46+m*.87);this.target(this.tireFilter.frequency,(b?740:1120)+y*330+A*235,.065),this.target(this.tire.gain,Math.min(1,A)*(b?.075:p?.094:.155),.04),this.tirePan&&this.target(this.tirePan.pan,-Math.sign(h?.lateral??0)*g*.59,.074);const R=Ke((A-.052)*1.43),E=26*Math.sin(this.ctx.currentTime*42)*R;this.target(this.howlFilter.frequency,(715+y*190+R*224+E)*o,.021),this.target(this.howl.gain,R*(b?.009:p?.022:f?.062:.137),.033),b&&(this.target(this.grit.playbackRate,o*(.48+Ke(n/38)*.88),.12),this.target(this.gravelFilter.frequency,(p?1250:f?1710:2230)+y*565+u*510,.09));const w=Math.min(.31,y*.125+a*.07+u*.16+m*.055);this.target(this.gravel.gain,b?w*(p?.69:f?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*o,.1),this.target(this.turboGain.gain,r*c*.016,.07);const _=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,Ke(t.rivalRpm,1e4)/30)*o,.09),this.target(this.rivalGain.gain,h||t.stalled?0:.12/(1+_*.075),.12);const x=t.shifting&&!this.lastShift,T=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,C=Math.max(this.lastBoost,r);(x||T)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(C>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+C*.155,.052+.145*C,1720+C*1150,620+C*210)),(x||e>4600)&&this.pop(x?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}impact(t){if(!this.ctx||this.paused||this.muted)return;const e=Ke(t/31);this.hiss(.14,.28+e*.56,275,67),this.hiss(.22,.053+e*.128,3460,540)}hiss(t,e,n,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=r.createGain();c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(e,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),l.disconnect(),c.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,n=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!n)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((a,o)=>{const l=e.currentTime+o*r*.78,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.value=a,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(t==="click"?.035:n?.088:.14,l+.008),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(h).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),h.disconnect()},c.start(l),c.stop(l+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=hl(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function mM(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.update().catch(()=>{})})}).catch(i=>console.warn("Offline support could not be registered:",i))})}mM();r_();const jc=B("#track"),ye=new pM;let oe=new pc(nt.mode,nt.tuning,nt.car,is());const ni=new a_;function gM(){try{return new oM(jc,nt.quality)}catch(i){throw B("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',i}}const Zn=gM();let lc=0,Br=performance.now(),za=0,Ba=0,cc=3,Hs=null,ho=!1,Ta=0;const Jn=new u_(Zn,()=>{cs(),dn.active&&dn.reset()},()=>ye.beep("click"),Lu);function Kc(i){oe.phase!=="staged"||Jn.opened||(xn.clear(),ye.unlock(),ye.pause(!0),Jn.open(!1,i,dn.active))}B("#cars").onclick=()=>Zt?Zc(!0):Kc();const ls=new Q_(Ii,(i,t,e)=>{ls.close(),xn.clear(),ye.unlock(),ye.pause(!0),Jn.open(!1,t,!1,{index:i,finish:n=>{n&&wf(i,n),e()}})}),Qe=new fM({trial:Lu,endTrial:Zc,home:uo,cars:Kc,race:()=>oe,restart:cs,close:Qc,mute:fo,config:hs,rebuild:Iu});B("#story").onclick=()=>{if(Zt)return Zc(!1);hs(),Qe.story()};B("#conditions").onclick=()=>{hs(),Qe.open("track")};const xn=new lM({race:()=>oe,blocked:()=>ls.active||ho||dn.active||Jn.opened||Qe.showing!=="none"||oe.phase==="finished",unlock:()=>ye.unlock(),start:()=>{cc=3,oe.start(),ye.beep("count")},menu:()=>{Qe.showing==="none"?hs():Qe.showing==="menu"&&Qc()},retry:cs,sound:fo}),dn=new xx(Zn,ye,{tune:()=>{B("#overlay").classList.add("pass-parts"),ye.pause(!0),Qe.open("parts")},cars:()=>Kc(),exit:uo,sound:fo});function hc(i){Jn.opened||dn.active||Qe.showing!=="none"||oe.phase!=="staged"||(xn.clear(),dn.open(i))}B("#home").onclick=uo;B("#mountain").onclick=()=>hc("up");function Lu(){if(!qt||Zt)return;Rr(!0);const i=B("#overlay").classList.contains("pass-parts");cs(),dn.active&&!i&&dn.reset()}function Zc(i){Zt&&(Rr(!1),cs(),i&&(ye.pause(!0),Qe.open("parts")))}function uo(){Rr(!1),cs(),xn.clear(),ye.pause(!0),ls.open()}function Ii(i,t="up"){ls.close(),_c(i==="drag"||i==="road"||i==="rally"),qt&&vn(),Zn.setQuality(nt.quality),Jc(),cs(),i==="rally"||i==="practiceRally"?hc("rally"):i==="road"||i==="practiceRoad"?hc(t):i==="drag"&&(Zn.render(oe,0,!1),hs(),Qe.story())}function Jc(){ye.mute(nt.muted),B("#sound").innerHTML=Za(nt.muted),B("#sound").setAttribute("aria-label",nt.muted?"音をオン":"音をオフ")}function fo(){ye.unlock(),nt.muted=!nt.muted,vn(),Jc(),nt.muted||ye.beep("click"),B("#sound").blur()}function Iu(){Zn.select(nt.car),Zn.setQuality(nt.quality),oe.phase==="staged"&&(oe=new pc(nt.mode,nt.tuning,nt.car,is()),Zn.conditions(oe),ni.reset(nt.mode,no()),ni.update(oe,xn.read()))}function cs(){xn.clear(),oe=new pc(nt.mode,nt.tuning,nt.car,is()),Zn.select(nt.car),Zn.conditions(oe),lc=0,Hs=null,Ba=0,ni.reset(nt.mode,no()),Qc(),ni.update(oe,xn.read())}function hs(){oe.phase==="finished"||Qe.showing!=="none"||(xn.clear(),ye.pause(!0),Qe.open())}function Qc(){xn.clear(),Qe.hide(),ye.pause(!1),B("#overlay").classList.contains("pass-parts")&&(B("#overlay").classList.remove("pass-parts"),dn.reset()),B("#settings").blur(),Br=performance.now(),za=0}B("#settings").onclick=()=>{ye.unlock(),ye.beep("click"),hs()};B("#sound").onclick=fo;Jc();Iu();ls.open();function Du(){if(bd()||dn.active||Jn.opened||Qe.showing!=="none"||oe.phase!=="staged")return;const i=location.hash;if(["#rally","#rallystory","#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(i)){i==="#title"?uo():i==="#story"?Ii("drag"):i==="#roadstory"?Ii("road"):i==="#rally"?Ii("practiceRally"):i==="#rallystory"?Ii("rally"):i==="#drag"?Ii("practiceDrag"):Ii("practiceRoad",i==="#east"?"east":i==="#circuit"?"bay":i==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||Jn.opened||Qe.showing!=="none"||oe.phase!=="staged"||(Ii("practiceDrag"),xn.clear(),ye.pause(!0),Jn.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",Du);window.addEventListener("hashchange",Du);function po(){if(dn.active){dn.pause();return}xn.clear(),(oe.phase==="racing"||oe.phase==="countdown")&&hs()}document.addEventListener("visibilitychange",()=>{document.hidden?(po(),ye.pause(!0)):(Br=performance.now(),ye.pause(ls.active||dn.paused||Jn.opened||Qe.showing!=="none"))});window.addEventListener("blur",po);window.matchMedia("(orientation: portrait)").addEventListener("change",po);jc.addEventListener("webglcontextlost",i=>{i.preventDefault(),ho=!0,po()});jc.addEventListener("webglcontextrestored",()=>{ho=!1,Br=performance.now(),Zn.setQuality(nt.quality)});function vM(i){if(i.car!=="rival")switch(i.type){case"green":ye.beep("go");break;case"shift":ni.flash(i.grade==="OVERREV"?"OVER REV":i.grade==="EARLY"?"EARLY SHIFT":i.grade+" SHIFT",i.grade==="PERFECT"||i.grade==="GOOD");break;case"miss":ni.flash("SHIFT MISS",!1);break;case"stall":ni.flash("STALL",!1);break;case"restart":ni.flash("RESTART");break;case"overrev":oe.phase==="racing"&&ni.flash("OVER REV",!1);break;case"finish":oe.result&&!Hs&&(Hs=Sf(oe.result));break}}const Ea=1/120;function Uu(i){requestAnimationFrame(Uu);const t=Math.min(.25,Math.max(0,(i-Br)/1e3));if(Br=i,bd()||ls.active||ho||document.hidden||Qe.showing!=="none")return;if(Jn.opened){Jn.draw();return}if(dn.active){dn.frame(t);return}const e=!!oe.result,n=oe.phase!=="staged";for(Ba+=t*(e?.24:1);Ba>=Ea;){oe.step(Ea,xn.sample());for(const l of oe.events)vM(l);oe.phase==="countdown"&&Math.ceil(-oe.time)<cc&&(cc--,ye.beep("count")),Ba-=Ea}if(oe.result&&Hs&&(lc+=t,lc>=1.25)){xn.clear(),ye.pause(!0),ye.beep(oe.result.victory?"win":"lose");for(let l=0;l<1200&&oe.result.rivalTime===null;l++)oe.step(Ea);Qe.result(oe.result,Hs.best,Hs.saved);return}const s=xn.read(),r=oe.player,a=oe.rival;Ta+=t;const o=n||s.clutch>0||s.throttle>0?1/60:1/20;(Ta>=o-3e-4||za===0)&&(Ta=Math.min(o,Math.max(0,Ta-o)),ni.update(oe,s),Zn.render(oe,Math.min(.12,(i-za)*.001),n),za=i,ye.update({spec:r.spec,weather:oe.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame(Uu);
