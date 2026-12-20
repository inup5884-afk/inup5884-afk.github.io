var dp=Object.defineProperty;var fp=(n,t,e)=>t in n?dp(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var P=(n,t,e)=>fp(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const up=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],pp=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],d0=up,f0=pp;function rf(n,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(n.minDrift??0)&&(n.limit===null||t.total<=n.limit)&&(n.maxHits===null||t.hits<=n.maxHits)}const mp={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},gp=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],vp={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},bp="shiden",xp=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],af={rewards:mp,venues:gp,prices:vp,starter:bp,stages:xp},Mp={crew:"./comic/crew.webp",after:"./comic/after.webp",pit:"./comic/pit.webp",motion:"./comic/motion.webp",cast:"./comic/cast.webp",bay:"./comic/bay.webp",pass:"./comic/pass.webp",detail:"./comic/detail.webp",flag:"./comic/flag.webp"},ch={crew:["brother","dealer","foreman","timekeeper","wrench","navigator","downcast","helmet","brothers"],after:["cans","gloves","lot","dial","pedals","burnout","guardrail","slip","sideways"],pit:["window","exhibit","ticket","camera","radio","timing","coffee","sketch","driver"],motion:["study","hairpin","highfive","listen","call","drawing","start","photo","powder"],cast:["yu","rei","shige","nao","mitsu","natsu","rival","eyes","laugh"],bay:["shop","port","classic","ninety","show","alpine","factory","grid","dawn"],pass:["ridge","down","circuit","mist","esses","frost","dirt","puddle","white"],detail:["key","ignition","book","rpm","shift","rubber","watch","wheel","pencil"],flag:["launch","line","return","spray","summit","flag","note","tracks","pair"]},of=new Map;for(const n of Object.keys(ch))ch[n].forEach((t,e)=>of.set(t,{sheet:n,index:e}));const _p={shop:"key",book:"pencil",dirt:"note"},yp=[[["shop",`閉店まで、あと五分。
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
今度は俺が追いかける番だ。`]]],wp=[[["book",`助手席の記録帳に、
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
ほら、あの店に灯りがついた。`]]],Sp=[[["dirt",`夕凪林道、開通初日。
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
右って、ちゃんと言ってよね。`]]],bn={drag:{name:"ゼロヨン編",stages:af.stages,pages:yp},road:{name:"峠・サーキット編",stages:f0,pages:wp},rally:{name:"ラリー編",stages:d0,pages:Sp}},lf={ユウ:["brother","rival","yu"],レイ:["dealer","window","rei"],シゲ:["foreman","shige","sketch"],ナオ:["timekeeper","radio","nao"],ミツ:["wrench","mitsu","coffee"],ナツ:["navigator","call","drawing"]},cf={drag:[[`いつの間に、俺の背中を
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
次は座る場所を入れ替えよう。`]]};function hf(n,t){const e=bn[n].stages[t].driver,[,,i,s,r]=cf[n][t];return[i,s,lf[e][2],e,r]}function rc(n,t,e,i,s){const r=bn[n].stages[t].driver,[a,o]=lf[r],[l,c]=cf[n][t],[h,d,f]=i;return{route:n,chapter:t,action:e,opening:[h,d,a,r,f||(e==="ending"?l:c)],driving:[s[0],s[1],o,r,s[2]],memory:hf(n,t)}}const zi=n=>n>0&&n<.001?"0.001秒未満":n.toFixed(3)+"秒";function Tp(n,t,e){const i=bn.drag.stages[n],{victory:s,finishTime:r,rivalTime:a}=t,o=a===null?"ゴールの先で待つ。":r===a?"同着。判定は俺の勝ち。":zi(Math.abs(r-a))+(s?"のリード。":"届かなかった。"),l=[s?"line":"downcast","400m、"+zi(r)+`。
`+o,""];if(e){const c=Math.max(0,e.cost-e.cash),h=e.owned?`この車なら持ってるね。
車種選択で乗り換えよう。`:c?"あと"+c.toLocaleString("ja-JP")+`円。
今の車でも賞金を稼げるよ。`:`今の所持金で手が届くよ。
車種選択で見てみよう。`;return rc("drag",n,"pick",["lot",(s?"勝負には勝った。":"タイムは"+zi(r)+"。")+`
でも、車が条件と違う。`,`次の条件を見てみよう。
「`+i.goal+"」だよ。"],["ignition",`条件に合う一台。
`+e.name,h])}return rc("drag",n,s?"ending":"retry",l,Ep(t,i.weather))}function Ep(n,t){const e=n.shiftGrades,i=n.optimalRpm.toLocaleString("ja-JP")+"回転",s=r=>"変速の記録、"+(e.indexOf(r)+1)+"回目。";return e.length?e.includes("MISS")?["pedals",s("MISS")+`
ギアが入らなかった。`,`クラッチを奥まで踏んでから
ギアを入れてみよう。`]:n.reaction!==null&&n.reaction>.55?["launch",`青から動き出すまでに
`+zi(n.reaction)+"かかった。",n.mode==="beginner"?`カウント中から踏んでおこう。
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
左のパッドを上に払おう。`]}function Rp(n,t,e){const i=bn[n].stages[t],s=rf(i,e),r=n==="rally",a=Math.floor(e.driftPoints),o=Math.max(0,(i.minDrift??0)-a),l=i.limit===null?0:Math.max(0,e.total-i.limit),c=i.maxHits!==null&&e.hits>i.maxHits,h="公式記録、"+zi(e.total)+"。",d=o?"ドリフトはあと"+o+"点。":c?"接触は"+e.hits+"回。上限は"+i.maxHits+"回。":l?"目標まであと"+zi(l)+"。":r?"ドリフトは"+a+"点。":e.hits?"接触は"+e.hits+"回。":"接触は一度もなかった。";let f;if(o)f=["sideways",a+"点。目標は"+i.minDrift+`点。
サイドを引くのは一瞬だ。`,`砂利で車が横を向いたら、
逆に切ってアクセルを踏んで！`];else if(c||e.hits&&l)f=["guardrail","接触"+e.hits+"回で、"+e.hits*3+`秒加算。
タイムの欄を見直した。`,i.direction==="down"?`下りは思ったより止まらない。
赤い表示の手前で減速しよう。`:`曲がる前に減速を済ませよう。
出口が見えたら踏み直して。`];else if(r&&e.driftPoints>0)f=["sideways",`ドリフトで縮めた時間は
`+zi(e.driftBonus)+"だった。",l?`点は足りてる。出口に向けて
早めにまっすぐ戻してみて。`:`横を向けて逆に切る。
出口で踏める角度を覚えてね。`];else if(r)f=["wheel",`初めての林道を走り切った。
今度は砂利を味方につけたい。`,`次はカーブで一瞬サイドを。
流れたら逆に切って加速だよ。`];else if(i.direction==="east"||i.direction==="bay"){const[p,v]=e.splits;f=["slip",p&&v?"一周目　"+zi(p)+`
二周目　`+zi(v-p):`二周を終えて、
計時表をもう一度開いた。`,i.direction==="east"?`Ｓ字は二つ先の出口を見よう。
ひとつ目で欲張らない。`:`直線の終わりで減速して、
出口で早く踏み直そう。`]}else f=[i.weather===2?"frost":i.weather===1?"mist":i.direction==="down"?"down":"ridge",`今日の最高速度は
時速`+Math.round(e.vmax*3.6)+"キロ。",i.weather===2?`雪の下りは細い冬タイヤで。
ブレーキはいつもより手前。`:i.weather===1?`雨の上りは溝の深いタイヤで。
立ち上がりは丁寧に。`:i.direction==="down"?`下りは足を離しても速い。
入口でしっかり減速しよう。`:`上りは出口で速度を残そう。
曲がる前に減速を済ませて。`];return rc(n,t,s?"ending":"retry",[s?"helmet":"downcast",h+`
`+d,""],f)}const Ap={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},Cp={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},Lp=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),Pp=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],Ip=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],Dp=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],kp=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],Up=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],Np={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},Fp={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},$n={player:Ap,rival:Cp,extraCars:Lp,showCars:Pp,historicCars:Ip,futureCars:Dp,rivalSetups:kp,weather:Up,drives:Np,parts:Fp},br=$n.weather,Op=$n.drives,Mi=$n.player,fr=$n.rival,Fo=$n.futureCars,xr=[...$n.showCars].sort((n,t)=>n.year-t.year),ya=$n.historicCars,df=[Mi,...$n.extraCars],Wi=[...df,...xr,...ya,...Fo],Dn=n=>Wi.find(t=>t.id===n)??Mi,Je=$n.parts,hh=Mi.optimalRpm,zp=Mi.redline,u0={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},Yr={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},kn=(n,t,e)=>Math.max(t,Math.min(e,n)),sl=n=>Number.isFinite(n)?kn(n,0,1):0,Ir=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),ac=60/(2*Math.PI);function Oo(n){return n.mass/n.hp}const zo=n=>$n.drives[n.drive];function ff(n,t){const e=kn((t/n.redline-.59)/.37,0,1),i=1+kn(Math.log2(n.displacement/2e3)*.069,-.074,.114)*e*e,s=n.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[l,c]=s[r];if(t<=l)return i*(o+(c-o)*kn((t-a)/(l-a),0,1))}return i*s[s.length-1][1]}function uf(n){return Math.round(Math.max(...n.torqueCurve.map(([t])=>Math.min(ff(n,t),n.hp*745.7*ac/t))))}function vi(n,t=Mi){const e=Je.weight.find(m=>m.id===n.weight)??Je.weight[0],i=Je.engine.find(m=>m.id===n.engine)??Je.engine[0],s=Je.tires.find(m=>m.id===n.tires)??Je.tires[0],r=Je.gearing.find(m=>m.id===n.gearing)??Je.gearing[0],a=Je.gearbox.find(m=>m.id===n.gearbox)??Je.gearbox[0],o=s.id==="stock"?t.stockTire:s,c=Je.tireWidth.find(m=>m.id===n.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:f,pattern:p}=o,v="count"in a?a.count:0,g=v?Array.from({length:v},(m,u)=>{const _=u/(v-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],_)}):t.gears;return{...t,mass:t.mass+zo(t).mass+e.mass+i.mass+s.mass+r.mass,hp:t.hp*i.torque,torqueCurve:t.torqueCurve.map(([m,u])=>[m,u*i.torque]),spoolTime:t.spoolTime*i.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:f,pattern:p},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function Mr(n,t=$n.weather[0]){const e=t.name==="雨",i=t.name==="雪",s=e?n.tireWeatherGrip?.wetGrip??n.stockTire.wetGrip:i?n.tireWeatherGrip?.snowGrip??n.stockTire.snowGrip:1,r=n.tireGeometry?.widthMm??n.stockTire.widthMm,a=n.tireGeometry?.treadMm??n.stockTire.treadMm;if(e){const o=kn(.78+a*.035,.8,1.12),l=kn(1.08-(r-220)*.0012,.88,1.12);return s*o*l}if(i){const o=kn(Math.sqrt(220/r),.84,1.16),l=kn(.8+a*.03,.85,1.12);return s*o*l}return Math.sqrt(kn(r,155,295)/n.stockTire.widthMm)}class oc{constructor(t,e=$n.weather[0]){P(this,"spec");P(this,"surface");P(this,"distance",0);P(this,"speed",0);P(this,"gear",1);P(this,"rpm");P(this,"accel",0);P(this,"boost",0);P(this,"slip",0);P(this,"shifting",0);P(this,"stalled",!1);P(this,"finishTime",null);P(this,"sprint",null);P(this,"trapSpeed",0);P(this,"loadShift",0);P(this,"traction");P(this,"launchRpm",0);P(this,"launchSlip",0);P(this,"launchClock",0);P(this,"reaction",null);P(this,"shiftGrades",[]);P(this,"pendingGear",1);P(this,"launchEngagement",0);P(this,"rpmAtShift",0);P(this,"revCut",0);P(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*Mr(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,i,s,r,a,o,l){const c=this.spec,h=sl(e.throttle),d=sl(e.clutch),f=i==="expert",p=i!=="beginner",v=h**1.2,g=(Et,se)=>o.push({type:Et,car:a,grade:se});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,g("restart")),s&&this.shifting<=0&&e.shift){const Et=this.gear+e.shift;if(Et>=1&&Et<=c.gears.length&&(e.shift>0||p||l)){const se=this.rpm-c.optimalRpm,z=this.coupledRpm()*c.gears[Et-1]/c.gears[this.gear-1],ie=this.rpm>=c.redline+45||z>c.redline+45?"OVERREV":se<-850?"EARLY":Math.abs(se)<=380?"PERFECT":"GOOD";f&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=Et,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(ie==="PERFECT"?.89:ie==="OVERREV"?1.7:1),this.shiftGrades.push(ie),g("shift",ie))}}let m=v;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const u=this.stalled?0:m*kn((this.rpm-1700)/2550,0,1);this.boost=Ir(this.boost,u,1/c.spoolTime,t);let _=0;s&&this.shifting===0&&(f||p&&!this.moving?_=1-d:p?_=1:(this.launchEngagement=Ir(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),_=this.launchEngagement));const y=this.coupledRpm(),x=f||p?c.redline+600:c.launchRpm,E=c.idle+(x-c.idle)*m,A=f?c.idle*(_>.92?.55:1):c.idle+((p?2350:c.launchRpm*.84)-c.idle)*m,R=Math.max(y*(1+this.slip*this.surface.spin),A),w=Math.min(c.redline+1050,E+(R-E)*_);this.rpm=this.stalled?0:Ir(this.rpm,w,8,t),f&&_>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const M=Math.max(this.rpm,c.idle),b=this.stalled?0:ff(c,M)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,S=Math.min(b,c.hp*745.7/(M/ac)),C=c.gears[this.gear-1]*c.finalRatio,T=zo(c),L=S*C*_*T.efficiency/c.wheelRadius;this.loadShift=Ir(this.loadShift,kn(this.accel/9.81*T.transfer,-.09,.18),15,t);const I=T.rear+this.loadShift,k=l?1/Math.hypot(1,l.grade):1,O=l?kn(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*k),0,.995):0,N=this.traction*k*Math.sqrt(1-O*O),V=T.rearTorque;let $=N*(V===1?I:1-I);if(V>0&&V<1){const Et=(1-I)/(1-V),se=I/V;$=N*(.64+.36*Math.min(Et,se))*.924}const it=kn((L/$-1)*1.8,0,1);this.slip=Ir(this.slip,it,17,t);const dt=Math.min(L,$)*(1-this.slip*this.surface.loss),Mt=Math.max(0,y-c.redline-160),At=(h<.02?260:0)+Math.min(2700,Mt*1.4),J=(this.stalled?450:At)*_,G=.5*1.225*c.dragArea*this.speed**2,Q=c.mass*9.81*.014*k,nt=l?c.mass*9.81*l.grade*k:0,pt=l?Math.min(N,c.chassis.brakeForce*sl(l.brake)):0,at=this.speed;if(this.speed=Math.max(0,this.speed+(dt-G-Q-J-pt-nt)/c.mass*t),this.accel=(this.speed-at)/t,s){const Et=16.666666666666668;this.sprint===null&&this.speed>=Et&&at<Et&&(this.sprint=r-t+t*(Et-at)/(this.speed-at)),this.distance+=(at+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*kn((.2-at)/(this.speed-at),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*ac}}const me={...af,drives:Op,weather:br},dh=400,fh={throttle:0,clutch:0,shift:0},Bp=(n,t,e)=>Math.max(t,Math.min(e,n));function Gp(n){const t=$n.rivalSetups.find(r=>n.year>=r.since&&n.hp>=r.minHp);if(!t)return fr;const{hp:e,grip:i,shiftTime:s}=t;return{...fr,hp:e,grip:i,shiftTime:s,torqueCurve:fr.torqueCurve.map(([r,a])=>[r,a*e/fr.hp])}}class p0{constructor(t="beginner",e=u0,i=Mi.id,s={venue:0,weather:0}){P(this,"mode");P(this,"conditions");P(this,"phase","staged");P(this,"time",-3);P(this,"player");P(this,"rival");P(this,"result",null);P(this,"events",[]);this.mode=t,this.conditions=s;const r=Dn(i),a=me.weather[s.weather];this.player=new oc(vi(e,r),a);const o=s.rival?Dn(s.rival):Gp(r),l=s.power??1;this.rival=new oc({...vi({},o),hp:o.hp*l,torqueCurve:o.torqueCurve.map(([c,h])=>[c,h*l])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=fh){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const i=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,l=o.distance,c=o.speed;if(o.update(t,o.finishTime===null?a.input:{...fh,clutch:1},a.mode,i&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=dh){const h=Bp((dh-l)/(o.distance-l),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=c+(o.speed-c)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,f=this.rival.finishTime,p=f===null||a<=f,v=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?g="青信号に合わせて発進しよう。":c<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:p,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:l,launchGrade:v,shiftGrades:[...d],prize:p?18e3:6500,advice:g,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const Eo={ink:"漫画",latin:"英字",off:"OFF"},pf=Object.keys(Je),uh="nr400-profile-v1",ph="nr400-story-v1",m0="nr400-active-slot-v1",Bo=3,mf={best:{},car:Mi.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[me.starter],venue:0,weather:0,owned:[],tuning:{...u0},mode:"beginner",muted:!1,night:!0,roadView:"chase",dragCabin:!1,minimal:!1,quality:"auto",lettering:"ink"};function gf(n){return n===1?uh:`${uh}-slot-${n}`}function vf(n){return n===1?ph:`${ph}-slot-${n}`}function la(n){try{return localStorage.getItem(n)}catch{return null}}function ho(n,t){try{return localStorage.setItem(n,t),!0}catch{return!1}}function lc(n){const t=n&&typeof n=="object"?n:{},e={...u0};for(const i of pf){const s=t[i];typeof s=="string"&&Je[i].some(r=>r.id===s)&&(e[i]=s)}return e}function mh(n,t){const e=structuredClone(mf);t&&(e.car=me.starter);try{const i=JSON.parse(la(n)??"null");if(!i||!Object.hasOwn(Yr,i.mode)||!Array.isArray(i.owned)||!Number.isFinite(i.cash)||!i.best||typeof i.best!="object")return e;const s={...e,...i};typeof s.night!="boolean"&&(s.night=e.night),["chase","bonnet","cockpit","wide"].includes(s.roadView)||(s.roadView=e.roadView),typeof s.dragCabin!="boolean"&&(s.dragCabin=!1),typeof s.minimal!="boolean"&&(s.minimal=e.minimal),Object.hasOwn(Eo,s.lettering)||(s.lettering=e.lettering),s.tuning=lc(i.tuning),Wi.some(a=>a.id===s.car)||(s.car=e.car);const r=i.builds&&typeof i.builds=="object"&&!Array.isArray(i.builds)?i.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,lc(o)])),s.chapter=Number.isFinite(i.chapter)?Math.max(0,Math.floor(i.chapter)):0,s.roadChapter=Number.isFinite(i.roadChapter)?Math.max(0,Math.floor(i.roadChapter)):0,s.rallyChapter=Number.isFinite(i.rallyChapter)?Math.max(0,Math.floor(i.rallyChapter)):0,s.collection=Array.isArray(i.collection)?i.collection.filter(a=>typeof a=="string"):[me.starter],s.owned=i.owned.filter(a=>typeof a=="string"),s.best=i.best,s.cash=Math.max(0,i.cash),s}catch{return e}}function Hp(n){const t=gf(n),e=vf(n);return{free:mh(t,!1),story:mh(e,!0),used:la(t)!==null||la(e)!==null}}const li=Array.from({length:Bo},(n,t)=>Hp(t+1));let jr=Number(la(m0)??1);(!Number.isInteger(jr)||jr<1||jr>Bo)&&(jr=1);let en=jr,Qt=!1;function ca(n){Qt=Yt&&n,Jn=void 0}const gh=new Map;function bf(n,t){const e=v0(Z.car+"-"+n),i=gh.get(e)??null;return gh.set(e,t),i}let Yt=la("nr400-play")==="story",Z=Yt?li[en-1].story:li[en-1].free;const xf=()=>li[en-1].story.chapter,g0=()=>li[en-1].story.rallyChapter,Mf=()=>li[en-1].story.roadChapter;function v0(n){return en===1?n:`${n}-slot-${en}`}function vh(n){const t=Number.isInteger(n)&&n>=1&&n<=Bo?li[n-1]:void 0,e=t?.story??mf;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Vp(n){!Number.isInteger(n)||n<1||n>Bo||(Qt=!1,en=n,Z=Yt?li[n-1].story:li[n-1].free,Jn=void 0,ho(m0,String(n)))}const os=n=>me.prices[n],Bi=n=>!Yt||Z.collection.includes(n),Vn=()=>Yt?me.stages[Z.chapter]:void 0,Ls=()=>Vn()??{weather:Z.weather,venue:Z.venue};function Cs(n=Z.car){const t=Vn()?.group;return!t||t==="any"?!0:t==="starter"?n===me.starter:t==="bought"?n!==me.starter:t==="classic"?ya.some(e=>e.id===n):t==="show"?xr.some(e=>e.id===n):Math.floor((Wi.find(e=>e.id===n)?.year??0)/10)*10===Number(t)&&!xr.some(e=>e.id===n)}function Go(n){if(Qt=!1,n===Yt)return;const t=Z;Yt=n,Z=n?li[en-1].story:li[en-1].free,Z.muted=t.muted,Z.mode=t.mode,Z.night=t.night,Z.roadView=t.roadView,Z.dragCabin=t.dragCabin,Z.minimal=t.minimal,Z.quality=t.quality,Z.lettering=t.lettering,Jn=void 0,rn()}function Wp(n){const t=os(n);return!Yt||Bi(n)||!t||Z.cash<t?!1:(Z.cash-=t,Z.collection.push(n),x0(n),!0)}let Jn;function rn(){const n=Yt?vf(en):gf(en),t=ho(n,JSON.stringify(Z));return t&&(li[en-1].used=!0),ho("nr400-play",Yt?"story":"free"),ho(m0,String(en)),t}function Ho(n=Z.car){return Z.best[_f(n)]??null}function _f(n){const t=n===Mi.id?Z.mode:n+"-"+Z.mode;return Ls().weather?t+"-w"+Ls().weather:t}function Ro(n){return n===Z.car?Z.tuning:lc(Z.builds[n])}const Xp=[Mi.id,"anzu","hakurei"];function b0(){const n=li[en-1].free,t=Array.isArray(n.practiceCars)?n.practiceCars:[],e=[...new Set([...t,...Xp])].filter(i=>Wi.some(s=>s.id===i)).slice(0,3);if(!e.includes(n.car)){const i=Wi.find(r=>r.id===n.car)?.drive,s=e.findIndex(r=>Wi.find(a=>a.id===r)?.drive===i);e[Math.max(0,s)]=n.car}return e}function $p(n,t){if(Yt||!Number.isInteger(n)||n<0||n>2||!Wi.some(s=>s.id===t))return;const e=b0(),i=e.indexOf(t);i!==-1&&(e[i]=e[n]),e[n]=t,Z.practiceCars=e,e.includes(Z.car)?rn():yf(t)}function x0(n){if(!(!Bi(n)||!Wi.some(t=>t.id===n))){if(!Yt){const t=b0();t.includes(n)||(t[t.indexOf(Z.car)]=n),Z.practiceCars=t}yf(n)}}function yf(n){Z.builds[Z.car]={...Z.tuning},Z.tuning={...Ro(n)},Z.car=n,rn()}function qp(n){if(Qt){n.prize=0;const{venue:i,weather:s}=Ls();return{best:bf(["drag",Z.mode,i,s].join("-"),n.finishTime),saved:!0}}const t=Ho();(!t||n.finishTime<t)&&(Z.best[_f(Z.car)]=n.finishTime),Jn=void 0;const e=Vn();return e&&n.victory&&Cs()&&(Jn=e,Z.chapter++,n.prize+=e.bonus),Yt||(n.prize=0),Z.cash+=n.prize,{best:t,saved:rn()}}function wf(n,t){return!Yt||t==="stock"||Z.owned.includes(n+"/"+t)}function rl(n,t){const e=Je[n].find(i=>i.id===t);if(e){if(Yt&&e.price>0&&!wf(n,t)){if(e.price>Z.cash)return;Z.cash-=e.price,Z.owned.push(n+"/"+t)}Z.tuning[n]=t,rn()}}const Ps={drag:xf,road:Mf,rally:g0},Sf=n=>String(n).padStart(2,"0"),Yp=Object.keys(bn),ha=n=>Math.min(bn[n].pages.length*3,Ps[n]()*3+2)-1,Tf=n=>v0("nr400-manga-v1-"+n),Ef=new Map;function jp(n){const t=Tf(n),e=Ef.get(t)??Zp(t),i=Ps[n](),s=ha(n),[r,a]=e.split("/").map(Number),o=Math.min(s,i*3);return r===i&&Number.isInteger(a)&&(a===-1||a>=Math.max(0,o-1)&&a<=s)?a:i>0&&r===i-1?Math.min(s,3*i-1):o}function Zp(n){try{return localStorage.getItem(n)??"new"}catch{return"new"}}function M0(n,t){const e=Tf(n),i=Ps[n]()+"/"+t;Ef.set(e,i);try{localStorage.setItem(e,i)}catch{}}const Ie=document.createElement("dialog");Ie.id="comic";Ie.setAttribute("aria-label","NIGHT RUN 漫画");Ie.innerHTML=`<section class="inkBook">
 <header><button id="comicIndex" aria-label="目次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>目次</button>
 <button id="toPaper" hidden>読書に戻る</button><div id="comicTitle"></div><button id="comicSkip"></button></header>
 <div id="leaves" aria-live="polite" aria-atomic="true" tabindex="-1"></div>
 <footer><button id="comicNext"></button><div id="comicCount"></div><button id="comicPrev">前へ <b>→</b></button></footer>
 <section id="contents" hidden></section>
 </section>`;document.body.append(Ie);const Ke=n=>Ie.querySelector(n),an=Ke("#leaves"),bi=Ke("#contents"),Vo=Ke("#comicNext"),ps=Ke("#comicPrev"),wa=Ke("#comicSkip"),Kp=matchMedia("(prefers-reduced-motion: reduce)");let on="drag",In=0,ei=!1,Sa=0,fo="drag",Ar=!1,Wn,uo;const Qp=()=>!Kp.matches&&typeof an.animate=="function";function pr(n){const{sheet:t,index:e}=of.get(n);return`<div class="inkFrame"><img alt="" draggable="false" src="${Mp[t]}" style="--x:${-(e%3+.5)*100/3}%;--y:${-(Math.floor(e/3)+.5)*100/3}%"></div>`}function _0(n,t){const e=bn[on],i=Math.floor(n/3),s=n%3,[r,a,o,l,c]=t??e.pages[i][s],h=document.createElement("article");h.className="leaf layout-"+s,h.dataset.episode=String(i+1),h.dataset.page=String(s+1),h.dataset.route=on,h.dataset.scene=r;const d=!t&&s===0?_p[r]:void 0;return h.innerHTML=`
  <div class="inkScene">${pr(r)}<p class="narration">${a}</p></div>
  <div class="inkVoice">${pr(o)}<div class="voice"><strong>${l}</strong><p>${c}</p></div></div>
  ${d?'<div class="inset">'+pr(d)+"</div>":""}
  ${s===2&&i===e.pages.length-1?'<span class="finalSeal">完</span>':""}`,h}function Rf(){const n=Math.floor(In/3);if(n>=Ps[on]())return;const t=hf(on,n);Ar=!0,Wn=void 0,bi.hidden=!0,Ie.classList.remove("contentsOpen"),Ie.dataset.mode="memory",Ke("#toPaper").hidden=!0,Ke("#comicTitle").innerHTML="<span>"+bn[on].name+"</span><em>第"+(n+1)+"章　番外</em><h2>"+t[3]+"の本音</h2>",wa.textContent="閉じる　×",ps.disabled=!1,ps.innerHTML="本編へ <b>→</b>",Vo.innerHTML="<b>←</b> 目次へ",Ke("#comicCount").innerHTML="<strong>"+bn[on].stages[n].title+"</strong>";const e=_0(In+1,t);e.dataset.subject="memory",y0(e,0)}function da(n=0){Ar=!1,ps.innerHTML="前へ <b>→</b>",Wn=void 0,bi.hidden=!0,Ke("#toPaper").hidden=!0,Ie.classList.remove("contentsOpen");const t=bn[on],e=Math.floor(In/3),i=In%3,s=ha(on),r=In===s,a=i===2,o="第"+(e+1)+"章";Ke("#comicTitle").innerHTML=`<span>${t.name}</span><em>${a?"第"+(e+1)+"章　結末":o}</em><h2>${t.stages[e].title}</h2>`,wa.textContent=ei?"スキップ　»":"閉じる　×",ps.disabled=In<=Sa,Vo.innerHTML=r?(ei?"章の確認へ":"目次に戻る")+"　»":"<b>←</b> "+(a?"次の章":"次のページ"),Ke("#comicCount").innerHTML=`<div class="inkPages">${[0,1,2].map(l=>'<i class="'+(i===l?"reading":e*3+l>s?"sealed":"")+'"></i>').join("")}<span>${Sf(i+1)} / 03</span></div><small>${r&&!a?"クリアで結末が開きます":a?"章クリア":"左をタップ ・ 右へスワイプ"}</small>`,y0(_0(In),n),ei&&M0(on,In),Ie.dataset.mode=ei?"story":"archive"}function y0(n,t){uo?.cancel(),an.querySelectorAll(".turning").forEach(i=>i.remove());const e=an.firstElementChild;if(an.replaceChildren(n),e&&t&&Qp()){const i=t>0?e:n;an.replaceChildren(t>0?n:e,i),e.classList.add("turning"),e.setAttribute("aria-hidden","true"),uo=i.animate([{transform:"perspective(3650px) rotateY(0deg)",filter:"brightness(1)",boxShadow:"0 0 0 #0000"},{transform:"perspective(3650px) rotateY(-37deg)",filter:"brightness(.88)",boxShadow:"-26px 3px 26px #08081088",offset:.48},{transform:"perspective(3650px) rotateY(-90deg)",filter:"brightness(.5)",boxShadow:"-8px 0 24px #08081077"}],{duration:355,easing:"cubic-bezier(.45,0,.18,1)",direction:t>0?"normal":"reverse",fill:"both"}),uo.onfinish=()=>{e.remove(),i.getAnimations().forEach(s=>s.cancel())}}}let si;function Af(n,t,e){const i=document.createElement("button");i.className="talkButton",i.setAttribute("aria-haspopup","dialog"),i.innerHTML=pr(t.opening[2])+"<span><small>レース後の漫画</small>"+t.opening[3]+'と話す</span><b aria-hidden="true">›</b>';const s=document.createElement("div");s.className="reviewStrip",n.replaceWith(s),s.append(i,n),i.onclick=r=>{r.stopPropagation(),!Ie.open&&(si={talk:t,subject:"opening",proceed:e},on=t.route,ei=!1,Ie.classList.remove("contentsOpen"),bi.hidden=!0,Ke("#toPaper").hidden=!0,Ke("#comicIndex").hidden=!0,Ie.dataset.mode="talk",wa.textContent="結果に戻る　×",ps.disabled=!1,cc("opening"),Ie.showModal(),an.focus({preventScroll:!0}))}}function cc(n,t=0){if(!si)return;Wn=void 0,si.subject=n;const{talk:e}=si,i=n==="opening",s=_0(e.chapter*3+(i?0:1),e[n]);s.dataset.subject=n;const r={retry:"リトライ",pick:"車を選ぶ",ending:"結末を読む"}[e.action],a=e.opening[3];Ke("#comicTitle").innerHTML="<span>"+bn[on].name+"</span><em>第"+(e.chapter+1)+"章　走行後</em><h2>"+a+"と話す</h2>",Ie.dataset.subject=n,Ke("#comicCount").innerHTML=i?"<strong>何を聞く？</strong><small>どちらも選べます</small>":"<strong>"+(n==="driving"?"走りのコツ":a+"の本音")+"</strong><small>02　/　02</small>",Vo.innerHTML=i?"<b>←</b> 走りのコツ":r+"　›",ps.innerHTML=i?"本音を聞く <b>→</b>":"質問に戻る <b>→</b>",y0(s,t),Ie.open&&an.focus({preventScroll:!0})}function Cf(n,t=!1){if(!si)return;if(si.subject==="opening")return cc(n>0?"driving":"memory",1);if(n<0)return cc("opening",-1);const e=si.proceed;Wo(),t&&e()}function Wo(){Wn=void 0,ei&&M0(on,-1),uo?.cancel(),si&&(si=void 0,Ke("#comicIndex").hidden=!1,ps.innerHTML="前へ <b>→</b>",delete Ie.dataset.subject,delete Ie.dataset.mode),Ar=!1,Ie.close(),an.replaceChildren(),bi.replaceChildren()}function _r(n){if(!(!Ie.open||!bi.hidden)){if(si)return Cf(n);if(Ar)return n>0?fa(on):da(-1);if(In+n>ha(on)){ei?Wo():fa(on);return}In+n<Sa||(In+=n,da(n))}}function fa(n){Wn=void 0,fo=n,Ie.classList.add("contentsOpen"),bi.hidden=!1;const t=Ps[n]();Ke("#toPaper").hidden=!an.childElementCount,wa.textContent=ei?"スキップ　»":"閉じる　×",Ke("#comicTitle").innerHTML="<span>NIGHT RUN</span><h2>漫画を読む</h2>",bi.innerHTML=`<nav>${Yp.map(e=>`<button data-book="${e}" aria-pressed="${n===e}">${bn[e].name}</button>`).join("")}</nav>
 <div class="shelf">${bn[n].stages.map((e,i)=>{if(i<t)return`<div class="collected"><button data-read="${i}">${pr(bn[n].pages[i][0][0])}<div><small>第${i+1}章　全3ページ</small><b>${e.title}</b></div></button><button data-memory="${i}" aria-label="第${i+1}章　${e.driver}の本音"><small>番外</small><b>${e.driver}の本音 ›</b></button></div>`;const s=i===t;return`<button data-read="${i}" ${s?"":"disabled"}>${s?pr(bn[n].pages[i][0][0]):'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'}<div><small>第${i+1}章</small><b>${e.title}</b></div><span>${s?"前半を読む":"未開放"}</span></button>`}).join("")}</div>
 <p>セーブ ${Sf(en)}　／　 ${t===bn[n].stages.length?"全章クリア。番外から本音を読み返せます。":"クリアで結末・番外・次の章が開きます。"}</p>`,bi.scrollTop=0,Ke("[data-book][aria-pressed=true]").focus({preventScroll:!0})}bi.onclick=n=>{const t=n.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.book)fa(t.dataset.book);else if(t.dataset.read!==void 0||t.dataset.memory!==void 0){const e=t.dataset.memory!==void 0,i=Number(t.dataset.memory??t.dataset.read)*3;if(e&&i+2>ha(fo)||i>ha(fo))return;ei&&M0(on,-1),ei=!1,on=fo,Sa=0,In=i,e?Rf():da(),an.focus({preventScroll:!0})}}};function w0(){!bi.hidden&&an.childElementCount?(Ar?Rf():da(),an.focus({preventScroll:!0})):Wo()}Vo.onclick=()=>si?Cf(1,!0):_r(1);ps.onclick=()=>_r(-1);Ke("#toPaper").onclick=w0;wa.onclick=Wo;Ke("#comicIndex").onclick=()=>fa(on);Ie.oncancel=n=>{n.preventDefault(),w0()};an.onpointerdown=n=>{Wn||!n.isPrimary||n.button!==0||(Wn={id:n.pointerId,x:n.clientX,y:n.clientY},an.setPointerCapture(n.pointerId))};an.onlostpointercapture=an.onpointercancel=n=>{Wn?.id===n.pointerId&&(Wn=void 0)};an.onpointerup=n=>{if(Wn?.id!==n.pointerId)return;const t=n.clientX-Wn.x,e=n.clientY-Wn.y;if(Wn=void 0,!(Math.abs(e)>Math.max(18,Math.abs(t)))){if(Math.abs(t)>32)_r(t>0?1:-1);else if(Math.abs(t)<14){const i=an.getBoundingClientRect();_r((si||Ar||In>Sa)&&n.clientX-i.left>i.width*.67?-1:1)}}};window.addEventListener("keydown",n=>{if(!(!Ie.open||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),n.code!=="Tab")){if(n.code==="Escape"){n.preventDefault(),n.repeat||w0();return}bi.hidden&&((n.code==="Space"||n.code==="Enter")&&n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible")||(n.preventDefault(),!n.repeat&&(["ArrowLeft","Enter","Space","PageDown"].includes(n.code)&&_r(1),["ArrowRight","PageUp"].includes(n.code)&&_r(-1))))}},!0);function Ao(n,t=!1){if(Ie.open)return;const e=t?Math.min(Ps[n](),bn[n].pages.length-1)*3:jp(n);e<0||(on=n,Sa=t?0:Math.max(0,Math.min(e,Ps[n]()*3)),In=e,ei=!t,da(),Ie.showModal(),an.focus({preventScroll:!0}))}function Jp(){Ie.open||(ei=!1,fa("drag"),Ie.showModal())}function Lf(){return Ie.open}const t1={title:"Nissan SKYLINE 2000TURBO RS-X (R30) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_front.JPG",sha256:"e013720883b3e64d6c862b4c0a3491dec9b5593602d71a8580f8e2d2d6725887"},e1={title:"Nissan SKYLINE 2000TURBO RS-X (R30) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_rear.JPG",sha256:"9111585fcb3e11b346e321a59aa4b3e924e553f3159a376adf52078b5514d533"},n1={title:"1989-1991 Nissan Skyline GT-R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1989-1991_Nissan_Skyline_GT-R_rear.jpg",sha256:"850e261a640ce7c5284a3b5de2289dc97464c3540e59f41b7f1f22cde3f3e34b"},i1={title:"1990 Nissan Skyline GT-R front left.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1990_Nissan_Skyline_GT-R_front_left.jpg",sha256:"5f4a495448270327304ec48aa808f570e69144de294a5377c4ec8b484908091c"},s1={title:"The rearview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"03fe536de82ec45d714cb3da394a4776edd7ae5f2b4433c503b3a3fabfa41329"},r1={title:"The frontview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"f92bfc4ef8fd12f889abb4145c7b500ffe160e1213c8bd6405d2d2ff05d98717"},a1={title:"Nissan SKYLINE GTS (R33) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_front.JPG",sha256:"c0c5e76ea19e8533d532358011e95a49c46311306fc3afb3bbf45119e9c4d91b"},o1={title:"Nissan SKYLINE GTS (R33) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_rear.JPG",sha256:"bd433fea64b9040d76399539ebaffee6c60d7e5be6796dd63374e8cf7066e718"},l1={title:"Tuned Mazda RX-7 (FD3S) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Tuned_Mazda_RX-7_(FD3S)_front.jpg",sha256:"7aee365a85f2b621a84867e92e91f5ef35573a677747daea3d0fd3fde0fd713f"},c1={title:"Mazda RX-7 (FD3S) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Mazda_RX-7_(FD3S)_rear.JPG",sha256:"bbebb7a75c44912d83eff8000631154b790f1a5337f45146672966e359c7d328"},h1={title:"The rearview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"9acf2815dcdbd2bc3e58a8ddfd767aa2eeee0ca17b76f55fa04333ce51a748b9"},d1={title:"The frontview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"4141c032dc22208a1b2cd8ac6e844fcc2af55b8d3b67aba7c825f76715202b64"},f1={title:"Honda CIVIC SiR (E-EF9) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_front.jpg",sha256:"7a7f07af2610a017b32e8f96fc0e0c482433c18b67e1a20e43ab88243007ad2b"},u1={title:"Honda CIVIC SiR (E-EF9) rear.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_rear.jpg",sha256:"3a6910d89a80092bba04d8eb816ea8b947434886e039db5b454e12c8d2c3cbb4"},p1={title:"1998-2001 Honda Civic Type R.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R.jpg",sha256:"2d1f7e4e27d459e87dd28224614ddde4aff2033c15cb36c55f9115c073fa6c6a"},m1={title:"1998-2001 Honda Civic Type R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R_rear.jpg",sha256:"a79c027f48ba06dc95a2d21a843a4637bab3e2f7f3a71009885e66431a59097f"},al={r3033:t1,r3034:e1,gtr0:n1,gtr11:i1,skyR2:s1,skyF2:r1,r33F:a1,r33R:o1,rx7159:l1,fdR:c1,suR:h1,suF2:d1,efF:f1,efR:u1,cvF:p1,cvR:m1};const S0="180",g1=0,bh=1,v1=2,Pf=1,b1=2,Fi=3,ms=0,Un=1,xn=2,fs=0,mr=1,Co=2,xh=3,Mh=4,x1=5,Rs=100,M1=101,_1=102,y1=103,w1=104,S1=200,T1=201,E1=202,R1=203,hc=204,dc=205,A1=206,C1=207,L1=208,P1=209,I1=210,D1=211,k1=212,U1=213,N1=214,fc=0,uc=1,pc=2,yr=3,mc=4,gc=5,vc=6,bc=7,If=0,F1=1,O1=2,us=0,z1=1,B1=2,G1=3,H1=4,V1=5,W1=6,X1=7,Df=300,wr=301,Sr=302,xc=303,Mc=304,Xo=306,Fn=1e3,hs=1001,Lo=1002,Xn=1003,$1=1004,ka=1005,ni=1006,ol=1007,Gi=1008,Yi=1009,kf=1010,Uf=1011,ua=1012,T0=1013,Is=1014,Hi=1015,Ta=1016,E0=1017,R0=1018,pa=1020,Nf=35902,Ff=35899,Of=1021,zf=1022,ii=1023,ma=1026,ga=1027,Bf=1028,A0=1029,Gf=1030,C0=1031,L0=1033,po=33776,mo=33777,go=33778,vo=33779,_c=35840,yc=35841,wc=35842,Sc=35843,Tc=36196,Ec=37492,Rc=37496,Ac=37808,Cc=37809,Lc=37810,Pc=37811,Ic=37812,Dc=37813,kc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,zc=37819,Bc=37820,Gc=37821,Hc=36492,Vc=36494,Wc=36495,Xc=36283,$c=36284,qc=36285,Yc=36286,q1=3200,Y1=3201,Hf=0,j1=1,ls="",dn="srgb",Tr="srgb-linear",Po="linear",Ee="srgb",Bs=7680,_h=519,Z1=512,K1=513,Q1=514,Vf=515,J1=516,tm=517,em=518,nm=519,jc=35044,yh=35048,wh="300 es",Ei=2e3,Io=2001;class Cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sh=1234567;const ta=Math.PI/180,va=180/Math.PI;function Xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function P0(n,t){return(n%t+t)%t}function im(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sm(n,t,e){return n!==t?(e-n)/(t-n):0}function ea(n,t,e){return(1-e)*n+e*t}function rm(n,t,e,i){return ea(n,t,1-Math.exp(-e*i))}function am(n,t=1){return t-Math.abs(P0(n,t*2)-t)}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function lm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hm(n,t){return n+Math.random()*(t-n)}function dm(n){return n*(.5-Math.random())}function fm(n){n!==void 0&&(Sh=n);let t=Sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function um(n){return n*ta}function pm(n){return n*va}function mm(n){return(n&n-1)===0&&n!==0}function gm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bm(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vi={DEG2RAD:ta,RAD2DEG:va,generateUUID:Xi,clamp:he,euclideanModulo:P0,mapLinear:im,inverseLerp:sm,lerp:ea,damp:rm,pingpong:am,smoothstep:om,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:dm,seededRandom:fm,degToRad:um,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:vm,setQuaternionFromProperEuler:bm,normalize:we,denormalize:gi};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ea{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=r[a+0],p=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(d!==g||l!==f||c!==p||h!==v){let m=1-o;const u=l*f+c*p+h*v+d*g,_=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const E=Math.sqrt(y),A=Math.atan2(E,u*_);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E}const x=o*_;if(l=l*m+f*x,c=c*m+p*x,h=h*m+v*x,d=d*m+g*x,m===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+h*d+l*p-c*f,t[e+1]=l*v+h*f+c*d-o*p,t[e+2]=c*v+h*p+o*f-l*d,t[e+3]=h*v-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"YXZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"ZXY":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"ZYX":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"YZX":this._x=f*h*d+c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d-f*p*v;break;case"XZY":this._x=f*h*d-c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ll=new B,Th=new Ea;class re{constructor(t,e,i,s,r,a,o,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],v=i[8],g=s[0],m=s[3],u=s[6],_=s[1],y=s[4],x=s[7],E=s[2],A=s[5],R=s[8];return r[0]=a*g+o*_+l*E,r[3]=a*m+o*y+l*A,r[6]=a*u+o*x+l*R,r[1]=c*g+h*_+d*E,r[4]=c*m+h*y+d*A,r[7]=c*u+h*x+d*R,r[2]=f*g+p*_+v*E,r[5]=f*m+p*y+v*A,r[8]=f*u+p*x+v*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,v=e*d+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cl=new re;function Wf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xm(){const n=ba("canvas");return n.style.display="block",n}const Eh={};function xa(n){n in Eh||(Eh[n]=!0,console.warn(n))}function Mm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Rh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){const n={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tr]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:Rh,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Rh,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const be=_m();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gs;class ym{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gs===void 0&&(Gs=ba("canvas")),Gs.width=t.width,Gs.height=t.height;const s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wm=0;class I0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ym.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sm=0;const dl=new B;class un extends Cr{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,i=hs,s=hs,r=ni,a=Gi,o=ii,l=Yi,c=un.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Xi(),this.name="",this.source=new I0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Df;un.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,i=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],v=l[9],g=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,E=(u+1)/2,A=(h+f)/4,R=(d+g)/4,w=(v+m)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=R/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(d-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tm extends Cr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new un(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new I0(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends Tm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xf extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Em extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ra{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Na.subVectors(this.max,Dr),Hs.subVectors(t.a,Dr),Vs.subVectors(t.b,Dr),Ws.subVectors(t.c,Dr),Qi.subVectors(Vs,Hs),Ji.subVectors(Ws,Vs),bs.subVectors(Hs,Ws);let e=[0,-Qi.z,Qi.y,0,-Ji.z,Ji.y,0,-bs.z,bs.y,Qi.z,0,-Qi.x,Ji.z,0,-Ji.x,bs.z,0,-bs.x,-Qi.y,Qi.x,0,-Ji.y,Ji.x,0,-bs.y,bs.x,0];return!fl(e,Hs,Vs,Ws,Na)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,Hs,Vs,Ws,Na))?!1:(Fa.crossVectors(Qi,Ji),e=[Fa.x,Fa.y,Fa.z],fl(e,Hs,Vs,Ws,Na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new B,new B,new B,new B,new B,new B,new B,new B],hi=new B,Ua=new Ra,Hs=new B,Vs=new B,Ws=new B,Qi=new B,Ji=new B,bs=new B,Dr=new B,Na=new B,Fa=new B,xs=new B;function fl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);const o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Rm=new Ra,kr=new B,ul=new B;class $o{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Rm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);const e=kr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(ul)),this.expandByPoint(kr.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Pi=new B,pl=new B,Oa=new B,ts=new B,ml=new B,za=new B,gl=new B;class $f{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(pl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),o=ts.dot(this.direction),l=-ts.dot(Oa),c=ts.lengthSq(),h=Math.abs(1-a*a);let d,f,p,v;if(h>0)if(d=a*l-o,f=a*o-l,v=r*h,d>=0)if(f>=-v)if(f<=v){const g=1/h;d*=g,f*=g,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(Oa,f),p}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){ml.subVectors(e,t),za.subVectors(i,t),gl.crossVectors(ml,za);let a=this.direction.dot(gl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,t);const l=o*this.direction.dot(za.crossVectors(ts,za));if(l<0)return null;const c=o*this.direction.dot(ml.cross(ts));if(c<0||l+c>a)return null;const h=-o*ts.dot(gl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(t,e,i,s,r,a,o,l,c,h,d,f,p,v,g,m){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,p,v,g,m)}set(t,e,i,s,r,a,o,l,c,h,d,f,p,v,g,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=v,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+v*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=v+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*d,v=c*h,g=c*d;e[0]=f+g*o,e[4]=v*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-v,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*d,v=c*h,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=v*c-p,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=p*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-f*d,e[8]=v*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+v,e[10]=f-g*d}else if(t.order==="XZY"){const f=a*l,p=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=a*h,e[9]=p*d-v,e[2]=v*d-p,e[6]=o*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Am,t,Cm)}lookAt(t,e,i){const s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(i,Bn),es.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(i,Bn)),es.normalize(),Ba.crossVectors(Bn,es),s[0]=es.x,s[4]=Ba.x,s[8]=Bn.x,s[1]=es.y,s[5]=Ba.y,s[9]=Bn.y,s[2]=es.z,s[6]=Ba.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],v=i[2],g=i[6],m=i[10],u=i[14],_=i[3],y=i[7],x=i[11],E=i[15],A=s[0],R=s[4],w=s[8],M=s[12],b=s[1],S=s[5],C=s[9],T=s[13],L=s[2],I=s[6],k=s[10],O=s[14],N=s[3],V=s[7],$=s[11],it=s[15];return r[0]=a*A+o*b+l*L+c*N,r[4]=a*R+o*S+l*I+c*V,r[8]=a*w+o*C+l*k+c*$,r[12]=a*M+o*T+l*O+c*it,r[1]=h*A+d*b+f*L+p*N,r[5]=h*R+d*S+f*I+p*V,r[9]=h*w+d*C+f*k+p*$,r[13]=h*M+d*T+f*O+p*it,r[2]=v*A+g*b+m*L+u*N,r[6]=v*R+g*S+m*I+u*V,r[10]=v*w+g*C+m*k+u*$,r[14]=v*M+g*T+m*O+u*it,r[3]=_*A+y*b+x*L+E*N,r[7]=_*R+y*S+x*I+E*V,r[11]=_*w+y*C+x*k+E*$,r[15]=_*M+y*T+x*O+E*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],v=t[3],g=t[7],m=t[11],u=t[15];return v*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*p-i*l*p)+g*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+i*a*p+r*o*h-i*c*h)+u*(-s*o*h-e*l*d+e*o*f+s*a*d-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=d*m*c-g*f*c+g*l*p-o*m*p-d*l*u+o*f*u,y=v*f*c-h*m*c-v*l*p+a*m*p+h*l*u-a*f*u,x=h*g*c-v*d*c+v*o*p-a*g*p-h*o*u+a*d*u,E=v*d*l-h*g*l-v*o*f+a*g*f+h*o*m-a*d*m,A=e*_+i*y+s*x+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=_*R,t[1]=(g*f*r-d*m*r-g*s*p+i*m*p+d*s*u-i*f*u)*R,t[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*u+i*l*u)*R,t[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*p-i*l*p)*R,t[4]=y*R,t[5]=(h*m*r-v*f*r+v*s*p-e*m*p-h*s*u+e*f*u)*R,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*u-e*l*u)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*R,t[8]=x*R,t[9]=(v*d*r-h*g*r-v*i*p+e*g*p+h*i*u-e*d*u)*R,t[10]=(a*g*r-v*o*r+v*i*c-e*g*c-a*i*u+e*o*u)*R,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*p-e*o*p)*R,t[12]=E*R,t[13]=(h*g*s-v*d*s+v*i*f-e*g*f-h*i*m+e*d*m)*R,t[14]=(v*o*s-a*g*s-v*i*l+e*g*l+a*i*m-e*o*m)*R,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,v=r*d,g=a*h,m=a*d,u=o*d,_=l*c,y=l*h,x=l*d,E=i.x,A=i.y,R=i.z;return s[0]=(1-(g+u))*E,s[1]=(p+x)*E,s[2]=(v-y)*E,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(f+u))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(v+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Xs.set(s[0],s[1],s[2]).length();const a=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);const c=1/r,h=1/a,d=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,e.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ei,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===Ei)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Io)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ei,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===Ei)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===Io)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Xs=new B,di=new Fe,Am=new B(0,0,0),Cm=new B(1,1,1),es=new B,Ba=new B,Bn=new B,Ch=new Fe,Lh=new Ea;class ji{constructor(t=0,e=0,i=0,s=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class qf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lm=0;const Ph=new B,$s=new Ea,Ii=new Fe,Ga=new B,Ur=new B,Pm=new B,Im=new Ea,Ih=new B(1,0,0),Dh=new B(0,1,0),kh=new B(0,0,1),Uh={type:"added"},Dm={type:"removed"},qs={type:"childadded",child:null},vl={type:"childremoved",child:null};class An extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const t=new B,e=new ji,i=new Ea,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new re}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ga.copy(t):Ga.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Ur,Ga,this.up):Ii.lookAt(Ga,Ur,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ii),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}An.DEFAULT_UP=new B(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new B,Di=new B,bl=new B,ki=new B,Ys=new B,js=new B,Nh=new B,xl=new B,Ml=new B,_l=new B,yl=new Ue,wl=new Ue,Sl=new Ue;class ti{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),Di.subVectors(i,e),bl.subVectors(t,e);const a=fi.dot(fi),o=fi.dot(Di),l=fi.dot(bl),c=Di.dot(Di),h=Di.dot(bl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return yl.setScalar(0),wl.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,i),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Di.subVectors(t,e),fi.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),fi.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ys.subVectors(s,i),js.subVectors(r,i),xl.subVectors(t,i);const l=Ys.dot(xl),c=js.dot(xl);if(l<=0&&c<=0)return e.copy(i);Ml.subVectors(t,s);const h=Ys.dot(Ml),d=js.dot(Ml);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ys,a);_l.subVectors(t,r);const p=Ys.dot(_l),v=js.dot(_l);if(v>=0&&p<=v)return e.copy(r);const g=p*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(js,o);const m=h*v-p*d;if(m<=0&&d-h>=0&&p-v>=0)return Nh.subVectors(r,s),o=(d-h)/(d-h+(p-v)),e.copy(s).addScaledVector(Nh,o);const u=1/(m+g+f);return a=g*u,o=f*u,e.copy(i).addScaledVector(Ys,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ae{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=P0(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const i=Yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return be.workingToColorSpace(yn.copy(this),t),Math.round(he(yn.r*255,0,255))*65536+Math.round(he(yn.g*255,0,255))*256+Math.round(he(yn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=dn){be.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Ha);const i=ea(ns.h,Ha.h,e),s=ea(ns.s,Ha.s,e),r=ea(ns.l,Ha.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ae;ae.NAMES=Yf;let km=0;class Ds extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=mr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=dc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qo extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new B,Va=new It;let Um=0;class pn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}}class jf extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zf extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ee extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Nm=0;const jn=new Fe,El=new An,Zs=new B,Gn=new Ra,Nr=new Ra,hn=new B;class De extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Zf:jf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ra);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Gn.min,Nr.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,Nr.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(Nr.min),Gn.expandByPoint(Nr.max))}Gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),hn.add(Zs)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new B,l[w]=new B;const c=new B,h=new B,d=new B,f=new It,p=new It,v=new It,g=new B,m=new B;function u(w,M,b){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,b),h.sub(c),d.sub(c),p.sub(f),v.sub(f);const S=1/(p.x*v.y-v.x*p.y);isFinite(S)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(S),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(S),o[w].add(g),o[M].add(g),o[b].add(g),l[w].add(m),l[M].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,M=_.length;w<M;++w){const b=_[w],S=b.start,C=b.count;for(let T=S,L=S+C;T<L;T+=3)u(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const y=new B,x=new B,E=new B,A=new B;function R(w){E.fromBufferAttribute(s,w),A.copy(E);const M=o[w];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(A,M);const S=x.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,S)}for(let w=0,M=_.length;w<M;++w){const b=_[w],S=b.start,C=b.count;for(let T=S,L=S+C;T<L;T+=3)R(t.getX(T+0)),R(t.getX(T+1)),R(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){const v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let u=0;u<h;u++)f[v++]=c[p++]}return new pn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fh=new Fe,Ms=new $f,Wa=new $o,Oh=new B,Xa=new B,$a=new B,qa=new B,Rl=new B,Ya=new B,zh=new B,ja=new B;class je extends An{constructor(t=new De,e=new qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Rl.fromBufferAttribute(d,t),a?Ya.addScaledVector(Rl,h):Ya.addScaledVector(Rl.sub(e),h))}e.add(Ya)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Wa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Wa,Oh)===null||Ms.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(Fh.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],u=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,E=y;x<E;x+=3){const A=o.getX(x),R=o.getX(x+1),w=o.getX(x+2);s=Za(this,u,t,i,c,h,d,A,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=v,u=g;m<u;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Za(this,a,t,i,c,h,d,_,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],u=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,E=y;x<E;x+=3){const A=x,R=x+1,w=x+2;s=Za(this,u,t,i,c,h,d,A,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=v,u=g;m<u;m+=3){const _=m,y=m+1,x=m+2;s=Za(this,a,t,i,c,h,d,_,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Fm(n,t,e,i,s,r,a,o){let l;if(t.side===Un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ms,o),l===null)return null;ja.copy(o),ja.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:n}}function Za(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Xa),n.getVertexPosition(l,$a),n.getVertexPosition(c,qa);const h=Fm(n,t,e,i,Xa,$a,qa,zh);if(h){const d=new B;ti.getBarycoord(zh,Xa,$a,qa,d),s&&(h.uv=ti.getInterpolatedAttribute(s,o,l,c,d,new It)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,l,c,d,new It)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new B,materialIndex:0};ti.getNormal(Xa,$a,qa,f.normal),h.face=f,h.barycoord=d}return h}class ks extends De{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function v(g,m,u,_,y,x,E,A,R,w,M){const b=x/R,S=E/w,C=x/2,T=E/2,L=A/2,I=R+1,k=w+1;let O=0,N=0;const V=new B;for(let $=0;$<k;$++){const it=$*S-T;for(let dt=0;dt<I;dt++){const Mt=dt*b-C;V[g]=Mt*_,V[m]=it*y,V[u]=L,c.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[u]=A>0?1:-1,h.push(V.x,V.y,V.z),d.push(dt/R),d.push(1-$/w),O+=1}}for(let $=0;$<w;$++)for(let it=0;it<R;it++){const dt=f+it+I*$,Mt=f+it+I*($+1),At=f+(it+1)+I*($+1),J=f+(it+1)+I*$;l.push(dt,Mt,J),l.push(Mt,At,J),N+=6}o.addGroup(p,N,M),p+=N,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Er(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){const t={};for(let e=0;e<n.length;e++){const i=Er(n[e]);for(const s in i)t[s]=i[s]}return t}function Om(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const zm={clone:Er,merge:Rn};var Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Qf extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new B,Bh=new It,Gh=new It;class fn extends Qf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,Gh),e.subVectors(Gh,Bh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ks=-90,Qs=1;class Hm extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(Ks,Qs,t,e);s.layers=this.layers,this.add(s);const r=new fn(Ks,Qs,t,e);r.layers=this.layers,this.add(r);const a=new fn(Ks,Qs,t,e);a.layers=this.layers,this.add(a);const o=new fn(Ks,Qs,t,e);o.layers=this.layers,this.add(o);const l=new fn(Ks,Qs,t,e);l.layers=this.layers,this.add(l);const c=new fn(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Jf extends un{constructor(t=[],e=wr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vm extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:fs});r.uniforms.tEquirect.value=e;const a=new je(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=ni),new Hm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Pe extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wm={type:"move"};class Al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),u=this._getHandJoint(c,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ma{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new Ma(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yo extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new B;class Do{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Do(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class D0 extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Js;const Fr=new B,tr=new B,er=new B,nr=new It,Or=new It,tu=new Fe,Ka=new B,zr=new B,Qa=new B,Hh=new It,Cl=new It,Vh=new It;class ko extends An{constructor(t=new D0){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xm(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Do(i,3,0,!1)),Js.setAttribute("uv",new Do(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Ja(Ka.set(-.5,-.5,0),er,a,tr,s,r),Ja(zr.set(.5,-.5,0),er,a,tr,s,r),Ja(Qa.set(.5,.5,0),er,a,tr,s,r),Hh.set(0,0),Cl.set(1,0),Vh.set(1,1);let o=t.ray.intersectTriangle(Ka,zr,Qa,!1,Fr);if(o===null&&(Ja(zr.set(-.5,.5,0),er,a,tr,s,r),Cl.set(0,1),o=t.ray.intersectTriangle(Ka,Qa,zr,!1,Fr),o===null))return;const l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:ti.getInterpolation(Fr,Ka,zr,Qa,Hh,Cl,Vh,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ja(n,t,e,i,s,r){nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Or.x=r*nr.x-s*nr.y,Or.y=s*nr.x+r*nr.y):Or.copy(nr),n.copy(t),n.x+=Or.x,n.y+=Or.y,n.applyMatrix4(tu)}class eu extends un{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Xn,h=Xn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ll=new B,$m=new B,qm=new re;class Ts{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ll.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new $o,Ym=new It(.5,.5),to=new B;class nu{constructor(t=new Ts,e=new Ts,i=new Ts,s=new Ts,r=new Ts,a=new Ts){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],v=r[8],g=r[9],m=r[10],u=r[11],_=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,u-v,E-_).normalize(),s[1].setComponents(c+a,p+h,u+v,E+_).normalize(),s[2].setComponents(c+o,p+d,u+g,E+y).normalize(),s[3].setComponents(c-o,p-d,u-g,E-y).normalize(),i)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,u-m,E-x).normalize();else if(s[4].setComponents(c-l,p-f,u-m,E-x).normalize(),e===Ei)s[5].setComponents(c+l,p+f,u+m,E+x).normalize();else if(e===Io)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);const e=Ym.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iu extends Ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wh=new Fe,Zc=new $f,eo=new $o,no=new B;class k0 extends An{constructor(t=new De,e=new iu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Wh.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(Wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,g=p;v<g;v++){const m=c.getX(v);no.fromBufferAttribute(d,m),Xh(no,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p;v<g;v++)no.fromBufferAttribute(d,v),Xh(no,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xh(n,t,e,i,s,r,a){const o=Zc.distanceSqToPoint(n);if(o<e){const l=new B;Zc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class su extends un{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ru extends un{constructor(t,e,i=Is,s,r,a,o=Xn,l=Xn,c,h=ma,d=1){if(h!==ma&&h!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new I0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class au extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Uo extends De{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,p=2*d+f,v=i*2+r,g=s+1,m=new B,u=new B;for(let _=0;_<=v;_++){let y=0,x=0,E=0,A=0;if(_<=i){const M=_/i,b=M*Math.PI/2;x=-h-t*Math.cos(b),E=t*Math.sin(b),A=-t*Math.cos(b),y=M*d}else if(_<=i+r){const M=(_-i)/r;x=-h+M*e,E=t,A=0,y=d+M*f}else{const M=(_-i-r)/i,b=M*Math.PI/2;x=h+t*Math.sin(b),E=t*Math.cos(b),A=t*Math.sin(b),y=d+f+M*d}const R=Math.max(0,Math.min(1,y/p));let w=0;_===0?w=.5/s:_===v&&(w=-.5/s);for(let M=0;M<=s;M++){const b=M/s,S=b*Math.PI*2,C=Math.sin(S),T=Math.cos(S);u.x=-E*T,u.y=x,u.z=E*C,o.push(u.x,u.y,u.z),m.set(-E*T,A,E*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+w,R)}if(_>0){const M=(_-1)*g;for(let b=0;b<s;b++){const S=M+b,C=M+b+1,T=_*g+b,L=_*g+b+1;a.push(S,C,T),a.push(C,L,T)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Sn extends De{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new B,h=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ze extends De{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],p=[];let v=0;const g=[],m=i/2;let u=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(p,2));function _(){const x=new B,E=new B;let A=0;const R=(e-t)/i;for(let w=0;w<=r;w++){const M=[],b=w/r,S=b*(e-t)+t;for(let C=0;C<=s;C++){const T=C/s,L=T*l+o,I=Math.sin(L),k=Math.cos(L);E.x=S*I,E.y=-b*i+m,E.z=S*k,d.push(E.x,E.y,E.z),x.set(I,R,k).normalize(),f.push(x.x,x.y,x.z),p.push(T,1-b),M.push(v++)}g.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){const b=g[M][w],S=g[M+1][w],C=g[M+1][w+1],T=g[M][w+1];(t>0||M!==0)&&(h.push(b,S,T),A+=3),(e>0||M!==r-1)&&(h.push(S,C,T),A+=3)}c.addGroup(u,A,0),u+=A}function y(x){const E=v,A=new It,R=new B;let w=0;const M=x===!0?t:e,b=x===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),v++;const S=v;for(let C=0;C<=s;C++){const L=C/s*l+o,I=Math.cos(L),k=Math.sin(L);R.x=M*k,R.y=m*b,R.z=M*I,d.push(R.x,R.y,R.z),f.push(0,b,0),A.x=I*.5+.5,A.y=k*.5*b+.5,p.push(A.x,A.y),v++}for(let C=0;C<s;C++){const T=E+C,L=S+C;x===!0?h.push(L,L+1,T):h.push(L+1,L,T),w+=3}c.addGroup(u,w,x===!0?1:2),u+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class U0 extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new B,x=new B,E=new B;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],x),p(e[A+2],E),l(y,x,E,_)}function l(_,y,x,E){const A=E+1,R=[];for(let w=0;w<=A;w++){R[w]=[];const M=_.clone().lerp(x,w/A),b=y.clone().lerp(x,w/A),S=A-w;for(let C=0;C<=S;C++)C===0&&w===A?R[w][C]=M:R[w][C]=M.clone().lerp(b,C/S)}for(let w=0;w<A;w++)for(let M=0;M<2*(A-w)-1;M++){const b=Math.floor(M/2);M%2===0?(f(R[w][b+1]),f(R[w+1][b]),f(R[w][b])):(f(R[w][b+1]),f(R[w+1][b+1]),f(R[w+1][b]))}}function c(_){const y=new B;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new B;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,E=u(_)/Math.PI+.5;a.push(x,1-E)}v(),d()}function d(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],E=a[_+4],A=Math.max(y,x,E),R=Math.min(y,x,E);A>.9&&R<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function v(){const _=new B,y=new B,x=new B,E=new B,A=new It,R=new It,w=new It;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),A.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),w.set(a[b+4],a[b+5]),E.copy(_).add(y).add(x).divideScalar(3);const S=m(E);g(A,b+0,_,S),g(R,b+2,y,S),g(w,b+4,x,S)}}function g(_,y,x,E){E<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U0(t.vertices,t.indices,t.radius,t.details)}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new It:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new B,s=[],r=[],a=[],o=new B,l=new Fe;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ou extends Zi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jm extends ou{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function N0(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const io=new B,Pl=new N0,Il=new N0,Dl=new N0;class lu extends Zi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),c=io);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Pl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,v,g,m),Il.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,v,g,m),Dl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Il.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Dl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Pl.calc(l),Il.calc(l),Dl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $h(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Zm(n,t){const e=1-n;return e*e*t}function Km(n,t){return 2*(1-n)*n*t}function Qm(n,t){return n*n*t}function na(n,t,e,i){return Zm(n,t)+Km(n,e)+Qm(n,i)}function Jm(n,t){const e=1-n;return e*e*e*t}function t2(n,t){const e=1-n;return 3*e*e*n*t}function e2(n,t){return 3*(1-n)*n*n*t}function n2(n,t){return n*n*n*t}function ia(n,t,e,i,s){return Jm(n,t)+t2(n,e)+e2(n,i)+n2(n,s)}class i2 extends Zi{constructor(t=new It,e=new It,i=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new It){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class s2 extends Zi{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y),ia(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class r2 extends Zi{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a2 extends Zi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o2 extends Zi{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cu extends Zi{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y),na(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l2 extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set($h(o,l.x,c.x,h.x,d.x),$h(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var c2=Object.freeze({__proto__:null,ArcCurve:jm,CatmullRomCurve3:lu,CubicBezierCurve:i2,CubicBezierCurve3:s2,EllipseCurve:ou,LineCurve:r2,LineCurve3:a2,QuadraticBezierCurve:o2,QuadraticBezierCurve3:cu,SplineCurve:l2});class jo extends De{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,f=new It,p=new B,v=new B,g=new B;let m=0,u=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,p.x=u*1,p.y=-m,p.z=u*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let _=0;_<=e;_++){const y=i+_*h*s,x=Math.sin(y),E=Math.cos(y);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*E,a.push(d.x,d.y,d.z),f.x=_/e,f.y=A/(t.length-1),o.push(f.x,f.y);const R=l[3*A+0]*x,w=l[3*A+1],M=l[3*A+0]*E;c.push(R,w,M)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,E=x,A=x+t.length,R=x+t.length+1,w=x+1;r.push(E,A,w),r.push(R,w,A)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.points,t.segments,t.phiStart,t.phiLength)}}class F0 extends U0{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new F0(t.radius,t.detail)}}class Ki extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],v=[],g=[],m=[];for(let u=0;u<h;u++){const _=u*f-a;for(let y=0;y<c;y++){const x=y*d-r;v.push(x,-_,0),g.push(0,0,1),m.push(y/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){const y=_+c*u,x=_+c*(u+1),E=_+1+c*(u+1),A=_+1+c*u;p.push(y,x,A),p.push(x,E,A)}this.setIndex(p),this.setAttribute("position",new ee(v,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.widthSegments,t.heightSegments)}}class ri extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new B,f=new B,p=[],v=[],g=[],m=[];for(let u=0;u<=i;u++){const _=[],y=u/i;let x=0;u===0&&a===0?x=.5/e:u===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const A=E/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(A+x,1-y),_.push(c++)}h.push(_)}for(let u=0;u<i;u++)for(let _=0;_<e;_++){const y=h[u][_+1],x=h[u][_],E=h[u+1][_],A=h[u+1][_+1];(u!==0||a>0)&&p.push(y,x,A),(u!==i-1||l<Math.PI)&&p.push(x,E,A)}this.setIndex(p),this.setAttribute("position",new ee(v,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ai extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new B,d=new B,f=new B;for(let p=0;p<=i;p++)for(let v=0;v<=s;v++){const g=v/s*r,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=s;v++){const g=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,u=(s+1)*(p-1)+v,_=(s+1)*p+v;a.push(g,m,_),a.push(m,u,_)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class O0 extends De{constructor(t=new cu(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new It;let h=new B;const d=[],f=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(p,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),u()}function m(y){h=t.getPointAt(y/e,h);const x=a.normals[y],E=a.binormals[y];for(let A=0;A<=s;A++){const R=A/s*Math.PI*2,w=Math.sin(R),M=-Math.cos(R);l.x=M*x.x+w*E.x,l.y=M*x.y+w*E.y,l.z=M*x.z+w*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function u(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const E=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),R=(s+1)*y+x,w=(s+1)*(y-1)+x;v.push(E,A,w),v.push(A,R,w)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new O0(new c2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class h2 extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class d2 extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zr extends Ds{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ae(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hf,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const kl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class f2{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const u2=new f2;class z0{constructor(t){this.manager=t!==void 0?t:u2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}z0.DEFAULT_MATERIAL_NAME="__DEFAULT";const ir=new WeakMap;class hu extends z0{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=kl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ir.get(a);d===void 0&&(d=[],ir.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=ba("img");function l(){h(),e&&e(this);const d=ir.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),kl.remove(`image:${t}`);const f=ir.get(this)||[];for(let p=0;p<f.length;p++){const v=f[p];v.onError&&v.onError(d)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),kl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Rr extends z0{constructor(t){super(t)}load(t,e,i,s){const r=new un,a=new hu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class du extends Qf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class p2 extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function qh(n,t,e,i){const s=m2(i);switch(e){case Of:return n*t;case Bf:return n*t/s.components*s.byteLength;case A0:return n*t/s.components*s.byteLength;case Gf:return n*t*2/s.components*s.byteLength;case C0:return n*t*2/s.components*s.byteLength;case zf:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case L0:return n*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case _c:case wc:return Math.max(n,8)*Math.max(t,8)/2;case Tc:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m2(n){switch(n){case Yi:case kf:return{byteLength:1,components:1};case ua:case Uf:case Ta:return{byteLength:2,components:1};case E0:case R0:return{byteLength:2,components:4};case Is:case T0:case Hi:return{byteLength:4,components:1};case Nf:case Ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:S0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=S0);function fu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g2(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){const v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){const g=d[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var v2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b2=`#ifdef USE_ALPHAHASH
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
#endif`,x2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w2=`#ifdef USE_AOMAP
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
#endif`,S2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T2=`#ifdef USE_BATCHING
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
#endif`,E2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L2=`#ifdef USE_IRIDESCENCE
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
#endif`,P2=`#ifdef USE_BUMPMAP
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
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B2=`#define PI 3.141592653589793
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
} // validated`,G2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H2=`vec3 transformedNormal = objectNormal;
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
#endif`,V2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e3=`float getShadowMask() {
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
}`,n3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i3=`#ifdef USE_SKINNING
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
#endif`,s3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r3=`#ifdef USE_SKINNING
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
#endif`,a3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h3=`#ifdef USE_TRANSMISSION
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
#endif`,d3=`#ifdef USE_TRANSMISSION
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
#endif`,f3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v3=`uniform sampler2D t2D;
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y3=`#include <common>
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
}`,w3=`#if DEPTH_PACKING == 3200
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
}`,S3=`#define DISTANCE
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
}`,T3=`#define DISTANCE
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A3=`uniform float scale;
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
}`,C3=`uniform vec3 diffuse;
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
}`,L3=`#include <common>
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
}`,P3=`uniform vec3 diffuse;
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
}`,I3=`#define LAMBERT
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
}`,D3=`#define LAMBERT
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
}`,k3=`#define MATCAP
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
}`,U3=`#define MATCAP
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
}`,N3=`#define NORMAL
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
}`,F3=`#define NORMAL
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
}`,O3=`#define PHONG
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
}`,z3=`#define PHONG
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
}`,B3=`#define STANDARD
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
}`,G3=`#define STANDARD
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
}`,H3=`#define TOON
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
}`,V3=`#define TOON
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
}`,W3=`uniform float size;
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
}`,X3=`uniform vec3 diffuse;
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
}`,$3=`#include <common>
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
}`,q3=`uniform vec3 color;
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
}`,Y3=`uniform float rotation;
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
}`,j3=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:v2,alphahash_pars_fragment:b2,alphamap_fragment:x2,alphamap_pars_fragment:M2,alphatest_fragment:_2,alphatest_pars_fragment:y2,aomap_fragment:w2,aomap_pars_fragment:S2,batching_pars_vertex:T2,batching_vertex:E2,begin_vertex:R2,beginnormal_vertex:A2,bsdfs:C2,iridescence_fragment:L2,bumpmap_pars_fragment:P2,clipping_planes_fragment:I2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:k2,clipping_planes_vertex:U2,color_fragment:N2,color_pars_fragment:F2,color_pars_vertex:O2,color_vertex:z2,common:B2,cube_uv_reflection_fragment:G2,defaultnormal_vertex:H2,displacementmap_pars_vertex:V2,displacementmap_vertex:W2,emissivemap_fragment:X2,emissivemap_pars_fragment:$2,colorspace_fragment:q2,colorspace_pars_fragment:Y2,envmap_fragment:j2,envmap_common_pars_fragment:Z2,envmap_pars_fragment:K2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:cg,envmap_vertex:J2,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:ag,lights_lambert_pars_fragment:og,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:ug,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:vg,lights_fragment_end:bg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:wg,map_pars_fragment:Sg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Lg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Dg,normal_fragment_begin:kg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:$g,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:jg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:Jg,shadowmap_vertex:t3,shadowmask_pars_fragment:e3,skinbase_vertex:n3,skinning_pars_vertex:i3,skinning_vertex:s3,skinnormal_vertex:r3,specularmap_fragment:a3,specularmap_pars_fragment:o3,tonemapping_fragment:l3,tonemapping_pars_fragment:c3,transmission_fragment:h3,transmission_pars_fragment:d3,uv_pars_fragment:f3,uv_pars_vertex:u3,uv_vertex:p3,worldpos_vertex:m3,background_vert:g3,background_frag:v3,backgroundCube_vert:b3,backgroundCube_frag:x3,cube_vert:M3,cube_frag:_3,depth_vert:y3,depth_frag:w3,distanceRGBA_vert:S3,distanceRGBA_frag:T3,equirect_vert:E3,equirect_frag:R3,linedashed_vert:A3,linedashed_frag:C3,meshbasic_vert:L3,meshbasic_frag:P3,meshlambert_vert:I3,meshlambert_frag:D3,meshmatcap_vert:k3,meshmatcap_frag:U3,meshnormal_vert:N3,meshnormal_frag:F3,meshphong_vert:O3,meshphong_frag:z3,meshphysical_vert:B3,meshphysical_frag:G3,meshtoon_vert:H3,meshtoon_frag:V3,points_vert:W3,points_frag:X3,shadow_vert:$3,shadow_frag:q3,sprite_vert:Y3,sprite_frag:j3},Tt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},wi={basic:{uniforms:Rn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Rn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Rn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Rn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Rn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Rn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Rn([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Rn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Rn([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Rn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Rn([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Rn([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Rn([Tt.lights,Tt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};wi.physical={uniforms:Rn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const so={r:0,b:0,g:0},ys=new ji,Z3=new Fe;function K3(n,t,e,i,s,r,a){const o=new ae(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function v(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function g(y){let x=!1;const E=v(y);E===null?u(o,l):E&&E.isColor&&(u(E,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const E=v(x);E&&(E.isCubeTexture||E.mapping===Xo)?(h===void 0&&(h=new je(new ks(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Er(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(x.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z3.makeRotationFromEuler(ys)),h.material.toneMapped=be.getTransfer(E.colorSpace)!==Ee,(d!==E||f!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=E,f=E.version,p=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new je(new Ki(2,2),new He({name:"BackgroundMaterial",uniforms:Er(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=be.getTransfer(E.colorSpace)!==Ee,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,x){y.getRGB(so,Kf(n)),i.buffers.color.setClear(so.r,so.g,so.b,x,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(o,l)},render:g,addToRenderList:m,dispose:_}}function Q3(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(b,S,C,T,L){let I=!1;const k=d(T,C,S);r!==k&&(r=k,c(r.object)),I=p(b,T,C,L),I&&v(b,T,C,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(b,S,C,T),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,S,C){const T=C.wireframe===!0;let L=i[b.id];L===void 0&&(L={},i[b.id]=L);let I=L[S.id];I===void 0&&(I={},L[S.id]=I);let k=I[T];return k===void 0&&(k=f(l()),I[T]=k),k}function f(b){const S=[],C=[],T=[];for(let L=0;L<e;L++)S[L]=0,C[L]=0,T[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:C,attributeDivisors:T,object:b,attributes:{},index:null}}function p(b,S,C,T){const L=r.attributes,I=S.attributes;let k=0;const O=C.getAttributes();for(const N in O)if(O[N].location>=0){const $=L[N];let it=I[N];if(it===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),$===void 0||$.attribute!==it||it&&$.data!==it.data)return!0;k++}return r.attributesNum!==k||r.index!==T}function v(b,S,C,T){const L={},I=S.attributes;let k=0;const O=C.getAttributes();for(const N in O)if(O[N].location>=0){let $=I[N];$===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&($=b.instanceColor));const it={};it.attribute=$,$&&$.data&&(it.data=$.data),L[N]=it,k++}r.attributes=L,r.attributesNum=k,r.index=T}function g(){const b=r.newAttributes;for(let S=0,C=b.length;S<C;S++)b[S]=0}function m(b){u(b,0)}function u(b,S){const C=r.newAttributes,T=r.enabledAttributes,L=r.attributeDivisors;C[b]=1,T[b]===0&&(n.enableVertexAttribArray(b),T[b]=1),L[b]!==S&&(n.vertexAttribDivisor(b,S),L[b]=S)}function _(){const b=r.newAttributes,S=r.enabledAttributes;for(let C=0,T=S.length;C<T;C++)S[C]!==b[C]&&(n.disableVertexAttribArray(C),S[C]=0)}function y(b,S,C,T,L,I,k){k===!0?n.vertexAttribIPointer(b,S,C,L,I):n.vertexAttribPointer(b,S,C,T,L,I)}function x(b,S,C,T){g();const L=T.attributes,I=C.getAttributes(),k=S.defaultAttributeValues;for(const O in I){const N=I[O];if(N.location>=0){let V=L[O];if(V===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),V!==void 0){const $=V.normalized,it=V.itemSize,dt=t.get(V);if(dt===void 0)continue;const Mt=dt.buffer,At=dt.type,J=dt.bytesPerElement,G=At===n.INT||At===n.UNSIGNED_INT||V.gpuType===T0;if(V.isInterleavedBufferAttribute){const Q=V.data,nt=Q.stride,pt=V.offset;if(Q.isInstancedInterleavedBuffer){for(let at=0;at<N.locationSize;at++)u(N.location+at,Q.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<N.locationSize;at++)m(N.location+at);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let at=0;at<N.locationSize;at++)y(N.location+at,it/N.locationSize,At,$,nt*J,(pt+it/N.locationSize*at)*J,G)}else{if(V.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)u(N.location+Q,V.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let Q=0;Q<N.locationSize;Q++)y(N.location+Q,it/N.locationSize,At,$,it*J,it/N.locationSize*Q*J,G)}}else if(k!==void 0){const $=k[O];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(N.location,$);break;case 3:n.vertexAttrib3fv(N.location,$);break;case 4:n.vertexAttrib4fv(N.location,$);break;default:n.vertexAttrib1fv(N.location,$)}}}}_()}function E(){w();for(const b in i){const S=i[b];for(const C in S){const T=S[C];for(const L in T)h(T[L].object),delete T[L];delete S[C]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const S=i[b.id];for(const C in S){const T=S[C];for(const L in T)h(T[L].object),delete T[L];delete S[C]}delete i[b.id]}function R(b){for(const S in i){const C=i[S];if(C[b.id]===void 0)continue;const T=C[b.id];for(const L in T)h(T[L].object),delete T[L];delete C[b.id]}}function w(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function J3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];e.update(p,i,1)}function l(c,h,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*f[g];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ii&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const w=R===Ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Yi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hi&&!w)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:A}}function ev(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Ts,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const _=r?0:i,y=_*4;let x=u.clippingState||null;l.value=x,x=h(v,f,y,p);for(let E=0;E!==y;++E)x[E]=e[E];u.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const u=p+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,x=p;y!==g;++y,x+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function nv(n){let t=new WeakMap;function e(a,o){return o===xc?a.mapping=wr:o===Mc&&(a.mapping=Sr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xc||o===Mc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Vm(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ur=4,Yh=[.125,.215,.35,.446,.526,.582],As=20,Ul=new du,jh=new ae;let Nl=null,Fl=0,Ol=0,zl=!1;const Es=(1+Math.sqrt(5))/2,sr=1/Es,Zh=[new B(-Es,sr,0),new B(Es,sr,0),new B(-sr,0,Es),new B(sr,0,Es),new B(0,Es,-sr),new B(0,Es,sr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],iv=new B;class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=iv}=r;Nl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Fl,Ol),this._renderer.xr.enabled=zl,t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ta,format:ii,colorSpace:Tr,depthBuffer:!1},s=Qh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sv(r)),this._blurMaterial=rv(r,t,e)}return s}_compileMaterial(t){const e=new je(this._lodPlanes[0],t);this._renderer.compile(e,Ul)}_sceneToCubeUV(t,e,i,s,r){const l=new fn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(jh),d.toneMapping=us,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new qo({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),m=new je(new ks,g);let u=!1;const _=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,u=!0):(g.color.copy(jh),u=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const E=this._cubeSize;ro(s,x*E,y>2?E:0,E,E),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===wr||t.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ro(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ul)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zh[(s-r-1)%Zh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new je(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*As-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);const u=[];let _=0;for(let R=0;R<As;++R){const w=R/g,M=Math.exp(-w*w/2);u.push(M),R===0?_+=M:R<m&&(_+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-i;const x=this._sizeLods[s],E=3*x*(s>y-ur?s-y+ur:0),A=4*(this._cubeSize-x);ro(e,E,A,3*x,2*x),l.setRenderTarget(e),l.render(d,Ul)}}function sv(n){const t=[],e=[],i=[];let s=n;const r=n-ur+1+Yh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ur?l=Yh[a-n+ur-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,v=6,g=3,m=2,u=1,_=new Float32Array(g*v*p),y=new Float32Array(m*v*p),x=new Float32Array(u*v*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,w=A>2?0:-1,M=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];_.set(M,g*v*A),y.set(f,m*v*A);const b=[A,A,A,A,A,A];x.set(b,u*v*A)}const E=new De;E.setAttribute("position",new pn(_,g)),E.setAttribute("uv",new pn(y,m)),E.setAttribute("faceIndex",new pn(x,u)),t.push(E),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qh(n,t,e){const i=new ci(n,t,e);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ro(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rv(n,t,e){const i=new Float32Array(As),s=new B(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:B0(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Jh(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:B0(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function td(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:B0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function B0(){return`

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
	`}function av(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===xc||l===Mc,h=l===wr||l===Sr;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Kh(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Kh(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ov(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&xa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lv(n,t,e,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,v=d.attributes.position;let g=0;if(p!==null){const _=p.array;g=p.version;for(let y=0,x=_.length;y<x;y+=3){const E=_[y+0],A=_[y+1],R=_[y+2];f.push(E,A,A,R,R,E)}}else if(v!==void 0){const _=v.array;g=v.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const E=y+0,A=y+1,R=y+2;f.push(E,A,A,R,R,E)}}else return;const m=new(Wf(f)?Zf:jf)(f,1);m.version=g;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function cv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,v){v!==0&&(n.drawElementsInstanced(i,p,r,f*a,v),e.update(p,i,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,v);let m=0;for(let u=0;u<v;u++)m+=p[u];e.update(m,i,1)}function d(f,p,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,g,0,v);let u=0;for(let _=0;_<v;_++)u+=p[_]*g[_];e.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function hv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dv(n,t,e){const i=new WeakMap,s=new Ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let b=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;v===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let E=o.attributes.position.count*x,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const R=new Float32Array(E*A*4*d),w=new Xf(R,E,A,d);w.type=Hi,w.needsUpdate=!0;const M=x*4;for(let S=0;S<d;S++){const C=u[S],T=_[S],L=y[S],I=E*A*4*S;for(let k=0;k<C.count;k++){const O=k*M;v===!0&&(s.fromBufferAttribute(C,k),R[I+O+0]=s.x,R[I+O+1]=s.y,R[I+O+2]=s.z,R[I+O+3]=0),g===!0&&(s.fromBufferAttribute(T,k),R[I+O+4]=s.x,R[I+O+5]=s.y,R[I+O+6]=s.z,R[I+O+7]=0),m===!0&&(s.fromBufferAttribute(L,k),R[I+O+8]=s.x,R[I+O+9]=s.y,R[I+O+10]=s.z,R[I+O+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new It(E,A)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function fv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const uu=new un,ed=new ru(1,1),pu=new Xf,mu=new Em,gu=new Jf,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Lr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zo(n,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function mv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function vv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),cn(e,i)}}function bv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;rd.set(i),n.uniformMatrix3fv(this.addr,!1,rd),cn(e,i)}}function xv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;sd.set(i),n.uniformMatrix4fv(this.addr,!1,sd),cn(e,i)}}function Mv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function Sv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function Ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function Rv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function Av(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ed.compareFunction=Vf,r=ed):r=uu,e.setTexture2D(t||r,s)}function Cv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mu,s)}function Lv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gu,s)}function Pv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pu,s)}function Iv(n){switch(n){case 5126:return uv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return vv;case 35675:return bv;case 35676:return xv;case 5124:case 35670:return Mv;case 35667:case 35671:return _v;case 35668:case 35672:return yv;case 35669:case 35673:return wv;case 5125:return Sv;case 36294:return Tv;case 36295:return Ev;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(n,t){n.uniform1fv(this.addr,t)}function kv(n,t){const e=Lr(t,this.size,2);n.uniform2fv(this.addr,e)}function Uv(n,t){const e=Lr(t,this.size,3);n.uniform3fv(this.addr,e)}function Nv(n,t){const e=Lr(t,this.size,4);n.uniform4fv(this.addr,e)}function Fv(n,t){const e=Lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ov(n,t){const e=Lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zv(n,t){const e=Lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bv(n,t){n.uniform1iv(this.addr,t)}function Gv(n,t){n.uniform2iv(this.addr,t)}function Hv(n,t){n.uniform3iv(this.addr,t)}function Vv(n,t){n.uniform4iv(this.addr,t)}function Wv(n,t){n.uniform1uiv(this.addr,t)}function Xv(n,t){n.uniform2uiv(this.addr,t)}function $v(n,t){n.uniform3uiv(this.addr,t)}function qv(n,t){n.uniform4uiv(this.addr,t)}function Yv(n,t,e){const i=this.cache,s=t.length,r=Zo(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||uu,r[a])}function jv(n,t,e){const i=this.cache,s=t.length,r=Zo(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,r[a])}function Zv(n,t,e){const i=this.cache,s=t.length,r=Zo(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gu,r[a])}function Kv(n,t,e){const i=this.cache,s=t.length,r=Zo(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,r[a])}function Qv(n){switch(n){case 5126:return Dv;case 35664:return kv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return zv;case 5124:case 35670:return Bv;case 35667:case 35671:return Gv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return $v;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Kv}}class Jv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}}class t4{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}}class e4{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function od(n,t){n.seq.push(t),n.map[t.id]=t}function n4(n,t,e){const i=n.name,s=i.length;for(Bl.lastIndex=0;;){const r=Bl.exec(i),a=Bl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new Jv(o,n,t):new t4(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new e4(o),od(e,d)),e=d}}}class bo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);n4(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function ld(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const i4=37297;let s4=0;function r4(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const cd=new re;function a4(n){be._getMatrix(cd,be.workingColorSpace,n);const t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r4(n.getShaderSource(t),o)}else return r}function o4(n,t){const e=a4(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l4(n,t){let e;switch(t){case z1:e="Linear";break;case B1:e="Reinhard";break;case G1:e="Cineon";break;case H1:e="ACESFilmic";break;case W1:e="AgX";break;case X1:e="Neutral";break;case V1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ao=new B;function c4(){be.getLuminanceCoefficients(ao);const n=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function d4(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f4(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Kr(n){return n!==""}function dd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(u4,m4)}const p4=new Map;function m4(n,t){let e=le[t];if(e===void 0){const i=p4.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}const g4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(g4,v4)}function v4(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function b4(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===b1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function x4(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Sr:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M4(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function _4(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case If:t="ENVMAP_BLENDING_MULTIPLY";break;case F1:t="ENVMAP_BLENDING_MIX";break;case O1:t="ENVMAP_BLENDING_ADD";break}return t}function y4(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function w4(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=b4(e),c=x4(e),h=M4(e),d=_4(e),f=y4(e),p=h4(e),v=d4(r),g=s.createProgram();let m,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Kr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Kr).join(`
`),u.length>0&&(u+=`
`)):(m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),u=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?le.tonemapping_pars_fragment:"",e.toneMapping!==us?l4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,o4("linearToOutputTexel",e.outputColorSpace),c4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Kc(a),a=dd(a,e),a=fd(a,e),o=Kc(o),o=dd(o,e),o=fd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=_+m+a,x=_+u+o,E=ld(s,s.VERTEX_SHADER,y),A=ld(s,s.FRAGMENT_SHADER,x);s.attachShader(g,E),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(S){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",T=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(A)||"",I=C.trim(),k=T.trim(),O=L.trim();let N=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,A);else{const $=hd(s,E,"vertex"),it=hd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+$+`
`+it)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||O==="")&&(V=!1);V&&(S.diagnostics={runnable:N,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:u}})}s.deleteShader(E),s.deleteShader(A),w=new bo(s,g),M=f4(s,g)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,i4)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s4++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}let S4=0;class T4{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new E4(t),e.set(t,i)),i}}class E4{constructor(t){this.id=S4++,this.code=t,this.usedTimes=0}}function R4(n,t,e,i,s,r,a){const o=new qf,l=new T4,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,S,C,T){const L=C.fog,I=T.geometry,k=M.isMeshStandardMaterial?C.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),N=O&&O.mapping===Xo?O.image.height:null,V=v[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=$!==void 0?$.length:0;let dt=0;I.morphAttributes.position!==void 0&&(dt=1),I.morphAttributes.normal!==void 0&&(dt=2),I.morphAttributes.color!==void 0&&(dt=3);let Mt,At,J,G;if(V){const Me=wi[V];Mt=Me.vertexShader,At=Me.fragmentShader}else Mt=M.vertexShader,At=M.fragmentShader,l.update(M),J=l.getVertexShaderID(M),G=l.getFragmentShaderID(M);const Q=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),pt=T.isInstancedMesh===!0,at=T.isBatchedMesh===!0,Et=!!M.map,se=!!M.matcap,z=!!O,ie=!!M.aoMap,Kt=!!M.lightMap,Bt=!!M.bumpMap,K=!!M.normalMap,St=!!M.displacementMap,ht=!!M.emissiveMap,Ct=!!M.metalnessMap,te=!!M.roughnessMap,Ut=M.anisotropy>0,F=M.clearcoat>0,D=M.dispersion>0,j=M.iridescence>0,ot=M.sheen>0,lt=M.transmission>0,tt=Ut&&!!M.anisotropyMap,Pt=F&&!!M.clearcoatMap,vt=F&&!!M.clearcoatNormalMap,Ft=F&&!!M.clearcoatRoughnessMap,Vt=j&&!!M.iridescenceMap,mt=j&&!!M.iridescenceThicknessMap,Rt=ot&&!!M.sheenColorMap,jt=ot&&!!M.sheenRoughnessMap,Gt=!!M.specularMap,_t=!!M.specularColorMap,Wt=!!M.specularIntensityMap,W=lt&&!!M.transmissionMap,gt=lt&&!!M.thicknessMap,wt=!!M.gradientMap,Dt=!!M.alphaMap,bt=M.alphaTest>0,ft=!!M.alphaHash,Ht=!!M.extensions;let ne=us;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ne=n.toneMapping);const ke={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Mt,fragmentShader:At,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:at,batchingColor:at&&T._colorsTexture!==null,instancing:pt,instancingColor:pt&&T.instanceColor!==null,instancingMorph:pt&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Tr,alphaToCoverage:!!M.alphaToCoverage,map:Et,matcap:se,envMap:z,envMapMode:z&&O.mapping,envMapCubeUVHeight:N,aoMap:ie,lightMap:Kt,bumpMap:Bt,normalMap:K,displacementMap:f&&St,emissiveMap:ht,normalMapObjectSpace:K&&M.normalMapType===j1,normalMapTangentSpace:K&&M.normalMapType===Hf,metalnessMap:Ct,roughnessMap:te,anisotropy:Ut,anisotropyMap:tt,clearcoat:F,clearcoatMap:Pt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ft,dispersion:D,iridescence:j,iridescenceMap:Vt,iridescenceThicknessMap:mt,sheen:ot,sheenColorMap:Rt,sheenRoughnessMap:jt,specularMap:Gt,specularColorMap:_t,specularIntensityMap:Wt,transmission:lt,transmissionMap:W,thicknessMap:gt,gradientMap:wt,opaque:M.transparent===!1&&M.blending===mr&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:bt,alphaHash:ft,combine:M.combine,mapUv:Et&&g(M.map.channel),aoMapUv:ie&&g(M.aoMap.channel),lightMapUv:Kt&&g(M.lightMap.channel),bumpMapUv:Bt&&g(M.bumpMap.channel),normalMapUv:K&&g(M.normalMap.channel),displacementMapUv:St&&g(M.displacementMap.channel),emissiveMapUv:ht&&g(M.emissiveMap.channel),metalnessMapUv:Ct&&g(M.metalnessMap.channel),roughnessMapUv:te&&g(M.roughnessMap.channel),anisotropyMapUv:tt&&g(M.anisotropyMap.channel),clearcoatMapUv:Pt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:jt&&g(M.sheenRoughnessMap.channel),specularMapUv:Gt&&g(M.specularMap.channel),specularColorMapUv:_t&&g(M.specularColorMap.channel),specularIntensityMapUv:Wt&&g(M.specularIntensityMap.channel),transmissionMapUv:W&&g(M.transmissionMap.channel),thicknessMapUv:gt&&g(M.thicknessMap.channel),alphaMapUv:Dt&&g(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(K||Ut),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(Et||Dt),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:nt,skinning:T.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Et&&M.map.isVideoTexture===!0&&be.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:ht&&M.emissiveMap.isVideoTexture===!0&&be.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===Un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ht&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&M.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function u(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const S in M.defines)b.push(S),b.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(_(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const b=v[M.type];let S;if(b){const C=wi[b];S=zm.clone(C.uniforms)}else S=M.uniforms;return S}function E(M,b){let S;for(let C=0,T=h.length;C<T;C++){const L=h[C];if(L.cacheKey===b){S=L,++S.usedTimes;break}}return S===void 0&&(S=new w4(n,b,M,r),h.push(S)),S}function A(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:w}}function A4(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function C4(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function md(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,p,v,g,m){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=g,u.group=m),t++,u}function o(d,f,p,v,g,m){const u=a(d,f,p,v,g,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,v,g,m){const u=a(d,f,p,v,g,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||C4),i.length>1&&i.sort(f||md),s.length>1&&s.sort(f||md)}function h(){for(let d=t,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function L4(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new gd,n.set(i,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function P4(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function I4(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let D4=0;function k4(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U4(n){const t=new P4,e=I4(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new Fe,a=new Fe;function o(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,v=0,g=0,m=0,u=0,_=0,y=0,x=0,E=0,A=0,R=0;c.sort(k4);for(let M=0,b=c.length;M<b;M++){const S=c[M],C=S.color,T=S.intensity,L=S.distance,I=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=C.r*T,d+=C.g*T,f+=C.b*T;else if(S.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(S.sh.coefficients[k],T);R++}else if(S.isDirectionalLight){const k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const O=S.shadow,N=e.get(S);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=S.shadow.matrix,_++}i.directional[p]=k,p++}else if(S.isSpotLight){const k=t.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(C).multiplyScalar(T),k.distance=L,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,i.spot[g]=k;const O=S.shadow;if(S.map&&(i.spotLightMap[E]=S.map,E++,O.updateMatrices(S),S.castShadow&&A++),i.spotLightMatrix[g]=O.matrix,S.castShadow){const N=e.get(S);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=I,x++}g++}else if(S.isRectAreaLight){const k=t.get(S);k.color.copy(C).multiplyScalar(T),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=k,m++}else if(S.isPointLight){const k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){const O=S.shadow,N=e.get(S);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,i.pointShadow[v]=N,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=S.shadow.matrix,y++}i.point[v]=k,v++}else if(S.isHemisphereLight){const k=t.get(S);k.skyColor.copy(S.color).multiplyScalar(T),k.groundColor.copy(S.groundColor).multiplyScalar(T),i.hemi[u]=k,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==p||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==u||w.numDirectionalShadows!==_||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==E||w.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,w.directionalLength=p,w.pointLength=v,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=u,w.numDirectionalShadows=_,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=E,w.numLightProbes=R,i.version=D4++)}function l(c,h){let d=0,f=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){const y=c[u];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function vd(n){const t=new U4(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function N4(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new vd(n),t.set(s,[o])):r>=a.length?(o=new vd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const F4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O4=`uniform sampler2D shadow_pass;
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
}`;function z4(n,t,e){let i=new nu;const s=new It,r=new It,a=new Ue,o=new h2({depthPacking:Y1}),l=new d2,c={},h=e.maxTextureSize,d={[ms]:Un,[Un]:ms,[xn]:xn},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:F4,fragmentShader:O4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new De;v.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new je(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pf;let u=this.type;this.render=function(A,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),C=n.state;C.setBlending(fs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const T=u!==Fi&&this.type===Fi,L=u===Fi&&this.type!==Fi;for(let I=0,k=A.length;I<k;I++){const O=A[I],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const V=N.getFrameExtents();if(s.multiply(V),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y)),N.map===null||T===!0||L===!0){const it=this.type!==Fi?{minFilter:Xn,magFilter:Xn}:{};N.map!==null&&N.map.dispose(),N.map=new ci(s.x,s.y,it),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const $=N.getViewportCount();for(let it=0;it<$;it++){const dt=N.getViewport(it);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),C.viewport(a),N.updateMatrices(O,it),i=N.getFrustum(),x(R,w,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===Fi&&_(N,w),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,S)};function _(A,R){const w=t.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ci(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,w,f,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,w,p,g,null)}function y(A,R,w,M){let b=null;const S=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)b=S;else if(b=w.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const C=b.uuid,T=R.uuid;let L=c[C];L===void 0&&(L={},c[C]=L);let I=L[T];I===void 0&&(I=b.clone(),L[T]=I,R.addEventListener("dispose",E)),b=I}if(b.visible=R.visible,b.wireframe=R.wireframe,M===Fi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const C=n.properties.get(b);C.light=w}return b}function x(A,R,w,M,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const T=t.update(A),L=A.material;if(Array.isArray(L)){const I=T.groups;for(let k=0,O=I.length;k<O;k++){const N=I[k],V=L[N.materialIndex];if(V&&V.visible){const $=y(A,V,M,b);A.onBeforeShadow(n,A,R,w,T,$,N),n.renderBufferDirect(w,null,T,$,A,N),A.onAfterShadow(n,A,R,w,T,$,N)}}}else if(L.visible){const I=y(A,L,M,b);A.onBeforeShadow(n,A,R,w,T,I,null),n.renderBufferDirect(w,null,T,I,A,null),A.onAfterShadow(n,A,R,w,T,I,null)}}const C=A.children;for(let T=0,L=C.length;T<L;T++)x(C[T],R,w,M,b)}function E(A){A.target.removeEventListener("dispose",E);for(const w in c){const M=c[w],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const B4={[fc]:uc,[pc]:vc,[mc]:bc,[yr]:gc,[uc]:fc,[vc]:pc,[bc]:mc,[gc]:yr};function G4(n,t){function e(){let W=!1;const gt=new Ue;let wt=null;const Dt=new Ue(0,0,0,0);return{setMask:function(bt){wt!==bt&&!W&&(n.colorMask(bt,bt,bt,bt),wt=bt)},setLocked:function(bt){W=bt},setClear:function(bt,ft,Ht,ne,ke){ke===!0&&(bt*=ne,ft*=ne,Ht*=ne),gt.set(bt,ft,Ht,ne),Dt.equals(gt)===!1&&(n.clearColor(bt,ft,Ht,ne),Dt.copy(gt))},reset:function(){W=!1,wt=null,Dt.set(-1,0,0,0)}}}function i(){let W=!1,gt=!1,wt=null,Dt=null,bt=null;return{setReversed:function(ft){if(gt!==ft){const Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),gt=ft;const ne=bt;bt=null,this.setClear(ne)}},getReversed:function(){return gt},setTest:function(ft){ft?Q(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(ft){wt!==ft&&!W&&(n.depthMask(ft),wt=ft)},setFunc:function(ft){if(gt&&(ft=B4[ft]),Dt!==ft){switch(ft){case fc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case pc:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case mc:n.depthFunc(n.EQUAL);break;case gc:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=ft}},setLocked:function(ft){W=ft},setClear:function(ft){bt!==ft&&(gt&&(ft=1-ft),n.clearDepth(ft),bt=ft)},reset:function(){W=!1,wt=null,Dt=null,bt=null,gt=!1}}}function s(){let W=!1,gt=null,wt=null,Dt=null,bt=null,ft=null,Ht=null,ne=null,ke=null;return{setTest:function(Me){W||(Me?Q(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Me){gt!==Me&&!W&&(n.stencilMask(Me),gt=Me)},setFunc:function(Me,Ci,_i){(wt!==Me||Dt!==Ci||bt!==_i)&&(n.stencilFunc(Me,Ci,_i),wt=Me,Dt=Ci,bt=_i)},setOp:function(Me,Ci,_i){(ft!==Me||Ht!==Ci||ne!==_i)&&(n.stencilOp(Me,Ci,_i),ft=Me,Ht=Ci,ne=_i)},setLocked:function(Me){W=Me},setClear:function(Me){ke!==Me&&(n.clearStencil(Me),ke=Me)},reset:function(){W=!1,gt=null,wt=null,Dt=null,bt=null,ft=null,Ht=null,ne=null,ke=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,u=null,_=null,y=null,x=null,E=null,A=null,R=new ae(0,0,0),w=0,M=!1,b=null,S=null,C=null,T=null,L=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,O=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=O>=2);let V=null,$={};const it=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),Mt=new Ue().fromArray(it),At=new Ue().fromArray(dt);function J(W,gt,wt,Dt){const bt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(W,ft),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<wt;Ht++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(gt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return ft}const G={};G[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(yr),Bt(!1),K(bh),Q(n.CULL_FACE),ie(fs);function Q(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function nt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function pt(W,gt){return d[W]!==gt?(n.bindFramebuffer(W,gt),d[W]=gt,W===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=gt),W===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function at(W,gt){let wt=p,Dt=!1;if(W){wt=f.get(gt),wt===void 0&&(wt=[],f.set(gt,wt));const bt=W.textures;if(wt.length!==bt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ht=bt.length;ft<Ht;ft++)wt[ft]=n.COLOR_ATTACHMENT0+ft;wt.length=bt.length,Dt=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(wt)}function Et(W){return v!==W?(n.useProgram(W),v=W,!0):!1}const se={[Rs]:n.FUNC_ADD,[M1]:n.FUNC_SUBTRACT,[_1]:n.FUNC_REVERSE_SUBTRACT};se[y1]=n.MIN,se[w1]=n.MAX;const z={[S1]:n.ZERO,[T1]:n.ONE,[E1]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[I1]:n.SRC_ALPHA_SATURATE,[L1]:n.DST_COLOR,[A1]:n.DST_ALPHA,[R1]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[P1]:n.ONE_MINUS_DST_COLOR,[C1]:n.ONE_MINUS_DST_ALPHA,[D1]:n.CONSTANT_COLOR,[k1]:n.ONE_MINUS_CONSTANT_COLOR,[U1]:n.CONSTANT_ALPHA,[N1]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(W,gt,wt,Dt,bt,ft,Ht,ne,ke,Me){if(W===fs){g===!0&&(nt(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),W!==x1){if(W!==m||Me!==M){if((u!==Rs||x!==Rs)&&(n.blendEquation(n.FUNC_ADD),u=Rs,x=Rs),Me)switch(W){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFunc(n.ONE,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,y=null,E=null,A=null,R.set(0,0,0),w=0,m=W,M=Me}return}bt=bt||gt,ft=ft||wt,Ht=Ht||Dt,(gt!==u||bt!==x)&&(n.blendEquationSeparate(se[gt],se[bt]),u=gt,x=bt),(wt!==_||Dt!==y||ft!==E||Ht!==A)&&(n.blendFuncSeparate(z[wt],z[Dt],z[ft],z[Ht]),_=wt,y=Dt,E=ft,A=Ht),(ne.equals(R)===!1||ke!==w)&&(n.blendColor(ne.r,ne.g,ne.b,ke),R.copy(ne),w=ke),m=W,M=!1}function Kt(W,gt){W.side===xn?nt(n.CULL_FACE):Q(n.CULL_FACE);let wt=W.side===Un;gt&&(wt=!wt),Bt(wt),W.blending===mr&&W.transparent===!1?ie(fs):ie(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);const Dt=W.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ht(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(W){b!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),b=W)}function K(W){W!==g1?(Q(n.CULL_FACE),W!==S&&(W===bh?n.cullFace(n.BACK):W===v1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),S=W}function St(W){W!==C&&(k&&n.lineWidth(W),C=W)}function ht(W,gt,wt){W?(Q(n.POLYGON_OFFSET_FILL),(T!==gt||L!==wt)&&(n.polygonOffset(gt,wt),T=gt,L=wt)):nt(n.POLYGON_OFFSET_FILL)}function Ct(W){W?Q(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function te(W){W===void 0&&(W=n.TEXTURE0+I-1),V!==W&&(n.activeTexture(W),V=W)}function Ut(W,gt,wt){wt===void 0&&(V===null?wt=n.TEXTURE0+I-1:wt=V);let Dt=$[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},$[wt]=Dt),(Dt.type!==W||Dt.texture!==gt)&&(V!==wt&&(n.activeTexture(wt),V=wt),n.bindTexture(W,gt||G[W]),Dt.type=W,Dt.texture=gt)}function F(){const W=$[V];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Vt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function mt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(W){Mt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Mt.copy(W))}function jt(W){At.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),At.copy(W))}function Gt(W,gt){let wt=c.get(gt);wt===void 0&&(wt=new WeakMap,c.set(gt,wt));let Dt=wt.get(W);Dt===void 0&&(Dt=n.getUniformBlockIndex(gt,W.name),wt.set(W,Dt))}function _t(W,gt){const Dt=c.get(gt).get(W);l.get(gt)!==Dt&&(n.uniformBlockBinding(gt,Dt,W.__bindingPointIndex),l.set(gt,Dt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,$={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,u=null,_=null,y=null,x=null,E=null,A=null,R=new ae(0,0,0),w=0,M=!1,b=null,S=null,C=null,T=null,L=null,Mt.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:nt,bindFramebuffer:pt,drawBuffers:at,useProgram:Et,setBlending:ie,setMaterial:Kt,setFlipSided:Bt,setCullFace:K,setLineWidth:St,setPolygonOffset:ht,setScissorTest:Ct,activeTexture:te,bindTexture:Ut,unbindTexture:F,compressedTexImage2D:D,compressedTexImage3D:j,texImage2D:Vt,texImage3D:mt,updateUBOMapping:Gt,uniformBlockBinding:_t,texStorage2D:vt,texStorage3D:Ft,texSubImage2D:ot,texSubImage3D:lt,compressedTexSubImage2D:tt,compressedTexSubImage3D:Pt,scissor:Rt,viewport:jt,reset:Wt}}function H4(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,D){return p?new OffscreenCanvas(F,D):ba("canvas")}function g(F,D,j){let ot=1;const lt=Ut(F);if((lt.width>j||lt.height>j)&&(ot=j/Math.max(lt.width,lt.height)),ot<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const tt=Math.floor(ot*lt.width),Pt=Math.floor(ot*lt.height);d===void 0&&(d=v(tt,Pt));const vt=D?v(tt,Pt):d;return vt.width=tt,vt.height=Pt,vt.getContext("2d").drawImage(F,0,0,tt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+tt+"x"+Pt+")."),vt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),F;return F}function m(F){return F.generateMipmaps}function u(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,D,j,ot,lt=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let tt=D;if(D===n.RED&&(j===n.FLOAT&&(tt=n.R32F),j===n.HALF_FLOAT&&(tt=n.R16F),j===n.UNSIGNED_BYTE&&(tt=n.R8)),D===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(tt=n.R8UI),j===n.UNSIGNED_SHORT&&(tt=n.R16UI),j===n.UNSIGNED_INT&&(tt=n.R32UI),j===n.BYTE&&(tt=n.R8I),j===n.SHORT&&(tt=n.R16I),j===n.INT&&(tt=n.R32I)),D===n.RG&&(j===n.FLOAT&&(tt=n.RG32F),j===n.HALF_FLOAT&&(tt=n.RG16F),j===n.UNSIGNED_BYTE&&(tt=n.RG8)),D===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(tt=n.RG8UI),j===n.UNSIGNED_SHORT&&(tt=n.RG16UI),j===n.UNSIGNED_INT&&(tt=n.RG32UI),j===n.BYTE&&(tt=n.RG8I),j===n.SHORT&&(tt=n.RG16I),j===n.INT&&(tt=n.RG32I)),D===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),j===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),j===n.UNSIGNED_INT&&(tt=n.RGB32UI),j===n.BYTE&&(tt=n.RGB8I),j===n.SHORT&&(tt=n.RGB16I),j===n.INT&&(tt=n.RGB32I)),D===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),j===n.UNSIGNED_INT&&(tt=n.RGBA32UI),j===n.BYTE&&(tt=n.RGBA8I),j===n.SHORT&&(tt=n.RGBA16I),j===n.INT&&(tt=n.RGBA32I)),D===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),D===n.RGBA){const Pt=lt?Po:be.getTransfer(ot);j===n.FLOAT&&(tt=n.RGBA32F),j===n.HALF_FLOAT&&(tt=n.RGBA16F),j===n.UNSIGNED_BYTE&&(tt=Pt===Ee?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(F,D){let j;return F?D===null||D===Is||D===pa?j=n.DEPTH24_STENCIL8:D===Hi?j=n.DEPTH32F_STENCIL8:D===ua&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Is||D===pa?j=n.DEPTH_COMPONENT24:D===Hi?j=n.DEPTH_COMPONENT32F:D===ua&&(j=n.DEPTH_COMPONENT16),j}function E(F,D){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Xn&&F.minFilter!==ni?Math.log2(Math.max(D.width,D.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?D.mipmaps.length:1}function A(F){const D=F.target;D.removeEventListener("dispose",A),w(D),D.isVideoTexture&&h.delete(D)}function R(F){const D=F.target;D.removeEventListener("dispose",R),b(D)}function w(F){const D=i.get(F);if(D.__webglInit===void 0)return;const j=F.source,ot=f.get(j);if(ot){const lt=ot[D.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(F),Object.keys(ot).length===0&&f.delete(j)}i.remove(F)}function M(F){const D=i.get(F);n.deleteTexture(D.__webglTexture);const j=F.source,ot=f.get(j);delete ot[D.__cacheKey],a.memory.textures--}function b(F){const D=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(D.__webglFramebuffer[ot]))for(let lt=0;lt<D.__webglFramebuffer[ot].length;lt++)n.deleteFramebuffer(D.__webglFramebuffer[ot][lt]);else n.deleteFramebuffer(D.__webglFramebuffer[ot]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[ot])}else{if(Array.isArray(D.__webglFramebuffer))for(let ot=0;ot<D.__webglFramebuffer.length;ot++)n.deleteFramebuffer(D.__webglFramebuffer[ot]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ot=0;ot<D.__webglColorRenderbuffer.length;ot++)D.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[ot]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const j=F.textures;for(let ot=0,lt=j.length;ot<lt;ot++){const tt=i.get(j[ot]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(j[ot])}i.remove(F)}let S=0;function C(){S=0}function T(){const F=S;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),S+=1,F}function L(F){const D=[];return D.push(F.wrapS),D.push(F.wrapT),D.push(F.wrapR||0),D.push(F.magFilter),D.push(F.minFilter),D.push(F.anisotropy),D.push(F.internalFormat),D.push(F.format),D.push(F.type),D.push(F.generateMipmaps),D.push(F.premultiplyAlpha),D.push(F.flipY),D.push(F.unpackAlignment),D.push(F.colorSpace),D.join()}function I(F,D){const j=i.get(F);if(F.isVideoTexture&&Ct(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){const ot=F.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,F,D);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+D)}function k(F,D){const j=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){G(j,F,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+D)}function O(F,D){const j=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){G(j,F,D);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+D)}function N(F,D){const j=i.get(F);if(F.version>0&&j.__version!==F.version){Q(j,F,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+D)}const V={[Fn]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},$={[Xn]:n.NEAREST,[$1]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},it={[Z1]:n.NEVER,[nm]:n.ALWAYS,[K1]:n.LESS,[Vf]:n.LEQUAL,[Q1]:n.EQUAL,[em]:n.GEQUAL,[J1]:n.GREATER,[tm]:n.NOTEQUAL};function dt(F,D){if(D.type===Hi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===ni||D.magFilter===ol||D.magFilter===ka||D.magFilter===Gi||D.minFilter===ni||D.minFilter===ol||D.minFilter===ka||D.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,V[D.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,V[D.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,V[D.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,$[D.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,$[D.minFilter]),D.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,it[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Xn||D.minFilter!==ka&&D.minFilter!==Gi||D.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function Mt(F,D){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,D.addEventListener("dispose",A));const ot=D.source;let lt=f.get(ot);lt===void 0&&(lt={},f.set(ot,lt));const tt=L(D);if(tt!==F.__cacheKey){lt[tt]===void 0&&(lt[tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),lt[tt].usedTimes++;const Pt=lt[F.__cacheKey];Pt!==void 0&&(lt[F.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(D)),F.__cacheKey=tt,F.__webglTexture=lt[tt].texture}return j}function At(F,D,j){return Math.floor(Math.floor(F/j)/D)}function J(F,D,j,ot){const tt=F.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,j,ot,D.data);else{tt.sort((mt,Rt)=>mt.start-Rt.start);let Pt=0;for(let mt=1;mt<tt.length;mt++){const Rt=tt[Pt],jt=tt[mt],Gt=Rt.start+Rt.count,_t=At(jt.start,D.width,4),Wt=At(Rt.start,D.width,4);jt.start<=Gt+1&&_t===Wt&&At(jt.start+jt.count-1,D.width,4)===_t?Rt.count=Math.max(Rt.count,jt.start+jt.count-Rt.start):(++Pt,tt[Pt]=jt)}tt.length=Pt+1;const vt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),Vt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let mt=0,Rt=tt.length;mt<Rt;mt++){const jt=tt[mt],Gt=Math.floor(jt.start/4),_t=Math.ceil(jt.count/4),Wt=Gt%D.width,W=Math.floor(Gt/D.width),gt=_t,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,Wt,W,gt,wt,j,ot,D.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,vt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,Vt)}}function G(F,D,j){let ot=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ot=n.TEXTURE_3D);const lt=Mt(F,D),tt=D.source;e.bindTexture(ot,F.__webglTexture,n.TEXTURE0+j);const Pt=i.get(tt);if(tt.version!==Pt.__version||lt===!0){e.activeTexture(n.TEXTURE0+j);const vt=be.getPrimaries(be.workingColorSpace),Ft=D.colorSpace===ls?null:be.getPrimaries(D.colorSpace),Vt=D.colorSpace===ls||vt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let mt=g(D.image,!1,s.maxTextureSize);mt=te(D,mt);const Rt=r.convert(D.format,D.colorSpace),jt=r.convert(D.type);let Gt=y(D.internalFormat,Rt,jt,D.colorSpace,D.isVideoTexture);dt(ot,D);let _t;const Wt=D.mipmaps,W=D.isVideoTexture!==!0,gt=Pt.__version===void 0||lt===!0,wt=tt.dataReady,Dt=E(D,mt);if(D.isDepthTexture)Gt=x(D.format===ga,D.type),gt&&(W?e.texStorage2D(n.TEXTURE_2D,1,Gt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,Rt,jt,null));else if(D.isDataTexture)if(Wt.length>0){W&&gt&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,Wt[0].width,Wt[0].height);for(let bt=0,ft=Wt.length;bt<ft;bt++)_t=Wt[bt],W?wt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,_t.width,_t.height,Rt,jt,_t.data):e.texImage2D(n.TEXTURE_2D,bt,Gt,_t.width,_t.height,0,Rt,jt,_t.data);D.generateMipmaps=!1}else W?(gt&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,mt.width,mt.height),wt&&J(D,mt,Rt,jt)):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,Rt,jt,mt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){W&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Gt,Wt[0].width,Wt[0].height,mt.depth);for(let bt=0,ft=Wt.length;bt<ft;bt++)if(_t=Wt[bt],D.format!==ii)if(Rt!==null)if(W){if(wt)if(D.layerUpdates.size>0){const Ht=qh(_t.width,_t.height,D.format,D.type);for(const ne of D.layerUpdates){const ke=_t.data.subarray(ne*Ht/_t.data.BYTES_PER_ELEMENT,(ne+1)*Ht/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,ne,_t.width,_t.height,1,Rt,ke)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,_t.width,_t.height,mt.depth,Rt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,Gt,_t.width,_t.height,mt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,_t.width,_t.height,mt.depth,Rt,jt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,Gt,_t.width,_t.height,mt.depth,0,Rt,jt,_t.data)}else{W&&gt&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,Wt[0].width,Wt[0].height);for(let bt=0,ft=Wt.length;bt<ft;bt++)_t=Wt[bt],D.format!==ii?Rt!==null?W?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,_t.width,_t.height,Rt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,Gt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?wt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,_t.width,_t.height,Rt,jt,_t.data):e.texImage2D(n.TEXTURE_2D,bt,Gt,_t.width,_t.height,0,Rt,jt,_t.data)}else if(D.isDataArrayTexture)if(W){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Gt,mt.width,mt.height,mt.depth),wt)if(D.layerUpdates.size>0){const bt=qh(mt.width,mt.height,D.format,D.type);for(const ft of D.layerUpdates){const Ht=mt.data.subarray(ft*bt/mt.data.BYTES_PER_ELEMENT,(ft+1)*bt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,mt.width,mt.height,1,Rt,jt,Ht)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Rt,jt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,mt.width,mt.height,mt.depth,0,Rt,jt,mt.data);else if(D.isData3DTexture)W?(gt&&e.texStorage3D(n.TEXTURE_3D,Dt,Gt,mt.width,mt.height,mt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Rt,jt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,mt.width,mt.height,mt.depth,0,Rt,jt,mt.data);else if(D.isFramebufferTexture){if(gt)if(W)e.texStorage2D(n.TEXTURE_2D,Dt,Gt,mt.width,mt.height);else{let bt=mt.width,ft=mt.height;for(let Ht=0;Ht<Dt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,Gt,bt,ft,0,Rt,jt,null),bt>>=1,ft>>=1}}else if(Wt.length>0){if(W&&gt){const bt=Ut(Wt[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Gt,bt.width,bt.height)}for(let bt=0,ft=Wt.length;bt<ft;bt++)_t=Wt[bt],W?wt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Rt,jt,_t):e.texImage2D(n.TEXTURE_2D,bt,Gt,Rt,jt,_t);D.generateMipmaps=!1}else if(W){if(gt){const bt=Ut(mt);e.texStorage2D(n.TEXTURE_2D,Dt,Gt,bt.width,bt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,jt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Rt,jt,mt);m(D)&&u(ot),Pt.__version=tt.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function Q(F,D,j){if(D.image.length!==6)return;const ot=Mt(F,D),lt=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+j);const tt=i.get(lt);if(lt.version!==tt.__version||ot===!0){e.activeTexture(n.TEXTURE0+j);const Pt=be.getPrimaries(be.workingColorSpace),vt=D.colorSpace===ls?null:be.getPrimaries(D.colorSpace),Ft=D.colorSpace===ls||Pt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Vt=D.isCompressedTexture||D.image[0].isCompressedTexture,mt=D.image[0]&&D.image[0].isDataTexture,Rt=[];for(let ft=0;ft<6;ft++)!Vt&&!mt?Rt[ft]=g(D.image[ft],!0,s.maxCubemapSize):Rt[ft]=mt?D.image[ft].image:D.image[ft],Rt[ft]=te(D,Rt[ft]);const jt=Rt[0],Gt=r.convert(D.format,D.colorSpace),_t=r.convert(D.type),Wt=y(D.internalFormat,Gt,_t,D.colorSpace),W=D.isVideoTexture!==!0,gt=tt.__version===void 0||ot===!0,wt=lt.dataReady;let Dt=E(D,jt);dt(n.TEXTURE_CUBE_MAP,D);let bt;if(Vt){W&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Wt,jt.width,jt.height);for(let ft=0;ft<6;ft++){bt=Rt[ft].mipmaps;for(let Ht=0;Ht<bt.length;Ht++){const ne=bt[Ht];D.format!==ii?Gt!==null?W?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,ne.width,ne.height,Gt,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,Wt,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,ne.width,ne.height,Gt,_t,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,Wt,ne.width,ne.height,0,Gt,_t,ne.data)}}}else{if(bt=D.mipmaps,W&&gt){bt.length>0&&Dt++;const ft=Ut(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Wt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(mt){W?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Rt[ft].width,Rt[ft].height,Gt,_t,Rt[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Wt,Rt[ft].width,Rt[ft].height,0,Gt,_t,Rt[ft].data);for(let Ht=0;Ht<bt.length;Ht++){const ke=bt[Ht].image[ft].image;W?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,ke.width,ke.height,Gt,_t,ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,Wt,ke.width,ke.height,0,Gt,_t,ke.data)}}else{W?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Gt,_t,Rt[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Wt,Gt,_t,Rt[ft]);for(let Ht=0;Ht<bt.length;Ht++){const ne=bt[Ht];W?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,Gt,_t,ne.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,Wt,Gt,_t,ne.image[ft])}}}m(D)&&u(n.TEXTURE_CUBE_MAP),tt.__version=lt.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function nt(F,D,j,ot,lt,tt){const Pt=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),Ft=y(j.internalFormat,Pt,vt,j.colorSpace),Vt=i.get(D),mt=i.get(j);if(mt.__renderTarget=D,!Vt.__hasExternalTextures){const Rt=Math.max(1,D.width>>tt),jt=Math.max(1,D.height>>tt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,tt,Ft,Rt,jt,D.depth,0,Pt,vt,null):e.texImage2D(lt,tt,Ft,Rt,jt,0,Pt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),ht(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,lt,mt.__webglTexture,0,St(D)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,lt,mt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(F,D,j){if(n.bindRenderbuffer(n.RENDERBUFFER,F),D.depthBuffer){const ot=D.depthTexture,lt=ot&&ot.isDepthTexture?ot.type:null,tt=x(D.stencilBuffer,lt),Pt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=St(D);ht(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,tt,D.width,D.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,tt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,tt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,F)}else{const ot=D.textures;for(let lt=0;lt<ot.length;lt++){const tt=ot[lt],Pt=r.convert(tt.format,tt.colorSpace),vt=r.convert(tt.type),Ft=y(tt.internalFormat,Pt,vt,tt.colorSpace),Vt=St(D);j&&ht(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Ft,D.width,D.height):ht(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,Ft,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(F,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=i.get(D.depthTexture);ot.__renderTarget=D,(!ot.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);const lt=ot.__webglTexture,tt=St(D);if(D.depthTexture.format===ma)ht(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(D.depthTexture.format===ga)ht(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Et(F){const D=i.get(F),j=F.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==F.depthTexture){const ot=F.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ot){const lt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ot.removeEventListener("dispose",lt)};ot.addEventListener("dispose",lt),D.__depthDisposeCallback=lt}D.__boundDepthTexture=ot}if(F.depthTexture&&!D.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const ot=F.texture.mipmaps;ot&&ot.length>0?at(D.__webglFramebuffer[0],F):at(D.__webglFramebuffer,F)}else if(j){D.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[ot]),D.__webglDepthbuffer[ot]===void 0)D.__webglDepthbuffer[ot]=n.createRenderbuffer(),pt(D.__webglDepthbuffer[ot],F,!1);else{const lt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=D.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,tt)}}else{const ot=F.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),pt(D.__webglDepthbuffer,F,!1);else{const lt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(F,D,j){const ot=i.get(F);D!==void 0&&nt(ot.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Et(F)}function z(F){const D=F.texture,j=i.get(F),ot=i.get(D);F.addEventListener("dispose",R);const lt=F.textures,tt=F.isWebGLCubeRenderTarget===!0,Pt=lt.length>1;if(Pt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=D.version,a.memory.textures++),tt){j.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(D.mipmaps&&D.mipmaps.length>0){j.__webglFramebuffer[vt]=[];for(let Ft=0;Ft<D.mipmaps.length;Ft++)j.__webglFramebuffer[vt][Ft]=n.createFramebuffer()}else j.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){j.__webglFramebuffer=[];for(let vt=0;vt<D.mipmaps.length;vt++)j.__webglFramebuffer[vt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let vt=0,Ft=lt.length;vt<Ft;vt++){const Vt=i.get(lt[vt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&ht(F)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let vt=0;vt<lt.length;vt++){const Ft=lt[vt];j.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[vt]);const Vt=r.convert(Ft.format,Ft.colorSpace),mt=r.convert(Ft.type),Rt=y(Ft.internalFormat,Vt,mt,Ft.colorSpace,F.isXRRenderTarget===!0),jt=St(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Rt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,j.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),dt(n.TEXTURE_CUBE_MAP,D);for(let vt=0;vt<6;vt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ft=0;Ft<D.mipmaps.length;Ft++)nt(j.__webglFramebuffer[vt][Ft],F,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft);else nt(j.__webglFramebuffer[vt],F,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(D)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let vt=0,Ft=lt.length;vt<Ft;vt++){const Vt=lt[vt],mt=i.get(Vt);let Rt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Rt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,mt.__webglTexture),dt(Rt,Vt),nt(j.__webglFramebuffer,F,Vt,n.COLOR_ATTACHMENT0+vt,Rt,0),m(Vt)&&u(Rt)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(vt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),dt(vt,D),D.mipmaps&&D.mipmaps.length>0)for(let Ft=0;Ft<D.mipmaps.length;Ft++)nt(j.__webglFramebuffer[Ft],F,D,n.COLOR_ATTACHMENT0,vt,Ft);else nt(j.__webglFramebuffer,F,D,n.COLOR_ATTACHMENT0,vt,0);m(D)&&u(vt),e.unbindTexture()}F.depthBuffer&&Et(F)}function ie(F){const D=F.textures;for(let j=0,ot=D.length;j<ot;j++){const lt=D[j];if(m(lt)){const tt=_(F),Pt=i.get(lt).__webglTexture;e.bindTexture(tt,Pt),u(tt),e.unbindTexture()}}}const Kt=[],Bt=[];function K(F){if(F.samples>0){if(ht(F)===!1){const D=F.textures,j=F.width,ot=F.height;let lt=n.COLOR_BUFFER_BIT;const tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(F),vt=D.length>1;if(vt)for(let Vt=0;Vt<D.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Ft=F.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Vt=0;Vt<D.length;Vt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Vt]);const mt=i.get(D[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,j,ot,0,0,j,ot,lt,n.NEAREST),l===!0&&(Kt.length=0,Bt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Vt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Kt.push(tt),Bt.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let Vt=0;Vt<D.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Vt]);const mt=i.get(D[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const D=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function St(F){return Math.min(s.maxSamples,F.samples)}function ht(F){const D=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ct(F){const D=a.render.frame;h.get(F)!==D&&(h.set(F,D),F.update())}function te(F,D){const j=F.colorSpace,ot=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==Tr&&j!==ls&&(be.getTransfer(j)===Ee?(ot!==ii||lt!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),D}function Ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=se,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ht}function V4(n,t){function e(i,s=ls){let r;const a=be.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===E0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===R0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ff)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kf)return n.BYTE;if(i===Uf)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===T0)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Ta)return n.HALF_FLOAT;if(i===Of)return n.ALPHA;if(i===zf)return n.RGB;if(i===ii)return n.RGBA;if(i===ma)return n.DEPTH_COMPONENT;if(i===ga)return n.DEPTH_STENCIL;if(i===Bf)return n.RED;if(i===A0)return n.RED_INTEGER;if(i===Gf)return n.RG;if(i===C0)return n.RG_INTEGER;if(i===L0)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===vo)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===yc||i===wc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ec||i===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ec)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Cc||i===Lc||i===Pc||i===Ic||i===Dc||i===kc||i===Uc||i===Nc||i===Fc||i===Oc||i===zc||i===Bc||i===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Vc||i===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===$c||i===qc||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const W4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X4=`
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

}`;class $4{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new au(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new He({vertexShader:W4,fragmentShader:X4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q4 extends Cr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,v=null;const g=typeof XRWebGLBinding<"u",m=new $4,u={},_=e.getContextAttributes();let y=null,x=null;const E=[],A=[],R=new It;let w=null;const M=new fn;M.viewport=new Ue;const b=new fn;b.viewport=new Ue;const S=[M,b],C=new p2;let T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=E[G];return Q===void 0&&(Q=new Al,E[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=E[G];return Q===void 0&&(Q=new Al,E[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=E[G];return Q===void 0&&(Q=new Al,E[G]=Q),Q.getHandSpace()};function I(G){const Q=A.indexOf(G.inputSource);if(Q===-1)return;const nt=E[Q];nt!==void 0&&(nt.update(G.inputSource,G.frame,c||a),nt.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let G=0;G<E.length;G++){const Q=A[G];Q!==null&&(A[G]=null,E[G].disconnect(Q))}T=null,L=null,m.reset();for(const G in u)delete u[G];t.setRenderTarget(y),p=null,f=null,d=null,s=null,x=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,pt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?ga:ma,pt=_.stencil?pa:Is);const Et={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ci(f.textureWidth,f.textureHeight,{format:ii,type:Yi,depthTexture:new ru(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ci(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(G){for(let Q=0;Q<G.removed.length;Q++){const nt=G.removed[Q],pt=A.indexOf(nt);pt>=0&&(A[pt]=null,E[pt].disconnect(nt))}for(let Q=0;Q<G.added.length;Q++){const nt=G.added[Q];let pt=A.indexOf(nt);if(pt===-1){for(let Et=0;Et<E.length;Et++)if(Et>=A.length){A.push(nt),pt=Et;break}else if(A[Et]===null){A[Et]=nt,pt=Et;break}if(pt===-1)break}const at=E[pt];at&&at.connect(nt)}}const N=new B,V=new B;function $(G,Q,nt){N.setFromMatrixPosition(Q.matrixWorld),V.setFromMatrixPosition(nt.matrixWorld);const pt=N.distanceTo(V),at=Q.projectionMatrix.elements,Et=nt.projectionMatrix.elements,se=at[14]/(at[10]-1),z=at[14]/(at[10]+1),ie=(at[9]+1)/at[5],Kt=(at[9]-1)/at[5],Bt=(at[8]-1)/at[0],K=(Et[8]+1)/Et[0],St=se*Bt,ht=se*K,Ct=pt/(-Bt+K),te=Ct*-Bt;if(Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(te),G.translateZ(Ct),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),at[10]===-1)G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ut=se+Ct,F=z+Ct,D=St-te,j=ht+(pt-te),ot=ie*z/F*Ut,lt=Kt*z/F*Ut;G.projectionMatrix.makePerspective(D,j,ot,lt,Ut,F),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function it(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Q=G.near,nt=G.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),C.near=b.near=M.near=Q,C.far=b.far=M.far=nt,(T!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),T=C.near,L=C.far),C.layers.mask=G.layers.mask|6,M.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;const pt=G.parent,at=C.cameras;it(C,pt);for(let Et=0;Et<at.length;Et++)it(at[Et],pt);at.length===2?$(C,M,b):C.projectionMatrix.copy(M.projectionMatrix),dt(G,C,pt)};function dt(G,Q,nt){nt===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(nt.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=va*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(G){return u[G]};let Mt=null;function At(G,Q){if(h=Q.getViewerPose(c||a),v=Q,h!==null){const nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let pt=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,pt=!0);for(let z=0;z<nt.length;z++){const ie=nt[z];let Kt=null;if(p!==null)Kt=p.getViewport(ie);else{const K=d.getViewSubImage(f,ie);Kt=K.viewport,z===0&&(t.setRenderTargetTextures(x,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(x))}let Bt=S[z];Bt===void 0&&(Bt=new fn,Bt.layers.enable(z),Bt.viewport=new Ue,S[z]=Bt),Bt.matrix.fromArray(ie.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ie.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),z===0&&(C.matrix.copy(Bt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pt===!0&&C.cameras.push(Bt)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const z=d.getDepthInformation(nt[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(at&&at.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let z=0;z<nt.length;z++){const ie=nt[z].camera;if(ie){let Kt=u[ie];Kt||(Kt=new au,u[ie]=Kt);const Bt=d.getCameraImage(ie);Kt.sourceTexture=Bt}}}}for(let nt=0;nt<E.length;nt++){const pt=A[nt],at=E[nt];pt!==null&&at!==void 0&&at.update(pt,Q,c||a)}Mt&&Mt(G,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),v=null}const J=new fu;J.setAnimationLoop(At),this.setAnimationLoop=function(G){Mt=G},this.dispose=function(){}}}const ws=new ji,Y4=new Fe;function j4(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Kf(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,_,y,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,_,y):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Un&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Un&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const _=t.get(u),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,ws.copy(x),ws.x*=-1,ws.y*=-1,ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Y4.makeRotationFromEuler(ws)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=y*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Un&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){const _=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z4(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;i.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(v(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const E=y.program;i.updateUBOMapping(_,E);const A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){const y=d();_.__bindingPointIndex=y;const x=n.createBuffer(),E=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,b=w.length;M<b;M++){const S=w[M];if(p(S,A,M,E)===!0){const C=S.__offset,T=Array.isArray(S.value)?S.value:[S.value];let L=0;for(let I=0;I<T.length;I++){const k=T[I],O=g(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,C+L,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,x,E){const A=_.value,R=y+"_"+x;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{const w=E[R];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[R]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function v(_){const y=_.uniforms;let x=0;const E=16;for(let R=0,w=y.length;R<w;R++){const M=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,S=M.length;b<S;b++){const C=M[b],T=Array.isArray(C.value)?C.value:[C.value];for(let L=0,I=T.length;L<I;L++){const k=T[L],O=g(k),N=x%E,V=N%O.boundary,$=N+V;x+=V,$!==0&&E-$<O.storage&&(x+=E-$),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=O.storage}}}const A=x%E;return A>0&&(x+=E-A),_.__size=x,_.__cache={},this}function g(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(const _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class K4{constructor(t={}){const{canvas:e=xm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,u=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=dn;let A=0,R=0,w=null,M=-1,b=null;const S=new Ue,C=new Ue;let T=null;const L=new ae(0);let I=0,k=e.width,O=e.height,N=1,V=null,$=null;const it=new Ue(0,0,k,O),dt=new Ue(0,0,k,O);let Mt=!1;const At=new nu;let J=!1,G=!1;const Q=new Fe,nt=new B,pt=new Ue,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function se(){return w===null?N:1}let z=i;function ie(U,q){return e.getContext(U,q)}try{const U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${S0}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),z===null){const q="webgl2";if(z=ie(q,U),z===null)throw ie(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Kt,Bt,K,St,ht,Ct,te,Ut,F,D,j,ot,lt,tt,Pt,vt,Ft,Vt,mt,Rt,jt,Gt,_t,Wt;function W(){Kt=new ov(z),Kt.init(),Gt=new V4(z,Kt),Bt=new tv(z,Kt,t,Gt),K=new G4(z,Kt),Bt.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),St=new hv(z),ht=new A4,Ct=new H4(z,Kt,K,ht,Bt,Gt,St),te=new nv(x),Ut=new av(x),F=new g2(z),_t=new Q3(z,F),D=new lv(z,F,St,_t),j=new fv(z,D,F,St),mt=new dv(z,Bt,Ct),vt=new ev(ht),ot=new R4(x,te,Ut,Kt,Bt,_t,vt),lt=new j4(x,ht),tt=new L4,Pt=new N4(Kt),Vt=new K3(x,te,Ut,K,j,p,l),Ft=new z4(x,j,Bt),Wt=new Z4(z,St,Bt,K),Rt=new J3(z,Kt,St),jt=new cv(z,Kt,St),St.programs=ot.programs,x.capabilities=Bt,x.extensions=Kt,x.properties=ht,x.renderLists=tt,x.shadowMap=Ft,x.state=K,x.info=St}W();const gt=new q4(x,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const U=Kt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Kt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(k,O,!1))},this.getSize=function(U){return U.set(k,O)},this.setSize=function(U,q,st=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=U,O=q,e.width=Math.floor(U*N),e.height=Math.floor(q*N),st===!0&&(e.style.width=U+"px",e.style.height=q+"px"),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(k*N,O*N).floor()},this.setDrawingBufferSize=function(U,q,st){k=U,O=q,N=st,e.width=Math.floor(U*st),e.height=Math.floor(q*st),this.setViewport(0,0,U,q)},this.getCurrentViewport=function(U){return U.copy(S)},this.getViewport=function(U){return U.copy(it)},this.setViewport=function(U,q,st,rt){U.isVector4?it.set(U.x,U.y,U.z,U.w):it.set(U,q,st,rt),K.viewport(S.copy(it).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(dt)},this.setScissor=function(U,q,st,rt){U.isVector4?dt.set(U.x,U.y,U.z,U.w):dt.set(U,q,st,rt),K.scissor(C.copy(dt).multiplyScalar(N).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(U){K.setScissorTest(Mt=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){$=U},this.getClearColor=function(U){return U.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,st=!0){let rt=0;if(U){let Y=!1;if(w!==null){const xt=w.texture.format;Y=xt===L0||xt===C0||xt===A0}if(Y){const xt=w.texture.type,Lt=xt===Yi||xt===Is||xt===ua||xt===pa||xt===E0||xt===R0,Ot=Vt.getClearColor(),kt=Vt.getClearAlpha(),Zt=Ot.r,Jt=Ot.g,Xt=Ot.b;Lt?(v[0]=Zt,v[1]=Jt,v[2]=Xt,v[3]=kt,z.clearBufferuiv(z.COLOR,0,v)):(g[0]=Zt,g[1]=Jt,g[2]=Xt,g[3]=kt,z.clearBufferiv(z.COLOR,0,g))}else rt|=z.COLOR_BUFFER_BIT}q&&(rt|=z.DEPTH_BUFFER_BIT),st&&(rt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Vt.dispose(),tt.dispose(),Pt.dispose(),ht.dispose(),te.dispose(),Ut.dispose(),j.dispose(),_t.dispose(),Wt.dispose(),ot.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",_i),gt.removeEventListener("sessionend",ih),gs.stop()};function wt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const U=St.autoReset,q=Ft.enabled,st=Ft.autoUpdate,rt=Ft.needsUpdate,Y=Ft.type;W(),St.autoReset=U,Ft.enabled=q,Ft.autoUpdate=st,Ft.needsUpdate=rt,Ft.type=Y}function bt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ft(U){const q=U.target;q.removeEventListener("dispose",ft),Ht(q)}function Ht(U){ne(U),ht.remove(U)}function ne(U){const q=ht.get(U).programs;q!==void 0&&(q.forEach(function(st){ot.releaseProgram(st)}),U.isShaderMaterial&&ot.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,st,rt,Y,xt){q===null&&(q=at);const Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=rp(U,q,st,rt,Y);K.setMaterial(rt,Lt);let kt=st.index,Zt=1;if(rt.wireframe===!0){if(kt=D.getWireframeAttribute(st),kt===void 0)return;Zt=2}const Jt=st.drawRange,Xt=st.attributes.position;let fe=Jt.start*Zt,Se=(Jt.start+Jt.count)*Zt;xt!==null&&(fe=Math.max(fe,xt.start*Zt),Se=Math.min(Se,(xt.start+xt.count)*Zt)),kt!==null?(fe=Math.max(fe,0),Se=Math.min(Se,kt.count)):Xt!=null&&(fe=Math.max(fe,0),Se=Math.min(Se,Xt.count));const $e=Se-fe;if($e<0||$e===1/0)return;_t.setup(Y,rt,Ot,st,kt);let Oe,Ae=Rt;if(kt!==null&&(Oe=F.get(kt),Ae=jt,Ae.setIndex(Oe)),Y.isMesh)rt.wireframe===!0?(K.setLineWidth(rt.wireframeLinewidth*se()),Ae.setMode(z.LINES)):Ae.setMode(z.TRIANGLES);else if(Y.isLine){let $t=rt.linewidth;$t===void 0&&($t=1),K.setLineWidth($t*se()),Y.isLineSegments?Ae.setMode(z.LINES):Y.isLineLoop?Ae.setMode(z.LINE_LOOP):Ae.setMode(z.LINE_STRIP)}else Y.isPoints?Ae.setMode(z.POINTS):Y.isSprite&&Ae.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const $t=Y._multiDrawStarts,Ve=Y._multiDrawCounts,ge=Y._multiDrawCount,On=kt?F.get(kt).bytesPerElement:1,zs=ht.get(rt).currentProgram.getUniforms();for(let zn=0;zn<ge;zn++)zs.setValue(z,"_gl_DrawID",zn),Ae.render($t[zn]/On,Ve[zn])}else if(Y.isInstancedMesh)Ae.renderInstances(fe,$e,Y.count);else if(st.isInstancedBufferGeometry){const $t=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ve=Math.min(st.instanceCount,$t);Ae.renderInstances(fe,$e,Ve)}else Ae.render(fe,$e)};function ke(U,q,st){U.transparent===!0&&U.side===xn&&U.forceSinglePass===!1?(U.side=Un,U.needsUpdate=!0,Da(U,q,st),U.side=ms,U.needsUpdate=!0,Da(U,q,st),U.side=xn):Da(U,q,st)}this.compile=function(U,q,st=null){st===null&&(st=U),u=Pt.get(st),u.init(q),y.push(u),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),U!==st&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),u.setupLights();const rt=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xt=Y.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){const Ot=xt[Lt];ke(Ot,st,Y),rt.add(Ot)}else ke(xt,st,Y),rt.add(xt)}),u=y.pop(),rt},this.compileAsync=function(U,q,st=null){const rt=this.compile(U,q,st);return new Promise(Y=>{function xt(){if(rt.forEach(function(Lt){ht.get(Lt).currentProgram.isReady()&&rt.delete(Lt)}),rt.size===0){Y(U);return}setTimeout(xt,10)}Kt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Me=null;function Ci(U){Me&&Me(U)}function _i(){gs.stop()}function ih(){gs.start()}const gs=new fu;gs.setAnimationLoop(Ci),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(U){Me=U,gt.setAnimationLoop(U),U===null?gs.stop():gs.start()},gt.addEventListener("sessionstart",_i),gt.addEventListener("sessionend",ih),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,q,w),u=Pt.get(U,y.length),u.init(q),y.push(u),Q.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),At.setFromProjectionMatrix(Q,Ei,q.reversedDepth),G=this.localClippingEnabled,J=vt.init(this.clippingPlanes,G),m=tt.get(U,_.length),m.init(),_.push(m),gt.enabled===!0&&gt.isPresenting===!0){const xt=x.xr.getDepthSensingMesh();xt!==null&&nl(xt,q,-1/0,x.sortObjects)}nl(U,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,$),Et=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Et&&Vt.addToRenderList(m,U),this.info.render.frame++,J===!0&&vt.beginShadows();const st=u.state.shadowsArray;Ft.render(st,U,q),J===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=m.opaque,Y=m.transmissive;if(u.setupLights(),q.isArrayCamera){const xt=q.cameras;if(Y.length>0)for(let Lt=0,Ot=xt.length;Lt<Ot;Lt++){const kt=xt[Lt];rh(rt,Y,U,kt)}Et&&Vt.render(U);for(let Lt=0,Ot=xt.length;Lt<Ot;Lt++){const kt=xt[Lt];sh(m,U,kt,kt.viewport)}}else Y.length>0&&rh(rt,Y,U,q),Et&&Vt.render(U),sh(m,U,q);w!==null&&R===0&&(Ct.updateMultisampleRenderTarget(w),Ct.updateRenderTargetMipmap(w)),U.isScene===!0&&U.onAfterRender(x,U,q),_t.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(u=y[y.length-1],J===!0&&vt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function nl(U,q,st,rt){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)st=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)u.pushLight(U),U.castShadow&&u.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||At.intersectsSprite(U)){rt&&pt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Q);const Lt=j.update(U),Ot=U.material;Ot.visible&&m.push(U,Lt,Ot,st,pt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||At.intersectsObject(U))){const Lt=j.update(U),Ot=U.material;if(rt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),pt.copy(U.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),pt.copy(Lt.boundingSphere.center)),pt.applyMatrix4(U.matrixWorld).applyMatrix4(Q)),Array.isArray(Ot)){const kt=Lt.groups;for(let Zt=0,Jt=kt.length;Zt<Jt;Zt++){const Xt=kt[Zt],fe=Ot[Xt.materialIndex];fe&&fe.visible&&m.push(U,Lt,fe,st,pt.z,Xt)}}else Ot.visible&&m.push(U,Lt,Ot,st,pt.z,null)}}const xt=U.children;for(let Lt=0,Ot=xt.length;Lt<Ot;Lt++)nl(xt[Lt],q,st,rt)}function sh(U,q,st,rt){const Y=U.opaque,xt=U.transmissive,Lt=U.transparent;u.setupLightsView(st),J===!0&&vt.setGlobalState(x.clippingPlanes,st),rt&&K.viewport(S.copy(rt)),Y.length>0&&Ia(Y,q,st),xt.length>0&&Ia(xt,q,st),Lt.length>0&&Ia(Lt,q,st),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function rh(U,q,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[rt.id]===void 0&&(u.state.transmissionRenderTarget[rt.id]=new ci(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Ta:Yi,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const xt=u.state.transmissionRenderTarget[rt.id],Lt=rt.viewport||S;xt.setSize(Lt.z*x.transmissionResolutionScale,Lt.w*x.transmissionResolutionScale);const Ot=x.getRenderTarget(),kt=x.getActiveCubeFace(),Zt=x.getActiveMipmapLevel();x.setRenderTarget(xt),x.getClearColor(L),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Et&&Vt.render(st);const Jt=x.toneMapping;x.toneMapping=us;const Xt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),u.setupLightsView(rt),J===!0&&vt.setGlobalState(x.clippingPlanes,rt),Ia(U,st,rt),Ct.updateMultisampleRenderTarget(xt),Ct.updateRenderTargetMipmap(xt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Se=0,$e=q.length;Se<$e;Se++){const Oe=q[Se],Ae=Oe.object,$t=Oe.geometry,Ve=Oe.material,ge=Oe.group;if(Ve.side===xn&&Ae.layers.test(rt.layers)){const On=Ve.side;Ve.side=Un,Ve.needsUpdate=!0,ah(Ae,st,rt,$t,Ve,ge),Ve.side=On,Ve.needsUpdate=!0,fe=!0}}fe===!0&&(Ct.updateMultisampleRenderTarget(xt),Ct.updateRenderTargetMipmap(xt))}x.setRenderTarget(Ot,kt,Zt),x.setClearColor(L,I),Xt!==void 0&&(rt.viewport=Xt),x.toneMapping=Jt}function Ia(U,q,st){const rt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,xt=U.length;Y<xt;Y++){const Lt=U[Y],Ot=Lt.object,kt=Lt.geometry,Zt=Lt.group;let Jt=Lt.material;Jt.allowOverride===!0&&rt!==null&&(Jt=rt),Ot.layers.test(st.layers)&&ah(Ot,q,st,kt,Jt,Zt)}}function ah(U,q,st,rt,Y,xt){U.onBeforeRender(x,q,st,rt,Y,xt),U.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(x,q,st,rt,U,xt),Y.transparent===!0&&Y.side===xn&&Y.forceSinglePass===!1?(Y.side=Un,Y.needsUpdate=!0,x.renderBufferDirect(st,q,rt,Y,U,xt),Y.side=ms,Y.needsUpdate=!0,x.renderBufferDirect(st,q,rt,Y,U,xt),Y.side=xn):x.renderBufferDirect(st,q,rt,Y,U,xt),U.onAfterRender(x,q,st,rt,Y,xt)}function Da(U,q,st){q.isScene!==!0&&(q=at);const rt=ht.get(U),Y=u.state.lights,xt=u.state.shadowsArray,Lt=Y.state.version,Ot=ot.getParameters(U,Y.state,xt,q,st),kt=ot.getProgramCacheKey(Ot);let Zt=rt.programs;rt.environment=U.isMeshStandardMaterial?q.environment:null,rt.fog=q.fog,rt.envMap=(U.isMeshStandardMaterial?Ut:te).get(U.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,Zt===void 0&&(U.addEventListener("dispose",ft),Zt=new Map,rt.programs=Zt);let Jt=Zt.get(kt);if(Jt!==void 0){if(rt.currentProgram===Jt&&rt.lightsStateVersion===Lt)return lh(U,Ot),Jt}else Ot.uniforms=ot.getUniforms(U),U.onBeforeCompile(Ot,x),Jt=ot.acquireProgram(Ot,kt),Zt.set(kt,Jt),rt.uniforms=Ot.uniforms;const Xt=rt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Xt.clippingPlanes=vt.uniform),lh(U,Ot),rt.needsLights=op(U),rt.lightsStateVersion=Lt,rt.needsLights&&(Xt.ambientLightColor.value=Y.state.ambient,Xt.lightProbe.value=Y.state.probe,Xt.directionalLights.value=Y.state.directional,Xt.directionalLightShadows.value=Y.state.directionalShadow,Xt.spotLights.value=Y.state.spot,Xt.spotLightShadows.value=Y.state.spotShadow,Xt.rectAreaLights.value=Y.state.rectArea,Xt.ltc_1.value=Y.state.rectAreaLTC1,Xt.ltc_2.value=Y.state.rectAreaLTC2,Xt.pointLights.value=Y.state.point,Xt.pointLightShadows.value=Y.state.pointShadow,Xt.hemisphereLights.value=Y.state.hemi,Xt.directionalShadowMap.value=Y.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xt.spotShadowMap.value=Y.state.spotShadowMap,Xt.spotLightMatrix.value=Y.state.spotLightMatrix,Xt.spotLightMap.value=Y.state.spotLightMap,Xt.pointShadowMap.value=Y.state.pointShadowMap,Xt.pointShadowMatrix.value=Y.state.pointShadowMatrix),rt.currentProgram=Jt,rt.uniformsList=null,Jt}function oh(U){if(U.uniformsList===null){const q=U.currentProgram.getUniforms();U.uniformsList=bo.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function lh(U,q){const st=ht.get(U);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function rp(U,q,st,rt,Y){q.isScene!==!0&&(q=at),Ct.resetTextureUnits();const xt=q.fog,Lt=rt.isMeshStandardMaterial?q.environment:null,Ot=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Tr,kt=(rt.isMeshStandardMaterial?Ut:te).get(rt.envMap||Lt),Zt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Jt=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Xt=!!st.morphAttributes.position,fe=!!st.morphAttributes.normal,Se=!!st.morphAttributes.color;let $e=us;rt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&($e=x.toneMapping);const Oe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ae=Oe!==void 0?Oe.length:0,$t=ht.get(rt),Ve=u.state.lights;if(J===!0&&(G===!0||U!==b)){const Tn=U===b&&rt.id===M;vt.setState(rt,U,Tn)}let ge=!1;rt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ve.state.version||$t.outputColorSpace!==Ot||Y.isBatchedMesh&&$t.batching===!1||!Y.isBatchedMesh&&$t.batching===!0||Y.isBatchedMesh&&$t.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$t.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$t.instancing===!1||!Y.isInstancedMesh&&$t.instancing===!0||Y.isSkinnedMesh&&$t.skinning===!1||!Y.isSkinnedMesh&&$t.skinning===!0||Y.isInstancedMesh&&$t.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$t.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$t.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$t.instancingMorph===!1&&Y.morphTexture!==null||$t.envMap!==kt||rt.fog===!0&&$t.fog!==xt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==vt.numPlanes||$t.numIntersection!==vt.numIntersection)||$t.vertexAlphas!==Zt||$t.vertexTangents!==Jt||$t.morphTargets!==Xt||$t.morphNormals!==fe||$t.morphColors!==Se||$t.toneMapping!==$e||$t.morphTargetsCount!==Ae)&&(ge=!0):(ge=!0,$t.__version=rt.version);let On=$t.currentProgram;ge===!0&&(On=Da(rt,q,Y));let zs=!1,zn=!1,Pr=!1;const We=On.getUniforms(),qn=$t.uniforms;if(K.useProgram(On.program)&&(zs=!0,zn=!0,Pr=!0),rt.id!==M&&(M=rt.id,zn=!0),zs||b!==U){K.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),We.setValue(z,"projectionMatrix",U.projectionMatrix),We.setValue(z,"viewMatrix",U.matrixWorldInverse);const Ln=We.map.cameraPosition;Ln!==void 0&&Ln.setValue(z,nt.setFromMatrixPosition(U.matrixWorld)),Bt.logarithmicDepthBuffer&&We.setValue(z,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&We.setValue(z,"isOrthographic",U.isOrthographicCamera===!0),b!==U&&(b=U,zn=!0,Pr=!0)}if(Y.isSkinnedMesh){We.setOptional(z,Y,"bindMatrix"),We.setOptional(z,Y,"bindMatrixInverse");const Tn=Y.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),We.setValue(z,"boneTexture",Tn.boneTexture,Ct))}Y.isBatchedMesh&&(We.setOptional(z,Y,"batchingTexture"),We.setValue(z,"batchingTexture",Y._matricesTexture,Ct),We.setOptional(z,Y,"batchingIdTexture"),We.setValue(z,"batchingIdTexture",Y._indirectTexture,Ct),We.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&We.setValue(z,"batchingColorTexture",Y._colorsTexture,Ct));const Yn=st.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&mt.update(Y,st,On),(zn||$t.receiveShadow!==Y.receiveShadow)&&($t.receiveShadow=Y.receiveShadow,We.setValue(z,"receiveShadow",Y.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(qn.envMap.value=kt,qn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&q.environment!==null&&(qn.envMapIntensity.value=q.environmentIntensity),zn&&(We.setValue(z,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&ap(qn,Pr),xt&&rt.fog===!0&&lt.refreshFogUniforms(qn,xt),lt.refreshMaterialUniforms(qn,rt,N,O,u.state.transmissionRenderTarget[U.id]),bo.upload(z,oh($t),qn,Ct)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(bo.upload(z,oh($t),qn,Ct),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&We.setValue(z,"center",Y.center),We.setValue(z,"modelViewMatrix",Y.modelViewMatrix),We.setValue(z,"normalMatrix",Y.normalMatrix),We.setValue(z,"modelMatrix",Y.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Tn=rt.uniformsGroups;for(let Ln=0,il=Tn.length;Ln<il;Ln++){const vs=Tn[Ln];Wt.update(vs,On),Wt.bind(vs,On)}}return On}function ap(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function op(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(U,q,st){const rt=ht.get(U);rt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ht.get(U.texture).__webglTexture=q,ht.get(U.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:st,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){const st=ht.get(U);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0};const lp=z.createFramebuffer();this.setRenderTarget=function(U,q=0,st=0){w=U,A=q,R=st;let rt=!0,Y=null,xt=!1,Lt=!1;if(U){const kt=ht.get(U);if(kt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(z.FRAMEBUFFER,null),rt=!1;else if(kt.__webglFramebuffer===void 0)Ct.setupRenderTarget(U);else if(kt.__hasExternalTextures)Ct.rebindTextures(U,ht.get(U.texture).__webglTexture,ht.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Xt=U.depthTexture;if(kt.__boundDepthTexture!==Xt){if(Xt!==null&&ht.has(Xt)&&(U.width!==Xt.image.width||U.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(U)}}const Zt=U.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Lt=!0);const Jt=ht.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?Y=Jt[q][st]:Y=Jt[q],xt=!0):U.samples>0&&Ct.useMultisampledRTT(U)===!1?Y=ht.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[st]:Y=Jt,S.copy(U.viewport),C.copy(U.scissor),T=U.scissorTest}else S.copy(it).multiplyScalar(N).floor(),C.copy(dt).multiplyScalar(N).floor(),T=Mt;if(st!==0&&(Y=lp),K.bindFramebuffer(z.FRAMEBUFFER,Y)&&rt&&K.drawBuffers(U,Y),K.viewport(S),K.scissor(C),K.setScissorTest(T),xt){const kt=ht.get(U.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,kt.__webglTexture,st)}else if(Lt){const kt=q;for(let Zt=0;Zt<U.textures.length;Zt++){const Jt=ht.get(U.textures[Zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,st,kt)}}else if(U!==null&&st!==0){const kt=ht.get(U.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,kt.__webglTexture,st)}M=-1},this.readRenderTargetPixels=function(U,q,st,rt,Y,xt,Lt,Ot=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ht.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){K.bindFramebuffer(z.FRAMEBUFFER,kt);try{const Zt=U.textures[Ot],Jt=Zt.format,Xt=Zt.type;if(!Bt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-rt&&st>=0&&st<=U.height-Y&&(U.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ot),z.readPixels(q,st,rt,Y,Gt.convert(Jt),Gt.convert(Xt),xt))}finally{const Zt=w!==null?ht.get(w).__webglFramebuffer:null;K.bindFramebuffer(z.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(U,q,st,rt,Y,xt,Lt,Ot=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ht.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt)if(q>=0&&q<=U.width-rt&&st>=0&&st<=U.height-Y){K.bindFramebuffer(z.FRAMEBUFFER,kt);const Zt=U.textures[Ot],Jt=Zt.format,Xt=Zt.type;if(!Bt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),U.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ot),z.readPixels(q,st,rt,Y,Gt.convert(Jt),Gt.convert(Xt),0);const Se=w!==null?ht.get(w).__webglFramebuffer:null;K.bindFramebuffer(z.FRAMEBUFFER,Se);const $e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Mm(z,$e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.deleteBuffer(fe),z.deleteSync($e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,st=0){const rt=Math.pow(2,-st),Y=Math.floor(U.image.width*rt),xt=Math.floor(U.image.height*rt),Lt=q!==null?q.x:0,Ot=q!==null?q.y:0;Ct.setTexture2D(U,0),z.copyTexSubImage2D(z.TEXTURE_2D,st,0,0,Lt,Ot,Y,xt),K.unbindTexture()};const cp=z.createFramebuffer(),hp=z.createFramebuffer();this.copyTextureToTexture=function(U,q,st=null,rt=null,Y=0,xt=null){xt===null&&(Y!==0?(xa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=Y,Y=0):xt=0);let Lt,Ot,kt,Zt,Jt,Xt,fe,Se,$e;const Oe=U.isCompressedTexture?U.mipmaps[xt]:U.image;if(st!==null)Lt=st.max.x-st.min.x,Ot=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,Zt=st.min.x,Jt=st.min.y,Xt=st.isBox3?st.min.z:0;else{const Yn=Math.pow(2,-Y);Lt=Math.floor(Oe.width*Yn),Ot=Math.floor(Oe.height*Yn),U.isDataArrayTexture?kt=Oe.depth:U.isData3DTexture?kt=Math.floor(Oe.depth*Yn):kt=1,Zt=0,Jt=0,Xt=0}rt!==null?(fe=rt.x,Se=rt.y,$e=rt.z):(fe=0,Se=0,$e=0);const Ae=Gt.convert(q.format),$t=Gt.convert(q.type);let Ve;q.isData3DTexture?(Ct.setTexture3D(q,0),Ve=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ct.setTexture2DArray(q,0),Ve=z.TEXTURE_2D_ARRAY):(Ct.setTexture2D(q,0),Ve=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const ge=z.getParameter(z.UNPACK_ROW_LENGTH),On=z.getParameter(z.UNPACK_IMAGE_HEIGHT),zs=z.getParameter(z.UNPACK_SKIP_PIXELS),zn=z.getParameter(z.UNPACK_SKIP_ROWS),Pr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);const We=U.isDataArrayTexture||U.isData3DTexture,qn=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){const Yn=ht.get(U),Tn=ht.get(q),Ln=ht.get(Yn.__renderTarget),il=ht.get(Tn.__renderTarget);K.bindFramebuffer(z.READ_FRAMEBUFFER,Ln.__webglFramebuffer),K.bindFramebuffer(z.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let vs=0;vs<kt;vs++)We&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.get(U).__webglTexture,Y,Xt+vs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.get(q).__webglTexture,xt,$e+vs)),z.blitFramebuffer(Zt,Jt,Lt,Ot,fe,Se,Lt,Ot,z.DEPTH_BUFFER_BIT,z.NEAREST);K.bindFramebuffer(z.READ_FRAMEBUFFER,null),K.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||U.isRenderTargetTexture||ht.has(U)){const Yn=ht.get(U),Tn=ht.get(q);K.bindFramebuffer(z.READ_FRAMEBUFFER,cp),K.bindFramebuffer(z.DRAW_FRAMEBUFFER,hp);for(let Ln=0;Ln<kt;Ln++)We?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yn.__webglTexture,Y,Xt+Ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Yn.__webglTexture,Y),qn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tn.__webglTexture,xt,$e+Ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tn.__webglTexture,xt),Y!==0?z.blitFramebuffer(Zt,Jt,Lt,Ot,fe,Se,Lt,Ot,z.COLOR_BUFFER_BIT,z.NEAREST):qn?z.copyTexSubImage3D(Ve,xt,fe,Se,$e+Ln,Zt,Jt,Lt,Ot):z.copyTexSubImage2D(Ve,xt,fe,Se,Zt,Jt,Lt,Ot);K.bindFramebuffer(z.READ_FRAMEBUFFER,null),K.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qn?U.isDataTexture||U.isData3DTexture?z.texSubImage3D(Ve,xt,fe,Se,$e,Lt,Ot,kt,Ae,$t,Oe.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Ve,xt,fe,Se,$e,Lt,Ot,kt,Ae,Oe.data):z.texSubImage3D(Ve,xt,fe,Se,$e,Lt,Ot,kt,Ae,$t,Oe):U.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,fe,Se,Lt,Ot,Ae,$t,Oe.data):U.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,fe,Se,Oe.width,Oe.height,Ae,Oe.data):z.texSubImage2D(z.TEXTURE_2D,xt,fe,Se,Lt,Ot,Ae,$t,Oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,ge),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,On),z.pixelStorei(z.UNPACK_SKIP_PIXELS,zs),z.pixelStorei(z.UNPACK_SKIP_ROWS,zn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pr),xt===0&&q.generateMipmaps&&z.generateMipmap(Ve),K.unbindTexture()},this.initRenderTarget=function(U){ht.get(U).__webglFramebuffer===void 0&&Ct.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ct.setTextureCube(U,0):U.isData3DTexture?Ct.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ct.setTexture2DArray(U,0):Ct.setTexture2D(U,0),K.unbindTexture()},this.resetState=function(){A=0,R=0,w=null,K.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}function Q4(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new De;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=bd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][f]);const v=bd(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function bd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new pn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,p=h.count;f<p;f++)for(let v=0;v<e;v++){const g=h.getComponent(f,v);o.setComponent(f+d,v,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Br=new B;function Zn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(t),Br[i]=0,Br.normalize();const c=.5*a/(a+o),h=1-Br.angleTo(n)/l;return Math.sign(Br[e])===1?h*c:o/(a+o)+c+c*(1-h)}class G0 extends ks{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,g=new B,m=.5/a;for(let u=0,_=0;u<d.length;u+=3,_+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*r,d[u+1]=h.y*Math.sign(l.y)+c.y*r,d[u+2]=h.z*Math.sign(l.z)+c.z*r,f[u+0]=c.x,f[u+1]=c.y,f[u+2]=c.z,Math.floor(u/v)){case 0:g.set(1,0,0),p[_+0]=Zn(g,c,"z","y",r,i),p[_+1]=1-Zn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),p[_+0]=1-Zn(g,c,"z","y",r,i),p[_+1]=1-Zn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),p[_+0]=1-Zn(g,c,"x","z",r,t),p[_+1]=Zn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),p[_+0]=1-Zn(g,c,"x","z",r,t),p[_+1]=1-Zn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),p[_+0]=1-Zn(g,c,"x","y",r,t),p[_+1]=1-Zn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),p[_+0]=Zn(g,c,"x","y",r,t),p[_+1]=1-Zn(g,c,"y","x",r,e);break}}static fromJSON(t){return new G0(t.width,t.height,t.depth,t.segments,t.radius)}}function xe(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new su(i);return s.colorSpace=dn,s.anisotropy=4,s}function zt(n,t){return new qo({color:n,map:t||null,side:xn})}function Nt(n,t,e,i=0,s=0,r=0){const a=new je(t,e);return n.add(a),a.position.set(i,s,r),a}function X(n,t,e,i,s,r,a,o,l=0){return Nt(n,l?new G0(r,a,o,2,l):new ks(r,a,o),t,e,i,s)}function Xe(n,t,e,i,s,r,a){return Nt(n,new Ki(r,a),t,e,i,s)}function ai(n){const t=new Map;for(const e of[...n.children]){if(!(e instanceof je))continue;const i=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new ee(new Float32Array(2*s.attributes.position.count),2)),i.push(s),t.set(e.material,i),n.remove(e)}t.forEach((e,i)=>{const s=Q4(e);Nt(n,s,i);for(const r of e)r.dispose()})}const J4=xe(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function nn(n,t,e,i,s,r,a,o=1){const l=new ko(new D0({map:J4,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:Co}));return l.position.set(e,i,s),l.scale.set(r,a,1),n.add(l),l}function H0(){const n=new Uint8Array(1048576);let t=877;for(let i=0;i<n.length;i++)t=Math.imul(t,1664525)+1013904223|0,n[i]=t>>>24;const e=new eu(n,512,512,ii);return e.wrapS=e.wrapT=Fn,e.magFilter=ni,e.minFilter=Gi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const Qc={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function t5(n){const{square:t,hatch:e,low:i}=n;return zt(16777215,xe(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,l)=>r.addColorStop(l/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),n.vintage){const o=n.id==="shiden"||n.id==="kiri"?2:1;for(let l=0;l<o;l++){s.fillStyle="#141827",s.fillRect(403/o*l+5,9,403/o-4,110);const c=n.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,f)=>h.addColorStop(f/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/o*l+16,21,403/o-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(l+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(n.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=n.id==="guren"?4:n.id==="tsuki"?2:3;for(let l=0;l<o;l++){const c=320/o,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(n.id==="sora"||n.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=i?3:2;for(let o=0;o<a;o++){const l=16+404*(o+.5)/a,c=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,p])=>d.addColorStop(+f,String(p))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function e5(){const n=xe(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return zt(16777215,n)}const V0=new Rr().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});V0.wrapS=Fn;const vu=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,et=(n,t,e)=>n+(t-n)*e,qe=(n,t,e)=>Vi.smoothstep(e,n,t);function bu(n,t,e){return[et(n[0],t[0],e),et(n[1],t[1],e),et(n[2],t[2],e)]}function yt(n,t=0,e=0,i=0){return[n[0]+t,n[1]+e,n[2]+i]}function Be(n){const t=n.slice(1).map(([i,s],r)=>(s-n[r][1])/(i-n[r][0])),e=n.map((i,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return i=>{const s=n.findIndex(h=>h[0]>=i);if(s<1)return n[s===0?0:n.length-1][1];const[r,a]=n[s-1],[o,l]=n[s],c=(i-r)/(o-r);return et(a,l,c*c*(3-2*c))+(o-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function ct(n,t,e,i,s){const r=[],a=[],o=[];for(let c=0;c<=i;c++)for(let h=0;h<=e;h++){const d=h/e,f=c/i;if(r.push(...s(d,f)),a.push(d,f),h<e&&c<i){const p=c*(e+1)+h,v=p+e+1;o.push(p,p+1,v,v,p+1,v+1)}}const l=new De;return l.setAttribute("position",new ee(r,3)),l.setAttribute("uv",new ee(a,2)),l.setIndex(o),l.computeVertexNormals(),Nt(n,l,t)}function ut(n,t,e,i,s){const r=new lu(Array.from({length:e+1},(a,o)=>new B(...s(o/e))));Nt(n,new O0(r,e,i,4,!1),t)}function n5(){const t=new Uint8Array(262144);for(let r=0;r<t.length;r+=4)t[r]=t[r+1]=128,t[r+3]=255;let e=1211;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<1250;r++){const a=i()*256,o=i()*256,l=.63+2.57*i()**4,c=1+.6*i();for(let h=Math.floor(o-l*c);h<=o+l*c;h++)for(let d=Math.floor(a-l);d<=a+l;d++){const f=(d-a)/l,p=(h-o)/(l*c),v=f*f+p*p;if(v>=1)continue;const g=4*((d&255)+256*(h&255));t[g]=128+f*126,t[g+1]=128+p*126,t[g+2]=Math.min(255,(1-v)*650)}}const s=new eu(t,256,256);return s.wrapS=s.wrapT=Fn,s.minFilter=Gi,s.magFilter=ni,s.generateMipmaps=!0,s.needsUpdate=!0,s}let xd;function rr(n,t,e){const i=e==="glass"||e==="windshield";return new He({side:xn,uniforms:{garage:{value:V0},studio:{value:!1},wetness:{value:0},travel:{value:0},scenery:{value:0},cedar:{value:t},bearing:{value:0},verge:{value:0},night:{value:!1},lantern:{value:new B},braking:{value:0},drops:{value:xd??(xd=n5())},base:{value:new ae(n)},city:{value:t}},defines:{IS_GLASS:Number(i),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      ${vu}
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
      }`})}function xo(n,t,e,i,s,r=.012){ct(n,e,13,6,i);for(const a of[0,1,2,3])ct(n,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,f]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][a];return yt(i(d,f),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function i5(n,t,e,i){const{snout:s,modern:r,gt:a,id:o,open:l,hatch:c,square:h,vintage:d,low:f,touring:p}=t,{paint:v,metal:g,trim:m,smoke:u}=e,_=o==="guren"||o==="enrai"||o==="hayate",y=o==="ibuki",x=o==="hakurei"||o==="kagero",E=(A,R)=>{const w=A*2-1,M=_?.496+.102*Math.sin(R*2.68):p?.491-.084*R:l?.455-.113*(1-R)**2:x?.552-.069*R:c?.406+.082*R:.518-.046*R,b=_?.015*w*w:l?.058*w*w:.006*w*w,S=_?.176:x?.19:.204,C=_?.511:l?.467:x?.456:d?.388:.43;return s(M*w*(1-(l?.128:.044)*(2*R-1)**6),et(S,C,R)+b*(1-.63*R),.018)};xo(n,a||l?m:v,i,E,-1,.031);for(let A=0;A<(d?3:5);A++)ct(n,_?u:m,16,1,(R,w)=>yt(E(R,.146+.138*A+.028*w),0,0,-.011));if(!f&&!_){const A=(R,w)=>{const M=Qc[o]?Qc[o][0]-.064:y?.307:p?.285:x?.244:c?.189:.246;return s((2*R-1)*(M+.041*w),.535+(p?.148:h?.124:.092)*w,.013)};if(xo(n,p?g:m,i,A,-1,.062),p&&!d)for(let R=0;R<10;R++)ct(n,g,2,4,(w,M)=>yt(A(.055+R*.097+.009*w,M),0,0,-.009));for(const R of[-1,1])X(n,g,.014*R,.587,-2.152,.018,.068,.021,.005).rotation.z=R*-.46}for(const A of[-1,1]){const R=(w,M)=>{const b=_?et(.555+.119*M,.922-.022*M,w):l?et(.563+.089*M,.814+.036*M,w):et(.578+.039*M,.866-.027*M,w),S=_?.181+.241*M+.061*w:y?.211+.234*M:.23+.158*M+.026*w;return s(A*(b-.018*(2*w-1)*(2*M-1)**4),S,.019)};if(xo(n,_?m:v,i,R,-1,.052),_||r||l)for(let w=0;w<(l?1:3);w++)ct(n,w===2&&r?g:m,9,3,(M,b)=>yt(R(M,(l?.54:.22+w*.256)+.069*b),0,0,-.015-.022*b));else{const w=y?.076:d?.035:.042,M=R(.522,.481);for(const[b,S]of[m,g,u].entries()){const C=Nt(n,new ri(w*(1-b*.143),16,9),S,...yt(M,0,0,.008-b*.011));C.scale.z=.52}}(a||r)&&ct(n,m,16,5,(w,M)=>s(A*(.451+.534*w),.12+.046*M+.06*w**4,.045+.009*Math.sin(M*Math.PI)))}if(ct(n,m,34,3,(A,R)=>s((2*A-1)*.99,.122+.036*R,a?.042:.017)),h&&!t.design)for(const A of[-1,1])for(let R=0;R<4;R++)ct(n,m,4,2,(w,M)=>yt(t.top(A*(.23+w*.23),-1.57+R*.08+M*.046),0,.006))}function Jc(n,t,e,i,s,r,a){const o=a?1:-1;for(const l of[-1,1]){const c=e+r*.378*l,h=i+r*.171,d=a&&l<0,f=d?.012:.0086;Nt(n,new Ze(f,f,.003,12),t.trim,c,h,s+o*.0016).rotation.x=o*Math.PI*.5,Nt(n,new Ze(f*.74,f*.89,d?.008:.005,d?12:6),t.metal,c,h,s+o*.005).rotation.x=o*Math.PI*.5,d?Nt(n,new Sn(.0055,10),t.trim,c,h,s+.0095):X(n,t.black,c,h,s+o*.008,.008,.0011,.001).rotation.z=.57*l}if(a){X(n,t.trim,e,i+r*.271,s+.003,r*.92,.014,.023,.004);for(const l of[-1,1])X(n,t.black,e+l*r*.264,i+r*.257,s+.008,.062,.009,.018),X(n,t.metal,e+l*r*.264,i+r*.25,s+.009,.049,.005,.012)}}const Md=new WeakMap;function s5(n,t,e){const i=Md.get(n);if(i)return i;const s=t.metal.uniforms,r=new He({side:xn,uniforms:{studio:s.studio,night:s.night,heat:{value:e}},vertexShader:`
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
    }`});return Md.set(n,r),r}function xu(n,t,e,i,s,r,a,o){const l=[[.78,-.147],[.94,-.057],[.98,-.033],[.994,-.003],[1,.002],[.954,.005],[.902,.003],[.882,-.011],[.841,-.036],[.8,-.05]];ct(n,s5(n,t,o),32,l.length-1,(h,d)=>{const f=Math.PI*2*h,[p,v]=l[Math.round(d*(l.length-1))],g=r*p;return[e+g*a*Math.cos(f),i+g*Math.sin(f),s+v+r*.2*Math.sin(f)]});const c=Nt(n,new Sn(r*.855,28),t.black,e,i,s-.04);c.scale.x=a}function r5(n,t,e,i){const{id:s,modern:r,gt:a,tail:o,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:f,paint:p,black:v,light:g}=e,m=s==="guren"||s==="enrai",u=m||s==="hayate"||s==="tsuki",_=s==="guren",y=s==="momo",x=!y&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),E=_?.046:r?.048:a?.061:c?.037:.049,A=c?.158:u?.212:.165,R=y?.08:_?.625:l?.637:u?.653:.591;if(Jc(n,e,0,.408,2.171,.344,!0),Jc(n,e,t.low?-.278:h?.197:0,.397,-2.202,.34,!1),u||y){const w=S=>{const C=Math.abs(S);return m?.26+.125*C**2+.095*C**8:r?.219+.144*C*C:y?.298-.106*C*C:.205+.082*C*C},M=(S,C)=>{const T=S*2-1;return o(T*(.946-.026*C),et(.114,w(T),C),.018)};ct(n,f,38,9,M),ut(n,v,38,.007,S=>M(S,1)),(m||s==="hayate")&&(ut(n,p,34,.009,S=>yt(M(S,.917),0,0,.006)),X(n,v,0,.18,2.206,.205,.07,.019,.008),y||X(n,g,0,.193,2.223,.145,.035,.013,.004));const b=y?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const S of b)ct(n,f,10,5,(C,T)=>{const L=Math.PI*2*C;return[S*(1.158-.158*T)+.011*Math.sin(L),.086+T*(m?.149:.119),2.164+.126*Math.cos(L)-.026*T]})}(l||c)&&ut(n,d,39,.007,w=>o((w*2-1)*.969,.538,.01));for(const w of[-1,1]){if((!h||r)&&!c){const C=(T,L)=>{const I=m?.638+.215*T:.585+.224*T;return o(w*I,(m?.448:r?.386:.324)+.026*L+(m?.029:.008)*T,.023)};if(m){const T=(L,I)=>o(w*(.596+.263*L+.035*I),.361+(m?.143:.115)*I+.027*L,.018);xo(n,f,i,T,1,.053);for(let L=0;L<2;L++)ct(n,f,8,2,(I,k)=>yt(T(I,.216+L*.221+k*.075),0,0,.016))}ct(n,v,10,2,C),ct(n,g,9,1,(T,L)=>yt(C(.047+.911*T,.164+.67*L),0,0,.003))}if(!y&&w>0&&!x)continue;const M=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,b=_?.147:E*M+.026,S=w*R;ct(n,v,26,3,(C,T)=>{const L=2*Math.PI*C,I=S+Math.cos(L)*b*T;return o(I/(t.square?.904:.879),A+Math.sin(L)*(E+.026)*T,.025)});for(const C of _?[-.065,.065]:[0])xu(n,e,S+C,A,o((S+C)/.901,A)[2]+.085,E,M,m||a)}return{x:-R,y:A,twin:x||y}}const Aa={shiden:{photos:["r3033","r3034"],file:"./panels/shiden.webp",source:"Skyline RS-X · R30",front:.754,rear:.908,roll:.07,plate:.644,lights:[.518,.77,.682,.098],sockets:[.679,.679,.094,.094],spoiler:"lip"},kagero:{photos:["skyF2","skyR2"],file:"./panels/kagero.webp",source:"Skyline GT-R · R34",front:.752,rear:.946,roll:.23,plate:.362,lights:[.484,.79,.735,.112],sockets:[.718,.747,.094,.122],spoiler:"blade"},hakurei:{photos:["gtr11","gtr0"],file:"./panels/hakurei.webp",source:"Skyline GT-R · R32",front:.697,rear:.909,roll:.21,plate:.355,lights:[.512,.785,.695,.095],sockets:[.699,.702,.103,.103],spoiler:"bridge"},homura:{photos:["rx7159","fdR"],file:"./panels/homura.webp",source:"RX-7 · FD3S",front:.64,rear:.851,roll:.48,plate:.318,lights:[.59,.765,.735,.077],spoiler:"bridge"},yoimi:{photos:["r33F","r33R"],file:"./panels/yoimi.webp",source:"Skyline GTS · R33",front:.728,rear:.934,roll:.28,plate:.307,lights:[.478,.767,.689,.099],sockets:[.689,.696,.091,.104]},raijin:{photos:["suF2","suR"],file:"./panels/raijin.webp",source:"Supra RZ · A80",front:.652,rear:.913,roll:.429,plate:.366,lights:[.582,.758,.683,.068],spoiler:"arch"},wakaba:{photos:["cvF","cvR"],file:"./panels/wakaba.webp",source:"Civic Type R · EK",front:.713,rear:.953,roll:.27,plate:.724,lights:[.774,.898,.737,.084]},anzu:{photos:["efF","efR"],file:"./panels/anzu.webp",source:"Civic SiR · EF9",front:.738,rear:.943,roll:.11,plate:.316,lights:[.525,.707,.72,.081]}},_d=new Map;function a5(n){const t=_d.get(n);if(t)return t;const e=new Rr().load(n,()=>{window.dispatchEvent(new Event("probeloaded"))});return e.flipY=!1,e.anisotropy=4,_d.set(n,e),e}function o5(n,t){t.spoiler&&t.spoiler!=="lip"&&(n.defines.DECK_SHADOW=1);const e=n.clone();return e.uniforms.city=n.uniforms.city,e.uniforms.cedar=n.uniforms.cedar,e.uniforms.drops=n.uniforms.drops,e.uniforms.garage=n.uniforms.garage,e.uniforms.photograph={value:a5(t.file)},e.uniforms.braking={value:0},e.uniforms.bulbs={value:new Ue(...t.lights)},e.uniforms.sockets={value:t.sockets?new Ue(...t.sockets):new Ue},e.uniforms.deckHeight={value:t.rear},e.defines.PHOTO_PANELS=1,e}function yd(n,t,e){const i=n.geometry.getAttribute("uv"),s=t==="rear"?0:t==="front"?416:768,r=t==="rear"?416:t==="front"?768:1024;for(let a=0;a<i.count;a++){const o=i.getX(a),l=e(o,i.getY(a));i.setXY(a,(2+o*1020)/1024,(s+2+(r-s-4)*l)/1024)}}function l5(n,t,e,i){const s=t?n.rear:n.front,r=(s-i)/(s-.115),a=Math.abs(e),o=n.roll*(t?.8:1),l=1-o*e*e-(1-o)*a**(n.roll<.14?34:16),c=(f,p)=>Math.exp(-(((r-f)/p)**2)),h=t?.058*c((s-n.plate)/(s-.115),.163)*(1-Vi.smoothstep(a,.234,.321)):0;return((t?.313+.048*c(.634,.149)-.053*c(.996,.126)-.074*c(0,.102):.294+.049*c(.42,.102)+.059*c(.935,.083)-.092*c(.004,.219)-.034*c(.707,.147))-h)*l}function c5(n,t,e,i){const{tail:s}=t,r=i.sockets;if(!(!r||!e.panels))for(const a of[-1,1])for(const o of[0,1]){const l=r[o],c=i.lights[o],h=r[o+2],d=(g,m)=>{const u=g*2*Math.PI;return[a*(c+Math.cos(u)*h*m/.9),l+Math.sin(u)*h*m]},f=(g,m,u,_,y)=>{ct(n,g,36,3,(x,E)=>{const[A,R]=d(x,et(m,u,E));return s(A,R,_+y*Math.sin(Math.PI*E))})};f(e.trim,.957,1.122,.008,.011),f(t.vintage?e.metal:e.paint,1.065,1.107,.009,.004);const v=ct(n,e.panels,36,6,(g,m)=>{const[u,_]=d(g,m);return s(u,_,.014+.021*(1-m*m))}).geometry.getAttribute("uv");for(let g=0;g<v.count;g++){const[m,u]=d(v.getX(g),v.getY(g));v.setXY(g,.5+.5*m,2+(i.rear-u)/(i.rear-.115)*416/1024)}}}function h5(n,t,e,i){const s=xe(480,64,a=>{const o=a.createLinearGradient(0,6,0,59);o.addColorStop(0,"#81909b"),o.addColorStop(.37,"#f1f4ff"),o.addColorStop(.51,"#b2c7dd"),o.addColorStop(.52,"#677891"),o.addColorStop(1,"#e5e8ef"),a.font="italic 900 52px Arial",a.textAlign="center";const l=e.split(" ")[0].split("").join("  ");a.lineWidth=6,a.strokeStyle="#10131c",a.strokeText(l,240,54,454),a.fillStyle=o,a.fillText(l,240,52,454)}),r=zt(16777215,s);r.alphaTest=.32,ct(n,r,16,3,(a,o)=>t.tail(.568*(a-.5),i+.06*(o-.5),.009))}function d5(n,t,e,i,s){const r=Aa[t.id],{front:a,rear:o,spoiler:l,lights:c}=r,{tail:h,snout:d,top:f}=t;if(c5(n,t,e,r),r.sockets&&!t.vintage){h5(n,t,s,.591),ut(n,e.trim,54,.0044,m=>h((m*2-1)*.978,.538+.018*(2*m-1)**2,.005));for(const m of[-1,1])ut(n,e.trim,20,.004,u=>h(m*(.322+.037*u+.009*Math.sin(u*Math.PI)),et(.542,o-.012,u),.005)),ut(n,e.trim,16,.0035,u=>yt(f(m*(.37+.32*u),et(1.84,t.rearBase+.023,u)),0,.004))}if(t.id==="kagero"||t.id==="hakurei")for(const m of[-1,1]){const u=(_,y,x,E)=>{ct(n,_,14,5,(A,R)=>{const w=2*A-1,M=2*R-1;return h(m*(.633+y*w*(1-.045*M*M)),.427+x*M*(1-.063*w*w),E+.009*(1-w*w))})};u(e.trim,.13,.048,.012),u(t.id==="kagero"&&m<0?e.light:e.metal,.11,.035,.018);for(let _=0;_<3;_++)ut(n,e.trim,8,.0024,y=>h(m*(.527+.209*y),.408+.018*_,.031))}if(t.id==="kagero"||t.id==="hakurei"||t.id==="shiden"){const m=a-(t.id==="shiden"?.101:.12),u=t.id==="hakurei"?.298:.349,_=(y,x,E)=>d((2*y-1)*u*(.936+.067*x),m+(x-.5)*.134+.012*(2*y-1)**2,E);ct(n,e.black,22,8,(y,x)=>_(y,x,.01));for(let y=0;y<4;y++)ct(n,e.trim,20,2,(x,E)=>_(x,.077+.241*y+.092*E,.017+E*.007));for(const y of[0,1])ut(n,y===1?e.paint:e.trim,20,.008,x=>_(x,y,.017))}if(t.id==="homura")for(const m of[-1,1]){const u=(_,y)=>yt(f(m*(.403+.433*_+.048*y-.043*_*y),-1.816+.396*y+.035*_),0,.005);for(const _ of[0,1])ut(n,e.trim,12,.005,y=>u(y,_)),ut(n,e.trim,11,.004,y=>u(_,y));ct(n,e.trim,8,8,(_,y)=>yt(t.side(m,-.835+.031*y+.099*_*(1-y*.46),.245+.327*y+.039*_),m*.011))}for(const m of[!0,!1]){const u=m?r.plate:a*.54,_=m?h:d,y=m?1:-1,x=y*(Math.max(...[-.101,0,.101].map(R=>y*_(.185,u+R)[2]))+.012);X(n,e.trim,0,u,x,.438,.223,.039,.011),Xe(n,i,0,u,x+y*.021,.396,.199).rotation.y=m?0:Math.PI,Jc(n,e,0,u,x+y*.021,.396,m);const E=m?.118:.105;ct(n,e.trim,46,4,(R,w)=>_((2*R-1)*.995,E+w*.046,.009+.022*Math.sin(w*Math.PI)));const A=m?r.plate>.5?.845:r.sockets?.75:.69:a*.857;for(const R of[-1,1])X(n,e.metal,R*.013,A,_(0,A,m?.014:.033)[2],.023,.059,.014,.005).rotation.z=-R*.54}for(const m of[-1,1]){for(let _=0;_<2;_++){const y=h(m*c[_],r.sockets?.[_]??c[2],.064),x=r.sockets?.[_+2]??c[3];nn(n,16717068,...y,x*5.1,x*3.34,.092)}const u=d(.72*m,a-.106,.076);nn(n,10078975,...u,.758,.257,.096),t.id==="homura"?ut(n,e.trim,16,.0035,_=>yt(f(m*(.451+.12*_),et(-1.42,-1.123,_)),0,.005)):ut(n,e.trim,22,.0035,_=>yt(f(m*(.644+.126*_),et(-1.838,-1.045,_)),0,.006))}const p=t.id==="homura"?.574:-.614,v=.195,g=h(p,v)[2]+.068;if(xu(n,e,p,v,g,.065,1,!0),l){const m=l==="arch"?1.168:l==="lip"?o+.038:l==="blade"?1.148:1.047,u=l==="blade"?.806:.757,_=l==="lip"?e.trim:e.paint;ct(n,_,38,14,(y,x)=>{const E=y*2-1,A=x*Math.PI*2;return[u*E,m+.027*Math.sin(A)+.024*Math.cos(A)-.041*E*E,1.998+.112*Math.cos(A)-.102*E*E]});for(const y of[-1,1]){const x=l==="blade"?.598:.698;ct(n,_,16,12,(E,A)=>{const R=E*Math.PI*2;return[y*(x+.035*A+(.052-.029*Math.sin(A*Math.PI))*Math.cos(R)),et(o-.048,m-.012,A),1.87+.071*A+(.14-.054*Math.sin(A*Math.PI))*Math.sin(R)]}),l==="blade"&&(X(n,e.paint,y*u,m-.017,1.914,.025,.107,.272,.009).rotation.x=.053)}l==="blade"&&ct(n,e.trim,32,5,(y,x)=>{const E=y*2-1;return[.787*E,m+.035-.04*E*E+.005*Math.sin(Math.PI*x),1.931+.128*x-.097*E*E]}),l!=="lip"&&X(n,e.light,0,m+.021,2.11,.357,.012,.019,.004)}return{x:p,y:v,z:g+.159,twin:!1}}function wd(n){const{source:t,photos:e}=Aa[n],{author:i,license:s}=al[e[0]];return`<section><h3>${n==="raijin"?"ライバル　":""}${t}</h3>
 <div>${i} · <a target="_blank" rel="noopener noreferrer" href="${s==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/by-sa/4.0/"}">${s}</a></div>
 ${e.map((a,o)=>`<a target="_blank" rel="noopener noreferrer" href="${al[a].url}">${o?"後":"前"}　${al[a].title}</a>`).join("")}
 </section>`}function f5(n,t){n.innerHTML=`<form method="dialog"><button aria-label="出典を閉じる">×</button></form>
 <h2 id="creditsTitle">実写素材　<span>Wikimedia Commons</span></h2>
 ${wd(t)}${wd("raijin")}
 <p>実車写真を切り出し、遠近補正・左右補完・色調整をして立体の車体に投影しました。ナンバー、車名、走行性能はゲーム用です。</p>
 <p>ANZU XR と RAIJIN GT の加工済み外装テクスチャ、ANZU XR のサムネイルは <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> で配布しています。</p>`,n.showModal(),n.scrollTop=0}let Gl;function u5(){if(Gl)return Gl;let n=53;const t=()=>(n=n*16807%2147483647)/2147483647,e=[];for(let s=0;s<46;s++){const r=60+s*19+10*t(),a=.85+5.5*t()**3,o=.045+.29*t()**2,l=Math.round(1e3*o),c=Math.round(r+(404-r)*o),h=(.27+t()*.68).toFixed(2);e.push(`<path opacity="${h}" d="M0 ${Math.round(r)}L${l} ${c}L0 ${Math.round(r+a)}Z"/>`)}const i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 1000" preserveAspectRatio="none" fill="#f4faff">${e.join("")}</svg>`;return Gl='url("data:image/svg+xml,'+encodeURIComponent(i)+'")'}class Mu{constructor(t){P(this,"arms");P(this,"strength",[0,0]);this.arms=[0,1].map(()=>{const e=document.createElement("i");return e.className="pen-speed",e.setAttribute("aria-hidden","true"),e.style.backgroundImage=u5(),t.prepend(e),e})}draw(t,e=0,i=0,s=!1){const r=Math.max(0,s?(t-15)/43:(t-21)/53);for(let a=0;a<2;a++){const o=Math.max(0,(a===0?1:-1)*e),l=Math.round(28*Math.min(.8,r+o*.21+i*.32));this.strength[a]!==l&&(this.strength[a]=l,this.arms[a].style.opacity=String(l/28))}}}const Hl="M64 0L77 -5L84 13L75 9L75 14ZM85 -2L98 -6L102 10L95 6L95 12Z",Sd="M8 27L85 15L79 28L86 28L9 46L14 41L3 44ZM0 57L99 36L90 50L98 49L4 79L11 72L2 75ZM23 6L46 0Q50 32 76 102L64 89L69 103L58 97L60 105Q38 60 23 6Z",p5="M-3 34L101 17L94 26L101 27L0 54L9 47L1 50ZM13 13L37 7L38 69L29 63L26 71ZM54 5L75 0Q81 76 10 104L22 91L3 100Q59 64 54 5Z",m5={キ:Sd,ギ:Sd+Hl,ザ:p5+Hl,ガ:"M4 32L76 17L95 28Q95 57 80 100L71 95L74 104L38 77L63 81Q69 66 72 39L-1 57L7 47L-2 52ZM28 4L55 -3Q52 66 -3 104L6 89L-6 100Q27 59 28 4Z"+Hl,ュ:"M8 26L74 14L86 21L76 85L54 89L60 38L6 49L11 42L3 44ZM-2 82L106 67L97 78L107 81L-3 106L6 96L-5 99Z",ッ:"M-1 29L18 18L32 62L23 58L24 67ZM28 15L48 5L56 50L51 45L46 55ZM75 9L100 1Q91 74 10 104L25 88L7 100Q68 55 75 9Z",ャ:"M-3 38L85 11L101 20L58 69L67 42L-4 62L5 53L-5 57ZM9 8L34 -1Q39 35 69 105L56 95L58 105Q28 69 9 8Z",ァ:"M3 21L88 0L103 11L50 55L68 28L1 42L9 35L-2 38ZM28 45L55 36Q49 91 -4 104L10 93L-6 99Q27 75 28 45Z",ル:"M16 11L40 2Q40 77 -6 105L2 89L-8 99Q17 61 16 11ZM47 6L74 -1L60 71L107 35L94 57L105 50L54 106L38 97Z",ン:"M0 12L27 0L51 39L36 33L40 42ZM-2 76Q51 76 103 3L95 23L107 8Q75 83 1 105L6 98Z","!":"M21 0L60 -4L21 69L8 74ZM5 83L28 75L21 99L-4 106Z"},g5={GRIP:["#5cffe5",[["ギ",0,0,110,102],["ュ",103,25,81,71],["ッ",190,20,79,75],["!",266,14,68,75]]],SKID:["#ff5537",[["ギ",0,0,96,103],["ャ",88,17,68,81],["ァ",153,22,69,70],["ッ",216,22,63,65],["!",275,9,62,73]]],SPIN:["#ffbd37",[["キ",0,3,91,99],["ュ",83,27,66,71],["ル",151,7,76,86],["ッ",227,19,77,68]]],DRIFT:["#ffc34f",[["ザ",0,0,100,104],["ザ",90,7,92,92],["ァ",172,26,69,69],["ッ",238,16,66,70]]],HIT:["#ff3752",[["ガ",0,0,109,99],["ン",109,9,86,91],["ッ",188,22,69,70],["!",252,5,56,86],["!",279,2,57,84]]]},Vl=new Map;function v5(n){if(Vl.has(n))return Vl.get(n);const[t,e]=g5[n],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 378 142">
    <defs>
      <g id="brush">${e.map(([a,o,l,c,h])=>`<path transform="translate(${o} ${l}) scale(${c/100} ${h/100})" d="${m5[a]}"/>`).join("")}</g>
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
  </svg>`,r='url("data:image/svg+xml,'+encodeURIComponent(s)+'")';return Vl.set(n,r),r}const b5={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},x5={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function M5(n){let t=0;const e=x5[n],i=[...n].map(a=>{const[o,l]=b5[a],c=`<path transform="translate(${t})" d="${l}"/>`;return t+=o+1.4,c}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${i}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const Wl=new Map;function _5(n){return Wl.has(n)||Wl.set(n,M5(n)),Wl.get(n)}const Ri=n=>Number.isFinite(n)?n:0;function y5(n){const t=Ri(n.car.speed),e=Math.abs(Ri(n.lateral)),i=Math.max(1,Ri(n.setup.grip)),s=Ri(n.slide),r=e/i;return n.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function w5(n){const t=Ri(n.car.speed),e=Ri(n.slide);return n.phase!=="running"?null:n.car.slip>.38&&t>1.2&&t<14&&!n.drifting?"SPIN":t<9?null:n.direction==="rally"&&n.drifting&&Math.abs(n.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(n.lateral)>.68*n.setup.grip&&n.advice?.brake&&t*3.6>n.advice.limit*1.1?"SKID":null}function S5(n){const t=n.player;return n.phase!=="racing"||Ri(t.speed)<2.6||Ri(t.slip)<.32?null:"SPIN"}function T5(n){const e=(n.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),n.appendChild(e),e}class _u{constructor(t,e,i=()=>"ink"){P(this,"kind");P(this,"mode");P(this,"bubble");P(this,"hideTimer");P(this,"shownAt",-1/0);P(this,"lastSignal","");P(this,"lastHits",0);P(this,"nextSide","left");this.kind=e,this.mode=i,this.bubble=T5(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(S5(t),this.nextSide,Ri(t.player.slip)))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=w5(t)??y5(t));const i=t.lateral>=0?"left":"right",s=e==="DRIFT"?Math.abs(t.driftAngle)*2.8:e==="GRIP"?Math.abs(t.lateral)/t.setup.grip:e==="SPIN"?t.car.slip:t.slide;this.update(e,i,Ri(s))}update(t,e,i){const s=this.mode();if(s==="off"){this.bubble.hidden||this.reset(this.lastHits);return}if(t&&!this.bubble.hidden&&t===this.lastSignal&&this.pressure(i),!t){this.lastSignal="";return}if(t===this.lastSignal)return;const r=performance.now(),a=this.bubble.dataset.effect,l=t==="DRIFT"&&a!=="HIT"||t==="SKID"&&a==="GRIP"?135:t==="SKID"||t==="DRIFT"?490:1250;t!=="HIT"&&r-this.shownAt<l||(this.lastSignal=t,this.show(t,e,r,s),this.pressure(i))}pressure(t){const e=t>.57?"hard":"light";this.bubble.dataset.load!==e&&(this.bubble.dataset.load=e)}show(t,e,i,s){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.dataset.lettering=s,this.bubble.dataset.effect=t;const r={GRIP:630,SKID:900,SPIN:765,DRIFT:1040,HIT:520}[t];this.bubble.style.animationDuration=r+"ms",this.bubble.style.backgroundImage=s==="ink"?v5(t):_5(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.shownAt=i,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},r),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(t=0){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,delete this.bubble.dataset.effect,delete this.bubble.dataset.load,delete this.bubble.dataset.lettering,this.shownAt=-1/0,this.lastSignal="",this.lastHits=t,this.nextSide="left"}}const H=n=>document.querySelector(n),Us=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n+"</svg>",E5=Us('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),R5=Us('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),yu=Us('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),No=n=>Us('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(n?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),A5=Us('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),C5='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',wu=Us('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),Td=Array.from({length:54},(n,t)=>"<i"+(t*9e3/54>=zp?' class="red"':"")+"></i>").join(""),L5=Array.from({length:10},(n,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function P5(){H("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${E5}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${R5}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="dCam" aria-label="運転席に切り替え">${Us('<path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4.15"/>')}</button>
      <button class="icon" id="sound" aria-label="音の切り替え">${No(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${yu}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${A5}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${C5}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${hh.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${Td}</div><div id="fill" class="segments">${Td}</div><div id="point" style="left:${hh/90}%"></div></div>
          <div class="numbers">${L5}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const cs=n=>n.toFixed(3),Ed=new Intl.NumberFormat("en-US"),Ye=(n,t)=>{n.textContent!==t&&(n.textContent=t)};class I5{constructor(){P(this,"time",H("#time"));P(this,"speed",H("#speed b"));P(this,"gear",H("#gear b"));P(this,"rpm",H("#rpm"));P(this,"fill",H("#fill"));P(this,"signal",H("#signal"));P(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));P(this,"status",H("#status"));P(this,"rush",new Mu(H("#rush")));P(this,"bubbles",new _u(H("#hud"),"drag",()=>Z.lettering));P(this,"feedback",H("#feedback"));P(this,"shift",H("#left"));P(this,"gas",H("#gas"));P(this,"hud",H("#hud"));P(this,"msg",H("#message"));P(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));P(this,"until",0);P(this,"stage","");P(this,"phase","");P(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",Ye(H("#pb b"),e?cs(e):"--.---"),this.hud.dataset.mode=t;const i=t!=="beginner";Ye(H("#leftWord"),i?"CLUTCH":"SHIFT UP"),H("#leftCaption").innerHTML=i?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",i?"クラッチと上下スワイプ変速":"シフトアップ"),H("#settings").innerHTML=yu,H("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){Ye(this.feedback,t),this.feedback.className=e?"positive":"negative";for(const i of this.feedback.getAnimations())i.currentTime=0;this.until=performance.now()+740}update(t,e){const i=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(Ye(this.time,cs(s)),Ye(this.speed,String(Math.round((t.result?.trapSpeed??i.speed)*3.6))),Ye(H("#gear em"),"全"+i.spec.gears.length+"速"),Ye(this.gear,i.shifting>0?"–":String(i.gear)),Ye(this.rpm,Ed.format(Math.round(i.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-i.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:p},v)=>{const g=Math.min(400,v===0?i.distance:t.rival.distance);Ye(p,Math.floor(g)+" m"),f.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,H("#hud").classList.toggle("racing",t.phase==="racing"),H("#cars").hidden=t.phase!=="staged",H("#modes").hidden=t.phase!=="staged";const f=Vn();Ye(H("#story"),Qt?"本番へ戻る ›":Yt?(f?"第"+(Z.chapter+1)+"章 "+(Cs()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+Z.cash.toLocaleString()+" ›":"ストーリーへ ›"),Ye(H("#conditions"),me.venues[t.conditions.venue].name+"  /  "+me.weather[t.conditions.weather].name+" ›"),Ye(H("#mountain"),Yt?"峠編 ›":"峠・周回 ›"),H("#hud").classList.toggle("practice",!Yt),H("#hud").classList.toggle("testing",Qt),H("#mountain").hidden=Qt,Ye(H("#cars b"),Qt?"再調整":"車種選択"),H("#cars").setAttribute("aria-label",Qt?"試走を終えて再調整":"車種選択"),Ye(H(".rival b"),f?.driver??"RIVAL"),Ye(H("#cars span"),i.spec.name),H("#point").style.left=i.spec.optimalRpm/90+"%",Ye(H("#shiftPoint b"),Ed.format(i.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((p,v)=>p.classList.toggle("red",v*1e3>=i.spec.redline)),document.querySelectorAll(".segments").forEach(p=>Array.from(p.children).forEach((v,g)=>v.classList.toggle("red",g*9e3/54>=i.spec.redline))),t.phase==="countdown"&&(H("#settings").innerHTML=wu,H("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",l=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=a?"green":o?"count":"",this.lights.forEach((f,p)=>f.className=a||o&&p<4+Math.floor(t.time)?"on":""),Ye(this.status,l));const c=a&&i.gear<i.spec.gears.length&&i.rpm>i.spec.optimalRpm-470&&!i.shifting&&!i.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",i.rpm>=i.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||i.shifting>0),t.mode!=="beginner"?(Ye(H("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),Ye(H("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):Ye(H("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":i.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&i.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":a&&i.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&i.speed<1?"アクセルを長押し":"";Ye(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",this.rush.draw(i.speed,0,i.slip)}}const cr=(n,t=1)=>Math.min(t,Math.max(-t,n)),ar=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Su=(n,t)=>cr(n-t*.52,.49);class Tu{constructor(){P(this,"time",0);P(this,"previousShift",!1);P(this,"reachTime",1);P(this,"lastPreview",!1);P(this,"moving",!1);P(this,"finishTime",0);P(this,"wheel",0);P(this,"torsoRoll",0);P(this,"torsoPitch",0);P(this,"gaze",0);P(this,"nod",0);P(this,"tilt",0);P(this,"lift",0);P(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const i=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=i;const s=this.time,r=!this.moving&&!e.reduced,a=r?Math.sin(2.18*s):0,o=s%8.6,l=(x,E)=>Math.exp(-(((o-x)/E)**2)),c=r?.47*l(1.72,.52)-.34*l(5.72,.6):0,h=e.preview&&r?-.64*l(3.35,.47)+.49*l(4.3,.44):0,d=cr(e.lateral/9.81),f=cr(e.accel/9.81),p=this.moving?Math.max(cr(e.brake),-f):0;this.finishTime=e.won?this.finishTime+i:0;const v=this.finishTime,g=!e.reduced&&v>0&&v<.7?Math.sin(Math.PI*v/.7)**2:0,m=e.hit&&!e.reduced?1:0,u=e.shifting&&this.moving;u&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=u,this.reachTime+=i;const _=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=_*_;const y=Su(e.steering,e.drift);this.wheel=ar(this.wheel,h-cr(y*10.6,1.08),24,i),this.torsoRoll=ar(this.torsoRoll,.102*d-.045*this.reach,8,i),this.torsoPitch=ar(this.torsoPitch,.065*Math.max(0,f)-.125*p-.053*this.reach+.009*a-.08*m,9,i),this.lift=.004*a,this.gaze=ar(this.gaze,c+h*.23-cr(e.steering*1.4+d*.245-e.drift*.93,.55),10,i),this.nod=ar(this.nod,.069*f-.095*p-(u?.1:0)-.08*this.reach+.017*a-.175*g-.128*m,14,i),this.tilt=ar(this.tilt,-.162*d+c*.12+.042*e.drift,11,i)}}const W0={kagero:{kind:"notch",scale:[.918,1,1.047],cabin:[-.464,.59,1.449,1.339],rims:[6,8752021,.213],aero:"blade",lights:"round",panel:[.315,.218]},hakurei:{kind:"notch",scale:[.903,1,1.04],cabin:[-.376,.483,1.52,1.307],rims:[5,7698305,.197],aero:"blade",lights:"round",panel:[.39,.207]},raijin:{kind:"fastback",scale:[.94,1,1.027],cabin:[-.336,.442,1.659,1.276],rims:[5,12435656,.208],aero:"race",lights:"oval",panel:[.284,.17]},homura:{kind:"fastback",scale:[.914,.99,.993],cabin:[-.271,.391,1.691,1.223],rims:[-5,11909565,.203],aero:"blade",lights:"arc",panel:[.38,.208]},wakaba:{kind:"hatch",scale:[.86,.985,.954],cabin:[-.57,1.19,1.82,1.39],rims:[7,15592940,.184],aero:"roof",lights:"tower",panel:[.655,.34]},shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.53,.72,1.34,1.354],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},Mo=n=>n.year<1935||W0[n.id]?.kind==="open";function D5(n,t){const e=(i,s,r,a,o,l,c,h)=>({origin:new B(i,s,r),column:new B(a-i,o-s,l-r),radius:c,rake:h});if(n.year<1935){const i=n.id==="t35"?.151:.264;return e(i,1.066,.615,i,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):n.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):n.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function k5(n,t){const e=new Pe;Nt(e,new ri(1,28,18),new Zr({color:16252159})).scale.set(.133,.149,.155);const s=(r,a,o,l,c=Math.PI)=>{ct(e,l,36,4,(h,d)=>{const f=(2*h-1)*c,p=r+a*d;return[(.134+o)*Math.sin(f)*Math.cos(p),(.15+o)*Math.sin(p),-(.156+o)*Math.cos(f)*Math.cos(p)]})};s(-.69,.09,.001,n.trim),s(-.59,.05,.001,n.paint),s(.082,.128,.001,n.paint),s(.22,.044,.001,t);for(const[r,a,o]of[[-.23,.3,n.paint],[.105,.059,t]])ct(e,o,4,30,(l,c)=>{const h=r+a*l,d=.32+c*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,n.black,1.43),s(-.371,.596,.006,n.smoke,1.36),s(.13,.045,.008,n.metal,1.23);for(const r of[-1,1])Nt(e,new Ze(.022,.022,.012,12),n.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Nt(e,new Ze(.009,.009,.013,10),n.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return X(e,n.trim,0,-.082,-.127,.074,.019,.027,.007),ai(e),e.name="helmet",e}const U5=new B(0,1,0);function Rd(n,t,e,i,s,r){const a=Nt(n,new Uo(.057,.146,4,12),s),o=Nt(n,new Uo(.048,.16,4,12),s);for(const g of[a,o]){const m=g.geometry.getAttribute("position"),u=new Float32Array(3*m.count),_=new ae(3426402),y=new ae(13031140);for(let x=0;x<m.count;x++){const E=m.getY(x);((g===a?E<-.085&&E>-.118:E>.072&&E<.103)?y:_).toArray(u,x*3)}g.geometry.setAttribute("color",new pn(u,3))}const l=new Pe;l.name=t>0?"right-glove":"left-glove",n.add(l),X(l,i,0,0,0,.081,.09,.088,.027),X(l,e.trim,t*.008,.003,.038,.052,.054,.014,.006),X(l,e.paint,t*.037,.002,0,.015,.054,.056,.006),X(l,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),ai(l);const c=new B,h=new B,d=new B,f=new B,p=new B;function v(g,m,u){p.subVectors(u,m),g.position.lerpVectors(m,u,.5),g.scale.y=(p.length()+.052)/.256,g.quaternion.setFromUnitVectors(U5,p.normalize())}return(g,m,u,_)=>{c.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const y=l.position;y.set(t*u*.977,u*.213,0).applyMatrix4(m.matrix),l.quaternion.copy(m.quaternion),t<0&&_>0&&(y.lerp(r,_),y.z+=.052*Math.sin(Math.PI*_),l.rotateX(.56*_)),d.subVectors(y,c);const x=d.length();d.normalize(),f.set(.41*t,-1,.43),f.addScaledVector(d,-d.dot(f)).normalize(),h.lerpVectors(c,y,.5).addScaledVector(f,Math.sqrt(Math.max(.001,.259**2-x**2*.25))),v(a,c,h),v(o,h,y)}}function N5(n,t,e,i){const s=new Pe,r=new Pe,a=new Pe,o=new Pe;s.name="driver",r.name="torso",o.name="steering-wheel";const{origin:l,column:c,radius:h,rake:d}=D5(e,i);s.position.copy(l),n.add(s),s.add(r,o);const f=new Zr({color:15922943}),p=new Zr({vertexColors:!0}),v=new Zr({color:3426402}),g=new Zr({color:3356489}),m=e.year<1935,u=new B(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),_=new Pe;if(s.add(_),m){X(_,v,0,-.31,.005,.319,.274,.192,.065);for(const M of[-1,1])X(_,v,M*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,X(_,v,M*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const y=m?.31:.17,x=Nt(_,new Ze(.025,.031,y,12),g);x.position.copy(c),x.rotation.x=Math.PI/2+d,x.translateY(-y*.5),Nt(_,new Ze(.009,.016,.21,8),t.metal,u.x,u.y-.103,u.z),Nt(_,new ri(.032,10,8),g,u.x,u.y,u.z),ai(_),X(r,v,0,.131,-.014,.354,.283,.171,.064),X(r,v,0,.224,-.034,.405,.127,.162,.052),Nt(r,new Ze(.077,.089,.085,14),t.black,0,.291,-.056);for(const M of[-1,1])X(r,t.paint,M*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-M*.22,X(r,f,M*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;ai(r),r.add(a),a.position.set(0,.297,-.052);const E=k5(t,f);a.add(E),E.position.set(0,.111,-.043),o.position.copy(c),Nt(o,new Ai(h,.016,7,36),g),Nt(o,new Ze(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const M of[0,Math.PI,-Math.PI/2])X(o,m?t.metal:v,h*.5*Math.cos(M),h*.5*Math.sin(M),0,h,.022,.017).rotation.z=M;X(o,f,0,h,0,.018,.032,.032,.005),ai(o);const A=Rd(s,-1,t,f,p,u),R=Rd(s,1,t,f,p,u),w=new Tu;return{root:s,pose:w,update(M,b){w.step(M,b),r.position.set(0,-.245+w.lift,.04),r.rotation.set(w.torsoPitch,w.gaze*.145,w.torsoRoll,"YXZ"),a.rotation.set(w.nod,w.gaze,w.tilt,"YXZ"),o.rotation.set(d,0,w.wheel),r.updateMatrix(),o.updateMatrix(),A(r,o,h,w.reach),R(r,o,h,0)}}}const _o=-1,t0=-2,e0=-3,Qn=[...df].sort((n,t)=>n.year-t.year).concat(xr,ya,Fo),yo=n=>xr.some(t=>t.id===n.id)?_o:ya.some(t=>t.id===n.id)?t0:Fo.some(t=>t.id===n.id)?e0:Math.floor(n.year/10)*10,or=[...new Set(Qn.map(yo))];class F5{constructor(t,e,i,s){P(this,"view");P(this,"finish");P(this,"click");P(this,"trial");P(this,"page",document.createElement("section"));P(this,"road",!1);P(this,"swap");P(this,"previewCar",Qn[0]);P(this,"index",0);P(this,"confirmBuy",!1);P(this,"activeEra",0);P(this,"lastSeen",new Map);P(this,"angle",.954);P(this,"elevation",2.225);P(this,"lastY",0);P(this,"spinning",!1);P(this,"lastDraw",0);P(this,"cockpit",!1);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"pointer",-1);P(this,"last",0);P(this,"dirty",!0);P(this,"canvas");P(this,"opened",!1);this.view=t,this.finish=e,this.click=i,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div><dialog id="photoCredits" aria-labelledby="creditsTitle"></dialog>`,H("#game").append(this.page);const r=H("#photoCredits");H("#details").onclick=a=>{a.target instanceof Element&&a.target.closest("#photoInfo")&&f5(r,this.previewCar.id)},H("#exitCars").onclick=()=>this.close(!1),H("#chooseCar").onclick=()=>this.close(!0),H("#tryCar").onclick=()=>{!Yt||!Bi(Qn[this.index].id)||(this.close(!0),this.trial())},H("#turnL").onclick=()=>this.rotate(-Math.PI/4),H("#turnR").onclick=()=>this.rotate(Math.PI/4),H("#autoSpin").onclick=()=>this.spin(!this.spinning),H("#resetView").onclick=()=>this.resetView(),H("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),H("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},H("#turn").querySelectorAll("[data-angle]").forEach(a=>a.onclick=()=>{this.resetView(),this.angle=Number(a.dataset.angle)*Math.PI/180});for(const a of or){const o=document.createElement("button");o.textContent=a===_o?"SHOW":a===t0?"CLASSIC":a===e0?"FUTURE":a+"s",o.setAttribute("aria-label",a===_o?"モーターショーのコンセプトカー":a===t0?"クラシックカー":a===e0?"未来のGTコンセプト":a+"年代"),o.onclick=()=>{this.showEra(a),o.blur()},H("#eras").append(o)}this.canvas=H("#spinZone"),this.canvas.onpointerdown=a=>{this.pointer===-1&&(this.spin(!1),this.lastY=a.clientY,this.pointer=a.pointerId,this.last=a.clientX,this.canvas.setPointerCapture(a.pointerId))},this.canvas.onpointermove=a=>{a.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(a.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=a.clientY,this.rotate((a.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=a.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",a=>{if(this.opened){if(r.open){a.stopImmediatePropagation();return}if(["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(a.code)){if(a.stopImmediatePropagation(),a.preventDefault(),a.repeat)return;if(a.code==="KeyQ"&&this.rotate(-Math.PI/4),a.code==="KeyE"&&this.rotate(Math.PI/4),a.code==="KeyT"&&this.spin(!this.spinning),a.code==="Home"&&this.resetView(),a.code==="Escape"&&this.close(!1),(a.code==="Enter"||a.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),a.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),a.code==="ArrowUp"||a.code==="ArrowDown"){const o=or.indexOf(this.activeEra)+(a.code==="ArrowDown"?1:-1);this.showEra(or[(o+or.length)%or.length])}(a.code==="ArrowLeft"||a.code==="ArrowRight")&&this.set((this.index+Qn.length+(a.code==="ArrowLeft"?-1:1))%Qn.length)}}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),H("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=H("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),H("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,i=!1,s){if(this.swap=s,this.road=i,this.opened=!0,this.page.hidden=!1,H("#hud").hidden=!0,H("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",Yt),e)return this.set(Math.max(0,Qn.findIndex(r=>r.id===e)));if(t)return this.showEra(_o);this.set(Math.max(0,Qn.findIndex(r=>Z.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??Qn.findIndex(e=>yo(e)===t))}tabs(t){this.activeEra=t,Array.from(H("#eras").children).forEach((i,s)=>i.setAttribute("aria-pressed",String(t===or[s])));const e=H("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),Qn.forEach((i,s)=>{if(yo(i)!==t)return;const r=document.createElement("button");r.dataset.id=i.id,Yt&&r.classList.toggle("eligible",!this.road&&Cs(i.id)),r.style.setProperty("--body-color",i.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(i.id)}"><div><small>${Yt?Bi(i.id)?"所有済み":"¥"+os(i.id).toLocaleString():i.year+" / "+i.drive}</small><strong>${i.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=Qn[t],i=vi(Ro(e.id),e),s=Ho(e.id);this.cockpit&&!Mo(i)&&this.resetView(),H("#seatView").hidden=!Mo(i),this.previewCar=i;const r=yo(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),H("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+Qn.length;const a=os(e.id),o=H("#chooseCar"),l=Bi(e.id);H("#tryCar").hidden=!Yt||!l,o.disabled=!l&&Z.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-Z.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),Yt?(H("#carCount").textContent="¥"+Z.cash.toLocaleString(),H("#garage header span").textContent="所有 "+Z.collection.length+" 台"):H("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(H("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),H("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${Aa[e.id]?'<button id="photoInfo" aria-haspopup="dialog">実写素材 ⓘ</button>':r<0?"<small>ゲーム仕様</small>":""}${Ro(e.id).tireWidth!=="stock"?"<small>幅 "+i.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${Yt&&!this.road&&Vn()?"<em>"+(Cs(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(Bi(e.id)?"所有済み":"¥"+os(e.id).toLocaleString())+"<br>"+Vn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",i.drive,"純正"+e.gears.length+"速 / 装着"+i.gears.length+"速"],["排気量",i.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(i.hp),"HP"],["最大トルク",uf(i),"Nm"],["車両重量",i.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",Oo(i).toFixed(2),"kg/HP"],["シフト目安",i.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?cs(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,i=Mo(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!i||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=Qn[this.index];if(t&&!Bi(e.id)){if(Z.cash<os(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,H("#chooseCar").textContent="¥"+os(e.id).toLocaleString()+" で購入を確定";return}if(!Wp(e.id))return}else t&&!this.swap&&x0(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,H("#hud").hidden=!1,H("#shade").hidden=!1;const i=this.swap;this.swap=void 0,i?i.finish(t?e.id:void 0):this.finish()}}const O5="./previews/shiden.webp",z5="./previews/fuji.webp",B5="./previews/kiri.webp",G5="./previews/nagi.webp",H5="./previews/anzu.webp",V5="./previews/yoimi.webp",W5="./previews/hakurei.webp",X5="./previews/kagero.webp",$5="./previews/homura.webp",q5="./previews/wakaba.webp",Y5="./previews/ibuki.webp",j5="./previews/akari.webp",Z5="./previews/seto.webp",K5="./previews/enrai.webp",Q5="./previews/momo.webp",J5="./previews/reika.webp",tb="./previews/sora.webp",eb="./previews/hayate.webp",nb="./previews/tsuki.webp",ib="./previews/guren.webp",sb="./previews/aerolithe.webp",rb="./previews/firebird.webp",ab="./previews/marzal.webp",ob="./previews/rx500.webp",lb="./previews/hpx.webp",cb="./previews/blitzen.webp",hb="./previews/s76.webp",db="./previews/t35.webp",fb="./previews/ssk.webp",ub="./previews/blower.webp",pb="./previews/lumen.webp",mb="./previews/altair.webp",gb="./previews/astra.webp",vb="./previews/halo.webp",bb="./previews/zenith.webp",Eu={shiden:O5,fuji:z5,kiri:B5,nagi:G5,anzu:H5,yoimi:V5,hakurei:W5,kagero:X5,homura:$5,wakaba:q5,ibuki:Y5,akari:j5,seto:Z5,enrai:K5,momo:Q5,reika:J5,sora:tb,hayate:eb,tsuki:nb,guren:ib,aerolithe:sb,firebird:rb,marzal:ab,rx500:ob,hpx:lb,blitzen:cb,s76:hb,t35:db,ssk:fb,blower:ub,lumen:pb,altair:mb,astra:gb,halo:vb,zenith:bb};class xb{constructor(t,e,i,s){P(this,"host");P(this,"drive");P(this,"back");P(this,"swap");P(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=i,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){Go(!1);const i=b0();this.setVisible(!0);const s=i.map((r,a)=>{const o=Dn(r),l=vi(Ro(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===Z.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${o.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${Eu[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${Oo(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${Wi.length}台から入れ替え可能</span><span>セーブ 0${en}　/　練習用</span></footer>
      </div>`,H("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{x0(i[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,i[a],()=>this.open(t,a))}),this.choices[e??i.indexOf(Z.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const Mb='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',_b='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',yb='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',Xl=n=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+n+"</svg>",wb=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span><button id="comicLibrary" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q7 1 1 3v14q6-2 11 1 5-3 11-1V3q-6-2-11 2v13"/></svg>漫画を読む</button></div>
    <button class="episode" id="storyDrag">${Xl(Mb)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${Xl(_b)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${Xl(yb)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class Sb{constructor(t,e){P(this,"page",document.createElement("section"));P(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=wb,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new xb(this.page,t,()=>this.open(),(i,s,r)=>{e(i,s,()=>{this.open(),r()})}),H("#comicLibrary").onclick=Jp,H("#storyDrag").onclick=()=>t("drag"),H("#storyRoad").onclick=()=>t("road"),H("#storyRally").onclick=()=>t("rally"),H("#practiceRally").onclick=()=>this.picker.open("practiceRally"),H("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),H("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),H("#slotList").onclick=i=>{const s=i.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",i=>{if(!(!this.active||i.ctrlKey||i.metaKey||i.altKey)&&(i.stopImmediatePropagation(),!i.repeat)){if(this.picker.active)return this.picker.key(i);["Digit1","Digit2","Digit3"].includes(i.code)&&this.select(Number(i.code.slice(-1))),(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),this.select(1+(en-1+(i.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Vp(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=vh(en),e=(i,s)=>i>=s.length?"全章クリア　/　クリア後の世界":(i?"続きから　":"")+"第"+(i+1)+"章　"+s[i].title;H("#dragHeadline").textContent=e(t.chapter,me.stages),H("#rallyHeadline").textContent=e(g0(),d0),H("#roadHeadline").textContent=e(t.roadChapter,f0),H("#slotList").innerHTML=[1,2,3].map(i=>{const s=vh(i),r=Dn(s.car);return`<button data-slot="${i}" aria-pressed="${i===en}"><strong>0${i}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),H("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,H("#game").hidden=!1}}const Tb="Feature",Eb={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},Rb={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},Ru={type:Tb,properties:Eb,geometry:Rb},Hn=2240,$l=Math.PI*2,Ad=63710088e-1*Math.PI/180,Cd=Ru.geometry.coordinates;function Ab(n,t){return Math.hypot(t.x-n.x,t.z-n.z)}function Ld(n){const t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+Ab(n[e-1],n[e]));return t}function Pd(n,t,e){let i=0,s=t.length-1;for(;s-i>1;){const l=i+s>>1;t[l]<=e?i=l:s=l}const r=n[i],a=n[s],o=(e-t[i])/(t[s]-t[i]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function Cb(){const[n,t]=Cd[0],e=Ad*Math.cos(t*Math.PI/180),i=Cd.map(([w,M])=>({x:(w-n)*e,z:(t-M)*Ad})),s=Ld(i),r=s.at(-1);let a=0,o=0;for(let w=1;w<i.length;w++){const M=s[w]-s[w-1];M>o&&(o=M,a=(s[w]+s[w-1])/2)}const l=Array.from({length:Hn},(w,M)=>Pd(i,s,(a+M*r/Hn)%r)),c=24,h=Array.from({length:c*2+1},(w,M)=>Math.exp(-.5*((M-c)/8)**2)),d=h.reduce((w,M)=>w+M,0),f=l.map((w,M)=>{let b=0,S=0;for(let C=0;C<h.length;C++){const T=l[(M+C-c+Hn)%Hn];b+=T.x*h[C],S+=T.z*h[C]}return{x:b/d,z:S/d}});f.push(f[0]);const p=Ld(f),v=p.at(-1),g=Hn/v,m=Array.from({length:Hn},(w,M)=>Pd(f,p,M/g)),u=m.map((w,M)=>{const b=m[(M+Hn-1)%Hn],S=m[(M+1)%Hn];return Math.atan2(S.x-b.x,b.z-S.z)}),_=u[0],y=u.map((w,M)=>{if(M===0)return 0;const b=w-u[M-1];return Math.atan2(Math.sin(b),Math.cos(b))});for(let w=1;w<y.length;w++)y[w]+=y[w-1];const x=m[0],E=Math.cos(_),A=Math.sin(_),R=m.map(({x:w,z:M},b)=>{const S=b===0?y[Hn-1]-$l:y[b-1],C=b===Hn-1?$l:y[b+1],T=g*(w-x.x),L=g*(M-x.z);return{x:T*E+L*A,z:-T*A+L*E,y:0,heading:y[b],grade:0,k:(C-S)/2}});return R.push({...R[0],heading:$l}),R}const X0=Cb();function Lb(){const n=[];let t=0,e=0,i=0;for(let s=0;s<=Hn;s++){const r=X0[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-i>12||a&&!o)&&(i-t>=8&&Math.abs(e)>=.0022&&n.push({start:t,end:i+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),i=s)}return n}const Pb=Lb(),Au=1800,Id=5.6,Gr=4.8,Ib=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],sa=Ib.map(([n,t,e])=>({start:n,end:n+t,k:e*Math.PI/180/(t-19)}));function Dd(n){for(const{start:t,end:e,k:i}of sa){if(n<=t||n>=e)continue;const s=Math.min(1,Math.min(n-t,e-n)/19);return i*s**2*(3-2*s)}return 0}function kd(n){return .005+.023*Math.sin(n/80)+.014*Math.sin(n/39)+.01*Math.cos(n/21)}function Db(){const n=[];let t=0,e=0,i=0,s=0;for(let r=0;r<=Au;r++){n.push({x:t,y:e,z:i,heading:s,k:Dd(r),grade:kd(r)});const a=kd(r+.5),o=1/Math.hypot(1,a),l=Dd(r+.5)*o;t+=o*Math.sin(s+l/2),e+=o*a,i-=o*Math.cos(s+l/2),s+=l}return n}const kb=Db(),qi=1500,$0=1200,Ub=3.9,vn=(n,t,e)=>Math.min(e,Math.max(t,n)),Nb=n=>n*n*(3-2*n),Fb=3,Ud=48,ql=8.5,Nd=.0015,Fd=.25,Cu=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],Od=[[104,126,100],[268,82,-44],[396,164,124]],Lu=[...Od,...Od.map(([n,t,e])=>[n+$0/2,t,e])];function zd(n,t=!1){for(const[e,i,s]of t?Lu:Cu){const r=Math.min(n-e,e+i-n);if(r<=0)continue;const a=Math.min(23,t?Math.round(i*.2):i*.2);return s*Math.PI/180/(i-a)*Nb(Math.min(r/a,1))}return 0}function Bd(n){return .071+.024*Math.sin(n/121)+.016*Math.cos(n/52)+.007*Math.sin(n/26)}function Pu(n=!1){const t=[];let e=0,i=0,s=0,r=0;for(let a=0;a<=(n?$0:qi);a++){const o=zd(a,n),l=n?0:Bd(a);t.push({x:e,y:i,z:s,k:o,grade:l,heading:r});const c=n?0:Bd(a+.5),h=1/Math.hypot(1,c),d=zd(a+.5,n)*h;e+=h*Math.sin(r+d/2),i+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const q0=Pu();function Y0(n){const t=Math.floor(n/100)*100;return t>=100&&t<1400?Math.sign(q0[t+48].k):0}const Ob=Pu(!0);function Ca(n){return n==="east"?X0:n==="bay"?Ob:n==="rally"?kb:q0}const zb=q0[qi].y;function mn(n,t){const e=Ca(t),i=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(n/i):0,o=s?n-a*i:i-n,l=vn(Math.floor(o),0,i-1),c=o-l,h=e[l],d=e[l+1],f=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+a*Math.PI*2,grade:f*(h.grade+(d.grade-h.grade)*c),k:f*(h.k+(d.k-h.k)*c)}}function Bb(n,t=0){const{chassis:e,mass:i}=n,s=zo(n),r=i*e.yawRadius**2,a=vn(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=n.grip*Mr(n,br[t])*e.cornerGrip*(1265/i)**.275*br[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*l,braking:Math.min(9.81*o,e.brakeForce/i)}}class Gb{constructor(t,e,i=0,s=!0){P(this,"spec");P(this,"direction");P(this,"weather");P(this,"assisted");P(this,"loop");P(this,"lapLength");P(this,"length");P(this,"car");P(this,"setup");P(this,"phase","ready");P(this,"time",0);P(this,"progress",0);P(this,"offset",0);P(this,"headingError",0);P(this,"yaw",0);P(this,"lateral",0);P(this,"wheelAngle",0);P(this,"steering",0);P(this,"contact",0);P(this,"hits",0);P(this,"peakG",0);P(this,"vmax",0);P(this,"slide",0);P(this,"gas",0);P(this,"brake",0);P(this,"driftAngle",0);P(this,"drifting",!1);P(this,"driftPoints",0);P(this,"driftBonus",0);P(this,"line");P(this,"lock",0);P(this,"climbThrottle",1);P(this,"impacted",!1);P(this,"driftCornerMetres",0);P(this,"driftCorner",-1);P(this,"pullTime",0);P(this,"driftReady",!1);P(this,"counterTime",0);P(this,"scoring",!1);P(this,"eastSpeedPlan");P(this,"events",[]);P(this,"splits",[]);P(this,"turns");this.spec=t,this.direction=e,this.weather=i,this.assisted=s;const r=br[i],a=e==="rally"?.91:1;this.car=new oc(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=Bb(t,i),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?Hn:e==="bay"?$0:e==="rally"?Au:qi,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?Pb:e==="rally"?sa:(e==="bay"?Lu:Cu).map(([c,h])=>{const d=e==="down"?qi-c-h:c;return{start:d,end:d+h,k:mn(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(br[i].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),i=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs(X0[a%this.lapLength].k);r=Math.min(r+2*s,i/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?qi-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return mn(this.progress,this.direction)}get total(){return this.time+this.hits*Fb-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=ql||this.driftCornerMetres>=Ud&&sa[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=Fd?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>Nd?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const i=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*i),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,i,s,r,a){const o=Math.sign(i),l=vn(this.steering*2.2,-1,1),c=s&&e>6&&Math.abs(l)>.22,h=e>ql&&Math.abs(i)>Nd&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&l*o>.22:(!h||this.driftAngle*o<.09)&&(this.driftReady=!1),s||!this.driftReady||r*o>.1?this.counterTime=0:this.steering*o<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,f=c?l*(.31+a*.12):d?o*(.19+this.gas*.075):0,p=c?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(f-this.driftAngle)*(1-Math.exp(-t*p)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const i=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=vn(e.brake,0,1),this.gas=vn(e.gas,0,1)*(1-this.brake),this.steering+=(vn(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=i.speed,o=this.phase==="running",l=this.direction==="rally",c=l&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&i.speed<11;this.climbThrottle=d?vn(this.climbThrottle+(.15-i.slip)*t*2.8,.16,1):1;const f=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),p=this.assisted&&Math.abs(r.k)>.001?f:1,v=c?.17:0;if(i.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*p,v),lateral:this.lateral}),!o)return;if(l&&Math.abs(this.offset)>Gr){const V=vn((Math.abs(this.offset)-Gr)/(Id-Gr),0,1);i.speed*=Math.exp(-t*(.24+.66*V))}const g=(a+i.speed)*.5,m=this.setup,u=this.spec.chassis.wheelbase,_=m.grip/Math.hypot(1,r.grade),y=zo(this.spec),x=l&&this.updateDrift(t,g,r.k,c,e.steer,y.rearTorque),E=vn((i.accel+9.81*r.grade)/_,-1,1),A=E**2*(E<0?.9:.93-.39*y.rearTorque),R=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),w=_*Math.sqrt(Math.max(.085,1-A))*(1-i.slip*.21)*(R&&x?1.1:1),M=mn(this.progress+Math.min(12,g*.24),this.direction),b=Math.min(.42,1.48*u*_/Math.max(145,g**2));let S=Math.tan(b*this.steering+this.driftAngle*.36)/u;if(this.assisted){const V=M.k/(1-M.k*this.offset),$=Math.max(5.6,g*.58),it=Math.abs(e.steer)<.055?0:vn(e.steer,-1,1),dt=this.line??this.offset,Mt=l&&(c||this.drifting),At=Math.min(g*.32,4.5)*it*t*(Mt?.16:1),J=l?Gr+.25:3.05;this.line=vn(dt+At,-J,J);const G=(this.line-dt)/Math.max(.001,t*g),Q=2.08*(this.line-this.offset)/$**2+(1.33*G-2.28*this.headingError)/$;S=V+Q}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(S+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=vn(Math.atan(u*S),-.49,.49);const C=g*Math.tan(this.wheelAngle)/u,T=w/Math.max(g,.7),L=m.response*(1+g/99)*(1+Math.max(0,E)*(.24-.2*y.rearTorque));this.yaw+=(vn(C,-T,T)-this.yaw)*(1-Math.exp(-t/L)),this.yaw=vn(this.yaw,-T,T),this.lateral=g*this.yaw,this.slide=vn(Math.max((Math.abs(C)-T)*g/_,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,i.speed);const I=g*Math.cos(this.headingError)/(1-r.k*this.offset),k=I/Math.hypot(1,r.grade);this.headingError=vn(this.headingError+(this.yaw-r.k*k)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const O=l?Id:Ub;if(Math.abs(this.offset)>O){const V=Math.sign(this.offset);this.impacted||(i.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),i.speed*=Math.exp(-1.15*t),this.offset=V*O,this.headingError=-V*.082,this.yaw=r.k*i.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<O-.46&&(this.impacted=!1);if(this.scoring=!1,l&&R&&x&&!c&&this.gas>Fd&&g>ql&&this.contact===0&&Math.abs(this.offset)<Gr-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const V=sa.findIndex(({start:dt,end:Mt})=>this.progress>=dt&&this.progress<Mt);this.driftCorner!==V&&(this.driftCorner=V,this.driftCornerMetres=0);const $=Math.min(I*t,Ud-this.driftCornerMetres);this.scoring=$>0;const it=vn((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=$,this.driftPoints+=$*(2+5*it),this.driftBonus+=$*(.007+.014*it)}this.progress+=I*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(I,.001),this.progress=this.length,this.phase="finished");const N=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=N&&this.splits.push(this.time-(this.progress-N)/Math.max(I,.001))}}const Hr=n=>{const t=Math.round(Math.max(0,n)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},Qr=n=>[Math.round((n.x*.7-n.z*.714)*.1),Math.round((n.z*.7+n.x*.714)*.1)],Yl={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function Hb(n){const e=Ca(n).filter((a,o)=>o%5===0).map(Qr),i=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...i)-6,Math.min(...s)-6,Math.max(...i)-Math.min(...i)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><polyline id="nextBend" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.6"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const Iu={sweep:"M3 30V26Q3 14 16 8L13 2H30L24 19L20 14Q10 18 10 26V30Z",turn:"M2 30V19C2 12 7 8 14 8H19V1L31 11L19 22V15H14Q9 15 9 20V30Z",hairpin:"M1 31V13a13 13 0 0 1 26 0v4h5l-8.5 12L15 17H20V13a6 6 0 0 0-12 0V31Z"},Vb=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pCam"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4.15"/></svg></button><button id="pLight"></button><button id="pSound"></button><button id="pPause" aria-label="一時停止">${wu}</button><button id="pLeave">タイトル</button></div>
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
    <div id="pNavi"><b aria-hidden="true"><svg viewBox="0 0 32 32"><path fill="currentColor" d="${Iu.turn}"/></svg></b><span></span><strong></strong><small>km/h</small></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class Wb{constructor(t,e,i){P(this,"view");P(this,"audio");P(this,"actions");P(this,"active",!1);P(this,"paused",!1);P(this,"page",document.createElement("section"));P(this,"run");P(this,"direction","up");P(this,"weather",0);P(this,"assist",!0);P(this,"budget",0);P(this,"acc",0);P(this,"keys",new Set);P(this,"touches",new Map);P(this,"padState",0);P(this,"padPresent",!1);P(this,"stageIndex",-1);P(this,"rallyBook",!1);P(this,"mappedBend");P(this,"best",0);P(this,"rush");P(this,"bubbles");P(this,"dots");this.view=t,this.audio=e,this.actions=i,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=Vb,H("#game").append(this.page),this.rush=new Mu(H("#pLive")),this.bubbles=new _u(H("#pLive"),"road",()=>Z.lettering),H("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(Ru));const s=(r,a)=>{H("#p"+r).onclick=()=>{this.audio.unlock(),a()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),i.cars()});for(const[r,a]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=a,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Cam",()=>this.cycleView()),s("Light",()=>{this.run.loop||this.run.phase!=="ready"||(Z.night=!Z.night,rn(),this.lightLabel(),this.budget=1)}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Qt?this.official():this.brief()),s("Home",()=>this.exit()),s("Read",()=>Ao(this.rallyBook?"rally":"road",!0)),s("Continue",()=>{H("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Qt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const a=H("#p"+r);a.onpointerdown=o=>{o.button!==0||this.paused||(o.preventDefault(),a.setPointerCapture(o.pointerId),this.touches.set(o.pointerId,r),r==="Gas"&&this.start())},a.onpointermove=o=>{if(!this.touches.has(o.pointerId))return;const l=a.parentElement.getBoundingClientRect(),c=(o.clientX-l.left)/l.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&o.clientY<l.top+l.height*.09){this.touches.set(o.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(o.pointerId,h?c<.45?"Left":c>.55?"Right":"":c<.46?"Brake":"Gas")},a.onpointercancel=a.onpointerup=a.onlostpointercapture=o=>{this.touches.delete(o.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const a=r.code;if(!H("#pBrief").hidden){if(a==="Tab"){r.preventDefault();const o=["#pHome","#pRead","#pContinue"],l=o.findIndex(c=>H(c)===r.target);H(o[(l+(r.shiftKey?2:1))%3]).focus({preventScroll:!0})}a==="Escape"&&this.exit(),a==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),H("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyF","KeyH","KeyV","KeyR","Enter"].includes(a)&&!(a==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(a==="KeyV"||a==="KeyF")return this.cycleView();if(a==="KeyH"){!this.paused&&this.run.phase!=="finished"&&Z.roadView==="cockpit"&&this.toggleDisplay();return}if(a==="KeyR")return this.retry();if(a==="KeyM")return this.sound();if(a==="KeyP"||a==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Qt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){a==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(a),["Space","KeyW","ArrowUp","Enter"].includes(a)&&this.start()}},!0),window.addEventListener("keyup",r=>{this.keys.delete(r.code)&&r.code==="Space"&&r.preventDefault()})}get book(){return this.rallyBook?d0:f0}get progress(){return this.rallyBook?g0():Mf()}get stage(){return Yt?this.book[this.stageIndex]:void 0}bestKey(){return v0(["nr-pass-v1",Yt?"story":"free",Z.car,this.direction,this.weather,+this.assist].join("-"))}viewLabel(){const t={chase:"追従",bonnet:"ボンネット",cockpit:"運転席",wide:"ワイド"},e=H("#pCam"),i=t[Z.roadView];e.setAttribute("aria-label","視点切替　現在は"+i),e.title=i+"視点　／　視点切替（V・F）",this.page.dataset.view=Z.roadView,this.page.classList.toggle("minimal",Z.minimal)}toggleDisplay(){Z.minimal=!Z.minimal,this.viewLabel(),rn()}cycleView(){this.paused||this.run.phase==="finished"||!H("#pBrief").hidden||(Z.roadView=Z.roadView==="chase"?"bonnet":Z.roadView==="bonnet"?"cockpit":Z.roadView==="cockpit"?"wide":"chase",this.viewLabel(),this.budget=1,rn())}lightLabel(){const t=H("#pLight");t.hidden=this.run.loop||this.run.phase!=="ready",!t.hidden&&(t.setAttribute("aria-label",Z.night?"深夜から夕景に切り替え":"夕景から深夜に切り替え"),t.innerHTML=Z.night?'<svg viewBox="0 0 24 24"><path d="M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12M17 2l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="currentColor"/></svg><span>深夜</span>':'<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" fill="none" d="M2 17h20M6 21h12M12 2v4m-9 0 3 3m15-3-3 3M6 16a6 6 0 1 1 12 0"/></svg><span>夕景</span>',t.setAttribute("aria-pressed",String(Z.night)))}sound(){this.actions.sound(),H("#pSound").innerHTML=No(Z.muted),H("#pSound").setAttribute("aria-label",Z.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=Yt&&t==="rally",this.stageIndex=Yt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(Yt?0:Ls().weather),this.active=!0,this.reset(),Yt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,ca(!1),this.actions.tune()}official(){ca(!1),this.reset()}setup(){if(Qt)return this.tune();if(Yt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,i=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");H("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${i}</div>
      <b>${t?Yl[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+me.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${Dn(Z.car).name}　/　所有 ${Z.collection.length} 台　　所持金 ¥${Z.cash.toLocaleString("ja-JP")}</div>`,H("#pBrief").hidden=!1,H("#pContinue").focus({preventScroll:!0}),Ao(this.rallyBook?"rally":"road")}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),H("#pBrief").hidden=!0,H("#pChapter").hidden=!t,H("#pLeave").textContent=H("#pExit").textContent=Qt?"本番に戻る":"タイトル",H("#pAgain").textContent=Qt?"再試走":"リトライ",H("#pCars").disabled=Qt,H("#pTune").textContent=Qt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,H("#pDrift").hidden=H("#pHand").hidden=!e,H(".p-course").hidden=!!t||this.rallyBook,H("#pWeather").hidden=!!t,t&&(H("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Qt&&t&&(H("#pChapter").textContent="試走中　／　賞金・記録なし"),H("#pSetup").textContent=Qt?"チューニング":t?"走行準備へ":"コース設定",H("#pAgain").hidden=!1,H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!0,H("#pLive").hidden=H("#pDialog").hidden=H("#pPause").hidden=!0,H("#pLeave").hidden=H("#pStart").hidden=!1,this.acc=0,this.budget=1;const i=this.run=new Gb(vi(Z.tuning,Dn(Z.car)),this.direction,this.weather,this.assist);this.lightLabel(),this.viewLabel(),H("#pTrack").classList.remove("slow"),H("#pMap").innerHTML=Hb(this.direction),this.dots=this.page.querySelector("#carDot"),H("#pTitle").textContent=(Qt?"試走　":"")+Yl[this.direction],H("#pMode").textContent=(Qt?"試走　":Yt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":i.loop?"CIRCUIT　 /　"+(i.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[a,o]of[["Hill",!i.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])H("#p"+a).setAttribute("aria-pressed",String(o));H("#pCredit").hidden=this.direction!=="east",H("#pDirection").hidden=i.loop||!!t||e;const s=i.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}H("#pSound").innerHTML=No(Z.muted),H("#pSound").setAttribute("aria-label",Z.muted?"音をオン":"音をオフ"),H("#pCars").textContent=s.name+(Qt?"":"　›"),H("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+Oo(s).toFixed(2)+" kg/HP　回頭 "+Math.round(i.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",H("#pBest").textContent="BEST　"+(this.best?Hr(this.best):"—"),H("#pRoute").textContent=(e?"RALLY SS":i.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+me.weather[this.weather].name,H("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(zb)+" m",H("#pWeather").textContent="天候　"+me.weather[this.weather].name+" ›",H("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",i.loop),H("#pClock").textContent=Hr(0),this.pin(this.page.querySelector("#destination"),r||e?i.lapLength:0),this.update()}help(){if(this.direction==="rally"){H("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}H("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),H("#hud").hidden=H("#shade").hidden=H("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!H("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),H("#pStart").hidden=H("#pLeave").hidden=!0,this.page.classList.add("live"),H("#pLight").hidden=!0,H("#pLive").hidden=H("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){if(this.clear(),this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")return;this.paused=!0,this.audio.pause(!0),H("#pDialog").hidden=H("#pResume").hidden=!1,H("#pSummary").innerHTML='<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2><button id="pLettering"></button> <button id="pDisplay"></button>',this.bubbles.reset(this.run.hits);const t=H("#pLettering"),e=H("#pDisplay");e.title="走行中の運転席の表示を切り替え（H）";const i=()=>{t.textContent="擬音表示　"+Eo[Z.lettering]+"　›",e.textContent="運転席表示　"+(Z.minimal?"最小":"標準")+"　›"};i(),e.onclick=()=>{this.toggleDisplay(),i()},t.onclick=()=>{Z.lettering=Z.lettering==="ink"?"latin":Z.lettering==="latin"?"off":"ink",rn(),i()}}resume(){this.audio.pause(!1),this.paused=!1,H("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,i=this.stage,s=!!i&&rf(i,t);this.audio.beep(i&&!s?"lose":"win");const r=!Qt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?Z.rallyChapter++:Z.roadChapter++);const a=Yt&&!Qt?me.rewards[this.direction]+(t.hits===0?me.rewards.clean:0)+(r?i.bonus:0):0;i&&this.progress>this.stageIndex&&(H("#pAgain").hidden=!0,H("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),Z.cash+=a;const o=Qt?bf(this.bestKey(),t.total):null;let l=Qt||rn();if(e&&!Qt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}H("#pDialog").hidden=!1,H("#pResume").hidden=!0;const c=Qt?o:this.best,h=l?c?(Qt?"前回の試走比　":"前のベスト比　")+(t.total>=c?"+":"−")+Math.abs(t.total-c).toFixed(3)+" 秒":Qt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",f=t.splits.map((m,u)=>`<span>${t.loop?"L":"S"}${u+1} <b>${(m-(t.splits[u-1]||0)).toFixed(2)}</b></span>`).join(""),p=d&&t.driftPoints<(i?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",v=Qt?"試走結果　／　賞金・章・本番記録に影響なし":Yt?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",g=i?(s?Qt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+i.goal:"";if(H("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Qt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${Yl[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${me.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${Hr(t.total)}</h2>
        <b class="${c&&t.total<c?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${Hr(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${f}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${v}</span></div>
      <div class="p-hint">${p}</div>
    </section>`,i&&!Qt){const m=Rp(this.rallyBook?"rally":"road",this.stageIndex,t);Af(H("#pSummary .p-hint"),m,()=>s?this.setup():this.retry())}}pin(t,e){const[i,s]=Qr(Ca(this.direction)[Math.round(e)]);t.setAttribute("cx",String(i)),t.setAttribute("cy",String(s))}showBend(t){const e=t.bend;if(e===this.mappedBend)return;this.mappedBend=e;const i=H("#pNavi"),s=H("#nextBend");if(!e){s.removeAttribute("points"),i.dataset.turn="end",i.setAttribute("aria-label","ゴール");return}const{start:r,end:a,k:o}=e,l=mn(r,t.direction),c=mn(a,t.direction),h=Math.abs(c.heading-l.heading),d=h<1.13?"sweep":h>1.94?"hairpin":"turn",f=[Qr(l)];for(let p=r+5;p<a;p+=5)f.push(Qr(mn(p,t.direction)));f.push(Qr(c)),s.setAttribute("points",f.join(" ")),i.dataset.turn=o>0?"right":"left",i.dataset.bend=d,i.setAttribute("aria-label",(o>0?"右":"左")+(d==="hairpin"?"ヘアピン":d==="sweep"?"緩いカーブ":"カーブ")),H("#pNavi path").setAttribute("d",Iu[d])}update(){const t=this.run,e=t.at,i=t.car,s=(l,c)=>{const h=H("#p"+l);h.textContent!==c&&(h.textContent=c)};if(this.pin(this.dots,t.position),this.showBend(t),H("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t),this.rush.draw(i.speed,t.lateral/Math.max(t.setup.grip,1),Math.max(t.slide,Math.abs(t.driftAngle)),!0);const r=t.bend,a=t.advice,o=a.brake;if(H("#pNavi").classList.toggle("braking",o),H("#pTrack").classList.toggle("slow",o),s("Navi span",r?o?"ブレーキ":a.dist?a.dist+" m":"旋回中":"FINISH"),s("Navi strong",r?String(a.limit):""),s("Clock",Hr(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const l=t.driftCue,c=l==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=l==="counter"||l==="pull"?c>0?"right":"left":"";this.page.dataset.cue!==l&&(this.page.dataset.cue=l),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=c>0?"右":"左",f=l==="pull"?d+" ＋ サイド":l==="counter"?d+"へ切り返す":l==="power"?"アクセル ON":l==="score"?"加点中":"";s("Drift label",f||"DRIFT"),H("#pDrift").classList.toggle("on",l==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),H("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+i.gear),s("Speed",String(Math.round(i.speed*3.6))),H("#pRev i").style.width=Math.min(100,100*i.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),H("#pAlert").classList.toggle("contact",t.time>=.79&&t.contact>0),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(f=>!!f&&f.connected&&f.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=f=>t?.buttons[f]?.value||0,i=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=i&~this.padState;this.padState=i,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(f,...p)=>p.some(v=>this.keys.has(v))||Array.from(this.touches.values()).includes(f),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[f,p]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])H("#p"+f).classList.toggle("held",p);return{gas:h,brake:d,steer:o,handbrake:c}}frame(t){const e=H("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},i=this.run,s=!this.paused&&(i.phase==="running"||i.phase==="countdown");if(s){this.acc+=t;const c=Math.ceil(-i.time),h=i.hits;for(;this.acc>=1/120;)i.step(1/120,e),this.acc-=1/120;i.hits>h&&this.audio.impact(i.car.speed),c>0&&Math.ceil(-i.time)<c&&this.audio.beep(i.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||i.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&i.progress===i.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(i,a,s,!i.loop&&Z.night,Z.roadView),!s)return;if(this.update(),i.progress===i.length)return this.finish();const o=i.car,l=(i.direction==="up"?1:i.direction==="down"?-1:0)*Y0(i.position);this.audio.update({cockpit:Z.roadView==="cockpit",spec:o.spec,rpm:o.rpm,speed:o.speed,throttle:i.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{mountain:i.direction==="up"||i.direction==="down"?i.progress:void 0,offset:i.offset,wall:l?l*5.82-i.offset:0,gravel:i.direction==="rally",drift:Math.abs(i.driftAngle),lateral:i.lateral,brake:i.brake,slide:i.slide,weather:i.weather}})}}const ui=Math.PI,Kn="#ff4138",gn="#f2f8ff",Vr="#07090b",Wr=n=>Math.min(1,Math.max(0,n));function pi(n,...t){return t.forEach((e,i)=>n.addColorStop(i/(t.length-1),e)),n}function Te(n,t,e,i,s,r,a=0){if(n.fillStyle=t,!a)return n.fillRect(e,i,s,r);n.beginPath(),n.roundRect(e,i,s,r,a),n.fill()}function wn(n,t,e,i,s){n.fillStyle=t,n.beginPath(),n.arc(e,i,s,0,2*ui),n.fill()}function hr(n,t,e,i,s,r,a,o){n.strokeStyle=t,n.lineWidth=r,n.beginPath(),n.arc(e,i,s,a,o),n.stroke()}function oe(n,t,e,i,s,r,a=120,o="700 Arial"){const l=o.lastIndexOf(" ");n.font=o.slice(0,l)+" "+s+"px "+o.slice(l+1),n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i,a)}function Gd(n){const t=parseInt(n.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>150}const Xb=[63,6,91,79,102,109,125,7,127,111];function Ss(n,t,e){const i=new Path2D;for(const[s,r]of[[-10,0],[-7,-2.5],[7,-2.5],[10,0],[7,2.5],[-7,2.5]])i.lineTo(n+(e?r:s),t+(e?s:r));return i.closePath(),i}let jl;function Hd(n,t,e,i,s,r,a){jl??(jl=[Ss(0,-22,!1),Ss(11,-11,!0),Ss(11,11,!0),Ss(0,22,!1),Ss(-11,11,!0),Ss(-11,-11,!0),Ss(0,0,!1)]),n.save(),n.translate(i,s),n.transform(r,0,-r*.077,r,0,0),n.translate((1-e)*17,0);const o=String(t).padStart(e);for(const l of o){const c=l===" "?0:Xb[Number(l)];for(let h=0;h<7;h++)n.fillStyle=c&1<<h?a:a+"18",n.fill(jl[h]);n.translate(34,0)}n.restore()}const $b=["#191e25","#8c9cba","#e0e9f9","#515862","#22262b","#4c5665","#191e25"],qb=["#473018","#c19959","#fff2bc","#855d30","#352311","#bc874d","#473018"];function Yb(n,t,e){const i=e?qb:$b,s=n.createConicGradient?.(-ui*.47,0,0),r=s?pi(s,...i,...i.slice(1)):pi(n.createLinearGradient(-t,-t,t,t),...i);wn(n,r,0,0,t),wn(n,pi(n.createLinearGradient(0,-t,0,t),"#111217","#121419","#ccd5df"),0,0,t*.959),wn(n,"#060607",0,0,t*.935),hr(n,r,0,0,t*.916,t*.013,0,ui*2)}function jb(n,t,e){const i=document.createElement("canvas");i.width=Math.ceil(n*2.4),i.height=Math.ceil(n*.56);const s=i.getContext("2d");s.setTransform(2,0,0,2,n*.56,i.height/2);const r=n*.837,a=Math.max(n*.033,1.6),o=t?"#b82515":e?"#ffac42":"#ff4626";s.fillStyle=t?"#6b271c82":"#320601",s.beginPath(),s.moveTo(-n*.19,-a),s.lineTo(r,-.75),s.lineTo(r,.75),s.lineTo(-n*.19,a),s.closePath(),s.save(),s.shadowOffsetY=2.5,s.shadowColor="#000d",s.shadowBlur=3,s.fill(),s.restore(),s.fillStyle=o,s.shadowColor=t?"#de372355":o,s.shadowBlur=t?3:6,s.fill(),s.shadowBlur=0,s.fillStyle=t?"#ef4830":"#fff2b6",s.beginPath(),s.moveTo(0,-1.1),s.lineTo(r,-.5),s.lineTo(r,.42),s.lineTo(0,.22),s.fill();const l=n*.105;return wn(s,"#020306ae",0,1.1,l+1),wn(s,pi(s.createRadialGradient(-l*.27,-l*.3,.3,0,0,l),e?"#fbdfab":"#a6adb5","#37383a","#0d0c0d","#121213",e?"#e7c58f":"#808791"),0,0,l),wn(s,e?"#e0bc7b":"#1a1b20",0,0,l*.34),i}class Zb{constructor(t,e){P(this,"car");P(this,"spec");P(this,"plate",document.createElement("canvas"));P(this,"gauges",[]);P(this,"strip");P(this,"maxRpm");P(this,"maxSpeed");P(this,"lamps",[]);P(this,"light");P(this,"enamel");this.car=t,this.spec=e,this.maxRpm=Math.ceil((t.redline+650)/1e3)*1e3;const i=t.redline*ui/30*t.wheelRadius*3.6/(t.finalRatio*t.gears[t.gears.length-1]);this.maxSpeed=40*Math.ceil(i/40),this.enamel=Gd(e.face),this.light=this.enamel?"#181819":this.classic?"#fff1c0":gn;const s=this.plate;s.width=980,s.height=340;const r=s.getContext("2d");r.setTransform(2,0,0,2,490,170);const{accent:a}=e;switch(this.d){case"classic":case"twin":{const o=this.style%2?1:-1,l=this.classic?119:114,c=this.classic?71+this.style%3*4:77;if(this.round(r,o*l,1,c,"rpm"),this.round(r,-o*l,1,c,"speed"),this.classic)for(const h of[-1,1])this.round(r,h*218,20,23,h===1?"boost":"brake");else for(const h of[-1,1])this.round(r,h*215,10,26,h===1?"boost":"throttle");this.recess(r,0,3,78,117),oe(r,this.name,0,-42,11,this.classic?"#ffe6ac":a,66,this.classic?"bold Georgia":"italic 700 Arial"),oe(r,"km/h",0,this.classic?10:8,12,this.classic?"#efd7a0":gn,50),Te(r,"#e4f5ff35",-27,18,54,1),oe(r,"GEAR",-19,35,9,this.classic?"#efd7a0":gn,28),this.ladder(r,0,-65,7,9,2.9);break}case"centre":{this.round(r,0,1,82,"rpm");const o=this.style%2?1:-1;this.round(r,o*192,13,43,"boost"),this.round(r,-o*202,14,32,"throttle"),this.recess(r,-o*122,3,83,86),this.recess(r,o*115,3,64,86),oe(r,"km/h",-o*122,29,13,gn),oe(r,"GEAR",o*115,30,10,a),oe(r,this.name,-o*123,-50,12,gn,78,"italic 700 Arial"),this.ladder(r,o*119,-52,7,9,3);break}case"retro":this.vfd(r);break;case"race":this.tft(r);break;case"arc":this.halo(r);break}if(!this.gauges.length){const o=pi(r.createLinearGradient(-75,-68,-26,70),"#adcef718","#c3dff80a","#cad6f000");Te(r,o,-213,-67,426,134,4);const l=r.createLinearGradient(0,-70,0,68);l.addColorStop(0,"#00030a97"),l.addColorStop(.09,"#00030a00"),l.addColorStop(.88,"#00030a00"),l.addColorStop(1,"#00101d84"),Te(r,l,-214,-70,428,139,5),Te(r,"#b9cee044",-196,-70,392,1),Te(r,a+"45",-193,68,386,1)}}get d(){return this.spec.dials}get style(){return Math.abs(this.spec.variant)}get layout(){return this.style%3===1?-1:1}get classic(){return this.d==="classic"}get name(){return this.car.name}recess(t,e,i,s,r){const a=e-s/2,o=i-r/2;Te(t,pi(t.createLinearGradient(a,o,a,o+r),"#040509","#131b21","#555963"),a,o,s,r,5),Te(t,pi(t.createLinearGradient(a,o,a,o+r),Vr,"#111a21",Vr),a+1,o+1,s-2,r-3,4)}ladder(t,e,i,s,r,a){for(let o=0;o<s;o++){const l=o/(s-1),c=l>=.95?Kn:l>=.55?"#ffb235":this.spec.accent,h=e+(o-(s-1)*.5)*r;wn(t,"#4c5359",h,i+.4,a+1.1),wn(t,Vr,h,i,a+.9),wn(t,c+"28",h,i,a),this.lamps.push({x:h,y:i,r:a,color:c,rpm:this.car.optimalRpm*(.66+.34*l)})}}round(t,e,i,s,r){const{accent:a,face:o}=this.spec,l=r==="rpm",c=!(l||r==="speed"),h=this.classic,d=ui*(c?.83:h?.69:this.style%3===1?.5:.743),f=ui*(c?1.34:h?1.62:1.514),p=l?this.maxRpm:c?1:this.maxSpeed,v=this.gauges.find(R=>R.radius===s)?.needle??jb(s,this.enamel,h);this.gauges.push({x:e,y:i,radius:s,signal:r,limit:p,start:d,sweep:f,needle:v}),t.save(),t.translate(e,i);const g=this.light;wn(t,"#000c",0,2,s+1.5),Yb(t,s,h&&(this.style%2!==0||this.style===20)),wn(t,o,0,0,s*.909),wn(t,pi(t.createRadialGradient(0,0,0,0,0,s*.91),"#ffffff0b","#00000000","#00000003","#0103056a"),0,0,s*.91);const m=s*.863,u=this.enamel?"#442c15":h?"#ffc968":a,_=t.createRadialGradient(0,0,s*.29,0,0,s*.905);if(_.addColorStop(0,u+"00"),_.addColorStop(.64,u+"08"),_.addColorStop(.86,u+(this.enamel?"26":"30")),_.addColorStop(1,"#03020599"),wn(t,_,0,0,s*.905),!this.enamel&&!c){const R=s*.892;hr(t,u+"df",0,0,R,1.4,d,d+f*(l?this.car.redline/p:1))}if(hr(t,this.enamel?"#18181980":a+"96",0,0,m,c?1:1.5,d,d+f),l){const R=d+f*this.car.redline/p;hr(t,"#f9372269",0,0,m-3,12,R,d+f),hr(t,Kn,0,0,m-1.4,5.6,R,d+f),t.save(),t.rotate(d+f*this.car.optimalRpm/p),t.fillStyle=this.enamel?"#127a60":"#60ffad",t.beginPath(),t.moveTo(m+4,-4.1),t.lineTo(m-6,0),t.lineTo(m+4,4.1),t.fill(),t.restore()}const y=c?10:l?p/200:p/5,x=c||l?5:p>200?8:4,E=h?"bold Georgia":this.style%3===2?"italic 700 Arial":"700 Arial";for(let R=0;R<=y;R++){const w=R%x===0,M=d+f*R/y,b=l&&R*200>=this.car.redline,S=b?this.enamel?"#a80808":"#ff7259":g;t.save(),t.rotate(M);const C=s*(w?.137:R%2?.051:.078);if(w&&!c&&!this.enamel&&Te(t,(b?Kn:u)+"49",m-C-2,-2.2,C+3,4.4),Te(t,w?S:S+"bb",m-C,w?-1.15:-.5,C,w?2.4:1),t.restore(),w){const T=s*(c?.52:.586),L=c?["0","½","1"][R/x]:String(l?R/5:R*5);oe(t,L,Math.cos(M)*T,Math.sin(M)*T+.5,s*(c?.29:l?.196:.153),S,s*.31,E)}}if(oe(t,l?"×1000":r==="speed"?"km/h":r==="boost"?"BOOST":r==="throttle"?"GAS":"BRAKE",0,s*(c?.446:.34),s*(c?.22:h?.117:.124),g,s*.85,E),!c)if(h)oe(t,String(this.car.year),0,-s*.306,9,g,40,"bold Georgia");else for(let R=0;R<3;R++)Te(t,this.enamel?"#373438":a,R*6-8,-s*.32,4,3);hr(t,"#ffffff80",0,0,s*.985,1,ui*1.1,ui*1.58),t.beginPath(),t.arc(0,0,.9*s,0,2*ui),t.clip(),t.fillStyle=pi(t.createLinearGradient(0,-s,0,s*.1),"#a5c7e827","#9bb2e319","#d8e9ff00"),t.beginPath(),t.ellipse(-s*.15,-s*.66,s*1.2,.64*s,-.226,0,ui*2),t.fill(),t.restore()}hand(t,e,i){const{x:s,y:r,radius:a}=e;t.save(),t.translate(s,r),t.rotate(e.start+e.sweep*Wr(i/e.limit)),t.drawImage(e.needle,-a*.28,-e.needle.height/4,e.needle.width/2,e.needle.height/2),t.restore()}vfd(t){const{accent:e}=this.spec;this.recess(t,0,0,440,146),Te(t,"#050d0c",-216,-69,432,137,4),Te(t,pi(t.createLinearGradient(0,-68,0,50),e+"22",e+"09","#0c151600"),-215,-68,430,135,4);for(let s=0;s<=this.maxRpm/1e3;s++){const r=-165+330*s*1e3/this.maxRpm;oe(t,String(s),r,-54,14,s*1e3>=this.car.redline?Kn:e)}const i=-165+330*this.car.optimalRpm/this.maxRpm;oe(t,"▼",i,-42,10,"#ffe587"),this.makeStrip(t),Te(t,e+"77",-190,-8,380,1),oe(t,"×1000",190,-39,11,e),oe(t,"RPM",190,-25,11,e),oe(t,"km/h",58,44,14,e),oe(t,"GEAR",131*this.layout,8,10,e),oe(t,this.name,-128*this.layout,10,14,e,82,"italic 700 Arial"),oe(t,"BOOST",-126*this.layout,56,11,e),this.ladder(t,61,14,5,7,2)}tft(t){const{accent:e}=this.spec;this.recess(t,0,0,444,155),Te(t,"#06090c",-219,-74,438,148,5),this.ladder(t,0,-63,15,17,4),this.makeStrip(t);const i=this.maxRpm/1e3;for(let s=0;s<=i;s++){const r=-182+364*s/i;oe(t,String(s),r,-15,13,s*1e3>=this.car.redline?Kn:gn)}Te(t,e,-41,-3,82,72,4),oe(t,"km/h",-110*this.layout,57,14,gn),oe(t,"r/min",116*this.layout,42,12,e),oe(t,this.name,116*this.layout,59,12,gn,100,"italic 700 Arial"),oe(t,"BRK",-188,56,10,Kn),oe(t,"GAS",188,56,10,e)}makeStrip(t){const e=this.d==="retro",i=this.maxRpm/125,s=e?330:364,r=s/i,a=document.createElement("canvas");a.width=s*2,a.height=50,this.strip=a;const o=a.getContext("2d");o.setTransform(2,0,0,2,0,50);for(let l=0;l<i;l++){const c=l/i,h=c*this.maxRpm,d=h>=this.car.redline?Kn:h>=this.car.optimalRpm?"#ffc551":this.spec.accent,f=e?10+15*(this.style%2?Math.sin(c*1.57):c*c):14+10*c;Te(t,d+"38",c*s-s/2,(e?-14:-25)-f,r-1,f),Te(o,d,l*r,-f,r-.8,f),Te(o,"#ffffffb0",l*r,-f,r-.8,1.8),Te(o,"#03162040",l*r,-2,r-.8,2)}}band(t,e){const i=this.strip;if(!i)return;const s=this.maxRpm/125,r=Math.round(i.width*Math.round(s*Wr(e))/s);r&&t.drawImage(i,0,0,r,50,-i.width/4,this.d==="retro"?-39:-50,r/2,25)}halo(t){const{accent:e}=this.spec;this.recess(t,0,0,438,148),Te(t,"#060a10",-216,-71,432,142,7);const i=pi(t.createRadialGradient(0,63,5,0,45,154),e+"32",e+"14",e+"00");Te(t,i,-214,-70,428,139),this.crown(t,0),oe(t,"km/h",0,50,15,gn),oe(t,"GEAR",116*this.layout,49,11,e),oe(t,"r/min",-117*this.layout,37,12,e),oe(t,this.name,-117*this.layout,55,12,gn,87,"italic 700 Arial"),this.ladder(t,0,-21,9,10,2.9);for(const s of[-1,1])Te(t,e+"66",s*72,9,1,50),oe(t,s<0?"BRK":"GAS",s*190,60,10,s<0?Kn:e)}crown(t,e){t.save(),t.translate(0,32);const i=210,s=90,r=h=>i*Math.cos(h),a=h=>s*Math.sin(h),o=this.maxRpm/200,l=e>0,c=l?Math.round(o*Wr(e)):o;for(let h=0;h<c;h++){const d=ui*(1.1+.8*h/o),f=h*200>=this.car.redline?Kn:h*200>=this.car.optimalRpm?"#f9c839":this.spec.accent;t.strokeStyle=l?f:f+"5c",t.lineWidth=h%5===0?5:3.9,t.beginPath(),t.moveTo(r(d),a(d)),t.lineTo(r(d)*.94,a(d)*(h%5===0?.855:.91)),t.stroke(),!l&&h%5===0&&oe(t,String(h/5),r(d)*.84,a(d)*.74,13,gn)}t.restore()}pedals(t,e){const i=this.d==="race"?42:29,s=this.d==="race"?4:18,r=this.d==="race"?188:190;for(const a of[-1,1]){const o=a*r;Te(t,"#222e36",o-8,s,16,i);const l=Wr(a<0?e.brake:e.throttle)*i;Te(t,a<0?Kn:this.spec.accent,o-8,s+i-l,16,l)}}draw(t,e){const i=t,{accent:s}=this.spec,r=Math.round(e.speed*3.6),a=String(e.gear||"N"),o=e.rpm>=this.car.redline,l=!e.shift&&e.rpm>=this.car.optimalRpm&&e.gear>0&&e.gear<this.car.gears.length,c=o?Kn:l?"#ffcf48":gn;i.save(),i.drawImage(this.plate,-245,-85,490,170);for(const d of this.gauges)this.hand(i,d,d.signal==="speed"?r:e[d.signal]);for(const d of this.lamps){if(e.rpm<d.rpm||e.shift)continue;const f=o?Kn:d.color;wn(i,f+"33",d.x,d.y,d.r*1.65),wn(i,f,d.x,d.y,d.r),wn(i,"#fff8",d.x,d.y-.4,d.r*.5)}if(!e.shift&&(l||o)){const d=this.lamps[this.lamps.length>>1],f=this.d==="retro"?47:63,p=this.d==="retro"||this.d==="arc"?15:18;Te(i,c+"39",d.x-f/2-3,d.y-p/2-3,f+6,p+6,6),Te(i,c,d.x-f/2,d.y-p/2,f,p,3),oe(i,o?"REV":"SHIFT",d.x,d.y+1,p-1,Vr,f-5,"italic 900 Arial")}const h=String(Math.round(e.rpm/10)*10);switch(this.d){case"twin":case"classic":{const d=this.classic?"bold Georgia":"700 Arial",f=this.classic?"#ffe7b3":gn;oe(i,String(r),0,this.classic?-17:-15,this.classic?39:43,f,70,d),oe(i,a,15,37,36,o||l?c:this.classic?f:s,33,d);break}case"centre":{const d=this.style%2?1:-1;oe(i,String(r),-d*122,-3,47,gn,78),oe(i,a,d*115,-4,48,o||l?c:s,55);break}case"retro":{this.band(i,e.rpm/this.maxRpm),Hd(i,r,3,-20,28,1.11,s),Hd(i,e.gear,2,131*this.layout-13,36,.76,o||l?c:"#ffbc67");for(let d=0;d<13;d++)Te(i,d<Math.round(Wr(e.boost)*13)?s:s+"30",-126*this.layout-38+d*6,25,4,17);break}case"race":this.pedals(i,e),this.band(i,e.rpm/this.maxRpm),oe(i,String(r),-110*this.layout,24,55,gn,112,"italic 700 Arial"),oe(i,h,116*this.layout,17,32,c,107),(l||o)&&Te(i,c,-41,-3,82,72,4),oe(i,a,-2,36,a.length>1?65:72,o||l||Gd(s)?Vr:gn,70,"italic 700 Arial");break;case"arc":this.pedals(i,e),e.rpm>0&&this.crown(i,e.rpm/this.maxRpm),oe(i,String(r),0,17,61,gn,126,"italic 700 Arial"),oe(i,h,-117*this.layout,17,28,c,81),oe(i,a,116*this.layout,20,49,o||l?c:s,62);break}i.restore()}}const Si=Math.PI,Pn=318,La=2*Si;function Zl(n,t,e,i,s){const r=document.createElement("canvas");r.width=Math.ceil(e*1.5),r.height=Math.ceil(i*1.5);const a=r.getContext("2d");return a.scale(r.width/e,r.height/i),a.translate(-n,-t),a.lineJoin="round",s(a),o=>o.drawImage(r,n,t,e,i)}function Ko(n,t){return t.forEach((e,i)=>n.addColorStop(i/(t.length-1),e)),n}function Ce(n,t,e,i,s,...r){return Ko(n.createLinearGradient(t,e,i,s),r)}function ds(n,t,e,...i){return Ko(n.createRadialGradient(0,0,t,0,0,e),i)}function _e(n,t,e,i,s=1){const r=new Path2D(t);n.fillStyle=e,n.fill(r),i&&(n.lineWidth=s,n.strokeStyle=i,n.stroke(r))}function de(n,t,e,i=1){n.lineWidth=i,n.strokeStyle=e,n.stroke(new Path2D(t))}function sn(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,La),n.fillStyle=s,n.fill()}function ve(n,t,e,i,s=0,r=La){n.beginPath(),n.arc(0,0,t,s,r),n.strokeStyle=e,n.lineWidth=i,n.stroke()}const Vd=new Map;function j0(n,t){const e=Vd.get(t);if(e)return n.createPattern(e,"repeat");const i=96,s=document.createElement("canvas");s.width=s.height=i;const r=s.getContext("2d"),a=r.createImageData(i,i);let o=1576;const l=()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296),c=Float32Array.from({length:i*i},l);if(t==="hide"){const d=Float32Array.from({length:1152},l);for(let f=0;f<c.length;f++){const p=f%i*24/i,v=Math.floor(f/i)*24/i;let g=9,m=9;for(let u=Math.floor(v)-1;u<=Math.floor(v)+1;u++)for(let _=Math.floor(p)-1;_<=Math.floor(p)+1;_++){const y=2*((u+24)%24*24+(_+24)%24),x=(p-_-d[y])**2+(v-u-d[y+1])**2;x<g?(m=g,g=x):x<m&&(m=x)}c[f]=Math.min(1,(m-g)*2)+c[f]*.24}}for(let h=0;h<c.length;h++){const d=c[(h+c.length-i)%c.length],f=c[(h+i)%c.length],p=t==="hide"?(d-f)*.79+(c[h]-.6)*.5:t==="suede"?c[h]+(d+f)*.36-.86:c[h]-.5,v=h*4;a.data[v]=a.data[v+1]=a.data[v+2]=p>0?235:0,a.data[v+3]=Math.abs(p)*(p>0?60:196)}return r.putImageData(a,0,0),Vd.set(t,s),n.createPattern(s,"repeat")}function Z0(n,t,e="satin"){n.save(),n.globalCompositeOperation="source-atop",n.globalAlpha=t,n.fillStyle=j0(n,e),n.fillRect(-360,-360,850,850),n.restore()}function Jr(n,t,e,i,s){n.save(),n.translate(t,e),n.scale(i,s),sn(n,0,0,1,ds(n,0,1,"#010207ff","#010207ee","#0102077a","#01020700")),n.restore()}function Du(n,t,e,i){sn(n,t,e+1,i+1.3,"#030405"),sn(n,t,e,i,Ce(n,t,e-i,t+1,e+i,"#e3edf4","#585e6b","#26292d","#a1a8aa")),sn(n,t,e,i*.47,"#0b0c10")}function Kb(n,t){const i=t.variant%2===0;ve(n,324,"#110803",34),ve(n,324,ds(n,308,340,"#1c0904","#5f2a11",i?"#793315":"#c2713b","#56260e",i?"#83421f":"#b85d21","#3e1908","#100904"),32),n.save();for(let a=0;a<27;a++)n.rotate(.83),n.translate(Math.sin(3*a)*1.35,.7),ve(n,311+a*.97,a%3?"#46120865":"#ffd59c52",.4+a%4*.17,.1,Si+.9),n.translate(-Math.sin(3*a)*1.35,-.7);n.restore(),ve(n,313,"#e19c60ae",1.5),ve(n,328,"#ffe8b650",2.3),ve(n,329,"#fff8e0bd",1,-2.7,-1.86),ve(n,329,"#fff4dcec",1.4,-1.75,-1.08),ve(n,326,"#fff0c22e",5,-2.33,-1.47);const s=Ce(n,-290,0,290,0,"#ffcc9400","#ffd7a277","#fff3d700","#fff1c1b5","#ffd7a400");ve(n,332,s,3.2,-2.66,-.48),ve(n,336,s,1.3,-2.66,-.48),ve(n,315,ds(n,308,322,"#02010600","#14030380","#240c0200"),14);const r=12+t.variant%3*3;for(let a=0;a<r;a++){const o=La*(a+.5)/r,l=Math.cos(o)*324,c=Math.sin(o)*324;sn(n,l,c+1,4,"#edb37570"),sn(n,l,c,4,"#351602"),sn(n,l,c,2.4,Ce(n,l,c-3,l,c+3,"#fffcb1","#51341e","#caa664"))}}function Qb(n,t){if(t.wheel==="wood")return Kb(n,t);const e=t.wheel==="yoke",i=e||t.wheel==="gt",s=t.wheel==="tour",r=e?-.87:0,a=e?Si+.87:La;n.save(),n.lineCap=e?"round":"butt";const o=ds(n,294,342,"#020407","#191b26","#0d1119","#24272e",i?"#353844":"#414450","#272a31","#121621","#0a0e14","#03040a");ve(n,Pn,"#030405",49,r,a),ve(n,Pn,o,46,r,a);for(const g of[0,Si]){const m=e?.79:i?.97:.78+t.variant%3*.07,u=g-m,_=g+m;n.lineCap="butt",ve(n,Pn,ds(n,294,342,"#050509","#101118","#363a44","#242932","#10141c","#06070c"),45,u,_);for(let y=0;y<6;y++){const x=304+y*5,E=u+y%2*2.55/x;n.setLineDash([.34,5.2]),n.lineCap="round",ve(n,x+.77,"#bcc3d44d",2.2,E,_),ve(n,x,"#020307ec",2.15,E,_)}n.setLineDash([]),n.lineCap="butt";for(const y of[u,_]){n.save(),n.rotate(y),_e(n,"M296 -9L339 -9L339 9L296 9Z",Ce(n,0,-9,0,9,"#10111700","#07090c38","#000008cc","#07090c38","#10111700")),de(n,"M296 3Q320 1 339 3M299 -3Q318 -5 336 -3","#c0cddd54",1.45),de(n,"M296 0Q318 -2 339 0","#010206",2.3);for(const x of[305,315,319,330])de(n,"M"+x+" -3q1 -2 0 -7","#03060b73",1.35);n.restore()}}ve(n,302,ds(n,296,308,"#23252f","#07080e","#03040a","#0b0c0f","#444a54"),12,r,a),ve(n,306,"#adb2bd62",1,r,a),n.save();const l=Math.ceil((a-r)*302/7);n.rotate(r);const c=s?"#888b91":t.accent,h=new Path2D("M299 -1Q301 2 304 4 M304 -1Q301 1 299 4");n.lineWidth=1.35,n.strokeStyle=Ce(n,299,0,304,0,"#38383e",c,"#f4e9d5",c,"#353640"),n.globalAlpha=.8;for(let g=0;g<l;g++)n.stroke(h),n.rotate((a-r)/l);n.restore();const d=Ko(n.createConicGradient(0,0,0),["#bacaf80b","#03050980","#030507ac","#03040680","#8e9fcb1b","#96bde01e","#0c152433","#b8d0f528","#bacaf80b"]);ve(n,Pn,d,44,r,a);const f=Ce(n,-328,0,328,0,"#bacce600","#bddef56a","#ceddf900","#99a9cf5d","#9ea6b91c","#e1eaff97","#aacbff00"),p=e?r:-Si,v=e?a:0;if(n.save(),n.globalAlpha=.14,ve(n,325,f,i?21:14,p,v),n.globalAlpha=i?.19:.28,ve(n,326,f,i?13:8,p,v),n.globalAlpha=i?.32:.67,ve(n,328,f,i?5:2.2,p,v),ve(n,339,f,1.35,p,v),n.globalAlpha=i?.45:.39,ve(n,Pn,j0(n,i?"suede":"hide"),45,r,a),n.restore(),ve(n,340,"#b7d7fc42",1,r,a),!s&&!e){const g=-Si/2,m=i?.049:.035;if(ve(n,Pn,"#03050a",48,g-m-.006,g+m+.006),ve(n,Pn,ds(n,294,342,"#11141d",t.accent,"#fff6df",t.accent,"#292327"),46,g-m,g+m),ve(n,Pn,"#fff8d273",43,g-m+.002,g-m+.006),ve(n,Pn,"#0c0b116c",44,g+m-.006,g+m-.002),i)for(const u of[-1,1])ve(n,Pn,t.trim,45,g+.07*u-.006,g+.07*u+.006)}if(e)for(const g of[-.82,Si+.82])ve(n,Pn,t.accent,45,g-.016,g+.016),ve(n,Pn,"#fffbeca6",43,g-.017,g-.012);n.restore()}function Jb(n,t,e){const i=e.wheel==="wood",r=e.wheel==="gt"||e.wheel==="yoke"||e.wheel==="tour";for(const o of[-1,1,0]){n.save(),o?(n.scale(o,1),n.rotate(.045*(e.variant%3)+.095)):n.rotate(Si/2);const l=Ce(n,0,-33,0,29,"#677283","#2b313c","#14171b","#05070d"),c=Ce(n,0,-28,0,28,"#d0d7df","#757678","#d7cfbd","#696765","#e5dfd3"),h=i||!r&&e.variant%3===2,d=new Path2D(i?"M12 -27Q88 -19 264 -13Q293 -13 316 -26L316 26Q302 14 258 13L12 25Z":"M8 -38L87 -40Q254 -30 284 -55L315 -58L315 57Q284 34 255 32L8 44Z");if(!r)for(let f=0;f<4;f++){const p=108+f*47,v=(i?11:19)-f*1.5;d.moveTo(p+v,0),d.arc(p,0,v,0,La)}if(n.lineWidth=5,n.strokeStyle="#05070b",n.stroke(d),n.fillStyle=h?c:l,n.fill(d,"evenodd"),n.save(),n.clip(d,"evenodd"),n.fillStyle=Ce(n,70,0,301,0,"#010208cc","#07071119","#b4caee0a","#07091315","#00010cdc"),n.fillRect(0,-58,320,116),n.restore(),n.strokeStyle=h?"#f6f6e0ae":"#82939a9e",n.lineWidth=1.35,n.stroke(d),r){if(_e(n,"M80 -27L261 -32Q281 -33 294 -50L288 -18L244 35L72 46Z",Ce(n,136,-36,143,42,"#bdc6ce","#484f5e","#151922","#0c101b","#535965")),_e(n,"M90 -23L256 -28L226 16L83 32Z","#090c13","#535864"),o)for(let p=0;p<3;p++){const v=142+p*35;sn(n,v,-3,14,"#06080c"),sn(n,v,-4,11.7,Ce(n,v,-16,v,7,"#626873","#161c24","#262932")),n.scale(o,1),n.fillStyle=e.accent,n.font="bold 13px Arial",n.textAlign="center",n.fillText((o===1?["−","+",">"]:["<","•","+"])[p],v*o,0),n.scale(o,1)}de(n,"M110 29L232 20L264 -10",e.trim,4),de(n,"M110 32L232 23L264 -7","#f2efe35c",1)}n.restore()}if(r){const o=e.wheel==="tour"?"M-141 -27Q-148 -55 -105 -63Q0 -78 105 -63Q148 -55 141 -27L119 62Q110 95 73 99H-73Q-110 95 -119 62Z":"M-128 -29L-85 -67H85L128 -29L71 91H-71Z";_e(n,o,Ce(n,0,-65,0,82,"#373a42","#1c1e24","#0a0e14","#1c1d23"),"#06070a",8),n.save(),n.globalAlpha=.32,_e(n,o,j0(n,"hide")),n.restore(),de(n,o,"#a2a7b45e",1.6),de(n,"M-79 -53Q0 -59 79 -53","#e4ebff44",1.5)}else{Jr(n,0,4,104,88),sn(n,0,0,74,"#040407"),sn(n,0,0,71,Ce(n,0,-71,0,71,"#b9bbb9","#25292f","#100f10","#55595d")),sn(n,0,0,67,ds(n,41,67,"#070809",i?"#523925":"#20232b","#11141a"));for(let o=0;o<6;o++)Du(n,56*Math.sin(o*Si/3),56*Math.cos(o*Si/3),6.6)}const a=Ce(n,-7,-35,7,22,i?"#ffdf9a":"#f5f9ff","#898a91","#f7f2db","#43444d");r||(sn(n,0,0,45,a),sn(n,0,0,41,Ce(n,-8,-42,6,42,"#484a52","#08090b","#16171a"))),n.textAlign="center",n.font=i?"italic bold 46px Georgia":"italic 900 40px Arial",n.fillStyle="#030407",n.fillText(t.name[0],0,8),n.fillStyle=a,n.fillText(t.name[0],0,5),de(n,"M-18 14L18 14",e.trim,4)}function tx(n,t,e){_e(n,"M-55 -29L52 -29Q78 28 65 49Q89 79 72 113L88 425L-85 425L-71 131Q-59 111 -71 91Q-77 71 -64 48Z",Ce(n,-74,0,73,-12,...e?["#25190f","#523c2f","#705442","#45322a","#251c18"]:["#03050b","#131722","#343946","#191d28","#050713"])),de(n,"M32 -4Q60 54 46 75Q58 94 54 142L68 405",e?"#291707":t.trim,e?3:10),de(n,"M22 -4Q50 54 36 75Q48 94 44 142L60 405",e?"#ac805d99":"#eeeeea66",2);for(const i of[23,53,102])n.save(),n.translate(0,i),_e(n,"M-60 6Q-23 -20 31 -4Q-31 -8 -60 17Z","#06081290"),de(n,"M-53 8Q-20 -11 13 -6","#c3c6d033",2),n.restore();n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=Ce(n,0,0,0,83,"#02030afc","#010207d9","#03040b83","#04050a11","#03030800"),n.fillRect(-85,-32,170,116),n.restore(),_e(n,"M-57 71Q-26 47 43 60Q-26 53 -57 80Z","#080612a0"),de(n,"M-49 74Q-26 58 5 58","#bdc9de47",1.8),Z0(n,.32,"suede")}function ex(n,t,e,i){const s=t.wheel==="yoke",[r,a,o,l]=i?["#24130f","#75442a","#c88955","#f7d2a1"]:s?["#060c16","#2d3e52","#8394a8","#e1f4ff"]:e<1990?["#0d0e13","#39383c","#89847f","#f1debf"]:["#060810","#303742","#778394","#d9e4f2"],c=i?"#b6804e":t.trim,h=(u,_,y,...x)=>Ko(n.createRadialGradient(u,_,0,u,_,y),x),d=(u,_=l)=>{de(n,u,"#07050899",2.5),n.setLineDash([2.3,2.5]),de(n,u,_,1.1),n.setLineDash([])};n.lineCap="round";const f="M-20 -74Q18 -99 49 -59L82 16Q96 27 98 40L122 73L43 126L16 93Q-16 74 -28 31Q-38 -16 -20 -74Z";Jr(n,-2,-60,51,61),Jr(n,-4,43,53,72),n.save(),n.shadowColor="#000e",n.shadowBlur=16,n.shadowOffsetY=8,_e(n,f,r),n.restore(),_e(n,f,Ce(n,-22,18,82,-40,r,a,r,a,r));const p=[[31,-70,1.02,.04],[52,-40,1.04,-.15],[64,-7,.95,-.29],[73,22,.81,-.44]];for(let u=3;u>=0;u--){const[_,y,x,E]=p[u];n.save(),n.translate(_,y),n.rotate(E),n.scale(x,x),_e(n,"M-58 -1C-58 -16 -34 -29 -10 -25Q11 -26 24 -15C40 -4 33 17 20 21L-22 31Q-55 26 -58 -1Z",Ce(n,0,-25,0,20,o,a,r,"#07070a"),r,1.6),de(n,"M-52 -11Q-38 -26 -12 -24",l,1.4),de(n,"M-48 -7Q-33 -17 -21 -16M-32 -16Q-40 -9 -37 -2","#09070b99",2),de(n,"M-34 -15Q-39 -9 -39 -6","#fff5d966",1);const R="M-22 -16Q-11 -27 9 -20C21 -17 34 -9 32 3Q30 20 18 20Q6 24 -8 31L-33 20Q-29 1 -22 -16Z";if(_e(n,R,h(5,-14,39,o,a,r)),_e(n,R,h(6,-15,31,"#f0f8ff35","#a0b1d40e","#10132100")),de(n,"M-21 -16Q-10 -26 8 -20Q25 -16 30 -5","#fff6e88a",1.25),_e(n,"M-2 12Q9 14 23 9Q15 17 -2 15Z","#0405079c"),de(n,"M5 17Q17 17 23 13","#e4eaff4d",1.4),d("M-19 -8Q-16 -19 -2 -17Q19 -16 25 -5","#eee7d3aa"),i)sn(n,1,-1,9.5,"#fac48b88"),sn(n,1,-2,9,"#663818"),sn(n,1,-2,7.5,Ce(n,0,-10,0,5,"#110905","#643d2c"));else if(e<2e3)for(let w=0;w<3;w++)for(let M=0;M<4;M++){const b=-7+M*5,S=-9+w*5+M*.7;sn(n,b,S+1,1.4,"#dedddd4d"),sn(n,b,S,1.4,r)}else _e(n,"M-10 -10Q-5 -16 13 -9L18 -2Q18 5 11 6L-4 4Z",Ce(n,0,-13,2,6,l,o,a,r),r),de(n,"M-5 -7L10 -4",s?t.accent:c,2.7);n.restore()}if(_e(n,"M-19 -54Q-7 -75 13 -76Q17 -55 34 -48Q32 -25 47 -15Q46 3 58 12Q61 33 92 42L24 90L-16 52Z",Ce(n,-15,22,68,-27,r,a,i?o:"#242935",a,r)),d("M10 -70Q14 -52 30 -46Q29 -23 43 -13Q42 4 54 15Q57 33 82 42",i?"#edc898bb":"#b1b5bfb3"),!i){const u=e<1990?l:c;_e(n,"M0 -60Q8 -60 11 -48Q14 -13 44 22L68 42L44 59Q12 26 0 -15Z",Ce(n,1,-52,42,60,l,u,u,r)),de(n,"M18 -42Q23 -4 51 25L69 39",s?t.accent:l,2.4),e>=2e3&&de(n,"M12 -33Q15 6 54 44",r,3)}_e(n,"M16 68Q39 37 75 37Q44 46 32 68Z","#0a060955"),de(n,"M28 53Q43 41 62 39","#fff8e744",1.6);for(const[u,_]of[[12,-50],[23,-17],[38,12]])n.save(),n.translate(u,_),_e(n,"M-8 10Q-1 1 11 0Q-1 4 -8 10Z","#09070c73"),de(n,"M-3 8Q3 3 9 3","#ffeddb3d",1.2),n.restore();const g="M30 79Q4 86 -18 56Q-33 39 -34 19C-46 8 -49 -8 -45 -21Q-52 -39 -40 -56C-33 -66 -14 -66 -10 -54C-7 -46 -12 -38 -10 -29Q-3 -26 -1 -13Q-1 -2 9 8C24 19 35 38 30 79Z";n.save(),n.shadowColor="#030308ef",n.shadowBlur=13,n.shadowOffsetX=9,n.shadowOffsetY=3,_e(n,g,r),n.restore(),n.save(),n.clip(new Path2D(g)),_e(n,g,Ce(n,-36,28,24,3,r,a,o,a,r)),_e(n,g,h(-30,-50,36,o,a,r,r+"00")),_e(n,g,h(-26,-9,33,o,a,r+"00")),_e(n,g,h(-28,7,59,"#15131900","#312f4009","#03050d50")),_e(n,"M-48 -28Q-39 -65 -18 -57Q-23 -38 -11 -29Q-31 -36 -48 -28",h(-34,-49,26,o,a,r)),d("M-43 -26Q-43 -58 -22 -59Q-15 -55 -16 -46L-15 -38"),de(n,"M-42 -21Q-29 -29 -15 -26M-42 -16Q-27 -23 -23 -21M-17 -22L-7 -19",r,2.2),de(n,"M-39 -19Q-28 -26 -16 -24M-41 -13Q-34 -18 -26 -18","#ffe9cb66",1.3),_e(n,"M-38 12Q-18 -4 -11 1L-5 5Q-18 4 -34 20Z","#07050788"),de(n,"M-36 18Q-24 5 -11 5M-23 25Q-14 16 -5 15","#e7f5ff55",1.5),d("M-39 -9Q-38 5 -30 11Q-28 30 -15 44Q-2 63 21 68","#eadfce99"),de(n,"M-12 -36Q-15 -24 -5 -19Q-5 0 9 14Q29 33 20 53","#120d13aa",2),de(n,"M-8 -8Q-4 10 8 16Q22 30 18 43","#e2eaff55",1.25),n.restore(),de(n,"M-45 -21Q-52 -39 -40 -56C-33 -66 -14 -66 -10 -54","#fff7edd4",1.5),de(n,"M-45 -21Q-50 0 -36 15","#fbffef77",1.6),n.save(),n.translate(63,84),n.rotate(-.56);const m="M-61 -13Q-23 -26 53 -18Q62 -5 59 36Q1 43 -57 35Q-65 18 -61 -13Z";if(Jr(n,-2,27,82,37),Jr(n,0,-11,64,28),_e(n,m,Ce(n,-58,0,59,0,r,a,l,a,r),"#06080f",3),_e(n,"M-60 -6Q-5 -16 56 -9L56 18Q0 27 -59 24Z",Ce(n,-59,0,56,0,r,a,r),r,2.2),_e(n,"M-27 -11Q-38 3 -28 23L-36 22Q-46 3 -33 -11Z","#060812ab"),de(n,"M-28 -10Q-36 3 -27 22","#fff6db73",1.2),d("M-22 -7Q-29 2 -23 18","#faf0d488"),de(n,"M-53 29Q0 34 52 26",c,5),_e(n,m,Ce(n,-56,0,57,0,"#02030ca3","#00000000","#e5efff14","#01020519","#04050ca4")),de(n,"M-48 35Q2 42 55 34","#080912b3",2.6),de(n,"M-55 -8Q-8 -15 53 -11","#eef1f578",1.5),d("M-54 20Q3 23 52 15","#ffe7d68c"),i)Du(n,12,4,9),n.setLineDash([3,2]),de(n,"M-45 -2L40 -4M-45 17L40 14","#ffedaf99",1.5),n.setLineDash([]);else for(let u=0;u<3;u++)de(n,"M-7 -3L-17 10",u===2?c:s?t.accent:l,6),n.translate(10,0);n.restore(),Z0(n,i?.4:.38,i?"hide":"suede")}class nx{constructor(t,e){P(this,"hoop");P(this,"glove");P(this,"sleeve");P(this,"grip");this.grip=e.wheel==="yoke"?.24:.32,this.hoop=Zl(-349,-349,698,698,s=>{Jb(s,t,e),Qb(s,e),Z0(s,.21)});const i=e.wheel==="wood"||t.year<1980;this.glove=Zl(-88,-124,245,300,s=>ex(s,e,t.year,i)),this.sleeve=Zl(-89,-33,178,467,s=>tx(s,e,i))}draw(t,e){const i=.65*Math.tanh(e.wheel/.65);t.save(),t.rotate(i),this.hoop(t),t.restore();for(const s of[-1,1]){const r=s===-1?e.reach:0,a=i*s-this.grip,o=r*(1-r),l=Math.cos(a)*Pn*(1-r)+418*r+190*o,c=Math.sin(a)*Pn*(1-r)+248*r-168*o,h=(a*.79+.1)*(1-r)+.33*r+.38*o,d=63*Math.cos(h)-84*Math.sin(h),f=63*Math.sin(h)+84*Math.cos(h);t.save(),t.scale(s,1),t.translate(l,c),t.save(),t.translate(d,f),t.rotate(-Math.atan2(570-l-d,392-c-f)),this.sleeve(t),t.restore(),t.rotate(h),this.glove(t),t.restore()}}}function ix(){const n=document.createElement("canvas");n.width=128,n.height=32;const t=n.getContext("2d");for(let e=0;e<4;e++){const i=e===3;t.save(),t.translate(16+e*32,16),t.rotate([.08,-.25,.36,-.58][e]);const s=t.createLinearGradient(0,-13,0,13);s.addColorStop(0,i?"#f8ffffce":"#060d27bd"),s.addColorStop(.52,i?"#badbff9c":"#0a2d411d"),s.addColorStop(.83,"#a0d5ffbd"),s.addColorStop(1,"#f3faffff"),t.fillStyle=s,t.beginPath(),e===1?(t.moveTo(-2,-15),t.bezierCurveTo(-5,-4,-13,10,0,13),t.bezierCurveTo(12,12,7,-5,-2,-15)):t.ellipse(0,0,e===2?9:12,13,0,0,Math.PI*2),t.closePath(),t.shadowBlur=2.4,t.shadowColor="#01071ed8",t.fill(),t.shadowBlur=0,t.strokeStyle="#a4c8e976",t.lineWidth=1.1,t.stroke(),t.beginPath(),t.ellipse(e===1?-2:-4.5,-6,1.5,3.1,.62,0,Math.PI*2),t.fillStyle="#f9ffffeb",t.fill(),t.restore()}return n}function Wd(n,t,e,i,s,r,a){n.save(),n.translate(t,e),n.rotate(s),n.scale(r,r);const o=-i/r,l=(c,h)=>{n.strokeStyle=c,n.lineWidth=h,n.stroke()};n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(0,0),n.lineTo(o*.14,7),n.lineTo(o*.46,10),n.lineTo(o*.55,2),l("#080b11",9),l(a?"#283442":"#475668",5),l("#151e29",2.5),n.beginPath(),n.moveTo(o,1),n.quadraticCurveTo(o*.55,-5,o*.12,1),l("#00071368",10),l("#070a0f",6),n.beginPath(),n.moveTo(o*.96,-1),n.quadraticCurveTo(o*.55,-7,o*.16,-1),l(a?"#52647b":"#8192a0",1.45),n.beginPath(),n.moveTo(o*.59,-2),n.lineTo(o*.51,-2),l("#090f18",12),l("#283345",6),n.restore()}class sx{constructor(t){P(this,"spec");P(this,"beads",[]);P(this,"atlas");P(this,"phase",0);P(this,"weather",-1);P(this,"single");P(this,"seed");this.spec=t,this.single=t.wheel==="yoke"||t.wheel==="gt"&&t.variant%3===1,this.seed=17+t.variant}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}seedBead(t,e){t.x=this.random(),t.y=this.random(),t.size=3.5+this.random()**3*(e?8:11),t.life=1+this.random()*4,t.kind=e&&this.random()>.42?3:Math.floor(this.random()*3)}draw(t,e,i,s){if(this.spec.open||e.glassBase<=0)return;const r=e.glassBase,a=Math.min(i*.86,s)/900,o=e.weather===2,l=e.weather!==0,c=Math.min(1.4,e.speed/40),h=e.reduced?0:Math.min(e.dt,.18);if(e.weather!==this.weather&&(this.weather=e.weather,this.phase=0,l)){for(this.atlas??(this.atlas=ix());this.beads.length<290;)this.beads.push({x:0,y:0,size:0,life:0,kind:0});for(const x of this.beads)this.seedBead(x,o)}const d=r+14*a,f=r*.93,p=i*.5+(this.single?0:f*.68),v=p-f*.89,g=Math.min(.18,38*a/f),m=this.single?Math.PI-g:1.68,u=x=>g+(m-g)*(.5-.5*Math.cos(Math.min(1,x)*Math.PI*2)),_=this.phase;l&&!e.reduced?this.phase=(_+h*(.72+c*.21))%(o?2.1:1.36):this.phase=0;const y=u(this.phase);if(l){if(!e.reduced){const M=(b,S)=>{t.save(),t.translate(b,d);const C=(I,k,O,N,V)=>{t.beginPath(),t.arc(0,0,I,Math.PI+k,Math.PI+O),t.strokeStyle=o?"#ddebff":"#abcdf7",t.globalAlpha=N,t.lineWidth=a*V,t.stroke()};C(S,g,m,o?.16:.072,o?8:4),C(S+3*a,g,m,.125,1.2);const T=this.phase<.5?-1:1,L=Math.min(1,Math.abs(y-g)*3,Math.abs(m-y)*4);if(L>.01)for(const I of[.39,.61,.77,.82,.92]){const k=Math.max(g,Math.min(m,y+T*(1.07-I)*.65));C(S*I,Math.min(y,k),Math.max(y,k),.105*L,1.6)}t.restore()};this.single||M(v,f*.86),M(p,f)}const x=u(_),E=(e.reduced||this.phase<_?g:Math.min(x,y))-.008,A=(e.reduced?g:_<.5&&this.phase>=.5?m:Math.max(y,x))+.008,R=(M,b,S)=>{const C=M*M+b*b;if(C>S*S||C<.0144*S*S)return!1;const T=Math.atan2(b,M);return T>=E&&T<=A};t.save();const w=e.reduced?100:o?175:this.beads.length;for(let M=0;M<w;M++){const b=this.beads[M];if(b.life<=0){if(h===0||(b.life+=h,b.life<=0))continue;this.seedBead(b,o)}if(b.life-=h,b.life<=0)continue;const S=h*(b.size/14)**3;if(b.y+=S*(.13-c*.42),b.x+=S*c*(b.x-.5)*.35,b.y<0||b.y>1||b.x<0||b.x>1){b.life=0;continue}const C=b.x*i,T=d-b.y*r;if(R(p-C,T,f)||!this.single&&R(v-C,T,f*.86)){b.life=-.21;continue}const L=b.size*a,I=Math.min(1,Math.abs(b.x-.5)*2.8+Math.abs(b.y-.54));if(t.globalAlpha=Math.min(1,b.life*5)*(.3+I*.49),!o&&c>.42&&b.size>10&&!e.reduced){const k=L*c*.54;t.strokeStyle="#c3ddff46",t.lineWidth=.13*L,t.beginPath(),t.moveTo(C,d-T),t.lineTo(C-k*(b.x-.5),d-T+k),t.stroke()}t.drawImage(this.atlas,b.kind*32,0,32,32,C-L/2,d-T-L/2,L,L)}t.restore()}this.single||Wd(t,v,d,f*.86,y,a,e.night),Wd(t,p,d,f,y,a,e.night)}}function ue(n,t,e,i,s,r,a,o=.345,l="#11151c",c=!1){return{variant:n,dash:t,dials:e,wheel:i,accent:s,trim:r,face:l,eye:a,side:o,open:c}}const n0={shiden:ue(0,"box","twin","sport","#ffb350","#a87747",1.224),fuji:ue(1,"box","retro","tour","#a9fba7","#755649",1.285,.37),kiri:ue(2,"box","centre","sport","#f8e3a7","#f47439",1.188,.322),nagi:ue(3,"wrap","retro","gt","#68fdd1","#59879e",1.118,.31),anzu:ue(4,"box","twin","sport","#ffd77e","#bdbabd",1.243,.286,"#e8debd"),yoimi:ue(5,"wrap","retro","tour","#95ffc7","#906d4e",1.26,.37),hakurei:ue(6,"wrap","twin","gt","#ff8053","#a4afbe",1.19,.351,"#deddd1"),kagero:ue(7,"wrap","twin","sport","#e3f5ff","#cc3440",1.203,.357),homura:ue(8,"curve","centre","sport","#ff9946","#cc703f",1.168,.354),wakaba:ue(9,"box","centre","gt","#ff693d","#d52531",1.242,.309,"#efefdf"),ibuki:ue(10,"wrap","twin","gt","#ff5743","#527fb1",1.237,.361),akari:ue(11,"curve","retro","sport","#ff8e28","#a7b1bf",1.095,.365,"#151412",!0),seto:ue(12,"box","twin","tour","#bce8fc","#7494a4",1.317,.372),enrai:ue(13,"alloy","centre","gt","#ffc666","#d9d7c8",1.175,.349),momo:ue(14,"curve","twin","sport","#ff763e","#d05e34",1.243,.317,"#d7deda"),reika:ue(15,"alloy","centre","sport","#b6efff","#b35240",1.091,.365,"#111720",!0),sora:ue(16,"curve","arc","tour","#82c8ff","#ae9175",1.259,.372),hayate:ue(17,"wrap","race","gt","#ffd850","#bad84b",1.211,.334),tsuki:ue(18,"alloy","arc","tour","#9fedff","#93a8b8",1.154,.355),guren:ue(19,"curve","race","gt","#ff5139","#da2423",1.191,.356),aerolithe:ue(20,"heritage","classic","wood","#facb71","#9b6d40",1.265,.294,"#e7cf9e"),firebird:ue(21,"alloy","classic","gt","#ffd997","#de4337",1.284,0,"#181613"),marzal:ue(22,"alloy","twin","wood","#ffd183","#d9c292",1.092,.297),rx500:ue(23,"box","centre","sport","#ffa635","#fb9731",1.014,.302),hpx:ue(24,"wing","retro","gt","#a0d4fc","#9b4543",1.013,.3),blitzen:ue(25,"heritage","classic","wood","#ffde92","#a86038",1.354,.25,"#eddab1",!0),s76:ue(26,"heritage","classic","wood","#ffc47b","#b3311c",1.545,.264,"#211c18",!0),t35:ue(27,"alloy","classic","wood","#e3eafb","#5793af",1.216,.151,"#eeeada",!0),ssk:ue(28,"heritage","classic","wood","#ffd689","#926140",1.328,.264,"#131517",!0),blower:ue(29,"heritage","classic","wood","#dfefab","#477161",1.448,.263,"#eae9d0",!0),lumen:ue(30,"wing","arc","yoke","#6fffe0","#42bda7",1.134,.217),altair:ue(31,"alloy","race","gt","#ff8054","#f73933",1.103,.282),astra:ue(32,"wing","race","yoke","#cbf4ff","#9daccc",1.105,.21),halo:ue(33,"curve","arc","yoke","#ffaf45","#ff9a21",1.139,.281),zenith:ue(34,"wing","arc","yoke","#c7a1ff","#8866da",1.117,0)};function ku(n){return n0[n.id]??n0.kagero}function Uu(n,t){const e=ku(n),i=n.year<1935?.52:.04,s=n.year<1935?.18:n.year>=2027?.64:n.id==="firebird"?1.31:n.id==="homura"?1.15:.12-t;return{seat:e,z:i,near:i+s}}function qt(n,t,e,i,s,...r){const a=n.createLinearGradient(t,e,i,s);return r.forEach((o,l)=>a.addColorStop(l/(r.length-1),o)),a}function ye(n,t,e,i,s=1){const r=new Path2D(t);n.fillStyle=e,n.fill(r),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke(r))}function Re(n,t,e,i=1){n.strokeStyle=e,n.lineWidth=i,n.stroke(new Path2D(t))}function pe(n,t,e,i,s,r,a,o,l=1){n.beginPath(),n.roundRect(t,e,i,s,r),n.fillStyle=a,n.fill(),o&&(n.strokeStyle=o,n.lineWidth=l,n.stroke())}const ze="#07080d",tn="#020307",mi="#737e8e";function rx(n){const t=document.createElement("canvas");t.width=t.height=96;const e=t.getContext("2d"),i=e.createImageData(96,96);let s=16347;for(let r=0;r<i.data.length;r+=4)s=s*48271%2147483647,i.data[r]=i.data[r+1]=i.data[r+2]=s%2===0?0:255,i.data[r+3]=s%16;return e.putImageData(i,0,0),n.createPattern(t,"repeat")}function Le(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fillStyle=s,n.fill()}function K0(n,t,e){Le(n,t,e,6,tn),Le(n,t,e,5,qt(n,t-3,e-4,t+4,e+2,"#c9d4e0","#344154","#8f9bad")),Re(n,`M${t-2} ${e-2}l4 4`,ze,2)}function ax(n,t,e,i){n.save(),n.translate(452,-57),n.transform(1,.022,-.08,1,0,0);const s=e?i<1995?"#ffba72":t.accent:"#dddeda";ye(n,"M0 2L200 0L210 76H1Z",qt(n,0,0,0,65,"#10131a","#030306","#101826"),"#080a0e",5),Re(n,"M4 0L196 -1","#78879d61",2);const a=["M-1 -6Q12 0 -1 6Z M-5 -4L-14 -1 M-5 0L-14 3 M-5 4L-14 7 M-9 -6Q-12 -2 -9 0T-9 7","M-12 -7H12V6H-12Z M-5 4Q-2 1 -5 -1L-5 -4 M0 4Q3 1 0 -1L0 -4 M5 4Q8 1 5 -1L5 -4","M-5 6L-8 -5Q0 -8 8 -5L5 6Z M-15 0H-10 M10 0H15 M0 -9V-13 M-12 -10L-8 -8 M12 -10L8 -8","M-10 1L-7 -6L7 -6L10 1V5H-10Z M-8 5V9 M8 5V9 M-6 1H-4M6 1H4"];for(let o=0;o<4;o++)n.save(),n.translate(27+o*48,26),pe(n,-23,-24,46,70,6,"#020305","#232530",1.6),pe(n,-20,-22,40,57,5,qt(n,-18,-22,-9,31,"#586372","#2b3341","#171d28","#0e1118","#1a202c")),Re(n,"M-17 -19L17 -19","#b7cce55e",1.4),o===3&&i<1990?K0(n,0,1):(n.globalAlpha=.86,Re(n,a[o],s,1.7),pe(n,-7,13,14,3,1,o===0&&e?"#ffbc64":"#06070a")),n.restore();n.restore()}function ox(n,t,e,i){n.save(),n.translate(-525,-29),n.transform(1,-.026,.09,1,0,0);const s=i?e<1990?"#ffbc69":t.accent:"#cbd0d7";if(pe(n,-112,-31,230,75,9,ze,"#394454",3),pe(n,-107,-27,219,59,7,"#080c11","#232933",1.5),e<1990){for(let r=0;r<22;r++)pe(n,-93+r*9,-14,4,r%5===0?13:8,1,r<11?"#5ea6df":"#ed6d54");pe(n,-97,3,197,6,2,"#020407","#292e39",1.6),pe(n,-31,-3,21,19,4,qt(n,0,-3,0,14,"#c2c5c8","#191b23","#343945"))}else{pe(n,-63,-19,124,37,3,"#080f14","#28313a",1),n.fillStyle=s,n.textAlign="center",n.font="600 19px monospace",n.fillText("22.0°",-21,8),n.font="600 12px Arial",n.fillText("AUTO",34,5);for(let r=0;r<2;r++){const a=r?85:-86;Le(n,a,0,22,qt(n,a-10,-21,a+8,23,"#d5dce4","#131d2f","#82909d","#1c222a")),Le(n,a,0,19,qt(n,a-19,-19,a+13,18,"#455061","#0a0e15","#10131c")),Le(n,a,0,14,"#151b25"),Re(n,`M${a+2} -10l2 -7`,s,2.8)}}n.restore()}function Kl(n,t,e,i,s,r){n.save(),n.translate(t,e);const a=s?155:243;n.transform(1,s?.035:-.04,s?-.2:.16,1,0,0);const o=qt(n,0,-64,0,64,"#85929e","#303540","#10151c","#454852"),l=i.dash==="alloy"?mi:"#2f3640",c=h=>{for(let d=-2;d<=2;d++)pe(n,h*d*.18-2,-43,4,87,1,"#222b35");for(let d=-36;d<=36;d+=12)pe(n,-h/2,d,h,7,1,qt(n,0,d,0,d+7,"#69798a","#2b3440","#1d222d","#05070a"));pe(n,-h/2,-47,h,94,4,qt(n,0,-47,0,46,"#01030ad6","#0103080a","#01020503","#01030a58")),pe(n,-20,-8,40,12,4,qt(n,0,-7,0,5,l,"#0d1018"),tn,2),pe(n,-16,-5,32,4,1,qt(n,-16,0,16,0,mi,"#f3f8ff",mi))};if(r)for(const h of s?[0]:[-63,63]){if(n.save(),n.translate(h,0),Le(n,0,0,61,tn),Le(n,0,-1,58,o),Le(n,0,0,55,qt(n,-48,-19,46,31,mi,"#13161d","#a2b3c4","#f6f6f9","#393e4b")),Le(n,0,0,52,ze),n.beginPath(),n.arc(0,0,46,0,Math.PI*2),n.clip(),n.rotate(s?-.17:.06),i.dash==="alloy"||i.dials==="race"){for(let d=0;d<6;d++)n.rotate(Math.PI/3),ye(n,"M7 -3Q30 -6 48 -22L51 -6Q24 1 8 3Z",qt(n,26,-15,31,3,mi,"#3d4755","#11141d"),tn),Re(n,"M12 -4 Q30 -7 43 -18","#b8cddd8c",2);Le(n,0,0,14,o),Le(n,0,0,10,tn),pe(n,-8,-2,16,4,1,i.trim)}else c(114);n.restore()}else{const h=i.dash==="box"?6:18;pe(n,-a/2-8,-60,a+16,120,h+5,o,tn,3),pe(n,-a/2,-51,a,102,h,"#04060b","#080a10",3);for(let d=0;d<(s?1:2);d++)n.save(),n.translate(s?0:a*(d-.5)/2,0),c(s?a-9:a/2-10),n.restore();if(s||pe(n,-5,-55,10,110,1,qt(n,-5,0,5,0,l,ze)),s){pe(n,87,-42,20,84,7,ze,"#384352",2),pe(n,91,-33,12,66,3,qt(n,0,-32,0,34,tn,mi,tn));for(let d=-28;d<=28;d+=7)pe(n,91,d,12,3,1,d===0?"#dbe4ec":tn)}}n.restore()}const Nu=n=>[3,7,8,12,13,14].includes(n.variant),Fu=n=>n.dials==="classic"&&(n.open||n.dash==="heritage"),Ou=-463,zu=-173,Bu=n=>Math.PI*(.81+1.38*n);function Gu(n,t,e,i,s){n.save(),n.translate(t,e);const r=Fu(s),a=[ze,mi,"#f5fbff","#262d33","#7c8b9d","#20262e","#99afc3"],o=qt(n,-39,-46,44,48,...r&&s.variant!==27?["#34221c","#af824e","#fff1da","#392820","#947451","#ffe5aa","#635344"]:a);Le(n,0,4,64,"#000711a8"),Le(n,0,0,62,ze),Le(n,0,0,59,o),Le(n,0,0,54,tn);const l=r&&[25,27,29].includes(s.variant),c=l?"#261b10":r?"#ffe5ac":s.accent;Le(n,0,0,51,l?qt(n,0,-49,0,52,"#5c4227","#dbc599","#ffe3ad","#a69072"):qt(n,0,-49,0,52,"#020203",r?"#312c27":"#1c232e","#06070a"));for(let h=0;h<=24;h++){const d=Bu(h/24),f=h%4?5:10;Re(n,`M${Math.cos(d)*46} ${Math.sin(d)*46}l${-Math.cos(d)*f} ${-Math.sin(d)*f}`,!r&&h>20?"#ff4234":c,h%4?1.6:2.6)}n.font=r?"700 12px Georgia":"bold 12px Arial",n.textAlign="center",n.fillStyle=c,n.fillText(i,0,25,60),r||(n.font="bold 11px Arial",n.fillText("0",-31,15),n.fillText("1",29,15)),ye(n,"M-46 -7Q-33 -54 10 -48Q36 -42 45 -18Q23 -29 -46 -7",qt(n,0,-48,0,-12,"#a8b7f628","#ffffff04")),n.restore()}function Xr(n,t,e,i,s){n.save(),n.translate(t,e),n.rotate(Bu(Math.max(0,Math.min(1,i)))),n.beginPath(),n.moveTo(-10,-3),n.lineTo(44,-.9),n.lineTo(44,.9),n.lineTo(-10,3),n.closePath(),n.strokeStyle="#04030a99",n.lineWidth=2.5,n.stroke(),n.fillStyle=s?"#df592f":"#ff4e34",n.fill(),Le(n,0,0,6,ze),Le(n,0,0,3,s?"#c5a36c":mi),n.restore()}function lx(n,t,e){if(Fu(t)){const i=Math.min(1,e.rpm/5100);Xr(n,-429,-147,Math.sqrt(i)*.91,!0),Xr(n,-569,-123,e.throttle,!0),Xr(n,429,-147,t.variant===29?e.boost:(1-e.throttle)*Math.min(1,e.rpm/1350),!0),Xr(n,569,-123,e.brake,!0)}else Nu(t)&&Xr(n,Ou,zu,e.boost,!1)}function cx(n,t,e){n.save();const i=t.dash==="heritage",s=i?qt(n,-400,-270,-360,25,"#33231b","#815033","#44281b","#2e1913","#63361d"):qt(n,0,-274,16,26,"#9ca1a3","#3e4950","#909794","#5d625f","#232e3c");if(pe(n,-e,-246,e*2,860,32,s),i)for(let r=0;r<200;r++){const a=r*1.6-248;Re(n,`M-1050 ${a} q270 ${Math.sin(r*.21)*16} 490 0 t510 0 t450 0 t660 0`,r%4?"#2509024d":"#ffb77437",.9+r%5*.21)}else for(let r=0;r<16;r++)for(let a=-38;a<38;a++)n.beginPath(),n.arc(a*27+r%2*13,20*r-231,13,0,4.8),n.strokeStyle="#e8fdff29",n.lineWidth=1.4,n.stroke();for(const r of[-1,1]){for(const a of[0,1]){const o=r*(429+a*140),l=-147+a*24;Gu(n,o,l,r<0?a?"GAS":"OIL":a?"BRAKE":t.variant===29?"BOOST":"VAC",t)}for(let a=0;a<5;a++)K0(n,r*(326+a*123),-223);for(let a=0;a<3;a++){const o=(405+a*64)*r;Le(n,o,-17,23,"#100c0990"),Le(n,o,-23,20,qt(n,o-15,-32,o+12,-7,mi,"#fff6e5",ze,"#ebaf79",mi)),Le(n,o,-23,15,ze),pe(n,o-6,-45,12,29,4,qt(n,o-6,0,o+6,0,"#754927","#fff1cf","#966438"),tn,2)}}pe(n,-e,-242,e*2,234,0,qt(n,0,-242,0,-10,"#100802a8","#ffdfb012","#ffdfb000","#17090066")),pe(n,-e,-251,e*2,15,3,qt(n,0,-251,0,-236,"#312521","#ffecd1","#645645",tn)),n.restore()}function hx(n,t,e,i,s,r,a,o,l,c=0){const{variant:h,trim:d,accent:f}=e,p=t.year<1940,v=e.dash==="box",g=e.dash==="wing",m=e.open&&p,u=o?"#424d60":"#626d79",_=o?"#7988a2":"#9ca4ae",y=rx(n);if(n.save(),m)Re(n,`M0 ${a-313}Q${r} ${a-344} ${i} ${a-313}`,"#020612a6",7),Re(n,`M0 ${a-316}Q${r} ${a-347} ${i} ${a-316}`,"#eece922e",4);else{const C=e.open?18:g?60:v?28:42,T=i*(e.side>.25?.82:.855),L=i*(e.side>.25?.018:.065);n.fillStyle=qt(n,0,0,0,Math.min(s*.35,290),"#061029dc","#0c254474","#0d385819","#17436200"),n.fillRect(0,0,i,Math.min(s*.35,290));const I=`M0 -10H${i}V${C+36}Q${i*.5} ${C-35} 0 ${C+28}Z`;ye(n,I,ze,"#7b8ca279",4),n.save(),n.translate(i,0),n.scale(-1,1);const k=(N,V,$)=>{const it=Math.min(114,i*.058)*(e.open?.67:p?.74:v?.86:1),dt=(V+it*.48-N)/(a-250-C);n.save(),n.transform(1,0,dt,1,N-C*dt,0);const Mt=`M${-it*.53} -25L${-it*.45} ${a-308}l-12 85H${it*.7}Q${it*.35} ${a-340} ${it*.42} ${C+49}L${it*.68} -25Z`,At=p?["#22232b","#9a9a9b","#343c42","#e0c896","#5b5143","#0e0d14"]:v?["#0c121e","#37404d","#545967","#363b49","#151821","#070911"]:g?["#0c1016","#566276","#0a0e14","#171d29","#252938","#09090f"]:["#090a0f","#293040","#383f4f","#252932","#121520","#090b0f"];ye(n,Mt,qt(n,-it*.47,0,it*.42,0,...At),tn,9),ye(n,Mt,y),ye(n,Mt,qt(n,0,C,0,a-245,"#060712a6","#0203090d","#02030917","#030613ad"));const J=`M${it*.28} ${C+18}v${a-C-328}l15 60`;if(Re(n,J,tn,8),Re(n,J,"#60708280",2),Re(n,`M${-it*.39} ${C}L${-it*.32} ${a-302}`,p?"#ece4d8":u,3),t.year>=1990){n.setLineDash([2.4,4]);for(let G=0;G<3;G++)Re(n,`M${it*.43+7+G*5} ${C+18}V${a-346}`,"#060914c9",4-G);n.setLineDash([])}if(n.restore(),$&&t.year>=1990&&it>77){n.save(),n.translate(V+it*.42-dt*87,a-337),n.scale(.82,1),Le(n,0,0,34,ze),Le(n,0,0,31,qt(n,-19,-24,22,19,"#555d6d","#090b10","#363f54")),Le(n,0,0,28,"#161a21");for(let G=-5;G<=5;G++)for(let Q=-5;Q<=5;Q++)Q*Q+G*G<=25&&Le(n,Q*5+G%2*2,G*5,1.95,tn);n.restore()}$&&ye(n,`M-2 ${a-304} L${V+35} ${a-340} L${V+it} ${a-227}H-2Z`,qt(n,0,a-340,0,a-226,"#333a48","#0a0d13","#030408"))},O=i-2*c;if(c){const N=c+O*.153;k(c+O*.246,N,!0),ye(n,`M0 ${a-253}L${N-12} ${a-283}L${N+16} ${a-211}H0Z`,qt(n,0,a-280,0,a-221,"#49546a","#191d27","#060911"),ze,4)}else k(i-T,i*.021,!0);n.restore(),k(L,-i*.078,!1)}n.translate(r,a);const x=i*.5+2,E=l-a;if(E<-276){const C=`M${-x} ${E+6} Q0 ${E-20} ${x} ${E+6} V0H${-x}Z`;ye(n,C,qt(n,0,E-10,0,-220,"#0c121b",u,"#1b2534","#0b0f18"),tn,5),ye(n,C,y);for(const T of[-1,1]){n.save(),n.scale(T,1),n.translate(0,E),ye(n,"M33 21L424 27L452 74L32 63Z","#070c11",_,2);for(let L=0;L<5;L++)Re(n,`M36 ${26+L*7}L${418+L*5} ${32+L*8}`,"#323f4c",2);for(let L=0;L<10;L++)Re(n,`M${56+L*39} 28l${L*2} 37`,"#121922",4);n.restore()}}const A=g?-245:-268,R=`M${-x} -230 Q-450 ${A-24} 0 ${A} Q454 ${A-8} ${x} -230 V${s} H${-x}Z`;if(ye(n,R,qt(n,0,-283,0,10,"#141a22",u,"#202735","#10131c","#08090c","#07080e"),ze,5),ye(n,R,y),p)cx(n,e,i);else{const C=v?0:g?70:30,T=`M${-x} -198 Q-604 ${-196-C} -352 -207 L333 -204 Q664 ${-194-C} ${x} -181`;ye(n,T+` V${s} H${-x}Z`,qt(n,0,-235,0,0,ze,"#151a25","#090d16","#010205"),_,3),Re(n,T,ze,4),n.setLineDash([7,5]),Re(n,`M${-x} -209 Q-604 ${-207-C} -352 -218 L333 -215 Q664 ${-205-C} ${x} -192`,d,2),n.setLineDash([]);const L=`M${-x} -137L-683 -121 Q-536 -126 -395 -118 L359 -125 Q539 -88 ${x} -136`;Re(n,L,tn,22),Re(n,L,qt(n,-x,0,x,0,"#171f2c",d,u,d,"#131723"),8),(g||e.dials==="arc")&&Re(n,L,f,2);const I=v?"M-701 100L-668 -190Q-661 -214 -646 -214H-400L-338 89Z":"M-721 100Q-694 -221 -611 -219L-379 -221L-306 105Z";ye(n,I,qt(n,-702,0,-330,0,"#131820",u,"#1b2029","#171b23","#0b0b0f","#272c35"),ze,6),ye(n,I,y);const k=n.createRadialGradient(0,-97,251,0,-97,544);k.addColorStop(0,"#000209c6"),k.addColorStop(.35,"#02020985"),k.addColorStop(1,"#00040b00"),n.fillStyle=k,n.fillRect(-560,-195,1120,350);const O=e.dash==="curve"||e.dash==="alloy";if(t.year>=2027)for(const N of[-1,1]){n.save(),n.scale(N,1),ye(n,"M297 -244L622 -219L781 -151L642 -49L339 -32Z",qt(n,455,-229,471,-48,"#333c4c","#080f18","#010509","#283143"),ze,7),ye(n,"M370 -195L620 -183L714 -146L598 -94L399 -84Z","#010407","#485565",5),Re(n,"M359 -190L622 -175L689 -147",f,4);for(let $=0;$<6;$++)Re(n,`M390 ${-169+$*13} L${610-$*6} ${-160+$*12} L${673-$*13} ${-144+$*7}`,"#243241",6);ye(n,"M640 -37L778 -131L1001 -138L1001 0Z","#0a0c12",ze,4),n.restore()}else Nu(e)?(Kl(n,-599,-135,e,!0,!0),Gu(n,Ou,zu,"BOOST",e)):Kl(n,-523,-137,e,!1,O),Kl(n,552,-123,e,!0,O||h%3===0),ox(n,e,t.year,o),pe(n,-377,-178,39,58,5,ze,u,2),ye(n,"M-357 -161L-368 -139H-346Z","#9b282b","#e36d65",2),ax(n,e,o,t.year);for(const N of[-1,1]){n.save(),n.scale(N,1),ye(n,"M218 50 L352 -83 L451 -101 L448 -63 L357 -43 L310 60Z",qt(n,0,-95,0,-31,"#626a73","#191d28","#05080d"),ze,3),pe(n,407,-104,54,48,10,qt(n,0,-104,0,-56,u,"#161c24","#070710"));for(let V=0;V<5;V++)Re(n,`M${421+V*6} -102v44`,tn,2.4);n.restore()}}const w=v?"M-337 -25L-313 -254Q-311 -291 -274 -296L239 -298Q296 -294 307 -263L347 -32Z":g?"M-372 -76L-288 -265L-221 -298L210 -298L307 -255L360 -77Z":e.dash==="wrap"?"M-384 -20Q-344 -284 -213 -296Q7 -318 224 -291Q332 -270 353 -32Z":"M-354 -26C-342 -253 -232 -316 -1 -316S335 -253 354 -26Z";ye(n,w,qt(n,0,-321,0,-169,_,"#242e3e","#141924","#05060b"),tn,5),ye(n,w,qt(n,-340,0,340,0,"#000306bd","#a0bad316","#00040f51","#8fa4ba17","#000309b0")),ye(n,w,y);const M=v?24:g?18:e.dash==="wrap"?57:75,b=p||e.dash==="alloy",S=qt(n,-246,-286,251,-95,ze,b?"#e3edf7":u,b?mi:ze,p?"#d8a054":_,ze);if(pe(n,-293,-288,586,249,M+14,qt(n,0,-288,0,-39,"#131820","#02040a","#111821","#02030a"),S,3),!v&&!g&&!b&&(n.setLineDash([6,5]),Re(n,"M-202 -289Q0 -306 202 -289",d,1.8),n.setLineDash([])),p||v)for(const C of[-1,1])K0(n,C*285,-163);pe(n,-275,-279,550,229,M,qt(n,0,-281,0,-54,"#1f262f","#06080f","#11131a"),p?"#9f8058":S,5),pe(n,-263,-266,526,206,M*.85,qt(n,0,-266,0,-60,"#000206","#080b11","#030408"),"#050811",6),n.restore()}function dx(n,t,e,i,s){n.save();const r=s*.15;pe(n,t+i*.42,-8,i*.11,e+7,6,qt(n,t+i*.41,0,t+i*.53,0,"#171923","#08090e","#1d222c")),n.lineWidth=13,n.strokeStyle="#08090d",n.beginPath(),n.roundRect(t-3,e-3,i+6,s+6,r+3),n.stroke(),n.lineWidth=2.5,n.strokeStyle="#464b56",n.stroke(),pe(n,t,e,i,s,r,qt(n,t,e,t+i*.1,e+s,"#a5cdff29","#607db606","#0c14282f")),n.restore()}function fx(n,t,e,i,s,r,a,o){n.save(),n.translate(t,e),n.scale(i/212,s/100);const l=qt(n,0,-19,0,112,"#dedff1",r,"#0a101d","#17212d","#090a10");ye(n,"M-49 55Q-28 63 -6 53L28 85L36 102L-48 118Z",qt(n,-11,52,-11,109,"#101828","#344153","#040509","#0b111b"),tn,4);const h="M-10 37Q-11 5 11 -2 Q94 -26 185 -14 Q231 -9 224 34 L219 78 Q214 113 180 111 L21 108 Q-10 107 -10 82Z";ye(n,h,l,ze,4),ye(n,h,o?"#03081c61":"#0a141e25"),Re(n,"M5 3Q86 -23 182 -12Q203 -11 212 -5","#aecafa87",2),pe(n,-4,-5,220,110,25,"#06080c","#141b25",4),n.beginPath(),n.roundRect(1,1,210,98,20),n.save(),n.clip(),n.clearRect(0,0,212,100);const d="M-1 -5L21 -4Q22 30 41 50L44 57L38 101H-6Z";if(ye(n,d,qt(n,0,0,0,100,"#10121a","#445669","#1b2032",r,"#050711"),"#02050c",2),Re(n,"M0 7L9 8L34 54L0 62","#030815",5),Re(n,"M1 61L37 55","#b5dbffc7",2),ye(n,d,o?"#05081961":"#060d1c2a"),pe(n,0,0,212,100,18,qt(n,32,-8,81,111,"#8dbde852","#b0d9ee08","#e7f9ff1b","#5e8ed10f","#0c152846")),a)for(let f=0;f<41;f++){const p=(f*67+17)%211,v=(f*f*31+7)%97,g=.56+f%5*.31;Le(n,p,v,g,"#0d193789"),Le(n,p-g*.23,v+g*.37,g*.48,"#e2f4ffc5")}n.restore(),n.beginPath(),n.roundRect(1,1,210,98,20),n.lineWidth=2.4,n.strokeStyle="#4f5762",n.stroke(),n.restore()}function ux(n,t,e,i,s){const r=document.createElement("canvas");r.width=Math.min(n.canvas.width,1024),r.height=88;const a=r.getContext("2d");a.translate(0,88),a.scale(1,-1),a.drawImage(n.canvas,0,e*i,n.canvas.width,218*i,0,0,r.width,88);const o=a.createLinearGradient(0,0,0,88);o.addColorStop(0,"#fff"),o.addColorStop(.5,"#ffffff8c"),o.addColorStop(1,"#ffffff00"),a.globalCompositeOperation="destination-in",a.fillStyle=o,a.fillRect(0,0,r.width,88),n.save(),n.globalCompositeOperation="destination-over",n.globalAlpha=s?.095:.14,n.drawImage(r,0,e-88,t,88),n.restore()}function px(n,t,e,i,s,r){const a=Math.sign(t.x)||1,o=Math.max(0,1-((t.z+1)/(e?11:14))**2);if(o<.08)return;const l=(t.z+1)/11,c=i*(.5+a*(.15+l*.47)),h=a*Math.min(.86,Math.abs(t.x)*.16),d=Math.min(670,i*.42),f=e?"#b2dbff":"#ffbf79",p=n.createLinearGradient(c-d,s-h*d,c+d,s+h*d);p.addColorStop(0,f+"00"),p.addColorStop(.28,f+"0d"),p.addColorStop(.48,f+"27"),p.addColorStop(.57,f+"2e"),p.addColorStop(.59,f+"1d"),p.addColorStop(.71,f+"14"),p.addColorStop(1,f+"00"),n.save(),n.globalCompositeOperation="source-atop",n.globalAlpha=o*o*Math.min(1,6/(3+Math.abs(t.x))),n.fillStyle=p,n.fillRect(-140,-40,i+280,r+80),n.restore()}let Ql;function mx(){const n=document.createElement("canvas");n.width=n.height=320;const t=n.getContext("2d");t.translate(160,160);function e(r,a,o){t.save(),t.scale(r,a),t.globalAlpha=o;const l=t.createRadialGradient(0,0,0,0,0,159);l.addColorStop(0,"#fff6e9"),l.addColorStop(.09,"#ffd59985"),l.addColorStop(.31,"#ffb25831"),l.addColorStop(1,"#ffa75300"),t.fillStyle=l,t.fillRect(-160,-160,320,320),t.restore()}e(1,.94,.32),e(.91,.022,.74),e(.15,.095,.65),t.rotate(-.6),e(.47,.009,.31);let i=2247;const s=()=>(i=Math.imul(1664525,i)>>>0)/4294967296;for(let r=0;r<256;r++){const a=s()*276-138,o=s()*276-138,l=Math.hypot(a,o);l>142||(t.beginPath(),t.arc(a,o,.6+s()**3*3.5,0,6.29),t.globalAlpha=(1-l/142)*.21,t.strokeStyle="#ffe6ce",t.stroke())}return n}function gx(n,t,e,i,s){Ql??(Ql=mx()),n.save();for(const{x:r,y:a,z:o}of i){if(o<8||o>62||Math.abs(r)>1.15||a>1.4||a<-.12)continue;const l=e*(s===1?.29:.22)*Math.min(1,45/o);n.globalAlpha=Math.min(1,(62-o)/20,(o-8)/10)*(s===1?.89:s===2?.64:.43),n.drawImage(Ql,(r+1)*t*.5-l,(1-a)*e*.5-l,2*l,2*l)}n.restore()}function vx(n,t,e,i){n.save(),n.beginPath(),n.roundRect(-258,-94,516,205,46),n.clip();const s=n.createLinearGradient(0,-96,10,109);s.addColorStop(0,"#0102058a"),s.addColorStop(.19,"#9eceed0d"),s.addColorStop(.38,"#f5ffff04"),s.addColorStop(.49,"#dbeeff0a"),s.addColorStop(.51,"#00010800"),s.addColorStop(.97,"#07101b19"),n.fillStyle=s,n.fillRect(-265,-97,530,210);const r=i?Math.max(0,1-((i.z+1)/10)**2):0,a=(i&&r?Math.sign(i.x)*(168+i.z*9):-181)+e*.72,o=n.createLinearGradient(a-72,-48,a+45,31),l=r?"#ffdaaf":"#b9ceff";for(const[c,h]of[[0,"00"],[.42,"08"],[.55,"20"],[.6,"08"],[.7,"0d"],[1,"00"]])o.addColorStop(c,l+h);n.globalAlpha=r?r*.78:t?.18:.53,n.fillStyle=o,n.fillRect(-264,-97,528,210),n.restore()}class bx{constructor(){P(this,"target",new ci(448,104));P(this,"lens",new fn(24,4.3,.24,132));P(this,"door",{value:!1});P(this,"layer",new Yo);P(this,"screen",new du(-1,1,1,-1,0,2));P(this,"countdown",0);P(this,"viewport",new Ue);const t=new He({uniforms:{glass:{value:this.target.texture},door:this.door},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
        }`}),e=new je(new Ki(2,2),t);e.frustumCulled=!1,this.layer.add(e)}reset(){this.countdown=0}draw(t,e,i,s,r,a,o,l){if(this.countdown-=a,this.countdown<=0){const d=this.lens;d.position.copy(i.position),d.position.y+=.074,d.rotation.set(-Math.atan(r)-.054,Math.PI,0,"YXZ");const f=t.getRenderTarget(),p=s.visible;s.visible=!1;try{t.setRenderTarget(this.target),t.render(e,d)}finally{t.setRenderTarget(f),s.visible=p}this.countdown=1/20-.002}t.getViewport(this.viewport);const c=t.autoClear;t.autoClear=!1;const h=(d,f)=>{this.door.value=f,t.setViewport(d.x,innerHeight-d.y-d.h,d.w,d.h),t.render(this.layer,this.screen)};try{h(o,!1),l&&h(l,!0)}finally{t.setViewport(this.viewport),t.autoClear=c}}}class Xd{constructor(){P(this,"surface",document.createElement("canvas"));P(this,"sheet",document.createElement("canvas"));P(this,"instruments");P(this,"steering");P(this,"windscreen");P(this,"mirror");P(this,"head",new Tu);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"car");P(this,"design","");this.surface.id="cabin",this.surface.setAttribute("aria-hidden","true"),this.surface.hidden=!0,document.querySelector("#game")?.before(this.surface)}hide(){this.surface.hidden||(this.surface.hidden=!0,this.mirror?.reset(),this.head.reset())}draw(t,e,i,s,r,a,o){const{dt:l,night:c,weather:h,throttle:d,manual:f,lateral:p=0,steering:v=0,brake:g=0,drift:m=0,grade:u=0,hit:_}=a,{speed:y,rpm:x,gear:E,boost:A,accel:R,shifting:w,spec:M}=r,b=ku(M);this.car!==r&&(this.car?.spec.id!==M.id&&(this.steering=new nx(M,b),this.windscreen=new sx(b)),this.instruments=new Zb(M,b),this.car=r,this.head.reset(),this.mirror?.reset());const S=this.sheet,C=this.surface;C.hidden=!1;const T=Math.min(Math.max(t.getPixelRatio(),1),2.25,Math.sqrt(27e5/(innerWidth*innerHeight))),L=Math.round(innerWidth*T),I=Math.round(innerHeight*T),k=L/I,O=Math.max(997,876*k),N=O/k,V=L/O,$=O*.5,it=N-18-Math.min(.14,Math.max(0,(1.14-k)*.3))*N,dt=Math.min(it-270,N*.596+Math.max(0,k-1)*94),Mt=Math.min(.074*O,128),At=26,J=k>=1.68&&!b.open&&b.side>.1,G=[L,I,M.id,c].join("/");if(this.design!==G){this.design=G,C.width=L,C.height=I,S.width=Math.ceil((O+Mt*2)*V),S.height=Math.ceil((N+At*2)*V);const Bt=S.getContext("2d");Bt.scale(V,V),hx(Bt,M,b,O+Mt*2,N+At*2,$+Mt,it+At,c,dt+At,J?Mt:0),b.open||ux(Bt,O+Mt*2,dt+At,V,c),C.dataset.model=M.id,C.dataset.instruments=b.dials,this.mirror?.reset()}const Q=w>0,nt=this.reduced.matches;this.head.step(l,{speed:y,accel:R,steering:v,lateral:p,brake:g,drift:m,shifting:Q,manual:f,preview:!1,reduced:nt,hit:_});const pt={dt:l,speed:y,rpm:x,gear:E,boost:A,throttle:d,brake:g,shift:Q,wheel:-this.head.wheel,reach:this.head.reach,night:c,reduced:nt,weather:h,glassBase:dt},at=C.getContext("2d");at.setTransform(1,0,0,1,0,0),at.clearRect(0,0,L,I),at.scale(V,V);const Et=nt?0:92*this.head.torsoRoll,se=nt?0:61*this.head.torsoPitch+38*this.head.nod+340*this.head.lift,z=nt?0:this.head.tilt*.058,ie=nt?0:-.5*O*i.projectionMatrix.elements[8];if(a.reflections&&!nt&&!b.open&&gx(at,O,N,a.reflections,h),at.save(),at.translate($+ie+Et,it+se*.65),at.rotate(z),at.translate(-$,-it),b.open||(at.save(),J&&(at.beginPath(),at.moveTo(0,-At),at.lineTo(O*.768,-At),at.lineTo(O*.848,dt+60),at.lineTo(0,dt+60),at.closePath(),at.clip()),this.windscreen.draw(at,pt,O,N),at.restore()),at.drawImage(S,-Mt,-At,S.width/V,S.height/V),at.save(),at.translate($,it),lx(at,b,pt),at.save(),at.translate(0,-172),this.instruments.draw(at,pt),vx(at,c,Et+ie*.42,nt?void 0:a.lamp),at.restore(),at.translate(Et*.48,se*.3),this.steering.draw(at,pt),at.restore(),a.lamp&&!nt&&px(at,a.lamp,f,O,dt,N),at.restore(),o&&a.live&&k>=1.48&&!b.open&&b.side>.1){const Bt=Math.min(O*.188,N*.405),K=Bt*.25,St=N*.173+se*.4,ht=.27*O-Bt*.5+ie*.82+Et+z*(it-St),Ct=innerWidth/O,te=Math.min(O*.118,244),Ut=te/2.12,F=O*.871+ie*.83+Et+z*(it-dt),D=it-275-Ut+se*.65+z*(F-$),j=J?{x:F*Ct,y:D*Ct,w:te*Ct,h:Ut*Ct}:void 0;this.mirror??(this.mirror=new bx),this.mirror.draw(t,e,i,s,u,l,{x:ht*Ct,y:St*Ct,w:Bt*Ct,h:K*Ct},j),dx(at,ht,St,Bt,K),j&&fx(at,F,D,te,Ut,M.color,h,c)}else this.mirror?.reset()}}function Hu(){const n=new Float32Array(13800);for(let s=0;s<n.length;s++)n[s]=Math.random();const t=new De;t.setAttribute("position",new pn(n,3));const e=new He({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0},night:{value:!1},turn:{value:0}},vertexShader:`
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
    }`}),i=new k0(t,e);return i.frustumCulled=!1,i.renderOrder=7,i}function xx(n){const t=xe(1024,256,e=>{const i=e.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#111218"],[.16,"#2c2c31"],[.31,"#333539"],[.64,"#34363a"],[.75,"#292b31"],[.82,"#3a3b40"],[.89,"#27292e"],[1,"#14151a"]])i.addColorStop(a,o);e.fillStyle=i,e.fillRect(0,0,1024,256);const s=(a,o,l,c)=>{e.fillStyle="#101117",e.fillRect(a,o,l,c),e.fillStyle="#54555a",e.fillRect(a,o+c,l,1.15)},r=n==="race"?[87,137]:n==="wet"?[56,84,112,140,168]:n==="snow"?[79,144]:n==="sport"?[64,104,130,163]:[64,94,126,156];for(const a of r)s(0,a,1024,n==="race"?3:n==="wet"?10:6);for(const a of[201,206,239,249])s(0,a,1024,1.7);for(let a=-2;a<66;a++){const o=a*16;if(n!=="race"){if(n==="snow"){for(const l of[0,7]){e.lineWidth=l===0?4:1.2,e.strokeStyle="#0d0e12",e.beginPath();for(let c=0;c<20;c++)e.lineTo(o+l+3*(c%2)+.105*Math.abs(10-c)**2,36+8*c);e.stroke()}continue}for(const l of[-1,1]){if(n==="sport"&&l===-1&&a%2===0)continue;const c=l===1?158:68;e.beginPath(),e.moveTo(o+7,c-l*21),e.lineTo(o+1,c),e.lineTo(o-1,c+l*15),e.lineTo(o+5,c+l*35),e.lineWidth=n==="wet"?6:3.8,e.strokeStyle="#101118",e.stroke(),e.lineWidth=1,e.strokeStyle="#020309",e.stroke()}a%2===0&&(e.beginPath(),e.moveTo(o,94),e.lineTo(o+10,108),e.lineTo(o,126),e.strokeStyle="#191b20",e.lineWidth=3,e.stroke())}}e.textAlign="center",e.font="italic 900 24px Arial";for(let a=0;a<2;a++){const o=124+512*a;for(const[l,c]of[[-1,"#101217"],[1,"#77777a"],[0,"#42444b"]])e.fillStyle=c,e.fillText("AXION",o,232+l),e.fillText(n==="race"?"RACE":n==="wet"?"RAIN":n==="snow"?"SNOW":n==="sport"?"SPORT":"RADIAL",o+256,232+l);for(let l=0;l<2;l++)for(let c=0;c<17;c++)e.fillStyle=c%2?"#24262b":"#4a4c52",e.fillRect(o+97+4*c+l*256,218,2,9)}});return t.flipY=!1,t.wrapS=Fn,t.anisotropy=2,t}function Vu(n,t){const e=[0,.08,.151,.228,.66,.752,.814,.917,1],i=n.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,t>0?1-i.getX(s):i.getX(s),e[s%e.length])}const $d=new Map;function Wu(n){const t=Je.tires.find(i=>i.pattern===n)?.id??"stock";let e=$d.get(t);return e||(e=xx(t),$d.set(t,e)),e}function Xu(n=0,t){return new He({side:xn,uniforms:{rubber:{value:Wu()},radius:{value:n},studio:{value:!1},rain:t?.uniforms.wetness??{value:0},night:t?.uniforms.night??{value:!1}},vertexShader:`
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
    }`})}function Mx(n,t,e){const{id:i,open:s,top:r,tail:a,side:o,snout:l,vintage:c,modern:h,wb:d,front:f,hatch:p}=t,{paint:v,trim:g,metal:m,black:u,smoke:_,light:y}=e,x=-1,E=d+.294;ut(n,g,24,.0029,w=>{const M=w*2*Math.PI,b=S=>c?Math.sign(S)*Math.abs(S)**.48:S;return yt(o(x,E+.099*b(Math.cos(M)),.742+.066*b(Math.sin(M))),-.006)});for(const w of[-1,1]){ut(n,g,12,.003,b=>yt(o(w,et(-1.836,-1.582,b),.548+b*.053),w*.004));const M=o(w,-.985,.659);h?X(n,m,1.026*w,.91,-.764,.115,.012,.019,.005).rotation.y=w*.245:(X(n,g,...M,.025,.041,.093,.012),X(n,c?zt(13986069):m,...yt(M,.011*w),.015,.028,.077,.009)),p&&ut(n,g,23,.004,b=>a(w*(.582+.112*b),.569+b*.331,.006))}const R=i==="fuji"||i==="shiden";if(s){ct(n,g,28,13,(w,M)=>yt(r((2*w-1)*(.92-.14*M**5),et(f+.052,.743,M)),0,.009)),X(n,u,0,.914,.184,1.308,.069,.858,.033),X(n,g,0,.941,f+.131,1.25,.067,.139,.024);for(const w of[-1,1])X(n,g,w*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,X(n,u,w*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,X(n,v,w*.369,1.079,.457,.27,.042,.039,.009),ut(n,i==="reika"?g:m,22,.026,b=>[w*.365+.183*Math.cos(b*Math.PI),.927+.312*Math.sin(b*Math.PI),.512]),ct(n,_,8,14,(b,S)=>yt(r(w*et(.991,.804,S),et(-1.035+.725*S,f+.044,b)),w*.013,.014)),Nt(n,new ri(1,18,8),i==="reika"?v:g,w*.365,.88,.694).scale.set(.238,.149,.323);ut(n,g,24,.024,w=>yt(r((2*w-1)*.802,f+.029),0,.014)),ut(n,y,12,.012,w=>yt(r((2*w-1)*.249,.928),0,.012))}if(c){const w=i==="kiri",M=R?m:g;for(const b of[-1,1]){const S=d-t.archR-.002,C=d+t.archR+.002;for(const[T,L]of[[-1.84,-C],[-S,S],[C,1.84]]){const I=(k,O,N,V)=>ct(n,k,21,4,($,it)=>yt(o(b,et(T,L,$),et(O,N,it)),b*V*(1-.97*Math.pow(Math.abs(et(T,L,$))/1.84,40))));w&&I(g,.145,.438,.013),I(g,w?.428:.405,w?.479:.467,.02),I(M,.445,.454,.023),(i==="shiden"||w||i==="anzu")&&I(w?g:m,.49,.508,.012),w&&T===-S&&I(g,.126,.239,.047)}if(i==="shiden"||i==="kiri")for(let T=0;T<4;T++)ct(n,g,7,3,(L,I)=>{const k=et(.63,1.027,L)-.243*I;return yt(r(b*(.97-.032*T-.022*I),k-.07*T),b*.025,.012)})}if(!e.panels)for(const b of[a,l]){const S=(C,T,L,I)=>ct(n,C,70,6,(k,O)=>yt(b(k*2-1,et(T,L,O),I),.003*(k*2-1)));S(g,.411,.479,.012),S(M,.452,.468,.016),w&&S(g,.145,.441,.009)}if(R&&!e.panels){for(let b=0;b<3;b++)ct(n,m,12,1,(S,C)=>l((2*S-1)*.232,.546+b*.036+.01*C,.021));ut(n,m,36,.009,b=>a((b*2-1)*.97,.559,.013))}if(i==="nagi"){const b=zt(15006207);for(const S of[-1,1]){const C=.556*S;X(n,g,C,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,X(n,v,C,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,X(n,m,C,.839,-1.903,.305,.124,.033,.011),X(n,b,C,.839,-1.926,.273,.097,.019,.008)}for(let S=0;S<8;S++){const C=.528+.135*S;ct(n,g,22,3,(T,L)=>yt(r((2*T-1)*.733,C+L*.098),0,.028+.009*L))}for(const S of[-1,1])ut(n,g,20,.014,C=>yt(r(.733*S,.528+1.044*C),0,.03))}}if(i==="seto")for(const w of[-1,1]){ut(n,m,28,.021,M=>yt(r(w*.656,et(-.54,1.348,M)),0,.016+.075*Math.sin(M*Math.PI)**.4));for(const M of[-.491,.453,1.29])X(n,g,...r(w*.656,M),.067,.123,.142,.015)}if(i==="ibuki"){X(n,v,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,X(n,g,0,.88,-1.71,.61,.087,.032,.012);for(const w of[-.228,-.075,.075,.228])X(n,u,w,.881,-1.731,.135,.066,.012,.004)}if(i==="enrai"){ct(n,g,32,12,(w,M)=>yt(r((2*w-1)*(.667+.077*M),et(-1.84,-1.142,M)),0,.008));for(const w of[-1,1])for(let M=0;M<4;M++){const b=-1.65+.091*M;ct(n,u,8,3,(S,C)=>yt(r(w*(.256+.295*S),b+.051*C-.047*S),0,.017)),ct(n,g,8,1,(S,C)=>yt(r(w*(.256+.295*S),b+.026*C-.047*S),0,.026+.015*C))}}if(h||i==="enrai"){for(const w of[-1,1]){if(i==="enrai"){const M=(b,S)=>{const C=.583+.227*b+.103*(1-S),T=.321+.236*S+.075*b-.051*b*(1-S);return yt(o(w,C,T),w*(.011+.046*S*b))};ct(n,g,16,8,M),ut(n,v,18,.018,b=>M(b,1)),ut(n,v,12,.015,b=>M(1,b));for(let b=0;b<3;b++)ct(n,u,9,3,(S,C)=>yt(M(S,.21+.196*b+.079*C),w*(.005+.013*C)))}else if(i==="guren"||i==="tsuki"){const M=(b,S)=>yt(o(w,-.859+b*(i==="tsuki"?.342:.214)+.026*S,.674+.045*S-.024*b+.01*S*b),w*.016);ct(n,g,12,5,M),ut(n,m,13,.006,b=>M(b,.922)),ut(n,_,13,.006,b=>M(b,.415))}t.gt&&ct(n,g,20,4,(M,b)=>yt(o(w,(M*2-1)*(d-.391),.113+.068*b+.105*b*M**6),.06*w)),i==="guren"&&ct(n,v,16,1,(M,b)=>yt(o(w,(M*2-1)*.89,.119+.012*b),.064*w))}t.gt&&ct(n,g,34,5,(w,M)=>l((2*w-1)*.98,.106+.043*M,.048)),!p&&!s&&ct(n,g,14,6,(w,M)=>{const b=w*Math.PI*2;return[.037*Math.sin(b)*(1-M),t.roof-.043+.107*M,t.rear-.124+.135*Math.cos(b)*(1-M)+.087*M]}),(i==="guren"||i==="tsuki")&&ct(n,y,28,2,(w,M)=>a((2*w-1)*.298,.699+M*.014,.022))}}const yi=(n,t,e)=>Math.max(t,Math.min(n,e));class Jl{constructor(){P(this,"value",0);P(this,"rate",0)}reset(){this.value=this.rate=0}step(t,e,i,s){const r=e*e*(t-this.value)-2*i*e*this.rate;this.rate+=r*s,this.value+=this.rate*s}}class _x{constructor(t){P(this,"nose",new Jl);P(this,"lean",new Jl);P(this,"bump",new Jl);P(this,"shift",!1);P(this,"previous",0);P(this,"response");P(this,"compliance");P(this,"wheelbase");P(this,"pitch",0);P(this,"roll",0);P(this,"lift",0);this.wheelbase=t.chassis.wheelbase,this.response=yi(Math.sqrt(1265/t.mass),.84,1.18),this.compliance=yi((t.year<1990?1.08:.98)*Math.sqrt(t.mass/1265),.84,1.18)}reset(){this.nose.reset(),this.lean.reset(),this.bump.reset(),this.pitch=this.roll=this.lift=this.previous=0,this.shift=!1}step(t,e,i,s,r,a,o,l){(e<this.previous-.05||i<.03&&e<.01)&&this.reset(),this.previous=e;const c=yi(i/12,0,1),h=yi(s/9.81,-1.25,1.3)*this.compliance,d=yi(r/9.81,-1.15,1.15)*this.compliance,f=l?0:c*(o===3?.012:o===1?.005:.0015),p=y=>f*(.66*Math.sin(y*.68)+.38*Math.sin(y*1.27+.14)+.14*Math.sin(y*2.45)),v=p(e),g=p(e-this.wheelbase),m=(.024*h*2.6+v-g)/this.wheelbase;!l&&a&&!this.shift&&i>3&&(this.nose.rate-=.165),this.shift=a;const u=Math.ceil(yi(t,0,.16)*120),_=yi(t,0,.16)/Math.max(1,u);for(let y=0;y<u;y++)this.nose.step(m,13.2*this.response,.67,_),this.lean.step(d*.043,11.8*this.response,.7,_),this.bump.step(.5*(v+g)-Math.abs(d)*.004,17.1*this.response,.62,_);this.pitch=yi(this.nose.value,-.028,.029),this.roll=yi(this.lean.value,-.049,.049),this.lift=yi(this.bump.value,-.017,.017)}}function yx(n,t,e){const{front:i,rear:s,rearBase:r,roof:a,top:o,glassInset:l,doors:c,hatch:h,vintage:d,touring:f,modern:p}=t,{paint:v,trim:g,metal:m,black:u,window:_,backlight:y}=e,x=l+.012,E=.992,A=(T,L)=>T?r-.025-.065*L*L:-1.111+.078*L*L,R=(T,L)=>T?s-.069*L*L:i+.076*L*L,w=T=>et(x-.012,x-.046,T),M=f||d,b=(T,L,I=.009)=>ut(n,T,24,I,L);for(const T of[!1,!0]){const L=T?1:-1,I=w(0),k=A(T,1),O=(N,V)=>{const $=2*N-1;return o(w(V)*$,et(A(T,$),R(T,$),V))};ct(n,v,52,19,(N,V)=>{const $=2*N-1;return o($,et(L*1.84,A(T,Math.min(1,Math.abs($)/I)),V))}),ct(n,T?y:_,28,12,O),b(g,N=>O(N,0),.016),b(g,N=>O(N,1),.013);for(const N of[-1,1])ct(n,v,5,14,(V,$)=>o(N*et(w($),x,V),et(k,R(T,1),$))),b(g,V=>O((N+1)/2,V),.009),M&&b(m,V=>yt(O((N+1)/2,V),.009*N,.005),.004);if(T)h&&(ut(n,g,12,.012,N=>yt(O(.426+.321*N,.108+.058*N),0,.007,.016)),X(n,g,...yt(O(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const N of[0,.418])ut(n,g,12,.008,V=>yt(O(.037+N+V*.401,.049+.053*V),0,.008)),ut(n,g,6,.01,V=>yt(O(.095+N+V*.226,.017+.066*V),0,.007))}const S=w(1);ct(n,v,38,17,(T,L)=>{const I=x*(2*T-1),k=Math.min(1,Math.abs(I)/S);return o(I,et(R(!1,k),R(!0,k),L))});for(const T of[-1,1]){const L=A(!1,1),I=A(!0,1),k=$=>et(-.946,i+.141,$)+.063*$**6,O=$=>et(Math.min(I-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),$)-.066*$**6,N=($,it)=>o(T*et(E,x,it),$),V=($,it)=>N(et(k(it),O(it),$),it);ct(n,_,31,12,V),ct(n,v,5,14,($,it)=>N(et(L,k(it),$),it)),ct(n,v,12,14,($,it)=>N(et(O(it),I,$),it)),ct(n,v,33,2,($,it)=>o(T*et(E,1,it),et(L,I,$)));for(const $ of[0,1])b(g,it=>V($,it),.014),b(g,it=>V(it,$),.013),M&&b(m,it=>yt(V(it,$),T*.012,.006),.006);for(const $ of c&&h?[.062,.987]:c?[.062]:[.516]){const it=(dt,Mt)=>yt(N(Math.min(O(Mt)-.008,$+Mt*(c?.044:-.094))+(dt-.5)*(c?.107:.058),Mt),T*.008,.004);(c||h||d||s>.56)&&(ct(n,g,2,13,it),b(u,dt=>yt(it(.48,dt),.004*T),.004))}b(g,$=>yt(o(T*et(.778,.885,$),et(r,1.829,$)),0,.004),.0034),e.panels||b(g,$=>yt(o(T*et(.612,.772,$),et(-1.84,-1.041,$)),0,.004),.0038)}const C=a-.414;X(n,u,0,.743,.082,1.449,.108,2.26,.037),X(n,g,0,.814,-.781,1.316,.119,.418,.047),X(n,u,.34,.866,-.649,.435,.092,.152,.044),X(n,g,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),X(n,u,0,a-.164,i-.038,.243,.068,.045,.014),X(n,u,0,a-.111,i-.042,.021,.11,.023);for(const T of[-1,1]){X(n,g,T*.355,C+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const L of[-1,1])X(n,g,T*.355+L*.185,C+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const L of[-1,1])X(n,m,T*.355+L*.067,C+.197,.174,.011,.095,.011);X(n,g,T*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,X(n,u,T*.728,.782,0,.071,.133,1.829),c&&X(n,g,T*.36,a-.327,.897,.227,.178,.122,.041)}(p||f)&&X(n,u,0,.91,-.723,.253,.114,.055,.009)}function wx(n,t,e){const{paint:i,trim:s,smoke:r,black:a}=e,{id:o,year:l}=t,c=Aa[o],h=W0[o],d=l<1990,f=l>=2010,p=o==="wakaba"||h?.kind==="hatch"||h?.kind==="wagon",v=o==="hakurei"||d&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||h?.kind==="open"||h?.kind==="fastback"&&!v,m=o==="raijin",u=h?.kind==="open",_=h?.kind==="sedan"||h?.kind==="wagon"||o==="hayate",y=1.84,x=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",E=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),A=o==="nagi"||o==="homura"||o==="reika",R=E||o==="kiri"||o==="hayate"||o==="shiden",w=f&&!u?.032:E?.02:0,M=E?.02:f?.013:R?.008:0,b=h?.scale??(p?[.874,1,.907]:v?[.918,1,1.039]:g?[.917,1,.98]:m?[.911,1,1.018]:[.905,1,1.01]),S=t.chassis.wheelbase/(2*b[2]),C=b[1]/b[2],T=Be([[-1.84,c?.front??(A?.693:v?.755:f?.729:.708)],[-1.39,f||E?.818:.787],[-.83,.813],[.1,f&&!u?.848:.816],[.72,f?.904:E?.87:.849],[1.34,(f?.929:d?.856:g?.9:.872)+w],[1.84,c?.rear??(p?.907:v?.886:g?.853:.876)+w]]),[L,I,k,O]=h?.cabin??[v?-.54:p?-.58:g?-.286:-.404,p?1.202:v?.7:g?.388:m?.532:.581,p?1.818:v?1.398:g?1.746:m?1.612:1.573,p?1.432:v?1.362:g?1.232:m?1.29:1.313],N=O+(p?.019:A?.014:E?.012:0),V=d?.843:f?.874:.858,$=Be([[-1.84,T(-y)+.028],[-1.35,.812],[-1.13,V],[et(-1.13,L,.192),et(V,N,.17)],[et(-1.13,L,.79),et(V,N,.78)],[L,N-(d?.029:.066)],[et(L,I,.49),N],[I,N-(d?.022:.039)],[et(I,k,.216),et(N,T(k)+.045,.224)],[et(I,k,.834),et(N,T(k)+.045,.856)],[k,T(k)+.048],[1.84,T(y)+.032]]),it=Be([[-1.84,.872],[-1.34,(d?.929:.945)+M*.82],[-.78,.9],[-.06,.891],[.63,.916+M*.41],[S,(f&&!p?1.008:g?.992:p?.935:.97)+M],[1.84,(v?.927:.894)+M*.95]]),dt=Be([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),Mt=t.wheelRadius/b[1],At=Mt,J=Mt+(x||p||d?.051:.039),G=J*C;function Q(K,St){const ht=Math.abs(Math.abs(K)-S),Ct=T(K),te=Ct-(f?.132-.042*K:.093),Ut=(f?.023:.012)*Math.exp(-(((St-te)/.035)**2)),F=(E?.023:f?.018:d?.005:.009)*(1-qe(.57,1.05,Math.abs(K)))*Math.exp(-(((St-.377-.057*K)/.133)**2)),D=(f?1.4:d?.52:1)*qe(.26,.65,St)*(1-qe(.29,.655,ht))*(v?.018:.028);return it(K)+dt(St)*(d?.58:1)+D+Ut-F-(v?.041:.061)*qe(Ct-.079,Ct,St)}const nt=(K,St,ht)=>[K*Q(St,ht),ht,St],pt=d?.812:p||x?.805:v?.792:E?.745:f?.738:.762,at=Be([[0,1],[.43,.983],[pt-.054,.954],[pt,.895],[et(pt,1,.75),.23],[1,0]]),Et=(K,St)=>{const ht=T(St),Ct=$(St)-ht,te=Q(St,ht),Ut=Math.abs(K),F=qe(.045,.204,Ct),D=qe(.81,1.44,St)*(E?.058:g?.031:.012),j=at(Ut);let ot=ht+Ct*et(1-Ut*Ut,j,F);const lt=1-qe(-1.37,-1.085,St);if(ot+=lt*((f?.048:.024)*Math.exp(-(((Ut-.736)/.148)**2))-(A?.035:.015)*(1-Ut*Ut)),d||(ot+=.024*(1-qe(.43,.615,Ut))*lt),!p&&E&&(ot+=.034*qe(.52,.821,Ut)*(1-qe(.83,1,Ut))*qe(.404,1.34,St)),u){const Pt=1-qe(L+.055,L+.087,St),vt=ht+.043*(1-Ut*Ut);ot=et(ot,et(vt,ot,Pt),1-qe(.785,1.12,St))}const tt=p?.212*(1-Ut**6)*qe(1.06,1.826,St):0;return[K*(te-D*F*j),ot,St+tt]},se=Be([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),z=Be([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function ie(K,St,ht){const Ct=Math.abs(St),te=K?y:-y;if(c){const tt=Q(te,ht),Pt=Q(te,Math.min(ht,.62)),vt=et(tt,Pt,.56*(1-qe(.77,.99,Ct))*(1-qe(T(te)-.09,T(te),ht)));return[St*vt,ht,te+(K?1:-1)*l5(c,K,St,ht)]}const Ut=(K?se:z)(ht)-y,F=d?.049:v?.106:u?.47:g?.37:.249,j=1-F*(St*St)-(1-F)*Math.pow(Ct,d?32:v?19:12),ot=f||E?(K?.027:.035)*qe(.48,.812,Ct)*(1-qe(.89,.997,Ct))*Math.sin(Math.PI*qe(.24,.59,ht)):0,lt=K?.063*(1-qe(.218,.317,Ct))*qe(.243,.325,ht)*(1-qe(.502,.563,ht)):0;return[St*Q(te,ht),ht,te+(K?1:-1)*(Ut*j-lt-ot)]}const Kt=(K,St,ht=0)=>yt(ie(!0,K,St),0,0,ht),Bt=(K,St,ht=0)=>yt(ie(!1,K,St),0,0,-ht);for(const K of[-1,1]){const St=lt=>Math.abs(Math.abs(lt)-S),ht=lt=>{const tt=St(lt);return tt<G?At+Math.sqrt(G*G-tt*tt)/C:.145},Ct=[-y,-S-G-.008,-S+G+.008,S-G-.008,S+G+.008,y];for(let lt=0;lt<5;lt++){const tt=lt%2,Pt=tt?34:lt===2?18:6,vt=_t=>et(Ct[lt],Ct[lt+1],tt?(1-Math.cos(_t*Math.PI))*.5:_t),Ft=lt===2&&e.panels&&o!=="raijin"?e.panels:void 0,Vt=ct(n,Ft??i,Pt,16,(_t,Wt)=>{const W=vt(_t),gt=T(W),wt=ht(W),Dt=et(wt,gt,1-(1-Wt)**1.32);return nt(K,W,Dt)});if(Ft&&yd(Vt,"side",(_t,Wt)=>(1-Wt)**1.32),!tt)continue;const mt=lt===1?-S:S,Rt=(_t,Wt)=>{const W=mt-Wt*Math.cos(_t*Math.PI),gt=At+Wt/C*Math.sin(_t*Math.PI);return nt(K,W,gt)};ct(n,i,34,4,(_t,Wt)=>yt(Rt(_t,G+.047*Wt),K*(.014*(1-Wt*Wt)+.001))),ct(n,s,34,1,(_t,Wt)=>yt(Rt(_t,G),K*(.014-.17*Wt)));for(const _t of[-1,1])ct(n,s,1,2,(Wt,W)=>yt(nt(K,mt+_t*(G+.003),et(.143,At,W)),-K*Wt*.184));const jt=new Sn(J+.024,36),Gt=Nt(n,jt,a,K*.691,At,mt);Gt.rotation.y=K*Math.PI/2,Gt.scale.x=C}const te=Be([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);ct(n,i,18,6,(lt,tt)=>{const Pt=(2*lt-1)*(S-G-.008);return yt(nt(K,Pt,.126+tt*(.138+.04*lt**5)),K*te(tt))}),ct(n,s,15,2,(lt,tt)=>{const Pt=(2*lt-1)*(S-G-.012);return yt(nt(K,Pt,(d||x?.13:.107)+.037*tt),K*(.041-.008*tt))});for(const lt of _?[-.91,.066,.914]:[-.897,.645])ut(n,s,17,.0036,Pt=>{const vt=lt+(lt>0?-.035:.068)*(1-Pt)**4+(lt>0?.059:.044)*Math.sin(Pt*Math.PI);return yt(nt(K,vt,et(.222,T(vt)-.014,Pt)),K*.0036)});for(const lt of _?[-.082,.754]:[.498]){const tt=nt(K,lt,T(lt)-.129);X(n,s,tt[0],tt[1],tt[2],.021,.041,.153,.009),X(n,i,tt[0]+K*.011,tt[1]+.009,tt[2],.012,.019,.129,.005)}ut(n,s,28,.0034,lt=>{const tt=et(-.927,.712,lt);return yt(nt(K,tt,T(tt)-.044),K*.001)});const Ut=o==="fuji",F=Ut?-1.54:f?-.713:p?-.786:-.804;if(Ut&&X(n,s,K*.853,.816,F,.039,.14,.046,.012),d){Ut||X(n,s,K*.819,.846,F,.063,.114,.087,.019),X(n,s,K*.88,.875,F,.21,.038,.048,.012).rotation.z=K*.33,X(n,o==="fuji"?e.metal:s,K*.981,.948,F,.196,.115,.099,.029),X(n,r,K*.981,.948,F+.048,.172,.096,.018,.008);continue}const D=X(n,s,.884*K,.866,F,.226,.047,.077,.021);X(n,s,K*.818,.85,F,.072,.095,.124,.031),D.rotation.z=K*.264;const j=Nt(n,new ri(1,18,10),i,K*.984,.908,F+.023);j.scale.set(.119,.069,.097),j.rotation.y=-K*.31;const ot=Nt(n,new ri(1,16,8),r,K*.991,.909,F+.072);ot.scale.set(.105,.054,.039),ot.rotation.y=-K*.31}for(const K of[!1,!0]){const St=K?y:-y,ht=T(St),Ct=K?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,ht]:[.113,.18,.27,.45,.568,.656,ht];if(c&&e.panels){const te=ct(n,e.panels,68,K?36:27,(Ut,F)=>ie(K,Ut*2-1,et(Ct[0],ht,F)));yd(te,K?"rear":"front",(Ut,F)=>1-F)}else{const te=Ct.slice(0,-1).filter(Ut=>Ut<ht).concat(ht);for(let Ut=0;Ut<te.length-1;Ut++)ct(n,Ut===0?s:i,34,3,(F,D)=>ie(K,2*F-1,et(te[Ut],te[Ut+1],D)))}ct(n,i,34,6,(te,Ut)=>{const F=te*2-1;return yt(bu(ie(K,F,ht),Et(F,St),Ut),0,.029*Math.sin(Math.PI*Ut)*(1-F*F))})}if(X(n,a,0,.127,0,1.52,.045,4.12),!u)yx(n,{top:Et,front:L,rear:I,rearBase:k,roof:N,glassInset:pt,doors:_,hatch:p,vintage:d,touring:x,modern:f},e);else{ct(n,i,56,78,(St,ht)=>Et(2*St-1,et(-y,y,ht)));const K=(St,ht,Ct,te)=>{const Ut=St*2-1,F=1-Ut*Ut,D=et(-1.013-.13*F-Ct,L+.048-.077*F+Ct,ht);return yt(Et(Ut*(et(.791,pt-.028,ht)+Ct),D),0,te)};ct(n,s,26,18,(St,ht)=>K(St,ht,.022,.006)),ct(n,r,26,18,(St,ht)=>K(St,ht,0,.011))}return c||ut(n,s,26,.0045,K=>Kt(et(-.994,.994,K),.558,.004)),{id:o,design:h,vintage:d,modern:f,open:u,front:L,roof:N,rear:I,rearBase:k,tail:Kt,snout:Bt,side:nt,top:Et,wb:S,wheelR:Mt,wheelY:At,archR:G,gt:E,flared:R,touring:x,shoulderWidth:M,scale:b,zFactor:C,doors:_,hatch:p,square:v,gold:m,low:g}}function Sx(n,t){return new He({uniforms:{studio:t.uniforms.studio,night:t.uniforms.night,pigment:{value:new ae(n?11630617:10949403)}},vertexShader:`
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
      }`})}function $u(n,t,e){const{metal:i,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:l,square:c,low:h}=t,d=Xu(a,i),f=Sx(l,i),p=[],v=i.clone();v.uniforms.garage.value=i.uniforms.garage.value,v.uniforms.city.value=i.uniforms.city.value,v.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const g=zt(16777215,xe(256,256,m=>{const u=m.createRadialGradient(128,128,0,128,128,128);for(const[_,y]of[[0,"#17191f"],[.4,"#323238"],[.43,"#191a1c"],[.46,"#393a3c"],[.48,"#71716e"],[.55,"#494b4f"],[.78,"#676969"],[.94,"#505256"],[.965,"#85827d"],[.985,"#2d2b29"],[1,"#17181a"]])u.addColorStop(_,y);m.fillStyle=u,m.fillRect(0,0,256,256),m.translate(128,128);for(let _=0;_<35;_++)m.beginPath(),m.arc(0,0,55+_*2,0,2*Math.PI),m.strokeStyle=_%3===0?"#12151d91":"#dde0da67",m.lineWidth=.55,m.stroke();for(let _=0;_<22;_++){m.rotate(Math.PI/11);for(const y of[76,91,106])m.fillStyle="#aba79e",m.beginPath(),m.arc(y+.45,y-89.4,3.15,0,Math.PI*2),m.fill(),m.fillStyle="#11131a",m.beginPath(),m.arc(y,y-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const u=new Pe,_=(S,C,T=36)=>{const L=C.map(([O,N])=>new It(N,O*m)),I=new jo(L,T);S===d&&Vu(I,m);const k=Nt(u,I,S);k.rotation.z=-Math.PI*.5},y=t.design?.rims[2]??(l?.188:h?.215:.213);_(d,[[-.127,y],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.125,y+.026],[.118,y]],48),_(s,[[.12,y+.009],[.124,y+.014],[.124,y+.022],[.121,y+.026]]),_(s,[[.042,y-.025],[.101,y-.024],[.11,y-.022]]),_(i,[[.105,y-.021],[.104,y-.021],[.127,y-.012],[.128,y-.004],[.121,y+.004],[.094,y+.007]]),_(s,[[.035,0],[.036,y-.017]]),_(i,[[.125,y-.007],[.131,y-.004],[.127,y+.002]]);const x=Nt(u,new Sn(y*.805,32),g,.048*m,0,0);x.rotation.y=m*Math.PI/2;const E=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),A=Math.abs(E),R=t.vintage||t.id==="kagero"||t.id==="hakurei",w=["hakurei","kagero","wakaba","raijin","anzu","ibuki"].includes(t.id),M=["guren","reika","hayate","yoimi"].includes(t.id);for(let S=0;S<A;S++)for(const C of E<0?[-1,1]:[0]){const T=S*Math.PI*2/A,L=(I,k)=>{const O=et(.038,y-.008,I),N=(et(w?.034:.029,R?.021:M?.032:.022,I)+.012*I**7-.004*Math.sin(I*Math.PI))*(C?M?.58:.51:A>=8?.63:h?.97:1),V=T+C*(M?.218:.149)*I**1.31+(w?.01:c?.024:h?.05:R?.03:.172)*I+(k*2-1)*N/O;return[m*((R?.078:.09)+(.121-(R?.078:.09))*I+.006*Math.sin(k*Math.PI)-(w||M?.0046*Math.exp(-(((k-.5)*8)**2))*Math.sin(I*Math.PI):0)-.008*Math.abs(2*k-1)**5+(w?.003:.01)*Math.sin(I*Math.PI)-.009*I**8),Math.cos(V)*O,Math.sin(V)*O]};ct(u,v,6,6,L),(M||w)&&ct(u,i,6,2,(I,k)=>yt(L(I,.08+(M?.285:.089)*k),m*.0016));for(const I of[0,1])ct(u,s,5,1,(k,O)=>yt(L(k,I),-m*.023*O))}if(_(v,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),_(r,[[.109,0],[.11,.027]],18),_(i,[[.109,.028],[.113,.026],[.112,.023]],18),R&&t.vintage)for(let S=0;S<16;S++){const C=S*Math.PI/8;Nt(u,new Ze(.004,.005,.013,5),v,.123*m,(y-.013)*Math.cos(C),(y-.013)*Math.sin(C)).rotation.z=Math.PI/2}const b=t.vintage||t.hatch?4:5;for(let S=0;S<b;S++){const C=S*2*Math.PI/b;Nt(u,new Ze(.0115,.0115,.009,9),r,.106*m,Math.cos(C)*.041,Math.sin(C)*.041).rotation.z=Math.PI/2,Nt(u,new Ze(.008,.008,.012,6),i,.113*m,Math.cos(C)*.041,Math.sin(C)*.041).rotation.z=Math.PI/2}ai(u);for(const S of[-o,o]){const C=((S<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(S<0?.73:1.06))*m,T=u.clone();T.position.set(C,a,S);const L=new Pe;L.position.copy(T.position),L.scale.z=t.zFactor,T.position.set(0,0,0),L.add(T),n.add(L),p.push(T);const I=S<0?1:-1,k=X(L,f,.056*m,.032,I*y*.593,.031,.129,.074,.018);k.rotation.x=-.278*I,S>0&&k.scale.set(1,.867,.915)}}return p}function Tx(n,t,e){const{paint:i,trim:s,light:r}=e,{hatch:a,square:o,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",f=t.id==="ibuki",p=f?i:s,v=f?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=f?.763:d?.888:.766;ct(n,p,26,12,(u,_)=>{const y=u*2-1,x=_*2*Math.PI;return[y*g,v+.025*Math.sin(x)+.023*Math.cos(x)+.034*y*y,2.024+(d?.156:.105)*Math.cos(x)-.081*y*y]});for(const u of[-1,1]){const _=f?.735:d?.496:.659;ct(n,p,14,9,(y,x)=>{const E=y*2*Math.PI;return[u*(_+(.032+.015*(1-x))*Math.sin(E)+.011*x),et(.834,v+.023,x),1.874+x*.125+(.105-.041*Math.sin(x*Math.PI))*Math.cos(E)]}),X(n,s,u*_,.901,1.885,.13,.036,.273,.017),d&&(ct(n,p,10,10,(y,x)=>{const E=2*Math.PI*y;return[u*(g+.018*Math.sin(E)),v-.066+x*.183,1.953+x*.041+Math.cos(E)*(.166+.036*Math.sin(x*Math.PI))]}),f||(X(n,i,u*(g+.017),v+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&X(n,r,0,v+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,f=t.rear-1.202;for(const p of[-1,1])X(n,s,p*.55,1.38+d,1.32+f,.103,.082,.235,.034);ct(n,i,20,12,(p,v)=>{const g=v*Math.PI*2,m=p*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+f+.145*Math.cos(g)-.054*m*m]}),X(n,r,0,1.401+d,1.524+f,.361,.021,.014)}else if(c||l||h==="lip")ct(n,i,30,12,(d,f)=>{const p=d*2-1,v=f*Math.PI*2;return[p*.84,.924+.045*Math.sin(v)+.043*Math.cos(v)-.041*p**4,2.001+.116*Math.cos(v)-.202*p**4]});else{const d=o?1.047:1.063;for(const p of[-1,1])ct(n,i,18,9,(v,g)=>{const m=v*Math.PI*2,u=1.831+g*.092,_=.146-.078*Math.sin(Math.PI*g);return[p*(.701+.054*g+.043*Math.sin(m)),et(.84,d,g),u+_*Math.cos(m)]});const f=(p,v)=>{const g=p*2-1,m=v*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};ct(n,o?s:i,26,14,f);for(const p of[0,1])ct(n,i,14,1,(v,g)=>bu(f(p,v),f(p,0),g));X(n,r,0,d+.043,2.14,.351,.017,.014)}}}function Ex(n,t,e,i){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:l,smoke:c,black:h}=i,d=s==="altair",f=s==="zenith",p=s==="astra",v=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,u=f?2.414:v?2.046:2.256,_=d?-2.384:v?-2.129:-2.279,y=zt(p?1632511:g?16756279:16724036),x=zt(14811135),E=d?.49:g?-.091:f?-.343:p?-.247:0,A=p?1.049:d?1.268:f?1.078:1.146,R=p?.45:d?.753:f?.507:.683,w=Be([[_,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[u,g?.849:.671]]),M=Be([[_,.598],[-1.753,.847],[-m,.916],[-.12,p?.518:.768],[.674,.665],[m,.939],[u,.816]]),b=(N,V)=>[M(V)*N,w(V)-.078*N*N-.124*N**8,V];ct(t,a,38,59,(N,V)=>b(2*N-1,et(_,u,V))),X(t,h,0,.174,0,1.358,.192,u-_-.144,.075);const S=(N,V,$=0)=>{const it=V-E,dt=Math.max(0,1-(it/(it<0?1.27:1.489))**2),Mt=N*1.545;return[(R*Math.sqrt(dt)+$)*Math.sin(Mt),w(V)-.121+((A-.596)*dt+$)*Math.max(0,Math.cos(Mt))**(d?.47:.814),V]};ct(t,c,42,48,(N,V)=>S(2*N-1,et(-1.24,1.478,V)+E)),p||ct(t,a,24,23,(N,V)=>S((2*N-1)*(f?.391:.584),E+et(-.236+.164*(2*N-1)**2,.462,V),.009));const C=w(u),T=Be([[_,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,p?.311:d?.694:.518],[.635,.688],[m,.881],[u,C+.034]]),L=Be([[_,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,p?.836:.906],[m,1.044],[u,.94]]);for(const N of[-1,1]){const V=(J,G)=>{const Q=J*Math.PI*.5,nt=p||f?.228:.35;return[N*(L(G)-nt*(1-Math.sin(Q))),T(G)-.077*(1-Math.cos(Q))-.082*(1-Math.cos(Q))**4,G]};ct(t,a,24,78,(J,G)=>V(2*J-1,et(_,u,G))),ct(t,o,34,3,(J,G)=>{const Q=et(_,u,J);return yt(V(-1,Q),-N*.069*G,-.335*G)});const $=r+.043,it=(J,G)=>[N*(L(J)-.026*(1-G)),G,J];for(const[J,G,Q]of[[_,-m-$,0],[-m-$,-m+$,-m],[-m+$,m-$,0],[m-$,m+$,m],[m+$,u,0]]){const nt=(pt,at)=>{const Et=et(J,G,pt),se=Q?r+Math.sqrt(Math.max(0,$*$-(Et-Q)**2)):.096,z=V(1,Et);return[z[0]-N*(Q?0:.12)*(1-at)*(.42+Math.sin(at*2.9)),et(se,z[1],at),Et]};ct(t,Q||d?a:o,46,9,nt),Q?(ut(t,o,44,.011,pt=>nt(pt,0)),ct(t,h,44,2,(pt,at)=>yt(nt(pt,0),-N*.219*at))):(ct(t,a,25,4,(pt,at)=>yt(nt(pt,at*.146),N*.037*(1-at),.01)),ut(t,p?y:l,22,.008,pt=>yt(nt(pt,.059),N*.044)))}ct(t,a,32,12,(J,G)=>{const Q=et(-.928,.953-.417*(1-G),J);return[N*(L(Q)-(.035+.207*(1-J)*Math.sin(Math.PI*G))*(1-G*.28)),et(.168,T(Q)-.073,G),Q]});for(let J=0;J<(p?2:4);J++)ut(t,o,12,.014,G=>it(.51+J*.063+.138*G,.222+.287*G));ut(t,a,36,p?.016:.025,J=>S(N*(.621+.251*J),E-.104-.892*J,.009)),ut(t,a,33,.036,J=>S(N*(.476+.412*J),E+.433+.571*J,.021)),p||(ut(t,o,13,.017,J=>[N*(.579+.297*J),.682+.187*J,E-.566-.083*J]),X(t,a,N*.921,.86,E-.658,.174,.064,.131,.026));const dt=(J,G)=>[N*(.143+.781*J),.123+G*(.253+.065*J),_+.163*J**3+.07*G];ct(t,o,18,6,dt),ut(t,a,25,.038,J=>dt(J,1)),ut(t,o,25,.038,J=>dt(J,0));for(let J=0;J<(g?3:2);J++){const G=Q=>yt(V(et(-.642,.676,Q),_+.072+.072*J+.158*Q),0,.012);ut(t,h,14,.032,G),ut(t,x,14,.013,Q=>yt(G(Q),0,.021,-.015))}nn(t,8972287,N*.702,.542,_-.017,.901,.226,.591);for(let J=0;J<5;J++)ut(t,o,11,.013,G=>yt(V(et(-.534,.24,G),-m-.141+J*.07),0,.006));const Mt=(J,G)=>[N*J*.947,.122+G*(C-.117-.056*J**7),u-.016*J+.013*Math.sin(G*Math.PI)];ct(t,o,24,8,Mt),ct(t,h,21,6,(J,G)=>yt(Mt(J*.91,.083+G*.578),0,0,.008)),ut(t,a,24,.036,J=>Mt(J,1));for(let J=0;J<6;J++){const G=N*(.089+J*.151);X(t,o,G,.233,u+.011,.018,.272,.242).rotation.x=.212}const At=(J,G)=>{const Q=et(p?.022:d?.273:f?.169:.358,.943,J),nt=g?.071*Math.sin(J*Math.PI*2):d?.06*J:f?.133*Math.abs(J-.58):p?.1*J**6:-.041*J;return[N*Q,C-.127+nt-G*.047,u+.056-.022*J]};for(let J=0;J<(v?3:d?2:1);J++)ut(t,h,21,.033,G=>At(G,J)),ut(t,i.light,21,.019,G=>yt(At(G,J),0,0,.022)),ut(t,zt(16757908),20,.006,G=>yt(At(G,J),0,0,.039));if((p||f)&&ut(t,i.light,13,.016,J=>[N*(.949-.114*J),C-.027-.378*J,u+.048]),nn(t,16716043,N*.65,C-.112,u+.157,.912,.382,.617),f||v||p){const J=f?1.114:p?.867:.963;X(t,o,N*.59,(C+J)/2,u-.183,.035,J-C+.024,.126).rotation.x=.278,X(t,a,N*.485,J,u-.149,.974,.036,.226,.015).rotation.x=-.093,X(t,o,N*.97,J+.027,u-.138,.024,.148,.297,.009)}else ut(t,a,25,.048,J=>[N*J*.937,C+.036*J*J,u-.027]);for(const J of d||f?[-.062,.062]:[0]){const G=[N*(p?.101:g?.709:.528)+J,p?.463:.324,u+.068];Nt(t,new Ze(.061,.061,.157,20),l,...G).rotation.x=Math.PI/2,Nt(t,new Sn(.051,20),h,G[0],G[1],G[2]+.08)}}for(let N=0;N<10;N++)X(t,o,0,.281+N*.022,u+.019,.696,.014,.035);const I=zt(16777215,xe(512,80,N=>{N.fillStyle="#0a0e16",N.fillRect(0,0,512,80),N.fillStyle="#e7f7ff",N.font="italic bold 64px Arial",N.textAlign="center",N.fillText(e.name,256,65,484)}));return Xe(t,I,0,p?.302:.395,u+.045,.436,.076),{wheels:$u(n,{id:s,design:{rims:[g?-5:d?12:p?6:f?-8:5,p?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},i),pipes:{x:p?.101:g?.709:.528,y:p?.463:.324,twin:!0,z:u+.253},indicators:[]}}function Rx(n,t,e,i,s){const{paint:r,black:a,metal:o,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",f=e==="blower",p=f||e==="ssk",v=zt(p?7618600:3743259),g=zt(16772031),m=o,u=p?-2.036:c?-1.754:-1.889,_=p?1.935:c?2.02:2.23,y=h?1.301:c?.877:f?1.212:d?1.047:1.083,x=p?.647:c?.464:.517,E=Be([[u,.333],[-.483,.404],[-.014,x],[.933,x],[_-.23,p?.529:.242],[_,p?.503:.045]]),A=Be([[u,y],[-.42,y+.019],[.012,p?1.056:.982],[.798,p?.885:.837],[1.139,.962],[_,p?.869:.642]]),R=(M,b)=>[E(M)*Math.sin(b),.285+(A(M)-.285)*Math.max(0,Math.cos(b))**(h?.32:c?.62:.482),M];for(const[M,b,S]of[[u,.006,0],[.006,.953,1],[.953,_,0]])for(const C of[-1,1])ct(n,r,16,32,(T,L)=>R(et(M,b,L),C*et(S?1.059:0,Math.PI/2,T))),S&&ut(n,v,16,.022,T=>R(et(M,b,T),C*1.059));X(n,l,0,.266,.022,x*1.83,.118,3.37,.032);for(const[M,b]of[[u,y],[.007,.963],[.948,.886],[_,A(_)]])ct(n,M===u||M===_?r:l,28,3,(S,C)=>{const T=R(M,Math.PI*(S-.5));return[T[0],et(.285,Math.min(b,T[1]),C),M]});const w=M=>[.31*Math.sin(M),.317+(y-.349)*Math.max(Math.cos(M),0)**(c?.468:.23),u-.061];ct(n,a,40,4,(M,b)=>{const S=w(Math.PI*(M-.5));return[S[0],et(.313,S[1],b),S[2]]}),ut(n,m,44,.032,M=>w(Math.PI*(M-.5)));for(let M=-17;M<=17;M++){const b=w(Math.asin(M*.055))[1]-.316;X(n,m,M*.01705,.317+b/2,u-.068,.004,b,.01)}X(n,m,0,.312,u-.065,.664,.04,.055,.012),X(n,m,0,y+.029,u+.021,.101,.064,.081,.014),X(n,v,0,.519,.536,x*1.56,.174,.657,.044),X(n,v,0,.732,.798,x*1.69,.458,.154,.059).rotation.x=.164;for(let M=-4;M<=4;M++)X(n,v,x*.169*M,.752,.746,x*.159,.413,.081,.034).rotation.x=.164;for(const M of[-1,1]){for(const T of[-s,s]){Nt(n,new Ze(.045,.045,1.536,12),l,0,i,T).rotation.z=Math.PI/2;for(let L=0;L<3;L++)ut(n,o,14,.013,I=>[M*.599,.31+.11*Math.sin(Math.PI*I)+L*.022,T+(.5-I)*.892]);if(p){for(const L of[-1,1])ut(n,o,5,.013,I=>[M*(.437+.333*I),.338+.471*I,T+L*.251*I]);ct(n,f?r:l,12,32,(L,I)=>{const k=et(-.54,3.49,I),O=i+.086+.021*Math.sin(Math.PI*L);return[M*(.593+.278*L),i+O*Math.sin(k),T+O*Math.cos(k)]})}}const b=p?1.299:1.134;!h&&!d&&(X(n,t.window,M*x*.438,1.031+(b-1.031)/2,.017,x*.879,b-1.031,.022).rotation.x=.193,X(n,o,M*x*.438,b,.044,x*.9,.018,.022),X(n,o,M*x*.882,1.031+(b-1.031)/2,.017,.021,b-1.012,.022).rotation.x=.193);for(let T=0;T<21;T++){const L=u+.22+.047*T;ut(n,l,5,.009,I=>{const[k,O,N]=R(L-.053*I,M*(.82+.527*I));return[k+M*.006,O+.005,N]})}for(const T of[u+.124,-.497])ut(n,v,17,.016,L=>R(T,M*L*Math.PI/2));p&&(Nt(n,new Ze(.151,.141,.212,24),o,M*.521,.824,u-.023).rotation.x=Math.PI/2,Nt(n,new Sn(.125,24),g,M*.521,.824,u-.131),nn(n,16768664,M*.521,.824,u-.15,.581,.438,.42),X(n,o,M*.528,.584,u+.016,.024,.473,.025),X(n,r,M*.614,.285,.073,.433,.044,1.92,.022));const S=p?.423:.184,C=_-(p?.009:.116);X(n,o,S*M,.456,C,.104,.118,.171,.034),Nt(n,new Ze(.048,.048,.048,18),t.light,S*M,.456,C+.092).rotation.x=Math.PI/2,nn(n,16388900,S*M,.455,C+.156,.497,.352,.756)}for(let M=0;M<(c?2:4);M++){const b=-1.026+M*.183;ut(n,m,15,h?.058:.039,S=>[-.321-.323*Math.sin(S*Math.PI/2),et(y*.77,.331,S*S),b+.292*S*S])}Nt(n,new Ze(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Nt(n,new Sn(.058,20),a,-.656,.329,1.798);for(let M=0;M<19;M++)Nt(n,new Ai(.072,.006,4,16),l,-.656,.329,.046+.043*M);if(p){for(const M of[.291,.345])Nt(n,new Ai(M,.073,8,36),l,0,.766,2.033);Nt(n,new Ai(.241,.026,8,36),o,0,.766,2.061);for(let M=0;M<24;M++)X(n,o,0,.766,2.062,.481,.006,.008).rotation.z=M*Math.PI/24;X(n,v,0,.766,2.11,.082,.841,.02),X(n,o,0,.766,2.121,.128,.084,.03)}else{const M=h?"76":c?"35":"09",b=zt(16777215,xe(128,128,S=>{S.fillStyle="#efe9d9",S.fillRect(0,0,128,128),S.fillStyle="#171918",S.font="bold 77px Arial",S.textAlign="center",S.fillText(M,64,91)}));for(const S of[-1,1])Nt(n,new Sn(.169,32),b,S*(x+.008),.513,.471).rotation.set(0,S*Math.PI*.5,0);ut(n,o,33,.009,S=>R(et(.958,_,S),0))}if(f){X(n,o,0,.371,-2.19,.572,.238,.337,.044);for(let M=0;M<18;M++)X(n,l,M*.03-.253,.384,-2.361,.009,.186,.012);for(const M of[-1,1])ut(n,o,12,.048,b=>[M*(.196+.267*b),.37+.292*b,-2.251+.417*b*b])}}function Ax(n,t){const{paint:e,metal:i,window:s,trim:r,black:a}=t,o=zt(12596006),l=Be([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;ct(n,e,42,64,(h,d)=>{const f=et(-2.39,2.257,d),p=l(f),v=2*Math.PI*h;return[p*Math.cos(v),c(f)+p*Math.sin(v)*.922,f]}),Nt(n,new ri(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),ut(n,i,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),X(n,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const f=d+.129;Nt(n,new ri(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),X(n,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const p=f+.776;Nt(n,new Ze(.112,.121,.166,32),i,h*.727,.46,p).rotation.x=Math.PI/2,Nt(n,new Sn(.095,32),d>0?t.light:r,h*.727,.46,p+.084),d>0&&nn(n,16722450,h*.727,.46,p+.142,.739,.56,.84),ut(n,o,26,.014,v=>[h*.727,.458+.33*Math.sin(v*Math.PI),f+.853*Math.cos(v*Math.PI)])}ct(n,e,16,5,(d,f)=>[h*et(.286,1.097,d),.611+.127*d+.058*Math.sin(f*Math.PI),et(-.074+.619*d,1.319+.015*d,f)]),ut(n,i,23,.016,d=>[h*et(.286,1.097,d),.611+.127*d,-.074+.619*d]),ct(n,e,4,13,(d,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*d),.874+f*.862,et(.875+f*.957,2.122+.087*f,d)]),ct(n,o,8,2,(d,f)=>[h*.022,1.529+.047*f,et(1.596+.053*f,2.188+.006*f,d)]);for(let d=0;d<12;d++)X(n,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Nt(n,new Ai(d,.026,10,40),i,0,c(h),h),Nt(n,new Sn(d,40),a,0,c(h),h);for(let p=0;p<27;p++){const v=p*Math.PI*2/27;X(n,r,.135*Math.cos(v),c(h)+.135*Math.sin(v),h+.009*f,.171,.011,.017).rotation.z=v+.272}Nt(n,new ri(.077,16,10),i,0,c(h),h),f===1&&(Nt(n,new Ai(.213,.014,6,40),o,0,c(h),h+.021),nn(n,16733978,0,c(h),h+.165,.598,.565,.456))}}function Cx(n,t){const{metal:e,paint:i,trim:s,smoke:r,black:a}=t,o=zt(16772537),l=zt(16721944);function c(x,E,A,R,w,M,b){const S=Nt(n,new ri(1,24,16),x,E,A,R);return S.scale.set(w,M,b),S}const h=Be([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Be([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(x,E)=>[h(E)*Math.sin(x),.22+(d(E)-.22)*Math.pow(Math.max(0,Math.cos(x)),.638),E];ct(n,i,39,81,(x,E)=>f((x-.5)*Math.PI,et(-2.19,2.353,E))),ct(n,i,32,4,(x,E)=>{const A=f((x-.5)*Math.PI,-2.19);return[A[0]*E,et(.49,A[1],E),-2.19]}),X(n,a,0,.208,.03,.898,.095,3.88,.039);const p=Be([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),v=Be([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(x,E,A=0)=>{const R=x*1.52,w=d(E)-.169;return[(v(E)+A)*Math.sin(R),w+(p(E)-w+A)*Math.max(0,Math.cos(R))**.661,E]};ct(n,i,46,52,(x,E)=>g(2*x-1,et(-.27,2.191,E)));const m=x=>{ct(n,r,23,14,x);for(const E of[0,1])ut(n,e,18,.009,A=>x(E,A)),ut(n,e,18,.009,A=>x(A,E))};for(const x of[-1,1]){m((b,S)=>g(x*(.011+.649*b-.027*b*(2*S-1)**6),et(-.228+.172*b**2,.058+.15*b**2,S),.011)),m((b,S)=>g(x*(.699+.222*S+.044*(2*b-1)**6*(1-2*S)),et(.216-.221*S+.039*(1-2*S)**6,.816+.246*S-.066*(1-2*S)**4,b),.011));const E=(b,S)=>g(x*(.258+.175*Math.cos(b)*S),1.393+.215*Math.sin(b)*S-.069*Math.cos(b)*S,.014);ct(n,r,35,6,(b,S)=>E(b*Math.PI*2,S)),ut(n,e,34,.011,b=>E(2*Math.PI*b,1));const A=Be([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),R=Be([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),w=(b,S)=>[x*(.71+R(S)*Math.sin(b)),.164+(A(S)-.164)*Math.max(0,Math.cos(b))**.696,S];for(const[b,S,C]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])ct(n,i,26,C?44:Math.ceil(19*(S-b)),(T,L)=>{const I=et(b,S,L),k=C?.365+Math.sqrt(Math.max(0,.405**2-(I-C)**2)):.164,O=Math.acos(Math.min(1,((k-.164)/(A(I)-.164))**(1/.696)));return w(et(-Math.PI/2,O,T),I)});for(const b of[-2.29,2.224])ct(n,i,24,3,(S,C)=>{const T=w(Math.PI*(S-.5),b);return[T[0],et(.17,T[1],C),b]});const M=b=>{const S=-1.505+.405*Math.cos(b*Math.PI),C=.365+.405*Math.sin(b*Math.PI),T=Math.acos(Math.min(1,((C-.164)/(A(S)-.164))**(1/.696)));return w(T,S)};ut(n,e,36,.009,M),ct(n,a,36,2,(b,S)=>yt(M(b),-x*.255*S,-.012*S));for(const[b,S]of[[-2.28,-.27],[.628,2.19]])ut(n,i,42,.012,C=>w(0,et(b,S,C))),ut(n,e,42,.004,C=>yt(w(0,et(b,S,C)),0,.011));Nt(n,new Sn(.405,42),a,x*.594,.365,-1.505).rotation.y=x*Math.PI/2;for(const b of[-1.91,-1.1])ct(n,a,3,2,(S,C)=>[x*et(.526,.923,S),.149+.229*C,b]);ut(n,s,56,.004,b=>{const S=2*Math.PI*b,C=1.454+.416*Math.cos(S),T=.437+.262*Math.sin(S),L=Math.acos(Math.min(1,((T-.164)/(A(C)-.164))**(1/.696)));return yt(w(L,C),x*.004)});for(let b=0;b<25;b++){const S=-1.476+.041*b;ut(n,s,6,.008,C=>yt(f(x*(.648+.603*C),S-.083*C),x*.004,.004))}ut(n,e,28,.01,b=>yt(f(x*.572,et(-2.18,-.255,b)),x*.005,.004));for(const b of[.056,.94])ut(n,s,14,.005,S=>yt(f(x*et(.68,1.531,S),b+.081*S),x*.004));X(n,e,.67*x,.759,.859,.034,.026,.132,.012),X(n,e,.718*x,.211,.051,.294,.025,.875,.01),c(e,x*.448,.715,-1.978,.16,.16,.264),c(a,x*.448,.715,-2.121,.15,.15,.081),c(o,x*.448,.715,-2.17,.127,.127,.052),Nt(n,new Ai(.137,.014,8,30),e,x*.448,.715,-2.17);for(let b=-6;b<=6;b++){const S=b*.017,C=Math.sqrt(.122**2-S*S);ut(n,e,8,.0016,T=>[x*.448+S,.715+C*(2*T-1),-2.17-.052*Math.sqrt(1-(S*S+(C*(2*T-1))**2)/.127**2)])}nn(n,16769706,x*.448,.715,-2.266,.617,.557,.514),c(e,.713*x,.455,2.178,.073,.076,.068),c(l,.713*x,.455,2.223,.056,.058,.048),c(zt(16750192),.713*x,.455,2.261,.032,.033,.015),nn(n,16718089,.713*x,.455,2.324,.649,.517,.711),X(n,e,x*.701,.258,2.27,.416,.045,.056,.019),X(n,e,x*.69,.268,-2.32,.491,.042,.061,.019)}const u=x=>[0,(x<-.27||x>2.191?d(x):Math.max(d(x),p(x)))+.004,x],_=x=>.019+.046*Math.exp(-((x-1.59)**2)*2.41);for(const x of[-1,1])ct(n,i,108,3,(E,A)=>{const R=et(-2.184,2.349,E),w=u(R);return[x*(.012-.007*A),w[1]-.014+A*(_(R)+.014),R]});ut(n,e,108,.006,x=>{const E=et(-2.184,2.349,x);return yt(u(E),0,_(E))});for(let x=0;x<80;x++){const E=-2.126+.056*x;E>-.25&&E<.1||Nt(n,new F0(.013),e,0,u(E)[1]+_(E)*.55,E).scale.set(1.37,.71,.71)}const y=x=>[.257*Math.sin(x),.528+.378*Math.cos(x),-2.249];ct(n,a,44,3,(x,E)=>{const A=y(2*Math.PI*x);return[A[0]*E,et(.528,A[1],E),A[2]]}),ut(n,e,48,.024,x=>y(2*x*Math.PI));for(let x=-15;x<=15;x++){const E=x*.016;X(n,e,E,.528,-2.256,.005,.731*Math.sqrt(1-(E/.257)**2),.009)}X(n,e,0,.545,-2.27,.022,.716,.023,.007)}function Lx(n,t,e,i,s){const{metal:r,paint:a,trim:o,black:l,smoke:c,window:h}=t,d=zt(14094631),f=zt(16774614),p=zt(15499540),v=o,g=zt(e?3223610:12340512),m=e?1.126:1.225,u=e?2.055:2.156,_=e?.352:.361,y=Be(e?[[-u,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[u,.804]]:[[-u,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[u,.796]]),x=Be(e?[[-u,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[u,.865]]:[[-u,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[u,.816]]),E=T=>x(T)-(e?.092:.099),A=(T,L)=>[y(L)*T,x(L)-.022*T*T-(e?.07:.077)*T**16,L];ct(n,a,40,63,(T,L)=>A(T*2-1,et(-u,u,L))),X(n,l,0,.151,0,1.418,.084,u*1.86,.036);for(const T of[-1,1]){const L=(k,O,N=0)=>[T*(y(k)+N-.223*Math.max(0,E(k)-O)**2),O,k],I=(k,O,N)=>{const V=dt=>N?.311+Math.sqrt(Math.max(0,_**2-(dt-N)**2)):.135+.095*Math.max(0,Math.abs(dt)-1.59),$=(dt,Mt)=>{const At=et(k,O,dt);return L(At,et(V(At),E(At),Mt))},it=N?50:25;if(ct(n,e?v:a,it,10,$),N){for(let dt=0;dt<(e?11:3);dt++){const Mt=G=>{const Q=et(k,O,G);return L(Q,E(Q)-dt*(e?.021:.023),.009)},At=dt===0?e?d:o:e?a:o;let J=-1;for(let G=0;G<=36;G++){const Q=Mt((G+.5)/36);if(G<36&&Q[1]>V(Q[2])+.006)J<0&&(J=G);else if(J>=0){const nt=J;ut(n,At,Math.max(2,G-nt),dt===0?.014:e?.007:.01,pt=>Mt(et(nt,G,pt)/36)),J=-1}}}ut(n,a,it,.014,dt=>yt($(dt,0),T*.004)),ct(n,l,it,2,(dt,Mt)=>yt($(dt,0),-T*.241*Mt,-Mt*.018));for(const dt of[k,O])ut(n,a,6,.013,Mt=>L(dt,.136+.176*Mt,.004)),ct(n,l,4,1,(Mt,At)=>yt(L(dt,.133+.178*Mt),-T*.212*At))}else{for(let dt=0;dt<(e?10:2);dt++)ut(n,e?a:dt?o:l,28,e?.007:.011,At=>{const J=et(k,O,At);return L(J,E(J)-.02-dt*(e?.021:.027),.008)});ut(n,e?d:o,30,.014,dt=>{const Mt=et(k,O,dt);return L(Mt,E(Mt)-.002,.009)}),ut(n,o,23,.018,dt=>yt($(dt,0),T*.003))}};if(I(-u,-m-_,0),I(-m-_,-m+_,-m),I(-m+_,m-_,0),I(m-_,m+_,m),I(m+_,u,0),e)for(let k=0;k<6;k++)ut(n,o,13,.008,O=>yt(A(T*(.091+O*.529),-1.862+k*.039+.029*O),0,.005));else{for(const k of[-.789,.487])ut(n,o,12,.005,O=>L(k-.05*Math.sin(Math.PI*O),et(.165,.65,O),.006));for(let k=0;k<6;k++)ut(n,l,9,.014,O=>L(.531+k*.037+.054*O,.298+.25*O,.006));ut(n,r,6,.013,k=>L(.236+.135*k,.553,.018)),ut(n,o,28,.005,k=>{const O=k*2*Math.PI,N=V=>Math.sign(V)*Math.abs(V)**.31;return yt(A(T*(.696+.154*N(Math.cos(O))),-1.969+.116*N(Math.sin(O))),0,.004)});for(let k=0;k<7;k++)ut(n,o,10,.012,O=>yt(A(T*(.123+.271*O),-1.918+k*.046+.028*O),0,.004));X(n,o,T*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,X(n,a,T*.91,.775,-.731,.158,.074,.119,.031),X(n,c,T*.923,.78,-.675,.117,.049,.012,.006)}}X(n,o,0,.732,-.687,1.265,.076,.4,.035);for(const T of[-1,1])X(n,g,T*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,X(n,g,T*.328,.965,.185,.282,.116,.102,.044);Nt(n,new Ai(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const R=e?-1.46:-1.317,w=e?1.976:2.055,M=Be(s?[[R,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[w,.81]]:e?[[R,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[w,.832]]:[[R,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[w,.81]]),b=Be(e?[[R,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[w,.57]]:[[R,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[w,.649]]),S=(T,L,I=0)=>{const k=x(L)-.05;return[(b(L)+I)*Math.sin(T*1.56),k+(M(L)-k+I)*Math.max(0,Math.cos(T*1.56))**(e?.834:.447),L]};if(ct(n,o,32,2,(T,L)=>[et(-.754,.754,T),.679,et(-.851,.53,L)]),s)for(const T of[-1,1])ct(n,c,27,6,(L,I)=>{const k=et(-.79+.173*(1-I),.79-.184*(1-I),L);return[T*(y(k)+.015-.027*(1-I)),et(.273,E(k)-.028,I),k]}),X(n,r,T*.859,.238,0,.054,.033,1.314),X(n,r,T*.353,.921,.789,.418,.356,.166,.066);const C=(T,L,I)=>{ct(n,I,42,36,(k,O)=>S(2*k-1,et(T,L,O)))};C(R,.391,h),C(.391,s?1.032:w,s?h:e?c:a),s&&C(1.032,w,a);for(const T of[-1,1])if(ut(n,l,38,.019,L=>S(T*.892,et(R,.556,L),.01)),s){ct(n,a,18,13,(L,I)=>S(T*L*.71,et(-.293+.161*L*L,1.074,I),.012));for(const L of[-.17,1.027])ut(n,r,21,.019,I=>S(T*(.701+.249*I),L+(L<0?-.708*I:.392*I),.016));ut(n,r,41,.02,L=>S(T*.701,et(-.129,1.052,L),.013)),ut(n,r,18,.013,L=>S(T*(.712+.215*L),.28,.016));for(let L=0;L<3;L++)X(n,f,T*(.124+L*.201),.429,-u-.026,.182,.079,.037,.014)}else if(e){ut(n,l,28,.013,L=>S(T*.839*L,.411,.009));for(let L=0;L<7;L++)ut(n,a,22,.014,I=>S(T*et(.676,.929,I),.621+.089*L+.103*I,.011))}else{ct(n,a,34,13,(L,I)=>S(T*.698*L,et(-.245+.26*L*L,.512,I),.009)),ut(n,o,32,.022,L=>S(T*.719*L,-.252+.271*L*L,.012)),ut(n,o,13,.023,L=>S(T*et(.716,.901,L),.004-.931*L,.011)),ut(n,a,12,.03,L=>S(T*et(.651,.972,L),.39-.056*L,.013)),ct(n,o,15,12,(L,I)=>S(T*et(.693,.974,I),et(.537,1.699-.264*I,L),.008));for(let L=0;L<14;L++)ct(n,a,1,8,(I,k)=>S(T*et(.69,.959,k),.53+(.078*L+.031*I)*(1-.18*k),.021))}if(s){ct(n,l,24,14,(T,L)=>S((T-.5)*1.495,1.047+.938*L,.011));for(let T=0;T<5;T++)for(let L=0;L<9;L++)ut(n,r,6,.011,I=>{const k=2*Math.PI*I;return S((L-4)*.148+T%2*.074+.077*Math.sin(k),1.172+T*.169+.107*Math.cos(k),.025)})}else{ct(n,o,24,22,(T,L)=>S((T-.5)*(e?1.013:1.176),et(.538,w-.196,L),.009));for(let T=0;T<13;T++)ct(n,e?o:r,24,2,(L,I)=>S((L-.5)*(e?1.026:1.18),.548+(.085*T+.045*I)*(w-.823),.018+.019*I));e||ut(n,a,33,.025,T=>S(0,et(.489,1.943,T),.035))}for(const T of[-1,1]){const L=T*u;ct(n,e?v:a,36,13,(I,k)=>[(2*I-1)*et(y(L)-.051,y(L),k),et(.164,A(2*I-1,L)[1],k),L])}X(n,o,0,.275,-u-.009,1.321,.158,.033,.012),X(n,l,0,.264,-u-.028,.696,.103,.026,.008),X(n,l,0,.311,u+.006,1.481,.223,.032,.012);for(let T=-6;T<=6;T++)X(n,o,T*.099,.274,u+.046,.012,.169,.089);for(const T of[-1,1])X(n,f,T*.487,.293,-u-.033,.251,.061,.023,.008),X(n,p,T*.63,.293,-u-.034,.023,.057,.024),nn(n,16770744,T*.487,.29,-u-.065,.501,.241,.49);if(s){X(n,r,0,.623,u+.024,1.595,.217,.055,.015),X(n,o,0,.631,u+.058,1.544,.177,.035,.009);for(const T of[-1,1])for(let L=0;L<3;L++){const I=T*(.382+L*.147);Nt(n,new Ze(.083,.083,.052,6),r,I,.635,u+.076).rotation.x=Math.PI/2,Nt(n,new Sn(.067,6),L===2?p:t.light,I,.635,u+.104),Nt(n,new Sn(.032,6),f,I,.635,u+.108)}X(n,r,0,.392,u+.036,1.63,.061,.096,.022)}else if(e){X(n,a,0,.73,u+.008,1.602,.219,.047,.023),X(n,o,0,.596,u+.025,1.576,.144,.053,.019);for(let T=0;T<4;T++){X(n,T===3?f:d,0,.548+T*.031,u+.052,1.51,.018,.009);for(const L of[-1,1])X(n,T===3?p:t.light,L*.565,.548+T*.031,u+.058,.365,.016,.006)}for(let T=0;T<6;T++)X(n,a,0,.692+.022*T,u+.03,1.562,.009,.016);X(n,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const T of[-1,1])X(n,o,T*.657,.848,1.926,.066,.077,.153)}else{X(n,o,0,.606,u+.007,1.547,.432,.03,.014),X(n,o,0,.651,u+.021,1.284,.298,.018,.009),X(n,d,0,.554,u+.032,1.276,.105,.021,.009);for(let T=0;T<7;T++)X(n,l,0,.646+.022*T,u+.036,1.205,.014,.013);i.push(zt(16722454),zt(6566156),zt(409385));for(const T of[-1,1]){X(n,r,.739*T,.609,u+.023,.171,.446,.068,.019),X(n,l,.739*T,.609,u+.056,.142,.419,.033,.01);for(let L=0;L<9;L++){const I=i[Math.floor(L/3)];X(n,I,.739*T,.436+.043*L,u+.073,.121,.036,.014,.005)}}}}function Px(n){return n.chassis.wheelbase/2}function qd(n,t,e){const i=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,l=s?.253:r?.213:.19,c=Xu(),h=zt(10977349),d=t.id==="aerolithe"?-.054:0,f=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],p=[];for(const v of[-1,1]){const g=new Pe,m=(u,_)=>{const y=_.map(([E,A])=>new It(A,v*E)),x=new jo(y,40);u===c&&Vu(x,v),Nt(g,x,u).rotation.z=-Math.PI*.5};if(m(c,[[-o,l],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,l+.012],[o-.008,l]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,l+.025],[o-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[o-.015,l-.019],[o,l-.012],[o,l],[o-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,l-.017],[o-.018,l-.018]]);for(let u=0;u<24;u++){const _=u*Math.PI/12;X(g,e.trim,v*(o+.005),.161*Math.cos(_),.161*Math.sin(_),.004,.036,.015).rotation.x=_+.2}}else{const u=s&&(!i||t.year>1924),_=u?30:i&&t.id!=="t35"?12:8;for(let y=0;y<_;y++){const x=2*Math.PI*y/_;if(u)for(const E of[-1,1])ut(g,e.metal,2,.0031,A=>[v*et(.068+.019*E,.046,A),et(.045*Math.cos(x+.9*E),.237*Math.cos(x),A),et(.045*Math.sin(x+.9*E),.237*Math.sin(x),A)]);else{const E=Math.cos(x),A=Math.sin(x);X(g,i?e.paint:h,(i?.046:.073)*v,.109*E,.109*A,.06,i?.234:.159,i?.029:.039,.009).rotation.x=x,i||(X(g,e.metal,.104*v,.102*E,.102*A,.003,.147,.012).rotation.x=x)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let u=0;u<2;u++)X(g,e.metal,v*(o+.018),0,0,.02,.018,.134,.008).rotation.x=u*Math.PI/2+.24;ai(g);for(const u of f){const _=new Pe,y=g.clone();_.position.set(v*(s?.733:r?.743:.759),a,u),n.add(_),_.add(y),p.push(y)}}return p}function Ix(n,t,e,i){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const p=e.id==="firebird";return p?Ax(t,i):Rx(t,i,e.id,e.wheelRadius,Px(e)),{wheels:qd(n,e,i),pipes:{x:p?0:-.656,y:p?.702:.329,twin:!1,z:p?2.41:1.942},indicators:[]}}const a=zt(16777215,xe(512,128,p=>{p.fillStyle="#101623",p.fillRect(0,0,512,128),p.fillStyle="#eceee9",p.textAlign="center",p.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",p.fillText(e.name,256,94,454)})),o=[];s?Cx(t,i):Lx(t,i,r,o,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];X(t,i.metal,0,l,c,h+.014,h*.25+.012,.026,.009),Xe(t,a,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const p of[-1,1]){const v=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[p*d+g,f,v];Nt(t,new Ze(.049,.049,.29,20),i.metal,...m).rotation.x=Math.PI*.5,Nt(t,new Sn(.041,20),i.black,m[0],f,v+.146)}s||nn(t,16717830,p*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:qd(n,e,i),pipes:{x:d,y:f,twin:!0},indicators:o}}function Dx(n){const t=xe(384,192,e=>{const i=e.createLinearGradient(0,0,0,192);i.addColorStop(0,"#90969f"),i.addColorStop(.19,"#fcfff6"),i.addColorStop(1,"#b5c5cb"),e.fillStyle=i,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(n.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(n.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return zt(16777215,t)}function kx(n){return zt(16777215,xe(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function i(a,o,l,c,h,d="red"){const f=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-l/2,o-c/2,l,c,h),t.clip();const p=t.createLinearGradient(0,o-c*.5,0,o+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>p.addColorStop(m/4,g)),t.fillStyle=p,t.fillRect(a-l/2,o-c/2,l,c);for(let g=0;g<l;g+=9)t.fillStyle="#1612255e",t.fillRect(a-l/2+g,o-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(a-l/2+g+3,o-c/2,1.7,c);t.restore();return}for(const[p,v]of[39,23,12,4].entries())t.shadowBlur=v,t.fillStyle=t.shadowColor=f[p],t.beginPath(),t.roundRect(a-l/2+p*3,o-c/2+p*3,l-p*6,c-p*6,h),t.fill();t.shadowBlur=0}const s=W0[n]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const l=553/a;i(52+l*(o+.5),100,l-19,s==="slat"?60:105,9)}i(672,119,103,157,9,"amber"),i(148,199,203,40,8,"white"),i(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])i(345,a,578,38,9);i(693,111,62,133,6,"amber")}else if(s==="tower"){i(381,51,605,57,8,"amber");for(let a=0;a<3;a++)i(381,106+42*a,615,36,11);i(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[l,c]of o)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),i(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)i(133+241*a,108,186,141,68,a===1?"white":"red");i(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||n==="kagero"||n==="homura"){const a=s==="oval"||n==="homura";for(const[o,l,c,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,l-4,0,o,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,p])=>d.addColorStop(+f,String(p))),t.save(),t.translate(o,l),t.scale(1,h/c),t.translate(-o,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const p=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(p)*c*.49,l+Math.sin(p)*c*.49),t.lineTo(o+Math.cos(p)*c*.96,l+Math.sin(p)*c*.96),t.stroke()}t.restore()}a||(i(694,85,85,88,16,"amber"),i(694,168,85,55,12,"white"))}else if(n==="hakurei"){for(let a=0;a<3;a++)i(129+a*216,108,183,94,17);i(158,198,196,38,8,"white"),i(643,196,168,41,8,"amber")}else if(n==="wakaba")i(385,47,661,50,16,"amber"),i(385,139,658,90,18),i(408,214,613,37,6,"white");else{for(const a of[68,147])i(350,a,597,47,22);i(697,92,76,115,16,"amber"),i(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function Ux(n,t,e,i,s){const{hatch:r,low:a,gold:o,square:l,tail:c,snout:h}=e,{metal:d,trim:f,black:p}=i,v=kx(t.id),g=a||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?f:i.paint,m=r?.695:l?.704:a?.686:.691,u=e.design?e.design.panel[1]/2:r?.131:a?.086:l?.098:.114,_=e.design?.panel[0]??(r?.656:a?.227:l?.333:.315),y=zt(16777215,xe(512,128,R=>{R.textAlign="center",R.font="italic bold 64px Arial";const w=t.name.split(" ")[0].split("").join(" ");R.fillStyle="#11141e",R.fillText(w,257,86,488),R.fillStyle="#dae5f4",R.fillText(w,256,80,488)}));y.transparent=!0;const x=t5(e),E=e5();r||ct(n,g,44,8,(R,w)=>c((2*R-1)*(e.vintage?.91:1),m+et(-u,u,w),.003)),!e.vintage&&(a||o)&&ut(n,p,34,.005,R=>c((2*R-1)*.982,m-u,.005));for(const R of[-1,1]){const w=(L,I)=>(k,O)=>{const N=2*O-1,V=2*k-1,$=et(_-L,(e.vintage?.931:.984)+L,k)-N*N*(e.vintage?.005:.026)*V,it=m+(e.modern?.084*k-.032:e.id==="homura"?.055*k-.019:.027*k-.012)*(l?0:1)+N*(u+L*.86)*(1-(l?.035:.186)*V**4);return c(R*$,it,I+.009*(1-N*N)*(1-V*V))};ct(n,p,16,7,w(.014,.009)),ct(n,v,23,9,w(0,.017)),ut(n,f,20,.005,L=>w(.007,.02)(L,1)),e.vintage||ut(n,i.smoke,18,.004,L=>w(.007,.02)(L,0));const M=c(R*(_+.944)*.5,m,.107);nn(n,16713746,...M,r?.551:.991,.346,.471),nn(n,16718096,...M,1.11,.062,.209);const b=Qc[e.id],S=(L,I)=>(k,O)=>{const N=et(b?.[0]??(e.modern?e.touring?.327:.381:l?.298:r?.247:a?.443:.359),e.modern?.967:.946,k)-(.009+(O-.5)**2*.1)*(k*2-1)+(e.modern?.085:a?.039:.014)*(1-O)*(1-k);return h(R*N,(b?.[1]??(e.id==="nagi"?.493:e.modern?.574:l?.606:r?.571:a?.61:.591))+(O-.5)*((b?.[2]??(e.id==="nagi"?.062:e.modern?.104:l?.146:r?.154:a?.091:.125))+L-.048*k**3)+(b?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*k,I)};ct(n,f,12,3,S(.029,.009)),ct(n,x,18,6,S(0,.017));const C=S(0,.106)(.396,.52);e.id!=="nagi"&&nn(n,e.vintage?16767636:10149375,...C,.893,.192,.307),e.modern&&ut(n,f,16,.005,L=>S(0,.021)(L,1));const T=c(.283*R,.391,.01);ut(n,f,9,.004,L=>c(R*(.25+.036*L),.289+.227*L,.006)),nn(n,12184319,...T,.211,.104,.11)}i5(n,e,i,E);const A=a?-.278:r?.197:0;X(n,f,A,.397,-2.181,.372,.199,.037,.01),Xe(n,s,A,.397,-2.202,.34,.173).rotation.y=Math.PI,ct(n,y,10,3,(R,w)=>c((R-.5)*.343,.62+.075*w,.019));for(const R of[-1,1])X(n,d,R*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=R*-.44;return X(n,f,0,.406,2.147,.407,.224,.026,.012),X(n,d,0,.408,2.163,.352,.186,.012,.005),Xe(n,s,0,.408,2.171,.344,.176),X(n,d,0,.528,2.16,.293,.012,.014),r5(n,e,i,E)}function oo(n,t){const e=new Pe,i=new Pe;e.add(i);const s={paint:rr(parseInt(n.color.slice(1),16),t,"paint"),smoke:rr(331291,t,"glass"),backlight:rr(264208,t,"windshield"),window:rr(198410,t,"glass"),trim:rr(1317157,t,"trim"),metal:rr(11976139,t,"metal"),black:zt(329228),light:zt(15868710)};for(const I of[s.backlight,s.window])I.transparent=!0,I.depthWrite=!1,I.forceSinglePass=!0;const r=[...ya,...xr].some(I=>I.id===n.id),a=Fo.some(I=>I.id===n.id);let o;const c=(()=>{if(a)return Ex(e,i,n,s);if(r)return Ix(e,i,n,s);const I=Aa[n.id];I&&(s.panels=o5(s.paint,I));const k=wx(i,n,s),O=$u(e,k,s);(!I||k.hatch)&&Tx(i,k,s),o=Dx(n);const N=I?d5(i,k,s,o,n.name):Ux(i,n,k,s,o);return Mx(i,k,s),e.scale.set(...k.scale),{wheels:O,pipes:N,sh:k,indicators:[]}})(),h="sh"in c?c.sh:void 0,{wheels:d,pipes:f,indicators:p}=c;ai(i);const v=a?void 0:N5(i,s,n,h),g=Mo(n),m=matchMedia("(prefers-reduced-motion: reduce)"),u="z"in f&&typeof f.z=="number"?f.z:2.46,_=[f.x,...f.twin?[-f.x]:[]].map(I=>[nn(e,16741433,I,f.y,u,.47,.417,0),nn(e,12443391,I,f.y+.009,u-.07,.25,.254,0)]),y=h?h.touring?.017:h.vintage||h.hatch?.008:h.gt?-.007:0:0,x=new Set;e.traverse(I=>{I instanceof je&&I.material instanceof He&&x.add(I.material)});const E=i.children.filter(I=>I instanceof ko&&I.position.z>1.4&&I.material.color.r>.8).map(I=>({m:I.material,base:I.material.opacity})),A=Array.from(x,I=>I.uniforms).filter(I=>I.wetness);let R=!1,w=n.stockTire.widthMm,M=n.stockTire.pattern;const b=Array.from(x).filter(I=>I.uniforms.rubber),S=d.map(I=>({mount:I.parent,x:I.parent.position.x})),C=new _x(n);let T,L=0;return{root:e,suspension:C,get bonnet(){if(T)return T;const I=-.36*n.chassis.wheelbase;let k=.79;for(const O of i.children){if(!(O instanceof je))continue;const N=O.geometry.getAttribute("position");for(let V=0;V<N.count;V++){const $=I-N.getZ(V)*e.scale.z;$<.105||Math.abs(N.getX(V)*e.scale.x)>.77||(k=Math.max(k,N.getY(V)*e.scale.y+$*.49))}}return T={y:k+.012+y,z:I}},fitTires(I){const{widthMm:k,pattern:O}=I??n.stockTire;if(O!==M){M=O;for(const V of b)V.uniforms.rubber.value=Wu(O)}if(w===k)return;w=k;const N=k/n.stockTire.widthMm;for(const{mount:V,x:$}of S)V.scale.x=N,V.position.x=$+Math.sign($)*(1-N)*(n.year<1935?.058:.085)},dispose(){e.removeFromParent();const I=new Set,k=new Set;e.traverse(O=>{O instanceof je&&I.add(O.geometry),(O instanceof je||O instanceof ko)&&k.add(O.material)}),I.forEach(O=>O.dispose()),k.forEach(O=>{O instanceof qo&&O.map?.dispose(),O.dispose()})},tick(I,k,O,N,V,{cedar:$,bearing:it=0,verge:dt=0,night:Mt=!1,lamp:At,panorama:J=t,scenery:G=0,wetness:Q=0,preview:nt=!1,thumbnail:pt=!1,steer:at=0,lateral:Et=0,brake:se=0,drift:z=0,manual:ie=!1,hit:Kt=!1,won:Bt=!1}={}){for(const K of A)K.cedar&&(K.cedar.value=$??J,K.bearing.value=it,K.verge.value=dt),K.night.value=Mt,At&&Mt?K.lantern.value.copy(At):K.lantern.value.set(0,0,0),K.braking.value=se,K.wetness.value=Q,K.scenery.value=G,K.city.value=J,K.travel.value=I;if(nt!==R&&(R=nt,x.forEach(K=>{K.uniforms.studio.value=nt})),v&&(v.root.visible=!pt,pt||v.update(V,{speed:k,accel:O,steering:at,lateral:Et,brake:se,drift:z,shifting:N>0,manual:ie,preview:nt,hit:Kt,won:Bt,reduced:m.matches||nt&&!g})),p.length){const K=nt||k<.1||O<-.5?0:O>.5?2:1;p.forEach((St,ht)=>St.color.setHex(ht===K?[16722454,16755495,4063107][ht]:[6557724,6566156,409385][ht]))}nt?C.reset():C.step(V,I,k,O,Et,N>0,G,m.matches),i.rotation.x=C.pitch,i.rotation.z=C.roll,i.position.y=y+C.lift;for(const K of d)K.rotation.x=-I/n.wheelRadius,K.parent&&K.parent!==e&&K.parent.position.z<0&&(K.parent.rotation.y=nt&&v&&!pt?-v.pose.roadWheel:-Su(at,z));o&&(Mt?o.color.setRGB(.57+.05*se,.58,.54):o.color.setRGB(1,1,1));for(const{m:K,base:St}of E)K.opacity=nt&&s.panels?0:St*(1+se*2.45)*(Mt?(s.panels?1.58:1.09)+Q*.25:1);for(const[K,St]of _)N>0&&L===0&&k>8?(K.material.opacity=1.55,St.material.opacity=2):(K.material.opacity*=Math.exp(-V*16),St.material.opacity*=Math.exp(-V*14));L=N}}}class Nx{constructor(){P(this,"camera",new fn);P(this,"target",new ci(384,192,{depthBuffer:!0}));P(this,"normal",new B);P(this,"aim",new B);P(this,"hidden",[]);P(this,"matrix",new Fe);P(this,"texture",this.target.texture)}draw(t,e,i,s,r,a,o,l,c,h){const d=this.camera,f=this.normal;f.set(Math.sin(l)*o,1,Math.cos(l)*o).normalize(),d.copy(i),d.position.reflect(f),d.up.set(0,1,0).applyQuaternion(i.quaternion).reflect(f).negate(),i.getWorldDirection(this.aim).reflect(f).add(d.position),d.lookAt(this.aim),d.far=79,d.fov=i.fov+3,d.updateProjectionMatrix(),d.updateMatrixWorld(),this.matrix.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);const p=t.getRenderTarget(),v=e.background;for(const g of e.children)g.visible&&g!==r&&(!h||g!==a)&&(this.hidden.push(g),g.visible=!1);for(const g of r.children)g.visible&&Math.abs(g.userData.mid-c)>132&&(this.hidden.push(g),g.visible=!1);e.background=null,s.visible=!1;try{t.setRenderTarget(this.target),t.render(e,d)}finally{t.setRenderTarget(p),e.background=v,s.visible=!0;for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}class Fx{constructor(t,e){P(this,"map",new Rr().load("./midnight.webp"));P(this,"uniforms");P(this,"layer");this.map.colorSpace=dn,this.map.wrapS=Lo,this.uniforms={valley:{value:this.map},grain:{value:e},heading:{value:0},weather:{value:0},hour:{value:0}};const i=new He({depthWrite:!1,uniforms:this.uniforms,vertexShader:`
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
        }`});this.layer=new je(new Ki(2,2,40,16),i),this.layer.frustumCulled=!1,this.layer.renderOrder=99,t.add(this.layer)}update(t,e,i,s){if(this.layer.visible=t,!t)return;const r=this.uniforms;r.heading.value=e,r.weather.value=i,r.hour.value=s}}function Ox(){const n=document.createElement("canvas");n.width=512,n.height=1024;const t=n.getContext("2d");let e=87;const i=()=>(e=Math.imul(e,48271)>>>0)/4294967296,s=t.createImageData(512,1024);for(let o=0;o<s.data.length;o+=4){const l=72+90*i()+23*i();s.data[o]=s.data[o+1]=s.data[o+2]=l,s.data[o+3]=255}t.putImageData(s,0,0),t.lineCap="round",t.lineJoin="round";const r=(o,l,c)=>{t.strokeStyle=l,t.lineWidth=c,t.stroke(o)};for(let o=0;o<9;o++){const l=new Path2D,c=o%3===0;let h=43+382*i(),d=35+695*i();l.moveTo(h,d);const f=10+i()*65,p=19+i()*188;for(let v=0;v<4;v++){const g=[f,0,-f,0][v],m=[0,p,0,-p][v],u=Math.ceil((Math.abs(g)+Math.abs(m))/5);for(let _=1;_<=u;_++)l.lineTo(h+g*_/u+3*i(),d+m*_/u+1.8*i());h+=g,d+=m}l.closePath(),t.fillStyle=c?"#ced5dc26":"#10121435",t.fill(l),r(l,"#2621208c",1.65)}for(let o=0;o<35;o++){let l=i()*512,c=i()*1024;const h=new Path2D;h.moveTo(l,c);const d=9+Math.floor(i()*35),f=i()*7-3.5;for(let p=0;p<d&&(l+=f+6*i()-3,c+=5*i(),!(l<3||l>509||c>1021));p++)h.lineTo(l,c),i()<.09&&(h.lineTo(l+19*i()-10,c+12*i()),h.moveTo(l,c));r(h,"#31261b4c",3.3),r(h,"#160e0cc2",.72+i()*.85)}for(let o=0;o<1200;o++){const l=i()*512,c=i()*1024;t.fillStyle=o%3===0?"#ebe8db35":"#14131539",t.fillRect(l,c,.5+1.36*i(),1+19*i()**4)}const a=new su(n);return a.wrapS=a.wrapT=Fn,a.anisotropy=4,a}const{clamp:ss,damp:$r,smoothstep:wo,degToRad:Yd}=Vi;function zx(n,t,e){if(t<=4)return 0;const i=s=>{if(s<0)return 0;const r=s%12/t;return r>.18?0:Math.sin(r*46)*Math.exp(-r*24)};return wo(t,4,25)*(i(n+e/2)-.66*i(n-e/2))}class Bx{constructor(){P(this,"load",0);P(this,"thrust",0);P(this,"chaseYaw",0);P(this,"sight",0);P(this,"speed",0);P(this,"lastTime",0);P(this,"lastRun");P(this,"impact",0);P(this,"hitCount",0);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"camera",new fn(52,1,.09,260));P(this,"elapsed",0)}get lateral(){return this.load}follow(t,e,i){const s=t.car,r=this.reduced.matches,a=e==="bonnet"||e==="cockpit",o=this.lastRun!==t||t.time<this.lastTime;if(this.elapsed=o?i:ss(t.time-this.lastTime,0,.16),this.lastRun=t,this.lastTime=t.time,o||t.phase!=="running"||r)this.load=this.thrust=this.impact=this.chaseYaw=this.sight=0,this.hitCount=t.hits,this.speed=r?0:s.speed;else if(this.elapsed>0){const l=this.elapsed;this.load=$r(this.load,ss(t.lateral/9.81,-1,1),6.4,l),this.thrust=$r(this.thrust,ss(s.accel/9.81,-1,1),6.1,l),this.speed=$r(this.speed,s.speed,5,l);const c=ss(.68*t.headingError-.078*this.load+t.driftAngle*.21,-.29,.29);if(this.chaseYaw=$r(this.chaseYaw,c,8.45,l),e==="cockpit"){const h=Math.min(t.length,t.progress+ss(this.speed*.68,6,25)),d=mn(h,t.direction).heading-t.at.heading,p=.3*Math.atan2(Math.sin(d),Math.cos(d))-.28*(t.headingError+t.driftAngle)+.024*this.load;this.sight=$r(this.sight,ss(p,-.102,.102)*wo(this.speed,4,18),6.8,l)}else this.sight=0;this.impact*=Math.exp(-14*l),t.hits>this.hitCount&&(this.impact=Math.sign(t.offset)*Math.min(1,s.speed/19)),this.hitCount=t.hits}return a?t.headingError+t.driftAngle:r?t.headingError*.75:this.chaseYaw}place(t,e,i,s,r){const a=this.camera,o=a.aspect=innerWidth/innerHeight,l=Math.max(0,1-o),c=t.direction==="rally",h=i==="wide",d=wo(this.speed,3,54),f=Math.atan(s),p=e.suspension,v=this.reduced.matches?0:p.lift,g=this.impact;if(a.near=.09,a.filmOffset=0,i==="cockpit"){const{seat:m,z:u,near:_}=Uu(t.car.spec,e.bonnet.z),y=this.reduced.matches?0:p.pitch*.68,x=this.reduced.matches||c||t.loop||t.phase!=="running"?0:zx(t.progress,t.car.speed,t.car.spec.chassis.wheelbase),E=m.eye+v-.028*this.thrust+x*.005;a.near=_,a.fov=53+4.4*d+23*l;const A=2*o*Math.tan(Yd(a.fov*.5));a.filmOffset=a.getFilmWidth()*ss(Math.tan(this.sight),-.04*A,.04*A);const R=u+.041*this.thrust;a.position.set(m.side-.048*this.load,E*Math.cos(f)-R*Math.sin(f),R*Math.cos(f)+E*Math.sin(f)),a.rotation.set(f-.152+l*.085+y-.011*this.thrust+g*.016+x*.0023,0,.023*this.load+g*.017,"YXZ")}else if(i==="bonnet"){const m=e.bonnet,u=this.reduced.matches?0:p.pitch,_=m.y-m.z*u+v+Math.abs(g)*.018;a.fov=60+5*d+13*l,a.position.set(-.016*this.load,_+m.z*s,m.z-_*s),a.rotation.set(f-.128+u*.6+g*.009,0,this.load*.016,"YXZ")}else{const m=Math.sign(t.offset)*wo(Math.abs(t.offset),c?4:2.28,c?5.6:3.9),u=(h?2.69:1.93)+(c?.09:0)+.145*Math.abs(this.load)-this.thrust*.082+v*.56+Math.abs(g)*.074,_=(h?7.13:5.97)+(c?.22:0)+l*4.48+this.thrust*.21+d*.16;a.fov=(h?51:48.5)+d*8.4+l*28;const y=Math.tan(Yd(a.fov*.5)),x=-this.load*.335-m*1.05+g*.078,E=u-s*_,A=f-Math.atan2(u-.085,_-2.08)+Math.atan((h?.54:.575)*y)+ss(r-s,-.08,.08)*.6+this.thrust*.014+Math.abs(g)*.008,R=this.load*.39+m*1.28;a.position.set(x,E,_),a.rotation.set(A,-Math.atan2(R-x,_+8),this.load*.018+g*.015,"YXZ")}a.updateProjectionMatrix()}}const Gx=[0,0,192,192],Hx=[0,208,512,112],i0=[208,0,64,192],s0=[287,0,40,192],Vx=[343,0,64,84],Wx=[424,0,24,24],So=[462,0,32,24],qu=[462,46,32,24],r0=n=>[n%4*128,320+Math.floor(n/4)*48,128,48],Yu=[336,96,168,38],a0=[336,148,168,38],Xx=[512,0,512,296],$x=[512,300,512,124],qx=[512,428,512,84];function Yx(n,t){n.save(),n.translate(512,0);const e=["#0c1d25","#152821","#20352c","#364a32","#576442","#87905a","#b6ad65"],i=["#231c23","#39222a","#532522","#7f3925","#ac4e23","#c97231","#f1a13f"],s=(o,l,c,h)=>{for(let d=0;d<7;d++){const f=(t()-.5)*c*1.6,p=(t()-.5)*c*.83,v=c*(.29+.43*t()),g=p>0?0:1;n.fillStyle=h[g],n.beginPath(),n.ellipse(o+f,l+p,v,v*.61,t()*.55-.2,0,Math.PI*2),n.fill();for(let m=0;m<22;m++){const u=t()*Math.PI*2,_=v*(.4+.8*t()),y=Math.cos(u)*_,x=Math.sin(u)*_*.72;n.fillStyle=h[Math.min(6,Math.max(0,Math.floor(g+t()*2.6-(x+y*.16)/v*3.8)))],n.beginPath(),n.ellipse(o+f+y,l+p+x,v*(.08+.11*t()),v*.065,t()*2-1,0,2*Math.PI),n.fill()}}};n.lineCap="round";const r=(o,l,c,h,d)=>{n.strokeStyle="#32262a",n.lineWidth=d,n.beginPath(),n.moveTo(o,l),n.quadraticCurveTo(o+c*.48-d*.45,l+h*.34,o+c,l+h),n.stroke(),n.lineWidth=d*.17,n.strokeStyle="#71665b",n.stroke()};n.save(),n.beginPath(),n.rect(2,1,508,294),n.clip(),r(259,294,14,-166,21);const a=[];for(let o=0;o<15;o++){const l=o/14,c=65+l*384,h=41+Math.pow(2*l-1,2)*91+t()*27,d=225-t()*70;r(261,d,c-261,h-d,3+t()*6),a.push([c,h])}for(const[o,l]of a)s(o,l,37,e);for(let o=0;o<18;o++)s(80+t()*348,93+t()*68,21+t()*26,e);n.restore(),n.save(),n.beginPath(),n.rect(2,305,508,116),n.clip();for(let o=0;o<24;o++)s(46+t()*420,338+t()*39,22+t()*14,o%7===0?i:e);for(let o=0;o<17;o++)s(40+o*27,392+t()*10,25,e);n.restore(),n.fillStyle="#17283a";for(let o=0;o<512;o++){const l=Math.min(1,o/95,(512-o)/95),c=(35+11*Math.sin(o*.024)+2*Math.sin(o*.14)+t()*2.4)*l;if(n.fillRect(o,512-c,2,c),o%17===0&&l===1){const h=508-c-t()*8;n.beginPath(),n.moveTo(o-60,510),n.lineTo(o,h),n.lineTo(o+60,510),n.fill()}}n.restore()}function jx(){return xe(1024,512,n=>{let t=7851;const e=()=>(t=Math.imul(t,48271)>>>0)/4294967296,i=(l,[c,h,d,f])=>{n.fillStyle=l,n.fillRect(c,h,d,f)},s=([l,c,h,d],f)=>{const p=n.createLinearGradient(l,c,l+h,c);f.forEach((v,g)=>p.addColorStop(g/(f.length-1),v)),n.fillStyle=p,n.fillRect(l,c,h,d)},r=(l,c,h,d)=>{n.fillStyle=d,n.beginPath(),n.arc(l,c,h,0,2*Math.PI),n.fill()},a=(l,c)=>{n.strokeStyle=c,n.beginPath();for(let h=0;h<l.length;h+=2)n.lineTo(l[h],l[h+1]);n.stroke()};i("#30374c",[416,0,40,40]),i("#52627e",So),i("#d0d5cb",qu),s(i0,["#36435b","#a8b1bd","#697388","#49516a","#242d43"]),s(s0,["#a4240b","#ff9f4e","#ff430f","#9a2713"]);for(let l=2;l<192;l+=9)i("#0812251e",[208,l,64,1]);for(let l=162;l<190;l+=12)i("#202636",[208,l,64,6]),i("#ffb739",[208,l+6,64,6]);r(96,96,95,"#682408"),r(96,96,92,"#ff5016"),r(96,94,86,"#ffb654"),r(96,96,84,"#161c28"),n.save(),n.beginPath(),n.arc(96,96,79,0,2*Math.PI),n.clip(),s([16,16,160,160],["#344469","#abcbde","#48607b"]),n.fillStyle="#101e30",n.fillRect(8,83,176,96);for(let l=0;l<180;l++){const c=e()*192;n.fillStyle=l%2?"#273e43":"#15202f",n.fillRect(c,80-Math.abs(74-c)*.36-e()*17,5,68)}n.lineWidth=62,a([68,112,116,128,190,173],"#48516b"),n.lineWidth=4,a([5,146,63,123,88,116,70,104,60,94],"#bdcbce"),n.lineWidth=3,a([58,89,84,102,133,114,192,153],"#deb364"),n.lineWidth=6,a([54,41,83,35,143,51],"#f3fafec2"),n.restore();const o=n.createLinearGradient(0,215,0,320);o.addColorStop(0,"#a49976"),o.addColorStop(.46,"#55623f"),o.addColorStop(1,"#18202a");for(let l=0;l<1300;l++){const c=512*e(),h=318-e()*16,d=Math.sin(Math.PI*c/512)*(.78+.22*Math.sin(c*.067));n.strokeStyle=l%4===0?"#354331":o,n.lineWidth=.6+2*e(),n.beginPath(),n.moveTo(c,320),n.quadraticCurveTo(c-6,h-21,c+54*(e()-.5),h-(29+68*e())*d),n.stroke()}r(375,38,31,"#19243a"),r(375,38,27,"#a1a7af"),r(375,38,23,"#ff8428"),r(375,38,17,"#ffda78"),r(375,38,10,"#fff6ce");for(let l=0;l<16;l++){const c=r0(l),[h,d]=c;i("#17252d",c),i("#ccd8d9",[h+3,d+3,122,42]),i("#045953",[h+6,d+6,116,36]),n.fillStyle="#eefaff",n.textAlign="center",n.font="bold 33px Arial",n.fillText((l*.1).toFixed(1),h+48,d+36),n.font="bold 19px Arial",n.fillText("km",h+96,d+35)}for(const[l,c,h,d]of[Yu,a0]){i("#141922",[l,c,h,d]),i("#797d83",[l+2,c+3,h-4,d-6]),i("#b2b6b2",[l+2,c+4,h-4,2]),i("#4c515d",[l+2,c+d-7,h-4,4]);for(let f=0;f<340;f++)i(f%2?"#edf8fa40":"#25283b44",[l+e()*166,c+e()*36,2+e(),1+e()]);if(c===a0[1]){i("#111620",[l+20,c+4,54,d-8]);for(let f=0;f<54;f+=5)i("#a4a9ac",[l+20+f,c+4,2,d-8]);i("#8e949d",[l+20,c+18,54,2])}}Yx(n,e)})}function Zx(n){const t=zt(16777215,jx());return t.alphaTest=.44,t.customProgramCacheKey=()=>"hill-furniture",t.onBeforeCompile=e=>{e.uniforms.night=n.uniforms.night,e.uniforms.axis=n.uniforms.axis,e.uniforms.weather=n.uniforms.weather,e.vertexShader=`attribute float warmth; uniform vec2 axis; uniform float night,weather; varying vec3 light;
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
    `)},(e,i,s)=>{const r=[],a=[],o=[],l=[],c=(u,_,y)=>{const x=mn(u,"up");return[x.x+Math.cos(x.heading)*_,x.y+y,x.z+Math.sin(x.heading)*_]};let h=85603+i;const d=()=>(h=Math.imul(48271,h)>>>0)/4294967296,f=(u,_)=>{const y=Math.round((u-8)/32),x=_-(y%2===0?-3.44:3.44);return Math.exp(-.02*(u-8-32*y)**2-.026*x*x)},p=Y0(i),v=([u,_,y,x],E,A,R,w,M=0,b=M)=>{const S=r.length/3;r.push(...E,...A,...R,...w),o.push(M,b,M,b);const C=(u+1)/1024,T=(u+y-1)/1024,L=1-(_+1)/512,I=1-(_+x-1)/512;a.push(C,I,T,I,C,L,T,L),l.push(S,S+1,S+2,S+2,S+1,S+3)},g=(u,_,y,x,E,A,R=0)=>{const w=Math.cos(R)*E*.5,M=Math.sin(R)*E*.5;v(u,c(_-M,y-w,x),c(_+M,y+w,x),c(_-M,y-w,x+A),c(_+M,y+w,x+A))};for(let u=i;u<s;u+=2){const _=mn(u,"up").k;if((u-18)%40===0){g(i0,u,5.75,-.15,.234,10.8),g(i0,u,5.75,-.15,.234,10.8,Math.PI/2),g(So,u,5.75,10.16,1.95,.112);for(const x of[-.78,.78]){g(qu,u,5.75+x,10.25,.123,.23);const E=c(u,5.75+x,10.45),A=c(u+40,5.75+x,10.45),R=(w,M)=>[E[0]+w*(A[0]-E[0]),E[1]+w*(A[1]-E[1])-.87*4*w*(1-w)+M,E[2]+w*(A[2]-E[2])];for(let w=0;w<6;w++){const M=w/6,b=(w+1)/6;v(Wx,R(M,0),R(b,0),R(M,.044),R(b,.044))}}}if(u>0&&u<qi&&u%100===0&&(g(So,u,-5.45,.1,.082,.98),g(r0(u/100),u,-5.45,1.08,.74,.28),g(So,u,5.45,.1,.082,.98),g(r0(u/100),u,5.45,1.08,-.74,.28)),Math.abs(_)>.009&&(u-14)%76===0){const y=Math.sign(_),x=5.56*y;g(s0,u,x,-.1,.094,2.19),g(s0,u,x,-.1,.094,2.19,Math.PI*.5),g(Gx,u,x,2.06,.891,.891,-.32*y)}for(const y of[-1,1]){const x=y*5.62,E=4.97*y,A=5.2*y;v((u+6*y)%18===0?a0:Yu,c(u,E,.009),c(u+2,E,.009),c(u,A,.021),c(u+2,A,.021),f(u,E),f(u+2,E));const R=y===p,w=_*y>.002,M=Math.cos(.054*u+y*1.45)+.62*Math.sin(.13*u-2*y);if(u%10===0&&(R||w||M>.73)){const b=R?8.9+d()*2:9.1+d()*3.7,S=R?4.53-(b-7.4)*.444:-(b-5.3)*.248,C=(R?6:4)+d()*5.3,T=C*(.4+.18*d()),L=y*(.24+d()*.14)*T,I=u+1.5+3.8*d(),k=(d()<.5?-1:1)*T*.96,O=y*b-L,N=y*b+L,V=S-1.2;v(Xx,c(I-k,O,V),c(I+k,N,V),c(I-k,O,V+C),c(I+k,N,V+C),.67*f(I-k,O),.67*f(I+k,N))}if(u%6===0&&(R||M>-.15||w)){const b=R?7.62:6.28+d()*.62,S=R?4.04:-.61,C=1.09+d()*1.78,T=u+d(),L=T+4.2+d()*3.4,I=y*(b+.57);v($x,c(T,y*b,S),c(L,I,S),c(T,y*b,S+C),c(L,I,S+C*.93),f(T,y*b),f(L,I))}if(u%20===0&&(R||w||M>0)){const b=y*23,S=(R?17:9)+M*2;v(qx,c(u,b,-6),c(u+20,b,-6),c(u,b,S),c(u+20,b,S))}if(u%8===0&&g(Vx,u,y*5.3,.772,.148,.192,-.15*y),u%4===0&&Math.cos(u*.224+y*1.6)<.67){const b=.28+1.14*(.5+.5*Math.cos(u*.562+y*1.36)),S=-.15;v(Hx,c(u,x,S),c(u+4.12,x,S),c(u,x-y*.147,b),c(u+4.12,x+y*.284,b*.87))}}}const m=new De;m.setAttribute("position",new ee(r,3)),m.setAttribute("uv",new ee(a,2)),m.setAttribute("warmth",new ee(o,1)),m.setIndex(l),Nt(e,m,t)}}const dr=36;function Kx(n){const t=new De,e=[],i=[];for(let a=0;a<dr;a++)for(const o of[0,2]){const l=a*4+o;i.push(0,a/(dr-1),1,a/(dr-1)),a&&e.push(l-4,l-3,l,l,l-3,l+1)}t.setIndex(e),t.setAttribute("uv",new ee(i,2)),t.setAttribute("position",new pn(new Float32Array(dr*12),3).setUsage(yh)),t.setAttribute("weight",new pn(new Float32Array(dr*4),1).setUsage(yh));const s=new He({uniforms:{grain:{value:n},gravel:{value:!1}},transparent:!0,depthWrite:!1,side:xn,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`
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
      }`});s.forceSinglePass=!0;const r=new je(t,s);return r.frustumCulled=!1,r}function Qx(){const n=[],t=[],e=[];let i=29;const s=()=>(i=i*16807%2147483647)/2147483647;for(let l=0;l<32;l++){const c=4*l,h=[s(),s(),s(),s()];n.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);for(let d=0;d<4;d++)t.push(...h);e.push(c,c+1,c+2,c+2,c+1,c+3)}const r=new De;r.setIndex(e),r.setAttribute("position",new ee(n,3)),r.setAttribute("seed",new ee(t,4));const a=new He({transparent:!0,depthWrite:!1,uniforms:{gravel:{value:!1},side:{value:0},age:{value:0},speed:{value:0},grade:{value:0}},vertexShader:`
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
      }`}),o=new je(r,a);return o.frustumCulled=!1,o.renderOrder=5,o}function Jx(n){const t=new Float32Array(288);for(let r=0;r<96;r++)t[r*3]=r,t[r*3+1]=r*.75487766%1,t[r*3+2]=r*.56984029%1;const e=new De;e.setAttribute("position",new pn(t,3));const i=new He({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},grade:{value:0},wet:{value:0},amount:{value:0},front:{value:!1},grain:{value:n},night:{value:!1},brake:{value:0},height:{value:0},load:{value:0}},vertexShader:`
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
      }`}),s=new k0(e,i);return s.frustumCulled=!1,s}class tM{constructor(t,e){P(this,"marks");P(this,"cloud");P(this,"burst",Qx());P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"previousTime",0);P(this,"samples",0);P(this,"last",-1);P(this,"epoch",0);P(this,"amount",0);P(this,"axle",0);this.marks=Kx(e),this.cloud=Jx(e),this.cloud.onBeforeRender=i=>{this.cloud.material.uniforms.height.value=i.domElement.height*.87},t.add(this.marks,this.cloud,this.burst)}draw(t,e,i,s,r=!1){const a=t.car,o=t.at,l=t.direction==="rally";this.marks.material.uniforms.gravel.value=l;const c=l||t.weather===2,h=Math.max(t.slide,Math.abs(t.driftAngle)*2.25),d=Vi.smoothstep(Math.max(a.slip,h),.14,.74),f=Vi.smoothstep(a.speed,1,23),p=(c?.22*f:0)+d*(c?.36:t.weather===1?.32:.77);if(t.phase!=="running"||t.progress<this.last){this.last=-1,this.amount=this.samples=0,this.previousTime=0,this.marks.visible=this.cloud.visible=this.burst.visible=!1;return}const v=a.spec.drive==="FF"&&a.slip>.16&&a.slip>h,g=(v?-1:1)*a.spec.chassis.wheelbase*.5;if((g!==this.axle||t.progress-this.last>6)&&(this.samples=0),this.axle=g,t.progress-this.last>.19&&(p>.01||this.samples)){const _=this.marks.geometry.getAttribute("position"),y=this.marks.geometry.getAttribute("weight"),x=(a.spec.tireGeometry??a.spec.stockTire).widthMm*58e-5,E=o.heading+t.headingError+t.driftAngle,A=Math.cos(E),R=Math.sin(E),w=o.x+t.offset*Math.cos(o.heading)-g*R,M=o.z+t.offset*Math.sin(o.heading)+g*A;_.array.copyWithin(12,0),y.array.copyWithin(4,0);for(let b=0;b<4;b++){const S=(b<2?-.765:.765)+(b%2?x:-x),C=g*Math.cos(E-o.heading)-S*Math.sin(E-o.heading);_.setXYZ(b,w+S*A,o.y+.024-C*o.grade,M+S*R),y.setX(b,p)}this.samples=Math.min(dr,this.samples+1),p<.01&&!y.array.some(b=>b>.01)&&(this.samples=0),this.last=t.progress,_.needsUpdate=y.needsUpdate=!0,this.marks.geometry.setDrawRange(0,12*Math.max(0,this.samples-1))}if(this.marks.visible=this.samples>1,this.marks.position.copy(e.position),this.marks.rotation.copy(e.rotation),this.reduced.matches){this.cloud.visible=this.burst.visible=!1;return}if(this.burst.visible=t.contact>.56&&a.speed>1.6,this.burst.visible){const _=this.burst.material.uniforms;_.gravel.value=l,_.speed.value=Math.min(1,a.speed/25),_.age.value=.93-t.contact+.048,_.side.value=Math.sign(t.offset),_.grade.value=o.grade,this.burst.rotation.y=i}const m=l?0:Math.min(1,d*.86+(t.weather?.58*f:0));if(s=Math.max(0,Math.min(s,t.time-this.previousTime)),this.previousTime=t.time,this.amount=l?0:Vi.damp(this.amount,m,m>this.amount?14:6,s),this.cloud.visible=this.amount>.02,!this.cloud.visible)return;this.epoch+=s*(1.29+Math.min(2.9,a.speed*.072));const u=this.cloud.material.uniforms;u.time.value=this.epoch,u.amount.value=this.amount,u.grade.value=o.grade,u.wet.value=t.weather,u.front.value=v&&t.weather===0,u.brake.value=t.brake,u.night.value=r,u.load.value=Vi.clamp(t.lateral/9.81,-1,1),this.cloud.geometry.setDrawRange(0,t.weather?96:40),this.cloud.rotation.y=i}}const ra="rally",eM=H0(),ju=`
  uniform float carYaw;
  uniform bool midnight;
  vec2 headlights(vec3 p){
    float cs=cos(carYaw),sn=sin(carYaw);
    return mat2(cs,-sn,-sn,-cs)*p.xz;
  }
`;function nM(){return new He({side:xn,uniforms:{grain:{value:eM},weather:{value:0},midnight:{value:!1},carYaw:{value:0},brake:{value:0},mist:{value:new ae(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
    ${ju}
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
}`})}function jd(n,t,e=!1){const i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-rally-beam-"+Number(e),n.onBeforeCompile=(r,a)=>{i.call(n,r,a),r.uniforms.midnight=t.uniforms.midnight,r.uniforms.carYaw=t.uniforms.carYaw,r.vertexShader=ju+`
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
#include <opaque_fragment>`)}}function Zd(n,t,e,i,s,r,a,o){const l=[],c=[],h=[];for(let f=e,p=0;f<=i;f+=2,p++){const v=mn(f,ra);for(const[g,m]of[[s,r],[a,o]])l.push(v.x+g*Math.cos(v.heading),v.y+m,v.z+g*Math.sin(v.heading)),c.push(g,f);if(p){const g=p*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new De;d.setAttribute("position",new ee(l,3)),d.setAttribute("uv",new ee(c,2)),d.setIndex(h),Nt(n,d,t)}function Zu(n){const t=new Rr().load(n);return t.colorSpace=dn,t}let Kd;function Ku(){const n=zt(16777215,Kd??(Kd=Zu("./cedar.webp")));return n.alphaTest=.42,n.onBeforeCompile=t=>{t.vertexShader=`attribute float branchX;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + branchX * vec3(modelViewMatrix[0].x, 0., modelViewMatrix[2].x);")},n}function Qu(n,t){const e=n.geometry.getAttribute("uv"),i=n.geometry.getAttribute("position"),s=new Float32Array(i.count),r=Math.sin(n.position.z*17)>0?-1:1;for(let a=0;a<e.count;a++)e.setX(a,(t+.012+e.getX(a)*.976)/3),s[a]=i.getX(a)*r,i.setX(a,0);n.geometry.setAttribute("branchX",new pn(s,1))}function Qd(n){return zt(16777215,xe(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let i=0;i<6;i++)for(let s=0;s<4;s++)(i+s)%2===0&&t.fillRect(e+i*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(n,702,86,206),t.restore()}))}function iM(){return zt(16777215,xe(128,96,n=>{n.fillStyle="#15192a",n.fillRect(0,0,128,96),n.fillStyle="#ffbe38",n.fillRect(3,3,122,90),n.fillStyle="#15192a";for(const t of[9,62]){n.beginPath(),n.moveTo(t,9);for(const[e,i]of[[29,9],[58,48],[29,87],[0,87],[28,48]])n.lineTo(t+e,i);n.fill()}}))}function Jd(n){const t=mn(n,ra);return(e,i,s,r=0)=>(e.position.set(t.x+i*Math.cos(t.heading),t.y+s,t.z+i*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function sM(){const n=zt(16777215,xe(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return n.alphaTest=.55,n}class rM{constructor(){P(this,"road",nM());P(this,"sky",Zu("./dusk.webp"));P(this,"trees",Ku());P(this,"dust");P(this,"clock",0);P(this,"cloud",0);P(this,"grass");const t=xe(64,64,i=>{const s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64)}),e=new De;e.setAttribute("position",new ee(new Float32Array(162),3)),this.dust=new k0(e,new iu({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,i=zt(14075042),s=zt(13843758),r=zt(15653827),a=this.trees,o=this.grass=zt(9008448,xe(128,64,u=>{u.strokeStyle="#b2b478",u.lineWidth=1.65;for(let _=0;_<120;_++){const y=10+_*43%108,x=Math.abs(y-64)*.83;u.beginPath(),u.moveTo(y*.74+16,64),u.quadraticCurveTo(y,53,y+Math.sin(_*2)*13,Math.min(62,x+5+_%23*1.85)),u.stroke()}}));o.alphaTest=.34;const l=iM(),c=sM(),h=Qd("RALLY"),d=Qd("FINISH"),f=zt(1450033),p=zt(16759603);for(const u of[a,o,f,i,s,r,c])jd(u,e);for(const u of[l,h,d,p])jd(u,e,!0);let v=48197;const g=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,m=Ca(ra).length-1;for(let u=-100;u<m+100;u+=100){const _=new Pe,y=new Pe;_.userData.mid=u+50,t.add(_),_.add(y),Zd(_,this.road,u,u+100,-6.5,0,6.5,0);for(const x of[-1,1]){Zd(_,e,u,u+100,x*6.5,0,x*32,2.65);const E=x*7.18;for(let A=u;A<u+100;A+=5){const R=Jd(A),w=sa.some(C=>A>C.start&&A<C.end&&Math.sign(C.k)===-x);if(w||A<55||A>=1740||Math.abs(A-600)<26||Math.abs(A-1200)<26){R(X(y,i,0,0,0,.085,1.05,.085),E,.54),R(X(y,p,0,0,0,.095,.122,.095),E,1.033);const C=mn(A,ra),T=mn(A+5,ra),L=T.x-C.x+E*(Math.cos(T.heading)-Math.cos(C.heading)),I=T.z-C.z+E*(Math.sin(T.heading)-Math.sin(C.heading)),k=Xe(y,Math.abs(A/5)%2===1?s:r,0,0,0,Math.hypot(L,T.y-C.y,I)+.018,.115);k.position.set(C.x+E*Math.cos(C.heading)+L/2,(C.y+T.y)/2+.93,C.z+E*Math.sin(C.heading)+I/2),k.rotation.set(0,Math.atan2(-I,L),Math.atan2(T.y-C.y,Math.hypot(L,I)),"YXZ")}if(w&&A%20===0){R(X(y,f,0,0,0,.11,1.12,.11),x*6.93,.56);const C=R(Xe(y,l,0,0,0,1.86,1.36),x*6.93,1.71,-x*.46);C.scale.x=-x,C.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(A)&&(R(X(y,f,0,0,0,.065,3.75,.065),E,1.86),R(Xe(y,c,0,0,0,.88,3.52),E+x*.42,2.06,-x*.28));const b=x===1?A<59||Math.sin(.012*A+1.8)>.55:A<32||Math.sin(.017*A-2.9)>.68,S=(C,T,L,I)=>{x<0&&A<82&&(T*=.29+.71*Vi.smoothstep(A,45,82));const k=R(Xe(y,a,0,0,0,T*[.51,.64,.69][L],T),x*C,T*.45+.085*(C-6.5),I);Qu(k,L)};if(!b||A>32&&g()<.12){const C=g()<.25?2:g()<.55?1:0,T=(C===2?6.4:9)+g()*6.6,L=10.2+g()*4;S(L,T,C,-x*(.22+g()*.57)),S(16+g()*7,11+g()*10,g()<.54?0:1,-x*.5)}g()<.86&&S(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-x*.64),b&&S(21+g()*7,1.8+g()*2.7,g()<.22?2:1,-x*.6);for(let C=0;C<3;C++){const T=R(Xe(y,o,0,0,0,1.2+g()*1.3,.28+g()*.65),x*(6.95+g()*1.9),.136,-x*g()*1.7);T.translateX(g()-.5),T.translateZ(g()*1.28)}}}for(const x of[30,1800]){if(x<u||x>=u+100)continue;const E=Jd(x);for(const A of[-1,1]){E(X(y,f,0,0,0,.54,5.1,.65),A*6.7,2.5),E(X(y,p,0,0,0,.65,1.4,.76),A*6.7,.72);for(const R of[1.7,2.1])E(X(y,p,0,0,0,.55,.16,.67),A*6.7,R)}E(X(y,f,0,0,0,14.06,1.73,.49),0,4.99),E(Xe(y,x===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}ai(y)}}update(t,e,i=!1){this.road.uniforms.midnight.value=i,this.clock+=Math.min(e,.1);const s=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const r=s.speed>4?Math.max(Math.min(.12,s.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+s.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:Vi.damp(this.cloud,r,r>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const a=this.dust.material;a.color.setHex(i?t.brake>.2?12546660:[8877445,7761282,11717101][t.weather]:[14921340,10781803,14411492][t.weather]),a.opacity=this.cloud*(t.weather===1?.28:i?.43:.47);const o=this.dust.geometry.getAttribute("position"),l=t.at.grade;for(let c=0;c<o.count;c++){const h=(this.clock*(1.26+Math.min(s.speed,40)*.041)+c*.371)%1,d=c%2?1:-1,f=h*1.72,p=1.36+h*3.32;o.setXYZ(c,d*(.78+f*(.3+c*17%11/11))-t.driftAngle*(1.48+h*4.1),.1+h*(.48+c%7*.13)-l*p,p)}o.needsUpdate=!0}}const tc=new B(0,1,0),o0=4543862;function aM(){return new He({side:xn,uniforms:{puddleMap:{value:null},wetProjection:{value:new Fe},showMirror:{value:!1},loop:{value:0},len:{value:qi},grain:{value:H0()},bitumen:{value:Ox()},weather:{value:0},night:{value:0},brakes:{value:0},axis:{value:new It(1,0)},mist:{value:new ae(o0)},density:{value:.009}},vertexShader:`
      varying vec2 road;
      varying vec3 world;
      void main(){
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
        vec3 paint=vec3(.68,.77,.88);
        c=mix(c,paint,mark(x-4.57,.068));
        if(loop>.5){
          if(x>4.66)c=mix(vec3(.62,.024,.042),vec3(.9,.9,.93),step(.5,fract(s*.28)))*(.64+a.g*.42);
          if((s<90.||s>len-90.)&&x<3.45&&x>1.25&&(mod(s+(road.x<0.?6.:0.),12.)<.11||abs(x-3.39)<.05&&mod(s+(road.x<0.?6.:0.),12.)<3.))c=paint;
        }else c=mix(c,vec3(.95,.35,.042),mark(x-.106,.041));
        float edge=step(4.88,x)*(1.-loop);
        c=mix(c,vec3(.075,.09,.135)*(.58+a.r),edge);
        c=mix(c,vec3(.03,.04,.055),mark(x-4.89,.019));
        float roadPaint=max(mark(x-4.57,.071),(1.-loop)*mark(x-.106,.043));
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
        float falloff=1.-smoothstep(10.,16.,lamp);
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
          c+=gain*(c*1.94+vec3(.122,.147,.185)*(1.-wet*.52+snow*.83)*aggregate*moist);
          float edgePaint=mark(x-4.57,.073);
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
        }else c+=beam*(vec3(.101,.134,.196)*aggregate+c*.34)*(.44+a.g)*(.92+.66*focus);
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
      }`})}function Ui(n,t,e,i,s,r,a,o,l=!1){const c=[],h=[],d=[];for(let p=e;p<=i;p+=2){const v=mn(p,n.userData.dir);for(const[m,u]of[[s,r],[a,o]])c.push(v.x+m*Math.cos(v.heading),v.y+u,v.z+m*Math.sin(v.heading)),h.push(l?u:m,p);const g=p-e;g&&d.push(g-2,g-1,g,g-1,g+1,g)}const f=new De;f.setAttribute("position",new ee(c,3)),f.setAttribute("uv",new ee(h,2)),f.setIndex(d),Nt(n,f,t)}function oM(){return zt(16777215,xe(256,192,n=>{n.fillStyle="#172239",n.fillRect(0,0,256,192);const t=n.createLinearGradient(0,0,0,192);t.addColorStop(0,"#8396ab"),t.addColorStop(.43,"#fff9d9"),t.addColorStop(1,"#c4b5a1"),n.fillStyle=t,n.fillRect(5,5,246,182),n.fillStyle="#df3219";for(const e of[-22,99]){n.beginPath();for(const[i,s]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])n.lineTo(i+e,s);n.fill()}}))}function lM(){const n=xe(512,512,t=>{let e=156;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let s=0;s<8;s++)for(let r=-1;r<=8;r++){const a=r*64+s%2*32,o=s*64;if(t.fillStyle=["#495568","#435161","#3a4c5d","#3f4853"][(r+s*s+9)%4],t.fillRect(a,o,62,62),t.fillStyle="#8292a9",t.fillRect(a,o,62,2),t.fillStyle="#1f2c40",t.fillRect(a,o+60,62,2),(s*5+r)%3===0){const l=t.createLinearGradient(a,o+31,a,o+65+i()*115);l.addColorStop(0,"#0f211aca"),l.addColorStop(1,"#14261800"),t.fillStyle=l;for(let c=0;c<13;c++)t.fillRect(a+19+i()*19,o+31,1.8,126*i());for(const[c,h]of[[2,"#91a2a9"],[0,"#0c1622"]])t.beginPath(),t.fillStyle=h,t.arc(a+30,o+32+c,5.1,0,2*Math.PI),t.fill()}}for(let s=0;s<170;s++){const r=i()*512,a=137+i()*(44+Math.sin(r*.041)*34);t.fillStyle="#0d191536",t.fillRect(r-7,110,15,a-110);for(let o=110;o<a;o+=4)t.fillStyle=["#313d21b0","#1a2927c0","#65703b90"][Math.floor(i()*3)],t.fillRect(r+13*i()-7,o,3+i()*5,5)}for(let s=0;s<2e4;s++)t.fillStyle=s%2?"#a4baff16":"#0b102730",t.fillRect(i()*512,i()*512,2,i()*7)});return n.wrapS=n.wrapT=Fn,n}function cM(){const n=xe(512,64,t=>{const e=t.createLinearGradient(0,0,0,64),i=["#e0efff","#8391ae","#43516b","#a7b6c9","#657490","#35435d","#20293d","#8797af","#c2d6e3","#6a7f97","#3f4d64","#7184a0","#202835"];i.forEach((s,r)=>e.addColorStop(r/(i.length-1),s)),t.fillStyle=e,t.fillRect(0,0,512,64),t.fillStyle="#0009189a",t.fillRect(0,0,3,64),t.fillStyle="#e7eeffa6",t.fillRect(3,0,1,64);for(const s of[9,21])for(const r of[16,33,48])t.fillStyle="#0f1524",t.fillRect(s-2,r-2,6,6),t.fillStyle="#a8b6ca",t.fillRect(s-2,r-2,5,3)});return n.wrapS=Fn,n}function tf(n,t,e,i){const{mist:s,density:r,axis:a,night:o,weather:l}=n.uniforms;return new He({uniforms:{surface:{value:t},mist:s,density:r,axis:a,night:o,weather:l},side:xn,vertexShader:n.vertexShader,fragmentShader:`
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
        }else c*=vec3(.29,.32,.43)+vec3(.93,.51,.19)*amber+vec3(.64,.79,1.)*beam;
        c*=.29+.71*smoothstep(0.,.58,y);
        gl_FragColor=vec4(mix(c,mist,1.-exp(-density*density*d*d)),1.);
        #include <colorspace_fragment>
      }`})}function qr(n,t,e=!1){n.customProgramCacheKey=()=>"pass-reflector-"+Number(e),n.onBeforeCompile=i=>{i.uniforms.axis=t.uniforms.axis,i.uniforms.night=t.uniforms.night,i.vertexShader=`uniform float night; uniform vec2 axis; varying vec3 bounce;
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
 diffuseColor.rgb*=bounce;`)}}function hM(n,t,e,i){const s=i==="up"?Zx(t):void 0,r=i!=="up",a=Ca(i).length-1,o=xe(256,256,w=>{let M=532;const b=()=>(M=Math.imul(M,48271)>>>0)/4294967296;w.fillStyle="#465158",w.fillRect(0,0,256,256);for(let S=0;S<12e3;S++)w.fillStyle=S%2?"#11173150":"#96876c50",w.fillRect(b()*256,b()*256,1+b()*4,1+b()*7)});o.wrapS=o.wrapT=Fn,o.repeat.set(.27,.25);const l=zt(r?4691572:4742528,o),c=zt(1581876),h=xe(128,128,w=>{w.strokeStyle="#3e4859",w.lineWidth=1.4,w.beginPath();for(let M=-128;M<=256;M+=12)w.moveTo(M,0),w.lineTo(M+128,128),w.moveTo(M,0),w.lineTo(M-128,128);w.stroke()});h.wrapS=h.wrapT=Fn,h.repeat.set(.51,.51);const d=zt(10270422,h);d.transparent=!0,d.depthWrite=!1,d.opacity=.55,d.forceSinglePass=!0;const f=zt(16777215,xe(1024,128,w=>{w.fillStyle="#172341",w.fillRect(0,0,1024,128),w.fillStyle="#25ffdb",w.fillRect(0,113,1024,15),w.font="italic 900 73px Arial",w.textAlign="center",w.fillText("NIGHT RUN    //    RACING",512,83,940)})),p=zt(16777215,xe(512,256,w=>{w.fillStyle="#13192b",w.fillRect(0,0,512,256);for(let S=0;S<32;S++)for(let C=0;C<14;C++)w.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(S*C+C+S*5)%7],w.fillRect(S*16,18*C,14,15);let M=145;const b=()=>(M=Math.imul(48271,M)>>>0)/4294967296;for(let S=0;S<16;S++)for(let C=0;C<43;C++){const T=C*12+2*b(),L=S*16+Math.floor(5*b());b()<.18||(w.fillStyle="#161a2b",w.fillRect(T,L,11,13),w.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(b()*6)],w.fillRect(T+1,L+3,8,8),w.fillStyle="#211727",w.fillRect(T+3,L-1,5,5))}w.fillStyle="#211f2d",w.fillRect(241,0,28,256),w.fillStyle="#9b8f90";for(let S=0;S<20;S++)w.fillRect(241,S*13,28,2);w.fillStyle="#fffdef",w.fillRect(0,0,512,6)})),v=zt(1845045),g=tf(t,cM(),!1,r),m=zt(5398647),u=zt(14282491),_=zt(16764517),y=oM(),x=tf(t,lM(),!0,r),E=zt(16777215,xe(1024,128,w=>{w.fillStyle="#121b2c",w.fillRect(0,0,1024,128),w.fillStyle="#33fbe6",w.fillRect(0,119,1024,9),w.font="italic 900 63px Arial",w.textAlign="center",w.fillText(r?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let M=0;M<8;M++)for(let b=0;b<4;b++)(M+b)%2===0&&(w.fillStyle="#e6efff",w.fillRect(M*30,30*b,30,30),w.fillRect(784+M*30,30*b,30,30))}));r||(qr(y,t,!0),qr(E,t,!0),qr(m,t),qr(l,t),qr(c,t));let A=433;const R=()=>(A=Math.imul(48271,A)>>>0)/4294967296;for(let w=r?0:-100;w<(r?a:a+100);w+=100){const M=new Pe,b=new Pe,S=r?Math.min(a,w+100):w+100;M.userData.dir=i,M.userData.mid=w+50,n.add(M),M.add(b),Ui(M,t,w,S,-5.4,0,5.4,0);const C=r?0:Y0(w);for(const T of[-1,1]){const L=T*5.24;if(Ui(M,l,w,S,T*5.3,-.02,T*27,r?-.24:-5.4),r){const I=M.children.length;Ui(M,d,w,S,T*6.24,.2,T*6.38,2.7);const O=M.children[I].geometry.attributes.uv;for(let N=0;N<O.count;N++)O.setXY(N,O.getY(N),N%2*2.5);Ui(M,m,w,S,T*6.38,2.68,T*6.38,2.74),Ui(M,m,w,S,T*6.3,1.25,T*6.3,1.31)}else Ui(M,c,w,S,T*27,-5.4,T*27,-73),T===C&&Ui(M,l,w,S,T*7.4,4.53,T*23,-2.4);Ui(M,g,w,S,L,r?0:.386,L,r?.94:.686,!0),T===C&&Ui(M,x,w,S,T*5.82,0,T*7.4,4.54,!0)}for(let T=w;T<S;T+=2){const L=mn(T,i),I=(k,O,N,V=0)=>(k.position.set(L.x+O*Math.cos(L.heading),L.y+N,L.z+O*Math.sin(L.heading)),k.rotation.y=-L.heading+V,k);for(const k of[-1,1]){if(r&&T%6===0&&(I(X(b,m,0,0,0,.072,2.81,.072),k*6.31,1.41),T%30===0&&I(X(b,u,0,0,0,.15,.11,.14),k*6.31,2.82)),r&&T%10===0&&Math.abs(L.k)<.006&&(I(Xe(b,f,0,0,0,9.94,.91),k*5.16,.49,Math.PI*.5).scale.x=-k),r&&T%20===0&&(T<132||T>a-100||Math.abs(L.k)>.006&&L.k*k<0&&T%120<80)){const O=I(Xe(b,p,0,0,0,19.96,9),k*14,3.52,Math.PI*.5);O.rotation.order="YXZ",O.rotation.x=k*.81,I(X(b,m,0,0,0,6.2,.32,20),k*15,9.6),I(X(b,u,0,0,0,.29,.15,19.72),k*12.04,9.41),I(X(b,v,0,0,0,.29,9.6,.29),k*16,4.8)}if(T%4===0&&(I(X(b,m,0,0,0,.12,.84,.13),k*5.33,.4),r&&T%8===0&&I(X(b,_,0,0,0,.106,.12,.088),k*5.3,.87)),Math.abs(L.k)>.006&&k*L.k<0&&T%12===0&&(r||T%100!==0)&&(I(X(b,m,0,0,0,.078,.66,.08),k*5.31,.86),I(Xe(b,y,0,0,0,1.19,.88),k*5.29,1.63,-k*.59).scale.x=-k),!r&&(k===C||k*L.k>.001||T%6===0)&&(T>70&&T<1430||k===1)){const O=($,it,dt,Mt)=>{const At=k===C?4.53-($-7.4)*.4442307692307692:-.02-($-5.3)*.247926267281106,J=I(Xe(b,e,0,0,0,it*(dt?.68:.58),it),k*$,At+it*.425,Mt);Qu(J,dt)},N=R()<.16?2:R()<.34?1:0,V=(N===0?7:5)+R()*(N===0?11:6);O(10.7+R()*10.8,V,N,-k*(.26+.73*R())),O(8.1+R()*2.1,1.6+R()*4.4,R()<.25?2:0,-k*(.2+R()*.86))}!r&&(T===0||T===qi)&&I(X(b,v,0,0,0,.28,5.64,.32),k*5.06,2.82)}if(T===(r?20:0)||!r&&T===qi){if(r)for(const k of[-1,1])I(X(b,m,0,0,0,.26,5.64,.32),k*5.29,2.82);I(X(b,v,0,0,0,10.8,1.27,.32),0,5.55);for(const k of[-1,1])I(Xe(b,E,0,0,0,10.32,1.22),0,5.55,k>0?0:Math.PI).translateZ(.17)}if((T-8)%32===0){const k=(T-8)%64===0?-1:1;I(X(b,m,0,0,0,.113,7.8,.113),k*5.51,3.9),I(X(b,m,0,0,0,2.25,.092,.12),k*4.42,7.82),I(X(b,_,0,0,0,1.26,.11,.34),k*3.44,7.73);const O=L.x+k*3.44*Math.cos(L.heading),N=L.z+k*3.44*Math.sin(L.heading);nn(M,16758352,O,L.y+7.63,N,5.72,4.19,.65),nn(M,16773081,O,L.y+7.65,N,2.33,.38,1)}}ai(b),s?.(M,w,S)}}class dM{constructor(){P(this,"scene",new Yo);P(this,"tracks",new Map);P(this,"track",new Pe);P(this,"cameraRig",new Bx);P(this,"mirror");P(this,"road",aM());P(this,"wake",new tM(this.scene,this.road.uniforms.grain.value));P(this,"trees",Ku());P(this,"drops",Hu());P(this,"fog",new Ma(o0,.009));P(this,"rally");P(this,"city",new Rr().load(me.venues[1].image));P(this,"midnight",new Fx(this.scene,this.road.uniforms.grain.value));P(this,"lamp",new B);P(this,"lampsAhead",[new B,new B]);P(this,"sky",new Rr().load(me.venues[3].image));this.city.colorSpace=this.sky.colorSpace=dn,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,i,s,r=!1,a="chase",o=!0,l){const c=i.direction==="rally";c&&!this.rally&&(this.rally=new rM,this.scene.add(this.rally.dust));const h=c||i.loop?i.direction:"up";this.tracks.get(h)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(h)??new Pe,this.tracks.has(h)||(c?this.rally.build(this.track):hM(this.track,this.road,this.trees,h),this.tracks.set(h,this.track)),this.scene.add(this.track));const{root:d}=e,f=i.car,p=i.at,v=p.heading;d.parent!==this.scene&&this.scene.add(d);const g=this.cameraRig.camera,m=p.x+i.offset*Math.cos(v),u=p.z+i.offset*Math.sin(v),_=mn(i.progress+8,i.direction),y=i.driftAngle,x=v+this.cameraRig.follow(i,a,s);this.track.rotation.y=x,this.track.position.set(-m,-p.y,-u).applyAxisAngle(tc,x);for(const b of this.track.children){const S=Math.abs(b.userData.mid-i.position);b.visible=S<(c?190:292)||i.loop&&i.lapLength-S<292}d.position.set(0,.012,0),d.rotation.set(Math.atan(p.grade),x-v-i.headingError-y,0,"YXZ"),this.wake.draw(i,this.track,d.rotation.y,s,r),e.fitTires(f.spec.tireGeometry);const E=r?this.midnight.map:c?this.rally.sky:i.loop?this.city:this.sky;if(r&&!c){const b=Math.round((i.position-8)/32),S=mn(8+b*32,"up"),C=b%2===0?-3.44:3.44;this.lamp.set(S.x+C*Math.cos(S.heading)-m,S.y-p.y+7.73,S.z+C*Math.sin(S.heading)-u).applyAxisAngle(tc,x)}e.tick(f.distance,f.speed,f.accel,f.shifting,this.cameraRig.elapsed,{cedar:this.trees.map??void 0,bearing:x,verge:i.offset,night:r,lamp:r&&!c?this.lamp:void 0,steer:i.wheelAngle,wetness:i.weather===1?1:0,scenery:c?3:i.loop?2:1,panorama:E,lateral:i.lateral,brake:i.brake,drift:i.driftAngle,hit:i.contact>.76}),this.cameraRig.place(i,e,a,p.grade,_.grade);const A=i.weather;if(this.scene.background=r?null:E,this.midnight.update(r,x,A,i.time),!r&&c?(E.repeat.set(Math.min(.93,.356*g.aspect),1.05),E.offset.set((1-E.repeat.x)*(.74+.25*Math.sin(x)),1-E.repeat.y-.23)):r||(E.repeat.set(Math.min(.89,.44*g.aspect),i.loop?1.79:1.08),E.offset.set((1-E.repeat.x)*(.5+.47*Math.sin(x)),1-E.repeat.y-(i.loop?.12:.11))),this.scene.backgroundIntensity=c?[1,.76,.88][A]:[1,.53,.9][A],this.fog.density=r?[.01,.016,.02][A]:[.009,.012,.015][A],this.fog.color.setHex(r?[1320777,1716562,4940937][A]:c?[11240832,8814214,10790058][A]:[o0,5531274,10202060][A]),this.rally&&(this.rally.dust.visible=!1,c)){this.rally.update(i,s,r);const b=this.rally.road.uniforms;b.mist.value.copy(this.fog.color),b.density.value=this.fog.density,b.weather.value=A,b.carYaw.value=d.rotation.y,b.brake.value=i.brake}this.trees.color.setHex(r?[1913439,1519698,5796258][A]:[5465754,4018550,10664674][A]);const R=this.road.uniforms,w=this.drops.material.uniforms;R.mist.value.copy(this.fog.color),R.density.value=this.fog.density,R.loop.value=+i.loop,R.len.value=i.lapLength,R.night.value=+r,R.weather.value=A,R.brakes.value=i.brake,R.axis.value.set(Math.cos(d.rotation.y),Math.sin(d.rotation.y)),this.drops.visible=A!==0,w.snow.value=A===2,w.time.value+=s,w.size.value=Math.min(2.1,t.getPixelRatio()*innerHeight/720),w.travel.value=f.distance,w.speed.value=f.speed/50,w.night.value=r,w.turn.value=this.cameraRig.lateral,R.showMirror.value=A===1&&!c&&!i.loop&&o,R.showMirror.value&&(this.mirror??(this.mirror=new Nx),this.mirror.draw(t,this.scene,g,this.road,this.track,d,p.grade,x-v,i.position,a!=="bonnet"&&a!=="cockpit"),R.wetProjection.value=this.mirror.matrix,R.puddleMap.value=this.mirror.texture),t.render(this.scene,g);const M=l&&r&&!c&&!i.loop&&o;if(M){const b=i.direction==="down"?-1:1,S=Math.ceil((b*(i.position-8)+10)/32);for(let C=0;C<this.lampsAhead.length;C++){const T=b*(S+C),L=mn(8+32*T,"up"),I=T%2===0?-3.44:3.44,k=this.lampsAhead[C];k.set(L.x+I*Math.cos(L.heading)-m,L.y-p.y+7.63,L.z+I*Math.sin(L.heading)-u).applyAxisAngle(tc,x);const O=-k.z;k.project(g),k.z=O}}l?.draw(t,this.scene,g,d,f,{dt:i.phase==="ready"?s:this.cameraRig.elapsed,weather:A,night:r,manual:!1,live:i.phase==="running",throttle:i.gas,steering:i.wheelAngle,lateral:i.lateral,brake:i.brake,drift:y,grade:p.grade,hit:i.contact>.76,lamp:r&&!c?this.lamp:void 0,reflections:M?this.lampsAhead:void 0},o)}}class fM{constructor(t,e){P(this,"renderer");P(this,"lookup");P(this,"scene",new Yo);P(this,"camera",new fn(32,1,.08,90));P(this,"mirror",new fn);P(this,"buffer",new ci(768,432));P(this,"ground");P(this,"model");P(this,"thumbnails",new Map(Object.entries(Eu)));P(this,"thumbs",new ci(448,218));P(this,"wall",xe(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[i,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=dn,this.scene.background=this.wall,this.ground=new je(new Ki(130,130),new He({uniforms:{image:{value:this.buffer.texture},transform:{value:new Fe},tint:{value:new ae},garage:{value:V0},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
       varying vec3 wp;
       void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
       varying vec3 wp;
       uniform mat4 transform;
       uniform sampler2D image;
       ${vu}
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,i=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,i,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const i=this.camera;i.clearViewOffset();const{width:s,height:r}=this.thumbs;i.aspect=s/r,i.fov=25,i.position.set(-5.98,2.13,3.8),i.lookAt(0,.618,0),i.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,l=o.getClearColor(new ae).clone(),c=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,i),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),f=d.createImageData(s,r),p=s*4;for(let g=0;g<r;g++)f.data.set(a.subarray(g*p,(g+1)*p),(r-g-1)*p);d.putImageData(f,0,0);const v=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,v),this.scene.background=this.wall,this.ground.visible=!0,v}draw(t,e,i,s,r){this.use(t.id,t.tireGeometry,s,!1);const a=window.innerWidth,o=window.innerHeight,l=a/o,c=l<1.1,h=this.renderer,d=this.camera,f=Math.min(c?.707:1.33,l*(c?1.135:.832));d.fov=2*Math.atan(.5/(f*1.17))*180/Math.PI;const p=c?.5:.643,v=c?.325:r?.4:.383,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new B):new B(0,.671,0);g&&(m.y+=.09,m.z-=.085);const u=c?0:.27+.49*Math.cos(e)**4,_=(g?2.31:8.38-u)+Math.max(0,i-2.225)*.46;d.position.set(m.x-Math.sin(e)*_,g?m.y+.76+(i-2.225)*.62:i,m.z+Math.cos(e)*_),d.lookAt(m),d.setViewOffset(a,o,(.5-p)*a,(.5-v)*o,a,o),d.updateProjectionMatrix();const y=this.mirror;y.copy(d),y.position.y*=-1,y.lookAt(m.x,-m.y,m.z),y.setViewOffset(a,o,(.5-p)*a,(v-.5)*o,a,o),y.updateProjectionMatrix(),y.updateMatrixWorld();const x=this.ground.material.uniforms,E=this.model.root.children.find(A=>A instanceof Pe&&A.position.z>0);x.axle.value=(E?.position.z??1.3)*this.model.root.scale.z,x.halfWidth.value=Math.abs(E?.position.x??.836)*this.model.root.scale.x,x.tint.value.set(t.color),x.transform.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,y),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function uM(){const n=xe(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((i,s)=>e.addColorStop(s/6,i)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let i=0;i<4;i++){const s=i*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let i=16;i<1024;i+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(i,59,72,16),t.fillStyle="#ffefac",t.fillRect(i+5,64,62,5)});return n.wrapS=Fn,n.repeat.x=60,zt(16777215,n)}function pM(){const n=xe(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let i=-128;i<646;i+=12)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.moveTo(i,0),e.lineTo(i-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});n.wrapS=Fn,n.repeat.x=90;const t=zt(16777215,n);return t.transparent=!0,t.depthWrite=!1,t}function lr(n,t,e){return zt(16777215,xe(1024,160,i=>{i.fillStyle=e,i.fillRect(0,0,1024,160),i.fillStyle=t,i.fillRect(0,0,1024,7),i.fillRect(0,153,1024,7),i.textAlign="center",i.font="italic 900 102px Arial, sans-serif",i.shadowColor=t,i.shadowBlur=17,i.fillText(n,512,118,905),i.shadowBlur=0;for(let s=0;s<3;s++){i.beginPath();let r=24+s*18;i.moveTo(r,133),i.lineTo(r+31,29),i.lineTo(r+42,29),i.lineTo(r+11,133),i.fill()}}))}function mM(n){const t=new Pe;n.add(t);const e=zt(2175313),i=zt(7835049),s=uM(),r=pM(),a=zt(15137535),o=zt(16723535),l=[lr("夜  走  會","#f4fcff","#2b30aa"),lr("AXION    TIRES","#fafcff","#c51a34"),lr("K  A  I  T  O","#56fff2","#061938"),lr("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(v=>lr(v+" M","#edffff","#086165")),h=[];for(const v of[-1,1]){const g=5.34*v;Xe(t,s,g,.495,-270,600,1.01).rotation.y=-v*Math.PI*.5,Xe(t,r,g+.05*v,1.528,-270,600,1.11).rotation.y=-v*Math.PI*.5;for(const m of[1,1.95])X(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const u=-15-m*24;if(X(t,e,g,.8+2.8,u,.123,7.2,.142),X(t,i,g-.068*v,3.6,u,.035,7.2,.08),X(t,e,g-.85*v,7.315,u,1.86,.096,.136).rotation.z=-v*.19,X(t,i,g-1.91*v,7.48,u,.934,.14,.262),X(t,a,g-1.91*v,7.394,u,.881,.051,.254),h.push(new B(g-1.91*v,7.25,u+.08)),m%3!==1&&(Xe(t,l[(m+(v>0?1:0))%4],g-.09*v,1.496,u+6,6.34,.93).rotation.y=-v*Math.PI*.5),m%4===1)for(let _=0;_<4;_++)X(t,o,g-.081*v,1.12,u+2.1+_*1.55,.052,.15,.48)}c.forEach((m,u)=>{Xe(t,m,g-.5*v,2.24,-100*(u+1),2.15,.528),X(t,e,g,1.665,-100*(u+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){X(t,e,6.46*v,8,m,1.08,16,1.7),X(t,i,6.46*v,8,m+.88,.675,16,.05),X(t,o,6.46*v,16.12,m,.207,.175,.207),X(t,a,6.46*v,8,m+.926,.088,16,.073);for(const u of[-1,1])for(let _=1;_<6;_++){const y=5.8*_,x=12.85-_*.616;X(t,i,6.47*v,x/2+2,m+y*u/2,.07,Math.hypot(x,y),.07).rotation.x=-u*Math.atan2(y,x)}}}for(const v of[-84,-226,-368])X(t,e,0,13.67,v,13,.667,1.12),X(t,i,0,13.51,v+.56,13,.263,.05);for(const v of[-1,1])X(t,e,v*5.1,3,-402,.35,6,.48);Xe(t,lr("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),ai(t);const d=xe(128,128,v=>{const g=v.createRadialGradient(64,64,0,64,64,64);for(const[m,u]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,u);v.fillStyle=g,v.fillRect(0,0,128,128)}),f=zt(16777215,d);f.transparent=!0,f.blending=Co,f.depthWrite=!1,f.forceSinglePass=!0;const p=new Pe;n.add(p);for(const v of h)Xe(p,f,v.x,v.y,v.z,5.15,4.6),Xe(p,f,v.x,v.y,v.z,8.715,.525);ai(p)}function gM(n){const t=new He({uniforms:{noiseTex:{value:H0()},reflectionMap:{value:n},surface:{value:0},mist:{value:new ae},mirror:{value:new Fe},cars:{value:new Ue}},vertexShader:`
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
      }`}),e=new je(new Ki(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const ec=(n,t,e)=>Math.min(e,Math.max(t,n)),Ni=-1.64,nc=matchMedia("(prefers-reduced-motion: reduce)").matches;class vM{constructor(t,e){P(this,"cabin");P(this,"wasSeated",!1);P(this,"mountain");P(this,"renderer");P(this,"scene",new Yo);P(this,"studio");P(this,"camera",new fn(47,1,.14,240));P(this,"rear",new fn);P(this,"sky",new un);P(this,"drops",Hu());P(this,"venue",-1);P(this,"rivalId",fr.id);P(this,"player",oo(Mi,this.sky));P(this,"rival",oo(fr,this.sky));P(this,"models",new Map([[Mi.id,this.player]]));P(this,"buffer",new ci(512,256,{depthBuffer:!0}));P(this,"road",gM(this.buffer.texture));P(this,"particles",new Pe);P(this,"smoke",[]);P(this,"shake",0);P(this,"follow",0);P(this,"fov",0);P(this,"width",0);P(this,"height",0);P(this,"scale",1);P(this,"frame",0);P(this,"fpsTime",0);P(this,"fpsCount",0);P(this,"normalFrames",0);P(this,"quality","auto");P(this,"resized",!0);P(this,"elapsed",0);P(this,"lastPos",0);P(this,"mirrorFrame",-1);P(this,"aim",0);this.renderer=new K4({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new fM(this.renderer,s=>this.model(s)),this.scene.fog=new Ma(4221347,.0082),this.sky.colorSpace=dn,this.sky.wrapT=this.sky.wrapS=hs,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),mM(this.scene);const i=xe(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new ko(new D0({map:i,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}hideCabin(){this.cabin?.hide()}model(t){const e=this.models.get(t)??oo(Dn(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[i,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(i);break}}return e}preview(t,e,i,s,r){this.hideCabin(),this.resized&&this.resize(),this.studio.draw(t,e,i,s,r)}conditions(t){const{venue:e,weather:i}=t.conditions;this.venue!==e&&(this.venue=e,new hu().load(me.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=oo(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=i===2?"#929ebd":me.venues[e].fog;this.scene.fog=new Ma(s,.0082+i*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=i,this.drops.visible=i!==0,this.drops.material.uniforms.snow.value=i===2,this.scene.backgroundIntensity=[1,.69,.85][i],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,i=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);const s=ec(Math.round(t*i*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((i,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;i.material.opacity=(1-r)*a.slip*.73,i.visible=i.material.opacity>.009,i.visible&&(i.position.set((s<7?Ni:-Ni)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),i.material.rotation+=e*(.55+s*.37),i.scale.setScalar(.7+r*1.67))})}renderPass(t,e,i,s=!1,r="chase"){r!=="cockpit"&&this.hideCabin(),this.prepare(e,i),this.mountain??(this.mountain=new dM),this.mountain.draw(this.renderer,this.player,t,e,s,r,this.quality!=="low"&&this.scale>=.85,r==="cockpit"?this.cabin??(this.cabin=new Xd):void 0)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=ec(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const i=this.resized;return i&&this.resize(),i}render(t,e,i,s=!1,r=0){s||this.hideCabin(),s!==this.wasSeated&&(this.mirrorFrame=-1,this.wasSeated=s);const a=t.player,o=t.rival,l=this.prepare(e,i);this.elapsed+=e;const c=this.width/this.height<1.02,h=1-Math.exp(-e*4.25),d=Math.min(1,a.speed/54);(a.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=a.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*h*.54,this.shake+=((a.shifting>0?.055:0)-this.shake)*Math.min(1,h*3),this.fov+=((nc?0:d*.095+Math.max(0,a.accel)*.006)-this.fov)*h,this.aim+=(ec((o.distance-a.distance)/8,-1,1)-this.aim)*h;const f=this.follow,p=this.camera,v=p.aspect,g=Math.min(1.16,v*(c?.688:.655))*(1-this.fov);p.fov=2*Math.atan(.5/g)*180/Math.PI;const u=(c?.27:.342)*(1-f)+.012*f,_=c?.31:.374,y=1.586+.238*f+(nc?0:this.shake),x=g/v,E=c?4.85:4.4;p.position.set(Ni-(c?1.04:1.66)*(1-f)+(.41+.48*this.aim)*f,y,-a.distance+2.2+E+f*.77),p.rotation.set(0,-u,0);const A=s?.357+.069*Math.max(0,1-v):c?.38:.353,R=s?.5:_+x*.044+(c?.157:.105)*f;if(p.near=.14,s){const{seat:b,z:S,near:C}=Uu(a.spec,this.player.bonnet.z);p.near=C,p.fov=53+this.fov*36+Math.max(0,1-v)*23,p.position.set(Ni+b.side,b.eye+(nc?0:this.shake*.36),-a.distance+S),p.rotation.set(0,0,0)}p.setViewOffset(this.width,this.height,(.5-R)*this.width,(.5-A)*this.height,this.width,this.height),p.updateProjectionMatrix(),p.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*v/1.5+.1),1/(A+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*f),1-this.sky.repeat.y),this.player.root.position.set(Ni,0,-a.distance),this.rival.root.position.set(-Ni,0,-o.distance),this.player.fitTires(a.spec.tireGeometry),this.rival.fitTires(o.spec.tireGeometry),this.player.tick(a.distance,a.speed,a.accel,a.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory}),this.rival.tick(o.distance,o.speed,o.accel,o.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const w=this.road.material.uniforms;w.cars.value.set(Ni,-a.distance,-Ni,-o.distance);const M=this.drops.material.uniforms;if(M.time.value=this.elapsed,M.speed.value=d,M.travel.value=a.distance,M.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,l||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:i?1:4)){this.mirrorFrame=this.frame;const b=this.rear;b.copy(p),b.near=.14,b.position.y*=-1,b.setViewOffset(this.width,this.height,(.5-R)*this.width,(A-.5)*this.height,this.width,this.height),b.updateProjectionMatrix(),b.updateMatrixWorld(),w.mirror.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,b),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,p),s&&(this.cabin??(this.cabin=new Xd),this.cabin.draw(this.renderer,this.scene,p,this.player.root,a,{dt:t.result?e*.24:e,night:!0,weather:t.conditions.weather,manual:!0,live:t.phase==="racing",throttle:r,lamp:{x:-3.43-Ni,z:a.distance-15-24*Math.max(0,Math.round((a.distance-15)/24))}},this.quality!=="low"&&this.scale>=.85))}}const ef=n=>Math.min(1,Math.max(0,n));class bM{constructor(t){P(this,"b");P(this,"keys",new Set);P(this,"left",-1);P(this,"right",-1);P(this,"gas",0);P(this,"pedal",0);P(this,"change",0);P(this,"shiftClutch",0);P(this,"originX",0);P(this,"originY",0);P(this,"rightY",0);P(this,"moved",!1);P(this,"span",100);P(this,"starting",!1);P(this,"changed",!1);this.b=t;const e=H("#left"),i=H("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=ef(1-a/(this.span*.86))}),i.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(i,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),i.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=ef((this.starting?.57:1)+r/this.span*1.45))});for(const s of[i,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}if(r==="KeyF"&&!t.blocked()){s.preventDefault(),t.camera();return}if(r==="KeyH"&&!t.blocked()){s.preventDefault(),t.cockpitDisplay();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)&&s.code==="Space"&&s.preventDefault()})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const i=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,i),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const as=Je.tireWidth.filter(n=>n.id!=="stock"),ic=n=>{const t=vi({...Z.tuning,tireWidth:n},Dn(Z.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},nf=()=>Je.tireWidth.some(n=>n.id===Z.tuning.tireWidth)?Z.tuning.tireWidth:"stock";function xM(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${as.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function MM(n){const t=document.querySelector(".width-panel");if(!t)return;let e=nf();const i=ic("stock"),s=as.map(({id:o,widthMm:l})=>({id:o,widthMm:l}));s.some(o=>o.widthMm===i)||(s.push({id:"stock",widthMm:i}),s.sort((o,l)=>o.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=Dn(Z.car),l=vi(Z.tuning,o),c=vi({...Z.tuning,tireWidth:e},o),h=ic(e);r.value=String(s.findIndex(v=>v.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+i+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=br.map(v=>{const g=Mr(l,v),m=Mr(c,v),u=g?(m/g-1)*100:0,_=Math.abs(u)<.05?"±0.0%":`${u>0?"+":""}${u.toFixed(1)}%`;return`<div><b>${v.name}</b><span>100 → ${(100+u).toFixed(1)}</span><strong class="${u>.05?"up":u<-.05?"down":""}">${_}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=as[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=as.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===nf(),f.textContent=f.disabled?"装着中":"無料で適用";const p=t.closest("#sheet")?.querySelector('button[value="test"]');p&&(p.textContent=f.disabled?"試走":"適用して試走",p.dataset.width=f.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const l=o.target.closest("button");if(!l)return;const c=ic(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...as].reverse().find(h=>h.widthMm<c)?.id??as[0].id),l.hasAttribute("data-width-plus")&&(e=as.find(h=>h.widthMm>c)?.id??as.at(-1).id),l.hasAttribute("data-width-apply")){n(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const rs=n=>"¥"+n.toLocaleString("ja-JP"),Ju={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},_M=n=>n.length?n.map(t=>Ju[t]).join(" / "):"変速なし",sf={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},yM={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class wM{constructor(t){P(this,"actions");P(this,"bg",H("#overlay"));P(this,"sheet",H("#sheet"));P(this,"tab","settings");P(this,"cat","engine");P(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const i=e.target.closest("button");if(!i||i.disabled)return;const[s,r]=i.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="manga")return Ao("drag",!0);if(s==="test")return i.dataset.width&&rl("tireWidth",i.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Qt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){Go(s==="story"),t.restart(),Yt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(Vn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!Vn()&&(Z[s]=Number(r),rn(),t.rebuild()),s==="mode"&&!o&&(Z.mode=r,rn(),t.rebuild()),s==="quality"&&(Z.quality=r,rn(),t.rebuild()),s==="lettering"&&Object.hasOwn(Eo,r)&&(Z.lettering=r,rn()),s==="sound"&&t.mute(),s==="display"&&(Z.minimal=r==="minimal",rn()),s==="cat"&&(this.cat=r),s==="part"&&!o&&(rl(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),i=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys(Yr).map(l=>`<button value="mode:${l}" ${i?"disabled":""} ${s(Z.mode,l)}>${Yr[l].name}</button>`).join(""),a=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(Z.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${i?"モード変更はリトライ後にできます。":Yr[Z.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>擬音表示</label><div class="options">${Object.entries(Eo).map(([l,c])=>`<button value="lettering:${l}" ${s(Z.lettering,l)}>${c}</button>`).join("")}</div></div>
        <div class="pref"><label>運転席表示</label><div class="options">
          <button value="display:full" ${Z.minimal?"":'class="selected"'}>標準</button>
          <button value="display:minimal" ${Z.minimal?'class="selected"':""}>最小</button></div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${Z.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${i?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${i?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(sf).map(l=>`<button value="tab:${l}" ${s(t,l)} ${i&&(l==="parts"||l==="track")?"disabled":""}>${sf[l]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${Qt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':i?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&Yt&&!i?'<button value="test">試走</button>':""}<button class="primary" value="close">${i?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!i&&MM(l=>{const h=H("#sheet .content").scrollTop;rl("tireWidth",l),this.actions.rebuild(),this.open("parts"),H("#sheet .content").scrollTop=h})}story(){const t=xf(),e=me.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span>${Yt?'<button value="manga" id="readDrag">漫画を読む</button>':""}<button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${me.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+me.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?me.venues[e.venue].name+"　/　"+me.weather[e.weather].name+"　　VS　"+e.driver+"　"+Dn(e.rival).name:"全8章クリア　/　所有 "+Z.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${me.stages.map((i,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${Yt?'<div class="carName"><b>'+Dn(Z.car).name+"　/　所有 "+Z.collection.length+" 台</b><strong>所持金 "+rs(Z.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+rs(e.bonus)+"</b></div>":""}
        ${Yt&&e&&!Cs()?"<small>おすすめ　"+Dn(e.pick).name+"　"+(Bi(e.pick)?"所有済み":rs(os(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${Yt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Cs()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`,Yt&&Ao("drag")}track(){const{venue:t,weather:e}=this.actions.race().conditions,i=Vn()?"disabled":"";return`<div class="venues">${me.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+i+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${me.weather.map((s,r)=>"<button "+i+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${Vn()?"この章ではコースと天候が固定されます。 ":""}${me.weather[e].help}　${me.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,i=Dn(Z.car),s=Je.tires.find(c=>c.id===Z.tuning.tires)??Je.tires[0],r=c=>{const h=vi({...Z.tuning,tires:c.id},i).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=c=>{const h=vi({...Z.tuning,tires:c},i),d=vi({...Z.tuning,tires:"stock",tireWidth:"stock"},i);return'<small class="tire-scores">純正比　'+me.weather.map(f=>{const p=Math.round(100*h.grip*Mr(h,f)/(d.grip*Mr(d,f)));return f.name+' <em class="'+(p>100?"plus":p<100?"minus":"")+'">'+p+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?i.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${Yt?rs(Z.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${uf(e)} Nm　<strong>${Oo(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${i.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${pf.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${yM[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+xM():l+`<div class="stock">${Je[t].map(c=>{const h=wf(t,c.id),d=Z.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?a(c.id):""}</span><button value="part:${c.id}" ${d||!h&&Z.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+rs(c.price)}</button></div>`}).join("")}</div>`}result(t,e,i){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Qt?"試走結果　／　賞金・章・本番の記録は変わりません":Yt?(Jn?"「"+Jn.title+"」クリア　初回ボーナス "+rs(Jn.bonus)+" 込み":Vn()?.goal??"全章クリア")+"　所持金 "+rs(Z.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${Yr[Z.mode].name}</span>
       <span class="cash">${Qt?"試走":Yt?"＋"+rs(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${cs(t.finishTime)} <small>s</small></strong><div><span>${e?(Qt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+cs(s)+" s":Qt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?cs(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?cs(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":cs(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Ju[t.launchGrade]}</b></div>
        <div>シフト <b>${_M(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${i?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Qt?'<button value="official">本番に戻る</button>':'<button value="'+(Yt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${Yt&&!Qt?'<button value="story" class="primary">'+(Jn?Vn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Qt?'<button class="primary" value="retry">再試走　↻</button>':!Yt||!Jn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`;const a=Jn??Vn();if(Yt&&!Qt&&a){const{mode:o,player:l}=this.actions.race(),c=!Jn&&!Cs(),h=Tp(me.stages.indexOf(a),{...t,mode:o,launchSlip:l.launchSlip,launchRpm:l.launchRpm,optimalRpm:l.spec.optimalRpm},c?{name:Dn(a.pick).name,cost:os(a.pick),cash:Z.cash,owned:Bi(a.pick)}:void 0),d=h.action==="ending"?"story":h.action;Af(H("#sheet .advice"),h,()=>H("#sheet footer [value="+d+"]").click())}}}const Ge=(n,t=1)=>Number.isFinite(n)?Math.max(0,Math.min(t,n)):0;function sc(n){const t=n?.displacement??2e3,e=(n?.redline??7500)<6e3,i=Ge((t-1200)/4e3),s=n?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(n?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+i*.095,.29-i*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*i,turbo:e?0:1,grit:e?.1:.049+i*.029}}class SM{constructor(){P(this,"ctx");P(this,"master");P(this,"drive");P(this,"tone");P(this,"engine",[]);P(this,"engineGains",[]);P(this,"rival");P(this,"rivalGain");P(this,"road");P(this,"roadFilter");P(this,"tirePan");P(this,"bank");P(this,"rail");P(this,"joint");P(this,"lastStation");P(this,"howl");P(this,"howlFilter");P(this,"tire");P(this,"tireFilter");P(this,"gravel");P(this,"grit");P(this,"gravelFilter");P(this,"intake");P(this,"intakeFilter");P(this,"timbre",sc());P(this,"currentSpec");P(this,"lastThrottle",0);P(this,"lastBoost",0);P(this,"lastVent",-10);P(this,"raceGains",[]);P(this,"turbo");P(this,"turboGain");P(this,"noise");P(this,"muted",!1);P(this,"paused",!1);P(this,"lastShift",!1);P(this,"lastPop",-10);P(this,"persistent",[]);P(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=4,i.attack.value=.006,i.release.value=.18,e.connect(i).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let nt=0;nt<o.length;nt++){const pt=nt*2/(o.length-1)-1;o[nt]=Math.tanh(pt*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=this.timbre.gains;for(let nt=0;nt<l.length;nt++){const pt=t.createOscillator(),at=t.createGain();pt.type=l[nt],pt.frequency.value=30,at.gain.value=c[nt],pt.detune.value=[0,0,-1.8,1.3,-3.2][nt],pt.connect(at).connect(a),pt.start(),this.engine.push(pt),this.engineGains.push(at)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let f=2463534242;for(let nt=0;nt<d.length;nt++)f^=f<<13,f^=f>>>17,f^=f<<5,d[nt]=(f>>>0)/2147483648-1;this.noise=h,this.joint=t.createBuffer(1,Math.ceil(t.sampleRate*.11),t.sampleRate);const p=this.joint.getChannelData(0);let v=0;for(let nt=0;nt<p.length;nt++){const pt=nt/t.sampleRate;v+=(d[nt]-v)*Math.min(1,7300/t.sampleRate);const at=1.8*v*Math.exp(-126*pt),Et=.58*Math.sin(2*Math.PI*89*pt)*Math.exp(-38*pt),se=.34*Math.sin(2*Math.PI*174*pt)*Math.exp(-53*pt);p[nt]=(at+Et+se)*Ge(pt*1250)*Ge((.11-pt)*110)}const g=t.createBuffer(1,d.length,t.sampleRate),m=g.getChannelData(0);for(let nt=80;nt<d.length-70;){const pt=d[nt];for(let at=0;at<70;at++){const Et=1-at/70;m[nt+at]=pt*Et*Et*(.48*d[nt+at]+.52*Math.sin(at*.29))}nt+=Math.floor((.002+(1+d[nt-2])*.003)*t.sampleRate)}const u=(nt=h,pt=0)=>{const at=t.createBufferSource();return at.buffer=nt,at.loop=!0,at.start(0,pt),this.persistent.push(at),at},_=t.createBiquadFilter();_.type="lowpass",_.frequency.value=350,this.roadFilter=_;const y=t.createGain();y.gain.value=0,this.road=y,u().connect(_).connect(y).connect(e);const x=t.createBiquadFilter();x.type="bandpass",x.frequency.value=1750,x.Q.value=1.45,this.tireFilter=x;const E=t.createGain();E.gain.value=0,this.tire=E;const A=u(h,.65),R=t.createStereoPanner?.();R&&(this.tirePan=R,R.connect(e),this.persistent.push(R)),A.connect(x).connect(E).connect(R??e);const w=this.howl=t.createGain();w.gain.value=0;const M=this.howlFilter=t.createBiquadFilter();M.type="bandpass",M.Q.value=13,A.connect(M).connect(w).connect(R??e),this.persistent.push(w,M);const b=this.grit=u(g),S=this.gravel=t.createGain(),C=this.gravelFilter=t.createBiquadFilter();C.type="lowpass",C.Q.value=.5,S.gain.value=0,b.connect(C).connect(S).connect(R??e);const T=this.intake=t.createGain(),L=this.intakeFilter=t.createBiquadFilter();L.type="bandpass",L.Q.value=1.15,T.gain.value=0,u(h,1.32).connect(L).connect(T).connect(e);const I=t.createOscillator();I.type="sine",I.frequency.value=600;const k=t.createGain();k.gain.value=0,I.connect(k).connect(e),I.start(),this.turbo=I,this.turboGain=k;const O=t.createOscillator();O.type="triangle";const N=t.createBiquadFilter();N.type="lowpass",N.frequency.value=700;const V=t.createGain();V.gain.value=0;const $=t.createStereoPanner?.();$&&($.pan.value=.4,$.connect(e),this.persistent.push($)),O.connect(N).connect(V).connect($??e),O.start(),this.rival=O,this.rivalGain=V,this.raceGains=[s,y,E,k,V,T,S,w];const it=t.createDelay(.09),dt=t.createBiquadFilter();dt.type="lowpass",dt.frequency.value=2750,dt.Q.value=-2;const Mt=t.createGain();Mt.gain.value=0;const At=t.createStereoPanner?.();for(const nt of[s,E,w])nt.connect(it);it.connect(dt).connect(Mt).connect(At??e),At&&(At.connect(e),this.persistent.push(At)),this.bank={delay:it,pan:At,level:Mt},this.raceGains.push(Mt);const J=t.createBiquadFilter();J.type="bandpass",J.Q.value=.91;const G=t.createGain();G.gain.value=0;const Q=t.createStereoPanner?.();u(h,1.71).connect(J).connect(G).connect(Q??e),Q&&(Q.connect(e),this.persistent.push(Q)),this.rail={filter:J,pan:Q,level:G},this.raceGains.push(G),this.persistent.push(G,J),this.persistent.push(it,dt,Mt),this.persistent.push(T,L,S,C,e,i,s,r,a,_,y,x,E,I,k,O,N,V)}target(t,e,i=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,i)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,this.lastStation=void 0,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=sc(t.spec),this.engineGains.forEach(({gain:k},O)=>this.target(k,this.timbre.gains[O],.018)));const e=Ge(t.rpm,1e4),i=Ge(t.speed,120),s=t.stalled?0:Ge(t.throttle),r=this.timbre.turbo*Ge(t.boost),a=Ge(t.slip),o=t.slow?.72:1,l=Math.max(12,e/60)*o;for(let k=0;k<this.engine.length;k++)this.target(this.engine[k].frequency,l*this.timbre.orders[k],.032);const c=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+c*.5)*(t.slow?.8:1),t.shifting?.02:.045);const h=t.cockpit&&t.spec&&n0[t.spec.id]?.open,d=t.cockpit&&!h;this.target(this.tone.frequency,340+(e*.2+c*740)*this.timbre.cutoff*(d?.57:1),.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*o),this.target(this.intake.gain,this.timbre.grit*c*(.36+Ge(e/6600)*.64));const f=t.pass,p=Ge(f?.weather??t.weather??0,2),v=p===1,g=p===2,m=Ge(f?.brake??0),u=Ge(Math.abs(f?.lateral??0)/10),_=Ge(f?.slide??0),y=Ge(Math.abs(f?.drift??0)/.3),x=!!f?.gravel,E=Ge(i/22),A=f?.mountain;if(this.rail&&A!==void 0&&Number.isFinite(A)){const{filter:k,pan:O,level:N}=this.rail,V=Number.isFinite(f?.offset)?f.offset:0,$=Ge(Math.abs(V)/4.1),it=Ge(i/43),dt=(.5+.5*Math.cos(A*Math.PI*.5))**2,Mt=.16+$*$*(.38+.72*dt),At=it*it*(d?.125:h?.17:.14);this.target(N.gain,At*Mt*(v?1.18:g?.77:1),.023),this.target(k.frequency,(d?310:560)+it*515+(v?350:0),.095),O&&this.target(O.pan,Math.sign(V)*$*.83,.054);const J=this.lastStation;if(J!==void 0&&A>J&&A-J<9&&i>2){const G=(t.spec?.chassis?.wheelbase??2.6)/2,Q=(1265/(t.spec?.mass??1265))**.17,nt=Ge((i-2)/32)*(g?.52:v?.86:1)*(d?.24:.136),pt=Math.floor((A+G)/12),at=Math.floor((A-G)/12),Et=pt>Math.floor((J+G)/12);if(Et&&this.contact(pt,Q,nt*(1+.15*m)),at>0&&at>Math.floor((J-G)/12)){const se=Et&&pt===at?Math.min(.16,2*G/i):0;this.contact(at,Q*.88,nt*(.83-.14*m),se)}}this.lastStation=A}else this.lastStation!==void 0&&(this.lastStation=void 0,this.rail&&this.target(this.rail.level.gain,0,.012));if(this.bank){const{delay:k,pan:O,level:N}=this.bank,V=f?.wall??0,$=Ge(Math.abs(V),11);$&&(this.target(k.delayTime,2*$/343,.082),O&&this.target(O.pan,Math.sign(V)*.74,.091)),this.target(N.gain,$?E*.41/(1+.18*$):0,.084)}const R=i*.0023*(1+m*.16)*(v?1.36:g?.75:1)*(h?1+.65*Ge(i/45):d?.76:1);this.target(this.road.gain,Math.min(.22,R)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+i*(h?21:d?8:13)+m*150+(v?850:g?-140:0)),.12);const w=Math.max(a,Math.max(0,u-.22)*.46+_*.87);this.target(this.tireFilter.frequency,(x?740:1120)+E*330+w*235,.065),this.target(this.tire.gain,Math.min(1,w)*(x?.075:g?.094:.155),.04),this.tirePan&&this.target(this.tirePan.pan,-Math.sign(f?.lateral??0)*u*.59,.074);const M=Ge((w-.052)*1.43),b=26*Math.sin(this.ctx.currentTime*42)*M;this.target(this.howlFilter.frequency,(715+E*190+M*224+b)*o,.021),this.target(this.howl.gain,M*(x?.009:g?.022:v?.062:.137),.033),x&&(this.target(this.grit.playbackRate,o*(.48+Ge(i/38)*.88),.12),this.target(this.gravelFilter.frequency,(g?1250:v?1710:2230)+E*565+y*510,.09));const S=Math.min(.31,E*.125+a*.07+y*.16+_*.055);this.target(this.gravel.gain,x?S*(g?.69:v?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*o,.1),this.target(this.turboGain.gain,r*c*.016,.07);const C=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,Ge(t.rivalRpm,1e4)/30)*o,.09),this.target(this.rivalGain.gain,f||t.stalled?0:.12/(1+C*.075),.12);const T=t.shifting&&!this.lastShift,L=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,I=Math.max(this.lastBoost,r);(T||L)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(I>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+I*.155,.052+.145*I,1720+I*1150,620+I*210)),(T||e>4600)&&this.pop(T?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}contact(t,e,i,s=0){if(!this.ctx||!this.master||!this.joint)return;const r=this.ctx.createBufferSource();r.buffer=this.joint,r.playbackRate.value=e*(1+.045*Math.sin(t*3.83));const a=this.ctx.createGain();a.gain.value=i*(.69+.31*Math.cos(t*2.36)),r.connect(a).connect(this.tirePan??this.master),this.transientSources.add(r),r.onended=()=>{this.transientSources.delete(r),r.disconnect(),a.disconnect()},r.start(this.ctx.currentTime+s)}impact(t){if(!this.ctx||this.paused||this.muted)return;const e=Ge(t/31);this.hiss(.14,.28+e*.56,275,67),this.hiss(.22,.053+e*.128,3460,540)}hiss(t,e,i,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=r.createGain();c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(e,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),l.disconnect(),c.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,i=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!i)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((a,o)=>{const l=e.currentTime+o*r*.78,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.value=a,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(t==="click"?.035:i?.088:.14,l+.008),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(h).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),h.disconnect()},c.start(l),c.stop(l+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.bank=void 0,this.rail=void 0,this.joint=void 0,this.lastStation=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=sc(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function TM(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&n.update().catch(()=>{})})}).catch(n=>console.warn("Offline support could not be registered:",n))})}TM();P5();const Q0=H("#track"),Ne=new SM;let ce=new p0(Z.mode,Z.tuning,Z.car,Ls());const Ti=new I5;function EM(){try{return new vM(Q0,Z.quality)}catch(n){throw H("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',n}}const oi=EM();let l0=0,_a=performance.now(),aa=0,To=0,c0=3,vr=null,Qo=!1,lo=0;const xi=new F5(oi,()=>{Fs(),Cn.active&&Cn.reset()},()=>Ne.beep("click"),ep);function J0(n){ce.phase!=="staged"||xi.opened||(Nn.clear(),Ne.unlock(),Ne.pause(!0),xi.open(!1,n,Cn.active))}H("#cars").onclick=()=>Qt?th(!0):J0();const Ns=new Sb(Oi,(n,t,e)=>{Ns.close(),Nn.clear(),Ne.unlock(),Ne.pause(!0),xi.open(!1,t,!1,{index:n,finish:i=>{i&&$p(n,i),e()}})}),Mn=new wM({trial:ep,endTrial:th,home:Jo,cars:J0,race:()=>ce,restart:Fs,close:nh,mute:tl,config:Os,rebuild:np});H("#story").onclick=()=>{if(Qt)return th(!1);Os(),Mn.story()};H("#conditions").onclick=()=>{Os(),Mn.open("track")};const Nn=new bM({race:()=>ce,blocked:()=>Ns.active||Qo||Cn.active||xi.opened||Mn.showing!=="none"||ce.phase==="finished",unlock:()=>Ne.unlock(),start:()=>{c0=3,ce.start(),Ne.beep("count")},menu:()=>{Mn.showing==="none"?Os():Mn.showing==="menu"&&nh()},retry:Fs,sound:tl,camera:tp,cockpitDisplay:()=>{Z.dragCabin&&(Z.minimal=!Z.minimal,Pa(),rn())}}),Cn=new Wb(oi,Ne,{tune:()=>{H("#overlay").classList.add("pass-parts"),Ne.pause(!0),Mn.open("parts")},cars:()=>J0(),exit:Jo,sound:tl});function h0(n){xi.opened||Cn.active||Mn.showing!=="none"||ce.phase!=="staged"||(Nn.clear(),Cn.open(n))}H("#home").onclick=Jo;const oa=H("#dCam");function Pa(){H("#hud").classList.toggle("in-car",Z.dragCabin),H("#hud").classList.toggle("minimal",Z.minimal),oa.title=(Z.dragCabin?"後方視点":"運転席")+"に切り替え（F）",oa.setAttribute("aria-label",oa.title)}function tp(){ce.phase!=="finished"&&(Z.dragCabin=!Z.dragCabin,Pa(),oa.blur(),aa=0,rn())}oa.onclick=tp;H("#mountain").onclick=()=>h0("up");function ep(){if(!Yt||Qt)return;ca(!0);const n=H("#overlay").classList.contains("pass-parts");Fs(),Cn.active&&!n&&Cn.reset()}function th(n){Qt&&(ca(!1),Fs(),n&&(Ne.pause(!0),Mn.open("parts")))}function Jo(){oi.hideCabin(),ca(!1),Fs(),Nn.clear(),Ne.pause(!0),Ns.open()}function Oi(n,t="up"){Ns.close(),Go(n==="drag"||n==="road"||n==="rally"),Yt&&rn(),oi.setQuality(Z.quality),eh(),Fs(),n==="rally"||n==="practiceRally"?h0("rally"):n==="road"||n==="practiceRoad"?h0(t):n==="drag"&&(oi.render(ce,0,!1,Z.dragCabin),Os(),Mn.story())}function eh(){Ne.mute(Z.muted),H("#sound").innerHTML=No(Z.muted),H("#sound").setAttribute("aria-label",Z.muted?"音をオン":"音をオフ")}function tl(){Ne.unlock(),Z.muted=!Z.muted,rn(),eh(),Z.muted||Ne.beep("click"),H("#sound").blur()}function np(){Pa(),oi.select(Z.car),oi.setQuality(Z.quality),ce.phase==="staged"&&(ce=new p0(Z.mode,Z.tuning,Z.car,Ls()),oi.conditions(ce),Ti.reset(Z.mode,Ho()),Ti.update(ce,Nn.read()))}function Fs(){Pa(),Nn.clear(),ce=new p0(Z.mode,Z.tuning,Z.car,Ls()),oi.select(Z.car),oi.conditions(ce),l0=0,vr=null,To=0,Ti.reset(Z.mode,Ho()),nh(),Ti.update(ce,Nn.read())}function Os(){ce.phase==="finished"||Mn.showing!=="none"||(Nn.clear(),Ne.pause(!0),Mn.open())}function nh(){Pa(),Nn.clear(),Mn.hide(),Ne.pause(!1),H("#overlay").classList.contains("pass-parts")&&(H("#overlay").classList.remove("pass-parts"),Cn.reset()),H("#settings").blur(),_a=performance.now(),aa=0}H("#settings").onclick=()=>{Ne.unlock(),Ne.beep("click"),Os()};H("#sound").onclick=tl;eh();np();Ns.open();function ip(){if(Lf()||Cn.active||xi.opened||Mn.showing!=="none"||ce.phase!=="staged")return;const n=location.hash;if(["#rally","#rallystory","#pass","#cockpit","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(n)){n==="#title"?Jo():n==="#story"?Oi("drag"):n==="#roadstory"?Oi("road"):n==="#rally"?Oi("practiceRally"):n==="#rallystory"?Oi("rally"):n==="#drag"?Oi("practiceDrag"):n==="#cockpit"?(Go(!1),Z.roadView="cockpit",Oi("practiceRoad")):Oi("practiceRoad",n==="#east"?"east":n==="#circuit"?"bay":n==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||xi.opened||Mn.showing!=="none"||ce.phase!=="staged"||(Oi("practiceDrag"),Nn.clear(),Ne.pause(!0),xi.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",ip);window.addEventListener("hashchange",ip);function el(){if(Cn.active){Cn.pause();return}Nn.clear(),(ce.phase==="racing"||ce.phase==="countdown")&&Os()}document.addEventListener("visibilitychange",()=>{document.hidden?(el(),Ne.pause(!0)):(_a=performance.now(),Ne.pause(Ns.active||Cn.paused||xi.opened||Mn.showing!=="none"))});window.addEventListener("blur",el);window.matchMedia("(orientation: portrait)").addEventListener("change",el);Q0.addEventListener("webglcontextlost",n=>{n.preventDefault(),Qo=!0,el()});Q0.addEventListener("webglcontextrestored",()=>{Qo=!1,_a=performance.now(),oi.setQuality(Z.quality)});function RM(n){if(n.car!=="rival")switch(n.type){case"green":Ne.beep("go");break;case"shift":Ti.flash(n.grade==="OVERREV"?"OVER REV":n.grade==="EARLY"?"EARLY SHIFT":n.grade+" SHIFT",n.grade==="PERFECT"||n.grade==="GOOD");break;case"miss":Ti.flash("SHIFT MISS",!1);break;case"stall":Ti.flash("STALL",!1);break;case"restart":Ti.flash("RESTART");break;case"overrev":ce.phase==="racing"&&Ti.flash("OVER REV",!1);break;case"finish":ce.result&&!vr&&(vr=qp(ce.result));break}}const co=1/120;function sp(n){requestAnimationFrame(sp);const t=Math.min(.25,Math.max(0,(n-_a)/1e3));if(_a=n,Lf()||Ns.active||Qo||document.hidden||Mn.showing!=="none")return;if(xi.opened){xi.draw();return}if(Cn.active){Cn.frame(t);return}const e=!!ce.result,i=ce.phase!=="staged";for(To+=t*(e?.24:1);To>=co;){ce.step(co,Nn.sample());for(const l of ce.events)RM(l);ce.phase==="countdown"&&Math.ceil(-ce.time)<c0&&(c0--,Ne.beep("count")),To-=co}if(ce.result&&vr&&(l0+=t,l0>=1.25)){Nn.clear(),Ne.pause(!0),Ne.beep(ce.result.victory?"win":"lose");for(let l=0;l<1200&&ce.result.rivalTime===null;l++)ce.step(co);Mn.result(ce.result,vr.best,vr.saved);return}const s=Nn.read(),r=ce.player,a=ce.rival;lo+=t;const o=i||s.clutch>0||s.throttle>0?1/60:1/20;(lo>=o-3e-4||aa===0)&&(lo=Math.min(o,Math.max(0,lo-o)),Ti.update(ce,s),oi.render(ce,Math.min(.12,(n-aa)*.001),i,Z.dragCabin,s.throttle),aa=n,Ne.update({cockpit:Z.dragCabin,spec:r.spec,weather:ce.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame(sp);
