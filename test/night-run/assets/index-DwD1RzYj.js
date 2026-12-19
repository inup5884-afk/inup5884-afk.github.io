var Fu=Object.defineProperty;var Ou=(n,t,e)=>t in n?Fu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var U=(n,t,e)=>Ou(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const zu=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],Bu=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],hc=zu,dc=Bu;function $0(n,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(n.minDrift??0)&&(n.limit===null||t.total<=n.limit)&&(n.maxHits===null||t.hits<=n.maxHits)}const Gu={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},Hu=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],Vu={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},Wu="shiden",Xu=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],Y0={rewards:Gu,venues:Hu,prices:Vu,starter:Wu,stages:Xu},qu={crew:"./comic/crew.webp",after:"./comic/after.webp",pit:"./comic/pit.webp",motion:"./comic/motion.webp",cast:"./comic/cast.webp",bay:"./comic/bay.webp",pass:"./comic/pass.webp",detail:"./comic/detail.webp",flag:"./comic/flag.webp"},ah={crew:["brother","dealer","foreman","timekeeper","wrench","navigator","downcast","helmet","brothers"],after:["cans","gloves","lot","dial","pedals","burnout","guardrail","slip","sideways"],pit:["window","exhibit","ticket","camera","radio","timing","coffee","sketch","driver"],motion:["study","hairpin","highfive","listen","call","drawing","start","photo","powder"],cast:["yu","rei","shige","nao","mitsu","natsu","rival","eyes","laugh"],bay:["shop","port","classic","ninety","show","alpine","factory","grid","dawn"],pass:["ridge","down","circuit","mist","esses","frost","dirt","puddle","white"],detail:["key","ignition","book","rpm","shift","rubber","watch","wheel","pencil"],flag:["launch","line","return","spray","summit","flag","note","tracks","pair"]},j0=new Map;for(const n of Object.keys(ah))ah[n].forEach((t,e)=>j0.set(t,{sheet:n,index:e}));const $u={shop:"key",book:"pencil",dirt:"note"},Yu=[[["shop",`閉店まで、あと五分。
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
今度は俺が追いかける番だ。`]]],ju=[[["book",`助手席の記録帳に、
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
ほら、あの店に灯りがついた。`]]],Ku=[[["dirt",`夕凪林道、開通初日。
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
右って、ちゃんと言ってよね。`]]],Ze={drag:{name:"ゼロヨン編",stages:Y0.stages,pages:Yu},road:{name:"峠・サーキット編",stages:dc,pages:ju},rally:{name:"ラリー編",stages:hc,pages:Ku}},K0={ユウ:["brother","rival","yu"],レイ:["dealer","window","rei"],シゲ:["foreman","shige","sketch"],ナオ:["timekeeper","radio","nao"],ミツ:["wrench","mitsu","coffee"],ナツ:["navigator","call","drawing"]},Z0={drag:[[`いつの間に、俺の背中を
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
次は座る場所を入れ替えよう。`]]};function J0(n,t){const e=Ze[n].stages[t].driver,[,,i,s,r]=Z0[n][t];return[i,s,K0[e][2],e,r]}function ll(n,t,e,i,s){const r=Ze[n].stages[t].driver,[a,o]=K0[r],[l,c]=Z0[n][t],[h,d,p]=i;return{route:n,chapter:t,action:e,opening:[h,d,a,r,p||(e==="ending"?l:c)],driving:[s[0],s[1],o,r,s[2]],memory:J0(n,t)}}const pi=n=>n>0&&n<.001?"0.001秒未満":n.toFixed(3)+"秒";function Zu(n,t,e){const i=Ze.drag.stages[n],{victory:s,finishTime:r,rivalTime:a}=t,o=a===null?"ゴールの先で待つ。":r===a?"同着。判定は俺の勝ち。":pi(Math.abs(r-a))+(s?"のリード。":"届かなかった。"),l=[s?"line":"downcast","400m、"+pi(r)+`。
`+o,""];if(e){const c=Math.max(0,e.cost-e.cash),h=e.owned?`この車なら持ってるね。
車種選択で乗り換えよう。`:c?"あと"+c.toLocaleString("ja-JP")+`円。
今の車でも賞金を稼げるよ。`:`今の所持金で手が届くよ。
車種選択で見てみよう。`;return ll("drag",n,"pick",["lot",(s?"勝負には勝った。":"タイムは"+pi(r)+"。")+`
でも、車が条件と違う。`,`次の条件を見てみよう。
「`+i.goal+"」だよ。"],["ignition",`条件に合う一台。
`+e.name,h])}return ll("drag",n,s?"ending":"retry",l,Ju(t,i.weather))}function Ju(n,t){const e=n.shiftGrades,i=n.optimalRpm.toLocaleString("ja-JP")+"回転",s=r=>"変速の記録、"+(e.indexOf(r)+1)+"回目。";return e.length?e.includes("MISS")?["pedals",s("MISS")+`
ギアが入らなかった。`,`クラッチを奥まで踏んでから
ギアを入れてみよう。`]:n.reaction!==null&&n.reaction>.55?["launch",`青から動き出すまでに
`+pi(n.reaction)+"かかった。",n.mode==="beginner"?`カウント中から踏んでおこう。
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
左のパッドを上に払おう。`]}function Qu(n,t,e){const i=Ze[n].stages[t],s=$0(i,e),r=n==="rally",a=Math.floor(e.driftPoints),o=Math.max(0,(i.minDrift??0)-a),l=i.limit===null?0:Math.max(0,e.total-i.limit),c=i.maxHits!==null&&e.hits>i.maxHits,h="公式記録、"+pi(e.total)+"。",d=o?"ドリフトはあと"+o+"点。":c?"接触は"+e.hits+"回。上限は"+i.maxHits+"回。":l?"目標まであと"+pi(l)+"。":r?"ドリフトは"+a+"点。":e.hits?"接触は"+e.hits+"回。":"接触は一度もなかった。";let p;if(o)p=["sideways",a+"点。目標は"+i.minDrift+`点。
サイドを引くのは一瞬だ。`,`砂利で車が横を向いたら、
逆に切ってアクセルを踏んで！`];else if(c||e.hits&&l)p=["guardrail","接触"+e.hits+"回で、"+e.hits*3+`秒加算。
タイムの欄を見直した。`,i.direction==="down"?`下りは思ったより止まらない。
赤い表示の手前で減速しよう。`:`曲がる前に減速を済ませよう。
出口が見えたら踏み直して。`];else if(r&&e.driftPoints>0)p=["sideways",`ドリフトで縮めた時間は
`+pi(e.driftBonus)+"だった。",l?`点は足りてる。出口に向けて
早めにまっすぐ戻してみて。`:`横を向けて逆に切る。
出口で踏める角度を覚えてね。`];else if(r)p=["wheel",`初めての林道を走り切った。
今度は砂利を味方につけたい。`,`次はカーブで一瞬サイドを。
流れたら逆に切って加速だよ。`];else if(i.direction==="east"||i.direction==="bay"){const[f,v]=e.splits;p=["slip",f&&v?"一周目　"+pi(f)+`
二周目　`+pi(v-f):`二周を終えて、
計時表をもう一度開いた。`,i.direction==="east"?`Ｓ字は二つ先の出口を見よう。
ひとつ目で欲張らない。`:`直線の終わりで減速して、
出口で早く踏み直そう。`]}else p=[i.weather===2?"frost":i.weather===1?"mist":i.direction==="down"?"down":"ridge",`今日の最高速度は
時速`+Math.round(e.vmax*3.6)+"キロ。",i.weather===2?`雪の下りは細い冬タイヤで。
ブレーキはいつもより手前。`:i.weather===1?`雨の上りは溝の深いタイヤで。
立ち上がりは丁寧に。`:i.direction==="down"?`下りは足を離しても速い。
入口でしっかり減速しよう。`:`上りは出口で速度を残そう。
曲がる前に減速を済ませて。`];return ll(n,t,s?"ending":"retry",[s?"helmet":"downcast",h+`
`+d,""],p)}const tf={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},ef={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},nf=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),sf=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],rf=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],af=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],of=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],lf=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],cf={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},hf={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},An={player:tf,rival:ef,extraCars:nf,showCars:sf,historicCars:rf,futureCars:af,rivalSetups:of,weather:lf,drives:cf,parts:hf},Vs=An.weather,df=An.drives,Qn=An.player,Fs=An.rival,ja=An.futureCars,Ws=[...An.showCars].sort((n,t)=>n.year-t.year),zr=An.historicCars,Q0=[Qn,...An.extraCars],_i=[...Q0,...Ws,...zr,...ja],fn=n=>_i.find(t=>t.id===n)??Qn,Oe=An.parts,oh=Qn.optimalRpm,uf=Qn.redline,uc={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},pr={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},pn=(n,t,e)=>Math.max(t,Math.min(e,n)),po=n=>Number.isFinite(n)?pn(n,0,1):0,ir=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),cl=60/(2*Math.PI);function Ka(n){return n.mass/n.hp}const Za=n=>An.drives[n.drive];function td(n,t){const e=pn((t/n.redline-.59)/.37,0,1),i=1+pn(Math.log2(n.displacement/2e3)*.069,-.074,.114)*e*e,s=n.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[l,c]=s[r];if(t<=l)return i*(o+(c-o)*pn((t-a)/(l-a),0,1))}return i*s[s.length-1][1]}function ed(n){return Math.round(Math.max(...n.torqueCurve.map(([t])=>Math.min(td(n,t),n.hp*745.7*cl/t))))}function $n(n,t=Qn){const e=Oe.weight.find(m=>m.id===n.weight)??Oe.weight[0],i=Oe.engine.find(m=>m.id===n.engine)??Oe.engine[0],s=Oe.tires.find(m=>m.id===n.tires)??Oe.tires[0],r=Oe.gearing.find(m=>m.id===n.gearing)??Oe.gearing[0],a=Oe.gearbox.find(m=>m.id===n.gearbox)??Oe.gearbox[0],o=s.id==="stock"?t.stockTire:s,c=Oe.tireWidth.find(m=>m.id===n.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:p,pattern:f}=o,v="count"in a?a.count:0,g=v?Array.from({length:v},(m,u)=>{const b=u/(v-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],b)}):t.gears;return{...t,mass:t.mass+Za(t).mass+e.mass+i.mass+s.mass+r.mass,hp:t.hp*i.torque,torqueCurve:t.torqueCurve.map(([m,u])=>[m,u*i.torque]),spoolTime:t.spoolTime*i.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:p,pattern:f},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function Xs(n,t=An.weather[0]){const e=t.name==="雨",i=t.name==="雪",s=e?n.tireWeatherGrip?.wetGrip??n.stockTire.wetGrip:i?n.tireWeatherGrip?.snowGrip??n.stockTire.snowGrip:1,r=n.tireGeometry?.widthMm??n.stockTire.widthMm,a=n.tireGeometry?.treadMm??n.stockTire.treadMm;if(e){const o=pn(.78+a*.035,.8,1.12),l=pn(1.08-(r-220)*.0012,.88,1.12);return s*o*l}if(i){const o=pn(Math.sqrt(220/r),.84,1.16),l=pn(.8+a*.03,.85,1.12);return s*o*l}return Math.sqrt(pn(r,155,295)/n.stockTire.widthMm)}class hl{constructor(t,e=An.weather[0]){U(this,"spec");U(this,"surface");U(this,"distance",0);U(this,"speed",0);U(this,"gear",1);U(this,"rpm");U(this,"accel",0);U(this,"boost",0);U(this,"slip",0);U(this,"shifting",0);U(this,"stalled",!1);U(this,"finishTime",null);U(this,"sprint",null);U(this,"trapSpeed",0);U(this,"loadShift",0);U(this,"traction");U(this,"launchRpm",0);U(this,"launchSlip",0);U(this,"launchClock",0);U(this,"reaction",null);U(this,"shiftGrades",[]);U(this,"pendingGear",1);U(this,"launchEngagement",0);U(this,"rpmAtShift",0);U(this,"revCut",0);U(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*Xs(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,i,s,r,a,o,l){const c=this.spec,h=po(e.throttle),d=po(e.clutch),p=i==="expert",f=i!=="beginner",v=h**1.2,g=(It,fe)=>o.push({type:It,car:a,grade:fe});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,g("restart")),s&&this.shifting<=0&&e.shift){const It=this.gear+e.shift;if(It>=1&&It<=c.gears.length&&(e.shift>0||f||l)){const fe=this.rpm-c.optimalRpm,O=this.coupledRpm()*c.gears[It-1]/c.gears[this.gear-1],le=this.rpm>=c.redline+45||O>c.redline+45?"OVERREV":fe<-850?"EARLY":Math.abs(fe)<=380?"PERFECT":"GOOD";p&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=It,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(le==="PERFECT"?.89:le==="OVERREV"?1.7:1),this.shiftGrades.push(le),g("shift",le))}}let m=v;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),p||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,p||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const u=this.stalled?0:m*pn((this.rpm-1700)/2550,0,1);this.boost=ir(this.boost,u,1/c.spoolTime,t);let b=0;s&&this.shifting===0&&(p||f&&!this.moving?b=1-d:f?b=1:(this.launchEngagement=ir(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),b=this.launchEngagement));const y=this.coupledRpm(),x=p||f?c.redline+600:c.launchRpm,A=c.idle+(x-c.idle)*m,C=p?c.idle*(b>.92?.55:1):c.idle+((f?2350:c.launchRpm*.84)-c.idle)*m,E=Math.max(y*(1+this.slip*this.surface.spin),C),w=Math.min(c.redline+1050,A+(E-A)*b);this.rpm=this.stalled?0:ir(this.rpm,w,8,t),p&&b>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const _=Math.max(this.rpm,c.idle),M=this.stalled?0:td(c,_)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,S=Math.min(M,c.hp*745.7/(_/cl)),R=c.gears[this.gear-1]*c.finalRatio,T=Za(c),P=S*R*b*T.efficiency/c.wheelRadius;this.loadShift=ir(this.loadShift,pn(this.accel/9.81*T.transfer,-.09,.18),15,t);const D=T.rear+this.loadShift,k=l?1/Math.hypot(1,l.grade):1,H=l?pn(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*k),0,.995):0,F=this.traction*k*Math.sqrt(1-H*H),X=T.rearTorque;let Y=F*(X===1?D:1-D);if(X>0&&X<1){const It=(1-D)/(1-X),fe=D/X;Y=F*(.64+.36*Math.min(It,fe))*.924}const ot=pn((P/Y-1)*1.8,0,1);this.slip=ir(this.slip,ot,17,t);const ut=Math.min(P,Y)*(1-this.slip*this.surface.loss),At=Math.max(0,y-c.redline-160),Vt=(h<.02?260:0)+Math.min(2700,At*1.4),et=(this.stalled?450:Vt)*b,V=.5*1.225*c.dragArea*this.speed**2,Q=c.mass*9.81*.014*k,_t=l?c.mass*9.81*l.grade*k:0,Et=l?Math.min(F,c.chassis.brakeForce*po(l.brake)):0,dt=this.speed;if(this.speed=Math.max(0,this.speed+(ut-V-Q-et-Et-_t)/c.mass*t),this.accel=(this.speed-dt)/t,s){const It=16.666666666666668;this.sprint===null&&this.speed>=It&&dt<It&&(this.sprint=r-t+t*(It-dt)/(this.speed-dt)),this.distance+=(dt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*pn((.2-dt)/(this.speed-dt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*cl}}const ce={...Y0,drives:df,weather:Vs},lh=400,ch={throttle:0,clutch:0,shift:0},ff=(n,t,e)=>Math.max(t,Math.min(e,n));function pf(n){const t=An.rivalSetups.find(r=>n.year>=r.since&&n.hp>=r.minHp);if(!t)return Fs;const{hp:e,grip:i,shiftTime:s}=t;return{...Fs,hp:e,grip:i,shiftTime:s,torqueCurve:Fs.torqueCurve.map(([r,a])=>[r,a*e/Fs.hp])}}class fc{constructor(t="beginner",e=uc,i=Qn.id,s={venue:0,weather:0}){U(this,"mode");U(this,"conditions");U(this,"phase","staged");U(this,"time",-3);U(this,"player");U(this,"rival");U(this,"result",null);U(this,"events",[]);this.mode=t,this.conditions=s;const r=fn(i),a=ce.weather[s.weather];this.player=new hl($n(e,r),a);const o=s.rival?fn(s.rival):pf(r),l=s.power??1;this.rival=new hl({...$n({},o),hp:o.hp*l,torqueCurve:o.torqueCurve.map(([c,h])=>[c,h*l])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=ch){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const i=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,l=o.distance,c=o.speed;if(o.update(t,o.finishTime===null?a.input:{...ch,clutch:1},a.mode,i&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=lh){const h=ff((lh-l)/(o.distance-l),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=c+(o.speed-c)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,p=this.rival.finishTime,f=p===null||a<=p,v=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?g="青信号に合わせて発進しよう。":c<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:f,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:l,launchGrade:v,shiftGrades:[...d],prize:f?18e3:6500,advice:g,rivalTime:p},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const za={ink:"漫画",latin:"英字",off:"OFF"},nd=Object.keys(Oe),hh="nr400-profile-v1",dh="nr400-story-v1",pc="nr400-active-slot-v1",Ja=3,id={best:{},car:Qn.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[ce.starter],venue:0,weather:0,owned:[],tuning:{...uc},mode:"beginner",muted:!1,quality:"auto",lettering:"ink"};function sd(n){return n===1?hh:`${hh}-slot-${n}`}function rd(n){return n===1?dh:`${dh}-slot-${n}`}function Sr(n){try{return localStorage.getItem(n)}catch{return null}}function Ta(n,t){try{return localStorage.setItem(n,t),!0}catch{return!1}}function dl(n){const t=n&&typeof n=="object"?n:{},e={...uc};for(const i of nd){const s=t[i];typeof s=="string"&&Oe[i].some(r=>r.id===s)&&(e[i]=s)}return e}function uh(n,t){const e=structuredClone(id);t&&(e.car=ce.starter);try{const i=JSON.parse(Sr(n)??"null");if(!i||!Object.hasOwn(pr,i.mode)||!Array.isArray(i.owned)||!Number.isFinite(i.cash)||!i.best||typeof i.best!="object")return e;const s={...e,...i};Object.hasOwn(za,s.lettering)||(s.lettering=e.lettering),s.tuning=dl(i.tuning),_i.some(a=>a.id===s.car)||(s.car=e.car);const r=i.builds&&typeof i.builds=="object"&&!Array.isArray(i.builds)?i.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,dl(o)])),s.chapter=Number.isFinite(i.chapter)?Math.max(0,Math.floor(i.chapter)):0,s.roadChapter=Number.isFinite(i.roadChapter)?Math.max(0,Math.floor(i.roadChapter)):0,s.rallyChapter=Number.isFinite(i.rallyChapter)?Math.max(0,Math.floor(i.rallyChapter)):0,s.collection=Array.isArray(i.collection)?i.collection.filter(a=>typeof a=="string"):[ce.starter],s.owned=i.owned.filter(a=>typeof a=="string"),s.best=i.best,s.cash=Math.max(0,i.cash),s}catch{return e}}function mf(n){const t=sd(n),e=rd(n);return{free:uh(t,!1),story:uh(e,!0),used:Sr(t)!==null||Sr(e)!==null}}const Gn=Array.from({length:Ja},(n,t)=>mf(t+1));let mr=Number(Sr(pc)??1);(!Number.isInteger(mr)||mr<1||mr>Ja)&&(mr=1);let ze=mr,Kt=!1;function Tr(n){Kt=qt&&n,Dn=void 0}const fh=new Map;function ad(n,t){const e=gc(at.car+"-"+n),i=fh.get(e)??null;return fh.set(e,t),i}let qt=Sr("nr400-play")==="story",at=qt?Gn[ze-1].story:Gn[ze-1].free;const od=()=>Gn[ze-1].story.chapter,mc=()=>Gn[ze-1].story.rallyChapter,ld=()=>Gn[ze-1].story.roadChapter;function gc(n){return ze===1?n:`${n}-slot-${ze}`}function ph(n){const t=Number.isInteger(n)&&n>=1&&n<=Ja?Gn[n-1]:void 0,e=t?.story??id;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function gf(n){!Number.isInteger(n)||n<1||n>Ja||(Kt=!1,ze=n,at=qt?Gn[n-1].story:Gn[n-1].free,Dn=void 0,Ta(pc,String(n)))}const Di=n=>ce.prices[n],mi=n=>!qt||at.collection.includes(n),yn=()=>qt?ce.stages[at.chapter]:void 0,ns=()=>yn()??{weather:at.weather,venue:at.venue};function es(n=at.car){const t=yn()?.group;return!t||t==="any"?!0:t==="starter"?n===ce.starter:t==="bought"?n!==ce.starter:t==="classic"?zr.some(e=>e.id===n):t==="show"?Ws.some(e=>e.id===n):Math.floor((_i.find(e=>e.id===n)?.year??0)/10)*10===Number(t)&&!Ws.some(e=>e.id===n)}function vc(n){if(Kt=!1,n===qt)return;const t=at;qt=n,at=n?Gn[ze-1].story:Gn[ze-1].free,at.muted=t.muted,at.mode=t.mode,at.quality=t.quality,at.lettering=t.lettering,Dn=void 0,wn()}function vf(n){const t=Di(n);return!qt||mi(n)||!t||at.cash<t?!1:(at.cash-=t,at.collection.push(n),xc(n),!0)}let Dn;function wn(){const n=qt?rd(ze):sd(ze),t=Ta(n,JSON.stringify(at));return t&&(Gn[ze-1].used=!0),Ta("nr400-play",qt?"story":"free"),Ta(pc,String(ze)),t}function Qa(n=at.car){return at.best[cd(n)]??null}function cd(n){const t=n===Qn.id?at.mode:n+"-"+at.mode;return ns().weather?t+"-w"+ns().weather:t}function Ba(n){return n===at.car?at.tuning:dl(at.builds[n])}const _f=[Qn.id,"anzu","hakurei"];function _c(){const n=Gn[ze-1].free,t=Array.isArray(n.practiceCars)?n.practiceCars:[],e=[...new Set([...t,..._f])].filter(i=>_i.some(s=>s.id===i)).slice(0,3);if(!e.includes(n.car)){const i=_i.find(r=>r.id===n.car)?.drive,s=e.findIndex(r=>_i.find(a=>a.id===r)?.drive===i);e[Math.max(0,s)]=n.car}return e}function xf(n,t){if(qt||!Number.isInteger(n)||n<0||n>2||!_i.some(s=>s.id===t))return;const e=_c(),i=e.indexOf(t);i!==-1&&(e[i]=e[n]),e[n]=t,at.practiceCars=e,e.includes(at.car)?wn():hd(t)}function xc(n){if(!(!mi(n)||!_i.some(t=>t.id===n))){if(!qt){const t=_c();t.includes(n)||(t[t.indexOf(at.car)]=n),at.practiceCars=t}hd(n)}}function hd(n){at.builds[at.car]={...at.tuning},at.tuning={...Ba(n)},at.car=n,wn()}function Mf(n){if(Kt){n.prize=0;const{venue:i,weather:s}=ns();return{best:ad(["drag",at.mode,i,s].join("-"),n.finishTime),saved:!0}}const t=Qa();(!t||n.finishTime<t)&&(at.best[cd(at.car)]=n.finishTime),Dn=void 0;const e=yn();return e&&n.victory&&es()&&(Dn=e,at.chapter++,n.prize+=e.bonus),qt||(n.prize=0),at.cash+=n.prize,{best:t,saved:wn()}}function dd(n,t){return!qt||t==="stock"||at.owned.includes(n+"/"+t)}function mo(n,t){const e=Oe[n].find(i=>i.id===t);if(e){if(qt&&e.price>0&&!dd(n,t)){if(e.price>at.cash)return;at.cash-=e.price,at.owned.push(n+"/"+t)}at.tuning[n]=t,wn()}}const is={drag:od,road:ld,rally:mc},ud=n=>String(n).padStart(2,"0"),bf=Object.keys(Ze),Er=n=>Math.min(Ze[n].pages.length*3,is[n]()*3+2)-1,fd=n=>gc("nr400-manga-v1-"+n),pd=new Map;function yf(n){const t=fd(n),e=pd.get(t)??wf(t),i=is[n](),s=Er(n),[r,a]=e.split("/").map(Number),o=Math.min(s,i*3);return r===i&&Number.isInteger(a)&&(a===-1||a>=Math.max(0,o-1)&&a<=s)?a:i>0&&r===i-1?Math.min(s,3*i-1):o}function wf(n){try{return localStorage.getItem(n)??"new"}catch{return"new"}}function Mc(n,t){const e=fd(n),i=is[n]()+"/"+t;pd.set(e,i);try{localStorage.setItem(e,i)}catch{}}const Me=document.createElement("dialog");Me.id="comic";Me.setAttribute("aria-label","NIGHT RUN 漫画");Me.innerHTML=`<section class="inkBook">
 <header><button id="comicIndex" aria-label="目次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>目次</button>
 <button id="toPaper" hidden>読書に戻る</button><div id="comicTitle"></div><button id="comicSkip"></button></header>
 <div id="leaves" aria-live="polite" aria-atomic="true" tabindex="-1"></div>
 <footer><button id="comicNext"></button><div id="comicCount"></div><button id="comicPrev">前へ <b>→</b></button></footer>
 <section id="contents" hidden></section>
 </section>`;document.body.append(Me);const ke=n=>Me.querySelector(n),Be=ke("#leaves"),Yn=ke("#contents"),to=ke("#comicNext"),Bi=ke("#comicPrev"),Br=ke("#comicSkip"),Sf=matchMedia("(prefers-reduced-motion: reduce)");let Ge="drag",un=0,Nn=!1,Gr=0,Ea="drag",Js=!1,Sn,Aa;const Tf=()=>!Sf.matches&&typeof Be.animate=="function";function zs(n){const{sheet:t,index:e}=j0.get(n);return`<div class="inkFrame"><img alt="" draggable="false" src="${qu[t]}" style="--x:${-(e%3+.5)*100/3}%;--y:${-(Math.floor(e/3)+.5)*100/3}%"></div>`}function bc(n,t){const e=Ze[Ge],i=Math.floor(n/3),s=n%3,[r,a,o,l,c]=t??e.pages[i][s],h=document.createElement("article");h.className="leaf layout-"+s,h.dataset.episode=String(i+1),h.dataset.page=String(s+1),h.dataset.route=Ge,h.dataset.scene=r;const d=!t&&s===0?$u[r]:void 0;return h.innerHTML=`
  <div class="inkScene">${zs(r)}<p class="narration">${a}</p></div>
  <div class="inkVoice">${zs(o)}<div class="voice"><strong>${l}</strong><p>${c}</p></div></div>
  ${d?'<div class="inset">'+zs(d)+"</div>":""}
  ${s===2&&i===e.pages.length-1?'<span class="finalSeal">完</span>':""}`,h}function md(){const n=Math.floor(un/3);if(n>=is[Ge]())return;const t=J0(Ge,n);Js=!0,Sn=void 0,Yn.hidden=!0,Me.classList.remove("contentsOpen"),Me.dataset.mode="memory",ke("#toPaper").hidden=!0,ke("#comicTitle").innerHTML="<span>"+Ze[Ge].name+"</span><em>第"+(n+1)+"章　番外</em><h2>"+t[3]+"の本音</h2>",Br.textContent="閉じる　×",Bi.disabled=!1,Bi.innerHTML="本編へ <b>→</b>",to.innerHTML="<b>←</b> 目次へ",ke("#comicCount").innerHTML="<strong>"+Ze[Ge].stages[n].title+"</strong>";const e=bc(un+1,t);e.dataset.subject="memory",yc(e,0)}function Ar(n=0){Js=!1,Bi.innerHTML="前へ <b>→</b>",Sn=void 0,Yn.hidden=!0,ke("#toPaper").hidden=!0,Me.classList.remove("contentsOpen");const t=Ze[Ge],e=Math.floor(un/3),i=un%3,s=Er(Ge),r=un===s,a=i===2,o="第"+(e+1)+"章";ke("#comicTitle").innerHTML=`<span>${t.name}</span><em>${a?"第"+(e+1)+"章　結末":o}</em><h2>${t.stages[e].title}</h2>`,Br.textContent=Nn?"スキップ　»":"閉じる　×",Bi.disabled=un<=Gr,to.innerHTML=r?(Nn?"章の確認へ":"目次に戻る")+"　»":"<b>←</b> "+(a?"次の章":"次のページ"),ke("#comicCount").innerHTML=`<div class="inkPages">${[0,1,2].map(l=>'<i class="'+(i===l?"reading":e*3+l>s?"sealed":"")+'"></i>').join("")}<span>${ud(i+1)} / 03</span></div><small>${r&&!a?"クリアで結末が開きます":a?"章クリア":"左をタップ ・ 右へスワイプ"}</small>`,yc(bc(un),n),Nn&&Mc(Ge,un),Me.dataset.mode=Nn?"story":"archive"}function yc(n,t){Aa?.cancel(),Be.querySelectorAll(".turning").forEach(i=>i.remove());const e=Be.firstElementChild;if(Be.replaceChildren(n),e&&t&&Tf()){const i=t>0?e:n;Be.replaceChildren(t>0?n:e,i),e.classList.add("turning"),e.setAttribute("aria-hidden","true"),Aa=i.animate([{transform:"perspective(3650px) rotateY(0deg)",filter:"brightness(1)",boxShadow:"0 0 0 #0000"},{transform:"perspective(3650px) rotateY(-37deg)",filter:"brightness(.88)",boxShadow:"-26px 3px 26px #08081088",offset:.48},{transform:"perspective(3650px) rotateY(-90deg)",filter:"brightness(.5)",boxShadow:"-8px 0 24px #08081077"}],{duration:355,easing:"cubic-bezier(.45,0,.18,1)",direction:t>0?"normal":"reverse",fill:"both"}),Aa.onfinish=()=>{e.remove(),i.getAnimations().forEach(s=>s.cancel())}}}let On;function gd(n,t,e){const i=document.createElement("button");i.className="talkButton",i.setAttribute("aria-haspopup","dialog"),i.innerHTML=zs(t.opening[2])+"<span><small>レース後の漫画</small>"+t.opening[3]+'と話す</span><b aria-hidden="true">›</b>';const s=document.createElement("div");s.className="reviewStrip",n.replaceWith(s),s.append(i,n),i.onclick=r=>{r.stopPropagation(),!Me.open&&(On={talk:t,subject:"opening",proceed:e},Ge=t.route,Nn=!1,Me.classList.remove("contentsOpen"),Yn.hidden=!0,ke("#toPaper").hidden=!0,ke("#comicIndex").hidden=!0,Me.dataset.mode="talk",Br.textContent="結果に戻る　×",Bi.disabled=!1,ul("opening"),Me.showModal(),Be.focus({preventScroll:!0}))}}function ul(n,t=0){if(!On)return;Sn=void 0,On.subject=n;const{talk:e}=On,i=n==="opening",s=bc(e.chapter*3+(i?0:1),e[n]);s.dataset.subject=n;const r={retry:"リトライ",pick:"車を選ぶ",ending:"結末を読む"}[e.action],a=e.opening[3];ke("#comicTitle").innerHTML="<span>"+Ze[Ge].name+"</span><em>第"+(e.chapter+1)+"章　走行後</em><h2>"+a+"と話す</h2>",Me.dataset.subject=n,ke("#comicCount").innerHTML=i?"<strong>何を聞く？</strong><small>どちらも選べます</small>":"<strong>"+(n==="driving"?"走りのコツ":a+"の本音")+"</strong><small>02　/　02</small>",to.innerHTML=i?"<b>←</b> 走りのコツ":r+"　›",Bi.innerHTML=i?"本音を聞く <b>→</b>":"質問に戻る <b>→</b>",yc(s,t),Me.open&&Be.focus({preventScroll:!0})}function vd(n,t=!1){if(!On)return;if(On.subject==="opening")return ul(n>0?"driving":"memory",1);if(n<0)return ul("opening",-1);const e=On.proceed;eo(),t&&e()}function eo(){Sn=void 0,Nn&&Mc(Ge,-1),Aa?.cancel(),On&&(On=void 0,ke("#comicIndex").hidden=!1,Bi.innerHTML="前へ <b>→</b>",delete Me.dataset.subject,delete Me.dataset.mode),Js=!1,Me.close(),Be.replaceChildren(),Yn.replaceChildren()}function qs(n){if(!(!Me.open||!Yn.hidden)){if(On)return vd(n);if(Js)return n>0?Rr(Ge):Ar(-1);if(un+n>Er(Ge)){Nn?eo():Rr(Ge);return}un+n<Gr||(un+=n,Ar(n))}}function Rr(n){Sn=void 0,Ea=n,Me.classList.add("contentsOpen"),Yn.hidden=!1;const t=is[n]();ke("#toPaper").hidden=!Be.childElementCount,Br.textContent=Nn?"スキップ　»":"閉じる　×",ke("#comicTitle").innerHTML="<span>NIGHT RUN</span><h2>漫画を読む</h2>",Yn.innerHTML=`<nav>${bf.map(e=>`<button data-book="${e}" aria-pressed="${n===e}">${Ze[e].name}</button>`).join("")}</nav>
 <div class="shelf">${Ze[n].stages.map((e,i)=>{if(i<t)return`<div class="collected"><button data-read="${i}">${zs(Ze[n].pages[i][0][0])}<div><small>第${i+1}章　全3ページ</small><b>${e.title}</b></div></button><button data-memory="${i}" aria-label="第${i+1}章　${e.driver}の本音"><small>番外</small><b>${e.driver}の本音 ›</b></button></div>`;const s=i===t;return`<button data-read="${i}" ${s?"":"disabled"}>${s?zs(Ze[n].pages[i][0][0]):'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'}<div><small>第${i+1}章</small><b>${e.title}</b></div><span>${s?"前半を読む":"未開放"}</span></button>`}).join("")}</div>
 <p>セーブ ${ud(ze)}　／　 ${t===Ze[n].stages.length?"全章クリア。番外から本音を読み返せます。":"クリアで結末・番外・次の章が開きます。"}</p>`,Yn.scrollTop=0,ke("[data-book][aria-pressed=true]").focus({preventScroll:!0})}Yn.onclick=n=>{const t=n.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.book)Rr(t.dataset.book);else if(t.dataset.read!==void 0||t.dataset.memory!==void 0){const e=t.dataset.memory!==void 0,i=Number(t.dataset.memory??t.dataset.read)*3;if(e&&i+2>Er(Ea)||i>Er(Ea))return;Nn&&Mc(Ge,-1),Nn=!1,Ge=Ea,Gr=0,un=i,e?md():Ar(),Be.focus({preventScroll:!0})}}};function wc(){!Yn.hidden&&Be.childElementCount?(Js?md():Ar(),Be.focus({preventScroll:!0})):eo()}to.onclick=()=>On?vd(1,!0):qs(1);Bi.onclick=()=>qs(-1);ke("#toPaper").onclick=wc;Br.onclick=eo;ke("#comicIndex").onclick=()=>Rr(Ge);Me.oncancel=n=>{n.preventDefault(),wc()};Be.onpointerdown=n=>{Sn||!n.isPrimary||n.button!==0||(Sn={id:n.pointerId,x:n.clientX,y:n.clientY},Be.setPointerCapture(n.pointerId))};Be.onlostpointercapture=Be.onpointercancel=n=>{Sn?.id===n.pointerId&&(Sn=void 0)};Be.onpointerup=n=>{if(Sn?.id!==n.pointerId)return;const t=n.clientX-Sn.x,e=n.clientY-Sn.y;if(Sn=void 0,!(Math.abs(e)>Math.max(18,Math.abs(t)))){if(Math.abs(t)>32)qs(t>0?1:-1);else if(Math.abs(t)<14){const i=Be.getBoundingClientRect();qs((On||Js||un>Gr)&&n.clientX-i.left>i.width*.67?-1:1)}}};window.addEventListener("keydown",n=>{if(!(!Me.open||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),n.code!=="Tab")){if(n.code==="Escape"){n.preventDefault(),n.repeat||wc();return}Yn.hidden&&((n.code==="Space"||n.code==="Enter")&&n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible")||(n.preventDefault(),!n.repeat&&(["ArrowLeft","Enter","Space","PageDown"].includes(n.code)&&qs(1),["ArrowRight","PageUp"].includes(n.code)&&qs(-1))))}},!0);function Ga(n,t=!1){if(Me.open)return;const e=t?Math.min(is[n](),Ze[n].pages.length-1)*3:yf(n);e<0||(Ge=n,Gr=t?0:Math.max(0,Math.min(e,is[n]()*3)),un=e,Nn=!t,Ar(),Me.showModal(),Be.focus({preventScroll:!0}))}function Ef(){Me.open||(Nn=!1,Rr("drag"),Me.showModal())}function _d(){return Me.open}const Af={title:"Nissan SKYLINE 2000TURBO RS-X (R30) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_front.JPG",sha256:"e013720883b3e64d6c862b4c0a3491dec9b5593602d71a8580f8e2d2d6725887"},Rf={title:"Nissan SKYLINE 2000TURBO RS-X (R30) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_rear.JPG",sha256:"9111585fcb3e11b346e321a59aa4b3e924e553f3159a376adf52078b5514d533"},Cf={title:"1989-1991 Nissan Skyline GT-R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1989-1991_Nissan_Skyline_GT-R_rear.jpg",sha256:"850e261a640ce7c5284a3b5de2289dc97464c3540e59f41b7f1f22cde3f3e34b"},Pf={title:"1990 Nissan Skyline GT-R front left.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1990_Nissan_Skyline_GT-R_front_left.jpg",sha256:"5f4a495448270327304ec48aa808f570e69144de294a5377c4ec8b484908091c"},Lf={title:"The rearview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"03fe536de82ec45d714cb3da394a4776edd7ae5f2b4433c503b3a3fabfa41329"},If={title:"The frontview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"f92bfc4ef8fd12f889abb4145c7b500ffe160e1213c8bd6405d2d2ff05d98717"},Df={title:"Nissan SKYLINE GTS (R33) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_front.JPG",sha256:"c0c5e76ea19e8533d532358011e95a49c46311306fc3afb3bbf45119e9c4d91b"},Uf={title:"Nissan SKYLINE GTS (R33) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_rear.JPG",sha256:"bd433fea64b9040d76399539ebaffee6c60d7e5be6796dd63374e8cf7066e718"},Nf={title:"Tuned Mazda RX-7 (FD3S) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Tuned_Mazda_RX-7_(FD3S)_front.jpg",sha256:"7aee365a85f2b621a84867e92e91f5ef35573a677747daea3d0fd3fde0fd713f"},kf={title:"Mazda RX-7 (FD3S) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Mazda_RX-7_(FD3S)_rear.JPG",sha256:"bbebb7a75c44912d83eff8000631154b790f1a5337f45146672966e359c7d328"},Ff={title:"The rearview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"9acf2815dcdbd2bc3e58a8ddfd767aa2eeee0ca17b76f55fa04333ce51a748b9"},Of={title:"The frontview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"4141c032dc22208a1b2cd8ac6e844fcc2af55b8d3b67aba7c825f76715202b64"},zf={title:"Honda CIVIC SiR (E-EF9) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_front.jpg",sha256:"7a7f07af2610a017b32e8f96fc0e0c482433c18b67e1a20e43ab88243007ad2b"},Bf={title:"Honda CIVIC SiR (E-EF9) rear.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_rear.jpg",sha256:"3a6910d89a80092bba04d8eb816ea8b947434886e039db5b454e12c8d2c3cbb4"},Gf={title:"1998-2001 Honda Civic Type R.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R.jpg",sha256:"2d1f7e4e27d459e87dd28224614ddde4aff2033c15cb36c55f9115c073fa6c6a"},Hf={title:"1998-2001 Honda Civic Type R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R_rear.jpg",sha256:"a79c027f48ba06dc95a2d21a843a4637bab3e2f7f3a71009885e66431a59097f"},go={r3033:Af,r3034:Rf,gtr0:Cf,gtr11:Pf,skyR2:Lf,skyF2:If,r33F:Df,r33R:Uf,rx7159:Nf,fdR:kf,suR:Ff,suF2:Of,efF:zf,efR:Bf,cvF:Gf,cvR:Hf};const Sc="180",Vf=0,mh=1,Wf=2,xd=1,Xf=2,fi=3,Gi=0,mn=1,sn=2,Fi=0,Bs=1,Ha=2,gh=3,vh=4,qf=5,Qi=100,$f=101,Yf=102,jf=103,Kf=104,Zf=200,Jf=201,Qf=202,tp=203,fl=204,pl=205,ep=206,np=207,ip=208,sp=209,rp=210,ap=211,op=212,lp=213,cp=214,ml=0,gl=1,vl=2,$s=3,_l=4,xl=5,Ml=6,bl=7,Md=0,hp=1,dp=2,Oi=0,up=1,fp=2,pp=3,mp=4,gp=5,vp=6,_p=7,bd=300,Ys=301,js=302,yl=303,wl=304,no=306,En=1e3,ki=1001,Sl=1002,Tn=1003,xp=1004,jr=1005,kn=1006,vo=1007,gi=1008,bi=1009,yd=1010,wd=1011,Cr=1012,Tc=1013,ss=1014,vi=1015,Hr=1016,Ec=1017,Ac=1018,Pr=1020,Sd=35902,Td=35899,Ed=1021,Ad=1022,Fn=1023,Lr=1026,Ir=1027,Rd=1028,Rc=1029,Cd=1030,Cc=1031,Pc=1033,Ra=33776,Ca=33777,Pa=33778,La=33779,Tl=35840,El=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Ll=37496,Il=37808,Dl=37809,Ul=37810,Nl=37811,kl=37812,Fl=37813,Ol=37814,zl=37815,Bl=37816,Gl=37817,Hl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,$l=36494,Yl=36495,jl=36283,Kl=36284,Zl=36285,Jl=36286,Mp=3200,bp=3201,Pd=0,yp=1,Ui="",Ke="srgb",Ks="srgb-linear",Va="linear",ve="srgb",us=7680,_h=519,wp=512,Sp=513,Tp=514,Ld=515,Ep=516,Ap=517,Rp=518,Cp=519,Ql=35044,tc=35048,xh="300 es",ii=2e3,Wa=2001;class Qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mh=1234567;const _r=Math.PI/180,Dr=180/Math.PI;function xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function Lc(n,t){return(n%t+t)%t}function Pp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lp(n,t,e){return n!==t?(e-n)/(t-n):0}function xr(n,t,e){return(1-e)*n+e*t}function Ip(n,t,e,i){return xr(n,t,1-Math.exp(-e*i))}function Dp(n,t=1){return t-Math.abs(Lc(n,t*2)-t)}function Up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function kp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Fp(n,t){return n+Math.random()*(t-n)}function Op(n){return n*(.5-Math.random())}function zp(n){n!==void 0&&(Mh=n);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bp(n){return n*_r}function Gp(n){return n*Dr}function Hp(n){return(n&n-1)===0&&n!==0}function Vp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),p=a((t-i)/2),f=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*p,o*c);break;case"YZY":n.set(l*p,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*p,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qn={DEG2RAD:_r,RAD2DEG:Dr,generateUUID:xi,clamp:re,euclideanModulo:Lc,mapLinear:Pp,inverseLerp:Lp,lerp:xr,damp:Ip,pingpong:Dp,smoothstep:Up,smootherstep:Np,randInt:kp,randFloat:Fp,randFloatSpread:Op,seededRandom:zp,degToRad:Bp,radToDeg:Gp,isPowerOfTwo:Hp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:me,denormalize:Xn};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const p=r[a+0],f=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(d!==g||l!==p||c!==f||h!==v){let m=1-o;const u=l*p+c*f+h*v+d*g,b=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const A=Math.sqrt(y),C=Math.atan2(A,u*b);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}const x=o*b;if(l=l*m+p*x,c=c*m+f*x,h=h*m+v*x,d=d*m+g*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],p=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*d+l*f-c*p,t[e+1]=l*v+h*p+c*d-o*f,t[e+2]=c*v+h*f+o*p-l*d,t[e+3]=h*v-o*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),p=l(i/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*f*v,this._y=c*f*d-p*h*v,this._z=c*h*v+p*f*d,this._w=c*h*d-p*f*v;break;case"YXZ":this._x=p*h*d+c*f*v,this._y=c*f*d-p*h*v,this._z=c*h*v-p*f*d,this._w=c*h*d+p*f*v;break;case"ZXY":this._x=p*h*d-c*f*v,this._y=c*f*d+p*h*v,this._z=c*h*v+p*f*d,this._w=c*h*d-p*f*v;break;case"ZYX":this._x=p*h*d-c*f*v,this._y=c*f*d+p*h*v,this._z=c*h*v-p*f*d,this._w=c*h*d+p*f*v;break;case"YZX":this._x=p*h*d+c*f*v,this._y=c*f*d+p*h*v,this._z=c*h*v-p*f*d,this._w=c*h*d-p*f*v;break;case"XZY":this._x=p*h*d-c*f*v,this._y=c*f*d-p*h*v,this._z=c*h*v+p*f*d,this._w=c*h*d+p*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=i+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new z,bh=new Vr;class ee{constructor(t,e,i,s,r,a,o,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],f=i[5],v=i[8],g=s[0],m=s[3],u=s[6],b=s[1],y=s[4],x=s[7],A=s[2],C=s[5],E=s[8];return r[0]=a*g+o*b+l*A,r[3]=a*m+o*y+l*C,r[6]=a*u+o*x+l*E,r[1]=c*g+h*b+d*A,r[4]=c*m+h*y+d*C,r[7]=c*u+h*x+d*E,r[2]=p*g+f*b+v*A,r[5]=p*m+f*y+v*C,r[8]=p*u+f*x+v*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,f=c*r-a*l,v=e*d+i*p+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xo.makeScale(t,e)),this}rotate(t){return this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xo=new ee;function Id(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qp(){const n=Ur("canvas");return n.style.display="block",n}const yh={};function Nr(n){n in yh||(yh[n]=!0,console.warn(n))}function $p(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const wh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const n={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ks]:{primaries:t,whitePoint:i,transfer:Va,toXYZ:wh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:wh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}const de=Yp();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fs;class jp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fs===void 0&&(fs=Ur("canvas")),fs.width=t.width,fs.height=t.height;const s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ur("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kp=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mo(s[a].image)):r.push(Mo(s[a]))}else r=Mo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Mo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zp=0;const bo=new z;class Xe extends Qs{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=ki,s=ki,r=kn,a=gi,o=Fn,l=bi,c=Xe.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=xi(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=bd;Xe.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],v=l[9],g=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,A=(u+1)/2,C=(h+p)/4,E=(d+g)/4,w=(v+m)/4;return y>x&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=E/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=C/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(d-g)/b,this.z=(p-h)/b,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jp extends Qs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Xe(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ic(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends Jp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Dd extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qp extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wr{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Zr.subVectors(this.max,sr),ps.subVectors(t.a,sr),ms.subVectors(t.b,sr),gs.subVectors(t.c,sr),Si.subVectors(ms,ps),Ti.subVectors(gs,ms),Wi.subVectors(ps,gs);let e=[0,-Si.z,Si.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!yo(e,ps,ms,gs,Zr)||(e=[1,0,0,0,1,0,0,0,1],!yo(e,ps,ms,gs,Zr))?!1:(Jr.crossVectors(Si,Ti),e=[Jr.x,Jr.y,Jr.z],yo(e,ps,ms,gs,Zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new z,new z,new z,new z,new z,new z,new z,new z],Hn=new z,Kr=new Wr,ps=new z,ms=new z,gs=new z,Si=new z,Ti=new z,Wi=new z,sr=new z,Zr=new z,Jr=new z,Xi=new z;function yo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xi.fromArray(n,r);const o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=i.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const tm=new Wr,rr=new z,wo=new z;class io{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(wo)),this.expandByPoint(rr.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const li=new z,So=new z,Qr=new z,Ei=new z,To=new z,ta=new z,Eo=new z;class Ud{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){So.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(So);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=Ei.dot(this.direction),l=-Ei.dot(Qr),c=Ei.lengthSq(),h=Math.abs(1-a*a);let d,p,f,v;if(h>0)if(d=a*l-o,p=a*o-l,v=r*h,d>=0)if(p>=-v)if(p<=v){const g=1/h;d*=g,p*=g,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p<=-v?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=v?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(So).addScaledVector(Qr,p),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);const i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){To.subVectors(e,t),ta.subVectors(i,t),Eo.crossVectors(To,ta);let a=this.direction.dot(Eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);const l=o*this.direction.dot(ta.crossVectors(Ei,ta));if(l<0)return null;const c=o*this.direction.dot(To.cross(Ei));if(c<0||l+c>a)return null;const h=-o*Ei.dot(Eo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,i,s,r,a,o,l,c,h,d,p,f,v,g,m){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,p,f,v,g,m)}set(t,e,i,s,r,a,o,l,c,h,d,p,f,v,g,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=v,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=a*h,f=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+v*c,e[5]=p-g*c,e[9]=-o*l,e[2]=g-p*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,f=l*d,v=c*h,g=c*d;e[0]=p+g*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=g+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,f=l*d,v=c*h,g=c*d;e[0]=p-g*o,e[4]=-a*d,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=g-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,f=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=v*c-f,e[8]=p*c+g,e[1]=l*d,e[5]=g*c+p,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-p*d,e[8]=v*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+v,e[10]=p-g*d}else if(t.order==="XZY"){const p=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+g,e[5]=a*h,e[9]=f*d-v,e[2]=v*d-f,e[6]=o*h,e[10]=g*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,i){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ai.crossVectors(i,xn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ai.crossVectors(i,xn)),Ai.normalize(),ea.crossVectors(xn,Ai),s[0]=Ai.x,s[4]=ea.x,s[8]=xn.x,s[1]=Ai.y,s[5]=ea.y,s[9]=xn.y,s[2]=Ai.z,s[6]=ea.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],f=i[13],v=i[2],g=i[6],m=i[10],u=i[14],b=i[3],y=i[7],x=i[11],A=i[15],C=s[0],E=s[4],w=s[8],_=s[12],M=s[1],S=s[5],R=s[9],T=s[13],P=s[2],D=s[6],k=s[10],H=s[14],F=s[3],X=s[7],Y=s[11],ot=s[15];return r[0]=a*C+o*M+l*P+c*F,r[4]=a*E+o*S+l*D+c*X,r[8]=a*w+o*R+l*k+c*Y,r[12]=a*_+o*T+l*H+c*ot,r[1]=h*C+d*M+p*P+f*F,r[5]=h*E+d*S+p*D+f*X,r[9]=h*w+d*R+p*k+f*Y,r[13]=h*_+d*T+p*H+f*ot,r[2]=v*C+g*M+m*P+u*F,r[6]=v*E+g*S+m*D+u*X,r[10]=v*w+g*R+m*k+u*Y,r[14]=v*_+g*T+m*H+u*ot,r[3]=b*C+y*M+x*P+A*F,r[7]=b*E+y*S+x*D+A*X,r[11]=b*w+y*R+x*k+A*Y,r[15]=b*_+y*T+x*H+A*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],f=t[14],v=t[3],g=t[7],m=t[11],u=t[15];return v*(+r*l*d-s*c*d-r*o*p+i*c*p+s*o*f-i*l*f)+g*(+e*l*f-e*c*p+r*a*p-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+u*(-s*o*h-e*l*d+e*o*p+s*a*d-i*a*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],f=t[11],v=t[12],g=t[13],m=t[14],u=t[15],b=d*m*c-g*p*c+g*l*f-o*m*f-d*l*u+o*p*u,y=v*p*c-h*m*c-v*l*f+a*m*f+h*l*u-a*p*u,x=h*g*c-v*d*c+v*o*f-a*g*f-h*o*u+a*d*u,A=v*d*l-h*g*l-v*o*p+a*g*p+h*o*m-a*d*m,C=e*b+i*y+s*x+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return t[0]=b*E,t[1]=(g*p*r-d*m*r-g*s*f+i*m*f+d*s*u-i*p*u)*E,t[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*u+i*l*u)*E,t[3]=(d*l*r-o*p*r-d*s*c+i*p*c+o*s*f-i*l*f)*E,t[4]=y*E,t[5]=(h*m*r-v*p*r+v*s*f-e*m*f-h*s*u+e*p*u)*E,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*u-e*l*u)*E,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*f+e*l*f)*E,t[8]=x*E,t[9]=(v*d*r-h*g*r-v*i*f+e*g*f+h*i*u-e*d*u)*E,t[10]=(a*g*r-v*o*r+v*i*c-e*g*c-a*i*u+e*o*u)*E,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*E,t[12]=A*E,t[13]=(h*g*s-v*d*s+v*i*p-e*g*p-h*i*m+e*d*m)*E,t[14]=(v*o*s-a*g*s-v*i*l+e*g*l+a*i*m-e*o*m)*E,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*p+e*o*p)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,f=r*h,v=r*d,g=a*h,m=a*d,u=o*d,b=l*c,y=l*h,x=l*d,A=i.x,C=i.y,E=i.z;return s[0]=(1-(g+u))*A,s[1]=(f+x)*A,s[2]=(v-y)*A,s[3]=0,s[4]=(f-x)*C,s[5]=(1-(p+u))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(v+y)*E,s[9]=(m-b)*E,s[10]=(1-(p+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const c=1/r,h=1/a,d=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ii,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s);let v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===ii)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Wa)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s);let v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===ii)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===Wa)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const vs=new z,Vn=new Ae,em=new z(0,0,0),nm=new z(1,1,1),Ai=new z,ea=new z,xn=new z,Th=new Ae,Eh=new Vr;class yi{constructor(t=0,e=0,i=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Nd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let im=0;const Ah=new z,_s=new Vr,ci=new Ae,na=new z,ar=new z,sm=new z,rm=new Vr,Rh=new z(1,0,0),Ch=new z(0,1,0),Ph=new z(0,0,1),Lh={type:"added"},am={type:"removed"},xs={type:"childadded",child:null},Ao={type:"childremoved",child:null};class ln extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new z,e=new yi,i=new Vr,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ee}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ar,na,this.up):ci.lookAt(na,ar,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ci),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ln.DEFAULT_UP=new z(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new z,hi=new z,Ro=new z,di=new z,Ms=new z,bs=new z,Ih=new z,Co=new z,Po=new z,Lo=new z,Io=new Te,Do=new Te,Uo=new Te;class Un{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),hi.subVectors(i,e),Ro.subVectors(t,e);const a=Wn.dot(Wn),o=Wn.dot(hi),l=Wn.dot(Ro),c=hi.dot(hi),h=hi.dot(Ro),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,f=(c*l-o*h)*p,v=(a*h-o*l)*p;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Io.setScalar(0),Do.setScalar(0),Uo.setScalar(0),Io.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,i),Uo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),hi.subVectors(t,e),Wn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Wn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ms.subVectors(s,i),bs.subVectors(r,i),Co.subVectors(t,i);const l=Ms.dot(Co),c=bs.dot(Co);if(l<=0&&c<=0)return e.copy(i);Po.subVectors(t,s);const h=Ms.dot(Po),d=bs.dot(Po);if(h>=0&&d<=h)return e.copy(s);const p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ms,a);Lo.subVectors(t,r);const f=Ms.dot(Lo),v=bs.dot(Lo);if(v>=0&&f<=v)return e.copy(r);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(bs,o);const m=h*v-f*d;if(m<=0&&d-h>=0&&f-v>=0)return Ih.subVectors(r,s),o=(d-h)/(d-h+(f-v)),e.copy(s).addScaledVector(Ih,o);const u=1/(m+g+p);return a=g*u,o=p*u,e.copy(i).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ia={h:0,s:0,l:0};function No(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Lc(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const i=kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return de.workingToColorSpace(en.copy(this),t),Math.round(re(en.r*255,0,255))*65536+Math.round(re(en.g*255,0,255))*256+Math.round(re(en.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(en.copy(this),e);const i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Ke){de.workingToColorSpace(en.copy(this),t);const e=en.r,i=en.g,s=en.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(ia);const i=xr(Ri.h,ia.h,e),s=xr(Ri.s,ia.s,e),r=xr(Ri.l,ia.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new ie;ie.NAMES=kd;let om=0;class rs extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Bs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=pl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fl&&(i.blendSrc=this.blendSrc),this.blendDst!==pl&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class so extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new z,sa=new Ct;let lm=0;class qe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ql,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ql&&(t.usage=this.usage),t}}class Fd extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Od extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class se extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let cm=0;const Pn=new Ae,ko=new ln,ys=new z,Mn=new Wr,or=new Wr,We=new z;class Ee extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?Od:Fd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(Mn.min,or.min),Mn.expandByPoint(We),We.addVectors(Mn.max,or.max),Mn.expandByPoint(We)):(Mn.expandByPoint(or.min),Mn.expandByPoint(or.max))}Mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)We.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),We.add(ys)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new z,l[w]=new z;const c=new z,h=new z,d=new z,p=new Ct,f=new Ct,v=new Ct,g=new z,m=new z;function u(w,_,M){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),p.fromBufferAttribute(r,w),f.fromBufferAttribute(r,_),v.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(p),v.sub(p);const S=1/(f.x*v.y-v.x*f.y);isFinite(S)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(S),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(S),o[w].add(g),o[_].add(g),o[M].add(g),l[w].add(m),l[_].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,_=b.length;w<_;++w){const M=b[w],S=M.start,R=M.count;for(let T=S,P=S+R;T<P;T+=3)u(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const y=new z,x=new z,A=new z,C=new z;function E(w){A.fromBufferAttribute(s,w),C.copy(A);const _=o[w];y.copy(_),y.sub(A.multiplyScalar(A.dot(_))).normalize(),x.crossVectors(C,_);const S=x.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,S)}for(let w=0,_=b.length;w<_;++w){const M=b[w],S=M.start,R=M.count;for(let T=S,P=S+R;T<P;T+=3)E(t.getX(T+0)),E(t.getX(T+1)),E(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let p=0,f=t.count;p<f;p+=3){const v=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let u=0;u<h;u++)p[v++]=c[f++]}return new qe(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dh=new Ae,qi=new Ud,ra=new io,Uh=new z,aa=new z,oa=new z,la=new z,Fo=new z,ca=new z,Nh=new z,ha=new z;class Je extends ln{constructor(t=new Ee,e=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Fo.fromBufferAttribute(d,t),a?ca.addScaledVector(Fo,h):ca.addScaledVector(Fo.sub(e),h))}e.add(ca)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(ra.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ra,Uh)===null||qi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=p.length;v<g;v++){const m=p[v],u=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=y;x<A;x+=3){const C=o.getX(x),E=o.getX(x+1),w=o.getX(x+2);s=da(this,u,t,i,c,h,d,C,E,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,u=g;m<u;m+=3){const b=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=da(this,a,t,i,c,h,d,b,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=p.length;v<g;v++){const m=p[v],u=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=y;x<A;x+=3){const C=x,E=x+1,w=x+2;s=da(this,u,t,i,c,h,d,C,E,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,u=g;m<u;m+=3){const b=m,y=m+1,x=m+2;s=da(this,a,t,i,c,h,d,b,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function hm(n,t,e,i,s,r,a,o){let l;if(t.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;ha.copy(o),ha.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:n}}function da(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,aa),n.getVertexPosition(l,oa),n.getVertexPosition(c,la);const h=hm(n,t,e,i,aa,oa,la,Nh);if(h){const d=new z;Un.getBarycoord(Nh,aa,oa,la,d),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,d,new Ct)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,d,new Ct)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new z,materialIndex:0};Un.getNormal(aa,oa,la,p.normal),h.face=p,h.barycoord=d}return h}class as extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let p=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function v(g,m,u,b,y,x,A,C,E,w,_){const M=x/E,S=A/w,R=x/2,T=A/2,P=C/2,D=E+1,k=w+1;let H=0,F=0;const X=new z;for(let Y=0;Y<k;Y++){const ot=Y*S-T;for(let ut=0;ut<D;ut++){const At=ut*M-R;X[g]=At*b,X[m]=ot*y,X[u]=P,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[u]=C>0?1:-1,h.push(X.x,X.y,X.z),d.push(ut/E),d.push(1-Y/w),H+=1}}for(let Y=0;Y<w;Y++)for(let ot=0;ot<E;ot++){const ut=p+ot+D*Y,At=p+ot+D*(Y+1),Vt=p+(ot+1)+D*(Y+1),et=p+(ot+1)+D*Y;l.push(ut,At,et),l.push(At,Vt,et),F+=6}o.addGroup(f,F,_),f+=F,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=Zs(n[e]);for(const s in i)t[s]=i[s]}return t}function dm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const um={clone:Zs,merge:on};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Bd extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new z,kh=new Ct,Fh=new Ct;class nn extends Bd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Fh),e.subVectors(Fh,kh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Ss=1;class mm extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(ws,Ss,t,e);s.layers=this.layers,this.add(s);const r=new nn(ws,Ss,t,e);r.layers=this.layers,this.add(r);const a=new nn(ws,Ss,t,e);a.layers=this.layers,this.add(a);const o=new nn(ws,Ss,t,e);o.layers=this.layers,this.add(o);const l=new nn(ws,Ss,t,e);l.layers=this.layers,this.add(l);const c=new nn(ws,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Gd extends Xe{constructor(t=[],e=Ys,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gm extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Fi});r.uniforms.tEquirect.value=e;const a=new Je(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=kn),new mm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class xe extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vm={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),u=this._getHandJoint(c,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&p>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class kr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dc extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _m{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new z;class Xa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Uc extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const lr=new z,Es=new z,As=new z,Rs=new Ct,cr=new Ct,Hd=new Ae,ua=new z,hr=new z,fa=new z,Oh=new Ct,zo=new Ct,zh=new Ct;class qa extends ln{constructor(t=new Uc){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _m(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Xa(i,3,0,!1)),Ts.setAttribute("uv",new Xa(i,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;pa(ua.set(-.5,-.5,0),As,a,Es,s,r),pa(hr.set(.5,-.5,0),As,a,Es,s,r),pa(fa.set(.5,.5,0),As,a,Es,s,r),Oh.set(0,0),zo.set(1,0),zh.set(1,1);let o=t.ray.intersectTriangle(ua,hr,fa,!1,lr);if(o===null&&(pa(hr.set(-.5,.5,0),As,a,Es,s,r),zo.set(0,1),o=t.ray.intersectTriangle(ua,fa,hr,!1,lr),o===null))return;const l=t.ray.origin.distanceTo(lr);l<t.near||l>t.far||e.push({distance:l,point:lr.clone(),uv:Un.getInterpolation(lr,ua,hr,fa,Oh,zo,zh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pa(n,t,e,i,s,r){Rs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(cr.x=r*Rs.x-s*Rs.y,cr.y=s*Rs.x+r*Rs.y):cr.copy(Rs),n.copy(t),n.x+=cr.x,n.y+=cr.y,n.applyMatrix4(Hd)}class Vd extends Xe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Tn,h=Tn,d,p){super(null,a,o,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bo=new z,xm=new z,Mm=new ee;class Zi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Bo.subVectors(i,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Bo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new io,bm=new Ct(.5,.5),ma=new z;class Wd{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],f=r[7],v=r[8],g=r[9],m=r[10],u=r[11],b=r[12],y=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,u-v,A-b).normalize(),s[1].setComponents(c+a,f+h,u+v,A+b).normalize(),s[2].setComponents(c+o,f+d,u+g,A+y).normalize(),s[3].setComponents(c-o,f-d,u-g,A-y).normalize(),i)s[4].setComponents(l,p,m,x).normalize(),s[5].setComponents(c-l,f-p,u-m,A-x).normalize();else if(s[4].setComponents(c-l,f-p,u-m,A-x).normalize(),e===ii)s[5].setComponents(c+l,f+p,u+m,A+x).normalize();else if(e===Wa)s[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);const e=bm.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nc extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bh=new Ae,ec=new Ud,ga=new io,va=new z;class kc extends ln{constructor(t=new Ee,e=new Nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Bh.copy(s).invert(),ec.copy(t.ray).applyMatrix4(Bh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let v=p,g=f;v<g;v++){const m=c.getX(v);va.fromBufferAttribute(d,m),Gh(va,m,l,s,t,e,this)}}else{const p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=p,g=f;v<g;v++)va.fromBufferAttribute(d,v),Gh(va,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gh(n,t,e,i,s,r,a){const o=ec.distanceSqToPoint(n);if(o<e){const l=new z;ec.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ym extends Xe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xd extends Xe{constructor(t,e,i=ss,s,r,a,o=Tn,l=Tn,c,h=Lr,d=1){if(h!==Lr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:d};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ic(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qd extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $a extends Ee{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,p=e,f=2*d+p,v=i*2+r,g=s+1,m=new z,u=new z;for(let b=0;b<=v;b++){let y=0,x=0,A=0,C=0;if(b<=i){const _=b/i,M=_*Math.PI/2;x=-h-t*Math.cos(M),A=t*Math.sin(M),C=-t*Math.cos(M),y=_*d}else if(b<=i+r){const _=(b-i)/r;x=-h+_*e,A=t,C=0,y=d+_*p}else{const _=(b-i-r)/i,M=_*Math.PI/2;x=h+t*Math.sin(M),A=t*Math.cos(M),C=t*Math.sin(M),y=d+p+_*d}const E=Math.max(0,Math.min(1,y/f));let w=0;b===0?w=.5/s:b===v&&(w=-.5/s);for(let _=0;_<=s;_++){const M=_/s,S=M*Math.PI*2,R=Math.sin(S),T=Math.cos(S);u.x=-A*T,u.y=x,u.z=A*R,o.push(u.x,u.y,u.z),m.set(-A*T,C,A*R),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+w,E)}if(b>0){const _=(b-1)*g;for(let M=0;M<s;M++){const S=_+M,R=_+M+1,T=b*g+M,P=b*g+M+1;a.push(S,R,T),a.push(R,P,T)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class cn extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new z,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ue extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],p=[],f=[];let v=0;const g=[],m=i/2;let u=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(f,2));function b(){const x=new z,A=new z;let C=0;const E=(e-t)/i;for(let w=0;w<=r;w++){const _=[],M=w/r,S=M*(e-t)+t;for(let R=0;R<=s;R++){const T=R/s,P=T*l+o,D=Math.sin(P),k=Math.cos(P);A.x=S*D,A.y=-M*i+m,A.z=S*k,d.push(A.x,A.y,A.z),x.set(D,E,k).normalize(),p.push(x.x,x.y,x.z),f.push(T,1-M),_.push(v++)}g.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){const M=g[_][w],S=g[_+1][w],R=g[_+1][w+1],T=g[_][w+1];(t>0||_!==0)&&(h.push(M,S,T),C+=3),(e>0||_!==r-1)&&(h.push(S,R,T),C+=3)}c.addGroup(u,C,0),u+=C}function y(x){const A=v,C=new Ct,E=new z;let w=0;const _=x===!0?t:e,M=x===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),v++;const S=v;for(let R=0;R<=s;R++){const P=R/s*l+o,D=Math.cos(P),k=Math.sin(P);E.x=_*k,E.y=m*M,E.z=_*D,d.push(E.x,E.y,E.z),p.push(0,M,0),C.x=D*.5+.5,C.y=k*.5*M+.5,f.push(C.x,C.y),v++}for(let R=0;R<s;R++){const T=A+R,P=S+R;x===!0?h.push(P,P+1,T):h.push(P+1,P,T),w+=3}c.addGroup(u,w,x===!0?1:2),u+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends Ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const y=new z,x=new z,A=new z;for(let C=0;C<e.length;C+=3)f(e[C+0],y),f(e[C+1],x),f(e[C+2],A),l(y,x,A,b)}function l(b,y,x,A){const C=A+1,E=[];for(let w=0;w<=C;w++){E[w]=[];const _=b.clone().lerp(x,w/C),M=y.clone().lerp(x,w/C),S=C-w;for(let R=0;R<=S;R++)R===0&&w===C?E[w][R]=_:E[w][R]=_.clone().lerp(M,R/S)}for(let w=0;w<C;w++)for(let _=0;_<2*(C-w)-1;_++){const M=Math.floor(_/2);_%2===0?(p(E[w][M+1]),p(E[w+1][M]),p(E[w][M])):(p(E[w][M+1]),p(E[w+1][M+1]),p(E[w+1][M]))}}function c(b){const y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const b=new z;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];const x=m(b)/2/Math.PI+.5,A=u(b)/Math.PI+.5;a.push(x,1-A)}v(),d()}function d(){for(let b=0;b<a.length;b+=6){const y=a[b+0],x=a[b+2],A=a[b+4],C=Math.max(y,x,A),E=Math.min(y,x,A);C>.9&&E<.1&&(y<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function f(b,y){const x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function v(){const b=new z,y=new z,x=new z,A=new z,C=new Ct,E=new Ct,w=new Ct;for(let _=0,M=0;_<r.length;_+=9,M+=6){b.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),C.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),w.set(a[M+4],a[M+5]),A.copy(b).add(y).add(x).divideScalar(3);const S=m(A);g(C,M+0,b,S),g(E,M+2,y,S),g(w,M+4,x,S)}}function g(b,y,x,A){A<0&&b.x===1&&(a[y]=b.x-1),x.x===0&&x.z===0&&(a[y]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],p=i[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new z,s=[],r=[],a=[],o=new z,l=new Ae;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $d extends wi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wm extends $d{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,f*=h,s(a,o,p,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const _a=new z,Go=new Oc,Ho=new Oc,Vo=new Oc;class Yd extends wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),c=_a);const d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Go.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,v,g,m),Ho.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,v,g,m),Vo.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Ho.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Vo.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return i.set(Go.calc(l),Ho.calc(l),Vo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hh(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Sm(n,t){const e=1-n;return e*e*t}function Tm(n,t){return 2*(1-n)*n*t}function Em(n,t){return n*n*t}function Mr(n,t,e,i){return Sm(n,t)+Tm(n,e)+Em(n,i)}function Am(n,t){const e=1-n;return e*e*e*t}function Rm(n,t){const e=1-n;return 3*e*e*n*t}function Cm(n,t){return 3*(1-n)*n*n*t}function Pm(n,t){return n*n*n*t}function br(n,t,e,i,s){return Am(n,t)+Rm(n,e)+Cm(n,i)+Pm(n,s)}class Lm extends wi{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Im extends wi{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y),br(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dm extends wi{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Um extends wi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends wi{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jd extends wi{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class km extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Hh(o,l.x,c.x,h.x,d.x),Hh(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}}var Fm=Object.freeze({__proto__:null,ArcCurve:wm,CatmullRomCurve3:Yd,CubicBezierCurve:Lm,CubicBezierCurve3:Im,EllipseCurve:$d,LineCurve:Dm,LineCurve3:Um,QuadraticBezierCurve:Nm,QuadraticBezierCurve3:jd,SplineCurve:km});class ro extends Ee{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,p=new Ct,f=new z,v=new z,g=new z;let m=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,f.x=u*1,f.y=-m,f.z=u*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,f.x=u*1,f.y=-m,f.z=u*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let b=0;b<=e;b++){const y=i+b*h*s,x=Math.sin(y),A=Math.cos(y);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*x,d.y=t[C].y,d.z=t[C].x*A,a.push(d.x,d.y,d.z),p.x=b/e,p.y=C/(t.length-1),o.push(p.x,p.y);const E=l[3*C+0]*x,w=l[3*C+1],_=l[3*C+0]*A;c.push(E,w,_)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){const x=y+b*t.length,A=x,C=x+t.length,E=x+t.length+1,w=x+1;r.push(A,C,w),r.push(E,w,C)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.points,t.segments,t.phiStart,t.phiLength)}}class zc extends Fc{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zc(t.radius,t.detail)}}class os extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,p=e/l,f=[],v=[],g=[],m=[];for(let u=0;u<h;u++){const b=u*p-a;for(let y=0;y<c;y++){const x=y*d-r;v.push(x,-b,0),g.push(0,0,1),m.push(y/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){const y=b+c*u,x=b+c*(u+1),A=b+1+c*(u+1),C=b+1+c*u;f.push(y,x,C),f.push(x,A,C)}this.setIndex(f),this.setAttribute("position",new se(v,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.widthSegments,t.heightSegments)}}class zn extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new z,p=new z,f=[],v=[],g=[],m=[];for(let u=0;u<=i;u++){const b=[],y=u/i;let x=0;u===0&&a===0?x=.5/e:u===i&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const C=A/e;d.x=-t*Math.cos(s+C*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+C*r)*Math.sin(a+y*o),v.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(C+x,1-y),b.push(c++)}h.push(b)}for(let u=0;u<i;u++)for(let b=0;b<e;b++){const y=h[u][b+1],x=h[u][b],A=h[u+1][b],C=h[u+1][b+1];(u!==0||a>0)&&f.push(y,x,C),(u!==i-1||l<Math.PI)&&f.push(x,A,C)}this.setIndex(f),this.setAttribute("position",new se(v,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jn extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new z,d=new z,p=new z;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const g=v/s*r,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(v/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const g=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,u=(s+1)*(f-1)+v,b=(s+1)*f+v;a.push(g,m,b),a.push(m,u,b)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bc extends Ee{constructor(t=new jd(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new z,l=new z,c=new Ct;let h=new z;const d=[],p=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(f,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),u()}function m(y){h=t.getPointAt(y/e,h);const x=a.normals[y],A=a.binormals[y];for(let C=0;C<=s;C++){const E=C/s*Math.PI*2,w=Math.sin(E),_=-Math.cos(E);l.x=_*x.x+w*A.x,l.y=_*x.y+w*A.y,l.z=_*x.z+w*A.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function u(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const A=(s+1)*(y-1)+(x-1),C=(s+1)*y+(x-1),E=(s+1)*y+x,w=(s+1)*(y-1)+x;v.push(A,C,w),v.push(C,E,w)}}function b(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bc(new Fm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Om extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zm extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class gr extends rs{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pd,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Wo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Bm{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){const f=c[d],v=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Gm=new Bm;class Gc{constructor(t){this.manager=t!==void 0?t:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cs=new WeakMap;class Kd extends Gc{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Wo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Cs.get(a);d===void 0&&(d=[],Cs.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=Ur("img");function l(){h(),e&&e(this);const d=Cs.get(this)||[];for(let p=0;p<d.length;p++){const f=d[p];f.onLoad&&f.onLoad(this)}Cs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Wo.remove(`image:${t}`);const p=Cs.get(this)||[];for(let f=0;f<p.length;f++){const v=p[f];v.onError&&v.onError(d)}Cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Fr extends Gc{constructor(t){super(t)}load(t,e,i,s){const r=new Xe,a=new Kd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Hm extends Bd{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vm extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Vh(n,t,e,i){const s=Wm(i);switch(e){case Ed:return n*t;case Rd:return n*t/s.components*s.byteLength;case Rc:return n*t/s.components*s.byteLength;case Cd:return n*t*2/s.components*s.byteLength;case Cc:return n*t*2/s.components*s.byteLength;case Ad:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case Pc:return n*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:case Rl:return Math.max(n,16)*Math.max(t,8)/4;case Tl:case Al:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ql:case $l:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(n){switch(n){case bi:case yd:return{byteLength:1,components:1};case Cr:case wd:case Hr:return{byteLength:2,components:1};case Ec:case Ac:return{byteLength:2,components:4};case ss:case Tc:case vi:return{byteLength:4,components:1};case Sd:case Td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);function Zd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xm(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,v)=>f.start-v.start);let p=0;for(let f=1;f<d.length;f++){const v=d[p],g=d[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,v=d.length;f<v;f++){const g=d[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t1=`#ifdef USE_BATCHING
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
#endif`,e1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",w1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V1=`PhysicalMaterial material;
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
#endif`,W1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,t2=`#define DISTANCE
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,s2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,a2=`uniform vec3 diffuse;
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
}`,o2=`#define LAMBERT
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define MATCAP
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
}`,h2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,u2=`#define NORMAL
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
}`,f2=`#define PHONG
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
}`,p2=`#define PHONG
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
}`,v2=`#define TOON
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
}`,_2=`#define TOON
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
}`,x2=`uniform float size;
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
}`,M2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,w2=`uniform float rotation;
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
}`,S2=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:qm,alphahash_pars_fragment:$m,alphamap_fragment:Ym,alphamap_pars_fragment:jm,alphatest_fragment:Km,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:Qm,batching_pars_vertex:t1,batching_vertex:e1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:a1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:h1,color_fragment:d1,color_pars_fragment:u1,color_pars_vertex:f1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:v1,displacementmap_pars_vertex:_1,displacementmap_vertex:x1,emissivemap_fragment:M1,emissivemap_pars_fragment:b1,colorspace_fragment:y1,colorspace_pars_fragment:w1,envmap_fragment:S1,envmap_common_pars_fragment:T1,envmap_pars_fragment:E1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:R1,fog_vertex:C1,fog_pars_vertex:P1,fog_fragment:L1,fog_pars_fragment:I1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:U1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:k1,lights_pars_begin:F1,lights_toon_fragment:z1,lights_toon_pars_fragment:B1,lights_phong_fragment:G1,lights_phong_pars_fragment:H1,lights_physical_fragment:V1,lights_physical_pars_fragment:W1,lights_fragment_begin:X1,lights_fragment_maps:q1,lights_fragment_end:$1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:j1,logdepthbuf_pars_vertex:K1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:Q1,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:dg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:_g,opaque_fragment:xg,packing:Mg,premultiplied_alpha_fragment:bg,project_vertex:yg,dithering_fragment:wg,dithering_pars_fragment:Sg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Pg,skinbase_vertex:Lg,skinning_pars_vertex:Ig,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:kg,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:zg,transmission_pars_fragment:Bg,uv_pars_fragment:Gg,uv_pars_vertex:Hg,uv_vertex:Vg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:$g,backgroundCube_frag:Yg,cube_vert:jg,cube_frag:Kg,depth_vert:Zg,depth_frag:Jg,distanceRGBA_vert:Qg,distanceRGBA_frag:t2,equirect_vert:e2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:s2,meshbasic_vert:r2,meshbasic_frag:a2,meshlambert_vert:o2,meshlambert_frag:l2,meshmatcap_vert:c2,meshmatcap_frag:h2,meshnormal_vert:d2,meshnormal_frag:u2,meshphong_vert:f2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:v2,meshtoon_frag:_2,points_vert:x2,points_frag:M2,shadow_vert:b2,shadow_frag:y2,sprite_vert:w2,sprite_frag:S2},yt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ei={basic:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:on([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:on([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:on([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:on([yt.points,yt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:on([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:on([yt.common,yt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:on([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:on([yt.sprite,yt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:on([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:on([yt.lights,yt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ei.physical={uniforms:on([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const xa={r:0,b:0,g:0},Yi=new yi,T2=new Ae;function E2(n,t,e,i,s,r,a){const o=new ie(0);let l=r===!0?0:1,c,h,d=null,p=0,f=null;function v(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function g(y){let x=!1;const A=v(y);A===null?u(o,l):A&&A.isColor&&(u(A,1),x=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const A=v(x);A&&(A.isCubeTexture||A.mapping===no)?(h===void 0&&(h=new Je(new as(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Zs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(x.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(Yi)),h.material.toneMapped=de.getTransfer(A.colorSpace)!==ve,(d!==A||p!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,p=A.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Je(new os(2,2),new $e({name:"BackgroundMaterial",uniforms:Zs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=de.getTransfer(A.colorSpace)!==ve,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||p!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,p=A.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,x){y.getRGB(xa,zd(n)),i.buffers.color.setClear(xa.r,xa.g,xa.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(o,l)},render:g,addToRenderList:m,dispose:b}}function A2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(M,S,R,T,P){let D=!1;const k=d(T,R,S);r!==k&&(r=k,c(r.object)),D=f(M,T,R,P),D&&v(M,T,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(M,S,R,T),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,S,R){const T=R.wireframe===!0;let P=i[M.id];P===void 0&&(P={},i[M.id]=P);let D=P[S.id];D===void 0&&(D={},P[S.id]=D);let k=D[T];return k===void 0&&(k=p(l()),D[T]=k),k}function p(M){const S=[],R=[],T=[];for(let P=0;P<e;P++)S[P]=0,R[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:R,attributeDivisors:T,object:M,attributes:{},index:null}}function f(M,S,R,T){const P=r.attributes,D=S.attributes;let k=0;const H=R.getAttributes();for(const F in H)if(H[F].location>=0){const Y=P[F];let ot=D[F];if(ot===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),Y===void 0||Y.attribute!==ot||ot&&Y.data!==ot.data)return!0;k++}return r.attributesNum!==k||r.index!==T}function v(M,S,R,T){const P={},D=S.attributes;let k=0;const H=R.getAttributes();for(const F in H)if(H[F].location>=0){let Y=D[F];Y===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));const ot={};ot.attribute=Y,Y&&Y.data&&(ot.data=Y.data),P[F]=ot,k++}r.attributes=P,r.attributesNum=k,r.index=T}function g(){const M=r.newAttributes;for(let S=0,R=M.length;S<R;S++)M[S]=0}function m(M){u(M,0)}function u(M,S){const R=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;R[M]=1,T[M]===0&&(n.enableVertexAttribArray(M),T[M]=1),P[M]!==S&&(n.vertexAttribDivisor(M,S),P[M]=S)}function b(){const M=r.newAttributes,S=r.enabledAttributes;for(let R=0,T=S.length;R<T;R++)S[R]!==M[R]&&(n.disableVertexAttribArray(R),S[R]=0)}function y(M,S,R,T,P,D,k){k===!0?n.vertexAttribIPointer(M,S,R,P,D):n.vertexAttribPointer(M,S,R,T,P,D)}function x(M,S,R,T){g();const P=T.attributes,D=R.getAttributes(),k=S.defaultAttributeValues;for(const H in D){const F=D[H];if(F.location>=0){let X=P[H];if(X===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){const Y=X.normalized,ot=X.itemSize,ut=t.get(X);if(ut===void 0)continue;const At=ut.buffer,Vt=ut.type,et=ut.bytesPerElement,V=Vt===n.INT||Vt===n.UNSIGNED_INT||X.gpuType===Tc;if(X.isInterleavedBufferAttribute){const Q=X.data,_t=Q.stride,Et=X.offset;if(Q.isInstancedInterleavedBuffer){for(let dt=0;dt<F.locationSize;dt++)u(F.location+dt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<F.locationSize;dt++)m(F.location+dt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let dt=0;dt<F.locationSize;dt++)y(F.location+dt,ot/F.locationSize,Vt,Y,_t*et,(Et+ot/F.locationSize*dt)*et,V)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<F.locationSize;Q++)u(F.location+Q,X.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<F.locationSize;Q++)m(F.location+Q);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Q=0;Q<F.locationSize;Q++)y(F.location+Q,ot/F.locationSize,Vt,Y,ot*et,ot/F.locationSize*Q*et,V)}}else if(k!==void 0){const Y=k[H];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(F.location,Y);break;case 3:n.vertexAttrib3fv(F.location,Y);break;case 4:n.vertexAttrib4fv(F.location,Y);break;default:n.vertexAttrib1fv(F.location,Y)}}}}b()}function A(){w();for(const M in i){const S=i[M];for(const R in S){const T=S[R];for(const P in T)h(T[P].object),delete T[P];delete S[R]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;const S=i[M.id];for(const R in S){const T=S[R];for(const P in T)h(T[P].object),delete T[P];delete S[R]}delete i[M.id]}function E(M){for(const S in i){const R=i[S];if(R[M.id]===void 0)continue;const T=R[M.id];for(const P in T)h(T[P].object),delete T[P];delete R[M.id]}}function w(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function R2(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let v=0;v<d;v++)f+=h[v];e.update(f,i,1)}function l(c,h,d,p){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],p[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*p[g];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function C2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Fn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const w=E===Hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==bi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vi&&!w)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function P2(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Zi,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,y=b*4;let x=u.clippingState||null;l.value=x,x=h(v,p,y,f);for(let A=0;A!==y;++A)x[A]=e[A];u.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,f,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const u=f+g*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,x=f;y!==g;++y,x+=4)a.copy(d[y]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function L2(n){let t=new WeakMap;function e(a,o){return o===yl?a.mapping=Ys:o===wl&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===yl||o===wl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new gm(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Os=4,Wh=[.125,.215,.35,.446,.526,.582],ts=20,Xo=new Hm,Xh=new ie;let qo=null,$o=0,Yo=0,jo=!1;const Ji=(1+Math.sqrt(5))/2,Ps=1/Ji,qh=[new z(-Ji,Ps,0),new z(Ji,Ps,0),new z(-Ps,0,Ji),new z(Ps,0,Ji),new z(0,Ji,-Ps),new z(0,Ji,Ps),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],I2=new z;class $h{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=I2}=r;qo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qo,$o,Yo),this._renderer.xr.enabled=jo,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Hr,format:Fn,colorSpace:Ks,depthBuffer:!1},s=Yh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D2(r)),this._blurMaterial=U2(r,t,e)}return s}_compileMaterial(t){const e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,Xo)}_sceneToCubeUV(t,e,i,s,r){const l=new nn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Xh),d.toneMapping=Oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new so({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new Je(new as,g);let u=!1;const b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,u=!0):(g.color.copy(Xh),u=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;Ma(s,x*A,y>2?A:0,A,A),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ys||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ma(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Xo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qh[(s-r-1)%qh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Je(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);const u=[];let b=0;for(let E=0;E<ts;++E){const w=E/g,_=Math.exp(-w*w/2);u.push(_),E===0?b+=_:E<m&&(b+=2*_)}for(let E=0;E<u.length;E++)u[E]=u[E]/b;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:y}=this;p.dTheta.value=v,p.mipInt.value=y-i;const x=this._sizeLods[s],A=3*x*(s>y-Os?s-y+Os:0),C=4*(this._cubeSize-x);Ma(e,A,C,3*x,2*x),l.setRenderTarget(e),l.render(d,Xo)}}function D2(n){const t=[],e=[],i=[];let s=n;const r=n-Os+1+Wh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Os?l=Wh[a-n+Os-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,v=6,g=3,m=2,u=1,b=new Float32Array(g*v*f),y=new Float32Array(m*v*f),x=new Float32Array(u*v*f);for(let C=0;C<f;C++){const E=C%3*2/3-1,w=C>2?0:-1,_=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];b.set(_,g*v*C),y.set(p,m*v*C);const M=[C,C,C,C,C,C];x.set(M,u*v*C)}const A=new Ee;A.setAttribute("position",new qe(b,g)),A.setAttribute("uv",new qe(y,m)),A.setAttribute("faceIndex",new qe(x,u)),t.push(A),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yh(n,t,e){const i=new ri(n,t,e);return i.texture.mapping=no,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function U2(n,t,e){const i=new Float32Array(ts),s=new z(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function jh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Kh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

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
	`}function N2(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===yl||l===wl,h=l===Ys||l===js;if(c||h){let d=t.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new $h(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new $h(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function k2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function F2(n,t,e,i){const s={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const f in p)t.update(p[f],n.ARRAY_BUFFER)}function c(d){const p=[],f=d.index,v=d.attributes.position;let g=0;if(f!==null){const b=f.array;g=f.version;for(let y=0,x=b.length;y<x;y+=3){const A=b[y+0],C=b[y+1],E=b[y+2];p.push(A,C,C,E,E,A)}}else if(v!==void 0){const b=v.array;g=v.version;for(let y=0,x=b.length/3-1;y<x;y+=3){const A=y+0,C=y+1,E=y+2;p.push(A,C,C,E,E,A)}}else return;const m=new(Id(p)?Od:Fd)(p,1);m.version=g;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){const p=r.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function O2(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),e.update(f,i,1)}function c(p,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,p*a,v),e.update(f,i,v))}function h(p,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,v);let m=0;for(let u=0;u<v;u++)m+=f[u];e.update(m,i,1)}function d(p,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/a,f[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,g,0,v);let u=0;for(let b=0;b<v;b++)u+=f[b]*g[b];e.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function z2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function B2(n,t,e){const i=new WeakMap,s=new Te;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let M=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;p!==void 0&&p.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;v===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*C*4*d),w=new Dd(E,A,C,d);w.type=vi,w.needsUpdate=!0;const _=x*4;for(let S=0;S<d;S++){const R=u[S],T=b[S],P=y[S],D=A*C*4*S;for(let k=0;k<R.count;k++){const H=k*_;v===!0&&(s.fromBufferAttribute(R,k),E[D+H+0]=s.x,E[D+H+1]=s.y,E[D+H+2]=s.z,E[D+H+3]=0),g===!0&&(s.fromBufferAttribute(T,k),E[D+H+4]=s.x,E[D+H+5]=s.y,E[D+H+6]=s.z,E[D+H+7]=0),m===!0&&(s.fromBufferAttribute(P,k),E[D+H+8]=s.x,E[D+H+9]=s.y,E[D+H+10]=s.z,E[D+H+11]=P.itemSize===4?s.w:1)}}p={count:d,texture:w,size:new Ct(A,C)},i.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function G2(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Jd=new Xe,Zh=new Xd(1,1),Qd=new Dd,tu=new Qp,eu=new Gd,Jh=[],Qh=[],t0=new Float32Array(16),e0=new Float32Array(9),n0=new Float32Array(4);function tr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ao(n,t){let e=Qh[t];e===void 0&&(e=new Int32Array(t),Qh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function W2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function X2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function q2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;n0.set(i),n.uniformMatrix2fv(this.addr,!1,n0),Ve(e,i)}}function $2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;e0.set(i),n.uniformMatrix3fv(this.addr,!1,e0),Ve(e,i)}}function Y2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;t0.set(i),n.uniformMatrix4fv(this.addr,!1,t0),Ve(e,i)}}function j2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Z2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function J2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Q2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function iv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zh.compareFunction=Ld,r=Zh):r=Jd,e.setTexture2D(t||r,s)}function sv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tu,s)}function rv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||eu,s)}function av(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qd,s)}function ov(n){switch(n){case 5126:return H2;case 35664:return V2;case 35665:return W2;case 35666:return X2;case 35674:return q2;case 35675:return $2;case 35676:return Y2;case 5124:case 35670:return j2;case 35667:case 35671:return K2;case 35668:case 35672:return Z2;case 35669:case 35673:return J2;case 5125:return Q2;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}function lv(n,t){n.uniform1fv(this.addr,t)}function cv(n,t){const e=tr(t,this.size,2);n.uniform2fv(this.addr,e)}function hv(n,t){const e=tr(t,this.size,3);n.uniform3fv(this.addr,e)}function dv(n,t){const e=tr(t,this.size,4);n.uniform4fv(this.addr,e)}function uv(n,t){const e=tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function fv(n,t){const e=tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pv(n,t){const e=tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mv(n,t){n.uniform1iv(this.addr,t)}function gv(n,t){n.uniform2iv(this.addr,t)}function vv(n,t){n.uniform3iv(this.addr,t)}function _v(n,t){n.uniform4iv(this.addr,t)}function xv(n,t){n.uniform1uiv(this.addr,t)}function Mv(n,t){n.uniform2uiv(this.addr,t)}function bv(n,t){n.uniform3uiv(this.addr,t)}function yv(n,t){n.uniform4uiv(this.addr,t)}function wv(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Jd,r[a])}function Sv(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tu,r[a])}function Tv(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||eu,r[a])}function Ev(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qd,r[a])}function Av(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return dv;case 35674:return uv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return _v;case 5125:return xv;case 36294:return Mv;case 36295:return bv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}class Rv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}}class Cv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Av(e.type)}}class Pv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function i0(n,t){n.seq.push(t),n.map[t.id]=t}function Lv(n,t,e){const i=n.name,s=i.length;for(Ko.lastIndex=0;;){const r=Ko.exec(i),a=Ko.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){i0(e,c===void 0?new Rv(o,n,t):new Cv(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Pv(o),i0(e,d)),e=d}}}class Ia{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function s0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Iv=37297;let Dv=0;function Uv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const r0=new ee;function Nv(n){de._getMatrix(r0,de.workingColorSpace,n);const t=`mat3( ${r0.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function a0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Uv(n.getShaderSource(t),o)}else return r}function kv(n,t){const e=Nv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fv(n,t){let e;switch(t){case up:e="Linear";break;case fp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case vp:e="AgX";break;case _p:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new z;function Ov(){de.getLuminanceCoefficients(ba);const n=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Bv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function vr(n){return n!==""}function o0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function l0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(Hv,Wv)}const Vv=new Map;function Wv(n,t){let e=ne[t];if(e===void 0){const i=Vv.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}const Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(n){return n.replace(Xv,qv)}function qv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function h0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $v(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Yv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case js:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function Kv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Md:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function Zv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jv(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=$v(e),c=Yv(e),h=jv(e),d=Kv(e),p=Zv(e),f=zv(e),v=Bv(r),g=s.createProgram();let m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(vr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(vr).join(`
`),u.length>0&&(u+=`
`)):(m=[h0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),u=[h0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),a=nc(a),a=o0(a,e),a=l0(a,e),o=nc(o),o=o0(o,e),o=l0(o,e),a=c0(a),o=c0(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=b+m+a,x=b+u+o,A=s0(s,s.VERTEX_SHADER,y),C=s0(s,s.FRAGMENT_SHADER,x);s.attachShader(g,A),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(S){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(g)||"",T=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(C)||"",D=R.trim(),k=T.trim(),H=P.trim();let F=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,C);else{const Y=a0(s,A,"vertex"),ot=a0(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+Y+`
`+ot)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||H==="")&&(X=!1);X&&(S.diagnostics={runnable:F,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:u}})}s.deleteShader(A),s.deleteShader(C),w=new Ia(s,g),_=Gv(s,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Iv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}let Qv=0;class t3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new e3(t),e.set(t,i)),i}}class e3{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}}function n3(n,t,e,i,s,r,a){const o=new Nd,l=new t3,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,S,R,T){const P=R.fog,D=T.geometry,k=_.isMeshStandardMaterial?R.environment:null,H=(_.isMeshStandardMaterial?e:t).get(_.envMap||k),F=H&&H.mapping===no?H.image.height:null,X=v[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ot=Y!==void 0?Y.length:0;let ut=0;D.morphAttributes.position!==void 0&&(ut=1),D.morphAttributes.normal!==void 0&&(ut=2),D.morphAttributes.color!==void 0&&(ut=3);let At,Vt,et,V;if(X){const pe=ei[X];At=pe.vertexShader,Vt=pe.fragmentShader}else At=_.vertexShader,Vt=_.fragmentShader,l.update(_),et=l.getVertexShaderID(_),V=l.getFragmentShaderID(_);const Q=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Et=T.isInstancedMesh===!0,dt=T.isBatchedMesh===!0,It=!!_.map,fe=!!_.matcap,O=!!H,le=!!_.aoMap,Jt=!!_.lightMap,Yt=!!_.bumpMap,rt=!!_.normalMap,Rt=!!_.displacementMap,ct=!!_.emissiveMap,Dt=!!_.metalnessMap,te=!!_.roughnessMap,Ot=_.anisotropy>0,N=_.clearcoat>0,L=_.dispersion>0,j=_.iridescence>0,nt=_.sheen>0,it=_.transmission>0,K=Ot&&!!_.anisotropyMap,Tt=N&&!!_.clearcoatMap,mt=N&&!!_.clearcoatNormalMap,Nt=N&&!!_.clearcoatRoughnessMap,Gt=j&&!!_.iridescenceMap,ft=j&&!!_.iridescenceThicknessMap,wt=nt&&!!_.sheenColorMap,$t=nt&&!!_.sheenRoughnessMap,zt=!!_.specularMap,xt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,G=it&&!!_.transmissionMap,pt=it&&!!_.thicknessMap,bt=!!_.gradientMap,Pt=!!_.alphaMap,gt=_.alphaTest>0,lt=!!_.alphaHash,Bt=!!_.extensions;let Qt=Oi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const be={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:Vt,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:V,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:dt,batchingColor:dt&&T._colorsTexture!==null,instancing:Et,instancingColor:Et&&T.instanceColor!==null,instancingMorph:Et&&T.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ks,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:fe,envMap:O,envMapMode:O&&H.mapping,envMapCubeUVHeight:F,aoMap:le,lightMap:Jt,bumpMap:Yt,normalMap:rt,displacementMap:p&&Rt,emissiveMap:ct,normalMapObjectSpace:rt&&_.normalMapType===yp,normalMapTangentSpace:rt&&_.normalMapType===Pd,metalnessMap:Dt,roughnessMap:te,anisotropy:Ot,anisotropyMap:K,clearcoat:N,clearcoatMap:Tt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Nt,dispersion:L,iridescence:j,iridescenceMap:Gt,iridescenceThicknessMap:ft,sheen:nt,sheenColorMap:wt,sheenRoughnessMap:$t,specularMap:zt,specularColorMap:xt,specularIntensityMap:Ht,transmission:it,transmissionMap:G,thicknessMap:pt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===Bs&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:gt,alphaHash:lt,combine:_.combine,mapUv:It&&g(_.map.channel),aoMapUv:le&&g(_.aoMap.channel),lightMapUv:Jt&&g(_.lightMap.channel),bumpMapUv:Yt&&g(_.bumpMap.channel),normalMapUv:rt&&g(_.normalMap.channel),displacementMapUv:Rt&&g(_.displacementMap.channel),emissiveMapUv:ct&&g(_.emissiveMap.channel),metalnessMapUv:Dt&&g(_.metalnessMap.channel),roughnessMapUv:te&&g(_.roughnessMap.channel),anisotropyMapUv:K&&g(_.anisotropyMap.channel),clearcoatMapUv:Tt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:mt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:$t&&g(_.sheenRoughnessMap.channel),specularMapUv:zt&&g(_.specularMap.channel),specularColorMapUv:xt&&g(_.specularColorMap.channel),specularIntensityMapUv:Ht&&g(_.specularIntensityMap.channel),transmissionMapUv:G&&g(_.transmissionMap.channel),thicknessMapUv:pt&&g(_.thicknessMap.channel),alphaMapUv:Pt&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(rt||Ot),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(It||Pt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:T.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function u(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const S in _.defines)M.push(S),M.push(_.defines[S]);return _.isRawShaderMaterial===!1&&(b(M,_),y(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function y(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const M=v[_.type];let S;if(M){const R=ei[M];S=um.clone(R.uniforms)}else S=_.uniforms;return S}function A(_,M){let S;for(let R=0,T=h.length;R<T;R++){const P=h[R];if(P.cacheKey===M){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Jv(n,M,_,r),h.push(S)),S}function C(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:w}}function i3(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function d0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function u0(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,p,f,v,g,m){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=g,u.group=m),t++,u}function o(d,p,f,v,g,m){const u=a(d,p,f,v,g,m);f.transmission>0?i.push(u):f.transparent===!0?s.push(u):e.push(u)}function l(d,p,f,v,g,m){const u=a(d,p,f,v,g,m);f.transmission>0?i.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,p){e.length>1&&e.sort(d||s3),i.length>1&&i.sort(p||d0),s.length>1&&s.sort(p||d0)}function h(){for(let d=t,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function r3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new u0,n.set(i,[a])):s>=r.length?(a=new u0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function a3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ie};break;case"SpotLight":e={position:new z,direction:new z,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function o3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let l3=0;function c3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h3(n){const t=new a3,e=o3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const s=new z,r=new Ae,a=new Ae;function o(c){let h=0,d=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,v=0,g=0,m=0,u=0,b=0,y=0,x=0,A=0,C=0,E=0;c.sort(c3);for(let _=0,M=c.length;_<M;_++){const S=c[_],R=S.color,T=S.intensity,P=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=R.r*T,d+=R.g*T,p+=R.b*T;else if(S.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(S.sh.coefficients[k],T);E++}else if(S.isDirectionalLight){const k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const H=S.shadow,F=e.get(S);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=S.shadow.matrix,b++}i.directional[f]=k,f++}else if(S.isSpotLight){const k=t.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(R).multiplyScalar(T),k.distance=P,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,i.spot[g]=k;const H=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,H.updateMatrices(S),S.castShadow&&C++),i.spotLightMatrix[g]=H.matrix,S.castShadow){const F=e.get(S);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=D,x++}g++}else if(S.isRectAreaLight){const k=t.get(S);k.color.copy(R).multiplyScalar(T),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=k,m++}else if(S.isPointLight){const k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){const H=S.shadow,F=e.get(S);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,i.pointShadow[v]=F,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=S.shadow.matrix,y++}i.point[v]=k,v++}else if(S.isHemisphereLight){const k=t.get(S);k.skyColor.copy(S.color).multiplyScalar(T),k.groundColor.copy(S.groundColor).multiplyScalar(T),i.hemi[u]=k,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;const w=i.hash;(w.directionalLength!==f||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==u||w.numDirectionalShadows!==b||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==A||w.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,w.directionalLength=f,w.pointLength=v,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=u,w.numDirectionalShadows=b,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=A,w.numLightProbes=E,i.version=l3++)}function l(c,h){let d=0,p=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const y=c[u];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function f0(n){const t=new h3(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function d3(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new f0(n),t.set(s,[o])):r>=a.length?(o=new f0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const u3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f3=`uniform sampler2D shadow_pass;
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
}`;function p3(n,t,e){let i=new Wd;const s=new Ct,r=new Ct,a=new Te,o=new Om({depthPacking:bp}),l=new zm,c={},h=e.maxTextureSize,d={[Gi]:mn,[mn]:Gi,[sn]:sn},p=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:u3,fragmentShader:f3}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ee;v.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Je(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let u=this.type;this.render=function(C,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const _=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Fi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const T=u!==fi&&this.type===fi,P=u===fi&&this.type!==fi;for(let D=0,k=C.length;D<k;D++){const H=C[D],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||T===!0||P===!0){const ot=this.type!==fi?{minFilter:Tn,magFilter:Tn}:{};F.map!==null&&F.map.dispose(),F.map=new ri(s.x,s.y,ot),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const Y=F.getViewportCount();for(let ot=0;ot<Y;ot++){const ut=F.getViewport(ot);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),R.viewport(a),F.updateMatrices(H,ot),i=F.getFrustum(),x(E,w,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===fi&&b(F,w),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(_,M,S)};function b(C,E){const w=t.update(g);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ri(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(E,null,w,p,g,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(E,null,w,f,g,null)}function y(C,E,w,_){let M=null;const S=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)M=S;else if(M=w.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const R=M.uuid,T=E.uuid;let P=c[R];P===void 0&&(P={},c[R]=P);let D=P[T];D===void 0&&(D=M.clone(),P[T]=D,E.addEventListener("dispose",A)),M=D}if(M.visible=E.visible,M.wireframe=E.wireframe,_===fi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=n.properties.get(M);R.light=w}return M}function x(C,E,w,_,M){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===fi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const T=t.update(C),P=C.material;if(Array.isArray(P)){const D=T.groups;for(let k=0,H=D.length;k<H;k++){const F=D[k],X=P[F.materialIndex];if(X&&X.visible){const Y=y(C,X,_,M);C.onBeforeShadow(n,C,E,w,T,Y,F),n.renderBufferDirect(w,null,T,Y,C,F),C.onAfterShadow(n,C,E,w,T,Y,F)}}}else if(P.visible){const D=y(C,P,_,M);C.onBeforeShadow(n,C,E,w,T,D,null),n.renderBufferDirect(w,null,T,D,C,null),C.onAfterShadow(n,C,E,w,T,D,null)}}const R=C.children;for(let T=0,P=R.length;T<P;T++)x(R[T],E,w,_,M)}function A(C){C.target.removeEventListener("dispose",A);for(const w in c){const _=c[w],M=C.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const m3={[ml]:gl,[vl]:Ml,[_l]:bl,[$s]:xl,[gl]:ml,[Ml]:vl,[bl]:_l,[xl]:$s};function g3(n,t){function e(){let G=!1;const pt=new Te;let bt=null;const Pt=new Te(0,0,0,0);return{setMask:function(gt){bt!==gt&&!G&&(n.colorMask(gt,gt,gt,gt),bt=gt)},setLocked:function(gt){G=gt},setClear:function(gt,lt,Bt,Qt,be){be===!0&&(gt*=Qt,lt*=Qt,Bt*=Qt),pt.set(gt,lt,Bt,Qt),Pt.equals(pt)===!1&&(n.clearColor(gt,lt,Bt,Qt),Pt.copy(pt))},reset:function(){G=!1,bt=null,Pt.set(-1,0,0,0)}}}function i(){let G=!1,pt=!1,bt=null,Pt=null,gt=null;return{setReversed:function(lt){if(pt!==lt){const Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),pt=lt;const Qt=gt;gt=null,this.setClear(Qt)}},getReversed:function(){return pt},setTest:function(lt){lt?Q(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(lt){bt!==lt&&!G&&(n.depthMask(lt),bt=lt)},setFunc:function(lt){if(pt&&(lt=m3[lt]),Pt!==lt){switch(lt){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=lt}},setLocked:function(lt){G=lt},setClear:function(lt){gt!==lt&&(pt&&(lt=1-lt),n.clearDepth(lt),gt=lt)},reset:function(){G=!1,bt=null,Pt=null,gt=null,pt=!1}}}function s(){let G=!1,pt=null,bt=null,Pt=null,gt=null,lt=null,Bt=null,Qt=null,be=null;return{setTest:function(pe){G||(pe?Q(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(pe){pt!==pe&&!G&&(n.stencilMask(pe),pt=pe)},setFunc:function(pe,ai,ti){(bt!==pe||Pt!==ai||gt!==ti)&&(n.stencilFunc(pe,ai,ti),bt=pe,Pt=ai,gt=ti)},setOp:function(pe,ai,ti){(lt!==pe||Bt!==ai||Qt!==ti)&&(n.stencilOp(pe,ai,ti),lt=pe,Bt=ai,Qt=ti)},setLocked:function(pe){G=pe},setClear:function(pe){be!==pe&&(n.clearStencil(pe),be=pe)},reset:function(){G=!1,pt=null,bt=null,Pt=null,gt=null,lt=null,Bt=null,Qt=null,be=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},p=new WeakMap,f=[],v=null,g=!1,m=null,u=null,b=null,y=null,x=null,A=null,C=null,E=new ie(0,0,0),w=0,_=!1,M=null,S=null,R=null,T=null,P=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,H=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=H>=2);let X=null,Y={};const ot=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),At=new Te().fromArray(ot),Vt=new Te().fromArray(ut);function et(G,pt,bt,Pt){const gt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(G,lt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<bt;Bt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(pt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return lt}const V={};V[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc($s),Yt(!1),rt(mh),Q(n.CULL_FACE),le(Fi);function Q(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function _t(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Et(G,pt){return d[G]!==pt?(n.bindFramebuffer(G,pt),d[G]=pt,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function dt(G,pt){let bt=f,Pt=!1;if(G){bt=p.get(pt),bt===void 0&&(bt=[],p.set(pt,bt));const gt=G.textures;if(bt.length!==gt.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Bt=gt.length;lt<Bt;lt++)bt[lt]=n.COLOR_ATTACHMENT0+lt;bt.length=gt.length,Pt=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(bt)}function It(G){return v!==G?(n.useProgram(G),v=G,!0):!1}const fe={[Qi]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};fe[jf]=n.MIN,fe[Kf]=n.MAX;const O={[Zf]:n.ZERO,[Jf]:n.ONE,[Qf]:n.SRC_COLOR,[fl]:n.SRC_ALPHA,[rp]:n.SRC_ALPHA_SATURATE,[ip]:n.DST_COLOR,[ep]:n.DST_ALPHA,[tp]:n.ONE_MINUS_SRC_COLOR,[pl]:n.ONE_MINUS_SRC_ALPHA,[sp]:n.ONE_MINUS_DST_COLOR,[np]:n.ONE_MINUS_DST_ALPHA,[ap]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[lp]:n.CONSTANT_ALPHA,[cp]:n.ONE_MINUS_CONSTANT_ALPHA};function le(G,pt,bt,Pt,gt,lt,Bt,Qt,be,pe){if(G===Fi){g===!0&&(_t(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),G!==qf){if(G!==m||pe!==_){if((u!==Qi||x!==Qi)&&(n.blendEquation(n.FUNC_ADD),u=Qi,x=Qi),pe)switch(G){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,y=null,A=null,C=null,E.set(0,0,0),w=0,m=G,_=pe}return}gt=gt||pt,lt=lt||bt,Bt=Bt||Pt,(pt!==u||gt!==x)&&(n.blendEquationSeparate(fe[pt],fe[gt]),u=pt,x=gt),(bt!==b||Pt!==y||lt!==A||Bt!==C)&&(n.blendFuncSeparate(O[bt],O[Pt],O[lt],O[Bt]),b=bt,y=Pt,A=lt,C=Bt),(Qt.equals(E)===!1||be!==w)&&(n.blendColor(Qt.r,Qt.g,Qt.b,be),E.copy(Qt),w=be),m=G,_=!1}function Jt(G,pt){G.side===sn?_t(n.CULL_FACE):Q(n.CULL_FACE);let bt=G.side===mn;pt&&(bt=!bt),Yt(bt),G.blending===Bs&&G.transparent===!1?le(Fi):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const Pt=G.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function rt(G){G!==Vf?(Q(n.CULL_FACE),G!==S&&(G===mh?n.cullFace(n.BACK):G===Wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),S=G}function Rt(G){G!==R&&(k&&n.lineWidth(G),R=G)}function ct(G,pt,bt){G?(Q(n.POLYGON_OFFSET_FILL),(T!==pt||P!==bt)&&(n.polygonOffset(pt,bt),T=pt,P=bt)):_t(n.POLYGON_OFFSET_FILL)}function Dt(G){G?Q(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function te(G){G===void 0&&(G=n.TEXTURE0+D-1),X!==G&&(n.activeTexture(G),X=G)}function Ot(G,pt,bt){bt===void 0&&(X===null?bt=n.TEXTURE0+D-1:bt=X);let Pt=Y[bt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Y[bt]=Pt),(Pt.type!==G||Pt.texture!==pt)&&(X!==bt&&(n.activeTexture(bt),X=bt),n.bindTexture(G,pt||V[G]),Pt.type=G,Pt.texture=pt)}function N(){const G=Y[X];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(G){At.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),At.copy(G))}function $t(G){Vt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Vt.copy(G))}function zt(G,pt){let bt=c.get(pt);bt===void 0&&(bt=new WeakMap,c.set(pt,bt));let Pt=bt.get(G);Pt===void 0&&(Pt=n.getUniformBlockIndex(pt,G.name),bt.set(G,Pt))}function xt(G,pt){const Pt=c.get(pt).get(G);l.get(pt)!==Pt&&(n.uniformBlockBinding(pt,Pt,G.__bindingPointIndex),l.set(pt,Pt))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,Y={},d={},p=new WeakMap,f=[],v=null,g=!1,m=null,u=null,b=null,y=null,x=null,A=null,C=null,E=new ie(0,0,0),w=0,_=!1,M=null,S=null,R=null,T=null,P=null,At.set(0,0,n.canvas.width,n.canvas.height),Vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:_t,bindFramebuffer:Et,drawBuffers:dt,useProgram:It,setBlending:le,setMaterial:Jt,setFlipSided:Yt,setCullFace:rt,setLineWidth:Rt,setPolygonOffset:ct,setScissorTest:Dt,activeTexture:te,bindTexture:Ot,unbindTexture:N,compressedTexImage2D:L,compressedTexImage3D:j,texImage2D:Gt,texImage3D:ft,updateUBOMapping:zt,uniformBlockBinding:xt,texStorage2D:mt,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Tt,scissor:wt,viewport:$t,reset:Ht}}function v3(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,L){return f?new OffscreenCanvas(N,L):Ur("canvas")}function g(N,L,j){let nt=1;const it=Ot(N);if((it.width>j||it.height>j)&&(nt=j/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const K=Math.floor(nt*it.width),Tt=Math.floor(nt*it.height);d===void 0&&(d=v(K,Tt));const mt=L?v(K,Tt):d;return mt.width=K,mt.height=Tt,mt.getContext("2d").drawImage(N,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Tt+")."),mt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function m(N){return N.generateMipmaps}function u(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,L,j,nt,it=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K=L;if(L===n.RED&&(j===n.FLOAT&&(K=n.R32F),j===n.HALF_FLOAT&&(K=n.R16F),j===n.UNSIGNED_BYTE&&(K=n.R8)),L===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(K=n.R8UI),j===n.UNSIGNED_SHORT&&(K=n.R16UI),j===n.UNSIGNED_INT&&(K=n.R32UI),j===n.BYTE&&(K=n.R8I),j===n.SHORT&&(K=n.R16I),j===n.INT&&(K=n.R32I)),L===n.RG&&(j===n.FLOAT&&(K=n.RG32F),j===n.HALF_FLOAT&&(K=n.RG16F),j===n.UNSIGNED_BYTE&&(K=n.RG8)),L===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(K=n.RG8UI),j===n.UNSIGNED_SHORT&&(K=n.RG16UI),j===n.UNSIGNED_INT&&(K=n.RG32UI),j===n.BYTE&&(K=n.RG8I),j===n.SHORT&&(K=n.RG16I),j===n.INT&&(K=n.RG32I)),L===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(K=n.RGB8UI),j===n.UNSIGNED_SHORT&&(K=n.RGB16UI),j===n.UNSIGNED_INT&&(K=n.RGB32UI),j===n.BYTE&&(K=n.RGB8I),j===n.SHORT&&(K=n.RGB16I),j===n.INT&&(K=n.RGB32I)),L===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),j===n.UNSIGNED_INT&&(K=n.RGBA32UI),j===n.BYTE&&(K=n.RGBA8I),j===n.SHORT&&(K=n.RGBA16I),j===n.INT&&(K=n.RGBA32I)),L===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),L===n.RGBA){const Tt=it?Va:de.getTransfer(nt);j===n.FLOAT&&(K=n.RGBA32F),j===n.HALF_FLOAT&&(K=n.RGBA16F),j===n.UNSIGNED_BYTE&&(K=Tt===ve?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(N,L){let j;return N?L===null||L===ss||L===Pr?j=n.DEPTH24_STENCIL8:L===vi?j=n.DEPTH32F_STENCIL8:L===Cr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ss||L===Pr?j=n.DEPTH_COMPONENT24:L===vi?j=n.DEPTH_COMPONENT32F:L===Cr&&(j=n.DEPTH_COMPONENT16),j}function A(N,L){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==kn?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function C(N){const L=N.target;L.removeEventListener("dispose",C),w(L),L.isVideoTexture&&h.delete(L)}function E(N){const L=N.target;L.removeEventListener("dispose",E),M(L)}function w(N){const L=i.get(N);if(L.__webglInit===void 0)return;const j=N.source,nt=p.get(j);if(nt){const it=nt[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(N),Object.keys(nt).length===0&&p.delete(j)}i.remove(N)}function _(N){const L=i.get(N);n.deleteTexture(L.__webglTexture);const j=N.source,nt=p.get(j);delete nt[L.__cacheKey],a.memory.textures--}function M(N){const L=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(L.__webglFramebuffer[nt]))for(let it=0;it<L.__webglFramebuffer[nt].length;it++)n.deleteFramebuffer(L.__webglFramebuffer[nt][it]);else n.deleteFramebuffer(L.__webglFramebuffer[nt]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[nt])}else{if(Array.isArray(L.__webglFramebuffer))for(let nt=0;nt<L.__webglFramebuffer.length;nt++)n.deleteFramebuffer(L.__webglFramebuffer[nt]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let nt=0;nt<L.__webglColorRenderbuffer.length;nt++)L.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[nt]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const j=N.textures;for(let nt=0,it=j.length;nt<it;nt++){const K=i.get(j[nt]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(j[nt])}i.remove(N)}let S=0;function R(){S=0}function T(){const N=S;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),S+=1,N}function P(N){const L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function D(N,L){const j=i.get(N);if(N.isVideoTexture&&Dt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){const nt=N.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(j,N,L);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+L)}function k(N,L){const j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){V(j,N,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+L)}function H(N,L){const j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){V(j,N,L);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+L)}function F(N,L){const j=i.get(N);if(N.version>0&&j.__version!==N.version){Q(j,N,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+L)}const X={[En]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},Y={[Tn]:n.NEAREST,[xp]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[vo]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},ot={[wp]:n.NEVER,[Cp]:n.ALWAYS,[Sp]:n.LESS,[Ld]:n.LEQUAL,[Tp]:n.EQUAL,[Rp]:n.GEQUAL,[Ep]:n.GREATER,[Ap]:n.NOTEQUAL};function ut(N,L){if(L.type===vi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===kn||L.magFilter===vo||L.magFilter===jr||L.magFilter===gi||L.minFilter===kn||L.minFilter===vo||L.minFilter===jr||L.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,X[L.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,X[L.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,X[L.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Y[L.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Y[L.minFilter]),L.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,ot[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Tn||L.minFilter!==jr&&L.minFilter!==gi||L.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function At(N,L){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",C));const nt=L.source;let it=p.get(nt);it===void 0&&(it={},p.set(nt,it));const K=P(L);if(K!==N.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),it[K].usedTimes++;const Tt=it[N.__cacheKey];Tt!==void 0&&(it[N.__cacheKey].usedTimes--,Tt.usedTimes===0&&_(L)),N.__cacheKey=K,N.__webglTexture=it[K].texture}return j}function Vt(N,L,j){return Math.floor(Math.floor(N/j)/L)}function et(N,L,j,nt){const K=N.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,j,nt,L.data);else{K.sort((ft,wt)=>ft.start-wt.start);let Tt=0;for(let ft=1;ft<K.length;ft++){const wt=K[Tt],$t=K[ft],zt=wt.start+wt.count,xt=Vt($t.start,L.width,4),Ht=Vt(wt.start,L.width,4);$t.start<=zt+1&&xt===Ht&&Vt($t.start+$t.count-1,L.width,4)===xt?wt.count=Math.max(wt.count,$t.start+$t.count-wt.start):(++Tt,K[Tt]=$t)}K.length=Tt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),Gt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let ft=0,wt=K.length;ft<wt;ft++){const $t=K[ft],zt=Math.floor($t.start/4),xt=Math.ceil($t.count/4),Ht=zt%L.width,G=Math.floor(zt/L.width),pt=xt,bt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Ht,G,pt,bt,j,nt,L.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Gt)}}function V(N,L,j){let nt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(nt=n.TEXTURE_3D);const it=At(N,L),K=L.source;e.bindTexture(nt,N.__webglTexture,n.TEXTURE0+j);const Tt=i.get(K);if(K.version!==Tt.__version||it===!0){e.activeTexture(n.TEXTURE0+j);const mt=de.getPrimaries(de.workingColorSpace),Nt=L.colorSpace===Ui?null:de.getPrimaries(L.colorSpace),Gt=L.colorSpace===Ui||mt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let ft=g(L.image,!1,s.maxTextureSize);ft=te(L,ft);const wt=r.convert(L.format,L.colorSpace),$t=r.convert(L.type);let zt=y(L.internalFormat,wt,$t,L.colorSpace,L.isVideoTexture);ut(nt,L);let xt;const Ht=L.mipmaps,G=L.isVideoTexture!==!0,pt=Tt.__version===void 0||it===!0,bt=K.dataReady,Pt=A(L,ft);if(L.isDepthTexture)zt=x(L.format===Ir,L.type),pt&&(G?e.texStorage2D(n.TEXTURE_2D,1,zt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,zt,ft.width,ft.height,0,wt,$t,null));else if(L.isDataTexture)if(Ht.length>0){G&&pt&&e.texStorage2D(n.TEXTURE_2D,Pt,zt,Ht[0].width,Ht[0].height);for(let gt=0,lt=Ht.length;gt<lt;gt++)xt=Ht[gt],G?bt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,xt.width,xt.height,wt,$t,xt.data):e.texImage2D(n.TEXTURE_2D,gt,zt,xt.width,xt.height,0,wt,$t,xt.data);L.generateMipmaps=!1}else G?(pt&&e.texStorage2D(n.TEXTURE_2D,Pt,zt,ft.width,ft.height),bt&&et(L,ft,wt,$t)):e.texImage2D(n.TEXTURE_2D,0,zt,ft.width,ft.height,0,wt,$t,ft.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){G&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,zt,Ht[0].width,Ht[0].height,ft.depth);for(let gt=0,lt=Ht.length;gt<lt;gt++)if(xt=Ht[gt],L.format!==Fn)if(wt!==null)if(G){if(bt)if(L.layerUpdates.size>0){const Bt=Vh(xt.width,xt.height,L.format,L.type);for(const Qt of L.layerUpdates){const be=xt.data.subarray(Qt*Bt/xt.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Qt,xt.width,xt.height,1,wt,be)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,xt.width,xt.height,ft.depth,wt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,zt,xt.width,xt.height,ft.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,xt.width,xt.height,ft.depth,wt,$t,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,zt,xt.width,xt.height,ft.depth,0,wt,$t,xt.data)}else{G&&pt&&e.texStorage2D(n.TEXTURE_2D,Pt,zt,Ht[0].width,Ht[0].height);for(let gt=0,lt=Ht.length;gt<lt;gt++)xt=Ht[gt],L.format!==Fn?wt!==null?G?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,xt.width,xt.height,wt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,zt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?bt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,xt.width,xt.height,wt,$t,xt.data):e.texImage2D(n.TEXTURE_2D,gt,zt,xt.width,xt.height,0,wt,$t,xt.data)}else if(L.isDataArrayTexture)if(G){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,zt,ft.width,ft.height,ft.depth),bt)if(L.layerUpdates.size>0){const gt=Vh(ft.width,ft.height,L.format,L.type);for(const lt of L.layerUpdates){const Bt=ft.data.subarray(lt*gt/ft.data.BYTES_PER_ELEMENT,(lt+1)*gt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,ft.width,ft.height,1,wt,$t,Bt)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,wt,$t,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ft.width,ft.height,ft.depth,0,wt,$t,ft.data);else if(L.isData3DTexture)G?(pt&&e.texStorage3D(n.TEXTURE_3D,Pt,zt,ft.width,ft.height,ft.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,wt,$t,ft.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ft.width,ft.height,ft.depth,0,wt,$t,ft.data);else if(L.isFramebufferTexture){if(pt)if(G)e.texStorage2D(n.TEXTURE_2D,Pt,zt,ft.width,ft.height);else{let gt=ft.width,lt=ft.height;for(let Bt=0;Bt<Pt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,zt,gt,lt,0,wt,$t,null),gt>>=1,lt>>=1}}else if(Ht.length>0){if(G&&pt){const gt=Ot(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Pt,zt,gt.width,gt.height)}for(let gt=0,lt=Ht.length;gt<lt;gt++)xt=Ht[gt],G?bt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,wt,$t,xt):e.texImage2D(n.TEXTURE_2D,gt,zt,wt,$t,xt);L.generateMipmaps=!1}else if(G){if(pt){const gt=Ot(ft);e.texStorage2D(n.TEXTURE_2D,Pt,zt,gt.width,gt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,$t,ft)}else e.texImage2D(n.TEXTURE_2D,0,zt,wt,$t,ft);m(L)&&u(nt),Tt.__version=K.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Q(N,L,j){if(L.image.length!==6)return;const nt=At(N,L),it=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);const K=i.get(it);if(it.version!==K.__version||nt===!0){e.activeTexture(n.TEXTURE0+j);const Tt=de.getPrimaries(de.workingColorSpace),mt=L.colorSpace===Ui?null:de.getPrimaries(L.colorSpace),Nt=L.colorSpace===Ui||Tt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Gt=L.isCompressedTexture||L.image[0].isCompressedTexture,ft=L.image[0]&&L.image[0].isDataTexture,wt=[];for(let lt=0;lt<6;lt++)!Gt&&!ft?wt[lt]=g(L.image[lt],!0,s.maxCubemapSize):wt[lt]=ft?L.image[lt].image:L.image[lt],wt[lt]=te(L,wt[lt]);const $t=wt[0],zt=r.convert(L.format,L.colorSpace),xt=r.convert(L.type),Ht=y(L.internalFormat,zt,xt,L.colorSpace),G=L.isVideoTexture!==!0,pt=K.__version===void 0||nt===!0,bt=it.dataReady;let Pt=A(L,$t);ut(n.TEXTURE_CUBE_MAP,L);let gt;if(Gt){G&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Ht,$t.width,$t.height);for(let lt=0;lt<6;lt++){gt=wt[lt].mipmaps;for(let Bt=0;Bt<gt.length;Bt++){const Qt=gt[Bt];L.format!==Fn?zt!==null?G?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,0,0,Qt.width,Qt.height,zt,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,Ht,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,0,0,Qt.width,Qt.height,zt,xt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,Ht,Qt.width,Qt.height,0,zt,xt,Qt.data)}}}else{if(gt=L.mipmaps,G&&pt){gt.length>0&&Pt++;const lt=Ot(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Ht,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ft){G?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,wt[lt].width,wt[lt].height,zt,xt,wt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ht,wt[lt].width,wt[lt].height,0,zt,xt,wt[lt].data);for(let Bt=0;Bt<gt.length;Bt++){const be=gt[Bt].image[lt].image;G?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,0,0,be.width,be.height,zt,xt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,Ht,be.width,be.height,0,zt,xt,be.data)}}else{G?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,zt,xt,wt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ht,zt,xt,wt[lt]);for(let Bt=0;Bt<gt.length;Bt++){const Qt=gt[Bt];G?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,0,0,zt,xt,Qt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,Ht,zt,xt,Qt.image[lt])}}}m(L)&&u(n.TEXTURE_CUBE_MAP),K.__version=it.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function _t(N,L,j,nt,it,K){const Tt=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),Nt=y(j.internalFormat,Tt,mt,j.colorSpace),Gt=i.get(L),ft=i.get(j);if(ft.__renderTarget=L,!Gt.__hasExternalTextures){const wt=Math.max(1,L.width>>K),$t=Math.max(1,L.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Nt,wt,$t,L.depth,0,Tt,mt,null):e.texImage2D(it,K,Nt,wt,$t,0,Tt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ct(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,it,ft.__webglTexture,0,Rt(L)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,it,ft.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(N,L,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),L.depthBuffer){const nt=L.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,K=x(L.stencilBuffer,it),Tt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=Rt(L);ct(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,K,L.width,L.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,K,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,K,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,N)}else{const nt=L.textures;for(let it=0;it<nt.length;it++){const K=nt[it],Tt=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),Nt=y(K.internalFormat,Tt,mt,K.colorSpace),Gt=Rt(L);j&&ct(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,Nt,L.width,L.height):ct(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt,Nt,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(N,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(L.depthTexture);nt.__renderTarget=L,(!nt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),D(L.depthTexture,0);const it=nt.__webglTexture,K=Rt(L);if(L.depthTexture.format===Lr)ct(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(L.depthTexture.format===Ir)ct(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function It(N){const L=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==N.depthTexture){const nt=N.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),nt){const it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=nt}if(N.depthTexture&&!L.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const nt=N.texture.mipmaps;nt&&nt.length>0?dt(L.__webglFramebuffer[0],N):dt(L.__webglFramebuffer,N)}else if(j){L.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[nt]),L.__webglDepthbuffer[nt]===void 0)L.__webglDepthbuffer[nt]=n.createRenderbuffer(),Et(L.__webglDepthbuffer[nt],N,!1);else{const it=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else{const nt=N.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),Et(L.__webglDepthbuffer,N,!1);else{const it=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(N,L,j){const nt=i.get(N);L!==void 0&&_t(nt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&It(N)}function O(N){const L=N.texture,j=i.get(N),nt=i.get(L);N.addEventListener("dispose",E);const it=N.textures,K=N.isWebGLCubeRenderTarget===!0,Tt=it.length>1;if(Tt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=L.version,a.memory.textures++),K){j.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(L.mipmaps&&L.mipmaps.length>0){j.__webglFramebuffer[mt]=[];for(let Nt=0;Nt<L.mipmaps.length;Nt++)j.__webglFramebuffer[mt][Nt]=n.createFramebuffer()}else j.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){j.__webglFramebuffer=[];for(let mt=0;mt<L.mipmaps.length;mt++)j.__webglFramebuffer[mt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let mt=0,Nt=it.length;mt<Nt;mt++){const Gt=i.get(it[mt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ct(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const Nt=it[mt];j.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[mt]);const Gt=r.convert(Nt.format,Nt.colorSpace),ft=r.convert(Nt.type),wt=y(Nt.internalFormat,Gt,ft,Nt.colorSpace,N.isXRRenderTarget===!0),$t=Rt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,wt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,j.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(j.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ut(n.TEXTURE_CUBE_MAP,L);for(let mt=0;mt<6;mt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Nt=0;Nt<L.mipmaps.length;Nt++)_t(j.__webglFramebuffer[mt][Nt],N,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt);else _t(j.__webglFramebuffer[mt],N,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(L)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let mt=0,Nt=it.length;mt<Nt;mt++){const Gt=it[mt],ft=i.get(Gt);let wt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,ft.__webglTexture),ut(wt,Gt),_t(j.__webglFramebuffer,N,Gt,n.COLOR_ATTACHMENT0+mt,wt,0),m(Gt)&&u(wt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(mt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),ut(mt,L),L.mipmaps&&L.mipmaps.length>0)for(let Nt=0;Nt<L.mipmaps.length;Nt++)_t(j.__webglFramebuffer[Nt],N,L,n.COLOR_ATTACHMENT0,mt,Nt);else _t(j.__webglFramebuffer,N,L,n.COLOR_ATTACHMENT0,mt,0);m(L)&&u(mt),e.unbindTexture()}N.depthBuffer&&It(N)}function le(N){const L=N.textures;for(let j=0,nt=L.length;j<nt;j++){const it=L[j];if(m(it)){const K=b(N),Tt=i.get(it).__webglTexture;e.bindTexture(K,Tt),u(K),e.unbindTexture()}}}const Jt=[],Yt=[];function rt(N){if(N.samples>0){if(ct(N)===!1){const L=N.textures,j=N.width,nt=N.height;let it=n.COLOR_BUFFER_BIT;const K=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(N),mt=L.length>1;if(mt)for(let Gt=0;Gt<L.length;Gt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const Nt=N.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Gt=0;Gt<L.length;Gt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Gt]);const ft=i.get(L[Gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,j,nt,0,0,j,nt,it,n.NEAREST),l===!0&&(Jt.length=0,Yt.length=0,Jt.push(n.COLOR_ATTACHMENT0+Gt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Jt.push(K),Yt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Gt=0;Gt<L.length;Gt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Gt]);const ft=i.get(L[Gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const L=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Rt(N){return Math.min(s.maxSamples,N.samples)}function ct(N){const L=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Dt(N){const L=a.render.frame;h.get(N)!==L&&(h.set(N,L),N.update())}function te(N,L){const j=N.colorSpace,nt=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Ks&&j!==Ui&&(de.getTransfer(j)===ve?(nt!==Fn||it!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),L}function Ot(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=fe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct}function _3(n,t){function e(i,s=Ui){let r;const a=de.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Td)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yd)return n.BYTE;if(i===wd)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Ad)return n.RGB;if(i===Fn)return n.RGBA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===Rd)return n.RED;if(i===Rc)return n.RED_INTEGER;if(i===Cd)return n.RG;if(i===Cc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Ra||i===Ca||i===Pa||i===La)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===El||i===Al||i===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Pl||i===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Pl)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Il||i===Dl||i===Ul||i===Nl||i===kl||i===Fl||i===Ol||i===zl||i===Bl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===$l||i===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jl||i===Kl||i===Zl||i===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const x3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M3=`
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

}`;class b3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new qd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new $e({vertexShader:x3,fragmentShader:M3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y3 extends Qs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,v=null;const g=typeof XRWebGLBinding<"u",m=new b3,u={},b=e.getContextAttributes();let y=null,x=null;const A=[],C=[],E=new Ct;let w=null;const _=new nn;_.viewport=new Te;const M=new nn;M.viewport=new Te;const S=[_,M],R=new Vm;let T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=A[V];return Q===void 0&&(Q=new Oo,A[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=A[V];return Q===void 0&&(Q=new Oo,A[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=A[V];return Q===void 0&&(Q=new Oo,A[V]=Q),Q.getHandSpace()};function D(V){const Q=C.indexOf(V.inputSource);if(Q===-1)return;const _t=A[Q];_t!==void 0&&(_t.update(V.inputSource,V.frame,c||a),_t.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let V=0;V<A.length;V++){const Q=C[V];Q!==null&&(C[V]=null,A[V].disconnect(Q))}T=null,P=null,m.reset();for(const V in u)delete u[V];t.setRenderTarget(y),f=null,p=null,d=null,s=null,x=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Et=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=b.stencil?Ir:Lr,Et=b.stencil?Pr:ss);const It={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(It),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new ri(p.textureWidth,p.textureHeight,{format:Fn,type:bi,depthTexture:new Xd(p.textureWidth,p.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const _t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ri(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(V){for(let Q=0;Q<V.removed.length;Q++){const _t=V.removed[Q],Et=C.indexOf(_t);Et>=0&&(C[Et]=null,A[Et].disconnect(_t))}for(let Q=0;Q<V.added.length;Q++){const _t=V.added[Q];let Et=C.indexOf(_t);if(Et===-1){for(let It=0;It<A.length;It++)if(It>=C.length){C.push(_t),Et=It;break}else if(C[It]===null){C[It]=_t,Et=It;break}if(Et===-1)break}const dt=A[Et];dt&&dt.connect(_t)}}const F=new z,X=new z;function Y(V,Q,_t){F.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(_t.matrixWorld);const Et=F.distanceTo(X),dt=Q.projectionMatrix.elements,It=_t.projectionMatrix.elements,fe=dt[14]/(dt[10]-1),O=dt[14]/(dt[10]+1),le=(dt[9]+1)/dt[5],Jt=(dt[9]-1)/dt[5],Yt=(dt[8]-1)/dt[0],rt=(It[8]+1)/It[0],Rt=fe*Yt,ct=fe*rt,Dt=Et/(-Yt+rt),te=Dt*-Yt;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(te),V.translateZ(Dt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),dt[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ot=fe+Dt,N=O+Dt,L=Rt-te,j=ct+(Et-te),nt=le*O/N*Ot,it=Jt*O/N*Ot;V.projectionMatrix.makePerspective(L,j,nt,it,Ot,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ot(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Q=V.near,_t=V.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),R.near=M.near=_.near=Q,R.far=M.far=_.far=_t,(T!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),T=R.near,P=R.far),R.layers.mask=V.layers.mask|6,_.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const Et=V.parent,dt=R.cameras;ot(R,Et);for(let It=0;It<dt.length;It++)ot(dt[It],Et);dt.length===2?Y(R,_,M):R.projectionMatrix.copy(_.projectionMatrix),ut(V,R,Et)};function ut(V,Q,_t){_t===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(_t.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Dr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(V){return u[V]};let At=null;function Vt(V,Q){if(h=Q.getViewerPose(c||a),v=Q,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Et=!1;_t.length!==R.cameras.length&&(R.cameras.length=0,Et=!0);for(let O=0;O<_t.length;O++){const le=_t[O];let Jt=null;if(f!==null)Jt=f.getViewport(le);else{const rt=d.getViewSubImage(p,le);Jt=rt.viewport,O===0&&(t.setRenderTargetTextures(x,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(x))}let Yt=S[O];Yt===void 0&&(Yt=new nn,Yt.layers.enable(O),Yt.viewport=new Te,S[O]=Yt),Yt.matrix.fromArray(le.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(le.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),O===0&&(R.matrix.copy(Yt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Et===!0&&R.cameras.push(Yt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const O=d.getDepthInformation(_t[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(dt&&dt.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let O=0;O<_t.length;O++){const le=_t[O].camera;if(le){let Jt=u[le];Jt||(Jt=new qd,u[le]=Jt);const Yt=d.getCameraImage(le);Jt.sourceTexture=Yt}}}}for(let _t=0;_t<A.length;_t++){const Et=C[_t],dt=A[_t];Et!==null&&dt!==void 0&&dt.update(Et,Q,c||a)}At&&At(V,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),v=null}const et=new Zd;et.setAnimationLoop(Vt),this.setAnimationLoop=function(V){At=V},this.dispose=function(){}}}const ji=new yi,w3=new Ae;function S3(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,zd(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,y,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,y):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===mn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===mn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const b=t.get(u),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(w3.makeRotationFromEuler(ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=y*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){const b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T3(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const x=y.program;i.uniformBlockBinding(b,x)}function c(b,y){let x=s[b.id];x===void 0&&(v(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));const A=y.program;i.updateUBOMapping(b,A);const C=t.render.frame;r[b.id]!==C&&(p(b),r[b.id]=C)}function h(b){const y=d();b.__bindingPointIndex=y;const x=n.createBuffer(),A=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const y=s[b.id],x=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,E=x.length;C<E;C++){const w=Array.isArray(x[C])?x[C]:[x[C]];for(let _=0,M=w.length;_<M;_++){const S=w[_];if(f(S,C,_,A)===!0){const R=S.__offset,T=Array.isArray(S.value)?S.value:[S.value];let P=0;for(let D=0;D<T.length;D++){const k=T[D],H=g(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,R+P,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,y,x,A){const C=b.value,E=y+"_"+x;if(A[E]===void 0)return typeof C=="number"||typeof C=="boolean"?A[E]=C:A[E]=C.clone(),!0;{const w=A[E];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return A[E]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function v(b){const y=b.uniforms;let x=0;const A=16;for(let E=0,w=y.length;E<w;E++){const _=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,S=_.length;M<S;M++){const R=_[M],T=Array.isArray(R.value)?R.value:[R.value];for(let P=0,D=T.length;P<D;P++){const k=T[P],H=g(k),F=x%A,X=F%H.boundary,Y=F+X;x+=X,Y!==0&&A-Y<H.storage&&(x+=A-Y),R.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=H.storage}}}const C=x%A;return C>0&&(x+=A-C),b.__size=x,b.__cache={},this}function g(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class E3{constructor(t={}){const{canvas:e=qp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,u=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Ke;let C=0,E=0,w=null,_=-1,M=null;const S=new Te,R=new Te;let T=null;const P=new ie(0);let D=0,k=e.width,H=e.height,F=1,X=null,Y=null;const ot=new Te(0,0,k,H),ut=new Te(0,0,k,H);let At=!1;const Vt=new Wd;let et=!1,V=!1;const Q=new Ae,_t=new z,Et=new Te,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function fe(){return w===null?F:1}let O=i;function le(I,q){return e.getContext(I,q)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){const q="webgl2";if(O=le(q,I),O===null)throw le(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Jt,Yt,rt,Rt,ct,Dt,te,Ot,N,L,j,nt,it,K,Tt,mt,Nt,Gt,ft,wt,$t,zt,xt,Ht;function G(){Jt=new k2(O),Jt.init(),zt=new _3(O,Jt),Yt=new C2(O,Jt,t,zt),rt=new g3(O,Jt),Yt.reversedDepthBuffer&&p&&rt.buffers.depth.setReversed(!0),Rt=new z2(O),ct=new i3,Dt=new v3(O,Jt,rt,ct,Yt,zt,Rt),te=new L2(x),Ot=new N2(x),N=new Xm(O),xt=new A2(O,N),L=new F2(O,N,Rt,xt),j=new G2(O,L,N,Rt),ft=new B2(O,Yt,Dt),mt=new P2(ct),nt=new n3(x,te,Ot,Jt,Yt,xt,mt),it=new S3(x,ct),K=new r3,Tt=new d3(Jt),Gt=new E2(x,te,Ot,rt,j,f,l),Nt=new p3(x,j,Yt),Ht=new T3(O,Rt,Yt,rt),wt=new R2(O,Jt,Rt),$t=new O2(O,Jt,Rt),Rt.programs=nt.programs,x.capabilities=Yt,x.extensions=Jt,x.properties=ct,x.renderLists=K,x.shadowMap=Nt,x.state=rt,x.info=Rt}G();const pt=new y3(x,O);this.xr=pt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=Jt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Jt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I!==void 0&&(F=I,this.setSize(k,H,!1))},this.getSize=function(I){return I.set(k,H)},this.setSize=function(I,q,J=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,H=q,e.width=Math.floor(I*F),e.height=Math.floor(q*F),J===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(k*F,H*F).floor()},this.setDrawingBufferSize=function(I,q,J){k=I,H=q,F=J,e.width=Math.floor(I*J),e.height=Math.floor(q*J),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(S)},this.getViewport=function(I){return I.copy(ot)},this.setViewport=function(I,q,J,tt){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,q,J,tt),rt.viewport(S.copy(ot).multiplyScalar(F).round())},this.getScissor=function(I){return I.copy(ut)},this.setScissor=function(I,q,J,tt){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,q,J,tt),rt.scissor(R.copy(ut).multiplyScalar(F).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(I){rt.setScissorTest(At=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,J=!0){let tt=0;if(I){let $=!1;if(w!==null){const vt=w.texture.format;$=vt===Pc||vt===Cc||vt===Rc}if($){const vt=w.texture.type,St=vt===bi||vt===ss||vt===Cr||vt===Pr||vt===Ec||vt===Ac,kt=Gt.getClearColor(),Lt=Gt.getClearAlpha(),jt=kt.r,Zt=kt.g,Wt=kt.b;St?(v[0]=jt,v[1]=Zt,v[2]=Wt,v[3]=Lt,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=jt,g[1]=Zt,g[2]=Wt,g[3]=Lt,O.clearBufferiv(O.COLOR,0,g))}else tt|=O.COLOR_BUFFER_BIT}q&&(tt|=O.DEPTH_BUFFER_BIT),J&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Gt.dispose(),K.dispose(),Tt.dispose(),ct.dispose(),te.dispose(),Ot.dispose(),j.dispose(),xt.dispose(),Ht.dispose(),nt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ti),pt.removeEventListener("sessionend",th),Hi.stop()};function bt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=Rt.autoReset,q=Nt.enabled,J=Nt.autoUpdate,tt=Nt.needsUpdate,$=Nt.type;G(),Rt.autoReset=I,Nt.enabled=q,Nt.autoUpdate=J,Nt.needsUpdate=tt,Nt.type=$}function gt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){const q=I.target;q.removeEventListener("dispose",lt),Bt(q)}function Bt(I){Qt(I),ct.remove(I)}function Qt(I){const q=ct.get(I).programs;q!==void 0&&(q.forEach(function(J){nt.releaseProgram(J)}),I.isShaderMaterial&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,J,tt,$,vt){q===null&&(q=dt);const St=$.isMesh&&$.matrixWorld.determinant()<0,kt=Lu(I,q,J,tt,$);rt.setMaterial(tt,St);let Lt=J.index,jt=1;if(tt.wireframe===!0){if(Lt=L.getWireframeAttribute(J),Lt===void 0)return;jt=2}const Zt=J.drawRange,Wt=J.attributes.position;let oe=Zt.start*jt,ge=(Zt.start+Zt.count)*jt;vt!==null&&(oe=Math.max(oe,vt.start*jt),ge=Math.min(ge,(vt.start+vt.count)*jt)),Lt!==null?(oe=Math.max(oe,0),ge=Math.min(ge,Lt.count)):Wt!=null&&(oe=Math.max(oe,0),ge=Math.min(ge,Wt.count));const Le=ge-oe;if(Le<0||Le===1/0)return;xt.setup($,tt,kt,J,Lt);let we,_e=wt;if(Lt!==null&&(we=N.get(Lt),_e=$t,_e.setIndex(we)),$.isMesh)tt.wireframe===!0?(rt.setLineWidth(tt.wireframeLinewidth*fe()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if($.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),rt.setLineWidth(Xt*fe()),$.isLineSegments?_e.setMode(O.LINES):$.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else $.isPoints?_e.setMode(O.POINTS):$.isSprite&&_e.setMode(O.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))_e.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Xt=$._multiDrawStarts,Re=$._multiDrawCounts,he=$._multiDrawCount,vn=Lt?N.get(Lt).bytesPerElement:1,ds=ct.get(tt).currentProgram.getUniforms();for(let _n=0;_n<he;_n++)ds.setValue(O,"_gl_DrawID",_n),_e.render(Xt[_n]/vn,Re[_n])}else if($.isInstancedMesh)_e.renderInstances(oe,Le,$.count);else if(J.isInstancedBufferGeometry){const Xt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,Xt);_e.renderInstances(oe,Le,Re)}else _e.render(oe,Le)};function be(I,q,J){I.transparent===!0&&I.side===sn&&I.forceSinglePass===!1?(I.side=mn,I.needsUpdate=!0,Yr(I,q,J),I.side=Gi,I.needsUpdate=!0,Yr(I,q,J),I.side=sn):Yr(I,q,J)}this.compile=function(I,q,J=null){J===null&&(J=I),u=Tt.get(J),u.init(q),y.push(u),J.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),I!==J&&I.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),u.setupLights();const tt=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const vt=$.material;if(vt)if(Array.isArray(vt))for(let St=0;St<vt.length;St++){const kt=vt[St];be(kt,J,$),tt.add(kt)}else be(vt,J,$),tt.add(vt)}),u=y.pop(),tt},this.compileAsync=function(I,q,J=null){const tt=this.compile(I,q,J);return new Promise($=>{function vt(){if(tt.forEach(function(St){ct.get(St).currentProgram.isReady()&&tt.delete(St)}),tt.size===0){$(I);return}setTimeout(vt,10)}Jt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let pe=null;function ai(I){pe&&pe(I)}function ti(){Hi.stop()}function th(){Hi.start()}const Hi=new Zd;Hi.setAnimationLoop(ai),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(I){pe=I,pt.setAnimationLoop(I),I===null?Hi.stop():Hi.start()},pt.addEventListener("sessionstart",ti),pt.addEventListener("sessionend",th),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,q,w),u=Tt.get(I,y.length),u.init(q),y.push(u),Q.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Vt.setFromProjectionMatrix(Q,ii,q.reversedDepth),V=this.localClippingEnabled,et=mt.init(this.clippingPlanes,V),m=K.get(I,b.length),m.init(),b.push(m),pt.enabled===!0&&pt.isPresenting===!0){const vt=x.xr.getDepthSensingMesh();vt!==null&&uo(vt,q,-1/0,x.sortObjects)}uo(I,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(X,Y),It=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,It&&Gt.addToRenderList(m,I),this.info.render.frame++,et===!0&&mt.beginShadows();const J=u.state.shadowsArray;Nt.render(J,I,q),et===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,$=m.transmissive;if(u.setupLights(),q.isArrayCamera){const vt=q.cameras;if($.length>0)for(let St=0,kt=vt.length;St<kt;St++){const Lt=vt[St];nh(tt,$,I,Lt)}It&&Gt.render(I);for(let St=0,kt=vt.length;St<kt;St++){const Lt=vt[St];eh(m,I,Lt,Lt.viewport)}}else $.length>0&&nh(tt,$,I,q),It&&Gt.render(I),eh(m,I,q);w!==null&&E===0&&(Dt.updateMultisampleRenderTarget(w),Dt.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,q),xt.resetDefaultState(),_=-1,M=null,y.pop(),y.length>0?(u=y[y.length-1],et===!0&&mt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function uo(I,q,J,tt){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Vt.intersectsSprite(I)){tt&&Et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Q);const St=j.update(I),kt=I.material;kt.visible&&m.push(I,St,kt,J,Et.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Vt.intersectsObject(I))){const St=j.update(I),kt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Et.copy(I.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Et.copy(St.boundingSphere.center)),Et.applyMatrix4(I.matrixWorld).applyMatrix4(Q)),Array.isArray(kt)){const Lt=St.groups;for(let jt=0,Zt=Lt.length;jt<Zt;jt++){const Wt=Lt[jt],oe=kt[Wt.materialIndex];oe&&oe.visible&&m.push(I,St,oe,J,Et.z,Wt)}}else kt.visible&&m.push(I,St,kt,J,Et.z,null)}}const vt=I.children;for(let St=0,kt=vt.length;St<kt;St++)uo(vt[St],q,J,tt)}function eh(I,q,J,tt){const $=I.opaque,vt=I.transmissive,St=I.transparent;u.setupLightsView(J),et===!0&&mt.setGlobalState(x.clippingPlanes,J),tt&&rt.viewport(S.copy(tt)),$.length>0&&$r($,q,J),vt.length>0&&$r(vt,q,J),St.length>0&&$r(St,q,J),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function nh(I,q,J,tt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[tt.id]===void 0&&(u.state.transmissionRenderTarget[tt.id]=new ri(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Hr:bi,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const vt=u.state.transmissionRenderTarget[tt.id],St=tt.viewport||S;vt.setSize(St.z*x.transmissionResolutionScale,St.w*x.transmissionResolutionScale);const kt=x.getRenderTarget(),Lt=x.getActiveCubeFace(),jt=x.getActiveMipmapLevel();x.setRenderTarget(vt),x.getClearColor(P),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),It&&Gt.render(J);const Zt=x.toneMapping;x.toneMapping=Oi;const Wt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),u.setupLightsView(tt),et===!0&&mt.setGlobalState(x.clippingPlanes,tt),$r(I,J,tt),Dt.updateMultisampleRenderTarget(vt),Dt.updateRenderTargetMipmap(vt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ge=0,Le=q.length;ge<Le;ge++){const we=q[ge],_e=we.object,Xt=we.geometry,Re=we.material,he=we.group;if(Re.side===sn&&_e.layers.test(tt.layers)){const vn=Re.side;Re.side=mn,Re.needsUpdate=!0,ih(_e,J,tt,Xt,Re,he),Re.side=vn,Re.needsUpdate=!0,oe=!0}}oe===!0&&(Dt.updateMultisampleRenderTarget(vt),Dt.updateRenderTargetMipmap(vt))}x.setRenderTarget(kt,Lt,jt),x.setClearColor(P,D),Wt!==void 0&&(tt.viewport=Wt),x.toneMapping=Zt}function $r(I,q,J){const tt=q.isScene===!0?q.overrideMaterial:null;for(let $=0,vt=I.length;$<vt;$++){const St=I[$],kt=St.object,Lt=St.geometry,jt=St.group;let Zt=St.material;Zt.allowOverride===!0&&tt!==null&&(Zt=tt),kt.layers.test(J.layers)&&ih(kt,q,J,Lt,Zt,jt)}}function ih(I,q,J,tt,$,vt){I.onBeforeRender(x,q,J,tt,$,vt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(x,q,J,tt,I,vt),$.transparent===!0&&$.side===sn&&$.forceSinglePass===!1?($.side=mn,$.needsUpdate=!0,x.renderBufferDirect(J,q,tt,$,I,vt),$.side=Gi,$.needsUpdate=!0,x.renderBufferDirect(J,q,tt,$,I,vt),$.side=sn):x.renderBufferDirect(J,q,tt,$,I,vt),I.onAfterRender(x,q,J,tt,$,vt)}function Yr(I,q,J){q.isScene!==!0&&(q=dt);const tt=ct.get(I),$=u.state.lights,vt=u.state.shadowsArray,St=$.state.version,kt=nt.getParameters(I,$.state,vt,q,J),Lt=nt.getProgramCacheKey(kt);let jt=tt.programs;tt.environment=I.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(I.isMeshStandardMaterial?Ot:te).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,jt===void 0&&(I.addEventListener("dispose",lt),jt=new Map,tt.programs=jt);let Zt=jt.get(Lt);if(Zt!==void 0){if(tt.currentProgram===Zt&&tt.lightsStateVersion===St)return rh(I,kt),Zt}else kt.uniforms=nt.getUniforms(I),I.onBeforeCompile(kt,x),Zt=nt.acquireProgram(kt,Lt),jt.set(Lt,Zt),tt.uniforms=kt.uniforms;const Wt=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Wt.clippingPlanes=mt.uniform),rh(I,kt),tt.needsLights=Du(I),tt.lightsStateVersion=St,tt.needsLights&&(Wt.ambientLightColor.value=$.state.ambient,Wt.lightProbe.value=$.state.probe,Wt.directionalLights.value=$.state.directional,Wt.directionalLightShadows.value=$.state.directionalShadow,Wt.spotLights.value=$.state.spot,Wt.spotLightShadows.value=$.state.spotShadow,Wt.rectAreaLights.value=$.state.rectArea,Wt.ltc_1.value=$.state.rectAreaLTC1,Wt.ltc_2.value=$.state.rectAreaLTC2,Wt.pointLights.value=$.state.point,Wt.pointLightShadows.value=$.state.pointShadow,Wt.hemisphereLights.value=$.state.hemi,Wt.directionalShadowMap.value=$.state.directionalShadowMap,Wt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Wt.spotShadowMap.value=$.state.spotShadowMap,Wt.spotLightMatrix.value=$.state.spotLightMatrix,Wt.spotLightMap.value=$.state.spotLightMap,Wt.pointShadowMap.value=$.state.pointShadowMap,Wt.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.currentProgram=Zt,tt.uniformsList=null,Zt}function sh(I){if(I.uniformsList===null){const q=I.currentProgram.getUniforms();I.uniformsList=Ia.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function rh(I,q){const J=ct.get(I);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function Lu(I,q,J,tt,$){q.isScene!==!0&&(q=dt),Dt.resetTextureUnits();const vt=q.fog,St=tt.isMeshStandardMaterial?q.environment:null,kt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ks,Lt=(tt.isMeshStandardMaterial?Ot:te).get(tt.envMap||St),jt=tt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Wt=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,ge=!!J.morphAttributes.color;let Le=Oi;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Le=x.toneMapping);const we=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_e=we!==void 0?we.length:0,Xt=ct.get(tt),Re=u.state.lights;if(et===!0&&(V===!0||I!==M)){const rn=I===M&&tt.id===_;mt.setState(tt,I,rn)}let he=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Re.state.version||Xt.outputColorSpace!==kt||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==Lt||tt.fog===!0&&Xt.fog!==vt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==mt.numPlanes||Xt.numIntersection!==mt.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Wt||Xt.morphNormals!==oe||Xt.morphColors!==ge||Xt.toneMapping!==Le||Xt.morphTargetsCount!==_e)&&(he=!0):(he=!0,Xt.__version=tt.version);let vn=Xt.currentProgram;he===!0&&(vn=Yr(tt,q,$));let ds=!1,_n=!1,nr=!1;const Ce=vn.getUniforms(),Rn=Xt.uniforms;if(rt.useProgram(vn.program)&&(ds=!0,_n=!0,nr=!0),tt.id!==_&&(_=tt.id,_n=!0),ds||M!==I){rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ce.setValue(O,"projectionMatrix",I.projectionMatrix),Ce.setValue(O,"viewMatrix",I.matrixWorldInverse);const dn=Ce.map.cameraPosition;dn!==void 0&&dn.setValue(O,_t.setFromMatrixPosition(I.matrixWorld)),Yt.logarithmicDepthBuffer&&Ce.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ce.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,_n=!0,nr=!0)}if($.isSkinnedMesh){Ce.setOptional(O,$,"bindMatrix"),Ce.setOptional(O,$,"bindMatrixInverse");const rn=$.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ce.setValue(O,"boneTexture",rn.boneTexture,Dt))}$.isBatchedMesh&&(Ce.setOptional(O,$,"batchingTexture"),Ce.setValue(O,"batchingTexture",$._matricesTexture,Dt),Ce.setOptional(O,$,"batchingIdTexture"),Ce.setValue(O,"batchingIdTexture",$._indirectTexture,Dt),Ce.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&Ce.setValue(O,"batchingColorTexture",$._colorsTexture,Dt));const Cn=J.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ft.update($,J,vn),(_n||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,Ce.setValue(O,"receiveShadow",$.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Rn.envMap.value=Lt,Rn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&q.environment!==null&&(Rn.envMapIntensity.value=q.environmentIntensity),_n&&(Ce.setValue(O,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&Iu(Rn,nr),vt&&tt.fog===!0&&it.refreshFogUniforms(Rn,vt),it.refreshMaterialUniforms(Rn,tt,F,H,u.state.transmissionRenderTarget[I.id]),Ia.upload(O,sh(Xt),Rn,Dt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ia.upload(O,sh(Xt),Rn,Dt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ce.setValue(O,"center",$.center),Ce.setValue(O,"modelViewMatrix",$.modelViewMatrix),Ce.setValue(O,"normalMatrix",$.normalMatrix),Ce.setValue(O,"modelMatrix",$.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const rn=tt.uniformsGroups;for(let dn=0,fo=rn.length;dn<fo;dn++){const Vi=rn[dn];Ht.update(Vi,vn),Ht.bind(Vi,vn)}}return vn}function Iu(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function Du(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,q,J){const tt=ct.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ct.get(I.texture).__webglTexture=q,ct.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:J,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){const J=ct.get(I);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0};const Uu=O.createFramebuffer();this.setRenderTarget=function(I,q=0,J=0){w=I,C=q,E=J;let tt=!0,$=null,vt=!1,St=!1;if(I){const Lt=ct.get(I);if(Lt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(O.FRAMEBUFFER,null),tt=!1;else if(Lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(I);else if(Lt.__hasExternalTextures)Dt.rebindTextures(I,ct.get(I.texture).__webglTexture,ct.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Wt=I.depthTexture;if(Lt.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(I.width!==Wt.image.width||I.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(I)}}const jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(St=!0);const Zt=ct.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?$=Zt[q][J]:$=Zt[q],vt=!0):I.samples>0&&Dt.useMultisampledRTT(I)===!1?$=ct.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?$=Zt[J]:$=Zt,S.copy(I.viewport),R.copy(I.scissor),T=I.scissorTest}else S.copy(ot).multiplyScalar(F).floor(),R.copy(ut).multiplyScalar(F).floor(),T=At;if(J!==0&&($=Uu),rt.bindFramebuffer(O.FRAMEBUFFER,$)&&tt&&rt.drawBuffers(I,$),rt.viewport(S),rt.scissor(R),rt.setScissorTest(T),vt){const Lt=ct.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,J)}else if(St){const Lt=q;for(let jt=0;jt<I.textures.length;jt++){const Zt=ct.get(I.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,Zt.__webglTexture,J,Lt)}}else if(I!==null&&J!==0){const Lt=ct.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(I,q,J,tt,$,vt,St,kt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){rt.bindFramebuffer(O.FRAMEBUFFER,Lt);try{const jt=I.textures[kt],Zt=jt.format,Wt=jt.type;if(!Yt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-tt&&J>=0&&J<=I.height-$&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+kt),O.readPixels(q,J,tt,$,zt.convert(Zt),zt.convert(Wt),vt))}finally{const jt=w!==null?ct.get(w).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(I,q,J,tt,$,vt,St,kt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt)if(q>=0&&q<=I.width-tt&&J>=0&&J<=I.height-$){rt.bindFramebuffer(O.FRAMEBUFFER,Lt);const jt=I.textures[kt],Zt=jt.format,Wt=jt.type;if(!Yt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+kt),O.readPixels(q,J,tt,$,zt.convert(Zt),zt.convert(Wt),0);const ge=w!==null?ct.get(w).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,ge);const Le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $p(O,Le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.deleteBuffer(oe),O.deleteSync(Le),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,J=0){const tt=Math.pow(2,-J),$=Math.floor(I.image.width*tt),vt=Math.floor(I.image.height*tt),St=q!==null?q.x:0,kt=q!==null?q.y:0;Dt.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,St,kt,$,vt),rt.unbindTexture()};const Nu=O.createFramebuffer(),ku=O.createFramebuffer();this.copyTextureToTexture=function(I,q,J=null,tt=null,$=0,vt=null){vt===null&&($!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=$,$=0):vt=0);let St,kt,Lt,jt,Zt,Wt,oe,ge,Le;const we=I.isCompressedTexture?I.mipmaps[vt]:I.image;if(J!==null)St=J.max.x-J.min.x,kt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,jt=J.min.x,Zt=J.min.y,Wt=J.isBox3?J.min.z:0;else{const Cn=Math.pow(2,-$);St=Math.floor(we.width*Cn),kt=Math.floor(we.height*Cn),I.isDataArrayTexture?Lt=we.depth:I.isData3DTexture?Lt=Math.floor(we.depth*Cn):Lt=1,jt=0,Zt=0,Wt=0}tt!==null?(oe=tt.x,ge=tt.y,Le=tt.z):(oe=0,ge=0,Le=0);const _e=zt.convert(q.format),Xt=zt.convert(q.type);let Re;q.isData3DTexture?(Dt.setTexture3D(q,0),Re=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Dt.setTexture2DArray(q,0),Re=O.TEXTURE_2D_ARRAY):(Dt.setTexture2D(q,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);const he=O.getParameter(O.UNPACK_ROW_LENGTH),vn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ds=O.getParameter(O.UNPACK_SKIP_PIXELS),_n=O.getParameter(O.UNPACK_SKIP_ROWS),nr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);const Ce=I.isDataArrayTexture||I.isData3DTexture,Rn=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){const Cn=ct.get(I),rn=ct.get(q),dn=ct.get(Cn.__renderTarget),fo=ct.get(rn.__renderTarget);rt.bindFramebuffer(O.READ_FRAMEBUFFER,dn.__webglFramebuffer),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,fo.__webglFramebuffer);for(let Vi=0;Vi<Lt;Vi++)Ce&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.get(I).__webglTexture,$,Wt+Vi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.get(q).__webglTexture,vt,Le+Vi)),O.blitFramebuffer(jt,Zt,St,kt,oe,ge,St,kt,O.DEPTH_BUFFER_BIT,O.NEAREST);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||ct.has(I)){const Cn=ct.get(I),rn=ct.get(q);rt.bindFramebuffer(O.READ_FRAMEBUFFER,Nu),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ku);for(let dn=0;dn<Lt;dn++)Ce?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Cn.__webglTexture,$,Wt+dn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Cn.__webglTexture,$),Rn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,vt,Le+dn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,vt),$!==0?O.blitFramebuffer(jt,Zt,St,kt,oe,ge,St,kt,O.COLOR_BUFFER_BIT,O.NEAREST):Rn?O.copyTexSubImage3D(Re,vt,oe,ge,Le+dn,jt,Zt,St,kt):O.copyTexSubImage2D(Re,vt,oe,ge,jt,Zt,St,kt);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rn?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Re,vt,oe,ge,Le,St,kt,Lt,_e,Xt,we.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,vt,oe,ge,Le,St,kt,Lt,_e,we.data):O.texSubImage3D(Re,vt,oe,ge,Le,St,kt,Lt,_e,Xt,we):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,oe,ge,St,kt,_e,Xt,we.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,oe,ge,we.width,we.height,_e,we.data):O.texSubImage2D(O.TEXTURE_2D,vt,oe,ge,St,kt,_e,Xt,we);O.pixelStorei(O.UNPACK_ROW_LENGTH,he),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,vn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ds),O.pixelStorei(O.UNPACK_SKIP_ROWS,_n),O.pixelStorei(O.UNPACK_SKIP_IMAGES,nr),vt===0&&q.generateMipmaps&&O.generateMipmap(Re),rt.unbindTexture()},this.initRenderTarget=function(I){ct.get(I).__webglFramebuffer===void 0&&Dt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Dt.setTextureCube(I,0):I.isData3DTexture?Dt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Dt.setTexture2DArray(I,0):Dt.setTexture2D(I,0),rt.unbindTexture()},this.resetState=function(){C=0,E=0,w=null,rt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function A3(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ee;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let p=0;p<n.length;++p){const f=n[p].index;for(let v=0;v<f.count;++v)d.push(f.getX(v)+h);h+=n[p].attributes.position.count}l.setIndex(d)}for(const h in r){const d=p0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){const f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][p]);const v=p0(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function p0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new qe(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let p=0,f=h.count;p<f;p++)for(let v=0;v<e;v++){const g=h.getComponent(p,v);o.setComponent(p+d,v,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const dr=new z;function Ln(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;dr.copy(t),dr[i]=0,dr.normalize();const c=.5*a/(a+o),h=1-dr.angleTo(n)/l;return Math.sign(dr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Vc extends as{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new z,c=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,v=d.length/6,g=new z,m=.5/a;for(let u=0,b=0;u<d.length;u+=3,b+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*r,d[u+1]=h.y*Math.sign(l.y)+c.y*r,d[u+2]=h.z*Math.sign(l.z)+c.z*r,p[u+0]=c.x,p[u+1]=c.y,p[u+2]=c.z,Math.floor(u/v)){case 0:g.set(1,0,0),f[b+0]=Ln(g,c,"z","y",r,i),f[b+1]=1-Ln(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[b+0]=1-Ln(g,c,"z","y",r,i),f[b+1]=1-Ln(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[b+0]=1-Ln(g,c,"x","z",r,t),f[b+1]=Ln(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[b+0]=1-Ln(g,c,"x","z",r,t),f[b+1]=1-Ln(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[b+0]=1-Ln(g,c,"x","y",r,t),f[b+1]=1-Ln(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[b+0]=Ln(g,c,"x","y",r,t),f[b+1]=1-Ln(g,c,"y","x",r,e);break}}static fromJSON(t){return new Vc(t.width,t.height,t.depth,t.segments,t.radius)}}function ue(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new ym(i);return s.colorSpace=Ke,s.anisotropy=4,s}function Ft(n,t){return new so({color:n,map:t||null,side:sn})}function Ut(n,t,e,i=0,s=0,r=0){const a=new Je(t,e);return n.add(a),a.position.set(i,s,r),a}function W(n,t,e,i,s,r,a,o,l=0){return Ut(n,l?new Vc(r,a,o,2,l):new as(r,a,o),t,e,i,s)}function Pe(n,t,e,i,s,r,a){return Ut(n,new os(r,a),t,e,i,s)}function Bn(n){const t=new Map;for(const e of[...n.children]){if(!(e instanceof Je))continue;const i=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new se(new Float32Array(2*s.attributes.position.count),2)),i.push(s),t.set(e.material,i),n.remove(e)}t.forEach((e,i)=>{const s=A3(e);Ut(n,s,i);for(const r of e)r.dispose()})}const R3=ue(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function Ne(n,t,e,i,s,r,a,o=1){const l=new qa(new Uc({map:R3,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:Ha}));return l.position.set(e,i,s),l.scale.set(r,a,1),n.add(l),l}function Wc(){const n=new Uint8Array(1048576);let t=877;for(let i=0;i<n.length;i++)t=Math.imul(t,1664525)+1013904223|0,n[i]=t>>>24;const e=new Vd(n,512,512,Fn);return e.wrapS=e.wrapT=En,e.magFilter=kn,e.minFilter=gi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const Xc=new Fr().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Xc.wrapS=En;const nu=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,Z=(n,t,e)=>n+(t-n)*e,Ie=(n,t,e)=>qn.smoothstep(e,n,t);function iu(n,t,e){return[Z(n[0],t[0],e),Z(n[1],t[1],e),Z(n[2],t[2],e)]}function Mt(n,t=0,e=0,i=0){return[n[0]+t,n[1]+e,n[2]+i]}function Se(n){const t=n.slice(1).map(([i,s],r)=>(s-n[r][1])/(i-n[r][0])),e=n.map((i,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return i=>{const s=n.findIndex(h=>h[0]>=i);if(s<1)return n[s===0?0:n.length-1][1];const[r,a]=n[s-1],[o,l]=n[s],c=(i-r)/(o-r);return Z(a,l,c*c*(3-2*c))+(o-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function st(n,t,e,i,s){const r=[],a=[],o=[];for(let c=0;c<=i;c++)for(let h=0;h<=e;h++){const d=h/e,p=c/i;if(r.push(...s(d,p)),a.push(d,p),h<e&&c<i){const f=c*(e+1)+h,v=f+e+1;o.push(f,f+1,v,v,f+1,v+1)}}const l=new Ee;return l.setAttribute("position",new se(r,3)),l.setAttribute("uv",new se(a,2)),l.setIndex(o),l.computeVertexNormals(),Ut(n,l,t)}function ht(n,t,e,i,s){const r=new Yd(Array.from({length:e+1},(a,o)=>new z(...s(o/e))));Ut(n,new Bc(r,e,i,4,!1),t)}function C3(){const t=new Uint8Array(262144);for(let r=0;r<t.length;r+=4)t[r]=t[r+1]=128,t[r+3]=255;let e=1211;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<1250;r++){const a=i()*256,o=i()*256,l=.63+2.57*i()**4,c=1+.6*i();for(let h=Math.floor(o-l*c);h<=o+l*c;h++)for(let d=Math.floor(a-l);d<=a+l;d++){const p=(d-a)/l,f=(h-o)/(l*c),v=p*p+f*f;if(v>=1)continue;const g=4*((d&255)+256*(h&255));t[g]=128+p*126,t[g+1]=128+f*126,t[g+2]=Math.min(255,(1-v)*650)}}const s=new Vd(t,256,256);return s.wrapS=s.wrapT=En,s.minFilter=gi,s.magFilter=kn,s.generateMipmaps=!0,s.needsUpdate=!0,s}let m0;function Ls(n,t,e){const i=e==="glass"||e==="windshield";return new $e({side:sn,uniforms:{garage:{value:Xc},studio:{value:!1},wetness:{value:0},travel:{value:0},scenery:{value:0},drops:{value:m0??(m0=C3())},base:{value:new ie(n)},city:{value:t}},defines:{IS_GLASS:Number(i),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      uniform float wetness,travel,scenery;
      uniform sampler2D drops;
      #ifdef PHOTO_PANELS
      uniform sampler2D photograph;
      uniform float braking,deckHeight;
      uniform vec4 bulbs, sockets;
      #endif
      uniform sampler2D city;
      ${nu}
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
            vec3 sky=scenery==3.?vec3(1.,.566,.31):vec3(.203,.371,.71);
            env*=mix(.14,1.,gap);
            refl=env*1.57+sky*(.046+.24*gap+.18*band(k-.66,.29));
            refl+=sky*(band(line-.098,.032)*.925+.12*band(line-.12,.088));
            refl+=sky*band(k+.15*R.x-.62,.042)*.85;
            pool=.42+.14*sin(along*.395);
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
          #endif
        #elif IS_TRIM == 1
          c=base*(.34+.24*N.y)+refl*(studio?.016:.042)*ao;
        #elif IS_METAL == 1
          float face=.09+.38*max(0.,N.y)+.13*band(k+.34,.19)+.113*abs(N.z);
          c=base*face*.82+refl*(base*.79+.13)*(studio?.73:.89);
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
          detail=(housing+bulb+(studio?vec3(0.):energy*(.85+2.4*braking)))*(.41+.59*edge)*(1.+.089*rib+.175*facet);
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
        #endif
        #if IS_TRIM == 0 && IS_METAL == 0
          c*=1.-bead.z*.48;
          c+=vec3(.22,.32,.415)*bead.z*smoothstep(.06,.52,bead.y-.42*bead.x);
        #endif
        #if IS_GLASS == 1
        gl_FragColor=vec4(c,.542+.329*fres+.045*float(REAR_WINDOW)+bead.z*.125);
        #else
        c=c/(1.+.321*c);
        gl_FragColor=vec4(c,1.);
        #endif
        #include <colorspace_fragment>
      }`})}const Xr={shiden:{photos:["r3033","r3034"],file:"./panels/shiden.webp",source:"Skyline RS-X · R30",front:.754,rear:.908,roll:.07,plate:.644,lights:[.518,.77,.682,.098],sockets:[.679,.679,.094,.094],spoiler:"lip"},kagero:{photos:["skyF2","skyR2"],file:"./panels/kagero.webp",source:"Skyline GT-R · R34",front:.752,rear:.946,roll:.23,plate:.362,lights:[.484,.79,.735,.112],sockets:[.718,.747,.094,.122],spoiler:"blade"},hakurei:{photos:["gtr11","gtr0"],file:"./panels/hakurei.webp",source:"Skyline GT-R · R32",front:.697,rear:.909,roll:.21,plate:.355,lights:[.512,.785,.695,.095],sockets:[.699,.702,.103,.103],spoiler:"bridge"},homura:{photos:["rx7159","fdR"],file:"./panels/homura.webp",source:"RX-7 · FD3S",front:.64,rear:.851,roll:.48,plate:.318,lights:[.59,.765,.735,.077],spoiler:"bridge"},yoimi:{photos:["r33F","r33R"],file:"./panels/yoimi.webp",source:"Skyline GTS · R33",front:.728,rear:.934,roll:.28,plate:.307,lights:[.478,.767,.689,.099],sockets:[.689,.696,.091,.104]},raijin:{photos:["suF2","suR"],file:"./panels/raijin.webp",source:"Supra RZ · A80",front:.652,rear:.913,roll:.429,plate:.366,lights:[.582,.758,.683,.068],spoiler:"arch"},wakaba:{photos:["cvF","cvR"],file:"./panels/wakaba.webp",source:"Civic Type R · EK",front:.713,rear:.953,roll:.27,plate:.724,lights:[.774,.898,.737,.084]},anzu:{photos:["efF","efR"],file:"./panels/anzu.webp",source:"Civic SiR · EF9",front:.738,rear:.943,roll:.11,plate:.316,lights:[.525,.707,.72,.081]}},g0=new Map;function P3(n){const t=g0.get(n);if(t)return t;const e=new Fr().load(n,()=>{window.dispatchEvent(new Event("probeloaded"))});return e.flipY=!1,e.anisotropy=4,g0.set(n,e),e}function L3(n,t){const e=n.clone();return e.uniforms.city=n.uniforms.city,e.uniforms.garage=n.uniforms.garage,e.uniforms.photograph={value:P3(t.file)},e.uniforms.braking={value:0},e.uniforms.bulbs={value:new Te(...t.lights)},e.uniforms.sockets={value:t.sockets?new Te(...t.sockets):new Te},e.uniforms.deckHeight={value:t.rear},e.defines.PHOTO_PANELS=1,e}function v0(n,t,e){const i=n.geometry.getAttribute("uv"),s=t==="rear"?0:t==="front"?416:768,r=t==="rear"?416:t==="front"?768:1024;for(let a=0;a<i.count;a++){const o=i.getX(a),l=e(o,i.getY(a));i.setXY(a,(2+o*1020)/1024,(s+2+(r-s-4)*l)/1024)}}function I3(n,t,e,i){const s=t?n.rear:n.front,r=(s-i)/(s-.115),a=Math.abs(e),o=n.roll*(t?.8:1),l=1-o*e*e-(1-o)*a**(n.roll<.14?34:16),c=(p,f)=>Math.exp(-(((r-p)/f)**2)),h=t?.058*c((s-n.plate)/(s-.115),.163)*(1-qn.smoothstep(a,.234,.321)):0;return((t?.313+.048*c(.634,.149)-.053*c(.996,.126)-.074*c(0,.102):.294+.049*c(.42,.102)+.059*c(.935,.083)-.092*c(.004,.219)-.034*c(.707,.147))-h)*l}function D3(n,t,e,i){const{tail:s}=t,r=i.sockets;if(!(!r||!e.panels))for(const a of[-1,1])for(const o of[0,1]){const l=r[o],c=i.lights[o],h=r[o+2],d=(g,m)=>{const u=g*2*Math.PI;return[a*(c+Math.cos(u)*h*m/.9),l+Math.sin(u)*h*m]},p=(g,m,u,b,y)=>{st(n,g,36,3,(x,A)=>{const[C,E]=d(x,Z(m,u,A));return s(C,E,b+y*Math.sin(Math.PI*A))})};p(e.trim,.957,1.122,.008,.011),p(t.vintage?e.metal:e.paint,1.065,1.107,.009,.004);const v=st(n,e.panels,36,6,(g,m)=>{const[u,b]=d(g,m);return s(u,b,.014+.021*(1-m*m))}).geometry.getAttribute("uv");for(let g=0;g<v.count;g++){const[m,u]=d(v.getX(g),v.getY(g));v.setXY(g,.5+.5*m,2+(i.rear-u)/(i.rear-.115)*416/1024)}}}function U3(n,t,e,i){const s=ue(480,64,a=>{const o=a.createLinearGradient(0,6,0,59);o.addColorStop(0,"#81909b"),o.addColorStop(.37,"#f1f4ff"),o.addColorStop(.51,"#b2c7dd"),o.addColorStop(.52,"#677891"),o.addColorStop(1,"#e5e8ef"),a.font="italic 900 52px Arial",a.textAlign="center";const l=e.split(" ")[0].split("").join("  ");a.lineWidth=6,a.strokeStyle="#10131c",a.strokeText(l,240,54,454),a.fillStyle=o,a.fillText(l,240,52,454)}),r=Ft(16777215,s);r.alphaTest=.32,st(n,r,16,3,(a,o)=>t.tail(.568*(a-.5),i+.06*(o-.5),.009))}function N3(n,t,e,i,s){const r=Xr[t.id],{front:a,rear:o,spoiler:l,lights:c}=r,{tail:h,snout:d,top:p}=t;if(D3(n,t,e,r),r.sockets&&!t.vintage){U3(n,t,s,.591),ht(n,e.trim,54,.0044,m=>h((m*2-1)*.978,.538+.018*(2*m-1)**2,.005));for(const m of[-1,1])ht(n,e.trim,20,.004,u=>h(m*(.322+.037*u+.009*Math.sin(u*Math.PI)),Z(.542,o-.012,u),.005)),ht(n,e.trim,16,.0035,u=>Mt(p(m*(.37+.32*u),Z(1.84,t.rearBase+.023,u)),0,.004))}if(t.id==="kagero"||t.id==="hakurei")for(const m of[-1,1]){const u=(b,y,x,A)=>{st(n,b,14,5,(C,E)=>{const w=2*C-1,_=2*E-1;return h(m*(.633+y*w*(1-.045*_*_)),.427+x*_*(1-.063*w*w),A+.009*(1-w*w))})};u(e.trim,.13,.048,.012),u(t.id==="kagero"&&m<0?e.light:e.metal,.11,.035,.018);for(let b=0;b<3;b++)ht(n,e.trim,8,.0024,y=>h(m*(.527+.209*y),.408+.018*b,.031))}if(t.id==="kagero"||t.id==="hakurei"||t.id==="shiden"){const m=a-(t.id==="shiden"?.101:.12),u=t.id==="hakurei"?.298:.349,b=(y,x,A)=>d((2*y-1)*u*(.936+.067*x),m+(x-.5)*.134+.012*(2*y-1)**2,A);st(n,e.black,22,8,(y,x)=>b(y,x,.01));for(let y=0;y<4;y++)st(n,e.trim,20,2,(x,A)=>b(x,.077+.241*y+.092*A,.017+A*.007));for(const y of[0,1])ht(n,y===1?e.paint:e.trim,20,.008,x=>b(x,y,.017))}if(t.id==="homura")for(const m of[-1,1]){const u=(b,y)=>Mt(p(m*(.403+.433*b+.048*y-.043*b*y),-1.816+.396*y+.035*b),0,.005);for(const b of[0,1])ht(n,e.trim,12,.005,y=>u(y,b)),ht(n,e.trim,11,.004,y=>u(b,y));st(n,e.trim,8,8,(b,y)=>Mt(t.side(m,-.835+.031*y+.099*b*(1-y*.46),.245+.327*y+.039*b),m*.011))}for(const m of[!0,!1]){const u=m?r.plate:a*.54,b=m?h:d,y=m?1:-1,x=y*(Math.max(...[-.101,0,.101].map(E=>y*b(.185,u+E)[2]))+.012);W(n,e.trim,0,u,x,.438,.223,.039,.011),Pe(n,i,0,u,x+y*.021,.396,.199).rotation.y=m?0:Math.PI;const A=m?.118:.105;st(n,e.trim,46,4,(E,w)=>b((2*E-1)*.995,A+w*.046,.009+.022*Math.sin(w*Math.PI)));const C=m?r.plate>.5?.845:r.sockets?.75:.69:a*.857;for(const E of[-1,1])W(n,e.metal,E*.013,C,b(0,C,m?.014:.033)[2],.023,.059,.014,.005).rotation.z=-E*.54}for(const m of[-1,1]){const u=h(m*(c[0]+c[1])*.5,c[2],.097);Ne(n,16717584,...u,.816,.296,.147),Ne(n,16716291,...u,.56,.114,.092);const b=d(.72*m,a-.106,.076);Ne(n,10078975,...b,.758,.257,.096),t.id==="homura"?ht(n,e.trim,16,.0035,y=>Mt(p(m*(.451+.12*y),Z(-1.42,-1.123,y)),0,.005)):ht(n,e.trim,22,.0035,y=>Mt(p(m*(.644+.126*y),Z(-1.838,-1.045,y)),0,.006))}const f=t.id==="homura"?.574:-.614,v=.195,g=h(f,v)[2]+.068;if(Ut(n,new Ue(.065,.065,.213,24,1,!0),e.metal,f,v,g-.098).rotation.x=Math.PI/2,Ut(n,new Ue(.06,.057,.047,24,1,!0),e.trim,f,v,g-.024).rotation.x=Math.PI/2,Ut(n,new jn(.061,.0045,6,28),e.metal,f,v,g),Ut(n,new cn(.061,28),e.black,f,v,g-.038),l){const m=l==="arch"?1.168:l==="lip"?o+.038:l==="blade"?1.148:1.047,u=l==="blade"?.806:.757,b=l==="lip"?e.trim:e.paint;st(n,b,38,14,(y,x)=>{const A=y*2-1,C=x*Math.PI*2;return[u*A,m+.027*Math.sin(C)+.024*Math.cos(C)-.041*A*A,1.998+.112*Math.cos(C)-.102*A*A]});for(const y of[-1,1]){const x=l==="blade"?.598:.698;st(n,b,16,12,(A,C)=>{const E=A*Math.PI*2;return[y*(x+.035*C+(.052-.029*Math.sin(C*Math.PI))*Math.cos(E)),Z(o-.048,m-.012,C),1.87+.071*C+(.14-.054*Math.sin(C*Math.PI))*Math.sin(E)]}),l==="blade"&&(W(n,e.paint,y*u,m-.017,1.914,.025,.107,.272,.009).rotation.x=.053)}l==="blade"&&st(n,e.trim,32,5,(y,x)=>{const A=y*2-1;return[.787*A,m+.035-.04*A*A+.005*Math.sin(Math.PI*x),1.931+.128*x-.097*A*A]}),l!=="lip"&&W(n,e.light,0,m+.021,2.11,.357,.012,.019,.004)}return{x:f,y:v,z:g+.159,twin:!1}}function _0(n){const{source:t,photos:e}=Xr[n],{author:i,license:s}=go[e[0]];return`<section><h3>${n==="raijin"?"ライバル　":""}${t}</h3>
 <div>${i} · <a target="_blank" rel="noopener noreferrer" href="${s==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/by-sa/4.0/"}">${s}</a></div>
 ${e.map((a,o)=>`<a target="_blank" rel="noopener noreferrer" href="${go[a].url}">${o?"後":"前"}　${go[a].title}</a>`).join("")}
 </section>`}function k3(n,t){n.innerHTML=`<form method="dialog"><button aria-label="出典を閉じる">×</button></form>
 <h2 id="creditsTitle">実写素材　<span>Wikimedia Commons</span></h2>
 ${_0(t)}${_0("raijin")}
 <p>実車写真を切り出し、遠近補正・左右補完・色調整をして立体の車体に投影しました。ナンバー、車名、走行性能はゲーム用です。</p>
 <p>ANZU XR と RAIJIN GT の加工済み外装テクスチャ、ANZU XR のサムネイルは <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> で配布しています。</p>`,n.showModal(),n.scrollTop=0}let Zo;function F3(){if(Zo)return Zo;let n=53;const t=()=>(n=n*16807%2147483647)/2147483647,e=[];for(let s=0;s<46;s++){const r=60+s*19+10*t(),a=.85+5.5*t()**3,o=.045+.29*t()**2,l=Math.round(1e3*o),c=Math.round(r+(404-r)*o),h=(.27+t()*.68).toFixed(2);e.push(`<path opacity="${h}" d="M0 ${Math.round(r)}L${l} ${c}L0 ${Math.round(r+a)}Z"/>`)}const i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 1000" preserveAspectRatio="none" fill="#f4faff">${e.join("")}</svg>`;return Zo='url("data:image/svg+xml,'+encodeURIComponent(i)+'")'}class su{constructor(t){U(this,"arms");U(this,"strength",[0,0]);this.arms=[0,1].map(()=>{const e=document.createElement("i");return e.className="pen-speed",e.setAttribute("aria-hidden","true"),e.style.backgroundImage=F3(),t.prepend(e),e})}draw(t,e=0,i=0,s=!1){const r=Math.max(0,s?(t-15)/43:(t-21)/53);for(let a=0;a<2;a++){const o=Math.max(0,(a===0?1:-1)*e),l=Math.round(28*Math.min(.8,r+o*.21+i*.32));this.strength[a]!==l&&(this.strength[a]=l,this.arms[a].style.opacity=String(l/28))}}}const Jo="M64 0L77 -5L84 13L75 9L75 14ZM85 -2L98 -6L102 10L95 6L95 12Z",x0="M8 27L85 15L79 28L86 28L9 46L14 41L3 44ZM0 57L99 36L90 50L98 49L4 79L11 72L2 75ZM23 6L46 0Q50 32 76 102L64 89L69 103L58 97L60 105Q38 60 23 6Z",O3="M-3 34L101 17L94 26L101 27L0 54L9 47L1 50ZM13 13L37 7L38 69L29 63L26 71ZM54 5L75 0Q81 76 10 104L22 91L3 100Q59 64 54 5Z",z3={キ:x0,ギ:x0+Jo,ザ:O3+Jo,ガ:"M4 32L76 17L95 28Q95 57 80 100L71 95L74 104L38 77L63 81Q69 66 72 39L-1 57L7 47L-2 52ZM28 4L55 -3Q52 66 -3 104L6 89L-6 100Q27 59 28 4Z"+Jo,ュ:"M8 26L74 14L86 21L76 85L54 89L60 38L6 49L11 42L3 44ZM-2 82L106 67L97 78L107 81L-3 106L6 96L-5 99Z",ッ:"M-1 29L18 18L32 62L23 58L24 67ZM28 15L48 5L56 50L51 45L46 55ZM75 9L100 1Q91 74 10 104L25 88L7 100Q68 55 75 9Z",ャ:"M-3 38L85 11L101 20L58 69L67 42L-4 62L5 53L-5 57ZM9 8L34 -1Q39 35 69 105L56 95L58 105Q28 69 9 8Z",ァ:"M3 21L88 0L103 11L50 55L68 28L1 42L9 35L-2 38ZM28 45L55 36Q49 91 -4 104L10 93L-6 99Q27 75 28 45Z",ル:"M16 11L40 2Q40 77 -6 105L2 89L-8 99Q17 61 16 11ZM47 6L74 -1L60 71L107 35L94 57L105 50L54 106L38 97Z",ン:"M0 12L27 0L51 39L36 33L40 42ZM-2 76Q51 76 103 3L95 23L107 8Q75 83 1 105L6 98Z","!":"M21 0L60 -4L21 69L8 74ZM5 83L28 75L21 99L-4 106Z"},B3={GRIP:["#5cffe5",[["ギ",0,0,110,102],["ュ",103,25,81,71],["ッ",190,20,79,75],["!",266,14,68,75]]],SKID:["#ff5537",[["ギ",0,0,96,103],["ャ",88,17,68,81],["ァ",153,22,69,70],["ッ",216,22,63,65],["!",275,9,62,73]]],SPIN:["#ffbd37",[["キ",0,3,91,99],["ュ",83,27,66,71],["ル",151,7,76,86],["ッ",227,19,77,68]]],DRIFT:["#ffc34f",[["ザ",0,0,100,104],["ザ",90,7,92,92],["ァ",172,26,69,69],["ッ",238,16,66,70]]],HIT:["#ff3752",[["ガ",0,0,109,99],["ン",109,9,86,91],["ッ",188,22,69,70],["!",252,5,56,86],["!",279,2,57,84]]]},Qo=new Map;function G3(n){if(Qo.has(n))return Qo.get(n);const[t,e]=B3[n],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 378 142">
    <defs>
      <g id="brush">${e.map(([a,o,l,c,h])=>`<path transform="translate(${o} ${l}) scale(${c/100} ${h/100})" d="${z3[a]}"/>`).join("")}</g>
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
  </svg>`,r='url("data:image/svg+xml,'+encodeURIComponent(s)+'")';return Qo.set(n,r),r}const H3={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},V3={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function W3(n){let t=0;const e=V3[n],i=[...n].map(a=>{const[o,l]=H3[a],c=`<path transform="translate(${t})" d="${l}"/>`;return t+=o+1.4,c}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${i}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const tl=new Map;function X3(n){return tl.has(n)||tl.set(n,W3(n)),tl.get(n)}const si=n=>Number.isFinite(n)?n:0;function q3(n){const t=si(n.car.speed),e=Math.abs(si(n.lateral)),i=Math.max(1,si(n.setup.grip)),s=si(n.slide),r=e/i;return n.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function $3(n){const t=si(n.car.speed),e=si(n.slide);return n.phase!=="running"?null:n.car.slip>.38&&t>1.2&&t<14&&!n.drifting?"SPIN":t<9?null:n.direction==="rally"&&n.drifting&&Math.abs(n.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(n.lateral)>.68*n.setup.grip&&n.advice?.brake&&t*3.6>n.advice.limit*1.1?"SKID":null}function Y3(n){const t=n.player;return n.phase!=="racing"||si(t.speed)<2.6||si(t.slip)<.32?null:"SPIN"}function j3(n){const e=(n.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),n.appendChild(e),e}class ru{constructor(t,e,i=()=>"ink"){U(this,"kind");U(this,"mode");U(this,"bubble");U(this,"hideTimer");U(this,"shownAt",-1/0);U(this,"lastSignal","");U(this,"lastHits",0);U(this,"nextSide","left");this.kind=e,this.mode=i,this.bubble=j3(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(Y3(t),this.nextSide,si(t.player.slip)))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=$3(t)??q3(t));const i=t.lateral>=0?"left":"right",s=e==="DRIFT"?Math.abs(t.driftAngle)*2.8:e==="GRIP"?Math.abs(t.lateral)/t.setup.grip:e==="SPIN"?t.car.slip:t.slide;this.update(e,i,si(s))}update(t,e,i){const s=this.mode();if(s==="off"){this.bubble.hidden||this.reset(this.lastHits);return}if(t&&!this.bubble.hidden&&t===this.lastSignal&&this.pressure(i),!t){this.lastSignal="";return}if(t===this.lastSignal)return;const r=performance.now(),a=this.bubble.dataset.effect,l=t==="DRIFT"&&a!=="HIT"||t==="SKID"&&a==="GRIP"?135:t==="SKID"||t==="DRIFT"?490:1250;t!=="HIT"&&r-this.shownAt<l||(this.lastSignal=t,this.show(t,e,r,s),this.pressure(i))}pressure(t){const e=t>.57?"hard":"light";this.bubble.dataset.load!==e&&(this.bubble.dataset.load=e)}show(t,e,i,s){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.dataset.lettering=s,this.bubble.dataset.effect=t;const r={GRIP:630,SKID:900,SPIN:765,DRIFT:1040,HIT:520}[t];this.bubble.style.animationDuration=r+"ms",this.bubble.style.backgroundImage=s==="ink"?G3(t):X3(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.shownAt=i,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},r),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(t=0){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,delete this.bubble.dataset.effect,delete this.bubble.dataset.load,delete this.bubble.dataset.lettering,this.shownAt=-1/0,this.lastSignal="",this.lastHits=t,this.nextSide="left"}}const B=n=>document.querySelector(n),er=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n+"</svg>",K3=er('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),Z3=er('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),au=er('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),Ya=n=>er('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(n?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),J3=er('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),Q3='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',ou=er('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),M0=Array.from({length:54},(n,t)=>"<i"+(t*9e3/54>=uf?' class="red"':"")+"></i>").join(""),t_=Array.from({length:10},(n,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function e_(){B("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${K3}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${Z3}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="sound" aria-label="音の切り替え">${Ya(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${au}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${J3}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${Q3}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${oh.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${M0}</div><div id="fill" class="segments">${M0}</div><div id="point" style="left:${oh/90}%"></div></div>
          <div class="numbers">${t_}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const Ni=n=>n.toFixed(3),b0=new Intl.NumberFormat("en-US"),De=(n,t)=>{n.textContent!==t&&(n.textContent=t)};class n_{constructor(){U(this,"time",B("#time"));U(this,"speed",B("#speed b"));U(this,"gear",B("#gear b"));U(this,"rpm",B("#rpm"));U(this,"fill",B("#fill"));U(this,"signal",B("#signal"));U(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));U(this,"status",B("#status"));U(this,"rush",new su(B("#rush")));U(this,"bubbles",new ru(B("#hud"),"drag",()=>at.lettering));U(this,"feedback",B("#feedback"));U(this,"shift",B("#left"));U(this,"gas",B("#gas"));U(this,"hud",B("#hud"));U(this,"msg",B("#message"));U(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));U(this,"until",0);U(this,"stage","");U(this,"phase","");U(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",De(B("#pb b"),e?Ni(e):"--.---"),this.hud.dataset.mode=t;const i=t!=="beginner";De(B("#leftWord"),i?"CLUTCH":"SHIFT UP"),B("#leftCaption").innerHTML=i?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",i?"クラッチと上下スワイプ変速":"シフトアップ"),B("#settings").innerHTML=au,B("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){De(this.feedback,t),this.feedback.className=e?"positive":"negative";for(const i of this.feedback.getAnimations())i.currentTime=0;this.until=performance.now()+740}update(t,e){const i=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(De(this.time,Ni(s)),De(this.speed,String(Math.round((t.result?.trapSpeed??i.speed)*3.6))),De(B("#gear em"),"全"+i.spec.gears.length+"速"),De(this.gear,i.shifting>0?"–":String(i.gear)),De(this.rpm,b0.format(Math.round(i.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-i.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:p,value:f},v)=>{const g=Math.min(400,v===0?i.distance:t.rival.distance);De(f,Math.floor(g)+" m"),p.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,B("#cars").hidden=t.phase!=="staged",B("#modes").hidden=t.phase!=="staged";const p=yn();De(B("#story"),Kt?"本番へ戻る ›":qt?(p?"第"+(at.chapter+1)+"章 "+(es()?p.title:"車を選ぶ"):"全章クリア")+"　¥"+at.cash.toLocaleString()+" ›":"ストーリーへ ›"),De(B("#conditions"),ce.venues[t.conditions.venue].name+"  /  "+ce.weather[t.conditions.weather].name+" ›"),De(B("#mountain"),qt?"峠編 ›":"峠・周回 ›"),B("#hud").classList.toggle("practice",!qt),B("#hud").classList.toggle("testing",Kt),B("#mountain").hidden=Kt,De(B("#cars b"),Kt?"再調整":"車種選択"),B("#cars").setAttribute("aria-label",Kt?"試走を終えて再調整":"車種選択"),De(B(".rival b"),p?.driver??"RIVAL"),De(B("#cars span"),i.spec.name),B("#point").style.left=i.spec.optimalRpm/90+"%",De(B("#shiftPoint b"),b0.format(i.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((f,v)=>f.classList.toggle("red",v*1e3>=i.spec.redline)),document.querySelectorAll(".segments").forEach(f=>Array.from(f.children).forEach((v,g)=>v.classList.toggle("red",g*9e3/54>=i.spec.redline))),t.phase==="countdown"&&(B("#settings").innerHTML=ou,B("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",l=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=a?"green":o?"count":"",this.lights.forEach((p,f)=>p.className=a||o&&f<4+Math.floor(t.time)?"on":""),De(this.status,l));const c=a&&i.gear<i.spec.gears.length&&i.rpm>i.spec.optimalRpm-470&&!i.shifting&&!i.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",i.rpm>=i.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||i.shifting>0),t.mode!=="beginner"?(De(B("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),De(B("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):De(B("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":i.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&i.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":a&&i.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&i.speed<1?"アクセルを長押し":"";De(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",this.rush.draw(i.speed,0,i.slip)}}const Ns=(n,t=1)=>Math.min(t,Math.max(-t,n)),Is=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),lu=(n,t)=>Ns(n-t*.52,.49);class i_{constructor(){U(this,"time",0);U(this,"previousShift",!1);U(this,"reachTime",1);U(this,"lastPreview",!1);U(this,"moving",!1);U(this,"finishTime",0);U(this,"wheel",0);U(this,"torsoRoll",0);U(this,"torsoPitch",0);U(this,"gaze",0);U(this,"nod",0);U(this,"tilt",0);U(this,"lift",0);U(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const i=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=i;const s=this.time,r=!this.moving&&!e.reduced,a=r?Math.sin(2.18*s):0,o=s%8.6,l=(x,A)=>Math.exp(-(((o-x)/A)**2)),c=r?.47*l(1.72,.52)-.34*l(5.72,.6):0,h=e.preview&&r?-.64*l(3.35,.47)+.49*l(4.3,.44):0,d=Ns(e.lateral/9.81),p=Ns(e.accel/9.81),f=this.moving?Math.max(Ns(e.brake),-p):0;this.finishTime=e.won?this.finishTime+i:0;const v=this.finishTime,g=!e.reduced&&v>0&&v<.7?Math.sin(Math.PI*v/.7)**2:0,m=e.hit&&!e.reduced?1:0,u=e.shifting&&this.moving;u&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=u,this.reachTime+=i;const b=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=b*b;const y=lu(e.steering,e.drift);this.wheel=Is(this.wheel,h-Ns(y*10.6,1.08),24,i),this.torsoRoll=Is(this.torsoRoll,.102*d-.045*this.reach,8,i),this.torsoPitch=Is(this.torsoPitch,.065*Math.max(0,p)-.125*f-.053*this.reach+.009*a-.08*m,9,i),this.lift=.004*a,this.gaze=Is(this.gaze,c+h*.23-Ns(e.steering*1.4+d*.245-e.drift*.93,.55),10,i),this.nod=Is(this.nod,.069*p-.095*f-(u?.1:0)-.08*this.reach+.017*a-.175*g-.128*m,14,i),this.tilt=Is(this.tilt,-.162*d+c*.12+.042*e.drift,11,i)}}const qc={kagero:{kind:"notch",scale:[.918,1,1.047],cabin:[-.464,.59,1.449,1.339],rims:[6,8752021,.213],aero:"blade",lights:"round",panel:[.315,.218]},hakurei:{kind:"notch",scale:[.903,1,1.04],cabin:[-.376,.483,1.52,1.307],rims:[5,7698305,.197],aero:"blade",lights:"round",panel:[.39,.207]},raijin:{kind:"fastback",scale:[.94,1,1.027],cabin:[-.336,.442,1.659,1.276],rims:[5,12435656,.208],aero:"race",lights:"oval",panel:[.284,.17]},homura:{kind:"fastback",scale:[.914,.99,.993],cabin:[-.271,.391,1.691,1.223],rims:[-5,11909565,.203],aero:"blade",lights:"arc",panel:[.38,.208]},wakaba:{kind:"hatch",scale:[.86,.985,.954],cabin:[-.57,1.19,1.82,1.39],rims:[7,15592940,.184],aero:"roof",lights:"tower",panel:[.655,.34]},shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.53,.72,1.34,1.354],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},Da=n=>n.year<1935||qc[n.id]?.kind==="open";function s_(n,t){const e=(i,s,r,a,o,l,c,h)=>({origin:new z(i,s,r),column:new z(a-i,o-s,l-r),radius:c,rake:h});if(n.year<1935){const i=n.id==="t35"?.151:.264;return e(i,1.066,.615,i,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):n.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):n.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function r_(n,t){const e=new xe;Ut(e,new zn(1,28,18),new gr({color:16252159})).scale.set(.133,.149,.155);const s=(r,a,o,l,c=Math.PI)=>{st(e,l,36,4,(h,d)=>{const p=(2*h-1)*c,f=r+a*d;return[(.134+o)*Math.sin(p)*Math.cos(f),(.15+o)*Math.sin(f),-(.156+o)*Math.cos(p)*Math.cos(f)]})};s(-.69,.09,.001,n.trim),s(-.59,.05,.001,n.paint),s(.082,.128,.001,n.paint),s(.22,.044,.001,t);for(const[r,a,o]of[[-.23,.3,n.paint],[.105,.059,t]])st(e,o,4,30,(l,c)=>{const h=r+a*l,d=.32+c*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,n.black,1.43),s(-.371,.596,.006,n.smoke,1.36),s(.13,.045,.008,n.metal,1.23);for(const r of[-1,1])Ut(e,new Ue(.022,.022,.012,12),n.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Ut(e,new Ue(.009,.009,.013,10),n.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return W(e,n.trim,0,-.082,-.127,.074,.019,.027,.007),Bn(e),e.name="helmet",e}const a_=new z(0,1,0);function y0(n,t,e,i,s,r){const a=Ut(n,new $a(.057,.146,4,12),s),o=Ut(n,new $a(.048,.16,4,12),s);for(const g of[a,o]){const m=g.geometry.getAttribute("position"),u=new Float32Array(3*m.count),b=new ie(3426402),y=new ie(13031140);for(let x=0;x<m.count;x++){const A=m.getY(x);((g===a?A<-.085&&A>-.118:A>.072&&A<.103)?y:b).toArray(u,x*3)}g.geometry.setAttribute("color",new qe(u,3))}const l=new xe;l.name=t>0?"right-glove":"left-glove",n.add(l),W(l,i,0,0,0,.081,.09,.088,.027),W(l,e.trim,t*.008,.003,.038,.052,.054,.014,.006),W(l,e.paint,t*.037,.002,0,.015,.054,.056,.006),W(l,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),Bn(l);const c=new z,h=new z,d=new z,p=new z,f=new z;function v(g,m,u){f.subVectors(u,m),g.position.lerpVectors(m,u,.5),g.scale.y=(f.length()+.052)/.256,g.quaternion.setFromUnitVectors(a_,f.normalize())}return(g,m,u,b)=>{c.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const y=l.position;y.set(t*u*.977,u*.213,0).applyMatrix4(m.matrix),l.quaternion.copy(m.quaternion),t<0&&b>0&&(y.lerp(r,b),y.z+=.052*Math.sin(Math.PI*b),l.rotateX(.56*b)),d.subVectors(y,c);const x=d.length();d.normalize(),p.set(.41*t,-1,.43),p.addScaledVector(d,-d.dot(p)).normalize(),h.lerpVectors(c,y,.5).addScaledVector(p,Math.sqrt(Math.max(.001,.259**2-x**2*.25))),v(a,c,h),v(o,h,y)}}function o_(n,t,e,i){const s=new xe,r=new xe,a=new xe,o=new xe;s.name="driver",r.name="torso",o.name="steering-wheel";const{origin:l,column:c,radius:h,rake:d}=s_(e,i);s.position.copy(l),n.add(s),s.add(r,o);const p=new gr({color:15922943}),f=new gr({vertexColors:!0}),v=new gr({color:3426402}),g=new gr({color:3356489}),m=e.year<1935,u=new z(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),b=new xe;if(s.add(b),m){W(b,v,0,-.31,.005,.319,.274,.192,.065);for(const _ of[-1,1])W(b,v,_*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,W(b,v,_*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const y=m?.31:.17,x=Ut(b,new Ue(.025,.031,y,12),g);x.position.copy(c),x.rotation.x=Math.PI/2+d,x.translateY(-y*.5),Ut(b,new Ue(.009,.016,.21,8),t.metal,u.x,u.y-.103,u.z),Ut(b,new zn(.032,10,8),g,u.x,u.y,u.z),Bn(b),W(r,v,0,.131,-.014,.354,.283,.171,.064),W(r,v,0,.224,-.034,.405,.127,.162,.052),Ut(r,new Ue(.077,.089,.085,14),t.black,0,.291,-.056);for(const _ of[-1,1])W(r,t.paint,_*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-_*.22,W(r,p,_*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;Bn(r),r.add(a),a.position.set(0,.297,-.052);const A=r_(t,p);a.add(A),A.position.set(0,.111,-.043),o.position.copy(c),Ut(o,new jn(h,.016,7,36),g),Ut(o,new Ue(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const _ of[0,Math.PI,-Math.PI/2])W(o,m?t.metal:v,h*.5*Math.cos(_),h*.5*Math.sin(_),0,h,.022,.017).rotation.z=_;W(o,p,0,h,0,.018,.032,.032,.005),Bn(o);const C=y0(s,-1,t,p,f,u),E=y0(s,1,t,p,f,u),w=new i_;return{root:s,pose:w,update(_,M){w.step(_,M),r.position.set(0,-.245+w.lift,.04),r.rotation.set(w.torsoPitch,w.gaze*.145,w.torsoRoll,"YXZ"),a.rotation.set(w.nod,w.gaze,w.tilt,"YXZ"),o.rotation.set(d,0,w.wheel),r.updateMatrix(),o.updateMatrix(),C(r,o,h,w.reach),E(r,o,h,0)}}}const Ua=-1,ic=-2,sc=-3,In=[...Q0].sort((n,t)=>n.year-t.year).concat(Ws,zr,ja),Na=n=>Ws.some(t=>t.id===n.id)?Ua:zr.some(t=>t.id===n.id)?ic:ja.some(t=>t.id===n.id)?sc:Math.floor(n.year/10)*10,Ds=[...new Set(In.map(Na))];class l_{constructor(t,e,i,s){U(this,"view");U(this,"finish");U(this,"click");U(this,"trial");U(this,"page",document.createElement("section"));U(this,"road",!1);U(this,"swap");U(this,"previewCar",In[0]);U(this,"index",0);U(this,"confirmBuy",!1);U(this,"activeEra",0);U(this,"lastSeen",new Map);U(this,"angle",.954);U(this,"elevation",2.225);U(this,"lastY",0);U(this,"spinning",!1);U(this,"lastDraw",0);U(this,"cockpit",!1);U(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));U(this,"pointer",-1);U(this,"last",0);U(this,"dirty",!0);U(this,"canvas");U(this,"opened",!1);this.view=t,this.finish=e,this.click=i,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div><dialog id="photoCredits" aria-labelledby="creditsTitle"></dialog>`,B("#game").append(this.page);const r=B("#photoCredits");B("#details").onclick=a=>{a.target instanceof Element&&a.target.closest("#photoInfo")&&k3(r,this.previewCar.id)},B("#exitCars").onclick=()=>this.close(!1),B("#chooseCar").onclick=()=>this.close(!0),B("#tryCar").onclick=()=>{!qt||!mi(In[this.index].id)||(this.close(!0),this.trial())},B("#turnL").onclick=()=>this.rotate(-Math.PI/4),B("#turnR").onclick=()=>this.rotate(Math.PI/4),B("#autoSpin").onclick=()=>this.spin(!this.spinning),B("#resetView").onclick=()=>this.resetView(),B("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),B("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},B("#turn").querySelectorAll("[data-angle]").forEach(a=>a.onclick=()=>{this.resetView(),this.angle=Number(a.dataset.angle)*Math.PI/180});for(const a of Ds){const o=document.createElement("button");o.textContent=a===Ua?"SHOW":a===ic?"CLASSIC":a===sc?"FUTURE":a+"s",o.setAttribute("aria-label",a===Ua?"モーターショーのコンセプトカー":a===ic?"クラシックカー":a===sc?"未来のGTコンセプト":a+"年代"),o.onclick=()=>{this.showEra(a),o.blur()},B("#eras").append(o)}this.canvas=B("#spinZone"),this.canvas.onpointerdown=a=>{this.pointer===-1&&(this.spin(!1),this.lastY=a.clientY,this.pointer=a.pointerId,this.last=a.clientX,this.canvas.setPointerCapture(a.pointerId))},this.canvas.onpointermove=a=>{a.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(a.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=a.clientY,this.rotate((a.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=a.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",a=>{if(this.opened){if(r.open){a.stopImmediatePropagation();return}if(["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(a.code)){if(a.stopImmediatePropagation(),a.preventDefault(),a.repeat)return;if(a.code==="KeyQ"&&this.rotate(-Math.PI/4),a.code==="KeyE"&&this.rotate(Math.PI/4),a.code==="KeyT"&&this.spin(!this.spinning),a.code==="Home"&&this.resetView(),a.code==="Escape"&&this.close(!1),(a.code==="Enter"||a.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),a.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),a.code==="ArrowUp"||a.code==="ArrowDown"){const o=Ds.indexOf(this.activeEra)+(a.code==="ArrowDown"?1:-1);this.showEra(Ds[(o+Ds.length)%Ds.length])}(a.code==="ArrowLeft"||a.code==="ArrowRight")&&this.set((this.index+In.length+(a.code==="ArrowLeft"?-1:1))%In.length)}}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),B("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=B("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),B("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,i=!1,s){if(this.swap=s,this.road=i,this.opened=!0,this.page.hidden=!1,B("#hud").hidden=!0,B("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",qt),e)return this.set(Math.max(0,In.findIndex(r=>r.id===e)));if(t)return this.showEra(Ua);this.set(Math.max(0,In.findIndex(r=>at.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??In.findIndex(e=>Na(e)===t))}tabs(t){this.activeEra=t,Array.from(B("#eras").children).forEach((i,s)=>i.setAttribute("aria-pressed",String(t===Ds[s])));const e=B("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),In.forEach((i,s)=>{if(Na(i)!==t)return;const r=document.createElement("button");r.dataset.id=i.id,qt&&r.classList.toggle("eligible",!this.road&&es(i.id)),r.style.setProperty("--body-color",i.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(i.id)}"><div><small>${qt?mi(i.id)?"所有済み":"¥"+Di(i.id).toLocaleString():i.year+" / "+i.drive}</small><strong>${i.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=In[t],i=$n(Ba(e.id),e),s=Qa(e.id);this.cockpit&&!Da(i)&&this.resetView(),B("#seatView").hidden=!Da(i),this.previewCar=i;const r=Na(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),B("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+In.length;const a=Di(e.id),o=B("#chooseCar"),l=mi(e.id);B("#tryCar").hidden=!qt||!l,o.disabled=!l&&at.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-at.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),qt?(B("#carCount").textContent="¥"+at.cash.toLocaleString(),B("#garage header span").textContent="所有 "+at.collection.length+" 台"):B("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(B("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),B("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${Xr[e.id]?'<button id="photoInfo" aria-haspopup="dialog">実写素材 ⓘ</button>':r<0?"<small>ゲーム仕様</small>":""}${Ba(e.id).tireWidth!=="stock"?"<small>幅 "+i.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${qt&&!this.road&&yn()?"<em>"+(es(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(mi(e.id)?"所有済み":"¥"+Di(e.id).toLocaleString())+"<br>"+yn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",i.drive,"純正"+e.gears.length+"速 / 装着"+i.gears.length+"速"],["排気量",i.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(i.hp),"HP"],["最大トルク",ed(i),"Nm"],["車両重量",i.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",Ka(i).toFixed(2),"kg/HP"],["シフト目安",i.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?Ni(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,i=Da(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!i||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=In[this.index];if(t&&!mi(e.id)){if(at.cash<Di(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,B("#chooseCar").textContent="¥"+Di(e.id).toLocaleString()+" で購入を確定";return}if(!vf(e.id))return}else t&&!this.swap&&xc(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,B("#hud").hidden=!1,B("#shade").hidden=!1;const i=this.swap;this.swap=void 0,i?i.finish(t?e.id:void 0):this.finish()}}const c_="./previews/shiden.webp",h_="./previews/fuji.webp",d_="./previews/kiri.webp",u_="./previews/nagi.webp",f_="./previews/anzu.webp",p_="./previews/yoimi.webp",m_="./previews/hakurei.webp",g_="./previews/kagero.webp",v_="./previews/homura.webp",__="./previews/wakaba.webp",x_="./previews/ibuki.webp",M_="./previews/akari.webp",b_="./previews/seto.webp",y_="./previews/enrai.webp",w_="./previews/momo.webp",S_="./previews/reika.webp",T_="./previews/sora.webp",E_="./previews/hayate.webp",A_="./previews/tsuki.webp",R_="./previews/guren.webp",C_="./previews/aerolithe.webp",P_="./previews/firebird.webp",L_="./previews/marzal.webp",I_="./previews/rx500.webp",D_="./previews/hpx.webp",U_="./previews/blitzen.webp",N_="./previews/s76.webp",k_="./previews/t35.webp",F_="./previews/ssk.webp",O_="./previews/blower.webp",z_="./previews/lumen.webp",B_="./previews/altair.webp",G_="./previews/astra.webp",H_="./previews/halo.webp",V_="./previews/zenith.webp",cu={shiden:c_,fuji:h_,kiri:d_,nagi:u_,anzu:f_,yoimi:p_,hakurei:m_,kagero:g_,homura:v_,wakaba:__,ibuki:x_,akari:M_,seto:b_,enrai:y_,momo:w_,reika:S_,sora:T_,hayate:E_,tsuki:A_,guren:R_,aerolithe:C_,firebird:P_,marzal:L_,rx500:I_,hpx:D_,blitzen:U_,s76:N_,t35:k_,ssk:F_,blower:O_,lumen:z_,altair:B_,astra:G_,halo:H_,zenith:V_};class W_{constructor(t,e,i,s){U(this,"host");U(this,"drive");U(this,"back");U(this,"swap");U(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=i,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){vc(!1);const i=_c();this.setVisible(!0);const s=i.map((r,a)=>{const o=fn(r),l=$n(Ba(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===at.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${o.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${cu[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${Ka(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${_i.length}台から入れ替え可能</span><span>セーブ 0${ze}　/　練習用</span></footer>
      </div>`,B("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{xc(i[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,i[a],()=>this.open(t,a))}),this.choices[e??i.indexOf(at.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const X_='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',q_='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',$_='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',el=n=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+n+"</svg>",Y_=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span><button id="comicLibrary" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q7 1 1 3v14q6-2 11 1 5-3 11-1V3q-6-2-11 2v13"/></svg>漫画を読む</button></div>
    <button class="episode" id="storyDrag">${el(X_)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${el(q_)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${el($_)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class j_{constructor(t,e){U(this,"page",document.createElement("section"));U(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=Y_,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new W_(this.page,t,()=>this.open(),(i,s,r)=>{e(i,s,()=>{this.open(),r()})}),B("#comicLibrary").onclick=Ef,B("#storyDrag").onclick=()=>t("drag"),B("#storyRoad").onclick=()=>t("road"),B("#storyRally").onclick=()=>t("rally"),B("#practiceRally").onclick=()=>this.picker.open("practiceRally"),B("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),B("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),B("#slotList").onclick=i=>{const s=i.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",i=>{if(!(!this.active||i.ctrlKey||i.metaKey||i.altKey)&&(i.stopImmediatePropagation(),!i.repeat)){if(this.picker.active)return this.picker.key(i);["Digit1","Digit2","Digit3"].includes(i.code)&&this.select(Number(i.code.slice(-1))),(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),this.select(1+(ze-1+(i.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){gf(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=ph(ze),e=(i,s)=>i>=s.length?"全章クリア　/　クリア後の世界":(i?"続きから　":"")+"第"+(i+1)+"章　"+s[i].title;B("#dragHeadline").textContent=e(t.chapter,ce.stages),B("#rallyHeadline").textContent=e(mc(),hc),B("#roadHeadline").textContent=e(t.roadChapter,dc),B("#slotList").innerHTML=[1,2,3].map(i=>{const s=ph(i),r=fn(s.car);return`<button data-slot="${i}" aria-pressed="${i===ze}"><strong>0${i}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),B("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,B("#game").hidden=!1}}const K_="Feature",Z_={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},J_={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},hu={type:K_,properties:Z_,geometry:J_},bn=2240,nl=Math.PI*2,w0=63710088e-1*Math.PI/180,S0=hu.geometry.coordinates;function Q_(n,t){return Math.hypot(t.x-n.x,t.z-n.z)}function T0(n){const t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Q_(n[e-1],n[e]));return t}function E0(n,t,e){let i=0,s=t.length-1;for(;s-i>1;){const l=i+s>>1;t[l]<=e?i=l:s=l}const r=n[i],a=n[s],o=(e-t[i])/(t[s]-t[i]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function tx(){const[n,t]=S0[0],e=w0*Math.cos(t*Math.PI/180),i=S0.map(([w,_])=>({x:(w-n)*e,z:(t-_)*w0})),s=T0(i),r=s.at(-1);let a=0,o=0;for(let w=1;w<i.length;w++){const _=s[w]-s[w-1];_>o&&(o=_,a=(s[w]+s[w-1])/2)}const l=Array.from({length:bn},(w,_)=>E0(i,s,(a+_*r/bn)%r)),c=24,h=Array.from({length:c*2+1},(w,_)=>Math.exp(-.5*((_-c)/8)**2)),d=h.reduce((w,_)=>w+_,0),p=l.map((w,_)=>{let M=0,S=0;for(let R=0;R<h.length;R++){const T=l[(_+R-c+bn)%bn];M+=T.x*h[R],S+=T.z*h[R]}return{x:M/d,z:S/d}});p.push(p[0]);const f=T0(p),v=f.at(-1),g=bn/v,m=Array.from({length:bn},(w,_)=>E0(p,f,_/g)),u=m.map((w,_)=>{const M=m[(_+bn-1)%bn],S=m[(_+1)%bn];return Math.atan2(S.x-M.x,M.z-S.z)}),b=u[0],y=u.map((w,_)=>{if(_===0)return 0;const M=w-u[_-1];return Math.atan2(Math.sin(M),Math.cos(M))});for(let w=1;w<y.length;w++)y[w]+=y[w-1];const x=m[0],A=Math.cos(b),C=Math.sin(b),E=m.map(({x:w,z:_},M)=>{const S=M===0?y[bn-1]-nl:y[M-1],R=M===bn-1?nl:y[M+1],T=g*(w-x.x),P=g*(_-x.z);return{x:T*A+P*C,z:-T*C+P*A,y:0,heading:y[M],grade:0,k:(R-S)/2}});return E.push({...E[0],heading:nl}),E}const $c=tx();function ex(){const n=[];let t=0,e=0,i=0;for(let s=0;s<=bn;s++){const r=$c[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-i>12||a&&!o)&&(i-t>=8&&Math.abs(e)>=.0022&&n.push({start:t,end:i+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),i=s)}return n}const nx=ex(),du=1800,A0=5.6,ur=4.8,ix=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],yr=ix.map(([n,t,e])=>({start:n,end:n+t,k:e*Math.PI/180/(t-19)}));function R0(n){for(const{start:t,end:e,k:i}of yr){if(n<=t||n>=e)continue;const s=Math.min(1,Math.min(n-t,e-n)/19);return i*s**2*(3-2*s)}return 0}function C0(n){return .005+.023*Math.sin(n/80)+.014*Math.sin(n/39)+.01*Math.cos(n/21)}function sx(){const n=[];let t=0,e=0,i=0,s=0;for(let r=0;r<=du;r++){n.push({x:t,y:e,z:i,heading:s,k:R0(r),grade:C0(r)});const a=C0(r+.5),o=1/Math.hypot(1,a),l=R0(r+.5)*o;t+=o*Math.sin(s+l/2),e+=o*a,i-=o*Math.cos(s+l/2),s+=l}return n}const rx=sx(),zi=1500,Yc=1200,ax=3.9,je=(n,t,e)=>Math.min(e,Math.max(t,n)),ox=n=>n*n*(3-2*n),lx=3,P0=48,il=8.5,L0=.0015,I0=.25,uu=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],D0=[[104,126,100],[268,82,-44],[396,164,124]],fu=[...D0,...D0.map(([n,t,e])=>[n+Yc/2,t,e])];function U0(n,t=!1){for(const[e,i,s]of t?fu:uu){const r=Math.min(n-e,e+i-n);if(r<=0)continue;const a=Math.min(23,t?Math.round(i*.2):i*.2);return s*Math.PI/180/(i-a)*ox(Math.min(r/a,1))}return 0}function N0(n){return .071+.024*Math.sin(n/121)+.016*Math.cos(n/52)+.007*Math.sin(n/26)}function pu(n=!1){const t=[];let e=0,i=0,s=0,r=0;for(let a=0;a<=(n?Yc:zi);a++){const o=U0(a,n),l=n?0:N0(a);t.push({x:e,y:i,z:s,k:o,grade:l,heading:r});const c=n?0:N0(a+.5),h=1/Math.hypot(1,c),d=U0(a+.5,n)*h;e+=h*Math.sin(r+d/2),i+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const mu=pu(),cx=pu(!0);function qr(n){return n==="east"?$c:n==="bay"?cx:n==="rally"?rx:mu}const hx=mu[zi].y;function Kn(n,t){const e=qr(t),i=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(n/i):0,o=s?n-a*i:i-n,l=je(Math.floor(o),0,i-1),c=o-l,h=e[l],d=e[l+1],p=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+a*Math.PI*2,grade:p*(h.grade+(d.grade-h.grade)*c),k:p*(h.k+(d.k-h.k)*c)}}function dx(n,t=0){const{chassis:e,mass:i}=n,s=Za(n),r=i*e.yawRadius**2,a=je(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=n.grip*Xs(n,Vs[t])*e.cornerGrip*(1265/i)**.275*Vs[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*l,braking:Math.min(9.81*o,e.brakeForce/i)}}class ux{constructor(t,e,i=0,s=!0){U(this,"spec");U(this,"direction");U(this,"weather");U(this,"assisted");U(this,"loop");U(this,"lapLength");U(this,"length");U(this,"car");U(this,"setup");U(this,"phase","ready");U(this,"time",0);U(this,"progress",0);U(this,"offset",0);U(this,"headingError",0);U(this,"yaw",0);U(this,"lateral",0);U(this,"wheelAngle",0);U(this,"steering",0);U(this,"contact",0);U(this,"hits",0);U(this,"peakG",0);U(this,"vmax",0);U(this,"slide",0);U(this,"gas",0);U(this,"brake",0);U(this,"driftAngle",0);U(this,"drifting",!1);U(this,"driftPoints",0);U(this,"driftBonus",0);U(this,"line");U(this,"lock",0);U(this,"climbThrottle",1);U(this,"impacted",!1);U(this,"driftCornerMetres",0);U(this,"driftCorner",-1);U(this,"pullTime",0);U(this,"driftReady",!1);U(this,"counterTime",0);U(this,"scoring",!1);U(this,"eastSpeedPlan");U(this,"events",[]);U(this,"splits",[]);U(this,"turns");this.spec=t,this.direction=e,this.weather=i,this.assisted=s;const r=Vs[i],a=e==="rally"?.91:1;this.car=new hl(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=dx(t,i),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?bn:e==="bay"?Yc:e==="rally"?du:zi,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?nx:e==="rally"?yr:(e==="bay"?fu:uu).map(([c,h])=>{const d=e==="down"?zi-c-h:c;return{start:d,end:d+h,k:Kn(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(Vs[i].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),i=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs($c[a%this.lapLength].k);r=Math.min(r+2*s,i/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?zi-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return Kn(this.progress,this.direction)}get total(){return this.time+this.hits*lx-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=il||this.driftCornerMetres>=P0&&yr[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=I0?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>L0?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const i=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*i),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,i,s,r,a){const o=Math.sign(i),l=je(this.steering*2.2,-1,1),c=s&&e>6&&Math.abs(l)>.22,h=e>il&&Math.abs(i)>L0&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&l*o>.22:(!h||this.driftAngle*o<.09)&&(this.driftReady=!1),s||!this.driftReady||r*o>.1?this.counterTime=0:this.steering*o<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,p=c?l*(.31+a*.12):d?o*(.19+this.gas*.075):0,f=c?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(p-this.driftAngle)*(1-Math.exp(-t*f)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const i=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=je(e.brake,0,1),this.gas=je(e.gas,0,1)*(1-this.brake),this.steering+=(je(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=i.speed,o=this.phase==="running",l=this.direction==="rally",c=l&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&i.speed<11;this.climbThrottle=d?je(this.climbThrottle+(.15-i.slip)*t*2.8,.16,1):1;const p=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),f=this.assisted&&Math.abs(r.k)>.001?p:1,v=c?.17:0;if(i.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*f,v),lateral:this.lateral}),!o)return;if(l&&Math.abs(this.offset)>ur){const X=je((Math.abs(this.offset)-ur)/(A0-ur),0,1);i.speed*=Math.exp(-t*(.24+.66*X))}const g=(a+i.speed)*.5,m=this.setup,u=this.spec.chassis.wheelbase,b=m.grip/Math.hypot(1,r.grade),y=Za(this.spec),x=l&&this.updateDrift(t,g,r.k,c,e.steer,y.rearTorque),A=je((i.accel+9.81*r.grade)/b,-1,1),C=A**2*(A<0?.9:.93-.39*y.rearTorque),E=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),w=b*Math.sqrt(Math.max(.085,1-C))*(1-i.slip*.21)*(E&&x?1.1:1),_=Kn(this.progress+Math.min(12,g*.24),this.direction),M=Math.min(.42,1.48*u*b/Math.max(145,g**2));let S=Math.tan(M*this.steering+this.driftAngle*.36)/u;if(this.assisted){const X=_.k/(1-_.k*this.offset),Y=Math.max(5.6,g*.58),ot=Math.abs(e.steer)<.055?0:je(e.steer,-1,1),ut=this.line??this.offset,At=l&&(c||this.drifting),Vt=Math.min(g*.32,4.5)*ot*t*(At?.16:1),et=l?ur+.25:3.05;this.line=je(ut+Vt,-et,et);const V=(this.line-ut)/Math.max(.001,t*g),Q=2.08*(this.line-this.offset)/Y**2+(1.33*V-2.28*this.headingError)/Y;S=X+Q}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(S+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=je(Math.atan(u*S),-.49,.49);const R=g*Math.tan(this.wheelAngle)/u,T=w/Math.max(g,.7),P=m.response*(1+g/99)*(1+Math.max(0,A)*(.24-.2*y.rearTorque));this.yaw+=(je(R,-T,T)-this.yaw)*(1-Math.exp(-t/P)),this.yaw=je(this.yaw,-T,T),this.lateral=g*this.yaw,this.slide=je(Math.max((Math.abs(R)-T)*g/b,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,i.speed);const D=g*Math.cos(this.headingError)/(1-r.k*this.offset),k=D/Math.hypot(1,r.grade);this.headingError=je(this.headingError+(this.yaw-r.k*k)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const H=l?A0:ax;if(Math.abs(this.offset)>H){const X=Math.sign(this.offset);this.impacted||(i.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),i.speed*=Math.exp(-1.15*t),this.offset=X*H,this.headingError=-X*.082,this.yaw=r.k*i.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<H-.46&&(this.impacted=!1);if(this.scoring=!1,l&&E&&x&&!c&&this.gas>I0&&g>il&&this.contact===0&&Math.abs(this.offset)<ur-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const X=yr.findIndex(({start:ut,end:At})=>this.progress>=ut&&this.progress<At);this.driftCorner!==X&&(this.driftCorner=X,this.driftCornerMetres=0);const Y=Math.min(D*t,P0-this.driftCornerMetres);this.scoring=Y>0;const ot=je((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=Y,this.driftPoints+=Y*(2+5*ot),this.driftBonus+=Y*(.007+.014*ot)}this.progress+=D*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(D,.001),this.progress=this.length,this.phase="finished");const F=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=F&&this.splits.push(this.time-(this.progress-F)/Math.max(D,.001))}}const fr=n=>{const t=Math.round(Math.max(0,n)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},gu=n=>[Math.round((n.x*.7-n.z*.714)*.1),Math.round((n.z*.7+n.x*.714)*.1)],sl={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function fx(n){const e=qr(n).filter((a,o)=>o%5===0).map(gu),i=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...i)-6,Math.min(...s)-6,Math.max(...i)-Math.min(...i)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const px=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pSound"></button><button id="pPause" aria-label="一時停止">${ou}</button><button id="pLeave">タイトル</button></div>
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
    <div id="pNavi"><b aria-hidden="true"><svg viewBox="0 0 32 32"><path fill="currentColor" d="M2 30V19C2 12 7 8 14 8H19V1L31 11L19 22V15H14Q9 15 9 20V30Z"/></svg></b><span></span><strong></strong><small>km/h</small></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class mx{constructor(t,e,i){U(this,"view");U(this,"audio");U(this,"actions");U(this,"active",!1);U(this,"paused",!1);U(this,"page",document.createElement("section"));U(this,"run");U(this,"direction","up");U(this,"weather",0);U(this,"assist",!0);U(this,"budget",0);U(this,"acc",0);U(this,"keys",new Set);U(this,"touches",new Map);U(this,"padState",0);U(this,"padPresent",!1);U(this,"stageIndex",-1);U(this,"rallyBook",!1);U(this,"best",0);U(this,"rush");U(this,"bubbles");U(this,"dots");this.view=t,this.audio=e,this.actions=i,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=px,B("#game").append(this.page),this.rush=new su(B("#pLive")),this.bubbles=new ru(B("#pLive"),"road",()=>at.lettering),B("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(hu));const s=(r,a)=>{B("#p"+r).onclick=()=>{this.audio.unlock(),a()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),i.cars()});for(const[r,a]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=a,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Kt?this.official():this.brief()),s("Home",()=>this.exit()),s("Read",()=>Ga(this.rallyBook?"rally":"road",!0)),s("Continue",()=>{B("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Kt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const a=B("#p"+r);a.onpointerdown=o=>{o.button!==0||this.paused||(o.preventDefault(),a.setPointerCapture(o.pointerId),this.touches.set(o.pointerId,r),r==="Gas"&&this.start())},a.onpointermove=o=>{if(!this.touches.has(o.pointerId))return;const l=a.parentElement.getBoundingClientRect(),c=(o.clientX-l.left)/l.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&o.clientY<l.top+l.height*.09){this.touches.set(o.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(o.pointerId,h?c<.45?"Left":c>.55?"Right":"":c<.46?"Brake":"Gas")},a.onpointercancel=a.onpointerup=a.onlostpointercapture=o=>{this.touches.delete(o.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const a=r.code;if(!B("#pBrief").hidden){if(a==="Tab"){r.preventDefault();const o=["#pHome","#pRead","#pContinue"],l=o.findIndex(c=>B(c)===r.target);B(o[(l+(r.shiftKey?2:1))%3]).focus({preventScroll:!0})}a==="Escape"&&this.exit(),a==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),B("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyR","Enter"].includes(a)&&!(a==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(a==="KeyR")return this.retry();if(a==="KeyM")return this.sound();if(a==="KeyP"||a==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Kt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){a==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(a),["Space","KeyW","ArrowUp","Enter"].includes(a)&&this.start()}},!0),window.addEventListener("keyup",r=>this.keys.delete(r.code))}get book(){return this.rallyBook?hc:dc}get progress(){return this.rallyBook?mc():ld()}get stage(){return qt?this.book[this.stageIndex]:void 0}bestKey(){return gc(["nr-pass-v1",qt?"story":"free",at.car,this.direction,this.weather,+this.assist].join("-"))}sound(){this.actions.sound(),B("#pSound").innerHTML=Ya(at.muted),B("#pSound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=qt&&t==="rally",this.stageIndex=qt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(qt?0:ns().weather),this.active=!0,this.reset(),qt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,Tr(!1),this.actions.tune()}official(){Tr(!1),this.reset()}setup(){if(Kt)return this.tune();if(qt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,i=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");B("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${i}</div>
      <b>${t?sl[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+ce.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${fn(at.car).name}　/　所有 ${at.collection.length} 台　　所持金 ¥${at.cash.toLocaleString("ja-JP")}</div>`,B("#pBrief").hidden=!1,B("#pContinue").focus({preventScroll:!0}),Ga(this.rallyBook?"rally":"road")}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),B("#pBrief").hidden=!0,B("#pChapter").hidden=!t,B("#pLeave").textContent=B("#pExit").textContent=Kt?"本番に戻る":"タイトル",B("#pAgain").textContent=Kt?"再試走":"リトライ",B("#pCars").disabled=Kt,B("#pTune").textContent=Kt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,B("#pDrift").hidden=B("#pHand").hidden=!e,B(".p-course").hidden=!!t||this.rallyBook,B("#pWeather").hidden=!!t,t&&(B("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Kt&&t&&(B("#pChapter").textContent="試走中　／　賞金・記録なし"),B("#pSetup").textContent=Kt?"チューニング":t?"走行準備へ":"コース設定",B("#pAgain").hidden=!1,B("#hud").hidden=B("#shade").hidden=B("#rush").hidden=!0,B("#pLive").hidden=B("#pDialog").hidden=B("#pPause").hidden=!0,B("#pLeave").hidden=B("#pStart").hidden=!1,this.acc=0,this.budget=1;const i=this.run=new ux($n(at.tuning,fn(at.car)),this.direction,this.weather,this.assist);B("#pMap").innerHTML=fx(this.direction),this.dots=this.page.querySelector("#carDot"),B("#pTitle").textContent=(Kt?"試走　":"")+sl[this.direction],B("#pMode").textContent=(Kt?"試走　":qt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":i.loop?"CIRCUIT　 /　"+(i.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[a,o]of[["Hill",!i.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])B("#p"+a).setAttribute("aria-pressed",String(o));B("#pCredit").hidden=this.direction!=="east",B("#pDirection").hidden=i.loop||!!t||e;const s=i.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}B("#pSound").innerHTML=Ya(at.muted),B("#pSound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ"),B("#pCars").textContent=s.name+(Kt?"":"　›"),B("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+Ka(s).toFixed(2)+" kg/HP　回頭 "+Math.round(i.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",B("#pBest").textContent="BEST　"+(this.best?fr(this.best):"—"),B("#pRoute").textContent=(e?"RALLY SS":i.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+ce.weather[this.weather].name,B("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(hx)+" m",B("#pWeather").textContent="天候　"+ce.weather[this.weather].name+" ›",B("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",i.loop),B("#pClock").textContent=fr(0),this.pin(this.page.querySelector("#destination"),r||e?i.lapLength:0),this.update()}help(){if(this.direction==="rally"){B("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}B("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),B("#hud").hidden=B("#shade").hidden=B("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!B("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),B("#pStart").hidden=B("#pLeave").hidden=!0,this.page.classList.add("live"),B("#pLive").hidden=B("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){if(this.clear(),this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")return;this.paused=!0,this.audio.pause(!0),B("#pDialog").hidden=B("#pResume").hidden=!1,B("#pSummary").innerHTML='<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2><button id="pLettering"></button>',this.bubbles.reset(this.run.hits);const t=B("#pLettering"),e=()=>{t.textContent="擬音表示　"+za[at.lettering]+"　›"};e(),t.onclick=()=>{at.lettering=at.lettering==="ink"?"latin":at.lettering==="latin"?"off":"ink",wn(),e()}}resume(){this.audio.pause(!1),this.paused=!1,B("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,i=this.stage,s=!!i&&$0(i,t);this.audio.beep(i&&!s?"lose":"win");const r=!Kt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?at.rallyChapter++:at.roadChapter++);const a=qt&&!Kt?ce.rewards[this.direction]+(t.hits===0?ce.rewards.clean:0)+(r?i.bonus:0):0;i&&this.progress>this.stageIndex&&(B("#pAgain").hidden=!0,B("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),at.cash+=a;const o=Kt?ad(this.bestKey(),t.total):null;let l=Kt||wn();if(e&&!Kt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}B("#pDialog").hidden=!1,B("#pResume").hidden=!0;const c=Kt?o:this.best,h=l?c?(Kt?"前回の試走比　":"前のベスト比　")+(t.total>=c?"+":"−")+Math.abs(t.total-c).toFixed(3)+" 秒":Kt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",p=t.splits.map((m,u)=>`<span>${t.loop?"L":"S"}${u+1} <b>${(m-(t.splits[u-1]||0)).toFixed(2)}</b></span>`).join(""),f=d&&t.driftPoints<(i?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",v=Kt?"試走結果　／　賞金・章・本番記録に影響なし":qt?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",g=i?(s?Kt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+i.goal:"";if(B("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Kt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${sl[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${ce.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${fr(t.total)}</h2>
        <b class="${c&&t.total<c?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${fr(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${p}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${v}</span></div>
      <div class="p-hint">${f}</div>
    </section>`,i&&!Kt){const m=Qu(this.rallyBook?"rally":"road",this.stageIndex,t);gd(B("#pSummary .p-hint"),m,()=>s?this.setup():this.retry())}}pin(t,e){const[i,s]=gu(qr(this.direction)[Math.round(e)]);t.setAttribute("cx",String(i)),t.setAttribute("cy",String(s))}update(){const t=this.run,e=t.at,i=t.car,s=(h,d)=>{const p=B("#p"+h);p.textContent!==d&&(p.textContent=d)};if(this.pin(this.dots,t.position),B("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t),this.rush.draw(i.speed,t.lateral/Math.max(t.setup.grip,1),Math.max(t.slide,Math.abs(t.driftAngle)),!0);const r=t.bend,a=t.advice,o=a.brake;B("#pNavi").classList.toggle("braking",o);const l=B("#pNavi"),c=r?r.k>0?"right":"left":"end";if(l.dataset.turn!==c&&(l.dataset.turn=c,l.setAttribute("aria-label",r?r.k>0?"右カーブ":"左カーブ":"ゴール")),s("Navi span",r?o?"ブレーキ":a.dist?a.dist+" m":"旋回中":"FINISH"),s("Navi strong",r?String(a.limit):""),s("Clock",fr(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const h=t.driftCue,d=h==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),p=h==="counter"||h==="pull"?d>0?"right":"left":"";this.page.dataset.cue!==h&&(this.page.dataset.cue=h),this.page.dataset.turn!==p&&(this.page.dataset.turn=p);const f=d>0?"右":"左",v=h==="pull"?f+" ＋ サイド":h==="counter"?f+"へ切り返す":h==="power"?"アクセル ON":h==="score"?"加点中":"";s("Drift label",v||"DRIFT"),B("#pDrift").classList.toggle("on",h==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),B("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+i.gear),s("Speed",String(Math.round(i.speed*3.6))),B("#pRev i").style.width=Math.min(100,100*i.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),B("#pAlert").classList.toggle("contact",t.time>=.79&&t.contact>0),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(p=>!!p&&p.connected&&p.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=p=>t?.buttons[p]?.value||0,i=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=i&~this.padState;this.padState=i,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(p,...f)=>f.some(v=>this.keys.has(v))||Array.from(this.touches.values()).includes(p),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[p,f]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])B("#p"+p).classList.toggle("held",f);return{gas:h,brake:d,steer:o,handbrake:c}}frame(t){const e=B("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},i=this.run,s=!this.paused&&(i.phase==="running"||i.phase==="countdown");if(s){this.acc+=t;const l=Math.ceil(-i.time),c=i.hits;for(;this.acc>=1/120;)i.step(1/120,e),this.acc-=1/120;i.hits>c&&this.audio.impact(i.car.speed),l>0&&Math.ceil(-i.time)<l&&this.audio.beep(i.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||i.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&i.progress===i.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(i,a,s),!s)return;if(this.update(),i.progress===i.length)return this.finish();const o=i.car;this.audio.update({spec:o.spec,rpm:o.rpm,speed:o.speed,throttle:i.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{gravel:i.direction==="rally",drift:Math.abs(i.driftAngle),lateral:i.lateral,brake:i.brake,slide:i.slide,weather:i.weather}})}}function vu(){const n=new Float32Array(13800);for(let s=0;s<n.length;s++)n[s]=Math.random();const t=new Ee;t.setAttribute("position",new qe(n,3));const e=new $e({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0}},vertexShader:`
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
    }`}),i=new kc(t,e);return i.frustumCulled=!1,i.renderOrder=7,i}function gx(n){const t=ue(1024,256,e=>{const i=e.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#111218"],[.16,"#2c2c31"],[.31,"#333539"],[.64,"#34363a"],[.75,"#292b31"],[.82,"#3a3b40"],[.89,"#27292e"],[1,"#14151a"]])i.addColorStop(a,o);e.fillStyle=i,e.fillRect(0,0,1024,256);const s=(a,o,l,c)=>{e.fillStyle="#101117",e.fillRect(a,o,l,c),e.fillStyle="#54555a",e.fillRect(a,o+c,l,1.15)},r=n==="race"?[87,137]:n==="wet"?[56,84,112,140,168]:n==="snow"?[79,144]:n==="sport"?[64,104,130,163]:[64,94,126,156];for(const a of r)s(0,a,1024,n==="race"?3:n==="wet"?10:6);for(const a of[201,206,239,249])s(0,a,1024,1.7);for(let a=-2;a<66;a++){const o=a*16;if(n!=="race"){if(n==="snow"){for(const l of[0,7]){e.lineWidth=l===0?4:1.2,e.strokeStyle="#0d0e12",e.beginPath();for(let c=0;c<20;c++)e.lineTo(o+l+3*(c%2)+.105*Math.abs(10-c)**2,36+8*c);e.stroke()}continue}for(const l of[-1,1]){if(n==="sport"&&l===-1&&a%2===0)continue;const c=l===1?158:68;e.beginPath(),e.moveTo(o+7,c-l*21),e.lineTo(o+1,c),e.lineTo(o-1,c+l*15),e.lineTo(o+5,c+l*35),e.lineWidth=n==="wet"?6:3.8,e.strokeStyle="#101118",e.stroke(),e.lineWidth=1,e.strokeStyle="#020309",e.stroke()}a%2===0&&(e.beginPath(),e.moveTo(o,94),e.lineTo(o+10,108),e.lineTo(o,126),e.strokeStyle="#191b20",e.lineWidth=3,e.stroke())}}e.textAlign="center",e.font="italic 900 24px Arial";for(let a=0;a<2;a++){const o=124+512*a;for(const[l,c]of[[-1,"#101217"],[1,"#77777a"],[0,"#42444b"]])e.fillStyle=c,e.fillText("AXION",o,232+l),e.fillText(n==="race"?"RACE":n==="wet"?"RAIN":n==="snow"?"SNOW":n==="sport"?"SPORT":"RADIAL",o+256,232+l);for(let l=0;l<2;l++)for(let c=0;c<17;c++)e.fillStyle=c%2?"#24262b":"#4a4c52",e.fillRect(o+97+4*c+l*256,218,2,9)}});return t.flipY=!1,t.wrapS=En,t.anisotropy=2,t}function _u(n,t){const e=[0,.08,.151,.228,.66,.752,.814,.917,1],i=n.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,t>0?1-i.getX(s):i.getX(s),e[s%e.length])}const k0=new Map;function xu(n){const t=Oe.tires.find(i=>i.pattern===n)?.id??"stock";let e=k0.get(t);return e||(e=gx(t),k0.set(t,e)),e}function Mu(){return new $e({side:sn,uniforms:{rubber:{value:xu()},studio:{value:!1}},vertexShader:`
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
    }`})}const rc={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function vx(n){const{square:t,hatch:e,low:i}=n;return Ft(16777215,ue(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,l)=>r.addColorStop(l/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),n.vintage){const o=n.id==="shiden"||n.id==="kiri"?2:1;for(let l=0;l<o;l++){s.fillStyle="#141827",s.fillRect(403/o*l+5,9,403/o-4,110);const c=n.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,p)=>h.addColorStop(p/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/o*l+16,21,403/o-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(l+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(n.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=n.id==="guren"?4:n.id==="tsuki"?2:3;for(let l=0;l<o;l++){const c=320/o,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(n.id==="sora"||n.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=i?3:2;for(let o=0;o<a;o++){const l=16+404*(o+.5)/a,c=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([p,f])=>d.addColorStop(+p,String(f))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function _x(){const n=ue(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Ft(16777215,n)}function ka(n,t,e,i,s,r=.012){st(n,e,13,6,i);for(const a of[0,1,2,3])st(n,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,p]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][a];return Mt(i(d,p),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function xx(n,t,e,i){const{snout:s,modern:r,gt:a,id:o,open:l,hatch:c,square:h,vintage:d,low:p,touring:f}=t,{paint:v,metal:g,trim:m,smoke:u}=e,b=o==="guren"||o==="enrai"||o==="hayate",y=o==="ibuki",x=o==="hakurei"||o==="kagero",A=(C,E)=>{const w=C*2-1,_=b?.496+.102*Math.sin(E*2.68):f?.491-.084*E:l?.455-.113*(1-E)**2:x?.552-.069*E:c?.406+.082*E:.518-.046*E,M=b?.015*w*w:l?.058*w*w:.006*w*w,S=b?.176:x?.19:.204,R=b?.511:l?.467:x?.456:d?.388:.43;return s(_*w*(1-(l?.128:.044)*(2*E-1)**6),Z(S,R,E)+M*(1-.63*E),.018)};ka(n,a||l?m:v,i,A,-1,.031);for(let C=0;C<(d?3:5);C++)st(n,b?u:m,16,1,(E,w)=>Mt(A(E,.146+.138*C+.028*w),0,0,-.011));if(!p&&!b){const C=(E,w)=>{const _=rc[o]?rc[o][0]-.064:y?.307:f?.285:x?.244:c?.189:.246;return s((2*E-1)*(_+.041*w),.535+(f?.148:h?.124:.092)*w,.013)};if(ka(n,f?g:m,i,C,-1,.062),f&&!d)for(let E=0;E<10;E++)st(n,g,2,4,(w,_)=>Mt(C(.055+E*.097+.009*w,_),0,0,-.009));for(const E of[-1,1])W(n,g,.014*E,.587,-2.152,.018,.068,.021,.005).rotation.z=E*-.46}for(const C of[-1,1]){const E=(w,_)=>{const M=b?Z(.555+.119*_,.922-.022*_,w):l?Z(.563+.089*_,.814+.036*_,w):Z(.578+.039*_,.866-.027*_,w),S=b?.181+.241*_+.061*w:y?.211+.234*_:.23+.158*_+.026*w;return s(C*(M-.018*(2*w-1)*(2*_-1)**4),S,.019)};if(ka(n,b?m:v,i,E,-1,.052),b||r||l)for(let w=0;w<(l?1:3);w++)st(n,w===2&&r?g:m,9,3,(_,M)=>Mt(E(_,(l?.54:.22+w*.256)+.069*M),0,0,-.015-.022*M));else{const w=y?.076:d?.035:.042,_=E(.522,.481);for(const[M,S]of[m,g,u].entries()){const R=Ut(n,new zn(w*(1-M*.143),16,9),S,...Mt(_,0,0,.008-M*.011));R.scale.z=.52}}(a||r)&&st(n,m,16,5,(w,_)=>s(C*(.451+.534*w),.12+.046*_+.06*w**4,.045+.009*Math.sin(_*Math.PI)))}if(st(n,m,34,3,(C,E)=>s((2*C-1)*.99,.122+.036*E,a?.042:.017)),h&&!t.design)for(const C of[-1,1])for(let E=0;E<4;E++)st(n,m,4,2,(w,_)=>Mt(t.top(C*(.23+w*.23),-1.57+E*.08+_*.046),0,.006))}function Mx(n,t,e,i,s,r,a,o){const l=(c,h)=>{for(let d=1;d<h.length;d++){const[p,f]=h[d-1],[v,g]=h[d];st(n,c,24,1,(m,u)=>{const b=Math.PI*m*2,y=r*Z(p,v,u);return[e+y*Math.cos(b)*a,i+y*Math.sin(b),s+Z(f,g,u)+.011*Math.sin(b)]})}};l(t.trim,[[.91,-.176],[1,-.031]]),l(t.metal,[[1,-.036],[1,-.005],[1.034,.002],[.96,.008],[.846,.006],[.808,-.013]]),l(t.black,[[.823,-.012],[.806,-.088],[0,-.09]]),o&&l(t.smoke,[[1.006,-.029],[1.007,-.012]])}function bx(n,t,e,i){const{id:s,modern:r,gt:a,tail:o,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:p,paint:f,black:v,light:g}=e,m=s==="guren"||s==="enrai",u=m||s==="hayate"||s==="tsuki",b=s==="guren",y=s==="momo",x=!y&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),A=b?.046:r?.048:a?.061:c?.037:.049,C=c?.158:u?.212:.165,E=y?.08:b?.625:l?.637:u?.653:.591;if(u||y){const w=S=>{const R=Math.abs(S);return m?.26+.125*R**2+.095*R**8:r?.219+.144*R*R:y?.298-.106*R*R:.205+.082*R*R},_=(S,R)=>{const T=S*2-1;return o(T*(.946-.026*R),Z(.114,w(T),R),.018)};st(n,p,38,9,_),ht(n,v,38,.007,S=>_(S,1)),(m||s==="hayate")&&(ht(n,f,34,.009,S=>Mt(_(S,.917),0,0,.006)),W(n,v,0,.18,2.206,.205,.07,.019,.008),y||W(n,g,0,.193,2.223,.145,.035,.013,.004));const M=y?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const S of M)st(n,p,10,5,(R,T)=>{const P=Math.PI*2*R;return[S*(1.158-.158*T)+.011*Math.sin(P),.086+T*(m?.149:.119),2.164+.126*Math.cos(P)-.026*T]})}(l||c)&&ht(n,d,39,.007,w=>o((w*2-1)*.969,.538,.01));for(const w of[-1,1]){if((!h||r)&&!c){const R=(T,P)=>{const D=m?.638+.215*T:.585+.224*T;return o(w*D,(m?.448:r?.386:.324)+.026*P+(m?.029:.008)*T,.023)};if(m){const T=(P,D)=>o(w*(.596+.263*P+.035*D),.361+(m?.143:.115)*D+.027*P,.018);ka(n,p,i,T,1,.053);for(let P=0;P<2;P++)st(n,p,8,2,(D,k)=>Mt(T(D,.216+P*.221+k*.075),0,0,.016))}st(n,v,10,2,R),st(n,g,9,1,(T,P)=>Mt(R(.047+.911*T,.164+.67*P),0,0,.003))}if(!y&&w>0&&!x)continue;const _=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,M=b?.147:A*_+.026,S=w*E;st(n,v,26,3,(R,T)=>{const P=2*Math.PI*R,D=S+Math.cos(P)*M*T;return o(D/(t.square?.904:.879),C+Math.sin(P)*(A+.026)*T,.025)});for(const R of b?[-.065,.065]:[0])Mx(n,e,S+R,C,o((S+R)/.901,C)[2]+.085,A,_,m||a)}return{x:-E,y:C,twin:x||y}}function yx(n,t,e){const{id:i,open:s,top:r,tail:a,side:o,snout:l,vintage:c,modern:h,wb:d,front:p,hatch:f}=t,{paint:v,trim:g,metal:m,black:u,smoke:b,light:y}=e,x=-1,A=d+.294;ht(n,g,24,.0029,w=>{const _=w*2*Math.PI,M=S=>c?Math.sign(S)*Math.abs(S)**.48:S;return Mt(o(x,A+.099*M(Math.cos(_)),.742+.066*M(Math.sin(_))),-.006)});for(const w of[-1,1]){ht(n,g,12,.003,M=>Mt(o(w,Z(-1.836,-1.582,M),.548+M*.053),w*.004));const _=o(w,-.985,.659);h?W(n,m,1.026*w,.91,-.764,.115,.012,.019,.005).rotation.y=w*.245:(W(n,g,..._,.025,.041,.093,.012),W(n,c?Ft(13986069):m,...Mt(_,.011*w),.015,.028,.077,.009)),f&&ht(n,g,23,.004,M=>a(w*(.582+.112*M),.569+M*.331,.006))}const E=i==="fuji"||i==="shiden";if(s){st(n,g,28,13,(w,_)=>Mt(r((2*w-1)*(.92-.14*_**5),Z(p+.052,.743,_)),0,.009)),W(n,u,0,.914,.184,1.308,.069,.858,.033),W(n,g,0,.941,p+.131,1.25,.067,.139,.024);for(const w of[-1,1])W(n,g,w*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,W(n,u,w*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,W(n,v,w*.369,1.079,.457,.27,.042,.039,.009),ht(n,i==="reika"?g:m,22,.026,M=>[w*.365+.183*Math.cos(M*Math.PI),.927+.312*Math.sin(M*Math.PI),.512]),st(n,b,8,14,(M,S)=>Mt(r(w*Z(.991,.804,S),Z(-1.035+.725*S,p+.044,M)),w*.013,.014)),Ut(n,new zn(1,18,8),i==="reika"?v:g,w*.365,.88,.694).scale.set(.238,.149,.323);ht(n,g,24,.024,w=>Mt(r((2*w-1)*.802,p+.029),0,.014)),ht(n,y,12,.012,w=>Mt(r((2*w-1)*.249,.928),0,.012))}if(c){const w=i==="kiri",_=E?m:g;for(const M of[-1,1]){const S=d-t.archR-.002,R=d+t.archR+.002;for(const[T,P]of[[-1.84,-R],[-S,S],[R,1.84]]){const D=(k,H,F,X)=>st(n,k,21,4,(Y,ot)=>Mt(o(M,Z(T,P,Y),Z(H,F,ot)),M*X*(1-.97*Math.pow(Math.abs(Z(T,P,Y))/1.84,40))));w&&D(g,.145,.438,.013),D(g,w?.428:.405,w?.479:.467,.02),D(_,.445,.454,.023),(i==="shiden"||w||i==="anzu")&&D(w?g:m,.49,.508,.012),w&&T===-S&&D(g,.126,.239,.047)}if(i==="shiden"||i==="kiri")for(let T=0;T<4;T++)st(n,g,7,3,(P,D)=>{const k=Z(.63,1.027,P)-.243*D;return Mt(r(M*(.97-.032*T-.022*D),k-.07*T),M*.025,.012)})}if(!e.panels)for(const M of[a,l]){const S=(R,T,P,D)=>st(n,R,70,6,(k,H)=>Mt(M(k*2-1,Z(T,P,H),D),.003*(k*2-1)));S(g,.411,.479,.012),S(_,.452,.468,.016),w&&S(g,.145,.441,.009)}if(E&&!e.panels){for(let M=0;M<3;M++)st(n,m,12,1,(S,R)=>l((2*S-1)*.232,.546+M*.036+.01*R,.021));ht(n,m,36,.009,M=>a((M*2-1)*.97,.559,.013))}if(i==="nagi"){const M=Ft(15006207);for(const S of[-1,1]){const R=.556*S;W(n,g,R,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,W(n,v,R,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,W(n,m,R,.839,-1.903,.305,.124,.033,.011),W(n,M,R,.839,-1.926,.273,.097,.019,.008)}for(let S=0;S<8;S++){const R=.528+.135*S;st(n,g,22,3,(T,P)=>Mt(r((2*T-1)*.733,R+P*.098),0,.028+.009*P))}for(const S of[-1,1])ht(n,g,20,.014,R=>Mt(r(.733*S,.528+1.044*R),0,.03))}}if(i==="seto")for(const w of[-1,1]){ht(n,m,28,.021,_=>Mt(r(w*.656,Z(-.54,1.348,_)),0,.016+.075*Math.sin(_*Math.PI)**.4));for(const _ of[-.491,.453,1.29])W(n,g,...r(w*.656,_),.067,.123,.142,.015)}if(i==="ibuki"){W(n,v,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,W(n,g,0,.88,-1.71,.61,.087,.032,.012);for(const w of[-.228,-.075,.075,.228])W(n,u,w,.881,-1.731,.135,.066,.012,.004)}if(i==="enrai"){st(n,g,32,12,(w,_)=>Mt(r((2*w-1)*(.667+.077*_),Z(-1.84,-1.142,_)),0,.008));for(const w of[-1,1])for(let _=0;_<4;_++){const M=-1.65+.091*_;st(n,u,8,3,(S,R)=>Mt(r(w*(.256+.295*S),M+.051*R-.047*S),0,.017)),st(n,g,8,1,(S,R)=>Mt(r(w*(.256+.295*S),M+.026*R-.047*S),0,.026+.015*R))}}if(h||i==="enrai"){for(const w of[-1,1]){if(i==="enrai"){const _=(M,S)=>{const R=.583+.227*M+.103*(1-S),T=.321+.236*S+.075*M-.051*M*(1-S);return Mt(o(w,R,T),w*(.011+.046*S*M))};st(n,g,16,8,_),ht(n,v,18,.018,M=>_(M,1)),ht(n,v,12,.015,M=>_(1,M));for(let M=0;M<3;M++)st(n,u,9,3,(S,R)=>Mt(_(S,.21+.196*M+.079*R),w*(.005+.013*R)))}else if(i==="guren"||i==="tsuki"){const _=(M,S)=>Mt(o(w,-.859+M*(i==="tsuki"?.342:.214)+.026*S,.674+.045*S-.024*M+.01*S*M),w*.016);st(n,g,12,5,_),ht(n,m,13,.006,M=>_(M,.922)),ht(n,b,13,.006,M=>_(M,.415))}t.gt&&st(n,g,20,4,(_,M)=>Mt(o(w,(_*2-1)*(d-.391),.113+.068*M+.105*M*_**6),.06*w)),i==="guren"&&st(n,v,16,1,(_,M)=>Mt(o(w,(_*2-1)*.89,.119+.012*M),.064*w))}t.gt&&st(n,g,34,5,(w,_)=>l((2*w-1)*.98,.106+.043*_,.048)),!f&&!s&&st(n,g,14,6,(w,_)=>{const M=w*Math.PI*2;return[.037*Math.sin(M)*(1-_),t.roof-.043+.107*_,t.rear-.124+.135*Math.cos(M)*(1-_)+.087*_]}),(i==="guren"||i==="tsuki")&&st(n,y,28,2,(w,_)=>a((2*w-1)*.298,.699+_*.014,.022))}}function wx(n,t,e){const{front:i,rear:s,rearBase:r,roof:a,top:o,glassInset:l,doors:c,hatch:h,vintage:d,touring:p,modern:f}=t,{paint:v,trim:g,metal:m,black:u,window:b,backlight:y}=e,x=l+.012,A=.992,C=(T,P)=>T?r-.025-.065*P*P:-1.111+.078*P*P,E=(T,P)=>T?s-.069*P*P:i+.076*P*P,w=T=>Z(x-.012,x-.046,T),_=p||d,M=(T,P,D=.009)=>ht(n,T,24,D,P);for(const T of[!1,!0]){const P=T?1:-1,D=w(0),k=C(T,1),H=(F,X)=>{const Y=2*F-1;return o(w(X)*Y,Z(C(T,Y),E(T,Y),X))};st(n,v,52,19,(F,X)=>{const Y=2*F-1;return o(Y,Z(P*1.84,C(T,Math.min(1,Math.abs(Y)/D)),X))}),st(n,T?y:b,28,12,H),M(g,F=>H(F,0),.016),M(g,F=>H(F,1),.013);for(const F of[-1,1])st(n,v,5,14,(X,Y)=>o(F*Z(w(Y),x,X),Z(k,E(T,1),Y))),M(g,X=>H((F+1)/2,X),.009),_&&M(m,X=>Mt(H((F+1)/2,X),.009*F,.005),.004);if(T)h&&(ht(n,g,12,.012,F=>Mt(H(.426+.321*F,.108+.058*F),0,.007,.016)),W(n,g,...Mt(H(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const F of[0,.418])ht(n,g,12,.008,X=>Mt(H(.037+F+X*.401,.049+.053*X),0,.008)),ht(n,g,6,.01,X=>Mt(H(.095+F+X*.226,.017+.066*X),0,.007))}const S=w(1);st(n,v,38,17,(T,P)=>{const D=x*(2*T-1),k=Math.min(1,Math.abs(D)/S);return o(D,Z(E(!1,k),E(!0,k),P))});for(const T of[-1,1]){const P=C(!1,1),D=C(!0,1),k=Y=>Z(-.946,i+.141,Y)+.063*Y**6,H=Y=>Z(Math.min(D-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),Y)-.066*Y**6,F=(Y,ot)=>o(T*Z(A,x,ot),Y),X=(Y,ot)=>F(Z(k(ot),H(ot),Y),ot);st(n,b,31,12,X),st(n,v,5,14,(Y,ot)=>F(Z(P,k(ot),Y),ot)),st(n,v,12,14,(Y,ot)=>F(Z(H(ot),D,Y),ot)),st(n,v,33,2,(Y,ot)=>o(T*Z(A,1,ot),Z(P,D,Y)));for(const Y of[0,1])M(g,ot=>X(Y,ot),.014),M(g,ot=>X(ot,Y),.013),_&&M(m,ot=>Mt(X(ot,Y),T*.012,.006),.006);for(const Y of c&&h?[.062,.987]:c?[.062]:[.516]){const ot=(ut,At)=>Mt(F(Math.min(H(At)-.008,Y+At*(c?.044:-.094))+(ut-.5)*(c?.107:.058),At),T*.008,.004);(c||h||d||s>.56)&&(st(n,g,2,13,ot),M(u,ut=>Mt(ot(.48,ut),.004*T),.004))}M(g,Y=>Mt(o(T*Z(.778,.885,Y),Z(r,1.829,Y)),0,.004),.0034),e.panels||M(g,Y=>Mt(o(T*Z(.612,.772,Y),Z(-1.84,-1.041,Y)),0,.004),.0038)}const R=a-.414;W(n,u,0,.743,.082,1.449,.108,2.26,.037),W(n,g,0,.814,-.781,1.316,.119,.418,.047),W(n,u,.34,.866,-.649,.435,.092,.152,.044),W(n,g,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),W(n,u,0,a-.164,i-.038,.243,.068,.045,.014),W(n,u,0,a-.111,i-.042,.021,.11,.023);for(const T of[-1,1]){W(n,g,T*.355,R+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const P of[-1,1])W(n,g,T*.355+P*.185,R+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const P of[-1,1])W(n,m,T*.355+P*.067,R+.197,.174,.011,.095,.011);W(n,g,T*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,W(n,u,T*.728,.782,0,.071,.133,1.829),c&&W(n,g,T*.36,a-.327,.897,.227,.178,.122,.041)}(f||p)&&W(n,u,0,.91,-.723,.253,.114,.055,.009)}function Sx(n,t,e){const{paint:i,trim:s,smoke:r,black:a}=e,{id:o,year:l}=t,c=Xr[o],h=qc[o],d=l<1990,p=l>=2010,f=o==="wakaba"||h?.kind==="hatch"||h?.kind==="wagon",v=o==="hakurei"||d&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||h?.kind==="open"||h?.kind==="fastback"&&!v,m=o==="raijin",u=h?.kind==="open",b=h?.kind==="sedan"||h?.kind==="wagon"||o==="hayate",y=1.84,x=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",A=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),C=o==="nagi"||o==="homura"||o==="reika",E=A||o==="kiri"||o==="hayate"||o==="shiden",w=p&&!u?.032:A?.02:0,_=A?.02:p?.013:E?.008:0,M=h?.scale??(f?[.874,1,.907]:v?[.918,1,1.039]:g?[.917,1,.98]:m?[.911,1,1.018]:[.905,1,1.01]),S=t.chassis.wheelbase/(2*M[2]),R=M[1]/M[2],T=Se([[-1.84,c?.front??(C?.693:v?.755:p?.729:.708)],[-1.39,p||A?.818:.787],[-.83,.813],[.1,p&&!u?.848:.816],[.72,p?.904:A?.87:.849],[1.34,(p?.929:d?.856:g?.9:.872)+w],[1.84,c?.rear??(f?.907:v?.886:g?.853:.876)+w]]),[P,D,k,H]=h?.cabin??[v?-.54:f?-.58:g?-.286:-.404,f?1.202:v?.7:g?.388:m?.532:.581,f?1.818:v?1.398:g?1.746:m?1.612:1.573,f?1.432:v?1.362:g?1.232:m?1.29:1.313],F=H+(f?.019:C?.014:A?.012:0),X=d?.843:p?.874:.858,Y=Se([[-1.84,T(-y)+.028],[-1.35,.812],[-1.13,X],[Z(-1.13,P,.192),Z(X,F,.17)],[Z(-1.13,P,.79),Z(X,F,.78)],[P,F-(d?.029:.066)],[Z(P,D,.49),F],[D,F-(d?.022:.039)],[Z(D,k,.216),Z(F,T(k)+.045,.224)],[Z(D,k,.834),Z(F,T(k)+.045,.856)],[k,T(k)+.048],[1.84,T(y)+.032]]),ot=Se([[-1.84,.872],[-1.34,(d?.929:.945)+_*.82],[-.78,.9],[-.06,.891],[.63,.916+_*.41],[S,(p&&!f?1.008:g?.992:f?.935:.97)+_],[1.84,(v?.927:.894)+_*.95]]),ut=Se([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),At=t.wheelRadius/M[1],Vt=At,et=At+(x||f||d?.051:.039),V=et*R;function Q(rt,Rt){const ct=Math.abs(Math.abs(rt)-S),Dt=T(rt),te=Dt-(p?.132-.042*rt:.093),Ot=(p?.023:.012)*Math.exp(-(((Rt-te)/.035)**2)),N=(A?.023:p?.018:d?.005:.009)*(1-Ie(.57,1.05,Math.abs(rt)))*Math.exp(-(((Rt-.377-.057*rt)/.133)**2)),L=(p?1.4:d?.52:1)*Ie(.26,.65,Rt)*(1-Ie(.29,.655,ct))*(v?.018:.028);return ot(rt)+ut(Rt)*(d?.58:1)+L+Ot-N-(v?.041:.061)*Ie(Dt-.079,Dt,Rt)}const _t=(rt,Rt,ct)=>[rt*Q(Rt,ct),ct,Rt],Et=d?.812:f||x?.805:v?.792:A?.745:p?.738:.762,dt=Se([[0,1],[.43,.983],[Et-.054,.954],[Et,.895],[Z(Et,1,.75),.23],[1,0]]),It=(rt,Rt)=>{const ct=T(Rt),Dt=Y(Rt)-ct,te=Q(Rt,ct),Ot=Math.abs(rt),N=Ie(.045,.204,Dt),L=Ie(.81,1.44,Rt)*(A?.058:g?.031:.012),j=dt(Ot);let nt=ct+Dt*Z(1-Ot*Ot,j,N);const it=1-Ie(-1.37,-1.085,Rt);if(nt+=it*((p?.048:.024)*Math.exp(-(((Ot-.736)/.148)**2))-(C?.035:.015)*(1-Ot*Ot)),d||(nt+=.024*(1-Ie(.43,.615,Ot))*it),!f&&A&&(nt+=.034*Ie(.52,.821,Ot)*(1-Ie(.83,1,Ot))*Ie(.404,1.34,Rt)),u){const Tt=1-Ie(P+.055,P+.087,Rt),mt=ct+.043*(1-Ot*Ot);nt=Z(nt,Z(mt,nt,Tt),1-Ie(.785,1.12,Rt))}const K=f?.212*(1-Ot**6)*Ie(1.06,1.826,Rt):0;return[rt*(te-L*N*j),nt,Rt+K]},fe=Se([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),O=Se([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function le(rt,Rt,ct){const Dt=Math.abs(Rt),te=rt?y:-y;if(c){const K=Q(te,ct),Tt=Q(te,Math.min(ct,.62)),mt=Z(K,Tt,.56*(1-Ie(.77,.99,Dt))*(1-Ie(T(te)-.09,T(te),ct)));return[Rt*mt,ct,te+(rt?1:-1)*I3(c,rt,Rt,ct)]}const Ot=(rt?fe:O)(ct)-y,N=d?.049:v?.106:u?.47:g?.37:.249,j=1-N*(Rt*Rt)-(1-N)*Math.pow(Dt,d?32:v?19:12),nt=p||A?(rt?.027:.035)*Ie(.48,.812,Dt)*(1-Ie(.89,.997,Dt))*Math.sin(Math.PI*Ie(.24,.59,ct)):0,it=rt?.063*(1-Ie(.218,.317,Dt))*Ie(.243,.325,ct)*(1-Ie(.502,.563,ct)):0;return[Rt*Q(te,ct),ct,te+(rt?1:-1)*(Ot*j-it-nt)]}const Jt=(rt,Rt,ct=0)=>Mt(le(!0,rt,Rt),0,0,ct),Yt=(rt,Rt,ct=0)=>Mt(le(!1,rt,Rt),0,0,-ct);for(const rt of[-1,1]){const Rt=it=>Math.abs(Math.abs(it)-S),ct=it=>{const K=Rt(it);return K<V?Vt+Math.sqrt(V*V-K*K)/R:.145},Dt=[-y,-S-V-.008,-S+V+.008,S-V-.008,S+V+.008,y];for(let it=0;it<5;it++){const K=it%2,Tt=K?34:it===2?18:6,mt=xt=>Z(Dt[it],Dt[it+1],K?(1-Math.cos(xt*Math.PI))*.5:xt),Nt=it===2&&e.panels&&o!=="raijin"?e.panels:void 0,Gt=st(n,Nt??i,Tt,16,(xt,Ht)=>{const G=mt(xt),pt=T(G),bt=ct(G),Pt=Z(bt,pt,1-(1-Ht)**1.32);return _t(rt,G,Pt)});if(Nt&&v0(Gt,"side",(xt,Ht)=>(1-Ht)**1.32),!K)continue;const ft=it===1?-S:S,wt=(xt,Ht)=>{const G=ft-Ht*Math.cos(xt*Math.PI),pt=Vt+Ht/R*Math.sin(xt*Math.PI);return _t(rt,G,pt)};st(n,i,34,4,(xt,Ht)=>Mt(wt(xt,V+.047*Ht),rt*(.014*(1-Ht*Ht)+.001))),st(n,s,34,1,(xt,Ht)=>Mt(wt(xt,V),rt*(.014-.17*Ht)));for(const xt of[-1,1])st(n,s,1,2,(Ht,G)=>Mt(_t(rt,ft+xt*(V+.003),Z(.143,Vt,G)),-rt*Ht*.184));const $t=new cn(et+.024,36),zt=Ut(n,$t,a,rt*.691,Vt,ft);zt.rotation.y=rt*Math.PI/2,zt.scale.x=R}const te=Se([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);st(n,i,18,6,(it,K)=>{const Tt=(2*it-1)*(S-V-.008);return Mt(_t(rt,Tt,.126+K*(.138+.04*it**5)),rt*te(K))}),st(n,s,15,2,(it,K)=>{const Tt=(2*it-1)*(S-V-.012);return Mt(_t(rt,Tt,(d||x?.13:.107)+.037*K),rt*(.041-.008*K))});for(const it of b?[-.91,.066,.914]:[-.897,.645])ht(n,s,17,.0036,Tt=>{const mt=it+(it>0?-.035:.068)*(1-Tt)**4+(it>0?.059:.044)*Math.sin(Tt*Math.PI);return Mt(_t(rt,mt,Z(.222,T(mt)-.014,Tt)),rt*.0036)});for(const it of b?[-.082,.754]:[.498]){const K=_t(rt,it,T(it)-.129);W(n,s,K[0],K[1],K[2],.021,.041,.153,.009),W(n,i,K[0]+rt*.011,K[1]+.009,K[2],.012,.019,.129,.005)}ht(n,s,28,.0034,it=>{const K=Z(-.927,.712,it);return Mt(_t(rt,K,T(K)-.044),rt*.001)});const Ot=o==="fuji",N=Ot?-1.54:p?-.713:f?-.786:-.804;if(Ot&&W(n,s,rt*.853,.816,N,.039,.14,.046,.012),d){Ot||W(n,s,rt*.819,.846,N,.063,.114,.087,.019),W(n,s,rt*.88,.875,N,.21,.038,.048,.012).rotation.z=rt*.33,W(n,o==="fuji"?e.metal:s,rt*.981,.948,N,.196,.115,.099,.029),W(n,r,rt*.981,.948,N+.048,.172,.096,.018,.008);continue}const L=W(n,s,.884*rt,.866,N,.226,.047,.077,.021);W(n,s,rt*.818,.85,N,.072,.095,.124,.031),L.rotation.z=rt*.264;const j=Ut(n,new zn(1,18,10),i,rt*.984,.908,N+.023);j.scale.set(.119,.069,.097),j.rotation.y=-rt*.31;const nt=Ut(n,new zn(1,16,8),r,rt*.991,.909,N+.072);nt.scale.set(.105,.054,.039),nt.rotation.y=-rt*.31}for(const rt of[!1,!0]){const Rt=rt?y:-y,ct=T(Rt),Dt=rt?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,ct]:[.113,.18,.27,.45,.568,.656,ct];if(c&&e.panels){const te=st(n,e.panels,68,rt?36:27,(Ot,N)=>le(rt,Ot*2-1,Z(Dt[0],ct,N)));v0(te,rt?"rear":"front",(Ot,N)=>1-N)}else{const te=Dt.slice(0,-1).filter(Ot=>Ot<ct).concat(ct);for(let Ot=0;Ot<te.length-1;Ot++)st(n,Ot===0?s:i,34,3,(N,L)=>le(rt,2*N-1,Z(te[Ot],te[Ot+1],L)))}st(n,i,34,6,(te,Ot)=>{const N=te*2-1;return Mt(iu(le(rt,N,ct),It(N,Rt),Ot),0,.029*Math.sin(Math.PI*Ot)*(1-N*N))})}if(W(n,a,0,.127,0,1.52,.045,4.12),!u)wx(n,{top:It,front:P,rear:D,rearBase:k,roof:F,glassInset:Et,doors:b,hatch:f,vintage:d,touring:x,modern:p},e);else{st(n,i,56,78,(Rt,ct)=>It(2*Rt-1,Z(-y,y,ct)));const rt=(Rt,ct,Dt,te)=>{const Ot=Rt*2-1,N=1-Ot*Ot,L=Z(-1.013-.13*N-Dt,P+.048-.077*N+Dt,ct);return Mt(It(Ot*(Z(.791,Et-.028,ct)+Dt),L),0,te)};st(n,s,26,18,(Rt,ct)=>rt(Rt,ct,.022,.006)),st(n,r,26,18,(Rt,ct)=>rt(Rt,ct,0,.011))}return c||ht(n,s,26,.0045,rt=>Jt(Z(-.994,.994,rt),.558,.004)),{id:o,design:h,vintage:d,modern:p,open:u,front:P,roof:F,rear:D,rearBase:k,tail:Jt,snout:Yt,side:_t,top:It,wb:S,wheelR:At,wheelY:Vt,archR:V,gt:A,flared:E,touring:x,shoulderWidth:_,scale:M,zFactor:R,doors:b,hatch:f,square:v,gold:m,low:g}}function bu(n,t,e){const{metal:i,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:l,square:c,low:h}=t,d=Mu(),p=Ft(l?14914836:10949403),f=[],v=i.clone();v.uniforms.garage.value=i.uniforms.garage.value,v.uniforms.city.value=i.uniforms.city.value,v.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const g=Ft(16777215,ue(256,256,m=>{m.fillStyle="#30343c",m.fillRect(0,0,256,256),m.translate(128,128);for(let u=0;u<35;u++)m.beginPath(),m.arc(0,0,55+u*2,0,2*Math.PI),m.strokeStyle=u%3===0?"#151c2b":"#545868",m.lineWidth=.55,m.stroke();for(let u=0;u<22;u++){m.rotate(Math.PI/11);for(const b of[76,91,106])m.fillStyle="#121722",m.beginPath(),m.arc(b,b-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const u=new xe,b=(S,R,T=36)=>{const P=R.map(([H,F])=>new Ct(F,H*m)),D=new ro(P,T);S===d&&_u(D,m);const k=Ut(u,D,S);k.rotation.z=-Math.PI*.5},y=t.design?.rims[2]??(l?.188:h?.215:.213);b(d,[[-.127,y],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.125,y+.026],[.118,y]],48),b(s,[[.12,y+.009],[.124,y+.014],[.124,y+.022],[.121,y+.026]]),b(s,[[.042,y-.025],[.101,y-.024],[.11,y-.022]]),b(i,[[.105,y-.021],[.104,y-.021],[.127,y-.012],[.128,y-.004],[.121,y+.004],[.094,y+.007]]),b(s,[[.035,0],[.036,y-.017]]),b(i,[[.125,y-.007],[.131,y-.004],[.127,y+.002]]);const x=Ut(u,new cn(y*.805,32),g,.048*m,0,0);x.rotation.y=m*Math.PI/2;const A=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),C=Math.abs(A),E=t.vintage||t.id==="kagero"||t.id==="hakurei",w=["hakurei","kagero","wakaba","raijin","anzu","ibuki"].includes(t.id),_=["guren","reika","hayate","yoimi"].includes(t.id);for(let S=0;S<C;S++)for(const R of A<0?[-1,1]:[0]){const T=S*Math.PI*2/C,P=(D,k)=>{const H=Z(.038,y-.008,D),F=(Z(w?.034:.029,E?.021:_?.032:.022,D)+.012*D**7-.004*Math.sin(D*Math.PI))*(R?_?.58:.51:C>=8?.63:h?.97:1),X=T+R*(_?.218:.149)*D**1.31+(w?.01:c?.024:h?.05:E?.03:.172)*D+(k*2-1)*F/H;return[m*((E?.078:.09)+(.121-(E?.078:.09))*D+.006*Math.sin(k*Math.PI)-.008*Math.abs(2*k-1)**5+(w?.003:.01)*Math.sin(D*Math.PI)-.009*D**8),Math.cos(X)*H,Math.sin(X)*H]};st(u,v,6,6,P),(_||w)&&st(u,i,6,2,(D,k)=>Mt(P(D,.08+(_?.285:.089)*k),m*.0016));for(const D of[0,1])st(u,s,5,1,(k,H)=>Mt(P(k,D),-m*.023*H))}if(b(v,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),b(r,[[.109,0],[.11,.027]],18),b(i,[[.109,.028],[.113,.026],[.112,.023]],18),E&&t.vintage)for(let S=0;S<16;S++){const R=S*Math.PI/8;Ut(u,new Ue(.004,.005,.013,5),v,.123*m,(y-.013)*Math.cos(R),(y-.013)*Math.sin(R)).rotation.z=Math.PI/2}const M=t.vintage||t.hatch?4:5;for(let S=0;S<M;S++){const R=S*2*Math.PI/M;Ut(u,new Ue(.0115,.0115,.009,9),r,.106*m,Math.cos(R)*.041,Math.sin(R)*.041).rotation.z=Math.PI/2,Ut(u,new Ue(.008,.008,.012,6),i,.113*m,Math.cos(R)*.041,Math.sin(R)*.041).rotation.z=Math.PI/2}Bn(u);for(const S of[-o,o]){const R=((S<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(S<0?.73:1.06))*m,T=u.clone();T.position.set(R,a,S);const P=new xe;P.position.copy(T.position),P.scale.z=t.zFactor,T.position.set(0,0,0),P.add(T),n.add(P),f.push(T),W(P,p,.056*m,.032,y*.593,.031,.129,.074,.018).rotation.x=-.278}}return f}function Tx(n,t,e){const{paint:i,trim:s,light:r}=e,{hatch:a,square:o,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",p=t.id==="ibuki",f=p?i:s,v=p?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=p?.763:d?.888:.766;st(n,f,26,12,(u,b)=>{const y=u*2-1,x=b*2*Math.PI;return[y*g,v+.025*Math.sin(x)+.023*Math.cos(x)+.034*y*y,2.024+(d?.156:.105)*Math.cos(x)-.081*y*y]});for(const u of[-1,1]){const b=p?.735:d?.496:.659;st(n,f,14,9,(y,x)=>{const A=y*2*Math.PI;return[u*(b+(.032+.015*(1-x))*Math.sin(A)+.011*x),Z(.834,v+.023,x),1.874+x*.125+(.105-.041*Math.sin(x*Math.PI))*Math.cos(A)]}),W(n,s,u*b,.901,1.885,.13,.036,.273,.017),d&&(st(n,f,10,10,(y,x)=>{const A=2*Math.PI*y;return[u*(g+.018*Math.sin(A)),v-.066+x*.183,1.953+x*.041+Math.cos(A)*(.166+.036*Math.sin(x*Math.PI))]}),p||(W(n,i,u*(g+.017),v+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}p&&W(n,r,0,v+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,p=t.rear-1.202;for(const f of[-1,1])W(n,s,f*.55,1.38+d,1.32+p,.103,.082,.235,.034);st(n,i,20,12,(f,v)=>{const g=v*Math.PI*2,m=f*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+p+.145*Math.cos(g)-.054*m*m]}),W(n,r,0,1.401+d,1.524+p,.361,.021,.014)}else if(c||l||h==="lip")st(n,i,30,12,(d,p)=>{const f=d*2-1,v=p*Math.PI*2;return[f*.84,.924+.045*Math.sin(v)+.043*Math.cos(v)-.041*f**4,2.001+.116*Math.cos(v)-.202*f**4]});else{const d=o?1.047:1.063;for(const f of[-1,1])st(n,i,18,9,(v,g)=>{const m=v*Math.PI*2,u=1.831+g*.092,b=.146-.078*Math.sin(Math.PI*g);return[f*(.701+.054*g+.043*Math.sin(m)),Z(.84,d,g),u+b*Math.cos(m)]});const p=(f,v)=>{const g=f*2-1,m=v*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};st(n,o?s:i,26,14,p);for(const f of[0,1])st(n,i,14,1,(v,g)=>iu(p(f,v),p(f,0),g));W(n,r,0,d+.043,2.14,.351,.017,.014)}}}function Ex(n,t,e,i){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:l,smoke:c,black:h}=i,d=s==="altair",p=s==="zenith",f=s==="astra",v=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,u=p?2.414:v?2.046:2.256,b=d?-2.384:v?-2.129:-2.279,y=Ft(f?1632511:g?16756279:16724036),x=Ft(14811135),A=d?.49:g?-.091:p?-.343:f?-.247:0,C=f?1.049:d?1.268:p?1.078:1.146,E=f?.45:d?.753:p?.507:.683,w=Se([[b,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[u,g?.849:.671]]),_=Se([[b,.598],[-1.753,.847],[-m,.916],[-.12,f?.518:.768],[.674,.665],[m,.939],[u,.816]]),M=(F,X)=>[_(X)*F,w(X)-.078*F*F-.124*F**8,X];st(t,a,38,59,(F,X)=>M(2*F-1,Z(b,u,X))),W(t,h,0,.174,0,1.358,.192,u-b-.144,.075);const S=(F,X,Y=0)=>{const ot=X-A,ut=Math.max(0,1-(ot/(ot<0?1.27:1.489))**2),At=F*1.545;return[(E*Math.sqrt(ut)+Y)*Math.sin(At),w(X)-.121+((C-.596)*ut+Y)*Math.max(0,Math.cos(At))**(d?.47:.814),X]};st(t,c,42,48,(F,X)=>S(2*F-1,Z(-1.24,1.478,X)+A)),f||st(t,a,24,23,(F,X)=>S((2*F-1)*(p?.391:.584),A+Z(-.236+.164*(2*F-1)**2,.462,X),.009));const R=w(u),T=Se([[b,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,f?.311:d?.694:.518],[.635,.688],[m,.881],[u,R+.034]]),P=Se([[b,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,f?.836:.906],[m,1.044],[u,.94]]);for(const F of[-1,1]){const X=(et,V)=>{const Q=et*Math.PI*.5,_t=f||p?.228:.35;return[F*(P(V)-_t*(1-Math.sin(Q))),T(V)-.077*(1-Math.cos(Q))-.082*(1-Math.cos(Q))**4,V]};st(t,a,24,78,(et,V)=>X(2*et-1,Z(b,u,V))),st(t,o,34,3,(et,V)=>{const Q=Z(b,u,et);return Mt(X(-1,Q),-F*.069*V,-.335*V)});const Y=r+.043,ot=(et,V)=>[F*(P(et)-.026*(1-V)),V,et];for(const[et,V,Q]of[[b,-m-Y,0],[-m-Y,-m+Y,-m],[-m+Y,m-Y,0],[m-Y,m+Y,m],[m+Y,u,0]]){const _t=(Et,dt)=>{const It=Z(et,V,Et),fe=Q?r+Math.sqrt(Math.max(0,Y*Y-(It-Q)**2)):.096,O=X(1,It);return[O[0]-F*(Q?0:.12)*(1-dt)*(.42+Math.sin(dt*2.9)),Z(fe,O[1],dt),It]};st(t,Q||d?a:o,46,9,_t),Q?(ht(t,o,44,.011,Et=>_t(Et,0)),st(t,h,44,2,(Et,dt)=>Mt(_t(Et,0),-F*.219*dt))):(st(t,a,25,4,(Et,dt)=>Mt(_t(Et,dt*.146),F*.037*(1-dt),.01)),ht(t,f?y:l,22,.008,Et=>Mt(_t(Et,.059),F*.044)))}st(t,a,32,12,(et,V)=>{const Q=Z(-.928,.953-.417*(1-V),et);return[F*(P(Q)-(.035+.207*(1-et)*Math.sin(Math.PI*V))*(1-V*.28)),Z(.168,T(Q)-.073,V),Q]});for(let et=0;et<(f?2:4);et++)ht(t,o,12,.014,V=>ot(.51+et*.063+.138*V,.222+.287*V));ht(t,a,36,f?.016:.025,et=>S(F*(.621+.251*et),A-.104-.892*et,.009)),ht(t,a,33,.036,et=>S(F*(.476+.412*et),A+.433+.571*et,.021)),f||(ht(t,o,13,.017,et=>[F*(.579+.297*et),.682+.187*et,A-.566-.083*et]),W(t,a,F*.921,.86,A-.658,.174,.064,.131,.026));const ut=(et,V)=>[F*(.143+.781*et),.123+V*(.253+.065*et),b+.163*et**3+.07*V];st(t,o,18,6,ut),ht(t,a,25,.038,et=>ut(et,1)),ht(t,o,25,.038,et=>ut(et,0));for(let et=0;et<(g?3:2);et++){const V=Q=>Mt(X(Z(-.642,.676,Q),b+.072+.072*et+.158*Q),0,.012);ht(t,h,14,.032,V),ht(t,x,14,.013,Q=>Mt(V(Q),0,.021,-.015))}Ne(t,8972287,F*.702,.542,b-.017,.901,.226,.591);for(let et=0;et<5;et++)ht(t,o,11,.013,V=>Mt(X(Z(-.534,.24,V),-m-.141+et*.07),0,.006));const At=(et,V)=>[F*et*.947,.122+V*(R-.117-.056*et**7),u-.016*et+.013*Math.sin(V*Math.PI)];st(t,o,24,8,At),st(t,h,21,6,(et,V)=>Mt(At(et*.91,.083+V*.578),0,0,.008)),ht(t,a,24,.036,et=>At(et,1));for(let et=0;et<6;et++){const V=F*(.089+et*.151);W(t,o,V,.233,u+.011,.018,.272,.242).rotation.x=.212}const Vt=(et,V)=>{const Q=Z(f?.022:d?.273:p?.169:.358,.943,et),_t=g?.071*Math.sin(et*Math.PI*2):d?.06*et:p?.133*Math.abs(et-.58):f?.1*et**6:-.041*et;return[F*Q,R-.127+_t-V*.047,u+.056-.022*et]};for(let et=0;et<(v?3:d?2:1);et++)ht(t,h,21,.033,V=>Vt(V,et)),ht(t,i.light,21,.019,V=>Mt(Vt(V,et),0,0,.022)),ht(t,Ft(16757908),20,.006,V=>Mt(Vt(V,et),0,0,.039));if((f||p)&&ht(t,i.light,13,.016,et=>[F*(.949-.114*et),R-.027-.378*et,u+.048]),Ne(t,16716043,F*.65,R-.112,u+.157,.912,.382,.617),p||v||f){const et=p?1.114:f?.867:.963;W(t,o,F*.59,(R+et)/2,u-.183,.035,et-R+.024,.126).rotation.x=.278,W(t,a,F*.485,et,u-.149,.974,.036,.226,.015).rotation.x=-.093,W(t,o,F*.97,et+.027,u-.138,.024,.148,.297,.009)}else ht(t,a,25,.048,et=>[F*et*.937,R+.036*et*et,u-.027]);for(const et of d||p?[-.062,.062]:[0]){const V=[F*(f?.101:g?.709:.528)+et,f?.463:.324,u+.068];Ut(t,new Ue(.061,.061,.157,20),l,...V).rotation.x=Math.PI/2,Ut(t,new cn(.051,20),h,V[0],V[1],V[2]+.08)}}for(let F=0;F<10;F++)W(t,o,0,.281+F*.022,u+.019,.696,.014,.035);const D=Ft(16777215,ue(512,80,F=>{F.fillStyle="#0a0e16",F.fillRect(0,0,512,80),F.fillStyle="#e7f7ff",F.font="italic bold 64px Arial",F.textAlign="center",F.fillText(e.name,256,65,484)}));return Pe(t,D,0,f?.302:.395,u+.045,.436,.076),{wheels:bu(n,{id:s,design:{rims:[g?-5:d?12:f?6:p?-8:5,f?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},i),pipes:{x:f?.101:g?.709:.528,y:f?.463:.324,twin:!0,z:u+.253},indicators:[]}}function Ax(n,t,e,i,s){const{paint:r,black:a,metal:o,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",p=e==="blower",f=p||e==="ssk",v=Ft(f?7618600:3743259),g=Ft(16772031),m=o,u=f?-2.036:c?-1.754:-1.889,b=f?1.935:c?2.02:2.23,y=h?1.301:c?.877:p?1.212:d?1.047:1.083,x=f?.647:c?.464:.517,A=Se([[u,.333],[-.483,.404],[-.014,x],[.933,x],[b-.23,f?.529:.242],[b,f?.503:.045]]),C=Se([[u,y],[-.42,y+.019],[.012,f?1.056:.982],[.798,f?.885:.837],[1.139,.962],[b,f?.869:.642]]),E=(_,M)=>[A(_)*Math.sin(M),.285+(C(_)-.285)*Math.max(0,Math.cos(M))**(h?.32:c?.62:.482),_];for(const[_,M,S]of[[u,.006,0],[.006,.953,1],[.953,b,0]])for(const R of[-1,1])st(n,r,16,32,(T,P)=>E(Z(_,M,P),R*Z(S?1.059:0,Math.PI/2,T))),S&&ht(n,v,16,.022,T=>E(Z(_,M,T),R*1.059));W(n,l,0,.266,.022,x*1.83,.118,3.37,.032);for(const[_,M]of[[u,y],[.007,.963],[.948,.886],[b,C(b)]])st(n,_===u||_===b?r:l,28,3,(S,R)=>{const T=E(_,Math.PI*(S-.5));return[T[0],Z(.285,Math.min(M,T[1]),R),_]});const w=_=>[.31*Math.sin(_),.317+(y-.349)*Math.max(Math.cos(_),0)**(c?.468:.23),u-.061];st(n,a,40,4,(_,M)=>{const S=w(Math.PI*(_-.5));return[S[0],Z(.313,S[1],M),S[2]]}),ht(n,m,44,.032,_=>w(Math.PI*(_-.5)));for(let _=-17;_<=17;_++){const M=w(Math.asin(_*.055))[1]-.316;W(n,m,_*.01705,.317+M/2,u-.068,.004,M,.01)}W(n,m,0,.312,u-.065,.664,.04,.055,.012),W(n,m,0,y+.029,u+.021,.101,.064,.081,.014),W(n,v,0,.519,.536,x*1.56,.174,.657,.044),W(n,v,0,.732,.798,x*1.69,.458,.154,.059).rotation.x=.164;for(let _=-4;_<=4;_++)W(n,v,x*.169*_,.752,.746,x*.159,.413,.081,.034).rotation.x=.164;for(const _ of[-1,1]){for(const T of[-s,s]){Ut(n,new Ue(.045,.045,1.536,12),l,0,i,T).rotation.z=Math.PI/2;for(let P=0;P<3;P++)ht(n,o,14,.013,D=>[_*.599,.31+.11*Math.sin(Math.PI*D)+P*.022,T+(.5-D)*.892]);if(f){for(const P of[-1,1])ht(n,o,5,.013,D=>[_*(.437+.333*D),.338+.471*D,T+P*.251*D]);st(n,p?r:l,12,32,(P,D)=>{const k=Z(-.54,3.49,D),H=i+.086+.021*Math.sin(Math.PI*P);return[_*(.593+.278*P),i+H*Math.sin(k),T+H*Math.cos(k)]})}}const M=f?1.299:1.134;!h&&!d&&(W(n,t.window,_*x*.438,1.031+(M-1.031)/2,.017,x*.879,M-1.031,.022).rotation.x=.193,W(n,o,_*x*.438,M,.044,x*.9,.018,.022),W(n,o,_*x*.882,1.031+(M-1.031)/2,.017,.021,M-1.012,.022).rotation.x=.193);for(let T=0;T<21;T++){const P=u+.22+.047*T;ht(n,l,5,.009,D=>{const[k,H,F]=E(P-.053*D,_*(.82+.527*D));return[k+_*.006,H+.005,F]})}for(const T of[u+.124,-.497])ht(n,v,17,.016,P=>E(T,_*P*Math.PI/2));f&&(Ut(n,new Ue(.151,.141,.212,24),o,_*.521,.824,u-.023).rotation.x=Math.PI/2,Ut(n,new cn(.125,24),g,_*.521,.824,u-.131),Ne(n,16768664,_*.521,.824,u-.15,.581,.438,.42),W(n,o,_*.528,.584,u+.016,.024,.473,.025),W(n,r,_*.614,.285,.073,.433,.044,1.92,.022));const S=f?.423:.184,R=b-(f?.009:.116);W(n,o,S*_,.456,R,.104,.118,.171,.034),Ut(n,new Ue(.048,.048,.048,18),t.light,S*_,.456,R+.092).rotation.x=Math.PI/2,Ne(n,16388900,S*_,.455,R+.156,.497,.352,.756)}for(let _=0;_<(c?2:4);_++){const M=-1.026+_*.183;ht(n,m,15,h?.058:.039,S=>[-.321-.323*Math.sin(S*Math.PI/2),Z(y*.77,.331,S*S),M+.292*S*S])}Ut(n,new Ue(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Ut(n,new cn(.058,20),a,-.656,.329,1.798);for(let _=0;_<19;_++)Ut(n,new jn(.072,.006,4,16),l,-.656,.329,.046+.043*_);if(f){for(const _ of[.291,.345])Ut(n,new jn(_,.073,8,36),l,0,.766,2.033);Ut(n,new jn(.241,.026,8,36),o,0,.766,2.061);for(let _=0;_<24;_++)W(n,o,0,.766,2.062,.481,.006,.008).rotation.z=_*Math.PI/24;W(n,v,0,.766,2.11,.082,.841,.02),W(n,o,0,.766,2.121,.128,.084,.03)}else{const _=h?"76":c?"35":"09",M=Ft(16777215,ue(128,128,S=>{S.fillStyle="#efe9d9",S.fillRect(0,0,128,128),S.fillStyle="#171918",S.font="bold 77px Arial",S.textAlign="center",S.fillText(_,64,91)}));for(const S of[-1,1])Ut(n,new cn(.169,32),M,S*(x+.008),.513,.471).rotation.set(0,S*Math.PI*.5,0);ht(n,o,33,.009,S=>E(Z(.958,b,S),0))}if(p){W(n,o,0,.371,-2.19,.572,.238,.337,.044);for(let _=0;_<18;_++)W(n,l,_*.03-.253,.384,-2.361,.009,.186,.012);for(const _ of[-1,1])ht(n,o,12,.048,M=>[_*(.196+.267*M),.37+.292*M,-2.251+.417*M*M])}}function Rx(n,t){const{paint:e,metal:i,window:s,trim:r,black:a}=t,o=Ft(12596006),l=Se([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;st(n,e,42,64,(h,d)=>{const p=Z(-2.39,2.257,d),f=l(p),v=2*Math.PI*h;return[f*Math.cos(v),c(p)+f*Math.sin(v)*.922,p]}),Ut(n,new zn(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),ht(n,i,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),W(n,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const p=d+.129;Ut(n,new zn(1,34,18),e,h*.727,.458,p).scale.set(.223,.331,.856),W(n,e,h*.458,.491,p,.65,.118,1.103,.058).rotation.y=h*-.256;const f=p+.776;Ut(n,new Ue(.112,.121,.166,32),i,h*.727,.46,f).rotation.x=Math.PI/2,Ut(n,new cn(.095,32),d>0?t.light:r,h*.727,.46,f+.084),d>0&&Ne(n,16722450,h*.727,.46,f+.142,.739,.56,.84),ht(n,o,26,.014,v=>[h*.727,.458+.33*Math.sin(v*Math.PI),p+.853*Math.cos(v*Math.PI)])}st(n,e,16,5,(d,p)=>[h*Z(.286,1.097,d),.611+.127*d+.058*Math.sin(p*Math.PI),Z(-.074+.619*d,1.319+.015*d,p)]),ht(n,i,23,.016,d=>[h*Z(.286,1.097,d),.611+.127*d,-.074+.619*d]),st(n,e,4,13,(d,p)=>[h*(.048-.039*p)*Math.sin(Math.PI*d),.874+p*.862,Z(.875+p*.957,2.122+.087*p,d)]),st(n,o,8,2,(d,p)=>[h*.022,1.529+.047*p,Z(1.596+.053*p,2.188+.006*p,d)]);for(let d=0;d<12;d++)W(n,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,p]of[[-2.39,.229,-1],[2.257,.271,1]]){Ut(n,new jn(d,.026,10,40),i,0,c(h),h),Ut(n,new cn(d,40),a,0,c(h),h);for(let f=0;f<27;f++){const v=f*Math.PI*2/27;W(n,r,.135*Math.cos(v),c(h)+.135*Math.sin(v),h+.009*p,.171,.011,.017).rotation.z=v+.272}Ut(n,new zn(.077,16,10),i,0,c(h),h),p===1&&(Ut(n,new jn(.213,.014,6,40),o,0,c(h),h+.021),Ne(n,16733978,0,c(h),h+.165,.598,.565,.456))}}function Cx(n,t){const{metal:e,paint:i,trim:s,smoke:r,black:a}=t,o=Ft(16772537),l=Ft(16721944);function c(x,A,C,E,w,_,M){const S=Ut(n,new zn(1,24,16),x,A,C,E);return S.scale.set(w,_,M),S}const h=Se([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Se([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),p=(x,A)=>[h(A)*Math.sin(x),.22+(d(A)-.22)*Math.pow(Math.max(0,Math.cos(x)),.638),A];st(n,i,39,81,(x,A)=>p((x-.5)*Math.PI,Z(-2.19,2.353,A))),st(n,i,32,4,(x,A)=>{const C=p((x-.5)*Math.PI,-2.19);return[C[0]*A,Z(.49,C[1],A),-2.19]}),W(n,a,0,.208,.03,.898,.095,3.88,.039);const f=Se([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),v=Se([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(x,A,C=0)=>{const E=x*1.52,w=d(A)-.169;return[(v(A)+C)*Math.sin(E),w+(f(A)-w+C)*Math.max(0,Math.cos(E))**.661,A]};st(n,i,46,52,(x,A)=>g(2*x-1,Z(-.27,2.191,A)));const m=x=>{st(n,r,23,14,x);for(const A of[0,1])ht(n,e,18,.009,C=>x(A,C)),ht(n,e,18,.009,C=>x(C,A))};for(const x of[-1,1]){m((M,S)=>g(x*(.011+.649*M-.027*M*(2*S-1)**6),Z(-.228+.172*M**2,.058+.15*M**2,S),.011)),m((M,S)=>g(x*(.699+.222*S+.044*(2*M-1)**6*(1-2*S)),Z(.216-.221*S+.039*(1-2*S)**6,.816+.246*S-.066*(1-2*S)**4,M),.011));const A=(M,S)=>g(x*(.258+.175*Math.cos(M)*S),1.393+.215*Math.sin(M)*S-.069*Math.cos(M)*S,.014);st(n,r,35,6,(M,S)=>A(M*Math.PI*2,S)),ht(n,e,34,.011,M=>A(2*Math.PI*M,1));const C=Se([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),E=Se([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),w=(M,S)=>[x*(.71+E(S)*Math.sin(M)),.164+(C(S)-.164)*Math.max(0,Math.cos(M))**.696,S];for(const[M,S,R]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])st(n,i,26,R?44:Math.ceil(19*(S-M)),(T,P)=>{const D=Z(M,S,P),k=R?.365+Math.sqrt(Math.max(0,.405**2-(D-R)**2)):.164,H=Math.acos(Math.min(1,((k-.164)/(C(D)-.164))**(1/.696)));return w(Z(-Math.PI/2,H,T),D)});for(const M of[-2.29,2.224])st(n,i,24,3,(S,R)=>{const T=w(Math.PI*(S-.5),M);return[T[0],Z(.17,T[1],R),M]});const _=M=>{const S=-1.505+.405*Math.cos(M*Math.PI),R=.365+.405*Math.sin(M*Math.PI),T=Math.acos(Math.min(1,((R-.164)/(C(S)-.164))**(1/.696)));return w(T,S)};ht(n,e,36,.009,_),st(n,a,36,2,(M,S)=>Mt(_(M),-x*.255*S,-.012*S));for(const[M,S]of[[-2.28,-.27],[.628,2.19]])ht(n,i,42,.012,R=>w(0,Z(M,S,R))),ht(n,e,42,.004,R=>Mt(w(0,Z(M,S,R)),0,.011));Ut(n,new cn(.405,42),a,x*.594,.365,-1.505).rotation.y=x*Math.PI/2;for(const M of[-1.91,-1.1])st(n,a,3,2,(S,R)=>[x*Z(.526,.923,S),.149+.229*R,M]);ht(n,s,56,.004,M=>{const S=2*Math.PI*M,R=1.454+.416*Math.cos(S),T=.437+.262*Math.sin(S),P=Math.acos(Math.min(1,((T-.164)/(C(R)-.164))**(1/.696)));return Mt(w(P,R),x*.004)});for(let M=0;M<25;M++){const S=-1.476+.041*M;ht(n,s,6,.008,R=>Mt(p(x*(.648+.603*R),S-.083*R),x*.004,.004))}ht(n,e,28,.01,M=>Mt(p(x*.572,Z(-2.18,-.255,M)),x*.005,.004));for(const M of[.056,.94])ht(n,s,14,.005,S=>Mt(p(x*Z(.68,1.531,S),M+.081*S),x*.004));W(n,e,.67*x,.759,.859,.034,.026,.132,.012),W(n,e,.718*x,.211,.051,.294,.025,.875,.01),c(e,x*.448,.715,-1.978,.16,.16,.264),c(a,x*.448,.715,-2.121,.15,.15,.081),c(o,x*.448,.715,-2.17,.127,.127,.052),Ut(n,new jn(.137,.014,8,30),e,x*.448,.715,-2.17);for(let M=-6;M<=6;M++){const S=M*.017,R=Math.sqrt(.122**2-S*S);ht(n,e,8,.0016,T=>[x*.448+S,.715+R*(2*T-1),-2.17-.052*Math.sqrt(1-(S*S+(R*(2*T-1))**2)/.127**2)])}Ne(n,16769706,x*.448,.715,-2.266,.617,.557,.514),c(e,.713*x,.455,2.178,.073,.076,.068),c(l,.713*x,.455,2.223,.056,.058,.048),c(Ft(16750192),.713*x,.455,2.261,.032,.033,.015),Ne(n,16718089,.713*x,.455,2.324,.649,.517,.711),W(n,e,x*.701,.258,2.27,.416,.045,.056,.019),W(n,e,x*.69,.268,-2.32,.491,.042,.061,.019)}const u=x=>[0,(x<-.27||x>2.191?d(x):Math.max(d(x),f(x)))+.004,x],b=x=>.019+.046*Math.exp(-((x-1.59)**2)*2.41);for(const x of[-1,1])st(n,i,108,3,(A,C)=>{const E=Z(-2.184,2.349,A),w=u(E);return[x*(.012-.007*C),w[1]-.014+C*(b(E)+.014),E]});ht(n,e,108,.006,x=>{const A=Z(-2.184,2.349,x);return Mt(u(A),0,b(A))});for(let x=0;x<80;x++){const A=-2.126+.056*x;A>-.25&&A<.1||Ut(n,new zc(.013),e,0,u(A)[1]+b(A)*.55,A).scale.set(1.37,.71,.71)}const y=x=>[.257*Math.sin(x),.528+.378*Math.cos(x),-2.249];st(n,a,44,3,(x,A)=>{const C=y(2*Math.PI*x);return[C[0]*A,Z(.528,C[1],A),C[2]]}),ht(n,e,48,.024,x=>y(2*x*Math.PI));for(let x=-15;x<=15;x++){const A=x*.016;W(n,e,A,.528,-2.256,.005,.731*Math.sqrt(1-(A/.257)**2),.009)}W(n,e,0,.545,-2.27,.022,.716,.023,.007)}function Px(n,t,e,i,s){const{metal:r,paint:a,trim:o,black:l,smoke:c,window:h}=t,d=Ft(14094631),p=Ft(16774614),f=Ft(15499540),v=o,g=Ft(e?3223610:12340512),m=e?1.126:1.225,u=e?2.055:2.156,b=e?.352:.361,y=Se(e?[[-u,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[u,.804]]:[[-u,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[u,.796]]),x=Se(e?[[-u,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[u,.865]]:[[-u,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[u,.816]]),A=T=>x(T)-(e?.092:.099),C=(T,P)=>[y(P)*T,x(P)-.022*T*T-(e?.07:.077)*T**16,P];st(n,a,40,63,(T,P)=>C(T*2-1,Z(-u,u,P))),W(n,l,0,.151,0,1.418,.084,u*1.86,.036);for(const T of[-1,1]){const P=(k,H,F=0)=>[T*(y(k)+F-.223*Math.max(0,A(k)-H)**2),H,k],D=(k,H,F)=>{const X=ut=>F?.311+Math.sqrt(Math.max(0,b**2-(ut-F)**2)):.135+.095*Math.max(0,Math.abs(ut)-1.59),Y=(ut,At)=>{const Vt=Z(k,H,ut);return P(Vt,Z(X(Vt),A(Vt),At))},ot=F?50:25;if(st(n,e?v:a,ot,10,Y),F){for(let ut=0;ut<(e?11:3);ut++){const At=V=>{const Q=Z(k,H,V);return P(Q,A(Q)-ut*(e?.021:.023),.009)},Vt=ut===0?e?d:o:e?a:o;let et=-1;for(let V=0;V<=36;V++){const Q=At((V+.5)/36);if(V<36&&Q[1]>X(Q[2])+.006)et<0&&(et=V);else if(et>=0){const _t=et;ht(n,Vt,Math.max(2,V-_t),ut===0?.014:e?.007:.01,Et=>At(Z(_t,V,Et)/36)),et=-1}}}ht(n,a,ot,.014,ut=>Mt(Y(ut,0),T*.004)),st(n,l,ot,2,(ut,At)=>Mt(Y(ut,0),-T*.241*At,-At*.018));for(const ut of[k,H])ht(n,a,6,.013,At=>P(ut,.136+.176*At,.004)),st(n,l,4,1,(At,Vt)=>Mt(P(ut,.133+.178*At),-T*.212*Vt))}else{for(let ut=0;ut<(e?10:2);ut++)ht(n,e?a:ut?o:l,28,e?.007:.011,Vt=>{const et=Z(k,H,Vt);return P(et,A(et)-.02-ut*(e?.021:.027),.008)});ht(n,e?d:o,30,.014,ut=>{const At=Z(k,H,ut);return P(At,A(At)-.002,.009)}),ht(n,o,23,.018,ut=>Mt(Y(ut,0),T*.003))}};if(D(-u,-m-b,0),D(-m-b,-m+b,-m),D(-m+b,m-b,0),D(m-b,m+b,m),D(m+b,u,0),e)for(let k=0;k<6;k++)ht(n,o,13,.008,H=>Mt(C(T*(.091+H*.529),-1.862+k*.039+.029*H),0,.005));else{for(const k of[-.789,.487])ht(n,o,12,.005,H=>P(k-.05*Math.sin(Math.PI*H),Z(.165,.65,H),.006));for(let k=0;k<6;k++)ht(n,l,9,.014,H=>P(.531+k*.037+.054*H,.298+.25*H,.006));ht(n,r,6,.013,k=>P(.236+.135*k,.553,.018)),ht(n,o,28,.005,k=>{const H=k*2*Math.PI,F=X=>Math.sign(X)*Math.abs(X)**.31;return Mt(C(T*(.696+.154*F(Math.cos(H))),-1.969+.116*F(Math.sin(H))),0,.004)});for(let k=0;k<7;k++)ht(n,o,10,.012,H=>Mt(C(T*(.123+.271*H),-1.918+k*.046+.028*H),0,.004));W(n,o,T*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,W(n,a,T*.91,.775,-.731,.158,.074,.119,.031),W(n,c,T*.923,.78,-.675,.117,.049,.012,.006)}}W(n,o,0,.732,-.687,1.265,.076,.4,.035);for(const T of[-1,1])W(n,g,T*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,W(n,g,T*.328,.965,.185,.282,.116,.102,.044);Ut(n,new jn(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const E=e?-1.46:-1.317,w=e?1.976:2.055,_=Se(s?[[E,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[w,.81]]:e?[[E,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[w,.832]]:[[E,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[w,.81]]),M=Se(e?[[E,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[w,.57]]:[[E,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[w,.649]]),S=(T,P,D=0)=>{const k=x(P)-.05;return[(M(P)+D)*Math.sin(T*1.56),k+(_(P)-k+D)*Math.max(0,Math.cos(T*1.56))**(e?.834:.447),P]};if(st(n,o,32,2,(T,P)=>[Z(-.754,.754,T),.679,Z(-.851,.53,P)]),s)for(const T of[-1,1])st(n,c,27,6,(P,D)=>{const k=Z(-.79+.173*(1-D),.79-.184*(1-D),P);return[T*(y(k)+.015-.027*(1-D)),Z(.273,A(k)-.028,D),k]}),W(n,r,T*.859,.238,0,.054,.033,1.314),W(n,r,T*.353,.921,.789,.418,.356,.166,.066);const R=(T,P,D)=>{st(n,D,42,36,(k,H)=>S(2*k-1,Z(T,P,H)))};R(E,.391,h),R(.391,s?1.032:w,s?h:e?c:a),s&&R(1.032,w,a);for(const T of[-1,1])if(ht(n,l,38,.019,P=>S(T*.892,Z(E,.556,P),.01)),s){st(n,a,18,13,(P,D)=>S(T*P*.71,Z(-.293+.161*P*P,1.074,D),.012));for(const P of[-.17,1.027])ht(n,r,21,.019,D=>S(T*(.701+.249*D),P+(P<0?-.708*D:.392*D),.016));ht(n,r,41,.02,P=>S(T*.701,Z(-.129,1.052,P),.013)),ht(n,r,18,.013,P=>S(T*(.712+.215*P),.28,.016));for(let P=0;P<3;P++)W(n,p,T*(.124+P*.201),.429,-u-.026,.182,.079,.037,.014)}else if(e){ht(n,l,28,.013,P=>S(T*.839*P,.411,.009));for(let P=0;P<7;P++)ht(n,a,22,.014,D=>S(T*Z(.676,.929,D),.621+.089*P+.103*D,.011))}else{st(n,a,34,13,(P,D)=>S(T*.698*P,Z(-.245+.26*P*P,.512,D),.009)),ht(n,o,32,.022,P=>S(T*.719*P,-.252+.271*P*P,.012)),ht(n,o,13,.023,P=>S(T*Z(.716,.901,P),.004-.931*P,.011)),ht(n,a,12,.03,P=>S(T*Z(.651,.972,P),.39-.056*P,.013)),st(n,o,15,12,(P,D)=>S(T*Z(.693,.974,D),Z(.537,1.699-.264*D,P),.008));for(let P=0;P<14;P++)st(n,a,1,8,(D,k)=>S(T*Z(.69,.959,k),.53+(.078*P+.031*D)*(1-.18*k),.021))}if(s){st(n,l,24,14,(T,P)=>S((T-.5)*1.495,1.047+.938*P,.011));for(let T=0;T<5;T++)for(let P=0;P<9;P++)ht(n,r,6,.011,D=>{const k=2*Math.PI*D;return S((P-4)*.148+T%2*.074+.077*Math.sin(k),1.172+T*.169+.107*Math.cos(k),.025)})}else{st(n,o,24,22,(T,P)=>S((T-.5)*(e?1.013:1.176),Z(.538,w-.196,P),.009));for(let T=0;T<13;T++)st(n,e?o:r,24,2,(P,D)=>S((P-.5)*(e?1.026:1.18),.548+(.085*T+.045*D)*(w-.823),.018+.019*D));e||ht(n,a,33,.025,T=>S(0,Z(.489,1.943,T),.035))}for(const T of[-1,1]){const P=T*u;st(n,e?v:a,36,13,(D,k)=>[(2*D-1)*Z(y(P)-.051,y(P),k),Z(.164,C(2*D-1,P)[1],k),P])}W(n,o,0,.275,-u-.009,1.321,.158,.033,.012),W(n,l,0,.264,-u-.028,.696,.103,.026,.008),W(n,l,0,.311,u+.006,1.481,.223,.032,.012);for(let T=-6;T<=6;T++)W(n,o,T*.099,.274,u+.046,.012,.169,.089);for(const T of[-1,1])W(n,p,T*.487,.293,-u-.033,.251,.061,.023,.008),W(n,f,T*.63,.293,-u-.034,.023,.057,.024),Ne(n,16770744,T*.487,.29,-u-.065,.501,.241,.49);if(s){W(n,r,0,.623,u+.024,1.595,.217,.055,.015),W(n,o,0,.631,u+.058,1.544,.177,.035,.009);for(const T of[-1,1])for(let P=0;P<3;P++){const D=T*(.382+P*.147);Ut(n,new Ue(.083,.083,.052,6),r,D,.635,u+.076).rotation.x=Math.PI/2,Ut(n,new cn(.067,6),P===2?f:t.light,D,.635,u+.104),Ut(n,new cn(.032,6),p,D,.635,u+.108)}W(n,r,0,.392,u+.036,1.63,.061,.096,.022)}else if(e){W(n,a,0,.73,u+.008,1.602,.219,.047,.023),W(n,o,0,.596,u+.025,1.576,.144,.053,.019);for(let T=0;T<4;T++){W(n,T===3?p:d,0,.548+T*.031,u+.052,1.51,.018,.009);for(const P of[-1,1])W(n,T===3?f:t.light,P*.565,.548+T*.031,u+.058,.365,.016,.006)}for(let T=0;T<6;T++)W(n,a,0,.692+.022*T,u+.03,1.562,.009,.016);W(n,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const T of[-1,1])W(n,o,T*.657,.848,1.926,.066,.077,.153)}else{W(n,o,0,.606,u+.007,1.547,.432,.03,.014),W(n,o,0,.651,u+.021,1.284,.298,.018,.009),W(n,d,0,.554,u+.032,1.276,.105,.021,.009);for(let T=0;T<7;T++)W(n,l,0,.646+.022*T,u+.036,1.205,.014,.013);i.push(Ft(16722454),Ft(6566156),Ft(409385));for(const T of[-1,1]){W(n,r,.739*T,.609,u+.023,.171,.446,.068,.019),W(n,l,.739*T,.609,u+.056,.142,.419,.033,.01);for(let P=0;P<9;P++){const D=i[Math.floor(P/3)];W(n,D,.739*T,.436+.043*P,u+.073,.121,.036,.014,.005)}}}}function Lx(n){return n.chassis.wheelbase/2}function F0(n,t,e){const i=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,l=s?.253:r?.213:.19,c=Mu(),h=Ft(10977349),d=t.id==="aerolithe"?-.054:0,p=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],f=[];for(const v of[-1,1]){const g=new xe,m=(u,b)=>{const y=b.map(([A,C])=>new Ct(C,v*A)),x=new ro(y,40);u===c&&_u(x,v),Ut(g,x,u).rotation.z=-Math.PI*.5};if(m(c,[[-o,l],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,l+.012],[o-.008,l]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,l+.025],[o-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[o-.015,l-.019],[o,l-.012],[o,l],[o-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,l-.017],[o-.018,l-.018]]);for(let u=0;u<24;u++){const b=u*Math.PI/12;W(g,e.trim,v*(o+.005),.161*Math.cos(b),.161*Math.sin(b),.004,.036,.015).rotation.x=b+.2}}else{const u=s&&(!i||t.year>1924),b=u?30:i&&t.id!=="t35"?12:8;for(let y=0;y<b;y++){const x=2*Math.PI*y/b;if(u)for(const A of[-1,1])ht(g,e.metal,2,.0031,C=>[v*Z(.068+.019*A,.046,C),Z(.045*Math.cos(x+.9*A),.237*Math.cos(x),C),Z(.045*Math.sin(x+.9*A),.237*Math.sin(x),C)]);else{const A=Math.cos(x),C=Math.sin(x);W(g,i?e.paint:h,(i?.046:.073)*v,.109*A,.109*C,.06,i?.234:.159,i?.029:.039,.009).rotation.x=x,i||(W(g,e.metal,.104*v,.102*A,.102*C,.003,.147,.012).rotation.x=x)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let u=0;u<2;u++)W(g,e.metal,v*(o+.018),0,0,.02,.018,.134,.008).rotation.x=u*Math.PI/2+.24;Bn(g);for(const u of p){const b=new xe,y=g.clone();b.position.set(v*(s?.733:r?.743:.759),a,u),n.add(b),b.add(y),f.push(y)}}return f}function Ix(n,t,e,i){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const f=e.id==="firebird";return f?Rx(t,i):Ax(t,i,e.id,e.wheelRadius,Lx(e)),{wheels:F0(n,e,i),pipes:{x:f?0:-.656,y:f?.702:.329,twin:!1,z:f?2.41:1.942},indicators:[]}}const a=Ft(16777215,ue(512,128,f=>{f.fillStyle="#101623",f.fillRect(0,0,512,128),f.fillStyle="#eceee9",f.textAlign="center",f.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",f.fillText(e.name,256,94,454)})),o=[];s?Cx(t,i):Px(t,i,r,o,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];W(t,i.metal,0,l,c,h+.014,h*.25+.012,.026,.009),Pe(t,a,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,p=s?.24:r?.241:.304;for(const f of[-1,1]){const v=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[f*d+g,p,v];Ut(t,new Ue(.049,.049,.29,20),i.metal,...m).rotation.x=Math.PI*.5,Ut(t,new cn(.041,20),i.black,m[0],p,v+.146)}s||Ne(t,16717830,f*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:F0(n,e,i),pipes:{x:d,y:p,twin:!0},indicators:o}}function yu(n){const t=ue(384,192,e=>{const i=e.createLinearGradient(0,0,0,192);i.addColorStop(0,"#90969f"),i.addColorStop(.19,"#fcfff6"),i.addColorStop(1,"#b5c5cb"),e.fillStyle=i,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(n.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(n.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Ft(16777215,t)}function Dx(n){return Ft(16777215,ue(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function i(a,o,l,c,h,d="red"){const p=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-l/2,o-c/2,l,c,h),t.clip();const f=t.createLinearGradient(0,o-c*.5,0,o+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>f.addColorStop(m/4,g)),t.fillStyle=f,t.fillRect(a-l/2,o-c/2,l,c);for(let g=0;g<l;g+=9)t.fillStyle="#1612255e",t.fillRect(a-l/2+g,o-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(a-l/2+g+3,o-c/2,1.7,c);t.restore();return}for(const[f,v]of[39,23,12,4].entries())t.shadowBlur=v,t.fillStyle=t.shadowColor=p[f],t.beginPath(),t.roundRect(a-l/2+f*3,o-c/2+f*3,l-f*6,c-f*6,h),t.fill();t.shadowBlur=0}const s=qc[n]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const l=553/a;i(52+l*(o+.5),100,l-19,s==="slat"?60:105,9)}i(672,119,103,157,9,"amber"),i(148,199,203,40,8,"white"),i(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])i(345,a,578,38,9);i(693,111,62,133,6,"amber")}else if(s==="tower"){i(381,51,605,57,8,"amber");for(let a=0;a<3;a++)i(381,106+42*a,615,36,11);i(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[l,c]of o)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),i(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)i(133+241*a,108,186,141,68,a===1?"white":"red");i(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||n==="kagero"||n==="homura"){const a=s==="oval"||n==="homura";for(const[o,l,c,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,l-4,0,o,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([p,f])=>d.addColorStop(+p,String(f))),t.save(),t.translate(o,l),t.scale(1,h/c),t.translate(-o,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let p=0;p<44;p++){const f=p*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(f)*c*.49,l+Math.sin(f)*c*.49),t.lineTo(o+Math.cos(f)*c*.96,l+Math.sin(f)*c*.96),t.stroke()}t.restore()}a||(i(694,85,85,88,16,"amber"),i(694,168,85,55,12,"white"))}else if(n==="hakurei"){for(let a=0;a<3;a++)i(129+a*216,108,183,94,17);i(158,198,196,38,8,"white"),i(643,196,168,41,8,"amber")}else if(n==="wakaba")i(385,47,661,50,16,"amber"),i(385,139,658,90,18),i(408,214,613,37,6,"white");else{for(const a of[68,147])i(350,a,597,47,22);i(697,92,76,115,16,"amber"),i(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function Ux(n,t,e,i){const{hatch:s,low:r,gold:a,square:o,tail:l,snout:c}=e,{metal:h,trim:d,black:p}=i,f=Dx(t.id),v=r||a||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?d:i.paint,g=s?.695:o?.704:r?.686:.691,m=e.design?e.design.panel[1]/2:s?.131:r?.086:o?.098:.114,u=e.design?.panel[0]??(s?.656:r?.227:o?.333:.315),b=Ft(16777215,ue(512,128,E=>{E.textAlign="center",E.font="italic bold 64px Arial";const w=t.name.split(" ")[0].split("").join(" ");E.fillStyle="#11141e",E.fillText(w,257,86,488),E.fillStyle="#dae5f4",E.fillText(w,256,80,488)}));b.transparent=!0;const y=vx(e),x=_x(),A=yu(t);s||st(n,v,44,8,(E,w)=>l((2*E-1)*(e.vintage?.91:1),g+Z(-m,m,w),.003)),!e.vintage&&(r||a)&&ht(n,p,34,.005,E=>l((2*E-1)*.982,g-m,.005));for(const E of[-1,1]){const w=(P,D)=>(k,H)=>{const F=2*H-1,X=2*k-1,Y=Z(u-P,(e.vintage?.931:.984)+P,k)-F*F*(e.vintage?.005:.026)*X,ot=g+(e.modern?.084*k-.032:e.id==="homura"?.055*k-.019:.027*k-.012)*(o?0:1)+F*(m+P*.86)*(1-(o?.035:.186)*X**4);return l(E*Y,ot,D+.009*(1-F*F)*(1-X*X))};st(n,p,16,7,w(.014,.009)),st(n,f,23,9,w(0,.017)),ht(n,d,20,.005,P=>w(.007,.02)(P,1)),e.vintage||ht(n,i.smoke,18,.004,P=>w(.007,.02)(P,0));const _=l(E*(u+.944)*.5,g,.107);Ne(n,16713746,..._,s?.551:.991,.346,.471),Ne(n,16718096,..._,1.11,.062,.209);const M=rc[e.id],S=(P,D)=>(k,H)=>{const F=Z(M?.[0]??(e.modern?e.touring?.327:.381:o?.298:s?.247:r?.443:.359),e.modern?.967:.946,k)-(.009+(H-.5)**2*.1)*(k*2-1)+(e.modern?.085:r?.039:.014)*(1-H)*(1-k);return c(E*F,(M?.[1]??(e.id==="nagi"?.493:e.modern?.574:o?.606:s?.571:r?.61:.591))+(H-.5)*((M?.[2]??(e.id==="nagi"?.062:e.modern?.104:o?.146:s?.154:r?.091:.125))+P-.048*k**3)+(M?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*k,D)};st(n,d,12,3,S(.029,.009)),st(n,y,18,6,S(0,.017));const R=S(0,.106)(.396,.52);e.id!=="nagi"&&Ne(n,e.vintage?16767636:10149375,...R,.893,.192,.307),e.modern&&ht(n,d,16,.005,P=>S(0,.021)(P,1));const T=l(.283*E,.391,.01);ht(n,d,9,.004,P=>l(E*(.25+.036*P),.289+.227*P,.006)),Ne(n,12184319,...T,.211,.104,.11)}xx(n,e,i,x);const C=r?-.278:s?.197:0;W(n,d,C,.397,-2.181,.372,.199,.037,.01),Pe(n,A,C,.397,-2.202,.34,.173).rotation.y=Math.PI,st(n,b,10,3,(E,w)=>l((E-.5)*.343,.62+.075*w,.019));for(const E of[-1,1])W(n,h,E*.011,.748,l(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=E*-.44;return W(n,d,0,.406,2.147,.407,.224,.026,.012),W(n,h,0,.408,2.163,.352,.186,.012,.005),Pe(n,A,0,.408,2.171,.344,.176),W(n,h,0,.528,2.16,.293,.012,.014),bx(n,e,i,x)}function ya(n,t){const e=new xe,i=new xe;e.add(i);const s={paint:Ls(parseInt(n.color.slice(1),16),t,"paint"),smoke:Ls(331291,t,"glass"),backlight:Ls(264208,t,"windshield"),window:Ls(198410,t,"glass"),trim:Ls(1317157,t,"trim"),metal:Ls(11976139,t,"metal"),black:Ft(329228),light:Ft(15868710)};for(const R of[s.backlight,s.window])R.transparent=!0,R.depthWrite=!1,R.forceSinglePass=!0;const r=[...zr,...Ws].some(R=>R.id===n.id),a=ja.some(R=>R.id===n.id),l=(()=>{if(a)return Ex(e,i,n,s);if(r)return Ix(e,i,n,s);const R=Xr[n.id];R&&(s.panels=L3(s.paint,R));const T=Sx(i,n,s),P=bu(e,T,s);(!R||T.hatch)&&Tx(i,T,s);const D=R?N3(i,T,s,yu(n),n.name):Ux(i,n,T,s);return yx(i,T,s),e.scale.set(...T.scale),{wheels:P,pipes:D,sh:T,indicators:[]}})(),c="sh"in l?l.sh:void 0,{wheels:h,pipes:d,indicators:p}=l;Bn(i);const f=a?void 0:o_(i,s,n,c),v=Da(n),g=matchMedia("(prefers-reduced-motion: reduce)"),m="z"in d&&typeof d.z=="number"?d.z:2.46,u=[d.x,...d.twin?[-d.x]:[]].map(R=>[Ne(e,16741433,R,d.y,m,.47,.417,0),Ne(e,12443391,R,d.y+.009,m-.07,.25,.254,0)]),b=c?c.touring?.017:c.vintage||c.hatch?.008:c.gt?-.007:0:0,y=new Set;e.traverse(R=>{R instanceof Je&&R.material instanceof $e&&y.add(R.material)});const x=i.children.filter(R=>R instanceof qa&&R.position.z>1.4&&R.material.color.r>.8).map(R=>({m:R.material,base:R.material.opacity})),A=Array.from(y,R=>R.uniforms).filter(R=>R.wetness);let C=!1,E=n.stockTire.widthMm,w=n.stockTire.pattern;const _=Array.from(y).filter(R=>R.uniforms.rubber),M=h.map(R=>({mount:R.parent,x:R.parent.position.x}));let S=0;return{root:e,fitTires(R){const{widthMm:T,pattern:P}=R??n.stockTire;if(P!==w){w=P;for(const k of _)k.uniforms.rubber.value=xu(P)}if(E===T)return;E=T;const D=T/n.stockTire.widthMm;for(const{mount:k,x:H}of M)k.scale.x=D,k.position.x=H+Math.sign(H)*(1-D)*(n.year<1935?.058:.085)},dispose(){e.removeFromParent();const R=new Set,T=new Set;e.traverse(P=>{P instanceof Je&&R.add(P.geometry),(P instanceof Je||P instanceof qa)&&T.add(P.material)}),R.forEach(P=>P.dispose()),T.forEach(P=>{P instanceof so&&P.map?.dispose(),P.dispose()})},tick(R,T,P,D,k,{panorama:H=t,scenery:F=0,wetness:X=0,preview:Y=!1,thumbnail:ot=!1,steer:ut=0,lateral:At=0,brake:Vt=0,drift:et=0,manual:V=!1,hit:Q=!1,won:_t=!1}={}){for(const dt of A)dt.wetness.value=X,dt.scenery.value=F,dt.city.value=H,dt.travel.value=R;if(Y!==C&&(C=Y,y.forEach(dt=>{dt.uniforms.studio.value=Y})),f&&(f.root.visible=!ot,ot||f.update(k,{speed:T,accel:P,steering:ut,lateral:At,brake:Vt,drift:et,shifting:D>0,manual:V,preview:Y,hit:Q,won:_t,reduced:g.matches||Y&&!v})),p.length){const dt=Y||T<.1||P<-.5?0:P>.5?2:1;p.forEach((It,fe)=>It.color.setHex(fe===dt?[16722454,16755495,4063107][fe]:[6557724,6566156,409385][fe]))}const Et=1-Math.exp(-14*k);i.rotation.x+=(P*.00176+(D>0?-.014:0)-i.rotation.x)*Et,i.position.y+=(b+(D>0?.013:0)-i.position.y)*Et,i.rotation.z+=(At*.0045-i.rotation.z)*Et;for(const dt of h)dt.rotation.x=-R/n.wheelRadius,dt.parent&&dt.parent!==e&&dt.parent.position.z<0&&(dt.parent.rotation.y=Y&&f&&!ot?-f.pose.roadWheel:-lu(ut,et));s.panels&&(s.panels.uniforms.braking.value=Vt);for(const{m:dt,base:It}of x)dt.opacity=Y&&s.panels?0:It*(1+Vt*2.45);for(const[dt,It]of u)D>0&&S===0&&T>8?(dt.material.opacity=1.55,It.material.opacity=2):(dt.material.opacity*=Math.exp(-k*16),It.material.opacity*=Math.exp(-k*14));S=D}}}const ks=36;function Nx(n){const t=new Ee,e=[],i=[];for(let a=0;a<ks;a++)for(const o of[0,2]){const l=a*4+o;i.push(0,a/(ks-1),1,a/(ks-1)),a&&e.push(l-4,l-3,l,l,l-3,l+1)}t.setIndex(e),t.setAttribute("uv",new se(i,2)),t.setAttribute("position",new qe(new Float32Array(ks*12),3).setUsage(tc)),t.setAttribute("weight",new qe(new Float32Array(ks*4),1).setUsage(tc));const s=new $e({uniforms:{grain:{value:n},gravel:{value:!1}},transparent:!0,depthWrite:!1,side:sn,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`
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
      }`});s.forceSinglePass=!0;const r=new Je(t,s);return r.frustumCulled=!1,r}function kx(){const n=new Ee;n.setAttribute("position",new qe(new Float32Array(120),3).setUsage(tc));const t=new Nc({transparent:!0,depthWrite:!1,size:1.25,map:ue(64,64,i=>{const s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"#ffffff88"),s.addColorStop(.4,"#ffffff38"),s.addColorStop(1,"#ffffff00"),i.fillStyle=s,i.fillRect(0,0,64,64)})}),e=new kc(n,t);return e.frustumCulled=!1,e}class Fx{constructor(t,e){U(this,"marks");U(this,"cloud",kx());U(this,"samples",0);U(this,"last",-1);U(this,"epoch",0);U(this,"amount",0);U(this,"axle",0);this.marks=Nx(e),t.add(this.marks,this.cloud)}draw(t,e,i,s){const r=t.car,a=t.at,o=t.direction==="rally";this.marks.material.uniforms.gravel.value=o;const l=o||t.weather===2,c=Math.max(t.slide,Math.abs(t.driftAngle)*2.25),h=qn.smoothstep(Math.max(r.slip,c),.14,.74),d=qn.smoothstep(r.speed,1,23),p=(l?.22*d:0)+h*(l?.36:t.weather===1?.32:.77);if(t.phase!=="running"||t.progress<this.last){this.last=-1,this.amount=this.samples=0,this.marks.visible=this.cloud.visible=!1;return}const f=r.spec.drive==="FF"&&r.slip>.16&&r.slip>c,v=(f?-1:1)*r.spec.chassis.wheelbase*.5;if((v!==this.axle||t.progress-this.last>6)&&(this.samples=0),this.axle=v,t.progress-this.last>.19&&(p>.01||this.samples)){const b=this.marks.geometry.getAttribute("position"),y=this.marks.geometry.getAttribute("weight"),x=(r.spec.tireGeometry??r.spec.stockTire).widthMm*58e-5,A=a.heading+t.headingError+t.driftAngle,C=Math.cos(A),E=Math.sin(A),w=a.x+t.offset*Math.cos(a.heading)-v*E,_=a.z+t.offset*Math.sin(a.heading)+v*C;b.array.copyWithin(12,0),y.array.copyWithin(4,0);for(let M=0;M<4;M++){const S=(M<2?-.765:.765)+(M%2?x:-x),R=v*Math.cos(A-a.heading)-S*Math.sin(A-a.heading);b.setXYZ(M,w+S*C,a.y+.024-R*a.grade,_+S*E),y.setX(M,p)}this.samples=Math.min(ks,this.samples+1),p<.01&&!y.array.some(M=>M>.01)&&(this.samples=0),this.last=t.progress,b.needsUpdate=y.needsUpdate=!0,this.marks.geometry.setDrawRange(0,12*Math.max(0,this.samples-1))}this.marks.visible=this.samples>1,this.marks.position.copy(e.position),this.marks.rotation.copy(e.rotation);const g=o?0:Math.min(1,h*.86+(t.weather?.58*d:0));if(this.amount=o?0:qn.damp(this.amount,g,g>this.amount?14:6,s),this.cloud.visible=this.amount>.02,!this.cloud.visible)return;this.epoch+=s*(1.29+Math.min(2.9,r.speed*.072)),this.cloud.material.color.setHex([11780050,10533594,15661311][t.weather]),this.cloud.material.opacity=this.amount*(t.weather===1?.34:.52),this.cloud.material.size=t.weather===1?.94:1.19;const m=this.cloud.geometry.getAttribute("position"),u=f&&t.weather===0;for(let b=0;b<m.count;b++){const y=(this.epoch+.379*b)%1,x=(b%2?1:-1)*(.855+y*(.26+.065*(b%11))),A=.1+y*(.25+.14*(b%6)),C=(u?-1.12:1.4)+y*(u?5.26:2.72);m.setXYZ(b,x,A-a.grade*C,C)}this.cloud.rotation.y=i,m.needsUpdate=!0}}const wr="rally",Ox=Wc();function zx(){return new $e({side:sn,uniforms:{grain:{value:Ox},weather:{value:0},carYaw:{value:0},brake:{value:0},mist:{value:new ie(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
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
      float tire=length((abs(car)-vec2(.80,1.31))*vec2(3.75,2.32));
      soil*=.20+.80*smoothstep(.3,1.83,tire);
      float z=-car.y,beamWidth=max(.1,.57+.265*z);
      float lamp=(1.-smoothstep(.19,1.25,abs(abs(car.x)-.79)/beamWidth))*smoothstep(1.75,4.6,z)*(1.-smoothstep(5.,28.,z));
      soil+=vec3(.121,.12,.099)*lamp*(.46+gravel.g)*(.55+.38*wet);
      float tail=exp(-abs(abs(car.x)-.72)*4.2-abs(car.y-2.35)*(.92-wet*.38))*smoothstep(1.45,2.3,car.y);
      soil+=vec3(1.,.039,.009)*tail*(.044+wet*.22+brake*.24);
      soil=mix(soil,mist,1.-exp(-density*density*depth*depth));gl_FragColor=vec4(soil,1.);
#include <colorspace_fragment>
}`})}function O0(n,t,e,i,s,r,a,o){const l=[],c=[],h=[];for(let p=e,f=0;p<=i;p+=2,f++){const v=Kn(p,wr);for(const[g,m]of[[s,r],[a,o]])l.push(v.x+g*Math.cos(v.heading),v.y+m,v.z+g*Math.sin(v.heading)),c.push(g,p);if(f){const g=f*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new Ee;d.setAttribute("position",new se(l,3)),d.setAttribute("uv",new se(c,2)),d.setIndex(h),Ut(n,d,t)}function wu(n){const t=new Fr().load(n);return t.colorSpace=Ke,t}let z0;function Su(){const n=Ft(16777215,z0??(z0=wu("./cedar.webp")));return n.alphaTest=.42,n.onBeforeCompile=t=>{t.vertexShader=`attribute float branchX;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + branchX * vec3(modelViewMatrix[0].x, 0., modelViewMatrix[2].x);")},n}function Tu(n,t){const e=n.geometry.getAttribute("uv"),i=n.geometry.getAttribute("position"),s=new Float32Array(i.count),r=Math.sin(n.position.z*17)>0?-1:1;for(let a=0;a<e.count;a++)e.setX(a,(t+.012+e.getX(a)*.976)/3),s[a]=i.getX(a)*r,i.setX(a,0);n.geometry.setAttribute("branchX",new qe(s,1))}function B0(n){return Ft(16777215,ue(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let i=0;i<6;i++)for(let s=0;s<4;s++)(i+s)%2===0&&t.fillRect(e+i*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(n,702,86,206),t.restore()}))}function Bx(){return Ft(16777215,ue(128,96,n=>{n.fillStyle="#15192a",n.fillRect(0,0,128,96),n.fillStyle="#ffbe38",n.fillRect(3,3,122,90),n.fillStyle="#15192a";for(const t of[9,62]){n.beginPath(),n.moveTo(t,9);for(const[e,i]of[[29,9],[58,48],[29,87],[0,87],[28,48]])n.lineTo(t+e,i);n.fill()}}))}function G0(n){const t=Kn(n,wr);return(e,i,s,r=0)=>(e.position.set(t.x+i*Math.cos(t.heading),t.y+s,t.z+i*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function Gx(){const n=Ft(16777215,ue(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return n.alphaTest=.55,n}class Hx{constructor(){U(this,"road",zx());U(this,"sky",wu("./dusk.webp"));U(this,"trees",Su());U(this,"dust");U(this,"clock",0);U(this,"cloud",0);U(this,"grass");const t=ue(64,64,i=>{const s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64)}),e=new Ee;e.setAttribute("position",new se(new Float32Array(162),3)),this.dust=new kc(e,new Nc({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,i=Ft(14075042),s=Ft(13843758),r=Ft(15653827),a=this.trees,o=this.grass=Ft(9008448,ue(128,64,u=>{u.strokeStyle="#b2b478",u.lineWidth=1.65;for(let b=0;b<120;b++){const y=10+b*43%108,x=Math.abs(y-64)*.83;u.beginPath(),u.moveTo(y*.74+16,64),u.quadraticCurveTo(y,53,y+Math.sin(b*2)*13,Math.min(62,x+5+b%23*1.85)),u.stroke()}}));o.alphaTest=.34;const l=Bx(),c=Gx(),h=B0("RALLY"),d=B0("FINISH"),p=Ft(1450033),f=Ft(16759603);let v=48197;const g=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,m=qr(wr).length-1;for(let u=-100;u<m+100;u+=100){const b=new xe,y=new xe;b.userData.mid=u+50,t.add(b),b.add(y),O0(b,this.road,u,u+100,-6.5,0,6.5,0);for(const x of[-1,1]){O0(b,e,u,u+100,x*6.5,0,x*32,2.65);const A=x*7.18;for(let C=u;C<u+100;C+=5){const E=G0(C),w=yr.some(R=>C>R.start&&C<R.end&&Math.sign(R.k)===-x);if(w||C<55||C>=1740||Math.abs(C-600)<26||Math.abs(C-1200)<26){E(W(y,i,0,0,0,.085,1.05,.085),A,.54);const R=Kn(C,wr),T=Kn(C+5,wr),P=T.x-R.x+A*(Math.cos(T.heading)-Math.cos(R.heading)),D=T.z-R.z+A*(Math.sin(T.heading)-Math.sin(R.heading)),k=Pe(y,Math.abs(C/5)%2===1?s:r,0,0,0,Math.hypot(P,T.y-R.y,D)+.018,.115);k.position.set(R.x+A*Math.cos(R.heading)+P/2,(R.y+T.y)/2+.93,R.z+A*Math.sin(R.heading)+D/2),k.rotation.set(0,Math.atan2(-D,P),Math.atan2(T.y-R.y,Math.hypot(P,D)),"YXZ")}if(w&&C%20===0){E(W(y,p,0,0,0,.11,1.75,.11),x*6.93,.9);const R=E(Pe(y,l,0,0,0,1.86,1.36),x*6.93,1.71,-x*.46);R.scale.x=-x,R.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(C)&&(E(W(y,p,0,0,0,.065,3.75,.065),A,1.86),E(Pe(y,c,0,0,0,.88,3.52),A+x*.42,2.06,-x*.28));const M=x===1?C<59||Math.sin(.012*C+1.8)>.55:Math.sin(.017*C-2.9)>.68,S=(R,T,P,D)=>{const k=E(Pe(y,a,0,0,0,T*[.51,.64,.69][P],T),x*R,T*.45+.085*(R-6.5),D);Tu(k,P)};if(!M||g()<.19){const R=g()<.25?2:g()<.55?1:0,T=(R===2?6.4:9)+g()*6.6,P=10.2+g()*4;S(P,T,R,-x*(.22+g()*.57)),S(16+g()*7,11+g()*10,g()<.54?0:1,-x*.5)}g()<.86&&S(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-x*.64),M&&S(21+g()*7,2.6+g()*3.8,g()<.22?2:1,-x*.6);for(let R=0;R<3;R++){const T=E(Pe(y,o,0,0,0,1.2+g()*1.3,.28+g()*.65),x*(6.95+g()*1.9),.136,-x*g()*1.7);T.translateX(g()-.5),T.translateZ(g()*1.28)}}}for(const x of[30,1800]){if(x<u||x>=u+100)continue;const A=G0(x);for(const C of[-1,1]){A(W(y,p,0,0,0,.54,5.1,.65),C*6.7,2.5),A(W(y,f,0,0,0,.65,1.4,.76),C*6.7,.72);for(const E of[1.7,2.1])A(W(y,f,0,0,0,.55,.16,.67),C*6.7,E)}A(W(y,p,0,0,0,14.06,1.73,.49),0,4.99),A(Pe(y,x===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}Bn(y)}}update(t,e){this.clock+=Math.min(e,.1);const i=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const s=i.speed>4?Math.max(Math.min(.12,i.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+i.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:qn.damp(this.cloud,s,s>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const r=this.dust.material;r.color.setHex(t.weather===2?14411492:t.weather===1?10781803:14921340),r.opacity=this.cloud*(t.weather===1?.28:.52);const a=this.dust.geometry.getAttribute("position");for(let o=0;o<a.count;o++){const l=(this.clock*(1.26+Math.min(i.speed,40)*.041)+o*.371)%1,c=o%2?1:-1,h=l*1.72;a.setXYZ(o,c*(.78+h*(.3+o*17%11/11))-t.driftAngle*(1.48+l*4.1),.1+l*(.48+o%7*.13),1.36+l*3.32)}a.needsUpdate=!0}}const Vx=new z(0,1,0),ac=4543862;function Wx(){return new $e({side:sn,uniforms:{loop:{value:0},len:{value:zi},grain:{value:Wc()},weather:{value:0},brakes:{value:0},axis:{value:new Ct(1,0)},mist:{value:new ie(ac)},density:{value:.009}},vertexShader:`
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
        float pool=exp(-.026*l*l-.013*lamp*lamp);
        float water=wet*smoothstep(.32,.82,.55*paving.x+.24*b.x+.21*r+.17*(1.-rut));
        c+=pool*vec3(.113,.055,.022)*(.4+a.r)*(1.-.32*wet);
        // Broken specular streaks underneath the amber sodium lamps.
        float glint=l+(b.y-.5)*.57+(a.y-.5)*.69;
        float spec=exp(-.54*glint*glint-.007*lamp*lamp);
        c+=spec*vec3(1.,.61,.24)*(.008+wet*.054+.56*water)*(.04+a.r+r);
        c+=water*vec3(.087,.118,.207)*(.44+.56*paving.y);
        // Lights and contact shadow follow the chassis, including yaw in a slide.
        vec2 car=mat2(axis.x,axis.y,-axis.y,axis.x)*world.xz;
        float z=-car.y,w=abs(car.x);
        float cone=abs(w-.78-z*.041)/max(.12,.48+.245*z);
        float beam=(1.-smoothstep(.34,1.32,cone))*smoothstep(1.68,4.35,z)*(1.-smoothstep(7.,41.,z));
        float focus=(1.-smoothstep(.17,.59,cone))*(1.-smoothstep(2.,15.,abs(z-10.)));
        c+=beam*(vec3(.101,.134,.196)+c*.34)*(.44+a.g)*(.92+.66*focus);
        float tail=exp(-abs(w-.72)*4.2-abs(z+2.3)*(.86-wet*.49))*smoothstep(1.4,2.34,-z);
        c+=vec3(1.,.018,.009)*tail*(.077+wet*.26+brakes*.54)*(.25+r+.39*a.g);
        vec2 q=max(abs(car)-vec2(.66,1.49),vec2(0.));
        float occlusion=smoothstep(.01,1.1,length(q*vec2(1.49,.93)));
        float tire=length((abs(car)-vec2(.80,1.31))*vec2(3.9,2.43));
        c*=(.048+.952*occlusion)*(.17+.83*smoothstep(.4,1.76,tire));
        c=mix(c,mist,1.-exp(-density*density*d*d));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})}function ui(n,t,e,i,s,r,a,o,l=!1){const c=[],h=[],d=[];for(let f=e;f<=i;f+=2){const v=Kn(f,n.userData.dir);for(const[m,u]of[[s,r],[a,o]])c.push(v.x+m*Math.cos(v.heading),v.y+u,v.z+m*Math.sin(v.heading)),h.push(l?u:m,f);const g=f-e;g&&d.push(g-2,g-1,g,g-1,g+1,g)}const p=new Ee;p.setAttribute("position",new se(c,3)),p.setAttribute("uv",new se(h,2)),p.setIndex(d),Ut(n,p,t)}function Xx(){return Ft(16777215,ue(256,192,n=>{n.fillStyle="#172239",n.fillRect(0,0,256,192);const t=n.createLinearGradient(0,0,0,192);t.addColorStop(0,"#8396ab"),t.addColorStop(.43,"#fff9d9"),t.addColorStop(1,"#c4b5a1"),n.fillStyle=t,n.fillRect(5,5,246,182),n.fillStyle="#df3219";for(const e of[-22,99]){n.beginPath();for(const[i,s]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])n.lineTo(i+e,s);n.fill()}}))}function qx(){const n=ue(512,512,t=>{t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let i=-1;i<=8;i++){const s=i*64+e%2*32,r=e*64;t.fillStyle=["#384155","#343e52","#344555","#303c4b"][(i+e*e+9)%4],t.fillRect(s,r,62,62),t.fillStyle="#536174",t.fillRect(s,r,62,2),t.fillStyle="#122031",t.fillRect(s+21,r+16,4,4)}for(let e=0;e<2e4;e++)t.fillStyle=e%2?"#a4baff16":"#0b102730",t.fillRect(Math.random()*512,Math.random()*512,2,Math.random()*7)});return n.wrapS=n.wrapT=En,n}function $x(){const n=ue(512,64,t=>{const e=t.createLinearGradient(0,0,0,64),i=["#e0efff","#8391ae","#43516b","#a7b6c9","#657490","#35435d","#20293d","#8797af","#c2d6e3","#6a7f97","#3f4d64","#7184a0","#202835"];i.forEach((s,r)=>e.addColorStop(r/(i.length-1),s)),t.fillStyle=e,t.fillRect(0,0,512,64),t.fillStyle="#0009189a",t.fillRect(0,0,3,64),t.fillStyle="#e7eeffa6",t.fillRect(3,0,1,64);for(const s of[9,21])for(const r of[16,33,48])t.fillStyle="#0f1524",t.fillRect(s-2,r-2,6,6),t.fillStyle="#a8b6ca",t.fillRect(s-2,r-2,5,3)});return n.wrapS=En,n}function H0(n,t,e,i){const{mist:s,density:r,axis:a}=n.uniforms;return new $e({uniforms:{surface:{value:t},mist:s,density:r,axis:a},side:sn,vertexShader:n.vertexShader,fragmentShader:`
      uniform sampler2D surface;
      uniform vec3 mist;
      uniform vec2 axis;
      uniform float density;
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
        c*=vec3(.29,.32,.43)+vec3(.93,.51,.19)*amber+vec3(.64,.79,1.)*beam;
        c*=.29+.71*smoothstep(0.,.58,y);
        gl_FragColor=vec4(mix(c,mist,1.-exp(-density*density*d*d)),1.);
        #include <colorspace_fragment>
      }`})}function Yx(n,t,e,i){const s=i!=="up",r=qr(i).length-1,a=ue(256,256,E=>{let w=532;const _=()=>(w=Math.imul(w,48271)>>>0)/4294967296;E.fillStyle="#465158",E.fillRect(0,0,256,256);for(let M=0;M<12e3;M++)E.fillStyle=M%2?"#11173150":"#96876c50",E.fillRect(_()*256,_()*256,1+_()*4,1+_()*7)});a.wrapS=a.wrapT=En,a.repeat.set(.27,.25);const o=Ft(s?4691572:4742528,a),l=Ft(1581876),c=ue(128,128,E=>{E.strokeStyle="#3e4859",E.lineWidth=1.4,E.beginPath();for(let w=-128;w<=256;w+=12)E.moveTo(w,0),E.lineTo(w+128,128),E.moveTo(w,0),E.lineTo(w-128,128);E.stroke()});c.wrapS=c.wrapT=En,c.repeat.set(.51,.51);const h=Ft(10270422,c);h.transparent=!0,h.depthWrite=!1,h.opacity=.55,h.forceSinglePass=!0;const d=Ft(16777215,ue(1024,128,E=>{E.fillStyle="#172341",E.fillRect(0,0,1024,128),E.fillStyle="#25ffdb",E.fillRect(0,113,1024,15),E.font="italic 900 73px Arial",E.textAlign="center",E.fillText("NIGHT RUN    //    RACING",512,83,940)})),p=Ft(16777215,ue(512,256,E=>{E.fillStyle="#13192b",E.fillRect(0,0,512,256);for(let M=0;M<32;M++)for(let S=0;S<14;S++)E.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(M*S+S+M*5)%7],E.fillRect(M*16,18*S,14,15);let w=145;const _=()=>(w=Math.imul(48271,w)>>>0)/4294967296;for(let M=0;M<16;M++)for(let S=0;S<43;S++){const R=S*12+2*_(),T=M*16+Math.floor(5*_());_()<.18||(E.fillStyle="#161a2b",E.fillRect(R,T,11,13),E.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(_()*6)],E.fillRect(R+1,T+3,8,8),E.fillStyle="#211727",E.fillRect(R+3,T-1,5,5))}E.fillStyle="#211f2d",E.fillRect(241,0,28,256),E.fillStyle="#9b8f90";for(let M=0;M<20;M++)E.fillRect(241,M*13,28,2);E.fillStyle="#fffdef",E.fillRect(0,0,512,6)})),f=Ft(1845045),v=H0(t,$x(),!1,s),g=Ft(5398647),m=Ft(14282491),u=Ft(16764517),b=Xx(),y=H0(t,qx(),!0,s),x=Ft(16777215,ue(1024,128,E=>{E.fillStyle="#121b2c",E.fillRect(0,0,1024,128),E.fillStyle="#33fbe6",E.fillRect(0,119,1024,9),E.font="italic 900 63px Arial",E.textAlign="center",E.fillText(s?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let w=0;w<8;w++)for(let _=0;_<4;_++)(w+_)%2===0&&(E.fillStyle="#e6efff",E.fillRect(w*30,30*_,30,30),E.fillRect(784+w*30,30*_,30,30))}));let A=433;const C=()=>(A=Math.imul(48271,A)>>>0)/4294967296;for(let E=s?0:-100;E<(s?r:r+100);E+=100){const w=new xe,_=new xe,M=s?Math.min(r,E+100):E+100;w.userData.dir=i,w.userData.mid=E+50,n.add(w),w.add(_),ui(w,t,E,M,-5.4,0,5.4,0);const S=!s&&E>=100&&E<1400?Math.sign(Kn(E+48,"up").k):0;for(const R of[-1,1]){const T=R*5.24;if(ui(w,o,E,M,R*5.3,-.02,R*27,s?-.24:-5.4),s){const P=w.children.length;ui(w,h,E,M,R*6.24,.2,R*6.38,2.7);const k=w.children[P].geometry.attributes.uv;for(let H=0;H<k.count;H++)k.setXY(H,k.getY(H),H%2*2.5);ui(w,g,E,M,R*6.38,2.68,R*6.38,2.74),ui(w,g,E,M,R*6.3,1.25,R*6.3,1.31)}else ui(w,l,E,M,R*27,-5.4,R*27,-73),R===S&&ui(w,o,E,M,R*7.4,4.53,R*23,-2.4);ui(w,v,E,M,T,s?0:.386,T,s?.94:.686,!0),R===S&&ui(w,y,E,M,R*5.82,0,R*7.4,4.54,!0)}for(let R=E;R<M;R+=2){const T=Kn(R,i),P=(D,k,H,F=0)=>(D.position.set(T.x+k*Math.cos(T.heading),T.y+H,T.z+k*Math.sin(T.heading)),D.rotation.y=-T.heading+F,D);for(const D of[-1,1]){if(s&&R%6===0&&(P(W(_,g,0,0,0,.072,2.81,.072),D*6.31,1.41),R%30===0&&P(W(_,m,0,0,0,.15,.11,.14),D*6.31,2.82)),s&&R%10===0&&Math.abs(T.k)<.006&&(P(Pe(_,d,0,0,0,9.94,.91),D*5.16,.49,Math.PI*.5).scale.x=-D),s&&R%20===0&&(R<132||R>r-100||Math.abs(T.k)>.006&&T.k*D<0&&R%120<80)){const k=P(Pe(_,p,0,0,0,19.96,9),D*14,3.52,Math.PI*.5);k.rotation.order="YXZ",k.rotation.x=D*.81,P(W(_,g,0,0,0,6.2,.32,20),D*15,9.6),P(W(_,m,0,0,0,.29,.15,19.72),D*12.04,9.41),P(W(_,f,0,0,0,.29,9.6,.29),D*16,4.8)}if(R%4===0&&(P(W(_,g,0,0,0,.12,.84,.13),D*5.33,.4),R%8===0&&P(W(_,u,0,0,0,.106,.12,.088),D*5.3,.87)),Math.abs(T.k)>.006&&D*T.k<0&&R%12===0&&(P(W(_,g,0,0,0,.078,.66,.08),D*5.31,.86),P(Pe(_,b,0,0,0,1.19,.88),D*5.29,1.63,-D*.59).scale.x=-D),!s&&(D===S||D*T.k>.001||R%6===0)&&(R>70&&R<1430||D===1)){const k=(X,Y,ot,ut)=>{const At=D===S?4.53-(X-7.4)*.4442307692307692:-.02-(X-5.3)*.247926267281106,Vt=P(Pe(_,e,0,0,0,Y*(ot?.68:.58),Y),D*X,At+Y*.425,ut);Tu(Vt,ot)},H=C()<.16?2:C()<.34?1:0,F=(H===0?7:5)+C()*(H===0?11:6);k(10.7+C()*10.8,F,H,-D*(.26+.73*C())),k(8.1+C()*2.1,1.6+C()*4.4,C()<.25?2:0,-D*(.2+C()*.86))}!s&&(R===0||R===zi)&&P(W(_,f,0,0,0,.28,5.64,.32),D*5.06,2.82)}if(R===(s?20:0)||!s&&R===zi){if(s)for(const D of[-1,1])P(W(_,g,0,0,0,.26,5.64,.32),D*5.29,2.82);P(W(_,f,0,0,0,10.8,1.27,.32),0,5.55);for(const D of[-1,1])P(Pe(_,x,0,0,0,10.32,1.22),0,5.55,D>0?0:Math.PI).translateZ(.17)}if((R-8)%32===0){const D=(R-8)%64===0?-1:1;P(W(_,g,0,0,0,.113,7.8,.113),D*5.51,3.9),P(W(_,g,0,0,0,2.25,.092,.12),D*4.42,7.82),P(W(_,u,0,0,0,1.26,.11,.34),D*3.44,7.73);const k=T.x+D*3.44*Math.cos(T.heading),H=T.z+D*3.44*Math.sin(T.heading);Ne(w,16758352,k,T.y+7.63,H,5.72,4.19,.65),Ne(w,16773081,k,T.y+7.65,H,2.33,.38,1)}}Bn(_)}}class jx{constructor(){U(this,"scene",new Dc);U(this,"tracks",new Map);U(this,"track",new xe);U(this,"load",0);U(this,"surge",0);U(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));U(this,"camera",new nn(52,1,.09,260));U(this,"road",Wx());U(this,"wake",new Fx(this.scene,this.road.uniforms.grain.value));U(this,"trees",Su());U(this,"drops",vu());U(this,"fog",new kr(ac,.009));U(this,"rally");U(this,"city",new Fr().load(ce.venues[1].image));U(this,"sky",new Fr().load(ce.venues[3].image));this.city.colorSpace=this.sky.colorSpace=Ke,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,i,s){const r=i.direction==="rally";r&&!this.rally&&(this.rally=new Hx,this.scene.add(this.rally.dust));const a=r||i.loop?i.direction:"up";this.tracks.get(a)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(a)??new xe,this.tracks.has(a)||(r?this.rally.build(this.track):Yx(this.track,this.road,this.trees,a),this.tracks.set(a,this.track)),this.scene.add(this.track));const{root:o}=e,l=i.car,c=i.at,h=c.heading;o.parent!==this.scene&&this.scene.add(o);const d=this.camera,p=c.x+i.offset*Math.cos(h),f=c.z+i.offset*Math.sin(h),v=Kn(i.progress+8,i.direction),g=i.driftAngle,m=r?h+i.headingError*.68+v.k*2.1+g*.16:h+i.headingError*.57+v.k*3.3;this.track.rotation.y=m,this.track.position.set(-p,-c.y,-f).applyAxisAngle(Vx,m);for(const E of this.track.children){const w=Math.abs(E.userData.mid-i.position);E.visible=w<(r?190:292)||i.loop&&i.lapLength-w<292}o.position.set(0,.012,0),o.rotation.set(Math.atan(c.grade),m-h-i.headingError-g,0,"YXZ"),this.wake.draw(i,this.track,o.rotation.y,s),e.fitTires(l.spec.tireGeometry);const u=r?this.rally.sky:i.loop?this.city:this.sky;e.tick(l.distance,l.speed,l.accel,l.shifting,s,{steer:i.wheelAngle,wetness:i.weather===1?1:0,scenery:r?3:i.loop?2:1,panorama:u,lateral:i.lateral,brake:i.brake,drift:i.driftAngle,hit:i.contact>.76}),i.phase!=="running"||this.reduced.matches?this.load=this.surge=0:(this.load=qn.damp(this.load,qn.clamp(i.lateral/9.81,-1,1),5.8,s),this.surge=qn.damp(this.surge,qn.clamp(l.accel/9.81,-1,1),5.1,s)),d.aspect=innerWidth/innerHeight,d.fov=51+Math.min(7,l.speed*.156)+Math.max(0,1-d.aspect)*26;const b=(r?6.56:6.32)+Math.max(0,1-d.aspect)*3.8+this.surge*.24,y=Math.sign(i.offset)*qn.smoothstep(Math.abs(i.offset),r?4:2.45,r?5.6:3.9);d.position.set(-this.load*.22-y*1.04,(r?2.18:2.36)-c.grade*b-this.surge*.073,b),d.lookAt(this.load*.19+y*1.42,(r?1.14:.91)-Math.min(1,Math.max(0,(d.aspect-.62)*1.8))*1.74+v.grade*8,-8),d.rotateZ(this.load*.012),d.updateProjectionMatrix();const x=i.weather;if(this.scene.background=u,r?(u.repeat.set(Math.min(.93,.356*d.aspect),1.05),u.offset.set((1-u.repeat.x)*(.74+.25*Math.sin(m)),1-u.repeat.y-.23)):(u.repeat.set(Math.min(.89,.44*d.aspect),i.loop?1.79:1.08),u.offset.set((1-u.repeat.x)*(.5+.47*Math.sin(m)),1-u.repeat.y-(i.loop?.12:.11))),this.scene.backgroundIntensity=r?[1,.76,.88][x]:[1,.53,.9][x],this.fog.density=[.009,.012,.015][x],this.fog.color.setHex(r?[11240832,8814214,10790058][x]:[ac,5531274,10202060][x]),this.rally&&(this.rally.dust.visible=!1,r)){this.rally.update(i,s);const E=this.rally.road.uniforms;E.mist.value.copy(this.fog.color),E.density.value=this.fog.density,E.weather.value=x,E.carYaw.value=o.rotation.y,E.brake.value=i.brake}this.trees.color.setHex([5465754,4018550,10664674][x]);const A=this.road.uniforms,C=this.drops.material.uniforms;A.mist.value.copy(this.fog.color),A.density.value=this.fog.density,A.loop.value=+i.loop,A.len.value=i.lapLength,A.weather.value=x,A.brakes.value=i.brake,A.axis.value.set(Math.cos(o.rotation.y),Math.sin(o.rotation.y)),this.drops.visible=x!==0,C.snow.value=x===2,C.time.value+=s,C.size.value=t.getPixelRatio(),C.travel.value=l.distance,C.speed.value=l.speed/50,t.render(this.scene,d)}}class Kx{constructor(t,e){U(this,"renderer");U(this,"lookup");U(this,"scene",new Dc);U(this,"camera",new nn(32,1,.08,90));U(this,"mirror",new nn);U(this,"buffer",new ri(768,432));U(this,"ground");U(this,"model");U(this,"thumbnails",new Map(Object.entries(cu)));U(this,"thumbs",new ri(448,218));U(this,"wall",ue(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[i,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=Ke,this.scene.background=this.wall,this.ground=new Je(new os(130,130),new $e({uniforms:{image:{value:this.buffer.texture},transform:{value:new Ae},tint:{value:new ie},garage:{value:Xc},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${nu}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,i=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,i,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const i=this.camera;i.clearViewOffset();const{width:s,height:r}=this.thumbs;i.aspect=s/r,i.fov=25,i.position.set(-5.98,2.13,3.8),i.lookAt(0,.618,0),i.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,l=o.getClearColor(new ie).clone(),c=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,i),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),p=d.createImageData(s,r),f=s*4;for(let g=0;g<r;g++)p.data.set(a.subarray(g*f,(g+1)*f),(r-g-1)*f);d.putImageData(p,0,0);const v=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,v),this.scene.background=this.wall,this.ground.visible=!0,v}draw(t,e,i,s,r){this.use(t.id,t.tireGeometry,s,!1);const a=window.innerWidth,o=window.innerHeight,l=a/o,c=l<1.1,h=this.renderer,d=this.camera,p=Math.min(c?.707:1.33,l*(c?1.135:.832));d.fov=2*Math.atan(.5/(p*1.17))*180/Math.PI;const f=c?.5:.643,v=c?.325:r?.4:.383,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new z):new z(0,.671,0);g&&(m.y+=.09,m.z-=.085);const u=c?0:.27+.49*Math.cos(e)**4,b=(g?2.31:8.38-u)+Math.max(0,i-2.225)*.46;d.position.set(m.x-Math.sin(e)*b,g?m.y+.76+(i-2.225)*.62:i,m.z+Math.cos(e)*b),d.lookAt(m),d.setViewOffset(a,o,(.5-f)*a,(.5-v)*o,a,o),d.updateProjectionMatrix();const y=this.mirror;y.copy(d),y.position.y*=-1,y.lookAt(m.x,-m.y,m.z),y.setViewOffset(a,o,(.5-f)*a,(v-.5)*o,a,o),y.updateProjectionMatrix(),y.updateMatrixWorld();const x=this.ground.material.uniforms,A=this.model.root.children.find(C=>C instanceof xe&&C.position.z>0);x.axle.value=(A?.position.z??1.3)*this.model.root.scale.z,x.halfWidth.value=Math.abs(A?.position.x??.836)*this.model.root.scale.x,x.tint.value.set(t.color),x.transform.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,y),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function Zx(){const n=ue(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((i,s)=>e.addColorStop(s/6,i)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let i=0;i<4;i++){const s=i*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let i=16;i<1024;i+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(i,59,72,16),t.fillStyle="#ffefac",t.fillRect(i+5,64,62,5)});return n.wrapS=En,n.repeat.x=60,Ft(16777215,n)}function Jx(){const n=ue(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let i=-128;i<646;i+=12)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.moveTo(i,0),e.lineTo(i-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});n.wrapS=En,n.repeat.x=90;const t=Ft(16777215,n);return t.transparent=!0,t.depthWrite=!1,t}function Us(n,t,e){return Ft(16777215,ue(1024,160,i=>{i.fillStyle=e,i.fillRect(0,0,1024,160),i.fillStyle=t,i.fillRect(0,0,1024,7),i.fillRect(0,153,1024,7),i.textAlign="center",i.font="italic 900 102px Arial, sans-serif",i.shadowColor=t,i.shadowBlur=17,i.fillText(n,512,118,905),i.shadowBlur=0;for(let s=0;s<3;s++){i.beginPath();let r=24+s*18;i.moveTo(r,133),i.lineTo(r+31,29),i.lineTo(r+42,29),i.lineTo(r+11,133),i.fill()}}))}function Qx(n){const t=new xe;n.add(t);const e=Ft(2175313),i=Ft(7835049),s=Zx(),r=Jx(),a=Ft(15137535),o=Ft(16723535),l=[Us("夜  走  會","#f4fcff","#2b30aa"),Us("AXION    TIRES","#fafcff","#c51a34"),Us("K  A  I  T  O","#56fff2","#061938"),Us("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(v=>Us(v+" M","#edffff","#086165")),h=[];for(const v of[-1,1]){const g=5.34*v;Pe(t,s,g,.495,-270,600,1.01).rotation.y=-v*Math.PI*.5,Pe(t,r,g+.05*v,1.528,-270,600,1.11).rotation.y=-v*Math.PI*.5;for(const m of[1,1.95])W(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const u=-15-m*24;if(W(t,e,g,.8+2.8,u,.123,7.2,.142),W(t,i,g-.068*v,3.6,u,.035,7.2,.08),W(t,e,g-.85*v,7.315,u,1.86,.096,.136).rotation.z=-v*.19,W(t,i,g-1.91*v,7.48,u,.934,.14,.262),W(t,a,g-1.91*v,7.394,u,.881,.051,.254),h.push(new z(g-1.91*v,7.25,u+.08)),m%3!==1&&(Pe(t,l[(m+(v>0?1:0))%4],g-.09*v,1.496,u+6,6.34,.93).rotation.y=-v*Math.PI*.5),m%4===1)for(let b=0;b<4;b++)W(t,o,g-.081*v,1.12,u+2.1+b*1.55,.052,.15,.48)}c.forEach((m,u)=>{Pe(t,m,g-.5*v,2.24,-100*(u+1),2.15,.528),W(t,e,g,1.665,-100*(u+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){W(t,e,6.46*v,8,m,1.08,16,1.7),W(t,i,6.46*v,8,m+.88,.675,16,.05),W(t,o,6.46*v,16.12,m,.207,.175,.207),W(t,a,6.46*v,8,m+.926,.088,16,.073);for(const u of[-1,1])for(let b=1;b<6;b++){const y=5.8*b,x=12.85-b*.616;W(t,i,6.47*v,x/2+2,m+y*u/2,.07,Math.hypot(x,y),.07).rotation.x=-u*Math.atan2(y,x)}}}for(const v of[-84,-226,-368])W(t,e,0,13.67,v,13,.667,1.12),W(t,i,0,13.51,v+.56,13,.263,.05);for(const v of[-1,1])W(t,e,v*5.1,3,-402,.35,6,.48);Pe(t,Us("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),Bn(t);const d=ue(128,128,v=>{const g=v.createRadialGradient(64,64,0,64,64,64);for(const[m,u]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,u);v.fillStyle=g,v.fillRect(0,0,128,128)}),p=Ft(16777215,d);p.transparent=!0,p.blending=Ha,p.depthWrite=!1,p.forceSinglePass=!0;const f=new xe;n.add(f);for(const v of h)Pe(f,p,v.x,v.y,v.z,5.15,4.6),Pe(f,p,v.x,v.y,v.z,8.715,.525);Bn(f)}function tM(n){const t=new $e({uniforms:{noiseTex:{value:Wc()},reflectionMap:{value:n},surface:{value:0},mist:{value:new ie},mirror:{value:new Ae},cars:{value:new Te}},vertexShader:`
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
      }`}),e=new Je(new os(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const rl=(n,t,e)=>Math.min(e,Math.max(t,n)),Ki=-1.64,V0=matchMedia("(prefers-reduced-motion: reduce)").matches;class eM{constructor(t,e){U(this,"mountain");U(this,"renderer");U(this,"scene",new Dc);U(this,"studio");U(this,"camera",new nn(47,1,.14,240));U(this,"rear",new nn);U(this,"sky",new Xe);U(this,"drops",vu());U(this,"venue",-1);U(this,"rivalId",Fs.id);U(this,"player",ya(Qn,this.sky));U(this,"rival",ya(Fs,this.sky));U(this,"models",new Map([[Qn.id,this.player]]));U(this,"buffer",new ri(512,256,{depthBuffer:!0}));U(this,"road",tM(this.buffer.texture));U(this,"particles",new xe);U(this,"smoke",[]);U(this,"shake",0);U(this,"follow",0);U(this,"fov",0);U(this,"width",0);U(this,"height",0);U(this,"scale",1);U(this,"frame",0);U(this,"fpsTime",0);U(this,"fpsCount",0);U(this,"normalFrames",0);U(this,"quality","auto");U(this,"resized",!0);U(this,"elapsed",0);U(this,"lastPos",0);U(this,"mirrorFrame",-1);U(this,"aim",0);this.renderer=new E3({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new Kx(this.renderer,s=>this.model(s)),this.scene.fog=new kr(4221347,.0082),this.sky.colorSpace=Ke,this.sky.wrapT=this.sky.wrapS=ki,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),Qx(this.scene);const i=ue(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new qa(new Uc({map:i,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}model(t){const e=this.models.get(t)??ya(fn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[i,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(i);break}}return e}preview(t,e,i,s,r){this.resized&&this.resize(),this.studio.draw(t,e,i,s,r)}conditions(t){const{venue:e,weather:i}=t.conditions;this.venue!==e&&(this.venue=e,new Kd().load(ce.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=ya(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=i===2?"#929ebd":ce.venues[e].fog;this.scene.fog=new kr(s,.0082+i*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=i,this.drops.visible=i!==0,this.drops.material.uniforms.snow.value=i===2,this.scene.backgroundIntensity=[1,.69,.85][i],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,i=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);const s=rl(Math.round(t*i*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((i,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;i.material.opacity=(1-r)*a.slip*.73,i.visible=i.material.opacity>.009,i.visible&&(i.position.set((s<7?Ki:-Ki)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),i.material.rotation+=e*(.55+s*.37),i.scale.setScalar(.7+r*1.67))})}renderPass(t,e,i){this.prepare(e,i),this.mountain??(this.mountain=new jx),this.mountain.draw(this.renderer,this.player,t,e)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=rl(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const i=this.resized;return i&&this.resize(),i}render(t,e,i){const s=t.player,r=t.rival,a=this.prepare(e,i);this.elapsed+=e;const o=this.width/this.height<1.02,l=1-Math.exp(-e*4.25),c=Math.min(1,s.speed/54);(s.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=s.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*l*.54,this.shake+=((s.shifting>0?.055:0)-this.shake)*Math.min(1,l*3),this.fov+=((V0?0:c*.095+Math.max(0,s.accel)*.006)-this.fov)*l,this.aim+=(rl((r.distance-s.distance)/8,-1,1)-this.aim)*l;const h=this.follow,d=this.camera,p=d.aspect,f=Math.min(1.16,p*(o?.688:.655))*(1-this.fov);d.fov=2*Math.atan(.5/f)*180/Math.PI;const g=(o?.27:.342)*(1-h)+.012*h,m=o?.31:.374,u=1.586+.238*h+(V0?0:this.shake),b=f/p,y=o?4.85:4.4;d.position.set(Ki-(o?1.04:1.66)*(1-h)+(.41+.48*this.aim)*h,u,-s.distance+2.2+y+h*.77),d.rotation.set(0,-g,0);const x=o?.38:.353,A=m+b*.044+(o?.157:.105)*h;d.setViewOffset(this.width,this.height,(.5-A)*this.width,(.5-x)*this.height,this.width,this.height),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*p/1.5+.1),1/(x+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*h),1-this.sky.repeat.y),this.player.root.position.set(Ki,0,-s.distance),this.rival.root.position.set(-Ki,0,-r.distance),this.player.fitTires(s.spec.tireGeometry),this.rival.fitTires(r.spec.tireGeometry),this.player.tick(s.distance,s.speed,s.accel,s.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory}),this.rival.tick(r.distance,r.speed,r.accel,r.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const C=this.road.material.uniforms;C.cars.value.set(Ki,-s.distance,-Ki,-r.distance);const E=this.drops.material.uniforms;if(E.time.value=this.elapsed,E.speed.value=c,E.travel.value=s.distance,E.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,a||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:i?1:4)){this.mirrorFrame=this.frame;const w=this.rear;w.copy(d),w.position.y*=-1,w.setViewOffset(this.width,this.height,(.5-A)*this.width,(x-.5)*this.height,this.width,this.height),w.updateProjectionMatrix(),w.updateMatrixWorld(),C.mirror.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,w),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,d)}}const W0=n=>Math.min(1,Math.max(0,n));class nM{constructor(t){U(this,"b");U(this,"keys",new Set);U(this,"left",-1);U(this,"right",-1);U(this,"gas",0);U(this,"pedal",0);U(this,"change",0);U(this,"shiftClutch",0);U(this,"originX",0);U(this,"originY",0);U(this,"rightY",0);U(this,"moved",!1);U(this,"span",100);U(this,"starting",!1);U(this,"changed",!1);this.b=t;const e=B("#left"),i=B("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=W0(1-a/(this.span*.86))}),i.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(i,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),i.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=W0((this.starting?.57:1)+r/this.span*1.45))});for(const s of[i,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const i=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,i),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const Li=Oe.tireWidth.filter(n=>n.id!=="stock"),al=n=>{const t=$n({...at.tuning,tireWidth:n},fn(at.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},X0=()=>Oe.tireWidth.some(n=>n.id===at.tuning.tireWidth)?at.tuning.tireWidth:"stock";function iM(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${Li.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function sM(n){const t=document.querySelector(".width-panel");if(!t)return;let e=X0();const i=al("stock"),s=Li.map(({id:o,widthMm:l})=>({id:o,widthMm:l}));s.some(o=>o.widthMm===i)||(s.push({id:"stock",widthMm:i}),s.sort((o,l)=>o.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=fn(at.car),l=$n(at.tuning,o),c=$n({...at.tuning,tireWidth:e},o),h=al(e);r.value=String(s.findIndex(v=>v.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+i+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=Vs.map(v=>{const g=Xs(l,v),m=Xs(c,v),u=g?(m/g-1)*100:0,b=Math.abs(u)<.05?"±0.0%":`${u>0?"+":""}${u.toFixed(1)}%`;return`<div><b>${v.name}</b><span>100 → ${(100+u).toFixed(1)}</span><strong class="${u>.05?"up":u<-.05?"down":""}">${b}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=Li[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=Li.at(-1).widthMm;const p=t.querySelector("[data-width-apply]");p.disabled=e===X0(),p.textContent=p.disabled?"装着中":"無料で適用";const f=t.closest("#sheet")?.querySelector('button[value="test"]');f&&(f.textContent=p.disabled?"試走":"適用して試走",f.dataset.width=p.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const l=o.target.closest("button");if(!l)return;const c=al(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...Li].reverse().find(h=>h.widthMm<c)?.id??Li[0].id),l.hasAttribute("data-width-plus")&&(e=Li.find(h=>h.widthMm>c)?.id??Li.at(-1).id),l.hasAttribute("data-width-apply")){n(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const Pi=n=>"¥"+n.toLocaleString("ja-JP"),Eu={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},rM=n=>n.length?n.map(t=>Eu[t]).join(" / "):"変速なし",q0={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},aM={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class oM{constructor(t){U(this,"actions");U(this,"bg",B("#overlay"));U(this,"sheet",B("#sheet"));U(this,"tab","settings");U(this,"cat","engine");U(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const i=e.target.closest("button");if(!i||i.disabled)return;const[s,r]=i.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="manga")return Ga("drag",!0);if(s==="test")return i.dataset.width&&mo("tireWidth",i.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Kt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){vc(s==="story"),t.restart(),qt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(yn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!yn()&&(at[s]=Number(r),wn(),t.rebuild()),s==="mode"&&!o&&(at.mode=r,wn(),t.rebuild()),s==="quality"&&(at.quality=r,wn(),t.rebuild()),s==="lettering"&&Object.hasOwn(za,r)&&(at.lettering=r,wn()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!o&&(mo(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),i=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys(pr).map(l=>`<button value="mode:${l}" ${i?"disabled":""} ${s(at.mode,l)}>${pr[l].name}</button>`).join(""),a=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(at.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${i?"モード変更はリトライ後にできます。":pr[at.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>擬音表示</label><div class="options">${Object.entries(za).map(([l,c])=>`<button value="lettering:${l}" ${s(at.lettering,l)}>${c}</button>`).join("")}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${at.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${i?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${i?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(q0).map(l=>`<button value="tab:${l}" ${s(t,l)} ${i&&(l==="parts"||l==="track")?"disabled":""}>${q0[l]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':i?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&qt&&!i?'<button value="test">試走</button>':""}<button class="primary" value="close">${i?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!i&&sM(l=>{const h=B("#sheet .content").scrollTop;mo("tireWidth",l),this.actions.rebuild(),this.open("parts"),B("#sheet .content").scrollTop=h})}story(){const t=od(),e=ce.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span>${qt?'<button value="manga" id="readDrag">漫画を読む</button>':""}<button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${ce.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+ce.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?ce.venues[e.venue].name+"　/　"+ce.weather[e.weather].name+"　　VS　"+e.driver+"　"+fn(e.rival).name:"全8章クリア　/　所有 "+at.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${ce.stages.map((i,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${qt?'<div class="carName"><b>'+fn(at.car).name+"　/　所有 "+at.collection.length+" 台</b><strong>所持金 "+Pi(at.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+Pi(e.bonus)+"</b></div>":""}
        ${qt&&e&&!es()?"<small>おすすめ　"+fn(e.pick).name+"　"+(mi(e.pick)?"所有済み":Pi(Di(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${qt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(es()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`,qt&&Ga("drag")}track(){const{venue:t,weather:e}=this.actions.race().conditions,i=yn()?"disabled":"";return`<div class="venues">${ce.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+i+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${ce.weather.map((s,r)=>"<button "+i+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${yn()?"この章ではコースと天候が固定されます。 ":""}${ce.weather[e].help}　${ce.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,i=fn(at.car),s=Oe.tires.find(c=>c.id===at.tuning.tires)??Oe.tires[0],r=c=>{const h=$n({...at.tuning,tires:c.id},i).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=c=>{const h=$n({...at.tuning,tires:c},i),d=$n({...at.tuning,tires:"stock",tireWidth:"stock"},i);return'<small class="tire-scores">純正比　'+ce.weather.map(p=>{const f=Math.round(100*h.grip*Xs(h,p)/(d.grip*Xs(d,p)));return p.name+' <em class="'+(f>100?"plus":f<100?"minus":"")+'">'+f+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?i.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${qt?Pi(at.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${ed(e)} Nm　<strong>${Ka(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${i.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${nd.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${aM[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+iM():l+`<div class="stock">${Oe[t].map(c=>{const h=dd(t,c.id),d=at.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?a(c.id):""}</span><button value="part:${c.id}" ${d||!h&&at.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+Pi(c.price)}</button></div>`}).join("")}</div>`}result(t,e,i){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Kt?"試走結果　／　賞金・章・本番の記録は変わりません":qt?(Dn?"「"+Dn.title+"」クリア　初回ボーナス "+Pi(Dn.bonus)+" 込み":yn()?.goal??"全章クリア")+"　所持金 "+Pi(at.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${pr[at.mode].name}</span>
       <span class="cash">${Kt?"試走":qt?"＋"+Pi(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${Ni(t.finishTime)} <small>s</small></strong><div><span>${e?(Kt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+Ni(s)+" s":Kt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?Ni(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?Ni(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":Ni(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Eu[t.launchGrade]}</b></div>
        <div>シフト <b>${rM(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${i?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="official">本番に戻る</button>':'<button value="'+(qt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${qt&&!Kt?'<button value="story" class="primary">'+(Dn?yn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Kt?'<button class="primary" value="retry">再試走　↻</button>':!qt||!Dn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`;const a=Dn??yn();if(qt&&!Kt&&a){const{mode:o,player:l}=this.actions.race(),c=!Dn&&!es(),h=Zu(ce.stages.indexOf(a),{...t,mode:o,launchSlip:l.launchSlip,launchRpm:l.launchRpm,optimalRpm:l.spec.optimalRpm},c?{name:fn(a.pick).name,cost:Di(a.pick),cash:at.cash,owned:mi(a.pick)}:void 0),d=h.action==="ending"?"story":h.action;gd(B("#sheet .advice"),h,()=>B("#sheet footer [value="+d+"]").click())}}}const Ye=(n,t=1)=>Number.isFinite(n)?Math.max(0,Math.min(t,n)):0;function ol(n){const t=n?.displacement??2e3,e=(n?.redline??7500)<6e3,i=Ye((t-1200)/4e3),s=n?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(n?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+i*.095,.29-i*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*i,turbo:e?0:1,grit:e?.1:.049+i*.029}}class lM{constructor(){U(this,"ctx");U(this,"master");U(this,"drive");U(this,"tone");U(this,"engine",[]);U(this,"engineGains",[]);U(this,"rival");U(this,"rivalGain");U(this,"road");U(this,"roadFilter");U(this,"tirePan");U(this,"howl");U(this,"howlFilter");U(this,"tire");U(this,"tireFilter");U(this,"gravel");U(this,"grit");U(this,"gravelFilter");U(this,"intake");U(this,"intakeFilter");U(this,"timbre",ol());U(this,"currentSpec");U(this,"lastThrottle",0);U(this,"lastBoost",0);U(this,"lastVent",-10);U(this,"raceGains",[]);U(this,"turbo");U(this,"turboGain");U(this,"noise");U(this,"muted",!1);U(this,"paused",!1);U(this,"lastShift",!1);U(this,"lastPop",-10);U(this,"persistent",[]);U(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=4,i.attack.value=.006,i.release.value=.18,e.connect(i).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let X=0;X<o.length;X++){const Y=X*2/(o.length-1)-1;o[X]=Math.tanh(Y*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=this.timbre.gains;for(let X=0;X<l.length;X++){const Y=t.createOscillator(),ot=t.createGain();Y.type=l[X],Y.frequency.value=30,ot.gain.value=c[X],Y.detune.value=[0,0,-1.8,1.3,-3.2][X],Y.connect(ot).connect(a),Y.start(),this.engine.push(Y),this.engineGains.push(ot)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let p=2463534242;for(let X=0;X<d.length;X++)p^=p<<13,p^=p>>>17,p^=p<<5,d[X]=(p>>>0)/2147483648-1;this.noise=h;const f=t.createBuffer(1,d.length,t.sampleRate),v=f.getChannelData(0);for(let X=80;X<d.length-70;){const Y=d[X];for(let ot=0;ot<70;ot++){const ut=1-ot/70;v[X+ot]=Y*ut*ut*(.48*d[X+ot]+.52*Math.sin(ot*.29))}X+=Math.floor((.002+(1+d[X-2])*.003)*t.sampleRate)}const g=(X=h,Y=0)=>{const ot=t.createBufferSource();return ot.buffer=X,ot.loop=!0,ot.start(0,Y),this.persistent.push(ot),ot},m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=350,this.roadFilter=m;const u=t.createGain();u.gain.value=0,this.road=u,g().connect(m).connect(u).connect(e);const b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=1750,b.Q.value=1.45,this.tireFilter=b;const y=t.createGain();y.gain.value=0,this.tire=y;const x=g(h,.65),A=t.createStereoPanner?.();A&&(this.tirePan=A,A.connect(e),this.persistent.push(A)),x.connect(b).connect(y).connect(A??e);const C=this.howl=t.createGain();C.gain.value=0;const E=this.howlFilter=t.createBiquadFilter();E.type="bandpass",E.Q.value=13,x.connect(E).connect(C).connect(A??e),this.persistent.push(C,E);const w=this.grit=g(f),_=this.gravel=t.createGain(),M=this.gravelFilter=t.createBiquadFilter();M.type="lowpass",M.Q.value=.5,_.gain.value=0,w.connect(M).connect(_).connect(A??e);const S=this.intake=t.createGain(),R=this.intakeFilter=t.createBiquadFilter();R.type="bandpass",R.Q.value=1.15,S.gain.value=0,g(h,1.32).connect(R).connect(S).connect(e);const T=t.createOscillator();T.type="sine",T.frequency.value=600;const P=t.createGain();P.gain.value=0,T.connect(P).connect(e),T.start(),this.turbo=T,this.turboGain=P;const D=t.createOscillator();D.type="triangle";const k=t.createBiquadFilter();k.type="lowpass",k.frequency.value=700;const H=t.createGain();H.gain.value=0;const F=t.createStereoPanner?.();F&&(F.pan.value=.4,F.connect(e),this.persistent.push(F)),D.connect(k).connect(H).connect(F??e),D.start(),this.rival=D,this.rivalGain=H,this.raceGains=[s,u,y,P,H,S,_,C],this.persistent.push(S,R,_,M,e,i,s,r,a,m,u,b,y,T,P,D,k,H)}target(t,e,i=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,i)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=ol(t.spec),this.engineGains.forEach(({gain:T},P)=>this.target(T,this.timbre.gains[P],.018)));const e=Ye(t.rpm,1e4),i=Ye(t.speed,120),s=t.stalled?0:Ye(t.throttle),r=this.timbre.turbo*Ye(t.boost),a=Ye(t.slip),o=t.slow?.72:1,l=Math.max(12,e/60)*o;for(let T=0;T<this.engine.length;T++)this.target(this.engine[T].frequency,l*this.timbre.orders[T],.032);const c=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+c*.5)*(t.slow?.8:1),t.shifting?.02:.045),this.target(this.tone.frequency,340+(e*.2+c*740)*this.timbre.cutoff,.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*o),this.target(this.intake.gain,this.timbre.grit*c*(.36+Ye(e/6600)*.64));const h=t.pass,d=Ye(h?.weather??t.weather??0,2),p=d===1,f=d===2,v=Ye(h?.brake??0),g=Ye(Math.abs(h?.lateral??0)/10),m=Ye(h?.slide??0),u=Ye(Math.abs(h?.drift??0)/.3),b=!!h?.gravel,y=Ye(i/22),x=i*.0023*(1+v*.16)*(p?1.36:f?.75:1);this.target(this.road.gain,Math.min(.22,x)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+i*13+v*150+(p?850:f?-140:0)),.12);const A=Math.max(a,Math.max(0,g-.22)*.46+m*.87);this.target(this.tireFilter.frequency,(b?740:1120)+y*330+A*235,.065),this.target(this.tire.gain,Math.min(1,A)*(b?.075:f?.094:.155),.04),this.tirePan&&this.target(this.tirePan.pan,-Math.sign(h?.lateral??0)*g*.59,.074);const C=Ye((A-.052)*1.43),E=26*Math.sin(this.ctx.currentTime*42)*C;this.target(this.howlFilter.frequency,(715+y*190+C*224+E)*o,.021),this.target(this.howl.gain,C*(b?.009:f?.022:p?.062:.137),.033),b&&(this.target(this.grit.playbackRate,o*(.48+Ye(i/38)*.88),.12),this.target(this.gravelFilter.frequency,(f?1250:p?1710:2230)+y*565+u*510,.09));const w=Math.min(.31,y*.125+a*.07+u*.16+m*.055);this.target(this.gravel.gain,b?w*(f?.69:p?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*o,.1),this.target(this.turboGain.gain,r*c*.016,.07);const _=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,Ye(t.rivalRpm,1e4)/30)*o,.09),this.target(this.rivalGain.gain,h||t.stalled?0:.12/(1+_*.075),.12);const M=t.shifting&&!this.lastShift,S=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,R=Math.max(this.lastBoost,r);(M||S)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(R>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+R*.155,.052+.145*R,1720+R*1150,620+R*210)),(M||e>4600)&&this.pop(M?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}impact(t){if(!this.ctx||this.paused||this.muted)return;const e=Ye(t/31);this.hiss(.14,.28+e*.56,275,67),this.hiss(.22,.053+e*.128,3460,540)}hiss(t,e,i,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=r.createGain();c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(e,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),l.disconnect(),c.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,i=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!i)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((a,o)=>{const l=e.currentTime+o*r*.78,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.value=a,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(t==="click"?.035:i?.088:.14,l+.008),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(h).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),h.disconnect()},c.start(l),c.stop(l+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=ol(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function cM(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&n.update().catch(()=>{})})}).catch(n=>console.warn("Offline support could not be registered:",n))})}cM();e_();const jc=B("#track"),ye=new lM;let ae=new fc(at.mode,at.tuning,at.car,ns());const ni=new n_;function hM(){try{return new eM(jc,at.quality)}catch(n){throw B("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',n}}const Zn=hM();let oc=0,Or=performance.now(),Fa=0,Oa=0,lc=3,Hs=null,oo=!1,wa=0;const Jn=new l_(Zn,()=>{cs(),hn.active&&hn.reset()},()=>ye.beep("click"),Au);function Kc(n){ae.phase!=="staged"||Jn.opened||(gn.clear(),ye.unlock(),ye.pause(!0),Jn.open(!1,n,hn.active))}B("#cars").onclick=()=>Kt?Zc(!0):Kc();const ls=new j_(Ii,(n,t,e)=>{ls.close(),gn.clear(),ye.unlock(),ye.pause(!0),Jn.open(!1,t,!1,{index:n,finish:i=>{i&&xf(n,i),e()}})}),Qe=new oM({trial:Au,endTrial:Zc,home:lo,cars:Kc,race:()=>ae,restart:cs,close:Qc,mute:co,config:hs,rebuild:Ru});B("#story").onclick=()=>{if(Kt)return Zc(!1);hs(),Qe.story()};B("#conditions").onclick=()=>{hs(),Qe.open("track")};const gn=new nM({race:()=>ae,blocked:()=>ls.active||oo||hn.active||Jn.opened||Qe.showing!=="none"||ae.phase==="finished",unlock:()=>ye.unlock(),start:()=>{lc=3,ae.start(),ye.beep("count")},menu:()=>{Qe.showing==="none"?hs():Qe.showing==="menu"&&Qc()},retry:cs,sound:co}),hn=new mx(Zn,ye,{tune:()=>{B("#overlay").classList.add("pass-parts"),ye.pause(!0),Qe.open("parts")},cars:()=>Kc(),exit:lo,sound:co});function cc(n){Jn.opened||hn.active||Qe.showing!=="none"||ae.phase!=="staged"||(gn.clear(),hn.open(n))}B("#home").onclick=lo;B("#mountain").onclick=()=>cc("up");function Au(){if(!qt||Kt)return;Tr(!0);const n=B("#overlay").classList.contains("pass-parts");cs(),hn.active&&!n&&hn.reset()}function Zc(n){Kt&&(Tr(!1),cs(),n&&(ye.pause(!0),Qe.open("parts")))}function lo(){Tr(!1),cs(),gn.clear(),ye.pause(!0),ls.open()}function Ii(n,t="up"){ls.close(),vc(n==="drag"||n==="road"||n==="rally"),qt&&wn(),Zn.setQuality(at.quality),Jc(),cs(),n==="rally"||n==="practiceRally"?cc("rally"):n==="road"||n==="practiceRoad"?cc(t):n==="drag"&&(Zn.render(ae,0,!1),hs(),Qe.story())}function Jc(){ye.mute(at.muted),B("#sound").innerHTML=Ya(at.muted),B("#sound").setAttribute("aria-label",at.muted?"音をオン":"音をオフ")}function co(){ye.unlock(),at.muted=!at.muted,wn(),Jc(),at.muted||ye.beep("click"),B("#sound").blur()}function Ru(){Zn.select(at.car),Zn.setQuality(at.quality),ae.phase==="staged"&&(ae=new fc(at.mode,at.tuning,at.car,ns()),Zn.conditions(ae),ni.reset(at.mode,Qa()),ni.update(ae,gn.read()))}function cs(){gn.clear(),ae=new fc(at.mode,at.tuning,at.car,ns()),Zn.select(at.car),Zn.conditions(ae),oc=0,Hs=null,Oa=0,ni.reset(at.mode,Qa()),Qc(),ni.update(ae,gn.read())}function hs(){ae.phase==="finished"||Qe.showing!=="none"||(gn.clear(),ye.pause(!0),Qe.open())}function Qc(){gn.clear(),Qe.hide(),ye.pause(!1),B("#overlay").classList.contains("pass-parts")&&(B("#overlay").classList.remove("pass-parts"),hn.reset()),B("#settings").blur(),Or=performance.now(),Fa=0}B("#settings").onclick=()=>{ye.unlock(),ye.beep("click"),hs()};B("#sound").onclick=co;Jc();Ru();ls.open();function Cu(){if(_d()||hn.active||Jn.opened||Qe.showing!=="none"||ae.phase!=="staged")return;const n=location.hash;if(["#rally","#rallystory","#pass","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(n)){n==="#title"?lo():n==="#story"?Ii("drag"):n==="#roadstory"?Ii("road"):n==="#rally"?Ii("practiceRally"):n==="#rallystory"?Ii("rally"):n==="#drag"?Ii("practiceDrag"):Ii("practiceRoad",n==="#east"?"east":n==="#circuit"?"bay":n==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||Jn.opened||Qe.showing!=="none"||ae.phase!=="staged"||(Ii("practiceDrag"),gn.clear(),ye.pause(!0),Jn.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",Cu);window.addEventListener("hashchange",Cu);function ho(){if(hn.active){hn.pause();return}gn.clear(),(ae.phase==="racing"||ae.phase==="countdown")&&hs()}document.addEventListener("visibilitychange",()=>{document.hidden?(ho(),ye.pause(!0)):(Or=performance.now(),ye.pause(ls.active||hn.paused||Jn.opened||Qe.showing!=="none"))});window.addEventListener("blur",ho);window.matchMedia("(orientation: portrait)").addEventListener("change",ho);jc.addEventListener("webglcontextlost",n=>{n.preventDefault(),oo=!0,ho()});jc.addEventListener("webglcontextrestored",()=>{oo=!1,Or=performance.now(),Zn.setQuality(at.quality)});function dM(n){if(n.car!=="rival")switch(n.type){case"green":ye.beep("go");break;case"shift":ni.flash(n.grade==="OVERREV"?"OVER REV":n.grade==="EARLY"?"EARLY SHIFT":n.grade+" SHIFT",n.grade==="PERFECT"||n.grade==="GOOD");break;case"miss":ni.flash("SHIFT MISS",!1);break;case"stall":ni.flash("STALL",!1);break;case"restart":ni.flash("RESTART");break;case"overrev":ae.phase==="racing"&&ni.flash("OVER REV",!1);break;case"finish":ae.result&&!Hs&&(Hs=Mf(ae.result));break}}const Sa=1/120;function Pu(n){requestAnimationFrame(Pu);const t=Math.min(.25,Math.max(0,(n-Or)/1e3));if(Or=n,_d()||ls.active||oo||document.hidden||Qe.showing!=="none")return;if(Jn.opened){Jn.draw();return}if(hn.active){hn.frame(t);return}const e=!!ae.result,i=ae.phase!=="staged";for(Oa+=t*(e?.24:1);Oa>=Sa;){ae.step(Sa,gn.sample());for(const l of ae.events)dM(l);ae.phase==="countdown"&&Math.ceil(-ae.time)<lc&&(lc--,ye.beep("count")),Oa-=Sa}if(ae.result&&Hs&&(oc+=t,oc>=1.25)){gn.clear(),ye.pause(!0),ye.beep(ae.result.victory?"win":"lose");for(let l=0;l<1200&&ae.result.rivalTime===null;l++)ae.step(Sa);Qe.result(ae.result,Hs.best,Hs.saved);return}const s=gn.read(),r=ae.player,a=ae.rival;wa+=t;const o=i||s.clutch>0||s.throttle>0?1/60:1/20;(wa>=o-3e-4||Fa===0)&&(wa=Math.min(o,Math.max(0,wa-o)),ni.update(ae,s),Zn.render(ae,Math.min(.12,(n-Fa)*.001),i),Fa=n,ye.update({spec:r.spec,weather:ae.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame(Pu);
