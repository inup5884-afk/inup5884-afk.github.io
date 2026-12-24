var k1=Object.defineProperty;var D1=(n,t,e)=>t in n?k1(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var P=(n,t,e)=>D1(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const U1=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],N1=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],k0=U1,D0=N1;function Cf(n,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(n.minDrift??0)&&(n.limit===null||t.total<=n.limit)&&(n.maxHits===null||t.hits<=n.maxHits)}const F1={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},O1=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],z1={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},B1="shiden",G1=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],Lf={rewards:F1,venues:O1,prices:z1,starter:B1,stages:G1},H1={crew:"./comic/crew.webp",after:"./comic/after.webp",pit:"./comic/pit.webp",motion:"./comic/motion.webp",cast:"./comic/cast.webp",bay:"./comic/bay.webp",pass:"./comic/pass.webp",detail:"./comic/detail.webp",flag:"./comic/flag.webp"},Ih={crew:["brother","dealer","foreman","timekeeper","wrench","navigator","downcast","helmet","brothers"],after:["cans","gloves","lot","dial","pedals","burnout","guardrail","slip","sideways"],pit:["window","exhibit","ticket","camera","radio","timing","coffee","sketch","driver"],motion:["study","hairpin","highfive","listen","call","drawing","start","photo","powder"],cast:["yu","rei","shige","nao","mitsu","natsu","rival","eyes","laugh"],bay:["shop","port","classic","ninety","show","alpine","factory","grid","dawn"],pass:["ridge","down","circuit","mist","esses","frost","dirt","puddle","white"],detail:["key","ignition","book","rpm","shift","rubber","watch","wheel","pencil"],flag:["launch","line","return","spray","summit","flag","note","tracks","pair"]},Pf=new Map;for(const n of Object.keys(Ih))Ih[n].forEach((t,e)=>Pf.set(t,{sheet:n,index:e}));const V1={shop:"key",book:"pencil",dirt:"note"},W1=[[["shop",`閉店まで、あと五分。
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
今度は俺が追いかける番だ。`]]],$1=[[["book",`助手席の記録帳に、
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
ほら、あの店に灯りがついた。`]]],X1=[[["dirt",`夕凪林道、開通初日。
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
右って、ちゃんと言ってよね。`]]],Mn={drag:{name:"ゼロヨン編",stages:Lf.stages,pages:W1},road:{name:"峠・サーキット編",stages:D0,pages:$1},rally:{name:"ラリー編",stages:k0,pages:X1}},If={ユウ:["brother","rival","yu"],レイ:["dealer","window","rei"],シゲ:["foreman","shige","sketch"],ナオ:["timekeeper","radio","nao"],ミツ:["wrench","mitsu","coffee"],ナツ:["navigator","call","drawing"]},kf={drag:[[`いつの間に、俺の背中を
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
次は座る場所を入れ替えよう。`]]};function Df(n,t){const e=Mn[n].stages[t].driver,[,,i,s,r]=kf[n][t];return[i,s,If[e][2],e,r]}function Ec(n,t,e,i,s){const r=Mn[n].stages[t].driver,[a,o]=If[r],[l,c]=kf[n][t],[h,d,u]=i;return{route:n,chapter:t,action:e,opening:[h,d,a,r,u||(e==="ending"?l:c)],driving:[s[0],s[1],o,r,s[2]],memory:Df(n,t)}}const Wi=n=>n>0&&n<.001?"0.001秒未満":n.toFixed(3)+"秒";function q1(n,t,e){const i=Mn.drag.stages[n],{victory:s,finishTime:r,rivalTime:a}=t,o=a===null?"ゴールの先で待つ。":r===a?"同着。判定は俺の勝ち。":Wi(Math.abs(r-a))+(s?"のリード。":"届かなかった。"),l=[s?"line":"downcast","400m、"+Wi(r)+`。
`+o,""];if(e){const c=Math.max(0,e.cost-e.cash),h=e.owned?`この車なら持ってるね。
車種選択で乗り換えよう。`:c?"あと"+c.toLocaleString("ja-JP")+`円。
今の車でも賞金を稼げるよ。`:`今の所持金で手が届くよ。
車種選択で見てみよう。`;return Ec("drag",n,"pick",["lot",(s?"勝負には勝った。":"タイムは"+Wi(r)+"。")+`
でも、車が条件と違う。`,`次の条件を見てみよう。
「`+i.goal+"」だよ。"],["ignition",`条件に合う一台。
`+e.name,h])}return Ec("drag",n,s?"ending":"retry",l,Y1(t,i.weather))}function Y1(n,t){const e=n.shiftGrades,i=n.optimalRpm.toLocaleString("ja-JP")+"回転",s=r=>"変速の記録、"+(e.indexOf(r)+1)+"回目。";return e.length?e.includes("MISS")?["pedals",s("MISS")+`
ギアが入らなかった。`,`クラッチを奥まで踏んでから
ギアを入れてみよう。`]:n.reaction!==null&&n.reaction>.55?["launch",`青から動き出すまでに
`+Wi(n.reaction)+"かかった。",n.mode==="beginner"?`カウント中から踏んでおこう。
青で自動発進するよ。`:`回転を上げて待とう。
青でクラッチをつないで。`]:n.launchSlip>.68&&(t||n.mode!=="beginner")?["burnout",`発進の一瞬、タイヤが空転。
回転だけが先に上がった。`,t===2?`雪なら細めの冬タイヤ。
まずは幅を一段絞ってみて。`:t===1?`雨なら溝の深いタイヤで。
水の逃げ道を作ろう。`:`クラッチを少しずつ戻そう。
タイヤが食いつくまで待って。`]:e.includes("OVERREV")?["dial",s("OVERREV")+`
回転計の針が赤に入った。`,`赤まで引っ張らずに、
`+i+"で次の段へ。"]:e.includes("EARLY")?["dial",s("EARLY")+`
回転が上がりきっていない。`,`あと少しだけ待って。
目安は`+i+"だよ。"]:n.launchRpm<2600?["pedals",`発進したときの回転数は
`+Math.round(n.launchRpm).toLocaleString("ja-JP")+"回転。",`青の前から回転を上げて、
出だしで差をつけよう。`]:e.every(r=>r==="PERFECT")?["gloves","変速は全"+e.length+`回、
すべて狙いどおりだった。`,n.victory?`その手の感覚を覚えておこう。
次も今のリズムで。`:`変速は文句なし。次は車だ。
軽量化で加速を稼ごう。`]:["dial",`水色の目印は、
`+i+"のところだ。",`針が目印と重なる瞬間に
次のギアに入れてみよう。`]:["shift",`ギアは一速のまま。
変速の記録がひとつもない。`,n.mode==="beginner"?`水色の目印で左をタップ。
キーボードなら上矢印だ。`:`水色の目印まで回ったら、
左のパッドを上に払おう。`]}function Z1(n,t,e){const i=Mn[n].stages[t],s=Cf(i,e),r=n==="rally",a=Math.floor(e.driftPoints),o=Math.max(0,(i.minDrift??0)-a),l=i.limit===null?0:Math.max(0,e.total-i.limit),c=i.maxHits!==null&&e.hits>i.maxHits,h="公式記録、"+Wi(e.total)+"。",d=o?"ドリフトはあと"+o+"点。":c?"接触は"+e.hits+"回。上限は"+i.maxHits+"回。":l?"目標まであと"+Wi(l)+"。":r?"ドリフトは"+a+"点。":e.hits?"接触は"+e.hits+"回。":"接触は一度もなかった。";let u;if(o)u=["sideways",a+"点。目標は"+i.minDrift+`点。
サイドを引くのは一瞬だ。`,`砂利で車が横を向いたら、
逆に切ってアクセルを踏んで！`];else if(c||e.hits&&l)u=["guardrail","接触"+e.hits+"回で、"+e.hits*3+`秒加算。
タイムの欄を見直した。`,i.direction==="down"?`下りは思ったより止まらない。
赤い表示の手前で減速しよう。`:`曲がる前に減速を済ませよう。
出口が見えたら踏み直して。`];else if(r&&e.driftPoints>0)u=["sideways",`ドリフトで縮めた時間は
`+Wi(e.driftBonus)+"だった。",l?`点は足りてる。出口に向けて
早めにまっすぐ戻してみて。`:`横を向けて逆に切る。
出口で踏める角度を覚えてね。`];else if(r)u=["wheel",`初めての林道を走り切った。
今度は砂利を味方につけたい。`,`次はカーブで一瞬サイドを。
流れたら逆に切って加速だよ。`];else if(i.direction==="east"||i.direction==="bay"){const[p,b]=e.splits;u=["slip",p&&b?"一周目　"+Wi(p)+`
二周目　`+Wi(b-p):`二周を終えて、
計時表をもう一度開いた。`,i.direction==="east"?`Ｓ字は二つ先の出口を見よう。
ひとつ目で欲張らない。`:`直線の終わりで減速して、
出口で早く踏み直そう。`]}else u=[i.weather===2?"frost":i.weather===1?"mist":i.direction==="down"?"down":"ridge",`今日の最高速度は
時速`+Math.round(e.vmax*3.6)+"キロ。",i.weather===2?`雪の下りは細い冬タイヤで。
ブレーキはいつもより手前。`:i.weather===1?`雨の上りは溝の深いタイヤで。
立ち上がりは丁寧に。`:i.direction==="down"?`下りは足を離しても速い。
入口でしっかり減速しよう。`:`上りは出口で速度を残そう。
曲がる前に減速を済ませて。`];return Ec(n,t,s?"ending":"retry",[s?"helmet":"downcast",h+`
`+d,""],u)}const j1={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},Q1={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},K1=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),J1=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],tp=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],ep=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],np=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],ip=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],sp={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},rp={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},jn={player:j1,rival:Q1,extraCars:K1,showCars:J1,historicCars:tp,futureCars:ep,rivalSetups:np,weather:ip,drives:sp,parts:rp},Rr=jn.weather,ap=jn.drives,Ti=jn.player,xr=jn.rival,nl=jn.futureCars,Ar=[...jn.showCars].sort((n,t)=>n.year-t.year),Ua=jn.historicCars,Uf=[Ti,...jn.extraCars],Yi=[...Uf,...Ar,...Ua,...nl],Un=n=>Yi.find(t=>t.id===n)??Ti,sn=jn.parts,kh=Ti.optimalRpm,op=Ti.redline,U0={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},na={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},Nn=(n,t,e)=>Math.max(t,Math.min(e,n)),yl=n=>Number.isFinite(n)?Nn(n,0,1):0,Gr=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),Rc=60/(2*Math.PI);function il(n){return n.mass/n.hp}const sl=n=>jn.drives[n.drive];function Nf(n,t){const e=Nn((t/n.redline-.59)/.37,0,1),i=1+Nn(Math.log2(n.displacement/2e3)*.069,-.074,.114)*e*e,s=n.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[l,c]=s[r];if(t<=l)return i*(o+(c-o)*Nn((t-a)/(l-a),0,1))}return i*s[s.length-1][1]}function Ff(n){return Math.round(Math.max(...n.torqueCurve.map(([t])=>Math.min(Nf(n,t),n.hp*745.7*Rc/t))))}function yi(n,t=Ti){const e=sn.weight.find(m=>m.id===n.weight)??sn.weight[0],i=sn.engine.find(m=>m.id===n.engine)??sn.engine[0],s=sn.tires.find(m=>m.id===n.tires)??sn.tires[0],r=sn.gearing.find(m=>m.id===n.gearing)??sn.gearing[0],a=sn.gearbox.find(m=>m.id===n.gearbox)??sn.gearbox[0],o=s.id==="stock"?t.stockTire:s,c=sn.tireWidth.find(m=>m.id===n.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:u,pattern:p}=o,b="count"in a?a.count:0,g=b?Array.from({length:b},(m,f)=>{const y=f/(b-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],y)}):t.gears;return{...t,mass:t.mass+sl(t).mass+e.mass+i.mass+s.mass+r.mass,hp:t.hp*i.torque,torqueCurve:t.torqueCurve.map(([m,f])=>[m,f*i.torque]),spoolTime:t.spoolTime*i.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:u,pattern:p},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function Cr(n,t=jn.weather[0]){const e=t.name==="雨",i=t.name==="雪",s=e?n.tireWeatherGrip?.wetGrip??n.stockTire.wetGrip:i?n.tireWeatherGrip?.snowGrip??n.stockTire.snowGrip:1,r=n.tireGeometry?.widthMm??n.stockTire.widthMm,a=n.tireGeometry?.treadMm??n.stockTire.treadMm;if(e){const o=Nn(.78+a*.035,.8,1.12),l=Nn(1.08-(r-220)*.0012,.88,1.12);return s*o*l}if(i){const o=Nn(Math.sqrt(220/r),.84,1.16),l=Nn(.8+a*.03,.85,1.12);return s*o*l}return Math.sqrt(Nn(r,155,295)/n.stockTire.widthMm)}class Ac{constructor(t,e=jn.weather[0]){P(this,"spec");P(this,"surface");P(this,"distance",0);P(this,"speed",0);P(this,"gear",1);P(this,"rpm");P(this,"accel",0);P(this,"boost",0);P(this,"slip",0);P(this,"shifting",0);P(this,"stalled",!1);P(this,"finishTime",null);P(this,"sprint",null);P(this,"trapSpeed",0);P(this,"loadShift",0);P(this,"traction");P(this,"launchRpm",0);P(this,"launchSlip",0);P(this,"launchClock",0);P(this,"reaction",null);P(this,"shiftGrades",[]);P(this,"pendingGear",1);P(this,"launchEngagement",0);P(this,"rpmAtShift",0);P(this,"revCut",0);P(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*Cr(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,i,s,r,a,o,l){const c=this.spec,h=yl(e.throttle),d=yl(e.clutch),u=i==="expert",p=i!=="beginner",b=h**1.2,g=(Et,se)=>o.push({type:Et,car:a,grade:se});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,g("restart")),s&&this.shifting<=0&&e.shift){const Et=this.gear+e.shift;if(Et>=1&&Et<=c.gears.length&&(e.shift>0||p||l)){const se=this.rpm-c.optimalRpm,G=this.coupledRpm()*c.gears[Et-1]/c.gears[this.gear-1],ce=this.rpm>=c.redline+45||G>c.redline+45?"OVERREV":se<-850?"EARLY":Math.abs(se)<=380?"PERFECT":"GOOD";u&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=Et,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(ce==="PERFECT"?.89:ce==="OVERREV"?1.7:1),this.shiftGrades.push(ce),g("shift",ce))}}let m=b;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),u||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,u||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const f=this.stalled?0:m*Nn((this.rpm-1700)/2550,0,1);this.boost=Gr(this.boost,f,1/c.spoolTime,t);let y=0;s&&this.shifting===0&&(u||p&&!this.moving?y=1-d:p?y=1:(this.launchEngagement=Gr(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),y=this.launchEngagement));const _=this.coupledRpm(),M=u||p?c.redline+600:c.launchRpm,R=c.idle+(M-c.idle)*m,T=u?c.idle*(y>.92?.55:1):c.idle+((p?2350:c.launchRpm*.84)-c.idle)*m,E=Math.max(_*(1+this.slip*this.surface.spin),T),S=Math.min(c.redline+1050,R+(E-R)*y);this.rpm=this.stalled?0:Gr(this.rpm,S,8,t),u&&y>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const v=Math.max(this.rpm,c.idle),x=this.stalled?0:Nf(c,v)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,w=Math.min(x,c.hp*745.7/(v/Rc)),C=c.gears[this.gear-1]*c.finalRatio,A=sl(c),L=w*C*y*A.efficiency/c.wheelRadius;this.loadShift=Gr(this.loadShift,Nn(this.accel/9.81*A.transfer,-.09,.18),15,t);const I=A.rear+this.loadShift,D=l?1/Math.hypot(1,l.grade):1,N=l?Nn(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*D),0,.995):0,U=this.traction*D*Math.sqrt(1-N*N),z=A.rearTorque;let W=U*(z===1?I:1-I);if(z>0&&z<1){const Et=(1-I)/(1-z),se=I/z;W=U*(.64+.36*Math.min(Et,se))*.924}const at=Nn((L/W-1)*1.8,0,1);this.slip=Gr(this.slip,at,17,t);const ht=Math.min(L,W)*(1-this.slip*this.surface.loss),mt=Math.max(0,_-c.redline-160),At=(h<.02?260:0)+Math.min(2700,mt*1.4),q=(this.stalled?450:At)*y,B=.5*1.225*c.dragArea*this.speed**2,J=c.mass*9.81*.014*D,et=l?c.mass*9.81*l.grade*D:0,ut=l?Math.min(U,c.chassis.brakeForce*yl(l.brake)):0,st=this.speed;if(this.speed=Math.max(0,this.speed+(ht-B-J-q-ut-et)/c.mass*t),this.accel=(this.speed-st)/t,s){const Et=16.666666666666668;this.sprint===null&&this.speed>=Et&&st<Et&&(this.sprint=r-t+t*(Et-st)/(this.speed-st)),this.distance+=(st+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*Nn((.2-st)/(this.speed-st),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*Rc}}const Se={...Lf,drives:ap,weather:Rr},Dh=400,Uh={throttle:0,clutch:0,shift:0},lp=(n,t,e)=>Math.max(t,Math.min(e,n));function cp(n){const t=jn.rivalSetups.find(r=>n.year>=r.since&&n.hp>=r.minHp);if(!t)return xr;const{hp:e,grip:i,shiftTime:s}=t;return{...xr,hp:e,grip:i,shiftTime:s,torqueCurve:xr.torqueCurve.map(([r,a])=>[r,a*e/xr.hp])}}class N0{constructor(t="beginner",e=U0,i=Ti.id,s={venue:0,weather:0}){P(this,"mode");P(this,"conditions");P(this,"phase","staged");P(this,"time",-3);P(this,"player");P(this,"rival");P(this,"result",null);P(this,"events",[]);this.mode=t,this.conditions=s;const r=Un(i),a=Se.weather[s.weather];this.player=new Ac(yi(e,r),a);const o=s.rival?Un(s.rival):cp(r),l=s.power??1;this.rival=new Ac({...yi({},o),hp:o.hp*l,torqueCurve:o.torqueCurve.map(([c,h])=>[c,h*l])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=Uh){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const i=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,l=o.distance,c=o.speed;if(o.update(t,o.finishTime===null?a.input:{...Uh,clutch:1},a.mode,i&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=Dh){const h=lp((Dh-l)/(o.distance-l),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=c+(o.speed-c)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,u=this.rival.finishTime,p=u===null||a<=u,b=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?g="青信号に合わせて発進しよう。":c<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:p,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:l,launchGrade:b,shiftGrades:[...d],prize:p?18e3:6500,advice:g,rivalTime:u},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Vo={ink:"漫画",latin:"英字",off:"OFF"},Of=Object.keys(sn),Nh="nr400-profile-v1",Fh="nr400-story-v1",F0="nr400-active-slot-v1",rl=3,zf={best:{},car:Ti.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[Se.starter],venue:0,weather:0,owned:[],tuning:{...U0},mode:"beginner",muted:!1,night:!0,roadView:"chase",dragCabin:!1,minimal:!1,quality:"auto",lettering:"ink"};function Bf(n){return n===1?Nh:`${Nh}-slot-${n}`}function Gf(n){return n===1?Fh:`${Fh}-slot-${n}`}function Ma(n){try{return localStorage.getItem(n)}catch{return null}}function Co(n,t){try{return localStorage.setItem(n,t),!0}catch{return!1}}function Cc(n){const t=n&&typeof n=="object"?n:{},e={...U0};for(const i of Of){const s=t[i];typeof s=="string"&&sn[i].some(r=>r.id===s)&&(e[i]=s)}return e}function Oh(n,t){const e=structuredClone(zf);t&&(e.car=Se.starter);try{const i=JSON.parse(Ma(n)??"null");if(!i||!Object.hasOwn(na,i.mode)||!Array.isArray(i.owned)||!Number.isFinite(i.cash)||!i.best||typeof i.best!="object")return e;const s={...e,...i};typeof s.night!="boolean"&&(s.night=e.night),["chase","bonnet","cockpit","wide"].includes(s.roadView)||(s.roadView=e.roadView),typeof s.dragCabin!="boolean"&&(s.dragCabin=!1),typeof s.minimal!="boolean"&&(s.minimal=e.minimal),Object.hasOwn(Vo,s.lettering)||(s.lettering=e.lettering),s.tuning=Cc(i.tuning),Yi.some(a=>a.id===s.car)||(s.car=e.car);const r=i.builds&&typeof i.builds=="object"&&!Array.isArray(i.builds)?i.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,Cc(o)])),s.chapter=Number.isFinite(i.chapter)?Math.max(0,Math.floor(i.chapter)):0,s.roadChapter=Number.isFinite(i.roadChapter)?Math.max(0,Math.floor(i.roadChapter)):0,s.rallyChapter=Number.isFinite(i.rallyChapter)?Math.max(0,Math.floor(i.rallyChapter)):0,s.collection=Array.isArray(i.collection)?i.collection.filter(a=>typeof a=="string"):[Se.starter],s.owned=i.owned.filter(a=>typeof a=="string"),s.best=i.best,s.cash=Math.max(0,i.cash),s}catch{return e}}function hp(n){const t=Bf(n),e=Gf(n);return{free:Oh(t,!1),story:Oh(e,!0),used:Ma(t)!==null||Ma(e)!==null}}const pi=Array.from({length:rl},(n,t)=>hp(t+1));let ia=Number(Ma(F0)??1);(!Number.isInteger(ia)||ia<1||ia>rl)&&(ia=1);let an=ia,ee=!1;function _a(n){ee=Yt&&n,si=void 0}const zh=new Map;function Hf(n,t){const e=z0(K.car+"-"+n),i=zh.get(e)??null;return zh.set(e,t),i}let Yt=Ma("nr400-play")==="story",K=Yt?pi[an-1].story:pi[an-1].free;const Vf=()=>pi[an-1].story.chapter,O0=()=>pi[an-1].story.rallyChapter,Wf=()=>pi[an-1].story.roadChapter;function z0(n){return an===1?n:`${n}-slot-${an}`}function Bh(n){const t=Number.isInteger(n)&&n>=1&&n<=rl?pi[n-1]:void 0,e=t?.story??zf;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function dp(n){!Number.isInteger(n)||n<1||n>rl||(ee=!1,an=n,K=Yt?pi[n-1].story:pi[n-1].free,si=void 0,Co(F0,String(n)))}const ds=n=>Se.prices[n],$i=n=>!Yt||K.collection.includes(n),$n=()=>Yt?Se.stages[K.chapter]:void 0,Fs=()=>$n()??{weather:K.weather,venue:K.venue};function Ns(n=K.car){const t=$n()?.group;return!t||t==="any"?!0:t==="starter"?n===Se.starter:t==="bought"?n!==Se.starter:t==="classic"?Ua.some(e=>e.id===n):t==="show"?Ar.some(e=>e.id===n):Math.floor((Yi.find(e=>e.id===n)?.year??0)/10)*10===Number(t)&&!Ar.some(e=>e.id===n)}function al(n){if(ee=!1,n===Yt)return;const t=K;Yt=n,K=n?pi[an-1].story:pi[an-1].free,K.muted=t.muted,K.mode=t.mode,K.night=t.night,K.roadView=t.roadView,K.dragCabin=t.dragCabin,K.minimal=t.minimal,K.quality=t.quality,K.lettering=t.lettering,si=void 0,ln()}function fp(n){const t=ds(n);return!Yt||$i(n)||!t||K.cash<t?!1:(K.cash-=t,K.collection.push(n),G0(n),!0)}let si;function ln(){const n=Yt?Gf(an):Bf(an),t=Co(n,JSON.stringify(K));return t&&(pi[an-1].used=!0),Co("nr400-play",Yt?"story":"free"),Co(F0,String(an)),t}function ol(n=K.car){return K.best[$f(n)]??null}function $f(n){const t=n===Ti.id?K.mode:n+"-"+K.mode;return Fs().weather?t+"-w"+Fs().weather:t}function Wo(n){return n===K.car?K.tuning:Cc(K.builds[n])}const up=[Ti.id,"anzu","hakurei"];function B0(){const n=pi[an-1].free,t=Array.isArray(n.practiceCars)?n.practiceCars:[],e=[...new Set([...t,...up])].filter(i=>Yi.some(s=>s.id===i)).slice(0,3);if(!e.includes(n.car)){const i=Yi.find(r=>r.id===n.car)?.drive,s=e.findIndex(r=>Yi.find(a=>a.id===r)?.drive===i);e[Math.max(0,s)]=n.car}return e}function pp(n,t){if(Yt||!Number.isInteger(n)||n<0||n>2||!Yi.some(s=>s.id===t))return;const e=B0(),i=e.indexOf(t);i!==-1&&(e[i]=e[n]),e[n]=t,K.practiceCars=e,e.includes(K.car)?ln():Xf(t)}function G0(n){if(!(!$i(n)||!Yi.some(t=>t.id===n))){if(!Yt){const t=B0();t.includes(n)||(t[t.indexOf(K.car)]=n),K.practiceCars=t}Xf(n)}}function Xf(n){K.builds[K.car]={...K.tuning},K.tuning={...Wo(n)},K.car=n,ln()}function mp(n){if(ee){n.prize=0;const{venue:i,weather:s}=Fs();return{best:Hf(["drag",K.mode,i,s].join("-"),n.finishTime),saved:!0}}const t=ol();(!t||n.finishTime<t)&&(K.best[$f(K.car)]=n.finishTime),si=void 0;const e=$n();return e&&n.victory&&Ns()&&(si=e,K.chapter++,n.prize+=e.bonus),Yt||(n.prize=0),K.cash+=n.prize,{best:t,saved:ln()}}function qf(n,t){return!Yt||t==="stock"||K.owned.includes(n+"/"+t)}function wl(n,t){const e=sn[n].find(i=>i.id===t);if(e){if(Yt&&e.price>0&&!qf(n,t)){if(e.price>K.cash)return;K.cash-=e.price,K.owned.push(n+"/"+t)}K.tuning[n]=t,ln()}}const Os={drag:Vf,road:Wf,rally:O0},Yf=n=>String(n).padStart(2,"0"),gp=Object.keys(Mn),ya=n=>Math.min(Mn[n].pages.length*3,Os[n]()*3+2)-1,Zf=n=>z0("nr400-manga-v1-"+n),jf=new Map;function vp(n){const t=Zf(n),e=jf.get(t)??bp(t),i=Os[n](),s=ya(n),[r,a]=e.split("/").map(Number),o=Math.min(s,i*3);return r===i&&Number.isInteger(a)&&(a===-1||a>=Math.max(0,o-1)&&a<=s)?a:i>0&&r===i-1?Math.min(s,3*i-1):o}function bp(n){try{return localStorage.getItem(n)??"new"}catch{return"new"}}function H0(n,t){const e=Zf(n),i=Os[n]()+"/"+t;jf.set(e,i);try{localStorage.setItem(e,i)}catch{}}const Ue=document.createElement("dialog");Ue.id="comic";Ue.setAttribute("aria-label","NIGHT RUN 漫画");Ue.innerHTML=`<section class="inkBook">
 <header><button id="comicIndex" aria-label="目次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>目次</button>
 <button id="toPaper" hidden>読書に戻る</button><div id="comicTitle"></div><button id="comicSkip"></button></header>
 <div id="leaves" aria-live="polite" aria-atomic="true" tabindex="-1"></div>
 <footer><button id="comicNext"></button><div id="comicCount"></div><button id="comicPrev">前へ <b>→</b></button></footer>
 <section id="contents" hidden></section>
 </section>`;document.body.append(Ue);const en=n=>Ue.querySelector(n),cn=en("#leaves"),wi=en("#contents"),ll=en("#comicNext"),bs=en("#comicPrev"),Na=en("#comicSkip"),xp=matchMedia("(prefers-reduced-motion: reduce)");let hn="drag",Dn=0,oi=!1,Fa=0,Lo="drag",Nr=!1,Xn,Po;const Mp=()=>!xp.matches&&typeof cn.animate=="function";function wr(n){const{sheet:t,index:e}=Pf.get(n);return`<div class="inkFrame"><img alt="" draggable="false" src="${H1[t]}" style="--x:${-(e%3+.5)*100/3}%;--y:${-(Math.floor(e/3)+.5)*100/3}%"></div>`}function V0(n,t){const e=Mn[hn],i=Math.floor(n/3),s=n%3,[r,a,o,l,c]=t??e.pages[i][s],h=document.createElement("article");h.className="leaf layout-"+s,h.dataset.episode=String(i+1),h.dataset.page=String(s+1),h.dataset.route=hn,h.dataset.scene=r;const d=!t&&s===0?V1[r]:void 0;return h.innerHTML=`
  <div class="inkScene">${wr(r)}<p class="narration">${a}</p></div>
  <div class="inkVoice">${wr(o)}<div class="voice"><strong>${l}</strong><p>${c}</p></div></div>
  ${d?'<div class="inset">'+wr(d)+"</div>":""}
  ${s===2&&i===e.pages.length-1?'<span class="finalSeal">完</span>':""}`,h}function Qf(){const n=Math.floor(Dn/3);if(n>=Os[hn]())return;const t=Df(hn,n);Nr=!0,Xn=void 0,wi.hidden=!0,Ue.classList.remove("contentsOpen"),Ue.dataset.mode="memory",en("#toPaper").hidden=!0,en("#comicTitle").innerHTML="<span>"+Mn[hn].name+"</span><em>第"+(n+1)+"章　番外</em><h2>"+t[3]+"の本音</h2>",Na.textContent="閉じる　×",bs.disabled=!1,bs.innerHTML="本編へ <b>→</b>",ll.innerHTML="<b>←</b> 目次へ",en("#comicCount").innerHTML="<strong>"+Mn[hn].stages[n].title+"</strong>";const e=V0(Dn+1,t);e.dataset.subject="memory",W0(e,0)}function wa(n=0){Nr=!1,bs.innerHTML="前へ <b>→</b>",Xn=void 0,wi.hidden=!0,en("#toPaper").hidden=!0,Ue.classList.remove("contentsOpen");const t=Mn[hn],e=Math.floor(Dn/3),i=Dn%3,s=ya(hn),r=Dn===s,a=i===2,o="第"+(e+1)+"章";en("#comicTitle").innerHTML=`<span>${t.name}</span><em>${a?"第"+(e+1)+"章　結末":o}</em><h2>${t.stages[e].title}</h2>`,Na.textContent=oi?"スキップ　»":"閉じる　×",bs.disabled=Dn<=Fa,ll.innerHTML=r?(oi?"章の確認へ":"目次に戻る")+"　»":"<b>←</b> "+(a?"次の章":"次のページ"),en("#comicCount").innerHTML=`<div class="inkPages">${[0,1,2].map(l=>'<i class="'+(i===l?"reading":e*3+l>s?"sealed":"")+'"></i>').join("")}<span>${Yf(i+1)} / 03</span></div><small>${r&&!a?"クリアで結末が開きます":a?"章クリア":"左をタップ ・ 右へスワイプ"}</small>`,W0(V0(Dn),n),oi&&H0(hn,Dn),Ue.dataset.mode=oi?"story":"archive"}function W0(n,t){Po?.cancel(),cn.querySelectorAll(".turning").forEach(i=>i.remove());const e=cn.firstElementChild;if(cn.replaceChildren(n),e&&t&&Mp()){const i=t>0?e:n;cn.replaceChildren(t>0?n:e,i),e.classList.add("turning"),e.setAttribute("aria-hidden","true"),Po=i.animate([{transform:"perspective(3650px) rotateY(0deg)",filter:"brightness(1)",boxShadow:"0 0 0 #0000"},{transform:"perspective(3650px) rotateY(-37deg)",filter:"brightness(.88)",boxShadow:"-26px 3px 26px #08081088",offset:.48},{transform:"perspective(3650px) rotateY(-90deg)",filter:"brightness(.5)",boxShadow:"-8px 0 24px #08081077"}],{duration:355,easing:"cubic-bezier(.45,0,.18,1)",direction:t>0?"normal":"reverse",fill:"both"}),Po.onfinish=()=>{e.remove(),i.getAnimations().forEach(s=>s.cancel())}}}let hi;function Kf(n,t,e){const i=document.createElement("button");i.className="talkButton",i.setAttribute("aria-haspopup","dialog"),i.innerHTML=wr(t.opening[2])+"<span><small>レース後の漫画</small>"+t.opening[3]+'と話す</span><b aria-hidden="true">›</b>';const s=document.createElement("div");s.className="reviewStrip",n.replaceWith(s),s.append(i,n),i.onclick=r=>{r.stopPropagation(),!Ue.open&&(hi={talk:t,subject:"opening",proceed:e},hn=t.route,oi=!1,Ue.classList.remove("contentsOpen"),wi.hidden=!0,en("#toPaper").hidden=!0,en("#comicIndex").hidden=!0,Ue.dataset.mode="talk",Na.textContent="結果に戻る　×",bs.disabled=!1,Lc("opening"),Ue.showModal(),cn.focus({preventScroll:!0}))}}function Lc(n,t=0){if(!hi)return;Xn=void 0,hi.subject=n;const{talk:e}=hi,i=n==="opening",s=V0(e.chapter*3+(i?0:1),e[n]);s.dataset.subject=n;const r={retry:"リトライ",pick:"車を選ぶ",ending:"結末を読む"}[e.action],a=e.opening[3];en("#comicTitle").innerHTML="<span>"+Mn[hn].name+"</span><em>第"+(e.chapter+1)+"章　走行後</em><h2>"+a+"と話す</h2>",Ue.dataset.subject=n,en("#comicCount").innerHTML=i?"<strong>何を聞く？</strong><small>どちらも選べます</small>":"<strong>"+(n==="driving"?"走りのコツ":a+"の本音")+"</strong><small>02　/　02</small>",ll.innerHTML=i?"<b>←</b> 走りのコツ":r+"　›",bs.innerHTML=i?"本音を聞く <b>→</b>":"質問に戻る <b>→</b>",W0(s,t),Ue.open&&cn.focus({preventScroll:!0})}function Jf(n,t=!1){if(!hi)return;if(hi.subject==="opening")return Lc(n>0?"driving":"memory",1);if(n<0)return Lc("opening",-1);const e=hi.proceed;cl(),t&&e()}function cl(){Xn=void 0,oi&&H0(hn,-1),Po?.cancel(),hi&&(hi=void 0,en("#comicIndex").hidden=!1,bs.innerHTML="前へ <b>→</b>",delete Ue.dataset.subject,delete Ue.dataset.mode),Nr=!1,Ue.close(),cn.replaceChildren(),wi.replaceChildren()}function Lr(n){if(!(!Ue.open||!wi.hidden)){if(hi)return Jf(n);if(Nr)return n>0?Sa(hn):wa(-1);if(Dn+n>ya(hn)){oi?cl():Sa(hn);return}Dn+n<Fa||(Dn+=n,wa(n))}}function Sa(n){Xn=void 0,Lo=n,Ue.classList.add("contentsOpen"),wi.hidden=!1;const t=Os[n]();en("#toPaper").hidden=!cn.childElementCount,Na.textContent=oi?"スキップ　»":"閉じる　×",en("#comicTitle").innerHTML="<span>NIGHT RUN</span><h2>漫画を読む</h2>",wi.innerHTML=`<nav>${gp.map(e=>`<button data-book="${e}" aria-pressed="${n===e}">${Mn[e].name}</button>`).join("")}</nav>
 <div class="shelf">${Mn[n].stages.map((e,i)=>{if(i<t)return`<div class="collected"><button data-read="${i}">${wr(Mn[n].pages[i][0][0])}<div><small>第${i+1}章　全3ページ</small><b>${e.title}</b></div></button><button data-memory="${i}" aria-label="第${i+1}章　${e.driver}の本音"><small>番外</small><b>${e.driver}の本音 ›</b></button></div>`;const s=i===t;return`<button data-read="${i}" ${s?"":"disabled"}>${s?wr(Mn[n].pages[i][0][0]):'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'}<div><small>第${i+1}章</small><b>${e.title}</b></div><span>${s?"前半を読む":"未開放"}</span></button>`}).join("")}</div>
 <p>セーブ ${Yf(an)}　／　 ${t===Mn[n].stages.length?"全章クリア。番外から本音を読み返せます。":"クリアで結末・番外・次の章が開きます。"}</p>`,wi.scrollTop=0,en("[data-book][aria-pressed=true]").focus({preventScroll:!0})}wi.onclick=n=>{const t=n.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.book)Sa(t.dataset.book);else if(t.dataset.read!==void 0||t.dataset.memory!==void 0){const e=t.dataset.memory!==void 0,i=Number(t.dataset.memory??t.dataset.read)*3;if(e&&i+2>ya(Lo)||i>ya(Lo))return;oi&&H0(hn,-1),oi=!1,hn=Lo,Fa=0,Dn=i,e?Qf():wa(),cn.focus({preventScroll:!0})}}};function $0(){!wi.hidden&&cn.childElementCount?(Nr?Qf():wa(),cn.focus({preventScroll:!0})):cl()}ll.onclick=()=>hi?Jf(1,!0):Lr(1);bs.onclick=()=>Lr(-1);en("#toPaper").onclick=$0;Na.onclick=cl;en("#comicIndex").onclick=()=>Sa(hn);Ue.oncancel=n=>{n.preventDefault(),$0()};cn.onpointerdown=n=>{Xn||!n.isPrimary||n.button!==0||(Xn={id:n.pointerId,x:n.clientX,y:n.clientY},cn.setPointerCapture(n.pointerId))};cn.onlostpointercapture=cn.onpointercancel=n=>{Xn?.id===n.pointerId&&(Xn=void 0)};cn.onpointerup=n=>{if(Xn?.id!==n.pointerId)return;const t=n.clientX-Xn.x,e=n.clientY-Xn.y;if(Xn=void 0,!(Math.abs(e)>Math.max(18,Math.abs(t)))){if(Math.abs(t)>32)Lr(t>0?1:-1);else if(Math.abs(t)<14){const i=cn.getBoundingClientRect();Lr((hi||Nr||Dn>Fa)&&n.clientX-i.left>i.width*.67?-1:1)}}};window.addEventListener("keydown",n=>{if(!(!Ue.open||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),n.code!=="Tab")){if(n.code==="Escape"){n.preventDefault(),n.repeat||$0();return}wi.hidden&&((n.code==="Space"||n.code==="Enter")&&n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible")||(n.preventDefault(),!n.repeat&&(["ArrowLeft","Enter","Space","PageDown"].includes(n.code)&&Lr(1),["ArrowRight","PageUp"].includes(n.code)&&Lr(-1))))}},!0);function $o(n,t=!1){if(Ue.open)return;const e=t?Math.min(Os[n](),Mn[n].pages.length-1)*3:vp(n);e<0||(hn=n,Fa=t?0:Math.max(0,Math.min(e,Os[n]()*3)),Dn=e,oi=!t,wa(),Ue.showModal(),cn.focus({preventScroll:!0}))}function _p(){Ue.open||(oi=!1,Sa("drag"),Ue.showModal())}function tu(){return Ue.open}const yp={title:"Nissan SKYLINE 2000TURBO RS-X (R30) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_front.JPG",sha256:"e013720883b3e64d6c862b4c0a3491dec9b5593602d71a8580f8e2d2d6725887"},wp={title:"Nissan SKYLINE 2000TURBO RS-X (R30) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_rear.JPG",sha256:"9111585fcb3e11b346e321a59aa4b3e924e553f3159a376adf52078b5514d533"},Sp={title:"1989-1991 Nissan Skyline GT-R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1989-1991_Nissan_Skyline_GT-R_rear.jpg",sha256:"850e261a640ce7c5284a3b5de2289dc97464c3540e59f41b7f1f22cde3f3e34b"},Tp={title:"1990 Nissan Skyline GT-R front left.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1990_Nissan_Skyline_GT-R_front_left.jpg",sha256:"5f4a495448270327304ec48aa808f570e69144de294a5377c4ec8b484908091c"},Ep={title:"The rearview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"03fe536de82ec45d714cb3da394a4776edd7ae5f2b4433c503b3a3fabfa41329"},Rp={title:"The frontview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"f92bfc4ef8fd12f889abb4145c7b500ffe160e1213c8bd6405d2d2ff05d98717"},Ap={title:"Nissan SKYLINE GTS (R33) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_front.JPG",sha256:"c0c5e76ea19e8533d532358011e95a49c46311306fc3afb3bbf45119e9c4d91b"},Cp={title:"Nissan SKYLINE GTS (R33) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_rear.JPG",sha256:"bd433fea64b9040d76399539ebaffee6c60d7e5be6796dd63374e8cf7066e718"},Lp={title:"Tuned Mazda RX-7 (FD3S) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Tuned_Mazda_RX-7_(FD3S)_front.jpg",sha256:"7aee365a85f2b621a84867e92e91f5ef35573a677747daea3d0fd3fde0fd713f"},Pp={title:"Mazda RX-7 (FD3S) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Mazda_RX-7_(FD3S)_rear.JPG",sha256:"bbebb7a75c44912d83eff8000631154b790f1a5337f45146672966e359c7d328"},Ip={title:"The rearview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"9acf2815dcdbd2bc3e58a8ddfd767aa2eeee0ca17b76f55fa04333ce51a748b9"},kp={title:"The frontview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"4141c032dc22208a1b2cd8ac6e844fcc2af55b8d3b67aba7c825f76715202b64"},Dp={title:"Honda CIVIC SiR (E-EF9) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_front.jpg",sha256:"7a7f07af2610a017b32e8f96fc0e0c482433c18b67e1a20e43ab88243007ad2b"},Up={title:"Honda CIVIC SiR (E-EF9) rear.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_rear.jpg",sha256:"3a6910d89a80092bba04d8eb816ea8b947434886e039db5b454e12c8d2c3cbb4"},Np={title:"1998-2001 Honda Civic Type R.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R.jpg",sha256:"2d1f7e4e27d459e87dd28224614ddde4aff2033c15cb36c55f9115c073fa6c6a"},Fp={title:"1998-2001 Honda Civic Type R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R_rear.jpg",sha256:"a79c027f48ba06dc95a2d21a843a4637bab3e2f7f3a71009885e66431a59097f"},Sl={r3033:yp,r3034:wp,gtr0:Sp,gtr11:Tp,skyR2:Ep,skyF2:Rp,r33F:Ap,r33R:Cp,rx7159:Lp,fdR:Pp,suR:Ip,suF2:kp,efF:Dp,efR:Up,cvF:Np,cvR:Fp};const X0="180",Op=0,Gh=1,zp=2,eu=1,Bp=2,Hi=3,xs=0,On=1,gn=2,gs=0,Sr=1,Xo=2,Hh=3,Vh=4,Gp=5,Ds=100,Hp=101,Vp=102,Wp=103,$p=104,Xp=200,qp=201,Yp=202,Zp=203,Pc=204,Ic=205,jp=206,Qp=207,Kp=208,Jp=209,tm=210,em=211,nm=212,im=213,sm=214,kc=0,qo=1,Dc=2,Pr=3,Uc=4,Nc=5,Fc=6,Oc=7,nu=0,rm=1,am=2,vs=0,om=1,lm=2,cm=3,hm=4,dm=5,fm=6,um=7,iu=300,Ir=301,kr=302,zc=303,Bc=304,hl=306,Ln=1e3,ps=1001,Yo=1002,Yn=1003,pm=1004,Za=1005,li=1006,Tl=1007,Xi=1008,Ki=1009,su=1010,ru=1011,Ta=1012,q0=1013,Ms=1014,qi=1015,Oa=1016,Y0=1017,Z0=1018,Ea=1020,au=35902,ou=35899,lu=1021,cu=1022,ci=1023,Ra=1026,Aa=1027,hu=1028,j0=1029,du=1030,Q0=1031,K0=1033,Io=33776,ko=33777,Do=33778,Uo=33779,Gc=35840,Hc=35841,Vc=35842,Wc=35843,$c=36196,Xc=37492,qc=37496,Yc=37808,Zc=37809,jc=37810,Qc=37811,Kc=37812,Jc=37813,t0=37814,e0=37815,n0=37816,i0=37817,s0=37818,r0=37819,a0=37820,o0=37821,l0=36492,c0=36494,h0=36495,d0=36283,f0=36284,u0=36285,p0=36286,mm=3200,gm=3201,fu=0,vm=1,fs="",rn="srgb",Dr="srgb-linear",Zo="linear",Pe="srgb",Xs=7680,Wh=519,bm=512,xm=513,Mm=514,uu=515,_m=516,ym=517,wm=518,Sm=519,m0=35044,$h=35048,Xh="300 es",Pi=2e3,jo=2001;class Fr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qh=1234567;const ca=Math.PI/180,Ca=180/Math.PI;function Zi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function J0(n,t){return(n%t+t)%t}function Tm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Em(n,t,e){return n!==t?(e-n)/(t-n):0}function ha(n,t,e){return(1-e)*n+e*t}function Rm(n,t,e,i){return ha(n,t,1-Math.exp(-e*i))}function Am(n,t=1){return t-Math.abs(J0(n,t*2)-t)}function Cm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Lm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Pm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Im(n,t){return n+Math.random()*(t-n)}function km(n){return n*(.5-Math.random())}function Dm(n){n!==void 0&&(qh=n);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(n){return n*ca}function Nm(n){return n*Ca}function Fm(n){return(n&n-1)===0&&n!==0}function Om(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bm(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),p=r((i-t)/2),b=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*b,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*b,o*c);break;case"ZYZ":n.set(l*b,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qn={DEG2RAD:ca,RAD2DEG:Ca,generateUUID:Zi,clamp:ge,euclideanModulo:J0,mapLinear:Tm,inverseLerp:Em,lerp:ha,damp:Rm,pingpong:Am,smoothstep:Cm,smootherstep:Lm,randInt:Pm,randFloat:Im,randFloatSpread:km,seededRandom:Dm,degToRad:Um,radToDeg:Nm,isPowerOfTwo:Fm,ceilPowerOfTwo:Om,floorPowerOfTwo:zm,setQuaternionFromProperEuler:Bm,normalize:Re,denormalize:_i};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class za{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[a+0],p=r[a+1],b=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=b,t[e+3]=g;return}if(d!==g||l!==u||c!==p||h!==b){let m=1-o;const f=l*u+c*p+h*b+d*g,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const R=Math.sqrt(_),T=Math.atan2(R,f*y);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}const M=o*y;if(l=l*m+u*M,c=c*m+p*M,h=h*m+b*M,d=d*m+g*M,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],b=r[a+3];return t[e]=o*b+h*d+l*p-c*u,t[e+1]=l*b+h*u+c*d-o*p,t[e+2]=c*b+h*p+o*u-l*d,t[e+3]=h*b-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),b=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*b,this._y=c*p*d-u*h*b,this._z=c*h*b+u*p*d,this._w=c*h*d-u*p*b;break;case"YXZ":this._x=u*h*d+c*p*b,this._y=c*p*d-u*h*b,this._z=c*h*b-u*p*d,this._w=c*h*d+u*p*b;break;case"ZXY":this._x=u*h*d-c*p*b,this._y=c*p*d+u*h*b,this._z=c*h*b+u*p*d,this._w=c*h*d-u*p*b;break;case"ZYX":this._x=u*h*d-c*p*b,this._y=c*p*d+u*h*b,this._z=c*h*b-u*p*d,this._w=c*h*d+u*p*b;break;case"YZX":this._x=u*h*d+c*p*b,this._y=c*p*d+u*h*b,this._z=c*h*b-u*p*d,this._w=c*h*d-u*p*b;break;case"XZY":this._x=u*h*d-c*p*b,this._y=c*p*d-u*h*b,this._z=c*h*b+u*p*d,this._w=c*h*d+u*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,i=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const El=new H,Yh=new za;class de{constructor(t,e,i,s,r,a,o,l,c){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],b=i[8],g=s[0],m=s[3],f=s[6],y=s[1],_=s[4],M=s[7],R=s[2],T=s[5],E=s[8];return r[0]=a*g+o*y+l*R,r[3]=a*m+o*_+l*T,r[6]=a*f+o*M+l*E,r[1]=c*g+h*y+d*R,r[4]=c*m+h*_+d*T,r[7]=c*f+h*M+d*E,r[2]=u*g+p*y+b*R,r[5]=u*m+p*_+b*T,r[8]=u*f+p*M+b*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,b=e*d+i*u+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/b;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rl=new de;function pu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gm(){const n=La("canvas");return n.style.display="block",n}const Zh={};function Pa(n){n in Zh||(Zh[n]=!0,console.warn(n))}function Hm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const jh=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){const n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:Zo,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const Te=Vm();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class Wm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qs===void 0&&(qs=La("canvas")),qs.width=t.width,qs.height=t.height;const s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=La("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ji(e[i]/255)*255):e[i]=ji(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $m=0;class th{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xm=0;const Cl=new H;class dn extends Fr{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,i=ps,s=ps,r=li,a=Xi,o=ci,l=Ki,c=dn.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Zi(),this.name="",this.source=new th(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ln:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ln:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=iu;dn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,i=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],b=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(b+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(p+1)/2,R=(f+1)/2,T=(h+u)/4,E=(d+g)/4,S=(b+m)/4;return _>M&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=E/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-b)*(m-b)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-b)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qm extends Fr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new dn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new th(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends qm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class mu extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ym extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ba{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Qa.subVectors(this.max,Hr),Ys.subVectors(t.a,Hr),Zs.subVectors(t.b,Hr),js.subVectors(t.c,Hr),es.subVectors(Zs,Ys),ns.subVectors(js,Zs),Ss.subVectors(Ys,js);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ss.z,Ss.y,es.z,0,-es.x,ns.z,0,-ns.x,Ss.z,0,-Ss.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ss.y,Ss.x,0];return!Ll(e,Ys,Zs,js,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,Ys,Zs,js,Qa))?!1:(Ka.crossVectors(es,ns),e=[Ka.x,Ka.y,Ka.z],Ll(e,Ys,Zs,js,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ui=[new H,new H,new H,new H,new H,new H,new H,new H],mi=new H,ja=new Ba,Ys=new H,Zs=new H,js=new H,es=new H,ns=new H,Ss=new H,Hr=new H,Qa=new H,Ka=new H,Ts=new H;function Ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);const o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Zm=new Ba,Vr=new H,Pl=new H;class dl{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Zm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);const e=Vr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Pl)),this.expandByPoint(Vr.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ni=new H,Il=new H,Ja=new H,is=new H,kl=new H,to=new H,Dl=new H;class gu{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Il.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Il);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=is.dot(this.direction),l=-is.dot(Ja),c=is.lengthSq(),h=Math.abs(1-a*a);let d,u,p,b;if(h>0)if(d=a*l-o,u=a*o-l,b=r*h,d>=0)if(u>=-b)if(u<=b){const g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-b?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=b?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Il).addScaledVector(Ja,u),p}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);const i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,s,r){kl.subVectors(e,t),to.subVectors(i,t),Dl.crossVectors(kl,to);let a=this.direction.dot(Dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;is.subVectors(this.origin,t);const l=o*this.direction.dot(to.crossVectors(is,to));if(l<0)return null;const c=o*this.direction.dot(kl.cross(is));if(c<0||l+c>a)return null;const h=-o*is.dot(Dl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,i,s,r,a,o,l,c,h,d,u,p,b,g,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,p,b,g,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,p,b,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=b,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*d,b=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+b*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=b+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,b=c*h,g=c*d;e[0]=u+g*o,e[4]=b*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-b,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,b=c*h,g=c*d;e[0]=u-g*o,e[4]=-a*d,e[8]=b+p*o,e[1]=p+b*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*d,b=o*h,g=o*d;e[0]=l*h,e[4]=b*c-p,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=p*c-b,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,b=o*l,g=o*c;e[0]=l*h,e[4]=g-u*d,e[8]=b*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+b,e[10]=u-g*d}else if(t.order==="XZY"){const u=a*l,p=a*c,b=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=a*h,e[9]=p*d-b,e[2]=b*d-p,e[6]=o*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,i){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ss.crossVectors(i,Hn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ss.crossVectors(i,Hn)),ss.normalize(),eo.crossVectors(Hn,ss),s[0]=ss.x,s[4]=eo.x,s[8]=Hn.x,s[1]=ss.y,s[5]=eo.y,s[9]=Hn.y,s[2]=ss.z,s[6]=eo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],b=i[2],g=i[6],m=i[10],f=i[14],y=i[3],_=i[7],M=i[11],R=i[15],T=s[0],E=s[4],S=s[8],v=s[12],x=s[1],w=s[5],C=s[9],A=s[13],L=s[2],I=s[6],D=s[10],N=s[14],U=s[3],z=s[7],W=s[11],at=s[15];return r[0]=a*T+o*x+l*L+c*U,r[4]=a*E+o*w+l*I+c*z,r[8]=a*S+o*C+l*D+c*W,r[12]=a*v+o*A+l*N+c*at,r[1]=h*T+d*x+u*L+p*U,r[5]=h*E+d*w+u*I+p*z,r[9]=h*S+d*C+u*D+p*W,r[13]=h*v+d*A+u*N+p*at,r[2]=b*T+g*x+m*L+f*U,r[6]=b*E+g*w+m*I+f*z,r[10]=b*S+g*C+m*D+f*W,r[14]=b*v+g*A+m*N+f*at,r[3]=y*T+_*x+M*L+R*U,r[7]=y*E+_*w+M*I+R*z,r[11]=y*S+_*C+M*D+R*W,r[15]=y*v+_*A+M*N+R*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],b=t[3],g=t[7],m=t[11],f=t[15];return b*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*p-i*l*p)+g*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],b=t[12],g=t[13],m=t[14],f=t[15],y=d*m*c-g*u*c+g*l*p-o*m*p-d*l*f+o*u*f,_=b*u*c-h*m*c-b*l*p+a*m*p+h*l*f-a*u*f,M=h*g*c-b*d*c+b*o*p-a*g*p-h*o*f+a*d*f,R=b*d*l-h*g*l-b*o*u+a*g*u+h*o*m-a*d*m,T=e*y+i*_+s*M+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=y*E,t[1]=(g*u*r-d*m*r-g*s*p+i*m*p+d*s*f-i*u*f)*E,t[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*f+i*l*f)*E,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*p-i*l*p)*E,t[4]=_*E,t[5]=(h*m*r-b*u*r+b*s*p-e*m*p-h*s*f+e*u*f)*E,t[6]=(b*l*r-a*m*r-b*s*c+e*m*c+a*s*f-e*l*f)*E,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*p+e*l*p)*E,t[8]=M*E,t[9]=(b*d*r-h*g*r-b*i*p+e*g*p+h*i*f-e*d*f)*E,t[10]=(a*g*r-b*o*r+b*i*c-e*g*c-a*i*f+e*o*f)*E,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*p-e*o*p)*E,t[12]=R*E,t[13]=(h*g*s-b*d*s+b*i*u-e*g*u-h*i*m+e*d*m)*E,t[14]=(b*o*s-a*g*s-b*i*l+e*g*l+a*i*m-e*o*m)*E,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,b=r*d,g=a*h,m=a*d,f=o*d,y=l*c,_=l*h,M=l*d,R=i.x,T=i.y,E=i.z;return s[0]=(1-(g+f))*R,s[1]=(p+M)*R,s[2]=(b-_)*R,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(u+f))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(b+_)*E,s[9]=(m-y)*E,s[10]=(1-(u+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Qs.set(s[0],s[1],s[2]).length();const a=Qs.set(s[4],s[5],s[6]).length(),o=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gi.copy(this);const c=1/r,h=1/a,d=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,e.setFromRotationMatrix(gi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Pi,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let b,g;if(l)b=r/(a-r),g=a*r/(a-r);else if(o===Pi)b=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jo)b=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Pi,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s);let b,g;if(l)b=1/(a-r),g=a/(a-r);else if(o===Pi)b=-2/(a-r),g=-(a+r)/(a-r);else if(o===jo)b=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=b,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Qs=new H,gi=new Ie,jm=new H(0,0,0),Qm=new H(1,1,1),ss=new H,eo=new H,Hn=new H,Kh=new Ie,Jh=new za;class Ji{constructor(t=0,e=0,i=0,s=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Km=0;const td=new H,Ks=new za,Fi=new Ie,no=new H,Wr=new H,Jm=new H,t2=new za,ed=new H(1,0,0),nd=new H(0,1,0),id=new H(0,0,1),sd={type:"added"},e2={type:"removed"},Js={type:"childadded",child:null},Ul={type:"childremoved",child:null};class Cn extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const t=new H,e=new Ji,i=new za,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new de}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Wr,no,this.up):Fi.lookAt(no,Wr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Js.child=t,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e2),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),b=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),b.length>0&&(i.nodes=b)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Cn.DEFAULT_UP=new H(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new H,Oi=new H,Nl=new H,zi=new H,tr=new H,er=new H,rd=new H,Fl=new H,Ol=new H,zl=new H,Bl=new Fe,Gl=new Fe,Hl=new Fe;class ai{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vi.subVectors(t,e),s.cross(vi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vi.subVectors(s,e),Oi.subVectors(i,e),Nl.subVectors(t,e);const a=vi.dot(vi),o=vi.dot(Oi),l=vi.dot(Nl),c=Oi.dot(Oi),h=Oi.dot(Nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,b=(a*h-o*l)*u;return r.set(1-p-b,b,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Bl.setScalar(0),Gl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,i),Hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,i,s){return vi.subVectors(i,e),Oi.subVectors(t,e),vi.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),vi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;tr.subVectors(s,i),er.subVectors(r,i),Fl.subVectors(t,i);const l=tr.dot(Fl),c=er.dot(Fl);if(l<=0&&c<=0)return e.copy(i);Ol.subVectors(t,s);const h=tr.dot(Ol),d=er.dot(Ol);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(tr,a);zl.subVectors(t,r);const p=tr.dot(zl),b=er.dot(zl);if(b>=0&&p<=b)return e.copy(r);const g=p*c-l*b;if(g<=0&&c>=0&&b<=0)return o=c/(c-b),e.copy(i).addScaledVector(er,o);const m=h*b-p*d;if(m<=0&&d-h>=0&&p-b>=0)return rd.subVectors(r,s),o=(d-h)/(d-h+(p-b)),e.copy(s).addScaledVector(rd,o);const f=1/(m+g+u);return a=g*f,o=u*f,e.copy(i).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},io={h:0,s:0,l:0};function Vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class he{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=J0(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Vl(a,r,t+1/3),this.g=Vl(a,r,t),this.b=Vl(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=bu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Te.workingToColorSpace(wn.copy(this),t),Math.round(ge(wn.r*255,0,255))*65536+Math.round(ge(wn.g*255,0,255))*256+Math.round(ge(wn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(wn.copy(this),e);const i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=rn){Te.workingToColorSpace(wn.copy(this),t);const e=wn.r,i=wn.g,s=wn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(io);const i=ha(rs.h,io.h,e),s=ha(rs.s,io.s,e),r=ha(rs.l,io.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new he;he.NAMES=bu;let n2=0;class Bs extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Sr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zs extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new H,so=new kt;let i2=0;class vn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=m0,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==m0&&(t.usage=this.usage),t}}class xu extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Mu extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let s2=0;const Jn=new Ie,Wl=new Cn,nr=new H,Vn=new Ba,$r=new Ba,pn=new H;class ke extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?Mu:xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ba);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Vn.min,$r.min),Vn.expandByPoint(pn),pn.addVectors(Vn.max,$r.max),Vn.expandByPoint(pn)):(Vn.expandByPoint($r.min),Vn.expandByPoint($r.max))}Vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(t,c),pn.add(nr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new H,l[S]=new H;const c=new H,h=new H,d=new H,u=new kt,p=new kt,b=new kt,g=new H,m=new H;function f(S,v,x){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),d.fromBufferAttribute(i,x),u.fromBufferAttribute(r,S),p.fromBufferAttribute(r,v),b.fromBufferAttribute(r,x),h.sub(c),d.sub(c),p.sub(u),b.sub(u);const w=1/(p.x*b.y-b.x*p.y);isFinite(w)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(w),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(w),o[S].add(g),o[v].add(g),o[x].add(g),l[S].add(m),l[v].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,v=y.length;S<v;++S){const x=y[S],w=x.start,C=x.count;for(let A=w,L=w+C;A<L;A+=3)f(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const _=new H,M=new H,R=new H,T=new H;function E(S){R.fromBufferAttribute(s,S),T.copy(R);const v=o[S];_.copy(v),_.sub(R.multiplyScalar(R.dot(v))).normalize(),M.crossVectors(T,v);const w=M.dot(l[S])<0?-1:1;a.setXYZW(S,_.x,_.y,_.z,w)}for(let S=0,v=y.length;S<v;++S){const x=y[S],w=x.start,C=x.count;for(let A=w,L=w+C;A<L;A+=3)E(t.getX(A+0)),E(t.getX(A+1)),E(t.getX(A+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){const b=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,b=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let f=0;f<h;f++)u[b++]=c[p++]}return new vn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ad=new Ie,Es=new gu,ro=new dl,od=new H,ao=new H,oo=new H,lo=new H,$l=new H,co=new H,ld=new H,ho=new H;class Ve extends Cn{constructor(t=new ke,e=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&($l.fromBufferAttribute(d,t),a?co.addScaledVector($l,h):co.addScaledVector($l.sub(e),h))}e.add(co)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(ro.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ro,od)===null||Es.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(ad.copy(r).invert(),Es.copy(t.ray).applyMatrix4(ad),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,g=u.length;b<g;b++){const m=u[b],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,R=_;M<R;M+=3){const T=o.getX(M),E=o.getX(M+1),S=o.getX(M+2);s=fo(this,f,t,i,c,h,d,T,E,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const b=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=b,f=g;m<f;m+=3){const y=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=fo(this,a,t,i,c,h,d,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let b=0,g=u.length;b<g;b++){const m=u[b],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,R=_;M<R;M+=3){const T=M,E=M+1,S=M+2;s=fo(this,f,t,i,c,h,d,T,E,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const b=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=b,f=g;m<f;m+=3){const y=m,_=m+1,M=m+2;s=fo(this,a,t,i,c,h,d,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function r2(n,t,e,i,s,r,a,o){let l;if(t.side===On?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===xs,o),l===null)return null;ho.copy(o),ho.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:n}}function fo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ao),n.getVertexPosition(l,oo),n.getVertexPosition(c,lo);const h=r2(n,t,e,i,ao,oo,lo,ld);if(h){const d=new H;ai.getBarycoord(ld,ao,oo,lo,d),s&&(h.uv=ai.getInterpolatedAttribute(s,o,l,c,d,new kt)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,l,c,d,new kt)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new H,materialIndex:0};ai.getNormal(ao,oo,lo,u.normal),h.face=u,h.barycoord=d}return h}class _s extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;b("z","y","x",-1,-1,i,e,t,a,r,0),b("z","y","x",1,-1,i,e,-t,a,r,1),b("x","z","y",1,1,t,i,e,s,a,2),b("x","z","y",1,-1,t,i,-e,s,a,3),b("x","y","z",1,-1,t,e,i,s,r,4),b("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function b(g,m,f,y,_,M,R,T,E,S,v){const x=M/E,w=R/S,C=M/2,A=R/2,L=T/2,I=E+1,D=S+1;let N=0,U=0;const z=new H;for(let W=0;W<D;W++){const at=W*w-A;for(let ht=0;ht<I;ht++){const mt=ht*x-C;z[g]=mt*y,z[m]=at*_,z[f]=L,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[f]=T>0?1:-1,h.push(z.x,z.y,z.z),d.push(ht/E),d.push(1-W/S),N+=1}}for(let W=0;W<S;W++)for(let at=0;at<E;at++){const ht=u+at+I*W,mt=u+at+I*(W+1),At=u+(at+1)+I*(W+1),q=u+(at+1)+I*W;l.push(ht,mt,q),l.push(mt,At,q),U+=6}o.addGroup(p,U,v),p+=U,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ur(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function An(n){const t={};for(let e=0;e<n.length;e++){const i=Ur(n[e]);for(const s in i)t[s]=i[s]}return t}function a2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _u(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const o2={clone:Ur,merge:An};var l2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l2,this.fragmentShader=c2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=a2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class yu extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const as=new H,cd=new kt,hd=new kt;class mn extends yu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ir=-90,sr=1;class h2 extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(ir,sr,t,e);s.layers=this.layers,this.add(s);const r=new mn(ir,sr,t,e);r.layers=this.layers,this.add(r);const a=new mn(ir,sr,t,e);a.layers=this.layers,this.add(a);const o=new mn(ir,sr,t,e);o.layers=this.layers,this.add(o);const l=new mn(ir,sr,t,e);l.layers=this.layers,this.add(l);const c=new mn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=b,i.texture.needsPMREMUpdate=!0}}class wu extends dn{constructor(t=[],e=Ir,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class d2 extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:gs});r.uniforms.tEquirect.value=e;const a=new Ve(s,r),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=li),new h2(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Ae extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const f2={type:"move"};class Xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,b=.005;c.inputState.pinching&&u>p+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ia{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(t),this.density=e}clone(){return new Ia(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ga extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class u2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=m0,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new H;class Qo{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class eh extends Bs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const Xr=new H,ar=new H,or=new H,lr=new kt,qr=new kt,Su=new Ie,uo=new H,Yr=new H,po=new H,dd=new kt,ql=new kt,fd=new kt;class Ko extends Cn{constructor(t=new eh){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new u2(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Qo(i,3,0,!1)),rr.setAttribute("uv",new Qo(i,2,3,!1))}this.geometry=rr,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Su.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;mo(uo.set(-.5,-.5,0),or,a,ar,s,r),mo(Yr.set(.5,-.5,0),or,a,ar,s,r),mo(po.set(.5,.5,0),or,a,ar,s,r),dd.set(0,0),ql.set(1,0),fd.set(1,1);let o=t.ray.intersectTriangle(uo,Yr,po,!1,Xr);if(o===null&&(mo(Yr.set(-.5,.5,0),or,a,ar,s,r),ql.set(0,1),o=t.ray.intersectTriangle(uo,po,Yr,!1,Xr),o===null))return;const l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:ai.getInterpolation(Xr,uo,Yr,po,dd,ql,fd,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function mo(n,t,e,i,s,r){lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qr.x=r*lr.x-s*lr.y,qr.y=s*lr.x+r*lr.y):qr.copy(lr),n.copy(t),n.x+=qr.x,n.y+=qr.y,n.applyMatrix4(Su)}class Tu extends dn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Yn,h=Yn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yl=new H,p2=new H,m2=new de;class Ps{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Yl.subVectors(i,e).cross(p2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||m2.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rs=new dl,g2=new kt(.5,.5),go=new H;class Eu{constructor(t=new Ps,e=new Ps,i=new Ps,s=new Ps,r=new Ps,a=new Ps){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],b=r[8],g=r[9],m=r[10],f=r[11],y=r[12],_=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,f-b,R-y).normalize(),s[1].setComponents(c+a,p+h,f+b,R+y).normalize(),s[2].setComponents(c+o,p+d,f+g,R+_).normalize(),s[3].setComponents(c-o,p-d,f-g,R-_).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,f-m,R-M).normalize();else if(s[4].setComponents(c-l,p-u,f-m,R-M).normalize(),e===Pi)s[5].setComponents(c+l,p+u,f+m,R+M).normalize();else if(e===jo)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);const e=g2.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ru extends Bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ud=new Ie,g0=new gu,vo=new dl,bo=new H;class fl extends Cn{constructor(t=new ke,e=new Ru){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;ud.copy(s).invert(),g0.copy(t.ray).applyMatrix4(ud);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let b=u,g=p;b<g;b++){const m=c.getX(b);bo.fromBufferAttribute(d,m),pd(bo,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=u,g=p;b<g;b++)bo.fromBufferAttribute(d,b),pd(bo,b,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function pd(n,t,e,i,s,r,a){const o=g0.distanceSqToPoint(n);if(o<e){const l=new H;g0.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class nh extends dn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends dn{constructor(t,e,i=Ms,s,r,a,o=Yn,l=Yn,c,h=Ra,d=1){if(h!==Ra&&h!==Aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new th(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Au extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jo extends ke{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,b=i*2+r,g=s+1,m=new H,f=new H;for(let y=0;y<=b;y++){let _=0,M=0,R=0,T=0;if(y<=i){const v=y/i,x=v*Math.PI/2;M=-h-t*Math.cos(x),R=t*Math.sin(x),T=-t*Math.cos(x),_=v*d}else if(y<=i+r){const v=(y-i)/r;M=-h+v*e,R=t,T=0,_=d+v*u}else{const v=(y-i-r)/i,x=v*Math.PI/2;M=h+t*Math.sin(x),R=t*Math.cos(x),T=t*Math.sin(x),_=d+u+v*d}const E=Math.max(0,Math.min(1,_/p));let S=0;y===0?S=.5/s:y===b&&(S=-.5/s);for(let v=0;v<=s;v++){const x=v/s,w=x*Math.PI*2,C=Math.sin(w),A=Math.cos(w);f.x=-R*A,f.y=M,f.z=R*C,o.push(f.x,f.y,f.z),m.set(-R*A,T,R*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(x+S,E)}if(y>0){const v=(y-1)*g;for(let x=0;x<s;x++){const w=v+x,C=v+x+1,A=y*g+x,L=y*g+x+1;a.push(w,C,A),a.push(C,L,A)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Tn extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new H,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class tn extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let b=0;const g=[],m=i/2;let f=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function y(){const M=new H,R=new H;let T=0;const E=(e-t)/i;for(let S=0;S<=r;S++){const v=[],x=S/r,w=x*(e-t)+t;for(let C=0;C<=s;C++){const A=C/s,L=A*l+o,I=Math.sin(L),D=Math.cos(L);R.x=w*I,R.y=-x*i+m,R.z=w*D,d.push(R.x,R.y,R.z),M.set(I,E,D).normalize(),u.push(M.x,M.y,M.z),p.push(A,1-x),v.push(b++)}g.push(v)}for(let S=0;S<s;S++)for(let v=0;v<r;v++){const x=g[v][S],w=g[v+1][S],C=g[v+1][S+1],A=g[v][S+1];(t>0||v!==0)&&(h.push(x,w,A),T+=3),(e>0||v!==r-1)&&(h.push(w,C,A),T+=3)}c.addGroup(f,T,0),f+=T}function _(M){const R=b,T=new kt,E=new H;let S=0;const v=M===!0?t:e,x=M===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*x,0),u.push(0,x,0),p.push(.5,.5),b++;const w=b;for(let C=0;C<=s;C++){const L=C/s*l+o,I=Math.cos(L),D=Math.sin(L);E.x=v*D,E.y=m*x,E.z=v*I,d.push(E.x,E.y,E.z),u.push(0,x,0),T.x=I*.5+.5,T.y=D*.5*x+.5,p.push(T.x,T.y),b++}for(let C=0;C<s;C++){const A=R+C,L=w+C;M===!0?h.push(L,L+1,A):h.push(L+1,L,A),S+=3}c.addGroup(f,S,M===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sh extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new H,M=new H,R=new H;for(let T=0;T<e.length;T+=3)p(e[T+0],_),p(e[T+1],M),p(e[T+2],R),l(_,M,R,y)}function l(y,_,M,R){const T=R+1,E=[];for(let S=0;S<=T;S++){E[S]=[];const v=y.clone().lerp(M,S/T),x=_.clone().lerp(M,S/T),w=T-S;for(let C=0;C<=w;C++)C===0&&S===T?E[S][C]=v:E[S][C]=v.clone().lerp(x,C/w)}for(let S=0;S<T;S++)for(let v=0;v<2*(T-S)-1;v++){const x=Math.floor(v/2);v%2===0?(u(E[S][x+1]),u(E[S+1][x]),u(E[S][x])):(u(E[S][x+1]),u(E[S+1][x+1]),u(E[S+1][x]))}}function c(y){const _=new H;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){const y=new H;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const M=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;a.push(M,1-R)}b(),d()}function d(){for(let y=0;y<a.length;y+=6){const _=a[y+0],M=a[y+2],R=a[y+4],T=Math.max(_,M,R),E=Math.min(_,M,R);T>.9&&E<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,_){const M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function b(){const y=new H,_=new H,M=new H,R=new H,T=new kt,E=new kt,S=new kt;for(let v=0,x=0;v<r.length;v+=9,x+=6){y.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),T.set(a[x+0],a[x+1]),E.set(a[x+2],a[x+3]),S.set(a[x+4],a[x+5]),R.copy(y).add(_).add(M).divideScalar(3);const w=m(R);g(T,x+0,y,w),g(E,x+2,_,w),g(S,x+4,M,w)}}function g(y,_,M,R){R<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sh(t.vertices,t.indices,t.radius,t.details)}}class ts{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new H,s=[],r=[],a=[],o=new H,l=new Ie;for(let p=0;p<=t;p++){const b=p/t;s[p]=this.getTangentAt(b,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const b=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,b))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let b=1;b<=t;b++)r[b].applyMatrix4(l.makeRotationAxis(s[b],p*b)),a[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cu extends ts{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class v2 extends Cu{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function rh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const xo=new H,Zl=new rh,jl=new rh,Ql=new rh;class Lu extends ts{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),c=xo);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let b=Math.pow(c.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);g<1e-4&&(g=1),b<1e-4&&(b=g),m<1e-4&&(m=g),Zl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,b,g,m),jl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,b,g,m),Ql.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,b,g,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),jl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ql.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Zl.calc(l),jl.calc(l),Ql.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function md(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function b2(n,t){const e=1-n;return e*e*t}function x2(n,t){return 2*(1-n)*n*t}function M2(n,t){return n*n*t}function da(n,t,e,i){return b2(n,t)+x2(n,e)+M2(n,i)}function _2(n,t){const e=1-n;return e*e*e*t}function y2(n,t){const e=1-n;return 3*e*e*n*t}function w2(n,t){return 3*(1-n)*n*n*t}function S2(n,t){return n*n*n*t}function fa(n,t,e,i,s){return _2(n,t)+y2(n,e)+w2(n,i)+S2(n,s)}class T2 extends ts{constructor(t=new kt,e=new kt,i=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new kt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E2 extends ts{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y),fa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class R2 extends ts{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A2 extends ts{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class C2 extends ts{constructor(t=new kt,e=new kt,i=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new kt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pu extends ts{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y),da(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L2 extends ts{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(md(o,l.x,c.x,h.x,d.x),md(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var P2=Object.freeze({__proto__:null,ArcCurve:v2,CatmullRomCurve3:Lu,CubicBezierCurve:T2,CubicBezierCurve3:E2,EllipseCurve:Cu,LineCurve:R2,LineCurve3:A2,QuadraticBezierCurve:C2,QuadraticBezierCurve3:Pu,SplineCurve:L2});class ul extends ke{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new H,u=new kt,p=new H,b=new H,g=new H;let m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,b.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(b)}for(let y=0;y<=e;y++){const _=i+y*h*s,M=Math.sin(_),R=Math.cos(_);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*R,a.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),o.push(u.x,u.y);const E=l[3*T+0]*M,S=l[3*T+1],v=l[3*T+0]*R;c.push(E,S,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const M=_+y*t.length,R=M,T=M+t.length,E=M+t.length+1,S=M+1;r.push(R,T,S),r.push(E,S,T)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.points,t.segments,t.phiStart,t.phiLength)}}class ah extends sh{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ah(t.radius,t.detail)}}class Ei extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],b=[],g=[],m=[];for(let f=0;f<h;f++){const y=f*u-a;for(let _=0;_<c;_++){const M=_*d-r;b.push(M,-y,0),g.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const _=y+c*f,M=y+c*(f+1),R=y+1+c*(f+1),T=y+1+c*f;p.push(_,M,T),p.push(M,R,T)}this.setIndex(p),this.setAttribute("position",new te(b,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class di extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new H,u=new H,p=[],b=[],g=[],m=[];for(let f=0;f<=i;f++){const y=[],_=f/i;let M=0;f===0&&a===0?M=.5/e:f===i&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const T=R/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),b.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(T+M,1-_),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const _=h[f][y+1],M=h[f][y],R=h[f+1][y],T=h[f+1][y+1];(f!==0||a>0)&&p.push(_,M,T),(f!==i-1||l<Math.PI)&&p.push(M,R,T)}this.setIndex(p),this.setAttribute("position",new te(b,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ki extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new H,d=new H,u=new H;for(let p=0;p<=i;p++)for(let b=0;b<=s;b++){const g=b/s*r,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(b/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let b=1;b<=s;b++){const g=(s+1)*p+b-1,m=(s+1)*(p-1)+b-1,f=(s+1)*(p-1)+b,y=(s+1)*p+b;a.push(g,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class oh extends ke{constructor(t=new Pu(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new H,l=new H,c=new kt;let h=new H;const d=[],u=[],p=[],b=[];g(),this.setIndex(b),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function g(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),f()}function m(_){h=t.getPointAt(_/e,h);const M=a.normals[_],R=a.binormals[_];for(let T=0;T<=s;T++){const E=T/s*Math.PI*2,S=Math.sin(E),v=-Math.cos(E);l.x=v*M.x+S*R.x,l.y=v*M.y+S*R.y,l.z=v*M.z+S*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){const R=(s+1)*(_-1)+(M-1),T=(s+1)*_+(M-1),E=(s+1)*_+M,S=(s+1)*(_-1)+M;b.push(R,T,S),b.push(T,E,S)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new oh(new P2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class I2 extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class k2 extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sa extends Bs{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new he(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Kl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class D2{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const p=c[d],b=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const U2=new D2;class lh{constructor(t){this.manager=t!==void 0?t:U2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}lh.DEFAULT_MATERIAL_NAME="__DEFAULT";const cr=new WeakMap;class Iu extends lh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Kl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=cr.get(a);d===void 0&&(d=[],cr.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=La("img");function l(){h(),e&&e(this);const d=cr.get(this)||[];for(let u=0;u<d.length;u++){const p=d[u];p.onLoad&&p.onLoad(this)}cr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Kl.remove(`image:${t}`);const u=cr.get(this)||[];for(let p=0;p<u.length;p++){const b=u[p];b.onError&&b.onError(d)}cr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Ha extends lh{constructor(t){super(t)}load(t,e,i,s){const r=new dn,a=new Iu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class ku extends yu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class N2 extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function gd(n,t,e,i){const s=F2(i);switch(e){case lu:return n*t;case hu:return n*t/s.components*s.byteLength;case j0:return n*t/s.components*s.byteLength;case du:return n*t*2/s.components*s.byteLength;case Q0:return n*t*2/s.components*s.byteLength;case cu:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case K0:return n*t*4/s.components*s.byteLength;case Io:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Do:case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Wc:return Math.max(n,16)*Math.max(t,8)/4;case Gc:case Vc:return Math.max(n,8)*Math.max(t,8)/2;case $c:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case t0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case e0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case n0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case i0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case s0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case r0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case a0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case o0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case l0:case c0:case h0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case d0:case f0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case u0:case p0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F2(n){switch(n){case Ki:case su:return{byteLength:1,components:1};case Ta:case ru:case Oa:return{byteLength:2,components:1};case Y0:case Z0:return{byteLength:2,components:4};case Ms:case q0:case qi:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:X0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=X0);function Du(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function O2(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<d.length;p++){const b=d[u],g=d[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,b=d.length;p<b;p++){const g=d[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var z2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B2=`#ifdef USE_ALPHAHASH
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
#endif`,G2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$2=`#ifdef USE_AOMAP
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
#endif`,X2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q2=`#ifdef USE_BATCHING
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
#endif`,Y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K2=`#ifdef USE_IRIDESCENCE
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
#endif`,J2=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`struct PhysicalMaterial {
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
}`,Og=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t3=`#ifdef USE_MORPHTARGETS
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
#endif`,e3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o3=`#ifdef USE_NORMALMAP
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
#endif`,l3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w3=`float getShadowMask() {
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
}`,S3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T3=`#ifdef USE_SKINNING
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
#endif`,E3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R3=`#ifdef USE_SKINNING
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
#endif`,A3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I3=`#ifdef USE_TRANSMISSION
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
#endif`,k3=`#ifdef USE_TRANSMISSION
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
#endif`,D3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z3=`uniform sampler2D t2D;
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
}`,B3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W3=`#include <common>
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
}`,$3=`#if DEPTH_PACKING == 3200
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
}`,X3=`#define DISTANCE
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
}`,q3=`#define DISTANCE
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
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j3=`uniform float scale;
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
}`,Q3=`uniform vec3 diffuse;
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
}`,K3=`#include <common>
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
}`,J3=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,dv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:z2,alphahash_pars_fragment:B2,alphamap_fragment:G2,alphamap_pars_fragment:H2,alphatest_fragment:V2,alphatest_pars_fragment:W2,aomap_fragment:$2,aomap_pars_fragment:X2,batching_pars_vertex:q2,batching_vertex:Y2,begin_vertex:Z2,beginnormal_vertex:j2,bsdfs:Q2,iridescence_fragment:K2,bumpmap_pars_fragment:J2,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,cube_uv_reflection_fragment:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:ug,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:vg,envmap_common_pars_fragment:bg,envmap_pars_fragment:xg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:yg,fog_pars_vertex:wg,fog_fragment:Sg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Cg,lights_pars_begin:Lg,lights_toon_fragment:Ig,lights_toon_pars_fragment:kg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:zg,lights_fragment_end:Bg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:$g,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Qg,morphcolor_vertex:Kg,morphnormal_vertex:Jg,morphtarget_pars_vertex:t3,morphtarget_vertex:e3,normal_fragment_begin:n3,normal_fragment_maps:i3,normal_pars_fragment:s3,normal_pars_vertex:r3,normal_vertex:a3,normalmap_pars_fragment:o3,clearcoat_normal_fragment_begin:l3,clearcoat_normal_fragment_maps:c3,clearcoat_pars_fragment:h3,iridescence_pars_fragment:d3,opaque_fragment:f3,packing:u3,premultiplied_alpha_fragment:p3,project_vertex:m3,dithering_fragment:g3,dithering_pars_fragment:v3,roughnessmap_fragment:b3,roughnessmap_pars_fragment:x3,shadowmap_pars_fragment:M3,shadowmap_pars_vertex:_3,shadowmap_vertex:y3,shadowmask_pars_fragment:w3,skinbase_vertex:S3,skinning_pars_vertex:T3,skinning_vertex:E3,skinnormal_vertex:R3,specularmap_fragment:A3,specularmap_pars_fragment:C3,tonemapping_fragment:L3,tonemapping_pars_fragment:P3,transmission_fragment:I3,transmission_pars_fragment:k3,uv_pars_fragment:D3,uv_pars_vertex:U3,uv_vertex:N3,worldpos_vertex:F3,background_vert:O3,background_frag:z3,backgroundCube_vert:B3,backgroundCube_frag:G3,cube_vert:H3,cube_frag:V3,depth_vert:W3,depth_frag:$3,distanceRGBA_vert:X3,distanceRGBA_frag:q3,equirect_vert:Y3,equirect_frag:Z3,linedashed_vert:j3,linedashed_frag:Q3,meshbasic_vert:K3,meshbasic_frag:J3,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:dv,points_vert:fv,points_frag:uv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:vv},Ct={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ci={basic:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:An([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:An([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:An([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:An([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:An([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:An([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:An([Ct.common,Ct.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:An([Ct.lights,Ct.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:An([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Mo={r:0,b:0,g:0},As=new Ji,bv=new Ie;function xv(n,t,e,i,s,r,a){const o=new he(0);let l=r===!0?0:1,c,h,d=null,u=0,p=null;function b(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1;const R=b(_);R===null?f(o,l):R&&R.isColor&&(f(R,1),M=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){const R=b(M);R&&(R.isCubeTexture||R.mapping===hl)?(h===void 0&&(h=new Ve(new _s(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Ur(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(M.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(As)),h.material.toneMapped=Te.getTransfer(R.colorSpace)!==Pe,(d!==R||u!==R.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ve(new Ei(2,2),new We({name:"BackgroundMaterial",uniforms:Ur(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Te.getTransfer(R.colorSpace)!==Pe,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,M){_.getRGB(Mo,_u(n)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:g,addToRenderList:m,dispose:y}}function Mv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(x,w,C,A,L){let I=!1;const D=d(A,C,w);r!==D&&(r=D,c(r.object)),I=p(x,A,C,L),I&&b(x,A,C,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(x,w,C,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function d(x,w,C){const A=C.wireframe===!0;let L=i[x.id];L===void 0&&(L={},i[x.id]=L);let I=L[w.id];I===void 0&&(I={},L[w.id]=I);let D=I[A];return D===void 0&&(D=u(l()),I[A]=D),D}function u(x){const w=[],C=[],A=[];for(let L=0;L<e;L++)w[L]=0,C[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:A,object:x,attributes:{},index:null}}function p(x,w,C,A){const L=r.attributes,I=w.attributes;let D=0;const N=C.getAttributes();for(const U in N)if(N[U].location>=0){const W=L[U];let at=I[U];if(at===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),W===void 0||W.attribute!==at||at&&W.data!==at.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function b(x,w,C,A){const L={},I=w.attributes;let D=0;const N=C.getAttributes();for(const U in N)if(N[U].location>=0){let W=I[U];W===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(W=x.instanceColor));const at={};at.attribute=W,W&&W.data&&(at.data=W.data),L[U]=at,D++}r.attributes=L,r.attributesNum=D,r.index=A}function g(){const x=r.newAttributes;for(let w=0,C=x.length;w<C;w++)x[w]=0}function m(x){f(x,0)}function f(x,w){const C=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;C[x]=1,A[x]===0&&(n.enableVertexAttribArray(x),A[x]=1),L[x]!==w&&(n.vertexAttribDivisor(x,w),L[x]=w)}function y(){const x=r.newAttributes,w=r.enabledAttributes;for(let C=0,A=w.length;C<A;C++)w[C]!==x[C]&&(n.disableVertexAttribArray(C),w[C]=0)}function _(x,w,C,A,L,I,D){D===!0?n.vertexAttribIPointer(x,w,C,L,I):n.vertexAttribPointer(x,w,C,A,L,I)}function M(x,w,C,A){g();const L=A.attributes,I=C.getAttributes(),D=w.defaultAttributeValues;for(const N in I){const U=I[N];if(U.location>=0){let z=L[N];if(z===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(z=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(z=x.instanceColor)),z!==void 0){const W=z.normalized,at=z.itemSize,ht=t.get(z);if(ht===void 0)continue;const mt=ht.buffer,At=ht.type,q=ht.bytesPerElement,B=At===n.INT||At===n.UNSIGNED_INT||z.gpuType===q0;if(z.isInterleavedBufferAttribute){const J=z.data,et=J.stride,ut=z.offset;if(J.isInstancedInterleavedBuffer){for(let st=0;st<U.locationSize;st++)f(U.location+st,J.meshPerAttribute);x.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<U.locationSize;st++)m(U.location+st);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let st=0;st<U.locationSize;st++)_(U.location+st,at/U.locationSize,At,W,et*q,(ut+at/U.locationSize*st)*q,B)}else{if(z.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)f(U.location+J,z.meshPerAttribute);x.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let J=0;J<U.locationSize;J++)m(U.location+J);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let J=0;J<U.locationSize;J++)_(U.location+J,at/U.locationSize,At,W,at*q,at/U.locationSize*J*q,B)}}else if(D!==void 0){const W=D[N];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(U.location,W);break;case 3:n.vertexAttrib3fv(U.location,W);break;case 4:n.vertexAttrib4fv(U.location,W);break;default:n.vertexAttrib1fv(U.location,W)}}}}y()}function R(){S();for(const x in i){const w=i[x];for(const C in w){const A=w[C];for(const L in A)h(A[L].object),delete A[L];delete w[C]}delete i[x]}}function T(x){if(i[x.id]===void 0)return;const w=i[x.id];for(const C in w){const A=w[C];for(const L in A)h(A[L].object),delete A[L];delete w[C]}delete i[x.id]}function E(x){for(const w in i){const C=i[w];if(C[x.id]===void 0)continue;const A=C[x.id];for(const L in A)h(A[L].object),delete A[L];delete C[x.id]}}function S(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function _v(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let b=0;b<d;b++)p+=h[b];e.update(p,i,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<c.length;b++)a(c[b],h[b],u[b]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let b=0;for(let g=0;g<d;g++)b+=h[g]*u[g];e.update(b,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function yv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const S=E===Oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ki&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==qi&&!S)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=b>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:R,maxSamples:T}}function wv(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Ps,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const b=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||b===null||b.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,_=y*4;let M=f.clippingState||null;l.value=M,M=h(b,u,_,p);for(let R=0;R!==_;++R)M[R]=e[R];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,b){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,b!==!0||m===null){const f=p+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,M=p;_!==g;++_,M+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Sv(n){let t=new WeakMap;function e(a,o){return o===zc?a.mapping=Ir:o===Bc&&(a.mapping=kr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===zc||o===Bc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new d2(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Mr=4,vd=[.125,.215,.35,.446,.526,.582],Us=20,Jl=new ku,bd=new he;let tc=null,ec=0,nc=0,ic=!1;const Is=(1+Math.sqrt(5))/2,hr=1/Is,xd=[new H(-Is,hr,0),new H(Is,hr,0),new H(-hr,0,Is),new H(hr,0,Is),new H(0,Is,-hr),new H(0,Is,hr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Tv=new H;class Md{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Tv}=r;tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Oa,format:ci,colorSpace:Dr,depthBuffer:!1},s=_d(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ev(r)),this._blurMaterial=Rv(r,t,e)}return s}_compileMaterial(t){const e=new Ve(this._lodPlanes[0],t);this._renderer.compile(e,Jl)}_sceneToCubeUV(t,e,i,s,r){const l=new mn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(bd),d.toneMapping=vs,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new zs({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),m=new Ve(new _s,g);let f=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,f=!0):(g.color.copy(bd),f=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const R=this._cubeSize;_o(s,M*R,_>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ir||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;_o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Jl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xd[(s-r-1)%xd.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ve(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,b=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Us-1),g=r/b,m=isFinite(r)?1+Math.floor(h*g):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);const f=[];let y=0;for(let E=0;E<Us;++E){const S=E/g,v=Math.exp(-S*S/2);f.push(v),E===0?y+=v:E<m&&(y+=2*v)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=b,u.mipInt.value=_-i;const M=this._sizeLods[s],R=3*M*(s>_-Mr?s-_+Mr:0),T=4*(this._cubeSize-M);_o(e,R,T,3*M,2*M),l.setRenderTarget(e),l.render(d,Jl)}}function Ev(n){const t=[],e=[],i=[];let s=n;const r=n-Mr+1+vd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Mr?l=vd[a-n+Mr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,b=6,g=3,m=2,f=1,y=new Float32Array(g*b*p),_=new Float32Array(m*b*p),M=new Float32Array(f*b*p);for(let T=0;T<p;T++){const E=T%3*2/3-1,S=T>2?0:-1,v=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];y.set(v,g*b*T),_.set(u,m*b*T);const x=[T,T,T,T,T,T];M.set(x,f*b*T)}const R=new ke;R.setAttribute("position",new vn(y,g)),R.setAttribute("uv",new vn(_,m)),R.setAttribute("faceIndex",new vn(M,f)),t.push(R),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _d(n,t,e){const i=new Zn(n,t,e);return i.texture.mapping=hl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rv(n,t,e){const i=new Float32Array(Us),s=new H(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function yd(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function wd(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function Av(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===zc||l===Bc,h=l===Ir||l===kr;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Md(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Md(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Cv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Pa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lv(n,t,e,i){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const b in u.attributes)t.remove(u.attributes[b]);u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],n.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,b=d.attributes.position;let g=0;if(p!==null){const y=p.array;g=p.version;for(let _=0,M=y.length;_<M;_+=3){const R=y[_+0],T=y[_+1],E=y[_+2];u.push(R,T,T,E,E,R)}}else if(b!==void 0){const y=b.array;g=b.version;for(let _=0,M=y.length/3-1;_<M;_+=3){const R=_+0,T=_+1,E=_+2;u.push(R,T,T,E,E,R)}}else return;const m=new(pu(u)?Mu:xu)(u,1);m.version=g;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Pv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,b){b!==0&&(n.drawElementsInstanced(i,p,r,u*a,b),e.update(p,i,b))}function h(u,p,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,b);let m=0;for(let f=0;f<b;f++)m+=p[f];e.update(m,i,1)}function d(u,p,b,g){if(b===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,g,0,b);let f=0;for(let y=0;y<b;y++)f+=p[y]*g[y];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Iv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,t,e){const i=new WeakMap,s=new Fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let x=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var p=x;u!==void 0&&u.texture.dispose();const b=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;b===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let R=o.attributes.position.count*M,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*T*4*d),S=new mu(E,R,T,d);S.type=qi,S.needsUpdate=!0;const v=M*4;for(let w=0;w<d;w++){const C=f[w],A=y[w],L=_[w],I=R*T*4*w;for(let D=0;D<C.count;D++){const N=D*v;b===!0&&(s.fromBufferAttribute(C,D),E[I+N+0]=s.x,E[I+N+1]=s.y,E[I+N+2]=s.z,E[I+N+3]=0),g===!0&&(s.fromBufferAttribute(A,D),E[I+N+4]=s.x,E[I+N+5]=s.y,E[I+N+6]=s.z,E[I+N+7]=0),m===!0&&(s.fromBufferAttribute(L,D),E[I+N+8]=s.x,E[I+N+9]=s.y,E[I+N+10]=s.z,E[I+N+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new kt(R,T)},i.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let b=0;for(let m=0;m<c.length;m++)b+=c[m];const g=o.morphTargetsRelative?1:1-b;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Dv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Uu=new dn,Sd=new ih(1,1),Nu=new mu,Fu=new Ym,Ou=new wu,Td=[],Ed=[],Rd=new Float32Array(16),Ad=new Float32Array(9),Cd=new Float32Array(4);function Or(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pl(n,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function Fv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function Ov(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function zv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(fn(e,i))return;Cd.set(i),n.uniformMatrix2fv(this.addr,!1,Cd),un(e,i)}}function Bv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(fn(e,i))return;Ad.set(i),n.uniformMatrix3fv(this.addr,!1,Ad),un(e,i)}}function Gv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(fn(e,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),un(e,i)}}function Hv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function Wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function $v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function Xv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function jv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sd.compareFunction=uu,r=Sd):r=Uu,e.setTexture2D(t||r,s)}function Qv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fu,s)}function Kv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ou,s)}function Jv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nu,s)}function t4(n){switch(n){case 5126:return Uv;case 35664:return Nv;case 35665:return Fv;case 35666:return Ov;case 35674:return zv;case 35675:return Bv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return $v;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Jv}}function e4(n,t){n.uniform1fv(this.addr,t)}function n4(n,t){const e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function i4(n,t){const e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function s4(n,t){const e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function r4(n,t){const e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a4(n,t){const e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function o4(n,t){const e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function l4(n,t){n.uniform1iv(this.addr,t)}function c4(n,t){n.uniform2iv(this.addr,t)}function h4(n,t){n.uniform3iv(this.addr,t)}function d4(n,t){n.uniform4iv(this.addr,t)}function f4(n,t){n.uniform1uiv(this.addr,t)}function u4(n,t){n.uniform2uiv(this.addr,t)}function p4(n,t){n.uniform3uiv(this.addr,t)}function m4(n,t){n.uniform4uiv(this.addr,t)}function g4(n,t,e){const i=this.cache,s=t.length,r=pl(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Uu,r[a])}function v4(n,t,e){const i=this.cache,s=t.length,r=pl(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fu,r[a])}function b4(n,t,e){const i=this.cache,s=t.length,r=pl(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ou,r[a])}function x4(n,t,e){const i=this.cache,s=t.length,r=pl(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nu,r[a])}function M4(n){switch(n){case 5126:return e4;case 35664:return n4;case 35665:return i4;case 35666:return s4;case 35674:return r4;case 35675:return a4;case 35676:return o4;case 5124:case 35670:return l4;case 35667:case 35671:return c4;case 35668:case 35672:return h4;case 35669:case 35673:return d4;case 5125:return f4;case 36294:return u4;case 36295:return p4;case 36296:return m4;case 35678:case 36198:case 36298:case 36306:case 35682:return g4;case 35679:case 36299:case 36307:return v4;case 35680:case 36300:case 36308:case 36293:return b4;case 36289:case 36303:case 36311:case 36292:return x4}}class _4{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t4(e.type)}}class y4{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M4(e.type)}}class w4{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function Ld(n,t){n.seq.push(t),n.map[t.id]=t}function S4(n,t,e){const i=n.name,s=i.length;for(sc.lastIndex=0;;){const r=sc.exec(i),a=sc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ld(e,c===void 0?new _4(o,n,t):new y4(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new w4(o),Ld(e,d)),e=d}}}class No{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);S4(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Pd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const T4=37297;let E4=0;function R4(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Id=new de;function A4(n){Te._getMatrix(Id,Te.workingColorSpace,n);const t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case Zo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+R4(n.getShaderSource(t),o)}else return r}function C4(n,t){const e=A4(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L4(n,t){let e;switch(t){case om:e="Linear";break;case lm:e="Reinhard";break;case cm:e="Cineon";break;case hm:e="ACESFilmic";break;case fm:e="AgX";break;case um:e="Neutral";break;case dm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new H;function P4(){Te.getLuminanceCoefficients(yo);const n=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function k4(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D4(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ra(n){return n!==""}function Dd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ud(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U4=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(n){return n.replace(U4,F4)}const N4=new Map;function F4(n,t){let e=ue[t];if(e===void 0){const i=N4.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return v0(e)}const O4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(O4,z4)}function z4(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function B4(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function G4(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case kr:t="ENVMAP_TYPE_CUBE";break;case hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H4(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function V4(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nu:t="ENVMAP_BLENDING_MULTIPLY";break;case rm:t="ENVMAP_BLENDING_MIX";break;case am:t="ENVMAP_BLENDING_ADD";break}return t}function W4(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $4(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=B4(e),c=G4(e),h=H4(e),d=V4(e),u=W4(e),p=I4(e),b=k4(r),g=s.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(ra).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(ra).join(`
`),f.length>0&&(f+=`
`)):(m=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),f=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?ue.tonemapping_pars_fragment:"",e.toneMapping!==vs?L4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,C4("linearToOutputTexel",e.outputColorSpace),P4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=v0(a),a=Dd(a,e),a=Ud(a,e),o=v0(o),o=Dd(o,e),o=Ud(o,e),a=Nd(a),o=Nd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=y+m+a,M=y+f+o,R=Pd(s,s.VERTEX_SHADER,_),T=Pd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,R),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(w){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",A=s.getShaderInfoLog(R)||"",L=s.getShaderInfoLog(T)||"",I=C.trim(),D=A.trim(),N=L.trim();let U=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,T);else{const W=kd(s,R,"vertex"),at=kd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+W+`
`+at)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||N==="")&&(z=!1);z&&(w.diagnostics={runnable:U,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:f}})}s.deleteShader(R),s.deleteShader(T),S=new No(s,g),v=D4(s,g)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,T4)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E4++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=T,this}let X4=0;class q4{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Y4(t),e.set(t,i)),i}}class Y4{constructor(t){this.id=X4++,this.code=t,this.usedTimes=0}}function Z4(n,t,e,i,s,r,a){const o=new vu,l=new q4,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,x,w,C,A){const L=C.fog,I=A.geometry,D=v.isMeshStandardMaterial?C.environment:null,N=(v.isMeshStandardMaterial?e:t).get(v.envMap||D),U=N&&N.mapping===hl?N.image.height:null,z=b[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,at=W!==void 0?W.length:0;let ht=0;I.morphAttributes.position!==void 0&&(ht=1),I.morphAttributes.normal!==void 0&&(ht=2),I.morphAttributes.color!==void 0&&(ht=3);let mt,At,q,B;if(z){const Ee=Ci[z];mt=Ee.vertexShader,At=Ee.fragmentShader}else mt=v.vertexShader,At=v.fragmentShader,l.update(v),q=l.getVertexShaderID(v),B=l.getFragmentShaderID(v);const J=n.getRenderTarget(),et=n.state.buffers.depth.getReversed(),ut=A.isInstancedMesh===!0,st=A.isBatchedMesh===!0,Et=!!v.map,se=!!v.matcap,G=!!N,ce=!!v.aoMap,Qt=!!v.lightMap,Ft=!!v.bumpMap,Y=!!v.normalMap,Tt=!!v.displacementMap,dt=!!v.emissiveMap,Dt=!!v.metalnessMap,Zt=!!v.roughnessMap,zt=v.anisotropy>0,O=v.clearcoat>0,k=v.dispersion>0,Q=v.iridescence>0,ot=v.sheen>0,lt=v.transmission>0,tt=zt&&!!v.anisotropyMap,It=O&&!!v.clearcoatMap,bt=O&&!!v.clearcoatNormalMap,Gt=O&&!!v.clearcoatRoughnessMap,$t=Q&&!!v.iridescenceMap,gt=Q&&!!v.iridescenceThicknessMap,Lt=ot&&!!v.sheenColorMap,Kt=ot&&!!v.sheenRoughnessMap,Vt=!!v.specularMap,_t=!!v.specularColorMap,Xt=!!v.specularIntensityMap,$=lt&&!!v.transmissionMap,vt=lt&&!!v.thicknessMap,wt=!!v.gradientMap,Ut=!!v.alphaMap,xt=v.alphaTest>0,ft=!!v.alphaHash,Wt=!!v.extensions;let oe=vs;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(oe=n.toneMapping);const Ne={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:At,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:B,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:st,batchingColor:st&&A._colorsTexture!==null,instancing:ut,instancingColor:ut&&A.instanceColor!==null,instancingMorph:ut&&A.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Dr,alphaToCoverage:!!v.alphaToCoverage,map:Et,matcap:se,envMap:G,envMapMode:G&&N.mapping,envMapCubeUVHeight:U,aoMap:ce,lightMap:Qt,bumpMap:Ft,normalMap:Y,displacementMap:u&&Tt,emissiveMap:dt,normalMapObjectSpace:Y&&v.normalMapType===vm,normalMapTangentSpace:Y&&v.normalMapType===fu,metalnessMap:Dt,roughnessMap:Zt,anisotropy:zt,anisotropyMap:tt,clearcoat:O,clearcoatMap:It,clearcoatNormalMap:bt,clearcoatRoughnessMap:Gt,dispersion:k,iridescence:Q,iridescenceMap:$t,iridescenceThicknessMap:gt,sheen:ot,sheenColorMap:Lt,sheenRoughnessMap:Kt,specularMap:Vt,specularColorMap:_t,specularIntensityMap:Xt,transmission:lt,transmissionMap:$,thicknessMap:vt,gradientMap:wt,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:Ut,alphaTest:xt,alphaHash:ft,combine:v.combine,mapUv:Et&&g(v.map.channel),aoMapUv:ce&&g(v.aoMap.channel),lightMapUv:Qt&&g(v.lightMap.channel),bumpMapUv:Ft&&g(v.bumpMap.channel),normalMapUv:Y&&g(v.normalMap.channel),displacementMapUv:Tt&&g(v.displacementMap.channel),emissiveMapUv:dt&&g(v.emissiveMap.channel),metalnessMapUv:Dt&&g(v.metalnessMap.channel),roughnessMapUv:Zt&&g(v.roughnessMap.channel),anisotropyMapUv:tt&&g(v.anisotropyMap.channel),clearcoatMapUv:It&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:bt&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(v.sheenRoughnessMap.channel),specularMapUv:Vt&&g(v.specularMap.channel),specularColorMapUv:_t&&g(v.specularColorMap.channel),specularIntensityMapUv:Xt&&g(v.specularIntensityMap.channel),transmissionMapUv:$&&g(v.transmissionMap.channel),thicknessMapUv:vt&&g(v.thicknessMap.channel),alphaMapUv:Ut&&g(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Y||zt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(Et||Ut),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:et,skinning:A.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ht,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&Te.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:dt&&v.emissiveMap.isVideoTexture===!0&&Te.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gn,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function f(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)x.push(w),x.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(y(x,v),_(x,v),x.push(n.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function y(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function _(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const x=b[v.type];let w;if(x){const C=Ci[x];w=o2.clone(C.uniforms)}else w=v.uniforms;return w}function R(v,x){let w;for(let C=0,A=h.length;C<A;C++){const L=h[C];if(L.cacheKey===x){w=L,++w.usedTimes;break}}return w===void 0&&(w=new $4(n,x,v,r),h.push(w)),w}function T(v){if(--v.usedTimes===0){const x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:S}}function j4(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Q4(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Od(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,p,b,g,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=b,f.renderOrder=d.renderOrder,f.z=g,f.group=m),t++,f}function o(d,u,p,b,g,m){const f=a(d,u,p,b,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(d,u,p,b,g,m){const f=a(d,u,p,b,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Q4),i.length>1&&i.sort(u||Od),s.length>1&&s.sort(u||Od)}function h(){for(let d=t,u=n.length;d<u;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function K4(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new zd,n.set(i,[a])):s>=r.length?(a=new zd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function J4(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new he};break;case"SpotLight":e={position:new H,direction:new H,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function t5(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let e5=0;function n5(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function i5(n){const t=new J4,e=t5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const s=new H,r=new Ie,a=new Ie;function o(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,b=0,g=0,m=0,f=0,y=0,_=0,M=0,R=0,T=0,E=0;c.sort(n5);for(let v=0,x=c.length;v<x;v++){const w=c[v],C=w.color,A=w.intensity,L=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=C.r*A,d+=C.g*A,u+=C.b*A;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],A);E++}else if(w.isDirectionalLight){const D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const N=w.shadow,U=e.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=w.shadow.matrix,y++}i.directional[p]=D,p++}else if(w.isSpotLight){const D=t.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(C).multiplyScalar(A),D.distance=L,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[g]=D;const N=w.shadow;if(w.map&&(i.spotLightMap[R]=w.map,R++,N.updateMatrices(w),w.castShadow&&T++),i.spotLightMatrix[g]=N.matrix,w.castShadow){const U=e.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.spotShadow[g]=U,i.spotShadowMap[g]=I,M++}g++}else if(w.isRectAreaLight){const D=t.get(w);D.color.copy(C).multiplyScalar(A),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=D,m++}else if(w.isPointLight){const D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){const N=w.shadow,U=e.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,i.pointShadow[b]=U,i.pointShadowMap[b]=I,i.pointShadowMatrix[b]=w.shadow.matrix,_++}i.point[b]=D,b++}else if(w.isHemisphereLight){const D=t.get(w);D.skyColor.copy(w.color).multiplyScalar(A),D.groundColor.copy(w.groundColor).multiplyScalar(A),i.hemi[f]=D,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const S=i.hash;(S.directionalLength!==p||S.pointLength!==b||S.spotLength!==g||S.rectAreaLength!==m||S.hemiLength!==f||S.numDirectionalShadows!==y||S.numPointShadows!==_||S.numSpotShadows!==M||S.numSpotMaps!==R||S.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=b,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,S.directionalLength=p,S.pointLength=b,S.spotLength=g,S.rectAreaLength=m,S.hemiLength=f,S.numDirectionalShadows=y,S.numPointShadows=_,S.numSpotShadows=M,S.numSpotMaps=R,S.numLightProbes=E,i.version=e5++)}function l(c,h){let d=0,u=0,p=0,b=0,g=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const _=c[f];if(_.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const M=i.rectArea[b];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Bd(n){const t=new i5(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function s5(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Bd(n),t.set(s,[o])):r>=a.length?(o=new Bd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const r5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a5=`uniform sampler2D shadow_pass;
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
}`;function o5(n,t,e){let i=new Eu;const s=new kt,r=new kt,a=new Fe,o=new I2({depthPacking:gm}),l=new k2,c={},h=e.maxTextureSize,d={[xs]:On,[On]:xs,[gn]:gn},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:r5,fragmentShader:a5}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const b=new ke;b.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ve(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let f=this.type;this.render=function(T,E,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const v=n.getRenderTarget(),x=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),C=n.state;C.setBlending(gs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const A=f!==Hi&&this.type===Hi,L=f===Hi&&this.type!==Hi;for(let I=0,D=T.length;I<D;I++){const N=T[I],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const z=U.getFrameExtents();if(s.multiply(z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,U.mapSize.y=r.y)),U.map===null||A===!0||L===!0){const at=this.type!==Hi?{minFilter:Yn,magFilter:Yn}:{};U.map!==null&&U.map.dispose(),U.map=new Zn(s.x,s.y,at),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const W=U.getViewportCount();for(let at=0;at<W;at++){const ht=U.getViewport(at);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),C.viewport(a),U.updateMatrices(N,at),i=U.getFrustum(),M(E,S,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===Hi&&y(U,S),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,x,w)};function y(T,E){const S=t.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,S,u,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,S,p,g,null)}function _(T,E,S,v){let x=null;const w=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)x=w;else if(x=S.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=x.uuid,A=E.uuid;let L=c[C];L===void 0&&(L={},c[C]=L);let I=L[A];I===void 0&&(I=x.clone(),L[A]=I,E.addEventListener("dispose",R)),x=I}if(x.visible=E.visible,x.wireframe=E.wireframe,v===Hi?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:d[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,S.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const C=n.properties.get(x);C.light=S}return x}function M(T,E,S,v,x){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Hi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const A=t.update(T),L=T.material;if(Array.isArray(L)){const I=A.groups;for(let D=0,N=I.length;D<N;D++){const U=I[D],z=L[U.materialIndex];if(z&&z.visible){const W=_(T,z,v,x);T.onBeforeShadow(n,T,E,S,A,W,U),n.renderBufferDirect(S,null,A,W,T,U),T.onAfterShadow(n,T,E,S,A,W,U)}}}else if(L.visible){const I=_(T,L,v,x);T.onBeforeShadow(n,T,E,S,A,I,null),n.renderBufferDirect(S,null,A,I,T,null),T.onAfterShadow(n,T,E,S,A,I,null)}}const C=T.children;for(let A=0,L=C.length;A<L;A++)M(C[A],E,S,v,x)}function R(T){T.target.removeEventListener("dispose",R);for(const S in c){const v=c[S],x=T.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}const l5={[kc]:qo,[Dc]:Fc,[Uc]:Oc,[Pr]:Nc,[qo]:kc,[Fc]:Dc,[Oc]:Uc,[Nc]:Pr};function c5(n,t){function e(){let $=!1;const vt=new Fe;let wt=null;const Ut=new Fe(0,0,0,0);return{setMask:function(xt){wt!==xt&&!$&&(n.colorMask(xt,xt,xt,xt),wt=xt)},setLocked:function(xt){$=xt},setClear:function(xt,ft,Wt,oe,Ne){Ne===!0&&(xt*=oe,ft*=oe,Wt*=oe),vt.set(xt,ft,Wt,oe),Ut.equals(vt)===!1&&(n.clearColor(xt,ft,Wt,oe),Ut.copy(vt))},reset:function(){$=!1,wt=null,Ut.set(-1,0,0,0)}}}function i(){let $=!1,vt=!1,wt=null,Ut=null,xt=null;return{setReversed:function(ft){if(vt!==ft){const Wt=t.get("EXT_clip_control");ft?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),vt=ft;const oe=xt;xt=null,this.setClear(oe)}},getReversed:function(){return vt},setTest:function(ft){ft?J(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(ft){wt!==ft&&!$&&(n.depthMask(ft),wt=ft)},setFunc:function(ft){if(vt&&(ft=l5[ft]),Ut!==ft){switch(ft){case kc:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Uc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=ft}},setLocked:function(ft){$=ft},setClear:function(ft){xt!==ft&&(vt&&(ft=1-ft),n.clearDepth(ft),xt=ft)},reset:function(){$=!1,wt=null,Ut=null,xt=null,vt=!1}}}function s(){let $=!1,vt=null,wt=null,Ut=null,xt=null,ft=null,Wt=null,oe=null,Ne=null;return{setTest:function(Ee){$||(Ee?J(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ee){vt!==Ee&&!$&&(n.stencilMask(Ee),vt=Ee)},setFunc:function(Ee,Di,Ri){(wt!==Ee||Ut!==Di||xt!==Ri)&&(n.stencilFunc(Ee,Di,Ri),wt=Ee,Ut=Di,xt=Ri)},setOp:function(Ee,Di,Ri){(ft!==Ee||Wt!==Di||oe!==Ri)&&(n.stencilOp(Ee,Di,Ri),ft=Ee,Wt=Di,oe=Ri)},setLocked:function(Ee){$=Ee},setClear:function(Ee){Ne!==Ee&&(n.clearStencil(Ee),Ne=Ee)},reset:function(){$=!1,vt=null,wt=null,Ut=null,xt=null,ft=null,Wt=null,oe=null,Ne=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],b=null,g=!1,m=null,f=null,y=null,_=null,M=null,R=null,T=null,E=new he(0,0,0),S=0,v=!1,x=null,w=null,C=null,A=null,L=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=N>=2);let z=null,W={};const at=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),mt=new Fe().fromArray(at),At=new Fe().fromArray(ht);function q($,vt,wt,Ut){const xt=new Uint8Array(4),ft=n.createTexture();n.bindTexture($,ft),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<wt;Wt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(vt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return ft}const B={};B[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(Pr),Ft(!1),Y(Gh),J(n.CULL_FACE),ce(gs);function J($){h[$]!==!0&&(n.enable($),h[$]=!0)}function et($){h[$]!==!1&&(n.disable($),h[$]=!1)}function ut($,vt){return d[$]!==vt?(n.bindFramebuffer($,vt),d[$]=vt,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function st($,vt){let wt=p,Ut=!1;if($){wt=u.get(vt),wt===void 0&&(wt=[],u.set(vt,wt));const xt=$.textures;if(wt.length!==xt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Wt=xt.length;ft<Wt;ft++)wt[ft]=n.COLOR_ATTACHMENT0+ft;wt.length=xt.length,Ut=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(wt)}function Et($){return b!==$?(n.useProgram($),b=$,!0):!1}const se={[Ds]:n.FUNC_ADD,[Hp]:n.FUNC_SUBTRACT,[Vp]:n.FUNC_REVERSE_SUBTRACT};se[Wp]=n.MIN,se[$p]=n.MAX;const G={[Xp]:n.ZERO,[qp]:n.ONE,[Yp]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[tm]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[jp]:n.DST_ALPHA,[Zp]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Qp]:n.ONE_MINUS_DST_ALPHA,[em]:n.CONSTANT_COLOR,[nm]:n.ONE_MINUS_CONSTANT_COLOR,[im]:n.CONSTANT_ALPHA,[sm]:n.ONE_MINUS_CONSTANT_ALPHA};function ce($,vt,wt,Ut,xt,ft,Wt,oe,Ne,Ee){if($===gs){g===!0&&(et(n.BLEND),g=!1);return}if(g===!1&&(J(n.BLEND),g=!0),$!==Gp){if($!==m||Ee!==v){if((f!==Ds||M!==Ds)&&(n.blendEquation(n.FUNC_ADD),f=Ds,M=Ds),Ee)switch($){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,_=null,R=null,T=null,E.set(0,0,0),S=0,m=$,v=Ee}return}xt=xt||vt,ft=ft||wt,Wt=Wt||Ut,(vt!==f||xt!==M)&&(n.blendEquationSeparate(se[vt],se[xt]),f=vt,M=xt),(wt!==y||Ut!==_||ft!==R||Wt!==T)&&(n.blendFuncSeparate(G[wt],G[Ut],G[ft],G[Wt]),y=wt,_=Ut,R=ft,T=Wt),(oe.equals(E)===!1||Ne!==S)&&(n.blendColor(oe.r,oe.g,oe.b,Ne),E.copy(oe),S=Ne),m=$,v=!1}function Qt($,vt){$.side===gn?et(n.CULL_FACE):J(n.CULL_FACE);let wt=$.side===On;vt&&(wt=!wt),Ft(wt),$.blending===Sr&&$.transparent===!1?ce(gs):ce($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);const Ut=$.stencilWrite;o.setTest(Ut),Ut&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),dt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft($){x!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),x=$)}function Y($){$!==Op?(J(n.CULL_FACE),$!==w&&($===Gh?n.cullFace(n.BACK):$===zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),w=$}function Tt($){$!==C&&(D&&n.lineWidth($),C=$)}function dt($,vt,wt){$?(J(n.POLYGON_OFFSET_FILL),(A!==vt||L!==wt)&&(n.polygonOffset(vt,wt),A=vt,L=wt)):et(n.POLYGON_OFFSET_FILL)}function Dt($){$?J(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Zt($){$===void 0&&($=n.TEXTURE0+I-1),z!==$&&(n.activeTexture($),z=$)}function zt($,vt,wt){wt===void 0&&(z===null?wt=n.TEXTURE0+I-1:wt=z);let Ut=W[wt];Ut===void 0&&(Ut={type:void 0,texture:void 0},W[wt]=Ut),(Ut.type!==$||Ut.texture!==vt)&&(z!==wt&&(n.activeTexture(wt),z=wt),n.bindTexture($,vt||B[$]),Ut.type=$,Ut.texture=vt)}function O(){const $=W[z];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function k(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function lt(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Gt(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function $t(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt($){mt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),mt.copy($))}function Kt($){At.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),At.copy($))}function Vt($,vt){let wt=c.get(vt);wt===void 0&&(wt=new WeakMap,c.set(vt,wt));let Ut=wt.get($);Ut===void 0&&(Ut=n.getUniformBlockIndex(vt,$.name),wt.set($,Ut))}function _t($,vt){const Ut=c.get(vt).get($);l.get(vt)!==Ut&&(n.uniformBlockBinding(vt,Ut,$.__bindingPointIndex),l.set(vt,Ut))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,W={},d={},u=new WeakMap,p=[],b=null,g=!1,m=null,f=null,y=null,_=null,M=null,R=null,T=null,E=new he(0,0,0),S=0,v=!1,x=null,w=null,C=null,A=null,L=null,mt.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:et,bindFramebuffer:ut,drawBuffers:st,useProgram:Et,setBlending:ce,setMaterial:Qt,setFlipSided:Ft,setCullFace:Y,setLineWidth:Tt,setPolygonOffset:dt,setScissorTest:Dt,activeTexture:Zt,bindTexture:zt,unbindTexture:O,compressedTexImage2D:k,compressedTexImage3D:Q,texImage2D:$t,texImage3D:gt,updateUBOMapping:Vt,uniformBlockBinding:_t,texStorage2D:bt,texStorage3D:Gt,texSubImage2D:ot,texSubImage3D:lt,compressedTexSubImage2D:tt,compressedTexSubImage3D:It,scissor:Lt,viewport:Kt,reset:Xt}}function h5(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,k){return p?new OffscreenCanvas(O,k):La("canvas")}function g(O,k,Q){let ot=1;const lt=zt(O);if((lt.width>Q||lt.height>Q)&&(ot=Q/Math.max(lt.width,lt.height)),ot<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const tt=Math.floor(ot*lt.width),It=Math.floor(ot*lt.height);d===void 0&&(d=b(tt,It));const bt=k?b(tt,It):d;return bt.width=tt,bt.height=It,bt.getContext("2d").drawImage(O,0,0,tt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+tt+"x"+It+")."),bt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){n.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(O,k,Q,ot,lt=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let tt=k;if(k===n.RED&&(Q===n.FLOAT&&(tt=n.R32F),Q===n.HALF_FLOAT&&(tt=n.R16F),Q===n.UNSIGNED_BYTE&&(tt=n.R8)),k===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(tt=n.R8UI),Q===n.UNSIGNED_SHORT&&(tt=n.R16UI),Q===n.UNSIGNED_INT&&(tt=n.R32UI),Q===n.BYTE&&(tt=n.R8I),Q===n.SHORT&&(tt=n.R16I),Q===n.INT&&(tt=n.R32I)),k===n.RG&&(Q===n.FLOAT&&(tt=n.RG32F),Q===n.HALF_FLOAT&&(tt=n.RG16F),Q===n.UNSIGNED_BYTE&&(tt=n.RG8)),k===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(tt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(tt=n.RG16UI),Q===n.UNSIGNED_INT&&(tt=n.RG32UI),Q===n.BYTE&&(tt=n.RG8I),Q===n.SHORT&&(tt=n.RG16I),Q===n.INT&&(tt=n.RG32I)),k===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),Q===n.UNSIGNED_INT&&(tt=n.RGB32UI),Q===n.BYTE&&(tt=n.RGB8I),Q===n.SHORT&&(tt=n.RGB16I),Q===n.INT&&(tt=n.RGB32I)),k===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(tt=n.RGBA32UI),Q===n.BYTE&&(tt=n.RGBA8I),Q===n.SHORT&&(tt=n.RGBA16I),Q===n.INT&&(tt=n.RGBA32I)),k===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),k===n.RGBA){const It=lt?Zo:Te.getTransfer(ot);Q===n.FLOAT&&(tt=n.RGBA32F),Q===n.HALF_FLOAT&&(tt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(tt=It===Pe?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(O,k){let Q;return O?k===null||k===Ms||k===Ea?Q=n.DEPTH24_STENCIL8:k===qi?Q=n.DEPTH32F_STENCIL8:k===Ta&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===Ms||k===Ea?Q=n.DEPTH_COMPONENT24:k===qi?Q=n.DEPTH_COMPONENT32F:k===Ta&&(Q=n.DEPTH_COMPONENT16),Q}function R(O,k){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Yn&&O.minFilter!==li?Math.log2(Math.max(k.width,k.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?k.mipmaps.length:1}function T(O){const k=O.target;k.removeEventListener("dispose",T),S(k),k.isVideoTexture&&h.delete(k)}function E(O){const k=O.target;k.removeEventListener("dispose",E),x(k)}function S(O){const k=i.get(O);if(k.__webglInit===void 0)return;const Q=O.source,ot=u.get(Q);if(ot){const lt=ot[k.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&v(O),Object.keys(ot).length===0&&u.delete(Q)}i.remove(O)}function v(O){const k=i.get(O);n.deleteTexture(k.__webglTexture);const Q=O.source,ot=u.get(Q);delete ot[k.__cacheKey],a.memory.textures--}function x(O){const k=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(k.__webglFramebuffer[ot]))for(let lt=0;lt<k.__webglFramebuffer[ot].length;lt++)n.deleteFramebuffer(k.__webglFramebuffer[ot][lt]);else n.deleteFramebuffer(k.__webglFramebuffer[ot]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[ot])}else{if(Array.isArray(k.__webglFramebuffer))for(let ot=0;ot<k.__webglFramebuffer.length;ot++)n.deleteFramebuffer(k.__webglFramebuffer[ot]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ot=0;ot<k.__webglColorRenderbuffer.length;ot++)k.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[ot]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}const Q=O.textures;for(let ot=0,lt=Q.length;ot<lt;ot++){const tt=i.get(Q[ot]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(Q[ot])}i.remove(O)}let w=0;function C(){w=0}function A(){const O=w;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),w+=1,O}function L(O){const k=[];return k.push(O.wrapS),k.push(O.wrapT),k.push(O.wrapR||0),k.push(O.magFilter),k.push(O.minFilter),k.push(O.anisotropy),k.push(O.internalFormat),k.push(O.format),k.push(O.type),k.push(O.generateMipmaps),k.push(O.premultiplyAlpha),k.push(O.flipY),k.push(O.unpackAlignment),k.push(O.colorSpace),k.join()}function I(O,k){const Q=i.get(O);if(O.isVideoTexture&&Dt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Q.__version!==O.version){const ot=O.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Q,O,k);return}}else O.isExternalTexture&&(Q.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+k)}function D(O,k){const Q=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){B(Q,O,k);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+k)}function N(O,k){const Q=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){B(Q,O,k);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+k)}function U(O,k){const Q=i.get(O);if(O.version>0&&Q.__version!==O.version){J(Q,O,k);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+k)}const z={[Ln]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},W={[Yn]:n.NEAREST,[pm]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},at={[bm]:n.NEVER,[Sm]:n.ALWAYS,[xm]:n.LESS,[uu]:n.LEQUAL,[Mm]:n.EQUAL,[wm]:n.GEQUAL,[_m]:n.GREATER,[ym]:n.NOTEQUAL};function ht(O,k){if(k.type===qi&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===li||k.magFilter===Tl||k.magFilter===Za||k.magFilter===Xi||k.minFilter===li||k.minFilter===Tl||k.minFilter===Za||k.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,z[k.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,z[k.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,z[k.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,W[k.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,W[k.minFilter]),k.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,at[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Yn||k.minFilter!==Za&&k.minFilter!==Xi||k.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function mt(O,k){let Q=!1;O.__webglInit===void 0&&(O.__webglInit=!0,k.addEventListener("dispose",T));const ot=k.source;let lt=u.get(ot);lt===void 0&&(lt={},u.set(ot,lt));const tt=L(k);if(tt!==O.__cacheKey){lt[tt]===void 0&&(lt[tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),lt[tt].usedTimes++;const It=lt[O.__cacheKey];It!==void 0&&(lt[O.__cacheKey].usedTimes--,It.usedTimes===0&&v(k)),O.__cacheKey=tt,O.__webglTexture=lt[tt].texture}return Q}function At(O,k,Q){return Math.floor(Math.floor(O/Q)/k)}function q(O,k,Q,ot){const tt=O.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,Q,ot,k.data);else{tt.sort((gt,Lt)=>gt.start-Lt.start);let It=0;for(let gt=1;gt<tt.length;gt++){const Lt=tt[It],Kt=tt[gt],Vt=Lt.start+Lt.count,_t=At(Kt.start,k.width,4),Xt=At(Lt.start,k.width,4);Kt.start<=Vt+1&&_t===Xt&&At(Kt.start+Kt.count-1,k.width,4)===_t?Lt.count=Math.max(Lt.count,Kt.start+Kt.count-Lt.start):(++It,tt[It]=Kt)}tt.length=It+1;const bt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),$t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,k.width);for(let gt=0,Lt=tt.length;gt<Lt;gt++){const Kt=tt[gt],Vt=Math.floor(Kt.start/4),_t=Math.ceil(Kt.count/4),Xt=Vt%k.width,$=Math.floor(Vt/k.width),vt=_t,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,Xt,$,vt,wt,Q,ot,k.data)}O.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,bt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$t)}}function B(O,k,Q){let ot=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(ot=n.TEXTURE_3D);const lt=mt(O,k),tt=k.source;e.bindTexture(ot,O.__webglTexture,n.TEXTURE0+Q);const It=i.get(tt);if(tt.version!==It.__version||lt===!0){e.activeTexture(n.TEXTURE0+Q);const bt=Te.getPrimaries(Te.workingColorSpace),Gt=k.colorSpace===fs?null:Te.getPrimaries(k.colorSpace),$t=k.colorSpace===fs||bt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let gt=g(k.image,!1,s.maxTextureSize);gt=Zt(k,gt);const Lt=r.convert(k.format,k.colorSpace),Kt=r.convert(k.type);let Vt=_(k.internalFormat,Lt,Kt,k.colorSpace,k.isVideoTexture);ht(ot,k);let _t;const Xt=k.mipmaps,$=k.isVideoTexture!==!0,vt=It.__version===void 0||lt===!0,wt=tt.dataReady,Ut=R(k,gt);if(k.isDepthTexture)Vt=M(k.format===Aa,k.type),vt&&($?e.texStorage2D(n.TEXTURE_2D,1,Vt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Vt,gt.width,gt.height,0,Lt,Kt,null));else if(k.isDataTexture)if(Xt.length>0){$&&vt&&e.texStorage2D(n.TEXTURE_2D,Ut,Vt,Xt[0].width,Xt[0].height);for(let xt=0,ft=Xt.length;xt<ft;xt++)_t=Xt[xt],$?wt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,_t.width,_t.height,Lt,Kt,_t.data):e.texImage2D(n.TEXTURE_2D,xt,Vt,_t.width,_t.height,0,Lt,Kt,_t.data);k.generateMipmaps=!1}else $?(vt&&e.texStorage2D(n.TEXTURE_2D,Ut,Vt,gt.width,gt.height),wt&&q(k,gt,Lt,Kt)):e.texImage2D(n.TEXTURE_2D,0,Vt,gt.width,gt.height,0,Lt,Kt,gt.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){$&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Vt,Xt[0].width,Xt[0].height,gt.depth);for(let xt=0,ft=Xt.length;xt<ft;xt++)if(_t=Xt[xt],k.format!==ci)if(Lt!==null)if($){if(wt)if(k.layerUpdates.size>0){const Wt=gd(_t.width,_t.height,k.format,k.type);for(const oe of k.layerUpdates){const Ne=_t.data.subarray(oe*Wt/_t.data.BYTES_PER_ELEMENT,(oe+1)*Wt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,oe,_t.width,_t.height,1,Lt,Ne)}k.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,_t.width,_t.height,gt.depth,Lt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Vt,_t.width,_t.height,gt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,_t.width,_t.height,gt.depth,Lt,Kt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Vt,_t.width,_t.height,gt.depth,0,Lt,Kt,_t.data)}else{$&&vt&&e.texStorage2D(n.TEXTURE_2D,Ut,Vt,Xt[0].width,Xt[0].height);for(let xt=0,ft=Xt.length;xt<ft;xt++)_t=Xt[xt],k.format!==ci?Lt!==null?$?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,_t.width,_t.height,Lt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Vt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?wt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,_t.width,_t.height,Lt,Kt,_t.data):e.texImage2D(n.TEXTURE_2D,xt,Vt,_t.width,_t.height,0,Lt,Kt,_t.data)}else if(k.isDataArrayTexture)if($){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Vt,gt.width,gt.height,gt.depth),wt)if(k.layerUpdates.size>0){const xt=gd(gt.width,gt.height,k.format,k.type);for(const ft of k.layerUpdates){const Wt=gt.data.subarray(ft*xt/gt.data.BYTES_PER_ELEMENT,(ft+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,gt.width,gt.height,1,Lt,Kt,Wt)}k.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Lt,Kt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,gt.width,gt.height,gt.depth,0,Lt,Kt,gt.data);else if(k.isData3DTexture)$?(vt&&e.texStorage3D(n.TEXTURE_3D,Ut,Vt,gt.width,gt.height,gt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Lt,Kt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,gt.width,gt.height,gt.depth,0,Lt,Kt,gt.data);else if(k.isFramebufferTexture){if(vt)if($)e.texStorage2D(n.TEXTURE_2D,Ut,Vt,gt.width,gt.height);else{let xt=gt.width,ft=gt.height;for(let Wt=0;Wt<Ut;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,Vt,xt,ft,0,Lt,Kt,null),xt>>=1,ft>>=1}}else if(Xt.length>0){if($&&vt){const xt=zt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Vt,xt.width,xt.height)}for(let xt=0,ft=Xt.length;xt<ft;xt++)_t=Xt[xt],$?wt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Lt,Kt,_t):e.texImage2D(n.TEXTURE_2D,xt,Vt,Lt,Kt,_t);k.generateMipmaps=!1}else if($){if(vt){const xt=zt(gt);e.texStorage2D(n.TEXTURE_2D,Ut,Vt,xt.width,xt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,Kt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Lt,Kt,gt);m(k)&&f(ot),It.__version=tt.version,k.onUpdate&&k.onUpdate(k)}O.__version=k.version}function J(O,k,Q){if(k.image.length!==6)return;const ot=mt(O,k),lt=k.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+Q);const tt=i.get(lt);if(lt.version!==tt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Q);const It=Te.getPrimaries(Te.workingColorSpace),bt=k.colorSpace===fs?null:Te.getPrimaries(k.colorSpace),Gt=k.colorSpace===fs||It===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const $t=k.isCompressedTexture||k.image[0].isCompressedTexture,gt=k.image[0]&&k.image[0].isDataTexture,Lt=[];for(let ft=0;ft<6;ft++)!$t&&!gt?Lt[ft]=g(k.image[ft],!0,s.maxCubemapSize):Lt[ft]=gt?k.image[ft].image:k.image[ft],Lt[ft]=Zt(k,Lt[ft]);const Kt=Lt[0],Vt=r.convert(k.format,k.colorSpace),_t=r.convert(k.type),Xt=_(k.internalFormat,Vt,_t,k.colorSpace),$=k.isVideoTexture!==!0,vt=tt.__version===void 0||ot===!0,wt=lt.dataReady;let Ut=R(k,Kt);ht(n.TEXTURE_CUBE_MAP,k);let xt;if($t){$&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Xt,Kt.width,Kt.height);for(let ft=0;ft<6;ft++){xt=Lt[ft].mipmaps;for(let Wt=0;Wt<xt.length;Wt++){const oe=xt[Wt];k.format!==ci?Vt!==null?$?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,0,0,oe.width,oe.height,Vt,oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,Xt,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,0,0,oe.width,oe.height,Vt,_t,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,Xt,oe.width,oe.height,0,Vt,_t,oe.data)}}}else{if(xt=k.mipmaps,$&&vt){xt.length>0&&Ut++;const ft=zt(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Xt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(gt){$?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Lt[ft].width,Lt[ft].height,Vt,_t,Lt[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Xt,Lt[ft].width,Lt[ft].height,0,Vt,_t,Lt[ft].data);for(let Wt=0;Wt<xt.length;Wt++){const Ne=xt[Wt].image[ft].image;$?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,0,0,Ne.width,Ne.height,Vt,_t,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,Xt,Ne.width,Ne.height,0,Vt,_t,Ne.data)}}else{$?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Vt,_t,Lt[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Xt,Vt,_t,Lt[ft]);for(let Wt=0;Wt<xt.length;Wt++){const oe=xt[Wt];$?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,0,0,Vt,_t,oe.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,Xt,Vt,_t,oe.image[ft])}}}m(k)&&f(n.TEXTURE_CUBE_MAP),tt.__version=lt.version,k.onUpdate&&k.onUpdate(k)}O.__version=k.version}function et(O,k,Q,ot,lt,tt){const It=r.convert(Q.format,Q.colorSpace),bt=r.convert(Q.type),Gt=_(Q.internalFormat,It,bt,Q.colorSpace),$t=i.get(k),gt=i.get(Q);if(gt.__renderTarget=k,!$t.__hasExternalTextures){const Lt=Math.max(1,k.width>>tt),Kt=Math.max(1,k.height>>tt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,tt,Gt,Lt,Kt,k.depth,0,It,bt,null):e.texImage2D(lt,tt,Gt,Lt,Kt,0,It,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),dt(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,lt,gt.__webglTexture,0,Tt(k)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,lt,gt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(O,k,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,O),k.depthBuffer){const ot=k.depthTexture,lt=ot&&ot.isDepthTexture?ot.type:null,tt=M(k.stencilBuffer,lt),It=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=Tt(k);dt(k)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,tt,k.width,k.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,tt,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,tt,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,O)}else{const ot=k.textures;for(let lt=0;lt<ot.length;lt++){const tt=ot[lt],It=r.convert(tt.format,tt.colorSpace),bt=r.convert(tt.type),Gt=_(tt.internalFormat,It,bt,tt.colorSpace),$t=Tt(k);Q&&dt(k)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Gt,k.width,k.height):dt(k)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,Gt,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(O,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=i.get(k.depthTexture);ot.__renderTarget=k,(!ot.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),I(k.depthTexture,0);const lt=ot.__webglTexture,tt=Tt(k);if(k.depthTexture.format===Ra)dt(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(k.depthTexture.format===Aa)dt(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Et(O){const k=i.get(O),Q=O.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==O.depthTexture){const ot=O.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),ot){const lt=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,ot.removeEventListener("dispose",lt)};ot.addEventListener("dispose",lt),k.__depthDisposeCallback=lt}k.__boundDepthTexture=ot}if(O.depthTexture&&!k.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");const ot=O.texture.mipmaps;ot&&ot.length>0?st(k.__webglFramebuffer[0],O):st(k.__webglFramebuffer,O)}else if(Q){k.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[ot]),k.__webglDepthbuffer[ot]===void 0)k.__webglDepthbuffer[ot]=n.createRenderbuffer(),ut(k.__webglDepthbuffer[ot],O,!1);else{const lt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=k.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,tt)}}else{const ot=O.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),ut(k.__webglDepthbuffer,O,!1);else{const lt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(O,k,Q){const ot=i.get(O);k!==void 0&&et(ot.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Et(O)}function G(O){const k=O.texture,Q=i.get(O),ot=i.get(k);O.addEventListener("dispose",E);const lt=O.textures,tt=O.isWebGLCubeRenderTarget===!0,It=lt.length>1;if(It||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=k.version,a.memory.textures++),tt){Q.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(k.mipmaps&&k.mipmaps.length>0){Q.__webglFramebuffer[bt]=[];for(let Gt=0;Gt<k.mipmaps.length;Gt++)Q.__webglFramebuffer[bt][Gt]=n.createFramebuffer()}else Q.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){Q.__webglFramebuffer=[];for(let bt=0;bt<k.mipmaps.length;bt++)Q.__webglFramebuffer[bt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(It)for(let bt=0,Gt=lt.length;bt<Gt;bt++){const $t=i.get(lt[bt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&dt(O)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let bt=0;bt<lt.length;bt++){const Gt=lt[bt];Q.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[bt]);const $t=r.convert(Gt.format,Gt.colorSpace),gt=r.convert(Gt.type),Lt=_(Gt.internalFormat,$t,gt,Gt.colorSpace,O.isXRRenderTarget===!0),Kt=Tt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Lt,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(Q.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ht(n.TEXTURE_CUBE_MAP,k);for(let bt=0;bt<6;bt++)if(k.mipmaps&&k.mipmaps.length>0)for(let Gt=0;Gt<k.mipmaps.length;Gt++)et(Q.__webglFramebuffer[bt][Gt],O,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt);else et(Q.__webglFramebuffer[bt],O,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(k)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let bt=0,Gt=lt.length;bt<Gt;bt++){const $t=lt[bt],gt=i.get($t);let Lt=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Lt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,gt.__webglTexture),ht(Lt,$t),et(Q.__webglFramebuffer,O,$t,n.COLOR_ATTACHMENT0+bt,Lt,0),m($t)&&f(Lt)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(bt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),ht(bt,k),k.mipmaps&&k.mipmaps.length>0)for(let Gt=0;Gt<k.mipmaps.length;Gt++)et(Q.__webglFramebuffer[Gt],O,k,n.COLOR_ATTACHMENT0,bt,Gt);else et(Q.__webglFramebuffer,O,k,n.COLOR_ATTACHMENT0,bt,0);m(k)&&f(bt),e.unbindTexture()}O.depthBuffer&&Et(O)}function ce(O){const k=O.textures;for(let Q=0,ot=k.length;Q<ot;Q++){const lt=k[Q];if(m(lt)){const tt=y(O),It=i.get(lt).__webglTexture;e.bindTexture(tt,It),f(tt),e.unbindTexture()}}}const Qt=[],Ft=[];function Y(O){if(O.samples>0){if(dt(O)===!1){const k=O.textures,Q=O.width,ot=O.height;let lt=n.COLOR_BUFFER_BIT;const tt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(O),bt=k.length>1;if(bt)for(let $t=0;$t<k.length;$t++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Gt=O.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let $t=0;$t<k.length;$t++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[$t]);const gt=i.get(k[$t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Q,ot,0,0,Q,ot,lt,n.NEAREST),l===!0&&(Qt.length=0,Ft.length=0,Qt.push(n.COLOR_ATTACHMENT0+$t),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Qt.push(tt),Ft.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let $t=0;$t<k.length;$t++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,It.__webglColorRenderbuffer[$t]);const gt=i.get(k[$t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const k=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function Tt(O){return Math.min(s.maxSamples,O.samples)}function dt(O){const k=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Dt(O){const k=a.render.frame;h.get(O)!==k&&(h.set(O,k),O.update())}function Zt(O,k){const Q=O.colorSpace,ot=O.format,lt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Q!==Dr&&Q!==fs&&(Te.getTransfer(Q)===Pe?(ot!==ci||lt!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),k}function zt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=se,this.setupRenderTarget=G,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=et,this.useMultisampledRTT=dt}function d5(n,t){function e(i,s=fs){let r;const a=Te.getTransfer(s);if(i===Ki)return n.UNSIGNED_BYTE;if(i===Y0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Z0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===su)return n.BYTE;if(i===ru)return n.SHORT;if(i===Ta)return n.UNSIGNED_SHORT;if(i===q0)return n.INT;if(i===Ms)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===Oa)return n.HALF_FLOAT;if(i===lu)return n.ALPHA;if(i===cu)return n.RGB;if(i===ci)return n.RGBA;if(i===Ra)return n.DEPTH_COMPONENT;if(i===Aa)return n.DEPTH_STENCIL;if(i===hu)return n.RED;if(i===j0)return n.RED_INTEGER;if(i===du)return n.RG;if(i===Q0)return n.RG_INTEGER;if(i===K0)return n.RGBA_INTEGER;if(i===Io||i===ko||i===Do||i===Uo)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===Hc||i===Vc||i===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Xc)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yc||i===Zc||i===jc||i===Qc||i===Kc||i===Jc||i===t0||i===e0||i===n0||i===i0||i===s0||i===r0||i===a0||i===o0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===t0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===e0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===n0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===i0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===s0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===r0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===a0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===o0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===l0||i===c0||i===h0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===l0)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===c0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===h0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===d0||i===f0||i===u0||i===p0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===d0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===f0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===u0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===p0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const f5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u5=`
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

}`;class p5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Au(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new We({vertexShader:f5,fragmentShader:u5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m5 extends Fr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,b=null;const g=typeof XRWebGLBinding<"u",m=new p5,f={},y=e.getContextAttributes();let _=null,M=null;const R=[],T=[],E=new kt;let S=null;const v=new mn;v.viewport=new Fe;const x=new mn;x.viewport=new Fe;const w=[v,x],C=new N2;let A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=R[B];return J===void 0&&(J=new Xl,R[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=R[B];return J===void 0&&(J=new Xl,R[B]=J),J.getGripSpace()},this.getHand=function(B){let J=R[B];return J===void 0&&(J=new Xl,R[B]=J),J.getHandSpace()};function I(B){const J=T.indexOf(B.inputSource);if(J===-1)return;const et=R[J];et!==void 0&&(et.update(B.inputSource,B.frame,c||a),et.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",N);for(let B=0;B<R.length;B++){const J=T[B];J!==null&&(T[B]=null,R[B].disconnect(J))}A=null,L=null,m.reset();for(const B in f)delete f[B];t.setRenderTarget(_),p=null,u=null,d=null,s=null,M=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,ut=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=y.stencil?Aa:Ra,ut=y.stencil?Ea:Ms);const Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Zn(u.textureWidth,u.textureHeight,{format:ci,type:Ki,depthTexture:new ih(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Zn(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(B){for(let J=0;J<B.removed.length;J++){const et=B.removed[J],ut=T.indexOf(et);ut>=0&&(T[ut]=null,R[ut].disconnect(et))}for(let J=0;J<B.added.length;J++){const et=B.added[J];let ut=T.indexOf(et);if(ut===-1){for(let Et=0;Et<R.length;Et++)if(Et>=T.length){T.push(et),ut=Et;break}else if(T[Et]===null){T[Et]=et,ut=Et;break}if(ut===-1)break}const st=R[ut];st&&st.connect(et)}}const U=new H,z=new H;function W(B,J,et){U.setFromMatrixPosition(J.matrixWorld),z.setFromMatrixPosition(et.matrixWorld);const ut=U.distanceTo(z),st=J.projectionMatrix.elements,Et=et.projectionMatrix.elements,se=st[14]/(st[10]-1),G=st[14]/(st[10]+1),ce=(st[9]+1)/st[5],Qt=(st[9]-1)/st[5],Ft=(st[8]-1)/st[0],Y=(Et[8]+1)/Et[0],Tt=se*Ft,dt=se*Y,Dt=ut/(-Ft+Y),Zt=Dt*-Ft;if(J.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Zt),B.translateZ(Dt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),st[10]===-1)B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const zt=se+Dt,O=G+Dt,k=Tt-Zt,Q=dt+(ut-Zt),ot=ce*G/O*zt,lt=Qt*G/O*zt;B.projectionMatrix.makePerspective(k,Q,ot,lt,zt,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function at(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let J=B.near,et=B.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(et=m.depthFar)),C.near=x.near=v.near=J,C.far=x.far=v.far=et,(A!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),A=C.near,L=C.far),C.layers.mask=B.layers.mask|6,v.layers.mask=C.layers.mask&3,x.layers.mask=C.layers.mask&5;const ut=B.parent,st=C.cameras;at(C,ut);for(let Et=0;Et<st.length;Et++)at(st[Et],ut);st.length===2?W(C,v,x):C.projectionMatrix.copy(v.projectionMatrix),ht(B,C,ut)};function ht(B,J,et){et===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(et.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ca*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(B){return f[B]};let mt=null;function At(B,J){if(h=J.getViewerPose(c||a),b=J,h!==null){const et=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ut=!1;et.length!==C.cameras.length&&(C.cameras.length=0,ut=!0);for(let G=0;G<et.length;G++){const ce=et[G];let Qt=null;if(p!==null)Qt=p.getViewport(ce);else{const Y=d.getViewSubImage(u,ce);Qt=Y.viewport,G===0&&(t.setRenderTargetTextures(M,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(M))}let Ft=w[G];Ft===void 0&&(Ft=new mn,Ft.layers.enable(G),Ft.viewport=new Fe,w[G]=Ft),Ft.matrix.fromArray(ce.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ce.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),G===0&&(C.matrix.copy(Ft.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ut===!0&&C.cameras.push(Ft)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const G=d.getDepthInformation(et[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(st&&st.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let G=0;G<et.length;G++){const ce=et[G].camera;if(ce){let Qt=f[ce];Qt||(Qt=new Au,f[ce]=Qt);const Ft=d.getCameraImage(ce);Qt.sourceTexture=Ft}}}}for(let et=0;et<R.length;et++){const ut=T[et],st=R[et];ut!==null&&st!==void 0&&st.update(ut,J,c||a)}mt&&mt(B,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),b=null}const q=new Du;q.setAnimationLoop(At),this.setAnimationLoop=function(B){mt=B},this.dispose=function(){}}}const Cs=new Ji,g5=new Ie;function v5(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,_u(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,_,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),b(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===On&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===On&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,Cs.copy(M),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(g5.makeRotationFromEuler(Cs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===On&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b5(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const M=_.program;i.uniformBlockBinding(y,M)}function c(y,_){let M=s[y.id];M===void 0&&(b(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const R=_.program;i.updateUBOMapping(y,R);const T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function h(y){const _=d();y.__bindingPointIndex=_;const M=n.createBuffer(),R=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=s[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,E=M.length;T<E;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,x=S.length;v<x;v++){const w=S[v];if(p(w,T,v,R)===!0){const C=w.__offset,A=Array.isArray(w.value)?w.value:[w.value];let L=0;for(let I=0;I<A.length;I++){const D=A[I],N=g(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+L,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,M,R){const T=y.value,E=_+"_"+M;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{const S=R[E];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return R[E]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function b(y){const _=y.uniforms;let M=0;const R=16;for(let E=0,S=_.length;E<S;E++){const v=Array.isArray(_[E])?_[E]:[_[E]];for(let x=0,w=v.length;x<w;x++){const C=v[x],A=Array.isArray(C.value)?C.value:[C.value];for(let L=0,I=A.length;L<I;L++){const D=A[L],N=g(D),U=M%R,z=U%N.boundary,W=U+z;M+=z,W!==0&&R-W<N.storage&&(M+=R-W),C.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=N.storage}}}const T=M%R;return T>0&&(M+=R-T),y.__size=M,y.__cache={},this}function g(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class x5{constructor(t={}){const{canvas:e=Gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const b=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=rn;let T=0,E=0,S=null,v=-1,x=null;const w=new Fe,C=new Fe;let A=null;const L=new he(0);let I=0,D=e.width,N=e.height,U=1,z=null,W=null;const at=new Fe(0,0,D,N),ht=new Fe(0,0,D,N);let mt=!1;const At=new Eu;let q=!1,B=!1;const J=new Ie,et=new H,ut=new Fe,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function se(){return S===null?U:1}let G=i;function ce(F,Z){return e.getContext(F,Z)}try{const F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${X0}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){const Z="webgl2";if(G=ce(Z,F),G===null)throw ce(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Qt,Ft,Y,Tt,dt,Dt,Zt,zt,O,k,Q,ot,lt,tt,It,bt,Gt,$t,gt,Lt,Kt,Vt,_t,Xt;function $(){Qt=new Cv(G),Qt.init(),Vt=new d5(G,Qt),Ft=new yv(G,Qt,t,Vt),Y=new c5(G,Qt),Ft.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),Tt=new Iv(G),dt=new j4,Dt=new h5(G,Qt,Y,dt,Ft,Vt,Tt),Zt=new Sv(M),zt=new Av(M),O=new O2(G),_t=new Mv(G,O),k=new Lv(G,O,Tt,_t),Q=new Dv(G,k,O,Tt),gt=new kv(G,Ft,Dt),bt=new wv(dt),ot=new Z4(M,Zt,zt,Qt,Ft,_t,bt),lt=new v5(M,dt),tt=new K4,It=new s5(Qt),$t=new xv(M,Zt,zt,Y,Q,p,l),Gt=new o5(M,Q,Ft),Xt=new b5(G,Tt,Ft,Y),Lt=new _v(G,Qt,Tt),Kt=new Pv(G,Qt,Tt),Tt.programs=ot.programs,M.capabilities=Ft,M.extensions=Qt,M.properties=dt,M.renderLists=tt,M.shadowMap=Gt,M.state=Y,M.info=Tt}$();const vt=new m5(M,G);this.xr=vt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const F=Qt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=Qt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(F){F!==void 0&&(U=F,this.setSize(D,N,!1))},this.getSize=function(F){return F.set(D,N)},this.setSize=function(F,Z,it=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=F,N=Z,e.width=Math.floor(F*U),e.height=Math.floor(Z*U),it===!0&&(e.style.width=F+"px",e.style.height=Z+"px"),this.setViewport(0,0,F,Z)},this.getDrawingBufferSize=function(F){return F.set(D*U,N*U).floor()},this.setDrawingBufferSize=function(F,Z,it){D=F,N=Z,U=it,e.width=Math.floor(F*it),e.height=Math.floor(Z*it),this.setViewport(0,0,F,Z)},this.getCurrentViewport=function(F){return F.copy(w)},this.getViewport=function(F){return F.copy(at)},this.setViewport=function(F,Z,it,rt){F.isVector4?at.set(F.x,F.y,F.z,F.w):at.set(F,Z,it,rt),Y.viewport(w.copy(at).multiplyScalar(U).round())},this.getScissor=function(F){return F.copy(ht)},this.setScissor=function(F,Z,it,rt){F.isVector4?ht.set(F.x,F.y,F.z,F.w):ht.set(F,Z,it,rt),Y.scissor(C.copy(ht).multiplyScalar(U).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(F){Y.setScissorTest(mt=F)},this.setOpaqueSort=function(F){z=F},this.setTransparentSort=function(F){W=F},this.getClearColor=function(F){return F.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(F=!0,Z=!0,it=!0){let rt=0;if(F){let j=!1;if(S!==null){const Mt=S.texture.format;j=Mt===K0||Mt===Q0||Mt===j0}if(j){const Mt=S.texture.type,Pt=Mt===Ki||Mt===Ms||Mt===Ta||Mt===Ea||Mt===Y0||Mt===Z0,Ht=$t.getClearColor(),Nt=$t.getClearAlpha(),Jt=Ht.r,ne=Ht.g,qt=Ht.b;Pt?(b[0]=Jt,b[1]=ne,b[2]=qt,b[3]=Nt,G.clearBufferuiv(G.COLOR,0,b)):(g[0]=Jt,g[1]=ne,g[2]=qt,g[3]=Nt,G.clearBufferiv(G.COLOR,0,g))}else rt|=G.COLOR_BUFFER_BIT}Z&&(rt|=G.DEPTH_BUFFER_BIT),it&&(rt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),$t.dispose(),tt.dispose(),It.dispose(),dt.dispose(),Zt.dispose(),zt.dispose(),Q.dispose(),_t.dispose(),Xt.dispose(),ot.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ri),vt.removeEventListener("sessionend",Eh),ys.stop()};function wt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const F=Tt.autoReset,Z=Gt.enabled,it=Gt.autoUpdate,rt=Gt.needsUpdate,j=Gt.type;$(),Tt.autoReset=F,Gt.enabled=Z,Gt.autoUpdate=it,Gt.needsUpdate=rt,Gt.type=j}function xt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ft(F){const Z=F.target;Z.removeEventListener("dispose",ft),Wt(Z)}function Wt(F){oe(F),dt.remove(F)}function oe(F){const Z=dt.get(F).programs;Z!==void 0&&(Z.forEach(function(it){ot.releaseProgram(it)}),F.isShaderMaterial&&ot.releaseShaderCache(F))}this.renderBufferDirect=function(F,Z,it,rt,j,Mt){Z===null&&(Z=st);const Pt=j.isMesh&&j.matrixWorld.determinant()<0,Ht=R1(F,Z,it,rt,j);Y.setMaterial(rt,Pt);let Nt=it.index,Jt=1;if(rt.wireframe===!0){if(Nt=k.getWireframeAttribute(it),Nt===void 0)return;Jt=2}const ne=it.drawRange,qt=it.attributes.position;let be=ne.start*Jt,Ce=(ne.start+ne.count)*Jt;Mt!==null&&(be=Math.max(be,Mt.start*Jt),Ce=Math.min(Ce,(Mt.start+Mt.count)*Jt)),Nt!==null?(be=Math.max(be,0),Ce=Math.min(Ce,Nt.count)):qt!=null&&(be=Math.max(be,0),Ce=Math.min(Ce,qt.count));const je=Ce-be;if(je<0||je===1/0)return;_t.setup(j,rt,Ht,it,Nt);let ze,De=Lt;if(Nt!==null&&(ze=O.get(Nt),De=Kt,De.setIndex(ze)),j.isMesh)rt.wireframe===!0?(Y.setLineWidth(rt.wireframeLinewidth*se()),De.setMode(G.LINES)):De.setMode(G.TRIANGLES);else if(j.isLine){let jt=rt.linewidth;jt===void 0&&(jt=1),Y.setLineWidth(jt*se()),j.isLineSegments?De.setMode(G.LINES):j.isLineLoop?De.setMode(G.LINE_LOOP):De.setMode(G.LINE_STRIP)}else j.isPoints?De.setMode(G.POINTS):j.isSprite&&De.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Pa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))De.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const jt=j._multiDrawStarts,qe=j._multiDrawCounts,we=j._multiDrawCount,Bn=Nt?O.get(Nt).bytesPerElement:1,$s=dt.get(rt).currentProgram.getUniforms();for(let Gn=0;Gn<we;Gn++)$s.setValue(G,"_gl_DrawID",Gn),De.render(jt[Gn]/Bn,qe[Gn])}else if(j.isInstancedMesh)De.renderInstances(be,je,j.count);else if(it.isInstancedBufferGeometry){const jt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,qe=Math.min(it.instanceCount,jt);De.renderInstances(be,je,qe)}else De.render(be,je)};function Ne(F,Z,it){F.transparent===!0&&F.side===gn&&F.forceSinglePass===!1?(F.side=On,F.needsUpdate=!0,Ya(F,Z,it),F.side=xs,F.needsUpdate=!0,Ya(F,Z,it),F.side=gn):Ya(F,Z,it)}this.compile=function(F,Z,it=null){it===null&&(it=F),f=It.get(it),f.init(Z),_.push(f),it.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),F!==it&&F.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),f.setupLights();const rt=new Set;return F.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){const Ht=Mt[Pt];Ne(Ht,it,j),rt.add(Ht)}else Ne(Mt,it,j),rt.add(Mt)}),f=_.pop(),rt},this.compileAsync=function(F,Z,it=null){const rt=this.compile(F,Z,it);return new Promise(j=>{function Mt(){if(rt.forEach(function(Pt){dt.get(Pt).currentProgram.isReady()&&rt.delete(Pt)}),rt.size===0){j(F);return}setTimeout(Mt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ee=null;function Di(F){Ee&&Ee(F)}function Ri(){ys.stop()}function Eh(){ys.start()}const ys=new Du;ys.setAnimationLoop(Di),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(F){Ee=F,vt.setAnimationLoop(F),F===null?ys.stop():ys.start()},vt.addEventListener("sessionstart",Ri),vt.addEventListener("sessionend",Eh),this.render=function(F,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(Z),Z=vt.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,Z,S),f=It.get(F,_.length),f.init(Z),_.push(f),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),At.setFromProjectionMatrix(J,Pi,Z.reversedDepth),B=this.localClippingEnabled,q=bt.init(this.clippingPlanes,B),m=tt.get(F,y.length),m.init(),y.push(m),vt.enabled===!0&&vt.isPresenting===!0){const Mt=M.xr.getDepthSensingMesh();Mt!==null&&Ml(Mt,Z,-1/0,M.sortObjects)}Ml(F,Z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(z,W),Et=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Et&&$t.addToRenderList(m,F),this.info.render.frame++,q===!0&&bt.beginShadows();const it=f.state.shadowsArray;Gt.render(it,F,Z),q===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=m.opaque,j=m.transmissive;if(f.setupLights(),Z.isArrayCamera){const Mt=Z.cameras;if(j.length>0)for(let Pt=0,Ht=Mt.length;Pt<Ht;Pt++){const Nt=Mt[Pt];Ah(rt,j,F,Nt)}Et&&$t.render(F);for(let Pt=0,Ht=Mt.length;Pt<Ht;Pt++){const Nt=Mt[Pt];Rh(m,F,Nt,Nt.viewport)}}else j.length>0&&Ah(rt,j,F,Z),Et&&$t.render(F),Rh(m,F,Z);S!==null&&E===0&&(Dt.updateMultisampleRenderTarget(S),Dt.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(M,F,Z),_t.resetDefaultState(),v=-1,x=null,_.pop(),_.length>0?(f=_[_.length-1],q===!0&&bt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ml(F,Z,it,rt){if(F.visible===!1)return;if(F.layers.test(Z.layers)){if(F.isGroup)it=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Z);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||At.intersectsSprite(F)){rt&&ut.setFromMatrixPosition(F.matrixWorld).applyMatrix4(J);const Pt=Q.update(F),Ht=F.material;Ht.visible&&m.push(F,Pt,Ht,it,ut.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||At.intersectsObject(F))){const Pt=Q.update(F),Ht=F.material;if(rt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ut.copy(F.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ut.copy(Pt.boundingSphere.center)),ut.applyMatrix4(F.matrixWorld).applyMatrix4(J)),Array.isArray(Ht)){const Nt=Pt.groups;for(let Jt=0,ne=Nt.length;Jt<ne;Jt++){const qt=Nt[Jt],be=Ht[qt.materialIndex];be&&be.visible&&m.push(F,Pt,be,it,ut.z,qt)}}else Ht.visible&&m.push(F,Pt,Ht,it,ut.z,null)}}const Mt=F.children;for(let Pt=0,Ht=Mt.length;Pt<Ht;Pt++)Ml(Mt[Pt],Z,it,rt)}function Rh(F,Z,it,rt){const j=F.opaque,Mt=F.transmissive,Pt=F.transparent;f.setupLightsView(it),q===!0&&bt.setGlobalState(M.clippingPlanes,it),rt&&Y.viewport(w.copy(rt)),j.length>0&&qa(j,Z,it),Mt.length>0&&qa(Mt,Z,it),Pt.length>0&&qa(Pt,Z,it),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ah(F,Z,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[rt.id]===void 0&&(f.state.transmissionRenderTarget[rt.id]=new Zn(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Oa:Ki,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const Mt=f.state.transmissionRenderTarget[rt.id],Pt=rt.viewport||w;Mt.setSize(Pt.z*M.transmissionResolutionScale,Pt.w*M.transmissionResolutionScale);const Ht=M.getRenderTarget(),Nt=M.getActiveCubeFace(),Jt=M.getActiveMipmapLevel();M.setRenderTarget(Mt),M.getClearColor(L),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),Et&&$t.render(it);const ne=M.toneMapping;M.toneMapping=vs;const qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),f.setupLightsView(rt),q===!0&&bt.setGlobalState(M.clippingPlanes,rt),qa(F,it,rt),Dt.updateMultisampleRenderTarget(Mt),Dt.updateRenderTargetMipmap(Mt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ce=0,je=Z.length;Ce<je;Ce++){const ze=Z[Ce],De=ze.object,jt=ze.geometry,qe=ze.material,we=ze.group;if(qe.side===gn&&De.layers.test(rt.layers)){const Bn=qe.side;qe.side=On,qe.needsUpdate=!0,Ch(De,it,rt,jt,qe,we),qe.side=Bn,qe.needsUpdate=!0,be=!0}}be===!0&&(Dt.updateMultisampleRenderTarget(Mt),Dt.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Ht,Nt,Jt),M.setClearColor(L,I),qt!==void 0&&(rt.viewport=qt),M.toneMapping=ne}function qa(F,Z,it){const rt=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,Mt=F.length;j<Mt;j++){const Pt=F[j],Ht=Pt.object,Nt=Pt.geometry,Jt=Pt.group;let ne=Pt.material;ne.allowOverride===!0&&rt!==null&&(ne=rt),Ht.layers.test(it.layers)&&Ch(Ht,Z,it,Nt,ne,Jt)}}function Ch(F,Z,it,rt,j,Mt){F.onBeforeRender(M,Z,it,rt,j,Mt),F.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),j.onBeforeRender(M,Z,it,rt,F,Mt),j.transparent===!0&&j.side===gn&&j.forceSinglePass===!1?(j.side=On,j.needsUpdate=!0,M.renderBufferDirect(it,Z,rt,j,F,Mt),j.side=xs,j.needsUpdate=!0,M.renderBufferDirect(it,Z,rt,j,F,Mt),j.side=gn):M.renderBufferDirect(it,Z,rt,j,F,Mt),F.onAfterRender(M,Z,it,rt,j,Mt)}function Ya(F,Z,it){Z.isScene!==!0&&(Z=st);const rt=dt.get(F),j=f.state.lights,Mt=f.state.shadowsArray,Pt=j.state.version,Ht=ot.getParameters(F,j.state,Mt,Z,it),Nt=ot.getProgramCacheKey(Ht);let Jt=rt.programs;rt.environment=F.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(F.isMeshStandardMaterial?zt:Zt).get(F.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&F.envMap===null?Z.environmentRotation:F.envMapRotation,Jt===void 0&&(F.addEventListener("dispose",ft),Jt=new Map,rt.programs=Jt);let ne=Jt.get(Nt);if(ne!==void 0){if(rt.currentProgram===ne&&rt.lightsStateVersion===Pt)return Ph(F,Ht),ne}else Ht.uniforms=ot.getUniforms(F),F.onBeforeCompile(Ht,M),ne=ot.acquireProgram(Ht,Nt),Jt.set(Nt,ne),rt.uniforms=Ht.uniforms;const qt=rt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(qt.clippingPlanes=bt.uniform),Ph(F,Ht),rt.needsLights=C1(F),rt.lightsStateVersion=Pt,rt.needsLights&&(qt.ambientLightColor.value=j.state.ambient,qt.lightProbe.value=j.state.probe,qt.directionalLights.value=j.state.directional,qt.directionalLightShadows.value=j.state.directionalShadow,qt.spotLights.value=j.state.spot,qt.spotLightShadows.value=j.state.spotShadow,qt.rectAreaLights.value=j.state.rectArea,qt.ltc_1.value=j.state.rectAreaLTC1,qt.ltc_2.value=j.state.rectAreaLTC2,qt.pointLights.value=j.state.point,qt.pointLightShadows.value=j.state.pointShadow,qt.hemisphereLights.value=j.state.hemi,qt.directionalShadowMap.value=j.state.directionalShadowMap,qt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qt.spotShadowMap.value=j.state.spotShadowMap,qt.spotLightMatrix.value=j.state.spotLightMatrix,qt.spotLightMap.value=j.state.spotLightMap,qt.pointShadowMap.value=j.state.pointShadowMap,qt.pointShadowMatrix.value=j.state.pointShadowMatrix),rt.currentProgram=ne,rt.uniformsList=null,ne}function Lh(F){if(F.uniformsList===null){const Z=F.currentProgram.getUniforms();F.uniformsList=No.seqWithValue(Z.seq,F.uniforms)}return F.uniformsList}function Ph(F,Z){const it=dt.get(F);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.batchingColor=Z.batchingColor,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.instancingMorph=Z.instancingMorph,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function R1(F,Z,it,rt,j){Z.isScene!==!0&&(Z=st),Dt.resetTextureUnits();const Mt=Z.fog,Pt=rt.isMeshStandardMaterial?Z.environment:null,Ht=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Dr,Nt=(rt.isMeshStandardMaterial?zt:Zt).get(rt.envMap||Pt),Jt=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ne=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),qt=!!it.morphAttributes.position,be=!!it.morphAttributes.normal,Ce=!!it.morphAttributes.color;let je=vs;rt.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(je=M.toneMapping);const ze=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,De=ze!==void 0?ze.length:0,jt=dt.get(rt),qe=f.state.lights;if(q===!0&&(B===!0||F!==x)){const En=F===x&&rt.id===v;bt.setState(rt,F,En)}let we=!1;rt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==qe.state.version||jt.outputColorSpace!==Ht||j.isBatchedMesh&&jt.batching===!1||!j.isBatchedMesh&&jt.batching===!0||j.isBatchedMesh&&jt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&jt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&jt.instancing===!1||!j.isInstancedMesh&&jt.instancing===!0||j.isSkinnedMesh&&jt.skinning===!1||!j.isSkinnedMesh&&jt.skinning===!0||j.isInstancedMesh&&jt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&jt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&jt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&jt.instancingMorph===!1&&j.morphTexture!==null||jt.envMap!==Nt||rt.fog===!0&&jt.fog!==Mt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==bt.numPlanes||jt.numIntersection!==bt.numIntersection)||jt.vertexAlphas!==Jt||jt.vertexTangents!==ne||jt.morphTargets!==qt||jt.morphNormals!==be||jt.morphColors!==Ce||jt.toneMapping!==je||jt.morphTargetsCount!==De)&&(we=!0):(we=!0,jt.__version=rt.version);let Bn=jt.currentProgram;we===!0&&(Bn=Ya(rt,Z,j));let $s=!1,Gn=!1,Br=!1;const Ye=Bn.getUniforms(),Qn=jt.uniforms;if(Y.useProgram(Bn.program)&&($s=!0,Gn=!0,Br=!0),rt.id!==v&&(v=rt.id,Gn=!0),$s||x!==F){Y.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Ye.setValue(G,"projectionMatrix",F.projectionMatrix),Ye.setValue(G,"viewMatrix",F.matrixWorldInverse);const In=Ye.map.cameraPosition;In!==void 0&&In.setValue(G,et.setFromMatrixPosition(F.matrixWorld)),Ft.logarithmicDepthBuffer&&Ye.setValue(G,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ye.setValue(G,"isOrthographic",F.isOrthographicCamera===!0),x!==F&&(x=F,Gn=!0,Br=!0)}if(j.isSkinnedMesh){Ye.setOptional(G,j,"bindMatrix"),Ye.setOptional(G,j,"bindMatrixInverse");const En=j.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ye.setValue(G,"boneTexture",En.boneTexture,Dt))}j.isBatchedMesh&&(Ye.setOptional(G,j,"batchingTexture"),Ye.setValue(G,"batchingTexture",j._matricesTexture,Dt),Ye.setOptional(G,j,"batchingIdTexture"),Ye.setValue(G,"batchingIdTexture",j._indirectTexture,Dt),Ye.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Ye.setValue(G,"batchingColorTexture",j._colorsTexture,Dt));const Kn=it.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&gt.update(j,it,Bn),(Gn||jt.receiveShadow!==j.receiveShadow)&&(jt.receiveShadow=j.receiveShadow,Ye.setValue(G,"receiveShadow",j.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Qn.envMap.value=Nt,Qn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Z.environment!==null&&(Qn.envMapIntensity.value=Z.environmentIntensity),Gn&&(Ye.setValue(G,"toneMappingExposure",M.toneMappingExposure),jt.needsLights&&A1(Qn,Br),Mt&&rt.fog===!0&&lt.refreshFogUniforms(Qn,Mt),lt.refreshMaterialUniforms(Qn,rt,U,N,f.state.transmissionRenderTarget[F.id]),No.upload(G,Lh(jt),Qn,Dt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(No.upload(G,Lh(jt),Qn,Dt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ye.setValue(G,"center",j.center),Ye.setValue(G,"modelViewMatrix",j.modelViewMatrix),Ye.setValue(G,"normalMatrix",j.normalMatrix),Ye.setValue(G,"modelMatrix",j.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const En=rt.uniformsGroups;for(let In=0,_l=En.length;In<_l;In++){const ws=En[In];Xt.update(ws,Bn),Xt.bind(ws,Bn)}}return Bn}function A1(F,Z){F.ambientLightColor.needsUpdate=Z,F.lightProbe.needsUpdate=Z,F.directionalLights.needsUpdate=Z,F.directionalLightShadows.needsUpdate=Z,F.pointLights.needsUpdate=Z,F.pointLightShadows.needsUpdate=Z,F.spotLights.needsUpdate=Z,F.spotLightShadows.needsUpdate=Z,F.rectAreaLights.needsUpdate=Z,F.hemisphereLights.needsUpdate=Z}function C1(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,Z,it){const rt=dt.get(F);rt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),dt.get(F.texture).__webglTexture=Z,dt.get(F.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:it,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Z){const it=dt.get(F);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0};const L1=G.createFramebuffer();this.setRenderTarget=function(F,Z=0,it=0){S=F,T=Z,E=it;let rt=!0,j=null,Mt=!1,Pt=!1;if(F){const Nt=dt.get(F);if(Nt.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(G.FRAMEBUFFER,null),rt=!1;else if(Nt.__webglFramebuffer===void 0)Dt.setupRenderTarget(F);else if(Nt.__hasExternalTextures)Dt.rebindTextures(F,dt.get(F.texture).__webglTexture,dt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const qt=F.depthTexture;if(Nt.__boundDepthTexture!==qt){if(qt!==null&&dt.has(qt)&&(F.width!==qt.image.width||F.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(F)}}const Jt=F.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Pt=!0);const ne=dt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?j=ne[Z][it]:j=ne[Z],Mt=!0):F.samples>0&&Dt.useMultisampledRTT(F)===!1?j=dt.get(F).__webglMultisampledFramebuffer:Array.isArray(ne)?j=ne[it]:j=ne,w.copy(F.viewport),C.copy(F.scissor),A=F.scissorTest}else w.copy(at).multiplyScalar(U).floor(),C.copy(ht).multiplyScalar(U).floor(),A=mt;if(it!==0&&(j=L1),Y.bindFramebuffer(G.FRAMEBUFFER,j)&&rt&&Y.drawBuffers(F,j),Y.viewport(w),Y.scissor(C),Y.setScissorTest(A),Mt){const Nt=dt.get(F.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt.__webglTexture,it)}else if(Pt){const Nt=Z;for(let Jt=0;Jt<F.textures.length;Jt++){const ne=dt.get(F.textures[Jt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Jt,ne.__webglTexture,it,Nt)}}else if(F!==null&&it!==0){const Nt=dt.get(F.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,it)}v=-1},this.readRenderTargetPixels=function(F,Z,it,rt,j,Mt,Pt,Ht=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=dt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){Y.bindFramebuffer(G.FRAMEBUFFER,Nt);try{const Jt=F.textures[Ht],ne=Jt.format,qt=Jt.type;if(!Ft.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=F.width-rt&&it>=0&&it<=F.height-j&&(F.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ht),G.readPixels(Z,it,rt,j,Vt.convert(ne),Vt.convert(qt),Mt))}finally{const Jt=S!==null?dt.get(S).__webglFramebuffer:null;Y.bindFramebuffer(G.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(F,Z,it,rt,j,Mt,Pt,Ht=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=dt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(Z>=0&&Z<=F.width-rt&&it>=0&&it<=F.height-j){Y.bindFramebuffer(G.FRAMEBUFFER,Nt);const Jt=F.textures[Ht],ne=Jt.format,qt=Jt.type;if(!Ft.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,be),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),F.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ht),G.readPixels(Z,it,rt,j,Vt.convert(ne),Vt.convert(qt),0);const Ce=S!==null?dt.get(S).__webglFramebuffer:null;Y.bindFramebuffer(G.FRAMEBUFFER,Ce);const je=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Hm(G,je,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,be),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.deleteBuffer(be),G.deleteSync(je),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Z=null,it=0){const rt=Math.pow(2,-it),j=Math.floor(F.image.width*rt),Mt=Math.floor(F.image.height*rt),Pt=Z!==null?Z.x:0,Ht=Z!==null?Z.y:0;Dt.setTexture2D(F,0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,Pt,Ht,j,Mt),Y.unbindTexture()};const P1=G.createFramebuffer(),I1=G.createFramebuffer();this.copyTextureToTexture=function(F,Z,it=null,rt=null,j=0,Mt=null){Mt===null&&(j!==0?(Pa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=j,j=0):Mt=0);let Pt,Ht,Nt,Jt,ne,qt,be,Ce,je;const ze=F.isCompressedTexture?F.mipmaps[Mt]:F.image;if(it!==null)Pt=it.max.x-it.min.x,Ht=it.max.y-it.min.y,Nt=it.isBox3?it.max.z-it.min.z:1,Jt=it.min.x,ne=it.min.y,qt=it.isBox3?it.min.z:0;else{const Kn=Math.pow(2,-j);Pt=Math.floor(ze.width*Kn),Ht=Math.floor(ze.height*Kn),F.isDataArrayTexture?Nt=ze.depth:F.isData3DTexture?Nt=Math.floor(ze.depth*Kn):Nt=1,Jt=0,ne=0,qt=0}rt!==null?(be=rt.x,Ce=rt.y,je=rt.z):(be=0,Ce=0,je=0);const De=Vt.convert(Z.format),jt=Vt.convert(Z.type);let qe;Z.isData3DTexture?(Dt.setTexture3D(Z,0),qe=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Dt.setTexture2DArray(Z,0),qe=G.TEXTURE_2D_ARRAY):(Dt.setTexture2D(Z,0),qe=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);const we=G.getParameter(G.UNPACK_ROW_LENGTH),Bn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),$s=G.getParameter(G.UNPACK_SKIP_PIXELS),Gn=G.getParameter(G.UNPACK_SKIP_ROWS),Br=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ze.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ze.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ne),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qt);const Ye=F.isDataArrayTexture||F.isData3DTexture,Qn=Z.isDataArrayTexture||Z.isData3DTexture;if(F.isDepthTexture){const Kn=dt.get(F),En=dt.get(Z),In=dt.get(Kn.__renderTarget),_l=dt.get(En.__renderTarget);Y.bindFramebuffer(G.READ_FRAMEBUFFER,In.__webglFramebuffer),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,_l.__webglFramebuffer);for(let ws=0;ws<Nt;ws++)Ye&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dt.get(F).__webglTexture,j,qt+ws),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dt.get(Z).__webglTexture,Mt,je+ws)),G.blitFramebuffer(Jt,ne,Pt,Ht,be,Ce,Pt,Ht,G.DEPTH_BUFFER_BIT,G.NEAREST);Y.bindFramebuffer(G.READ_FRAMEBUFFER,null),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||F.isRenderTargetTexture||dt.has(F)){const Kn=dt.get(F),En=dt.get(Z);Y.bindFramebuffer(G.READ_FRAMEBUFFER,P1),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,I1);for(let In=0;In<Nt;In++)Ye?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kn.__webglTexture,j,qt+In):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Kn.__webglTexture,j),Qn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,En.__webglTexture,Mt,je+In):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,En.__webglTexture,Mt),j!==0?G.blitFramebuffer(Jt,ne,Pt,Ht,be,Ce,Pt,Ht,G.COLOR_BUFFER_BIT,G.NEAREST):Qn?G.copyTexSubImage3D(qe,Mt,be,Ce,je+In,Jt,ne,Pt,Ht):G.copyTexSubImage2D(qe,Mt,be,Ce,Jt,ne,Pt,Ht);Y.bindFramebuffer(G.READ_FRAMEBUFFER,null),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qn?F.isDataTexture||F.isData3DTexture?G.texSubImage3D(qe,Mt,be,Ce,je,Pt,Ht,Nt,De,jt,ze.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(qe,Mt,be,Ce,je,Pt,Ht,Nt,De,ze.data):G.texSubImage3D(qe,Mt,be,Ce,je,Pt,Ht,Nt,De,jt,ze):F.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Mt,be,Ce,Pt,Ht,De,jt,ze.data):F.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Mt,be,Ce,ze.width,ze.height,De,ze.data):G.texSubImage2D(G.TEXTURE_2D,Mt,be,Ce,Pt,Ht,De,jt,ze);G.pixelStorei(G.UNPACK_ROW_LENGTH,we),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,$s),G.pixelStorei(G.UNPACK_SKIP_ROWS,Gn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Br),Mt===0&&Z.generateMipmaps&&G.generateMipmap(qe),Y.unbindTexture()},this.initRenderTarget=function(F){dt.get(F).__webglFramebuffer===void 0&&Dt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Dt.setTextureCube(F,0):F.isData3DTexture?Dt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Dt.setTexture2DArray(F,0):Dt.setTexture2D(F,0),Y.unbindTexture()},this.resetState=function(){T=0,E=0,S=null,Y.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}function M5(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ke;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const p=n[u].index;for(let b=0;b<p.count;++b)d.push(p.getX(b)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Gd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][u]);const b=Gd(p);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(b)}}return l}function Gd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new vn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,p=h.count;u<p;u++)for(let b=0;b<e;b++){const g=h.getComponent(u,b);o.setComponent(u+d,b,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Zr=new H;function ti(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Zr.copy(t),Zr[i]=0,Zr.normalize();const c=.5*a/(a+o),h=1-Zr.angleTo(n)/l;return Math.sign(Zr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class hh extends _s{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new H,c=new H,h=new H(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,b=d.length/6,g=new H,m=.5/a;for(let f=0,y=0;f<d.length;f+=3,y+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/b)){case 0:g.set(1,0,0),p[y+0]=ti(g,c,"z","y",r,i),p[y+1]=1-ti(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),p[y+0]=1-ti(g,c,"z","y",r,i),p[y+1]=1-ti(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),p[y+0]=1-ti(g,c,"x","z",r,t),p[y+1]=ti(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),p[y+0]=1-ti(g,c,"x","z",r,t),p[y+1]=1-ti(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),p[y+0]=1-ti(g,c,"x","y",r,t),p[y+1]=1-ti(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),p[y+0]=ti(g,c,"x","y",r,t),p[y+1]=1-ti(g,c,"y","x",r,e);break}}static fromJSON(t){return new hh(t.width,t.height,t.depth,t.segments,t.radius)}}function _e(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new nh(i);return s.colorSpace=rn,s.anisotropy=4,s}function Bt(n,t){return new zs({color:n,map:t||null,side:gn})}function Ot(n,t,e,i=0,s=0,r=0){const a=new Ve(t,e);return n.add(a),a.position.set(i,s,r),a}function X(n,t,e,i,s,r,a,o,l=0){return Ot(n,l?new hh(r,a,o,2,l):new _s(r,a,o),t,e,i,s)}function He(n,t,e,i,s,r,a){return Ot(n,new Ei(r,a),t,e,i,s)}function fi(n){const t=new Map;for(const e of[...n.children]){if(!(e instanceof Ve))continue;const i=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new te(new Float32Array(2*s.attributes.position.count),2)),i.push(s),t.set(e.material,i),n.remove(e)}t.forEach((e,i)=>{const s=M5(e);Ot(n,s,i);for(const r of e)r.dispose()})}const _5=_e(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function on(n,t,e,i,s,r,a,o=1){const l=new Ko(new eh({map:_5,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:Xo}));return l.position.set(e,i,s),l.scale.set(r,a,1),n.add(l),l}function dh(){const n=new Uint8Array(1048576);let t=877;for(let i=0;i<n.length;i++)t=Math.imul(t,1664525)+1013904223|0,n[i]=t>>>24;const e=new Tu(n,512,512,ci);return e.wrapS=e.wrapT=Ln,e.magFilter=li,e.minFilter=Xi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const b0={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function y5(n){const{square:t,hatch:e,low:i}=n;return Bt(16777215,_e(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,l)=>r.addColorStop(l/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),n.vintage){const o=n.id==="shiden"||n.id==="kiri"?2:1;for(let l=0;l<o;l++){s.fillStyle="#141827",s.fillRect(403/o*l+5,9,403/o-4,110);const c=n.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,u)=>h.addColorStop(u/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/o*l+16,21,403/o-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(l+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(n.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=n.id==="guren"?4:n.id==="tsuki"?2:3;for(let l=0;l<o;l++){const c=320/o,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(n.id==="sora"||n.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=i?3:2;for(let o=0;o<a;o++){const l=16+404*(o+.5)/a,c=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([u,p])=>d.addColorStop(+u,String(p))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function w5(){const n=_e(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Bt(16777215,n)}const fh=new Ha().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});fh.wrapS=Ln;const zu=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,nt=(n,t,e)=>n+(t-n)*e,Qe=(n,t,e)=>qn.smoothstep(e,n,t);function Bu(n,t,e){return[nt(n[0],t[0],e),nt(n[1],t[1],e),nt(n[2],t[2],e)]}function yt(n,t=0,e=0,i=0){return[n[0]+t,n[1]+e,n[2]+i]}function Ge(n){const t=n.slice(1).map(([i,s],r)=>(s-n[r][1])/(i-n[r][0])),e=n.map((i,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return i=>{const s=n.findIndex(h=>h[0]>=i);if(s<1)return n[s===0?0:n.length-1][1];const[r,a]=n[s-1],[o,l]=n[s],c=(i-r)/(o-r);return nt(a,l,c*c*(3-2*c))+(o-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function ct(n,t,e,i,s){const r=[],a=[],o=[];for(let c=0;c<=i;c++)for(let h=0;h<=e;h++){const d=h/e,u=c/i;if(r.push(...s(d,u)),a.push(d,u),h<e&&c<i){const p=c*(e+1)+h,b=p+e+1;o.push(p,p+1,b,b,p+1,b+1)}}const l=new ke;return l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(a,2)),l.setIndex(o),l.computeVertexNormals(),Ot(n,l,t)}function pt(n,t,e,i,s){const r=new Lu(Array.from({length:e+1},(a,o)=>new H(...s(o/e))));Ot(n,new oh(r,e,i,4,!1),t)}function S5(){const t=new Uint8Array(262144);for(let r=0;r<t.length;r+=4)t[r]=t[r+1]=128,t[r+3]=255;let e=1211;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<1250;r++){const a=i()*256,o=i()*256,l=.63+2.57*i()**4,c=1+.6*i();for(let h=Math.floor(o-l*c);h<=o+l*c;h++)for(let d=Math.floor(a-l);d<=a+l;d++){const u=(d-a)/l,p=(h-o)/(l*c),b=u*u+p*p;if(b>=1)continue;const g=4*((d&255)+256*(h&255));t[g]=128+u*126,t[g+1]=128+p*126,t[g+2]=Math.min(255,(1-b)*650)}}const s=new Tu(t,256,256);return s.wrapS=s.wrapT=Ln,s.minFilter=Xi,s.magFilter=li,s.generateMipmaps=!0,s.needsUpdate=!0,s}let Hd;function dr(n,t,e){const i=e==="glass"||e==="windshield";return new We({side:gn,uniforms:{garage:{value:fh},studio:{value:!1},wetness:{value:0},travel:{value:0},scenery:{value:0},cedar:{value:t},bearing:{value:0},verge:{value:0},night:{value:!1},lantern:{value:new H},braking:{value:0},drops:{value:Hd??(Hd=S5())},base:{value:new he(n)},city:{value:t}},defines:{IS_GLASS:Number(i),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      uniform sampler2D drops, cedar;
      uniform float bearing,verge;
      #ifdef PHOTO_PANELS
      uniform sampler2D photograph;
      uniform float deckHeight;
      uniform vec4 bulbs, sockets;
      #endif
      uniform sampler2D city;
      ${zu}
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
            // A horizontal canopy plane above the roof meets the vertical
            // trees at the verge. Sliding the atlas in metres gives moving
            // branches even on a rear screen that looks almost straight up.
            float row=smoothstep(-.185,.185,R.x+.12*world.x)*2.-1.;
            float top=9./max(.34,k);
            float lateral=world.x+verge*.36+R.x*top;
            float flank=clamp((7.-row*(world.x+verge))/max(side,.22),2.,18.);
            float crown=smoothstep(.43,.87,k);
            float height=mix((world.y+k*flank)*.068,1.085-.244*abs(lateral),crown);
            float sceneZ=along+R.z*mix(flank,top,crown)+row*3.67;
            vec2 treeUv=vec2(sceneZ/18.,clamp(height,.013,.986));
            vec4 tree=textureGrad(cedar,vec2(fract(treeUv.x),treeUv.y),
              dFdx(treeUv),dFdy(treeUv));
            float forest=smoothstep(.02,.16,k)*(1.-smoothstep(.93,1.,height))*tree.a;
            forest*=smoothstep(.14,.55,abs(lateral));
            float gap=1.-forest;
            vec3 sky=night?vec3(.124,.254,.563):scenery==3.?vec3(1.,.51,.18):vec3(.276,.42,.773);
            // The distant horizon follows heading while roadside objects
            // track the nearby reflected ray. Preserve the glass transparency.
            float horizonU=.472+.3183099*(bearing+atan(R.x,-R.z));
            float horizonV=clamp(.445+.73*k,.02,.984);
            vec2 horizon=vec2(1.-abs(1.-mod(horizonU,2.)),horizonV);
            vec3 mountain=texture2D(city,horizon,.48).rgb;
            vec3 ambient=sky*(.14+.26*max(k,0.));
            vec3 canopy=tree.rgb*(night?vec3(.17,.29,.45):vec3(.56,.70,.76));
            vec3 exterior=ambient+mountain*(night?3.35:1.13);
            exterior+=strip*band(k+.14*R.x-.74,.084)*.29;
            refl=mix(exterior,canopy+.025*ambient,forest);
            float gloss=k-.102*side-.294-.047*R.z;
            refl+=strip*(.66*band(gloss,.024)+.295*band(gloss,.126))*(1.-.88*forest);
            // Project a real lane stripe and the rolled guardrail onto
            // lower bodywork. The broad glints survive mip reduction.
            float reach=clamp(max(.05,world.y)/max(-k,.048),.0,14.);
            float roadX=abs(world.x+verge+R.x*reach);
            float floorMix=1.-smoothstep(-.088,.056,k);
            float mark=scenery==1.?band(roadX-4.55,.18):0.;
            float amber=scenery==1.?band(roadX,.25):0.;
            vec3 tar=vec3(.032,.049,.083)*(1.+wet);
            tar+=vec3(.196,.211,.248)*mark+vec3(.129,.058,.01)*amber;
            tar+=vec3(.18,.004,.002)*braking*band(roadX-.74,.48);
            refl=mix(refl,tar,floorMix);
            float railHeight=world.y+k*flank*.76;
            float rail=band(railHeight-.682,.094)*smoothstep(.10,.71,side);
            float post=band(mod(sceneZ+2.,4.)-2.,.265);
            refl+=strip*rail*.83+vec3(1.,.492,.114)*post*band(railHeight-.87,.18)*.69;
            refl+=strip*band(k+.098*R.x-.095,.019)*.647;
            if(night){
              refl*=.76;
              #if IS_GLASS == 1
                refl+=sky*max(0.,k)*gap*.36;
              #endif
              pool=.055+.057*gap;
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
        float lacquer=(studio?.088:night?.157:.162)+fres*.59+wet*.052;
        vec3 c=(pigment*light*(1.-fres*.53)+refl*(lacquer+base*.195))*ao+rim*strip*.09;
        c*=1.-.08*wet;
        if(!studio){
          float belt=band(world.y-.569,.067)*max(0.,N.z);
          c+=base*(.038*max(N.z,0.)+.086*belt)*ao;
        }
        #ifdef DECK_SHADOW
          // Occlusion from wing uprights and blade on the deck lid.
          vec2 deck=vec2(abs(localPoint.x),localPoint.z);
          vec2 upright=(deck-vec2(.63,1.894))*vec2(8.1,5.9);
          float support=1.-smoothstep(.12,1.56,dot(upright,upright));
          float wing=(1.-smoothstep(.714,.924,deck.x))*band(deck.y-1.945,.349);
          float shadow=(.59*support+.31*wing)*(1.-smoothstep(.962,1.054,localPoint.y));
          c*=1.-clamp(shadow,0.,.74)*smoothstep(.62,.84,localPoint.y);
        #endif
        #if IS_GLASS == 1
          c=base*.344+vec3(.002,.005,.009)*max(0.,N.y);
          c+=refl*((studio?.088:.132)+.316*fres+.06*wet);
          c*=.65+.35*smoothstep(.66,1.18,world.y);
          c+=vec3(.008,.014,.025)*band(R.y-.47+.58*R.z,.104);
          #if REAR_WINDOW == 1
            vec2 border=min(tex,1.-tex);
            float seal=1.-smoothstep(.014,.038,min(border.x,border.y*.55));
            c*=1.-.62*seal;
            c+=vec3(.024,.015,.008)*band(fract(tex.y*13.)-.5,.050);
            c+=vec3(.075,.034,.009)*band(abs(tex.x-.5)-.458,.0024);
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
          // The acrylic cover and recessed parabolic bowl sit at different
          // depths. Offset the hot filament and the flutes behind the lens
          // according to the viewing direction.
          vec2 parallax=vec2(V.x*sign(tex.x-.5),V.y)*.137;
          vec2 bowl=q-parallax;
          float rad=length(bowl);
          float core=1.-smoothstep(.09,.317,rad);
          float ring=1.-smoothstep(.051,.155,abs(rad-.627));
          float edge=1.-smoothstep(.813,.985,r);
          float theta=atan(bowl.y,bowl.x+1.e-5);
          float rib=sin(82.*rad)*max(0.,1.-fwidth(rad)*8.);
          float flute=cos(theta*19.)*max(0.,1.-fwidth(theta)*2.35);
          float facet=cos(bowl.x*33.)*cos(bowl.y*29.)*max(0.,1.-fwidth(rad)*6.);
          float glass=band(r-.863,.037)+.61*band(r-.952,.033);
          float lip=band(rad-.44,.034)*.5+band(rad-.792,.048);
          float corona=band(rad-.628,.279);
          vec3 housing=vec3(.017,.001,.003)+rgb*rgb*vec3(.29,.034,.027);
          vec3 ruby=vec3(1.,.009,.004);
          vec3 bulb=ruby*(.043*core+.142*ring+.093*lip+.051*glass);
          vec3 energy=ruby*(.023+.269*core+.93*ring+.12*lip+.28*corona);
          energy+=vec3(1.,.23,.064)*(pow(core,3.)*.41+ring*ring*(.042+.121*braking));
          energy*=clamp(1.+.208*rib+.354*flute+.43*facet-.26*bowl.y,.32,1.69);
          detail=(housing+bulb+(studio?vec3(0.):energy*((night?.95:.77)+braking*2.52)))*(.32+.68*edge);
          // The upper glazing catches a cool strip of sky and the chrome
          // lip. Keep the dark gasket visible around each cover.
          float cut=q.y-.54+.22*q.x*q.x-.119*q.x*sign(tex.x-.5);
          float glint=band(cut,.063)*edge;
          vec3 fresnel=vec3(.39,.593,.73)*(glint*.165+smoothstep(.31,.81,q.y)*.067+glass*.037);
          detail+=(fresnel+refl*(.064+.16*fres))*(.44+.56*edge);
          detail+=vec3(.81,.638,.49)*band(cut+.145,.026)*edge*.154;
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
      }`})}function Fo(n,t,e,i,s,r=.012){ct(n,e,13,6,i);for(const a of[0,1,2,3])ct(n,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,u]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][a];return yt(i(d,u),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function T5(n,t,e,i){const{snout:s,modern:r,gt:a,id:o,open:l,hatch:c,square:h,vintage:d,low:u,touring:p}=t,{paint:b,metal:g,trim:m,smoke:f}=e,y=o==="guren"||o==="enrai"||o==="hayate",_=o==="ibuki",M=o==="hakurei"||o==="kagero",R=(T,E)=>{const S=T*2-1,v=y?.496+.102*Math.sin(E*2.68):p?.491-.084*E:l?.455-.113*(1-E)**2:M?.552-.069*E:c?.406+.082*E:.518-.046*E,x=y?.015*S*S:l?.058*S*S:.006*S*S,w=y?.176:M?.19:.204,C=y?.511:l?.467:M?.456:d?.388:.43;return s(v*S*(1-(l?.128:.044)*(2*E-1)**6),nt(w,C,E)+x*(1-.63*E),.018)};Fo(n,a||l?m:b,i,R,-1,.031);for(let T=0;T<(d?3:5);T++)ct(n,y?f:m,16,1,(E,S)=>yt(R(E,.146+.138*T+.028*S),0,0,-.011));if(!u&&!y){const T=(E,S)=>{const v=b0[o]?b0[o][0]-.064:_?.307:p?.285:M?.244:c?.189:.246;return s((2*E-1)*(v+.041*S),.535+(p?.148:h?.124:.092)*S,.013)};if(Fo(n,p?g:m,i,T,-1,.062),p&&!d)for(let E=0;E<10;E++)ct(n,g,2,4,(S,v)=>yt(T(.055+E*.097+.009*S,v),0,0,-.009));for(const E of[-1,1])X(n,g,.014*E,.587,-2.152,.018,.068,.021,.005).rotation.z=E*-.46}for(const T of[-1,1]){const E=(S,v)=>{const x=y?nt(.555+.119*v,.922-.022*v,S):l?nt(.563+.089*v,.814+.036*v,S):nt(.578+.039*v,.866-.027*v,S),w=y?.181+.241*v+.061*S:_?.211+.234*v:.23+.158*v+.026*S;return s(T*(x-.018*(2*S-1)*(2*v-1)**4),w,.019)};if(Fo(n,y?m:b,i,E,-1,.052),y||r||l)for(let S=0;S<(l?1:3);S++)ct(n,S===2&&r?g:m,9,3,(v,x)=>yt(E(v,(l?.54:.22+S*.256)+.069*x),0,0,-.015-.022*x));else{const S=_?.076:d?.035:.042,v=E(.522,.481);for(const[x,w]of[m,g,f].entries()){const C=Ot(n,new di(S*(1-x*.143),16,9),w,...yt(v,0,0,.008-x*.011));C.scale.z=.52}}(a||r)&&ct(n,m,16,5,(S,v)=>s(T*(.451+.534*S),.12+.046*v+.06*S**4,.045+.009*Math.sin(v*Math.PI)))}if(ct(n,m,34,3,(T,E)=>s((2*T-1)*.99,.122+.036*E,a?.042:.017)),h&&!t.design)for(const T of[-1,1])for(let E=0;E<4;E++)ct(n,m,4,2,(S,v)=>yt(t.top(T*(.23+S*.23),-1.57+E*.08+v*.046),0,.006))}function x0(n,t,e,i,s,r,a){const o=a?1:-1;for(const l of[-1,1]){const c=e+r*.378*l,h=i+r*.171,d=a&&l<0,u=d?.012:.0086;Ot(n,new tn(u,u,.003,12),t.trim,c,h,s+o*.0016).rotation.x=o*Math.PI*.5,Ot(n,new tn(u*.74,u*.89,d?.008:.005,d?12:6),t.metal,c,h,s+o*.005).rotation.x=o*Math.PI*.5,d?Ot(n,new Tn(.0055,10),t.trim,c,h,s+.0095):X(n,t.black,c,h,s+o*.008,.008,.0011,.001).rotation.z=.57*l}if(a){X(n,t.trim,e,i+r*.271,s+.003,r*.92,.014,.023,.004);for(const l of[-1,1])X(n,t.black,e+l*r*.264,i+r*.257,s+.008,.062,.009,.018),X(n,t.metal,e+l*r*.264,i+r*.25,s+.009,.049,.005,.012)}}const Vd=new WeakMap;function E5(n,t,e){const i=Vd.get(n);if(i)return i;const s=t.metal.uniforms,r=new We({side:gn,uniforms:{studio:s.studio,night:s.night,heat:{value:e}},vertexShader:`
    varying vec2 st;
    varying vec3 point,n;
    void main(){
      st=uv;
      point=(modelMatrix*vec4(position,1.)).xyz;
      n=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,fragmentShader:`
    varying vec2 st;
    varying vec3 point,n;
    uniform bool studio,night,heat;
    void main(){
      vec3 V=normalize(cameraPosition-point);
      vec3 N=normalize(n);
      if(dot(N,V)<0.)N=-N;
      vec3 R=reflect(-V,N);
      float a=st.y*9.;
      float lip=smoothstep(2.9,4.2,a)*(1.-smoothstep(5.,6.,a));
      float edge=1.-smoothstep(5.,7.6,a);
      float gloss=1.-smoothstep(.017,.155,abs(R.y-.28+.32*R.x));
      float line=1.-smoothstep(.0,.09,abs(R.y-.71));
      float glow=1.-smoothstep(.0,.24,abs(R.y+.38-.32*R.x));
      vec3 tint=vec3(.81,.86,.92);
      if(heat)tint=mix(tint,vec3(.35,.55,.90),.56*smoothstep(.75,2.8,a)*(1.-smoothstep(2.85,3.7,a)));
      float illumination=.046+.056*max(N.y,0.)+.071*lip+.38*gloss+.19*line+.095*glow;
      vec3 steel=tint*illumination*(studio?1.:night?.48:.78);
      steel+=vec3(.20,.12,.055)*smoothstep(1.,2.,a)*(1.-smoothstep(2.,2.42,a))*gloss;
      float joint=smoothstep(.53,1.95,a);
      vec3 bore=vec3(.0035,.0045,.0065)*(1.-smoothstep(6.,9.,a))*(.9-.72*N.y);
      vec3 color=mix(bore,steel,joint*edge);
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`});return Vd.set(n,r),r}function Gu(n,t,e,i,s,r,a,o){const l=[[.78,-.147],[.94,-.057],[.98,-.033],[.994,-.003],[1,.002],[.954,.005],[.902,.003],[.882,-.011],[.841,-.036],[.8,-.05]];ct(n,E5(n,t,o),32,l.length-1,(h,d)=>{const u=Math.PI*2*h,[p,b]=l[Math.round(d*(l.length-1))],g=r*p;return[e+g*a*Math.cos(u),i+g*Math.sin(u),s+b+r*.2*Math.sin(u)]});const c=Ot(n,new Tn(r*.855,28),t.black,e,i,s-.04);c.scale.x=a}function R5(n,t,e,i){const{id:s,modern:r,gt:a,tail:o,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:u,paint:p,black:b,light:g}=e,m=s==="guren"||s==="enrai",f=m||s==="hayate"||s==="tsuki",y=s==="guren",_=s==="momo",M=!_&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),R=y?.046:r?.048:a?.061:c?.037:.049,T=c?.158:f?.212:.165,E=_?.08:y?.625:l?.637:f?.653:.591;if(x0(n,e,0,.408,2.171,.344,!0),x0(n,e,t.low?-.278:h?.197:0,.397,-2.202,.34,!1),f||_){const S=w=>{const C=Math.abs(w);return m?.26+.125*C**2+.095*C**8:r?.219+.144*C*C:_?.298-.106*C*C:.205+.082*C*C},v=(w,C)=>{const A=w*2-1;return o(A*(.946-.026*C),nt(.114,S(A),C),.018)};ct(n,u,38,9,v),pt(n,b,38,.007,w=>v(w,1)),(m||s==="hayate")&&(pt(n,p,34,.009,w=>yt(v(w,.917),0,0,.006)),X(n,b,0,.18,2.206,.205,.07,.019,.008),_||X(n,g,0,.193,2.223,.145,.035,.013,.004));const x=_?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const w of x)ct(n,u,10,5,(C,A)=>{const L=Math.PI*2*C;return[w*(1.158-.158*A)+.011*Math.sin(L),.086+A*(m?.149:.119),2.164+.126*Math.cos(L)-.026*A]})}(l||c)&&pt(n,d,39,.007,S=>o((S*2-1)*.969,.538,.01));for(const S of[-1,1]){if((!h||r)&&!c){const C=(A,L)=>{const I=m?.638+.215*A:.585+.224*A;return o(S*I,(m?.448:r?.386:.324)+.026*L+(m?.029:.008)*A,.023)};if(m){const A=(L,I)=>o(S*(.596+.263*L+.035*I),.361+(m?.143:.115)*I+.027*L,.018);Fo(n,u,i,A,1,.053);for(let L=0;L<2;L++)ct(n,u,8,2,(I,D)=>yt(A(I,.216+L*.221+D*.075),0,0,.016))}ct(n,b,10,2,C),ct(n,g,9,1,(A,L)=>yt(C(.047+.911*A,.164+.67*L),0,0,.003))}if(!_&&S>0&&!M)continue;const v=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,x=y?.147:R*v+.026,w=S*E;ct(n,b,26,3,(C,A)=>{const L=2*Math.PI*C,I=w+Math.cos(L)*x*A;return o(I/(t.square?.904:.879),T+Math.sin(L)*(R+.026)*A,.025)});for(const C of y?[-.065,.065]:[0])Gu(n,e,w+C,T,o((w+C)/.901,T)[2]+.085,R,v,m||a)}return{x:-E,y:T,twin:M||_}}const Va={shiden:{photos:["r3033","r3034"],file:"./panels/shiden.webp",source:"Skyline RS-X · R30",front:.754,rear:.908,roll:.07,plate:.644,lights:[.518,.77,.682,.098],sockets:[.679,.679,.094,.094],spoiler:"lip"},kagero:{photos:["skyF2","skyR2"],file:"./panels/kagero.webp",source:"Skyline GT-R · R34",front:.752,rear:.946,roll:.23,plate:.362,lights:[.484,.79,.735,.112],sockets:[.718,.747,.094,.122],spoiler:"blade"},hakurei:{photos:["gtr11","gtr0"],file:"./panels/hakurei.webp",source:"Skyline GT-R · R32",front:.697,rear:.909,roll:.21,plate:.355,lights:[.512,.785,.695,.095],sockets:[.699,.702,.103,.103],spoiler:"bridge"},homura:{photos:["rx7159","fdR"],file:"./panels/homura.webp",source:"RX-7 · FD3S",front:.64,rear:.851,roll:.48,plate:.318,lights:[.59,.765,.735,.077],spoiler:"bridge"},yoimi:{photos:["r33F","r33R"],file:"./panels/yoimi.webp",source:"Skyline GTS · R33",front:.728,rear:.934,roll:.28,plate:.307,lights:[.478,.767,.689,.099],sockets:[.689,.696,.091,.104]},raijin:{photos:["suF2","suR"],file:"./panels/raijin.webp",source:"Supra RZ · A80",front:.652,rear:.913,roll:.429,plate:.366,lights:[.582,.758,.683,.068],spoiler:"arch"},wakaba:{photos:["cvF","cvR"],file:"./panels/wakaba.webp",source:"Civic Type R · EK",front:.713,rear:.953,roll:.27,plate:.724,lights:[.774,.898,.737,.084]},anzu:{photos:["efF","efR"],file:"./panels/anzu.webp",source:"Civic SiR · EF9",front:.738,rear:.943,roll:.11,plate:.316,lights:[.525,.707,.72,.081]}},Wd=new Map;function A5(n){const t=Wd.get(n);if(t)return t;const e=new Ha().load(n,()=>{window.dispatchEvent(new Event("probeloaded"))});return e.flipY=!1,e.anisotropy=4,Wd.set(n,e),e}function C5(n,t){t.spoiler&&t.spoiler!=="lip"&&(n.defines.DECK_SHADOW=1);const e=n.clone();return e.uniforms.city=n.uniforms.city,e.uniforms.cedar=n.uniforms.cedar,e.uniforms.drops=n.uniforms.drops,e.uniforms.garage=n.uniforms.garage,e.uniforms.photograph={value:A5(t.file)},e.uniforms.braking={value:0},e.uniforms.bulbs={value:new Fe(...t.lights)},e.uniforms.sockets={value:t.sockets?new Fe(...t.sockets):new Fe},e.uniforms.deckHeight={value:t.rear},e.defines.PHOTO_PANELS=1,e}function $d(n,t,e){const i=n.geometry.getAttribute("uv"),s=t==="rear"?0:t==="front"?416:768,r=t==="rear"?416:t==="front"?768:1024;for(let a=0;a<i.count;a++){const o=i.getX(a),l=e(o,i.getY(a));i.setXY(a,(2+o*1020)/1024,(s+2+(r-s-4)*l)/1024)}}function L5(n,t,e,i){const s=t?n.rear:n.front,r=(s-i)/(s-.115),a=Math.abs(e),o=n.roll*(t?.8:1),l=1-o*e*e-(1-o)*a**(n.roll<.14?34:16),c=(u,p)=>Math.exp(-(((r-u)/p)**2)),h=t?.058*c((s-n.plate)/(s-.115),.163)*(1-qn.smoothstep(a,.234,.321)):0;return((t?.313+.048*c(.634,.149)-.053*c(.996,.126)-.074*c(0,.102):.294+.049*c(.42,.102)+.059*c(.935,.083)-.092*c(.004,.219)-.034*c(.707,.147))-h)*l}function P5(n,t,e,i){const{tail:s}=t,r=i.sockets;if(!(!r||!e.panels))for(const a of[-1,1])for(const o of[0,1]){const l=r[o],c=i.lights[o],h=r[o+2],d=(g,m)=>{const f=g*2*Math.PI;return[a*(c+Math.cos(f)*h*m/.9),l+Math.sin(f)*h*m]},u=(g,m,f,y,_)=>{ct(n,g,36,3,(M,R)=>{const[T,E]=d(M,nt(m,f,R));return s(T,E,y+_*Math.sin(Math.PI*R))})};u(e.trim,.957,1.122,.008,.011),u(t.vintage?e.metal:e.paint,1.065,1.107,.009,.004);const b=ct(n,e.panels,36,6,(g,m)=>{const[f,y]=d(g,m);return s(f,y,.014+.021*(1-m*m))}).geometry.getAttribute("uv");for(let g=0;g<b.count;g++){const[m,f]=d(b.getX(g),b.getY(g));b.setXY(g,.5+.5*m,2+(i.rear-f)/(i.rear-.115)*416/1024)}}}function I5(n,t,e,i){const s=_e(480,64,a=>{const o=a.createLinearGradient(0,6,0,59);o.addColorStop(0,"#81909b"),o.addColorStop(.37,"#f1f4ff"),o.addColorStop(.51,"#b2c7dd"),o.addColorStop(.52,"#677891"),o.addColorStop(1,"#e5e8ef"),a.font="italic 900 52px Arial",a.textAlign="center";const l=e.split(" ")[0].split("").join("  ");a.lineWidth=6,a.strokeStyle="#10131c",a.strokeText(l,240,54,454),a.fillStyle=o,a.fillText(l,240,52,454)}),r=Bt(16777215,s);r.alphaTest=.32,ct(n,r,16,3,(a,o)=>t.tail(.568*(a-.5),i+.06*(o-.5),.009))}function k5(n,t,e,i,s){const r=Va[t.id],{front:a,rear:o,spoiler:l,lights:c}=r,{tail:h,snout:d,top:u}=t;if(P5(n,t,e,r),r.sockets&&!t.vintage){I5(n,t,s,.591),pt(n,e.trim,54,.0044,m=>h((m*2-1)*.978,.538+.018*(2*m-1)**2,.005));for(const m of[-1,1])pt(n,e.trim,20,.004,f=>h(m*(.322+.037*f+.009*Math.sin(f*Math.PI)),nt(.542,o-.012,f),.005)),pt(n,e.trim,16,.0035,f=>yt(u(m*(.37+.32*f),nt(1.84,t.rearBase+.023,f)),0,.004))}if(t.id==="kagero"||t.id==="hakurei")for(const m of[-1,1]){const f=(y,_,M,R)=>{ct(n,y,14,5,(T,E)=>{const S=2*T-1,v=2*E-1;return h(m*(.633+_*S*(1-.045*v*v)),.427+M*v*(1-.063*S*S),R+.009*(1-S*S))})};f(e.trim,.13,.048,.012),f(t.id==="kagero"&&m<0?e.light:e.metal,.11,.035,.018);for(let y=0;y<3;y++)pt(n,e.trim,8,.0024,_=>h(m*(.527+.209*_),.408+.018*y,.031))}if(t.id==="kagero"||t.id==="hakurei"||t.id==="shiden"){const m=a-(t.id==="shiden"?.101:.12),f=t.id==="hakurei"?.298:.349,y=(_,M,R)=>d((2*_-1)*f*(.936+.067*M),m+(M-.5)*.134+.012*(2*_-1)**2,R);ct(n,e.black,22,8,(_,M)=>y(_,M,.01));for(let _=0;_<4;_++)ct(n,e.trim,20,2,(M,R)=>y(M,.077+.241*_+.092*R,.017+R*.007));for(const _ of[0,1])pt(n,_===1?e.paint:e.trim,20,.008,M=>y(M,_,.017))}if(t.id==="homura")for(const m of[-1,1]){const f=(y,_)=>yt(u(m*(.403+.433*y+.048*_-.043*y*_),-1.816+.396*_+.035*y),0,.005);for(const y of[0,1])pt(n,e.trim,12,.005,_=>f(_,y)),pt(n,e.trim,11,.004,_=>f(y,_));ct(n,e.trim,8,8,(y,_)=>yt(t.side(m,-.835+.031*_+.099*y*(1-_*.46),.245+.327*_+.039*y),m*.011))}for(const m of[!0,!1]){const f=m?r.plate:a*.54,y=m?h:d,_=m?1:-1,M=_*(Math.max(...[-.101,0,.101].map(E=>_*y(.185,f+E)[2]))+.012);X(n,e.trim,0,f,M,.438,.223,.039,.011),He(n,i,0,f,M+_*.021,.396,.199).rotation.y=m?0:Math.PI,x0(n,e,0,f,M+_*.021,.396,m);const R=m?.118:.105;ct(n,e.trim,46,4,(E,S)=>y((2*E-1)*.995,R+S*.046,.009+.022*Math.sin(S*Math.PI)));const T=m?r.plate>.5?.845:r.sockets?.75:.69:a*.857;for(const E of[-1,1])X(n,e.metal,E*.013,T,y(0,T,m?.014:.033)[2],.023,.059,.014,.005).rotation.z=-E*.54}for(const m of[-1,1]){for(let y=0;y<2;y++){const _=h(m*c[y],r.sockets?.[y]??c[2],.064),M=r.sockets?.[y+2]??c[3];on(n,16717068,..._,M*5.1,M*3.34,.092)}const f=d(.72*m,a-.106,.076);on(n,10078975,...f,.758,.257,.096),t.id==="homura"?pt(n,e.trim,16,.0035,y=>yt(u(m*(.451+.12*y),nt(-1.42,-1.123,y)),0,.005)):pt(n,e.trim,22,.0035,y=>yt(u(m*(.644+.126*y),nt(-1.838,-1.045,y)),0,.006))}const p=t.id==="homura"?.574:-.614,b=.195,g=h(p,b)[2]+.068;if(Gu(n,e,p,b,g,.065,1,!0),l){const m=l==="arch"?1.168:l==="lip"?o+.038:l==="blade"?1.148:1.047,f=l==="blade"?.806:.757,y=l==="lip"?e.trim:e.paint;ct(n,y,38,14,(_,M)=>{const R=_*2-1,T=M*Math.PI*2;return[f*R,m+.027*Math.sin(T)+.024*Math.cos(T)-.041*R*R,1.998+.112*Math.cos(T)-.102*R*R]});for(const _ of[-1,1]){const M=l==="blade"?.598:.698;ct(n,y,16,12,(R,T)=>{const E=R*Math.PI*2;return[_*(M+.035*T+(.052-.029*Math.sin(T*Math.PI))*Math.cos(E)),nt(o-.048,m-.012,T),1.87+.071*T+(.14-.054*Math.sin(T*Math.PI))*Math.sin(E)]}),l==="blade"&&(X(n,e.paint,_*f,m-.017,1.914,.025,.107,.272,.009).rotation.x=.053)}l==="blade"&&ct(n,e.trim,32,5,(_,M)=>{const R=_*2-1;return[.787*R,m+.035-.04*R*R+.005*Math.sin(Math.PI*M),1.931+.128*M-.097*R*R]}),l!=="lip"&&X(n,e.light,0,m+.021,2.11,.357,.012,.019,.004)}return{x:p,y:b,z:g+.159,twin:!1}}function Xd(n){const{source:t,photos:e}=Va[n],{author:i,license:s}=Sl[e[0]];return`<section><h3>${n==="raijin"?"ライバル　":""}${t}</h3>
 <div>${i} · <a target="_blank" rel="noopener noreferrer" href="${s==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/by-sa/4.0/"}">${s}</a></div>
 ${e.map((a,o)=>`<a target="_blank" rel="noopener noreferrer" href="${Sl[a].url}">${o?"後":"前"}　${Sl[a].title}</a>`).join("")}
 </section>`}function D5(n,t){n.innerHTML=`<form method="dialog"><button aria-label="出典を閉じる">×</button></form>
 <h2 id="creditsTitle">実写素材　<span>Wikimedia Commons</span></h2>
 ${Xd(t)}${Xd("raijin")}
 <p>実車写真を切り出し、遠近補正・左右補完・色調整をして立体の車体に投影しました。ナンバー、車名、走行性能はゲーム用です。</p>
 <p>ANZU XR と RAIJIN GT の加工済み外装テクスチャ、ANZU XR のサムネイルは <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> で配布しています。</p>`,n.showModal(),n.scrollTop=0}let rc;function U5(){if(rc)return rc;let n=53;const t=()=>(n=n*16807%2147483647)/2147483647,e=[];for(let s=0;s<46;s++){const r=60+s*19+10*t(),a=.85+5.5*t()**3,o=.045+.29*t()**2,l=Math.round(1e3*o),c=Math.round(r+(404-r)*o),h=(.27+t()*.68).toFixed(2);e.push(`<path opacity="${h}" d="M0 ${Math.round(r)}L${l} ${c}L0 ${Math.round(r+a)}Z"/>`)}const i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 1000" preserveAspectRatio="none" fill="#f4faff">${e.join("")}</svg>`;return rc='url("data:image/svg+xml,'+encodeURIComponent(i)+'")'}class Hu{constructor(t){P(this,"arms");P(this,"strength",[0,0]);this.arms=[0,1].map(()=>{const e=document.createElement("i");return e.className="pen-speed",e.setAttribute("aria-hidden","true"),e.style.backgroundImage=U5(),t.prepend(e),e})}draw(t,e=0,i=0,s=!1){const r=Math.max(0,s?(t-15)/43:(t-21)/53);for(let a=0;a<2;a++){const o=Math.max(0,(a===0?1:-1)*e),l=Math.round(28*Math.min(.8,r+o*.21+i*.32));this.strength[a]!==l&&(this.strength[a]=l,this.arms[a].style.opacity=String(l/28))}}}const ac="M64 0L77 -5L84 13L75 9L75 14ZM85 -2L98 -6L102 10L95 6L95 12Z",qd="M8 27L85 15L79 28L86 28L9 46L14 41L3 44ZM0 57L99 36L90 50L98 49L4 79L11 72L2 75ZM23 6L46 0Q50 32 76 102L64 89L69 103L58 97L60 105Q38 60 23 6Z",N5="M-3 34L101 17L94 26L101 27L0 54L9 47L1 50ZM13 13L37 7L38 69L29 63L26 71ZM54 5L75 0Q81 76 10 104L22 91L3 100Q59 64 54 5Z",F5={キ:qd,ギ:qd+ac,ザ:N5+ac,ガ:"M4 32L76 17L95 28Q95 57 80 100L71 95L74 104L38 77L63 81Q69 66 72 39L-1 57L7 47L-2 52ZM28 4L55 -3Q52 66 -3 104L6 89L-6 100Q27 59 28 4Z"+ac,ュ:"M8 26L74 14L86 21L76 85L54 89L60 38L6 49L11 42L3 44ZM-2 82L106 67L97 78L107 81L-3 106L6 96L-5 99Z",ッ:"M-1 29L18 18L32 62L23 58L24 67ZM28 15L48 5L56 50L51 45L46 55ZM75 9L100 1Q91 74 10 104L25 88L7 100Q68 55 75 9Z",ャ:"M-3 38L85 11L101 20L58 69L67 42L-4 62L5 53L-5 57ZM9 8L34 -1Q39 35 69 105L56 95L58 105Q28 69 9 8Z",ァ:"M3 21L88 0L103 11L50 55L68 28L1 42L9 35L-2 38ZM28 45L55 36Q49 91 -4 104L10 93L-6 99Q27 75 28 45Z",ル:"M16 11L40 2Q40 77 -6 105L2 89L-8 99Q17 61 16 11ZM47 6L74 -1L60 71L107 35L94 57L105 50L54 106L38 97Z",ン:"M0 12L27 0L51 39L36 33L40 42ZM-2 76Q51 76 103 3L95 23L107 8Q75 83 1 105L6 98Z","!":"M21 0L60 -4L21 69L8 74ZM5 83L28 75L21 99L-4 106Z"},O5={GRIP:["#5cffe5",[["ギ",0,0,110,102],["ュ",103,25,81,71],["ッ",190,20,79,75],["!",266,14,68,75]]],SKID:["#ff5537",[["ギ",0,0,96,103],["ャ",88,17,68,81],["ァ",153,22,69,70],["ッ",216,22,63,65],["!",275,9,62,73]]],SPIN:["#ffbd37",[["キ",0,3,91,99],["ュ",83,27,66,71],["ル",151,7,76,86],["ッ",227,19,77,68]]],DRIFT:["#ffc34f",[["ザ",0,0,100,104],["ザ",90,7,92,92],["ァ",172,26,69,69],["ッ",238,16,66,70]]],HIT:["#ff3752",[["ガ",0,0,109,99],["ン",109,9,86,91],["ッ",188,22,69,70],["!",252,5,56,86],["!",279,2,57,84]]]},oc=new Map;function z5(n){if(oc.has(n))return oc.get(n);const[t,e]=O5[n],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 378 142">
    <defs>
      <g id="brush">${e.map(([a,o,l,c,h])=>`<path transform="translate(${o} ${l}) scale(${c/100} ${h/100})" d="${F5[a]}"/>`).join("")}</g>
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
  </svg>`,r='url("data:image/svg+xml,'+encodeURIComponent(s)+'")';return oc.set(n,r),r}const B5={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},G5={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function H5(n){let t=0;const e=G5[n],i=[...n].map(a=>{const[o,l]=B5[a],c=`<path transform="translate(${t})" d="${l}"/>`;return t+=o+1.4,c}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${i}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const lc=new Map;function V5(n){return lc.has(n)||lc.set(n,H5(n)),lc.get(n)}const Ii=n=>Number.isFinite(n)?n:0;function W5(n){const t=Ii(n.car.speed),e=Math.abs(Ii(n.lateral)),i=Math.max(1,Ii(n.setup.grip)),s=Ii(n.slide),r=e/i;return n.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function $5(n){const t=Ii(n.car.speed),e=Ii(n.slide);return n.phase!=="running"?null:n.car.slip>.38&&t>1.2&&t<14&&!n.drifting?"SPIN":t<9?null:n.direction==="rally"&&n.drifting&&Math.abs(n.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(n.lateral)>.68*n.setup.grip&&n.advice?.brake&&t*3.6>n.advice.limit*1.1?"SKID":null}function X5(n){const t=n.player;return n.phase!=="racing"||Ii(t.speed)<2.6||Ii(t.slip)<.32?null:"SPIN"}function q5(n){const e=(n.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),n.appendChild(e),e}class Vu{constructor(t,e,i=()=>"ink"){P(this,"kind");P(this,"mode");P(this,"bubble");P(this,"hideTimer");P(this,"shownAt",-1/0);P(this,"lastSignal","");P(this,"lastHits",0);P(this,"nextSide","left");this.kind=e,this.mode=i,this.bubble=q5(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(X5(t),this.nextSide,Ii(t.player.slip)))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=$5(t)??W5(t));const i=t.lateral>=0?"left":"right",s=e==="DRIFT"?Math.abs(t.driftAngle)*2.8:e==="GRIP"?Math.abs(t.lateral)/t.setup.grip:e==="SPIN"?t.car.slip:t.slide;this.update(e,i,Ii(s))}update(t,e,i){const s=this.mode();if(s==="off"){this.bubble.hidden||this.reset(this.lastHits);return}if(t&&!this.bubble.hidden&&t===this.lastSignal&&this.pressure(i),!t){this.lastSignal="";return}if(t===this.lastSignal)return;const r=performance.now(),a=this.bubble.dataset.effect,l=t==="DRIFT"&&a!=="HIT"||t==="SKID"&&a==="GRIP"?135:t==="SKID"||t==="DRIFT"?490:1250;t!=="HIT"&&r-this.shownAt<l||(this.lastSignal=t,this.show(t,e,r,s),this.pressure(i))}pressure(t){const e=t>.57?"hard":"light";this.bubble.dataset.load!==e&&(this.bubble.dataset.load=e)}show(t,e,i,s){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.dataset.lettering=s,this.bubble.dataset.effect=t;const r={GRIP:630,SKID:900,SPIN:765,DRIFT:1040,HIT:520}[t];this.bubble.style.animationDuration=r+"ms",this.bubble.style.backgroundImage=s==="ink"?z5(t):V5(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.shownAt=i,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},r),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(t=0){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,delete this.bubble.dataset.effect,delete this.bubble.dataset.load,delete this.bubble.dataset.lettering,this.shownAt=-1/0,this.lastSignal="",this.lastHits=t,this.nextSide="left"}}const V=n=>document.querySelector(n),Gs=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n+"</svg>",Y5=Gs('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),Z5=Gs('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),Wu=Gs('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),tl=n=>Gs('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(n?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),j5=Gs('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),Q5='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',$u=Gs('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),Yd=Array.from({length:54},(n,t)=>"<i"+(t*9e3/54>=op?' class="red"':"")+"></i>").join(""),K5=Array.from({length:10},(n,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function J5(){V("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${Y5}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${Z5}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="dCam" aria-label="運転席に切り替え">${Gs('<path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4.15"/>')}</button>
      <button class="icon" id="sound" aria-label="音の切り替え">${tl(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${Wu}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${j5}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${Q5}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${kh.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${Yd}</div><div id="fill" class="segments">${Yd}</div><div id="point" style="left:${kh/90}%"></div></div>
          <div class="numbers">${K5}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const us=n=>n.toFixed(3),Zd=new Intl.NumberFormat("en-US"),Je=(n,t)=>{n.textContent!==t&&(n.textContent=t)};class tb{constructor(){P(this,"time",V("#time"));P(this,"speed",V("#speed b"));P(this,"gear",V("#gear b"));P(this,"rpm",V("#rpm"));P(this,"fill",V("#fill"));P(this,"signal",V("#signal"));P(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));P(this,"status",V("#status"));P(this,"rush",new Hu(V("#rush")));P(this,"bubbles",new Vu(V("#hud"),"drag",()=>K.lettering));P(this,"feedback",V("#feedback"));P(this,"shift",V("#left"));P(this,"gas",V("#gas"));P(this,"hud",V("#hud"));P(this,"msg",V("#message"));P(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));P(this,"until",0);P(this,"stage","");P(this,"phase","");P(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",Je(V("#pb b"),e?us(e):"--.---"),this.hud.dataset.mode=t;const i=t!=="beginner";Je(V("#leftWord"),i?"CLUTCH":"SHIFT UP"),V("#leftCaption").innerHTML=i?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",i?"クラッチと上下スワイプ変速":"シフトアップ"),V("#settings").innerHTML=Wu,V("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Je(this.feedback,t),this.feedback.className=e?"positive":"negative";for(const i of this.feedback.getAnimations())i.currentTime=0;this.until=performance.now()+740}update(t,e){const i=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(Je(this.time,us(s)),Je(this.speed,String(Math.round((t.result?.trapSpeed??i.speed)*3.6))),Je(V("#gear em"),"全"+i.spec.gears.length+"速"),Je(this.gear,i.shifting>0?"–":String(i.gear)),Je(this.rpm,Zd.format(Math.round(i.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-i.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:u,value:p},b)=>{const g=Math.min(400,b===0?i.distance:t.rival.distance);Je(p,Math.floor(g)+" m"),u.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,V("#hud").classList.toggle("racing",t.phase==="racing"),V("#cars").hidden=t.phase!=="staged",V("#modes").hidden=t.phase!=="staged";const u=$n();Je(V("#story"),ee?"本番へ戻る ›":Yt?(u?"第"+(K.chapter+1)+"章 "+(Ns()?u.title:"車を選ぶ"):"全章クリア")+"　¥"+K.cash.toLocaleString()+" ›":"ストーリーへ ›"),Je(V("#conditions"),Se.venues[t.conditions.venue].name+"  /  "+Se.weather[t.conditions.weather].name+" ›"),Je(V("#mountain"),Yt?"峠編 ›":"峠・周回 ›"),V("#hud").classList.toggle("practice",!Yt),V("#hud").classList.toggle("testing",ee),V("#mountain").hidden=ee,Je(V("#cars b"),ee?"再調整":"車種選択"),V("#cars").setAttribute("aria-label",ee?"試走を終えて再調整":"車種選択"),Je(V(".rival b"),u?.driver??"RIVAL"),Je(V("#cars span"),i.spec.name),V("#point").style.left=i.spec.optimalRpm/90+"%",Je(V("#shiftPoint b"),Zd.format(i.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((p,b)=>p.classList.toggle("red",b*1e3>=i.spec.redline)),document.querySelectorAll(".segments").forEach(p=>Array.from(p.children).forEach((b,g)=>b.classList.toggle("red",g*9e3/54>=i.spec.redline))),t.phase==="countdown"&&(V("#settings").innerHTML=$u,V("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",l=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=a?"green":o?"count":"",this.lights.forEach((u,p)=>u.className=a||o&&p<4+Math.floor(t.time)?"on":""),Je(this.status,l));const c=a&&i.gear<i.spec.gears.length&&i.rpm>i.spec.optimalRpm-470&&!i.shifting&&!i.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",i.rpm>=i.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||i.shifting>0),t.mode!=="beginner"?(Je(V("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Je(V("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Je(V("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":i.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&i.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":a&&i.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&i.speed<1?"アクセルを長押し":"";Je(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",this.rush.draw(i.speed,0,i.slip)}}const gr=(n,t=1)=>Math.min(t,Math.max(-t,n)),fr=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Xu=(n,t)=>gr(n-t*.52,.49);class qu{constructor(){P(this,"time",0);P(this,"previousShift",!1);P(this,"reachTime",1);P(this,"lastPreview",!1);P(this,"moving",!1);P(this,"finishTime",0);P(this,"wheel",0);P(this,"torsoRoll",0);P(this,"torsoPitch",0);P(this,"gaze",0);P(this,"nod",0);P(this,"tilt",0);P(this,"lift",0);P(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const i=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=i;const s=this.time,r=!this.moving&&!e.reduced,a=r?Math.sin(2.18*s):0,o=s%8.6,l=(M,R)=>Math.exp(-(((o-M)/R)**2)),c=r?.47*l(1.72,.52)-.34*l(5.72,.6):0,h=e.preview&&r?-.64*l(3.35,.47)+.49*l(4.3,.44):0,d=gr(e.lateral/9.81),u=gr(e.accel/9.81),p=this.moving?Math.max(gr(e.brake),-u):0;this.finishTime=e.won?this.finishTime+i:0;const b=this.finishTime,g=!e.reduced&&b>0&&b<.7?Math.sin(Math.PI*b/.7)**2:0,m=e.hit&&!e.reduced?1:0,f=e.shifting&&this.moving;f&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=f,this.reachTime+=i;const y=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=y*y;const _=Xu(e.steering,e.drift);this.wheel=fr(this.wheel,h-gr(_*10.6,1.08),24,i),this.torsoRoll=fr(this.torsoRoll,.102*d-.045*this.reach,8,i),this.torsoPitch=fr(this.torsoPitch,.065*Math.max(0,u)-.125*p-.053*this.reach+.009*a-.08*m,9,i),this.lift=.004*a,this.gaze=fr(this.gaze,c+h*.23-gr(e.steering*1.4+d*.245-e.drift*.93,.55),10,i),this.nod=fr(this.nod,.069*u-.095*p-(f?.1:0)-.08*this.reach+.017*a-.175*g-.128*m,14,i),this.tilt=fr(this.tilt,-.162*d+c*.12+.042*e.drift,11,i)}}const uh={kagero:{kind:"notch",scale:[.918,1,1.047],cabin:[-.464,.59,1.449,1.339],rims:[6,8752021,.213],aero:"blade",lights:"round",panel:[.315,.218]},hakurei:{kind:"notch",scale:[.903,1,1.04],cabin:[-.376,.483,1.52,1.307],rims:[5,7698305,.197],aero:"blade",lights:"round",panel:[.39,.207]},raijin:{kind:"fastback",scale:[.94,1,1.027],cabin:[-.336,.442,1.659,1.276],rims:[5,12435656,.208],aero:"race",lights:"oval",panel:[.284,.17]},homura:{kind:"fastback",scale:[.914,.99,.993],cabin:[-.271,.391,1.691,1.223],rims:[-5,11909565,.203],aero:"blade",lights:"arc",panel:[.38,.208]},wakaba:{kind:"hatch",scale:[.86,.985,.954],cabin:[-.57,1.19,1.82,1.39],rims:[7,15592940,.184],aero:"roof",lights:"tower",panel:[.655,.34]},shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.53,.72,1.34,1.354],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},Oo=n=>n.year<1935||uh[n.id]?.kind==="open";function eb(n,t){const e=(i,s,r,a,o,l,c,h)=>({origin:new H(i,s,r),column:new H(a-i,o-s,l-r),radius:c,rake:h});if(n.year<1935){const i=n.id==="t35"?.151:.264;return e(i,1.066,.615,i,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):n.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):n.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function nb(n,t){const e=new Ae;Ot(e,new di(1,28,18),new sa({color:16252159})).scale.set(.133,.149,.155);const s=(r,a,o,l,c=Math.PI)=>{ct(e,l,36,4,(h,d)=>{const u=(2*h-1)*c,p=r+a*d;return[(.134+o)*Math.sin(u)*Math.cos(p),(.15+o)*Math.sin(p),-(.156+o)*Math.cos(u)*Math.cos(p)]})};s(-.69,.09,.001,n.trim),s(-.59,.05,.001,n.paint),s(.082,.128,.001,n.paint),s(.22,.044,.001,t);for(const[r,a,o]of[[-.23,.3,n.paint],[.105,.059,t]])ct(e,o,4,30,(l,c)=>{const h=r+a*l,d=.32+c*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,n.black,1.43),s(-.371,.596,.006,n.smoke,1.36),s(.13,.045,.008,n.metal,1.23);for(const r of[-1,1])Ot(e,new tn(.022,.022,.012,12),n.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Ot(e,new tn(.009,.009,.013,10),n.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return X(e,n.trim,0,-.082,-.127,.074,.019,.027,.007),fi(e),e.name="helmet",e}const ib=new H(0,1,0);function jd(n,t,e,i,s,r){const a=Ot(n,new Jo(.057,.146,4,12),s),o=Ot(n,new Jo(.048,.16,4,12),s);for(const g of[a,o]){const m=g.geometry.getAttribute("position"),f=new Float32Array(3*m.count),y=new he(3426402),_=new he(13031140);for(let M=0;M<m.count;M++){const R=m.getY(M);((g===a?R<-.085&&R>-.118:R>.072&&R<.103)?_:y).toArray(f,M*3)}g.geometry.setAttribute("color",new vn(f,3))}const l=new Ae;l.name=t>0?"right-glove":"left-glove",n.add(l),X(l,i,0,0,0,.081,.09,.088,.027),X(l,e.trim,t*.008,.003,.038,.052,.054,.014,.006),X(l,e.paint,t*.037,.002,0,.015,.054,.056,.006),X(l,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),fi(l);const c=new H,h=new H,d=new H,u=new H,p=new H;function b(g,m,f){p.subVectors(f,m),g.position.lerpVectors(m,f,.5),g.scale.y=(p.length()+.052)/.256,g.quaternion.setFromUnitVectors(ib,p.normalize())}return(g,m,f,y)=>{c.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const _=l.position;_.set(t*f*.977,f*.213,0).applyMatrix4(m.matrix),l.quaternion.copy(m.quaternion),t<0&&y>0&&(_.lerp(r,y),_.z+=.052*Math.sin(Math.PI*y),l.rotateX(.56*y)),d.subVectors(_,c);const M=d.length();d.normalize(),u.set(.41*t,-1,.43),u.addScaledVector(d,-d.dot(u)).normalize(),h.lerpVectors(c,_,.5).addScaledVector(u,Math.sqrt(Math.max(.001,.259**2-M**2*.25))),b(a,c,h),b(o,h,_)}}function sb(n,t,e,i){const s=new Ae,r=new Ae,a=new Ae,o=new Ae;s.name="driver",r.name="torso",o.name="steering-wheel";const{origin:l,column:c,radius:h,rake:d}=eb(e,i);s.position.copy(l),n.add(s),s.add(r,o);const u=new sa({color:15922943}),p=new sa({vertexColors:!0}),b=new sa({color:3426402}),g=new sa({color:3356489}),m=e.year<1935,f=new H(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),y=new Ae;if(s.add(y),m){X(y,b,0,-.31,.005,.319,.274,.192,.065);for(const v of[-1,1])X(y,b,v*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,X(y,b,v*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const _=m?.31:.17,M=Ot(y,new tn(.025,.031,_,12),g);M.position.copy(c),M.rotation.x=Math.PI/2+d,M.translateY(-_*.5),Ot(y,new tn(.009,.016,.21,8),t.metal,f.x,f.y-.103,f.z),Ot(y,new di(.032,10,8),g,f.x,f.y,f.z),fi(y),X(r,b,0,.131,-.014,.354,.283,.171,.064),X(r,b,0,.224,-.034,.405,.127,.162,.052),Ot(r,new tn(.077,.089,.085,14),t.black,0,.291,-.056);for(const v of[-1,1])X(r,t.paint,v*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-v*.22,X(r,u,v*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;fi(r),r.add(a),a.position.set(0,.297,-.052);const R=nb(t,u);a.add(R),R.position.set(0,.111,-.043),o.position.copy(c),Ot(o,new ki(h,.016,7,36),g),Ot(o,new tn(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const v of[0,Math.PI,-Math.PI/2])X(o,m?t.metal:b,h*.5*Math.cos(v),h*.5*Math.sin(v),0,h,.022,.017).rotation.z=v;X(o,u,0,h,0,.018,.032,.032,.005),fi(o);const T=jd(s,-1,t,u,p,f),E=jd(s,1,t,u,p,f),S=new qu;return{root:s,pose:S,update(v,x){S.step(v,x),r.position.set(0,-.245+S.lift,.04),r.rotation.set(S.torsoPitch,S.gaze*.145,S.torsoRoll,"YXZ"),a.rotation.set(S.nod,S.gaze,S.tilt,"YXZ"),o.rotation.set(d,0,S.wheel),r.updateMatrix(),o.updateMatrix(),T(r,o,h,S.reach),E(r,o,h,0)}}}const zo=-1,M0=-2,_0=-3,ni=[...Uf].sort((n,t)=>n.year-t.year).concat(Ar,Ua,nl),Bo=n=>Ar.some(t=>t.id===n.id)?zo:Ua.some(t=>t.id===n.id)?M0:nl.some(t=>t.id===n.id)?_0:Math.floor(n.year/10)*10,ur=[...new Set(ni.map(Bo))];class rb{constructor(t,e,i,s){P(this,"view");P(this,"finish");P(this,"click");P(this,"trial");P(this,"page",document.createElement("section"));P(this,"road",!1);P(this,"swap");P(this,"previewCar",ni[0]);P(this,"index",0);P(this,"confirmBuy",!1);P(this,"activeEra",0);P(this,"lastSeen",new Map);P(this,"angle",.954);P(this,"elevation",2.225);P(this,"lastY",0);P(this,"spinning",!1);P(this,"lastDraw",0);P(this,"cockpit",!1);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"pointer",-1);P(this,"last",0);P(this,"dirty",!0);P(this,"canvas");P(this,"opened",!1);this.view=t,this.finish=e,this.click=i,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div><dialog id="photoCredits" aria-labelledby="creditsTitle"></dialog>`,V("#game").append(this.page);const r=V("#photoCredits");V("#details").onclick=a=>{a.target instanceof Element&&a.target.closest("#photoInfo")&&D5(r,this.previewCar.id)},V("#exitCars").onclick=()=>this.close(!1),V("#chooseCar").onclick=()=>this.close(!0),V("#tryCar").onclick=()=>{!Yt||!$i(ni[this.index].id)||(this.close(!0),this.trial())},V("#turnL").onclick=()=>this.rotate(-Math.PI/4),V("#turnR").onclick=()=>this.rotate(Math.PI/4),V("#autoSpin").onclick=()=>this.spin(!this.spinning),V("#resetView").onclick=()=>this.resetView(),V("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),V("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},V("#turn").querySelectorAll("[data-angle]").forEach(a=>a.onclick=()=>{this.resetView(),this.angle=Number(a.dataset.angle)*Math.PI/180});for(const a of ur){const o=document.createElement("button");o.textContent=a===zo?"SHOW":a===M0?"CLASSIC":a===_0?"FUTURE":a+"s",o.setAttribute("aria-label",a===zo?"モーターショーのコンセプトカー":a===M0?"クラシックカー":a===_0?"未来のGTコンセプト":a+"年代"),o.onclick=()=>{this.showEra(a),o.blur()},V("#eras").append(o)}this.canvas=V("#spinZone"),this.canvas.onpointerdown=a=>{this.pointer===-1&&(this.spin(!1),this.lastY=a.clientY,this.pointer=a.pointerId,this.last=a.clientX,this.canvas.setPointerCapture(a.pointerId))},this.canvas.onpointermove=a=>{a.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(a.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=a.clientY,this.rotate((a.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=a.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",a=>{if(this.opened){if(r.open){a.stopImmediatePropagation();return}if(["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(a.code)){if(a.stopImmediatePropagation(),a.preventDefault(),a.repeat)return;if(a.code==="KeyQ"&&this.rotate(-Math.PI/4),a.code==="KeyE"&&this.rotate(Math.PI/4),a.code==="KeyT"&&this.spin(!this.spinning),a.code==="Home"&&this.resetView(),a.code==="Escape"&&this.close(!1),(a.code==="Enter"||a.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),a.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),a.code==="ArrowUp"||a.code==="ArrowDown"){const o=ur.indexOf(this.activeEra)+(a.code==="ArrowDown"?1:-1);this.showEra(ur[(o+ur.length)%ur.length])}(a.code==="ArrowLeft"||a.code==="ArrowRight")&&this.set((this.index+ni.length+(a.code==="ArrowLeft"?-1:1))%ni.length)}}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),V("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=V("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),V("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,i=!1,s){if(this.swap=s,this.road=i,this.opened=!0,this.page.hidden=!1,V("#hud").hidden=!0,V("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",Yt),e)return this.set(Math.max(0,ni.findIndex(r=>r.id===e)));if(t)return this.showEra(zo);this.set(Math.max(0,ni.findIndex(r=>K.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??ni.findIndex(e=>Bo(e)===t))}tabs(t){this.activeEra=t,Array.from(V("#eras").children).forEach((i,s)=>i.setAttribute("aria-pressed",String(t===ur[s])));const e=V("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),ni.forEach((i,s)=>{if(Bo(i)!==t)return;const r=document.createElement("button");r.dataset.id=i.id,Yt&&r.classList.toggle("eligible",!this.road&&Ns(i.id)),r.style.setProperty("--body-color",i.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(i.id)}"><div><small>${Yt?$i(i.id)?"所有済み":"¥"+ds(i.id).toLocaleString():i.year+" / "+i.drive}</small><strong>${i.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=ni[t],i=yi(Wo(e.id),e),s=ol(e.id);this.cockpit&&!Oo(i)&&this.resetView(),V("#seatView").hidden=!Oo(i),this.previewCar=i;const r=Bo(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),V("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+ni.length;const a=ds(e.id),o=V("#chooseCar"),l=$i(e.id);V("#tryCar").hidden=!Yt||!l,o.disabled=!l&&K.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-K.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),Yt?(V("#carCount").textContent="¥"+K.cash.toLocaleString(),V("#garage header span").textContent="所有 "+K.collection.length+" 台"):V("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(V("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),V("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${Va[e.id]?'<button id="photoInfo" aria-haspopup="dialog">実写素材 ⓘ</button>':r<0?"<small>ゲーム仕様</small>":""}${Wo(e.id).tireWidth!=="stock"?"<small>幅 "+i.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${Yt&&!this.road&&$n()?"<em>"+(Ns(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+($i(e.id)?"所有済み":"¥"+ds(e.id).toLocaleString())+"<br>"+$n().goal:e.note}</p>
      <dl>${[["駆動 / 変速",i.drive,"純正"+e.gears.length+"速 / 装着"+i.gears.length+"速"],["排気量",i.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(i.hp),"HP"],["最大トルク",Ff(i),"Nm"],["車両重量",i.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",il(i).toFixed(2),"kg/HP"],["シフト目安",i.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?us(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,i=Oo(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!i||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=ni[this.index];if(t&&!$i(e.id)){if(K.cash<ds(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,V("#chooseCar").textContent="¥"+ds(e.id).toLocaleString()+" で購入を確定";return}if(!fp(e.id))return}else t&&!this.swap&&G0(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,V("#hud").hidden=!1,V("#shade").hidden=!1;const i=this.swap;this.swap=void 0,i?i.finish(t?e.id:void 0):this.finish()}}const ab="./previews/shiden.webp",ob="./previews/fuji.webp",lb="./previews/kiri.webp",cb="./previews/nagi.webp",hb="./previews/anzu.webp",db="./previews/yoimi.webp",fb="./previews/hakurei.webp",ub="./previews/kagero.webp",pb="./previews/homura.webp",mb="./previews/wakaba.webp",gb="./previews/ibuki.webp",vb="./previews/akari.webp",bb="./previews/seto.webp",xb="./previews/enrai.webp",Mb="./previews/momo.webp",_b="./previews/reika.webp",yb="./previews/sora.webp",wb="./previews/hayate.webp",Sb="./previews/tsuki.webp",Tb="./previews/guren.webp",Eb="./previews/aerolithe.webp",Rb="./previews/firebird.webp",Ab="./previews/marzal.webp",Cb="./previews/rx500.webp",Lb="./previews/hpx.webp",Pb="./previews/blitzen.webp",Ib="./previews/s76.webp",kb="./previews/t35.webp",Db="./previews/ssk.webp",Ub="./previews/blower.webp",Nb="./previews/lumen.webp",Fb="./previews/altair.webp",Ob="./previews/astra.webp",zb="./previews/halo.webp",Bb="./previews/zenith.webp",Yu={shiden:ab,fuji:ob,kiri:lb,nagi:cb,anzu:hb,yoimi:db,hakurei:fb,kagero:ub,homura:pb,wakaba:mb,ibuki:gb,akari:vb,seto:bb,enrai:xb,momo:Mb,reika:_b,sora:yb,hayate:wb,tsuki:Sb,guren:Tb,aerolithe:Eb,firebird:Rb,marzal:Ab,rx500:Cb,hpx:Lb,blitzen:Pb,s76:Ib,t35:kb,ssk:Db,blower:Ub,lumen:Nb,altair:Fb,astra:Ob,halo:zb,zenith:Bb};class Gb{constructor(t,e,i,s){P(this,"host");P(this,"drive");P(this,"back");P(this,"swap");P(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=i,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){al(!1);const i=B0();this.setVisible(!0);const s=i.map((r,a)=>{const o=Un(r),l=yi(Wo(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===K.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${o.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${Yu[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${il(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${Yi.length}台から入れ替え可能</span><span>セーブ 0${an}　/　練習用</span></footer>
      </div>`,V("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{G0(i[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,i[a],()=>this.open(t,a))}),this.choices[e??i.indexOf(K.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const Hb='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',Vb='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',Wb='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',cc=n=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+n+"</svg>",$b=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span><button id="comicLibrary" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q7 1 1 3v14q6-2 11 1 5-3 11-1V3q-6-2-11 2v13"/></svg>漫画を読む</button></div>
    <button class="episode" id="storyDrag">${cc(Hb)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${cc(Vb)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${cc(Wb)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class Xb{constructor(t,e){P(this,"page",document.createElement("section"));P(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=$b,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new Gb(this.page,t,()=>this.open(),(i,s,r)=>{e(i,s,()=>{this.open(),r()})}),V("#comicLibrary").onclick=_p,V("#storyDrag").onclick=()=>t("drag"),V("#storyRoad").onclick=()=>t("road"),V("#storyRally").onclick=()=>t("rally"),V("#practiceRally").onclick=()=>this.picker.open("practiceRally"),V("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),V("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),V("#slotList").onclick=i=>{const s=i.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",i=>{if(!(!this.active||i.ctrlKey||i.metaKey||i.altKey)&&(i.stopImmediatePropagation(),!i.repeat)){if(this.picker.active)return this.picker.key(i);["Digit1","Digit2","Digit3"].includes(i.code)&&this.select(Number(i.code.slice(-1))),(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),this.select(1+(an-1+(i.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){dp(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=Bh(an),e=(i,s)=>i>=s.length?"全章クリア　/　クリア後の世界":(i?"続きから　":"")+"第"+(i+1)+"章　"+s[i].title;V("#dragHeadline").textContent=e(t.chapter,Se.stages),V("#rallyHeadline").textContent=e(O0(),k0),V("#roadHeadline").textContent=e(t.roadChapter,D0),V("#slotList").innerHTML=[1,2,3].map(i=>{const s=Bh(i),r=Un(s.car);return`<button data-slot="${i}" aria-pressed="${i===an}"><strong>0${i}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),V("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,V("#game").hidden=!1}}const qb="Feature",Yb={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},Zb={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},Zu={type:qb,properties:Yb,geometry:Zb},Wn=2240,hc=Math.PI*2,Qd=63710088e-1*Math.PI/180,Kd=Zu.geometry.coordinates;function jb(n,t){return Math.hypot(t.x-n.x,t.z-n.z)}function Jd(n){const t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+jb(n[e-1],n[e]));return t}function tf(n,t,e){let i=0,s=t.length-1;for(;s-i>1;){const l=i+s>>1;t[l]<=e?i=l:s=l}const r=n[i],a=n[s],o=(e-t[i])/(t[s]-t[i]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function Qb(){const[n,t]=Kd[0],e=Qd*Math.cos(t*Math.PI/180),i=Kd.map(([S,v])=>({x:(S-n)*e,z:(t-v)*Qd})),s=Jd(i),r=s.at(-1);let a=0,o=0;for(let S=1;S<i.length;S++){const v=s[S]-s[S-1];v>o&&(o=v,a=(s[S]+s[S-1])/2)}const l=Array.from({length:Wn},(S,v)=>tf(i,s,(a+v*r/Wn)%r)),c=24,h=Array.from({length:c*2+1},(S,v)=>Math.exp(-.5*((v-c)/8)**2)),d=h.reduce((S,v)=>S+v,0),u=l.map((S,v)=>{let x=0,w=0;for(let C=0;C<h.length;C++){const A=l[(v+C-c+Wn)%Wn];x+=A.x*h[C],w+=A.z*h[C]}return{x:x/d,z:w/d}});u.push(u[0]);const p=Jd(u),b=p.at(-1),g=Wn/b,m=Array.from({length:Wn},(S,v)=>tf(u,p,v/g)),f=m.map((S,v)=>{const x=m[(v+Wn-1)%Wn],w=m[(v+1)%Wn];return Math.atan2(w.x-x.x,x.z-w.z)}),y=f[0],_=f.map((S,v)=>{if(v===0)return 0;const x=S-f[v-1];return Math.atan2(Math.sin(x),Math.cos(x))});for(let S=1;S<_.length;S++)_[S]+=_[S-1];const M=m[0],R=Math.cos(y),T=Math.sin(y),E=m.map(({x:S,z:v},x)=>{const w=x===0?_[Wn-1]-hc:_[x-1],C=x===Wn-1?hc:_[x+1],A=g*(S-M.x),L=g*(v-M.z);return{x:A*R+L*T,z:-A*T+L*R,y:0,heading:_[x],grade:0,k:(C-w)/2}});return E.push({...E[0],heading:hc}),E}const ph=Qb();function Kb(){const n=[];let t=0,e=0,i=0;for(let s=0;s<=Wn;s++){const r=ph[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-i>12||a&&!o)&&(i-t>=8&&Math.abs(e)>=.0022&&n.push({start:t,end:i+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),i=s)}return n}const Jb=Kb(),ju=1800,ef=5.6,jr=4.8,tx=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],ua=tx.map(([n,t,e])=>({start:n,end:n+t,k:e*Math.PI/180/(t-19)}));function nf(n){for(const{start:t,end:e,k:i}of ua){if(n<=t||n>=e)continue;const s=Math.min(1,Math.min(n-t,e-n)/19);return i*s**2*(3-2*s)}return 0}function sf(n){return .005+.023*Math.sin(n/80)+.014*Math.sin(n/39)+.01*Math.cos(n/21)}function ex(){const n=[];let t=0,e=0,i=0,s=0;for(let r=0;r<=ju;r++){n.push({x:t,y:e,z:i,heading:s,k:nf(r),grade:sf(r)});const a=sf(r+.5),o=1/Math.hypot(1,a),l=nf(r+.5)*o;t+=o*Math.sin(s+l/2),e+=o*a,i-=o*Math.cos(s+l/2),s+=l}return n}const nx=ex(),Qi=1500,mh=1200,ix=3.9,xn=(n,t,e)=>Math.min(e,Math.max(t,n)),sx=n=>n*n*(3-2*n),rx=3,rf=48,dc=8.5,af=.0015,of=.25,Qu=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],lf=[[104,126,100],[268,82,-44],[396,164,124]],Ku=[...lf,...lf.map(([n,t,e])=>[n+mh/2,t,e])];function cf(n,t=!1){for(const[e,i,s]of t?Ku:Qu){const r=Math.min(n-e,e+i-n);if(r<=0)continue;const a=Math.min(23,t?Math.round(i*.2):i*.2);return s*Math.PI/180/(i-a)*sx(Math.min(r/a,1))}return 0}function hf(n){return .071+.024*Math.sin(n/121)+.016*Math.cos(n/52)+.007*Math.sin(n/26)}function Ju(n=!1){const t=[];let e=0,i=0,s=0,r=0;for(let a=0;a<=(n?mh:Qi);a++){const o=cf(a,n),l=n?0:hf(a);t.push({x:e,y:i,z:s,k:o,grade:l,heading:r});const c=n?0:hf(a+.5),h=1/Math.hypot(1,c),d=cf(a+.5,n)*h;e+=h*Math.sin(r+d/2),i+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const gh=Ju();function vh(n){const t=Math.floor(n/100)*100;return t>=100&&t<1400?Math.sign(gh[t+48].k):0}const ax=Ju(!0);function Wa(n){return n==="east"?ph:n==="bay"?ax:n==="rally"?nx:gh}const ox=gh[Qi].y;function Ze(n,t){const e=Wa(t),i=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(n/i):0,o=s?n-a*i:i-n,l=xn(Math.floor(o),0,i-1),c=o-l,h=e[l],d=e[l+1],u=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+a*Math.PI*2,grade:u*(h.grade+(d.grade-h.grade)*c),k:u*(h.k+(d.k-h.k)*c)}}function lx(n,t=0){const{chassis:e,mass:i}=n,s=sl(n),r=i*e.yawRadius**2,a=xn(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=n.grip*Cr(n,Rr[t])*e.cornerGrip*(1265/i)**.275*Rr[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*l,braking:Math.min(9.81*o,e.brakeForce/i)}}class cx{constructor(t,e,i=0,s=!0){P(this,"spec");P(this,"direction");P(this,"weather");P(this,"assisted");P(this,"pace");P(this,"loop");P(this,"lapLength");P(this,"length");P(this,"car");P(this,"setup");P(this,"phase","ready");P(this,"time",0);P(this,"progress",0);P(this,"offset",0);P(this,"headingError",0);P(this,"yaw",0);P(this,"lateral",0);P(this,"wheelAngle",0);P(this,"steering",0);P(this,"contact",0);P(this,"hits",0);P(this,"peakG",0);P(this,"vmax",0);P(this,"slide",0);P(this,"gas",0);P(this,"brake",0);P(this,"driftAngle",0);P(this,"drifting",!1);P(this,"driftPoints",0);P(this,"driftBonus",0);P(this,"line");P(this,"lock",0);P(this,"climbThrottle",1);P(this,"impacted",!1);P(this,"driftCornerMetres",0);P(this,"driftCorner",-1);P(this,"pullTime",0);P(this,"driftReady",!1);P(this,"counterTime",0);P(this,"scoring",!1);P(this,"eastSpeedPlan");P(this,"events",[]);P(this,"splits",[]);P(this,"turns");this.spec=t,this.direction=e,this.weather=i,this.assisted=s;const r=Rr[i],a=e==="rally"?.91:1;this.car=new Ac(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=lx(t,i),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?Wn:e==="bay"?mh:e==="rally"?ju:Qi,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?Jb:e==="rally"?ua:(e==="bay"?Ku:Qu).map(([c,h])=>{const d=e==="down"?Qi-c-h:c;return{start:d,end:d+h,k:Ze(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Rr[i].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),i=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs(ph[a%this.lapLength].k);r=Math.min(r+2*s,i/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?Qi-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return Ze(this.progress,this.direction)}get total(){return this.time+this.hits*rx-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=dc||this.driftCornerMetres>=rf&&ua[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=of?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>af?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const i=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*i),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,i,s,r,a){const o=Math.sign(i),l=xn(this.steering*2.2,-1,1),c=s&&e>6&&Math.abs(l)>.22,h=e>dc&&Math.abs(i)>af&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&l*o>.22:(!h||this.driftAngle*o<.09)&&(this.driftReady=!1),s||!this.driftReady||r*o>.1?this.counterTime=0:this.steering*o<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,u=c?l*(.31+a*.12):d?o*(.19+this.gas*.075):0,p=c?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(u-this.driftAngle)*(1-Math.exp(-t*p)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const i=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=xn(e.brake,0,1),this.gas=xn(e.gas,0,1)*(1-this.brake),this.steering+=(xn(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=i.speed,o=this.phase==="running",l=this.direction==="rally",c=l&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&i.speed<11;this.climbThrottle=d?xn(this.climbThrottle+(.15-i.slip)*t*2.8,.16,1):1;const u=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),p=this.assisted&&Math.abs(r.k)>.001?u:1,b=c?.17:0;if(i.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*p,b),lateral:this.lateral}),!o)return;if(l&&Math.abs(this.offset)>jr){const z=xn((Math.abs(this.offset)-jr)/(ef-jr),0,1);i.speed*=Math.exp(-t*(.24+.66*z))}const g=(a+i.speed)*.5,m=this.setup,f=this.spec.chassis.wheelbase,y=m.grip/Math.hypot(1,r.grade),_=sl(this.spec),M=l&&this.updateDrift(t,g,r.k,c,e.steer,_.rearTorque),R=xn((i.accel+9.81*r.grade)/y,-1,1),T=R**2*(R<0?.9:.93-.39*_.rearTorque),E=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),S=y*Math.sqrt(Math.max(.085,1-T))*(1-i.slip*.21)*(E&&M?1.1:1),v=Ze(this.progress+Math.min(12,g*.24),this.direction),x=Math.min(.42,1.48*f*y/Math.max(145,g**2));let w=Math.tan(x*this.steering+this.driftAngle*.36)/f;if(this.assisted){const z=v.k/(1-v.k*this.offset),W=Math.max(5.6,g*.58),at=Math.abs(e.steer)<.055?0:xn(e.steer,-1,1),ht=this.line??this.offset,mt=l&&(c||this.drifting),At=Math.min(g*.32,4.5)*at*t*(mt?.16:1),q=l?jr+.25:3.05;this.line=xn(ht+At,-q,q);const B=(this.line-ht)/Math.max(.001,t*g),J=2.08*(this.line-this.offset)/W**2+(1.33*B-2.28*this.headingError)/W;w=z+J}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(w+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=xn(Math.atan(f*w),-.49,.49);const C=g*Math.tan(this.wheelAngle)/f,A=S/Math.max(g,.7),L=m.response*(1+g/99)*(1+Math.max(0,R)*(.24-.2*_.rearTorque));this.yaw+=(xn(C,-A,A)-this.yaw)*(1-Math.exp(-t/L)),this.yaw=xn(this.yaw,-A,A),this.lateral=g*this.yaw,this.slide=xn(Math.max((Math.abs(C)-A)*g/y,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,i.speed);const I=g*Math.cos(this.headingError)/(1-r.k*this.offset),D=I/Math.hypot(1,r.grade);this.headingError=xn(this.headingError+(this.yaw-r.k*D)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const N=l?ef:ix;if(Math.abs(this.offset)>N){const z=Math.sign(this.offset);this.impacted||(i.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),i.speed*=Math.exp(-1.15*t),this.offset=z*N,this.headingError=-z*.082,this.yaw=r.k*i.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<N-.46&&(this.impacted=!1);if(this.scoring=!1,l&&E&&M&&!c&&this.gas>of&&g>dc&&this.contact===0&&Math.abs(this.offset)<jr-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const z=ua.findIndex(({start:ht,end:mt})=>this.progress>=ht&&this.progress<mt);this.driftCorner!==z&&(this.driftCorner=z,this.driftCornerMetres=0);const W=Math.min(I*t,rf-this.driftCornerMetres);this.scoring=W>0;const at=xn((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=W,this.driftPoints+=W*(2+5*at),this.driftBonus+=W*(.007+.014*at)}this.progress+=I*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(I,.001),this.progress=this.length,this.phase="finished");const U=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=U&&this.splits.push(this.time-(this.progress-U)/Math.max(I,.001))}}class hx{constructor(t){P(this,"cars",Array.from({length:5},(t,e)=>({start:11+e*5.4,lane:e%2===0?-1:1,distance:0,offset:0,braking:!1,speed:0})));P(this,"clock");P(this,"velocity");P(this,"end");P(this,"place",6);if(!t.loop)throw Error("A pace field needs a circuit");const e=this.end=t.length,i=this.clock=new Float64Array(e+1),s=this.velocity=new Float32Array(e+1),r=t.setup.grip,a=Math.max(1.75,Math.min(.68*r,.69*t.setup.braking)),o=t.spec.hp*745.7/t.spec.mass;for(let l=e;l>0;l--){const c=Math.sqrt(.78*r/Math.max(.001,Math.abs(Ze(l,t.direction).k)));s[l]=Math.min(58,c,l===e?58:Math.sqrt(s[l+1]**2+2*a))}for(let l=1;l<=e;l++){const c=s[l-1],h=Math.max(.15,Math.min(.56*r,.74*o/Math.max(13,c))-33e-5*c**2-.14);s[l]=Math.min(s[l],Math.sqrt(c**2+2*h)),i[l]=i[l-1]+2/(c+s[l])}this.update(t)}update(t){const e=Math.max(0,t.time),i=this.velocity,s=this.clock;this.place=1;for(let r=0;r<this.cars.length;r++){const a=this.cars[r],o=e*(.946+r*.017);let l=0,c=this.end;for(;c-l>1;){const u=c+l>>>1;s[u]<=o?l=u:c=u}const h=l+Math.min(1,(o-s[l])/(s[c]-s[l]));a.distance=h+a.start,a.speed=i[l],a.braking=i[c]<i[l]-.035;const d=Ze(a.distance+5,t.direction).k;a.offset=a.lane*(1.69+.28*Math.sin(a.distance*.033+r))+Math.tanh(56*d)*1.07,a.distance>t.progress&&this.place++}}}const Qr=n=>{const t=Math.round(Math.max(0,n)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},aa=n=>[Math.round((n.x*.7-n.z*.714)*.1),Math.round((n.z*.7+n.x*.714)*.1)],fc={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function dx(n){const e=Wa(n).filter((a,o)=>o%5===0).map(aa),i=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...i)-6,Math.min(...s)-6,Math.max(...i)-Math.min(...i)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><polyline id="nextBend" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.6"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const t1={sweep:"M3 30V26Q3 14 16 8L13 2H30L24 19L20 14Q10 18 10 26V30Z",turn:"M2 30V19C2 12 7 8 14 8H19V1L31 11L19 22V15H14Q9 15 9 20V30Z",hairpin:"M1 31V13a13 13 0 0 1 26 0v4h5l-8.5 12L15 17H20V13a6 6 0 0 0-12 0V31Z"},fx=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small><small id="pOdometer"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pCam"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4.15"/></svg></button><button id="pLight"></button><button id="pSound"></button><button id="pPause" aria-label="一時停止">${$u}</button><button id="pLeave">タイトル</button></div>
  </header>
  <div id="pLine"><i></i></div>
  <div id="pStart">
    <button id="pChapter" hidden></button><div class="p-course"><button id="pHill">峠</button><button id="pBay">湾岸</button><button id="pEast">鈴鹿東</button><button id="pRally">ラリー</button></div><div class="p-config">
      <button id="pDirection"></button>
      <button id="pPace" hidden></button>
      <button id="pWeather"></button>
      <button id="pAssist"></button>
    </div>
    <div class="p-name"><small id="pMode"></small><button id="pCars" aria-label="車種選択"></button><button id="pTune">チューニング ›</button><div id="pStats"></div><div id="pBest"></div></div>
    <div id="pIntro"><button id="pGo">スタート　<span>▶</span></button><div id="pHelp"></div></div>
  </div>
  <div id="pLive" hidden>
    <div id="pPlace" hidden></div>
    <div id="pDrift" hidden><label>DRIFT</label><b></b><em></em><i></i></div>
    <div id="pNavi"><b aria-hidden="true"><svg viewBox="0 0 32 32"><path fill="currentColor" d="${t1.turn}"/></svg></b><span></span><strong></strong><small>km/h</small></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class ux{constructor(t,e,i){P(this,"view");P(this,"audio");P(this,"actions");P(this,"active",!1);P(this,"paused",!1);P(this,"page",document.createElement("section"));P(this,"run");P(this,"direction","up");P(this,"weather",0);P(this,"assist",!0);P(this,"withPace",!0);P(this,"budget",0);P(this,"acc",0);P(this,"keys",new Set);P(this,"touches",new Map);P(this,"padState",0);P(this,"padPresent",!1);P(this,"stageIndex",-1);P(this,"rallyBook",!1);P(this,"mappedBend");P(this,"best",0);P(this,"rush");P(this,"bubbles");P(this,"dots");this.view=t,this.audio=e,this.actions=i,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=fx,V("#game").append(this.page),this.rush=new Hu(V("#pLive")),this.bubbles=new Vu(V("#pLive"),"road",()=>K.lettering),V("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(Zu));const s=(a,o)=>{V("#p"+a).onclick=()=>{this.audio.unlock(),o()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),i.cars()});for(const[a,o]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(a,()=>{this.direction=o,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Cam",()=>this.cycleView()),s("Pace",()=>{!this.run.loop||this.stage||this.run.phase!=="ready"||(this.withPace=!this.withPace,this.reset())}),s("Light",()=>{this.run.loop||this.run.phase!=="ready"||(K.night=!K.night,ln(),this.lightLabel(),this.budget=1)}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>ee?this.official():this.brief()),s("Home",()=>this.exit()),s("Read",()=>$o(this.rallyBook?"rally":"road",!0)),s("Continue",()=>{V("#pBrief").hidden=!0});for(const a of["Exit","Leave"])s(a,()=>ee?this.official():this.exit());for(const a of["Gas","Brake","Left","Right","Hand"]){const o=V("#p"+a);o.onpointerdown=l=>{l.button!==0||this.paused||(l.preventDefault(),o.setPointerCapture(l.pointerId),this.touches.set(l.pointerId,a),a==="Gas"&&this.start())},o.onpointermove=l=>{if(!this.touches.has(l.pointerId))return;const c=o.parentElement.getBoundingClientRect(),h=(l.clientX-c.left)/c.width;if(a==="Hand")return;if(a==="Gas"&&this.direction==="rally"&&l.clientY<c.top+c.height*.09){this.touches.set(l.pointerId,"Slide");return}const d=a==="Left"||a==="Right";this.touches.set(l.pointerId,d?h<.45?"Left":h>.55?"Right":"":h<.46?"Brake":"Gas")},o.onpointercancel=o.onpointerup=o.onlostpointercapture=l=>{this.touches.delete(l.pointerId)}}const r=()=>this.page.classList.remove("keyboard");this.page.addEventListener("pointermove",r),this.page.addEventListener("pointerdown",r),window.addEventListener("keydown",a=>{if(!this.active||this.page.hidden||a.ctrlKey||a.metaKey||a.altKey)return;a.stopImmediatePropagation();const o=a.code;if(!V("#pBrief").hidden){if(o==="Tab"){a.preventDefault();const l=["#pHome","#pRead","#pContinue"],c=l.findIndex(h=>V(h)===a.target);V(l[(c+(a.shiftKey?2:1))%3]).focus({preventScroll:!0})}o==="Escape"&&this.exit(),o==="Enter"&&!(a.target instanceof HTMLButtonElement)&&(a.preventDefault(),V("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyF","KeyH","KeyV","KeyR","Enter"].includes(o)&&!(o==="Enter"&&a.target instanceof HTMLButtonElement&&this.page.contains(a.target))&&(a.preventDefault(),!a.repeat)){if(o==="KeyV"||o==="KeyF")return this.cycleView();if(o==="KeyH"){!this.paused&&this.run.phase!=="finished"&&K.roadView==="cockpit"&&this.toggleDisplay();return}if(o==="KeyR")return this.retry();if(o==="KeyM")return this.sound();if(o==="KeyP"||o==="Escape")return this.paused?this.resume():this.run.phase==="ready"?ee?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){o==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(o),this.touches.size||this.page.classList.add("keyboard"),["Space","KeyW","ArrowUp","Enter"].includes(o)&&this.start()}},!0),window.addEventListener("keyup",a=>{this.keys.delete(a.code)&&a.code==="Space"&&a.preventDefault()})}get book(){return this.rallyBook?k0:D0}get progress(){return this.rallyBook?O0():Wf()}get stage(){return Yt?this.book[this.stageIndex]:void 0}bestKey(){return z0(["nr-pass-v1",Yt?"story":"free",K.car,this.direction,this.weather,+this.assist].join("-"))}viewLabel(){const t={chase:"追従",bonnet:"ボンネット",cockpit:"運転席",wide:"ワイド"},e=V("#pCam"),i=t[K.roadView];e.setAttribute("aria-label","視点切替　現在は"+i),e.title=i+"視点　／　視点切替（V・F）",this.page.dataset.view=K.roadView,this.page.classList.toggle("minimal",K.minimal)}toggleDisplay(){K.minimal=!K.minimal,this.viewLabel(),ln()}cycleView(){this.paused||this.run.phase==="finished"||!V("#pBrief").hidden||(K.roadView=K.roadView==="chase"?"bonnet":K.roadView==="bonnet"?"cockpit":K.roadView==="cockpit"?"wide":"chase",this.viewLabel(),this.budget=1,ln())}lightLabel(){const t=V("#pLight");t.hidden=this.run.loop||this.run.phase!=="ready",!t.hidden&&(t.setAttribute("aria-label",K.night?"深夜から夕景に切り替え":"夕景から深夜に切り替え"),t.innerHTML=K.night?'<svg viewBox="0 0 24 24"><path d="M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12M17 2l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="currentColor"/></svg><span>深夜</span>':'<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" fill="none" d="M2 17h20M6 21h12M12 2v4m-9 0 3 3m15-3-3 3M6 16a6 6 0 1 1 12 0"/></svg><span>夕景</span>',t.setAttribute("aria-pressed",String(K.night)))}sound(){this.actions.sound(),V("#pSound").innerHTML=tl(K.muted),V("#pSound").setAttribute("aria-label",K.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=Yt&&t==="rally",this.stageIndex=Yt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(Yt?0:Fs().weather),this.active=!0,this.reset(),Yt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,_a(!1),this.actions.tune()}official(){_a(!1),this.reset()}setup(){if(ee)return this.tune();if(Yt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,i=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");V("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${i}</div>
      <b>${t?fc[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+Se.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${Un(K.car).name}　/　所有 ${K.collection.length} 台　　所持金 ¥${K.cash.toLocaleString("ja-JP")}</div>`,V("#pBrief").hidden=!1,V("#pContinue").focus({preventScroll:!0}),$o(this.rallyBook?"rally":"road")}reset(){this.page.classList.remove("keyboard"),this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),V("#pBrief").hidden=!0,V("#pChapter").hidden=!t,V("#pLeave").textContent=V("#pExit").textContent=ee?"本番に戻る":"タイトル",V("#pAgain").textContent=ee?"再試走":"リトライ",V("#pCars").disabled=ee,V("#pTune").textContent=ee?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,V("#pDrift").hidden=V("#pHand").hidden=!e,V(".p-course").hidden=!!t||this.rallyBook,V("#pWeather").hidden=!!t,t&&(V("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),ee&&t&&(V("#pChapter").textContent="試走中　／　賞金・記録なし"),V("#pSetup").textContent=ee?"チューニング":t?"走行準備へ":"コース設定",V("#pAgain").hidden=!1,V("#hud").hidden=V("#shade").hidden=V("#rush").hidden=!0,V("#pLive").hidden=V("#pDialog").hidden=V("#pPause").hidden=!0,V("#pLeave").hidden=V("#pStart").hidden=!1,this.acc=0,this.budget=1;const i=this.run=new cx(yi(K.tuning,Un(K.car)),this.direction,this.weather,this.assist);this.lightLabel(),this.viewLabel(),V("#pTrack").classList.remove("slow"),V("#pMap").innerHTML=dx(this.direction),this.dots=this.page.querySelector("#carDot"),V("#pTitle").textContent=(ee?"試走　":"")+fc[this.direction],V("#pMode").textContent=(ee?"試走　":Yt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":i.loop?"CIRCUIT　 /　"+(i.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[o,l]of[["Hill",!i.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])V("#p"+o).setAttribute("aria-pressed",String(l));V("#pCredit").hidden=this.direction!=="east",V("#pDirection").hidden=i.loop||!!t||e;const s=i.loop&&!t&&!Yt;V("#pPace").hidden=!s,V("#pPace").textContent=this.withPace?"ゴースト 5台":"ゴースト OFF",V("#pPace").setAttribute("aria-pressed",String(this.withPace)),s&&this.withPace&&(i.pace=new hx(i)),this.page.classList.toggle("pack",!!i.pace),V("#pPlace").hidden=!i.pace;const r=i.spec,a=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}V("#pSound").innerHTML=tl(K.muted),V("#pSound").setAttribute("aria-label",K.muted?"音をオン":"音をオフ"),V("#pCars").textContent=r.name+(ee?"":"　›"),V("#pStats").innerHTML=r.drive+"　"+r.gears.length+"速　"+r.mass+" kg<br>"+il(r).toFixed(2)+" kg/HP　回頭 "+Math.round(i.setup.response*1e3)+" ms<br>タイヤ "+r.tireGeometry.widthMm+" mm　溝 "+r.tireGeometry.treadMm+" mm",V("#pBest").textContent="BEST　"+(this.best?Qr(this.best):"—"),V("#pRoute").textContent=(e?"RALLY SS":i.loop?"CIRCUIT":a?"HILL CLIMB":"DOWNHILL")+"   /   "+Se.weather[this.weather].name,V("#pDirection").textContent=(a?"↗ 上り　+":"↘ 下り　−")+Math.round(ox)+" m",V("#pWeather").textContent="天候　"+Se.weather[this.weather].name+" ›",V("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",i.loop),V("#pClock").textContent=Qr(0),this.pin(this.page.querySelector("#destination"),a||e?i.lapLength:0),this.update()}help(){if(this.direction==="rally"){V("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}V("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),V("#hud").hidden=V("#shade").hidden=V("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!V("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),V("#pStart").hidden=V("#pLeave").hidden=!0,this.page.classList.add("live"),V("#pLight").hidden=!0,V("#pLive").hidden=V("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){if(this.clear(),this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")return;this.paused=!0,this.audio.pause(!0),V("#pDialog").hidden=V("#pResume").hidden=!1,V("#pSummary").innerHTML='<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2><button id="pLettering"></button> <button id="pDisplay"></button>',this.bubbles.reset(this.run.hits);const t=V("#pLettering"),e=V("#pDisplay");e.title="走行中の運転席の表示を切り替え（H）";const i=()=>{t.textContent="擬音表示　"+Vo[K.lettering]+"　›",e.textContent="運転席表示　"+(K.minimal?"最小":"標準")+"　›"};i(),e.onclick=()=>{this.toggleDisplay(),i()},t.onclick=()=>{K.lettering=K.lettering==="ink"?"latin":K.lettering==="latin"?"off":"ink",ln(),i()}}resume(){this.audio.pause(!1),this.paused=!1,V("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,i=this.stage,s=!!i&&Cf(i,t);this.audio.beep(i&&!s?"lose":"win");const r=!ee&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?K.rallyChapter++:K.roadChapter++);const a=Yt&&!ee?Se.rewards[this.direction]+(t.hits===0?Se.rewards.clean:0)+(r?i.bonus:0):0;i&&this.progress>this.stageIndex&&(V("#pAgain").hidden=!0,V("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),K.cash+=a;const o=ee?Hf(this.bestKey(),t.total):null;let l=ee||ln();if(e&&!ee)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}V("#pDialog").hidden=!1,V("#pResume").hidden=!0;const c=ee?o:this.best,h=l?c?(ee?"前回の試走比　":"前のベスト比　")+(t.total>=c?"+":"−")+Math.abs(t.total-c).toFixed(3)+" 秒":ee?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",u=t.splits.map((m,f)=>`<span>${t.loop?"L":"S"}${f+1} <b>${(m-(t.splits[f-1]||0)).toFixed(2)}</b></span>`).join(""),p=d&&t.driftPoints<(i?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",b=ee?"試走結果　／　賞金・章・本番記録に影響なし":Yt?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):t.pace?"練習走行　／　ゴースト比較 "+t.pace.place+" 位 / 6台":"練習走行　／　記録のみ",g=i?(s?ee?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+i.goal:"";if(V("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${ee?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${fc[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${Se.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${Qr(t.total)}</h2>
        <b class="${c&&t.total<c?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${Qr(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${u}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${b}</span></div>
      <div class="p-hint">${p}</div>
    </section>`,i&&!ee){const m=Z1(this.rallyBook?"rally":"road",this.stageIndex,t);Kf(V("#pSummary .p-hint"),m,()=>s?this.setup():this.retry())}}pin(t,e){const[i,s]=aa(Wa(this.direction)[Math.round(e)]);t.setAttribute("cx",String(i)),t.setAttribute("cy",String(s))}showBend(t){const e=t.bend;if(e===this.mappedBend)return;this.mappedBend=e;const i=V("#pNavi"),s=V("#nextBend");if(!e){s.removeAttribute("points"),i.dataset.turn="end",i.setAttribute("aria-label","ゴール");return}const{start:r,end:a,k:o}=e,l=Ze(r,t.direction),c=Ze(a,t.direction),h=Math.abs(c.heading-l.heading),d=h<1.13?"sweep":h>1.94?"hairpin":"turn",u=[aa(l)];for(let p=r+5;p<a;p+=5)u.push(aa(Ze(p,t.direction)));u.push(aa(c)),s.setAttribute("points",u.join(" ")),i.dataset.turn=o>0?"right":"left",i.dataset.bend=d,i.setAttribute("aria-label",(o>0?"右":"左")+(d==="hairpin"?"ヘアピン":d==="sweep"?"緩いカーブ":"カーブ")),V("#pNavi path").setAttribute("d",t1[d])}update(){const t=this.run,e=t.at,i=t.car,s=(l,c)=>{const h=V("#p"+l);h.textContent!==c&&(h.textContent=c)};if(this.pin(this.dots,t.position),this.showBend(t),V("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;t.pace&&s("Place",t.pace.place+" / 6"),this.bubbles.road(t),this.rush.draw(i.speed,t.lateral/Math.max(t.setup.grip,1),Math.max(t.slide,Math.abs(t.driftAngle)),!0);const r=t.bend,a=t.advice,o=a.brake;if(V("#pNavi").classList.toggle("braking",o),V("#pTrack").classList.toggle("slow",o),s("Navi span",r?o?"ブレーキ":a.dist?a.dist+" m":"旋回中":"FINISH"),s("Navi strong",r?String(a.limit):""),s("Clock",Qr(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),K.roadView==="cockpit"&&!t.pace&&s("Odometer",V("#pDist").textContent),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const l=t.driftCue,c=l==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=l==="counter"||l==="pull"?c>0?"right":"left":"";this.page.dataset.cue!==l&&(this.page.dataset.cue=l),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=c>0?"右":"左",u=l==="pull"?d+" ＋ サイド":l==="counter"?d+"へ切り返す":l==="power"?"アクセル ON":l==="score"?"加点中":"";s("Drift label",u||"DRIFT"),V("#pDrift").classList.toggle("on",l==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),V("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+i.gear),s("Speed",String(Math.round(i.speed*3.6))),V("#pRev i").style.width=Math.min(100,100*i.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),V("#pAlert").classList.toggle("contact",t.time>=.79&&t.contact>0),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(u=>!!u&&u.connected&&u.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=u=>t?.buttons[u]?.value||0,i=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=i&~this.padState;this.padState=i,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(u,...p)=>p.some(b=>this.keys.has(b))||Array.from(this.touches.values()).includes(u),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[u,p]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])V("#p"+u).classList.toggle("held",p);return{gas:h,brake:d,steer:o,handbrake:c}}frame(t){const e=V("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},i=this.run,s=!this.paused&&(i.phase==="running"||i.phase==="countdown");if(s){this.acc+=t;const c=Math.ceil(-i.time),h=i.hits;for(;this.acc>=1/120;)i.step(1/120,e),this.acc-=1/120;i.hits>h&&this.audio.impact(i.car.speed),c>0&&Math.ceil(-i.time)<c&&this.audio.beep(i.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||i.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&i.progress===i.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),i.pace?.update(i),this.view.renderPass(i,a,s,!i.loop&&K.night,K.roadView),!s)return;if(this.update(),i.progress===i.length)return this.finish();const o=i.car,l=(i.direction==="up"?1:i.direction==="down"?-1:0)*vh(i.position);this.audio.update({cockpit:K.roadView==="cockpit",spec:o.spec,rpm:o.rpm,speed:o.speed,throttle:i.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{mountain:i.direction==="up"||i.direction==="down"?i.progress:void 0,offset:i.offset,wall:l?l*5.82-i.offset:0,gravel:i.direction==="rally",drift:Math.abs(i.driftAngle),lateral:i.lateral,brake:i.brake,slide:i.slide,weather:i.weather}})}}const bi=Math.PI,ei="#ff4138",bn="#f2f8ff",Kr="#07090b",Jr=n=>Math.min(1,Math.max(0,n));function xi(n,...t){return t.forEach((e,i)=>n.addColorStop(i/(t.length-1),e)),n}function Le(n,t,e,i,s,r,a=0){if(n.fillStyle=t,!a)return n.fillRect(e,i,s,r);n.beginPath(),n.roundRect(e,i,s,r,a),n.fill()}function Sn(n,t,e,i,s){n.fillStyle=t,n.beginPath(),n.arc(e,i,s,0,2*bi),n.fill()}function vr(n,t,e,i,s,r,a,o){n.strokeStyle=t,n.lineWidth=r,n.beginPath(),n.arc(e,i,s,a,o),n.stroke()}function fe(n,t,e,i,s,r,a=120,o="700 Arial"){const l=o.lastIndexOf(" ");n.font=o.slice(0,l)+" "+s+"px "+o.slice(l+1),n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i,a)}function df(n){const t=parseInt(n.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>150}const px=[63,6,91,79,102,109,125,7,127,111];function Ls(n,t,e){const i=new Path2D;for(const[s,r]of[[-10,0],[-7,-2.5],[7,-2.5],[10,0],[7,2.5],[-7,2.5]])i.lineTo(n+(e?r:s),t+(e?s:r));return i.closePath(),i}let uc;function ff(n,t,e,i,s,r,a){uc??(uc=[Ls(0,-22,!1),Ls(11,-11,!0),Ls(11,11,!0),Ls(0,22,!1),Ls(-11,11,!0),Ls(-11,-11,!0),Ls(0,0,!1)]),n.save(),n.translate(i,s),n.transform(r,0,-r*.077,r,0,0),n.translate((1-e)*17,0);const o=String(t).padStart(e);for(const l of o){const c=l===" "?0:px[Number(l)];for(let h=0;h<7;h++)n.fillStyle=c&1<<h?a:a+"18",n.fill(uc[h]);n.translate(34,0)}n.restore()}const mx=["#191e25","#8c9cba","#e0e9f9","#515862","#22262b","#4c5665","#191e25"],gx=["#473018","#c19959","#fff2bc","#855d30","#352311","#bc874d","#473018"];function vx(n,t,e){const i=e?gx:mx,s=n.createConicGradient?.(-bi*.47,0,0),r=s?xi(s,...i,...i.slice(1)):xi(n.createLinearGradient(-t,-t,t,t),...i);Sn(n,r,0,0,t),Sn(n,xi(n.createLinearGradient(0,-t,0,t),"#111217","#121419","#ccd5df"),0,0,t*.959),Sn(n,"#060607",0,0,t*.935),vr(n,r,0,0,t*.916,t*.013,0,bi*2)}function bx(n,t,e){const i=document.createElement("canvas");i.width=Math.ceil(n*2.4),i.height=Math.ceil(n*.56);const s=i.getContext("2d");s.setTransform(2,0,0,2,n*.56,i.height/2);const r=n*.837,a=Math.max(n*.033,1.6),o=t?"#b82515":e?"#ffac42":"#ff4626";s.fillStyle=t?"#6b271c82":"#320601",s.beginPath(),s.moveTo(-n*.19,-a),s.lineTo(r,-.75),s.lineTo(r,.75),s.lineTo(-n*.19,a),s.closePath(),s.save(),s.shadowOffsetY=2.5,s.shadowColor="#000d",s.shadowBlur=3,s.fill(),s.restore(),s.fillStyle=o,s.shadowColor=t?"#de372355":o,s.shadowBlur=t?3:6,s.fill(),s.shadowBlur=0,s.fillStyle=t?"#ef4830":"#fff2b6",s.beginPath(),s.moveTo(0,-1.1),s.lineTo(r,-.5),s.lineTo(r,.42),s.lineTo(0,.22),s.fill();const l=n*.105;return Sn(s,"#020306ae",0,1.1,l+1),Sn(s,xi(s.createRadialGradient(-l*.27,-l*.3,.3,0,0,l),e?"#fbdfab":"#a6adb5","#37383a","#0d0c0d","#121213",e?"#e7c58f":"#808791"),0,0,l),Sn(s,e?"#e0bc7b":"#1a1b20",0,0,l*.34),i}class xx{constructor(t,e){P(this,"car");P(this,"spec");P(this,"plate",document.createElement("canvas"));P(this,"gauges",[]);P(this,"strip");P(this,"maxRpm");P(this,"maxSpeed");P(this,"lamps",[]);P(this,"light");P(this,"enamel");this.car=t,this.spec=e,this.maxRpm=Math.ceil((t.redline+650)/1e3)*1e3;const i=t.redline*bi/30*t.wheelRadius*3.6/(t.finalRatio*t.gears[t.gears.length-1]);this.maxSpeed=40*Math.ceil(i/40),this.enamel=df(e.face),this.light=this.enamel?"#181819":this.classic?"#fff1c0":bn;const s=this.plate;s.width=980,s.height=340;const r=s.getContext("2d");r.setTransform(2,0,0,2,490,170);const{accent:a}=e;switch(this.d){case"classic":case"twin":{const o=this.style%2?1:-1,l=this.classic?119:114,c=this.classic?71+this.style%3*4:77;if(this.round(r,o*l,1,c,"rpm"),this.round(r,-o*l,1,c,"speed"),this.classic)for(const h of[-1,1])this.round(r,h*218,20,23,h===1?"boost":"brake");else for(const h of[-1,1])this.round(r,h*215,10,26,h===1?"boost":"throttle");this.recess(r,0,3,78,117),fe(r,this.name,0,-42,11,this.classic?"#ffe6ac":a,66,this.classic?"bold Georgia":"italic 700 Arial"),fe(r,"km/h",0,this.classic?10:8,12,this.classic?"#efd7a0":bn,50),Le(r,"#e4f5ff35",-27,18,54,1),fe(r,"GEAR",-19,35,9,this.classic?"#efd7a0":bn,28),this.ladder(r,0,-65,7,9,2.9);break}case"centre":{this.round(r,0,1,82,"rpm");const o=this.style%2?1:-1;this.round(r,o*192,13,43,"boost"),this.round(r,-o*202,14,32,"throttle"),this.recess(r,-o*122,3,83,86),this.recess(r,o*115,3,64,86),fe(r,"km/h",-o*122,29,13,bn),fe(r,"GEAR",o*115,30,10,a),fe(r,this.name,-o*123,-50,12,bn,78,"italic 700 Arial"),this.ladder(r,o*119,-52,7,9,3);break}case"retro":this.vfd(r);break;case"race":this.tft(r);break;case"arc":this.halo(r);break}if(!this.gauges.length){const o=xi(r.createLinearGradient(-75,-68,-26,70),"#adcef718","#c3dff80a","#cad6f000");Le(r,o,-213,-67,426,134,4);const l=r.createLinearGradient(0,-70,0,68);l.addColorStop(0,"#00030a97"),l.addColorStop(.09,"#00030a00"),l.addColorStop(.88,"#00030a00"),l.addColorStop(1,"#00101d84"),Le(r,l,-214,-70,428,139,5),Le(r,"#b9cee044",-196,-70,392,1),Le(r,a+"45",-193,68,386,1)}}get d(){return this.spec.dials}get style(){return Math.abs(this.spec.variant)}get layout(){return this.style%3===1?-1:1}get classic(){return this.d==="classic"}get name(){return this.car.name}recess(t,e,i,s,r){const a=e-s/2,o=i-r/2;Le(t,xi(t.createLinearGradient(a,o,a,o+r),"#040509","#131b21","#555963"),a,o,s,r,5),Le(t,xi(t.createLinearGradient(a,o,a,o+r),Kr,"#111a21",Kr),a+1,o+1,s-2,r-3,4)}ladder(t,e,i,s,r,a){for(let o=0;o<s;o++){const l=o/(s-1),c=l>=.95?ei:l>=.55?"#ffb235":this.spec.accent,h=e+(o-(s-1)*.5)*r;Sn(t,"#4c5359",h,i+.4,a+1.1),Sn(t,Kr,h,i,a+.9),Sn(t,c+"28",h,i,a),this.lamps.push({x:h,y:i,r:a,color:c,rpm:this.car.optimalRpm*(.66+.34*l)})}}round(t,e,i,s,r){const{accent:a,face:o}=this.spec,l=r==="rpm",c=!(l||r==="speed"),h=this.classic,d=bi*(c?.83:h?.69:this.style%3===1?.5:.743),u=bi*(c?1.34:h?1.62:1.514),p=l?this.maxRpm:c?1:this.maxSpeed,b=this.gauges.find(E=>E.radius===s)?.needle??bx(s,this.enamel,h);this.gauges.push({x:e,y:i,radius:s,signal:r,limit:p,start:d,sweep:u,needle:b}),t.save(),t.translate(e,i);const g=this.light;Sn(t,"#000c",0,2,s+1.5),vx(t,s,h&&(this.style%2!==0||this.style===20)),Sn(t,o,0,0,s*.909),Sn(t,xi(t.createRadialGradient(0,0,0,0,0,s*.91),"#ffffff0b","#00000000","#00000003","#0103056a"),0,0,s*.91);const m=s*.863,f=this.enamel?"#442c15":h?"#ffc968":a,y=t.createRadialGradient(0,0,s*.29,0,0,s*.905);if(y.addColorStop(0,f+"00"),y.addColorStop(.64,f+"08"),y.addColorStop(.86,f+(this.enamel?"26":"30")),y.addColorStop(1,"#03020599"),Sn(t,y,0,0,s*.905),!this.enamel&&!c){const E=s*.892;vr(t,f+"df",0,0,E,1.4,d,d+u*(l?this.car.redline/p:1))}if(vr(t,this.enamel?"#18181980":a+"96",0,0,m,c?1:1.5,d,d+u),l){const E=d+u*this.car.redline/p;vr(t,"#f9372269",0,0,m-3,12,E,d+u),vr(t,ei,0,0,m-1.4,5.6,E,d+u),t.save(),t.rotate(d+u*this.car.optimalRpm/p),t.fillStyle=this.enamel?"#127a60":"#60ffad",t.beginPath(),t.moveTo(m+4,-4.1),t.lineTo(m-6,0),t.lineTo(m+4,4.1),t.fill(),t.restore()}const _=c?10:l?p/200:p/5,M=c||l?5:p>200?8:4,R=h?"bold Georgia":this.style%3===2?"italic 700 Arial":"700 Arial";for(let E=0;E<=_;E++){const S=E%M===0,v=d+u*E/_,x=l&&E*200>=this.car.redline,w=x?this.enamel?"#a80808":"#ff7259":g;t.save(),t.rotate(v);const C=s*(S?.137:E%2?.051:.078);if(S&&!c&&!this.enamel&&Le(t,(x?ei:f)+"49",m-C-2,-2.2,C+3,4.4),Le(t,S?w:w+"bb",m-C,S?-1.15:-.5,C,S?2.4:1),t.restore(),S){const A=s*(c?.52:.586),L=c?["0","½","1"][E/M]:String(l?E/5:E*5);fe(t,L,Math.cos(v)*A,Math.sin(v)*A+.5,s*(c?.29:l?.196:.153),w,s*.31,R)}}if(fe(t,l?"×1000":r==="speed"?"km/h":r==="boost"?"BOOST":r==="throttle"?"GAS":"BRAKE",0,s*(c?.446:.34),s*(c?.22:h?.117:.124),g,s*.85,R),!c)if(h)fe(t,String(this.car.year),0,-s*.306,9,g,40,"bold Georgia");else for(let E=0;E<3;E++)Le(t,this.enamel?"#373438":a,E*6-8,-s*.32,4,3);vr(t,"#ffffff80",0,0,s*.985,1,bi*1.1,bi*1.58),t.beginPath(),t.arc(0,0,.9*s,0,2*bi),t.clip(),t.fillStyle=xi(t.createLinearGradient(0,-s,0,s*.1),"#a5c7e827","#9bb2e319","#d8e9ff00"),t.beginPath(),t.ellipse(-s*.15,-s*.66,s*1.2,.64*s,-.226,0,bi*2),t.fill(),t.restore()}hand(t,e,i){const{x:s,y:r,radius:a}=e;t.save(),t.translate(s,r),t.rotate(e.start+e.sweep*Jr(i/e.limit)),t.drawImage(e.needle,-a*.28,-e.needle.height/4,e.needle.width/2,e.needle.height/2),t.restore()}vfd(t){const{accent:e}=this.spec;this.recess(t,0,0,440,146),Le(t,"#050d0c",-216,-69,432,137,4),Le(t,xi(t.createLinearGradient(0,-68,0,50),e+"22",e+"09","#0c151600"),-215,-68,430,135,4);for(let s=0;s<=this.maxRpm/1e3;s++){const r=-165+330*s*1e3/this.maxRpm;fe(t,String(s),r,-54,14,s*1e3>=this.car.redline?ei:e)}const i=-165+330*this.car.optimalRpm/this.maxRpm;fe(t,"▼",i,-42,10,"#ffe587"),this.makeStrip(t),Le(t,e+"77",-190,-8,380,1),fe(t,"×1000",190,-39,11,e),fe(t,"RPM",190,-25,11,e),fe(t,"km/h",58,44,14,e),fe(t,"GEAR",131*this.layout,8,10,e),fe(t,this.name,-128*this.layout,10,14,e,82,"italic 700 Arial"),fe(t,"BOOST",-126*this.layout,56,11,e),this.ladder(t,61,14,5,7,2)}tft(t){const{accent:e}=this.spec;this.recess(t,0,0,444,155),Le(t,"#06090c",-219,-74,438,148,5),this.ladder(t,0,-63,15,17,4),this.makeStrip(t);const i=this.maxRpm/1e3;for(let s=0;s<=i;s++){const r=-182+364*s/i;fe(t,String(s),r,-15,13,s*1e3>=this.car.redline?ei:bn)}Le(t,e,-41,-3,82,72,4),fe(t,"km/h",-110*this.layout,57,14,bn),fe(t,"r/min",116*this.layout,42,12,e),fe(t,this.name,116*this.layout,59,12,bn,100,"italic 700 Arial"),fe(t,"BRK",-188,56,10,ei),fe(t,"GAS",188,56,10,e)}makeStrip(t){const e=this.d==="retro",i=this.maxRpm/125,s=e?330:364,r=s/i,a=document.createElement("canvas");a.width=s*2,a.height=50,this.strip=a;const o=a.getContext("2d");o.setTransform(2,0,0,2,0,50);for(let l=0;l<i;l++){const c=l/i,h=c*this.maxRpm,d=h>=this.car.redline?ei:h>=this.car.optimalRpm?"#ffc551":this.spec.accent,u=e?10+15*(this.style%2?Math.sin(c*1.57):c*c):14+10*c;Le(t,d+"38",c*s-s/2,(e?-14:-25)-u,r-1,u),Le(o,d,l*r,-u,r-.8,u),Le(o,"#ffffffb0",l*r,-u,r-.8,1.8),Le(o,"#03162040",l*r,-2,r-.8,2)}}band(t,e){const i=this.strip;if(!i)return;const s=this.maxRpm/125,r=Math.round(i.width*Math.round(s*Jr(e))/s);r&&t.drawImage(i,0,0,r,50,-i.width/4,this.d==="retro"?-39:-50,r/2,25)}halo(t){const{accent:e}=this.spec;this.recess(t,0,0,438,148),Le(t,"#060a10",-216,-71,432,142,7);const i=xi(t.createRadialGradient(0,63,5,0,45,154),e+"32",e+"14",e+"00");Le(t,i,-214,-70,428,139),this.crown(t,0),fe(t,"km/h",0,50,15,bn),fe(t,"GEAR",116*this.layout,49,11,e),fe(t,"r/min",-117*this.layout,37,12,e),fe(t,this.name,-117*this.layout,55,12,bn,87,"italic 700 Arial"),this.ladder(t,0,-21,9,10,2.9);for(const s of[-1,1])Le(t,e+"66",s*72,9,1,50),fe(t,s<0?"BRK":"GAS",s*190,60,10,s<0?ei:e)}crown(t,e){t.save(),t.translate(0,32);const i=210,s=90,r=h=>i*Math.cos(h),a=h=>s*Math.sin(h),o=this.maxRpm/200,l=e>0,c=l?Math.round(o*Jr(e)):o;for(let h=0;h<c;h++){const d=bi*(1.1+.8*h/o),u=h*200>=this.car.redline?ei:h*200>=this.car.optimalRpm?"#f9c839":this.spec.accent;t.strokeStyle=l?u:u+"5c",t.lineWidth=h%5===0?5:3.9,t.beginPath(),t.moveTo(r(d),a(d)),t.lineTo(r(d)*.94,a(d)*(h%5===0?.855:.91)),t.stroke(),!l&&h%5===0&&fe(t,String(h/5),r(d)*.84,a(d)*.74,13,bn)}t.restore()}pedals(t,e){const i=this.d==="race"?42:29,s=this.d==="race"?4:18,r=this.d==="race"?188:190;for(const a of[-1,1]){const o=a*r;Le(t,"#222e36",o-8,s,16,i);const l=Jr(a<0?e.brake:e.throttle)*i;Le(t,a<0?ei:this.spec.accent,o-8,s+i-l,16,l)}}draw(t,e){const i=t,{accent:s}=this.spec,r=Math.round(e.speed*3.6),a=String(e.gear||"N"),o=e.rpm>=this.car.redline,l=!e.shift&&e.rpm>=this.car.optimalRpm&&e.gear>0&&e.gear<this.car.gears.length,c=o?ei:l?"#ffcf48":bn;i.save(),i.drawImage(this.plate,-245,-85,490,170);for(const d of this.gauges)this.hand(i,d,d.signal==="speed"?r:e[d.signal]);for(const d of this.lamps){if(e.rpm<d.rpm||e.shift)continue;const u=o?ei:d.color;Sn(i,u+"33",d.x,d.y,d.r*1.65),Sn(i,u,d.x,d.y,d.r),Sn(i,"#fff8",d.x,d.y-.4,d.r*.5)}if(!e.shift&&(l||o)){const d=this.lamps[this.lamps.length>>1],u=this.d==="retro"?47:63,p=this.d==="retro"||this.d==="arc"?15:18;Le(i,c+"39",d.x-u/2-3,d.y-p/2-3,u+6,p+6,6),Le(i,c,d.x-u/2,d.y-p/2,u,p,3),fe(i,o?"REV":"SHIFT",d.x,d.y+1,p-1,Kr,u-5,"italic 900 Arial")}const h=String(Math.round(e.rpm/10)*10);switch(this.d){case"twin":case"classic":{const d=this.classic?"bold Georgia":"700 Arial",u=this.classic?"#ffe7b3":bn;fe(i,String(r),0,this.classic?-17:-15,this.classic?39:43,u,70,d),fe(i,a,15,37,36,o||l?c:this.classic?u:s,33,d);break}case"centre":{const d=this.style%2?1:-1;fe(i,String(r),-d*122,-3,47,bn,78),fe(i,a,d*115,-4,48,o||l?c:s,55);break}case"retro":{this.band(i,e.rpm/this.maxRpm),ff(i,r,3,-20,28,1.11,s),ff(i,e.gear,2,131*this.layout-13,36,.76,o||l?c:"#ffbc67");for(let d=0;d<13;d++)Le(i,d<Math.round(Jr(e.boost)*13)?s:s+"30",-126*this.layout-38+d*6,25,4,17);break}case"race":this.pedals(i,e),this.band(i,e.rpm/this.maxRpm),fe(i,String(r),-110*this.layout,24,55,bn,112,"italic 700 Arial"),fe(i,h,116*this.layout,17,32,c,107),(l||o)&&Le(i,c,-41,-3,82,72,4),fe(i,a,-2,36,a.length>1?65:72,o||l||df(s)?Kr:bn,70,"italic 700 Arial");break;case"arc":this.pedals(i,e),e.rpm>0&&this.crown(i,e.rpm/this.maxRpm),fe(i,String(r),0,17,61,bn,126,"italic 700 Arial"),fe(i,h,-117*this.layout,17,28,c,81),fe(i,a,116*this.layout,20,49,o||l?c:s,62);break}i.restore()}}const Fn=Math.PI,kn=318,$a=2*Fn;function wo(n,t,e,i,s){const r=document.createElement("canvas");r.width=Math.ceil(e*1.5),r.height=Math.ceil(i*1.5);const a=r.getContext("2d");return a.scale(r.width/e,r.height/i),a.translate(-n,-t),a.lineJoin="round",s(a),o=>o.drawImage(r,n,t,e,i)}function zr(n,t){return t.forEach((e,i)=>n.addColorStop(i/(t.length-1),e)),n}function ae(n,t,e,i,s,...r){return zr(n.createLinearGradient(t,e,i,s),r)}function ms(n,t,e,...i){return zr(n.createRadialGradient(0,0,t,0,0,e),i)}function ie(n,t,e,i,s=1){const r=new Path2D(t);n.fillStyle=e,n.fill(r),i&&(n.lineWidth=s,n.strokeStyle=i,n.stroke(r))}function re(n,t,e,i=1){n.lineWidth=i,n.strokeStyle=e,n.stroke(new Path2D(t))}function Ke(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,$a),n.fillStyle=s,n.fill()}function xe(n,t,e,i,s=0,r=$a){n.beginPath(),n.arc(0,0,t,s,r),n.strokeStyle=e,n.lineWidth=i,n.stroke()}const uf=new Map;function ka(n,t){const e=uf.get(t);if(e)return n.createPattern(e,"repeat");const i=96,s=document.createElement("canvas");s.width=s.height=i;const r=s.getContext("2d"),a=r.createImageData(i,i);let o=1576;const l=()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296),c=Float32Array.from({length:i*i},l);if(t==="hide"){const d=Float32Array.from({length:1152},l);for(let u=0;u<c.length;u++){const p=u%i*24/i,b=Math.floor(u/i)*24/i;let g=9,m=9;for(let f=Math.floor(b)-1;f<=Math.floor(b)+1;f++)for(let y=Math.floor(p)-1;y<=Math.floor(p)+1;y++){const _=2*((f+24)%24*24+(y+24)%24),M=(p-y-d[_])**2+(b-f-d[_+1])**2;M<g?(m=g,g=M):M<m&&(m=M)}c[u]=Math.min(1,(m-g)*2)+c[u]*.24}}for(let h=0;h<c.length;h++){const d=c[(h+c.length-i)%c.length],u=c[(h+i)%c.length],p=t==="hide"?(d-u)*.79+(c[h]-.6)*.5:t==="suede"?c[h]+(d+u)*.36-.86:c[h]-.5,b=h*4;a.data[b]=a.data[b+1]=a.data[b+2]=p>0?235:0,a.data[b+3]=Math.abs(p)*(p>0?60:196)}return r.putImageData(a,0,0),uf.set(t,s),n.createPattern(s,"repeat")}function bh(n,t,e="satin"){n.save(),n.globalCompositeOperation="source-atop",n.globalAlpha=t,n.fillStyle=ka(n,e),n.fillRect(-360,-360,850,850),n.restore()}function _r(n,t,e,i,s){n.save(),n.translate(t,e),n.scale(i,s),Ke(n,0,0,1,ms(n,0,1,"#010207ff","#010207ee","#0102077a","#01020700")),n.restore()}function e1(n,t,e,i){Ke(n,t,e+1,i+1.3,"#030405"),Ke(n,t,e,i,ae(n,t,e-i,t+1,e+i,"#e3edf4","#585e6b","#26292d","#a1a8aa")),Ke(n,t,e,i*.47,"#0b0c10")}function Mx(n,t){const i=t.variant%2===0;xe(n,324,"#110803",34),xe(n,324,ms(n,308,340,"#1c0904","#5f2a11",i?"#793315":"#c2713b","#56260e",i?"#83421f":"#b85d21","#3e1908","#100904"),32),n.save();for(let a=0;a<27;a++)n.rotate(.83),n.translate(Math.sin(3*a)*1.35,.7),xe(n,311+a*.97,a%3?"#46120865":"#ffd59c52",.4+a%4*.17,.1,Fn+.9),n.translate(-Math.sin(3*a)*1.35,-.7);n.restore(),xe(n,313,"#e19c60ae",1.5),xe(n,328,"#ffe8b650",2.3),xe(n,329,"#fff8e0bd",1,-2.7,-1.86),xe(n,329,"#fff4dcec",1.4,-1.75,-1.08),xe(n,326,"#fff0c22e",5,-2.33,-1.47);const s=ae(n,-290,0,290,0,"#ffcc9400","#ffd7a277","#fff3d700","#fff1c1b5","#ffd7a400");xe(n,332,s,3.2,-2.66,-.48),xe(n,336,s,1.3,-2.66,-.48),xe(n,315,ms(n,308,322,"#02010600","#14030380","#240c0200"),14);const r=12+t.variant%3*3;for(let a=0;a<r;a++){const o=$a*(a+.5)/r,l=Math.cos(o)*324,c=Math.sin(o)*324;Ke(n,l,c+1,4,"#edb37570"),Ke(n,l,c,4,"#351602"),Ke(n,l,c,2.4,ae(n,l,c-3,l,c+3,"#fffcb1","#51341e","#caa664"))}}function _x(n,t){if(t.wheel==="wood")return Mx(n,t);const e=t.wheel==="yoke",i=e||t.wheel==="gt",s=t.wheel==="tour",r=e?-.87:0,a=e?Fn+.87:$a;n.save(),n.lineCap=e?"round":"butt";const o=ms(n,288,350,"#020407","#10131a","#090a0d","#17191d","#292b2f",i?"#393a40":"#343739","#282929","#191a1c","#0c0f13","#28303a");xe(n,kn+1,"#030405",64,r,a),xe(n,kn+1,o,61,r,a);for(const g of[0,Fn]){const m=e?.79:i?.97:.78+t.variant%3*.07,f=g-m,y=g+m;n.lineCap="butt",xe(n,kn+1,ms(n,288,350,"#050509","#0e1014","#24272c","#30333a","#14161a","#080a0f"),59,f,y);for(let _=0;_<8;_++){const M=299+_*5,R=f+_%2*2.55/M;n.setLineDash([.34,5.2]),n.lineCap="round",xe(n,M+.77,"#bcc3d44d",2.2,R,y),xe(n,M,"#020307ec",2.15,R,y)}n.setLineDash([]),n.lineCap="butt";for(const _ of[f,y]){n.save(),n.rotate(_),ie(n,"M289 -9L349 -9L349 9L289 9Z",ae(n,0,-9,0,9,"#10111700","#07090c38","#000008cc","#07090c38","#10111700")),re(n,"M289 3Q320 1 349 3M293 -3Q318 -5 345 -3","#c0cddd54",1.45),re(n,"M289 0Q318 -2 349 0","#010206",2.3);for(const M of[305,315,319,330])re(n,"M"+M+" -3q1 -2 0 -7","#03060b73",1.35);n.restore()}}xe(n,295,ms(n,289,301,"#23252f","#07080e","#03040a","#0b0c0f","#444a54"),12,r,a),xe(n,300,"#adb2bd4d",1,r,a),n.save();const l=Math.ceil((a-r)*302/7);n.rotate(r);const c=s?"#888b91":t.accent,h=new Path2D("M292 -1Q294 2 297 4 M297 -1Q294 1 292 4");n.lineWidth=1.35,n.strokeStyle=ae(n,292,0,297,0,"#38383e",c,"#bab3ab",c,"#353640"),n.globalAlpha=.53;for(let g=0;g<l;g++)n.stroke(h),n.rotate((a-r)/l);n.restore();const d=zr(n.createConicGradient(0,0,0),["#bacaf80b","#03050980","#030507ac","#03040680","#8e9fcb1b","#96bde01e","#0c152433","#b8d0f528","#bacaf80b"]);xe(n,kn+1,d,59,r,a);const u=ae(n,-328,0,328,0,"#bacce600","#bddef56a","#ceddf900","#99a9cf5d","#9ea6b91c","#e1eaff97","#aacbff00"),p=e?r:-Fn,b=e?a:0;if(n.save(),n.globalAlpha=.14,xe(n,325,u,i?21:14,p,b),n.globalAlpha=i?.19:.28,xe(n,326,u,i?13:8,p,b),n.globalAlpha=i?.32:.67,xe(n,328,u,i?5:2.2,p,b),xe(n,348,u,1.35,p,b),n.globalAlpha=i?.41:.33,xe(n,kn+1,ka(n,i?"suede":"hide"),59,r,a),n.restore(),xe(n,348,"#b7d7fc44",1,r,a),!s&&!e){const g=-Fn/2,m=i?.046:.027;if(xe(n,kn+1,"#03050a",63,g-m-.006,g+m+.006),xe(n,kn+1,ms(n,289,349,"#11141d",t.accent,"#fff6df",t.accent,"#292327"),60,g-m,g+m),xe(n,kn,"#fff8d273",43,g-m+.002,g-m+.006),xe(n,kn,"#0c0b116c",44,g+m-.006,g+m-.002),i)for(const f of[-1,1])xe(n,kn,t.trim,45,g+.07*f-.006,g+.07*f+.006)}if(e)for(const g of[-.82,Fn+.82])xe(n,kn,t.accent,45,g-.016,g+.016),xe(n,kn,"#fffbeca6",43,g-.017,g-.012);n.restore()}function yx(n,t){ie(n,"M-146 -30 Q-136 -74 -63 -78 Q0 -86 63 -78 Q136 -74 146 -30 L142 34 Q106 62 58 121 H-58 Q-106 62 -142 34Z",ae(n,0,-79,0,63,"#050607","#242730","#070811","#121419"),"#010208",8);for(const s of[-1,1]){n.save(),n.scale(s,1);const r="M88 -67Q126 -61 152 -30L162 15Q121 49 66 117L52 105Q80 35 118 12L108 -33Z",a=ae(n,95,-47,129,27,"#737b83","#e3e9e9","#939a9c","#353b3f","#b6b7b0","#7c7e82");ie(n,r,a,"#0a0b0d",4),re(n,"M108 -55Q135 -44 149 -28L157 12Q114 49 70 110","#effaffb3",1.8),ie(n,"M118 -38L141 -24L149 10Q115 38 67 106L122 10Z","#0e11155c"),n.restore()}const i="M-127 -19C-126 -63 -75 -80 0 -80C75 -80 126 -63 127 -19Q131 -4 120 14L64 90Q51 102 0 102Q-51 102 -64 90L-120 14Q-131 -4 -127 -19Z";ie(n,i,ae(n,1,-81,0,92,"#727674","#424347","#242629","#191a1d","#101115","#050609"),"#030506",6),ie(n,i,zr(n.createRadialGradient(-17,-30,21,0,-4,131),["#5659596b","#191b2022","#0607109c"])),re(n,"M-125 -27C-114 -65 -66 -78 0 -78Q92 -77 116 -43",ae(n,-124,0,116,0,"#e3ebff24","#cedefa94","#e3ebff11"),2.4),n.save(),n.globalAlpha=.4,ie(n,i,ka(n,"hide")),n.restore();for(const s of[-1,1])n.save(),n.scale(s,1),re(n,"M116 -35Q129 -11 110 15L72 65","#060810ac",2.3),n.setLineDash([3,3]),re(n,"M111 -35Q124 -11 105 15L68 65",t.trim+"9f",1.7),n.restore();n.translate(0,-13),Ke(n,0,1,36,ae(n,0,-35,0,35,"#06070a","#090a0b","#52555a")),Ke(n,0,0,33,ae(n,-12,-31,8,34,"#f1f2f6","#54575e","#e6e8ed","#2c2e30")),Ke(n,0,0,30,ae(n,0,-30,0,30,"#080a0d","#333940","#0d0e12","#121316")),n.scale(.82,.82)}function wx(n,t,e){const i=e.wheel==="wood",s=e.wheel==="gt"||e.wheel==="yoke",r=e.wheel==="sport"&&(e.variant===7||t.year>=1990&&e.variant%3!==2),a=r||s||e.wheel==="tour";for(const l of[-1,1,0]){n.save(),l?(n.scale(l,1),n.rotate(.045*(e.variant%3)+.095)):n.rotate(Fn/2);const c=ae(n,0,-33,0,29,"#677283","#2b313c","#14171b","#05070d"),h=ae(n,0,-28,0,28,"#d0d7df","#757678","#d7cfbd","#696765","#e5dfd3"),d=i||!a&&e.variant%3===2,u=new Path2D(i?"M12 -27Q88 -19 264 -13Q293 -13 316 -26L316 26Q302 14 258 13L12 25Z":r?"M8 -45Q164 -52 248 -39Q277 -42 310 -71L317 73Q280 38 250 38L89 74Z":"M8 -38L87 -40Q254 -30 284 -55L315 -58L315 57Q284 34 255 32L8 44Z");if(!a)for(let p=0;p<4;p++){const b=108+p*47,g=(i?11:19)-p*1.5;u.moveTo(b+g,0),u.arc(b,0,g,0,$a)}if(n.lineWidth=5,n.strokeStyle="#05070b",n.stroke(u),n.fillStyle=d?h:c,n.fill(u,"evenodd"),n.save(),n.clip(u,"evenodd"),n.fillStyle=ae(n,70,0,301,0,"#010208cc","#07071119","#b4caee0a","#07091315","#00010cdc"),n.fillRect(0,-58,320,116),n.restore(),n.strokeStyle=d?"#f6f6e0ae":"#82939a9e",n.lineWidth=1.35,n.stroke(u),r){const p="M125 -44Q173 -49 253 -38Q279 -42 300 -61L291 -18Q263 4 201 9L143 34Z";ie(n,p,ae(n,217,-53,215,10,"#525962","#26282f","#0c0d11","#060709")),ie(n,"M138 16Q215 -12 291 -21L289 8Q219 10 144 53Z",ae(n,181,14,191,42,"#0d1014","#31353a","#111217")),re(n,"M141 15Q219 -13 288 -22",ae(n,136,0,286,0,"#34373a","#6f727a","#2d343a"),1.6),n.save(),n.globalAlpha=.32,ie(n,p,ka(n,"hide")),n.restore(),_r(n,138,0,53,52)}else if(a){if(ie(n,"M80 -27L261 -32Q281 -33 294 -50L288 -18L244 35L72 46Z",ae(n,136,-36,143,42,"#bdc6ce","#484f5e","#151922","#0c101b","#535965")),ie(n,"M90 -23L256 -28L226 16L83 32Z","#090c13","#535864"),l)for(let b=0;b<3;b++){const g=142+b*35;Ke(n,g,-3,14,"#06080c"),Ke(n,g,-4,11.7,ae(n,g,-16,g,7,"#626873","#161c24","#262932")),n.scale(l,1),n.fillStyle=e.accent,n.font="bold 13px Arial",n.textAlign="center",n.fillText((l===1?["−","+",">"]:["<","•","+"])[b],g*l,0),n.scale(l,1)}re(n,"M110 29L232 20L264 -10",e.trim,4),re(n,"M110 32L232 23L264 -7","#f2efe35c",1)}n.restore()}if(n.save(),r)n.scale(.965,.86),yx(n,e);else if(a){const l=e.wheel==="tour"?"M-141 -27Q-148 -55 -105 -63Q0 -78 105 -63Q148 -55 141 -27L119 62Q110 95 73 99H-73Q-110 95 -119 62Z":"M-128 -29L-85 -67H85L128 -29L71 91H-71Z";ie(n,l,ae(n,0,-65,0,82,"#373a42","#1c1e24","#0a0e14","#1c1d23"),"#06070a",8),n.save(),n.globalAlpha=.32,ie(n,l,ka(n,"hide")),n.restore(),re(n,l,"#a2a7b45e",1.6),re(n,"M-79 -53Q0 -59 79 -53","#e4ebff44",1.5)}else{_r(n,0,4,104,88),Ke(n,0,0,74,"#040407"),Ke(n,0,0,71,ae(n,0,-71,0,71,"#b9bbb9","#25292f","#100f10","#55595d")),Ke(n,0,0,67,ms(n,41,67,"#070809",i?"#523925":"#20232b","#11141a"));for(let l=0;l<6;l++)e1(n,56*Math.sin(l*Fn/3),56*Math.cos(l*Fn/3),6.6)}const o=ae(n,-7,-35,7,22,i?"#ffdf9a":"#f5f9ff","#898a91","#f7f2db","#43444d");a||(Ke(n,0,0,45,o),Ke(n,0,0,41,ae(n,-8,-42,6,42,"#484a52","#08090b","#16171a"))),n.textAlign="center",n.font=i?"italic bold 46px Georgia":"italic 900 40px Arial",n.fillStyle="#030407",n.fillText(t.name[0],0,8),n.fillStyle=o,n.fillText(t.name[0],0,5),re(n,"M-18 14L18 14",e.trim,4),n.restore()}function Sx(n,t,e){ie(n,"M-55 -29L52 -29Q78 28 65 49Q89 79 72 113L88 425L-85 425L-71 131Q-59 111 -71 91Q-77 71 -64 48Z",ae(n,-74,0,73,-12,...e?["#25190f","#523c2f","#705442","#45322a","#251c18"]:["#03050b","#131722","#343946","#191d28","#050713"])),re(n,"M32 -4Q60 54 46 75Q58 94 54 142L68 405",e?"#291707":t.variant===7?"#92b819":t.trim,e?3:10),re(n,"M22 -4Q50 54 36 75Q48 94 44 142L60 405",e?"#ac805d99":"#eeeeea87",e?2:4);for(const i of[23,53,102])n.save(),n.translate(0,i),ie(n,"M-60 6Q-23 -20 31 -4Q-31 -8 -60 17Z","#06081290"),re(n,"M-53 8Q-20 -11 13 -6","#c3c6d033",2),n.restore();n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=ae(n,0,0,0,83,"#02030afc","#010207d9","#03040b83","#04050a11","#03030800"),n.fillRect(-85,-32,170,116),n.restore(),ie(n,"M-57 71Q-26 47 43 60Q-26 53 -57 80Z","#080612a0"),re(n,"M-49 74Q-26 58 5 58","#bdc9de47",1.8),bh(n,.32,"suede")}function Tx(n,t,e,i,s){const r=t.wheel==="yoke",[a,o,l,c]=i?["#24130f","#75442a","#c88955","#f7d2a1"]:r?["#060c16","#2d3e52","#8394a8","#e1f4ff"]:e<1990?["#0d0e13","#39383c","#89847f","#f1debf"]:["#060810","#303742","#778394","#d9e4f2"],h=t.variant===7,d=i?"#b6804e":h?"#cefd38":t.trim,u=!i&&!r&&e>=1990,p=h?"#f4ffa9":c,b=h?"#c0ed19":"#c7d2dd",g=h?"#708714":"#777e8c",m=h?"#252f08":"#21282f",f=(S,v,x,...w)=>zr(n.createRadialGradient(S,v,0,S,v,x),w),y=(S,v=c)=>{re(n,S,"#07050899",2.5),n.setLineDash([2.3,2.5]),re(n,S,v,1.1),n.setLineDash([])};n.lineCap="round";const _="M-20 -74Q18 -99 49 -59L82 16Q96 27 98 40L122 73L43 126L16 93Q-16 74 -28 31Q-38 -16 -20 -74Z";_r(n,-2,-60,51,61),_r(n,-4,43,53,72),n.save(),n.shadowColor="#000e",n.shadowBlur=16,n.shadowOffsetY=8,ie(n,_,a),n.restore(),ie(n,_,ae(n,-22,18,82,-40,a,o,a,o,a));const M=[[31,-70,1.02,.04],[52,-40,1.04,-.15],[64,-7,.95,-.29],[73,22,.81,-.44]];for(let S=3;S>=0;S--){const[v,x,w,C]=M[S];n.save(),n.translate(v,x),n.rotate(C),n.scale(w,w),ie(n,"M-58 -1C-58 -16 -34 -29 -10 -25Q11 -26 24 -15C40 -4 33 17 20 21L-22 31Q-55 26 -58 -1Z",ae(n,0,-25,0,20,l,o,a,"#07070a"),a,1.6),re(n,"M-52 -11Q-38 -26 -12 -24",c,1.4),re(n,"M-48 -7Q-33 -17 -21 -16M-32 -16Q-40 -9 -37 -2","#09070b99",2),re(n,"M-34 -15Q-39 -9 -39 -6","#fff5d966",1);const L="M-22 -16Q-11 -27 9 -20C21 -17 34 -9 32 3Q30 20 18 20Q6 24 -8 31L-33 20Q-29 1 -22 -16Z",I=u&&(S<2||h);if(ie(n,L,I?f(1,-18,42,"#fffef6","#cbd4dc","#7f8794","#3d4147","#0d1117"):f(5,-14,39,l,o,a)),ie(n,L,f(6,-15,31,"#f0f8ff35","#a0b1d40e","#10132100")),re(n,"M-21 -16Q-10 -26 8 -20Q25 -16 30 -5","#fff6e88a",1.25),ie(n,"M-2 12Q9 14 23 9Q15 17 -2 15Z","#0405079c"),re(n,"M5 17Q17 17 23 13","#e4eaff4d",1.4),y("M-19 -8Q-16 -19 -2 -17Q19 -16 25 -5","#eee7d3aa"),i)Ke(n,1,-1,9.5,"#fac48b88"),Ke(n,1,-2,9,"#663818"),Ke(n,1,-2,7.5,ae(n,0,-10,0,5,"#110905","#643d2c"));else if(e<2e3)for(let D=0;D<3;D++)for(let N=0;N<4;N++){const U=-7+N*5,z=-9+D*5+N*.7;Ke(n,U,z+1,1.4,"#dedddd4d"),Ke(n,U,z,1.4,a)}else ie(n,"M-10 -10Q-5 -16 13 -9L18 -2Q18 5 11 6L-4 4Z",ae(n,0,-13,2,6,c,l,o,a),a),re(n,"M-5 -7L10 -4",r?t.accent:d,2.7);n.restore()}if(ie(n,"M-19 -54Q-7 -75 13 -76Q17 -55 34 -48Q32 -25 47 -15Q46 3 58 12Q61 33 92 42L24 90L-16 52Z",ae(n,-15,22,68,-27,a,o,i?l:"#242935",o,a)),y("M10 -70Q14 -52 30 -46Q29 -23 43 -13Q42 4 54 15Q57 33 82 42",i?"#edc898bb":"#b1b5bfb3"),!i){const S=e<1990?c:d;if(u){const v="M-17 -52Q-4 -74 9 -69Q10 -53 29 -44Q28 -21 43 -12Q41 7 54 17Q59 34 83 43L27 82Q-18 50 -17 -52Z";ie(n,v,ae(n,-8,21,57,-27,m,g,b,p,b,g,m)),ie(n,v,ae(n,12,-64,62,55,"#ffffff2b","#eff5ff04","#15170d09","#05080977")),re(n,"M15 -48Q19 -43 26 -42Q25 -22 39 -10Q38 7 51 19Q54 30 64 36","#24242cbf",2.1),re(n,"M10 -45Q15 -38 21 -37Q20 -13 35 -5Q36 13 48 23",c,3.7)}ie(n,"M0 -60Q8 -60 11 -48Q14 -13 44 22L68 42L44 59Q12 26 0 -15Z",ae(n,1,-52,42,60,p,S,S,h?g:a)),re(n,"M18 -42Q23 -4 51 25L69 39",r?t.accent:c,2.4),e>=2e3&&re(n,"M12 -33Q15 6 54 44",a,3)}ie(n,"M16 68Q39 37 75 37Q44 46 32 68Z","#0a060955"),re(n,"M28 53Q43 41 62 39","#fff8e744",1.6);for(const[S,v]of[[12,-50],[23,-17],[38,12]])n.save(),n.translate(S,v),ie(n,"M-8 10Q-1 1 11 0Q-1 4 -8 10Z","#09070c73"),re(n,"M-3 8Q3 3 9 3","#ffeddb3d",1.2),n.restore();const T="M30 79Q4 86 -18 56Q-33 39 -34 19C-46 8 -49 -8 -45 -21Q-52 -39 -40 -56C-33 -66 -14 -66 -10 -54C-7 -46 -12 -38 -10 -29Q-3 -26 -1 -13Q-1 -2 9 8C24 19 35 38 30 79Z";n.save(),n.shadowColor="#030308ef",n.shadowBlur=13,n.shadowOffsetX=9,n.shadowOffsetY=3,ie(n,T,a),n.restore(),n.save(),n.clip(new Path2D(T)),h?(ie(n,T,ae(n,-36,28,24,3,m,g,b,p,b,g,m)),ie(n,T,f(-28,-49,55,p,b,g,b+"00")),ie(n,T,f(-32,-11,38,p+"cf",b+"86",g+"00")),ie(n,"M-47 -30Q-41 -61 -18 -57Q-25 -40 -12 -29Q-31 -34 -47 -30",f(-30,-51,30,p,b,g)),ie(n,"M-50 -18Q-37 -9 -38 2Q-33 29 17 72L-9 88L-57 49Z",ae(n,-38,21,-12,6,a,l,c)),ie(n,"M-21 -38Q-12 -16 -13 -4C-9 16 10 24 13 42L16 64L38 57L7 -67Z",ae(n,-3,19,13,4,b,g,m))):(ie(n,T,ae(n,-36,28,24,3,a,o,l,o,a)),ie(n,T,f(-30,-50,36,l,o,a,a+"00")),ie(n,T,f(-26,-9,33,l,o,a+"00")),ie(n,T,f(-28,7,59,"#15131900","#312f4009","#03050d50")),ie(n,"M-48 -28Q-39 -65 -18 -57Q-23 -38 -11 -29Q-31 -36 -48 -28",f(-34,-49,26,l,o,a))),y("M-43 -26Q-43 -58 -22 -59Q-15 -55 -16 -46L-15 -38"),re(n,"M-42 -21Q-29 -29 -15 -26M-42 -16Q-27 -23 -23 -21M-17 -22L-7 -19",h?"#414e1ea6":a,h?1.5:2.2),re(n,"M-39 -19Q-28 -26 -16 -24M-41 -13Q-34 -18 -26 -18","#ffe9cb66",1.3),ie(n,"M-38 12Q-18 -4 -11 1L-5 5Q-18 4 -34 20Z","#07050788"),re(n,"M-36 18Q-24 5 -11 5M-23 25Q-14 16 -5 15","#e7f5ff55",1.5),y("M-39 -9Q-38 5 -30 11Q-28 30 -15 44Q-2 63 21 68","#eadfce99"),re(n,"M-12 -36Q-15 -24 -5 -19Q-5 0 9 14Q29 33 20 53",h?"#454c1477":"#120d13aa",2),re(n,"M-8 -8Q-4 10 8 16Q22 30 18 43","#e2eaff55",1.25),n.restore(),re(n,"M-45 -21Q-52 -39 -40 -56C-33 -66 -14 -66 -10 -54","#fff7edd4",1.5),re(n,"M-45 -21Q-50 0 -36 15","#fbffef77",1.6),n.save(),n.translate(63,84),n.rotate(-.56);const E="M-61 -13Q-23 -26 53 -18Q62 -5 59 36Q1 43 -57 35Q-65 18 -61 -13Z";if(_r(n,-2,27,82,37),_r(n,0,-11,64,28),ie(n,E,ae(n,-58,0,59,0,a,o,c,o,a),"#06080f",3),ie(n,"M-60 -6Q-5 -16 56 -9L56 18Q0 27 -59 24Z",ae(n,-59,0,56,0,a,o,a),a,2.2),ie(n,"M-27 -11Q-38 3 -28 23L-36 22Q-46 3 -33 -11Z","#060812ab"),re(n,"M-28 -10Q-36 3 -27 22","#fff6db73",1.2),y("M-22 -7Q-29 2 -23 18","#faf0d488"),re(n,"M-53 29Q0 34 52 26",d,5),ie(n,E,ae(n,-56,0,57,0,"#02030ca3","#00000000","#e5efff14","#01020519","#04050ca4")),re(n,"M-48 35Q2 42 55 34","#080912b3",2.6),re(n,"M-55 -8Q-8 -15 53 -11","#eef1f578",1.5),y("M-54 20Q3 23 52 15","#ffe7d68c"),i)e1(n,12,4,9),n.setLineDash([3,2]),re(n,"M-45 -2L40 -4M-45 17L40 14","#ffedaf99",1.5),n.setLineDash([]);else for(let S=0;S<3;S++)re(n,"M-7 -3L-17 10",S===2?d:r?t.accent:c,6),n.translate(10,0);n.restore(),s&&u&&(n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=ae(n,4,-82,36,95,"#0611201d",h?"#050d1c54":"#050d1c25",h?"#03081c7a":"#03081c3e"),n.fillRect(-84,-122,241,297),n.restore()),bh(n,i?.4:h?.27:.38,i?"hide":"suede")}function Ex(n){const t=document.createElement("canvas");t.width=t.height=192;const e=t.getContext("2d");e.translate(96,96),e.scale(.24,.24),n(e),e.globalCompositeOperation="source-in",e.fillStyle="#01040b",e.fillRect(-400,-400,800,800);const i=document.createElement("canvas");i.width=i.height=192;const s=i.getContext("2d");s.globalAlpha=.036;for(let r=0;r<24;r++){const a=8*Math.sqrt(r/24);s.drawImage(t,a*Math.cos(r*2.4),a*Math.sin(r*2.4))}return i}let pc;function Rx(n){const t=zr(n.createConicGradient(0,0,0),["#afc3da00","#a0c8ff00","#ffffff00","#afccec00","#d4dbec00","#d1e9f63e","#c7dfff00","#d7e5f07a","#ebf8ee00"]);xe(n,329,t,37,-Fn,0),xe(n,325,t,22,-Fn,0);const e=ae(n,30,0,311,0,"#fcf8ee00","#fff5de17","#f7fbff5b","#ffeaca03","#ffeaca00");xe(n,333,e,10,-.5*Fn,0),xe(n,345,e,3,-.5*Fn,0)}class Ax{constructor(t,e){P(this,"round");P(this,"hoop");P(this,"shade");P(this,"glove");P(this,"sleeve");P(this,"grip");this.round=e.wheel!=="yoke"&&e.wheel!=="wood",this.grip=e.wheel==="yoke"?.24:.32,this.hoop=wo(-354,-354,708,708,a=>{wx(a,t,e),_x(a,e),bh(a,.21)});const i=e.wheel==="wood"||t.year<1980;this.shade=Ex(this.hoop);let s,r=!1;this.glove=(a,o)=>{(!s||r!==o)&&(r=o,s=wo(-88,-124,245,300,l=>Tx(l,e,t.year,i,o))),s(a)},this.sleeve=wo(-89,-33,178,467,a=>Sx(a,e,i))}draw(t,e){const i=.65*Math.tanh(e.wheel/.65);t.save(),t.translate(-4,14),t.rotate(i),t.globalAlpha=e.night?.64:.5,t.globalCompositeOperation="source-atop",t.drawImage(this.shade,-400,-400,800,800),t.restore(),t.save(),t.rotate(i),this.hoop(t),t.restore(),this.round&&!e.night&&(pc??(pc=wo(-351,-351,702,351,Rx)),t.save(),t.globalAlpha=e.weather===0?.49:.21,pc(t),t.restore());for(const s of[-1,1]){const r=s===-1?e.reach:0,a=i*s-this.grip,o=r*(1-r),l=Math.cos(a)*kn*(1-r)+418*r+190*o,c=Math.sin(a)*kn*(1-r)+248*r-168*o,h=(a*.79+.1)*(1-r)+.33*r+.38*o,d=63*Math.cos(h)-84*Math.sin(h),u=63*Math.sin(h)+84*Math.cos(h);t.save(),t.scale(s,1),t.translate(l,c),t.save(),t.translate(d,u),t.rotate(-Math.atan2(570-l-d,392-c-u)),this.sleeve(t),t.restore(),t.rotate(h),this.glove(t,e.night),t.restore()}}}function Cx(){const n=document.createElement("canvas");n.width=128,n.height=32;const t=n.getContext("2d");for(let e=0;e<4;e++){const i=e===3;t.save(),t.translate(16+e*32,16),t.rotate([.08,-.25,.36,-.58][e]);const s=t.createLinearGradient(0,-13,0,13);s.addColorStop(0,i?"#f8ffffce":"#060d27bd"),s.addColorStop(.52,i?"#badbff9c":"#0a2d411d"),s.addColorStop(.83,"#a0d5ffbd"),s.addColorStop(1,"#f3faffff"),t.fillStyle=s,t.beginPath(),e===1?(t.moveTo(-2,-15),t.bezierCurveTo(-5,-4,-13,10,0,13),t.bezierCurveTo(12,12,7,-5,-2,-15)):t.ellipse(0,0,e===2?9:12,13,0,0,Math.PI*2),t.closePath(),t.shadowBlur=2.4,t.shadowColor="#01071ed8",t.fill(),t.shadowBlur=0,t.strokeStyle="#a4c8e976",t.lineWidth=1.1,t.stroke(),t.beginPath(),t.ellipse(e===1?-2:-4.5,-6,1.5,3.1,.62,0,Math.PI*2),t.fillStyle="#f9ffffeb",t.fill(),t.restore()}return n}function pf(n,t,e,i,s,r,a){n.save(),n.translate(t,e),n.rotate(s),n.scale(r,r);const o=-i/r,l=(c,h)=>{n.strokeStyle=c,n.lineWidth=h,n.stroke()};n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(0,0),n.lineTo(o*.14,7),n.lineTo(o*.46,10),n.lineTo(o*.55,2),l("#080b11",9),l(a?"#283442":"#475668",5),l("#151e29",2.5),n.beginPath(),n.moveTo(o,1),n.quadraticCurveTo(o*.55,-5,o*.12,1),l("#00071368",10),l("#070a0f",6),n.beginPath(),n.moveTo(o*.96,-1),n.quadraticCurveTo(o*.55,-7,o*.16,-1),l(a?"#52647b":"#8192a0",1.45),n.beginPath(),n.moveTo(o*.59,-2),n.lineTo(o*.51,-2),l("#090f18",12),l("#283345",6),n.restore()}class Lx{constructor(t){P(this,"spec");P(this,"beads",[]);P(this,"atlas");P(this,"phase",0);P(this,"weather",-1);P(this,"single");P(this,"seed");this.spec=t,this.single=t.wheel==="yoke"||t.wheel==="gt"&&t.variant%3===1,this.seed=17+t.variant}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}seedBead(t,e){t.x=this.random(),t.y=this.random(),t.size=3.5+this.random()**3*(e?8:11),t.life=1+this.random()*4,t.kind=e&&this.random()>.42?3:Math.floor(this.random()*3)}draw(t,e,i,s){if(this.spec.open||e.glassBase<=0)return;const r=e.glassBase,a=Math.min(i*.86,s)/900,o=e.weather===2,l=e.weather!==0,c=Math.min(1.4,e.speed/40),h=e.reduced?0:Math.min(e.dt,.18);if(e.weather!==this.weather&&(this.weather=e.weather,this.phase=0,l)){for(this.atlas??(this.atlas=Cx());this.beads.length<290;)this.beads.push({x:0,y:0,size:0,life:0,kind:0});for(const M of this.beads)this.seedBead(M,o)}const d=r+14*a,u=r*.93,p=i*.5+(this.single?0:u*.68),b=p-u*.89,g=Math.min(.18,38*a/u),m=this.single?Math.PI-g:1.68,f=M=>g+(m-g)*(.5-.5*Math.cos(Math.min(1,M)*Math.PI*2)),y=this.phase;l&&!e.reduced?this.phase=(y+h*(.72+c*.21))%(o?2.1:1.36):this.phase=0;const _=f(this.phase);if(l){if(!e.reduced){const v=(x,w)=>{t.save(),t.translate(x,d);const C=(I,D,N,U,z)=>{t.beginPath(),t.arc(0,0,I,Math.PI+D,Math.PI+N),t.strokeStyle=o?"#ddebff":"#abcdf7",t.globalAlpha=U,t.lineWidth=a*z,t.stroke()};C(w,g,m,o?.16:.072,o?8:4),C(w+3*a,g,m,.125,1.2);const A=this.phase<.5?-1:1,L=Math.min(1,Math.abs(_-g)*3,Math.abs(m-_)*4);if(L>.01)for(const I of[.39,.61,.77,.82,.92]){const D=Math.max(g,Math.min(m,_+A*(1.07-I)*.65));C(w*I,Math.min(_,D),Math.max(_,D),.105*L,1.6)}t.restore()};this.single||v(b,u*.86),v(p,u)}const M=f(y),R=(e.reduced||this.phase<y?g:Math.min(M,_))-.008,T=(e.reduced?g:y<.5&&this.phase>=.5?m:Math.max(_,M))+.008,E=(v,x,w)=>{const C=v*v+x*x;if(C>w*w||C<.0144*w*w)return!1;const A=Math.atan2(x,v);return A>=R&&A<=T};t.save();const S=e.reduced?100:o?175:this.beads.length;for(let v=0;v<S;v++){const x=this.beads[v];if(x.life<=0){if(h===0||(x.life+=h,x.life<=0))continue;this.seedBead(x,o)}if(x.life-=h,x.life<=0)continue;const w=h*(x.size/14)**3;if(x.y+=w*(.13-c*.42),x.x+=w*c*(x.x-.5)*.35,x.y<0||x.y>1||x.x<0||x.x>1){x.life=0;continue}const C=x.x*i,A=d-x.y*r;if(E(p-C,A,u)||!this.single&&E(b-C,A,u*.86)){x.life=-.21;continue}const L=x.size*a,I=Math.min(1,Math.abs(x.x-.5)*2.8+Math.abs(x.y-.54));if(t.globalAlpha=Math.min(1,x.life*5)*(.3+I*.49),!o&&c>.42&&x.size>10&&!e.reduced){const D=L*c*.54;t.strokeStyle="#c3ddff46",t.lineWidth=.13*L,t.beginPath(),t.moveTo(C,d-A),t.lineTo(C-D*(x.x-.5),d-A+D),t.stroke()}t.drawImage(this.atlas,x.kind*32,0,32,32,C-L/2,d-A-L/2,L,L)}t.restore()}this.single||pf(t,b,d,u*.86,_,a,e.night),pf(t,p,d,u,_,a,e.night)}}function n1(n,t){const e=t?.column;e&&(n.translate(e.x,e.y),n.scale(e.scale,e.scale))}function Me(n,t,e,i,s,r,a,o=.345,l="#11151c",c=!1){return{variant:n,dash:t,dials:e,wheel:i,accent:s,trim:r,face:l,eye:a,side:o,open:c}}const y0={shiden:Me(0,"box","twin","sport","#ffb350","#a87747",1.224),fuji:Me(1,"box","retro","tour","#a9fba7","#755649",1.285,.37),kiri:Me(2,"box","centre","sport","#f8e3a7","#f47439",1.188,.322),nagi:Me(3,"wrap","retro","gt","#68fdd1","#59879e",1.118,.31),anzu:Me(4,"box","twin","sport","#ffd77e","#bdbabd",1.243,.286,"#e8debd"),yoimi:Me(5,"wrap","retro","tour","#95ffc7","#906d4e",1.26,.37),hakurei:Me(6,"wrap","twin","gt","#ff8053","#a4afbe",1.19,.351,"#deddd1"),kagero:Me(7,"wrap","twin","sport","#ffad48","#ae5732",1.203,.357),homura:Me(8,"curve","centre","sport","#ff9946","#cc703f",1.168,.354),wakaba:Me(9,"box","centre","gt","#ff693d","#d52531",1.242,.309,"#efefdf"),ibuki:Me(10,"wrap","twin","gt","#ff5743","#527fb1",1.237,.361),akari:Me(11,"curve","retro","sport","#ff8e28","#a7b1bf",1.095,.365,"#151412",!0),seto:Me(12,"box","twin","tour","#bce8fc","#7494a4",1.317,.372),enrai:Me(13,"alloy","centre","gt","#ffc666","#d9d7c8",1.175,.349),momo:Me(14,"curve","twin","sport","#ff763e","#d05e34",1.243,.317,"#d7deda"),reika:Me(15,"alloy","centre","sport","#b6efff","#b35240",1.091,.365,"#111720",!0),sora:Me(16,"curve","arc","tour","#82c8ff","#ae9175",1.259,.372),hayate:Me(17,"wrap","race","gt","#ffd850","#bad84b",1.211,.334),tsuki:Me(18,"alloy","arc","tour","#9fedff","#93a8b8",1.154,.355),guren:Me(19,"curve","race","gt","#ff5139","#da2423",1.191,.356),aerolithe:Me(20,"heritage","classic","wood","#facb71","#9b6d40",1.265,.294,"#e7cf9e"),firebird:Me(21,"alloy","classic","gt","#ffd997","#de4337",1.284,0,"#181613"),marzal:Me(22,"alloy","twin","wood","#ffd183","#d9c292",1.092,.297),rx500:Me(23,"box","centre","sport","#ffa635","#fb9731",1.014,.302),hpx:Me(24,"wing","retro","gt","#a0d4fc","#9b4543",1.013,.3),blitzen:Me(25,"heritage","classic","wood","#ffde92","#a86038",1.354,.25,"#eddab1",!0),s76:Me(26,"heritage","classic","wood","#ffc47b","#b3311c",1.545,.264,"#211c18",!0),t35:Me(27,"alloy","classic","wood","#e3eafb","#5793af",1.216,.151,"#eeeada",!0),ssk:Me(28,"heritage","classic","wood","#ffd689","#926140",1.328,.264,"#131517",!0),blower:Me(29,"heritage","classic","wood","#dfefab","#477161",1.448,.263,"#eae9d0",!0),lumen:Me(30,"wing","arc","yoke","#6fffe0","#42bda7",1.134,.217),altair:Me(31,"alloy","race","gt","#ff8054","#f73933",1.103,.282),astra:Me(32,"wing","race","yoke","#cbf4ff","#9daccc",1.105,.21),halo:Me(33,"curve","arc","yoke","#ffaf45","#ff9a21",1.139,.281),zenith:Me(34,"wing","arc","yoke","#c7a1ff","#8866da",1.117,0)};function i1(n){return y0[n.id]??y0.kagero}function s1(n,t){const e=i1(n),i=n.year<1935?.52:.04,s=n.year<1935?.18:n.year>=2027?.64:n.id==="firebird"?1.31:n.id==="homura"?1.15:.12-t;return{seat:e,z:i,near:i+s}}function Rt(n,t,e,i,s,...r){const a=n.createLinearGradient(t,e,i,s);return r.forEach((o,l)=>a.addColorStop(l/(r.length-1),o)),a}function le(n,t,e,i,s=1){const r=new Path2D(t);n.fillStyle=e,n.fill(r),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke(r))}function St(n,t,e,i=1){n.strokeStyle=e,n.lineWidth=i,n.stroke(new Path2D(t))}function me(n,t,e,i,s,r,a,o,l=1){n.beginPath(),n.roundRect(t,e,i,s,r),n.fillStyle=a,n.fill(),o&&(n.strokeStyle=o,n.lineWidth=l,n.stroke())}const Be="#07080d",Xe="#020307",Mi="#737e8e";let mc;function Px(n){if(mc)return n.createPattern(mc,"repeat");const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createImageData(128,128);let s=16347;const r=new Uint8Array(16384);for(let a=0;a<r.length;a++)s=s*48271%2147483647,r[a]=s>>>23;for(let a=0;a<r.length;a++){const o=r[a]-r[a+128&16383]+.55*(r[a+1&16383]-r[a+129&16383]);i.data[4*a]=i.data[4*a+1]=i.data[4*a+2]=o>0?206:0,i.data[4*a+3]=Math.abs(o)*(o>0?.053:.164)}return e.putImageData(i,0,0),mc=t,n.createPattern(t,"repeat")}function ri(n,t,e,i,s,r){n.save(),n.translate(t,e),n.scale(i,s);const a=n.createRadialGradient(0,0,.09,0,0,1);a.addColorStop(0,r),a.addColorStop(1,r.slice(0,7)+"00"),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function mf(n,t,e,i,s,r){n.save(),n.transform(1,s,.56,1,t,e);const a=r?2:6;me(n,-i/2,-8,i,16,a,"#111720","#91a6c04d",1.7),me(n,-i/2+3,-6,i-6,11,a,"#05080d");for(let o=-i/2+9;o<i/2-5;o+=10)St(n,`M${o} -5l1 8`,"#3a4450",1.9);St(n,`M${-i/2+5} 0h${i-10}`,"#232935",1.8),St(n,`M${-i/2+4} 6h${i-8}`,"#95aac350",1.3),n.restore()}function ye(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fillStyle=s,n.fill()}function ml(n,t,e){ye(n,t,e,6,Xe),ye(n,t,e,5,Rt(n,t-3,e-4,t+4,e+2,"#c9d4e0","#344154","#8f9bad")),St(n,`M${t-2} ${e-2}l4 4`,Be,2)}function Ix(n,t,e,i){n.save(),n.translate(452,-57),n.transform(1,.022,-.08,1,0,0);const s=e?i<1995?"#ffba72":t.accent:"#dddeda";le(n,"M0 2L200 0L210 76H1Z",Rt(n,0,0,0,65,"#10131a","#030306","#101826"),"#080a0e",5),St(n,"M4 0L196 -1","#78879d61",2);const a=["M-1 -6Q12 0 -1 6Z M-5 -4L-14 -1 M-5 0L-14 3 M-5 4L-14 7 M-9 -6Q-12 -2 -9 0T-9 7","M-12 -7H12V6H-12Z M-5 4Q-2 1 -5 -1L-5 -4 M0 4Q3 1 0 -1L0 -4 M5 4Q8 1 5 -1L5 -4","M-5 6L-8 -5Q0 -8 8 -5L5 6Z M-15 0H-10 M10 0H15 M0 -9V-13 M-12 -10L-8 -8 M12 -10L8 -8","M-10 1L-7 -6L7 -6L10 1V5H-10Z M-8 5V9 M8 5V9 M-6 1H-4M6 1H4"];for(let o=0;o<4;o++)n.save(),n.translate(27+o*48,26),me(n,-23,-24,46,70,6,"#020305","#232530",1.6),me(n,-20,-22,40,57,5,Rt(n,-18,-22,-9,31,"#586372","#2b3341","#171d28","#0e1118","#1a202c")),St(n,"M-17 -19L17 -19","#b7cce55e",1.4),o===3&&i<1990?ml(n,0,1):(n.globalAlpha=.86,St(n,a[o],s,1.7),me(n,-7,13,14,3,1,o===0&&e?"#ffbc64":"#06070a")),n.restore();n.restore()}function kx(n,t,e,i){n.save(),n.translate(-525,-29),n.transform(1,-.026,.09,1,0,0);const s=i?e<1990?"#ffbc69":t.accent:"#cbd0d7";if(me(n,-112,-31,230,75,9,Be,"#394454",3),me(n,-107,-27,219,59,7,"#080c11","#232933",1.5),e<1990){for(let r=0;r<22;r++)me(n,-93+r*9,-14,4,r%5===0?13:8,1,r<11?"#5ea6df":"#ed6d54");me(n,-97,3,197,6,2,"#020407","#292e39",1.6),me(n,-31,-3,21,19,4,Rt(n,0,-3,0,14,"#c2c5c8","#191b23","#343945"))}else{me(n,-63,-19,124,37,3,"#080f14","#28313a",1),n.fillStyle=s,n.textAlign="center",n.font="600 19px monospace",n.fillText("22.0°",-21,8),n.font="600 12px Arial",n.fillText("AUTO",34,5);for(let r=0;r<2;r++){const a=r?85:-86;ye(n,a,0,22,Rt(n,a-10,-21,a+8,23,"#d5dce4","#131d2f","#82909d","#1c222a")),ye(n,a,0,19,Rt(n,a-19,-19,a+13,18,"#455061","#0a0e15","#10131c")),ye(n,a,0,14,"#151b25"),St(n,`M${a+2} -10l2 -7`,s,2.8)}}n.restore()}function gc(n,t,e,i,s,r){n.save(),n.translate(t,e);const a=s?155:243;n.transform(1,s?.035:-.04,s?-.2:.16,1,0,0),ri(n,3,14,a*.72,94,"#010309df");const o=Rt(n,0,-64,0,64,"#85929e","#303540","#10151c","#454852"),l=i.dash==="alloy"?Mi:"#2f3640",c=h=>{for(let d=-2;d<=2;d++)me(n,h*d*.18-2,-43,4,87,1,"#222b35");for(let d=-36;d<=36;d+=12)me(n,-h/2,d,h,7,1,Rt(n,0,d,0,d+7,"#69798a","#2b3440","#1d222d","#05070a"));me(n,-h/2,-47,h,94,4,Rt(n,0,-47,0,46,"#01030ad6","#0103080a","#01020503","#01030a58")),me(n,-20,-8,40,12,4,Rt(n,0,-7,0,5,l,"#0d1018"),Xe,2),me(n,-16,-5,32,4,1,Rt(n,-16,0,16,0,Mi,"#f3f8ff",Mi))};if(r)for(const h of s?[0]:[-63,63]){if(n.save(),n.translate(h,0),ye(n,0,0,61,Xe),ye(n,0,-1,58,o),ye(n,0,0,55,Rt(n,-48,-19,46,31,Mi,"#13161d","#a2b3c4","#f6f6f9","#393e4b")),ye(n,0,0,52,Be),ye(n,0,-1,50,Rt(n,0,-50,0,49,"#020409","#0b1018","#242e3c","#373f4a")),ye(n,0,0,47,Xe),n.beginPath(),n.arc(0,0,46,0,Math.PI*2),n.clip(),n.rotate(s?-.17:.06),i.dash==="alloy"||i.dials==="race"){for(let d=0;d<6;d++)n.rotate(Math.PI/3),le(n,"M7 -3Q30 -6 48 -22L51 -6Q24 1 8 3Z",Rt(n,26,-15,31,3,Mi,"#3d4755","#11141d"),Xe),St(n,"M12 -4 Q30 -7 43 -18","#b8cddd8c",2);ye(n,0,0,14,o),ye(n,0,0,10,Xe),me(n,-8,-2,16,4,1,i.trim)}else c(114);n.restore()}else{const h=i.dash==="box"?6:18;me(n,-a/2-8,-60,a+16,120,h+5,o,Xe,3),me(n,-a/2,-51,a,102,h,"#04060b","#080a10",3);for(let d=0;d<(s?1:2);d++)n.save(),n.translate(s?0:a*(d-.5)/2,0),c(s?a-9:a/2-10),n.restore();if(s||me(n,-5,-55,10,110,1,Rt(n,-5,0,5,0,l,Be)),s){me(n,87,-42,20,84,7,Be,"#384352",2),me(n,91,-33,12,66,3,Rt(n,0,-32,0,34,Xe,Mi,Xe));for(let d=-28;d<=28;d+=7)me(n,91,d,12,3,1,d===0?"#dbe4ec":Xe)}}n.restore()}const el=n=>[3,7,8,12,13,14].includes(n.variant),r1=n=>n.dials==="classic"&&(n.open||n.dash==="heritage"),a1=-463,o1=-173,xh=n=>Math.PI*(.81+1.38*n);function pa(n){return n.variant===7||n.variant===8?5:n.wheel==="gt"&&n.variant<20||n.variant===0?3:0}const l1=[[-631,-156,.755],[-531,-162,.825],[-427,-163,.765],[-530,-251,.57],[-446,-252,.59]];function Dx(n,t,e){const[i,s,r]=l1[t];n.save(),n.translate(i,s),n.scale(r*.941,r),ye(n,-6,5,66,"#010204d9"),ye(n,0,0,63,Rt(n,-47,-53,53,52,"#202125","#777873","#2e2e30","#08090d","#3f4045","#605951","#141414")),ye(n,0,0,60,Rt(n,0,-60,0,60,"#222327","#030406","#181618")),ye(n,0,0,54,"#020202"),ye(n,0,0,52,Rt(n,0,-53,0,54,"#08070a","#17110e","#0a0806","#050403")),ri(n,0,-13,55,36,"#bd461217");const a="#ffa551";n.textAlign="center",n.textBaseline="middle",n.font="bold 12px Arial";for(let o=0;o<=25;o++){const l=xh(o/25),c=Math.cos(l),h=Math.sin(l),d=o%5===0,u=o>=23?"#ff4f13":o%5===0?a:"#d87825",p=d?10:5;St(n,`M${c*48} ${h*48}l${-c*p} ${-h*p}`,u,d?2.8:1.6),d&&(n.fillStyle=u,n.fillText(String(o/2.5),c*29,h*29))}n.fillStyle=a,n.font="bold 11px Arial",n.fillText(e,0,28,45),St(n,"M-16 36H16","#b74c1d",1.35),le(n,"M-49 -9Q-38 -59 5 -51Q37 -49 50 -14Q10 -30 -49 -9",Rt(n,0,-51,0,-11,"#bbc5db26","#ffffff02")),n.restore()}function c1(n,t){const e=Math.max(.37,Math.min(1,(t*.456-312)/384));n.translate(-312,-175),n.scale(e,e),n.translate(312,175)}function Ux(n,t,e){const i=pa(t),s=i===5?"M-691 -90Q-686 -206 -647 -220L-555 -283Q-539 -295 -512 -295L-446 -295Q-397 -293 -389 -250L-356 -175L-346 -87Z":"M-694 -88L-676 -189Q-670 -217 -633 -220L-412 -229Q-370 -228 -363 -194L-347 -93Z";le(n,s,Rt(n,-710,-220,-397,-120,"#282825","#3e3e3c","#141518","#08090b","#161618"),Xe,7),le(n,s,e),St(n,s,Rt(n,-637,-288,-617,-124,"#7c8185","#3c3b3c","#191b1d","#07080a"),2.8),ri(n,-514,-176,214,140,"#000104e6"),me(n,-676,-208,317,109,26,"#080707","#292827",3);const r=["OIL",el(t)?"BOOST":"VAC","TPS","BRAKE","INJ"];for(let a=0;a<i;a++)Dx(n,a,r[a]);for(const a of[-665,-371])ml(n,a,-112)}function h1(n,t,e,i,s){n.save(),n.translate(t,e);const r=r1(s),a=[Be,Mi,"#f5fbff","#262d33","#7c8b9d","#20262e","#99afc3"],o=Rt(n,-39,-46,44,48,...r&&s.variant!==27?["#34221c","#af824e","#fff1da","#392820","#947451","#ffe5aa","#635344"]:a);ye(n,0,4,64,"#000711a8"),ye(n,0,0,62,Be),ye(n,0,0,59,o),ye(n,0,0,54,Xe);const l=r&&[25,27,29].includes(s.variant),c=l?"#261b10":r?"#ffe5ac":s.accent;ye(n,0,0,51,l?Rt(n,0,-49,0,52,"#5c4227","#dbc599","#ffe3ad","#a69072"):Rt(n,0,-49,0,52,"#020203",r?"#312c27":"#1c232e","#06070a"));for(let h=0;h<=24;h++){const d=xh(h/24),u=h%4?5:10;St(n,`M${Math.cos(d)*46} ${Math.sin(d)*46}l${-Math.cos(d)*u} ${-Math.sin(d)*u}`,!r&&h>20?"#ff4234":c,h%4?1.6:2.6)}n.font=r?"700 12px Georgia":"bold 12px Arial",n.textAlign="center",n.fillStyle=c,n.fillText(i,0,25,60),r||(n.font="bold 11px Arial",n.fillText("0",-31,15),n.fillText("1",29,15)),le(n,"M-46 -7Q-33 -54 10 -48Q36 -42 45 -18Q23 -29 -46 -7",Rt(n,0,-48,0,-12,"#a8b7f628","#ffffff04")),n.restore()}function pr(n,t,e,i,s){n.save(),n.translate(t,e),n.rotate(xh(Math.max(0,Math.min(1,i)))),n.beginPath(),n.moveTo(-10,-3),n.lineTo(44,-.9),n.lineTo(44,.9),n.lineTo(-10,3),n.closePath(),n.strokeStyle="#04030a99",n.lineWidth=2.5,n.stroke(),n.fillStyle=s?"#df592f":"#ff4e34",n.fill(),ye(n,0,0,6,Be),ye(n,0,0,3,s?"#c5a36c":Mi),n.restore()}function Nx(n,t,e,i=1600){const s=pa(t);if(s){n.save(),c1(n,i);const r=Math.max(0,Math.min(1,e.rpm/7400));for(let a=0;a<s;a++){const[o,l,c]=l1[a];let h=e.throttle;a===0&&(h=Math.min(.94,Math.sqrt(r)*1.1)),a===1&&(h=el(t)?e.boost:(1-e.throttle)*Math.min(1,r*5)),a===3&&(h=e.brake),a===4&&(h=r*(.08+.92*e.throttle)),n.save(),n.translate(o,l),n.scale(c*.941,c),pr(n,0,0,h,!1),n.restore()}n.restore()}else if(r1(t)){const r=Math.min(1,e.rpm/5100);pr(n,-429,-147,Math.sqrt(r)*.91,!0),pr(n,-569,-123,e.throttle,!0),pr(n,429,-147,t.variant===29?e.boost:(1-e.throttle)*Math.min(1,e.rpm/1350),!0),pr(n,569,-123,e.brake,!0)}else el(t)&&pr(n,a1,o1,e.boost,!1)}function Fx(n,t,e){n.save();const i=t.dash==="heritage",s=i?Rt(n,-400,-270,-360,25,"#33231b","#815033","#44281b","#2e1913","#63361d"):Rt(n,0,-274,16,26,"#9ca1a3","#3e4950","#909794","#5d625f","#232e3c");if(me(n,-e,-246,e*2,860,32,s),i)for(let r=0;r<200;r++){const a=r*1.6-248;St(n,`M-1050 ${a} q270 ${Math.sin(r*.21)*16} 490 0 t510 0 t450 0 t660 0`,r%4?"#2509024d":"#ffb77437",.9+r%5*.21)}else for(let r=0;r<16;r++)for(let a=-38;a<38;a++)n.beginPath(),n.arc(a*27+r%2*13,20*r-231,13,0,4.8),n.strokeStyle="#e8fdff29",n.lineWidth=1.4,n.stroke();for(const r of[-1,1]){for(const a of[0,1]){const o=r*(429+a*140),l=-147+a*24;h1(n,o,l,r<0?a?"GAS":"OIL":a?"BRAKE":t.variant===29?"BOOST":"VAC",t)}for(let a=0;a<5;a++)ml(n,r*(326+a*123),-223);for(let a=0;a<3;a++){const o=(405+a*64)*r;ye(n,o,-17,23,"#100c0990"),ye(n,o,-23,20,Rt(n,o-15,-32,o+12,-7,Mi,"#fff6e5",Be,"#ebaf79",Mi)),ye(n,o,-23,15,Be),me(n,o-6,-45,12,29,4,Rt(n,o-6,0,o+6,0,"#754927","#fff1cf","#966438"),Xe,2)}}me(n,-e,-242,e*2,234,0,Rt(n,0,-242,0,-10,"#100802a8","#ffdfb012","#ffdfb000","#17090066")),me(n,-e,-251,e*2,15,3,Rt(n,0,-251,0,-236,"#312521","#ffecd1","#645645",Xe)),n.restore()}function Ox(n,t,e,i,s,r){const a=t-s*2,o=`M0 ${e+6}Q${t*.51} ${e-15} ${t*.81} ${e+9}L${t} ${e+17}`,l=o+"V-20H0Z";St(n,o,"#020303d9",17),St(n,o,"#434751",9),le(n,l,Rt(n,0,0,0,e,"#060609","#111114","#191a1c","#0b0b0d","#070709"),Xe,4),n.save(),n.clip(new Path2D(l)),ri(n,t*.57,e*.8,t*.31,e*.71,r?"#b2b7cc11":"#d6dfe818"),n.globalAlpha=.67,le(n,l,i),n.restore();for(const h of[!1,!0]){n.save(),n.translate(s+a*(h?.58:.25),e),n.scale(a/1590,1);const d=h?"M10 -161L-7 -27Q-8 -14 8 -13L279 -6Q301 -5 308 -22L377 -161Z":"M-483 -159L-415 -38Q-407 -22 -398 -22L-14 -15Q-2 -14 -8 -34L-33 -159Z";St(n,d,"#010103a8",15),le(n,d,Rt(n,0,-117,0,-10,"#101013","#0c0c0f","#060607","#131418"),Xe,5),le(n,d,i),St(n,d,"#4142496a",2.3);const u=h?66:-71;me(n,u-38,-51,76,27,11,"#060609","#141519",1.8),me(n,u-25,-47,50,16,6,Rt(n,0,-47,0,-31,"#27292e","#101115","#030306")),n.restore()}n.save(),n.translate(s+a*.16,e);const c="M-118 -8H107L131 30Q138 50 118 50L-84 45Q-99 40 -118 -8Z";n.clip(new Path2D(c)),n.fillStyle="#25282a29",n.fillRect(-118,-8,252,61);for(let h=0;h<10;h++)n.setLineDash([2.45,2.1]),St(n,`M${-120+h%2*2} ${3+h*4.8}h260`,"#07080cda",4.5-h*.23);n.restore()}function zx(n,t,e,i,s,r){const{rake:a,thickness:o,lip:l}=t,c=Math.min(38,o*.235);n.save(),n.lineJoin="round",n.lineCap="round";const h=Math.min(147,o*1.06),d=h*a,u=`M${d} ${-h} C${d*.49} ${-h*.54} 13 -42 73 -27 C253 -3 411 36 1100 130`,p=u+" V171 C411 77 253 38 73 14 Q-4 0 -14 -4Z";le(n,p,Rt(n,0,-98,0,26,"#06080c","#16191e","#090d12","#020408")),n.save(),n.clip(new Path2D(p)),le(n,p,r),St(n,u,"#020409",17),n.translate(0,8),St(n,u,Rt(n,0,0,220,0,"#292e36","#56606a","#222832"),1.8),n.restore();const b=o*.068,g=`M${d-b} ${-h} L${-b} -5`;St(n,g,Rt(n,0,-h,0,-5,"#03050800","#030508","#040608"),8),St(n,g,Rt(n,0,-h,0,-5,"#8b96aa00","#8b96aa56","#8b96aa12"),1.6),n.save();const m=l/140,f=`M-14 -4 C-1 20 ${39*m} 32 ${81*m} 51 Q${121*m} 68 ${129*m} 103 Q${149*m} 172 ${132*m} 295 L${117*m} 4096`,y="M-14 -4 Q22 -18 73 -11 C253 13 411 52 1100 146",_=f+" H1100 V146 C411 52 253 13 73 -11 Q22 -18 -14 -4Z";for(const S of[44,30,20])St(n,f,"#02030932",S);le(n,_,Rt(n,0,0,-45,235,"#151921","#333942","#13171e","#0b0d12","#16181f","#090b12")),n.save(),n.clip(new Path2D(_));const M="M-31 14 Q33 18 107 34 Q346 87 1100 197";le(n,M+" V-90 H-31Z",Rt(n,0,-19,-9,44,s?"#232937":"#444c57",s?"#333d4c":"#59636e","#222730","#080b10")),St(n,M,"#020306",8),n.translate(0,-5),St(n,M,s?"#8d9eb557":"#ccd4dd6b",1.7),n.translate(0,5),St(n,y,"#05060a",7),St(n,y,"#15181c",3),le(n,_,r),ri(n,104,84,162,146,"#010307da"),n.scale(m,1);const R="M79 120 Q154 122 232 145 L920 330";St(n,R,"#020309",10),St(n,R,s?"#414a5b":"#626b73",2),e.year>=1985&&(n.save(),n.setLineDash([6,5]),n.translate(0,11),n.globalAlpha=.63,St(n,R,i.trim,1.8),n.restore()),St(n,"M105 178 Q246 187 504 260","#06080d",32),St(n,"M105 175 Q246 184 504 257",Rt(n,105,0,443,0,"#08090d","#444a53","#181b21"),16),n.restore(),St(n,f,Rt(n,0,0,86,113,"#080a0bc9","#020305","#06070a"),10),n.translate(-6,1),St(n,f,Rt(n,0,0,110,124,"#767d884d","#878e995f","#747b8426"),2),n.restore();const T=-o*.91,E=`M${T-1} 0 Q${T*.52} 1 -14 -4`;if(St(n,E,"#05070c",5),n.save(),n.translate(0,3),St(n,E,"#7379885e",1.6),n.restore(),e.year>=1990&&c>=18){const S=c+16;n.translate(-o*.46+a*S,-S),n.scale(.79*c/34,c/34),ri(n,2,6,49,43,"#020407da"),ye(n,0,0,34,Be),ye(n,0,0,31,Rt(n,-19,-24,22,19,"#555d6d","#090b10","#363f54")),ye(n,0,0,28,"#161a21");for(let v=-5;v<=5;v++)for(let x=-5;x<=5;x++)x*x+v*v<=25&&ye(n,x*5+v%2*2,v*5,1.95,Xe)}n.restore()}function Bx(n,t,e,i,s,r,a,o,l,c=0,h=1600,d){const{variant:u,trim:p,accent:b}=e,g=t.year<1940,m=e.dash==="box",f=e.dash==="wing",y=e.open&&g,_=pa(e)>0,M=_?o?"#2c2e35":"#45464a":o?"#424d60":"#626d79",R=_?o?"#4e535e":"#67696e":o?"#7988a2":"#9ca4ae",T=Px(n);if(n.save(),y)St(n,`M0 ${a-313}Q${r} ${a-344} ${i} ${a-313}`,"#020612a6",7),St(n,`M0 ${a-316}Q${r} ${a-347} ${i} ${a-316}`,"#eece922e",4);else{const N=e.open?18:Math.min(136,s*(f?.132:m?.103:.116)),U=i*(e.side>.25?.82:.855),z=i*(e.side>.25?.018:.065);n.fillStyle=Rt(n,0,0,0,Math.min(s*.35,290),"#061029dc","#0c254474","#0d385819","#17436200"),n.fillRect(0,0,i,Math.min(s*.35,290)),e.open?le(n,`M0 -10H${i}V${N+36}Q${i*.5} ${N-35} 0 ${N+28}Z`,Be,"#7b8ca279",4):Ox(n,i,N,T,c,o);const W=i-2*c;n.save(),n.translate(i,0),n.scale(-1,1);const at=(ht,mt,At)=>{const q=At?d:void 0,B=q?.thickness??Math.min(114,i*.058)*(e.open?.67:g?.74:m?.86:1),J=(mt+(q?0:B*.48)-ht)/((q?l:a-250)-N);n.save(),n.transform(1,0,J,1,ht-N*J,0);const et=q?`M${-B*.68} -24Q${-B*.39} ${N+36} ${-B*.43} ${l-85}L${-B*.59} ${l+67}H${B*.58}Q${B*.39} ${l-78} ${B*.47} ${N+45} Q${B*.48} ${N+14} ${B*.85} ${N+11}L${B*1.05} -24Z`:`M${-B*.53} -25L${-B*.45} ${a-308}l-12 85H${B*.7}Q${B*.35} ${a-340} ${B*.42} ${N+49}L${B*.68} -25Z`,ut=g?["#22232b","#9a9a9b","#343c42","#e0c896","#5b5143","#0e0d14"]:m?["#0c121e","#37404d","#545967","#363b49","#151821","#070911"]:f?["#0c1016","#566276","#0a0e14","#171d29","#252938","#09090f"]:["#090a0f","#293040","#383f4f","#252932","#121520","#090b0f"],st=["#07070a","#161619","#18181c","#202124","#2a2d31","#292b30","#19191d"];le(n,et,Rt(n,-B*.47,0,B*.42,0,...q&&!f?st:ut),Xe,9),n.save(),n.clip(new Path2D(et)),ri(n,B*.25,l-89,B*.74,248,o?"#818fad24":"#e5edf73c");const Et=`M${-B*.32} ${N-22}Q${-B*.24} ${a-420} ${-B*.39} ${a-244}`;St(n,Et,"#01020584",6),n.translate(3,0),St(n,Et,"#92aac375",2),n.restore(),le(n,et,T),le(n,et,Rt(n,0,N,0,a-245,"#060712a6","#0203090d","#02030917","#030613ad"));const se=q?`M${B*.35} ${N+5}Q${B*.31} ${l-100} ${B*.41} ${l-21}q2 19 16 21`:`M${B*.28} ${N+18}v${a-N-328}l15 60`;if(St(n,se,Xe,10),St(n,se,Rt(n,0,N,0,a-284,"#263140","#7c8da5","#364354","#080b12"),2),St(n,`M${-B*.39} ${N}L${-B*.38} ${l-8}`,g?"#ece4d8":M,3),t.year>=1990){n.setLineDash([2.4,4]);for(let G=0;G<3;G++)St(n,`M${B*.43+7+G*5} ${N+18}V${l-12}`,"#060914c9",4-G);n.setLineDash([])}n.restore(),At&&!q&&le(n,`M-2 ${a-304} L${mt+35} ${a-340} L${mt+B} ${a-227}H-2Z`,Rt(n,0,a-340,0,a-226,"#333a48","#0a0d13","#030408"))};d?at(c+W-d.upper,c+W-d.foot,!0):!e.open&&e.side>.1?at(i*.143,i*.182,!0):at(i-U,i*.021,!0),n.restore(),at(z,-i*.078,!1)}n.translate(r,a);const E=i*.5+2,S=l-a;if(d){n.save();const N=d.x-h*.5;n.clip(new Path2D(`M${-E} ${-s} H${N+23} V${S-3} L${N+255} ${S+92} V${s} H${-E}Z`))}if(S<-276){const N=`M${-E} ${S+6} Q0 ${S-20} ${E} ${S+6} V0H${-E}Z`;le(n,N,Rt(n,0,S-10,0,-220,"#0c121b",M,"#1b2534","#0b0f18"),Xe,5),le(n,N,T);for(const U of[-1,1]){n.save(),n.scale(U,1),n.translate(0,S),le(n,"M33 21L424 27L452 74L32 63Z","#070c11",R,2);for(let z=0;z<5;z++)St(n,`M36 ${26+z*7}L${418+z*5} ${32+z*8}`,"#323f4c",2);for(let z=0;z<10;z++)St(n,`M${56+z*39} 28l${z*2} 37`,"#121922",4);n.restore()}}const v=f?-245:-268,x=`M${-E} -230 Q-450 ${v-24} 0 ${v} Q454 ${v-8} ${E} -230`,w=x+` V${s} H${-E}Z`;if(le(n,w,Rt(n,0,-283,0,10,"#141a22",M,"#202735","#10131c","#08090c","#07080e"),Be,5),n.save(),n.clip(new Path2D(w)),ri(n,-619,-235,434,72,o?"#7c99c25e":"#adc6d97c"),ri(n,560,-241,271,88,o?"#829dc333":"#e5f0ff4d"),ri(n,670,-245,123,108,"#03091685"),ri(n,0,-210,536,124,"#050914b0"),St(n,x,"#0207109c",21),St(n,x,"#040609",9),n.translate(0,6),St(n,x,"#aec1db6b",1.5),n.restore(),le(n,w,T),!g&&!f&&S>=-276&&(n.save(),n.clip(new Path2D(w)),mf(n,-528,-248,m?256:206,-.023,m),mf(n,454,-246,m?168:118,.018,m),n.restore()),g)Fx(n,e,i);else{const N=m?0:f?70:30,U=`M${-E} -198 Q-604 ${-196-N} -352 -207 L333 -204 Q664 ${-194-N} ${E} -181`,z=`M${-E} -209 Q-604 ${-207-N} -352 -218 L333 -215 Q664 ${-205-N} ${E} -192`;n.save(),n.clip(new Path2D(w)),St(n,U,"#0b101b7a",34),St(n,U,"#0408119e",17),St(n,z,"#1016227d",4),n.translate(0,-7),St(n,z,Rt(n,-E,0,E,0,"#b9c7d728","#e6f1ff5e","#95a4b608","#d1e4f836","#c4d5e809"),2),n.restore();const W=U+` V${s} H${-E}Z`;le(n,W,Rt(n,0,-219,0,0,"#03050a","#141922","#212734","#090d16","#06080f"),R,3),n.save(),n.clip(new Path2D(W)),St(n,U,"#01030990",26),St(n,U,"#010308d4",10),n.globalAlpha=.55,le(n,W,T),n.restore(),St(n,U,Be,4),n.setLineDash([7,5]),St(n,z,p,2),n.setLineDash([]);const at=`M${-E} -137L-683 -121 Q-536 -126 -395 -118 L359 -125 Q539 -88 ${E} -136`;St(n,at,Xe,22),St(n,at,Rt(n,-E,0,E,0,"#323d4d","#77889a","#13161c","#515662","#273344"),16),St(n,at,Be,13),St(n,at,Rt(n,-E,0,E,0,"#171f2c",p,M,p,"#131723"),8),(f||e.dials==="arc")&&St(n,at,b,2),t.year<2027&&(n.save(),n.clip(new Path2D(W)),d||ri(n,742,-175,123,125,"#030612bd"),le(n,"M-1095 -66L-732 -63L-761 -48L-1095 -52Z",Rt(n,0,-67,0,-46,"#59606b","#0a0d14","#010408","#171e25"),Be,2),St(n,"M-1074 -62L-741 -60","#7984936c",1.6),n.restore());const ht=m?"M-701 100L-668 -190Q-661 -214 -646 -214H-400L-338 89Z":"M-721 100Q-694 -221 -611 -219L-379 -221L-306 105Z";le(n,ht,Rt(n,-702,0,-330,0,"#131820",M,"#1b2029","#171b23","#0b0b0f","#272c35"),Be,6),le(n,ht,T),St(n,ht,Rt(n,-720,-214,-397,-76,"#637185","#303542","#080b0f","#1d222b"),2.3);const mt=n.createRadialGradient(0,-97,251,0,-97,544);mt.addColorStop(0,"#000209c6"),mt.addColorStop(.35,"#02020985"),mt.addColorStop(1,"#00040b00"),n.fillStyle=mt,n.fillRect(-560,-195,1120,350);const At=e.dash==="curve"||e.dash==="alloy";if(t.year>=2027)for(const q of[-1,1]){n.save(),n.scale(q,1),le(n,"M297 -244L622 -219L781 -151L642 -49L339 -32Z",Rt(n,455,-229,471,-48,"#333c4c","#080f18","#010509","#283143"),Be,7),le(n,"M370 -195L620 -183L714 -146L598 -94L399 -84Z","#010407","#485565",5),St(n,"M359 -190L622 -175L689 -147",b,4);for(let J=0;J<6;J++)St(n,`M390 ${-169+J*13} L${610-J*6} ${-160+J*12} L${673-J*13} ${-144+J*7}`,"#243241",6);le(n,"M640 -37L778 -131L1001 -138L1001 0Z","#0a0c12",Be,4),n.restore()}else{pa(e)?(n.save(),c1(n,h),Ux(n,e,T),n.restore()):el(e)?(gc(n,-599,-135,e,!0,!0),h1(n,a1,o1,"BOOST",e)):gc(n,-523,-137,e,!1,At),n.save();const q=d?Math.min(1,Math.max(.55,(d.x+d.lip-h/2-321)/354)):1;d&&(n.translate(312*(1-q),-149*(1-q)),n.scale(q,q)),gc(n,552,-123,e,!0,At||u%3===0),n.restore(),n.save(),d&&(n.translate(312*(1-q),-81*(1-q)),n.scale(q,.5+.5*q)),Ix(n,e,o,t.year),n.restore(),kx(n,e,t.year,o),pa(e)||(me(n,-377,-178,39,58,5,Be,M,2),le(n,"M-357 -161L-368 -139H-346Z","#9b282b","#e36d65",2))}for(const q of[-1,1]){n.save(),n.scale(q,1),le(n,"M218 50 L352 -83 L451 -101 L448 -63 L357 -43 L310 60Z",Rt(n,0,-95,0,-31,"#626a73","#191d28","#05080d"),Be,3),me(n,407,-104,54,48,10,Rt(n,0,-104,0,-56,M,"#161c24","#070710"));for(let B=0;B<5;B++)St(n,`M${421+B*6} -102v44`,Xe,2.4);n.restore()}}d&&(n.restore(),n.save(),n.translate(d.x-h/2,S),zx(n,d,t,e,o,T),n.restore());const C=m?"M-337 -25L-313 -254Q-311 -291 -274 -296L239 -298Q296 -294 307 -263L347 -32":f?"M-372 -76L-288 -265L-221 -298L210 -298L307 -255L360 -77":e.dash==="wrap"?"M-384 -20Q-344 -284 -213 -296Q7 -318 224 -291Q332 -270 353 -32":"M-354 -26C-342 -253 -232 -316 -1 -316S335 -253 354 -26",A=C+"Z";n.save(),n.clip(new Path2D(w));for(let N=10;N>=1;N--)St(n,A,`rgba(1,2,8,${.02+((11-N)/10)**2*.27})`,N*6);n.restore(),le(n,A,Rt(n,0,-322,0,-166,R,"#353f4f","#202937","#111420","#07090f"),Xe,5),le(n,A,Rt(n,-340,0,340,0,"#000306bd","#a0bad316","#00040f51","#8fa4ba17","#000309b0")),le(n,A,T),n.save(),n.clip(new Path2D(A)),St(n,C,Rt(n,0,-326,0,-86,"#a2c3e033","#9ab0c149","#00040a5c","#040712cc"),26),St(n,C,Rt(n,0,-333,0,-102,"#d3e7f97d","#a4b2cd75","#2e384d57","#040712"),9),St(n,C,"#05070a",5),n.translate(0,6),St(n,C,"#b9cae357",1.8),n.restore();const L=m?24:f?18:e.dash==="wrap"?57:75,I=g||e.dash==="alloy",D=Rt(n,-246,-286,251,-95,Be,I?"#e3edf7":M,I?Mi:Be,g?"#d8a054":R,Be);if(me(n,-293,-288,586,249,L+14,Rt(n,0,-288,0,-39,"#131820","#02040a","#111821","#02030a"),D,3),!m&&!f&&!I&&(n.setLineDash([6,5]),St(n,"M-202 -289Q0 -306 202 -289",p,1.8),n.setLineDash([])),g||m)for(const N of[-1,1])ml(n,N*285,-163);me(n,-275,-279,550,229,L,Rt(n,0,-281,0,-54,"#1f262f","#06080f","#11131a"),g?"#9f8058":D,5),me(n,-263,-266,526,206,L*.85,Rt(n,0,-266,0,-60,"#000206","#080b11","#030408"),"#050811",6),n.restore()}function Gx(n,t,e,i,s){n.save();const r=s*.15;me(n,t+i*.439,e*.39,i*.083,e*.64,6,Rt(n,t+i*.41,0,t+i*.53,0,"#171923","#08090e","#1d222c")),n.lineWidth=13,n.strokeStyle="#08090d",n.beginPath(),n.roundRect(t-3,e-3,i+6,s+6,r+3),n.stroke(),n.lineWidth=2.5,n.strokeStyle="#464b56",n.stroke(),me(n,t,e,i,s,r,Rt(n,t,e,t+i*.1,e+s,"#a5cdff29","#607db606","#0c14282f")),n.restore()}function Hx(n,t,e,i,s,r,a,o){n.save(),n.translate(t,e),n.scale(i/212,s/100);const l=Rt(n,0,-19,0,112,"#dedff1",r,"#0a101d","#17212d","#090a10");le(n,"M-104 97Q-40 91 -6 61L28 85L30 103Q-43 123 -115 132Z",Rt(n,-11,52,-11,102,"#10131a","#34373e","#07080a","#14151b"),Xe,4),St(n,"M-94 99Q-41 96 -6 68","#8c96a680",2),St(n,"M-97 114Q-43 109 -2 85","#040408bd",5);const h="M-10 37Q-11 5 11 -2 Q94 -26 185 -14 Q231 -9 224 34 L219 78 Q214 113 180 111 L21 108 Q-10 107 -10 82Z";le(n,h,l,Be,4),le(n,h,o?"#03081c61":"#0a141e25"),St(n,"M5 3Q86 -23 182 -12Q203 -11 212 -5","#aecafa87",2),me(n,-4,-5,220,110,25,"#06080c","#141b25",4),n.beginPath(),n.roundRect(1,1,210,98,20),n.save(),n.clip(),n.clearRect(0,0,212,100);const d="M-1 -5L21 -4Q22 30 41 50L44 57L38 101H-6Z";if(le(n,d,Rt(n,0,0,0,100,"#10121a","#445669","#1b2032",r,"#050711"),"#02050c",2),St(n,"M0 7L9 8L34 54L0 62","#030815",5),St(n,"M1 61L37 55","#b5dbffc7",2),le(n,d,o?"#05081961":"#060d1c2a"),me(n,0,0,212,100,18,Rt(n,32,-8,81,111,"#8dbde852","#b0d9ee08","#e7f9ff1b","#5e8ed10f","#0c152846")),a)for(let u=0;u<41;u++){const p=(u*67+17)%211,b=(u*u*31+7)%97,g=.56+u%5*.31;ye(n,p,b,g,"#0d193789"),ye(n,p-g*.23,b+g*.37,g*.48,"#e2f4ffc5")}n.restore(),n.beginPath(),n.roundRect(1,1,210,98,20),n.lineWidth=2.4,n.strokeStyle="#4f5762",n.stroke(),n.restore()}function Vx(n,t,e,i,s,r){const a=Math.sin(s-.82),o=Math.cos(s-.82),l=t*(.65+.34*a);n.save(),n.globalCompositeOperation="source-atop";const c=n.createLinearGradient(0,i-51,0,e);if(c.addColorStop(0,"#04071500"),c.addColorStop(.19,"#0406113b"),c.addColorStop(.53,"#01010913"),c.addColorStop(1,"#00010b54"),n.fillStyle=c,n.fillRect(-130,i-51,t+260,e-i+90),!r){const h=n.createLinearGradient(l-270,i+153,l+170,i);h.addColorStop(0,"#fdf3da00"),h.addColorStop(.25,"#fff6db17"),h.addColorStop(.68,"#ffebc329"),h.addColorStop(.74,"#15121d08"),h.addColorStop(1,"#0b121e00"),n.fillStyle=h,n.globalAlpha=.62+.29*o,n.fillRect(-130,i-37,t+260,e-i+96)}n.restore()}function Wx(n,t,e,i,s){const r=document.createElement("canvas");r.width=Math.min(n.canvas.width,1024),r.height=88;const a=r.getContext("2d");a.translate(0,88),a.scale(1,-1),a.drawImage(n.canvas,0,e*i,n.canvas.width,218*i,0,0,r.width,88);const o=a.createLinearGradient(0,0,0,88);o.addColorStop(0,"#fff"),o.addColorStop(.5,"#ffffff8c"),o.addColorStop(1,"#ffffff00"),a.globalCompositeOperation="destination-in",a.fillStyle=o,a.fillRect(0,0,r.width,88),n.save(),n.globalCompositeOperation="destination-over",n.globalAlpha=s?.095:.14,n.drawImage(r,0,e-88,t,88),n.restore()}function ma(n){const t=document.createElement("canvas");t.width=t.height=96;const e=t.getContext("2d"),i=e.createRadialGradient(48,48,0,48,48,47);return i.addColorStop(0,n),i.addColorStop(.23,n+"e6"),i.addColorStop(.54,n+"79"),i.addColorStop(.8,n+"19"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,96,96),t}let yr,ga,So;function ii(n,t,e,i,s,r,a){a<.003||(n.globalAlpha=a,n.drawImage(t,e-s,i-r,s*2,r*2))}function oa(n){const t=Math.max(0,1-n*n);return t*t}function $x(n,t,e,i,s,r,a=r-18,o,l){const c=t.z,h=Math.tanh(t.x*.58),d=e?11.9:15.6,u=oa((c+3.8)/(d-3.8)),p=oa((c-.69)/(d-.69)),b=1/(1+t.x*t.x*.018)*(l?.weather===2?.74:1);if(Math.max(u,p)*b<.012)return;const g=e?ga??(ga=ma("#b4daff")):yr??(yr=ma("#ffbe77"));So??(So=ma("#030612"));const m=u*b,f=p*b,y=i*.5,_=(c+4)/11,M=y+h*(.21+.41*_)*i,R=Math.min(i*.31,610);n.save(),n.globalCompositeOperation="source-atop",ii(n,g,M,s+19,R,80,m*.18),ii(n,g,M,s+21,R*.67,26,m*.09);const T=f*h*h;if(ii(n,g,y+h*(.41+.17*_)*i,a-157,R*.82,111,T*.097),ii(n,So,y+h*(.31+.21*_)*i,a-176,92,131,T*.17),ii(n,g,y+h*(145+249*_),a-295,236,48,m*.13),!o?.open){const S=i/r>=1.68&&(o?.side??.35)>.1,v=Math.max(.06,Math.min(.96,.54-c*.049)),x=(S?.83-.078*v:.87+.13*v)*i,w=s*v;ii(n,g,x,w,119,s*.55,f*(.105+.087*h)),ii(n,g,.012*i,w,107,s*.52,f*(.093-.081*h))}n.translate(y,a),n1(n,l);const E=.65*Math.tanh((l?.wheel??0)/.65);if(o?.wheel!=="yoke"&&m>.011){const S=o?.wheel==="wood",v=S?327:324,x=-Math.PI/2+h*(.31+_*.84),w=x-E,C=oa((w+Math.PI-.32)/.54)*(1-(l?.reach??0)),A=oa((w+.32)/.54),L=m*(1-Math.max(C,A)),I=v*Math.cos(x),D=v*Math.sin(x),N=n.createRadialGradient(I,D,0,I,D,S?138:194),U=e?"#dcefff":"#ffe4b5";N.addColorStop(0,U),N.addColorStop(.47,U+"8d"),N.addColorStop(1,U+"00"),n.strokeStyle=N,n.beginPath(),n.arc(0,0,v,Math.PI,Math.PI*2),n.lineWidth=S?13:23,n.globalAlpha=L*(S?.26:.155),n.stroke(),n.lineWidth=S?3:5,n.globalAlpha=L*(S?.39:.105),n.stroke()}for(let S=-1;S<=1;S+=2){const v=E*S-(o?.wheel==="yoke"?.24:.32),x=S<0?l?.reach??0:0,w=S*(318*Math.cos(v)*(1-x)+418*x+190*x*(1-x)),C=318*Math.sin(v)*(1-x)+248*x-168*x*(1-x),A=(.56+.44*S*h)*(.52*m+.48*f)*(1-x);ii(n,g,w+12*h,C-46,81,49,A*.19),ii(n,So,w+S*25-h*20,C+49,79,65,A*.235)}n.restore()}let vc;function Xx(){const n=document.createElement("canvas");n.width=n.height=320;const t=n.getContext("2d");t.translate(160,160);function e(r,a,o){t.save(),t.scale(r,a),t.globalAlpha=o;const l=t.createRadialGradient(0,0,0,0,0,159);l.addColorStop(0,"#fff6e9"),l.addColorStop(.09,"#ffd59985"),l.addColorStop(.31,"#ffb25831"),l.addColorStop(1,"#ffa75300"),t.fillStyle=l,t.fillRect(-160,-160,320,320),t.restore()}e(1,.94,.32),e(.91,.022,.74),e(.15,.095,.65),t.rotate(-.6),e(.47,.009,.31);let i=2247;const s=()=>(i=Math.imul(1664525,i)>>>0)/4294967296;for(let r=0;r<256;r++){const a=s()*276-138,o=s()*276-138,l=Math.hypot(a,o);l>142||(t.beginPath(),t.arc(a,o,.6+s()**3*3.5,0,6.29),t.globalAlpha=(1-l/142)*.21,t.strokeStyle="#ffe6ce",t.stroke())}return n}function qx(n,t,e,i,s){vc??(vc=Xx()),n.save();for(const{x:r,y:a,z:o}of i){if(o<8||o>62||Math.abs(r)>1.15||a>1.4||a<-.12)continue;const l=e*(s===1?.29:.22)*Math.min(1,45/o);n.globalAlpha=Math.min(1,(62-o)/20,(o-8)/10)*(s===1?.89:s===2?.64:.43),n.drawImage(vc,(r+1)*t*.5-l,(1-a)*e*.5-l,2*l,2*l)}n.restore()}function Yx(n,t,e,i){n.save(),n.beginPath(),n.roundRect(-258,-94,516,205,46),n.clip();const s=n.createLinearGradient(0,-96,10,109);if(s.addColorStop(0,"#0102058a"),s.addColorStop(.19,"#9eceed0d"),s.addColorStop(.38,"#f5ffff04"),s.addColorStop(.49,"#dbeeff0a"),s.addColorStop(.51,"#00010800"),s.addColorStop(.97,"#07101b19"),n.fillStyle=s,n.fillRect(-265,-97,530,210),ga??(ga=ma("#b4daff")),ii(n,ga,-181+e*.72,-57,119,44,t?.042:.086),i){const r=oa((i.z+4)/10),a=Math.tanh(i.x*.58)*(184+i.z*16)+e*.57,o=-84+Math.min(19,a*a*29e-5);yr??(yr=ma("#ffbe77")),ii(n,yr,a,o,105,26,r*.115),ii(n,yr,a,o,53,4,r*.125)}n.restore()}const ve=3072,hs=512,la=346,bc=Math.PI*2,To=n=>Math.max(0,Math.min(1,n)),xc=n=>n*n*(3-2*n);function w0(n,t,e){const i=t.projectionMatrix.elements,s=t.matrixWorld.elements;t.updateMatrixWorld();const r=Math.atan2(-s[8],s[10]),a=Math.asin(Math.max(-1,Math.min(1,-s[9]))),o=2/i[5]/bc*ve/hs,l=2/i[0]/bc;n.repeat.set(l,o),n.offset.set((e+r)/bc+l*i[8]*.5,.5-la/hs+o*(i[9]*.5+.5*Math.tan(a)*i[5]));const c=t.rotation.z,h=Math.cos(c),d=Math.sin(c),u=l*h,p=-l*d/t.aspect,b=o*d*t.aspect,g=o*h;n.matrix.set(u,p,.5+n.offset.x-.5*(u+p),b,g,.5+n.offset.y-.5*(b+g),0,0,1)}function Zx(){const n=document.createElement("canvas");n.width=ve,n.height=hs;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,hs);e.addColorStop(0,"#2964b0"),e.addColorStop(.28,"#548fd3"),e.addColorStop(.48,"#80b6ed"),e.addColorStop(.597,"#b0d4f4"),e.addColorStop(la/hs,"#f9f5e9"),e.addColorStop(1,"#97a799"),t.fillStyle=e,t.fillRect(0,0,ve,hs);let i=33881;const s=()=>(i=Math.imul(i,48271)>>>0)/4294967296,r=106,a=la-r,o=new Float32Array(ve*a),l=(f,y,_)=>{const M=ve/f,R=new Float32Array(M*(Math.ceil(a/y)+1));for(let E=0;E<R.length;E++)R[E]=(s()-.5)*_;const T=new Float32Array(f);for(let E=0;E<f;E++)T[E]=xc(E/f);for(let E=0;E<a;E++){const S=Math.floor(E/y)*M,v=S+M,x=xc(E%y/y);let w=R[S]+(R[v]-R[S])*x,C=E*ve;for(let A=1;A<=M;A++){const L=A%M,I=R[S+L]+(R[v+L]-R[S+L])*x;for(let D=0;D<f;D++)o[C++]+=w+(I-w)*T[D];w=I}}};l(128,19,.54),l(64,9,.36),l(32,5,.26),l(16,4,.16),l(6,2,.125),l(2,1,.063);const c=t.createImageData(ve,a),h=c.data;for(let f=0;f<o.length;f++){const y=o[f];h[f*4]=248,h[f*4+1]=252,h[f*4+2]=255,h[f*4+3]=Math.max(0,y-.034)*162*To(f/ve/74),o[f]=0}l(32,21,.43),l(16,12,.44),l(8,6,.3),l(4,4,.23),l(2,2,.154),l(1,1,.054);const d=new Float32Array(ve*a),u=(f,y,_,M)=>{const R=Math.max(0,Math.floor(y-M)),T=Math.min(a,y+M);for(let E=R;E<T;E++){const S=(E-y)/M,v=1-S*S;for(let x=Math.floor(f-_);x<=f+_;x++){const w=E*ve+(x+ve)%ve,C=(x-f)/_;d[w]=Math.max(d[w],v-C*C)}}};for(let f=0;f<32;f++){const y=(f+.4+s()*.64)*ve/32,_=a-18-s()**2*81,M=(a-_)*(.43+.48*s());u(y,_,1.68*M,M*.28);for(let R=0;R<23;R++){const T=s()*2-1,E=(.17+s()*.34)*M*(1-.51*Math.abs(T));u(y+T*M*1.43,_+.15*M-E*(.37+s()*1.7),E*(1.02+s()*.74),E)}}for(let f=0;f<a;f++)for(let y=0;y<ve;y++){const _=f*ve+y;if(d[_]<=0)continue;const M=d[_]+o[_]*1.43;if(M<.18)continue;const R=Math.max(0,f-6)*ve+(y+ve-5)%ve,T=Math.max(0,f-17)*ve+(y+ve-12)%ve,E=To(.47+.46*M-.52*(d[R]+o[R])-.29*d[T]+.22*o[_]);h[_*4]=174+E*108,h[_*4+1]=199+E*78,h[_*4+2]=224+E*42,h[_*4+3]=Math.max(h[_*4+3],xc(To((M-.18)*2.4))*245)}const p=document.createElement("canvas");p.width=ve,p.height=a,p.getContext("2d").putImageData(c,0,0),t.drawImage(p,0,r);const b=t.createImageData(ve,116);for(let f=0;f<4;f++){const y=new Float32Array(ve);for(let _=768;_>=3;_/=2){const M=s(),R=51*Math.pow(_/768,.59);let T=M;for(let E=0;E<ve;E+=_){const S=E+_===ve?M:s();for(let v=0;v<_;v++)y[E+v]+=R*(T+(S-T)*v/_-.5);T=S}}for(let _=0;_<ve;_++){const M=Math.round(50+f*10+y[_]*(1.06-.22*f)-s()*(.5+f*.66));for(let R=Math.max(0,M);R<116;R++){const T=R-M,E=(_+R*ve)*4,S=(_+ve-Math.floor(T*.65))%ve,v=y[S]-y[(S+ve-9)%ve],x=To(v*.08+.35+o[_+R*ve])*(14+6*f)+s()*(f+2)+Math.min(T,19)*.61;b.data[E]=138-32*f+x,b.data[E+1]=171-29*f+x,b.data[E+2]=199-39*f+x,b.data[E+3]=255}}}p.getContext("2d").putImageData(b,0,0),t.fillStyle="#345c48",t.fillRect(0,la+26,ve,hs),t.drawImage(p,0,0,ve,116,0,la-86,ve,116);const g=t.createRadialGradient(1940,202,0,1940,202,632);g.addColorStop(0,"#fffce8b3"),g.addColorStop(.23,"#fffde858"),g.addColorStop(.76,"#fff4ca12"),g.addColorStop(1,"#fff4ca00"),t.fillStyle=g,t.fillRect(0,0,ve,hs);const m=new nh(n);return m.colorSpace=rn,m.wrapS=Ln,m.matrixAutoUpdate=!1,m}class jx{constructor(){P(this,"target",new Zn(448,104));P(this,"lens",new mn(24,4.3,.24,132));P(this,"door",{value:!1});P(this,"layer",new Ga);P(this,"screen",new ku(-1,1,1,-1,0,2));P(this,"countdown",0);P(this,"viewport",new Fe);const t=new We({uniforms:{glass:{value:this.target.texture},door:this.door},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
        void main(){st=vec2(1.-uv.x,uv.y);gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;uniform sampler2D glass;uniform bool door;
        void main(){
          vec2 p=st-.5;
          vec2 ext=vec2(door?1.06:2.,.5);
          float radius=door?.20:.14;
          vec2 q=abs(p*2.*ext)-ext+radius;
          if(length(max(q,vec2(0.)))>radius-.003)discard;
          vec2 uv=.5+p*vec2(.77,.83);
          if(door){
            p*=1.+.29*dot(p,p);
            uv=vec2(.252,.426)+p*vec2(.391,.727);
          }
          vec3 c=texture2D(glass,uv).rgb;
          c*=1.-.36*dot(p,p);
          gl_FragColor=vec4(c*vec3(.73,.86,.94)+vec3(.005,.009,.016),1.);
          #include <colorspace_fragment>
        }`}),e=new Ve(new Ei(2,2),t);e.frustumCulled=!1,this.layer.add(e)}reset(){this.countdown=0}draw(t,e,i,s,r,a,o,l){if(this.countdown-=a,this.countdown<=0){const d=this.lens;d.position.copy(i.position),d.position.y+=.074,d.rotation.set(-Math.atan(r)-.054,Math.PI,0,"YXZ");const u=t.getRenderTarget(),p=s.visible,b=e.background instanceof dn&&typeof e.background.userData.circuitHeading=="number"?e.background:void 0;s.visible=!1;try{b&&w0(b,d,b.userData.circuitHeading),t.setRenderTarget(this.target),t.render(e,d)}finally{b&&w0(b,i,b.userData.circuitHeading),t.setRenderTarget(u),s.visible=p}this.countdown=1/20-.002}t.getViewport(this.viewport);const c=t.autoClear;t.autoClear=!1;const h=(d,u)=>{this.door.value=u,t.setViewport(d.x,innerHeight-d.y-d.h,d.w,d.h),t.render(this.layer,this.screen)};try{h(o,!1),l&&h(l,!0)}finally{t.setViewport(this.viewport),t.autoClear=c}}}function Qx(n,t,e,i){if(n.open||n.side<=.1)return;const s=t/e,r=Math.max(0,Math.min(1,(s-1.23)/.45)),a=r*r*(3-2*r),o=Math.min(201,t*(.063+.034*a))*(n.dash==="box"?.86:n.dash==="heritage"?.74:1),l=t*(.932-.18*a),c=t*(.872-.042*a),h=l+.45*o,d=(c-l)/Math.max(200,i-70),u=Math.min(183,Math.max(55,(t-h)*.48)),p=Math.min(238,t*.11),b=p/2.12,g=s>=1.68?{x:h+Math.max(p*.4,d*(b+52)+20),y:i-b-35,w:p,h:b}:void 0;return{x:h,foot:l,upper:c,base:i,thickness:o,rake:d,lip:u,mirror:g}}class gf{constructor(){P(this,"surface",document.createElement("canvas"));P(this,"sheet",document.createElement("canvas"));P(this,"instruments");P(this,"steering");P(this,"windscreen");P(this,"mirror");P(this,"head",new qu);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"car");P(this,"design","");P(this,"door");this.surface.id="cabin",this.surface.setAttribute("aria-hidden","true"),this.surface.hidden=!0,document.querySelector("#game")?.before(this.surface)}hide(){this.surface.hidden||(this.surface.hidden=!0,this.mirror?.reset(),this.head.reset())}draw(t,e,i,s,r,a,o){const{dt:l,night:c,weather:h,throttle:d,manual:u,lateral:p=0,steering:b=0,brake:g=0,drift:m=0,grade:f=0,hit:y}=a,{speed:_,rpm:M,gear:R,boost:T,accel:E,shifting:S,spec:v}=r,x=i1(v);this.car!==r&&(this.car?.spec.id!==v.id&&(this.steering=new Ax(v,x),this.windscreen=new Lx(x)),this.instruments=new xx(v,x),this.car=r,this.head.reset(),this.mirror?.reset());const w=this.sheet,C=this.surface;C.hidden=!1;const A=Math.min(Math.max(t.getPixelRatio(),1),2.25,Math.sqrt(27e5/(innerWidth*innerHeight))),L=Math.round(innerWidth*A),I=Math.round(innerHeight*A),D=L/I,N=Math.max(0,Math.min(1,(D-1.2)/.45)),U=Math.max(997,(876-76*N)*D),z=U/D,W=L/U,at=U*.5,ht=z-18-15*N-Math.min(.14,Math.max(0,(1.14-D)*.3))*z,mt=Math.min(ht-270-33*N,z*.596+Math.max(0,D-1)*94),At=Math.min(.074*U,128),q=26,B=[L,I,v.id,c].join("/");if(this.design!==B){this.design=B,this.door=Qx(x,U,z,mt),C.width=L,C.height=I,w.width=Math.ceil((U+At*2)*W),w.height=Math.ceil((z+q*2)*W);const Y=w.getContext("2d");Y.scale(W,W),Bx(Y,v,x,U+At*2,z+q*2,at+At,ht+q,c,mt+q,this.door?At:0,U,this.door),x.open||(Y.save(),this.door&&(Y.beginPath(),Y.rect(0,0,At+this.door.foot,z+2*q),Y.clip()),Wx(Y,U+At*2,mt+q,W,c),Y.restore()),C.dataset.model=v.id,C.dataset.instruments=x.dials,this.mirror?.reset()}const J=S>0,et=this.reduced.matches;this.head.step(l,{speed:_,accel:E,steering:b,lateral:p,brake:g,drift:m,shifting:J,manual:u,preview:!1,reduced:et,hit:y});const ut={dt:l,speed:_,rpm:M,gear:R,boost:T,throttle:d,brake:g,shift:J,wheel:-this.head.wheel,reach:this.head.reach,night:c,reduced:et,weather:h,glassBase:mt},st=C.getContext("2d");st.setTransform(1,0,0,1,0,0),st.clearRect(0,0,L,I),st.scale(W,W);const Et=et?0:92*this.head.torsoRoll,se=et?0:61*this.head.torsoPitch+38*this.head.nod+340*this.head.lift,G=et?0:this.head.tilt*.058;if(!et){const Y=Math.max(-.032,Math.min(.044,-.38*this.head.torsoPitch));ut.column={x:Et*.6,y:se*.3+Y*145,scale:1+Y}}const ce=et?0:-.5*U*i.projectionMatrix.elements[8],Qt=o&&a.live&&D>=1.48&&!x.open&&x.side>.1,Ft=Qt?this.door?.mirror:void 0;if(a.reflections&&!et&&!x.open&&qx(st,U,z,a.reflections,h),st.save(),st.translate(at+ce+Et,ht+se*.65),st.rotate(G),st.translate(-at,-ht),x.open||(st.save(),this.door&&(st.beginPath(),st.moveTo(0,-q),st.lineTo(this.door.upper,-q),st.lineTo(this.door.foot,mt+60),st.lineTo(0,mt+60),st.closePath(),st.clip()),this.windscreen.draw(st,ut,U,z),st.restore()),Ft&&Hx(st,Ft.x,Ft.y,Ft.w,Ft.h,v.color,h,c),st.drawImage(w,-At,-q,w.width/W,w.height/W),st.save(),st.translate(at,ht),Nx(st,x,ut,U),st.save(),st.translate(0,-172),this.instruments.draw(st,ut),Yx(st,c,Et+ce*.42,et?void 0:a.lamp),st.restore(),n1(st,ut),this.steering.draw(st,ut),st.restore(),a.lamp&&!et&&$x(st,a.lamp,u,U,mt,z,ht,x,ut),a.sun!==void 0&&!x.open&&Vx(st,U,z,mt,et?0:a.sun,h),st.restore(),Qt){const Y=Math.min(U*.206,z*.416),Tt=Y*.25,dt=z*.15+se*.4,Dt=.16*U-Y*.5+ce*.82+Et+G*(ht-dt),Zt=innerWidth/U;let zt;if(Ft){const O=Ft.x+Ft.w*.5-at,k=Ft.y+Ft.h*.5-ht,Q=at+ce+Et+O*Math.cos(G)-k*Math.sin(G),ot=ht+se*.65+O*Math.sin(G)+k*Math.cos(G),lt=Ft.w+3,tt=Ft.h+3;zt={x:(Q-lt/2)*Zt,y:(ot-tt/2)*Zt,w:lt*Zt,h:tt*Zt}}this.mirror??(this.mirror=new jx),this.mirror.draw(t,e,i,s,f,l,{x:Dt*Zt,y:dt*Zt,w:Y*Zt,h:Tt*Zt},zt),Gx(st,Dt,dt,Y,Tt)}else this.mirror?.reset()}}function d1(){const n=new Float32Array(13800);for(let s=0;s<n.length;s++)n[s]=Math.random();const t=new ke;t.setAttribute("position",new vn(n,3));const e=new We({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0},night:{value:!1},turn:{value:0}},vertexShader:`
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
    }`}),i=new fl(t,e);return i.frustumCulled=!1,i.renderOrder=7,i}function Kx(n){const t=_e(1024,256,e=>{const i=e.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#111218"],[.16,"#2c2c31"],[.31,"#333539"],[.64,"#34363a"],[.75,"#292b31"],[.82,"#3a3b40"],[.89,"#27292e"],[1,"#14151a"]])i.addColorStop(a,o);e.fillStyle=i,e.fillRect(0,0,1024,256);const s=(a,o,l,c)=>{e.fillStyle="#101117",e.fillRect(a,o,l,c),e.fillStyle="#54555a",e.fillRect(a,o+c,l,1.15)},r=n==="race"?[87,137]:n==="wet"?[56,84,112,140,168]:n==="snow"?[79,144]:n==="sport"?[64,104,130,163]:[64,94,126,156];for(const a of r)s(0,a,1024,n==="race"?3:n==="wet"?10:6);for(const a of[201,206,239,249])s(0,a,1024,1.7);for(let a=-2;a<66;a++){const o=a*16;if(n!=="race"){if(n==="snow"){for(const l of[0,7]){e.lineWidth=l===0?4:1.2,e.strokeStyle="#0d0e12",e.beginPath();for(let c=0;c<20;c++)e.lineTo(o+l+3*(c%2)+.105*Math.abs(10-c)**2,36+8*c);e.stroke()}continue}for(const l of[-1,1]){if(n==="sport"&&l===-1&&a%2===0)continue;const c=l===1?158:68;e.beginPath(),e.moveTo(o+7,c-l*21),e.lineTo(o+1,c),e.lineTo(o-1,c+l*15),e.lineTo(o+5,c+l*35),e.lineWidth=n==="wet"?6:3.8,e.strokeStyle="#101118",e.stroke(),e.lineWidth=1,e.strokeStyle="#020309",e.stroke()}a%2===0&&(e.beginPath(),e.moveTo(o,94),e.lineTo(o+10,108),e.lineTo(o,126),e.strokeStyle="#191b20",e.lineWidth=3,e.stroke())}}e.textAlign="center",e.font="italic 900 24px Arial";for(let a=0;a<2;a++){const o=124+512*a;for(const[l,c]of[[-1,"#101217"],[1,"#77777a"],[0,"#42444b"]])e.fillStyle=c,e.fillText("AXION",o,232+l),e.fillText(n==="race"?"RACE":n==="wet"?"RAIN":n==="snow"?"SNOW":n==="sport"?"SPORT":"RADIAL",o+256,232+l);for(let l=0;l<2;l++)for(let c=0;c<17;c++)e.fillStyle=c%2?"#24262b":"#4a4c52",e.fillRect(o+97+4*c+l*256,218,2,9)}});return t.flipY=!1,t.wrapS=Ln,t.anisotropy=2,t}function f1(n,t){const e=[0,.08,.151,.228,.66,.752,.814,.917,1],i=n.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,t>0?1-i.getX(s):i.getX(s),e[s%e.length])}const vf=new Map;function u1(n){const t=sn.tires.find(i=>i.pattern===n)?.id??"stock";let e=vf.get(t);return e||(e=Kx(t),vf.set(t,e)),e}function p1(n=0,t){return new We({side:gn,uniforms:{rubber:{value:u1()},radius:{value:n},studio:{value:!1},rain:t?.uniforms.wetness??{value:0},night:t?.uniforms.night??{value:!1}},vertexShader:`
    varying vec2 st;
    varying vec3 wn,wp;
    varying float height;
    uniform float radius;
    void main(){
      st=uv;
      wn=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
      vec4 pos=modelMatrix*vec4(position,1.);
      // Deform only the carcass nearest the contact patch, in the hub
      // frame after spin. The tread rolls through a stationary flat spot.
      if(radius>.0){
        vec2 vertical=normalize(vec2(modelMatrix[1].y,modelMatrix[2].y));
        vec3 up=normalize(modelMatrix[1].xyz*vertical.x+modelMatrix[2].xyz*vertical.y);
        height=dot(position.yz,vertical)+radius;
        float shoulder=smoothstep(.63,.83,st.y)*(1.-smoothstep(.91,1.,st.y));
        pos.xyz+=normalize(modelMatrix[0].xyz)*sign(position.x)*.005*shoulder*(1.-smoothstep(.0,.068,height));
        pos.xyz-=up*min(max(height,0.),.007)*(1.-smoothstep(.009,.041,height));
      }else height=pos.y;
      wp=pos.xyz;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,fragmentShader:`
    varying vec2 st;
    varying vec3 wn,wp;
    varying float height;
    uniform float rain;
    uniform bool studio,night;
    uniform sampler2D rubber;
    void main(){
      vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
      if(dot(N,V)<0.)N=-N;
      float sheen=pow(1.-clamp(dot(N,V),0.,1.),3.);
      float h=smoothstep(.003,.16,height);
      vec3 t=texture2D(rubber,st).rgb;
      float upper=1.-smoothstep(.422,.669,height);
      float edge=smoothstep(.72,.86,st.y)*(1.-smoothstep(.86,.94,st.y));
      float rim=1.-smoothstep(.001,.019,abs(st.y-.933));
      vec3 R=reflect(-V,N);
      float strip=1.-smoothstep(.04,.36,abs(R.y-.44+.12*R.z));
      float light=.34+.41*max(N.y,0.)+.24*abs(N.x);
      vec3 c=t*light*(studio?.88:night?.46:.71);
      c+=vec3(.45,.58,.77)*(.019*sheen+.006*edge+.005*rim);
      c+=vec3(.7,.82,1.)*strip*(.014+.078*rain)*(.36+.64*edge);
      c*=(.105+.895*h)*(.19+.81*upper);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`})}function Jx(n,t,e){const{id:i,open:s,top:r,tail:a,side:o,snout:l,vintage:c,modern:h,wb:d,front:u,hatch:p}=t,{paint:b,trim:g,metal:m,black:f,smoke:y,light:_}=e,M=-1,R=d+.294;pt(n,g,24,.0029,S=>{const v=S*2*Math.PI,x=w=>c?Math.sign(w)*Math.abs(w)**.48:w;return yt(o(M,R+.099*x(Math.cos(v)),.742+.066*x(Math.sin(v))),-.006)});for(const S of[-1,1]){pt(n,g,12,.003,x=>yt(o(S,nt(-1.836,-1.582,x),.548+x*.053),S*.004));const v=o(S,-.985,.659);h?X(n,m,1.026*S,.91,-.764,.115,.012,.019,.005).rotation.y=S*.245:(X(n,g,...v,.025,.041,.093,.012),X(n,c?Bt(13986069):m,...yt(v,.011*S),.015,.028,.077,.009)),p&&pt(n,g,23,.004,x=>a(S*(.582+.112*x),.569+x*.331,.006))}const E=i==="fuji"||i==="shiden";if(s){ct(n,g,28,13,(S,v)=>yt(r((2*S-1)*(.92-.14*v**5),nt(u+.052,.743,v)),0,.009)),X(n,f,0,.914,.184,1.308,.069,.858,.033),X(n,g,0,.941,u+.131,1.25,.067,.139,.024);for(const S of[-1,1])X(n,g,S*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,X(n,f,S*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,X(n,b,S*.369,1.079,.457,.27,.042,.039,.009),pt(n,i==="reika"?g:m,22,.026,x=>[S*.365+.183*Math.cos(x*Math.PI),.927+.312*Math.sin(x*Math.PI),.512]),ct(n,y,8,14,(x,w)=>yt(r(S*nt(.991,.804,w),nt(-1.035+.725*w,u+.044,x)),S*.013,.014)),Ot(n,new di(1,18,8),i==="reika"?b:g,S*.365,.88,.694).scale.set(.238,.149,.323);pt(n,g,24,.024,S=>yt(r((2*S-1)*.802,u+.029),0,.014)),pt(n,_,12,.012,S=>yt(r((2*S-1)*.249,.928),0,.012))}if(c){const S=i==="kiri",v=E?m:g;for(const x of[-1,1]){const w=d-t.archR-.002,C=d+t.archR+.002;for(const[A,L]of[[-1.84,-C],[-w,w],[C,1.84]]){const I=(D,N,U,z)=>ct(n,D,21,4,(W,at)=>yt(o(x,nt(A,L,W),nt(N,U,at)),x*z*(1-.97*Math.pow(Math.abs(nt(A,L,W))/1.84,40))));S&&I(g,.145,.438,.013),I(g,S?.428:.405,S?.479:.467,.02),I(v,.445,.454,.023),(i==="shiden"||S||i==="anzu")&&I(S?g:m,.49,.508,.012),S&&A===-w&&I(g,.126,.239,.047)}if(i==="shiden"||i==="kiri")for(let A=0;A<4;A++)ct(n,g,7,3,(L,I)=>{const D=nt(.63,1.027,L)-.243*I;return yt(r(x*(.97-.032*A-.022*I),D-.07*A),x*.025,.012)})}if(!e.panels)for(const x of[a,l]){const w=(C,A,L,I)=>ct(n,C,70,6,(D,N)=>yt(x(D*2-1,nt(A,L,N),I),.003*(D*2-1)));w(g,.411,.479,.012),w(v,.452,.468,.016),S&&w(g,.145,.441,.009)}if(E&&!e.panels){for(let x=0;x<3;x++)ct(n,m,12,1,(w,C)=>l((2*w-1)*.232,.546+x*.036+.01*C,.021));pt(n,m,36,.009,x=>a((x*2-1)*.97,.559,.013))}if(i==="nagi"){const x=Bt(15006207);for(const w of[-1,1]){const C=.556*w;X(n,g,C,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,X(n,b,C,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,X(n,m,C,.839,-1.903,.305,.124,.033,.011),X(n,x,C,.839,-1.926,.273,.097,.019,.008)}for(let w=0;w<8;w++){const C=.528+.135*w;ct(n,g,22,3,(A,L)=>yt(r((2*A-1)*.733,C+L*.098),0,.028+.009*L))}for(const w of[-1,1])pt(n,g,20,.014,C=>yt(r(.733*w,.528+1.044*C),0,.03))}}if(i==="seto")for(const S of[-1,1]){pt(n,m,28,.021,v=>yt(r(S*.656,nt(-.54,1.348,v)),0,.016+.075*Math.sin(v*Math.PI)**.4));for(const v of[-.491,.453,1.29])X(n,g,...r(S*.656,v),.067,.123,.142,.015)}if(i==="ibuki"){X(n,b,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,X(n,g,0,.88,-1.71,.61,.087,.032,.012);for(const S of[-.228,-.075,.075,.228])X(n,f,S,.881,-1.731,.135,.066,.012,.004)}if(i==="enrai"){ct(n,g,32,12,(S,v)=>yt(r((2*S-1)*(.667+.077*v),nt(-1.84,-1.142,v)),0,.008));for(const S of[-1,1])for(let v=0;v<4;v++){const x=-1.65+.091*v;ct(n,f,8,3,(w,C)=>yt(r(S*(.256+.295*w),x+.051*C-.047*w),0,.017)),ct(n,g,8,1,(w,C)=>yt(r(S*(.256+.295*w),x+.026*C-.047*w),0,.026+.015*C))}}if(h||i==="enrai"){for(const S of[-1,1]){if(i==="enrai"){const v=(x,w)=>{const C=.583+.227*x+.103*(1-w),A=.321+.236*w+.075*x-.051*x*(1-w);return yt(o(S,C,A),S*(.011+.046*w*x))};ct(n,g,16,8,v),pt(n,b,18,.018,x=>v(x,1)),pt(n,b,12,.015,x=>v(1,x));for(let x=0;x<3;x++)ct(n,f,9,3,(w,C)=>yt(v(w,.21+.196*x+.079*C),S*(.005+.013*C)))}else if(i==="guren"||i==="tsuki"){const v=(x,w)=>yt(o(S,-.859+x*(i==="tsuki"?.342:.214)+.026*w,.674+.045*w-.024*x+.01*w*x),S*.016);ct(n,g,12,5,v),pt(n,m,13,.006,x=>v(x,.922)),pt(n,y,13,.006,x=>v(x,.415))}t.gt&&ct(n,g,20,4,(v,x)=>yt(o(S,(v*2-1)*(d-.391),.113+.068*x+.105*x*v**6),.06*S)),i==="guren"&&ct(n,b,16,1,(v,x)=>yt(o(S,(v*2-1)*.89,.119+.012*x),.064*S))}t.gt&&ct(n,g,34,5,(S,v)=>l((2*S-1)*.98,.106+.043*v,.048)),!p&&!s&&ct(n,g,14,6,(S,v)=>{const x=S*Math.PI*2;return[.037*Math.sin(x)*(1-v),t.roof-.043+.107*v,t.rear-.124+.135*Math.cos(x)*(1-v)+.087*v]}),(i==="guren"||i==="tsuki")&&ct(n,_,28,2,(S,v)=>a((2*S-1)*.298,.699+v*.014,.022))}}const Ai=(n,t,e)=>Math.max(t,Math.min(n,e));class Mc{constructor(){P(this,"value",0);P(this,"rate",0)}reset(){this.value=this.rate=0}step(t,e,i,s){const r=e*e*(t-this.value)-2*i*e*this.rate;this.rate+=r*s,this.value+=this.rate*s}}class tM{constructor(t){P(this,"nose",new Mc);P(this,"lean",new Mc);P(this,"bump",new Mc);P(this,"shift",!1);P(this,"previous",0);P(this,"response");P(this,"compliance");P(this,"wheelbase");P(this,"pitch",0);P(this,"roll",0);P(this,"lift",0);this.wheelbase=t.chassis.wheelbase,this.response=Ai(Math.sqrt(1265/t.mass),.84,1.18),this.compliance=Ai((t.year<1990?1.08:.98)*Math.sqrt(t.mass/1265),.84,1.18)}reset(){this.nose.reset(),this.lean.reset(),this.bump.reset(),this.pitch=this.roll=this.lift=this.previous=0,this.shift=!1}step(t,e,i,s,r,a,o,l){(e<this.previous-.05||i<.03&&e<.01)&&this.reset(),this.previous=e;const c=Ai(i/12,0,1),h=Ai(s/9.81,-1.25,1.3)*this.compliance,d=Ai(r/9.81,-1.15,1.15)*this.compliance,u=l?0:c*(o===3?.012:o===1?.005:.0015),p=_=>u*(.66*Math.sin(_*.68)+.38*Math.sin(_*1.27+.14)+.14*Math.sin(_*2.45)),b=p(e),g=p(e-this.wheelbase),m=(.024*h*2.6+b-g)/this.wheelbase;!l&&a&&!this.shift&&i>3&&(this.nose.rate-=.165),this.shift=a;const f=Math.ceil(Ai(t,0,.16)*120),y=Ai(t,0,.16)/Math.max(1,f);for(let _=0;_<f;_++)this.nose.step(m,13.2*this.response,.67,y),this.lean.step(d*.043,11.8*this.response,.7,y),this.bump.step(.5*(b+g)-Math.abs(d)*.004,17.1*this.response,.62,y);this.pitch=Ai(this.nose.value,-.028,.029),this.roll=Ai(this.lean.value,-.049,.049),this.lift=Ai(this.bump.value,-.017,.017)}}function eM(n,t,e){const{front:i,rear:s,rearBase:r,roof:a,top:o,glassInset:l,doors:c,hatch:h,vintage:d,touring:u,modern:p}=t,{paint:b,trim:g,metal:m,black:f,window:y,backlight:_}=e,M=l+.012,R=.992,T=(A,L)=>A?r-.025-.065*L*L:-1.111+.078*L*L,E=(A,L)=>A?s-.069*L*L:i+.076*L*L,S=A=>nt(M-.012,M-.046,A),v=u||d,x=(A,L,I=.009)=>pt(n,A,24,I,L);for(const A of[!1,!0]){const L=A?1:-1,I=S(0),D=T(A,1),N=(U,z)=>{const W=2*U-1;return o(S(z)*W,nt(T(A,W),E(A,W),z))};ct(n,b,52,19,(U,z)=>{const W=2*U-1;return o(W,nt(L*1.84,T(A,Math.min(1,Math.abs(W)/I)),z))}),ct(n,A?_:y,28,12,N),x(g,U=>N(U,0),.016),x(g,U=>N(U,1),.013);for(const U of[-1,1])ct(n,b,5,14,(z,W)=>o(U*nt(S(W),M,z),nt(D,E(A,1),W))),x(g,z=>N((U+1)/2,z),.009),v&&x(m,z=>yt(N((U+1)/2,z),.009*U,.005),.004);if(A)h&&(pt(n,g,12,.012,U=>yt(N(.426+.321*U,.108+.058*U),0,.007,.016)),X(n,g,...yt(N(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const U of[0,.418])pt(n,g,12,.008,z=>yt(N(.037+U+z*.401,.049+.053*z),0,.008)),pt(n,g,6,.01,z=>yt(N(.095+U+z*.226,.017+.066*z),0,.007))}const w=S(1);ct(n,b,38,17,(A,L)=>{const I=M*(2*A-1),D=Math.min(1,Math.abs(I)/w);return o(I,nt(E(!1,D),E(!0,D),L))});for(const A of[-1,1]){const L=T(!1,1),I=T(!0,1),D=W=>nt(-.946,i+.141,W)+.063*W**6,N=W=>nt(Math.min(I-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),W)-.066*W**6,U=(W,at)=>o(A*nt(R,M,at),W),z=(W,at)=>U(nt(D(at),N(at),W),at);ct(n,y,31,12,z),ct(n,b,5,14,(W,at)=>U(nt(L,D(at),W),at)),ct(n,b,12,14,(W,at)=>U(nt(N(at),I,W),at)),ct(n,b,33,2,(W,at)=>o(A*nt(R,1,at),nt(L,I,W)));for(const W of[0,1])x(g,at=>z(W,at),.014),x(g,at=>z(at,W),.013),v&&x(m,at=>yt(z(at,W),A*.012,.006),.006);for(const W of c&&h?[.062,.987]:c?[.062]:[.516]){const at=(ht,mt)=>yt(U(Math.min(N(mt)-.008,W+mt*(c?.044:-.094))+(ht-.5)*(c?.107:.058),mt),A*.008,.004);(c||h||d||s>.56)&&(ct(n,g,2,13,at),x(f,ht=>yt(at(.48,ht),.004*A),.004))}x(g,W=>yt(o(A*nt(.778,.885,W),nt(r,1.829,W)),0,.004),.0034),e.panels||x(g,W=>yt(o(A*nt(.612,.772,W),nt(-1.84,-1.041,W)),0,.004),.0038)}const C=a-.414;X(n,f,0,.743,.082,1.449,.108,2.26,.037),X(n,g,0,.814,-.781,1.316,.119,.418,.047),X(n,f,.34,.866,-.649,.435,.092,.152,.044),X(n,g,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),X(n,f,0,a-.164,i-.038,.243,.068,.045,.014),X(n,f,0,a-.111,i-.042,.021,.11,.023);for(const A of[-1,1]){X(n,g,A*.355,C+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const L of[-1,1])X(n,g,A*.355+L*.185,C+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const L of[-1,1])X(n,m,A*.355+L*.067,C+.197,.174,.011,.095,.011);X(n,g,A*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,X(n,f,A*.728,.782,0,.071,.133,1.829),c&&X(n,g,A*.36,a-.327,.897,.227,.178,.122,.041)}(p||u)&&X(n,f,0,.91,-.723,.253,.114,.055,.009)}function nM(n,t,e){const{paint:i,trim:s,smoke:r,black:a}=e,{id:o,year:l}=t,c=Va[o],h=uh[o],d=l<1990,u=l>=2010,p=o==="wakaba"||h?.kind==="hatch"||h?.kind==="wagon",b=o==="hakurei"||d&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||h?.kind==="open"||h?.kind==="fastback"&&!b,m=o==="raijin",f=h?.kind==="open",y=h?.kind==="sedan"||h?.kind==="wagon"||o==="hayate",_=1.84,M=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",R=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),T=o==="nagi"||o==="homura"||o==="reika",E=R||o==="kiri"||o==="hayate"||o==="shiden",S=u&&!f?.032:R?.02:0,v=R?.02:u?.013:E?.008:0,x=h?.scale??(p?[.874,1,.907]:b?[.918,1,1.039]:g?[.917,1,.98]:m?[.911,1,1.018]:[.905,1,1.01]),w=t.chassis.wheelbase/(2*x[2]),C=x[1]/x[2],A=Ge([[-1.84,c?.front??(T?.693:b?.755:u?.729:.708)],[-1.39,u||R?.818:.787],[-.83,.813],[.1,u&&!f?.848:.816],[.72,u?.904:R?.87:.849],[1.34,(u?.929:d?.856:g?.9:.872)+S],[1.84,c?.rear??(p?.907:b?.886:g?.853:.876)+S]]),[L,I,D,N]=h?.cabin??[b?-.54:p?-.58:g?-.286:-.404,p?1.202:b?.7:g?.388:m?.532:.581,p?1.818:b?1.398:g?1.746:m?1.612:1.573,p?1.432:b?1.362:g?1.232:m?1.29:1.313],U=N+(p?.019:T?.014:R?.012:0),z=d?.843:u?.874:.858,W=Ge([[-1.84,A(-_)+.028],[-1.35,.812],[-1.13,z],[nt(-1.13,L,.192),nt(z,U,.17)],[nt(-1.13,L,.79),nt(z,U,.78)],[L,U-(d?.029:.066)],[nt(L,I,.49),U],[I,U-(d?.022:.039)],[nt(I,D,.216),nt(U,A(D)+.045,.224)],[nt(I,D,.834),nt(U,A(D)+.045,.856)],[D,A(D)+.048],[1.84,A(_)+.032]]),at=Ge([[-1.84,.872],[-1.34,(d?.929:.945)+v*.82],[-.78,.9],[-.06,.891],[.63,.916+v*.41],[w,(u&&!p?1.008:g?.992:p?.935:.97)+v],[1.84,(b?.927:.894)+v*.95]]),ht=Ge([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),mt=t.wheelRadius/x[1],At=mt,q=mt+(M||p||d?.051:.039),B=q*C;function J(Y,Tt){const dt=Math.abs(Math.abs(Y)-w),Dt=A(Y),Zt=Dt-(u?.132-.042*Y:.093),zt=(u?.023:.012)*Math.exp(-(((Tt-Zt)/.035)**2)),O=(R?.023:u?.018:d?.005:.009)*(1-Qe(.57,1.05,Math.abs(Y)))*Math.exp(-(((Tt-.377-.057*Y)/.133)**2)),k=(u?1.4:d?.52:1)*Qe(.26,.65,Tt)*(1-Qe(.29,.655,dt))*(b?.018:.028);return at(Y)+ht(Tt)*(d?.58:1)+k+zt-O-(b?.041:.061)*Qe(Dt-.079,Dt,Tt)}const et=(Y,Tt,dt)=>[Y*J(Tt,dt),dt,Tt],ut=d?.812:p||M?.805:b?.792:R?.745:u?.738:.762,st=Ge([[0,1],[.43,.983],[ut-.054,.954],[ut,.895],[nt(ut,1,.75),.23],[1,0]]),Et=(Y,Tt)=>{const dt=A(Tt),Dt=W(Tt)-dt,Zt=J(Tt,dt),zt=Math.abs(Y),O=Qe(.045,.204,Dt),k=Qe(.81,1.44,Tt)*(R?.058:g?.031:.012),Q=st(zt);let ot=dt+Dt*nt(1-zt*zt,Q,O);const lt=1-Qe(-1.37,-1.085,Tt);if(ot+=lt*((u?.048:.024)*Math.exp(-(((zt-.736)/.148)**2))-(T?.035:.015)*(1-zt*zt)),d||(ot+=.024*(1-Qe(.43,.615,zt))*lt),!p&&R&&(ot+=.034*Qe(.52,.821,zt)*(1-Qe(.83,1,zt))*Qe(.404,1.34,Tt)),f){const It=1-Qe(L+.055,L+.087,Tt),bt=dt+.043*(1-zt*zt);ot=nt(ot,nt(bt,ot,It),1-Qe(.785,1.12,Tt))}const tt=p?.212*(1-zt**6)*Qe(1.06,1.826,Tt):0;return[Y*(Zt-k*O*Q),ot,Tt+tt]},se=Ge([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),G=Ge([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function ce(Y,Tt,dt){const Dt=Math.abs(Tt),Zt=Y?_:-_;if(c){const tt=J(Zt,dt),It=J(Zt,Math.min(dt,.62)),bt=nt(tt,It,.56*(1-Qe(.77,.99,Dt))*(1-Qe(A(Zt)-.09,A(Zt),dt)));return[Tt*bt,dt,Zt+(Y?1:-1)*L5(c,Y,Tt,dt)]}const zt=(Y?se:G)(dt)-_,O=d?.049:b?.106:f?.47:g?.37:.249,Q=1-O*(Tt*Tt)-(1-O)*Math.pow(Dt,d?32:b?19:12),ot=u||R?(Y?.027:.035)*Qe(.48,.812,Dt)*(1-Qe(.89,.997,Dt))*Math.sin(Math.PI*Qe(.24,.59,dt)):0,lt=Y?.063*(1-Qe(.218,.317,Dt))*Qe(.243,.325,dt)*(1-Qe(.502,.563,dt)):0;return[Tt*J(Zt,dt),dt,Zt+(Y?1:-1)*(zt*Q-lt-ot)]}const Qt=(Y,Tt,dt=0)=>yt(ce(!0,Y,Tt),0,0,dt),Ft=(Y,Tt,dt=0)=>yt(ce(!1,Y,Tt),0,0,-dt);for(const Y of[-1,1]){const Tt=lt=>Math.abs(Math.abs(lt)-w),dt=lt=>{const tt=Tt(lt);return tt<B?At+Math.sqrt(B*B-tt*tt)/C:.145},Dt=[-_,-w-B-.008,-w+B+.008,w-B-.008,w+B+.008,_];for(let lt=0;lt<5;lt++){const tt=lt%2,It=tt?34:lt===2?18:6,bt=_t=>nt(Dt[lt],Dt[lt+1],tt?(1-Math.cos(_t*Math.PI))*.5:_t),Gt=lt===2&&e.panels&&o!=="raijin"?e.panels:void 0,$t=ct(n,Gt??i,It,16,(_t,Xt)=>{const $=bt(_t),vt=A($),wt=dt($),Ut=nt(wt,vt,1-(1-Xt)**1.32);return et(Y,$,Ut)});if(Gt&&$d($t,"side",(_t,Xt)=>(1-Xt)**1.32),!tt)continue;const gt=lt===1?-w:w,Lt=(_t,Xt)=>{const $=gt-Xt*Math.cos(_t*Math.PI),vt=At+Xt/C*Math.sin(_t*Math.PI);return et(Y,$,vt)};ct(n,i,34,4,(_t,Xt)=>yt(Lt(_t,B+.047*Xt),Y*(.014*(1-Xt*Xt)+.001))),ct(n,s,34,1,(_t,Xt)=>yt(Lt(_t,B),Y*(.014-.17*Xt)));for(const _t of[-1,1])ct(n,s,1,2,(Xt,$)=>yt(et(Y,gt+_t*(B+.003),nt(.143,At,$)),-Y*Xt*.184));const Kt=new Tn(q+.024,36),Vt=Ot(n,Kt,a,Y*.691,At,gt);Vt.rotation.y=Y*Math.PI/2,Vt.scale.x=C}const Zt=Ge([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);ct(n,i,18,6,(lt,tt)=>{const It=(2*lt-1)*(w-B-.008);return yt(et(Y,It,.126+tt*(.138+.04*lt**5)),Y*Zt(tt))}),ct(n,s,15,2,(lt,tt)=>{const It=(2*lt-1)*(w-B-.012);return yt(et(Y,It,(d||M?.13:.107)+.037*tt),Y*(.041-.008*tt))});for(const lt of y?[-.91,.066,.914]:[-.897,.645])pt(n,s,17,.0036,It=>{const bt=lt+(lt>0?-.035:.068)*(1-It)**4+(lt>0?.059:.044)*Math.sin(It*Math.PI);return yt(et(Y,bt,nt(.222,A(bt)-.014,It)),Y*.0036)});for(const lt of y?[-.082,.754]:[.498]){const tt=et(Y,lt,A(lt)-.129);X(n,s,tt[0],tt[1],tt[2],.021,.041,.153,.009),X(n,i,tt[0]+Y*.011,tt[1]+.009,tt[2],.012,.019,.129,.005)}pt(n,s,28,.0034,lt=>{const tt=nt(-.927,.712,lt);return yt(et(Y,tt,A(tt)-.044),Y*.001)});const zt=o==="fuji",O=zt?-1.54:u?-.713:p?-.786:-.804;if(zt&&X(n,s,Y*.853,.816,O,.039,.14,.046,.012),d){zt||X(n,s,Y*.819,.846,O,.063,.114,.087,.019),X(n,s,Y*.88,.875,O,.21,.038,.048,.012).rotation.z=Y*.33,X(n,o==="fuji"?e.metal:s,Y*.981,.948,O,.196,.115,.099,.029),X(n,r,Y*.981,.948,O+.048,.172,.096,.018,.008);continue}const k=X(n,s,.884*Y,.866,O,.226,.047,.077,.021);X(n,s,Y*.818,.85,O,.072,.095,.124,.031),k.rotation.z=Y*.264;const Q=Ot(n,new di(1,18,10),i,Y*.984,.908,O+.023);Q.scale.set(.119,.069,.097),Q.rotation.y=-Y*.31;const ot=Ot(n,new di(1,16,8),r,Y*.991,.909,O+.072);ot.scale.set(.105,.054,.039),ot.rotation.y=-Y*.31}for(const Y of[!1,!0]){const Tt=Y?_:-_,dt=A(Tt),Dt=Y?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,dt]:[.113,.18,.27,.45,.568,.656,dt];if(c&&e.panels){const Zt=ct(n,e.panels,68,Y?36:27,(zt,O)=>ce(Y,zt*2-1,nt(Dt[0],dt,O)));$d(Zt,Y?"rear":"front",(zt,O)=>1-O)}else{const Zt=Dt.slice(0,-1).filter(zt=>zt<dt).concat(dt);for(let zt=0;zt<Zt.length-1;zt++)ct(n,zt===0?s:i,34,3,(O,k)=>ce(Y,2*O-1,nt(Zt[zt],Zt[zt+1],k)))}ct(n,i,34,6,(Zt,zt)=>{const O=Zt*2-1;return yt(Bu(ce(Y,O,dt),Et(O,Tt),zt),0,.029*Math.sin(Math.PI*zt)*(1-O*O))})}if(X(n,a,0,.127,0,1.52,.045,4.12),!f)eM(n,{top:Et,front:L,rear:I,rearBase:D,roof:U,glassInset:ut,doors:y,hatch:p,vintage:d,touring:M,modern:u},e);else{ct(n,i,56,78,(Tt,dt)=>Et(2*Tt-1,nt(-_,_,dt)));const Y=(Tt,dt,Dt,Zt)=>{const zt=Tt*2-1,O=1-zt*zt,k=nt(-1.013-.13*O-Dt,L+.048-.077*O+Dt,dt);return yt(Et(zt*(nt(.791,ut-.028,dt)+Dt),k),0,Zt)};ct(n,s,26,18,(Tt,dt)=>Y(Tt,dt,.022,.006)),ct(n,r,26,18,(Tt,dt)=>Y(Tt,dt,0,.011))}return c||pt(n,s,26,.0045,Y=>Qt(nt(-.994,.994,Y),.558,.004)),{id:o,design:h,vintage:d,modern:u,open:f,front:L,roof:U,rear:I,rearBase:D,tail:Qt,snout:Ft,side:et,top:Et,wb:w,wheelR:mt,wheelY:At,archR:B,gt:R,flared:E,touring:M,shoulderWidth:v,scale:x,zFactor:C,doors:y,hatch:p,square:b,gold:m,low:g}}function iM(n,t){return new We({uniforms:{studio:t.uniforms.studio,night:t.uniforms.night,pigment:{value:new he(n?11630617:10949403)}},vertexShader:`
      varying vec3 p,n;
      void main(){
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 p,n;
      uniform vec3 pigment;
      uniform bool studio,night;
      void main(){
        vec3 N=normalize(n);
        float face=abs(N.x);
        float bridge=1.-smoothstep(.005,.010,abs(p.y));
        float seam=smoothstep(.018,.023,abs(p.z))*(1.-smoothstep(.024,.029,abs(p.z)));
        float bolt=length(vec2(abs(p.y)-.043,p.z+.011));
        float light=.32+.54*max(N.y,0.)+.43*face+.28*N.z;
        vec3 color=pigment*light*(1.-.38*bridge-.42*seam);
        color+=vec3(.16,.13,.11)*pow(max(0.,.78*face+.62*N.z),16.);
        color=mix(color,vec3(.019),1.-smoothstep(.005,.008,bolt));
        color=mix(color,vec3(.34,.32,.29),1.-smoothstep(.002,.004,bolt));
        gl_FragColor=vec4(color*(studio?1.:night?.31:.77),1.);
        #include <colorspace_fragment>
      }`})}function m1(n,t,e){const{metal:i,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:l,square:c,low:h}=t,d=p1(a,i),u=iM(l,i),p=[],b=i.clone();b.uniforms.garage.value=i.uniforms.garage.value,b.uniforms.city.value=i.uniforms.city.value,b.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const g=Bt(16777215,_e(256,256,m=>{const f=m.createRadialGradient(128,128,0,128,128,128);for(const[y,_]of[[0,"#17191f"],[.4,"#323238"],[.43,"#191a1c"],[.46,"#393a3c"],[.48,"#71716e"],[.55,"#494b4f"],[.78,"#676969"],[.94,"#505256"],[.965,"#85827d"],[.985,"#2d2b29"],[1,"#17181a"]])f.addColorStop(y,_);m.fillStyle=f,m.fillRect(0,0,256,256),m.translate(128,128);for(let y=0;y<35;y++)m.beginPath(),m.arc(0,0,55+y*2,0,2*Math.PI),m.strokeStyle=y%3===0?"#12151d91":"#dde0da67",m.lineWidth=.55,m.stroke();for(let y=0;y<22;y++){m.rotate(Math.PI/11);for(const _ of[76,91,106])m.fillStyle="#aba79e",m.beginPath(),m.arc(_+.45,_-89.4,3.15,0,Math.PI*2),m.fill(),m.fillStyle="#11131a",m.beginPath(),m.arc(_,_-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const f=new Ae,y=(w,C,A=36)=>{const L=C.map(([N,U])=>new kt(U,N*m)),I=new ul(L,A);w===d&&f1(I,m);const D=Ot(f,I,w);D.rotation.z=-Math.PI*.5},_=t.design?.rims[2]??(l?.188:h?.215:.213);y(d,[[-.127,_],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.125,_+.026],[.118,_]],48),y(s,[[.12,_+.009],[.124,_+.014],[.124,_+.022],[.121,_+.026]]),y(s,[[.042,_-.025],[.101,_-.024],[.11,_-.022]]),y(i,[[.105,_-.021],[.104,_-.021],[.127,_-.012],[.128,_-.004],[.121,_+.004],[.094,_+.007]]),y(s,[[.035,0],[.036,_-.017]]),y(i,[[.125,_-.007],[.131,_-.004],[.127,_+.002]]);const M=Ot(f,new Tn(_*.805,32),g,.048*m,0,0);M.rotation.y=m*Math.PI/2;const R=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),T=Math.abs(R),E=t.vintage||t.id==="kagero"||t.id==="hakurei",S=["hakurei","kagero","wakaba","raijin","anzu","ibuki"].includes(t.id),v=["guren","reika","hayate","yoimi"].includes(t.id);for(let w=0;w<T;w++)for(const C of R<0?[-1,1]:[0]){const A=w*Math.PI*2/T,L=(I,D)=>{const N=nt(.038,_-.008,I),U=(nt(S?.034:.029,E?.021:v?.032:.022,I)+.012*I**7-.004*Math.sin(I*Math.PI))*(C?v?.58:.51:T>=8?.63:h?.97:1),z=A+C*(v?.218:.149)*I**1.31+(S?.01:c?.024:h?.05:E?.03:.172)*I+(D*2-1)*U/N;return[m*((E?.078:.09)+(.121-(E?.078:.09))*I+.006*Math.sin(D*Math.PI)-(S||v?.0046*Math.exp(-(((D-.5)*8)**2))*Math.sin(I*Math.PI):0)-.008*Math.abs(2*D-1)**5+(S?.003:.01)*Math.sin(I*Math.PI)-.009*I**8),Math.cos(z)*N,Math.sin(z)*N]};ct(f,b,6,6,L),(v||S)&&ct(f,i,6,2,(I,D)=>yt(L(I,.08+(v?.285:.089)*D),m*.0016));for(const I of[0,1])ct(f,s,5,1,(D,N)=>yt(L(D,I),-m*.023*N))}if(y(b,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),y(r,[[.109,0],[.11,.027]],18),y(i,[[.109,.028],[.113,.026],[.112,.023]],18),E&&t.vintage)for(let w=0;w<16;w++){const C=w*Math.PI/8;Ot(f,new tn(.004,.005,.013,5),b,.123*m,(_-.013)*Math.cos(C),(_-.013)*Math.sin(C)).rotation.z=Math.PI/2}const x=t.vintage||t.hatch?4:5;for(let w=0;w<x;w++){const C=w*2*Math.PI/x;Ot(f,new tn(.0115,.0115,.009,9),r,.106*m,Math.cos(C)*.041,Math.sin(C)*.041).rotation.z=Math.PI/2,Ot(f,new tn(.008,.008,.012,6),i,.113*m,Math.cos(C)*.041,Math.sin(C)*.041).rotation.z=Math.PI/2}fi(f);for(const w of[-o,o]){const C=((w<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(w<0?.73:1.06))*m,A=f.clone();A.position.set(C,a,w);const L=new Ae;L.position.copy(A.position),L.scale.z=t.zFactor,A.position.set(0,0,0),L.add(A),n.add(L),p.push(A);const I=w<0?1:-1,D=X(L,u,.056*m,.032,I*_*.593,.031,.129,.074,.018);D.rotation.x=-.278*I,w>0&&D.scale.set(1,.867,.915)}}return p}function sM(n,t,e){const{paint:i,trim:s,light:r}=e,{hatch:a,square:o,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",u=t.id==="ibuki",p=u?i:s,b=u?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=u?.763:d?.888:.766;ct(n,p,26,12,(f,y)=>{const _=f*2-1,M=y*2*Math.PI;return[_*g,b+.025*Math.sin(M)+.023*Math.cos(M)+.034*_*_,2.024+(d?.156:.105)*Math.cos(M)-.081*_*_]});for(const f of[-1,1]){const y=u?.735:d?.496:.659;ct(n,p,14,9,(_,M)=>{const R=_*2*Math.PI;return[f*(y+(.032+.015*(1-M))*Math.sin(R)+.011*M),nt(.834,b+.023,M),1.874+M*.125+(.105-.041*Math.sin(M*Math.PI))*Math.cos(R)]}),X(n,s,f*y,.901,1.885,.13,.036,.273,.017),d&&(ct(n,p,10,10,(_,M)=>{const R=2*Math.PI*_;return[f*(g+.018*Math.sin(R)),b-.066+M*.183,1.953+M*.041+Math.cos(R)*(.166+.036*Math.sin(M*Math.PI))]}),u||(X(n,i,f*(g+.017),b+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}u&&X(n,r,0,b+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,u=t.rear-1.202;for(const p of[-1,1])X(n,s,p*.55,1.38+d,1.32+u,.103,.082,.235,.034);ct(n,i,20,12,(p,b)=>{const g=b*Math.PI*2,m=p*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+u+.145*Math.cos(g)-.054*m*m]}),X(n,r,0,1.401+d,1.524+u,.361,.021,.014)}else if(c||l||h==="lip")ct(n,i,30,12,(d,u)=>{const p=d*2-1,b=u*Math.PI*2;return[p*.84,.924+.045*Math.sin(b)+.043*Math.cos(b)-.041*p**4,2.001+.116*Math.cos(b)-.202*p**4]});else{const d=o?1.047:1.063;for(const p of[-1,1])ct(n,i,18,9,(b,g)=>{const m=b*Math.PI*2,f=1.831+g*.092,y=.146-.078*Math.sin(Math.PI*g);return[p*(.701+.054*g+.043*Math.sin(m)),nt(.84,d,g),f+y*Math.cos(m)]});const u=(p,b)=>{const g=p*2-1,m=b*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};ct(n,o?s:i,26,14,u);for(const p of[0,1])ct(n,i,14,1,(b,g)=>Bu(u(p,b),u(p,0),g));X(n,r,0,d+.043,2.14,.351,.017,.014)}}}function rM(n,t,e,i){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:l,smoke:c,black:h}=i,d=s==="altair",u=s==="zenith",p=s==="astra",b=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,f=u?2.414:b?2.046:2.256,y=d?-2.384:b?-2.129:-2.279,_=Bt(p?1632511:g?16756279:16724036),M=Bt(14811135),R=d?.49:g?-.091:u?-.343:p?-.247:0,T=p?1.049:d?1.268:u?1.078:1.146,E=p?.45:d?.753:u?.507:.683,S=Ge([[y,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[f,g?.849:.671]]),v=Ge([[y,.598],[-1.753,.847],[-m,.916],[-.12,p?.518:.768],[.674,.665],[m,.939],[f,.816]]),x=(U,z)=>[v(z)*U,S(z)-.078*U*U-.124*U**8,z];ct(t,a,38,59,(U,z)=>x(2*U-1,nt(y,f,z))),X(t,h,0,.174,0,1.358,.192,f-y-.144,.075);const w=(U,z,W=0)=>{const at=z-R,ht=Math.max(0,1-(at/(at<0?1.27:1.489))**2),mt=U*1.545;return[(E*Math.sqrt(ht)+W)*Math.sin(mt),S(z)-.121+((T-.596)*ht+W)*Math.max(0,Math.cos(mt))**(d?.47:.814),z]};ct(t,c,42,48,(U,z)=>w(2*U-1,nt(-1.24,1.478,z)+R)),p||ct(t,a,24,23,(U,z)=>w((2*U-1)*(u?.391:.584),R+nt(-.236+.164*(2*U-1)**2,.462,z),.009));const C=S(f),A=Ge([[y,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,p?.311:d?.694:.518],[.635,.688],[m,.881],[f,C+.034]]),L=Ge([[y,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,p?.836:.906],[m,1.044],[f,.94]]);for(const U of[-1,1]){const z=(q,B)=>{const J=q*Math.PI*.5,et=p||u?.228:.35;return[U*(L(B)-et*(1-Math.sin(J))),A(B)-.077*(1-Math.cos(J))-.082*(1-Math.cos(J))**4,B]};ct(t,a,24,78,(q,B)=>z(2*q-1,nt(y,f,B))),ct(t,o,34,3,(q,B)=>{const J=nt(y,f,q);return yt(z(-1,J),-U*.069*B,-.335*B)});const W=r+.043,at=(q,B)=>[U*(L(q)-.026*(1-B)),B,q];for(const[q,B,J]of[[y,-m-W,0],[-m-W,-m+W,-m],[-m+W,m-W,0],[m-W,m+W,m],[m+W,f,0]]){const et=(ut,st)=>{const Et=nt(q,B,ut),se=J?r+Math.sqrt(Math.max(0,W*W-(Et-J)**2)):.096,G=z(1,Et);return[G[0]-U*(J?0:.12)*(1-st)*(.42+Math.sin(st*2.9)),nt(se,G[1],st),Et]};ct(t,J||d?a:o,46,9,et),J?(pt(t,o,44,.011,ut=>et(ut,0)),ct(t,h,44,2,(ut,st)=>yt(et(ut,0),-U*.219*st))):(ct(t,a,25,4,(ut,st)=>yt(et(ut,st*.146),U*.037*(1-st),.01)),pt(t,p?_:l,22,.008,ut=>yt(et(ut,.059),U*.044)))}ct(t,a,32,12,(q,B)=>{const J=nt(-.928,.953-.417*(1-B),q);return[U*(L(J)-(.035+.207*(1-q)*Math.sin(Math.PI*B))*(1-B*.28)),nt(.168,A(J)-.073,B),J]});for(let q=0;q<(p?2:4);q++)pt(t,o,12,.014,B=>at(.51+q*.063+.138*B,.222+.287*B));pt(t,a,36,p?.016:.025,q=>w(U*(.621+.251*q),R-.104-.892*q,.009)),pt(t,a,33,.036,q=>w(U*(.476+.412*q),R+.433+.571*q,.021)),p||(pt(t,o,13,.017,q=>[U*(.579+.297*q),.682+.187*q,R-.566-.083*q]),X(t,a,U*.921,.86,R-.658,.174,.064,.131,.026));const ht=(q,B)=>[U*(.143+.781*q),.123+B*(.253+.065*q),y+.163*q**3+.07*B];ct(t,o,18,6,ht),pt(t,a,25,.038,q=>ht(q,1)),pt(t,o,25,.038,q=>ht(q,0));for(let q=0;q<(g?3:2);q++){const B=J=>yt(z(nt(-.642,.676,J),y+.072+.072*q+.158*J),0,.012);pt(t,h,14,.032,B),pt(t,M,14,.013,J=>yt(B(J),0,.021,-.015))}on(t,8972287,U*.702,.542,y-.017,.901,.226,.591);for(let q=0;q<5;q++)pt(t,o,11,.013,B=>yt(z(nt(-.534,.24,B),-m-.141+q*.07),0,.006));const mt=(q,B)=>[U*q*.947,.122+B*(C-.117-.056*q**7),f-.016*q+.013*Math.sin(B*Math.PI)];ct(t,o,24,8,mt),ct(t,h,21,6,(q,B)=>yt(mt(q*.91,.083+B*.578),0,0,.008)),pt(t,a,24,.036,q=>mt(q,1));for(let q=0;q<6;q++){const B=U*(.089+q*.151);X(t,o,B,.233,f+.011,.018,.272,.242).rotation.x=.212}const At=(q,B)=>{const J=nt(p?.022:d?.273:u?.169:.358,.943,q),et=g?.071*Math.sin(q*Math.PI*2):d?.06*q:u?.133*Math.abs(q-.58):p?.1*q**6:-.041*q;return[U*J,C-.127+et-B*.047,f+.056-.022*q]};for(let q=0;q<(b?3:d?2:1);q++)pt(t,h,21,.033,B=>At(B,q)),pt(t,i.light,21,.019,B=>yt(At(B,q),0,0,.022)),pt(t,Bt(16757908),20,.006,B=>yt(At(B,q),0,0,.039));if((p||u)&&pt(t,i.light,13,.016,q=>[U*(.949-.114*q),C-.027-.378*q,f+.048]),on(t,16716043,U*.65,C-.112,f+.157,.912,.382,.617),u||b||p){const q=u?1.114:p?.867:.963;X(t,o,U*.59,(C+q)/2,f-.183,.035,q-C+.024,.126).rotation.x=.278,X(t,a,U*.485,q,f-.149,.974,.036,.226,.015).rotation.x=-.093,X(t,o,U*.97,q+.027,f-.138,.024,.148,.297,.009)}else pt(t,a,25,.048,q=>[U*q*.937,C+.036*q*q,f-.027]);for(const q of d||u?[-.062,.062]:[0]){const B=[U*(p?.101:g?.709:.528)+q,p?.463:.324,f+.068];Ot(t,new tn(.061,.061,.157,20),l,...B).rotation.x=Math.PI/2,Ot(t,new Tn(.051,20),h,B[0],B[1],B[2]+.08)}}for(let U=0;U<10;U++)X(t,o,0,.281+U*.022,f+.019,.696,.014,.035);const I=Bt(16777215,_e(512,80,U=>{U.fillStyle="#0a0e16",U.fillRect(0,0,512,80),U.fillStyle="#e7f7ff",U.font="italic bold 64px Arial",U.textAlign="center",U.fillText(e.name,256,65,484)}));return He(t,I,0,p?.302:.395,f+.045,.436,.076),{wheels:m1(n,{id:s,design:{rims:[g?-5:d?12:p?6:u?-8:5,p?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},i),pipes:{x:p?.101:g?.709:.528,y:p?.463:.324,twin:!0,z:f+.253},indicators:[]}}function aM(n,t,e,i,s){const{paint:r,black:a,metal:o,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",u=e==="blower",p=u||e==="ssk",b=Bt(p?7618600:3743259),g=Bt(16772031),m=o,f=p?-2.036:c?-1.754:-1.889,y=p?1.935:c?2.02:2.23,_=h?1.301:c?.877:u?1.212:d?1.047:1.083,M=p?.647:c?.464:.517,R=Ge([[f,.333],[-.483,.404],[-.014,M],[.933,M],[y-.23,p?.529:.242],[y,p?.503:.045]]),T=Ge([[f,_],[-.42,_+.019],[.012,p?1.056:.982],[.798,p?.885:.837],[1.139,.962],[y,p?.869:.642]]),E=(v,x)=>[R(v)*Math.sin(x),.285+(T(v)-.285)*Math.max(0,Math.cos(x))**(h?.32:c?.62:.482),v];for(const[v,x,w]of[[f,.006,0],[.006,.953,1],[.953,y,0]])for(const C of[-1,1])ct(n,r,16,32,(A,L)=>E(nt(v,x,L),C*nt(w?1.059:0,Math.PI/2,A))),w&&pt(n,b,16,.022,A=>E(nt(v,x,A),C*1.059));X(n,l,0,.266,.022,M*1.83,.118,3.37,.032);for(const[v,x]of[[f,_],[.007,.963],[.948,.886],[y,T(y)]])ct(n,v===f||v===y?r:l,28,3,(w,C)=>{const A=E(v,Math.PI*(w-.5));return[A[0],nt(.285,Math.min(x,A[1]),C),v]});const S=v=>[.31*Math.sin(v),.317+(_-.349)*Math.max(Math.cos(v),0)**(c?.468:.23),f-.061];ct(n,a,40,4,(v,x)=>{const w=S(Math.PI*(v-.5));return[w[0],nt(.313,w[1],x),w[2]]}),pt(n,m,44,.032,v=>S(Math.PI*(v-.5)));for(let v=-17;v<=17;v++){const x=S(Math.asin(v*.055))[1]-.316;X(n,m,v*.01705,.317+x/2,f-.068,.004,x,.01)}X(n,m,0,.312,f-.065,.664,.04,.055,.012),X(n,m,0,_+.029,f+.021,.101,.064,.081,.014),X(n,b,0,.519,.536,M*1.56,.174,.657,.044),X(n,b,0,.732,.798,M*1.69,.458,.154,.059).rotation.x=.164;for(let v=-4;v<=4;v++)X(n,b,M*.169*v,.752,.746,M*.159,.413,.081,.034).rotation.x=.164;for(const v of[-1,1]){for(const A of[-s,s]){Ot(n,new tn(.045,.045,1.536,12),l,0,i,A).rotation.z=Math.PI/2;for(let L=0;L<3;L++)pt(n,o,14,.013,I=>[v*.599,.31+.11*Math.sin(Math.PI*I)+L*.022,A+(.5-I)*.892]);if(p){for(const L of[-1,1])pt(n,o,5,.013,I=>[v*(.437+.333*I),.338+.471*I,A+L*.251*I]);ct(n,u?r:l,12,32,(L,I)=>{const D=nt(-.54,3.49,I),N=i+.086+.021*Math.sin(Math.PI*L);return[v*(.593+.278*L),i+N*Math.sin(D),A+N*Math.cos(D)]})}}const x=p?1.299:1.134;!h&&!d&&(X(n,t.window,v*M*.438,1.031+(x-1.031)/2,.017,M*.879,x-1.031,.022).rotation.x=.193,X(n,o,v*M*.438,x,.044,M*.9,.018,.022),X(n,o,v*M*.882,1.031+(x-1.031)/2,.017,.021,x-1.012,.022).rotation.x=.193);for(let A=0;A<21;A++){const L=f+.22+.047*A;pt(n,l,5,.009,I=>{const[D,N,U]=E(L-.053*I,v*(.82+.527*I));return[D+v*.006,N+.005,U]})}for(const A of[f+.124,-.497])pt(n,b,17,.016,L=>E(A,v*L*Math.PI/2));p&&(Ot(n,new tn(.151,.141,.212,24),o,v*.521,.824,f-.023).rotation.x=Math.PI/2,Ot(n,new Tn(.125,24),g,v*.521,.824,f-.131),on(n,16768664,v*.521,.824,f-.15,.581,.438,.42),X(n,o,v*.528,.584,f+.016,.024,.473,.025),X(n,r,v*.614,.285,.073,.433,.044,1.92,.022));const w=p?.423:.184,C=y-(p?.009:.116);X(n,o,w*v,.456,C,.104,.118,.171,.034),Ot(n,new tn(.048,.048,.048,18),t.light,w*v,.456,C+.092).rotation.x=Math.PI/2,on(n,16388900,w*v,.455,C+.156,.497,.352,.756)}for(let v=0;v<(c?2:4);v++){const x=-1.026+v*.183;pt(n,m,15,h?.058:.039,w=>[-.321-.323*Math.sin(w*Math.PI/2),nt(_*.77,.331,w*w),x+.292*w*w])}Ot(n,new tn(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Ot(n,new Tn(.058,20),a,-.656,.329,1.798);for(let v=0;v<19;v++)Ot(n,new ki(.072,.006,4,16),l,-.656,.329,.046+.043*v);if(p){for(const v of[.291,.345])Ot(n,new ki(v,.073,8,36),l,0,.766,2.033);Ot(n,new ki(.241,.026,8,36),o,0,.766,2.061);for(let v=0;v<24;v++)X(n,o,0,.766,2.062,.481,.006,.008).rotation.z=v*Math.PI/24;X(n,b,0,.766,2.11,.082,.841,.02),X(n,o,0,.766,2.121,.128,.084,.03)}else{const v=h?"76":c?"35":"09",x=Bt(16777215,_e(128,128,w=>{w.fillStyle="#efe9d9",w.fillRect(0,0,128,128),w.fillStyle="#171918",w.font="bold 77px Arial",w.textAlign="center",w.fillText(v,64,91)}));for(const w of[-1,1])Ot(n,new Tn(.169,32),x,w*(M+.008),.513,.471).rotation.set(0,w*Math.PI*.5,0);pt(n,o,33,.009,w=>E(nt(.958,y,w),0))}if(u){X(n,o,0,.371,-2.19,.572,.238,.337,.044);for(let v=0;v<18;v++)X(n,l,v*.03-.253,.384,-2.361,.009,.186,.012);for(const v of[-1,1])pt(n,o,12,.048,x=>[v*(.196+.267*x),.37+.292*x,-2.251+.417*x*x])}}function oM(n,t){const{paint:e,metal:i,window:s,trim:r,black:a}=t,o=Bt(12596006),l=Ge([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;ct(n,e,42,64,(h,d)=>{const u=nt(-2.39,2.257,d),p=l(u),b=2*Math.PI*h;return[p*Math.cos(b),c(u)+p*Math.sin(b)*.922,u]}),Ot(n,new di(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),pt(n,i,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),X(n,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const u=d+.129;Ot(n,new di(1,34,18),e,h*.727,.458,u).scale.set(.223,.331,.856),X(n,e,h*.458,.491,u,.65,.118,1.103,.058).rotation.y=h*-.256;const p=u+.776;Ot(n,new tn(.112,.121,.166,32),i,h*.727,.46,p).rotation.x=Math.PI/2,Ot(n,new Tn(.095,32),d>0?t.light:r,h*.727,.46,p+.084),d>0&&on(n,16722450,h*.727,.46,p+.142,.739,.56,.84),pt(n,o,26,.014,b=>[h*.727,.458+.33*Math.sin(b*Math.PI),u+.853*Math.cos(b*Math.PI)])}ct(n,e,16,5,(d,u)=>[h*nt(.286,1.097,d),.611+.127*d+.058*Math.sin(u*Math.PI),nt(-.074+.619*d,1.319+.015*d,u)]),pt(n,i,23,.016,d=>[h*nt(.286,1.097,d),.611+.127*d,-.074+.619*d]),ct(n,e,4,13,(d,u)=>[h*(.048-.039*u)*Math.sin(Math.PI*d),.874+u*.862,nt(.875+u*.957,2.122+.087*u,d)]),ct(n,o,8,2,(d,u)=>[h*.022,1.529+.047*u,nt(1.596+.053*u,2.188+.006*u,d)]);for(let d=0;d<12;d++)X(n,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,u]of[[-2.39,.229,-1],[2.257,.271,1]]){Ot(n,new ki(d,.026,10,40),i,0,c(h),h),Ot(n,new Tn(d,40),a,0,c(h),h);for(let p=0;p<27;p++){const b=p*Math.PI*2/27;X(n,r,.135*Math.cos(b),c(h)+.135*Math.sin(b),h+.009*u,.171,.011,.017).rotation.z=b+.272}Ot(n,new di(.077,16,10),i,0,c(h),h),u===1&&(Ot(n,new ki(.213,.014,6,40),o,0,c(h),h+.021),on(n,16733978,0,c(h),h+.165,.598,.565,.456))}}function lM(n,t){const{metal:e,paint:i,trim:s,smoke:r,black:a}=t,o=Bt(16772537),l=Bt(16721944);function c(M,R,T,E,S,v,x){const w=Ot(n,new di(1,24,16),M,R,T,E);return w.scale.set(S,v,x),w}const h=Ge([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Ge([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),u=(M,R)=>[h(R)*Math.sin(M),.22+(d(R)-.22)*Math.pow(Math.max(0,Math.cos(M)),.638),R];ct(n,i,39,81,(M,R)=>u((M-.5)*Math.PI,nt(-2.19,2.353,R))),ct(n,i,32,4,(M,R)=>{const T=u((M-.5)*Math.PI,-2.19);return[T[0]*R,nt(.49,T[1],R),-2.19]}),X(n,a,0,.208,.03,.898,.095,3.88,.039);const p=Ge([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),b=Ge([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(M,R,T=0)=>{const E=M*1.52,S=d(R)-.169;return[(b(R)+T)*Math.sin(E),S+(p(R)-S+T)*Math.max(0,Math.cos(E))**.661,R]};ct(n,i,46,52,(M,R)=>g(2*M-1,nt(-.27,2.191,R)));const m=M=>{ct(n,r,23,14,M);for(const R of[0,1])pt(n,e,18,.009,T=>M(R,T)),pt(n,e,18,.009,T=>M(T,R))};for(const M of[-1,1]){m((x,w)=>g(M*(.011+.649*x-.027*x*(2*w-1)**6),nt(-.228+.172*x**2,.058+.15*x**2,w),.011)),m((x,w)=>g(M*(.699+.222*w+.044*(2*x-1)**6*(1-2*w)),nt(.216-.221*w+.039*(1-2*w)**6,.816+.246*w-.066*(1-2*w)**4,x),.011));const R=(x,w)=>g(M*(.258+.175*Math.cos(x)*w),1.393+.215*Math.sin(x)*w-.069*Math.cos(x)*w,.014);ct(n,r,35,6,(x,w)=>R(x*Math.PI*2,w)),pt(n,e,34,.011,x=>R(2*Math.PI*x,1));const T=Ge([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),E=Ge([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),S=(x,w)=>[M*(.71+E(w)*Math.sin(x)),.164+(T(w)-.164)*Math.max(0,Math.cos(x))**.696,w];for(const[x,w,C]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])ct(n,i,26,C?44:Math.ceil(19*(w-x)),(A,L)=>{const I=nt(x,w,L),D=C?.365+Math.sqrt(Math.max(0,.405**2-(I-C)**2)):.164,N=Math.acos(Math.min(1,((D-.164)/(T(I)-.164))**(1/.696)));return S(nt(-Math.PI/2,N,A),I)});for(const x of[-2.29,2.224])ct(n,i,24,3,(w,C)=>{const A=S(Math.PI*(w-.5),x);return[A[0],nt(.17,A[1],C),x]});const v=x=>{const w=-1.505+.405*Math.cos(x*Math.PI),C=.365+.405*Math.sin(x*Math.PI),A=Math.acos(Math.min(1,((C-.164)/(T(w)-.164))**(1/.696)));return S(A,w)};pt(n,e,36,.009,v),ct(n,a,36,2,(x,w)=>yt(v(x),-M*.255*w,-.012*w));for(const[x,w]of[[-2.28,-.27],[.628,2.19]])pt(n,i,42,.012,C=>S(0,nt(x,w,C))),pt(n,e,42,.004,C=>yt(S(0,nt(x,w,C)),0,.011));Ot(n,new Tn(.405,42),a,M*.594,.365,-1.505).rotation.y=M*Math.PI/2;for(const x of[-1.91,-1.1])ct(n,a,3,2,(w,C)=>[M*nt(.526,.923,w),.149+.229*C,x]);pt(n,s,56,.004,x=>{const w=2*Math.PI*x,C=1.454+.416*Math.cos(w),A=.437+.262*Math.sin(w),L=Math.acos(Math.min(1,((A-.164)/(T(C)-.164))**(1/.696)));return yt(S(L,C),M*.004)});for(let x=0;x<25;x++){const w=-1.476+.041*x;pt(n,s,6,.008,C=>yt(u(M*(.648+.603*C),w-.083*C),M*.004,.004))}pt(n,e,28,.01,x=>yt(u(M*.572,nt(-2.18,-.255,x)),M*.005,.004));for(const x of[.056,.94])pt(n,s,14,.005,w=>yt(u(M*nt(.68,1.531,w),x+.081*w),M*.004));X(n,e,.67*M,.759,.859,.034,.026,.132,.012),X(n,e,.718*M,.211,.051,.294,.025,.875,.01),c(e,M*.448,.715,-1.978,.16,.16,.264),c(a,M*.448,.715,-2.121,.15,.15,.081),c(o,M*.448,.715,-2.17,.127,.127,.052),Ot(n,new ki(.137,.014,8,30),e,M*.448,.715,-2.17);for(let x=-6;x<=6;x++){const w=x*.017,C=Math.sqrt(.122**2-w*w);pt(n,e,8,.0016,A=>[M*.448+w,.715+C*(2*A-1),-2.17-.052*Math.sqrt(1-(w*w+(C*(2*A-1))**2)/.127**2)])}on(n,16769706,M*.448,.715,-2.266,.617,.557,.514),c(e,.713*M,.455,2.178,.073,.076,.068),c(l,.713*M,.455,2.223,.056,.058,.048),c(Bt(16750192),.713*M,.455,2.261,.032,.033,.015),on(n,16718089,.713*M,.455,2.324,.649,.517,.711),X(n,e,M*.701,.258,2.27,.416,.045,.056,.019),X(n,e,M*.69,.268,-2.32,.491,.042,.061,.019)}const f=M=>[0,(M<-.27||M>2.191?d(M):Math.max(d(M),p(M)))+.004,M],y=M=>.019+.046*Math.exp(-((M-1.59)**2)*2.41);for(const M of[-1,1])ct(n,i,108,3,(R,T)=>{const E=nt(-2.184,2.349,R),S=f(E);return[M*(.012-.007*T),S[1]-.014+T*(y(E)+.014),E]});pt(n,e,108,.006,M=>{const R=nt(-2.184,2.349,M);return yt(f(R),0,y(R))});for(let M=0;M<80;M++){const R=-2.126+.056*M;R>-.25&&R<.1||Ot(n,new ah(.013),e,0,f(R)[1]+y(R)*.55,R).scale.set(1.37,.71,.71)}const _=M=>[.257*Math.sin(M),.528+.378*Math.cos(M),-2.249];ct(n,a,44,3,(M,R)=>{const T=_(2*Math.PI*M);return[T[0]*R,nt(.528,T[1],R),T[2]]}),pt(n,e,48,.024,M=>_(2*M*Math.PI));for(let M=-15;M<=15;M++){const R=M*.016;X(n,e,R,.528,-2.256,.005,.731*Math.sqrt(1-(R/.257)**2),.009)}X(n,e,0,.545,-2.27,.022,.716,.023,.007)}function cM(n,t,e,i,s){const{metal:r,paint:a,trim:o,black:l,smoke:c,window:h}=t,d=Bt(14094631),u=Bt(16774614),p=Bt(15499540),b=o,g=Bt(e?3223610:12340512),m=e?1.126:1.225,f=e?2.055:2.156,y=e?.352:.361,_=Ge(e?[[-f,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[f,.804]]:[[-f,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[f,.796]]),M=Ge(e?[[-f,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[f,.865]]:[[-f,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[f,.816]]),R=A=>M(A)-(e?.092:.099),T=(A,L)=>[_(L)*A,M(L)-.022*A*A-(e?.07:.077)*A**16,L];ct(n,a,40,63,(A,L)=>T(A*2-1,nt(-f,f,L))),X(n,l,0,.151,0,1.418,.084,f*1.86,.036);for(const A of[-1,1]){const L=(D,N,U=0)=>[A*(_(D)+U-.223*Math.max(0,R(D)-N)**2),N,D],I=(D,N,U)=>{const z=ht=>U?.311+Math.sqrt(Math.max(0,y**2-(ht-U)**2)):.135+.095*Math.max(0,Math.abs(ht)-1.59),W=(ht,mt)=>{const At=nt(D,N,ht);return L(At,nt(z(At),R(At),mt))},at=U?50:25;if(ct(n,e?b:a,at,10,W),U){for(let ht=0;ht<(e?11:3);ht++){const mt=B=>{const J=nt(D,N,B);return L(J,R(J)-ht*(e?.021:.023),.009)},At=ht===0?e?d:o:e?a:o;let q=-1;for(let B=0;B<=36;B++){const J=mt((B+.5)/36);if(B<36&&J[1]>z(J[2])+.006)q<0&&(q=B);else if(q>=0){const et=q;pt(n,At,Math.max(2,B-et),ht===0?.014:e?.007:.01,ut=>mt(nt(et,B,ut)/36)),q=-1}}}pt(n,a,at,.014,ht=>yt(W(ht,0),A*.004)),ct(n,l,at,2,(ht,mt)=>yt(W(ht,0),-A*.241*mt,-mt*.018));for(const ht of[D,N])pt(n,a,6,.013,mt=>L(ht,.136+.176*mt,.004)),ct(n,l,4,1,(mt,At)=>yt(L(ht,.133+.178*mt),-A*.212*At))}else{for(let ht=0;ht<(e?10:2);ht++)pt(n,e?a:ht?o:l,28,e?.007:.011,At=>{const q=nt(D,N,At);return L(q,R(q)-.02-ht*(e?.021:.027),.008)});pt(n,e?d:o,30,.014,ht=>{const mt=nt(D,N,ht);return L(mt,R(mt)-.002,.009)}),pt(n,o,23,.018,ht=>yt(W(ht,0),A*.003))}};if(I(-f,-m-y,0),I(-m-y,-m+y,-m),I(-m+y,m-y,0),I(m-y,m+y,m),I(m+y,f,0),e)for(let D=0;D<6;D++)pt(n,o,13,.008,N=>yt(T(A*(.091+N*.529),-1.862+D*.039+.029*N),0,.005));else{for(const D of[-.789,.487])pt(n,o,12,.005,N=>L(D-.05*Math.sin(Math.PI*N),nt(.165,.65,N),.006));for(let D=0;D<6;D++)pt(n,l,9,.014,N=>L(.531+D*.037+.054*N,.298+.25*N,.006));pt(n,r,6,.013,D=>L(.236+.135*D,.553,.018)),pt(n,o,28,.005,D=>{const N=D*2*Math.PI,U=z=>Math.sign(z)*Math.abs(z)**.31;return yt(T(A*(.696+.154*U(Math.cos(N))),-1.969+.116*U(Math.sin(N))),0,.004)});for(let D=0;D<7;D++)pt(n,o,10,.012,N=>yt(T(A*(.123+.271*N),-1.918+D*.046+.028*N),0,.004));X(n,o,A*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,X(n,a,A*.91,.775,-.731,.158,.074,.119,.031),X(n,c,A*.923,.78,-.675,.117,.049,.012,.006)}}X(n,o,0,.732,-.687,1.265,.076,.4,.035);for(const A of[-1,1])X(n,g,A*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,X(n,g,A*.328,.965,.185,.282,.116,.102,.044);Ot(n,new ki(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const E=e?-1.46:-1.317,S=e?1.976:2.055,v=Ge(s?[[E,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[S,.81]]:e?[[E,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[S,.832]]:[[E,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[S,.81]]),x=Ge(e?[[E,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[S,.57]]:[[E,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[S,.649]]),w=(A,L,I=0)=>{const D=M(L)-.05;return[(x(L)+I)*Math.sin(A*1.56),D+(v(L)-D+I)*Math.max(0,Math.cos(A*1.56))**(e?.834:.447),L]};if(ct(n,o,32,2,(A,L)=>[nt(-.754,.754,A),.679,nt(-.851,.53,L)]),s)for(const A of[-1,1])ct(n,c,27,6,(L,I)=>{const D=nt(-.79+.173*(1-I),.79-.184*(1-I),L);return[A*(_(D)+.015-.027*(1-I)),nt(.273,R(D)-.028,I),D]}),X(n,r,A*.859,.238,0,.054,.033,1.314),X(n,r,A*.353,.921,.789,.418,.356,.166,.066);const C=(A,L,I)=>{ct(n,I,42,36,(D,N)=>w(2*D-1,nt(A,L,N)))};C(E,.391,h),C(.391,s?1.032:S,s?h:e?c:a),s&&C(1.032,S,a);for(const A of[-1,1])if(pt(n,l,38,.019,L=>w(A*.892,nt(E,.556,L),.01)),s){ct(n,a,18,13,(L,I)=>w(A*L*.71,nt(-.293+.161*L*L,1.074,I),.012));for(const L of[-.17,1.027])pt(n,r,21,.019,I=>w(A*(.701+.249*I),L+(L<0?-.708*I:.392*I),.016));pt(n,r,41,.02,L=>w(A*.701,nt(-.129,1.052,L),.013)),pt(n,r,18,.013,L=>w(A*(.712+.215*L),.28,.016));for(let L=0;L<3;L++)X(n,u,A*(.124+L*.201),.429,-f-.026,.182,.079,.037,.014)}else if(e){pt(n,l,28,.013,L=>w(A*.839*L,.411,.009));for(let L=0;L<7;L++)pt(n,a,22,.014,I=>w(A*nt(.676,.929,I),.621+.089*L+.103*I,.011))}else{ct(n,a,34,13,(L,I)=>w(A*.698*L,nt(-.245+.26*L*L,.512,I),.009)),pt(n,o,32,.022,L=>w(A*.719*L,-.252+.271*L*L,.012)),pt(n,o,13,.023,L=>w(A*nt(.716,.901,L),.004-.931*L,.011)),pt(n,a,12,.03,L=>w(A*nt(.651,.972,L),.39-.056*L,.013)),ct(n,o,15,12,(L,I)=>w(A*nt(.693,.974,I),nt(.537,1.699-.264*I,L),.008));for(let L=0;L<14;L++)ct(n,a,1,8,(I,D)=>w(A*nt(.69,.959,D),.53+(.078*L+.031*I)*(1-.18*D),.021))}if(s){ct(n,l,24,14,(A,L)=>w((A-.5)*1.495,1.047+.938*L,.011));for(let A=0;A<5;A++)for(let L=0;L<9;L++)pt(n,r,6,.011,I=>{const D=2*Math.PI*I;return w((L-4)*.148+A%2*.074+.077*Math.sin(D),1.172+A*.169+.107*Math.cos(D),.025)})}else{ct(n,o,24,22,(A,L)=>w((A-.5)*(e?1.013:1.176),nt(.538,S-.196,L),.009));for(let A=0;A<13;A++)ct(n,e?o:r,24,2,(L,I)=>w((L-.5)*(e?1.026:1.18),.548+(.085*A+.045*I)*(S-.823),.018+.019*I));e||pt(n,a,33,.025,A=>w(0,nt(.489,1.943,A),.035))}for(const A of[-1,1]){const L=A*f;ct(n,e?b:a,36,13,(I,D)=>[(2*I-1)*nt(_(L)-.051,_(L),D),nt(.164,T(2*I-1,L)[1],D),L])}X(n,o,0,.275,-f-.009,1.321,.158,.033,.012),X(n,l,0,.264,-f-.028,.696,.103,.026,.008),X(n,l,0,.311,f+.006,1.481,.223,.032,.012);for(let A=-6;A<=6;A++)X(n,o,A*.099,.274,f+.046,.012,.169,.089);for(const A of[-1,1])X(n,u,A*.487,.293,-f-.033,.251,.061,.023,.008),X(n,p,A*.63,.293,-f-.034,.023,.057,.024),on(n,16770744,A*.487,.29,-f-.065,.501,.241,.49);if(s){X(n,r,0,.623,f+.024,1.595,.217,.055,.015),X(n,o,0,.631,f+.058,1.544,.177,.035,.009);for(const A of[-1,1])for(let L=0;L<3;L++){const I=A*(.382+L*.147);Ot(n,new tn(.083,.083,.052,6),r,I,.635,f+.076).rotation.x=Math.PI/2,Ot(n,new Tn(.067,6),L===2?p:t.light,I,.635,f+.104),Ot(n,new Tn(.032,6),u,I,.635,f+.108)}X(n,r,0,.392,f+.036,1.63,.061,.096,.022)}else if(e){X(n,a,0,.73,f+.008,1.602,.219,.047,.023),X(n,o,0,.596,f+.025,1.576,.144,.053,.019);for(let A=0;A<4;A++){X(n,A===3?u:d,0,.548+A*.031,f+.052,1.51,.018,.009);for(const L of[-1,1])X(n,A===3?p:t.light,L*.565,.548+A*.031,f+.058,.365,.016,.006)}for(let A=0;A<6;A++)X(n,a,0,.692+.022*A,f+.03,1.562,.009,.016);X(n,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const A of[-1,1])X(n,o,A*.657,.848,1.926,.066,.077,.153)}else{X(n,o,0,.606,f+.007,1.547,.432,.03,.014),X(n,o,0,.651,f+.021,1.284,.298,.018,.009),X(n,d,0,.554,f+.032,1.276,.105,.021,.009);for(let A=0;A<7;A++)X(n,l,0,.646+.022*A,f+.036,1.205,.014,.013);i.push(Bt(16722454),Bt(6566156),Bt(409385));for(const A of[-1,1]){X(n,r,.739*A,.609,f+.023,.171,.446,.068,.019),X(n,l,.739*A,.609,f+.056,.142,.419,.033,.01);for(let L=0;L<9;L++){const I=i[Math.floor(L/3)];X(n,I,.739*A,.436+.043*L,f+.073,.121,.036,.014,.005)}}}}function hM(n){return n.chassis.wheelbase/2}function bf(n,t,e){const i=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,l=s?.253:r?.213:.19,c=p1(),h=Bt(10977349),d=t.id==="aerolithe"?-.054:0,u=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],p=[];for(const b of[-1,1]){const g=new Ae,m=(f,y)=>{const _=y.map(([R,T])=>new kt(T,b*R)),M=new ul(_,40);f===c&&f1(M,b),Ot(g,M,f).rotation.z=-Math.PI*.5};if(m(c,[[-o,l],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,l+.012],[o-.008,l]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,l+.025],[o-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[o-.015,l-.019],[o,l-.012],[o,l],[o-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,l-.017],[o-.018,l-.018]]);for(let f=0;f<24;f++){const y=f*Math.PI/12;X(g,e.trim,b*(o+.005),.161*Math.cos(y),.161*Math.sin(y),.004,.036,.015).rotation.x=y+.2}}else{const f=s&&(!i||t.year>1924),y=f?30:i&&t.id!=="t35"?12:8;for(let _=0;_<y;_++){const M=2*Math.PI*_/y;if(f)for(const R of[-1,1])pt(g,e.metal,2,.0031,T=>[b*nt(.068+.019*R,.046,T),nt(.045*Math.cos(M+.9*R),.237*Math.cos(M),T),nt(.045*Math.sin(M+.9*R),.237*Math.sin(M),T)]);else{const R=Math.cos(M),T=Math.sin(M);X(g,i?e.paint:h,(i?.046:.073)*b,.109*R,.109*T,.06,i?.234:.159,i?.029:.039,.009).rotation.x=M,i||(X(g,e.metal,.104*b,.102*R,.102*T,.003,.147,.012).rotation.x=M)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let f=0;f<2;f++)X(g,e.metal,b*(o+.018),0,0,.02,.018,.134,.008).rotation.x=f*Math.PI/2+.24;fi(g);for(const f of u){const y=new Ae,_=g.clone();y.position.set(b*(s?.733:r?.743:.759),a,f),n.add(y),y.add(_),p.push(_)}}return p}function dM(n,t,e,i){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const p=e.id==="firebird";return p?oM(t,i):aM(t,i,e.id,e.wheelRadius,hM(e)),{wheels:bf(n,e,i),pipes:{x:p?0:-.656,y:p?.702:.329,twin:!1,z:p?2.41:1.942},indicators:[]}}const a=Bt(16777215,_e(512,128,p=>{p.fillStyle="#101623",p.fillRect(0,0,512,128),p.fillStyle="#eceee9",p.textAlign="center",p.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",p.fillText(e.name,256,94,454)})),o=[];s?lM(t,i):cM(t,i,r,o,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];X(t,i.metal,0,l,c,h+.014,h*.25+.012,.026,.009),He(t,a,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,u=s?.24:r?.241:.304;for(const p of[-1,1]){const b=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[p*d+g,u,b];Ot(t,new tn(.049,.049,.29,20),i.metal,...m).rotation.x=Math.PI*.5,Ot(t,new Tn(.041,20),i.black,m[0],u,b+.146)}s||on(t,16717830,p*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:bf(n,e,i),pipes:{x:d,y:u,twin:!0},indicators:o}}function fM(n){const t=_e(384,192,e=>{const i=e.createLinearGradient(0,0,0,192);i.addColorStop(0,"#90969f"),i.addColorStop(.19,"#fcfff6"),i.addColorStop(1,"#b5c5cb"),e.fillStyle=i,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(n.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(n.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Bt(16777215,t)}function uM(n){return Bt(16777215,_e(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function i(a,o,l,c,h,d="red"){const u=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-l/2,o-c/2,l,c,h),t.clip();const p=t.createLinearGradient(0,o-c*.5,0,o+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>p.addColorStop(m/4,g)),t.fillStyle=p,t.fillRect(a-l/2,o-c/2,l,c);for(let g=0;g<l;g+=9)t.fillStyle="#1612255e",t.fillRect(a-l/2+g,o-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(a-l/2+g+3,o-c/2,1.7,c);t.restore();return}for(const[p,b]of[39,23,12,4].entries())t.shadowBlur=b,t.fillStyle=t.shadowColor=u[p],t.beginPath(),t.roundRect(a-l/2+p*3,o-c/2+p*3,l-p*6,c-p*6,h),t.fill();t.shadowBlur=0}const s=uh[n]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const l=553/a;i(52+l*(o+.5),100,l-19,s==="slat"?60:105,9)}i(672,119,103,157,9,"amber"),i(148,199,203,40,8,"white"),i(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])i(345,a,578,38,9);i(693,111,62,133,6,"amber")}else if(s==="tower"){i(381,51,605,57,8,"amber");for(let a=0;a<3;a++)i(381,106+42*a,615,36,11);i(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[l,c]of o)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),i(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)i(133+241*a,108,186,141,68,a===1?"white":"red");i(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||n==="kagero"||n==="homura"){const a=s==="oval"||n==="homura";for(const[o,l,c,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,l-4,0,o,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([u,p])=>d.addColorStop(+u,String(p))),t.save(),t.translate(o,l),t.scale(1,h/c),t.translate(-o,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let u=0;u<44;u++){const p=u*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(p)*c*.49,l+Math.sin(p)*c*.49),t.lineTo(o+Math.cos(p)*c*.96,l+Math.sin(p)*c*.96),t.stroke()}t.restore()}a||(i(694,85,85,88,16,"amber"),i(694,168,85,55,12,"white"))}else if(n==="hakurei"){for(let a=0;a<3;a++)i(129+a*216,108,183,94,17);i(158,198,196,38,8,"white"),i(643,196,168,41,8,"amber")}else if(n==="wakaba")i(385,47,661,50,16,"amber"),i(385,139,658,90,18),i(408,214,613,37,6,"white");else{for(const a of[68,147])i(350,a,597,47,22);i(697,92,76,115,16,"amber"),i(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function pM(n,t,e,i,s){const{hatch:r,low:a,gold:o,square:l,tail:c,snout:h}=e,{metal:d,trim:u,black:p}=i,b=uM(t.id),g=a||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?u:i.paint,m=r?.695:l?.704:a?.686:.691,f=e.design?e.design.panel[1]/2:r?.131:a?.086:l?.098:.114,y=e.design?.panel[0]??(r?.656:a?.227:l?.333:.315),_=Bt(16777215,_e(512,128,E=>{E.textAlign="center",E.font="italic bold 64px Arial";const S=t.name.split(" ")[0].split("").join(" ");E.fillStyle="#11141e",E.fillText(S,257,86,488),E.fillStyle="#dae5f4",E.fillText(S,256,80,488)}));_.transparent=!0;const M=y5(e),R=w5();r||ct(n,g,44,8,(E,S)=>c((2*E-1)*(e.vintage?.91:1),m+nt(-f,f,S),.003)),!e.vintage&&(a||o)&&pt(n,p,34,.005,E=>c((2*E-1)*.982,m-f,.005));for(const E of[-1,1]){const S=(L,I)=>(D,N)=>{const U=2*N-1,z=2*D-1,W=nt(y-L,(e.vintage?.931:.984)+L,D)-U*U*(e.vintage?.005:.026)*z,at=m+(e.modern?.084*D-.032:e.id==="homura"?.055*D-.019:.027*D-.012)*(l?0:1)+U*(f+L*.86)*(1-(l?.035:.186)*z**4);return c(E*W,at,I+.009*(1-U*U)*(1-z*z))};ct(n,p,16,7,S(.014,.009)),ct(n,b,23,9,S(0,.017)),pt(n,u,20,.005,L=>S(.007,.02)(L,1)),e.vintage||pt(n,i.smoke,18,.004,L=>S(.007,.02)(L,0));const v=c(E*(y+.944)*.5,m,.107);on(n,16713746,...v,r?.551:.991,.346,.471),on(n,16718096,...v,1.11,.062,.209);const x=b0[e.id],w=(L,I)=>(D,N)=>{const U=nt(x?.[0]??(e.modern?e.touring?.327:.381:l?.298:r?.247:a?.443:.359),e.modern?.967:.946,D)-(.009+(N-.5)**2*.1)*(D*2-1)+(e.modern?.085:a?.039:.014)*(1-N)*(1-D);return h(E*U,(x?.[1]??(e.id==="nagi"?.493:e.modern?.574:l?.606:r?.571:a?.61:.591))+(N-.5)*((x?.[2]??(e.id==="nagi"?.062:e.modern?.104:l?.146:r?.154:a?.091:.125))+L-.048*D**3)+(x?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*D,I)};ct(n,u,12,3,w(.029,.009)),ct(n,M,18,6,w(0,.017));const C=w(0,.106)(.396,.52);e.id!=="nagi"&&on(n,e.vintage?16767636:10149375,...C,.893,.192,.307),e.modern&&pt(n,u,16,.005,L=>w(0,.021)(L,1));const A=c(.283*E,.391,.01);pt(n,u,9,.004,L=>c(E*(.25+.036*L),.289+.227*L,.006)),on(n,12184319,...A,.211,.104,.11)}T5(n,e,i,R);const T=a?-.278:r?.197:0;X(n,u,T,.397,-2.181,.372,.199,.037,.01),He(n,s,T,.397,-2.202,.34,.173).rotation.y=Math.PI,ct(n,_,10,3,(E,S)=>c((E-.5)*.343,.62+.075*S,.019));for(const E of[-1,1])X(n,d,E*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=E*-.44;return X(n,u,0,.406,2.147,.407,.224,.026,.012),X(n,d,0,.408,2.163,.352,.186,.012,.005),He(n,s,0,.408,2.171,.344,.176),X(n,d,0,.528,2.16,.293,.012,.014),R5(n,e,i,R)}function Eo(n,t){const e=new Ae,i=new Ae;e.add(i);const s={paint:dr(parseInt(n.color.slice(1),16),t,"paint"),smoke:dr(331291,t,"glass"),backlight:dr(264208,t,"windshield"),window:dr(198410,t,"glass"),trim:dr(1317157,t,"trim"),metal:dr(11976139,t,"metal"),black:Bt(329228),light:Bt(15868710)};for(const I of[s.backlight,s.window])I.transparent=!0,I.depthWrite=!1,I.forceSinglePass=!0;const r=[...Ua,...Ar].some(I=>I.id===n.id),a=nl.some(I=>I.id===n.id);let o;const c=(()=>{if(a)return rM(e,i,n,s);if(r)return dM(e,i,n,s);const I=Va[n.id];I&&(s.panels=C5(s.paint,I));const D=nM(i,n,s),N=m1(e,D,s);(!I||D.hatch)&&sM(i,D,s),o=fM(n);const U=I?k5(i,D,s,o,n.name):pM(i,n,D,s,o);return Jx(i,D,s),e.scale.set(...D.scale),{wheels:N,pipes:U,sh:D,indicators:[]}})(),h="sh"in c?c.sh:void 0,{wheels:d,pipes:u,indicators:p}=c;fi(i);const b=a?void 0:sb(i,s,n,h),g=Oo(n),m=matchMedia("(prefers-reduced-motion: reduce)"),f="z"in u&&typeof u.z=="number"?u.z:2.46,y=[u.x,...u.twin?[-u.x]:[]].map(I=>[on(e,16741433,I,u.y,f,.47,.417,0),on(e,12443391,I,u.y+.009,f-.07,.25,.254,0)]),_=h?h.touring?.017:h.vintage||h.hatch?.008:h.gt?-.007:0:0,M=new Set;e.traverse(I=>{I instanceof Ve&&I.material instanceof We&&M.add(I.material)});const R=i.children.filter(I=>I instanceof Ko&&I.position.z>1.4&&I.material.color.r>.8).map(I=>({m:I.material,base:I.material.opacity})),T=Array.from(M,I=>I.uniforms).filter(I=>I.wetness);let E=!1,S=n.stockTire.widthMm,v=n.stockTire.pattern;const x=Array.from(M).filter(I=>I.uniforms.rubber),w=d.map(I=>({mount:I.parent,x:I.parent.position.x})),C=new tM(n);let A,L=0;return{root:e,suspension:C,get bonnet(){if(A)return A;const I=-.36*n.chassis.wheelbase;let D=.79;for(const N of i.children){if(!(N instanceof Ve))continue;const U=N.geometry.getAttribute("position");for(let z=0;z<U.count;z++){const W=I-U.getZ(z)*e.scale.z;W<.105||Math.abs(U.getX(z)*e.scale.x)>.77||(D=Math.max(D,U.getY(z)*e.scale.y+W*.49))}}return A={y:D+.012+_,z:I}},fitTires(I){const{widthMm:D,pattern:N}=I??n.stockTire;if(N!==v){v=N;for(const z of x)z.uniforms.rubber.value=u1(N)}if(S===D)return;S=D;const U=D/n.stockTire.widthMm;for(const{mount:z,x:W}of w)z.scale.x=U,z.position.x=W+Math.sign(W)*(1-U)*(n.year<1935?.058:.085)},dispose(){e.removeFromParent();const I=new Set,D=new Set;e.traverse(N=>{N instanceof Ve&&I.add(N.geometry),(N instanceof Ve||N instanceof Ko)&&D.add(N.material)}),I.forEach(N=>N.dispose()),D.forEach(N=>{N instanceof zs&&N.map?.dispose(),N.dispose()})},tick(I,D,N,U,z,{cedar:W,bearing:at=0,verge:ht=0,night:mt=!1,lamp:At,panorama:q=t,scenery:B=0,wetness:J=0,preview:et=!1,thumbnail:ut=!1,steer:st=0,lateral:Et=0,brake:se=0,drift:G=0,manual:ce=!1,hit:Qt=!1,won:Ft=!1}={}){for(const Y of T)Y.cedar&&(Y.cedar.value=W??q,Y.bearing.value=at,Y.verge.value=ht),Y.night.value=mt,At&&mt?Y.lantern.value.copy(At):Y.lantern.value.set(0,0,0),Y.braking.value=se,Y.wetness.value=J,Y.scenery.value=B,Y.city.value=q,Y.travel.value=I;if(et!==E&&(E=et,M.forEach(Y=>{Y.uniforms.studio.value=et})),b&&(b.root.visible=!ut,ut||b.update(z,{speed:D,accel:N,steering:st,lateral:Et,brake:se,drift:G,shifting:U>0,manual:ce,preview:et,hit:Qt,won:Ft,reduced:m.matches||et&&!g})),p.length){const Y=et||D<.1||N<-.5?0:N>.5?2:1;p.forEach((Tt,dt)=>Tt.color.setHex(dt===Y?[16722454,16755495,4063107][dt]:[6557724,6566156,409385][dt]))}et?C.reset():C.step(z,I,D,N,Et,U>0,B,m.matches),i.rotation.x=C.pitch,i.rotation.z=C.roll,i.position.y=_+C.lift;for(const Y of d)Y.rotation.x=-I/n.wheelRadius,Y.parent&&Y.parent!==e&&Y.parent.position.z<0&&(Y.parent.rotation.y=et&&b&&!ut?-b.pose.roadWheel:-Xu(st,G));o&&(mt?o.color.setRGB(.57+.05*se,.58,.54):o.color.setRGB(1,1,1));for(const{m:Y,base:Tt}of R)Y.opacity=et&&s.panels?0:Tt*(1+se*2.45)*(mt?(s.panels?1.58:1.09)+J*.25:1);for(const[Y,Tt]of y)U>0&&L===0&&D>8?(Y.material.opacity=1.55,Tt.material.opacity=2):(Y.material.opacity*=Math.exp(-z*16),Tt.material.opacity*=Math.exp(-z*14));L=U}}}class mM{constructor(){P(this,"camera",new mn);P(this,"target",new Zn(384,192,{depthBuffer:!0}));P(this,"normal",new H);P(this,"aim",new H);P(this,"hidden",[]);P(this,"matrix",new Ie);P(this,"texture",this.target.texture)}draw(t,e,i,s,r,a,o,l,c,h){const d=this.camera,u=this.normal;u.set(Math.sin(l)*o,1,Math.cos(l)*o).normalize(),d.copy(i),d.position.reflect(u),d.up.set(0,1,0).applyQuaternion(i.quaternion).reflect(u).negate(),i.getWorldDirection(this.aim).reflect(u).add(d.position),d.lookAt(this.aim),d.far=79,d.fov=i.fov+3,d.updateProjectionMatrix(),d.updateMatrixWorld(),this.matrix.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);const p=t.getRenderTarget(),b=e.background;for(const g of e.children)g.visible&&g!==r&&(!h||g!==a)&&(this.hidden.push(g),g.visible=!1);for(const g of r.children)g.visible&&Math.abs(g.userData.mid-c)>132&&(this.hidden.push(g),g.visible=!1);e.background=null,s.visible=!1;try{t.setRenderTarget(this.target),t.render(e,d)}finally{t.setRenderTarget(p),e.background=b,s.visible=!0;for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}const Mh=[["#ffbd08","#221e24","19"],["#ba1421","#080f1a","72"],["#e5eceb","#036bbd","04"],["#154499","#dff9ec","37"],["#ff7621","#222d39","86"]];function gM(n){const[t,e,i]=Mh[n];return _e(512,512,s=>{s.fillStyle="#fff",s.fillRect(0,0,512,512);const r=(l,c,h,d,u,p=0)=>{s.fillStyle=u,s.beginPath(),s.roundRect(l,c,h,d,p),s.fill()},a=(l,c,...h)=>{const d=s.createLinearGradient(0,l,0,l+c);return h.forEach((u,p)=>d.addColorStop(p/(h.length-1),u)),d},o=(l,c,h,d,u,p)=>{s.textAlign="center",s.font="italic 900 "+d+"px Arial",s.fillStyle=u,s.fillText(l,c,h,p)};r(0,0,512,176,t),r(0,0,512,176,a(0,176,"#ffffff91","#ffffff09","#00000058","#ffffff18","#090c18aa")),r(0,11,512,62,"#0c1016"),r(7,72,498,3,"#0009");for(const l of[-1,1]){if(s.save(),s.translate(256,0),s.scale(l,1),r(91,13,161,55,a(13,55,"#120710","#df1e2d","#530415","#200315"),12),n%2===0)for(const c of[131,199]){const h=s.createRadialGradient(c-4,35,0,c,40,27);["#ffd2b8","#ff4532","#c30206","#63000b","#fc3b28","#190513"].forEach((d,u)=>h.addColorStop(u/5,d)),r(c-26,14,52,52,h,26)}else{for(let c=0;c<4;c++)r(98,18+12*c,145,7,"#fa291d",3);r(97,47,53,12,"#d7cbc9",2)}r(235,22,14,33,"#e98313",3);for(let c=17;c<66;c+=3)r(96,c,145,1,"#ffffff2b");r(204,92,34,15,"#690510",6),r(131,127,114,36,"#0b0e13",6);for(let c=0;c<4;c++)r(139,130+8*c,94,3,"#38404a");s.restore()}r(192,79,128,62,"#161623",7),r(200,85,112,49,"#faf4de",4),o(i,256,125,45,"#182828",94),o("A  P  E  X",256,46,21,"#e7eaef",134),o("RACING",86,110,22,"#fff",135),r(0,180,512,102,t),r(0,180,512,102,a(180,102,"#fdfdfb82","#ffffff05","#00000059","#170c10aa")),s.fillStyle=e,s.beginPath(),s.moveTo(0,187),s.lineTo(512,252),s.lineTo(512,277),s.lineTo(0,215),s.fill(),r(225,193,74,69,"#fbfbf7",3),o(i,262,248,54,"#11161d",71),r(187,184,3,91,"#090c1449"),r(319,187,2,86,"#090c1451"),r(194,193,23,5,"#171c24",2),r(0,286,512,163,a(286,163,"#7394ae","#33495c","#101824","#070911")),s.lineWidth=9,s.strokeStyle="#56606a";for(const l of[0,1])s.beginPath(),s.moveTo(l?415:97,448),s.lineTo(l?150:362,299),s.stroke();for(let l=308;l<445;l+=10)r(0,l,512,1,"#cbdced35");r(0,286,512,38,"#0d1420"),o("A P E X    /    "+i,256,316,32,"#f5f5ed",299),r(191,434,130,8,"#8e131c",4),r(0,457,512,53,"#1b1d23");for(let l=0;l<510;l+=4)r(l,461,1,44,"#07090b")})}const vM=[[4,2,504,172],[5,182,502,97],[4,287,504,160],[2,459,508,49]];function bM(n){const[t]=Mh[n],e=new ke,i=[],s=[],r=[],a=[],o=(T,E,S,v,x,w=1,C=-1)=>{const A=i.length/3,L=new he(x).multiplyScalar(w),[I,D,N,U]=vM[C]??[246,453,0,0];i.push(...T,...E,...S,...v);for(let z=0;z<4;z++){const W=z>1?1:.76;r.push(L.r*W,L.g*W,L.b*W)}s.push(I/512,1-(D+U)/512,(I+N)/512,1-(D+U)/512,(I+N)/512,1-D/512,I/512,1-D/512),a.push(A,A+1,A+2,A,A+2,A+3)},l="#14181e",c="#60666b",h="#07090e",d="#304259",u=(T,E,S,v,x,w,C)=>{const A=T-v/2,L=T+v/2,I=E-x/2,D=I+x,N=S-w/2,U=N+w;o([A,I,U],[L,I,U],[L,D,U],[A,D,U],C),o([A,I,N],[L,I,N],[L,D,N],[A,D,N],C,.9),o([A,D,U],[L,D,U],[L,D,N],[A,D,N],C,1.3);for(const z of[A,L])o([z,I,N],[z,I,U],[z,D,U],[z,D,N],C,.76)},p=n%2===1,b=p?1.34:1.25,g=p?.94:.86,m=[.29,.115,.23,.32,.158][n],f=[[-2.27,.78,.5],[-2.11,.91,.628],[-1.42,.96,.752],[-.82,.9,.81],[.74,.905,g],[1.36,.975,g+.029],[1.98,.945,g],[2.18,.875,g-.064]];for(let T=1;T<f.length;T++){const[E,S,v]=f[T-1],[x,w,C]=f[T];o([-S+.07,v,E],[S-.07,v,E],[w-.07,C,x],[-w+.07,C,x],t,1.3);for(const A of[-1,1]){const L=A*S,I=A*w;o([L,v-.078,E],[I,C-.078,x],[I-.07*A,C,x],[L-.07*A,v,E],t,1.35),o([L*.97,.154,E],[I*.97,.154,x],[I,C-.078,x],[L,v-.078,E],t,A===1?.83:.68)}}for(const T of[-1,1]){const E=p?.71:.6;o([T*.868,.783,-.95],[T*.85,g,1.48],[T*.66,b,E],[T*.66,b,-.19],t),o([T*.859,.819,-.805],[T*.844,g+.015,1.23],[T*.69,b-.035,E-.04],[T*.69,b-.035,-.17],d),o([T*.88,.83,.42],[T*.88,.841,.503],[T*.7,b,.494],[T*.7,b,.399],h),o([T*.918,.17,-.957],[T*.918,.17,.95],[T*.921,.733,.95],[T*.921,.708,-.957],"#fff",T===1?.92:.76,1),u(T*.923,.149,0,.096,.12,2.01,l),u(T*.96,.899,-.613,.211,.114,.155,t),u(T*.978,.898,-.531,.156,.082,.017,h);for(const S of[-1.374,1.37]){const v=(x,w,C)=>[C*T,.327+Math.cos(x*Math.PI/8)*w,S+Math.sin(x*Math.PI/8)*w];for(let x=0;x<16;x++)o(v(x,.334,.736),v(x+1,.334,.736),v(x+1,.334,.987),v(x,.334,.987),h),o(v(x,.34,.985),v(x+1,.34,.985),v(x+1,.38,.962),v(x,.38,.962),t,1.02),o(v(x,.33,.989),v(x+1,.33,.989),v(x+1,0,.99),v(x,0,.99),h),o(v(x,.239,.991),v(x+1,.239,.991),v(x+1,.21,.994),v(x,.21,.994),"#979c9e",.8),o(v(x,.204,.995),v(x+1,.204,.995),v(x+1,.038,.995),v(x,.038,.995),c)}u(T*(p?.74:.575),g+m*.45,1.99,p?.078:.041,m+.031,.14,p?t:l),p||u(T*.978,g+m,2.005,.028,.172,.35,l);for(const S of[-1,1]){const v=T*.677+.044*S;for(let x=0;x<8;x++){const w=(C,A)=>[v+A*Math.cos(C*Math.PI/4),.214+A*Math.sin(C*Math.PI/4),2.235];o(w(x,.044),w(x+1,.044),w(x+1,.035),w(x,.035),c),o(w(x,.035),w(x+1,.035),w(x+1,0),w(x,0),h)}}}o([-.824,.796,-.97],[.824,.796,-.97],[.66,b,-.19],[-.66,b,-.19],d),o([-.66,b,-.19],[.66,b,-.19],[.66,b,p?.71:.6],[-.66,b,p?.71:.6],t,1.55),o([-.82,g+.045,1.54],[.82,g+.045,1.54],[.66,b,p?.71:.6],[-.66,b,p?.71:.6],"#fff",1,2),u(0,g+m,2.01,p?1.74:1.94,.058,.26,p?t:l),u(0,g+m+.034,1.954,p?1.74:1.94,.017,.153,p?t:c),u(0,.16,2.057,1.782,.075,.312,l);for(const T of[-2,-1,0,1,2])u(T*.177,.128,2.16,.019,.105,.17,h);u(0,.152,2.036,1.823,.13,.272,h),o([-.86,.18,2.191],[.86,.18,2.191],[.875,g-.061,2.182],[-.875,g-.061,2.182],"#fff",1,0),u(0,.327,-2.191,1.712,.387,.179,t),u(0,.248,-2.285,1.026,.201,.028,h);for(const T of[-1,1])u(T*.625,.469,-2.284,.356,.104,.04,"#e1edfc");u(0,.121,-2.065,1.89,.069,.53,h),e.setAttribute("position",new te(i,3)),e.setAttribute("uv",new te(s,2)),e.setAttribute("color",new te(r,3)),e.setIndex(a);const y=new zs({map:gM(n),vertexColors:!0,side:gn});y.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <alphatest_fragment>",`
      if(opacity<1. && fract(dot(floor(gl_FragCoord.xy),vec2(.75487767,.56984029)))>opacity) discard;
   `)};const _=new Ae,M=new Ve(e,y);_.add(M);const R=new Ve(new _s(.48,.046,.03),new zs({color:16727304}));return R.position.set(0,g-.026,2.185),_.add(R),{car:_,stop:R,body:M}}class xM{constructor(){P(this,"root",new Ae);P(this,"cars");const t=new zs({color:592915,transparent:!0,depthWrite:!1,map:_e(128,192,i=>{i.fillStyle="#fff",i.shadowColor="#fff",i.shadowBlur=12,i.fillRect(16,19,96,154)})}),e=new Ei(2.55,5.5);this.cars=Mh.map((i,s)=>{const r=bM(s),a=new Ve(e,t.clone());return a.rotation.x=-Math.PI/2,a.position.set(.11,.042,.085),r.car.add(a),this.root.add(r.car),{...r,shade:a}})}draw(t,e,i){this.root.position.copy(e.position),this.root.rotation.copy(e.rotation),t.pace.cars.forEach((s,r)=>{const{car:a,body:o,stop:l,shade:c}=this.cars[r],h=s.distance-t.progress,d=h-t.lapLength*Math.round(h/t.lapLength),u=i&&d<0?0:Math.abs(d),p=qn.smoothstep(Math.max(u/4.9,Math.abs(s.offset-t.offset)/2.07),.78,1.22);if(a.visible=p>.01&&Math.abs(d)<150&&s.distance<t.length,!a.visible)return;const b=Ze(s.distance,t.direction);a.position.set(b.x+s.offset*Math.cos(b.heading),b.y+.012,b.z+s.offset*Math.sin(b.heading)),a.rotation.set(Math.atan(b.grade),-b.heading,-b.k*.52,"YXZ"),o.material.opacity=p,c.material.opacity=.83*p,l.visible=s.braking&&p>.95})}}function MM(n,t){return t||n<=7?0:Math.min(.75,n/53)*qn.smoothstep(n,7,27)}class _M{constructor(t){P(this,"target");P(this,"size",new kt);P(this,"step",new Ie);P(this,"transform",new Ie);P(this,"clips",new kt);P(this,"aim",new kt);P(this,"uniforms",{sceneColor:{value:null},sceneDepth:{value:null},previous:{value:this.transform},clips:{value:this.clips},aim:{value:this.aim},viewport:{value:this.size},outside:{value:!1}});P(this,"rain");P(this,"layer",new Ga);const e=new We({uniforms:this.uniforms,depthWrite:!0,depthTest:!0,depthFunc:qo,vertexShader:`
        varying vec2 at;
        void main(){
          at=uv;
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:`
        uniform sampler2D sceneColor,sceneDepth;
        uniform bool outside;
        uniform mat4 previous;
        uniform vec2 clips,aim,viewport;
        varying vec2 at;
        void main(){
          vec3 source=texture2D(sceneColor,at).rgb;
          float z=texture2D(sceneDepth,at).r;
          gl_FragDepth=z;
          vec2 delta=(at-aim)*vec2(1.12,1.38);
          float radius=length(delta);
          vec3 light=source;
          if(radius>.095){
            float d=clips.x*clips.y/(clips.y-z*(clips.y-clips.x));
            // Do not move the bonnet with the road. Keep distant peaks and
            // approaching signs in focus. The cabin is drawn after this pass.
            float nearCar=outside?(1.-smoothstep(.195,.38,abs(at.x-.5)))*(1.-smoothstep(.67,.81,at.y)):0.;
            float protect=mix(2.45,11.,nearCar);
            if(d>protect && d<42.){
              vec4 old=previous*vec4(at*2.-1.,z*2.-1.,1.);
              vec2 velocity=at-(.5+.5*old.xy/old.w);
              float weight=smoothstep(.095,.375,radius)*smoothstep(protect,protect+1.05,d)*(1.-smoothstep(19.,42.,d));
              vec2 trail=velocity*weight;
              float pixels=length(viewport*trail);
              if(pixels>.62){
                trail*=min(1.,viewport.y*.061/pixels);
                // Symmetric, tapered samples prevent track boundaries from
                // visibly changing position. Subpixel jitter breaks up rails.
                float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
                vec3 acc=source*1.24;
                for(int i=1;i<=5;i++){
                  float f=(float(i)+noise*.72)*.092;
                  vec2 offset=f*trail;
                  acc+=(texture2D(sceneColor,at+offset).rgb+texture2D(sceneColor,at-offset).rgb)*(1.-f*.98);
                }
                light=mix(source,acc/(11.24-.98*.184*(15.+noise*3.6)),smoothstep(.62,2.95,pixels));
              }
            }
          }
          gl_FragColor=vec4(light,1.);
          #include <colorspace_fragment>
        }`}),i=new Ve(new Ei(2,2),e);i.frustumCulled=!1,this.rain=new fl(t.geometry,t.material),this.rain.frustumCulled=!1,this.layer.add(i,this.rain)}release(){this.target&&(this.target.dispose(),this.target=void 0,this.uniforms.sceneColor.value=this.uniforms.sceneDepth.value=null)}draw(t,e,i,s,r,a,o,l,c){const{x:h,y:d}=t.getDrawingBufferSize(this.size);(!this.target||h!==this.target.width||d!==this.target.height)&&(this.release(),this.target=new Zn(h,d,{colorSpace:rn,depthTexture:new ih(h,d,Ms),samples:h*d<=12e5?Math.min(2,t.capabilities.maxSamples):0}),this.uniforms.sceneColor.value=this.target.texture,this.uniforms.sceneDepth.value=this.target.depthTexture);const u=t.getRenderTarget();try{t.setRenderTarget(this.target),t.render(e,i)}finally{t.setRenderTarget(u)}const p=s/Math.hypot(1,a);this.uniforms.outside.value=l,this.step.makeRotationY(-r).setPosition(-Math.sin(o)*p,p*a,-Math.cos(o)*p),this.transform.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.step).multiply(i.matrixWorld).multiply(i.projectionMatrixInverse),this.clips.set(i.near,i.far),this.aim.set(.5-.5*i.projectionMatrix.elements[8],.646),this.rain.visible=c,t.render(this.layer,i)}}class yM{constructor(t,e){P(this,"map",new Ha().load("./midnight.webp"));P(this,"uniforms");P(this,"layer");this.map.colorSpace=rn,this.map.wrapS=Yo,this.uniforms={valley:{value:this.map},grain:{value:e},heading:{value:0},weather:{value:0},hour:{value:0}};const i=new We({depthWrite:!1,uniforms:this.uniforms,vertexShader:`
        uniform float heading;
        varying vec2 land;
        void main(){
          // Reconstruct the ray from the actual projection, including lens
          // shift. Ignore translation: the near ridges have their own mesh.
          vec2 screen=position.xy+projectionMatrix[2].xy;
          vec3 direction=vec3(screen.x/projectionMatrix[0].x,screen.y/projectionMatrix[1].y,-1.);
          vec3 ray=direction*mat3(viewMatrix);
          vec2 axis=normalize((vec3(0.,0.,-1.)*mat3(viewMatrix)).xz);
          float yaw=atan(axis.x,-axis.y);
          float delta=atan(dot(ray.xz,vec2(-axis.y,axis.x)), dot(ray.xz,axis));
          land.x=.472+.318309886*(heading+yaw+delta);
          land.y=clamp(.565+.955*atan(ray.y,length(ray.xz)),.003,.997);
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
        }`});this.layer=new Ve(new Ei(2,2,40,16),i),this.layer.frustumCulled=!1,this.layer.renderOrder=99,t.add(this.layer)}update(t,e,i,s){if(this.layer.visible=t,!t)return;const r=this.uniforms;r.heading.value=e,r.weather.value=i,r.hour.value=s}}function wM(){const n=document.createElement("canvas");n.width=512,n.height=1024;const t=n.getContext("2d");let e=87;const i=()=>(e=Math.imul(e,48271)>>>0)/4294967296,s=t.createImageData(512,1024);for(let o=0;o<s.data.length;o+=4){const l=72+90*i()+23*i();s.data[o]=s.data[o+1]=s.data[o+2]=l,s.data[o+3]=255}t.putImageData(s,0,0),t.lineCap="round",t.lineJoin="round";const r=(o,l,c)=>{t.strokeStyle=l,t.lineWidth=c,t.stroke(o)};for(let o=0;o<9;o++){const l=new Path2D,c=o%3===0;let h=43+382*i(),d=35+695*i();l.moveTo(h,d);const u=10+i()*65,p=19+i()*188;for(let b=0;b<4;b++){const g=[u,0,-u,0][b],m=[0,p,0,-p][b],f=Math.ceil((Math.abs(g)+Math.abs(m))/5);for(let y=1;y<=f;y++)l.lineTo(h+g*y/f+3*i(),d+m*y/f+1.8*i());h+=g,d+=m}l.closePath(),t.fillStyle=c?"#ced5dc26":"#10121435",t.fill(l),r(l,"#2621208c",1.65)}for(let o=0;o<35;o++){let l=i()*512,c=i()*1024;const h=new Path2D;h.moveTo(l,c);const d=9+Math.floor(i()*35),u=i()*7-3.5;for(let p=0;p<d&&(l+=u+6*i()-3,c+=5*i(),!(l<3||l>509||c>1021));p++)h.lineTo(l,c),i()<.09&&(h.lineTo(l+19*i()-10,c+12*i()),h.moveTo(l,c));r(h,"#31261b4c",3.3),r(h,"#160e0cc2",.72+i()*.85)}for(let o=0;o<1200;o++){const l=i()*512,c=i()*1024;t.fillStyle=o%3===0?"#ebe8db35":"#14131539",t.fillRect(l,c,.5+1.36*i(),1+19*i()**4)}const a=new nh(n);return a.wrapS=a.wrapT=Ln,a.anisotropy=4,a}const{clamp:os,damp:ta,smoothstep:ks,degToRad:xf}=qn;function SM(n,t,e){if(t<=4)return 0;const i=s=>{if(s<0)return 0;const r=s%12/t;return r>.18?0:Math.sin(r*46)*Math.exp(-r*24)};return ks(t,4,25)*(i(n+e/2)-.66*i(n-e/2))}class TM{constructor(){P(this,"load",0);P(this,"thrust",0);P(this,"chaseYaw",0);P(this,"sight",0);P(this,"speed",0);P(this,"lastTime",0);P(this,"lastRun");P(this,"impact",0);P(this,"hitCount",0);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"camera",new mn(52,1,.09,260));P(this,"elapsed",0)}get lateral(){return this.load}get steady(){return this.reduced.matches}follow(t,e,i){const s=t.car,r=this.reduced.matches,a=e==="bonnet"||e==="cockpit",o=this.lastRun!==t||t.time<this.lastTime;if(this.elapsed=o?i:os(t.time-this.lastTime,0,.16),this.lastRun=t,this.lastTime=t.time,o||t.phase!=="running"||r)this.load=this.thrust=this.impact=this.chaseYaw=this.sight=0,this.hitCount=t.hits,this.speed=r?0:s.speed;else if(this.elapsed>0){const l=this.elapsed;this.load=ta(this.load,os(t.lateral/9.81,-1,1),6.4,l),this.thrust=ta(this.thrust,os(s.accel/9.81,-1,1),6.1,l),this.speed=ta(this.speed,s.speed,5,l);const c=os(.68*t.headingError-.078*this.load+t.driftAngle*.21,-.29,.29);if(this.chaseYaw=ta(this.chaseYaw,c,8.45,l),e==="cockpit"){const h=Math.min(t.length,t.progress+os(this.speed*.68,6,25)),d=Ze(h,t.direction).heading-t.at.heading,p=.3*Math.atan2(Math.sin(d),Math.cos(d))-.28*(t.headingError+t.driftAngle)+.024*this.load;this.sight=ta(this.sight,os(p,-.102,.102)*ks(this.speed,4,18),6.8,l)}else this.sight=0;this.impact*=Math.exp(-14*l),t.hits>this.hitCount&&(this.impact=Math.sign(t.offset)*Math.min(1,s.speed/19)),this.hitCount=t.hits}return a?t.headingError+t.driftAngle:r?t.headingError*.75:this.chaseYaw}place(t,e,i,s,r){const a=this.camera,o=a.aspect=innerWidth/innerHeight,l=Math.max(0,1-o),c=t.direction==="rally",h=i==="wide",d=ks(this.speed,3,54),u=c||t.loop?0:ks(this.speed,7,42),p=Math.atan(s),b=e.suspension,g=this.reduced.matches?0:b.lift,m=this.impact;if(a.near=.09,a.filmOffset=0,i==="cockpit"){const{seat:f,z:y,near:_}=s1(t.car.spec,e.bonnet.z),M=this.reduced.matches?0:b.pitch*.68,R=this.reduced.matches||c||t.loop||t.phase!=="running"?0:SM(t.progress,t.car.speed,t.car.spec.chassis.wheelbase),T=f.eye+g-.028*this.thrust+R*.005;a.near=_;const E=t.loop?ks(o,1.14,1.63):0;a.fov=53-10*E+4.4*d+23*l+u*(5.3+this.thrust*1.38)*(1-l);const S=2*o*Math.tan(xf(a.fov*.5));a.filmOffset=a.getFilmWidth()*os(Math.tan(this.sight),-.04*S,.04*S);const v=y+.041*this.thrust;a.position.set(f.side-.048*this.load,T*Math.cos(p)-v*Math.sin(p),v*Math.cos(p)+T*Math.sin(p)),a.rotation.set(p-.152+.04*ks(o,1.14,1.63)+.05*E-u*.017+l*.085+M-.011*this.thrust+m*.016+R*.0023,0,.023*this.load+m*.017,"YXZ")}else if(i==="bonnet"){const f=e.bonnet,y=this.reduced.matches?0:b.pitch,_=f.y-f.z*y+g+Math.abs(m)*.018;a.fov=60+5*d+13*l+4.7*u,a.position.set(-.016*this.load,_+f.z*s,f.z-_*s),a.rotation.set(p-.128+y*.6+m*.009,0,this.load*.016,"YXZ")}else{const f=Math.sign(t.offset)*ks(Math.abs(t.offset),c?4:2.28,c?5.6:3.9),y=(h?2.69:1.93)+(c?.09:0)+.145*Math.abs(this.load)-this.thrust*.082+g*.56+Math.abs(m)*.074,_=(h?7.13:5.97)+(c?.22:0)+l*4.48+this.thrust*.21+d*.16;a.fov=(h?51:48.5)+d*8.4+l*28+u*(h?2.6:4.6);const M=Math.tan(xf(a.fov*.5)),R=-this.load*.335-f*1.05+m*.078,T=y-s*_,E=p-Math.atan2(y-.085,_-2.08)+Math.atan((h?.54:.575)*M)+os(r-s,-.08,.08)*.6+this.thrust*.014+Math.abs(m)*.008,S=this.load*.39+f*1.28;a.position.set(R,T,_),a.rotation.set(E,-Math.atan2(S-R,_+8),this.load*.018+m*.015,"YXZ")}a.updateProjectionMatrix()}}const EM=[0,0,192,192],RM=[0,208,512,112],S0=[208,0,64,192],T0=[287,0,40,192],AM=[343,0,64,84],CM=[424,0,24,24],Go=[462,0,32,24],g1=[462,46,32,24],E0=n=>[n%4*128,320+Math.floor(n/4)*48,128,48],v1=[336,96,168,38],R0=[336,148,168,38],LM=[512,0,512,296],PM=[512,300,512,124],IM=[512,428,512,84];function kM(n,t){n.save(),n.translate(512,0);const e=["#0c1d25","#152821","#20352c","#364a32","#576442","#87905a","#b6ad65"],i=["#231c23","#39222a","#532522","#7f3925","#ac4e23","#c97231","#f1a13f"],s=(o,l,c,h)=>{for(let d=0;d<7;d++){const u=(t()-.5)*c*1.6,p=(t()-.5)*c*.83,b=c*(.29+.43*t()),g=p>0?0:1;n.fillStyle=h[g],n.beginPath(),n.ellipse(o+u,l+p,b,b*.61,t()*.55-.2,0,Math.PI*2),n.fill();for(let m=0;m<22;m++){const f=t()*Math.PI*2,y=b*(.4+.8*t()),_=Math.cos(f)*y,M=Math.sin(f)*y*.72;n.fillStyle=h[Math.min(6,Math.max(0,Math.floor(g+t()*2.6-(M+_*.16)/b*3.8)))],n.beginPath(),n.ellipse(o+u+_,l+p+M,b*(.08+.11*t()),b*.065,t()*2-1,0,2*Math.PI),n.fill()}}};n.lineCap="round";const r=(o,l,c,h,d)=>{n.strokeStyle="#32262a",n.lineWidth=d,n.beginPath(),n.moveTo(o,l),n.quadraticCurveTo(o+c*.48-d*.45,l+h*.34,o+c,l+h),n.stroke(),n.lineWidth=d*.17,n.strokeStyle="#71665b",n.stroke()};n.save(),n.beginPath(),n.rect(2,1,508,294),n.clip(),r(259,294,14,-166,21);const a=[];for(let o=0;o<15;o++){const l=o/14,c=65+l*384,h=41+Math.pow(2*l-1,2)*91+t()*27,d=225-t()*70;r(261,d,c-261,h-d,3+t()*6),a.push([c,h])}for(const[o,l]of a)s(o,l,37,e);for(let o=0;o<18;o++)s(80+t()*348,93+t()*68,21+t()*26,e);n.restore(),n.save(),n.beginPath(),n.rect(2,305,508,116),n.clip();for(let o=0;o<24;o++)s(46+t()*420,338+t()*39,22+t()*14,o%7===0?i:e);for(let o=0;o<17;o++)s(40+o*27,392+t()*10,25,e);n.restore(),n.fillStyle="#17283a";for(let o=0;o<512;o++){const l=Math.min(1,o/95,(512-o)/95),c=(35+11*Math.sin(o*.024)+2*Math.sin(o*.14)+t()*2.4)*l;if(n.fillRect(o,512-c,2,c),o%17===0&&l===1){const h=508-c-t()*8;n.beginPath(),n.moveTo(o-60,510),n.lineTo(o,h),n.lineTo(o+60,510),n.fill()}}n.restore()}function DM(){return _e(1024,512,n=>{let t=7851;const e=()=>(t=Math.imul(t,48271)>>>0)/4294967296,i=(l,[c,h,d,u])=>{n.fillStyle=l,n.fillRect(c,h,d,u)},s=([l,c,h,d],u)=>{const p=n.createLinearGradient(l,c,l+h,c);u.forEach((b,g)=>p.addColorStop(g/(u.length-1),b)),n.fillStyle=p,n.fillRect(l,c,h,d)},r=(l,c,h,d)=>{n.fillStyle=d,n.beginPath(),n.arc(l,c,h,0,2*Math.PI),n.fill()},a=(l,c)=>{n.strokeStyle=c,n.beginPath();for(let h=0;h<l.length;h+=2)n.lineTo(l[h],l[h+1]);n.stroke()};i("#30374c",[416,0,40,40]),i("#52627e",Go),i("#d0d5cb",g1),s(S0,["#36435b","#a8b1bd","#697388","#49516a","#242d43"]),s(T0,["#a4240b","#ff9f4e","#ff430f","#9a2713"]);for(let l=2;l<192;l+=9)i("#0812251e",[208,l,64,1]);for(let l=162;l<190;l+=12)i("#202636",[208,l,64,6]),i("#ffb739",[208,l+6,64,6]);r(96,96,95,"#682408"),r(96,96,92,"#ff5016"),r(96,94,86,"#ffb654"),r(96,96,84,"#161c28"),n.save(),n.beginPath(),n.arc(96,96,79,0,2*Math.PI),n.clip(),s([16,16,160,160],["#344469","#abcbde","#48607b"]),n.fillStyle="#101e30",n.fillRect(8,83,176,96);for(let l=0;l<180;l++){const c=e()*192;n.fillStyle=l%2?"#273e43":"#15202f",n.fillRect(c,80-Math.abs(74-c)*.36-e()*17,5,68)}n.lineWidth=62,a([68,112,116,128,190,173],"#48516b"),n.lineWidth=4,a([5,146,63,123,88,116,70,104,60,94],"#bdcbce"),n.lineWidth=3,a([58,89,84,102,133,114,192,153],"#deb364"),n.lineWidth=6,a([54,41,83,35,143,51],"#f3fafec2"),n.restore();const o=n.createLinearGradient(0,215,0,320);o.addColorStop(0,"#a49976"),o.addColorStop(.46,"#55623f"),o.addColorStop(1,"#18202a");for(let l=0;l<1300;l++){const c=512*e(),h=318-e()*16,d=Math.sin(Math.PI*c/512)*(.78+.22*Math.sin(c*.067));n.strokeStyle=l%4===0?"#354331":o,n.lineWidth=.6+2*e(),n.beginPath(),n.moveTo(c,320),n.quadraticCurveTo(c-6,h-21,c+54*(e()-.5),h-(29+68*e())*d),n.stroke()}r(375,38,31,"#19243a"),r(375,38,27,"#a1a7af"),r(375,38,23,"#ff8428"),r(375,38,17,"#ffda78"),r(375,38,10,"#fff6ce");for(let l=0;l<16;l++){const c=E0(l),[h,d]=c;i("#17252d",c),i("#ccd8d9",[h+3,d+3,122,42]),i("#045953",[h+6,d+6,116,36]),n.fillStyle="#eefaff",n.textAlign="center",n.font="bold 33px Arial",n.fillText((l*.1).toFixed(1),h+48,d+36),n.font="bold 19px Arial",n.fillText("km",h+96,d+35)}for(const[l,c,h,d]of[v1,R0]){i("#141922",[l,c,h,d]),i("#797d83",[l+2,c+3,h-4,d-6]),i("#b2b6b2",[l+2,c+4,h-4,2]),i("#4c515d",[l+2,c+d-7,h-4,4]);for(let u=0;u<340;u++)i(u%2?"#edf8fa40":"#25283b44",[l+e()*166,c+e()*36,2+e(),1+e()]);if(c===R0[1]){i("#111620",[l+20,c+4,54,d-8]);for(let u=0;u<54;u+=5)i("#a4a9ac",[l+20+u,c+4,2,d-8]);i("#8e949d",[l+20,c+18,54,2])}}kM(n,e)})}function UM(n){const t=Bt(16777215,DM());return t.alphaTest=.44,t.customProgramCacheKey=()=>"hill-furniture",t.onBeforeCompile=e=>{e.uniforms.night=n.uniforms.night,e.uniforms.axis=n.uniforms.axis,e.uniforms.weather=n.uniforms.weather,e.vertexShader=`attribute float warmth; uniform vec2 axis; uniform float night,weather; varying vec3 light;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec3 pos=(modelMatrix*vec4(transformed,1.)).xyz;
      vec2 car=mat2(axis.x,axis.y,-axis.y,axis.x)*pos.xz;
      float lamp=(1.-smoothstep(.24,.51,abs(car.x)/max(1.,-car.y)))*(1.-smoothstep(22.,54.,-car.y));
      bool sign=uv.y<.375;
      bool stud=uv.x>.33&&uv.x<.4&&uv.y>.83;
      float frost=step(1.5,weather);
      vec3 ambient=mix(vec3(.59,.65,.85),vec3(.099,.14,.24),night);
      light=ambient+vec3(.9,.99,1.)*lamp;
      if(sign)light+=.28+lamp;
      if(stud)light+=vec3(.87,.62,.25)+lamp*vec3(1.88,1.23,.83);
      if(uv.y>.375&&uv.y<.61)light*=.81+frost*2.35;
      if(uv.x<.1875 && uv.y>.625)light+=.27;
      if(uv.x>.5 || (uv.x>.325 && uv.y<.82 && uv.y>.625)){
        // Independent of travel direction. The warm side of a bank is lit
        // by the same pole as the strip of guardrail directly below it.
        light=ambient+vec3(.67,.81,1.)*lamp+night*vec3(1.,.54,.23)*warmth;
        light*=1.+frost*.65;
        if(uv.x>.5 && uv.y<.17)light=ambient;
      }
    `),e.fragmentShader=`varying vec3 light;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(vMapUv.x<.5 && vMapUv.y<.375 && !gl_FrontFacing)diffuseColor.rgb=vec3(.044,.052,.067);
      diffuseColor.rgb*=light;
    `)},(e,i,s)=>{const r=[],a=[],o=[],l=[],c=(f,y,_)=>{const M=Ze(f,"up");return[M.x+Math.cos(M.heading)*y,M.y+_,M.z+Math.sin(M.heading)*y]};let h=85603+i;const d=()=>(h=Math.imul(48271,h)>>>0)/4294967296,u=(f,y)=>{const _=Math.round((f-8)/32),M=y-(_%2===0?-3.44:3.44);return Math.exp(-.02*(f-8-32*_)**2-.026*M*M)},p=vh(i),b=([f,y,_,M],R,T,E,S,v=0,x=v)=>{const w=r.length/3;r.push(...R,...T,...E,...S),o.push(v,x,v,x);const C=(f+1)/1024,A=(f+_-1)/1024,L=1-(y+1)/512,I=1-(y+M-1)/512;a.push(C,I,A,I,C,L,A,L),l.push(w,w+1,w+2,w+2,w+1,w+3)},g=(f,y,_,M,R,T,E=0)=>{const S=Math.cos(E)*R*.5,v=Math.sin(E)*R*.5;b(f,c(y-v,_-S,M),c(y+v,_+S,M),c(y-v,_-S,M+T),c(y+v,_+S,M+T))};for(let f=i;f<s;f+=2){const y=Ze(f,"up").k;if((f-18)%40===0){g(S0,f,5.75,-.15,.234,10.8),g(S0,f,5.75,-.15,.234,10.8,Math.PI/2),g(Go,f,5.75,10.16,1.95,.112);for(const M of[-.78,.78]){g(g1,f,5.75+M,10.25,.123,.23);const R=c(f,5.75+M,10.45),T=c(f+40,5.75+M,10.45),E=(S,v)=>[R[0]+S*(T[0]-R[0]),R[1]+S*(T[1]-R[1])-.87*4*S*(1-S)+v,R[2]+S*(T[2]-R[2])];for(let S=0;S<6;S++){const v=S/6,x=(S+1)/6;b(CM,E(v,0),E(x,0),E(v,.044),E(x,.044))}}}if(f>0&&f<Qi&&f%100===0&&(g(Go,f,-5.45,.1,.082,.98),g(E0(f/100),f,-5.45,1.08,.74,.28),g(Go,f,5.45,.1,.082,.98),g(E0(f/100),f,5.45,1.08,-.74,.28)),Math.abs(y)>.009&&(f-14)%76===0){const _=Math.sign(y),M=5.56*_;g(T0,f,M,-.1,.094,2.19),g(T0,f,M,-.1,.094,2.19,Math.PI*.5),g(EM,f,M,2.06,.891,.891,-.32*_)}for(const _ of[-1,1]){const M=_*5.62,R=4.97*_,T=5.2*_;b((f+6*_)%18===0?R0:v1,c(f,R,.009),c(f+2,R,.009),c(f,T,.021),c(f+2,T,.021),u(f,R),u(f+2,R));const E=_===p,S=y*_>.002,v=Math.cos(.054*f+_*1.45)+.62*Math.sin(.13*f-2*_);if(f%10===0&&(E||S||v>.73)){const x=E?8.9+d()*2:9.1+d()*3.7,w=E?4.53-(x-7.4)*.444:-(x-5.3)*.248,C=(E?6:4)+d()*5.3,A=C*(.4+.18*d()),L=_*(.24+d()*.14)*A,I=f+1.5+3.8*d(),D=(d()<.5?-1:1)*A*.96,N=_*x-L,U=_*x+L,z=w-1.2;b(LM,c(I-D,N,z),c(I+D,U,z),c(I-D,N,z+C),c(I+D,U,z+C),.67*u(I-D,N),.67*u(I+D,U))}if(f%6===0&&(E||v>-.15||S)){const x=E?7.62:6.28+d()*.62,w=E?4.04:-.61,C=1.09+d()*1.78,A=f+d(),L=A+4.2+d()*3.4,I=_*(x+.57);b(PM,c(A,_*x,w),c(L,I,w),c(A,_*x,w+C),c(L,I,w+C*.93),u(A,_*x),u(L,I))}if(f%20===0&&(E||S||v>0)){const x=_*23,w=(E?17:9)+v*2;b(IM,c(f,x,-6),c(f+20,x,-6),c(f,x,w),c(f+20,x,w))}if(f%8===0&&g(AM,f,_*5.3,.772,.148,.192,-.15*_),f%4===0&&Math.cos(f*.224+_*1.6)<.67){const x=.28+1.14*(.5+.5*Math.cos(f*.562+_*1.36)),w=-.15;b(RM,c(f,M,w),c(f+4.12,M,w),c(f,M-_*.147,x),c(f+4.12,M+_*.284,x*.87))}}}const m=new ke;m.setAttribute("position",new te(r,3)),m.setAttribute("uv",new te(a,2)),m.setAttribute("warmth",new te(o,1)),m.setIndex(l),Ot(e,m,t)}}const br=36;function NM(n){const t=new ke,e=[],i=[];for(let a=0;a<br;a++)for(const o of[0,2]){const l=a*4+o;i.push(0,a/(br-1),1,a/(br-1)),a&&e.push(l-4,l-3,l,l,l-3,l+1)}t.setIndex(e),t.setAttribute("uv",new te(i,2)),t.setAttribute("position",new vn(new Float32Array(br*12),3).setUsage($h)),t.setAttribute("weight",new vn(new Float32Array(br*4),1).setUsage($h));const s=new We({uniforms:{grain:{value:n},gravel:{value:!1}},transparent:!0,depthWrite:!1,side:gn,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`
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
      }`});s.forceSinglePass=!0;const r=new Ve(t,s);return r.frustumCulled=!1,r}function FM(){const n=[],t=[],e=[];let i=29;const s=()=>(i=i*16807%2147483647)/2147483647;for(let l=0;l<32;l++){const c=4*l,h=[s(),s(),s(),s()];n.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);for(let d=0;d<4;d++)t.push(...h);e.push(c,c+1,c+2,c+2,c+1,c+3)}const r=new ke;r.setIndex(e),r.setAttribute("position",new te(n,3)),r.setAttribute("seed",new te(t,4));const a=new We({transparent:!0,depthWrite:!1,uniforms:{gravel:{value:!1},side:{value:0},age:{value:0},speed:{value:0},grade:{value:0}},vertexShader:`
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
      }`}),o=new Ve(r,a);return o.frustumCulled=!1,o.renderOrder=5,o}function OM(n){const t=new Float32Array(288);for(let r=0;r<96;r++)t[r*3]=r,t[r*3+1]=r*.75487766%1,t[r*3+2]=r*.56984029%1;const e=new ke;e.setAttribute("position",new vn(t,3));const i=new We({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},grade:{value:0},wet:{value:0},amount:{value:0},front:{value:!1},grain:{value:n},night:{value:!1},brake:{value:0},height:{value:0},load:{value:0}},vertexShader:`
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
      }`}),s=new fl(e,i);return s.frustumCulled=!1,s}class zM{constructor(t,e){P(this,"marks");P(this,"cloud");P(this,"burst",FM());P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"previousTime",0);P(this,"samples",0);P(this,"last",-1);P(this,"epoch",0);P(this,"amount",0);P(this,"axle",0);this.marks=NM(e),this.cloud=OM(e),this.cloud.onBeforeRender=i=>{this.cloud.material.uniforms.height.value=i.domElement.height*.87},t.add(this.marks,this.cloud,this.burst)}draw(t,e,i,s,r=!1){const a=t.car,o=t.at,l=t.direction==="rally";this.marks.material.uniforms.gravel.value=l;const c=l||t.weather===2,h=Math.max(t.slide,Math.abs(t.driftAngle)*2.25),d=qn.smoothstep(Math.max(a.slip,h),.14,.74),u=qn.smoothstep(a.speed,1,23),p=(c?.22*u:0)+d*(c?.36:t.weather===1?.32:.77);if(t.phase!=="running"||t.progress<this.last){this.last=-1,this.amount=this.samples=0,this.previousTime=0,this.marks.visible=this.cloud.visible=this.burst.visible=!1;return}const b=a.spec.drive==="FF"&&a.slip>.16&&a.slip>h,g=(b?-1:1)*a.spec.chassis.wheelbase*.5;if((g!==this.axle||t.progress-this.last>6)&&(this.samples=0),this.axle=g,t.progress-this.last>.19&&(p>.01||this.samples)){const y=this.marks.geometry.getAttribute("position"),_=this.marks.geometry.getAttribute("weight"),M=(a.spec.tireGeometry??a.spec.stockTire).widthMm*58e-5,R=o.heading+t.headingError+t.driftAngle,T=Math.cos(R),E=Math.sin(R),S=o.x+t.offset*Math.cos(o.heading)-g*E,v=o.z+t.offset*Math.sin(o.heading)+g*T;y.array.copyWithin(12,0),_.array.copyWithin(4,0);for(let x=0;x<4;x++){const w=(x<2?-.765:.765)+(x%2?M:-M),C=g*Math.cos(R-o.heading)-w*Math.sin(R-o.heading);y.setXYZ(x,S+w*T,o.y+.024-C*o.grade,v+w*E),_.setX(x,p)}this.samples=Math.min(br,this.samples+1),p<.01&&!_.array.some(x=>x>.01)&&(this.samples=0),this.last=t.progress,y.needsUpdate=_.needsUpdate=!0,this.marks.geometry.setDrawRange(0,12*Math.max(0,this.samples-1))}if(this.marks.visible=this.samples>1,this.marks.position.copy(e.position),this.marks.rotation.copy(e.rotation),this.reduced.matches){this.cloud.visible=this.burst.visible=!1;return}if(this.burst.visible=t.contact>.56&&a.speed>1.6,this.burst.visible){const y=this.burst.material.uniforms;y.gravel.value=l,y.speed.value=Math.min(1,a.speed/25),y.age.value=.93-t.contact+.048,y.side.value=Math.sign(t.offset),y.grade.value=o.grade,this.burst.rotation.y=i}const m=l?0:Math.min(1,d*.86+(t.weather?.58*u:0));if(s=Math.max(0,Math.min(s,t.time-this.previousTime)),this.previousTime=t.time,this.amount=l?0:qn.damp(this.amount,m,m>this.amount?14:6,s),this.cloud.visible=this.amount>.02,!this.cloud.visible)return;this.epoch+=s*(1.29+Math.min(2.9,a.speed*.072));const f=this.cloud.material.uniforms;f.time.value=this.epoch,f.amount.value=this.amount,f.grade.value=o.grade,f.wet.value=t.weather,f.front.value=b&&t.weather===0,f.brake.value=t.brake,f.night.value=r,f.load.value=qn.clamp(t.lateral/9.81,-1,1),this.cloud.geometry.setDrawRange(0,t.weather?96:40),this.cloud.rotation.y=i}}const va="rally",BM=dh(),b1=`
  uniform float carYaw;
  uniform bool midnight;
  vec2 headlights(vec3 p){
    float cs=cos(carYaw),sn=sin(carYaw);
    return mat2(cs,-sn,-sn,-cs)*p.xz;
  }
`;function GM(){return new We({side:gn,uniforms:{grain:{value:BM},weather:{value:0},midnight:{value:!1},carYaw:{value:0},brake:{value:0},mist:{value:new he(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
    ${b1}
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
}`})}function Mf(n,t,e=!1){const i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-rally-beam-"+Number(e),n.onBeforeCompile=(r,a)=>{i.call(n,r,a),r.uniforms.midnight=t.uniforms.midnight,r.uniforms.carYaw=t.uniforms.carYaw,r.vertexShader=b1+`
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
#include <opaque_fragment>`)}}function _f(n,t,e,i,s,r,a,o){const l=[],c=[],h=[];for(let u=e,p=0;u<=i;u+=2,p++){const b=Ze(u,va);for(const[g,m]of[[s,r],[a,o]])l.push(b.x+g*Math.cos(b.heading),b.y+m,b.z+g*Math.sin(b.heading)),c.push(g,u);if(p){const g=p*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new ke;d.setAttribute("position",new te(l,3)),d.setAttribute("uv",new te(c,2)),d.setIndex(h),Ot(n,d,t)}function x1(n){const t=new Ha().load(n);return t.colorSpace=rn,t}let yf;function M1(){const n=Bt(16777215,yf??(yf=x1("./cedar.webp")));return n.alphaTest=.42,n.onBeforeCompile=t=>{t.vertexShader=`attribute float branchX;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + branchX * vec3(modelViewMatrix[0].x, 0., modelViewMatrix[2].x);")},n}function A0(n,t){const e=n.geometry.getAttribute("uv"),i=n.geometry.getAttribute("position"),s=new Float32Array(i.count),r=Math.sin(n.position.z*17)>0?-1:1;for(let a=0;a<e.count;a++)e.setX(a,(t+.012+e.getX(a)*.976)/3),s[a]=i.getX(a)*r,i.setX(a,0);n.geometry.setAttribute("branchX",new vn(s,1))}function wf(n){return Bt(16777215,_e(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let i=0;i<6;i++)for(let s=0;s<4;s++)(i+s)%2===0&&t.fillRect(e+i*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(n,702,86,206),t.restore()}))}function HM(){return Bt(16777215,_e(128,96,n=>{n.fillStyle="#15192a",n.fillRect(0,0,128,96),n.fillStyle="#ffbe38",n.fillRect(3,3,122,90),n.fillStyle="#15192a";for(const t of[9,62]){n.beginPath(),n.moveTo(t,9);for(const[e,i]of[[29,9],[58,48],[29,87],[0,87],[28,48]])n.lineTo(t+e,i);n.fill()}}))}function Sf(n){const t=Ze(n,va);return(e,i,s,r=0)=>(e.position.set(t.x+i*Math.cos(t.heading),t.y+s,t.z+i*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function VM(){const n=Bt(16777215,_e(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return n.alphaTest=.55,n}class WM{constructor(){P(this,"road",GM());P(this,"sky",x1("./dusk.webp"));P(this,"trees",M1());P(this,"dust");P(this,"clock",0);P(this,"cloud",0);P(this,"grass");const t=_e(64,64,i=>{const s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64)}),e=new ke;e.setAttribute("position",new te(new Float32Array(162),3)),this.dust=new fl(e,new Ru({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,i=Bt(14075042),s=Bt(13843758),r=Bt(15653827),a=this.trees,o=this.grass=Bt(9008448,_e(128,64,f=>{f.strokeStyle="#b2b478",f.lineWidth=1.65;for(let y=0;y<120;y++){const _=10+y*43%108,M=Math.abs(_-64)*.83;f.beginPath(),f.moveTo(_*.74+16,64),f.quadraticCurveTo(_,53,_+Math.sin(y*2)*13,Math.min(62,M+5+y%23*1.85)),f.stroke()}}));o.alphaTest=.34;const l=HM(),c=VM(),h=wf("RALLY"),d=wf("FINISH"),u=Bt(1450033),p=Bt(16759603);for(const f of[a,o,u,i,s,r,c])Mf(f,e);for(const f of[l,h,d,p])Mf(f,e,!0);let b=48197;const g=()=>((b=Math.imul(b,1664525)+1013904223|0)>>>0)/4294967296,m=Wa(va).length-1;for(let f=-100;f<m+100;f+=100){const y=new Ae,_=new Ae;y.userData.mid=f+50,t.add(y),y.add(_),_f(y,this.road,f,f+100,-6.5,0,6.5,0);for(const M of[-1,1]){_f(y,e,f,f+100,M*6.5,0,M*32,2.65);const R=M*7.18;for(let T=f;T<f+100;T+=5){const E=Sf(T),S=ua.some(C=>T>C.start&&T<C.end&&Math.sign(C.k)===-M);if(S||T<55||T>=1740||Math.abs(T-600)<26||Math.abs(T-1200)<26){E(X(_,i,0,0,0,.085,1.05,.085),R,.54),E(X(_,p,0,0,0,.095,.122,.095),R,1.033);const C=Ze(T,va),A=Ze(T+5,va),L=A.x-C.x+R*(Math.cos(A.heading)-Math.cos(C.heading)),I=A.z-C.z+R*(Math.sin(A.heading)-Math.sin(C.heading)),D=He(_,Math.abs(T/5)%2===1?s:r,0,0,0,Math.hypot(L,A.y-C.y,I)+.018,.115);D.position.set(C.x+R*Math.cos(C.heading)+L/2,(C.y+A.y)/2+.93,C.z+R*Math.sin(C.heading)+I/2),D.rotation.set(0,Math.atan2(-I,L),Math.atan2(A.y-C.y,Math.hypot(L,I)),"YXZ")}if(S&&T%20===0){E(X(_,u,0,0,0,.11,1.12,.11),M*6.93,.56);const C=E(He(_,l,0,0,0,1.86,1.36),M*6.93,1.71,-M*.46);C.scale.x=-M,C.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(T)&&(E(X(_,u,0,0,0,.065,3.75,.065),R,1.86),E(He(_,c,0,0,0,.88,3.52),R+M*.42,2.06,-M*.28));const x=M===1?T<59||Math.sin(.012*T+1.8)>.55:T<32||Math.sin(.017*T-2.9)>.68,w=(C,A,L,I)=>{M<0&&T<82&&(A*=.29+.71*qn.smoothstep(T,45,82));const D=E(He(_,a,0,0,0,A*[.51,.64,.69][L],A),M*C,A*.45+.085*(C-6.5),I);A0(D,L)};if(!x||T>32&&g()<.12){const C=g()<.25?2:g()<.55?1:0,A=(C===2?6.4:9)+g()*6.6,L=10.2+g()*4;w(L,A,C,-M*(.22+g()*.57)),w(16+g()*7,11+g()*10,g()<.54?0:1,-M*.5)}g()<.86&&w(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-M*.64),x&&w(21+g()*7,1.8+g()*2.7,g()<.22?2:1,-M*.6);for(let C=0;C<3;C++){const A=E(He(_,o,0,0,0,1.2+g()*1.3,.28+g()*.65),M*(6.95+g()*1.9),.136,-M*g()*1.7);A.translateX(g()-.5),A.translateZ(g()*1.28)}}}for(const M of[30,1800]){if(M<f||M>=f+100)continue;const R=Sf(M);for(const T of[-1,1]){R(X(_,u,0,0,0,.54,5.1,.65),T*6.7,2.5),R(X(_,p,0,0,0,.65,1.4,.76),T*6.7,.72);for(const E of[1.7,2.1])R(X(_,p,0,0,0,.55,.16,.67),T*6.7,E)}R(X(_,u,0,0,0,14.06,1.73,.49),0,4.99),R(He(_,M===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}fi(_)}}update(t,e,i=!1){this.road.uniforms.midnight.value=i,this.clock+=Math.min(e,.1);const s=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const r=s.speed>4?Math.max(Math.min(.12,s.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+s.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:qn.damp(this.cloud,r,r>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const a=this.dust.material;a.color.setHex(i?t.brake>.2?12546660:[8877445,7761282,11717101][t.weather]:[14921340,10781803,14411492][t.weather]),a.opacity=this.cloud*(t.weather===1?.28:i?.43:.47);const o=this.dust.geometry.getAttribute("position"),l=t.at.grade;for(let c=0;c<o.count;c++){const h=(this.clock*(1.26+Math.min(s.speed,40)*.041)+c*.371)%1,d=c%2?1:-1,u=h*1.72,p=1.36+h*3.32;o.setXYZ(c,d*(.78+u*(.3+c*17%11/11))-t.driftAngle*(1.48+h*4.1),.1+h*(.48+c%7*.13)-l*p,p)}o.needsUpdate=!0}}const _c=new H(0,1,0),C0=4543862;function $M(){return new We({side:gn,uniforms:{puddleMap:{value:null},wetProjection:{value:new Ie},showMirror:{value:!1},loop:{value:0},len:{value:Qi},grain:{value:dh()},bitumen:{value:wM()},weather:{value:0},night:{value:0},brakes:{value:0},axis:{value:new kt(1,0)},mist:{value:new he(C0)},density:{value:.009}},vertexShader:`
      attribute vec2 bend;
      varying vec2 warning;
      varying vec2 road;
      varying vec3 world;
      void main(){
        warning=bend;
        road=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D grain, puddleMap,bitumen;
      uniform bool showMirror;
      uniform mat4 wetProjection;
      uniform float weather,brakes,density,loop,len,night;
      uniform vec3 mist;
      uniform vec2 axis;
      varying vec2 warning;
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
        float repair=texture2D(bitumen,road*vec2(.09259,.041667)+vec2(.5,0.)).r;
        float track=abs(abs(x-2.35-.26*(paving.x-.5))-.82);
        float rut=smoothstep(.09,.66,track+.17*(b.x-.5));
        vec3 c=mix(vec3(.031,.042,.069),vec3(.049,.072,.115),rut);
        c*=.33+.7*a.g+.28*b.x+.28*r;
        c*=.73*(.68+.47*paving.y)*(1.-.44*wet);
        c=mix(c,vec3(.4,.51,.68),snow*smoothstep(.3,1.26,.24+b.x*.42+rut*.57+a.g*.17));
        if(loop>.5){
          // Sunlit aggregate, rubber marbles at the edge of the line and
          // darker paired strips polished into the braking zone.
          float path=abs(abs(road.x-1.5*sin(.048*s))-.86);
          float rubber=(1.-smoothstep(.15,.64,path))*(.12+.23*paving.y);
          vec3 tarmac=vec3(.18,.175,.173)*(.84+.18*a.g+.16*b.x+.17*r-rubber);
          c=mix(tarmac,c,max(.83*wet,snow));
        }
        // Faded iron-oxide surfacing in the tightest corners. The tyre
        // tracks wear through first. Keep the centre and verge uncoated.
        float worn=clamp(.57+.34*rut+.23*(repair-.5)+.16*(a.g-.5),.22,1.);
        float red=warning.x*worn*mark(x-2.34,2.095)*(1.-snow);
        vec3 oxide=mix(vec3(1.),vec3(1.56,.43,.31),red);
        c*=oxide;
        vec3 paint=vec3(.68,.77,.88);
        // The short paint marks are fixed to the road in both
        // directions. Fade the 3 m repeats before they alias in the distance.
        float period=abs(mod(s+1.5,3.)-1.5);
        float dash=(1.-smoothstep(.42,.452+fwidth(s)*.52,period))*(1.-smoothstep(.32,1.1,fwidth(s)));
        float comb=warning.y*dash*mark(x-4.21,.151)*(.72-.47*snow);
        c=mix(c,paint,comb);
        c=mix(c,paint,mark(x-4.57,.068));
        if(loop>.5){
          if(x>4.66)c=mix(vec3(.62,.024,.042),vec3(.9,.9,.93),step(.5,fract(s*.28)))*(.64+a.g*.42);
          if((s<90.||s>len-90.)&&x<3.45&&x>1.25&&(mod(s+(road.x<0.?6.:0.),12.)<.11||abs(x-3.39)<.05&&mod(s+(road.x<0.?6.:0.),12.)<3.))c=paint;
        }else c=mix(c,vec3(.95,.35,.042),mark(x-.106,.041));
        float edge=step(4.88,x)*(1.-loop);
        c=mix(c,vec3(.075,.09,.135)*(.58+a.r),edge);
        c=mix(c,vec3(.03,.04,.055),mark(x-4.89,.019));
        float roadPaint=max(comb,max(mark(x-4.57,.071),(1.-loop)*mark(x-.106,.043)));
        float joint=abs(mod(s+6.,12.)-6.);
        float crack=1.-smoothstep(.015,.045+fwidth(s)*.55,joint);
        float grit=(a.r-.5)*.62+(a.g-.5)*.28+(repair-.5)*1.06+(b.b-.5)*.26;
        float scuff=clamp(.61+.56*rut+.23*paving.x,.4,1.4);
        float profile=clamp(1.+grit-.37*crack+.065*mark(joint-.064,.029),.23,1.67);
        float aggregate=mix(profile*scuff,1.,snow*.74);
        float chips=clamp((.24-repair)*1.8+(.36-a.r)*.64,0.,.85);
        c*=mix(.57+.43*aggregate,1.-chips,roadPaint);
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
        float falloff=(1.-loop)*(1.-smoothstep(10.,16.,lamp));
        float pool=exp(-.026*l*l-.013*lamp*lamp)*falloff;
        float water=wet*smoothstep(.32,.82,.55*paving.x+.24*b.x+.21*r+.17*(1.-rut));
        // Keep a low, blue ambient level between isolated sodium lights.
        if(night>.5)c*=vec3(.126,.167,.241)+pool*vec3(.54,.32,.14);
        c+=pool*vec3(.113,.055,.022)*(.4+a.r)*(1.-.32*wet)*(1.+night*.55)*aggregate;
        // Broken specular streaks underneath the amber sodium lamps.
        float glint=l+(b.y-.5)*.57+(a.y-.5)*.69;
        float spec=exp(-.54*glint*glint-.007*lamp*lamp)*falloff;
        c+=spec*vec3(1.,.61,.24)*(.008+wet*.054+.56*water)*(.04+a.r+r)*profile;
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
          float moist=mix(1.,.68+.62*water,wet);
          c+=gain*(c*1.94+oxide*vec3(.122,.147,.185)*(1.-wet*.52+snow*.83)*aggregate*moist);
          float edgePaint=max(comb*.67,mark(x-4.57,.073));
          float stripe=mark(x-.106,.044);
          c+=gain*(edgePaint*vec3(.68,.81,1.)+stripe*vec3(.86,.395,.049))*(1.-chips)*(.64+.36*profile);
          // Reflective centre studs. The halo remains legible when the
          // body of the stud has fallen below one screen pixel.
          float along=abs(mod(s+3.,6.)-3.);
          float pin=dot(vec2(x,along)*vec2(9.,5.),vec2(x,along)*vec2(9.,5.));
          float eye=1.-smoothstep(.08,1.86,pin);
          float shine=(.23+gain)*smoothstep(0.,4.,z);
          c+=vec3(1.,.44,.08)*shine*(2.4*eye+.47/(1.+.51*pin));
          c+=vec3(.39,.68,1.)*wet*gain*gain*pow(a.r,5.)*.14;
        }else c+=(1.-loop)*beam*(oxide*vec3(.101,.134,.196)*aggregate+c*.34)*(.44+a.g)*(.92+.66*focus);
        if(loop>.5){
          c*=1.-.29*(1.-smoothstep(1.,1.25,abs(s-20.-.28*road.x)));
          c*=1.-.12*mark(mod(s+.28*road.x+3.,6.)-3.,.053)*smoothstep(2.,5.,x);
        }
        float tail=exp(-abs(w-.72)*4.2-abs(z+2.3)*(.86-wet*.49))*smoothstep(1.4,2.34,-z);
        c+=vec3(1.,.018,.009)*tail*(.077+.09*night+wet*.26+brakes*.64)*(.25+r+.39*a.g);
        if(showMirror && d<52.){
          vec4 v=wetProjection*vec4(world,1.);
          vec2 uv=v.xy/v.w*.5+.5;
          vec2 rough=(a.rg-.5)*vec2(.008,.071)+(b.gb-.5)*vec2(.012,.047);
          vec3 mirror=texture2D(puddleMap,uv+rough*clamp(8./d,.21,1.)).rgb;
          float amount=(1.-smoothstep(23.,52.,d))*clamp((.1+water*.54)*(.63+a.r*.7),0.,.74);
          c=c*(1.-.32*amount)+mirror*amount;
        }
        vec2 q=max(abs(car)-vec2(.66,1.49),vec2(0.));
        float occlusion=smoothstep(.01,1.1,length(q*vec2(1.49,.93)));
        float tire=length((abs(car)-vec2(.80,1.31))*vec2(3.9,2.43));
        c*=(.048+.952*occlusion)*(.17+.83*smoothstep(.4,1.76,tire));
        c=mix(c,mist,1.-exp(-density*density*d*d));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})}function Bi(n,t,e,i,s,r,a,o,l="ground"){const c=[],h=[],d=[],u=[];for(let b=e;b<=i;b+=2){const g=Ze(b,n.userData.dir);if(l==="road"){const f=n.userData.dir==="up",y=f?Math.abs(g.k):0,_=f?Math.max(y,Math.abs(Ze(b-18,"up").k),Math.abs(Ze(b+18,"up").k)):0,M=qn.smoothstep(y,.012,.016),R=qn.smoothstep(_,.006,.011);d.push(M,R,M,R)}for(const[f,y]of[[s,r],[a,o]])c.push(g.x+f*Math.cos(g.heading),g.y+y,g.z+f*Math.sin(g.heading)),h.push(l==="wall"?y:f,b);const m=b-e;m&&u.push(m-2,m-1,m,m-1,m+1,m)}const p=new ke;p.setAttribute("position",new te(c,3)),p.setAttribute("uv",new te(h,2)),d.length&&p.setAttribute("bend",new te(d,2)),p.setIndex(u),Ot(n,p,t)}function XM(){return Bt(16777215,_e(256,192,n=>{n.fillStyle="#172239",n.fillRect(0,0,256,192);const t=n.createLinearGradient(0,0,0,192);t.addColorStop(0,"#8396ab"),t.addColorStop(.43,"#fff9d9"),t.addColorStop(1,"#c4b5a1"),n.fillStyle=t,n.fillRect(5,5,246,182),n.fillStyle="#df3219";for(const e of[-22,99]){n.beginPath();for(const[i,s]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])n.lineTo(i+e,s);n.fill()}}))}function qM(){const n=_e(512,512,t=>{let e=156;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let s=0;s<8;s++)for(let r=-1;r<=8;r++){const a=r*64+s%2*32,o=s*64;if(t.fillStyle=["#495568","#435161","#3a4c5d","#3f4853"][(r+s*s+9)%4],t.fillRect(a,o,62,62),t.fillStyle="#8292a9",t.fillRect(a,o,62,2),t.fillStyle="#1f2c40",t.fillRect(a,o+60,62,2),(s*5+r)%3===0){const l=t.createLinearGradient(a,o+31,a,o+65+i()*115);l.addColorStop(0,"#0f211aca"),l.addColorStop(1,"#14261800"),t.fillStyle=l;for(let c=0;c<13;c++)t.fillRect(a+19+i()*19,o+31,1.8,126*i());for(const[c,h]of[[2,"#91a2a9"],[0,"#0c1622"]])t.beginPath(),t.fillStyle=h,t.arc(a+30,o+32+c,5.1,0,2*Math.PI),t.fill()}}for(let s=0;s<170;s++){const r=i()*512,a=137+i()*(44+Math.sin(r*.041)*34);t.fillStyle="#0d191536",t.fillRect(r-7,110,15,a-110);for(let o=110;o<a;o+=4)t.fillStyle=["#313d21b0","#1a2927c0","#65703b90"][Math.floor(i()*3)],t.fillRect(r+13*i()-7,o,3+i()*5,5)}for(let s=0;s<2e4;s++)t.fillStyle=s%2?"#a4baff16":"#0b102730",t.fillRect(i()*512,i()*512,2,i()*7)});return n.wrapS=n.wrapT=Ln,n}function YM(){const n=_e(512,64,t=>{const e=t.createLinearGradient(0,0,0,64),i=["#e0efff","#8391ae","#43516b","#a7b6c9","#657490","#35435d","#20293d","#8797af","#c2d6e3","#6a7f97","#3f4d64","#7184a0","#202835"];i.forEach((s,r)=>e.addColorStop(r/(i.length-1),s)),t.fillStyle=e,t.fillRect(0,0,512,64),t.fillStyle="#0009189a",t.fillRect(0,0,3,64),t.fillStyle="#e7eeffa6",t.fillRect(3,0,1,64);for(const s of[9,21])for(const r of[16,33,48])t.fillStyle="#0f1524",t.fillRect(s-2,r-2,6,6),t.fillStyle="#a8b6ca",t.fillRect(s-2,r-2,5,3)});return n.wrapS=Ln,n}function Tf(n,t,e,i){const{mist:s,density:r,axis:a,night:o,weather:l}=n.uniforms;return new We({uniforms:{surface:{value:t},mist:s,density:r,axis:a,night:o,weather:l},side:gn,vertexShader:n.vertexShader,fragmentShader:`
      uniform sampler2D surface;
      uniform vec3 mist;
      uniform vec2 axis;
      uniform float density,night,weather;
      varying vec2 road;
      varying vec3 world;
      void main(){
        float y=road.x,s=road.y;
        vec2 st=${e?"vec2(s,y)/6.":i?"vec2(s*.25,y/.94)":"vec2(s*.25,(y-.386)/.30)"};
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
        }else c*=${i?"vec3(1.32,1.23,1.03)":"vec3(.29,.32,.43)+vec3(.93,.51,.19)*amber+vec3(.64,.79,1.)*beam"};
        c*=.29+.71*smoothstep(0.,.58,y);
        gl_FragColor=vec4(mix(c,mist,1.-exp(-density*density*d*d)),1.);
        #include <colorspace_fragment>
      }`})}function ea(n,t,e=!1){n.customProgramCacheKey=()=>"pass-reflector-"+Number(e),n.onBeforeCompile=i=>{i.uniforms.axis=t.uniforms.axis,i.uniforms.night=t.uniforms.night,i.vertexShader=`uniform float night; uniform vec2 axis; varying vec3 bounce;
`+i.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec3 point=(modelMatrix*vec4(transformed,1.)).xyz;
      vec2 xy=mat2(axis.x,axis.y,-axis.y,axis.x)*point.xz;
      float z=-xy.y;
      float cone=1.-smoothstep(.2,.59,abs(xy.x)/max(1.,z));
      float lights=cone*(1.-smoothstep(29.,62.,z));
      bounce=mix(vec3(1.),${e?"vec3(.27,.34,.49)+lights*vec3(1.81,1.93,2.08)":"vec3(.105,.143,.235)+lights*vec3(.58,.64,.72)"},night);
    `),i.fragmentShader=`varying vec3 bounce;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=bounce;`)}}function ZM(n,t,e,i){const s=i==="up"?UM(t):void 0,r=i!=="up",a=Wa(i).length-1,o=_e(256,256,v=>{let x=532;const w=()=>(x=Math.imul(x,48271)>>>0)/4294967296;v.fillStyle=r?"#8d9c4c":"#465158",v.fillRect(0,0,256,256);for(let C=0;C<12e3;C++)v.fillStyle=r?C%2?"#4655286f":"#c5c97473":C%2?"#11173150":"#96876c50",v.fillRect(w()*256,w()*256,1+w()*4,1+w()*7)});o.wrapS=o.wrapT=Ln,o.repeat.set(.27,.25);const l=Bt(r?14940927:4742528,o),c=Bt(1581876),h=_e(128,128,v=>{v.strokeStyle="#253449",v.lineWidth=.93,v.beginPath();for(let x=-128;x<=256;x+=12)v.moveTo(x,0),v.lineTo(x+128,128),v.moveTo(x,0),v.lineTo(x-128,128);v.stroke()});h.wrapS=h.wrapT=Ln,h.repeat.set(.7,.84);const d=Bt(10270422,h);d.transparent=!0,d.depthWrite=!1,d.opacity=.58,d.forceSinglePass=!0;const u=Bt(16777215,_e(1024,128,v=>{v.fillStyle="#f1f2e9",v.fillRect(0,0,1024,128),v.fillStyle="#c72f27",v.fillRect(0,113,1024,15),v.font="italic 900 73px Arial",v.textAlign="center",v.fillStyle="#163b67",v.fillText("NIGHT RUN   /   MOTORSPORT",512,88,910)})),p=r?Bt(16777215,_e(512,256,v=>{v.fillStyle="#b3b6b1",v.fillRect(0,0,512,256);const x=v.createLinearGradient(0,40,0,117);x.addColorStop(0,"#253544"),x.addColorStop(.7,"#657e8d"),x.addColorStop(1,"#23343e"),v.fillStyle=x,v.fillRect(0,33,512,87),v.fillStyle="#1e2e39",v.fillRect(0,0,512,21),v.fillRect(0,126,512,24),v.fillStyle="#5c6a70",v.fillRect(0,20,512,9),v.fillStyle="#efefe8",v.fillRect(0,118,512,8);for(let w=0;w<16;w++)v.fillStyle="#bbc1bf",v.fillRect(32*w,28,3,94),v.fillStyle="#152328",v.fillRect(32*w+3,32,2,89);v.fillStyle="#e37b3f",v.fillRect(0,141,512,6);for(let w=0;w<4;w++){v.fillStyle=w===1?"#7e8382":"#1b2025",v.fillRect(w*128+6,162,116,94),v.fillStyle="#080e1299";for(let C=0;C<10;C++)v.fillRect(w*128+6,165+9*C,116,1)}})):void 0,b=Bt(16777215,_e(512,256,v=>{v.fillStyle="#13192b",v.fillRect(0,0,512,256);for(let C=0;C<32;C++)for(let A=0;A<14;A++)v.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(C*A+A+C*5)%7],v.fillRect(C*16,18*A,14,15);let x=145;const w=()=>(x=Math.imul(48271,x)>>>0)/4294967296;for(let C=0;C<16;C++)for(let A=0;A<43;A++){const L=A*12+2*w(),I=C*16+Math.floor(5*w());w()<.18||(v.fillStyle="#161a2b",v.fillRect(L,I,11,13),v.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(w()*6)],v.fillRect(L+1,I+3,8,8),v.fillStyle="#211727",v.fillRect(L+3,I-1,5,5))}v.fillStyle="#211f2d",v.fillRect(241,0,28,256),v.fillStyle="#9b8f90";for(let C=0;C<20;C++)v.fillRect(241,C*13,28,2);v.fillStyle="#fffdef",v.fillRect(0,0,512,6)})),g=Bt(1845045),m=Tf(t,YM(),!1,r),f=Bt(5398647),y=Bt(14282491),_=Bt(16764517),M=XM(),R=Tf(t,qM(),!0,r),T=Bt(16777215,_e(1024,128,v=>{v.fillStyle="#121b2c",v.fillRect(0,0,1024,128),v.fillStyle="#33fbe6",v.fillRect(0,119,1024,9),v.font="italic 900 63px Arial",v.textAlign="center",v.fillText(r?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let x=0;x<8;x++)for(let w=0;w<4;w++)(x+w)%2===0&&(v.fillStyle="#e6efff",v.fillRect(x*30,30*w,30,30),v.fillRect(784+x*30,30*w,30,30))}));r||(ea(M,t,!0),ea(T,t,!0),ea(f,t),ea(l,t),ea(c,t));let E=433;const S=()=>(E=Math.imul(48271,E)>>>0)/4294967296;for(let v=r?0:-100;v<(r?a:a+100);v+=100){const x=new Ae,w=new Ae,C=r?Math.min(a,v+100):v+100;x.userData.dir=i,x.userData.mid=v+50,n.add(x),x.add(w),Bi(x,t,v,C,-5.4,0,5.4,0,"road");const A=r?0:vh(v);for(const L of[-1,1]){const I=L*(r?9.24:5.24);if(Bi(x,l,v,C,L*5.3,-.02,L*27,r?-.24:-5.4),r){const D=x.children.length;Bi(x,d,v,C,L*10.24,.2,L*10.38,3.65);const U=x.children[D].geometry.attributes.uv;for(let z=0;z<U.count;z++)U.setXY(z,U.getY(z),z%2*2.5);Bi(x,f,v,C,L*10.38,3.62,L*10.38,3.68),Bi(x,f,v,C,L*10.3,1.25,L*10.3,1.31)}else Bi(x,c,v,C,L*27,-5.4,L*27,-73),L===A&&Bi(x,l,v,C,L*7.4,4.53,L*23,-2.4);Bi(x,m,v,C,I,r?0:.386,I,r?.94:.686,"wall"),L===A&&Bi(x,R,v,C,L*5.82,0,L*7.4,4.54,"wall")}for(let L=v;L<C;L+=2){const I=Ze(L,i),D=(N,U,z,W=0)=>(N.position.set(I.x+U*Math.cos(I.heading),I.y+z,I.z+U*Math.sin(I.heading)),N.rotation.y=-I.heading+W,N);for(const N of[-1,1]){if(r&&L%6===0&&(D(X(w,f,0,0,0,.074,3.78,.074),N*10.31,1.88),D(X(w,y,0,0,0,.09,.09,.72),N*10.31,3.61)),r&&L%10===0&&(L%100<50||L<85)&&(Math.abs(I.k)<.006||N*I.k<0)&&(D(He(w,u,0,0,0,9.94,.91),N*9.1,.49,Math.PI*.5).scale.x=-N),r){const U=L<=72||L>a-65;if(U&&L%20===0)if(N>0){D(X(w,f,0,0,0,8.8,7.6,20.2),19,3.69),D(He(w,p,0,0,0,20.07,7.57),14.55,3.78,Math.PI*.5);for(const z of[3.63,7.58])D(X(w,y,0,0,0,2.59,.18,20.2),13.51,z),D(X(w,g,0,0,0,2.4,.08,20.2),13.54,z-.14)}else{D(X(w,g,0,0,0,3.8,6.88,20.1),-19.1,3.4),D(X(w,f,0,0,0,9.1,1.4,20.1),-16.42,.58);const z=D(He(w,b,0,0,0,20.07,9.4),-15.39,4.13,Math.PI*.5);z.rotation.order="YXZ",z.rotation.x=-.76,D(X(w,f,0,0,0,9.5,.34,20.16),-16.15,9.17),D(X(w,y,0,0,0,.29,.28,20.14),-11.38,9.12);for(const W of[-6,4]){D(X(w,g,0,0,0,.23,9.25,.23),-19.4,4.59).translateZ(W),D(X(w,y,0,0,0,.14,8.98,.18),-11.92,4.5).translateZ(W);const at=D(X(w,g,0,0,0,4.42,.15,.13),-13.91,8.23);at.translateZ(W),at.rotation.order="YXZ",at.rotation.z=-.36}}if(!U&&L%6===0){const z=5+S()*9,W=D(He(w,e,0,0,0,z*.85,z),N*(15+S()*8),z*.41);A0(W,S()<.6?1:2)}if(L%120===72&&N<0){D(X(w,f,0,0,0,.22,14,.22),-12.2,6.98),D(X(w,g,0,0,0,3.8,1.68,.33),-12.2,13.73);for(let z=-2;z<=2;z++)for(const W of[13.36,14.1])D(X(w,y,0,0,0,.61,.65,.06),-12.2+z*.74,W).translateZ(.18)}}if(L%4===0&&D(X(w,f,0,0,0,.12,.84,.13),N*(r?9.33:5.33),.4),!r&&Math.abs(I.k)>.006&&N*I.k<0&&L%12===0&&L%100!==0&&(D(X(w,f,0,0,0,.078,.66,.08),N*5.31,.86),D(He(w,M,0,0,0,1.19,.88),N*5.29,1.63,-N*.59).scale.x=-N),!r&&(N===A||N*I.k>.001||L%6===0)&&(L>70&&L<1430||N===1)){const U=(at,ht,mt,At)=>{const q=N===A?4.53-(at-7.4)*.4442307692307692:-.02-(at-5.3)*.247926267281106,B=D(He(w,e,0,0,0,ht*(mt?.68:.58),ht),N*at,q+ht*.425,At);A0(B,mt)},z=S()<.16?2:S()<.34?1:0,W=(z===0?7:5)+S()*(z===0?11:6);U(10.7+S()*10.8,W,z,-N*(.26+.73*S())),U(8.1+S()*2.1,1.6+S()*4.4,S()<.25?2:0,-N*(.2+S()*.86))}!r&&(L===0||L===Qi)&&D(X(w,g,0,0,0,.28,5.64,.32),N*5.06,2.82)}if(L===(r?20:0)||!r&&L===Qi){if(r)for(const N of[-1,1])D(X(w,f,0,0,0,.26,5.64,.32),N*5.29,2.82);D(X(w,g,0,0,0,10.8,1.27,.32),0,5.55);for(const N of[-1,1])D(He(w,T,0,0,0,10.32,1.22),0,5.55,N>0?0:Math.PI).translateZ(.17)}if(!r&&(L-8)%32===0){const N=(L-8)%64===0?-1:1;D(X(w,f,0,0,0,.113,7.8,.113),N*5.51,3.9),D(X(w,f,0,0,0,2.25,.092,.12),N*4.42,7.82),D(X(w,_,0,0,0,1.26,.11,.34),N*3.44,7.73);const U=I.x+N*3.44*Math.cos(I.heading),z=I.z+N*3.44*Math.sin(I.heading);on(x,16758352,U,I.y+7.63,z,5.72,4.19,.65),on(x,16773081,U,I.y+7.65,z,2.33,.38,1)}}fi(w),s?.(x,v,C)}}class jM{constructor(){P(this,"scene",new Ga);P(this,"tracks",new Map);P(this,"track",new Ae);P(this,"cameraRig",new TM);P(this,"mirror");P(this,"road",$M());P(this,"wake",new zM(this.scene,this.road.uniforms.grain.value));P(this,"trees",M1());P(this,"drops",d1());P(this,"fog",new Ia(C0,.009));P(this,"rally");P(this,"day");P(this,"field");P(this,"midnight",new yM(this.scene,this.road.uniforms.grain.value));P(this,"lamp",new H);P(this,"lampsAhead",[new H,new H]);P(this,"shutter");P(this,"sky",new Ha().load(Se.venues[3].image));this.sky.colorSpace=rn,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}releaseExposure(){this.shutter?.release()}draw(t,e,i,s,r=!1,a="chase",o=!0,l){const c=i.direction==="rally";c&&!this.rally&&(this.rally=new WM,this.scene.add(this.rally.dust));const h=c||i.loop?i.direction:"up";this.tracks.get(h)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(h)??new Ae,this.tracks.has(h)||(c?this.rally.build(this.track):ZM(this.track,this.road,this.trees,h),this.tracks.set(h,this.track)),this.scene.add(this.track));const{root:d}=e,u=i.car,p=i.at,b=p.heading;d.parent!==this.scene&&this.scene.add(d);const g=this.cameraRig.camera,m=p.x+i.offset*Math.cos(b),f=p.z+i.offset*Math.sin(b),y=Ze(i.progress+8,i.direction),_=i.driftAngle,M=b+this.cameraRig.follow(i,a,s);this.track.rotation.y=M,this.track.position.set(-m,-p.y,-f).applyAxisAngle(_c,M),i.pace&&i.loop?(this.field||(this.field=new xM,this.scene.add(this.field.root)),this.field.root.visible=!0,this.field.draw(i,this.track,a==="chase"||a==="wide")):this.field&&(this.field.root.visible=!1);for(const w of this.track.children){const C=Math.abs(w.userData.mid-i.position);w.visible=C<(c?190:292)||i.loop&&i.lapLength-C<292}d.position.set(0,.012,0),d.rotation.set(Math.atan(p.grade),M-b-i.headingError-_,0,"YXZ"),this.wake.draw(i,this.track,d.rotation.y,s,r),e.fitTires(u.spec.tireGeometry);const R=r?this.midnight.map:c?this.rally.sky:i.loop?this.day??(this.day=Zx()):this.sky;if(r&&!c){const w=Math.round((i.position-8)/32),C=Ze(8+w*32,"up"),A=w%2===0?-3.44:3.44;this.lamp.set(C.x+A*Math.cos(C.heading)-m,C.y-p.y+7.73,C.z+A*Math.sin(C.heading)-f).applyAxisAngle(_c,M)}e.tick(u.distance,u.speed,u.accel,u.shifting,this.cameraRig.elapsed,{cedar:this.trees.map??void 0,bearing:M,verge:i.offset,night:r,lamp:r&&!c?this.lamp:void 0,steer:i.wheelAngle,wetness:i.weather===1?1:0,scenery:c?3:i.loop?2:1,panorama:R,lateral:i.lateral,brake:i.brake,drift:i.driftAngle,hit:i.contact>.76}),this.cameraRig.place(i,e,a,p.grade,y.grade);const T=i.weather;if(this.scene.background=r?null:R,this.midnight.update(r,M,T,i.time),!r&&c?(R.repeat.set(Math.min(.93,.356*g.aspect),1.05),R.offset.set((1-R.repeat.x)*(.74+.25*Math.sin(M)),1-R.repeat.y-.23)):i.loop?(R.userData.circuitHeading=M,w0(R,g,M)):r||(R.repeat.set(Math.min(.89,.44*g.aspect),1.08),R.offset.set((1-R.repeat.x)*(.5+.47*Math.sin(M)),1-R.repeat.y-.11)),this.scene.backgroundIntensity=i.loop?[1,.54,.79][T]:c?[1,.76,.88][T]:[1,.53,.9][T],this.fog.density=r?[.01,.016,.02][T]:[.009,.012,.015][T],this.fog.color.setHex(r?[1320777,1716562,4940937][T]:c?[11240832,8814214,10790058][T]:i.loop?[12704228,7833751,12044502][T]:[C0,5531274,10202060][T]),this.rally&&(this.rally.dust.visible=!1,c)){this.rally.update(i,s,r);const w=this.rally.road.uniforms;w.mist.value.copy(this.fog.color),w.density.value=this.fog.density,w.weather.value=T,w.carYaw.value=d.rotation.y,w.brake.value=i.brake}this.trees.color.setHex(i.loop?[12179117,8427934,13488601][T]:r?[1913439,1519698,5796258][T]:[5465754,4018550,10664674][T]);const E=this.road.uniforms,S=this.drops.material.uniforms;if(E.mist.value.copy(this.fog.color),E.density.value=this.fog.density,E.loop.value=+i.loop,E.len.value=i.lapLength,E.night.value=+r,E.weather.value=T,E.brakes.value=i.brake,E.axis.value.set(Math.cos(d.rotation.y),Math.sin(d.rotation.y)),this.drops.visible=T!==0,S.snow.value=T===2,S.time.value+=s,S.size.value=Math.min(2.1,t.getPixelRatio()*innerHeight/720),S.travel.value=u.distance,S.speed.value=u.speed/50,S.night.value=r,S.turn.value=this.cameraRig.lateral,E.showMirror.value=T===1&&!c&&!i.loop&&o,E.showMirror.value&&(this.mirror??(this.mirror=new mM),this.mirror.draw(t,this.scene,g,this.road,this.track,d,p.grade,M-b,i.position,a!=="bonnet"&&a!=="cockpit"),E.wetProjection.value=this.mirror.matrix,E.puddleMap.value=this.mirror.texture),!c&&!i.loop&&o&&!this.cameraRig.steady){this.shutter??(this.shutter=new _M(this.drops));const w=i.phase==="running"?MM(u.speed,this.cameraRig.steady):0,C=i.yaw*w/Math.max(u.speed,1);this.drops.visible=!1,this.shutter.draw(t,this.scene,g,w,C,p.grade,d.rotation.y,a==="chase"||a==="wide",T!==0)}else this.releaseExposure(),t.render(this.scene,g);const x=l&&r&&!c&&!i.loop&&o;if(x){const w=i.direction==="down"?-1:1,C=Math.ceil((w*(i.position-8)+10)/32);for(let A=0;A<this.lampsAhead.length;A++){const L=w*(C+A),I=Ze(8+32*L,"up"),D=L%2===0?-3.44:3.44,N=this.lampsAhead[A];N.set(I.x+D*Math.cos(I.heading)-m,I.y-p.y+7.63,I.z+D*Math.sin(I.heading)-f).applyAxisAngle(_c,M);const U=-N.z;N.project(g),N.z=U}}l?.draw(t,this.scene,g,d,u,{dt:i.phase==="ready"?s:this.cameraRig.elapsed,weather:T,night:r,manual:!1,live:i.phase==="running",throttle:i.gas,steering:i.wheelAngle,lateral:i.lateral,brake:i.brake,drift:_,grade:p.grade,hit:i.contact>.76,lamp:r&&!c?this.lamp:void 0,sun:i.loop?M:void 0,reflections:x?this.lampsAhead:void 0},o)}}class QM{constructor(t,e){P(this,"renderer");P(this,"lookup");P(this,"scene",new Ga);P(this,"camera",new mn(32,1,.08,90));P(this,"mirror",new mn);P(this,"buffer",new Zn(768,432));P(this,"ground");P(this,"model");P(this,"thumbnails",new Map(Object.entries(Yu)));P(this,"thumbs",new Zn(448,218));P(this,"wall",_e(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[i,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=rn,this.scene.background=this.wall,this.ground=new Ve(new Ei(130,130),new We({uniforms:{image:{value:this.buffer.texture},transform:{value:new Ie},tint:{value:new he},garage:{value:fh},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${zu}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,i=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,i,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const i=this.camera;i.clearViewOffset();const{width:s,height:r}=this.thumbs;i.aspect=s/r,i.fov=25,i.position.set(-5.98,2.13,3.8),i.lookAt(0,.618,0),i.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,l=o.getClearColor(new he).clone(),c=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,i),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),u=d.createImageData(s,r),p=s*4;for(let g=0;g<r;g++)u.data.set(a.subarray(g*p,(g+1)*p),(r-g-1)*p);d.putImageData(u,0,0);const b=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,b),this.scene.background=this.wall,this.ground.visible=!0,b}draw(t,e,i,s,r){this.use(t.id,t.tireGeometry,s,!1);const a=window.innerWidth,o=window.innerHeight,l=a/o,c=l<1.1,h=this.renderer,d=this.camera,u=Math.min(c?.707:1.33,l*(c?1.135:.832));d.fov=2*Math.atan(.5/(u*1.17))*180/Math.PI;const p=c?.5:.643,b=c?.325:r?.4:.383,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new H):new H(0,.671,0);g&&(m.y+=.09,m.z-=.085);const f=c?0:.27+.49*Math.cos(e)**4,y=(g?2.31:8.38-f)+Math.max(0,i-2.225)*.46;d.position.set(m.x-Math.sin(e)*y,g?m.y+.76+(i-2.225)*.62:i,m.z+Math.cos(e)*y),d.lookAt(m),d.setViewOffset(a,o,(.5-p)*a,(.5-b)*o,a,o),d.updateProjectionMatrix();const _=this.mirror;_.copy(d),_.position.y*=-1,_.lookAt(m.x,-m.y,m.z),_.setViewOffset(a,o,(.5-p)*a,(b-.5)*o,a,o),_.updateProjectionMatrix(),_.updateMatrixWorld();const M=this.ground.material.uniforms,R=this.model.root.children.find(T=>T instanceof Ae&&T.position.z>0);M.axle.value=(R?.position.z??1.3)*this.model.root.scale.z,M.halfWidth.value=Math.abs(R?.position.x??.836)*this.model.root.scale.x,M.tint.value.set(t.color),M.transform.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,_),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function KM(){const n=_e(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((i,s)=>e.addColorStop(s/6,i)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let i=0;i<4;i++){const s=i*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let i=16;i<1024;i+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(i,59,72,16),t.fillStyle="#ffefac",t.fillRect(i+5,64,62,5)});return n.wrapS=Ln,n.repeat.x=60,Bt(16777215,n)}function JM(){const n=_e(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let i=-128;i<646;i+=12)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.moveTo(i,0),e.lineTo(i-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});n.wrapS=Ln,n.repeat.x=90;const t=Bt(16777215,n);return t.transparent=!0,t.depthWrite=!1,t}function mr(n,t,e){return Bt(16777215,_e(1024,160,i=>{i.fillStyle=e,i.fillRect(0,0,1024,160),i.fillStyle=t,i.fillRect(0,0,1024,7),i.fillRect(0,153,1024,7),i.textAlign="center",i.font="italic 900 102px Arial, sans-serif",i.shadowColor=t,i.shadowBlur=17,i.fillText(n,512,118,905),i.shadowBlur=0;for(let s=0;s<3;s++){i.beginPath();let r=24+s*18;i.moveTo(r,133),i.lineTo(r+31,29),i.lineTo(r+42,29),i.lineTo(r+11,133),i.fill()}}))}function t_(n){const t=new Ae;n.add(t);const e=Bt(2175313),i=Bt(7835049),s=KM(),r=JM(),a=Bt(15137535),o=Bt(16723535),l=[mr("夜  走  會","#f4fcff","#2b30aa"),mr("AXION    TIRES","#fafcff","#c51a34"),mr("K  A  I  T  O","#56fff2","#061938"),mr("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(b=>mr(b+" M","#edffff","#086165")),h=[];for(const b of[-1,1]){const g=5.34*b;He(t,s,g,.495,-270,600,1.01).rotation.y=-b*Math.PI*.5,He(t,r,g+.05*b,1.528,-270,600,1.11).rotation.y=-b*Math.PI*.5;for(const m of[1,1.95])X(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const f=-15-m*24;if(X(t,e,g,.8+2.8,f,.123,7.2,.142),X(t,i,g-.068*b,3.6,f,.035,7.2,.08),X(t,e,g-.85*b,7.315,f,1.86,.096,.136).rotation.z=-b*.19,X(t,i,g-1.91*b,7.48,f,.934,.14,.262),X(t,a,g-1.91*b,7.394,f,.881,.051,.254),h.push(new H(g-1.91*b,7.25,f+.08)),m%3!==1&&(He(t,l[(m+(b>0?1:0))%4],g-.09*b,1.496,f+6,6.34,.93).rotation.y=-b*Math.PI*.5),m%4===1)for(let y=0;y<4;y++)X(t,o,g-.081*b,1.12,f+2.1+y*1.55,.052,.15,.48)}c.forEach((m,f)=>{He(t,m,g-.5*b,2.24,-100*(f+1),2.15,.528),X(t,e,g,1.665,-100*(f+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){X(t,e,6.46*b,8,m,1.08,16,1.7),X(t,i,6.46*b,8,m+.88,.675,16,.05),X(t,o,6.46*b,16.12,m,.207,.175,.207),X(t,a,6.46*b,8,m+.926,.088,16,.073);for(const f of[-1,1])for(let y=1;y<6;y++){const _=5.8*y,M=12.85-y*.616;X(t,i,6.47*b,M/2+2,m+_*f/2,.07,Math.hypot(M,_),.07).rotation.x=-f*Math.atan2(_,M)}}}for(const b of[-84,-226,-368])X(t,e,0,13.67,b,13,.667,1.12),X(t,i,0,13.51,b+.56,13,.263,.05);for(const b of[-1,1])X(t,e,b*5.1,3,-402,.35,6,.48);He(t,mr("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),fi(t);const d=_e(128,128,b=>{const g=b.createRadialGradient(64,64,0,64,64,64);for(const[m,f]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,f);b.fillStyle=g,b.fillRect(0,0,128,128)}),u=Bt(16777215,d);u.transparent=!0,u.blending=Xo,u.depthWrite=!1,u.forceSinglePass=!0;const p=new Ae;n.add(p);for(const b of h)He(p,u,b.x,b.y,b.z,5.15,4.6),He(p,u,b.x,b.y,b.z,8.715,.525);fi(p)}function e_(n){const t=new We({uniforms:{noiseTex:{value:dh()},reflectionMap:{value:n},surface:{value:0},mist:{value:new he},mirror:{value:new Ie},cars:{value:new Fe}},vertexShader:`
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
      }`}),e=new Ve(new Ei(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const yc=(n,t,e)=>Math.min(e,Math.max(t,n)),Gi=-1.64,wc=matchMedia("(prefers-reduced-motion: reduce)").matches;class n_{constructor(t,e){P(this,"cabin");P(this,"wasSeated",!1);P(this,"mountain");P(this,"renderer");P(this,"scene",new Ga);P(this,"studio");P(this,"camera",new mn(47,1,.14,240));P(this,"rear",new mn);P(this,"sky",new dn);P(this,"drops",d1());P(this,"venue",-1);P(this,"rivalId",xr.id);P(this,"player",Eo(Ti,this.sky));P(this,"rival",Eo(xr,this.sky));P(this,"models",new Map([[Ti.id,this.player]]));P(this,"buffer",new Zn(512,256,{depthBuffer:!0}));P(this,"road",e_(this.buffer.texture));P(this,"particles",new Ae);P(this,"smoke",[]);P(this,"shake",0);P(this,"follow",0);P(this,"fov",0);P(this,"width",0);P(this,"height",0);P(this,"scale",1);P(this,"frame",0);P(this,"fpsTime",0);P(this,"fpsCount",0);P(this,"normalFrames",0);P(this,"quality","auto");P(this,"resized",!0);P(this,"elapsed",0);P(this,"lastPos",0);P(this,"mirrorFrame",-1);P(this,"aim",0);this.renderer=new x5({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new QM(this.renderer,s=>this.model(s)),this.scene.fog=new Ia(4221347,.0082),this.sky.colorSpace=rn,this.sky.wrapT=this.sky.wrapS=ps,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),t_(this.scene);const i=_e(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new Ko(new eh({map:i,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}hideCabin(){this.cabin?.hide()}model(t){const e=this.models.get(t)??Eo(Un(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[i,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(i);break}}return e}preview(t,e,i,s,r){this.hideCabin(),this.resized&&this.resize(),this.studio.draw(t,e,i,s,r)}conditions(t){const{venue:e,weather:i}=t.conditions;this.venue!==e&&(this.venue=e,new Iu().load(Se.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=Eo(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=i===2?"#929ebd":Se.venues[e].fog;this.scene.fog=new Ia(s,.0082+i*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=i,this.drops.visible=i!==0,this.drops.material.uniforms.snow.value=i===2,this.scene.backgroundIntensity=[1,.69,.85][i],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,i=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);const s=yc(Math.round(t*i*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((i,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;i.material.opacity=(1-r)*a.slip*.73,i.visible=i.material.opacity>.009,i.visible&&(i.position.set((s<7?Gi:-Gi)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),i.material.rotation+=e*(.55+s*.37),i.scale.setScalar(.7+r*1.67))})}renderPass(t,e,i,s=!1,r="chase"){r!=="cockpit"&&this.hideCabin(),this.prepare(e,i),this.mountain??(this.mountain=new jM),this.mountain.draw(this.renderer,this.player,t,e,s,r,this.quality!=="low"&&this.scale>=.85,r==="cockpit"?this.cabin??(this.cabin=new gf):void 0)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=yc(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const i=this.resized;return i&&this.resize(),i}render(t,e,i,s=!1,r=0){this.mountain?.releaseExposure(),s||this.hideCabin(),s!==this.wasSeated&&(this.mirrorFrame=-1,this.wasSeated=s);const a=t.player,o=t.rival,l=this.prepare(e,i);this.elapsed+=e;const c=this.width/this.height<1.02,h=1-Math.exp(-e*4.25),d=Math.min(1,a.speed/54);(a.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=a.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*h*.54,this.shake+=((a.shifting>0?.055:0)-this.shake)*Math.min(1,h*3),this.fov+=((wc?0:d*.095+Math.max(0,a.accel)*.006)-this.fov)*h,this.aim+=(yc((o.distance-a.distance)/8,-1,1)-this.aim)*h;const u=this.follow,p=this.camera,b=p.aspect,g=Math.min(1.16,b*(c?.688:.655))*(1-this.fov);p.fov=2*Math.atan(.5/g)*180/Math.PI;const f=(c?.27:.342)*(1-u)+.012*u,y=c?.31:.374,_=1.586+.238*u+(wc?0:this.shake),M=g/b,R=c?4.85:4.4;p.position.set(Gi-(c?1.04:1.66)*(1-u)+(.41+.48*this.aim)*u,_,-a.distance+2.2+R+u*.77),p.rotation.set(0,-f,0);const T=s?.357+.069*Math.max(0,1-b):c?.38:.353,E=s?.5:y+M*.044+(c?.157:.105)*u;if(p.near=.14,s){const{seat:x,z:w,near:C}=s1(a.spec,this.player.bonnet.z);p.near=C,p.fov=53+this.fov*36+Math.max(0,1-b)*23,p.position.set(Gi+x.side,x.eye+(wc?0:this.shake*.36),-a.distance+w),p.rotation.set(0,0,0)}p.setViewOffset(this.width,this.height,(.5-E)*this.width,(.5-T)*this.height,this.width,this.height),p.updateProjectionMatrix(),p.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*b/1.5+.1),1/(T+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*u),1-this.sky.repeat.y),this.player.root.position.set(Gi,0,-a.distance),this.rival.root.position.set(-Gi,0,-o.distance),this.player.fitTires(a.spec.tireGeometry),this.rival.fitTires(o.spec.tireGeometry),this.player.tick(a.distance,a.speed,a.accel,a.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory}),this.rival.tick(o.distance,o.speed,o.accel,o.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const S=this.road.material.uniforms;S.cars.value.set(Gi,-a.distance,-Gi,-o.distance);const v=this.drops.material.uniforms;if(v.time.value=this.elapsed,v.speed.value=d,v.travel.value=a.distance,v.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,l||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:i?1:4)){this.mirrorFrame=this.frame;const x=this.rear;x.copy(p),x.near=.14,x.position.y*=-1,x.setViewOffset(this.width,this.height,(.5-E)*this.width,(T-.5)*this.height,this.width,this.height),x.updateProjectionMatrix(),x.updateMatrixWorld(),S.mirror.value.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,x),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,p),s&&(this.cabin??(this.cabin=new gf),this.cabin.draw(this.renderer,this.scene,p,this.player.root,a,{dt:t.result?e*.24:e,night:!0,weather:t.conditions.weather,manual:!0,live:t.phase==="racing",throttle:r,lamp:{x:-3.43-Gi,z:a.distance-15-24*Math.max(0,Math.round((a.distance-15)/24))}},this.quality!=="low"&&this.scale>=.85))}}const Ef=n=>Math.min(1,Math.max(0,n));class i_{constructor(t){P(this,"b");P(this,"keys",new Set);P(this,"left",-1);P(this,"right",-1);P(this,"gas",0);P(this,"pedal",0);P(this,"change",0);P(this,"shiftClutch",0);P(this,"originX",0);P(this,"originY",0);P(this,"rightY",0);P(this,"moved",!1);P(this,"span",100);P(this,"starting",!1);P(this,"changed",!1);this.b=t;const e=V("#left"),i=V("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=Ef(1-a/(this.span*.86))}),i.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(i,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),i.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=Ef((this.starting?.57:1)+r/this.span*1.45))});for(const s of[i,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}if(r==="KeyF"&&!t.blocked()){s.preventDefault(),t.camera();return}if(r==="KeyH"&&!t.blocked()){s.preventDefault(),t.cockpitDisplay();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)&&s.code==="Space"&&s.preventDefault()})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const i=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,i),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const cs=sn.tireWidth.filter(n=>n.id!=="stock"),Sc=n=>{const t=yi({...K.tuning,tireWidth:n},Un(K.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},Rf=()=>sn.tireWidth.some(n=>n.id===K.tuning.tireWidth)?K.tuning.tireWidth:"stock";function s_(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${cs.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function r_(n){const t=document.querySelector(".width-panel");if(!t)return;let e=Rf();const i=Sc("stock"),s=cs.map(({id:o,widthMm:l})=>({id:o,widthMm:l}));s.some(o=>o.widthMm===i)||(s.push({id:"stock",widthMm:i}),s.sort((o,l)=>o.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=Un(K.car),l=yi(K.tuning,o),c=yi({...K.tuning,tireWidth:e},o),h=Sc(e);r.value=String(s.findIndex(b=>b.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+i+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Rr.map(b=>{const g=Cr(l,b),m=Cr(c,b),f=g?(m/g-1)*100:0,y=Math.abs(f)<.05?"±0.0%":`${f>0?"+":""}${f.toFixed(1)}%`;return`<div><b>${b.name}</b><span>100 → ${(100+f).toFixed(1)}</span><strong class="${f>.05?"up":f<-.05?"down":""}">${y}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=cs[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=cs.at(-1).widthMm;const u=t.querySelector("[data-width-apply]");u.disabled=e===Rf(),u.textContent=u.disabled?"装着中":"無料で適用";const p=t.closest("#sheet")?.querySelector('button[value="test"]');p&&(p.textContent=u.disabled?"試走":"適用して試走",p.dataset.width=u.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const l=o.target.closest("button");if(!l)return;const c=Sc(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...cs].reverse().find(h=>h.widthMm<c)?.id??cs[0].id),l.hasAttribute("data-width-plus")&&(e=cs.find(h=>h.widthMm>c)?.id??cs.at(-1).id),l.hasAttribute("data-width-apply")){n(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const ls=n=>"¥"+n.toLocaleString("ja-JP"),_1={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},a_=n=>n.length?n.map(t=>_1[t]).join(" / "):"変速なし",Af={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},o_={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class l_{constructor(t){P(this,"actions");P(this,"bg",V("#overlay"));P(this,"sheet",V("#sheet"));P(this,"tab","settings");P(this,"cat","engine");P(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const i=e.target.closest("button");if(!i||i.disabled)return;const[s,r]=i.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="manga")return $o("drag",!0);if(s==="test")return i.dataset.width&&wl("tireWidth",i.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(ee&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){al(s==="story"),t.restart(),Yt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars($n()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!$n()&&(K[s]=Number(r),ln(),t.rebuild()),s==="mode"&&!o&&(K.mode=r,ln(),t.rebuild()),s==="quality"&&(K.quality=r,ln(),t.rebuild()),s==="lettering"&&Object.hasOwn(Vo,r)&&(K.lettering=r,ln()),s==="sound"&&t.mute(),s==="display"&&(K.minimal=r==="minimal",ln()),s==="cat"&&(this.cat=r),s==="part"&&!o&&(wl(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),i=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys(na).map(l=>`<button value="mode:${l}" ${i?"disabled":""} ${s(K.mode,l)}>${na[l].name}</button>`).join(""),a=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(K.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${i?"モード変更はリトライ後にできます。":na[K.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>擬音表示</label><div class="options">${Object.entries(Vo).map(([l,c])=>`<button value="lettering:${l}" ${s(K.lettering,l)}>${c}</button>`).join("")}</div></div>
        <div class="pref"><label>運転席表示</label><div class="options">
          <button value="display:full" ${K.minimal?"":'class="selected"'}>標準</button>
          <button value="display:minimal" ${K.minimal?'class="selected"':""}>最小</button></div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${K.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${i?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${i?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(Af).map(l=>`<button value="tab:${l}" ${s(t,l)} ${i&&(l==="parts"||l==="track")?"disabled":""}>${Af[l]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${ee?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':i?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&Yt&&!i?'<button value="test">試走</button>':""}<button class="primary" value="close">${i?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!i&&r_(l=>{const h=V("#sheet .content").scrollTop;wl("tireWidth",l),this.actions.rebuild(),this.open("parts"),V("#sheet .content").scrollTop=h})}story(){const t=Vf(),e=Se.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span>${Yt?'<button value="manga" id="readDrag">漫画を読む</button>':""}<button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${Se.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+Se.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?Se.venues[e.venue].name+"　/　"+Se.weather[e.weather].name+"　　VS　"+e.driver+"　"+Un(e.rival).name:"全8章クリア　/　所有 "+K.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${Se.stages.map((i,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${Yt?'<div class="carName"><b>'+Un(K.car).name+"　/　所有 "+K.collection.length+" 台</b><strong>所持金 "+ls(K.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+ls(e.bonus)+"</b></div>":""}
        ${Yt&&e&&!Ns()?"<small>おすすめ　"+Un(e.pick).name+"　"+($i(e.pick)?"所有済み":ls(ds(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${Yt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Ns()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`,Yt&&$o("drag")}track(){const{venue:t,weather:e}=this.actions.race().conditions,i=$n()?"disabled":"";return`<div class="venues">${Se.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+i+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${Se.weather.map((s,r)=>"<button "+i+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${$n()?"この章ではコースと天候が固定されます。 ":""}${Se.weather[e].help}　${Se.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,i=Un(K.car),s=sn.tires.find(c=>c.id===K.tuning.tires)??sn.tires[0],r=c=>{const h=yi({...K.tuning,tires:c.id},i).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=c=>{const h=yi({...K.tuning,tires:c},i),d=yi({...K.tuning,tires:"stock",tireWidth:"stock"},i);return'<small class="tire-scores">純正比　'+Se.weather.map(u=>{const p=Math.round(100*h.grip*Cr(h,u)/(d.grip*Cr(d,u)));return u.name+' <em class="'+(p>100?"plus":p<100?"minus":"")+'">'+p+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?i.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${Yt?ls(K.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${Ff(e)} Nm　<strong>${il(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${i.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${Of.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${o_[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+s_():l+`<div class="stock">${sn[t].map(c=>{const h=qf(t,c.id),d=K.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?a(c.id):""}</span><button value="part:${c.id}" ${d||!h&&K.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+ls(c.price)}</button></div>`}).join("")}</div>`}result(t,e,i){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=ee?"試走結果　／　賞金・章・本番の記録は変わりません":Yt?(si?"「"+si.title+"」クリア　初回ボーナス "+ls(si.bonus)+" 込み":$n()?.goal??"全章クリア")+"　所持金 "+ls(K.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${na[K.mode].name}</span>
       <span class="cash">${ee?"試走":Yt?"＋"+ls(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${us(t.finishTime)} <small>s</small></strong><div><span>${e?(ee?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+us(s)+" s":ee?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?us(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?us(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":us(t.reaction)+" s"}</b></div>
        <div>スタート <b>${_1[t.launchGrade]}</b></div>
        <div>シフト <b>${a_(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${i?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${ee?'<button value="official">本番に戻る</button>':'<button value="'+(Yt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${Yt&&!ee?'<button value="story" class="primary">'+(si?$n()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${ee?'<button class="primary" value="retry">再試走　↻</button>':!Yt||!si?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`;const a=si??$n();if(Yt&&!ee&&a){const{mode:o,player:l}=this.actions.race(),c=!si&&!Ns(),h=q1(Se.stages.indexOf(a),{...t,mode:o,launchSlip:l.launchSlip,launchRpm:l.launchRpm,optimalRpm:l.spec.optimalRpm},c?{name:Un(a.pick).name,cost:ds(a.pick),cash:K.cash,owned:$i(a.pick)}:void 0),d=h.action==="ending"?"story":h.action;Kf(V("#sheet .advice"),h,()=>V("#sheet footer [value="+d+"]").click())}}}const $e=(n,t=1)=>Number.isFinite(n)?Math.max(0,Math.min(t,n)):0;function Tc(n){const t=n?.displacement??2e3,e=(n?.redline??7500)<6e3,i=$e((t-1200)/4e3),s=n?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(n?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+i*.095,.29-i*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*i,turbo:e?0:1,grit:e?.1:.049+i*.029}}class c_{constructor(){P(this,"ctx");P(this,"master");P(this,"drive");P(this,"tone");P(this,"engine",[]);P(this,"engineGains",[]);P(this,"rival");P(this,"rivalGain");P(this,"road");P(this,"roadFilter");P(this,"tirePan");P(this,"bank");P(this,"rail");P(this,"joint");P(this,"lastStation");P(this,"howl");P(this,"howlFilter");P(this,"tire");P(this,"tireFilter");P(this,"gravel");P(this,"grit");P(this,"gravelFilter");P(this,"intake");P(this,"intakeFilter");P(this,"timbre",Tc());P(this,"currentSpec");P(this,"lastThrottle",0);P(this,"lastBoost",0);P(this,"lastVent",-10);P(this,"raceGains",[]);P(this,"turbo");P(this,"turboGain");P(this,"noise");P(this,"muted",!1);P(this,"paused",!1);P(this,"lastShift",!1);P(this,"lastPop",-10);P(this,"persistent",[]);P(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=4,i.attack.value=.006,i.release.value=.18,e.connect(i).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let et=0;et<o.length;et++){const ut=et*2/(o.length-1)-1;o[et]=Math.tanh(ut*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=this.timbre.gains;for(let et=0;et<l.length;et++){const ut=t.createOscillator(),st=t.createGain();ut.type=l[et],ut.frequency.value=30,st.gain.value=c[et],ut.detune.value=[0,0,-1.8,1.3,-3.2][et],ut.connect(st).connect(a),ut.start(),this.engine.push(ut),this.engineGains.push(st)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let u=2463534242;for(let et=0;et<d.length;et++)u^=u<<13,u^=u>>>17,u^=u<<5,d[et]=(u>>>0)/2147483648-1;this.noise=h,this.joint=t.createBuffer(1,Math.ceil(t.sampleRate*.11),t.sampleRate);const p=this.joint.getChannelData(0);let b=0;for(let et=0;et<p.length;et++){const ut=et/t.sampleRate;b+=(d[et]-b)*Math.min(1,7300/t.sampleRate);const st=1.8*b*Math.exp(-126*ut),Et=.58*Math.sin(2*Math.PI*89*ut)*Math.exp(-38*ut),se=.34*Math.sin(2*Math.PI*174*ut)*Math.exp(-53*ut);p[et]=(st+Et+se)*$e(ut*1250)*$e((.11-ut)*110)}const g=t.createBuffer(1,d.length,t.sampleRate),m=g.getChannelData(0);for(let et=80;et<d.length-70;){const ut=d[et];for(let st=0;st<70;st++){const Et=1-st/70;m[et+st]=ut*Et*Et*(.48*d[et+st]+.52*Math.sin(st*.29))}et+=Math.floor((.002+(1+d[et-2])*.003)*t.sampleRate)}const f=(et=h,ut=0)=>{const st=t.createBufferSource();return st.buffer=et,st.loop=!0,st.start(0,ut),this.persistent.push(st),st},y=t.createBiquadFilter();y.type="lowpass",y.frequency.value=350,this.roadFilter=y;const _=t.createGain();_.gain.value=0,this.road=_,f().connect(y).connect(_).connect(e);const M=t.createBiquadFilter();M.type="bandpass",M.frequency.value=1750,M.Q.value=1.45,this.tireFilter=M;const R=t.createGain();R.gain.value=0,this.tire=R;const T=f(h,.65),E=t.createStereoPanner?.();E&&(this.tirePan=E,E.connect(e),this.persistent.push(E)),T.connect(M).connect(R).connect(E??e);const S=this.howl=t.createGain();S.gain.value=0;const v=this.howlFilter=t.createBiquadFilter();v.type="bandpass",v.Q.value=13,T.connect(v).connect(S).connect(E??e),this.persistent.push(S,v);const x=this.grit=f(g),w=this.gravel=t.createGain(),C=this.gravelFilter=t.createBiquadFilter();C.type="lowpass",C.Q.value=.5,w.gain.value=0,x.connect(C).connect(w).connect(E??e);const A=this.intake=t.createGain(),L=this.intakeFilter=t.createBiquadFilter();L.type="bandpass",L.Q.value=1.15,A.gain.value=0,f(h,1.32).connect(L).connect(A).connect(e);const I=t.createOscillator();I.type="sine",I.frequency.value=600;const D=t.createGain();D.gain.value=0,I.connect(D).connect(e),I.start(),this.turbo=I,this.turboGain=D;const N=t.createOscillator();N.type="triangle";const U=t.createBiquadFilter();U.type="lowpass",U.frequency.value=700;const z=t.createGain();z.gain.value=0;const W=t.createStereoPanner?.();W&&(W.pan.value=.4,W.connect(e),this.persistent.push(W)),N.connect(U).connect(z).connect(W??e),N.start(),this.rival=N,this.rivalGain=z,this.raceGains=[s,_,R,D,z,A,w,S];const at=t.createDelay(.09),ht=t.createBiquadFilter();ht.type="lowpass",ht.frequency.value=2750,ht.Q.value=-2;const mt=t.createGain();mt.gain.value=0;const At=t.createStereoPanner?.();for(const et of[s,R,S])et.connect(at);at.connect(ht).connect(mt).connect(At??e),At&&(At.connect(e),this.persistent.push(At)),this.bank={delay:at,pan:At,level:mt},this.raceGains.push(mt);const q=t.createBiquadFilter();q.type="bandpass",q.Q.value=.91;const B=t.createGain();B.gain.value=0;const J=t.createStereoPanner?.();f(h,1.71).connect(q).connect(B).connect(J??e),J&&(J.connect(e),this.persistent.push(J)),this.rail={filter:q,pan:J,level:B},this.raceGains.push(B),this.persistent.push(B,q),this.persistent.push(at,ht,mt),this.persistent.push(A,L,w,C,e,i,s,r,a,y,_,M,R,I,D,N,U,z)}target(t,e,i=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,i)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,this.lastStation=void 0,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=Tc(t.spec),this.engineGains.forEach(({gain:D},N)=>this.target(D,this.timbre.gains[N],.018)));const e=$e(t.rpm,1e4),i=$e(t.speed,120),s=t.stalled?0:$e(t.throttle),r=this.timbre.turbo*$e(t.boost),a=$e(t.slip),o=t.slow?.72:1,l=Math.max(12,e/60)*o;for(let D=0;D<this.engine.length;D++)this.target(this.engine[D].frequency,l*this.timbre.orders[D],.032);const c=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+c*.5)*(t.slow?.8:1),t.shifting?.02:.045);const h=t.cockpit&&t.spec&&y0[t.spec.id]?.open,d=t.cockpit&&!h;this.target(this.tone.frequency,340+(e*.2+c*740)*this.timbre.cutoff*(d?.57:1),.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*o),this.target(this.intake.gain,this.timbre.grit*c*(.36+$e(e/6600)*.64));const u=t.pass,p=$e(u?.weather??t.weather??0,2),b=p===1,g=p===2,m=$e(u?.brake??0),f=$e(Math.abs(u?.lateral??0)/10),y=$e(u?.slide??0),_=$e(Math.abs(u?.drift??0)/.3),M=!!u?.gravel,R=$e(i/22),T=u?.mountain;if(this.rail&&T!==void 0&&Number.isFinite(T)){const{filter:D,pan:N,level:U}=this.rail,z=Number.isFinite(u?.offset)?u.offset:0,W=$e(Math.abs(z)/4.1),at=$e(i/43),ht=(.5+.5*Math.cos(T*Math.PI*.5))**2,mt=.16+W*W*(.38+.72*ht),At=at*at*(d?.125:h?.17:.14);this.target(U.gain,At*mt*(b?1.18:g?.77:1),.023),this.target(D.frequency,(d?310:560)+at*515+(b?350:0),.095),N&&this.target(N.pan,Math.sign(z)*W*.83,.054);const q=this.lastStation;if(q!==void 0&&T>q&&T-q<9&&i>2){const B=(t.spec?.chassis?.wheelbase??2.6)/2,J=(1265/(t.spec?.mass??1265))**.17,et=$e((i-2)/32)*(g?.52:b?.86:1)*(d?.24:.136),ut=Math.floor((T+B)/12),st=Math.floor((T-B)/12),Et=ut>Math.floor((q+B)/12);if(Et&&this.contact(ut,J,et*(1+.15*m)),st>0&&st>Math.floor((q-B)/12)){const se=Et&&ut===st?Math.min(.16,2*B/i):0;this.contact(st,J*.88,et*(.83-.14*m),se)}}this.lastStation=T}else this.lastStation!==void 0&&(this.lastStation=void 0,this.rail&&this.target(this.rail.level.gain,0,.012));if(this.bank){const{delay:D,pan:N,level:U}=this.bank,z=u?.wall??0,W=$e(Math.abs(z),11);W&&(this.target(D.delayTime,2*W/343,.082),N&&this.target(N.pan,Math.sign(z)*.74,.091)),this.target(U.gain,W?R*.41/(1+.18*W):0,.084)}const E=i*.0023*(1+m*.16)*(b?1.36:g?.75:1)*(h?1+.65*$e(i/45):d?.76:1);this.target(this.road.gain,Math.min(.22,E)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+i*(h?21:d?8:13)+m*150+(b?850:g?-140:0)),.12);const S=Math.max(a,Math.max(0,f-.22)*.46+y*.87);this.target(this.tireFilter.frequency,(M?740:1120)+R*330+S*235,.065),this.target(this.tire.gain,Math.min(1,S)*(M?.075:g?.094:.155),.04),this.tirePan&&this.target(this.tirePan.pan,-Math.sign(u?.lateral??0)*f*.59,.074);const v=$e((S-.052)*1.43),x=26*Math.sin(this.ctx.currentTime*42)*v;this.target(this.howlFilter.frequency,(715+R*190+v*224+x)*o,.021),this.target(this.howl.gain,v*(M?.009:g?.022:b?.062:.137),.033),M&&(this.target(this.grit.playbackRate,o*(.48+$e(i/38)*.88),.12),this.target(this.gravelFilter.frequency,(g?1250:b?1710:2230)+R*565+_*510,.09));const w=Math.min(.31,R*.125+a*.07+_*.16+y*.055);this.target(this.gravel.gain,M?w*(g?.69:b?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*o,.1),this.target(this.turboGain.gain,r*c*.016,.07);const C=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,$e(t.rivalRpm,1e4)/30)*o,.09),this.target(this.rivalGain.gain,u||t.stalled?0:.12/(1+C*.075),.12);const A=t.shifting&&!this.lastShift,L=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,I=Math.max(this.lastBoost,r);(A||L)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(I>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+I*.155,.052+.145*I,1720+I*1150,620+I*210)),(A||e>4600)&&this.pop(A?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}contact(t,e,i,s=0){if(!this.ctx||!this.master||!this.joint)return;const r=this.ctx.createBufferSource();r.buffer=this.joint,r.playbackRate.value=e*(1+.045*Math.sin(t*3.83));const a=this.ctx.createGain();a.gain.value=i*(.69+.31*Math.cos(t*2.36)),r.connect(a).connect(this.tirePan??this.master),this.transientSources.add(r),r.onended=()=>{this.transientSources.delete(r),r.disconnect(),a.disconnect()},r.start(this.ctx.currentTime+s)}impact(t){if(!this.ctx||this.paused||this.muted)return;const e=$e(t/31);this.hiss(.14,.28+e*.56,275,67),this.hiss(.22,.053+e*.128,3460,540)}hiss(t,e,i,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=r.createGain();c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(e,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),l.disconnect(),c.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,i=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!i)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((a,o)=>{const l=e.currentTime+o*r*.78,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.value=a,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(t==="click"?.035:i?.088:.14,l+.008),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(h).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),h.disconnect()},c.start(l),c.stop(l+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.bank=void 0,this.rail=void 0,this.joint=void 0,this.lastStation=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=Tc(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function h_(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&n.update().catch(()=>{})})}).catch(n=>console.warn("Offline support could not be registered:",n))})}h_();J5();const _h=V("#track"),Oe=new c_;let pe=new N0(K.mode,K.tuning,K.car,Fs());const Li=new tb;function d_(){try{return new n_(_h,K.quality)}catch(n){throw V("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',n}}const ui=d_();let L0=0,Da=performance.now(),ba=0,Ho=0,P0=3,Er=null,gl=!1,Ro=0;const Si=new rb(ui,()=>{Vs(),Pn.active&&Pn.reset()},()=>Oe.beep("click"),w1);function yh(n){pe.phase!=="staged"||Si.opened||(zn.clear(),Oe.unlock(),Oe.pause(!0),Si.open(!1,n,Pn.active))}V("#cars").onclick=()=>ee?wh(!0):yh();const Hs=new Xb(Vi,(n,t,e)=>{Hs.close(),zn.clear(),Oe.unlock(),Oe.pause(!0),Si.open(!1,t,!1,{index:n,finish:i=>{i&&pp(n,i),e()}})}),_n=new l_({trial:w1,endTrial:wh,home:vl,cars:yh,race:()=>pe,restart:Vs,close:Th,mute:bl,config:Ws,rebuild:S1});V("#story").onclick=()=>{if(ee)return wh(!1);Ws(),_n.story()};V("#conditions").onclick=()=>{Ws(),_n.open("track")};const zn=new i_({race:()=>pe,blocked:()=>Hs.active||gl||Pn.active||Si.opened||_n.showing!=="none"||pe.phase==="finished",unlock:()=>Oe.unlock(),start:()=>{P0=3,pe.start(),Oe.beep("count")},menu:()=>{_n.showing==="none"?Ws():_n.showing==="menu"&&Th()},retry:Vs,sound:bl,camera:y1,cockpitDisplay:()=>{K.dragCabin&&(K.minimal=!K.minimal,Xa(),ln())}}),Pn=new ux(ui,Oe,{tune:()=>{V("#overlay").classList.add("pass-parts"),Oe.pause(!0),_n.open("parts")},cars:()=>yh(),exit:vl,sound:bl});function I0(n){Si.opened||Pn.active||_n.showing!=="none"||pe.phase!=="staged"||(zn.clear(),Pn.open(n))}V("#home").onclick=vl;const xa=V("#dCam");function Xa(){V("#hud").classList.toggle("in-car",K.dragCabin),V("#hud").classList.toggle("minimal",K.minimal),xa.title=(K.dragCabin?"後方視点":"運転席")+"に切り替え（F）",xa.setAttribute("aria-label",xa.title)}function y1(){pe.phase!=="finished"&&(K.dragCabin=!K.dragCabin,Xa(),xa.blur(),ba=0,ln())}xa.onclick=y1;V("#mountain").onclick=()=>I0("up");function w1(){if(!Yt||ee)return;_a(!0);const n=V("#overlay").classList.contains("pass-parts");Vs(),Pn.active&&!n&&Pn.reset()}function wh(n){ee&&(_a(!1),Vs(),n&&(Oe.pause(!0),_n.open("parts")))}function vl(){ui.hideCabin(),_a(!1),Vs(),zn.clear(),Oe.pause(!0),Hs.open()}function Vi(n,t="up"){Hs.close(),al(n==="drag"||n==="road"||n==="rally"),Yt&&ln(),ui.setQuality(K.quality),Sh(),Vs(),n==="rally"||n==="practiceRally"?I0("rally"):n==="road"||n==="practiceRoad"?I0(t):n==="drag"&&(ui.render(pe,0,!1,K.dragCabin),Ws(),_n.story())}function Sh(){Oe.mute(K.muted),V("#sound").innerHTML=tl(K.muted),V("#sound").setAttribute("aria-label",K.muted?"音をオン":"音をオフ")}function bl(){Oe.unlock(),K.muted=!K.muted,ln(),Sh(),K.muted||Oe.beep("click"),V("#sound").blur()}function S1(){Xa(),ui.select(K.car),ui.setQuality(K.quality),pe.phase==="staged"&&(pe=new N0(K.mode,K.tuning,K.car,Fs()),ui.conditions(pe),Li.reset(K.mode,ol()),Li.update(pe,zn.read()))}function Vs(){Xa(),zn.clear(),pe=new N0(K.mode,K.tuning,K.car,Fs()),ui.select(K.car),ui.conditions(pe),L0=0,Er=null,Ho=0,Li.reset(K.mode,ol()),Th(),Li.update(pe,zn.read())}function Ws(){pe.phase==="finished"||_n.showing!=="none"||(zn.clear(),Oe.pause(!0),_n.open())}function Th(){Xa(),zn.clear(),_n.hide(),Oe.pause(!1),V("#overlay").classList.contains("pass-parts")&&(V("#overlay").classList.remove("pass-parts"),Pn.reset()),V("#settings").blur(),Da=performance.now(),ba=0}V("#settings").onclick=()=>{Oe.unlock(),Oe.beep("click"),Ws()};V("#sound").onclick=bl;Sh();S1();Hs.open();function T1(){if(tu()||Pn.active||Si.opened||_n.showing!=="none"||pe.phase!=="staged")return;const n=location.hash;if(["#rally","#rallystory","#pass","#cockpit","#trackday","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(n)){n==="#title"?vl():n==="#story"?Vi("drag"):n==="#roadstory"?Vi("road"):n==="#rally"?Vi("practiceRally"):n==="#rallystory"?Vi("rally"):n==="#drag"?Vi("practiceDrag"):n==="#cockpit"||n==="#trackday"?(al(!1),K.roadView="cockpit",Vi("practiceRoad",n==="#trackday"?"bay":"up")):Vi("practiceRoad",n==="#east"?"east":n==="#circuit"?"bay":n==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||Si.opened||_n.showing!=="none"||pe.phase!=="staged"||(Vi("practiceDrag"),zn.clear(),Oe.pause(!0),Si.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",T1);window.addEventListener("hashchange",T1);function xl(){if(Pn.active){Pn.pause();return}zn.clear(),(pe.phase==="racing"||pe.phase==="countdown")&&Ws()}document.addEventListener("visibilitychange",()=>{document.hidden?(xl(),Oe.pause(!0)):(Da=performance.now(),Oe.pause(Hs.active||Pn.paused||Si.opened||_n.showing!=="none"))});window.addEventListener("blur",xl);window.matchMedia("(orientation: portrait)").addEventListener("change",xl);_h.addEventListener("webglcontextlost",n=>{n.preventDefault(),gl=!0,xl()});_h.addEventListener("webglcontextrestored",()=>{gl=!1,Da=performance.now(),ui.setQuality(K.quality)});function f_(n){if(n.car!=="rival")switch(n.type){case"green":Oe.beep("go");break;case"shift":Li.flash(n.grade==="OVERREV"?"OVER REV":n.grade==="EARLY"?"EARLY SHIFT":n.grade+" SHIFT",n.grade==="PERFECT"||n.grade==="GOOD");break;case"miss":Li.flash("SHIFT MISS",!1);break;case"stall":Li.flash("STALL",!1);break;case"restart":Li.flash("RESTART");break;case"overrev":pe.phase==="racing"&&Li.flash("OVER REV",!1);break;case"finish":pe.result&&!Er&&(Er=mp(pe.result));break}}const Ao=1/120;function E1(n){requestAnimationFrame(E1);const t=Math.min(.25,Math.max(0,(n-Da)/1e3));if(Da=n,tu()||Hs.active||gl||document.hidden||_n.showing!=="none")return;if(Si.opened){Si.draw();return}if(Pn.active){Pn.frame(t);return}const e=!!pe.result,i=pe.phase!=="staged";for(Ho+=t*(e?.24:1);Ho>=Ao;){pe.step(Ao,zn.sample());for(const l of pe.events)f_(l);pe.phase==="countdown"&&Math.ceil(-pe.time)<P0&&(P0--,Oe.beep("count")),Ho-=Ao}if(pe.result&&Er&&(L0+=t,L0>=1.25)){zn.clear(),Oe.pause(!0),Oe.beep(pe.result.victory?"win":"lose");for(let l=0;l<1200&&pe.result.rivalTime===null;l++)pe.step(Ao);_n.result(pe.result,Er.best,Er.saved);return}const s=zn.read(),r=pe.player,a=pe.rival;Ro+=t;const o=i||s.clutch>0||s.throttle>0?1/60:1/20;(Ro>=o-3e-4||ba===0)&&(Ro=Math.min(o,Math.max(0,Ro-o)),Li.update(pe,s),ui.render(pe,Math.min(.12,(n-ba)*.001),i,K.dragCabin,s.throttle),ba=n,Oe.update({cockpit:K.dragCabin,spec:r.spec,weather:pe.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame(E1);
