var Zu=Object.defineProperty;var ju=(n,t,e)=>t in n?Zu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var P=(n,t,e)=>ju(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ku=[{title:"夕凪林道、開通",driver:"ナツ",script:"赤土に二本の轍が続く。「ここじゃ、少しくらい横を向いてもいいんだよ」。ナツが無線で笑う。最初の一本は、砂利の上でブレーキがどれだけ伸びるか確かめよう。",direction:"rally",weather:0,goal:"夕凪林道 1.8 kmを完走",bonus:16e3,limit:null,maxHits:null},{title:"雨の振り出し",driver:"ナツ",script:"雨で轍が深くなった。「カーブでハンドルを切ったら、サイドを一瞬だけ。流れたら逆に切って出口を見る」。ドリフトで稼いだ秒数はゴールタイムから引かれる。",direction:"rally",weather:1,goal:"ドリフト 100 pt 以上で完走",bonus:24e3,limit:null,maxHits:null,minDrift:100},{title:"白い轍の先へ",driver:"ナツ",script:"雪が林道の音を吸い込んでいく。「最後の一本だ。大きく振るより、出口でまっすぐ踏める角度を探して」。ドリフトでタイムを削り、ナツの記録に挑む。",direction:"rally",weather:2,goal:"ドリフト 150 pt・2分30秒以内",bonus:42e3,limit:150,maxHits:null,minDrift:150}],Ju=[{title:"坂本からの手紙",driver:"ミツ",script:"SHIDEN GTのダッシュボードに、整備士ミツからの手紙があった。「坂の上で待ってる。まずは一度、最後まで登ってこい」。助手席には、タイムと名前が書かれた古い記録帳が置いてある。",direction:"up",weather:0,goal:"峠の上りを完走",bonus:14e3,limit:null,maxHits:null},{title:"ブレーキの跡",driver:"レイ",script:"記録帳の下り欄に、レイが接触回数を書き足した。「私は三回。坂は思ったより速度が落ちないから、曲がる前にブレーキを踏んでみて」。",direction:"down",weather:0,goal:"完走して接触3回以下",bonus:2e4,limit:null,maxHits:3},{title:"港の計時係",driver:"ナオ",script:"ナオは湾岸サーキットでストップウォッチを押した。「私の二周は2分。当てれば一回につき3秒加算だよ」。峠の記録帳に、周回タイムの欄が増えた。",direction:"bay",weather:0,goal:"2周を接触加算込みで2分00秒以内",bonus:3e4,limit:120,maxHits:null},{title:"雨でにじむ数字",driver:"ミツ",script:"雨が記録帳の紙を濡らす。ミツはタイヤの溝を指でなぞった。「雨は深めの溝が水を逃がす。替えなくても、早めに減速すれば私の1分29秒は狙える」。",direction:"up",weather:1,goal:"接触加算込みで1分29秒以内、接触2回以下",bonus:38e3,limit:89,maxHits:2},{title:"二周目の線",driver:"シゲ",script:"鈴鹿東でシゲが記録帳を広げた。「S字は次の曲がりまで見て速度を決めるんだ。私の2分59秒を抜けたら、二周目の欄にお前の名前を書こう」。",direction:"east",weather:0,goal:"2周を接触加算込みで2分59秒以内、接触2回以下",bonus:52e3,limit:179,maxHits:2},{title:"雪に残る轍",driver:"レイ",script:"閉鎖した峠の試走枠で、レイは轍の幅を見比べた。「雪では幅を絞って、雪向けのパターンも試して。下りはアクセルを戻すだけだと速度が残るよ」。彼女の記録は1分44秒。",direction:"down",weather:2,goal:"接触加算込みで1分44秒以内、接触1回以下",bonus:66e3,limit:104,maxHits:1},{title:"雨の二分五秒",driver:"ナオ",script:"埠頭に戻ると、ナオの2分05秒が記録帳に書き込まれていた。「雨はブレーキを残し過ぎると曲がりにくい。旋回に入る前に速度を合わせて、出口で踏み直して」。",direction:"bay",weather:1,goal:"2周を接触加算込みで2分05秒以内、接触1回以下",bonus:86e3,limit:125,maxHits:1},{title:"記録帳の最後のページ",driver:"ユウ",script:"兄のユウが雨の鈴鹿東で、最後のページに3分08秒と記した。「車は好きに選べ。二周をきれいにまとめたら、次にこの帳面を渡す相手もお前が決めろ」。",direction:"east",weather:1,goal:"2周を接触加算込みで3分08秒以内、接触なし",bonus:14e4,limit:188,maxHits:0}],eh=Ku,nh=Ju;function Yd(n,t){return Number.isFinite(t.total)&&t.total>0&&Number.isInteger(t.hits)&&t.hits>=0&&(t.driftPoints??0)>=(n.minDrift??0)&&(n.limit===null||t.total<=n.limit)&&(n.maxHits===null||t.hits<=n.maxHits)}const Qu={up:18e3,down:18e3,bay:24e3,east:36e3,rally:28e3,clean:6e3},tp=[{name:"東京湾岸",image:"./bay.webp",fog:"#4069a3"},{name:"横浜埠頭",image:"./harbor.webp",fog:"#ba7378"},{name:"京浜工業地帯",image:"./works.webp",fog:"#347780"},{name:"白馬高原",image:"./alpine.webp",fog:"#8d99bd"}],ep={lumen:126e3,altair:145e3,astra:185e3,halo:165e3,zenith:235e3,shiden:0,fuji:24e3,kiri:28e3,nagi:32e3,anzu:35e3,yoimi:43e3,hakurei:45e3,kagero:39e3,homura:48e3,wakaba:41e3,ibuki:67e3,akari:55e3,seto:57e3,enrai:8e4,momo:6e4,reika:85e3,sora:95e3,hayate:108e3,tsuki:127e3,guren:158e3,aerolithe:49500,firebird:55e3,marzal:69e3,rx500:48500,hpx:63e3,blitzen:29e3,s76:36e3,t35:31500,ssk:46e3,blower:52e3},np="shiden",ip=[{title:"錆びた鍵",driver:"ユウ",script:"閉店間際の整備工場で、兄が古い鍵を放った。「動くよ。最初の一勝で次の車を探せ」",goal:"最初の相棒で勝つ",group:"starter",pick:"shiden",rival:"fuji",power:.81,venue:0,weather:0,bonus:14e3},{title:"埠頭の買い手",driver:"レイ",script:"夕暮れの埠頭に中古車が並ぶ。レイが値札を裏返した。「乗り換えたら、まず私と走って」",goal:"購入した車で勝つ",group:"bought",pick:"kiri",rival:"anzu",power:.85,venue:1,weather:0,bonus:22e3},{title:"古い記録帳",driver:"シゲ",script:"工場長が持ってきたのは、祖父の手書きの記録帳だ。「電子制御がない時代の足を知ってこい」",goal:"CLASSICの車で勝つ",group:"classic",pick:"t35",rival:"blitzen",power:.92,venue:2,weather:0,bonus:28e3},{title:"雨の招待状",driver:"ナオ",script:"古い記録帳の裏に、兄の走行写真が挟まっていた。雨の湾岸で、同じ年代の車に乗ってみる。",goal:"1990年代の車で勝つ",group:"1990",pick:"kagero",rival:"yoimi",power:.64,venue:0,weather:1,bonus:38e3},{title:"ガラスの向こう",driver:"レイ",script:"レイが展示棟の扉を開けた。「今日はショーカーの走行会。ライトを浴びるだけじゃ退屈でしょう？」",goal:"SHOWの車で勝つ",group:"show",pick:"rx500",rival:"firebird",power:.88,venue:1,weather:0,bonus:49e3},{title:"雪をつかむ",driver:"ミツ",script:"タイヤの跡はすぐ雪に消える。山の整備士が笑った。「空転したら、ひとつ上のギアも試してみな」",goal:"2000年代の車で勝つ",group:"2000",pick:"ibuki",rival:"akari",power:.88,venue:3,weather:2,bonus:63e3},{title:"夜勤明け",driver:"ナオ",script:"煙突の赤い灯が雨ににじむ。無線の向こうからナオの声。「ここで勝ったら、兄さんを呼んであげる」",goal:"2010年代の車で勝つ",group:"2010",pick:"reika",rival:"ibuki",power:.735,venue:2,weather:1,bonus:82e3},{title:"最後の一本",driver:"ユウ",script:"あの夜と同じスタートラインに兄がいる。「どの鍵を選ぶかはもう、お前に任せるよ」",goal:"好きな車で兄に勝つ",group:"any",pick:"sora",rival:"tsuki",power:.763,venue:0,weather:0,bonus:15e4}],Zd={rewards:Qu,venues:tp,prices:ep,starter:np,stages:ip},sp={crew:"./comic/crew.webp",after:"./comic/after.webp",pit:"./comic/pit.webp",motion:"./comic/motion.webp",cast:"./comic/cast.webp",bay:"./comic/bay.webp",pass:"./comic/pass.webp",detail:"./comic/detail.webp",flag:"./comic/flag.webp"},Jh={crew:["brother","dealer","foreman","timekeeper","wrench","navigator","downcast","helmet","brothers"],after:["cans","gloves","lot","dial","pedals","burnout","guardrail","slip","sideways"],pit:["window","exhibit","ticket","camera","radio","timing","coffee","sketch","driver"],motion:["study","hairpin","highfive","listen","call","drawing","start","photo","powder"],cast:["yu","rei","shige","nao","mitsu","natsu","rival","eyes","laugh"],bay:["shop","port","classic","ninety","show","alpine","factory","grid","dawn"],pass:["ridge","down","circuit","mist","esses","frost","dirt","puddle","white"],detail:["key","ignition","book","rpm","shift","rubber","watch","wheel","pencil"],flag:["launch","line","return","spray","summit","flag","note","tracks","pair"]},jd=new Map;for(const n of Object.keys(Jh))Jh[n].forEach((t,e)=>jd.set(t,{sheet:n,index:e}));const rp={shop:"key",book:"pencil",dirt:"note"},ap=[[["shop",`閉店まで、あと五分。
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
今度は俺が追いかける番だ。`]]],op=[[["book",`助手席の記録帳に、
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
ほら、あの店に灯りがついた。`]]],lp=[[["dirt",`夕凪林道、開通初日。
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
右って、ちゃんと言ってよね。`]]],dn={drag:{name:"ゼロヨン編",stages:Zd.stages,pages:ap},road:{name:"峠・サーキット編",stages:nh,pages:op},rally:{name:"ラリー編",stages:eh,pages:lp}},Kd={ユウ:["brother","rival","yu"],レイ:["dealer","window","rei"],シゲ:["foreman","shige","sketch"],ナオ:["timekeeper","radio","nao"],ミツ:["wrench","mitsu","coffee"],ナツ:["navigator","call","drawing"]},Jd={drag:[[`いつの間に、俺の背中を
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
次は座る場所を入れ替えよう。`]]};function Qd(n,t){const e=dn[n].stages[t].driver,[,,i,s,r]=Jd[n][t];return[i,s,Kd[e][2],e,r]}function jl(n,t,e,i,s){const r=dn[n].stages[t].driver,[a,o]=Kd[r],[l,c]=Jd[n][t],[h,d,f]=i;return{route:n,chapter:t,action:e,opening:[h,d,a,r,f||(e==="ending"?l:c)],driving:[s[0],s[1],o,r,s[2]],memory:Qd(n,t)}}const Ni=n=>n>0&&n<.001?"0.001秒未満":n.toFixed(3)+"秒";function cp(n,t,e){const i=dn.drag.stages[n],{victory:s,finishTime:r,rivalTime:a}=t,o=a===null?"ゴールの先で待つ。":r===a?"同着。判定は俺の勝ち。":Ni(Math.abs(r-a))+(s?"のリード。":"届かなかった。"),l=[s?"line":"downcast","400m、"+Ni(r)+`。
`+o,""];if(e){const c=Math.max(0,e.cost-e.cash),h=e.owned?`この車なら持ってるね。
車種選択で乗り換えよう。`:c?"あと"+c.toLocaleString("ja-JP")+`円。
今の車でも賞金を稼げるよ。`:`今の所持金で手が届くよ。
車種選択で見てみよう。`;return jl("drag",n,"pick",["lot",(s?"勝負には勝った。":"タイムは"+Ni(r)+"。")+`
でも、車が条件と違う。`,`次の条件を見てみよう。
「`+i.goal+"」だよ。"],["ignition",`条件に合う一台。
`+e.name,h])}return jl("drag",n,s?"ending":"retry",l,hp(t,i.weather))}function hp(n,t){const e=n.shiftGrades,i=n.optimalRpm.toLocaleString("ja-JP")+"回転",s=r=>"変速の記録、"+(e.indexOf(r)+1)+"回目。";return e.length?e.includes("MISS")?["pedals",s("MISS")+`
ギアが入らなかった。`,`クラッチを奥まで踏んでから
ギアを入れてみよう。`]:n.reaction!==null&&n.reaction>.55?["launch",`青から動き出すまでに
`+Ni(n.reaction)+"かかった。",n.mode==="beginner"?`カウント中から踏んでおこう。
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
左のパッドを上に払おう。`]}function dp(n,t,e){const i=dn[n].stages[t],s=Yd(i,e),r=n==="rally",a=Math.floor(e.driftPoints),o=Math.max(0,(i.minDrift??0)-a),l=i.limit===null?0:Math.max(0,e.total-i.limit),c=i.maxHits!==null&&e.hits>i.maxHits,h="公式記録、"+Ni(e.total)+"。",d=o?"ドリフトはあと"+o+"点。":c?"接触は"+e.hits+"回。上限は"+i.maxHits+"回。":l?"目標まであと"+Ni(l)+"。":r?"ドリフトは"+a+"点。":e.hits?"接触は"+e.hits+"回。":"接触は一度もなかった。";let f;if(o)f=["sideways",a+"点。目標は"+i.minDrift+`点。
サイドを引くのは一瞬だ。`,`砂利で車が横を向いたら、
逆に切ってアクセルを踏んで！`];else if(c||e.hits&&l)f=["guardrail","接触"+e.hits+"回で、"+e.hits*3+`秒加算。
タイムの欄を見直した。`,i.direction==="down"?`下りは思ったより止まらない。
赤い表示の手前で減速しよう。`:`曲がる前に減速を済ませよう。
出口が見えたら踏み直して。`];else if(r&&e.driftPoints>0)f=["sideways",`ドリフトで縮めた時間は
`+Ni(e.driftBonus)+"だった。",l?`点は足りてる。出口に向けて
早めにまっすぐ戻してみて。`:`横を向けて逆に切る。
出口で踏める角度を覚えてね。`];else if(r)f=["wheel",`初めての林道を走り切った。
今度は砂利を味方につけたい。`,`次はカーブで一瞬サイドを。
流れたら逆に切って加速だよ。`];else if(i.direction==="east"||i.direction==="bay"){const[u,v]=e.splits;f=["slip",u&&v?"一周目　"+Ni(u)+`
二周目　`+Ni(v-u):`二周を終えて、
計時表をもう一度開いた。`,i.direction==="east"?`Ｓ字は二つ先の出口を見よう。
ひとつ目で欲張らない。`:`直線の終わりで減速して、
出口で早く踏み直そう。`]}else f=[i.weather===2?"frost":i.weather===1?"mist":i.direction==="down"?"down":"ridge",`今日の最高速度は
時速`+Math.round(e.vmax*3.6)+"キロ。",i.weather===2?`雪の下りは細い冬タイヤで。
ブレーキはいつもより手前。`:i.weather===1?`雨の上りは溝の深いタイヤで。
立ち上がりは丁寧に。`:i.direction==="down"?`下りは足を離しても速い。
入口でしっかり減速しよう。`:`上りは出口で速度を残そう。
曲がる前に減速を済ませて。`];return jl(n,t,s?"ending":"retry",[s?"helmet":"downcast",h+`
`+d,""],f)}const fp={id:"kagero",chassis:{wheelbase:2.608,yawRadius:1.15,cornerGrip:1.04,brakeForce:14100},displacement:1998,color:"#1759ce",body:"ワイドクーペ",year:1996,note:"中回転から伸びるターボと、素直な変速特性。",plate:"04-00",name:"KAGERO S2",drive:"FR",mass:1265,hp:300,idle:920,redline:7500,optimalRpm:6950,launchRpm:4150,gears:[3.31,1.91,1.31,1,.76],finalRatio:4.1,wheelRadius:.315,dragArea:.69,grip:1.02,spoolTime:.3,shiftTime:.31,torqueCurve:[[900,128],[1800,185],[2800,245],[3800,335],[4900,354],[6200,344],[6900,310],[7500,265],[8100,220]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:220,treadMm:7.5,pattern:"純正左右非対称溝"}},up={id:"raijin",chassis:{wheelbase:2.628,yawRadius:1.2,cornerGrip:1,brakeForce:15400},displacement:2498,color:"#ffb20c",body:"クーペ",year:1995,note:"",plate:"19-96",name:"RAIJIN GT",drive:"4WD",mass:1410,hp:278,idle:950,redline:7300,optimalRpm:6630,launchRpm:3900,gears:[3.18,1.96,1.35,1,.79],finalRatio:3.98,wheelRadius:.318,dragArea:.75,grip:.87,spoolTime:.35,shiftTime:.43,torqueCurve:[[900,125],[1800,178],[2800,239],[3800,318],[4900,342],[6100,325],[6800,293],[7300,250],[7900,204]],stockTire:{name:"純正スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:218,treadMm:7.5,pattern:"純正左右非対称溝"}},pp=JSON.parse('[{"id":"hakurei","chassis":{"wheelbase":2.708,"yawRadius":1.23,"cornerGrip":1.031,"brakeForce":15600},"displacement":2568,"year":1994,"name":"HAKUREI RS","color":"#f0f4fc","body":"スポーツクーペ","note":"4輪で路面をつかむ、安定したロケットスタート。","plate":"32-94","drive":"4WD","mass":1455,"hp":296,"idle":850,"redline":7100,"optimalRpm":6550,"launchRpm":3950,"gears":[3.16,1.965,1.36,1.03,0.78],"finalRatio":4.06,"wheelRadius":0.321,"dragArea":0.76,"grip":0.91,"spoolTime":0.34,"shiftTime":0.36,"torqueCurve":[[850,151],[1750,214],[2700,314],[3400,366],[4550,376],[5500,359],[6400,328],[7100,271],[7700,170]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":219,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"homura","chassis":{"wheelbase":2.454,"yawRadius":1.012,"cornerGrip":1.093,"brakeForce":13850},"displacement":1308,"year":1998,"name":"HOMURA R","color":"#c91622","body":"ファストバック","note":"軽い車体に高回転型ターボ。レッドゾーン手前でつなごう。","plate":"07-98","drive":"FR","mass":1130,"hp":282,"idle":980,"redline":8250,"optimalRpm":7650,"launchRpm":4750,"gears":[3.38,2.08,1.49,1.13,0.9,0.74],"finalRatio":4.22,"wheelRadius":0.309,"dragArea":0.58,"grip":1.045,"spoolTime":0.36,"shiftTime":0.265,"torqueCurve":[[900,103],[2200,148],[3350,195],[4450,267],[5650,293],[6750,288],[7640,260],[8250,218],[8750,155]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":218,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"wakaba","chassis":{"wheelbase":2.514,"yawRadius":1.05,"cornerGrip":0.938,"brakeForce":10100},"displacement":1797,"year":1999,"name":"WAKABA EX","color":"#218269","body":"3ドアハッチ","note":"小さな車体とクロスギア。発進は空転を抑えて軽快に。","plate":"16-99","drive":"FF","mass":986,"hp":255,"idle":940,"redline":8000,"optimalRpm":7350,"launchRpm":4350,"gears":[3.09,2.05,1.48,1.115,0.87],"finalRatio":4.07,"wheelRadius":0.296,"dragArea":0.658,"grip":1.242,"spoolTime":0.2,"shiftTime":0.24,"torqueCurve":[[850,91],[1900,146],[3000,195],[4000,225],[5100,248],[6400,259],[7300,248],[8000,205],[8600,129]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":216,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"shiden","chassis":{"wheelbase":2.712,"yawRadius":1.26,"cornerGrip":0.963,"brakeForce":12000},"displacement":1998,"year":1981,"name":"SHIDEN GT","color":"#ac1727","body":"角型クーペ","note":"長いボンネットに直列6気筒。太い中速トルクを生かそう。","plate":"11-81","drive":"FR","mass":1210,"hp":281,"idle":840,"redline":6700,"optimalRpm":6150,"launchRpm":3400,"gears":[3.32,1.98,1.32,1,0.78],"finalRatio":3.72,"wheelRadius":0.313,"dragArea":0.785,"grip":1.01,"spoolTime":0.43,"shiftTime":0.38,"torqueCurve":[[840,135],[1700,208],[2600,286],[3500,357],[4350,380],[5400,364],[6150,325],[6700,254],[7250,169]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":204,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"fuji","chassis":{"wheelbase":2.907,"yawRadius":1.36,"cornerGrip":0.914,"brakeForce":12800},"displacement":2954,"year":1983,"name":"FUJI SX","color":"#eadfbf","body":"ハードトップ","note":"直線的な4ドア。少し早めの変速でも加速が続く。","plate":"15-83","drive":"FR","mass":1360,"hp":318,"idle":840,"redline":6450,"optimalRpm":5900,"launchRpm":3250,"gears":[3.17,1.88,1.29,1,0.75],"finalRatio":3.61,"wheelRadius":0.319,"dragArea":0.79,"grip":0.99,"spoolTime":0.39,"shiftTime":0.41,"torqueCurve":[[840,164],[1650,252],[2500,344],[3350,425],[4200,451],[5150,430],[5900,384],[6450,296],[7000,200]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":207,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"kiri","chassis":{"wheelbase":2.492,"yawRadius":1.073,"cornerGrip":1.012,"brakeForce":10400},"displacement":1587,"year":1985,"name":"KIRI 16V","color":"#f2f6ff","body":"3ドアクーペ","note":"白黒の軽量ボディ。短いギアで一気に吹け上がる。","plate":"19-85","drive":"FR","mass":945,"hp":228,"idle":910,"redline":7900,"optimalRpm":7350,"launchRpm":4550,"gears":[3.55,2.12,1.47,1.085,0.88],"finalRatio":4.15,"wheelRadius":0.294,"dragArea":0.637,"grip":1.055,"spoolTime":0.32,"shiftTime":0.32,"torqueCurve":[[910,79],[2050,123],[3100,179],[4200,230],[5250,251],[6450,244],[7350,221],[7900,183],[8450,115]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"nagi","chassis":{"wheelbase":2.471,"yawRadius":1.07,"cornerGrip":1.038,"brakeForce":12300},"displacement":1995,"year":1987,"name":"NAGI ZR","color":"#24898c","body":"ウェッジクーペ","note":"格納式ライトの低いノーズ。高回転で過給が効く。","plate":"23-87","drive":"FR","mass":1100,"hp":273,"idle":910,"redline":7600,"optimalRpm":7050,"launchRpm":4400,"gears":[3.44,1.99,1.35,1,0.781],"finalRatio":4.06,"wheelRadius":0.309,"dragArea":0.61,"grip":1.023,"spoolTime":0.46,"shiftTime":0.34,"torqueCurve":[[910,98],[1950,153],[3000,223],[4000,286],[5000,312],[6200,304],[7050,276],[7600,229],[8150,143]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":203,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"anzu","chassis":{"wheelbase":2.348,"yawRadius":1.04,"cornerGrip":0.923,"brakeForce":9450},"displacement":1597,"year":1989,"name":"ANZU XR","color":"#ffad1e","body":"ホットハッチ","note":"軽量な前輪駆動。空転に注意して素早く2速へ。","plate":"27-89","drive":"FF","mass":892,"hp":230,"idle":910,"redline":7450,"optimalRpm":6850,"launchRpm":4020,"gears":[3.26,2.04,1.41,1.055,0.83],"finalRatio":3.99,"wheelRadius":0.286,"dragArea":0.675,"grip":1.242,"spoolTime":0.28,"shiftTime":0.26,"torqueCurve":[[910,92],[1900,143],[2900,202],[3900,255],[4850,275],[6000,265],[6850,239],[7450,193],[8000,124]],"stockTire":{"name":"初期ラジアル","wetGrip":1,"snowGrip":1,"widthMm":200,"treadMm":7,"pattern":"初期ラジアル溝"}},{"id":"yoimi","chassis":{"wheelbase":3.029,"yawRadius":1.411,"cornerGrip":0.928,"brakeForce":13700},"displacement":2997,"year":1991,"name":"YOIMI LX","color":"#493b64","body":"ツアラーセダン","note":"重い車体を押し出す大トルク。3速の伸びが持ち味。","plate":"31-91","drive":"FR","mass":1480,"hp":356,"idle":840,"redline":7100,"optimalRpm":6500,"launchRpm":3850,"gears":[3.28,1.92,1.34,1,0.74],"finalRatio":3.83,"wheelRadius":0.322,"dragArea":0.71,"grip":1.048,"spoolTime":0.39,"shiftTime":0.315,"torqueCurve":[[840,158],[1800,244],[2750,338],[3700,424],[4600,453],[5700,435],[6500,390],[7100,308],[7650,203]],"stockTire":{"name":"純正スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":224,"treadMm":7.5,"pattern":"純正左右非対称溝"}},{"id":"ibuki","chassis":{"wheelbase":2.782,"yawRadius":1.175,"cornerGrip":1.076,"brakeForce":16800},"displacement":1994,"year":2001,"name":"IBUKI ST","color":"#2254c3","body":"ラリーセダン","note":"4輪駆動とクロス6速。回転を落とさずつないでいこう。","plate":"35-01","drive":"4WD","mass":1390,"hp":336,"idle":910,"redline":7650,"optimalRpm":7150,"launchRpm":4290,"gears":[3.52,2.21,1.52,1.17,0.91,0.728],"finalRatio":4.16,"wheelRadius":0.32,"dragArea":0.78,"grip":0.953,"spoolTime":0.28,"shiftTime":0.234,"torqueCurve":[[910,128],[2000,199],[3050,282],[4100,357],[5100,385],[6250,371],[7150,335],[7650,271],[8200,174]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":234,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"akari","chassis":{"wheelbase":2.369,"yawRadius":0.985,"cornerGrip":1.102,"brakeForce":12800},"displacement":1997,"year":2003,"name":"AKARI S","color":"#ec5824","body":"ロードスター","note":"2シーターのオープン。軽さを生かして高回転を維持。","plate":"39-03","drive":"FR","mass":1040,"hp":270,"idle":990,"redline":8450,"optimalRpm":7900,"launchRpm":4800,"gears":[3.57,2.3,1.68,1.29,1.02,0.84],"finalRatio":4.24,"wheelRadius":0.305,"dragArea":0.668,"grip":1.065,"spoolTime":0.23,"shiftTime":0.204,"torqueCurve":[[990,85],[2200,134],[3350,196],[4500,252],[5600,275],[6900,268],[7900,243],[8450,203],[9000,127]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":229,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"seto","chassis":{"wheelbase":2.841,"yawRadius":1.298,"cornerGrip":0.942,"brakeForce":15400},"displacement":2495,"year":2005,"name":"SETO TX","color":"#bbc8d2","body":"スポーツワゴン","note":"低回転から過給する4WD。荷重を乗せて鋭く発進。","plate":"43-05","drive":"4WD","mass":1540,"hp":348,"idle":840,"redline":6950,"optimalRpm":6450,"launchRpm":3620,"gears":[3.33,2.01,1.42,1.08,0.87,0.69],"finalRatio":3.84,"wheelRadius":0.329,"dragArea":0.767,"grip":0.94,"spoolTime":0.19,"shiftTime":0.285,"torqueCurve":[[840,161],[1800,247],[2750,339],[3700,422],[4600,449],[5650,430],[6450,384],[6950,300],[7500,200]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":235,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"enrai","chassis":{"wheelbase":2.634,"yawRadius":1.143,"cornerGrip":1.064,"brakeForce":16100},"displacement":3198,"year":2007,"name":"ENRAI R","color":"#b49057","body":"GTクーペ","note":"大径ターボの後半勝負。過給を切らさず高回転へ。","plate":"47-07","drive":"FR","mass":1335,"hp":388,"idle":990,"redline":7950,"optimalRpm":7420,"launchRpm":4670,"gears":[3.47,2.11,1.54,1.19,0.97,0.765],"finalRatio":3.91,"wheelRadius":0.332,"dragArea":0.611,"grip":1.123,"spoolTime":0.425,"shiftTime":0.22,"torqueCurve":[[990,132],[2100,206],[3150,301],[4250,387],[5300,422],[6500,411],[7400,372],[7950,310],[8500,194]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":238,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"momo","chassis":{"wheelbase":2.492,"yawRadius":1.072,"cornerGrip":0.926,"brakeForce":12600},"displacement":1998,"year":2009,"name":"MOMO X","color":"#972746","body":"ターボハッチ","note":"前輪で引っ張る小柄な6速。早い過給で加速を稼ぐ。","plate":"51-09","drive":"FF","mass":1105,"hp":302,"idle":910,"redline":7800,"optimalRpm":7210,"launchRpm":4260,"gears":[3.28,2.09,1.51,1.215,0.991,0.81],"finalRatio":4.13,"wheelRadius":0.308,"dragArea":0.704,"grip":1.321,"spoolTime":0.175,"shiftTime":0.197,"torqueCurve":[[910,116],[2000,180],[3050,254],[4100,320],[5150,344],[6300,332],[7200,298],[7800,239],[8350,155]],"stockTire":{"name":"高性能ラジアル","wetGrip":1,"snowGrip":1,"widthMm":232,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"reika","chassis":{"wheelbase":2.524,"yawRadius":1.036,"cornerGrip":1.11,"brakeForce":14900},"displacement":2398,"year":2011,"name":"REIKA V","color":"#175751","body":"オープンスポーツ","note":"低い車体と大きな後輪。発進後の回転上昇が速い。","plate":"55-11","drive":"FR","mass":1210,"hp":353,"idle":990,"redline":8050,"optimalRpm":7480,"launchRpm":4600,"gears":[3.4,2.17,1.54,1.16,0.96,0.81],"finalRatio":4.12,"wheelRadius":0.317,"dragArea":0.65,"grip":1.135,"spoolTime":0.207,"shiftTime":0.19,"torqueCurve":[[990,123],[2100,192],[3200,276],[4250,353],[5300,383],[6550,372],[7500,336],[8050,276],[8600,175]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":243,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"sora","chassis":{"wheelbase":3.033,"yawRadius":1.37,"cornerGrip":1.014,"brakeForce":17200},"displacement":4998,"year":2013,"name":"SORA GT","color":"#48596e","body":"スポーツセダン","note":"余裕のある排気量とワイドなギア比で滑らかに加速。","plate":"59-13","drive":"FR","mass":1615,"hp":473,"idle":840,"redline":7200,"optimalRpm":6620,"launchRpm":3750,"gears":[3.35,2.04,1.46,1.1,0.87,0.68],"finalRatio":3.58,"wheelRadius":0.34,"dragArea":0.675,"grip":1.139,"spoolTime":0.18,"shiftTime":0.182,"torqueCurve":[[840,215],[1850,331],[2800,452],[3750,561],[4700,596],[5800,569],[6600,509],[7200,395],[7750,265]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":252,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"hayate","chassis":{"wheelbase":2.702,"yawRadius":1.148,"cornerGrip":1.069,"brakeForce":16500},"displacement":1997,"year":2015,"name":"HAYATE X","color":"#acc044","body":"5ドアハッチ","note":"強力な四輪駆動。回転を合わせて先行を狙おう。","plate":"63-15","drive":"4WD","mass":1370,"hp":385,"idle":910,"redline":7400,"optimalRpm":6890,"launchRpm":4180,"gears":[3.42,2.18,1.56,1.18,0.95,0.793],"finalRatio":3.94,"wheelRadius":0.322,"dragArea":0.725,"grip":1.005,"spoolTime":0.194,"shiftTime":0.191,"torqueCurve":[[910,157],[1950,243],[2950,341],[3950,429],[4900,460],[6050,443],[6900,398],[7400,318],[7950,207]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":246,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"tsuki","chassis":{"wheelbase":2.795,"yawRadius":1.247,"cornerGrip":1.11,"brakeForce":17600},"displacement":3696,"year":2017,"name":"TSUKI V6","color":"#e4e9ef","body":"グランドツアラー","note":"高速域を得意とするロングノーズ。3速から差がつく。","plate":"67-17","drive":"FR","mass":1535,"hp":509,"idle":910,"redline":7650,"optimalRpm":7040,"launchRpm":4100,"gears":[3.24,2.07,1.48,1.125,0.913,0.72],"finalRatio":3.62,"wheelRadius":0.346,"dragArea":0.585,"grip":1.184,"spoolTime":0.246,"shiftTime":0.169,"torqueCurve":[[910,208],[1950,321],[3000,446],[4000,559],[5000,597],[6150,574],[7050,515],[7650,407],[8200,268]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":255,"treadMm":8,"pattern":"純正左右非対称溝"}},{"id":"guren","chassis":{"wheelbase":2.758,"yawRadius":1.23,"cornerGrip":1.104,"brakeForce":19500},"displacement":3799,"year":2019,"name":"GUREN R","color":"#ce1424","body":"ワイドGT","note":"高出力を4輪で路面に伝える。立ち上がりから一気に全開。","plate":"71-19","drive":"4WD","mass":1580,"hp":589,"idle":990,"redline":8050,"optimalRpm":7550,"launchRpm":4560,"gears":[3.31,2.12,1.54,1.175,0.95,0.763],"finalRatio":3.8,"wheelRadius":0.349,"dragArea":0.699,"grip":1.119,"spoolTime":0.235,"shiftTime":0.15,"torqueCurve":[[990,208],[2100,324],[3200,463],[4300,588],[5350,636],[6600,615],[7550,556],[8050,453],[8600,289]],"stockTire":{"name":"現代スポーツラジアル","wetGrip":1,"snowGrip":1,"widthMm":261,"treadMm":8,"pattern":"純正左右非対称溝"}}]'),mp=[{id:"firebird",chassis:{wheelbase:2.45,yawRadius:1.442,cornerGrip:.84,brakeForce:11200},displacement:3800,year:1954,name:"FIREBIRD I",color:"#e8e9e4",body:"GM・モトラマ",note:"ひとり乗りの透明ドームと垂直尾翼。ゲームでは4速MTで楽しめる。",plate:"19-54",drive:"FR",mass:1180,hp:327,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.62,1.74,1.22,.914],finalRatio:4.18,wheelRadius:.334,dragArea:.81,grip:1.006,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:195,treadMm:7.5,pattern:"バイアス溝"}},{id:"marzal",chassis:{wheelbase:2.45,yawRadius:1.192,cornerGrip:.96,brakeForce:11700},displacement:1965,year:1967,name:"MARZAL",color:"#cad1d6",body:"Lamborghini",note:"ガラスのドアに六角形のリアスクリーン。高回転でつなぐ5速。",plate:"19-67",drive:"RR",mass:1180,hp:309,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.53,2.28,1.66,1.29,.96],finalRatio:4.66,wheelRadius:.333,dragArea:.53,grip:1.017,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,121],[2150,160],[3250,205],[4250,226],[5200,269],[6550,303],[7340,299],[7600,284],[8110,221],[8780,184]],stockTire:{name:"バイアススポーツタイヤ",wetGrip:1,snowGrip:1,widthMm:193,treadMm:7.5,pattern:"バイアス溝"}},{id:"aerolithe",chassis:{wheelbase:2.902,yawRadius:1.387,cornerGrip:.88,brakeForce:9700},displacement:3257,year:1935,name:"AÉROLITHE",color:"#9ac6b9",body:"Bugatti・パリ",note:"車体を縦に貫くリベットの列。低回転から力強く、4速でゴールを狙う。",plate:"19-35",drive:"FR",mass:1090,hp:273,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1.32,1],finalRatio:4.37,wheelRadius:.366,dragArea:.81,grip:1.01,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,198],[1400,278],[2400,377],[3100,404],[3800,417],[4500,405],[5100,376],[5550,300],[6100,221]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:170,treadMm:7,pattern:"バイアス溝"}},{id:"rx500",chassis:{wheelbase:2.45,yawRadius:.98,cornerGrip:1.029,brakeForce:9820},displacement:982,year:1970,name:"RX500",color:"#bbbec1",body:"Mazda・東京",note:"加速に合わせて緑に光る縦型ランプ。軽い車体と高回転の伸びが持ち味。",plate:"10-70",drive:"MR",mass:850,hp:250,idle:1080,redline:8850,optimalRpm:8280,launchRpm:5150,gears:[3.72,2.35,1.68,1.28,.98],finalRatio:4.46,wheelRadius:.309,dragArea:.59,grip:.97,spoolTime:.13,shiftTime:.32,torqueCurve:[[1e3,80],[2400,115],[3500,154],[4750,188],[6300,222],[7200,231],[7950,227],[8420,202],[8900,144],[9500,125]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:202,treadMm:7,pattern:"初期ラジアル溝"}},{id:"hpx",chassis:{wheelbase:2.252,yawRadius:.912,cornerGrip:1.089,brakeForce:11950},displacement:1996,year:1984,name:"HP-X",color:"#f1f0eb",body:"Honda・トリノ",note:"一体型のキャノピーを持つミッドシップ。短いギアを小気味よくつなごう。",plate:"11-84",drive:"MR",mass:1020,hp:268,idle:960,redline:8110,optimalRpm:7630,launchRpm:4620,gears:[3.41,2.13,1.56,1.19,.95],finalRatio:4.52,wheelRadius:.312,dragArea:.53,grip:1.02,spoolTime:.18,shiftTime:.28,torqueCurve:[[950,105],[2150,139],[3250,178],[4250,196],[5200,233],[6550,263],[7340,259],[7600,246],[8110,192],[8780,160]],stockTire:{name:"初期ラジアル",wetGrip:1,snowGrip:1,widthMm:203,treadMm:7,pattern:"初期ラジアル溝"}}],gp=[{id:"blitzen",chassis:{wheelbase:2.882,yawRadius:1.451,cornerGrip:.81,brakeForce:8900},displacement:21504,year:1909,name:"BLITZEN",color:"#efefde",body:"Benz・200 PS",note:"細く絞ったテールとむき出しの車輪。直線で伸びる記録挑戦車。",plate:"19-09",drive:"FR",mass:1250,hp:326,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.9,1.84,1],finalRatio:4.86,wheelRadius:.401,dragArea:.81,grip:.989,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,237],[1400,333],[2400,452],[3100,484],[3800,499],[4500,485],[5100,450],[5550,359],[6100,265]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:174,treadMm:7,pattern:"バイアス溝"}},{id:"s76",chassis:{wheelbase:2.882,yawRadius:1.532,cornerGrip:.781,brakeForce:9320},displacement:28353,year:1911,name:"S76",color:"#bf2e1a",body:"Fiat・トリノ",note:"背の高い赤いノーズに並ぶ排気管。低い回転から豪快に加速する。",plate:"19-11",drive:"FR",mass:1380,hp:368,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.26,1.91,1.33,1],finalRatio:4.94,wheelRadius:.419,dragArea:.81,grip:1.013,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,267],[1400,375],[2400,508],[3100,545],[3800,562],[4500,546],[5100,507],[5550,404],[6100,298]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:178,treadMm:7,pattern:"バイアス溝"}},{id:"t35",chassis:{wheelbase:2.552,yawRadius:1.09,cornerGrip:.937,brakeForce:7060},displacement:1991,year:1924,name:"TYPE 35",color:"#2886c3",body:"Bugatti・リヨン",note:"細身のボートテールと8本スポーク。軽さを生かして先行しよう。",plate:"19-24",drive:"FR",mass:763,hp:204,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.77,1.77,1.28,1],finalRatio:4.29,wheelRadius:.349,dragArea:.81,grip:1.061,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,148],[1400,208],[2400,282],[3100,302],[3800,312],[4500,303],[5100,281],[5550,224],[6100,165]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:165,treadMm:7,pattern:"バイアス溝"}},{id:"ssk",chassis:{wheelbase:2.882,yawRadius:1.441,cornerGrip:.859,brakeForce:12600},displacement:7065,year:1928,name:"SSK",color:"#d8d2c1",body:"Mercedes-Benz",note:"長いボンネットと短い車体。高いギアでも力強く路面を蹴る。",plate:"19-28",drive:"FR",mass:1510,hp:402,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[3.02,1.86,1.31,1],finalRatio:4.41,wheelRadius:.389,dragArea:.81,grip:1.043,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,292],[1400,409],[2400,555],[3100,595],[3800,614],[4500,596],[5100,554],[5550,442],[6100,325]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:180,treadMm:7,pattern:"バイアス溝"}},{id:"blower",chassis:{wheelbase:3.08,yawRadius:1.577,cornerGrip:.83,brakeForce:13400},displacement:4398,year:1929,name:"BLOWER",color:"#12614d",body:"Bentley・4½ L",note:"車体の先に突き出た過給機。大柄なボディを太いトルクで引っ張る。",plate:"19-29",drive:"FR",mass:1670,hp:459,idle:740,redline:5550,optimalRpm:5100,launchRpm:3030,gears:[2.98,1.88,1.29,1],finalRatio:4.62,wheelRadius:.408,dragArea:.81,grip:1.053,spoolTime:.17,shiftTime:.39,torqueCurve:[[700,333],[1400,467],[2400,634],[3100,679],[3800,701],[4500,681],[5100,632],[5550,504],[6100,372]],stockTire:{name:"バイアス競技タイヤ",wetGrip:1,snowGrip:1,widthMm:184,treadMm:7,pattern:"バイアス溝"}}],vp=[{id:"lumen",chassis:{wheelbase:2.55,yawRadius:.98,cornerGrip:1.174,brakeForce:15300},year:2027,name:"LUMEN GT",color:"#15ccb4",body:"軽量MR",note:"小さな車体に高回転ターボ。軽さを生かして中盤から引き離す。",plate:"35-06",drive:"MR",mass:1060,hp:483,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.5919,2.0295,1.5892,1.2444,.9744,.763],finalRatio:3.8,wheelRadius:.349,dragArea:.52,grip:1.216,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,162],[2100,255],[3200,367],[4300,470],[5350,512],[6600,499],[7550,454],[8050,371],[8600,238]],displacement:2496,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:265,treadMm:8,pattern:"純正左右非対称溝"}},{id:"altair",chassis:{wheelbase:2.75,yawRadius:1.282,cornerGrip:1.132,brakeForce:19100},year:2029,name:"ALTAIR V8",color:"#b71a45",body:"ロングノーズGT",note:"フロントに大排気量V8。長い3速でトルクを使い切ろう。",plate:"35-02",drive:"FR",mass:1445,hp:647,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.684,2.1764,1.7648,1.431,1.1604,.941,.763],finalRatio:3.6822,wheelRadius:.349,dragArea:.57,grip:1.257,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,349],[3200,500],[4300,638],[5350,692],[6600,672],[7550,610],[8050,498],[8600,318]],displacement:5242,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:278,treadMm:8,pattern:"純正左右非対称溝"}},{id:"astra",chassis:{wheelbase:2.86,yawRadius:1.106,cornerGrip:1.178,brakeForce:21e3},year:2031,name:"ASTRA X",color:"#dde3e8",body:"4WDプロトタイプ",note:"中央のキャノピーと左右のフェンダー。濡れた路面でも鋭く飛び出す。",plate:"35-03",drive:"4WD",mass:1425,hp:695,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.7553,2.2935,1.9091,1.5892,1.3229,1.1012,.9166,.763],finalRatio:3.5643999999999996,wheelRadius:.349,dragArea:.56,grip:1.15,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,245],[2100,382],[3200,546],[4300,694],[5350,750],[6600,726],[7550,656],[8050,535],[8600,341]],displacement:3998,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:281,treadMm:8,pattern:"純正左右非対称溝"}},{id:"halo",chassis:{wheelbase:2.75,yawRadius:1.067,cornerGrip:1.144,brakeForce:17200},year:2033,name:"HALO RS",color:"#ff771e",body:"リアエンジンGT",note:"リア荷重を生かす発進。短いギアで一気に吹け上がる。",plate:"35-04",drive:"RR",mass:1252,hp:618,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.4466,wheelRadius:.349,dragArea:.53,grip:1.214,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,223],[2100,347],[3200,494],[4300,625],[5350,673],[6600,648],[7550,584],[8050,475],[8600,303]],displacement:3596,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:275,treadMm:8,pattern:"純正左右非対称溝"}},{id:"zenith",chassis:{wheelbase:2.75,yawRadius:1.19,cornerGrip:1.203,brakeForce:22e3},year:2035,name:"ZENITH GT",color:"#5141b4",body:"ロングテールGT",note:"長いテールと大型ウイング。4輪で大出力を受け止める。",plate:"35-05",drive:"4WD",mass:1535,hp:825,idle:990,redline:8050,optimalRpm:7550,launchRpm:4560,gears:[3.31,2.812,2.3889,2.0295,1.7242,1.4648,1.2444,1.0572,.8981,.763],finalRatio:3.3287999999999998,wheelRadius:.349,dragArea:.564,grip:1.209,spoolTime:.235,shiftTime:.15,torqueCurve:[[990,305],[2100,472],[3200,670],[4300,844],[5350,907],[6600,870],[7550,781],[8050,635],[8600,403]],displacement:5994,stockTire:{name:"現代スポーツラジアル",wetGrip:1,snowGrip:1,widthMm:291,treadMm:8,pattern:"純正左右非対称溝"}}],bp=[{since:2010,minHp:550,hp:465,grip:1.05,shiftTime:.19},{since:2010,minHp:480,hp:400,grip:.98,shiftTime:.25},{since:2010,minHp:0,hp:335,grip:.92,shiftTime:.32},{since:2e3,minHp:0,hp:310,grip:.9,shiftTime:.34}],xp=[{name:"晴れ",grip:1,loss:.19,spin:.15,help:"乾いた路面。シフトの回転数を合わせよう。"},{name:"雨",grip:.8,loss:.25,spin:.23,help:"濡れた路面。空転が続くときは一度アクセルを戻そう。"},{name:"雪",grip:.62,loss:.3,spin:.31,help:"圧雪路。早めの変速でタイヤの空転を抑えよう。"}],_p={FF:{rear:.386,transfer:.21,rearTorque:0,mass:0,efficiency:.89,help:"前輪駆動。踏みすぎると前輪が軽くなる。"},FR:{rear:.53,transfer:.2,rearTorque:1,mass:0,efficiency:.89,help:"後輪駆動。後輪に荷重が乗ってから全開に。"},MR:{rear:.58,transfer:.18,rearTorque:1,mass:0,efficiency:.89,help:"ミッドシップ。後輪の荷重を生かして発進。"},RR:{rear:.633,transfer:.19,rearTorque:1,mass:0,efficiency:.89,help:"リアエンジン。重い後輪で路面をつかむ。"},"4WD":{rear:.49,transfer:.2,rearTorque:.56,mass:58,efficiency:.855,help:"四輪駆動。前後に駆動力を分け、雪でも強い。"}},Mp={engine:[{id:"stock",name:"純正ターボ",price:0,description:"立ち上がりが早い純正仕様",torque:1,spool:1,mass:0},{id:"sport",name:"スポーツターボ",price:28e3,description:"中回転域のトルクがアップ",torque:1.12,spool:1.08,mass:3},{id:"race",name:"大径タービン",price:54e3,description:"過給に時間がかかる高出力仕様",torque:1.25,spool:1.36,mass:7}],tires:[{id:"stock",name:"純正タイヤ",price:0,description:"車種・年代に応じた標準タイヤ",grip:1,wetGrip:1,snowGrip:1,widthMm:0,treadMm:0,pattern:"車種別純正パターン",mass:0},{id:"sport",name:"スポーツラジアル",price:18e3,description:"乾燥路で高いグリップ。雨雪では控えめ",grip:1.15,wetGrip:.98,snowGrip:.8,widthMm:225,treadMm:7,pattern:"左右非対称スポーツ溝",mass:1},{id:"wet",name:"ウェットタイヤ",price:22e3,description:"深い排水溝で雨天を重視",grip:1.04,wetGrip:1.16,snowGrip:.96,widthMm:225,treadMm:9,pattern:"排水縦溝",mass:2},{id:"snow",name:"スノータイヤ",price:2e4,description:"細幅と深溝で雪道の制御を重視",grip:.91,wetGrip:1.01,snowGrip:1.3,widthMm:185,treadMm:10,pattern:"細幅・深溝ブロック",mass:3},{id:"race",name:"ドライレースタイヤ",price:36e3,description:"幅広・浅溝で乾燥路の最大グリップ",grip:1.28,wetGrip:.76,snowGrip:.52,widthMm:275,treadMm:3,pattern:"セミスリック・浅溝",mass:3}],tireWidth:[{id:"stock",name:"銘柄の標準幅",widthMm:0,price:0},{id:"width-155",name:"155 mm",widthMm:155,price:0},{id:"width-165",name:"165 mm",widthMm:165,price:0},{id:"width-175",name:"175 mm",widthMm:175,price:0},{id:"width-185",name:"185 mm",widthMm:185,price:0},{id:"width-195",name:"195 mm",widthMm:195,price:0},{id:"width-205",name:"205 mm",widthMm:205,price:0},{id:"width-215",name:"215 mm",widthMm:215,price:0},{id:"width-225",name:"225 mm",widthMm:225,price:0},{id:"width-235",name:"235 mm",widthMm:235,price:0},{id:"width-245",name:"245 mm",widthMm:245,price:0},{id:"width-255",name:"255 mm",widthMm:255,price:0},{id:"width-265",name:"265 mm",widthMm:265,price:0},{id:"width-275",name:"275 mm",widthMm:275,price:0},{id:"width-285",name:"285 mm",widthMm:285,price:0},{id:"width-295",name:"295 mm",widthMm:295,price:0}],weight:[{id:"stock",name:"標準ボディ",price:0,description:"標準重量",mass:0},{id:"sport",name:"軽量内装",price:16e3,description:"シートと内張りを交換 −35 kg",mass:-35},{id:"race",name:"軽量パネル",price:44e3,description:"内装と外板を軽量化 −85 kg",mass:-85}],gearing:[{id:"stock",name:"純正ファイナル",price:0,description:"標準の最終減速比",ratio:1,shift:1,mass:0},{id:"short",name:"ショートファイナル",price:22e3,description:"低速での駆動力がアップ",ratio:1.1,shift:1,mass:0},{id:"long",name:"ロングファイナル",price:22e3,description:"ギアごとの速度域が伸びる",ratio:.92,shift:1,mass:0}],gearbox:[{id:"stock",name:"純正復帰",price:0,description:"車種ごとの標準ギア比に戻す"},{id:"gears-3",name:"3速ギアボックス",price:9e3,count:3},{id:"gears-4",name:"4速ギアボックス",price:12e3,count:4},{id:"gears-5",name:"5速ギアボックス",price:16e3,count:5},{id:"gears-6",name:"6速ギアボックス",price:21e3,count:6},{id:"gears-7",name:"7速ギアボックス",price:27e3,count:7},{id:"gears-8",name:"8速ギアボックス",price:34e3,count:8},{id:"gears-9",name:"9速ギアボックス",price:42e3,count:9},{id:"gears-10",name:"10速ギアボックス",price:51e3,count:10}]},Vn={player:fp,rival:up,extraCars:pp,showCars:mp,historicCars:gp,futureCars:vp,rivalSetups:bp,weather:xp,drives:_p,parts:Mp},pr=Vn.weather,yp=Vn.drives,vi=Vn.player,lr=Vn.rival,Po=Vn.futureCars,mr=[...Vn.showCars].sort((n,t)=>n.year-t.year),ma=Vn.historicCars,tf=[vi,...Vn.extraCars],Gi=[...tf,...mr,...ma,...Po],Ln=n=>Gi.find(t=>t.id===n)??vi,$e=Vn.parts,Qh=vi.optimalRpm,wp=vi.redline,ih={engine:"stock",tires:"stock",tireWidth:"stock",gearing:"stock",gearbox:"stock",weight:"stock"},Hr={beginner:{name:"初級",description:"アクセルとシフトアップで走行。クラッチは自動。"},intermediate:{name:"中級",description:"発進は手動クラッチ。走行中の変速は自動クラッチ。"},expert:{name:"上級",description:"発進も変速も手動。半クラッチとアクセルで駆動力を調整。"}},Pn=(n,t,e)=>Math.max(t,Math.min(e,n)),Ko=n=>Number.isFinite(n)?Pn(n,0,1):0,Ar=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),Kl=60/(2*Math.PI);function Io(n){return n.mass/n.hp}const Do=n=>Vn.drives[n.drive];function ef(n,t){const e=Pn((t/n.redline-.59)/.37,0,1),i=1+Pn(Math.log2(n.displacement/2e3)*.069,-.074,.114)*e*e,s=n.torqueCurve;for(let r=1;r<s.length;r++){const[a,o]=s[r-1],[l,c]=s[r];if(t<=l)return i*(o+(c-o)*Pn((t-a)/(l-a),0,1))}return i*s[s.length-1][1]}function nf(n){return Math.round(Math.max(...n.torqueCurve.map(([t])=>Math.min(ef(n,t),n.hp*745.7*Kl/t))))}function pi(n,t=vi){const e=$e.weight.find(m=>m.id===n.weight)??$e.weight[0],i=$e.engine.find(m=>m.id===n.engine)??$e.engine[0],s=$e.tires.find(m=>m.id===n.tires)??$e.tires[0],r=$e.gearing.find(m=>m.id===n.gearing)??$e.gearing[0],a=$e.gearbox.find(m=>m.id===n.gearbox)??$e.gearbox[0],o=s.id==="stock"?t.stockTire:s,c=$e.tireWidth.find(m=>m.id===n.tireWidth)?.widthMm||o.widthMm,{wetGrip:h,snowGrip:d,treadMm:f,pattern:u}=o,v="count"in a?a.count:0,g=v?Array.from({length:v},(m,p)=>{const M=p/(v-1);return t.gears[0]*Math.pow(t.gears[t.gears.length-1]/t.gears[0],M)}):t.gears;return{...t,mass:t.mass+Do(t).mass+e.mass+i.mass+s.mass+r.mass,hp:t.hp*i.torque,torqueCurve:t.torqueCurve.map(([m,p])=>[m,p*i.torque]),spoolTime:t.spoolTime*i.spool,grip:t.grip*s.grip,tireWeatherGrip:{wetGrip:h,snowGrip:d},tireGeometry:{widthMm:c,treadMm:f,pattern:u},gears:g,finalRatio:t.finalRatio*r.ratio,shiftTime:t.shiftTime*r.shift}}function gr(n,t=Vn.weather[0]){const e=t.name==="雨",i=t.name==="雪",s=e?n.tireWeatherGrip?.wetGrip??n.stockTire.wetGrip:i?n.tireWeatherGrip?.snowGrip??n.stockTire.snowGrip:1,r=n.tireGeometry?.widthMm??n.stockTire.widthMm,a=n.tireGeometry?.treadMm??n.stockTire.treadMm;if(e){const o=Pn(.78+a*.035,.8,1.12),l=Pn(1.08-(r-220)*.0012,.88,1.12);return s*o*l}if(i){const o=Pn(Math.sqrt(220/r),.84,1.16),l=Pn(.8+a*.03,.85,1.12);return s*o*l}return Math.sqrt(Pn(r,155,295)/n.stockTire.widthMm)}class Jl{constructor(t,e=Vn.weather[0]){P(this,"spec");P(this,"surface");P(this,"distance",0);P(this,"speed",0);P(this,"gear",1);P(this,"rpm");P(this,"accel",0);P(this,"boost",0);P(this,"slip",0);P(this,"shifting",0);P(this,"stalled",!1);P(this,"finishTime",null);P(this,"sprint",null);P(this,"trapSpeed",0);P(this,"loadShift",0);P(this,"traction");P(this,"launchRpm",0);P(this,"launchSlip",0);P(this,"launchClock",0);P(this,"reaction",null);P(this,"shiftGrades",[]);P(this,"pendingGear",1);P(this,"launchEngagement",0);P(this,"rpmAtShift",0);P(this,"revCut",0);P(this,"moving",!1);this.spec=t,this.surface=e,this.rpm=t.idle,this.traction=9.81*t.grip*e.grip*gr(t,e)*t.mass*(1265/t.mass)**.275}update(t,e,i,s,r,a,o,l){const c=this.spec,h=Ko(e.throttle),d=Ko(e.clutch),f=i==="expert",u=i!=="beginner",v=h**1.2,g=(kt,de)=>o.push({type:kt,car:a,grade:de});if(this.stalled&&d>.85&&h>.2&&(this.stalled=!1,this.rpm=c.idle,g("restart")),s&&this.shifting<=0&&e.shift){const kt=this.gear+e.shift;if(kt>=1&&kt<=c.gears.length&&(e.shift>0||u||l)){const de=this.rpm-c.optimalRpm,O=this.coupledRpm()*c.gears[kt-1]/c.gears[this.gear-1],se=this.rpm>=c.redline+45||O>c.redline+45?"OVERREV":de<-850?"EARLY":Math.abs(de)<=380?"PERFECT":"GOOD";f&&(d<.79||this.stalled)?(this.pendingGear=this.gear,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*1.55,this.shiftGrades.push("MISS"),g("miss","MISS")):(this.pendingGear=kt,this.rpmAtShift=this.rpm,this.shifting=c.shiftTime*(se==="PERFECT"?.89:se==="OVERREV"?1.7:1),this.shiftGrades.push(se),g("shift",se))}}let m=v;this.shifting>0&&(this.shifting=Math.max(0,this.shifting-t),f||(m*=.08),this.shifting===0&&(this.gear=this.pendingGear,f||(this.rpm=Math.min(this.rpmAtShift,this.coupledRpm()))));const p=this.stalled?0:m*Pn((this.rpm-1700)/2550,0,1);this.boost=Ar(this.boost,p,1/c.spoolTime,t);let M=0;s&&this.shifting===0&&(f||u&&!this.moving?M=1-d:u?M=1:(this.launchEngagement=Ar(this.launchEngagement,h>.015||this.moving?1:0,5.8,t),M=this.launchEngagement));const y=this.coupledRpm(),_=f||u?c.redline+600:c.launchRpm,E=c.idle+(_-c.idle)*m,R=f?c.idle*(M>.92?.55:1):c.idle+((u?2350:c.launchRpm*.84)-c.idle)*m,A=Math.max(y*(1+this.slip*this.surface.spin),R),S=Math.min(c.redline+1050,E+(A-E)*M);this.rpm=this.stalled?0:Ar(this.rpm,S,8,t),f&&M>.89&&!this.stalled&&this.rpm<c.idle*.78&&(this.stalled=!0,this.rpm=0,g("stall")),this.rpm>=c.redline+45&&(this.revCut===0&&g("overrev"),this.revCut=.1),this.revCut=this.rpm<c.redline-180?0:Math.max(0,this.revCut-t);const x=Math.max(this.rpm,c.idle),b=this.stalled?0:ef(c,x)*(.66+.34*this.boost)*(this.revCut>0?0:1)*m,w=Math.min(b,c.hp*745.7/(x/Kl)),L=c.gears[this.gear-1]*c.finalRatio,T=Do(c),C=w*L*M*T.efficiency/c.wheelRadius;this.loadShift=Ar(this.loadShift,Pn(this.accel/9.81*T.transfer,-.09,.18),15,t);const I=T.rear+this.loadShift,k=l?1/Math.hypot(1,l.grade):1,z=l?Pn(Math.abs(l.lateral)/(this.traction/c.mass*c.chassis.cornerGrip*k),0,.995):0,N=this.traction*k*Math.sqrt(1-z*z),W=T.rearTorque;let Y=N*(W===1?I:1-I);if(W>0&&W<1){const kt=(1-I)/(1-W),de=I/W;Y=N*(.64+.36*Math.min(kt,de))*.924}const lt=Pn((C/Y-1)*1.8,0,1);this.slip=Ar(this.slip,lt,17,t);const ut=Math.min(C,Y)*(1-this.slip*this.surface.loss),ft=Math.max(0,y-c.redline-160),Ct=(h<.02?260:0)+Math.min(2700,ft*1.4),K=(this.stalled?450:Ct)*M,H=.5*1.225*c.dragArea*this.speed**2,et=c.mass*9.81*.014*k,ot=l?c.mass*9.81*l.grade*k:0,Et=l?Math.min(N,c.chassis.brakeForce*Ko(l.brake)):0,yt=this.speed;if(this.speed=Math.max(0,this.speed+(ut-H-et-K-Et-ot)/c.mass*t),this.accel=(this.speed-yt)/t,s){const kt=16.666666666666668;this.sprint===null&&this.speed>=kt&&yt<kt&&(this.sprint=r-t+t*(kt-yt)/(this.speed-yt)),this.distance+=(yt+this.speed)*.5*t,this.moving||(this.moving=this.speed>7),this.reaction===null&&this.speed>.2&&(this.reaction=Math.max(0,r-t+t*Pn((.2-yt)/(this.speed-yt),0,1)),this.launchRpm=this.rpm),this.reaction!==null&&this.launchClock<.85&&(this.launchClock+=t,this.launchSlip=Math.max(this.launchSlip,this.slip))}}coupledRpm(){return this.speed/this.spec.wheelRadius*this.spec.gears[this.gear-1]*this.spec.finalRatio*Kl}}const fe={...Zd,drives:yp,weather:pr},t0=400,e0={throttle:0,clutch:0,shift:0},Sp=(n,t,e)=>Math.max(t,Math.min(e,n));function Tp(n){const t=Vn.rivalSetups.find(r=>n.year>=r.since&&n.hp>=r.minHp);if(!t)return lr;const{hp:e,grip:i,shiftTime:s}=t;return{...lr,hp:e,grip:i,shiftTime:s,torqueCurve:lr.torqueCurve.map(([r,a])=>[r,a*e/lr.hp])}}class sh{constructor(t="beginner",e=ih,i=vi.id,s={venue:0,weather:0}){P(this,"mode");P(this,"conditions");P(this,"phase","staged");P(this,"time",-3);P(this,"player");P(this,"rival");P(this,"result",null);P(this,"events",[]);this.mode=t,this.conditions=s;const r=Ln(i),a=fe.weather[s.weather];this.player=new Jl(pi(e,r),a);const o=s.rival?Ln(s.rival):Tp(r),l=s.power??1;this.rival=new Jl({...pi({},o),hp:o.hp*l,torqueCurve:o.torqueCurve.map(([c,h])=>[c,h*l])},a)}start(){this.phase==="staged"&&(this.phase="countdown")}step(t,e=e0){if(this.events=[],!Number.isFinite(t)||t<=0)return;if(this.phase==="staged"){this.player.update(t,e,this.mode,!1,this.time,"player",this.events);return}this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,this.time),this.phase="racing",this.events.push({type:"green",car:"player"}));const i=this.phase!=="countdown",s={throttle:this.time<.25?.9:1,clutch:0,shift:this.rival.rpm>=this.rival.spec.optimalRpm?1:0},r=[{id:"player",state:this.player,input:e,mode:this.mode},{id:"rival",state:this.rival,input:s,mode:"beginner"}];for(const a of r){const{state:o}=a,l=o.distance,c=o.speed;if(o.update(t,o.finishTime===null?a.input:{...e0,clutch:1},a.mode,i&&(a.id==="player"||this.time>=.25),this.time,a.id,this.events),o.finishTime===null&&o.distance>=t0){const h=Sp((t0-l)/(o.distance-l),0,1);o.finishTime=this.time-t+t*h,o.trapSpeed=c+(o.speed-c)*h,this.events.push({type:"finish",car:a.id})}}if(this.player.finishTime!==null&&this.result===null){const{finishTime:a,trapSpeed:o,reaction:l,launchRpm:c,launchSlip:h,shiftGrades:d}=this.player,f=this.rival.finishTime,u=f===null||a<=f,v=(l??1/0)<=.28&&c>=this.player.spec.launchRpm*.79&&h<.61?"PERFECT":(l??1/0)<=.55&&c>=2100&&h<.87?"GOOD":"POOR";let g="発進と変速のタイミングをそろえて、自己ベストを狙おう。";d.length?this.conditions.weather&&h>.68?g=this.player.surface.help:h>=.61&&this.mode!=="beginner"?g="半クラッチとアクセルで空転を抑えると、発進が安定する。":(l??1/0)>.55?g="青信号に合わせて発進しよう。":c<2600?g="カウント中に回転を上げてから発進すると加速しやすい。":d.includes("MISS")?g="クラッチを奥まで踏んでからギアを入れよう。":d.includes("OVERREV")?g="回転を上げすぎています。赤いゾーンに入る前にシフトアップ。":d.includes("EARLY")?g="変速が早めです。水色の目印まで回転を上げてからシフトアップ。":d.includes("GOOD")&&(g="シフトはあと一歩。"+this.player.spec.optimalRpm.toLocaleString("ja-JP")+" RPM の前後で PERFECT を狙おう。"):g="回転計が水色の目印に届いたらシフトアップ。1速のままでは加速が止まります。",this.result={victory:u,finishTime:a,sprint:this.player.sprint,trapSpeed:o,reaction:l,launchGrade:v,shiftGrades:[...d],prize:u?18e3:6500,advice:g,rivalTime:f},this.phase="finished"}else this.result&&this.result.rivalTime===null&&(this.result.rivalTime=this.rival.finishTime)}}const _o={ink:"漫画",latin:"英字",off:"OFF"},sf=Object.keys($e),n0="nr400-profile-v1",i0="nr400-story-v1",rh="nr400-active-slot-v1",ko=3,rf={best:{},car:vi.id,builds:{},cash:0,chapter:0,roadChapter:0,rallyChapter:0,collection:[fe.starter],venue:0,weather:0,owned:[],tuning:{...ih},mode:"beginner",muted:!1,night:!0,roadView:"chase",dragCabin:!1,quality:"auto",lettering:"ink"};function af(n){return n===1?n0:`${n0}-slot-${n}`}function of(n){return n===1?i0:`${i0}-slot-${n}`}function ea(n){try{return localStorage.getItem(n)}catch{return null}}function so(n,t){try{return localStorage.setItem(n,t),!0}catch{return!1}}function Ql(n){const t=n&&typeof n=="object"?n:{},e={...ih};for(const i of sf){const s=t[i];typeof s=="string"&&$e[i].some(r=>r.id===s)&&(e[i]=s)}return e}function s0(n,t){const e=structuredClone(rf);t&&(e.car=fe.starter);try{const i=JSON.parse(ea(n)??"null");if(!i||!Object.hasOwn(Hr,i.mode)||!Array.isArray(i.owned)||!Number.isFinite(i.cash)||!i.best||typeof i.best!="object")return e;const s={...e,...i};typeof s.night!="boolean"&&(s.night=e.night),["chase","bonnet","cockpit","wide"].includes(s.roadView)||(s.roadView=e.roadView),typeof s.dragCabin!="boolean"&&(s.dragCabin=!1),Object.hasOwn(_o,s.lettering)||(s.lettering=e.lettering),s.tuning=Ql(i.tuning),Gi.some(a=>a.id===s.car)||(s.car=e.car);const r=i.builds&&typeof i.builds=="object"&&!Array.isArray(i.builds)?i.builds:{};return s.builds=Object.fromEntries(Object.entries(r).map(([a,o])=>[a,Ql(o)])),s.chapter=Number.isFinite(i.chapter)?Math.max(0,Math.floor(i.chapter)):0,s.roadChapter=Number.isFinite(i.roadChapter)?Math.max(0,Math.floor(i.roadChapter)):0,s.rallyChapter=Number.isFinite(i.rallyChapter)?Math.max(0,Math.floor(i.rallyChapter)):0,s.collection=Array.isArray(i.collection)?i.collection.filter(a=>typeof a=="string"):[fe.starter],s.owned=i.owned.filter(a=>typeof a=="string"),s.best=i.best,s.cash=Math.max(0,i.cash),s}catch{return e}}function Ep(n){const t=af(n),e=of(n);return{free:s0(t,!1),story:s0(e,!0),used:ea(t)!==null||ea(e)!==null}}const ri=Array.from({length:ko},(n,t)=>Ep(t+1));let Vr=Number(ea(rh)??1);(!Number.isInteger(Vr)||Vr<1||Vr>ko)&&(Vr=1);let qe=Vr,Kt=!1;function na(n){Kt=qt&&n,jn=void 0}const r0=new Map;function lf(n,t){const e=oh(Q.car+"-"+n),i=r0.get(e)??null;return r0.set(e,t),i}let qt=ea("nr400-play")==="story",Q=qt?ri[qe-1].story:ri[qe-1].free;const cf=()=>ri[qe-1].story.chapter,ah=()=>ri[qe-1].story.rallyChapter,hf=()=>ri[qe-1].story.roadChapter;function oh(n){return qe===1?n:`${n}-slot-${qe}`}function a0(n){const t=Number.isInteger(n)&&n>=1&&n<=ko?ri[n-1]:void 0,e=t?.story??rf;return{used:t?.used??!1,chapter:e.chapter,roadChapter:e.roadChapter,cash:e.cash,car:e.car,count:e.collection.length}}function Rp(n){!Number.isInteger(n)||n<1||n>ko||(Kt=!1,qe=n,Q=qt?ri[n-1].story:ri[n-1].free,jn=void 0,so(rh,String(n)))}const rs=n=>fe.prices[n],Fi=n=>!qt||Q.collection.includes(n),zn=()=>qt?fe.stages[Q.chapter]:void 0,Rs=()=>zn()??{weather:Q.weather,venue:Q.venue};function Es(n=Q.car){const t=zn()?.group;return!t||t==="any"?!0:t==="starter"?n===fe.starter:t==="bought"?n!==fe.starter:t==="classic"?ma.some(e=>e.id===n):t==="show"?mr.some(e=>e.id===n):Math.floor((Gi.find(e=>e.id===n)?.year??0)/10)*10===Number(t)&&!mr.some(e=>e.id===n)}function Uo(n){if(Kt=!1,n===qt)return;const t=Q;qt=n,Q=n?ri[qe-1].story:ri[qe-1].free,Q.muted=t.muted,Q.mode=t.mode,Q.night=t.night,Q.roadView=t.roadView,Q.dragCabin=t.dragCabin,Q.quality=t.quality,Q.lettering=t.lettering,jn=void 0,bn()}function Ap(n){const t=rs(n);return!qt||Fi(n)||!t||Q.cash<t?!1:(Q.cash-=t,Q.collection.push(n),ch(n),!0)}let jn;function bn(){const n=qt?of(qe):af(qe),t=so(n,JSON.stringify(Q));return t&&(ri[qe-1].used=!0),so("nr400-play",qt?"story":"free"),so(rh,String(qe)),t}function No(n=Q.car){return Q.best[df(n)]??null}function df(n){const t=n===vi.id?Q.mode:n+"-"+Q.mode;return Rs().weather?t+"-w"+Rs().weather:t}function Mo(n){return n===Q.car?Q.tuning:Ql(Q.builds[n])}const Cp=[vi.id,"anzu","hakurei"];function lh(){const n=ri[qe-1].free,t=Array.isArray(n.practiceCars)?n.practiceCars:[],e=[...new Set([...t,...Cp])].filter(i=>Gi.some(s=>s.id===i)).slice(0,3);if(!e.includes(n.car)){const i=Gi.find(r=>r.id===n.car)?.drive,s=e.findIndex(r=>Gi.find(a=>a.id===r)?.drive===i);e[Math.max(0,s)]=n.car}return e}function Lp(n,t){if(qt||!Number.isInteger(n)||n<0||n>2||!Gi.some(s=>s.id===t))return;const e=lh(),i=e.indexOf(t);i!==-1&&(e[i]=e[n]),e[n]=t,Q.practiceCars=e,e.includes(Q.car)?bn():ff(t)}function ch(n){if(!(!Fi(n)||!Gi.some(t=>t.id===n))){if(!qt){const t=lh();t.includes(n)||(t[t.indexOf(Q.car)]=n),Q.practiceCars=t}ff(n)}}function ff(n){Q.builds[Q.car]={...Q.tuning},Q.tuning={...Mo(n)},Q.car=n,bn()}function Pp(n){if(Kt){n.prize=0;const{venue:i,weather:s}=Rs();return{best:lf(["drag",Q.mode,i,s].join("-"),n.finishTime),saved:!0}}const t=No();(!t||n.finishTime<t)&&(Q.best[df(Q.car)]=n.finishTime),jn=void 0;const e=zn();return e&&n.victory&&Es()&&(jn=e,Q.chapter++,n.prize+=e.bonus),qt||(n.prize=0),Q.cash+=n.prize,{best:t,saved:bn()}}function uf(n,t){return!qt||t==="stock"||Q.owned.includes(n+"/"+t)}function Jo(n,t){const e=$e[n].find(i=>i.id===t);if(e){if(qt&&e.price>0&&!uf(n,t)){if(e.price>Q.cash)return;Q.cash-=e.price,Q.owned.push(n+"/"+t)}Q.tuning[n]=t,bn()}}const As={drag:cf,road:hf,rally:ah},pf=n=>String(n).padStart(2,"0"),Ip=Object.keys(dn),ia=n=>Math.min(dn[n].pages.length*3,As[n]()*3+2)-1,mf=n=>oh("nr400-manga-v1-"+n),gf=new Map;function Dp(n){const t=mf(n),e=gf.get(t)??kp(t),i=As[n](),s=ia(n),[r,a]=e.split("/").map(Number),o=Math.min(s,i*3);return r===i&&Number.isInteger(a)&&(a===-1||a>=Math.max(0,o-1)&&a<=s)?a:i>0&&r===i-1?Math.min(s,3*i-1):o}function kp(n){try{return localStorage.getItem(n)??"new"}catch{return"new"}}function hh(n,t){const e=mf(n),i=As[n]()+"/"+t;gf.set(e,i);try{localStorage.setItem(e,i)}catch{}}const we=document.createElement("dialog");we.id="comic";we.setAttribute("aria-label","NIGHT RUN 漫画");we.innerHTML=`<section class="inkBook">
 <header><button id="comicIndex" aria-label="目次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>目次</button>
 <button id="toPaper" hidden>読書に戻る</button><div id="comicTitle"></div><button id="comicSkip"></button></header>
 <div id="leaves" aria-live="polite" aria-atomic="true" tabindex="-1"></div>
 <footer><button id="comicNext"></button><div id="comicCount"></div><button id="comicPrev">前へ <b>→</b></button></footer>
 <section id="contents" hidden></section>
 </section>`;document.body.append(we);const We=n=>we.querySelector(n),Je=We("#leaves"),mi=We("#contents"),Fo=We("#comicNext"),ds=We("#comicPrev"),ga=We("#comicSkip"),Up=matchMedia("(prefers-reduced-motion: reduce)");let Qe="drag",Cn=0,Jn=!1,va=0,ro="drag",Sr=!1,Bn,ao;const Np=()=>!Up.matches&&typeof Je.animate=="function";function hr(n){const{sheet:t,index:e}=jd.get(n);return`<div class="inkFrame"><img alt="" draggable="false" src="${sp[t]}" style="--x:${-(e%3+.5)*100/3}%;--y:${-(Math.floor(e/3)+.5)*100/3}%"></div>`}function dh(n,t){const e=dn[Qe],i=Math.floor(n/3),s=n%3,[r,a,o,l,c]=t??e.pages[i][s],h=document.createElement("article");h.className="leaf layout-"+s,h.dataset.episode=String(i+1),h.dataset.page=String(s+1),h.dataset.route=Qe,h.dataset.scene=r;const d=!t&&s===0?rp[r]:void 0;return h.innerHTML=`
  <div class="inkScene">${hr(r)}<p class="narration">${a}</p></div>
  <div class="inkVoice">${hr(o)}<div class="voice"><strong>${l}</strong><p>${c}</p></div></div>
  ${d?'<div class="inset">'+hr(d)+"</div>":""}
  ${s===2&&i===e.pages.length-1?'<span class="finalSeal">完</span>':""}`,h}function vf(){const n=Math.floor(Cn/3);if(n>=As[Qe]())return;const t=Qd(Qe,n);Sr=!0,Bn=void 0,mi.hidden=!0,we.classList.remove("contentsOpen"),we.dataset.mode="memory",We("#toPaper").hidden=!0,We("#comicTitle").innerHTML="<span>"+dn[Qe].name+"</span><em>第"+(n+1)+"章　番外</em><h2>"+t[3]+"の本音</h2>",ga.textContent="閉じる　×",ds.disabled=!1,ds.innerHTML="本編へ <b>→</b>",Fo.innerHTML="<b>←</b> 目次へ",We("#comicCount").innerHTML="<strong>"+dn[Qe].stages[n].title+"</strong>";const e=dh(Cn+1,t);e.dataset.subject="memory",fh(e,0)}function sa(n=0){Sr=!1,ds.innerHTML="前へ <b>→</b>",Bn=void 0,mi.hidden=!0,We("#toPaper").hidden=!0,we.classList.remove("contentsOpen");const t=dn[Qe],e=Math.floor(Cn/3),i=Cn%3,s=ia(Qe),r=Cn===s,a=i===2,o="第"+(e+1)+"章";We("#comicTitle").innerHTML=`<span>${t.name}</span><em>${a?"第"+(e+1)+"章　結末":o}</em><h2>${t.stages[e].title}</h2>`,ga.textContent=Jn?"スキップ　»":"閉じる　×",ds.disabled=Cn<=va,Fo.innerHTML=r?(Jn?"章の確認へ":"目次に戻る")+"　»":"<b>←</b> "+(a?"次の章":"次のページ"),We("#comicCount").innerHTML=`<div class="inkPages">${[0,1,2].map(l=>'<i class="'+(i===l?"reading":e*3+l>s?"sealed":"")+'"></i>').join("")}<span>${pf(i+1)} / 03</span></div><small>${r&&!a?"クリアで結末が開きます":a?"章クリア":"左をタップ ・ 右へスワイプ"}</small>`,fh(dh(Cn),n),Jn&&hh(Qe,Cn),we.dataset.mode=Jn?"story":"archive"}function fh(n,t){ao?.cancel(),Je.querySelectorAll(".turning").forEach(i=>i.remove());const e=Je.firstElementChild;if(Je.replaceChildren(n),e&&t&&Np()){const i=t>0?e:n;Je.replaceChildren(t>0?n:e,i),e.classList.add("turning"),e.setAttribute("aria-hidden","true"),ao=i.animate([{transform:"perspective(3650px) rotateY(0deg)",filter:"brightness(1)",boxShadow:"0 0 0 #0000"},{transform:"perspective(3650px) rotateY(-37deg)",filter:"brightness(.88)",boxShadow:"-26px 3px 26px #08081088",offset:.48},{transform:"perspective(3650px) rotateY(-90deg)",filter:"brightness(.5)",boxShadow:"-8px 0 24px #08081077"}],{duration:355,easing:"cubic-bezier(.45,0,.18,1)",direction:t>0?"normal":"reverse",fill:"both"}),ao.onfinish=()=>{e.remove(),i.getAnimations().forEach(s=>s.cancel())}}}let ei;function bf(n,t,e){const i=document.createElement("button");i.className="talkButton",i.setAttribute("aria-haspopup","dialog"),i.innerHTML=hr(t.opening[2])+"<span><small>レース後の漫画</small>"+t.opening[3]+'と話す</span><b aria-hidden="true">›</b>';const s=document.createElement("div");s.className="reviewStrip",n.replaceWith(s),s.append(i,n),i.onclick=r=>{r.stopPropagation(),!we.open&&(ei={talk:t,subject:"opening",proceed:e},Qe=t.route,Jn=!1,we.classList.remove("contentsOpen"),mi.hidden=!0,We("#toPaper").hidden=!0,We("#comicIndex").hidden=!0,we.dataset.mode="talk",ga.textContent="結果に戻る　×",ds.disabled=!1,tc("opening"),we.showModal(),Je.focus({preventScroll:!0}))}}function tc(n,t=0){if(!ei)return;Bn=void 0,ei.subject=n;const{talk:e}=ei,i=n==="opening",s=dh(e.chapter*3+(i?0:1),e[n]);s.dataset.subject=n;const r={retry:"リトライ",pick:"車を選ぶ",ending:"結末を読む"}[e.action],a=e.opening[3];We("#comicTitle").innerHTML="<span>"+dn[Qe].name+"</span><em>第"+(e.chapter+1)+"章　走行後</em><h2>"+a+"と話す</h2>",we.dataset.subject=n,We("#comicCount").innerHTML=i?"<strong>何を聞く？</strong><small>どちらも選べます</small>":"<strong>"+(n==="driving"?"走りのコツ":a+"の本音")+"</strong><small>02　/　02</small>",Fo.innerHTML=i?"<b>←</b> 走りのコツ":r+"　›",ds.innerHTML=i?"本音を聞く <b>→</b>":"質問に戻る <b>→</b>",fh(s,t),we.open&&Je.focus({preventScroll:!0})}function xf(n,t=!1){if(!ei)return;if(ei.subject==="opening")return tc(n>0?"driving":"memory",1);if(n<0)return tc("opening",-1);const e=ei.proceed;Oo(),t&&e()}function Oo(){Bn=void 0,Jn&&hh(Qe,-1),ao?.cancel(),ei&&(ei=void 0,We("#comicIndex").hidden=!1,ds.innerHTML="前へ <b>→</b>",delete we.dataset.subject,delete we.dataset.mode),Sr=!1,we.close(),Je.replaceChildren(),mi.replaceChildren()}function vr(n){if(!(!we.open||!mi.hidden)){if(ei)return xf(n);if(Sr)return n>0?ra(Qe):sa(-1);if(Cn+n>ia(Qe)){Jn?Oo():ra(Qe);return}Cn+n<va||(Cn+=n,sa(n))}}function ra(n){Bn=void 0,ro=n,we.classList.add("contentsOpen"),mi.hidden=!1;const t=As[n]();We("#toPaper").hidden=!Je.childElementCount,ga.textContent=Jn?"スキップ　»":"閉じる　×",We("#comicTitle").innerHTML="<span>NIGHT RUN</span><h2>漫画を読む</h2>",mi.innerHTML=`<nav>${Ip.map(e=>`<button data-book="${e}" aria-pressed="${n===e}">${dn[e].name}</button>`).join("")}</nav>
 <div class="shelf">${dn[n].stages.map((e,i)=>{if(i<t)return`<div class="collected"><button data-read="${i}">${hr(dn[n].pages[i][0][0])}<div><small>第${i+1}章　全3ページ</small><b>${e.title}</b></div></button><button data-memory="${i}" aria-label="第${i+1}章　${e.driver}の本音"><small>番外</small><b>${e.driver}の本音 ›</b></button></div>`;const s=i===t;return`<button data-read="${i}" ${s?"":"disabled"}>${s?hr(dn[n].pages[i][0][0]):'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'}<div><small>第${i+1}章</small><b>${e.title}</b></div><span>${s?"前半を読む":"未開放"}</span></button>`}).join("")}</div>
 <p>セーブ ${pf(qe)}　／　 ${t===dn[n].stages.length?"全章クリア。番外から本音を読み返せます。":"クリアで結末・番外・次の章が開きます。"}</p>`,mi.scrollTop=0,We("[data-book][aria-pressed=true]").focus({preventScroll:!0})}mi.onclick=n=>{const t=n.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.book)ra(t.dataset.book);else if(t.dataset.read!==void 0||t.dataset.memory!==void 0){const e=t.dataset.memory!==void 0,i=Number(t.dataset.memory??t.dataset.read)*3;if(e&&i+2>ia(ro)||i>ia(ro))return;Jn&&hh(Qe,-1),Jn=!1,Qe=ro,va=0,Cn=i,e?vf():sa(),Je.focus({preventScroll:!0})}}};function uh(){!mi.hidden&&Je.childElementCount?(Sr?vf():sa(),Je.focus({preventScroll:!0})):Oo()}Fo.onclick=()=>ei?xf(1,!0):vr(1);ds.onclick=()=>vr(-1);We("#toPaper").onclick=uh;ga.onclick=Oo;We("#comicIndex").onclick=()=>ra(Qe);we.oncancel=n=>{n.preventDefault(),uh()};Je.onpointerdown=n=>{Bn||!n.isPrimary||n.button!==0||(Bn={id:n.pointerId,x:n.clientX,y:n.clientY},Je.setPointerCapture(n.pointerId))};Je.onlostpointercapture=Je.onpointercancel=n=>{Bn?.id===n.pointerId&&(Bn=void 0)};Je.onpointerup=n=>{if(Bn?.id!==n.pointerId)return;const t=n.clientX-Bn.x,e=n.clientY-Bn.y;if(Bn=void 0,!(Math.abs(e)>Math.max(18,Math.abs(t)))){if(Math.abs(t)>32)vr(t>0?1:-1);else if(Math.abs(t)<14){const i=Je.getBoundingClientRect();vr((ei||Sr||Cn>va)&&n.clientX-i.left>i.width*.67?-1:1)}}};window.addEventListener("keydown",n=>{if(!(!we.open||n.ctrlKey||n.metaKey||n.altKey)&&(n.stopImmediatePropagation(),n.code!=="Tab")){if(n.code==="Escape"){n.preventDefault(),n.repeat||uh();return}mi.hidden&&((n.code==="Space"||n.code==="Enter")&&n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible")||(n.preventDefault(),!n.repeat&&(["ArrowLeft","Enter","Space","PageDown"].includes(n.code)&&vr(1),["ArrowRight","PageUp"].includes(n.code)&&vr(-1))))}},!0);function yo(n,t=!1){if(we.open)return;const e=t?Math.min(As[n](),dn[n].pages.length-1)*3:Dp(n);e<0||(Qe=n,va=t?0:Math.max(0,Math.min(e,As[n]()*3)),Cn=e,Jn=!t,sa(),we.showModal(),Je.focus({preventScroll:!0}))}function Fp(){we.open||(Jn=!1,ra("drag"),we.showModal())}function _f(){return we.open}const Op={title:"Nissan SKYLINE 2000TURBO RS-X (R30) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_front.JPG",sha256:"e013720883b3e64d6c862b4c0a3491dec9b5593602d71a8580f8e2d2d6725887"},zp={title:"Nissan SKYLINE 2000TURBO RS-X (R30) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_2000TURBO_RS-X_(R30)_rear.JPG",sha256:"9111585fcb3e11b346e321a59aa4b3e924e553f3159a376adf52078b5514d533"},Bp={title:"1989-1991 Nissan Skyline GT-R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1989-1991_Nissan_Skyline_GT-R_rear.jpg",sha256:"850e261a640ce7c5284a3b5de2289dc97464c3540e59f41b7f1f22cde3f3e34b"},Gp={title:"1990 Nissan Skyline GT-R front left.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1990_Nissan_Skyline_GT-R_front_left.jpg",sha256:"5f4a495448270327304ec48aa808f570e69144de294a5377c4ec8b484908091c"},Hp={title:"The rearview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"03fe536de82ec45d714cb3da394a4776edd7ae5f2b4433c503b3a3fabfa41329"},Vp={title:"The frontview of Nissan SKYLINE GT-R (BNR34).jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Nissan_SKYLINE_GT-R_(BNR34).jpg",sha256:"f92bfc4ef8fd12f889abb4145c7b500ffe160e1213c8bd6405d2d2ff05d98717"},Wp={title:"Nissan SKYLINE GTS (R33) front.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_front.JPG",sha256:"c0c5e76ea19e8533d532358011e95a49c46311306fc3afb3bbf45119e9c4d91b"},Xp={title:"Nissan SKYLINE GTS (R33) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Nissan_SKYLINE_GTS_(R33)_rear.JPG",sha256:"bd433fea64b9040d76399539ebaffee6c60d7e5be6796dd63374e8cf7066e718"},$p={title:"Tuned Mazda RX-7 (FD3S) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Tuned_Mazda_RX-7_(FD3S)_front.jpg",sha256:"7aee365a85f2b621a84867e92e91f5ef35573a677747daea3d0fd3fde0fd713f"},qp={title:"Mazda RX-7 (FD3S) rear.JPG",author:"Tokumeigakarinoaoshima",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:Mazda_RX-7_(FD3S)_rear.JPG",sha256:"bbebb7a75c44912d83eff8000631154b790f1a5337f45146672966e359c7d328"},Yp={title:"The rearview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_rearview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"9acf2815dcdbd2bc3e58a8ddfd767aa2eeee0ca17b76f55fa04333ce51a748b9"},Zp={title:"The frontview of Toyota Supra RZ Mid-year 1995.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:The_frontview_of_Toyota_Supra_RZ_Mid-year_1995.jpg",sha256:"4141c032dc22208a1b2cd8ac6e844fcc2af55b8d3b67aba7c825f76715202b64"},jp={title:"Honda CIVIC SiR (E-EF9) front.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_front.jpg",sha256:"7a7f07af2610a017b32e8f96fc0e0c482433c18b67e1a20e43ab88243007ad2b"},Kp={title:"Honda CIVIC SiR (E-EF9) rear.jpg",author:"Tokumeigakarinoaoshima",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Honda_CIVIC_SiR_(E-EF9)_rear.jpg",sha256:"3a6910d89a80092bba04d8eb816ea8b947434886e039db5b454e12c8d2c3cbb4"},Jp={title:"1998-2001 Honda Civic Type R.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R.jpg",sha256:"2d1f7e4e27d459e87dd28224614ddde4aff2033c15cb36c55f9115c073fa6c6a"},Qp={title:"1998-2001 Honda Civic Type R rear.jpg",author:"TTTNIS",license:"CC0",url:"https://commons.wikimedia.org/wiki/File:1998-2001_Honda_Civic_Type_R_rear.jpg",sha256:"a79c027f48ba06dc95a2d21a843a4637bab3e2f7f3a71009885e66431a59097f"},Qo={r3033:Op,r3034:zp,gtr0:Bp,gtr11:Gp,skyR2:Hp,skyF2:Vp,r33F:Wp,r33R:Xp,rx7159:$p,fdR:qp,suR:Yp,suF2:Zp,efF:jp,efR:Kp,cvF:Jp,cvR:Qp};const ph="180",t1=0,o0=1,e1=2,Mf=1,n1=2,Di=3,fs=0,In=1,fn=2,cs=0,dr=1,wo=2,l0=3,c0=4,i1=5,Ss=100,s1=101,r1=102,a1=103,o1=104,l1=200,c1=201,h1=202,d1=203,ec=204,nc=205,f1=206,u1=207,p1=208,m1=209,g1=210,v1=211,b1=212,x1=213,_1=214,ic=0,sc=1,rc=2,br=3,ac=4,oc=5,lc=6,cc=7,yf=0,M1=1,y1=2,hs=0,w1=1,S1=2,T1=3,E1=4,R1=5,A1=6,C1=7,wf=300,xr=301,_r=302,hc=303,dc=304,zo=306,Hn=1e3,ls=1001,So=1002,Gn=1003,L1=1004,Ea=1005,Qn=1006,tl=1007,Oi=1008,Xi=1009,Sf=1010,Tf=1011,aa=1012,mh=1013,Cs=1014,zi=1015,ba=1016,gh=1017,vh=1018,oa=1020,Ef=35902,Rf=35899,Af=1021,Cf=1022,ti=1023,la=1026,ca=1027,Lf=1028,bh=1029,Pf=1030,xh=1031,_h=1033,oo=33776,lo=33777,co=33778,ho=33779,fc=35840,uc=35841,pc=35842,mc=35843,gc=36196,vc=37492,bc=37496,xc=37808,_c=37809,Mc=37810,yc=37811,wc=37812,Sc=37813,Tc=37814,Ec=37815,Rc=37816,Ac=37817,Cc=37818,Lc=37819,Pc=37820,Ic=37821,Dc=36492,kc=36494,Uc=36495,Nc=36283,Fc=36284,Oc=36285,zc=36286,P1=3200,I1=3201,If=0,D1=1,as="",rn="srgb",Mr="srgb-linear",To="linear",_e="srgb",Fs=7680,h0=519,k1=512,U1=513,N1=514,Df=515,F1=516,O1=517,z1=518,B1=519,Bc=35044,d0=35048,f0="300 es",yi=2e3,Eo=2001;class Tr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let u0=1234567;const qr=Math.PI/180,ha=180/Math.PI;function Hi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Mh(n,t){return(n%t+t)%t}function G1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function H1(n,t,e){return n!==t?(e-n)/(t-n):0}function Yr(n,t,e){return(1-e)*n+e*t}function V1(n,t,e,i){return Yr(n,t,1-Math.exp(-e*i))}function W1(n,t=1){return t-Math.abs(Mh(n,t*2)-t)}function X1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function q1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Y1(n,t){return n+Math.random()*(t-n)}function Z1(n){return n*(.5-Math.random())}function j1(n){n!==void 0&&(u0=n);let t=u0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function K1(n){return n*qr}function J1(n){return n*ha}function Q1(n){return(n&n-1)===0&&n!==0}function tm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function em(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nm(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),u=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const wi={DEG2RAD:qr,RAD2DEG:ha,generateUUID:Hi,clamp:le,euclideanModulo:Mh,mapLinear:G1,inverseLerp:H1,lerp:Yr,damp:V1,pingpong:W1,smoothstep:X1,smootherstep:$1,randInt:q1,randFloat:Y1,randFloatSpread:Z1,seededRandom:j1,degToRad:K1,radToDeg:J1,isPowerOfTwo:Q1,ceilPowerOfTwo:tm,floorPowerOfTwo:em,setQuaternionFromProperEuler:nm,normalize:be,denormalize:ui};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xa{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=r[a+0],u=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=v,t[e+3]=g;return}if(d!==g||l!==f||c!==u||h!==v){let m=1-o;const p=l*f+c*u+h*v+d*g,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),R=Math.atan2(E,p*M);m=Math.sin(m*R)/E,o=Math.sin(o*R)/E}const _=o*M;if(l=l*m+f*_,c=c*m+u*_,h=h*m+v*_,d=d*m+g*_,m===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],v=r[a+3];return t[e]=o*v+h*d+l*u-c*f,t[e+1]=l*v+h*f+c*d-o*u,t[e+2]=c*v+h*u+o*f-l*d,t[e+3]=h*v-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"YXZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"ZXY":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"ZYX":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"YZX":this._x=f*h*d+c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d-f*u*v;break;case"XZY":this._x=f*h*d-c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d+f*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){const u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(p0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(p0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const el=new B,p0=new xa;class ne{constructor(t,e,i,s,r,a,o,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],v=i[8],g=s[0],m=s[3],p=s[6],M=s[1],y=s[4],_=s[7],E=s[2],R=s[5],A=s[8];return r[0]=a*g+o*M+l*E,r[3]=a*m+o*y+l*R,r[6]=a*p+o*_+l*A,r[1]=c*g+h*M+d*E,r[4]=c*m+h*y+d*R,r[7]=c*p+h*_+d*A,r[2]=f*g+u*M+v*E,r[5]=f*m+u*y+v*R,r[8]=f*p+u*_+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,v=e*d+i*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=u*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new ne;function kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){const n=da("canvas");return n.style.display="block",n}const m0={};function fa(n){n in m0||(m0[n]=!0,console.warn(n))}function sm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const g0=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),v0=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){const n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:t,whitePoint:i,transfer:To,toXYZ:g0,fromXYZ:v0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:g0,fromXYZ:v0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const me=rm();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Os;class am{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Os===void 0&&(Os=da("canvas")),Os.width=t.width,Os.height=t.height;const s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let om=0;class yh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?am.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lm=0;const sl=new B;class on extends Tr{constructor(t=on.DEFAULT_IMAGE,e=on.DEFAULT_MAPPING,i=ls,s=ls,r=Qn,a=Oi,o=ti,l=Xi,c=on.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Hi(),this.name="",this.source=new yh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hn:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hn:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=wf;on.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,i=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(u+1)/2,E=(p+1)/2,R=(h+f)/4,A=(d+g)/4,S=(v+m)/4;return y>_&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=R/i,r=A/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=A/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(d-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cm extends Tr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new on(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new yh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends cm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Uf extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hm extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _a{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Aa.subVectors(this.max,Cr),zs.subVectors(t.a,Cr),Bs.subVectors(t.b,Cr),Gs.subVectors(t.c,Cr),Zi.subVectors(Bs,zs),ji.subVectors(Gs,Bs),ms.subVectors(zs,Gs);let e=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-ms.z,ms.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,ms.z,0,-ms.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-ms.y,ms.x,0];return!rl(e,zs,Bs,Gs,Aa)||(e=[1,0,0,0,1,0,0,0,1],!rl(e,zs,Bs,Gs,Aa))?!1:(Ca.crossVectors(Zi,ji),e=[Ca.x,Ca.y,Ca.z],rl(e,zs,Bs,Gs,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ri=[new B,new B,new B,new B,new B,new B,new B,new B],oi=new B,Ra=new _a,zs=new B,Bs=new B,Gs=new B,Zi=new B,ji=new B,ms=new B,Cr=new B,Aa=new B,Ca=new B,gs=new B;function rl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);const o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const dm=new _a,Lr=new B,al=new B;class Bo{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):dm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(al)),this.expandByPoint(Lr.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ai=new B,ol=new B,La=new B,Ki=new B,ll=new B,Pa=new B,cl=new B;class Nf{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ol.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(ol);const r=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=Ki.dot(this.direction),l=-Ki.dot(La),c=Ki.lengthSq(),h=Math.abs(1-a*a);let d,f,u,v;if(h>0)if(d=a*l-o,f=a*o-l,v=r*h,d>=0)if(f>=-v)if(f<=v){const g=1/h;d*=g,f*=g,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ol).addScaledVector(La,f),u}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);const i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,r){ll.subVectors(e,t),Pa.subVectors(i,t),cl.crossVectors(ll,Pa);let a=this.direction.dot(cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,t);const l=o*this.direction.dot(Pa.crossVectors(Ki,Pa));if(l<0)return null;const c=o*this.direction.dot(ll.cross(Ki));if(c<0||l+c>a)return null;const h=-o*Ki.dot(cl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,v,g,m){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,v,g,m)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+v*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=v+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,v=c*h,g=c*d;e[0]=f+g*o,e[4]=v*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-v,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,v=c*h,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=v+u*o,e[1]=u+v*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,v=o*h,g=o*d;e[0]=l*h,e[4]=v*c-u,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=u*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-f*d,e[8]=v*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+v,e[10]=f-g*d}else if(t.order==="XZY"){const f=a*l,u=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=a*h,e[9]=u*d-v,e[2]=v*d-u,e[6]=o*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fm,t,um)}lookAt(t,e,i){const s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ji.crossVectors(i,Nn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ji.crossVectors(i,Nn)),Ji.normalize(),Ia.crossVectors(Nn,Ji),s[0]=Ji.x,s[4]=Ia.x,s[8]=Nn.x,s[1]=Ji.y,s[5]=Ia.y,s[9]=Nn.y,s[2]=Ji.z,s[6]=Ia.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],v=i[2],g=i[6],m=i[10],p=i[14],M=i[3],y=i[7],_=i[11],E=i[15],R=s[0],A=s[4],S=s[8],x=s[12],b=s[1],w=s[5],L=s[9],T=s[13],C=s[2],I=s[6],k=s[10],z=s[14],N=s[3],W=s[7],Y=s[11],lt=s[15];return r[0]=a*R+o*b+l*C+c*N,r[4]=a*A+o*w+l*I+c*W,r[8]=a*S+o*L+l*k+c*Y,r[12]=a*x+o*T+l*z+c*lt,r[1]=h*R+d*b+f*C+u*N,r[5]=h*A+d*w+f*I+u*W,r[9]=h*S+d*L+f*k+u*Y,r[13]=h*x+d*T+f*z+u*lt,r[2]=v*R+g*b+m*C+p*N,r[6]=v*A+g*w+m*I+p*W,r[10]=v*S+g*L+m*k+p*Y,r[14]=v*x+g*T+m*z+p*lt,r[3]=M*R+y*b+_*C+E*N,r[7]=M*A+y*w+_*I+E*W,r[11]=M*S+y*L+_*k+E*Y,r[15]=M*x+y*T+_*z+E*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*u-i*l*u)+g*(+e*l*u-e*c*f+r*a*f-s*a*u+s*c*h-r*l*h)+m*(+e*c*d-e*o*u-r*a*d+i*a*u+r*o*h-i*c*h)+p*(-s*o*h-e*l*d+e*o*f+s*a*d-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],v=t[12],g=t[13],m=t[14],p=t[15],M=d*m*c-g*f*c+g*l*u-o*m*u-d*l*p+o*f*p,y=v*f*c-h*m*c-v*l*u+a*m*u+h*l*p-a*f*p,_=h*g*c-v*d*c+v*o*u-a*g*u-h*o*p+a*d*p,E=v*d*l-h*g*l-v*o*f+a*g*f+h*o*m-a*d*m,R=e*M+i*y+s*_+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=M*A,t[1]=(g*f*r-d*m*r-g*s*u+i*m*u+d*s*p-i*f*p)*A,t[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*p+i*l*p)*A,t[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*u-i*l*u)*A,t[4]=y*A,t[5]=(h*m*r-v*f*r+v*s*u-e*m*u-h*s*p+e*f*p)*A,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*u+e*l*u)*A,t[8]=_*A,t[9]=(v*d*r-h*g*r-v*i*u+e*g*u+h*i*p-e*d*p)*A,t[10]=(a*g*r-v*o*r+v*i*c-e*g*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*u-e*o*u)*A,t[12]=E*A,t[13]=(h*g*s-v*d*s+v*i*f-e*g*f-h*i*m+e*d*m)*A,t[14]=(v*o*s-a*g*s-v*i*l+e*g*l+a*i*m-e*o*m)*A,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,v=r*d,g=a*h,m=a*d,p=o*d,M=l*c,y=l*h,_=l*d,E=i.x,R=i.y,A=i.z;return s[0]=(1-(g+p))*E,s[1]=(u+_)*E,s[2]=(v-y)*E,s[3]=0,s[4]=(u-_)*R,s[5]=(1-(f+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(v+y)*A,s[9]=(m-M)*A,s[10]=(1-(f+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Hs.set(s[0],s[1],s[2]).length();const a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);const c=1/r,h=1/a,d=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,e.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=yi,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===yi)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Eo)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=yi,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s);let v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===yi)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===Eo)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Hs=new B,li=new Ce,fm=new B(0,0,0),um=new B(1,1,1),Ji=new B,Ia=new B,Nn=new B,b0=new Ce,x0=new xa;class $i{constructor(t=0,e=0,i=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return b0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(b0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return x0.setFromEuler(this),this.setFromQuaternion(x0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Ff{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pm=0;const _0=new B,Vs=new xa,Ci=new Ce,Da=new B,Pr=new B,mm=new B,gm=new xa,M0=new B(1,0,0),y0=new B(0,1,0),w0=new B(0,0,1),S0={type:"added"},vm={type:"removed"},Ws={type:"childadded",child:null},hl={type:"childremoved",child:null};class Tn extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const t=new B,e=new $i,i=new xa,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ne}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(M0,t)}rotateY(t){return this.rotateOnAxis(y0,t)}rotateZ(t){return this.rotateOnAxis(w0,t)}translateOnAxis(t,e){return _0.copy(t).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(M0,t)}translateY(t){return this.translateOnAxis(y0,t)}translateZ(t){return this.translateOnAxis(w0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Da.copy(t):Da.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Pr,Da,this.up):Ci.lookAt(Da,Pr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(S0),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(S0),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Tn.DEFAULT_UP=new B(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new B,Li=new B,dl=new B,Pi=new B,Xs=new B,$s=new B,T0=new B,fl=new B,ul=new B,pl=new B,ml=new Re,gl=new Re,vl=new Re;class Kn{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Li.subVectors(i,e),dl.subVectors(t,e);const a=ci.dot(ci),o=ci.dot(Li),l=ci.dot(dl),c=Li.dot(Li),h=Li.dot(dl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-u-v,v,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Li.subVectors(t,e),ci.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ci.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Xs.subVectors(s,i),$s.subVectors(r,i),fl.subVectors(t,i);const l=Xs.dot(fl),c=$s.dot(fl);if(l<=0&&c<=0)return e.copy(i);ul.subVectors(t,s);const h=Xs.dot(ul),d=$s.dot(ul);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Xs,a);pl.subVectors(t,r);const u=Xs.dot(pl),v=$s.dot(pl);if(v>=0&&u<=v)return e.copy(r);const g=u*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector($s,o);const m=h*v-u*d;if(m<=0&&d-h>=0&&u-v>=0)return T0.subVectors(r,s),o=(d-h)/(d-h+(u-v)),e.copy(s).addScaledVector(T0,o);const p=1/(m+g+f);return a=g*p,o=f*p,e.copy(i).addScaledVector(Xs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ka={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=Mh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=Of[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return me.workingToColorSpace(mn.copy(this),t),Math.round(le(mn.r*255,0,255))*65536+Math.round(le(mn.g*255,0,255))*256+Math.round(le(mn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(mn.copy(this),e);const i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=rn){me.workingToColorSpace(mn.copy(this),t);const e=mn.r,i=mn.g,s=mn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(ka);const i=Yr(Qi.h,ka.h,e),s=Yr(Qi.s,ka.s,e),r=Yr(Qi.l,ka.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new ie;ie.NAMES=Of;let bm=0;class Ls extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=dr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==h0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Go extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new B,Ua=new Lt;let xm=0;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}}class zf extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Bf extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Qt extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let _m=0;const $n=new Ce,xl=new Tn,qs=new B,Fn=new _a,Ir=new _a,nn=new B;class Se extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?Bf:zf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,i){return $n.makeTranslation(t,e,i),this.applyMatrix4($n),this}scale(t,e,i){return $n.makeScale(t,e,i),this.applyMatrix4($n),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Fn.min,Ir.min),Fn.expandByPoint(nn),nn.addVectors(Fn.max,Ir.max),Fn.expandByPoint(nn)):(Fn.expandByPoint(Ir.min),Fn.expandByPoint(Ir.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),nn.add(qs)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new B,l[S]=new B;const c=new B,h=new B,d=new B,f=new Lt,u=new Lt,v=new Lt,g=new B,m=new B;function p(S,x,b){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,x),d.fromBufferAttribute(i,b),f.fromBufferAttribute(r,S),u.fromBufferAttribute(r,x),v.fromBufferAttribute(r,b),h.sub(c),d.sub(c),u.sub(f),v.sub(f);const w=1/(u.x*v.y-v.x*u.y);isFinite(w)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(w),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-v.x).multiplyScalar(w),o[S].add(g),o[x].add(g),o[b].add(g),l[S].add(m),l[x].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let S=0,x=M.length;S<x;++S){const b=M[S],w=b.start,L=b.count;for(let T=w,C=w+L;T<C;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const y=new B,_=new B,E=new B,R=new B;function A(S){E.fromBufferAttribute(s,S),R.copy(E);const x=o[S];y.copy(x),y.sub(E.multiplyScalar(E.dot(x))).normalize(),_.crossVectors(R,x);const w=_.dot(l[S])<0?-1:1;a.setXYZW(S,y.x,y.y,y.z,w)}for(let S=0,x=M.length;S<x;++S){const b=M[S],w=b.start,L=b.count;for(let T=w,C=w+L;T<C;T+=3)A(t.getX(T+0)),A(t.getX(T+1)),A(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){const v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*h;for(let p=0;p<h;p++)f[v++]=c[u++]}return new ln(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const E0=new Ce,vs=new Nf,Na=new Bo,R0=new B,Fa=new B,Oa=new B,za=new B,_l=new B,Ba=new B,A0=new B,Ga=new B;class He extends Tn{constructor(t=new Se,e=new Go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(_l.fromBufferAttribute(d,t),a?Ba.addScaledVector(_l,h):Ba.addScaledVector(_l.sub(e),h))}e.add(Ba)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Na.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Na,R0)===null||vs.origin.distanceToSquared(R0)>(t.far-t.near)**2))&&(E0.copy(r).invert(),vs.copy(t.ray).applyMatrix4(E0),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=a[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,E=y;_<E;_+=3){const R=o.getX(_),A=o.getX(_+1),S=o.getX(_+2);s=Ha(this,p,t,i,c,h,d,R,A,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let m=v,p=g;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Ha(this,a,t,i,c,h,d,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=a[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,E=y;_<E;_+=3){const R=_,A=_+1,S=_+2;s=Ha(this,p,t,i,c,h,d,R,A,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=v,p=g;m<p;m+=3){const M=m,y=m+1,_=m+2;s=Ha(this,a,t,i,c,h,d,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Mm(n,t,e,i,s,r,a,o){let l;if(t.side===In?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:n}}function Ha(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Fa),n.getVertexPosition(l,Oa),n.getVertexPosition(c,za);const h=Mm(n,t,e,i,Fa,Oa,za,A0);if(h){const d=new B;Kn.getBarycoord(A0,Fa,Oa,za,d),s&&(h.uv=Kn.getInterpolatedAttribute(s,o,l,c,d,new Lt)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,o,l,c,d,new Lt)),a&&(h.normal=Kn.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new B,materialIndex:0};Kn.getNormal(Fa,Oa,za,f.normal),h.face=f,h.barycoord=d}return h}class Ps extends Se{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function v(g,m,p,M,y,_,E,R,A,S,x){const b=_/A,w=E/S,L=_/2,T=E/2,C=R/2,I=A+1,k=S+1;let z=0,N=0;const W=new B;for(let Y=0;Y<k;Y++){const lt=Y*w-T;for(let ut=0;ut<I;ut++){const ft=ut*b-L;W[g]=ft*M,W[m]=lt*y,W[p]=C,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[p]=R>0?1:-1,h.push(W.x,W.y,W.z),d.push(ut/A),d.push(1-Y/S),z+=1}}for(let Y=0;Y<S;Y++)for(let lt=0;lt<A;lt++){const ut=f+lt+I*Y,ft=f+lt+I*(Y+1),Ct=f+(lt+1)+I*(Y+1),K=f+(lt+1)+I*Y;l.push(ut,ft,K),l.push(ft,Ct,K),N+=6}o.addGroup(u,N,x),u+=N,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){const t={};for(let e=0;e<n.length;e++){const i=yr(n[e]);for(const s in i)t[s]=i[s]}return t}function ym(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const wm={clone:yr,merge:wn};var Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hf extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ts=new B,C0=new Lt,L0=new Lt;class an extends Hf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,C0,L0),e.subVectors(L0,C0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ys=-90,Zs=1;class Em extends Tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Ys,Zs,t,e);s.layers=this.layers,this.add(s);const r=new an(Ys,Zs,t,e);r.layers=this.layers,this.add(r);const a=new an(Ys,Zs,t,e);a.layers=this.layers,this.add(a);const o=new an(Ys,Zs,t,e);o.layers=this.layers,this.add(o);const l=new an(Ys,Zs,t,e);l.layers=this.layers,this.add(l);const c=new an(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Vf extends on{constructor(t=[],e=xr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rm extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:cs});r.uniforms.tEquirect.value=e;const a=new He(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Qn),new Em(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class ye extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Am={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,v=.005;c.inputState.pinching&&f>u+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class ua{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new ua(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ho extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new B;class Ro{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wh extends Ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let js;const Dr=new B,Ks=new B,Js=new B,Qs=new Lt,kr=new Lt,Wf=new Ce,Va=new B,Ur=new B,Wa=new B,P0=new Lt,yl=new Lt,I0=new Lt;class Ao extends Tn{constructor(t=new wh){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cm(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ro(i,3,0,!1)),js.setAttribute("uv",new Ro(i,2,3,!1))}this.geometry=js,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Xa(Va.set(-.5,-.5,0),Js,a,Ks,s,r),Xa(Ur.set(.5,-.5,0),Js,a,Ks,s,r),Xa(Wa.set(.5,.5,0),Js,a,Ks,s,r),P0.set(0,0),yl.set(1,0),I0.set(1,1);let o=t.ray.intersectTriangle(Va,Ur,Wa,!1,Dr);if(o===null&&(Xa(Ur.set(-.5,.5,0),Js,a,Ks,s,r),yl.set(0,1),o=t.ray.intersectTriangle(Va,Wa,Ur,!1,Dr),o===null))return;const l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:Kn.getInterpolation(Dr,Va,Ur,Wa,P0,yl,I0,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xa(n,t,e,i,s,r){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(kr.x=r*Qs.x-s*Qs.y,kr.y=s*Qs.x+r*Qs.y):kr.copy(Qs),n.copy(t),n.x+=kr.x,n.y+=kr.y,n.applyMatrix4(Wf)}class Xf extends on{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Gn,h=Gn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wl=new B,Lm=new B,Pm=new ne;class ys{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=wl.subVectors(i,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(wl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pm.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bs=new Bo,Im=new Lt(.5,.5),$a=new B;class $f{constructor(t=new ys,e=new ys,i=new ys,s=new ys,r=new ys,a=new ys){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],v=r[8],g=r[9],m=r[10],p=r[11],M=r[12],y=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,p-v,E-M).normalize(),s[1].setComponents(c+a,u+h,p+v,E+M).normalize(),s[2].setComponents(c+o,u+d,p+g,E+y).normalize(),s[3].setComponents(c-o,u-d,p-g,E-y).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,u-f,p-m,E-_).normalize();else if(s[4].setComponents(c-l,u-f,p-m,E-_).normalize(),e===yi)s[5].setComponents(c+l,u+f,p+m,E+_).normalize();else if(e===Eo)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);const e=Im.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qf extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const D0=new Ce,Gc=new Nf,qa=new Bo,Ya=new B;class Sh extends Tn{constructor(t=new Se,e=new qf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;D0.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(D0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let v=f,g=u;v<g;v++){const m=c.getX(v);Ya.fromBufferAttribute(d,m),k0(Ya,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let v=f,g=u;v<g;v++)Ya.fromBufferAttribute(d,v),k0(Ya,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function k0(n,t,e,i,s,r,a){const o=Gc.distanceSqToPoint(n);if(o<e){const l=new B;Gc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Dm extends on{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yf extends on{constructor(t,e,i=Cs,s,r,a,o=Gn,l=Gn,c,h=la,d=1){if(h!==la&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Zf extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Co extends Se{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,v=i*2+r,g=s+1,m=new B,p=new B;for(let M=0;M<=v;M++){let y=0,_=0,E=0,R=0;if(M<=i){const x=M/i,b=x*Math.PI/2;_=-h-t*Math.cos(b),E=t*Math.sin(b),R=-t*Math.cos(b),y=x*d}else if(M<=i+r){const x=(M-i)/r;_=-h+x*e,E=t,R=0,y=d+x*f}else{const x=(M-i-r)/i,b=x*Math.PI/2;_=h+t*Math.sin(b),E=t*Math.cos(b),R=t*Math.sin(b),y=d+f+x*d}const A=Math.max(0,Math.min(1,y/u));let S=0;M===0?S=.5/s:M===v&&(S=-.5/s);for(let x=0;x<=s;x++){const b=x/s,w=b*Math.PI*2,L=Math.sin(w),T=Math.cos(w);p.x=-E*T,p.y=_,p.z=E*L,o.push(p.x,p.y,p.z),m.set(-E*T,R,E*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+S,A)}if(M>0){const x=(M-1)*g;for(let b=0;b<s;b++){const w=x+b,L=x+b+1,T=M*g+b,C=M*g+b+1;a.push(w,L,T),a.push(L,C,T)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xn extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new B,h=new Lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ve extends Se{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let v=0;const g=[],m=i/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(u,2));function M(){const _=new B,E=new B;let R=0;const A=(e-t)/i;for(let S=0;S<=r;S++){const x=[],b=S/r,w=b*(e-t)+t;for(let L=0;L<=s;L++){const T=L/s,C=T*l+o,I=Math.sin(C),k=Math.cos(C);E.x=w*I,E.y=-b*i+m,E.z=w*k,d.push(E.x,E.y,E.z),_.set(I,A,k).normalize(),f.push(_.x,_.y,_.z),u.push(T,1-b),x.push(v++)}g.push(x)}for(let S=0;S<s;S++)for(let x=0;x<r;x++){const b=g[x][S],w=g[x+1][S],L=g[x+1][S+1],T=g[x][S+1];(t>0||x!==0)&&(h.push(b,w,T),R+=3),(e>0||x!==r-1)&&(h.push(w,L,T),R+=3)}c.addGroup(p,R,0),p+=R}function y(_){const E=v,R=new Lt,A=new B;let S=0;const x=_===!0?t:e,b=_===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*b,0),f.push(0,b,0),u.push(.5,.5),v++;const w=v;for(let L=0;L<=s;L++){const C=L/s*l+o,I=Math.cos(C),k=Math.sin(C);A.x=x*k,A.y=m*b,A.z=x*I,d.push(A.x,A.y,A.z),f.push(0,b,0),R.x=I*.5+.5,R.y=k*.5*b+.5,u.push(R.x,R.y),v++}for(let L=0;L<s;L++){const T=E+L,C=w+L;_===!0?h.push(C,C+1,T):h.push(C+1,C,T),S+=3}c.addGroup(p,S,_===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Th extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new B,_=new B,E=new B;for(let R=0;R<e.length;R+=3)u(e[R+0],y),u(e[R+1],_),u(e[R+2],E),l(y,_,E,M)}function l(M,y,_,E){const R=E+1,A=[];for(let S=0;S<=R;S++){A[S]=[];const x=M.clone().lerp(_,S/R),b=y.clone().lerp(_,S/R),w=R-S;for(let L=0;L<=w;L++)L===0&&S===R?A[S][L]=x:A[S][L]=x.clone().lerp(b,L/w)}for(let S=0;S<R;S++)for(let x=0;x<2*(R-S)-1;x++){const b=Math.floor(x/2);x%2===0?(f(A[S][b+1]),f(A[S+1][b]),f(A[S][b])):(f(A[S][b+1]),f(A[S+1][b+1]),f(A[S+1][b]))}}function c(M){const y=new B;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new B;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;a.push(_,1-E)}v(),d()}function d(){for(let M=0;M<a.length;M+=6){const y=a[M+0],_=a[M+2],E=a[M+4],R=Math.max(y,_,E),A=Math.min(y,_,E);R>.9&&A<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,y){const _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function v(){const M=new B,y=new B,_=new B,E=new B,R=new Lt,A=new Lt,S=new Lt;for(let x=0,b=0;x<r.length;x+=9,b+=6){M.set(r[x+0],r[x+1],r[x+2]),y.set(r[x+3],r[x+4],r[x+5]),_.set(r[x+6],r[x+7],r[x+8]),R.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),S.set(a[b+4],a[b+5]),E.copy(M).add(y).add(_).divideScalar(3);const w=m(E);g(R,b+0,M,w),g(A,b+2,y,w),g(S,b+4,_,w)}}function g(M,y,_,E){E<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Th(t.vertices,t.indices,t.radius,t.details)}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new B,s=[],r=[],a=[],o=new B,l=new Ce;for(let u=0;u<=t;u++){const v=u/t;s[u]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,v))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],u*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jf extends qi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class km extends jf{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Eh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Za=new B,Sl=new Eh,Tl=new Eh,El=new Eh;class Kf extends qi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Za.subVectors(s[0],s[1]).add(s[0]),c=Za);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Sl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,v,g,m),Tl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,v,g,m),El.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Tl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),El.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Sl.calc(l),Tl.calc(l),El.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function U0(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Um(n,t){const e=1-n;return e*e*t}function Nm(n,t){return 2*(1-n)*n*t}function Fm(n,t){return n*n*t}function Zr(n,t,e,i){return Um(n,t)+Nm(n,e)+Fm(n,i)}function Om(n,t){const e=1-n;return e*e*e*t}function zm(n,t){const e=1-n;return 3*e*e*n*t}function Bm(n,t){return 3*(1-n)*n*n*t}function Gm(n,t){return n*n*n*t}function jr(n,t,e,i,s){return Om(n,t)+zm(n,e)+Bm(n,i)+Gm(n,s)}class Hm extends qi{constructor(t=new Lt,e=new Lt,i=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Lt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vm extends qi{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y),jr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wm extends qi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xm extends qi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $m extends qi{constructor(t=new Lt,e=new Lt,i=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Lt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Zr(t,s.x,r.x,a.x),Zr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jf extends qi{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Zr(t,s.x,r.x,a.x),Zr(t,s.y,r.y,a.y),Zr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qm extends qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(U0(o,l.x,c.x,h.x,d.x),U0(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}}var Ym=Object.freeze({__proto__:null,ArcCurve:km,CatmullRomCurve3:Kf,CubicBezierCurve:Hm,CubicBezierCurve3:Vm,EllipseCurve:jf,LineCurve:Wm,LineCurve3:Xm,QuadraticBezierCurve:$m,QuadraticBezierCurve3:Jf,SplineCurve:qm});class Vo extends Se{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,f=new Lt,u=new B,v=new B,g=new B;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(v)}for(let M=0;M<=e;M++){const y=i+M*h*s,_=Math.sin(y),E=Math.cos(y);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*_,d.y=t[R].y,d.z=t[R].x*E,a.push(d.x,d.y,d.z),f.x=M/e,f.y=R/(t.length-1),o.push(f.x,f.y);const A=l[3*R+0]*_,S=l[3*R+1],x=l[3*R+0]*E;c.push(A,S,x)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const _=y+M*t.length,E=_,R=_+t.length,A=_+t.length+1,S=_+1;r.push(E,R,S),r.push(A,S,R)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.points,t.segments,t.phiStart,t.phiLength)}}class Rh extends Th{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rh(t.radius,t.detail)}}class Yi extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let y=0;y<c;y++){const _=y*d-r;v.push(_,-M,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,_=M+c*(p+1),E=M+1+c*(p+1),R=M+1+c*p;u.push(y,_,R),u.push(_,E,R)}this.setIndex(u),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ni extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new B,f=new B,u=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let _=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const R=E/e;d.x=-t*Math.cos(s+R*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+R*r)*Math.sin(a+y*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(R+_,1-y),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const y=h[p][M+1],_=h[p][M],E=h[p+1][M],R=h[p+1][M+1];(p!==0||a>0)&&u.push(y,_,R),(p!==i-1||l<Math.PI)&&u.push(_,E,R)}this.setIndex(u),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ti extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new B,d=new B,f=new B;for(let u=0;u<=i;u++)for(let v=0;v<=s;v++){const g=v/s*r,m=u/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let v=1;v<=s;v++){const g=(s+1)*u+v-1,m=(s+1)*(u-1)+v-1,p=(s+1)*(u-1)+v,M=(s+1)*u+v;a.push(g,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ah extends Se{constructor(t=new Jf(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new Lt;let h=new B;const d=[],f=[],u=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(u,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);const _=a.normals[y],E=a.binormals[y];for(let R=0;R<=s;R++){const A=R/s*Math.PI*2,S=Math.sin(A),x=-Math.cos(A);l.x=x*_.x+S*E.x,l.y=x*_.y+S*E.y,l.z=x*_.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const E=(s+1)*(y-1)+(_-1),R=(s+1)*y+(_-1),A=(s+1)*y+_,S=(s+1)*(y-1)+_;v.push(E,R,S),v.push(R,A,S)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ah(new Ym[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Zm extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jm extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Wr extends Ls{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Rl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Km{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],v=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Jm=new Km;class Ch{constructor(t){this.manager=t!==void 0?t:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ch.DEFAULT_MATERIAL_NAME="__DEFAULT";const tr=new WeakMap;class Qf extends Ch{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Rl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=tr.get(a);d===void 0&&(d=[],tr.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=da("img");function l(){h(),e&&e(this);const d=tr.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}tr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Rl.remove(`image:${t}`);const f=tr.get(this)||[];for(let u=0;u<f.length;u++){const v=f[u];v.onError&&v.onError(d)}tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Rl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class wr extends Ch{constructor(t){super(t)}load(t,e,i,s){const r=new on,a=new Qf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class tu extends Hf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qm extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function N0(n,t,e,i){const s=t2(i);switch(e){case Af:return n*t;case Lf:return n*t/s.components*s.byteLength;case bh:return n*t/s.components*s.byteLength;case Pf:return n*t*2/s.components*s.byteLength;case xh:return n*t*2/s.components*s.byteLength;case Cf:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case _h:return n*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case kc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t2(n){switch(n){case Xi:case Sf:return{byteLength:1,components:1};case aa:case Tf:case ba:return{byteLength:2,components:1};case gh:case vh:return{byteLength:2,components:4};case Cs:case mh:case zi:return{byteLength:4,components:1};case Ef:case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);function eu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e2(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,v)=>u.start-v.start);let f=0;for(let u=1;u<d.length;u++){const v=d[f],g=d[u];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,v=d.length;u<v;u++){const g=d[u];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var n2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i2=`#ifdef USE_ALPHAHASH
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
#endif`,s2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l2=`#ifdef USE_AOMAP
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
#endif`,c2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h2=`#ifdef USE_BATCHING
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
#endif`,d2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m2=`#ifdef USE_IRIDESCENCE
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
#endif`,g2=`#ifdef USE_BUMPMAP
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T2=`#define PI 3.141592653589793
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
} // validated`,E2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R2=`vec3 transformedNormal = objectNormal;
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
#endif`,A2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I2="gl_FragColor = linearToOutputTexel( gl_FragColor );",D2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k2=`#ifdef USE_ENVMAP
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
#endif`,U2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V2=`#ifdef USE_GRADIENTMAP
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
}`,W2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q2=`uniform bool receiveShadow;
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
#endif`,Y2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q2=`PhysicalMaterial material;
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
#endif`,tg=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n3=`uniform sampler2D t2D;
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
}`,i3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o3=`#include <common>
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
}`,l3=`#if DEPTH_PACKING == 3200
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
}`,c3=`#define DISTANCE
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
}`,h3=`#define DISTANCE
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
}`,d3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u3=`uniform float scale;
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
}`,p3=`uniform vec3 diffuse;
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
}`,m3=`#include <common>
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
}`,g3=`uniform vec3 diffuse;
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
}`,v3=`#define LAMBERT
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
}`,b3=`#define LAMBERT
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
}`,x3=`#define MATCAP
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
}`,_3=`#define MATCAP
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
}`,M3=`#define NORMAL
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
}`,y3=`#define NORMAL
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
}`,w3=`#define PHONG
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
}`,S3=`#define PHONG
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
}`,T3=`#define STANDARD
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
}`,E3=`#define STANDARD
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
}`,R3=`#define TOON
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
}`,A3=`#define TOON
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
}`,C3=`uniform float size;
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
}`,L3=`uniform vec3 diffuse;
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
}`,P3=`#include <common>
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
}`,I3=`uniform vec3 color;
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
}`,D3=`uniform float rotation;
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
}`,k3=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:n2,alphahash_pars_fragment:i2,alphamap_fragment:s2,alphamap_pars_fragment:r2,alphatest_fragment:a2,alphatest_pars_fragment:o2,aomap_fragment:l2,aomap_pars_fragment:c2,batching_pars_vertex:h2,batching_vertex:d2,begin_vertex:f2,beginnormal_vertex:u2,bsdfs:p2,iridescence_fragment:m2,bumpmap_pars_fragment:g2,clipping_planes_fragment:v2,clipping_planes_pars_fragment:b2,clipping_planes_pars_vertex:x2,clipping_planes_vertex:_2,color_fragment:M2,color_pars_fragment:y2,color_pars_vertex:w2,color_vertex:S2,common:T2,cube_uv_reflection_fragment:E2,defaultnormal_vertex:R2,displacementmap_pars_vertex:A2,displacementmap_vertex:C2,emissivemap_fragment:L2,emissivemap_pars_fragment:P2,colorspace_fragment:I2,colorspace_pars_fragment:D2,envmap_fragment:k2,envmap_common_pars_fragment:U2,envmap_pars_fragment:N2,envmap_pars_vertex:F2,envmap_physical_pars_fragment:Y2,envmap_vertex:O2,fog_vertex:z2,fog_pars_vertex:B2,fog_fragment:G2,fog_pars_fragment:H2,gradientmap_pars_fragment:V2,lightmap_pars_fragment:W2,lights_lambert_fragment:X2,lights_lambert_pars_fragment:$2,lights_pars_begin:q2,lights_toon_fragment:Z2,lights_toon_pars_fragment:j2,lights_phong_fragment:K2,lights_phong_pars_fragment:J2,lights_physical_fragment:Q2,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:dg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:ug,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:vg,morphtarget_vertex:bg,normal_fragment_begin:xg,normal_fragment_maps:_g,normal_pars_fragment:Mg,normal_pars_vertex:yg,normal_vertex:wg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Ag,opaque_fragment:Cg,packing:Lg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Dg,dithering_pars_fragment:kg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:zg,shadowmask_pars_fragment:Bg,skinbase_vertex:Gg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:$g,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:jg,uv_pars_fragment:Kg,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:t3,background_vert:e3,background_frag:n3,backgroundCube_vert:i3,backgroundCube_frag:s3,cube_vert:r3,cube_frag:a3,depth_vert:o3,depth_frag:l3,distanceRGBA_vert:c3,distanceRGBA_frag:h3,equirect_vert:d3,equirect_frag:f3,linedashed_vert:u3,linedashed_frag:p3,meshbasic_vert:m3,meshbasic_frag:g3,meshlambert_vert:v3,meshlambert_frag:b3,meshmatcap_vert:x3,meshmatcap_frag:_3,meshnormal_vert:M3,meshnormal_frag:y3,meshphong_vert:w3,meshphong_frag:S3,meshphysical_vert:T3,meshphysical_frag:E3,meshtoon_vert:R3,meshtoon_frag:A3,points_vert:C3,points_frag:L3,shadow_vert:P3,shadow_frag:I3,sprite_vert:D3,sprite_frag:k3},St={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},_i={basic:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ie(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:wn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:wn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ie(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:wn([St.points,St.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:wn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:wn([St.common,St.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:wn([St.sprite,St.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:wn([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:wn([St.lights,St.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};_i.physical={uniforms:wn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const ja={r:0,b:0,g:0},xs=new $i,U3=new Ce;function N3(n,t,e,i,s,r,a){const o=new ie(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function v(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1;const E=v(y);E===null?p(o,l):E&&E.isColor&&(p(E,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){const E=v(_);E&&(E.isCubeTexture||E.mapping===zo)?(h===void 0&&(h=new He(new Ps(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:yr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(_.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U3.makeRotationFromEuler(xs)),h.material.toneMapped=me.getTransfer(E.colorSpace)!==_e,(d!==E||f!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=E,f=E.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new He(new Yi(2,2),new De({name:"BackgroundMaterial",uniforms:yr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(E.colorSpace)!==_e,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(ja,Gf(n)),i.buffers.color.setClear(ja.r,ja.g,ja.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:m,dispose:M}}function F3(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(b,w,L,T,C){let I=!1;const k=d(T,L,w);r!==k&&(r=k,c(r.object)),I=u(b,T,L,C),I&&v(b,T,L,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,_(b,w,L,T),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,w,L){const T=L.wireframe===!0;let C=i[b.id];C===void 0&&(C={},i[b.id]=C);let I=C[w.id];I===void 0&&(I={},C[w.id]=I);let k=I[T];return k===void 0&&(k=f(l()),I[T]=k),k}function f(b){const w=[],L=[],T=[];for(let C=0;C<e;C++)w[C]=0,L[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:T,object:b,attributes:{},index:null}}function u(b,w,L,T){const C=r.attributes,I=w.attributes;let k=0;const z=L.getAttributes();for(const N in z)if(z[N].location>=0){const Y=C[N];let lt=I[N];if(lt===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),Y===void 0||Y.attribute!==lt||lt&&Y.data!==lt.data)return!0;k++}return r.attributesNum!==k||r.index!==T}function v(b,w,L,T){const C={},I=w.attributes;let k=0;const z=L.getAttributes();for(const N in z)if(z[N].location>=0){let Y=I[N];Y===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));const lt={};lt.attribute=Y,Y&&Y.data&&(lt.data=Y.data),C[N]=lt,k++}r.attributes=C,r.attributesNum=k,r.index=T}function g(){const b=r.newAttributes;for(let w=0,L=b.length;w<L;w++)b[w]=0}function m(b){p(b,0)}function p(b,w){const L=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;L[b]=1,T[b]===0&&(n.enableVertexAttribArray(b),T[b]=1),C[b]!==w&&(n.vertexAttribDivisor(b,w),C[b]=w)}function M(){const b=r.newAttributes,w=r.enabledAttributes;for(let L=0,T=w.length;L<T;L++)w[L]!==b[L]&&(n.disableVertexAttribArray(L),w[L]=0)}function y(b,w,L,T,C,I,k){k===!0?n.vertexAttribIPointer(b,w,L,C,I):n.vertexAttribPointer(b,w,L,T,C,I)}function _(b,w,L,T){g();const C=T.attributes,I=L.getAttributes(),k=w.defaultAttributeValues;for(const z in I){const N=I[z];if(N.location>=0){let W=C[z];if(W===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){const Y=W.normalized,lt=W.itemSize,ut=t.get(W);if(ut===void 0)continue;const ft=ut.buffer,Ct=ut.type,K=ut.bytesPerElement,H=Ct===n.INT||Ct===n.UNSIGNED_INT||W.gpuType===mh;if(W.isInterleavedBufferAttribute){const et=W.data,ot=et.stride,Et=W.offset;if(et.isInstancedInterleavedBuffer){for(let yt=0;yt<N.locationSize;yt++)p(N.location+yt,et.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<N.locationSize;yt++)m(N.location+yt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let yt=0;yt<N.locationSize;yt++)y(N.location+yt,lt/N.locationSize,Ct,Y,ot*K,(Et+lt/N.locationSize*yt)*K,H)}else{if(W.isInstancedBufferAttribute){for(let et=0;et<N.locationSize;et++)p(N.location+et,W.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let et=0;et<N.locationSize;et++)m(N.location+et);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let et=0;et<N.locationSize;et++)y(N.location+et,lt/N.locationSize,Ct,Y,lt*K,lt/N.locationSize*et*K,H)}}else if(k!==void 0){const Y=k[z];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(N.location,Y);break;case 3:n.vertexAttrib3fv(N.location,Y);break;case 4:n.vertexAttrib4fv(N.location,Y);break;default:n.vertexAttrib1fv(N.location,Y)}}}}M()}function E(){S();for(const b in i){const w=i[b];for(const L in w){const T=w[L];for(const C in T)h(T[C].object),delete T[C];delete w[L]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;const w=i[b.id];for(const L in w){const T=w[L];for(const C in T)h(T[C].object),delete T[C];delete w[L]}delete i[b.id]}function A(b){for(const w in i){const L=i[w];if(L[b.id]===void 0)continue;const T=L[b.id];for(const C in T)h(T[C].object),delete T[C];delete L[b.id]}}function S(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:x,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function O3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let v=0;v<d;v++)u+=h[v];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*f[g];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function z3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const S=A===ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Xi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zi&&!S)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:R}}function B3(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ys,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,y=M*4;let _=p.clippingState||null;l.value=_,_=h(v,f,y,u);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=u+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=u;y!==g;++y,_+=4)a.copy(d[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function G3(n){let t=new WeakMap;function e(a,o){return o===hc?a.mapping=xr:o===dc&&(a.mapping=_r),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===hc||o===dc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rm(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const cr=4,F0=[.125,.215,.35,.446,.526,.582],Ts=20,Al=new tu,O0=new ie;let Cl=null,Ll=0,Pl=0,Il=!1;const ws=(1+Math.sqrt(5))/2,er=1/ws,z0=[new B(-ws,er,0),new B(ws,er,0),new B(-er,0,ws),new B(er,0,ws),new B(0,ws,-er),new B(0,ws,er),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],H3=new B;class B0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=H3}=r;Cl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cl,Ll,Pl),this._renderer.xr.enabled=Il,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:ba,format:ti,colorSpace:Mr,depthBuffer:!1},s=G0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V3(r)),this._blurMaterial=W3(r,t,e)}return s}_compileMaterial(t){const e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Al)}_sceneToCubeUV(t,e,i,s,r){const l=new an(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(O0),d.toneMapping=hs,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new Go({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),m=new He(new Ps,g);let p=!1;const M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,p=!0):(g.color.copy(O0),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const E=this._cubeSize;Ka(s,_*E,y>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===xr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H0());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ka(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Al)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=z0[(s-r-1)%z0.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new He(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ts-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):Ts;m>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);const p=[];let M=0;for(let A=0;A<Ts;++A){const S=A/g,x=Math.exp(-S*S/2);p.push(x),A===0?M+=x:A<m&&(M+=2*x)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-i;const _=this._sizeLods[s],E=3*_*(s>y-cr?s-y+cr:0),R=4*(this._cubeSize-_);Ka(e,E,R,3*_,2*_),l.setRenderTarget(e),l.render(d,Al)}}function V3(n){const t=[],e=[],i=[];let s=n;const r=n-cr+1+F0.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-cr?l=F0[a-n+cr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,v=6,g=3,m=2,p=1,M=new Float32Array(g*v*u),y=new Float32Array(m*v*u),_=new Float32Array(p*v*u);for(let R=0;R<u;R++){const A=R%3*2/3-1,S=R>2?0:-1,x=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];M.set(x,g*v*R),y.set(f,m*v*R);const b=[R,R,R,R,R,R];_.set(b,p*v*R)}const E=new Se;E.setAttribute("position",new ln(M,g)),E.setAttribute("uv",new ln(y,m)),E.setAttribute("faceIndex",new ln(_,p)),t.push(E),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function G0(n,t,e){const i=new ai(n,t,e);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ka(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function W3(n,t,e){const i=new Float32Array(Ts),s=new B(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function H0(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function V0(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function X3(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===hc||l===dc,h=l===xr||l===_r;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new B0(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new B0(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function $3(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&fa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function q3(n,t,e,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],n.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,v=d.attributes.position;let g=0;if(u!==null){const M=u.array;g=u.version;for(let y=0,_=M.length;y<_;y+=3){const E=M[y+0],R=M[y+1],A=M[y+2];f.push(E,R,R,A,A,E)}}else if(v!==void 0){const M=v.array;g=v.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const E=y+0,R=y+1,A=y+2;f.push(E,R,R,A,A,E)}}else return;const m=new(kf(f)?Bf:zf)(f,1);m.version=g;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Y3(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,v){v!==0&&(n.drawElementsInstanced(i,u,r,f*a,v),e.update(u,i,v))}function h(f,u,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,v);let m=0;for(let p=0;p<v;p++)m+=u[p];e.update(m,i,1)}function d(f,u,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,u[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,g,0,v);let p=0;for(let M=0;M<v;M++)p+=u[M]*g[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Z3(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j3(n,t,e){const i=new WeakMap,s=new Re;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let b=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var u=b;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let E=o.attributes.position.count*_,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*R*4*d),S=new Uf(A,E,R,d);S.type=zi,S.needsUpdate=!0;const x=_*4;for(let w=0;w<d;w++){const L=p[w],T=M[w],C=y[w],I=E*R*4*w;for(let k=0;k<L.count;k++){const z=k*x;v===!0&&(s.fromBufferAttribute(L,k),A[I+z+0]=s.x,A[I+z+1]=s.y,A[I+z+2]=s.z,A[I+z+3]=0),g===!0&&(s.fromBufferAttribute(T,k),A[I+z+4]=s.x,A[I+z+5]=s.y,A[I+z+6]=s.z,A[I+z+7]=0),m===!0&&(s.fromBufferAttribute(C,k),A[I+z+8]=s.x,A[I+z+9]=s.y,A[I+z+10]=s.z,A[I+z+11]=C.itemSize===4?s.w:1)}}f={count:d,texture:S,size:new Lt(E,R)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function K3(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const nu=new on,W0=new Yf(1,1),iu=new Uf,su=new hm,ru=new Vf,X0=[],$0=[],q0=new Float32Array(16),Y0=new Float32Array(9),Z0=new Float32Array(4);function Er(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=X0[s];if(r===void 0&&(r=new Float32Array(s),X0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wo(n,t){let e=$0[t];e===void 0&&(e=new Int32Array(t),$0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Q3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function nv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Z0.set(i),n.uniformMatrix2fv(this.addr,!1,Z0),en(e,i)}}function iv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Y0.set(i),n.uniformMatrix3fv(this.addr,!1,Y0),en(e,i)}}function sv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;q0.set(i),n.uniformMatrix4fv(this.addr,!1,q0),en(e,i)}}function rv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function av(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function ov(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function cv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function dv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function fv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function uv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(W0.compareFunction=Df,r=W0):r=nu,e.setTexture2D(t||r,s)}function pv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||su,s)}function mv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ru,s)}function gv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||iu,s)}function vv(n){switch(n){case 5126:return J3;case 35664:return Q3;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function bv(n,t){n.uniform1fv(this.addr,t)}function xv(n,t){const e=Er(t,this.size,2);n.uniform2fv(this.addr,e)}function _v(n,t){const e=Er(t,this.size,3);n.uniform3fv(this.addr,e)}function Mv(n,t){const e=Er(t,this.size,4);n.uniform4fv(this.addr,e)}function yv(n,t){const e=Er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wv(n,t){const e=Er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sv(n,t){const e=Er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tv(n,t){n.uniform1iv(this.addr,t)}function Ev(n,t){n.uniform2iv(this.addr,t)}function Rv(n,t){n.uniform3iv(this.addr,t)}function Av(n,t){n.uniform4iv(this.addr,t)}function Cv(n,t){n.uniform1uiv(this.addr,t)}function Lv(n,t){n.uniform2uiv(this.addr,t)}function Pv(n,t){n.uniform3uiv(this.addr,t)}function Iv(n,t){n.uniform4uiv(this.addr,t)}function Dv(n,t,e){const i=this.cache,s=t.length,r=Wo(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||nu,r[a])}function kv(n,t,e){const i=this.cache,s=t.length,r=Wo(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||su,r[a])}function Uv(n,t,e){const i=this.cache,s=t.length,r=Wo(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ru,r[a])}function Nv(n,t,e){const i=this.cache,s=t.length,r=Wo(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||iu,r[a])}function Fv(n){switch(n){case 5126:return bv;case 35664:return xv;case 35665:return _v;case 35666:return Mv;case 35674:return yv;case 35675:return wv;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return Rv;case 35669:case 35673:return Av;case 5125:return Cv;case 36294:return Lv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}class Ov{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}}class zv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}}class Bv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Dl=/(\w+)(\])?(\[|\.)?/g;function j0(n,t){n.seq.push(t),n.map[t.id]=t}function Gv(n,t,e){const i=n.name,s=i.length;for(Dl.lastIndex=0;;){const r=Dl.exec(i),a=Dl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){j0(e,c===void 0?new Ov(o,n,t):new zv(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Bv(o),j0(e,d)),e=d}}}class fo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Gv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function K0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Hv=37297;let Vv=0;function Wv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const J0=new ne;function Xv(n){me._getMatrix(J0,me.workingColorSpace,n);const t=`mat3( ${J0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case To:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Q0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wv(n.getShaderSource(t),o)}else return r}function $v(n,t){const e=Xv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qv(n,t){let e;switch(t){case w1:e="Linear";break;case S1:e="Reinhard";break;case T1:e="Cineon";break;case E1:e="ACESFilmic";break;case A1:e="AgX";break;case C1:e="Neutral";break;case R1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ja=new B;function Yv(){me.getLuminanceCoefficients(Ja);const n=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function jv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xr(n){return n!==""}function td(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(Jv,t4)}const Qv=new Map;function t4(n,t){let e=re[t];if(e===void 0){const i=Qv.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}const e4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(e4,n4)}function n4(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function i4(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===n1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function s4(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xr:case _r:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r4(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===_r&&(t="ENVMAP_MODE_REFRACTION"),t}function a4(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yf:t="ENVMAP_BLENDING_MULTIPLY";break;case M1:t="ENVMAP_BLENDING_MIX";break;case y1:t="ENVMAP_BLENDING_ADD";break}return t}function o4(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function l4(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=i4(e),c=s4(e),h=r4(e),d=a4(e),f=o4(e),u=Zv(e),v=jv(r),g=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?re.tonemapping_pars_fragment:"",e.toneMapping!==hs?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Hc(a),a=td(a,e),a=ed(a,e),o=Hc(o),o=td(o,e),o=ed(o,e),a=nd(a),o=nd(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,_=M+p+o,E=K0(s,s.VERTEX_SHADER,y),R=K0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,E),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(w){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",T=s.getShaderInfoLog(E)||"",C=s.getShaderInfoLog(R)||"",I=L.trim(),k=T.trim(),z=C.trim();let N=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,R);else{const Y=Q0(s,E,"vertex"),lt=Q0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+Y+`
`+lt)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||z==="")&&(W=!1);W&&(w.diagnostics={runnable:N,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(R),S=new fo(s,g),x=Kv(s,g)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,Hv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}let c4=0;class h4{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new d4(t),e.set(t,i)),i}}class d4{constructor(t){this.id=c4++,this.code=t,this.usedTimes=0}}function f4(n,t,e,i,s,r,a){const o=new Ff,l=new h4,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,w,L,T){const C=L.fog,I=T.geometry,k=x.isMeshStandardMaterial?L.environment:null,z=(x.isMeshStandardMaterial?e:t).get(x.envMap||k),N=z&&z.mapping===zo?z.image.height:null,W=v[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=Y!==void 0?Y.length:0;let ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let ft,Ct,K,H;if(W){const ve=_i[W];ft=ve.vertexShader,Ct=ve.fragmentShader}else ft=x.vertexShader,Ct=x.fragmentShader,l.update(x),K=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);const et=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),Et=T.isInstancedMesh===!0,yt=T.isBatchedMesh===!0,kt=!!x.map,de=!!x.matcap,O=!!z,se=!!x.aoMap,Yt=!!x.lightMap,Wt=!!x.bumpMap,j=!!x.normalMap,wt=!!x.displacementMap,ht=!!x.emissiveMap,Ut=!!x.metalnessMap,ee=!!x.roughnessMap,zt=x.anisotropy>0,F=x.clearcoat>0,D=x.dispersion>0,Z=x.iridescence>0,st=x.sheen>0,rt=x.transmission>0,J=zt&&!!x.anisotropyMap,At=F&&!!x.clearcoatMap,gt=F&&!!x.clearcoatNormalMap,Nt=F&&!!x.clearcoatRoughnessMap,Ht=Z&&!!x.iridescenceMap,pt=Z&&!!x.iridescenceThicknessMap,Tt=st&&!!x.sheenColorMap,Zt=st&&!!x.sheenRoughnessMap,Bt=!!x.specularMap,xt=!!x.specularColorMap,Vt=!!x.specularIntensityMap,V=rt&&!!x.transmissionMap,mt=rt&&!!x.thicknessMap,Mt=!!x.gradientMap,Pt=!!x.alphaMap,vt=x.alphaTest>0,ct=!!x.alphaHash,Gt=!!x.extensions;let te=hs;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(te=n.toneMapping);const Te={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:Ct,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:yt,batchingColor:yt&&T._colorsTexture!==null,instancing:Et,instancingColor:Et&&T.instanceColor!==null,instancingMorph:Et&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Mr,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:de,envMap:O,envMapMode:O&&z.mapping,envMapCubeUVHeight:N,aoMap:se,lightMap:Yt,bumpMap:Wt,normalMap:j,displacementMap:f&&wt,emissiveMap:ht,normalMapObjectSpace:j&&x.normalMapType===D1,normalMapTangentSpace:j&&x.normalMapType===If,metalnessMap:Ut,roughnessMap:ee,anisotropy:zt,anisotropyMap:J,clearcoat:F,clearcoatMap:At,clearcoatNormalMap:gt,clearcoatRoughnessMap:Nt,dispersion:D,iridescence:Z,iridescenceMap:Ht,iridescenceThicknessMap:pt,sheen:st,sheenColorMap:Tt,sheenRoughnessMap:Zt,specularMap:Bt,specularColorMap:xt,specularIntensityMap:Vt,transmission:rt,transmissionMap:V,thicknessMap:mt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===dr&&x.alphaToCoverage===!1,alphaMap:Pt,alphaTest:vt,alphaHash:ct,combine:x.combine,mapUv:kt&&g(x.map.channel),aoMapUv:se&&g(x.aoMap.channel),lightMapUv:Yt&&g(x.lightMap.channel),bumpMapUv:Wt&&g(x.bumpMap.channel),normalMapUv:j&&g(x.normalMap.channel),displacementMapUv:wt&&g(x.displacementMap.channel),emissiveMapUv:ht&&g(x.emissiveMap.channel),metalnessMapUv:Ut&&g(x.metalnessMap.channel),roughnessMapUv:ee&&g(x.roughnessMap.channel),anisotropyMapUv:J&&g(x.anisotropyMap.channel),clearcoatMapUv:At&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&g(x.sheenRoughnessMap.channel),specularMapUv:Bt&&g(x.specularMap.channel),specularColorMapUv:xt&&g(x.specularColorMap.channel),specularIntensityMapUv:Vt&&g(x.specularIntensityMap.channel),transmissionMapUv:V&&g(x.transmissionMap.channel),thicknessMapUv:mt&&g(x.thicknessMap.channel),alphaMapUv:Pt&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(j||zt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(kt||Pt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:T.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)b.push(w),b.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(M(b,x),y(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function M(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function y(x,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),x.push(o.mask)}function _(x){const b=v[x.type];let w;if(b){const L=_i[b];w=wm.clone(L.uniforms)}else w=x.uniforms;return w}function E(x,b){let w;for(let L=0,T=h.length;L<T;L++){const C=h[L];if(C.cacheKey===b){w=C,++w.usedTimes;break}}return w===void 0&&(w=new l4(n,b,x,r),h.push(w)),w}function R(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function A(x){l.remove(x)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:S}}function u4(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function p4(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,u,v,g,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=g,p.group=m),t++,p}function o(d,f,u,v,g,m){const p=a(d,f,u,v,g,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,v,g,m){const p=a(d,f,u,v,g,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||p4),i.length>1&&i.sort(f||sd),s.length>1&&s.sort(f||sd)}function h(){for(let d=t,f=n.length;d<f;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function m4(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new rd,n.set(i,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function g4(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function v4(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let b4=0;function x4(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _4(n){const t=new g4,e=v4(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new Ce,a=new Ce;function o(c){let h=0,d=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let u=0,v=0,g=0,m=0,p=0,M=0,y=0,_=0,E=0,R=0,A=0;c.sort(x4);for(let x=0,b=c.length;x<b;x++){const w=c[x],L=w.color,T=w.intensity,C=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*T,d+=L.g*T,f+=L.b*T;else if(w.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(w.sh.coefficients[k],T);A++}else if(w.isDirectionalLight){const k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const z=w.shadow,N=e.get(w);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=w.shadow.matrix,M++}i.directional[u]=k,u++}else if(w.isSpotLight){const k=t.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(L).multiplyScalar(T),k.distance=C,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,i.spot[g]=k;const z=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,z.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[g]=z.matrix,w.castShadow){const N=e.get(w);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=I,_++}g++}else if(w.isRectAreaLight){const k=t.get(w);k.color.copy(L).multiplyScalar(T),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=k,m++}else if(w.isPointLight){const k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){const z=w.shadow,N=e.get(w);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,i.pointShadow[v]=N,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=w.shadow.matrix,y++}i.point[v]=k,v++}else if(w.isHemisphereLight){const k=t.get(w);k.skyColor.copy(w.color).multiplyScalar(T),k.groundColor.copy(w.groundColor).multiplyScalar(T),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const S=i.hash;(S.directionalLength!==u||S.pointLength!==v||S.spotLength!==g||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==M||S.numPointShadows!==y||S.numSpotShadows!==_||S.numSpotMaps!==E||S.numLightProbes!==A)&&(i.directional.length=u,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,S.directionalLength=u,S.pointLength=v,S.spotLength=g,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=M,S.numPointShadows=y,S.numSpotShadows=_,S.numSpotMaps=E,S.numLightProbes=A,i.version=b4++)}function l(c,h){let d=0,f=0,u=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ad(n){const t=new _4(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M4(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ad(n),t.set(s,[o])):r>=a.length?(o=new ad(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const y4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w4=`uniform sampler2D shadow_pass;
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
}`;function S4(n,t,e){let i=new $f;const s=new Lt,r=new Lt,a=new Re,o=new Zm({depthPacking:I1}),l=new jm,c={},h=e.maxTextureSize,d={[fs]:In,[In]:fs,[fn]:fn},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:y4,fragmentShader:w4}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const v=new Se;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new He(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let p=this.type;this.render=function(R,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const x=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),L=n.state;L.setBlending(cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const T=p!==Di&&this.type===Di,C=p===Di&&this.type!==Di;for(let I=0,k=R.length;I<k;I++){const z=R[I],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const W=N.getFrameExtents();if(s.multiply(W),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,N.mapSize.y=r.y)),N.map===null||T===!0||C===!0){const lt=this.type!==Di?{minFilter:Gn,magFilter:Gn}:{};N.map!==null&&N.map.dispose(),N.map=new ai(s.x,s.y,lt),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const Y=N.getViewportCount();for(let lt=0;lt<Y;lt++){const ut=N.getViewport(lt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),L.viewport(a),N.updateMatrices(z,lt),i=N.getFrustum(),_(A,S,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Di&&M(N,S),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,b,w)};function M(R,A){const S=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ai(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,S,f,g,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,S,u,g,null)}function y(R,A,S,x){let b=null;const w=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)b=w;else if(b=S.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=b.uuid,T=A.uuid;let C=c[L];C===void 0&&(C={},c[L]=C);let I=C[T];I===void 0&&(I=b.clone(),C[T]=I,A.addEventListener("dispose",E)),b=I}if(b.visible=A.visible,b.wireframe=A.wireframe,x===Di?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=n.properties.get(b);L.light=S}return b}function _(R,A,S,x,b){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Di)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);const T=t.update(R),C=R.material;if(Array.isArray(C)){const I=T.groups;for(let k=0,z=I.length;k<z;k++){const N=I[k],W=C[N.materialIndex];if(W&&W.visible){const Y=y(R,W,x,b);R.onBeforeShadow(n,R,A,S,T,Y,N),n.renderBufferDirect(S,null,T,Y,R,N),R.onAfterShadow(n,R,A,S,T,Y,N)}}}else if(C.visible){const I=y(R,C,x,b);R.onBeforeShadow(n,R,A,S,T,I,null),n.renderBufferDirect(S,null,T,I,R,null),R.onAfterShadow(n,R,A,S,T,I,null)}}const L=R.children;for(let T=0,C=L.length;T<C;T++)_(L[T],A,S,x,b)}function E(R){R.target.removeEventListener("dispose",E);for(const S in c){const x=c[S],b=R.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const T4={[ic]:sc,[rc]:lc,[ac]:cc,[br]:oc,[sc]:ic,[lc]:rc,[cc]:ac,[oc]:br};function E4(n,t){function e(){let V=!1;const mt=new Re;let Mt=null;const Pt=new Re(0,0,0,0);return{setMask:function(vt){Mt!==vt&&!V&&(n.colorMask(vt,vt,vt,vt),Mt=vt)},setLocked:function(vt){V=vt},setClear:function(vt,ct,Gt,te,Te){Te===!0&&(vt*=te,ct*=te,Gt*=te),mt.set(vt,ct,Gt,te),Pt.equals(mt)===!1&&(n.clearColor(vt,ct,Gt,te),Pt.copy(mt))},reset:function(){V=!1,Mt=null,Pt.set(-1,0,0,0)}}}function i(){let V=!1,mt=!1,Mt=null,Pt=null,vt=null;return{setReversed:function(ct){if(mt!==ct){const Gt=t.get("EXT_clip_control");ct?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),mt=ct;const te=vt;vt=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(ct){ct?et(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(ct){Mt!==ct&&!V&&(n.depthMask(ct),Mt=ct)},setFunc:function(ct){if(mt&&(ct=T4[ct]),Pt!==ct){switch(ct){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=ct}},setLocked:function(ct){V=ct},setClear:function(ct){vt!==ct&&(mt&&(ct=1-ct),n.clearDepth(ct),vt=ct)},reset:function(){V=!1,Mt=null,Pt=null,vt=null,mt=!1}}}function s(){let V=!1,mt=null,Mt=null,Pt=null,vt=null,ct=null,Gt=null,te=null,Te=null;return{setTest:function(ve){V||(ve?et(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(ve){mt!==ve&&!V&&(n.stencilMask(ve),mt=ve)},setFunc:function(ve,Ei,bi){(Mt!==ve||Pt!==Ei||vt!==bi)&&(n.stencilFunc(ve,Ei,bi),Mt=ve,Pt=Ei,vt=bi)},setOp:function(ve,Ei,bi){(ct!==ve||Gt!==Ei||te!==bi)&&(n.stencilOp(ve,Ei,bi),ct=ve,Gt=Ei,te=bi)},setLocked:function(ve){V=ve},setClear:function(ve){Te!==ve&&(n.clearStencil(ve),Te=ve)},reset:function(){V=!1,mt=null,Mt=null,Pt=null,vt=null,ct=null,Gt=null,te=null,Te=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],v=null,g=!1,m=null,p=null,M=null,y=null,_=null,E=null,R=null,A=new ie(0,0,0),S=0,x=!1,b=null,w=null,L=null,T=null,C=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,z=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=z>=2);let W=null,Y={};const lt=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),ft=new Re().fromArray(lt),Ct=new Re().fromArray(ut);function K(V,mt,Mt,Pt){const vt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(V,ct),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<Mt;Gt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(mt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return ct}const H={};H[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(br),Wt(!1),j(o0),et(n.CULL_FACE),se(cs);function et(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function ot(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Et(V,mt){return d[V]!==mt?(n.bindFramebuffer(V,mt),d[V]=mt,V===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),V===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(V,mt){let Mt=u,Pt=!1;if(V){Mt=f.get(mt),Mt===void 0&&(Mt=[],f.set(mt,Mt));const vt=V.textures;if(Mt.length!==vt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Gt=vt.length;ct<Gt;ct++)Mt[ct]=n.COLOR_ATTACHMENT0+ct;Mt.length=vt.length,Pt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(Mt)}function kt(V){return v!==V?(n.useProgram(V),v=V,!0):!1}const de={[Ss]:n.FUNC_ADD,[s1]:n.FUNC_SUBTRACT,[r1]:n.FUNC_REVERSE_SUBTRACT};de[a1]=n.MIN,de[o1]=n.MAX;const O={[l1]:n.ZERO,[c1]:n.ONE,[h1]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[g1]:n.SRC_ALPHA_SATURATE,[p1]:n.DST_COLOR,[f1]:n.DST_ALPHA,[d1]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[m1]:n.ONE_MINUS_DST_COLOR,[u1]:n.ONE_MINUS_DST_ALPHA,[v1]:n.CONSTANT_COLOR,[b1]:n.ONE_MINUS_CONSTANT_COLOR,[x1]:n.CONSTANT_ALPHA,[_1]:n.ONE_MINUS_CONSTANT_ALPHA};function se(V,mt,Mt,Pt,vt,ct,Gt,te,Te,ve){if(V===cs){g===!0&&(ot(n.BLEND),g=!1);return}if(g===!1&&(et(n.BLEND),g=!0),V!==i1){if(V!==m||ve!==x){if((p!==Ss||_!==Ss)&&(n.blendEquation(n.FUNC_ADD),p=Ss,_=Ss),ve)switch(V){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFunc(n.ONE,n.ONE);break;case l0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case c0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case l0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case c0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,y=null,E=null,R=null,A.set(0,0,0),S=0,m=V,x=ve}return}vt=vt||mt,ct=ct||Mt,Gt=Gt||Pt,(mt!==p||vt!==_)&&(n.blendEquationSeparate(de[mt],de[vt]),p=mt,_=vt),(Mt!==M||Pt!==y||ct!==E||Gt!==R)&&(n.blendFuncSeparate(O[Mt],O[Pt],O[ct],O[Gt]),M=Mt,y=Pt,E=ct,R=Gt),(te.equals(A)===!1||Te!==S)&&(n.blendColor(te.r,te.g,te.b,Te),A.copy(te),S=Te),m=V,x=!1}function Yt(V,mt){V.side===fn?ot(n.CULL_FACE):et(n.CULL_FACE);let Mt=V.side===In;mt&&(Mt=!Mt),Wt(Mt),V.blending===dr&&V.transparent===!1?se(cs):se(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Pt=V.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ht(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(V){b!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),b=V)}function j(V){V!==t1?(et(n.CULL_FACE),V!==w&&(V===o0?n.cullFace(n.BACK):V===e1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),w=V}function wt(V){V!==L&&(k&&n.lineWidth(V),L=V)}function ht(V,mt,Mt){V?(et(n.POLYGON_OFFSET_FILL),(T!==mt||C!==Mt)&&(n.polygonOffset(mt,Mt),T=mt,C=Mt)):ot(n.POLYGON_OFFSET_FILL)}function Ut(V){V?et(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function ee(V){V===void 0&&(V=n.TEXTURE0+I-1),W!==V&&(n.activeTexture(V),W=V)}function zt(V,mt,Mt){Mt===void 0&&(W===null?Mt=n.TEXTURE0+I-1:Mt=W);let Pt=Y[Mt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Y[Mt]=Pt),(Pt.type!==V||Pt.texture!==mt)&&(W!==Mt&&(n.activeTexture(Mt),W=Mt),n.bindTexture(V,mt||H[V]),Pt.type=V,Pt.texture=mt)}function F(){const V=Y[W];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(V){ft.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ft.copy(V))}function Zt(V){Ct.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Ct.copy(V))}function Bt(V,mt){let Mt=c.get(mt);Mt===void 0&&(Mt=new WeakMap,c.set(mt,Mt));let Pt=Mt.get(V);Pt===void 0&&(Pt=n.getUniformBlockIndex(mt,V.name),Mt.set(V,Pt))}function xt(V,mt){const Pt=c.get(mt).get(V);l.get(mt)!==Pt&&(n.uniformBlockBinding(mt,Pt,V.__bindingPointIndex),l.set(mt,Pt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,Y={},d={},f=new WeakMap,u=[],v=null,g=!1,m=null,p=null,M=null,y=null,_=null,E=null,R=null,A=new ie(0,0,0),S=0,x=!1,b=null,w=null,L=null,T=null,C=null,ft.set(0,0,n.canvas.width,n.canvas.height),Ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:ot,bindFramebuffer:Et,drawBuffers:yt,useProgram:kt,setBlending:se,setMaterial:Yt,setFlipSided:Wt,setCullFace:j,setLineWidth:wt,setPolygonOffset:ht,setScissorTest:Ut,activeTexture:ee,bindTexture:zt,unbindTexture:F,compressedTexImage2D:D,compressedTexImage3D:Z,texImage2D:Ht,texImage3D:pt,updateUBOMapping:Bt,uniformBlockBinding:xt,texStorage2D:gt,texStorage3D:Nt,texSubImage2D:st,texSubImage3D:rt,compressedTexSubImage2D:J,compressedTexSubImage3D:At,scissor:Tt,viewport:Zt,reset:Vt}}function R4(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,D){return u?new OffscreenCanvas(F,D):da("canvas")}function g(F,D,Z){let st=1;const rt=zt(F);if((rt.width>Z||rt.height>Z)&&(st=Z/Math.max(rt.width,rt.height)),st<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const J=Math.floor(st*rt.width),At=Math.floor(st*rt.height);d===void 0&&(d=v(J,At));const gt=D?v(J,At):d;return gt.width=J,gt.height=At,gt.getContext("2d").drawImage(F,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+J+"x"+At+")."),gt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,D,Z,st,rt=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let J=D;if(D===n.RED&&(Z===n.FLOAT&&(J=n.R32F),Z===n.HALF_FLOAT&&(J=n.R16F),Z===n.UNSIGNED_BYTE&&(J=n.R8)),D===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.R8UI),Z===n.UNSIGNED_SHORT&&(J=n.R16UI),Z===n.UNSIGNED_INT&&(J=n.R32UI),Z===n.BYTE&&(J=n.R8I),Z===n.SHORT&&(J=n.R16I),Z===n.INT&&(J=n.R32I)),D===n.RG&&(Z===n.FLOAT&&(J=n.RG32F),Z===n.HALF_FLOAT&&(J=n.RG16F),Z===n.UNSIGNED_BYTE&&(J=n.RG8)),D===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.RG8UI),Z===n.UNSIGNED_SHORT&&(J=n.RG16UI),Z===n.UNSIGNED_INT&&(J=n.RG32UI),Z===n.BYTE&&(J=n.RG8I),Z===n.SHORT&&(J=n.RG16I),Z===n.INT&&(J=n.RG32I)),D===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),Z===n.UNSIGNED_INT&&(J=n.RGB32UI),Z===n.BYTE&&(J=n.RGB8I),Z===n.SHORT&&(J=n.RGB16I),Z===n.INT&&(J=n.RGB32I)),D===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),Z===n.UNSIGNED_INT&&(J=n.RGBA32UI),Z===n.BYTE&&(J=n.RGBA8I),Z===n.SHORT&&(J=n.RGBA16I),Z===n.INT&&(J=n.RGBA32I)),D===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),D===n.RGBA){const At=rt?To:me.getTransfer(st);Z===n.FLOAT&&(J=n.RGBA32F),Z===n.HALF_FLOAT&&(J=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(J=At===_e?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(F,D){let Z;return F?D===null||D===Cs||D===oa?Z=n.DEPTH24_STENCIL8:D===zi?Z=n.DEPTH32F_STENCIL8:D===aa&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Cs||D===oa?Z=n.DEPTH_COMPONENT24:D===zi?Z=n.DEPTH_COMPONENT32F:D===aa&&(Z=n.DEPTH_COMPONENT16),Z}function E(F,D){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Gn&&F.minFilter!==Qn?Math.log2(Math.max(D.width,D.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?D.mipmaps.length:1}function R(F){const D=F.target;D.removeEventListener("dispose",R),S(D),D.isVideoTexture&&h.delete(D)}function A(F){const D=F.target;D.removeEventListener("dispose",A),b(D)}function S(F){const D=i.get(F);if(D.__webglInit===void 0)return;const Z=F.source,st=f.get(Z);if(st){const rt=st[D.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&x(F),Object.keys(st).length===0&&f.delete(Z)}i.remove(F)}function x(F){const D=i.get(F);n.deleteTexture(D.__webglTexture);const Z=F.source,st=f.get(Z);delete st[D.__cacheKey],a.memory.textures--}function b(F){const D=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(D.__webglFramebuffer[st]))for(let rt=0;rt<D.__webglFramebuffer[st].length;rt++)n.deleteFramebuffer(D.__webglFramebuffer[st][rt]);else n.deleteFramebuffer(D.__webglFramebuffer[st]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[st])}else{if(Array.isArray(D.__webglFramebuffer))for(let st=0;st<D.__webglFramebuffer.length;st++)n.deleteFramebuffer(D.__webglFramebuffer[st]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let st=0;st<D.__webglColorRenderbuffer.length;st++)D.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[st]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Z=F.textures;for(let st=0,rt=Z.length;st<rt;st++){const J=i.get(Z[st]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(Z[st])}i.remove(F)}let w=0;function L(){w=0}function T(){const F=w;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),w+=1,F}function C(F){const D=[];return D.push(F.wrapS),D.push(F.wrapT),D.push(F.wrapR||0),D.push(F.magFilter),D.push(F.minFilter),D.push(F.anisotropy),D.push(F.internalFormat),D.push(F.format),D.push(F.type),D.push(F.generateMipmaps),D.push(F.premultiplyAlpha),D.push(F.flipY),D.push(F.unpackAlignment),D.push(F.colorSpace),D.join()}function I(F,D){const Z=i.get(F);if(F.isVideoTexture&&Ut(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){const st=F.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Z,F,D);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+D)}function k(F,D){const Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){H(Z,F,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+D)}function z(F,D){const Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){H(Z,F,D);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+D)}function N(F,D){const Z=i.get(F);if(F.version>0&&Z.__version!==F.version){et(Z,F,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+D)}const W={[Hn]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},Y={[Gn]:n.NEAREST,[L1]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},lt={[k1]:n.NEVER,[B1]:n.ALWAYS,[U1]:n.LESS,[Df]:n.LEQUAL,[N1]:n.EQUAL,[z1]:n.GEQUAL,[F1]:n.GREATER,[O1]:n.NOTEQUAL};function ut(F,D){if(D.type===zi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Qn||D.magFilter===tl||D.magFilter===Ea||D.magFilter===Oi||D.minFilter===Qn||D.minFilter===tl||D.minFilter===Ea||D.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,W[D.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,W[D.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,W[D.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Y[D.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Y[D.minFilter]),D.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,lt[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Gn||D.minFilter!==Ea&&D.minFilter!==Oi||D.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function ft(F,D){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,D.addEventListener("dispose",R));const st=D.source;let rt=f.get(st);rt===void 0&&(rt={},f.set(st,rt));const J=C(D);if(J!==F.__cacheKey){rt[J]===void 0&&(rt[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),rt[J].usedTimes++;const At=rt[F.__cacheKey];At!==void 0&&(rt[F.__cacheKey].usedTimes--,At.usedTimes===0&&x(D)),F.__cacheKey=J,F.__webglTexture=rt[J].texture}return Z}function Ct(F,D,Z){return Math.floor(Math.floor(F/Z)/D)}function K(F,D,Z,st){const J=F.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,Z,st,D.data);else{J.sort((pt,Tt)=>pt.start-Tt.start);let At=0;for(let pt=1;pt<J.length;pt++){const Tt=J[At],Zt=J[pt],Bt=Tt.start+Tt.count,xt=Ct(Zt.start,D.width,4),Vt=Ct(Tt.start,D.width,4);Zt.start<=Bt+1&&xt===Vt&&Ct(Zt.start+Zt.count-1,D.width,4)===xt?Tt.count=Math.max(Tt.count,Zt.start+Zt.count-Tt.start):(++At,J[At]=Zt)}J.length=At+1;const gt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ht=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let pt=0,Tt=J.length;pt<Tt;pt++){const Zt=J[pt],Bt=Math.floor(Zt.start/4),xt=Math.ceil(Zt.count/4),Vt=Bt%D.width,V=Math.floor(Bt/D.width),mt=xt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,Vt,V,mt,Mt,Z,st,D.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function H(F,D,Z){let st=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(st=n.TEXTURE_3D);const rt=ft(F,D),J=D.source;e.bindTexture(st,F.__webglTexture,n.TEXTURE0+Z);const At=i.get(J);if(J.version!==At.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);const gt=me.getPrimaries(me.workingColorSpace),Nt=D.colorSpace===as?null:me.getPrimaries(D.colorSpace),Ht=D.colorSpace===as||gt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let pt=g(D.image,!1,s.maxTextureSize);pt=ee(D,pt);const Tt=r.convert(D.format,D.colorSpace),Zt=r.convert(D.type);let Bt=y(D.internalFormat,Tt,Zt,D.colorSpace,D.isVideoTexture);ut(st,D);let xt;const Vt=D.mipmaps,V=D.isVideoTexture!==!0,mt=At.__version===void 0||rt===!0,Mt=J.dataReady,Pt=E(D,pt);if(D.isDepthTexture)Bt=_(D.format===ca,D.type),mt&&(V?e.texStorage2D(n.TEXTURE_2D,1,Bt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,pt.width,pt.height,0,Tt,Zt,null));else if(D.isDataTexture)if(Vt.length>0){V&&mt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,Vt[0].width,Vt[0].height);for(let vt=0,ct=Vt.length;vt<ct;vt++)xt=Vt[vt],V?Mt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,xt.width,xt.height,Tt,Zt,xt.data):e.texImage2D(n.TEXTURE_2D,vt,Bt,xt.width,xt.height,0,Tt,Zt,xt.data);D.generateMipmaps=!1}else V?(mt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,pt.width,pt.height),Mt&&K(D,pt,Tt,Zt)):e.texImage2D(n.TEXTURE_2D,0,Bt,pt.width,pt.height,0,Tt,Zt,pt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){V&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,Vt[0].width,Vt[0].height,pt.depth);for(let vt=0,ct=Vt.length;vt<ct;vt++)if(xt=Vt[vt],D.format!==ti)if(Tt!==null)if(V){if(Mt)if(D.layerUpdates.size>0){const Gt=N0(xt.width,xt.height,D.format,D.type);for(const te of D.layerUpdates){const Te=xt.data.subarray(te*Gt/xt.data.BYTES_PER_ELEMENT,(te+1)*Gt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,te,xt.width,xt.height,1,Tt,Te)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,xt.width,xt.height,pt.depth,Tt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Bt,xt.width,xt.height,pt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,xt.width,xt.height,pt.depth,Tt,Zt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Bt,xt.width,xt.height,pt.depth,0,Tt,Zt,xt.data)}else{V&&mt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,Vt[0].width,Vt[0].height);for(let vt=0,ct=Vt.length;vt<ct;vt++)xt=Vt[vt],D.format!==ti?Tt!==null?V?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,xt.width,xt.height,Tt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Bt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Mt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,xt.width,xt.height,Tt,Zt,xt.data):e.texImage2D(n.TEXTURE_2D,vt,Bt,xt.width,xt.height,0,Tt,Zt,xt.data)}else if(D.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,pt.width,pt.height,pt.depth),Mt)if(D.layerUpdates.size>0){const vt=N0(pt.width,pt.height,D.format,D.type);for(const ct of D.layerUpdates){const Gt=pt.data.subarray(ct*vt/pt.data.BYTES_PER_ELEMENT,(ct+1)*vt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,pt.width,pt.height,1,Tt,Zt,Gt)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Zt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,pt.width,pt.height,pt.depth,0,Tt,Zt,pt.data);else if(D.isData3DTexture)V?(mt&&e.texStorage3D(n.TEXTURE_3D,Pt,Bt,pt.width,pt.height,pt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Zt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,pt.width,pt.height,pt.depth,0,Tt,Zt,pt.data);else if(D.isFramebufferTexture){if(mt)if(V)e.texStorage2D(n.TEXTURE_2D,Pt,Bt,pt.width,pt.height);else{let vt=pt.width,ct=pt.height;for(let Gt=0;Gt<Pt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,Bt,vt,ct,0,Tt,Zt,null),vt>>=1,ct>>=1}}else if(Vt.length>0){if(V&&mt){const vt=zt(Vt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,vt.width,vt.height)}for(let vt=0,ct=Vt.length;vt<ct;vt++)xt=Vt[vt],V?Mt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Tt,Zt,xt):e.texImage2D(n.TEXTURE_2D,vt,Bt,Tt,Zt,xt);D.generateMipmaps=!1}else if(V){if(mt){const vt=zt(pt);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,vt.width,vt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Zt,pt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Tt,Zt,pt);m(D)&&p(st),At.__version=J.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function et(F,D,Z){if(D.image.length!==6)return;const st=ft(F,D),rt=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Z);const J=i.get(rt);if(rt.version!==J.__version||st===!0){e.activeTexture(n.TEXTURE0+Z);const At=me.getPrimaries(me.workingColorSpace),gt=D.colorSpace===as?null:me.getPrimaries(D.colorSpace),Nt=D.colorSpace===as||At===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Ht=D.isCompressedTexture||D.image[0].isCompressedTexture,pt=D.image[0]&&D.image[0].isDataTexture,Tt=[];for(let ct=0;ct<6;ct++)!Ht&&!pt?Tt[ct]=g(D.image[ct],!0,s.maxCubemapSize):Tt[ct]=pt?D.image[ct].image:D.image[ct],Tt[ct]=ee(D,Tt[ct]);const Zt=Tt[0],Bt=r.convert(D.format,D.colorSpace),xt=r.convert(D.type),Vt=y(D.internalFormat,Bt,xt,D.colorSpace),V=D.isVideoTexture!==!0,mt=J.__version===void 0||st===!0,Mt=rt.dataReady;let Pt=E(D,Zt);ut(n.TEXTURE_CUBE_MAP,D);let vt;if(Ht){V&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Vt,Zt.width,Zt.height);for(let ct=0;ct<6;ct++){vt=Tt[ct].mipmaps;for(let Gt=0;Gt<vt.length;Gt++){const te=vt[Gt];D.format!==ti?Bt!==null?V?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,0,0,te.width,te.height,Bt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,Vt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,0,0,te.width,te.height,Bt,xt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,Vt,te.width,te.height,0,Bt,xt,te.data)}}}else{if(vt=D.mipmaps,V&&mt){vt.length>0&&Pt++;const ct=zt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Vt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(pt){V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Tt[ct].width,Tt[ct].height,Bt,xt,Tt[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Vt,Tt[ct].width,Tt[ct].height,0,Bt,xt,Tt[ct].data);for(let Gt=0;Gt<vt.length;Gt++){const Te=vt[Gt].image[ct].image;V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,0,0,Te.width,Te.height,Bt,xt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,Vt,Te.width,Te.height,0,Bt,xt,Te.data)}}else{V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Bt,xt,Tt[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Vt,Bt,xt,Tt[ct]);for(let Gt=0;Gt<vt.length;Gt++){const te=vt[Gt];V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,0,0,Bt,xt,te.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,Vt,Bt,xt,te.image[ct])}}}m(D)&&p(n.TEXTURE_CUBE_MAP),J.__version=rt.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function ot(F,D,Z,st,rt,J){const At=r.convert(Z.format,Z.colorSpace),gt=r.convert(Z.type),Nt=y(Z.internalFormat,At,gt,Z.colorSpace),Ht=i.get(D),pt=i.get(Z);if(pt.__renderTarget=D,!Ht.__hasExternalTextures){const Tt=Math.max(1,D.width>>J),Zt=Math.max(1,D.height>>J);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,J,Nt,Tt,Zt,D.depth,0,At,gt,null):e.texImage2D(rt,J,Nt,Tt,Zt,0,At,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),ht(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,rt,pt.__webglTexture,0,wt(D)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,rt,pt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(F,D,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,F),D.depthBuffer){const st=D.depthTexture,rt=st&&st.isDepthTexture?st.type:null,J=_(D.stencilBuffer,rt),At=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=wt(D);ht(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,J,D.width,D.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,J,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,J,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,F)}else{const st=D.textures;for(let rt=0;rt<st.length;rt++){const J=st[rt],At=r.convert(J.format,J.colorSpace),gt=r.convert(J.type),Nt=y(J.internalFormat,At,gt,J.colorSpace),Ht=wt(D);Z&&ht(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Nt,D.width,D.height):ht(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,Nt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(F,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=i.get(D.depthTexture);st.__renderTarget=D,(!st.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);const rt=st.__webglTexture,J=wt(D);if(D.depthTexture.format===la)ht(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(D.depthTexture.format===ca)ht(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function kt(F){const D=i.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==F.depthTexture){const st=F.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),st){const rt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,st.removeEventListener("dispose",rt)};st.addEventListener("dispose",rt),D.__depthDisposeCallback=rt}D.__boundDepthTexture=st}if(F.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const st=F.texture.mipmaps;st&&st.length>0?yt(D.__webglFramebuffer[0],F):yt(D.__webglFramebuffer,F)}else if(Z){D.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[st]),D.__webglDepthbuffer[st]===void 0)D.__webglDepthbuffer[st]=n.createRenderbuffer(),Et(D.__webglDepthbuffer[st],F,!1);else{const rt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=D.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,J)}}else{const st=F.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),Et(D.__webglDepthbuffer,F,!1);else{const rt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(F,D,Z){const st=i.get(F);D!==void 0&&ot(st.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&kt(F)}function O(F){const D=F.texture,Z=i.get(F),st=i.get(D);F.addEventListener("dispose",A);const rt=F.textures,J=F.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=D.version,a.memory.textures++),J){Z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[gt]=[];for(let Nt=0;Nt<D.mipmaps.length;Nt++)Z.__webglFramebuffer[gt][Nt]=n.createFramebuffer()}else Z.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let gt=0;gt<D.mipmaps.length;gt++)Z.__webglFramebuffer[gt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(At)for(let gt=0,Nt=rt.length;gt<Nt;gt++){const Ht=i.get(rt[gt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&ht(F)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){const Nt=rt[gt];Z.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[gt]);const Ht=r.convert(Nt.format,Nt.colorSpace),pt=r.convert(Nt.type),Tt=y(Nt.internalFormat,Ht,pt,Nt.colorSpace,F.isXRRenderTarget===!0),Zt=wt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Tt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(Z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ut(n.TEXTURE_CUBE_MAP,D);for(let gt=0;gt<6;gt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Nt=0;Nt<D.mipmaps.length;Nt++)ot(Z.__webglFramebuffer[gt][Nt],F,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt);else ot(Z.__webglFramebuffer[gt],F,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(D)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let gt=0,Nt=rt.length;gt<Nt;gt++){const Ht=rt[gt],pt=i.get(Ht);let Tt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),ut(Tt,Ht),ot(Z.__webglFramebuffer,F,Ht,n.COLOR_ATTACHMENT0+gt,Tt,0),m(Ht)&&p(Tt)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(gt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,st.__webglTexture),ut(gt,D),D.mipmaps&&D.mipmaps.length>0)for(let Nt=0;Nt<D.mipmaps.length;Nt++)ot(Z.__webglFramebuffer[Nt],F,D,n.COLOR_ATTACHMENT0,gt,Nt);else ot(Z.__webglFramebuffer,F,D,n.COLOR_ATTACHMENT0,gt,0);m(D)&&p(gt),e.unbindTexture()}F.depthBuffer&&kt(F)}function se(F){const D=F.textures;for(let Z=0,st=D.length;Z<st;Z++){const rt=D[Z];if(m(rt)){const J=M(F),At=i.get(rt).__webglTexture;e.bindTexture(J,At),p(J),e.unbindTexture()}}}const Yt=[],Wt=[];function j(F){if(F.samples>0){if(ht(F)===!1){const D=F.textures,Z=F.width,st=F.height;let rt=n.COLOR_BUFFER_BIT;const J=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(F),gt=D.length>1;if(gt)for(let Ht=0;Ht<D.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Nt=F.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ht=0;Ht<D.length;Ht++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Ht]);const pt=i.get(D[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,Z,st,0,0,Z,st,rt,n.NEAREST),l===!0&&(Yt.length=0,Wt.length=0,Yt.push(n.COLOR_ATTACHMENT0+Ht),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Yt.push(J),Wt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Wt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Ht=0;Ht<D.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,At.__webglColorRenderbuffer[Ht]);const pt=i.get(D[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const D=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function wt(F){return Math.min(s.maxSamples,F.samples)}function ht(F){const D=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ut(F){const D=a.render.frame;h.get(F)!==D&&(h.set(F,D),F.update())}function ee(F,D){const Z=F.colorSpace,st=F.format,rt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Mr&&Z!==as&&(me.getTransfer(Z)===_e?(st!==ti||rt!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function zt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=de,this.setupRenderTarget=O,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ht}function A4(n,t){function e(i,s=as){let r;const a=me.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===gh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===Tf)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===mh)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===ba)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Cf)return n.RGB;if(i===ti)return n.RGBA;if(i===la)return n.DEPTH_COMPONENT;if(i===ca)return n.DEPTH_STENCIL;if(i===Lf)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Pf)return n.RG;if(i===xh)return n.RG_INTEGER;if(i===_h)return n.RGBA_INTEGER;if(i===oo||i===lo||i===co||i===ho)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===uc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===vc||i===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===vc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xc||i===_c||i===Mc||i===yc||i===wc||i===Sc||i===Tc||i===Ec||i===Rc||i===Ac||i===Cc||i===Lc||i===Pc||i===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===kc||i===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Fc||i===Oc||i===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const C4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L4=`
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

}`;class P4{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Zf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new De({vertexShader:C4,fragmentShader:L4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I4 extends Tr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,v=null;const g=typeof XRWebGLBinding<"u",m=new P4,p={},M=e.getContextAttributes();let y=null,_=null;const E=[],R=[],A=new Lt;let S=null;const x=new an;x.viewport=new Re;const b=new an;b.viewport=new Re;const w=[x,b],L=new Qm;let T=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=E[H];return et===void 0&&(et=new Ml,E[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=E[H];return et===void 0&&(et=new Ml,E[H]=et),et.getGripSpace()},this.getHand=function(H){let et=E[H];return et===void 0&&(et=new Ml,E[H]=et),et.getHandSpace()};function I(H){const et=R.indexOf(H.inputSource);if(et===-1)return;const ot=E[et];ot!==void 0&&(ot.update(H.inputSource,H.frame,c||a),ot.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let H=0;H<E.length;H++){const et=R[H];et!==null&&(R[H]=null,E[H].disconnect(et))}T=null,C=null,m.reset();for(const H in p)delete p[H];t.setRenderTarget(y),u=null,f=null,d=null,s=null,_=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Et=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?ca:la,Et=M.stencil?oa:Cs);const kt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ai(f.textureWidth,f.textureHeight,{format:ti,type:Xi,depthTexture:new Yf(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ai(u.framebufferWidth,u.framebufferHeight,{format:ti,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(H){for(let et=0;et<H.removed.length;et++){const ot=H.removed[et],Et=R.indexOf(ot);Et>=0&&(R[Et]=null,E[Et].disconnect(ot))}for(let et=0;et<H.added.length;et++){const ot=H.added[et];let Et=R.indexOf(ot);if(Et===-1){for(let kt=0;kt<E.length;kt++)if(kt>=R.length){R.push(ot),Et=kt;break}else if(R[kt]===null){R[kt]=ot,Et=kt;break}if(Et===-1)break}const yt=E[Et];yt&&yt.connect(ot)}}const N=new B,W=new B;function Y(H,et,ot){N.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(ot.matrixWorld);const Et=N.distanceTo(W),yt=et.projectionMatrix.elements,kt=ot.projectionMatrix.elements,de=yt[14]/(yt[10]-1),O=yt[14]/(yt[10]+1),se=(yt[9]+1)/yt[5],Yt=(yt[9]-1)/yt[5],Wt=(yt[8]-1)/yt[0],j=(kt[8]+1)/kt[0],wt=de*Wt,ht=de*j,Ut=Et/(-Wt+j),ee=Ut*-Wt;if(et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ee),H.translateZ(Ut),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),yt[10]===-1)H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const zt=de+Ut,F=O+Ut,D=wt-ee,Z=ht+(Et-ee),st=se*O/F*zt,rt=Yt*O/F*zt;H.projectionMatrix.makePerspective(D,Z,st,rt,zt,F),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function lt(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let et=H.near,ot=H.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),L.near=b.near=x.near=et,L.far=b.far=x.far=ot,(T!==L.near||C!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),T=L.near,C=L.far),L.layers.mask=H.layers.mask|6,x.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;const Et=H.parent,yt=L.cameras;lt(L,Et);for(let kt=0;kt<yt.length;kt++)lt(yt[kt],Et);yt.length===2?Y(L,x,b):L.projectionMatrix.copy(x.projectionMatrix),ut(H,L,Et)};function ut(H,et,ot){ot===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(ot.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ha*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(H){return p[H]};let ft=null;function Ct(H,et){if(h=et.getViewerPose(c||a),v=et,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Et=!1;ot.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let O=0;O<ot.length;O++){const se=ot[O];let Yt=null;if(u!==null)Yt=u.getViewport(se);else{const j=d.getViewSubImage(f,se);Yt=j.viewport,O===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let Wt=w[O];Wt===void 0&&(Wt=new an,Wt.layers.enable(O),Wt.viewport=new Re,w[O]=Wt),Wt.matrix.fromArray(se.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(se.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),O===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(Wt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const O=d.getDepthInformation(ot[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(yt&&yt.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let O=0;O<ot.length;O++){const se=ot[O].camera;if(se){let Yt=p[se];Yt||(Yt=new Zf,p[se]=Yt);const Wt=d.getCameraImage(se);Yt.sourceTexture=Wt}}}}for(let ot=0;ot<E.length;ot++){const Et=R[ot],yt=E[ot];Et!==null&&yt!==void 0&&yt.update(Et,et,c||a)}ft&&ft(H,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),v=null}const K=new eu;K.setAnimationLoop(Ct),this.setAnimationLoop=function(H){ft=H},this.dispose=function(){}}}const _s=new $i,D4=new Ce;function k4(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===In&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===In&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,_s.copy(_),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(D4.makeRotationFromEuler(_s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U4(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;i.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(v(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const E=y.program;i.updateUBOMapping(M,E);const R=t.render.frame;r[M.id]!==R&&(f(M),r[M.id]=R)}function h(M){const y=d();M.__bindingPointIndex=y;const _=n.createBuffer(),E=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=s[M.id],_=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,A=_.length;R<A;R++){const S=Array.isArray(_[R])?_[R]:[_[R]];for(let x=0,b=S.length;x<b;x++){const w=S[x];if(u(w,R,x,E)===!0){const L=w.__offset,T=Array.isArray(w.value)?w.value:[w.value];let C=0;for(let I=0;I<T.length;I++){const k=T[I],z=g(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,L+C,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,y,_,E){const R=M.value,A=y+"_"+_;if(E[A]===void 0)return typeof R=="number"||typeof R=="boolean"?E[A]=R:E[A]=R.clone(),!0;{const S=E[A];if(typeof R=="number"||typeof R=="boolean"){if(S!==R)return E[A]=R,!0}else if(S.equals(R)===!1)return S.copy(R),!0}return!1}function v(M){const y=M.uniforms;let _=0;const E=16;for(let A=0,S=y.length;A<S;A++){const x=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,w=x.length;b<w;b++){const L=x[b],T=Array.isArray(L.value)?L.value:[L.value];for(let C=0,I=T.length;C<I;C++){const k=T[C],z=g(k),N=_%E,W=N%z.boundary,Y=N+W;_+=W,Y!==0&&E-Y<z.storage&&(_+=E-Y),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=z.storage}}}const R=_%E;return R>0&&(_+=E-R),M.__size=_,M.__cache={},this}function g(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class N4{constructor(t={}){const{canvas:e=im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=rn;let R=0,A=0,S=null,x=-1,b=null;const w=new Re,L=new Re;let T=null;const C=new ie(0);let I=0,k=e.width,z=e.height,N=1,W=null,Y=null;const lt=new Re(0,0,k,z),ut=new Re(0,0,k,z);let ft=!1;const Ct=new $f;let K=!1,H=!1;const et=new Ce,ot=new B,Et=new Re,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function de(){return S===null?N:1}let O=i;function se(U,$){return e.getContext(U,$)}try{const U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ph}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){const $="webgl2";if(O=se($,U),O===null)throw se($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Yt,Wt,j,wt,ht,Ut,ee,zt,F,D,Z,st,rt,J,At,gt,Nt,Ht,pt,Tt,Zt,Bt,xt,Vt;function V(){Yt=new $3(O),Yt.init(),Bt=new A4(O,Yt),Wt=new z3(O,Yt,t,Bt),j=new E4(O,Yt),Wt.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),wt=new Z3(O),ht=new u4,Ut=new R4(O,Yt,j,ht,Wt,Bt,wt),ee=new G3(_),zt=new X3(_),F=new e2(O),xt=new F3(O,F),D=new q3(O,F,wt,xt),Z=new K3(O,D,F,wt),pt=new j3(O,Wt,Ut),gt=new B3(ht),st=new f4(_,ee,zt,Yt,Wt,xt,gt),rt=new k4(_,ht),J=new m4,At=new M4(Yt),Ht=new N3(_,ee,zt,j,Z,u,l),Nt=new S4(_,Z,Wt),Vt=new U4(O,wt,Wt,j),Tt=new O3(O,Yt,wt),Zt=new Y3(O,Yt,wt),wt.programs=st.programs,_.capabilities=Wt,_.extensions=Yt,_.properties=ht,_.renderLists=J,_.shadowMap=Nt,_.state=j,_.info=wt}V();const mt=new I4(_,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const U=Yt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Yt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(k,z,!1))},this.getSize=function(U){return U.set(k,z)},this.setSize=function(U,$,nt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=U,z=$,e.width=Math.floor(U*N),e.height=Math.floor($*N),nt===!0&&(e.style.width=U+"px",e.style.height=$+"px"),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(k*N,z*N).floor()},this.setDrawingBufferSize=function(U,$,nt){k=U,z=$,N=nt,e.width=Math.floor(U*nt),e.height=Math.floor($*nt),this.setViewport(0,0,U,$)},this.getCurrentViewport=function(U){return U.copy(w)},this.getViewport=function(U){return U.copy(lt)},this.setViewport=function(U,$,nt,it){U.isVector4?lt.set(U.x,U.y,U.z,U.w):lt.set(U,$,nt,it),j.viewport(w.copy(lt).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(ut)},this.setScissor=function(U,$,nt,it){U.isVector4?ut.set(U.x,U.y,U.z,U.w):ut.set(U,$,nt,it),j.scissor(L.copy(ut).multiplyScalar(N).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(U){j.setScissorTest(ft=U)},this.setOpaqueSort=function(U){W=U},this.setTransparentSort=function(U){Y=U},this.getClearColor=function(U){return U.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(U=!0,$=!0,nt=!0){let it=0;if(U){let q=!1;if(S!==null){const bt=S.texture.format;q=bt===_h||bt===xh||bt===bh}if(q){const bt=S.texture.type,Rt=bt===Xi||bt===Cs||bt===aa||bt===oa||bt===gh||bt===vh,Ft=Ht.getClearColor(),It=Ht.getClearAlpha(),jt=Ft.r,Jt=Ft.g,Xt=Ft.b;Rt?(v[0]=jt,v[1]=Jt,v[2]=Xt,v[3]=It,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=jt,g[1]=Jt,g[2]=Xt,g[3]=It,O.clearBufferiv(O.COLOR,0,g))}else it|=O.COLOR_BUFFER_BIT}$&&(it|=O.DEPTH_BUFFER_BIT),nt&&(it|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht.dispose(),J.dispose(),At.dispose(),ht.dispose(),ee.dispose(),zt.dispose(),Z.dispose(),xt.dispose(),Vt.dispose(),st.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",bi),mt.removeEventListener("sessionend",$h),us.stop()};function Mt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const U=wt.autoReset,$=Nt.enabled,nt=Nt.autoUpdate,it=Nt.needsUpdate,q=Nt.type;V(),wt.autoReset=U,Nt.enabled=$,Nt.autoUpdate=nt,Nt.needsUpdate=it,Nt.type=q}function vt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ct(U){const $=U.target;$.removeEventListener("dispose",ct),Gt($)}function Gt(U){te(U),ht.remove(U)}function te(U){const $=ht.get(U).programs;$!==void 0&&($.forEach(function(nt){st.releaseProgram(nt)}),U.isShaderMaterial&&st.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,nt,it,q,bt){$===null&&($=yt);const Rt=q.isMesh&&q.matrixWorld.determinant()<0,Ft=Vu(U,$,nt,it,q);j.setMaterial(it,Rt);let It=nt.index,jt=1;if(it.wireframe===!0){if(It=D.getWireframeAttribute(nt),It===void 0)return;jt=2}const Jt=nt.drawRange,Xt=nt.attributes.position;let ce=Jt.start*jt,xe=(Jt.start+Jt.count)*jt;bt!==null&&(ce=Math.max(ce,bt.start*jt),xe=Math.min(xe,(bt.start+bt.count)*jt)),It!==null?(ce=Math.max(ce,0),xe=Math.min(xe,It.count)):Xt!=null&&(ce=Math.max(ce,0),xe=Math.min(xe,Xt.count));const Fe=xe-ce;if(Fe<0||Fe===1/0)return;xt.setup(q,it,Ft,nt,It);let Le,Me=Tt;if(It!==null&&(Le=F.get(It),Me=Zt,Me.setIndex(Le)),q.isMesh)it.wireframe===!0?(j.setLineWidth(it.wireframeLinewidth*de()),Me.setMode(O.LINES)):Me.setMode(O.TRIANGLES);else if(q.isLine){let $t=it.linewidth;$t===void 0&&($t=1),j.setLineWidth($t*de()),q.isLineSegments?Me.setMode(O.LINES):q.isLineLoop?Me.setMode(O.LINE_LOOP):Me.setMode(O.LINE_STRIP)}else q.isPoints?Me.setMode(O.POINTS):q.isSprite&&Me.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const $t=q._multiDrawStarts,ke=q._multiDrawCounts,ue=q._multiDrawCount,kn=It?F.get(It).bytesPerElement:1,Ns=ht.get(it).currentProgram.getUniforms();for(let Un=0;Un<ue;Un++)Ns.setValue(O,"_gl_DrawID",Un),Me.render($t[Un]/kn,ke[Un])}else if(q.isInstancedMesh)Me.renderInstances(ce,Fe,q.count);else if(nt.isInstancedBufferGeometry){const $t=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,ke=Math.min(nt.instanceCount,$t);Me.renderInstances(ce,Fe,ke)}else Me.render(ce,Fe)};function Te(U,$,nt){U.transparent===!0&&U.side===fn&&U.forceSinglePass===!1?(U.side=In,U.needsUpdate=!0,Ta(U,$,nt),U.side=fs,U.needsUpdate=!0,Ta(U,$,nt),U.side=fn):Ta(U,$,nt)}this.compile=function(U,$,nt=null){nt===null&&(nt=U),p=At.get(nt),p.init($),y.push(p),nt.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),U!==nt&&U.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const it=new Set;return U.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const bt=q.material;if(bt)if(Array.isArray(bt))for(let Rt=0;Rt<bt.length;Rt++){const Ft=bt[Rt];Te(Ft,nt,q),it.add(Ft)}else Te(bt,nt,q),it.add(bt)}),p=y.pop(),it},this.compileAsync=function(U,$,nt=null){const it=this.compile(U,$,nt);return new Promise(q=>{function bt(){if(it.forEach(function(Rt){ht.get(Rt).currentProgram.isReady()&&it.delete(Rt)}),it.size===0){q(U);return}setTimeout(bt,10)}Yt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ve=null;function Ei(U){ve&&ve(U)}function bi(){us.stop()}function $h(){us.start()}const us=new eu;us.setAnimationLoop(Ei),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(U){ve=U,mt.setAnimationLoop(U),U===null?us.stop():us.start()},mt.addEventListener("sessionstart",bi),mt.addEventListener("sessionend",$h),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,$,S),p=At.get(U,y.length),p.init($),y.push(p),et.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Ct.setFromProjectionMatrix(et,yi,$.reversedDepth),H=this.localClippingEnabled,K=gt.init(this.clippingPlanes,H),m=J.get(U,M.length),m.init(),M.push(m),mt.enabled===!0&&mt.isPresenting===!0){const bt=_.xr.getDepthSensingMesh();bt!==null&&Zo(bt,$,-1/0,_.sortObjects)}Zo(U,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,Y),kt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,kt&&Ht.addToRenderList(m,U),this.info.render.frame++,K===!0&&gt.beginShadows();const nt=p.state.shadowsArray;Nt.render(nt,U,$),K===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=m.opaque,q=m.transmissive;if(p.setupLights(),$.isArrayCamera){const bt=$.cameras;if(q.length>0)for(let Rt=0,Ft=bt.length;Rt<Ft;Rt++){const It=bt[Rt];Yh(it,q,U,It)}kt&&Ht.render(U);for(let Rt=0,Ft=bt.length;Rt<Ft;Rt++){const It=bt[Rt];qh(m,U,It,It.viewport)}}else q.length>0&&Yh(it,q,U,$),kt&&Ht.render(U),qh(m,U,$);S!==null&&A===0&&(Ut.updateMultisampleRenderTarget(S),Ut.updateRenderTargetMipmap(S)),U.isScene===!0&&U.onAfterRender(_,U,$),xt.resetDefaultState(),x=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&gt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Zo(U,$,nt,it){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)nt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Ct.intersectsSprite(U)){it&&Et.setFromMatrixPosition(U.matrixWorld).applyMatrix4(et);const Rt=Z.update(U),Ft=U.material;Ft.visible&&m.push(U,Rt,Ft,nt,Et.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Ct.intersectsObject(U))){const Rt=Z.update(U),Ft=U.material;if(it&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Et.copy(U.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Et.copy(Rt.boundingSphere.center)),Et.applyMatrix4(U.matrixWorld).applyMatrix4(et)),Array.isArray(Ft)){const It=Rt.groups;for(let jt=0,Jt=It.length;jt<Jt;jt++){const Xt=It[jt],ce=Ft[Xt.materialIndex];ce&&ce.visible&&m.push(U,Rt,ce,nt,Et.z,Xt)}}else Ft.visible&&m.push(U,Rt,Ft,nt,Et.z,null)}}const bt=U.children;for(let Rt=0,Ft=bt.length;Rt<Ft;Rt++)Zo(bt[Rt],$,nt,it)}function qh(U,$,nt,it){const q=U.opaque,bt=U.transmissive,Rt=U.transparent;p.setupLightsView(nt),K===!0&&gt.setGlobalState(_.clippingPlanes,nt),it&&j.viewport(w.copy(it)),q.length>0&&Sa(q,$,nt),bt.length>0&&Sa(bt,$,nt),Rt.length>0&&Sa(Rt,$,nt),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Yh(U,$,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new ai(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?ba:Xi,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const bt=p.state.transmissionRenderTarget[it.id],Rt=it.viewport||w;bt.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);const Ft=_.getRenderTarget(),It=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(bt),_.getClearColor(C),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),kt&&Ht.render(nt);const Jt=_.toneMapping;_.toneMapping=hs;const Xt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),K===!0&&gt.setGlobalState(_.clippingPlanes,it),Sa(U,nt,it),Ut.updateMultisampleRenderTarget(bt),Ut.updateRenderTargetMipmap(bt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let xe=0,Fe=$.length;xe<Fe;xe++){const Le=$[xe],Me=Le.object,$t=Le.geometry,ke=Le.material,ue=Le.group;if(ke.side===fn&&Me.layers.test(it.layers)){const kn=ke.side;ke.side=In,ke.needsUpdate=!0,Zh(Me,nt,it,$t,ke,ue),ke.side=kn,ke.needsUpdate=!0,ce=!0}}ce===!0&&(Ut.updateMultisampleRenderTarget(bt),Ut.updateRenderTargetMipmap(bt))}_.setRenderTarget(Ft,It,jt),_.setClearColor(C,I),Xt!==void 0&&(it.viewport=Xt),_.toneMapping=Jt}function Sa(U,$,nt){const it=$.isScene===!0?$.overrideMaterial:null;for(let q=0,bt=U.length;q<bt;q++){const Rt=U[q],Ft=Rt.object,It=Rt.geometry,jt=Rt.group;let Jt=Rt.material;Jt.allowOverride===!0&&it!==null&&(Jt=it),Ft.layers.test(nt.layers)&&Zh(Ft,$,nt,It,Jt,jt)}}function Zh(U,$,nt,it,q,bt){U.onBeforeRender(_,$,nt,it,q,bt),U.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),q.onBeforeRender(_,$,nt,it,U,bt),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,_.renderBufferDirect(nt,$,it,q,U,bt),q.side=fs,q.needsUpdate=!0,_.renderBufferDirect(nt,$,it,q,U,bt),q.side=fn):_.renderBufferDirect(nt,$,it,q,U,bt),U.onAfterRender(_,$,nt,it,q,bt)}function Ta(U,$,nt){$.isScene!==!0&&($=yt);const it=ht.get(U),q=p.state.lights,bt=p.state.shadowsArray,Rt=q.state.version,Ft=st.getParameters(U,q.state,bt,$,nt),It=st.getProgramCacheKey(Ft);let jt=it.programs;it.environment=U.isMeshStandardMaterial?$.environment:null,it.fog=$.fog,it.envMap=(U.isMeshStandardMaterial?zt:ee).get(U.envMap||it.environment),it.envMapRotation=it.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,jt===void 0&&(U.addEventListener("dispose",ct),jt=new Map,it.programs=jt);let Jt=jt.get(It);if(Jt!==void 0){if(it.currentProgram===Jt&&it.lightsStateVersion===Rt)return Kh(U,Ft),Jt}else Ft.uniforms=st.getUniforms(U),U.onBeforeCompile(Ft,_),Jt=st.acquireProgram(Ft,It),jt.set(It,Jt),it.uniforms=Ft.uniforms;const Xt=it.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Xt.clippingPlanes=gt.uniform),Kh(U,Ft),it.needsLights=Xu(U),it.lightsStateVersion=Rt,it.needsLights&&(Xt.ambientLightColor.value=q.state.ambient,Xt.lightProbe.value=q.state.probe,Xt.directionalLights.value=q.state.directional,Xt.directionalLightShadows.value=q.state.directionalShadow,Xt.spotLights.value=q.state.spot,Xt.spotLightShadows.value=q.state.spotShadow,Xt.rectAreaLights.value=q.state.rectArea,Xt.ltc_1.value=q.state.rectAreaLTC1,Xt.ltc_2.value=q.state.rectAreaLTC2,Xt.pointLights.value=q.state.point,Xt.pointLightShadows.value=q.state.pointShadow,Xt.hemisphereLights.value=q.state.hemi,Xt.directionalShadowMap.value=q.state.directionalShadowMap,Xt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xt.spotShadowMap.value=q.state.spotShadowMap,Xt.spotLightMatrix.value=q.state.spotLightMatrix,Xt.spotLightMap.value=q.state.spotLightMap,Xt.pointShadowMap.value=q.state.pointShadowMap,Xt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=Jt,it.uniformsList=null,Jt}function jh(U){if(U.uniformsList===null){const $=U.currentProgram.getUniforms();U.uniformsList=fo.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function Kh(U,$){const nt=ht.get(U);nt.outputColorSpace=$.outputColorSpace,nt.batching=$.batching,nt.batchingColor=$.batchingColor,nt.instancing=$.instancing,nt.instancingColor=$.instancingColor,nt.instancingMorph=$.instancingMorph,nt.skinning=$.skinning,nt.morphTargets=$.morphTargets,nt.morphNormals=$.morphNormals,nt.morphColors=$.morphColors,nt.morphTargetsCount=$.morphTargetsCount,nt.numClippingPlanes=$.numClippingPlanes,nt.numIntersection=$.numClipIntersection,nt.vertexAlphas=$.vertexAlphas,nt.vertexTangents=$.vertexTangents,nt.toneMapping=$.toneMapping}function Vu(U,$,nt,it,q){$.isScene!==!0&&($=yt),Ut.resetTextureUnits();const bt=$.fog,Rt=it.isMeshStandardMaterial?$.environment:null,Ft=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Mr,It=(it.isMeshStandardMaterial?zt:ee).get(it.envMap||Rt),jt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Jt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Xt=!!nt.morphAttributes.position,ce=!!nt.morphAttributes.normal,xe=!!nt.morphAttributes.color;let Fe=hs;it.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Fe=_.toneMapping);const Le=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Me=Le!==void 0?Le.length:0,$t=ht.get(it),ke=p.state.lights;if(K===!0&&(H===!0||U!==b)){const Mn=U===b&&it.id===x;gt.setState(it,U,Mn)}let ue=!1;it.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ke.state.version||$t.outputColorSpace!==Ft||q.isBatchedMesh&&$t.batching===!1||!q.isBatchedMesh&&$t.batching===!0||q.isBatchedMesh&&$t.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&$t.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&$t.instancing===!1||!q.isInstancedMesh&&$t.instancing===!0||q.isSkinnedMesh&&$t.skinning===!1||!q.isSkinnedMesh&&$t.skinning===!0||q.isInstancedMesh&&$t.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$t.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&$t.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&$t.instancingMorph===!1&&q.morphTexture!==null||$t.envMap!==It||it.fog===!0&&$t.fog!==bt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==gt.numPlanes||$t.numIntersection!==gt.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==Jt||$t.morphTargets!==Xt||$t.morphNormals!==ce||$t.morphColors!==xe||$t.toneMapping!==Fe||$t.morphTargetsCount!==Me)&&(ue=!0):(ue=!0,$t.__version=it.version);let kn=$t.currentProgram;ue===!0&&(kn=Ta(it,$,q));let Ns=!1,Un=!1,Rr=!1;const Ue=kn.getUniforms(),Wn=$t.uniforms;if(j.useProgram(kn.program)&&(Ns=!0,Un=!0,Rr=!0),it.id!==x&&(x=it.id,Un=!0),Ns||b!==U){j.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ue.setValue(O,"projectionMatrix",U.projectionMatrix),Ue.setValue(O,"viewMatrix",U.matrixWorldInverse);const Rn=Ue.map.cameraPosition;Rn!==void 0&&Rn.setValue(O,ot.setFromMatrixPosition(U.matrixWorld)),Wt.logarithmicDepthBuffer&&Ue.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ue.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),b!==U&&(b=U,Un=!0,Rr=!0)}if(q.isSkinnedMesh){Ue.setOptional(O,q,"bindMatrix"),Ue.setOptional(O,q,"bindMatrixInverse");const Mn=q.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ue.setValue(O,"boneTexture",Mn.boneTexture,Ut))}q.isBatchedMesh&&(Ue.setOptional(O,q,"batchingTexture"),Ue.setValue(O,"batchingTexture",q._matricesTexture,Ut),Ue.setOptional(O,q,"batchingIdTexture"),Ue.setValue(O,"batchingIdTexture",q._indirectTexture,Ut),Ue.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Ue.setValue(O,"batchingColorTexture",q._colorsTexture,Ut));const Xn=nt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&pt.update(q,nt,kn),(Un||$t.receiveShadow!==q.receiveShadow)&&($t.receiveShadow=q.receiveShadow,Ue.setValue(O,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Wn.envMap.value=It,Wn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&$.environment!==null&&(Wn.envMapIntensity.value=$.environmentIntensity),Un&&(Ue.setValue(O,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&Wu(Wn,Rr),bt&&it.fog===!0&&rt.refreshFogUniforms(Wn,bt),rt.refreshMaterialUniforms(Wn,it,N,z,p.state.transmissionRenderTarget[U.id]),fo.upload(O,jh($t),Wn,Ut)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(fo.upload(O,jh($t),Wn,Ut),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ue.setValue(O,"center",q.center),Ue.setValue(O,"modelViewMatrix",q.modelViewMatrix),Ue.setValue(O,"normalMatrix",q.normalMatrix),Ue.setValue(O,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Mn=it.uniformsGroups;for(let Rn=0,jo=Mn.length;Rn<jo;Rn++){const ps=Mn[Rn];Vt.update(ps,kn),Vt.bind(ps,kn)}}return kn}function Wu(U,$){U.ambientLightColor.needsUpdate=$,U.lightProbe.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function Xu(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(U,$,nt){const it=ht.get(U);it.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),ht.get(U.texture).__webglTexture=$,ht.get(U.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,$){const nt=ht.get(U);nt.__webglFramebuffer=$,nt.__useDefaultFramebuffer=$===void 0};const $u=O.createFramebuffer();this.setRenderTarget=function(U,$=0,nt=0){S=U,R=$,A=nt;let it=!0,q=null,bt=!1,Rt=!1;if(U){const It=ht.get(U);if(It.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(O.FRAMEBUFFER,null),it=!1;else if(It.__webglFramebuffer===void 0)Ut.setupRenderTarget(U);else if(It.__hasExternalTextures)Ut.rebindTextures(U,ht.get(U.texture).__webglTexture,ht.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Xt=U.depthTexture;if(It.__boundDepthTexture!==Xt){if(Xt!==null&&ht.has(Xt)&&(U.width!==Xt.image.width||U.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(U)}}const jt=U.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Rt=!0);const Jt=ht.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[$])?q=Jt[$][nt]:q=Jt[$],bt=!0):U.samples>0&&Ut.useMultisampledRTT(U)===!1?q=ht.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[nt]:q=Jt,w.copy(U.viewport),L.copy(U.scissor),T=U.scissorTest}else w.copy(lt).multiplyScalar(N).floor(),L.copy(ut).multiplyScalar(N).floor(),T=ft;if(nt!==0&&(q=$u),j.bindFramebuffer(O.FRAMEBUFFER,q)&&it&&j.drawBuffers(U,q),j.viewport(w),j.scissor(L),j.setScissorTest(T),bt){const It=ht.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,It.__webglTexture,nt)}else if(Rt){const It=$;for(let jt=0;jt<U.textures.length;jt++){const Jt=ht.get(U.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,Jt.__webglTexture,nt,It)}}else if(U!==null&&nt!==0){const It=ht.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,nt)}x=-1},this.readRenderTargetPixels=function(U,$,nt,it,q,bt,Rt,Ft=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ht.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It){j.bindFramebuffer(O.FRAMEBUFFER,It);try{const jt=U.textures[Ft],Jt=jt.format,Xt=jt.type;if(!Wt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-it&&nt>=0&&nt<=U.height-q&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels($,nt,it,q,Bt.convert(Jt),Bt.convert(Xt),bt))}finally{const jt=S!==null?ht.get(S).__webglFramebuffer:null;j.bindFramebuffer(O.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(U,$,nt,it,q,bt,Rt,Ft=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ht.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It)if($>=0&&$<=U.width-it&&nt>=0&&nt<=U.height-q){j.bindFramebuffer(O.FRAMEBUFFER,It);const jt=U.textures[Ft],Jt=jt.format,Xt=jt.type;if(!Wt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels($,nt,it,q,Bt.convert(Jt),Bt.convert(Xt),0);const xe=S!==null?ht.get(S).__webglFramebuffer:null;j.bindFramebuffer(O.FRAMEBUFFER,xe);const Fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sm(O,Fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.deleteBuffer(ce),O.deleteSync(Fe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,$=null,nt=0){const it=Math.pow(2,-nt),q=Math.floor(U.image.width*it),bt=Math.floor(U.image.height*it),Rt=$!==null?$.x:0,Ft=$!==null?$.y:0;Ut.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,Rt,Ft,q,bt),j.unbindTexture()};const qu=O.createFramebuffer(),Yu=O.createFramebuffer();this.copyTextureToTexture=function(U,$,nt=null,it=null,q=0,bt=null){bt===null&&(q!==0?(fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=q,q=0):bt=0);let Rt,Ft,It,jt,Jt,Xt,ce,xe,Fe;const Le=U.isCompressedTexture?U.mipmaps[bt]:U.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Ft=nt.max.y-nt.min.y,It=nt.isBox3?nt.max.z-nt.min.z:1,jt=nt.min.x,Jt=nt.min.y,Xt=nt.isBox3?nt.min.z:0;else{const Xn=Math.pow(2,-q);Rt=Math.floor(Le.width*Xn),Ft=Math.floor(Le.height*Xn),U.isDataArrayTexture?It=Le.depth:U.isData3DTexture?It=Math.floor(Le.depth*Xn):It=1,jt=0,Jt=0,Xt=0}it!==null?(ce=it.x,xe=it.y,Fe=it.z):(ce=0,xe=0,Fe=0);const Me=Bt.convert($.format),$t=Bt.convert($.type);let ke;$.isData3DTexture?(Ut.setTexture3D($,0),ke=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ut.setTexture2DArray($,0),ke=O.TEXTURE_2D_ARRAY):(Ut.setTexture2D($,0),ke=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);const ue=O.getParameter(O.UNPACK_ROW_LENGTH),kn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ns=O.getParameter(O.UNPACK_SKIP_PIXELS),Un=O.getParameter(O.UNPACK_SKIP_ROWS),Rr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Le.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Le.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const Ue=U.isDataArrayTexture||U.isData3DTexture,Wn=$.isDataArrayTexture||$.isData3DTexture;if(U.isDepthTexture){const Xn=ht.get(U),Mn=ht.get($),Rn=ht.get(Xn.__renderTarget),jo=ht.get(Mn.__renderTarget);j.bindFramebuffer(O.READ_FRAMEBUFFER,Rn.__webglFramebuffer),j.bindFramebuffer(O.DRAW_FRAMEBUFFER,jo.__webglFramebuffer);for(let ps=0;ps<It;ps++)Ue&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.get(U).__webglTexture,q,Xt+ps),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.get($).__webglTexture,bt,Fe+ps)),O.blitFramebuffer(jt,Jt,Rt,Ft,ce,xe,Rt,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);j.bindFramebuffer(O.READ_FRAMEBUFFER,null),j.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||U.isRenderTargetTexture||ht.has(U)){const Xn=ht.get(U),Mn=ht.get($);j.bindFramebuffer(O.READ_FRAMEBUFFER,qu),j.bindFramebuffer(O.DRAW_FRAMEBUFFER,Yu);for(let Rn=0;Rn<It;Rn++)Ue?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xn.__webglTexture,q,Xt+Rn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xn.__webglTexture,q),Wn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,bt,Fe+Rn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,bt),q!==0?O.blitFramebuffer(jt,Jt,Rt,Ft,ce,xe,Rt,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):Wn?O.copyTexSubImage3D(ke,bt,ce,xe,Fe+Rn,jt,Jt,Rt,Ft):O.copyTexSubImage2D(ke,bt,ce,xe,jt,Jt,Rt,Ft);j.bindFramebuffer(O.READ_FRAMEBUFFER,null),j.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Wn?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(ke,bt,ce,xe,Fe,Rt,Ft,It,Me,$t,Le.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(ke,bt,ce,xe,Fe,Rt,Ft,It,Me,Le.data):O.texSubImage3D(ke,bt,ce,xe,Fe,Rt,Ft,It,Me,$t,Le):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,ce,xe,Rt,Ft,Me,$t,Le.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,ce,xe,Le.width,Le.height,Me,Le.data):O.texSubImage2D(O.TEXTURE_2D,bt,ce,xe,Rt,Ft,Me,$t,Le);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ns),O.pixelStorei(O.UNPACK_SKIP_ROWS,Un),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Rr),bt===0&&$.generateMipmaps&&O.generateMipmap(ke),j.unbindTexture()},this.initRenderTarget=function(U){ht.get(U).__webglFramebuffer===void 0&&Ut.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ut.setTextureCube(U,0):U.isData3DTexture?Ut.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ut.setTexture2DArray(U,0):Ut.setTexture2D(U,0),j.unbindTexture()},this.resetState=function(){R=0,A=0,S=null,j.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}function F4(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Se;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let v=0;v<u.count;++v)d.push(u.getX(v)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=od(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let g=0;g<a[h].length;++g)u.push(a[h][g][f]);const v=od(u);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function od(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ln(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let v=0;v<e;v++){const g=h.getComponent(f,v);o.setComponent(f+d,v,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Nr=new B;function qn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Nr.copy(t),Nr[i]=0,Nr.normalize();const c=.5*a/(a+o),h=1-Nr.angleTo(n)/l;return Math.sign(Nr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Ph extends Ps{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,v=d.length/6,g=new B,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/v)){case 0:g.set(1,0,0),u[M+0]=qn(g,c,"z","y",r,i),u[M+1]=1-qn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[M+0]=1-qn(g,c,"z","y",r,i),u[M+1]=1-qn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[M+0]=1-qn(g,c,"x","z",r,t),u[M+1]=qn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),u[M+0]=1-qn(g,c,"x","z",r,t),u[M+1]=1-qn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),u[M+0]=1-qn(g,c,"x","y",r,t),u[M+1]=1-qn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[M+0]=qn(g,c,"x","y",r,t),u[M+1]=1-qn(g,c,"y","x",r,e);break}}static fromJSON(t){return new Ph(t.width,t.height,t.depth,t.segments,t.radius)}}function ge(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Dm(i);return s.colorSpace=rn,s.anisotropy=4,s}function Ot(n,t){return new Go({color:n,map:t||null,side:fn})}function Dt(n,t,e,i=0,s=0,r=0){const a=new He(t,e);return n.add(a),a.position.set(i,s,r),a}function X(n,t,e,i,s,r,a,o,l=0){return Dt(n,l?new Ph(r,a,o,2,l):new Ps(r,a,o),t,e,i,s)}function Ne(n,t,e,i,s,r,a){return Dt(n,new Yi(r,a),t,e,i,s)}function ii(n){const t=new Map;for(const e of[...n.children]){if(!(e instanceof He))continue;const i=t.get(e.material)||[];e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry;s.applyMatrix4(e.matrix),s.attributes.uv||s.setAttribute("uv",new Qt(new Float32Array(2*s.attributes.position.count),2)),i.push(s),t.set(e.material,i),n.remove(e)}t.forEach((e,i)=>{const s=F4(e);Dt(n,s,i);for(const r of e)r.dispose()})}const O4=ge(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.64],[.32,.28],[.56,.105],[.85,.02],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function Ye(n,t,e,i,s,r,a,o=1){const l=new Ao(new wh({map:O4,color:t,opacity:o,transparent:!0,depthWrite:!1,blending:wo}));return l.position.set(e,i,s),l.scale.set(r,a,1),n.add(l),l}function Ih(){const n=new Uint8Array(1048576);let t=877;for(let i=0;i<n.length;i++)t=Math.imul(t,1664525)+1013904223|0,n[i]=t>>>24;const e=new Xf(n,512,512,ti);return e.wrapS=e.wrapT=Hn,e.magFilter=Qn,e.minFilter=Oi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const Vc={shiden:[.312,.613,.151,0],fuji:[.385,.628,.112,.004],kiri:[.237,.604,.111,.018],anzu:[.339,.596,.178,.014],yoimi:[.359,.592,.131,.039],wakaba:[.274,.575,.151,.052],seto:[.404,.605,.118,.042],hakurei:[.281,.599,.144,.014],ibuki:[.374,.606,.159,.036]};function z4(n){const{square:t,hatch:e,low:i}=n;return Ot(16777215,ge(512,128,s=>{const r=s.createLinearGradient(0,0,0,128);if(["#020615","#435261","#233850","#7b95aa","#223346","#aac9d7","#111420"].forEach((o,l)=>r.addColorStop(l/6,o)),s.fillStyle=r,s.fillRect(0,0,512,128),n.vintage){const o=n.id==="shiden"||n.id==="kiri"?2:1;for(let l=0;l<o;l++){s.fillStyle="#141827",s.fillRect(403/o*l+5,9,403/o-4,110);const c=n.id==="nagi",h=s.createLinearGradient(0,16,0,112);(c?["#b45417","#fff586","#f9b536","#b25b22"]:["#595756","#f4e5b5","#fcf9e5","#979283"]).forEach((d,f)=>h.addColorStop(f/3,d)),s.fillStyle=h,s.shadowBlur=21,s.shadowColor=c?"#ff8211":"#ffeab3",s.fillRect(403/o*l+16,21,403/o-27,85),s.fillStyle=c?"#ffe169":"#fffef6",s.beginPath(),s.ellipse(403/o*(l+.5),62,68/o,31,0,0,Math.PI*2),s.fill()}s.fillStyle="#ff9429",s.fillRect(425,8,68,112),s.fillStyle="#13172836";for(let l=0;l<512;l+=8)s.fillRect(l,0,2,128);return}if(n.modern){s.fillStyle="#08121e",s.fillRect(0,0,512,128);const o=n.id==="guren"?4:n.id==="tsuki"?2:3;for(let l=0;l<o;l++){const c=320/o,h=76+l*c;s.fillStyle="#183652",s.fillRect(h,12,c-12,75),s.fillStyle="#81d3ff",s.shadowBlur=24,s.shadowColor="#399dff",s.fillRect(h+7,25,c-26,44),s.fillStyle="#efffff",s.fillRect(h+14,32,c-40,26)}s.shadowColor="#6adfff",s.shadowBlur=16,s.lineWidth=12,s.lineJoin="round",s.beginPath(),s.moveTo(16,41),s.lineTo(78,104),s.lineTo(399,104),s.lineTo(481,21),(n.id==="sora"||n.id==="reika")&&s.lineTo(411,21),s.strokeStyle="#e9ffff",s.stroke(),s.fillStyle="#fbaf47",s.fillRect(483,15,11,79);return}const a=i?3:2;for(let o=0;o<a;o++){const l=16+404*(o+.5)/a,c=404/a*.46,h=o===0?46:50;s.fillStyle="#060e18b5",s.beginPath(),s.roundRect(l-c,11,c*2,104,t?7:39),s.fill(),s.save(),s.translate(l,64),s.scale(t?1.49:e?1.26:1.13,1);const d=s.createRadialGradient(0,0,1,0,0,h);[[0,"white"],[.41,"#e6fbff"],[.6,"#76c2f7"],[.66,"#49728c"],[.79,"#0a192b"],[.85,"#90bcdd"],[.91,"#cee6ef"],[1,"#2d445b"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),s.shadowColor="#92dfff",s.shadowBlur=19,s.fillStyle=d,s.beginPath(),s.arc(0,0,h,0,2*Math.PI),s.fill(),s.restore()}s.fillStyle="#45230f",s.fillRect(429,8,77,112);for(let o=0;o<9;o++)s.fillStyle=o%2?"#ff9a20":"#ffce7f",s.fillRect(436+o*7,15,6,93);s.fillStyle="#ffffff25";for(let o=0;o<508;o+=6)s.fillRect(o,0,1,128);s.fillStyle="#deefffa7",s.fillRect(9,9,407,4),s.fillStyle="#d8f4ff",s.shadowColor="#60e8ff",s.shadowBlur=13,s.fillRect(17,108,385,5)}))}function B4(){const n=ge(256,64,t=>{t.fillStyle="#03060d",t.fillRect(0,0,256,64),t.strokeStyle="#1b2433",t.lineWidth=1;for(let e=-64;e<320;e+=7)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()});return Ot(16777215,n)}const Dh=new wr().load("./workshop.webp",()=>{window.dispatchEvent(new Event("probeloaded"))});Dh.wrapS=Hn;const au=`
uniform sampler2D garage;
vec3 radiance(vec2 uv,float blur){
  vec3 h=textureLod(garage,uv,blur).rgb;
  vec3 rgb=(exp2(h*8.5)-1.)/18.;
  float l=dot(rgb,vec3(.24,.67,.09));
  return mix(rgb,vec3(l),.34)*vec3(.84,1.,1.26);
}`,tt=(n,t,e)=>n+(t-n)*e,Oe=(n,t,e)=>wi.smoothstep(e,n,t);function ou(n,t,e){return[tt(n[0],t[0],e),tt(n[1],t[1],e),tt(n[2],t[2],e)]}function _t(n,t=0,e=0,i=0){return[n[0]+t,n[1]+e,n[2]+i]}function Pe(n){const t=n.slice(1).map(([i,s],r)=>(s-n[r][1])/(i-n[r][0])),e=n.map((i,s)=>{if(!s)return t[0];if(s===t.length)return t[s-1];const r=t[s-1],a=t[s];return r*a<=0?0:2*r*a/(r+a)});return i=>{const s=n.findIndex(h=>h[0]>=i);if(s<1)return n[s===0?0:n.length-1][1];const[r,a]=n[s-1],[o,l]=n[s],c=(i-r)/(o-r);return tt(a,l,c*c*(3-2*c))+(o-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function at(n,t,e,i,s){const r=[],a=[],o=[];for(let c=0;c<=i;c++)for(let h=0;h<=e;h++){const d=h/e,f=c/i;if(r.push(...s(d,f)),a.push(d,f),h<e&&c<i){const u=c*(e+1)+h,v=u+e+1;o.push(u,u+1,v,v,u+1,v+1)}}const l=new Se;return l.setAttribute("position",new Qt(r,3)),l.setAttribute("uv",new Qt(a,2)),l.setIndex(o),l.computeVertexNormals(),Dt(n,l,t)}function dt(n,t,e,i,s){const r=new Kf(Array.from({length:e+1},(a,o)=>new B(...s(o/e))));Dt(n,new Ah(r,e,i,4,!1),t)}function G4(){const t=new Uint8Array(262144);for(let r=0;r<t.length;r+=4)t[r]=t[r+1]=128,t[r+3]=255;let e=1211;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<1250;r++){const a=i()*256,o=i()*256,l=.63+2.57*i()**4,c=1+.6*i();for(let h=Math.floor(o-l*c);h<=o+l*c;h++)for(let d=Math.floor(a-l);d<=a+l;d++){const f=(d-a)/l,u=(h-o)/(l*c),v=f*f+u*u;if(v>=1)continue;const g=4*((d&255)+256*(h&255));t[g]=128+f*126,t[g+1]=128+u*126,t[g+2]=Math.min(255,(1-v)*650)}}const s=new Xf(t,256,256);return s.wrapS=s.wrapT=Hn,s.minFilter=Oi,s.magFilter=Qn,s.generateMipmaps=!0,s.needsUpdate=!0,s}let ld;function nr(n,t,e){const i=e==="glass"||e==="windshield";return new De({side:fn,uniforms:{garage:{value:Dh},studio:{value:!1},wetness:{value:0},travel:{value:0},scenery:{value:0},cedar:{value:t},bearing:{value:0},verge:{value:0},night:{value:!1},lantern:{value:new B},braking:{value:0},drops:{value:ld??(ld=G4())},base:{value:new ie(n)},city:{value:t}},defines:{IS_GLASS:Number(i),REAR_WINDOW:+(e==="windshield"),IS_METAL:+(e==="metal"),IS_TRIM:+(e==="trim")},vertexShader:`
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
      }`})}function uo(n,t,e,i,s,r=.012){at(n,e,13,6,i);for(const a of[0,1,2,3])at(n,t,11,3,(l,c)=>{const h=(c-.3)*r*1.5;let[d,f]=[[l,-h],[1+h,l],[l,1+h],[-h,l]][a];return _t(i(d,f),0,0,s*(.002+.013*Math.sin(Math.PI*c)))})}function H4(n,t,e,i){const{snout:s,modern:r,gt:a,id:o,open:l,hatch:c,square:h,vintage:d,low:f,touring:u}=t,{paint:v,metal:g,trim:m,smoke:p}=e,M=o==="guren"||o==="enrai"||o==="hayate",y=o==="ibuki",_=o==="hakurei"||o==="kagero",E=(R,A)=>{const S=R*2-1,x=M?.496+.102*Math.sin(A*2.68):u?.491-.084*A:l?.455-.113*(1-A)**2:_?.552-.069*A:c?.406+.082*A:.518-.046*A,b=M?.015*S*S:l?.058*S*S:.006*S*S,w=M?.176:_?.19:.204,L=M?.511:l?.467:_?.456:d?.388:.43;return s(x*S*(1-(l?.128:.044)*(2*A-1)**6),tt(w,L,A)+b*(1-.63*A),.018)};uo(n,a||l?m:v,i,E,-1,.031);for(let R=0;R<(d?3:5);R++)at(n,M?p:m,16,1,(A,S)=>_t(E(A,.146+.138*R+.028*S),0,0,-.011));if(!f&&!M){const R=(A,S)=>{const x=Vc[o]?Vc[o][0]-.064:y?.307:u?.285:_?.244:c?.189:.246;return s((2*A-1)*(x+.041*S),.535+(u?.148:h?.124:.092)*S,.013)};if(uo(n,u?g:m,i,R,-1,.062),u&&!d)for(let A=0;A<10;A++)at(n,g,2,4,(S,x)=>_t(R(.055+A*.097+.009*S,x),0,0,-.009));for(const A of[-1,1])X(n,g,.014*A,.587,-2.152,.018,.068,.021,.005).rotation.z=A*-.46}for(const R of[-1,1]){const A=(S,x)=>{const b=M?tt(.555+.119*x,.922-.022*x,S):l?tt(.563+.089*x,.814+.036*x,S):tt(.578+.039*x,.866-.027*x,S),w=M?.181+.241*x+.061*S:y?.211+.234*x:.23+.158*x+.026*S;return s(R*(b-.018*(2*S-1)*(2*x-1)**4),w,.019)};if(uo(n,M?m:v,i,A,-1,.052),M||r||l)for(let S=0;S<(l?1:3);S++)at(n,S===2&&r?g:m,9,3,(x,b)=>_t(A(x,(l?.54:.22+S*.256)+.069*b),0,0,-.015-.022*b));else{const S=y?.076:d?.035:.042,x=A(.522,.481);for(const[b,w]of[m,g,p].entries()){const L=Dt(n,new ni(S*(1-b*.143),16,9),w,..._t(x,0,0,.008-b*.011));L.scale.z=.52}}(a||r)&&at(n,m,16,5,(S,x)=>s(R*(.451+.534*S),.12+.046*x+.06*S**4,.045+.009*Math.sin(x*Math.PI)))}if(at(n,m,34,3,(R,A)=>s((2*R-1)*.99,.122+.036*A,a?.042:.017)),h&&!t.design)for(const R of[-1,1])for(let A=0;A<4;A++)at(n,m,4,2,(S,x)=>_t(t.top(R*(.23+S*.23),-1.57+A*.08+x*.046),0,.006))}function Wc(n,t,e,i,s,r,a){const o=a?1:-1;for(const l of[-1,1]){const c=e+r*.378*l,h=i+r*.171,d=a&&l<0,f=d?.012:.0086;Dt(n,new Ve(f,f,.003,12),t.trim,c,h,s+o*.0016).rotation.x=o*Math.PI*.5,Dt(n,new Ve(f*.74,f*.89,d?.008:.005,d?12:6),t.metal,c,h,s+o*.005).rotation.x=o*Math.PI*.5,d?Dt(n,new xn(.0055,10),t.trim,c,h,s+.0095):X(n,t.black,c,h,s+o*.008,.008,.0011,.001).rotation.z=.57*l}if(a){X(n,t.trim,e,i+r*.271,s+.003,r*.92,.014,.023,.004);for(const l of[-1,1])X(n,t.black,e+l*r*.264,i+r*.257,s+.008,.062,.009,.018),X(n,t.metal,e+l*r*.264,i+r*.25,s+.009,.049,.005,.012)}}const cd=new WeakMap;function V4(n,t,e){const i=cd.get(n);if(i)return i;const s=t.metal.uniforms,r=new De({side:fn,uniforms:{studio:s.studio,night:s.night,heat:{value:e}},vertexShader:`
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
    }`});return cd.set(n,r),r}function lu(n,t,e,i,s,r,a,o){const l=[[.78,-.147],[.94,-.057],[.98,-.033],[.994,-.003],[1,.002],[.954,.005],[.902,.003],[.882,-.011],[.841,-.036],[.8,-.05]];at(n,V4(n,t,o),32,l.length-1,(h,d)=>{const f=Math.PI*2*h,[u,v]=l[Math.round(d*(l.length-1))],g=r*u;return[e+g*a*Math.cos(f),i+g*Math.sin(f),s+v+r*.2*Math.sin(f)]});const c=Dt(n,new xn(r*.855,28),t.black,e,i,s-.04);c.scale.x=a}function W4(n,t,e,i){const{id:s,modern:r,gt:a,tail:o,touring:l,vintage:c,hatch:h}=t,{metal:d,trim:f,paint:u,black:v,light:g}=e,m=s==="guren"||s==="enrai",p=m||s==="hayate"||s==="tsuki",M=s==="guren",y=s==="momo",_=!y&&!c&&(r||m||t.gold||s==="homura"||s==="yoimi"),E=M?.046:r?.048:a?.061:c?.037:.049,R=c?.158:p?.212:.165,A=y?.08:M?.625:l?.637:p?.653:.591;if(Wc(n,e,0,.408,2.171,.344,!0),Wc(n,e,t.low?-.278:h?.197:0,.397,-2.202,.34,!1),p||y){const S=w=>{const L=Math.abs(w);return m?.26+.125*L**2+.095*L**8:r?.219+.144*L*L:y?.298-.106*L*L:.205+.082*L*L},x=(w,L)=>{const T=w*2-1;return o(T*(.946-.026*L),tt(.114,S(T),L),.018)};at(n,f,38,9,x),dt(n,v,38,.007,w=>x(w,1)),(m||s==="hayate")&&(dt(n,u,34,.009,w=>_t(x(w,.917),0,0,.006)),X(n,v,0,.18,2.206,.205,.07,.019,.008),y||X(n,g,0,.193,2.223,.145,.035,.013,.004));const b=y?[-.544,-.318,.318,.544]:[-.429,-.239,-.128,.128,.239,.429];if(m)for(const w of b)at(n,f,10,5,(L,T)=>{const C=Math.PI*2*L;return[w*(1.158-.158*T)+.011*Math.sin(C),.086+T*(m?.149:.119),2.164+.126*Math.cos(C)-.026*T]})}(l||c)&&dt(n,d,39,.007,S=>o((S*2-1)*.969,.538,.01));for(const S of[-1,1]){if((!h||r)&&!c){const L=(T,C)=>{const I=m?.638+.215*T:.585+.224*T;return o(S*I,(m?.448:r?.386:.324)+.026*C+(m?.029:.008)*T,.023)};if(m){const T=(C,I)=>o(S*(.596+.263*C+.035*I),.361+(m?.143:.115)*I+.027*C,.018);uo(n,f,i,T,1,.053);for(let C=0;C<2;C++)at(n,f,8,2,(I,k)=>_t(T(I,.216+C*.221+k*.075),0,0,.016))}at(n,v,10,2,L),at(n,g,9,1,(T,C)=>_t(L(.047+.911*T,.164+.67*C),0,0,.003))}if(!y&&S>0&&!_)continue;const x=s==="tsuki"||s==="reika"||s==="seto"||s==="yoimi"?1.56:1,b=M?.147:E*x+.026,w=S*A;at(n,v,26,3,(L,T)=>{const C=2*Math.PI*L,I=w+Math.cos(C)*b*T;return o(I/(t.square?.904:.879),R+Math.sin(C)*(E+.026)*T,.025)});for(const L of M?[-.065,.065]:[0])lu(n,e,w+L,R,o((w+L)/.901,R)[2]+.085,E,x,m||a)}return{x:-A,y:R,twin:_||y}}const Ma={shiden:{photos:["r3033","r3034"],file:"./panels/shiden.webp",source:"Skyline RS-X · R30",front:.754,rear:.908,roll:.07,plate:.644,lights:[.518,.77,.682,.098],sockets:[.679,.679,.094,.094],spoiler:"lip"},kagero:{photos:["skyF2","skyR2"],file:"./panels/kagero.webp",source:"Skyline GT-R · R34",front:.752,rear:.946,roll:.23,plate:.362,lights:[.484,.79,.735,.112],sockets:[.718,.747,.094,.122],spoiler:"blade"},hakurei:{photos:["gtr11","gtr0"],file:"./panels/hakurei.webp",source:"Skyline GT-R · R32",front:.697,rear:.909,roll:.21,plate:.355,lights:[.512,.785,.695,.095],sockets:[.699,.702,.103,.103],spoiler:"bridge"},homura:{photos:["rx7159","fdR"],file:"./panels/homura.webp",source:"RX-7 · FD3S",front:.64,rear:.851,roll:.48,plate:.318,lights:[.59,.765,.735,.077],spoiler:"bridge"},yoimi:{photos:["r33F","r33R"],file:"./panels/yoimi.webp",source:"Skyline GTS · R33",front:.728,rear:.934,roll:.28,plate:.307,lights:[.478,.767,.689,.099],sockets:[.689,.696,.091,.104]},raijin:{photos:["suF2","suR"],file:"./panels/raijin.webp",source:"Supra RZ · A80",front:.652,rear:.913,roll:.429,plate:.366,lights:[.582,.758,.683,.068],spoiler:"arch"},wakaba:{photos:["cvF","cvR"],file:"./panels/wakaba.webp",source:"Civic Type R · EK",front:.713,rear:.953,roll:.27,plate:.724,lights:[.774,.898,.737,.084]},anzu:{photos:["efF","efR"],file:"./panels/anzu.webp",source:"Civic SiR · EF9",front:.738,rear:.943,roll:.11,plate:.316,lights:[.525,.707,.72,.081]}},hd=new Map;function X4(n){const t=hd.get(n);if(t)return t;const e=new wr().load(n,()=>{window.dispatchEvent(new Event("probeloaded"))});return e.flipY=!1,e.anisotropy=4,hd.set(n,e),e}function $4(n,t){t.spoiler&&t.spoiler!=="lip"&&(n.defines.DECK_SHADOW=1);const e=n.clone();return e.uniforms.city=n.uniforms.city,e.uniforms.cedar=n.uniforms.cedar,e.uniforms.drops=n.uniforms.drops,e.uniforms.garage=n.uniforms.garage,e.uniforms.photograph={value:X4(t.file)},e.uniforms.braking={value:0},e.uniforms.bulbs={value:new Re(...t.lights)},e.uniforms.sockets={value:t.sockets?new Re(...t.sockets):new Re},e.uniforms.deckHeight={value:t.rear},e.defines.PHOTO_PANELS=1,e}function dd(n,t,e){const i=n.geometry.getAttribute("uv"),s=t==="rear"?0:t==="front"?416:768,r=t==="rear"?416:t==="front"?768:1024;for(let a=0;a<i.count;a++){const o=i.getX(a),l=e(o,i.getY(a));i.setXY(a,(2+o*1020)/1024,(s+2+(r-s-4)*l)/1024)}}function q4(n,t,e,i){const s=t?n.rear:n.front,r=(s-i)/(s-.115),a=Math.abs(e),o=n.roll*(t?.8:1),l=1-o*e*e-(1-o)*a**(n.roll<.14?34:16),c=(f,u)=>Math.exp(-(((r-f)/u)**2)),h=t?.058*c((s-n.plate)/(s-.115),.163)*(1-wi.smoothstep(a,.234,.321)):0;return((t?.313+.048*c(.634,.149)-.053*c(.996,.126)-.074*c(0,.102):.294+.049*c(.42,.102)+.059*c(.935,.083)-.092*c(.004,.219)-.034*c(.707,.147))-h)*l}function Y4(n,t,e,i){const{tail:s}=t,r=i.sockets;if(!(!r||!e.panels))for(const a of[-1,1])for(const o of[0,1]){const l=r[o],c=i.lights[o],h=r[o+2],d=(g,m)=>{const p=g*2*Math.PI;return[a*(c+Math.cos(p)*h*m/.9),l+Math.sin(p)*h*m]},f=(g,m,p,M,y)=>{at(n,g,36,3,(_,E)=>{const[R,A]=d(_,tt(m,p,E));return s(R,A,M+y*Math.sin(Math.PI*E))})};f(e.trim,.957,1.122,.008,.011),f(t.vintage?e.metal:e.paint,1.065,1.107,.009,.004);const v=at(n,e.panels,36,6,(g,m)=>{const[p,M]=d(g,m);return s(p,M,.014+.021*(1-m*m))}).geometry.getAttribute("uv");for(let g=0;g<v.count;g++){const[m,p]=d(v.getX(g),v.getY(g));v.setXY(g,.5+.5*m,2+(i.rear-p)/(i.rear-.115)*416/1024)}}}function Z4(n,t,e,i){const s=ge(480,64,a=>{const o=a.createLinearGradient(0,6,0,59);o.addColorStop(0,"#81909b"),o.addColorStop(.37,"#f1f4ff"),o.addColorStop(.51,"#b2c7dd"),o.addColorStop(.52,"#677891"),o.addColorStop(1,"#e5e8ef"),a.font="italic 900 52px Arial",a.textAlign="center";const l=e.split(" ")[0].split("").join("  ");a.lineWidth=6,a.strokeStyle="#10131c",a.strokeText(l,240,54,454),a.fillStyle=o,a.fillText(l,240,52,454)}),r=Ot(16777215,s);r.alphaTest=.32,at(n,r,16,3,(a,o)=>t.tail(.568*(a-.5),i+.06*(o-.5),.009))}function j4(n,t,e,i,s){const r=Ma[t.id],{front:a,rear:o,spoiler:l,lights:c}=r,{tail:h,snout:d,top:f}=t;if(Y4(n,t,e,r),r.sockets&&!t.vintage){Z4(n,t,s,.591),dt(n,e.trim,54,.0044,m=>h((m*2-1)*.978,.538+.018*(2*m-1)**2,.005));for(const m of[-1,1])dt(n,e.trim,20,.004,p=>h(m*(.322+.037*p+.009*Math.sin(p*Math.PI)),tt(.542,o-.012,p),.005)),dt(n,e.trim,16,.0035,p=>_t(f(m*(.37+.32*p),tt(1.84,t.rearBase+.023,p)),0,.004))}if(t.id==="kagero"||t.id==="hakurei")for(const m of[-1,1]){const p=(M,y,_,E)=>{at(n,M,14,5,(R,A)=>{const S=2*R-1,x=2*A-1;return h(m*(.633+y*S*(1-.045*x*x)),.427+_*x*(1-.063*S*S),E+.009*(1-S*S))})};p(e.trim,.13,.048,.012),p(t.id==="kagero"&&m<0?e.light:e.metal,.11,.035,.018);for(let M=0;M<3;M++)dt(n,e.trim,8,.0024,y=>h(m*(.527+.209*y),.408+.018*M,.031))}if(t.id==="kagero"||t.id==="hakurei"||t.id==="shiden"){const m=a-(t.id==="shiden"?.101:.12),p=t.id==="hakurei"?.298:.349,M=(y,_,E)=>d((2*y-1)*p*(.936+.067*_),m+(_-.5)*.134+.012*(2*y-1)**2,E);at(n,e.black,22,8,(y,_)=>M(y,_,.01));for(let y=0;y<4;y++)at(n,e.trim,20,2,(_,E)=>M(_,.077+.241*y+.092*E,.017+E*.007));for(const y of[0,1])dt(n,y===1?e.paint:e.trim,20,.008,_=>M(_,y,.017))}if(t.id==="homura")for(const m of[-1,1]){const p=(M,y)=>_t(f(m*(.403+.433*M+.048*y-.043*M*y),-1.816+.396*y+.035*M),0,.005);for(const M of[0,1])dt(n,e.trim,12,.005,y=>p(y,M)),dt(n,e.trim,11,.004,y=>p(M,y));at(n,e.trim,8,8,(M,y)=>_t(t.side(m,-.835+.031*y+.099*M*(1-y*.46),.245+.327*y+.039*M),m*.011))}for(const m of[!0,!1]){const p=m?r.plate:a*.54,M=m?h:d,y=m?1:-1,_=y*(Math.max(...[-.101,0,.101].map(A=>y*M(.185,p+A)[2]))+.012);X(n,e.trim,0,p,_,.438,.223,.039,.011),Ne(n,i,0,p,_+y*.021,.396,.199).rotation.y=m?0:Math.PI,Wc(n,e,0,p,_+y*.021,.396,m);const E=m?.118:.105;at(n,e.trim,46,4,(A,S)=>M((2*A-1)*.995,E+S*.046,.009+.022*Math.sin(S*Math.PI)));const R=m?r.plate>.5?.845:r.sockets?.75:.69:a*.857;for(const A of[-1,1])X(n,e.metal,A*.013,R,M(0,R,m?.014:.033)[2],.023,.059,.014,.005).rotation.z=-A*.54}for(const m of[-1,1]){for(let M=0;M<2;M++){const y=h(m*c[M],r.sockets?.[M]??c[2],.064),_=r.sockets?.[M+2]??c[3];Ye(n,16717068,...y,_*5.1,_*3.34,.092)}const p=d(.72*m,a-.106,.076);Ye(n,10078975,...p,.758,.257,.096),t.id==="homura"?dt(n,e.trim,16,.0035,M=>_t(f(m*(.451+.12*M),tt(-1.42,-1.123,M)),0,.005)):dt(n,e.trim,22,.0035,M=>_t(f(m*(.644+.126*M),tt(-1.838,-1.045,M)),0,.006))}const u=t.id==="homura"?.574:-.614,v=.195,g=h(u,v)[2]+.068;if(lu(n,e,u,v,g,.065,1,!0),l){const m=l==="arch"?1.168:l==="lip"?o+.038:l==="blade"?1.148:1.047,p=l==="blade"?.806:.757,M=l==="lip"?e.trim:e.paint;at(n,M,38,14,(y,_)=>{const E=y*2-1,R=_*Math.PI*2;return[p*E,m+.027*Math.sin(R)+.024*Math.cos(R)-.041*E*E,1.998+.112*Math.cos(R)-.102*E*E]});for(const y of[-1,1]){const _=l==="blade"?.598:.698;at(n,M,16,12,(E,R)=>{const A=E*Math.PI*2;return[y*(_+.035*R+(.052-.029*Math.sin(R*Math.PI))*Math.cos(A)),tt(o-.048,m-.012,R),1.87+.071*R+(.14-.054*Math.sin(R*Math.PI))*Math.sin(A)]}),l==="blade"&&(X(n,e.paint,y*p,m-.017,1.914,.025,.107,.272,.009).rotation.x=.053)}l==="blade"&&at(n,e.trim,32,5,(y,_)=>{const E=y*2-1;return[.787*E,m+.035-.04*E*E+.005*Math.sin(Math.PI*_),1.931+.128*_-.097*E*E]}),l!=="lip"&&X(n,e.light,0,m+.021,2.11,.357,.012,.019,.004)}return{x:u,y:v,z:g+.159,twin:!1}}function fd(n){const{source:t,photos:e}=Ma[n],{author:i,license:s}=Qo[e[0]];return`<section><h3>${n==="raijin"?"ライバル　":""}${t}</h3>
 <div>${i} · <a target="_blank" rel="noopener noreferrer" href="${s==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":"https://creativecommons.org/licenses/by-sa/4.0/"}">${s}</a></div>
 ${e.map((a,o)=>`<a target="_blank" rel="noopener noreferrer" href="${Qo[a].url}">${o?"後":"前"}　${Qo[a].title}</a>`).join("")}
 </section>`}function K4(n,t){n.innerHTML=`<form method="dialog"><button aria-label="出典を閉じる">×</button></form>
 <h2 id="creditsTitle">実写素材　<span>Wikimedia Commons</span></h2>
 ${fd(t)}${fd("raijin")}
 <p>実車写真を切り出し、遠近補正・左右補完・色調整をして立体の車体に投影しました。ナンバー、車名、走行性能はゲーム用です。</p>
 <p>ANZU XR と RAIJIN GT の加工済み外装テクスチャ、ANZU XR のサムネイルは <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> で配布しています。</p>`,n.showModal(),n.scrollTop=0}let kl;function J4(){if(kl)return kl;let n=53;const t=()=>(n=n*16807%2147483647)/2147483647,e=[];for(let s=0;s<46;s++){const r=60+s*19+10*t(),a=.85+5.5*t()**3,o=.045+.29*t()**2,l=Math.round(1e3*o),c=Math.round(r+(404-r)*o),h=(.27+t()*.68).toFixed(2);e.push(`<path opacity="${h}" d="M0 ${Math.round(r)}L${l} ${c}L0 ${Math.round(r+a)}Z"/>`)}const i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 1000" preserveAspectRatio="none" fill="#f4faff">${e.join("")}</svg>`;return kl='url("data:image/svg+xml,'+encodeURIComponent(i)+'")'}class cu{constructor(t){P(this,"arms");P(this,"strength",[0,0]);this.arms=[0,1].map(()=>{const e=document.createElement("i");return e.className="pen-speed",e.setAttribute("aria-hidden","true"),e.style.backgroundImage=J4(),t.prepend(e),e})}draw(t,e=0,i=0,s=!1){const r=Math.max(0,s?(t-15)/43:(t-21)/53);for(let a=0;a<2;a++){const o=Math.max(0,(a===0?1:-1)*e),l=Math.round(28*Math.min(.8,r+o*.21+i*.32));this.strength[a]!==l&&(this.strength[a]=l,this.arms[a].style.opacity=String(l/28))}}}const Ul="M64 0L77 -5L84 13L75 9L75 14ZM85 -2L98 -6L102 10L95 6L95 12Z",ud="M8 27L85 15L79 28L86 28L9 46L14 41L3 44ZM0 57L99 36L90 50L98 49L4 79L11 72L2 75ZM23 6L46 0Q50 32 76 102L64 89L69 103L58 97L60 105Q38 60 23 6Z",Q4="M-3 34L101 17L94 26L101 27L0 54L9 47L1 50ZM13 13L37 7L38 69L29 63L26 71ZM54 5L75 0Q81 76 10 104L22 91L3 100Q59 64 54 5Z",tb={キ:ud,ギ:ud+Ul,ザ:Q4+Ul,ガ:"M4 32L76 17L95 28Q95 57 80 100L71 95L74 104L38 77L63 81Q69 66 72 39L-1 57L7 47L-2 52ZM28 4L55 -3Q52 66 -3 104L6 89L-6 100Q27 59 28 4Z"+Ul,ュ:"M8 26L74 14L86 21L76 85L54 89L60 38L6 49L11 42L3 44ZM-2 82L106 67L97 78L107 81L-3 106L6 96L-5 99Z",ッ:"M-1 29L18 18L32 62L23 58L24 67ZM28 15L48 5L56 50L51 45L46 55ZM75 9L100 1Q91 74 10 104L25 88L7 100Q68 55 75 9Z",ャ:"M-3 38L85 11L101 20L58 69L67 42L-4 62L5 53L-5 57ZM9 8L34 -1Q39 35 69 105L56 95L58 105Q28 69 9 8Z",ァ:"M3 21L88 0L103 11L50 55L68 28L1 42L9 35L-2 38ZM28 45L55 36Q49 91 -4 104L10 93L-6 99Q27 75 28 45Z",ル:"M16 11L40 2Q40 77 -6 105L2 89L-8 99Q17 61 16 11ZM47 6L74 -1L60 71L107 35L94 57L105 50L54 106L38 97Z",ン:"M0 12L27 0L51 39L36 33L40 42ZM-2 76Q51 76 103 3L95 23L107 8Q75 83 1 105L6 98Z","!":"M21 0L60 -4L21 69L8 74ZM5 83L28 75L21 99L-4 106Z"},eb={GRIP:["#5cffe5",[["ギ",0,0,110,102],["ュ",103,25,81,71],["ッ",190,20,79,75],["!",266,14,68,75]]],SKID:["#ff5537",[["ギ",0,0,96,103],["ャ",88,17,68,81],["ァ",153,22,69,70],["ッ",216,22,63,65],["!",275,9,62,73]]],SPIN:["#ffbd37",[["キ",0,3,91,99],["ュ",83,27,66,71],["ル",151,7,76,86],["ッ",227,19,77,68]]],DRIFT:["#ffc34f",[["ザ",0,0,100,104],["ザ",90,7,92,92],["ァ",172,26,69,69],["ッ",238,16,66,70]]],HIT:["#ff3752",[["ガ",0,0,109,99],["ン",109,9,86,91],["ッ",188,22,69,70],["!",252,5,56,86],["!",279,2,57,84]]]},Nl=new Map;function nb(n){if(Nl.has(n))return Nl.get(n);const[t,e]=eb[n],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 378 142">
    <defs>
      <g id="brush">${e.map(([a,o,l,c,h])=>`<path transform="translate(${o} ${l}) scale(${c/100} ${h/100})" d="${tb[a]}"/>`).join("")}</g>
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
  </svg>`,r='url("data:image/svg+xml,'+encodeURIComponent(s)+'")';return Nl.set(n,r),r}const ib={G:[17,"M4 0H17V5H6V15H11V12H8V8H17V20H0V4Z"],R:[17,"M0 0H17V10L13 13L17 20H10L7 14H6V20H0ZM6 5V9H11V5Z"],I:[6,"M0 0H6V20H0Z"],P:[17,"M0 0H17V10L13 14H6V20H0ZM6 5V9H11V5Z"],S:[17,"M4 0H17V5H6V7L17 9V16L13 20H0V15H11V13L0 11V4Z"],K:[18,"M0 0H6V8L12 0H19L11 10L18 20H11L6 12V20H0Z"],D:[17,"M0 0H13L17 4V16L13 20H0ZM6 5V15H11V5Z"],F:[16,"M0 0H16V5H6V8H14V13H6V20H0Z"],T:[16,"M0 0H16V5H11V20H5V5H0Z"],N:[18,"M0 0H6L12 10V0H18V20H12L6 10V20H0Z"],H:[17,"M0 0H6V7H11V0H17V20H11V12H6V20H0Z"]},sb={GRIP:"#32ffdf",SPIN:"#ffb33d",SKID:"#ff6947",DRIFT:"#ffce38",HIT:"#ff3c63"};function rb(n){let t=0;const e=sb[n],i=[...n].map(a=>{const[o,l]=ib[a],c=`<path transform="translate(${t})" d="${l}"/>`;return t+=o+1.4,c}).join(""),s=t-1.4,r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s+36} 32" fill-rule="evenodd">
  <defs><linearGradient id="ink" x2="0" y2="1"><stop offset=".28" stop-color="#fff"/><stop offset="1" stop-color="${e}"/></linearGradient>
  <g id="word">${i}</g></defs>
  <g transform="translate(28 4) skewX(-18)">
  <path fill="#080f20" d="M-19 5L0 0H${s+2}V23H-3L-20 21L-2 19V13L-25 11L-3 8Z"/>
  <path fill="${e}" d="M-21 4L-2 1V5ZM-24 19L5 15V19ZM-19 27L0 24H${s+2}L${s-9} 26Z"/>
  <path fill="#fff" d="M-17 11L-1 9V11Z"/>
  <use href="#word" stroke="#080f20" stroke-width="3.5" stroke-linejoin="round"/>
  <use href="#word" fill="url(#ink)"/>
  </g></svg>`;return'url("data:image/svg+xml,'+encodeURIComponent(r)+'")'}const Fl=new Map;function ab(n){return Fl.has(n)||Fl.set(n,rb(n)),Fl.get(n)}const Si=n=>Number.isFinite(n)?n:0;function ob(n){const t=Si(n.car.speed),e=Math.abs(Si(n.lateral)),i=Math.max(1,Si(n.setup.grip)),s=Si(n.slide),r=e/i;return n.phase!=="running"||t<11||r<.36||r>.9||s>.13?null:"GRIP"}function lb(n){const t=Si(n.car.speed),e=Si(n.slide);return n.phase!=="running"?null:n.car.slip>.38&&t>1.2&&t<14&&!n.drifting?"SPIN":t<9?null:n.direction==="rally"&&n.drifting&&Math.abs(n.driftAngle)>=.14?"DRIFT":e>=.29||Math.abs(n.lateral)>.68*n.setup.grip&&n.advice?.brake&&t*3.6>n.advice.limit*1.1?"SKID":null}function cb(n){const t=n.player;return n.phase!=="racing"||Si(t.speed)<2.6||Si(t.slip)<.32?null:"SPIN"}function hb(n){const e=(n.ownerDocument??document).createElement("span");return e.className="sfx-bubble",e.dataset.kind="drag",e.hidden=!0,e.setAttribute("aria-hidden","true"),n.appendChild(e),e}class hu{constructor(t,e,i=()=>"ink"){P(this,"kind");P(this,"mode");P(this,"bubble");P(this,"hideTimer");P(this,"shownAt",-1/0);P(this,"lastSignal","");P(this,"lastHits",0);P(this,"nextSide","left");this.kind=e,this.mode=i,this.bubble=hb(t),this.bubble.dataset.kind=e}drag(t){this.kind==="drag"&&(t.phase==="finished"&&!this.bubble.hidden&&this.reset(),this.update(cb(t),this.nextSide,Si(t.player.slip)))}road(t){if(this.kind!=="road")return;let e=null;t.hits>this.lastHits&&t.phase==="running"&&(e="HIT"),this.lastHits=t.hits,e??(e=lb(t)??ob(t));const i=t.lateral>=0?"left":"right",s=e==="DRIFT"?Math.abs(t.driftAngle)*2.8:e==="GRIP"?Math.abs(t.lateral)/t.setup.grip:e==="SPIN"?t.car.slip:t.slide;this.update(e,i,Si(s))}update(t,e,i){const s=this.mode();if(s==="off"){this.bubble.hidden||this.reset(this.lastHits);return}if(t&&!this.bubble.hidden&&t===this.lastSignal&&this.pressure(i),!t){this.lastSignal="";return}if(t===this.lastSignal)return;const r=performance.now(),a=this.bubble.dataset.effect,l=t==="DRIFT"&&a!=="HIT"||t==="SKID"&&a==="GRIP"?135:t==="SKID"||t==="DRIFT"?490:1250;t!=="HIT"&&r-this.shownAt<l||(this.lastSignal=t,this.show(t,e,r,s),this.pressure(i))}pressure(t){const e=t>.57?"hard":"light";this.bubble.dataset.load!==e&&(this.bubble.dataset.load=e)}show(t,e,i,s){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.bubble.textContent=t,this.bubble.dataset.lettering=s,this.bubble.dataset.effect=t;const r={GRIP:630,SKID:900,SPIN:765,DRIFT:1040,HIT:520}[t];this.bubble.style.animationDuration=r+"ms",this.bubble.style.backgroundImage=s==="ink"?nb(t):ab(t),this.bubble.dataset.side=e,this.bubble.classList.remove("sfx-pop"),this.bubble.hidden=!1,this.bubble.offsetWidth,this.bubble.classList.add("sfx-pop"),this.shownAt=i,this.hideTimer=setTimeout(()=>{this.bubble.hidden=!0,this.bubble.classList.remove("sfx-pop"),this.hideTimer=void 0},r),this.kind==="drag"&&(this.nextSide=e==="left"?"right":"left")}reset(t=0){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.bubble.hidden=!0,this.bubble.textContent="",this.bubble.classList.remove("sfx-pop"),this.bubble.style.backgroundImage="",delete this.bubble.dataset.side,delete this.bubble.dataset.effect,delete this.bubble.dataset.load,delete this.bubble.dataset.lettering,this.shownAt=-1/0,this.lastSignal="",this.lastHits=t,this.nextSide="left"}}const G=n=>document.querySelector(n),Is=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n+"</svg>",db=Is('<path d="M10 2h4M12 5V2m6 5 2-2M12 9v4l3 2"/><circle cx="12" cy="13.6" r="8.5"/>'),fb=Is('<path d="M4 21V3h16v12H4" /><path fill="currentColor" stroke="none" d="M4 3h4v4H4zm8 0h4v4h-4zm-4 4h4v4H8zm8 0h4v4h-4zM4 11h4v4H4zm8 0h4v4h-4z"/>'),du=Is('<path d="m9.6 2.5.5-1h3.8l.5 2.3 2.4 1.3 2.4-.7 2 3.4-1.8 1.8v4.5l1.8 2-2 3.3-2.4-.7-2.4 1.5-.5 2.3h-3.8l-.6-2.3-2.6-1.5-2.2.7-2-3.3 1.8-2V9.6L2.7 7.8l2-3.4 2.2.7 2.6-1.3Z"/><circle cx="12" cy="12" r="3.8"/>'),Lo=n=>Is('<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/>'+(n?'<path d="m16 10 5 5m-5 0 5-5"/>':'<path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>')),ub=Is('<path d="m3 12 9-7 9 7M3 20l9-7 9 7" stroke-width="3.3" stroke-linecap="butt" stroke-linejoin="miter"/>'),pb='<svg viewBox="0 0 52 64" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M14 3h24q5 0 5 6v46q0 5-5 5H14q-5 0-5-5V9q0-6 5-6zM16 11v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v5h20v-5zm0 10v3h20v-3z"/></svg>',fu=Is('<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="square"/>'),pd=Array.from({length:54},(n,t)=>"<i"+(t*9e3/54>=wp?' class="red"':"")+"></i>").join(""),mb=Array.from({length:10},(n,t)=>'<b style="left:'+t/9*100+'%">'+t+"</b>").join("");function gb(){G("#game").innerHTML=`
   <div id="shade"></div><div id="rush"></div>
   <div id="hud">
    <button id="cars" aria-label="車種選択"><svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 17v-6l3-3 3-6h16l3 6 3 3v6H3zm3-9h22M3 8h3m22 0h3M6 12l6 1m10 0 6-1M6 17v4m22-4v4M13 16h8"/></svg><b>車種選択</b><span></span> ›</button>
    <div id="modes"><button id="home" aria-label="タイトルへ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/></svg></button><button id="conditions"></button><button id="story"></button><button id="mountain">峠・周回 <span>TIME ATTACK</span> ›</button></div><div id="chrono">
      <div class="readout">${db}<span id="time">0.000</span><small>s</small></div>
      <div id="pb">BEST <b>--.---</b></div>
    </div>
    <div id="progress">
      <div class="lane you"><b>YOU</b><div><i></i></div><span>0 m</span></div>
      <div class="lane rival"><b>RIVAL</b><div><i></i></div><span>0 m</span></div>
      <div class="goal">${fb}400 m</div>
    </div>
    <div id="right">
      <div id="speed"><b>0</b> <em>km/h</em></div>
      <button class="icon" id="dCam" aria-label="運転席に切り替え">${Is('<path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4.15"/>')}</button>
      <button class="icon" id="sound" aria-label="音の切り替え">${Lo(!1)}</button>
      <button class="icon" id="settings" aria-label="メニュー・設定">${du}</button>
    </div>
    <div id="signal">
      <div class="bulbs"><i></i><i></i><i></i></div>
      <strong id="status">READY</strong>
    </div>
    <div id="feedback"></div>
    <button id="left" class="control" aria-label="シフトアップ">
      <div class="disk"><div class="emblem">${ub}</div><strong id="leftWord">SHIFT UP</strong></div>
      <span id="leftCaption"><kbd>↑</kbd> シフトアップ</span>
    </button>
    <button id="gas" class="control" aria-label="アクセル">
      <div class="disk"><div class="emblem">${pb}</div><strong>GAS</strong></div>
      <span><kbd>SPACE</kbd> アクセル</span>
    </button>
    <div id="cluster">
      <div id="message"></div>
      <div id="instruments">
        <div id="gear"><b>1</b><em>GEAR</em></div>
        <div id="rev">
          <div id="rpmline"><div><strong id="rpm">920</strong> RPM</div><div id="shiftPoint">SHIFT <b>${Qh.toLocaleString("en-US")}</b></div></div>
          <div class="gauge"><div class="segments">${pd}</div><div id="fill" class="segments">${pd}</div><div id="point" style="left:${Qh/90}%"></div></div>
          <div class="numbers">${mb}</div>
        </div>
      </div>
    </div>
    <div id="portrait">横画面推奨</div>
   </div>
   <div id="overlay" hidden><section role="dialog" aria-modal="true" id="sheet"></section></div>`}const os=n=>n.toFixed(3),md=new Intl.NumberFormat("en-US"),ze=(n,t)=>{n.textContent!==t&&(n.textContent=t)};class vb{constructor(){P(this,"time",G("#time"));P(this,"speed",G("#speed b"));P(this,"gear",G("#gear b"));P(this,"rpm",G("#rpm"));P(this,"fill",G("#fill"));P(this,"signal",G("#signal"));P(this,"lights",Array.from(document.querySelectorAll(".bulbs i")));P(this,"status",G("#status"));P(this,"rush",new cu(G("#rush")));P(this,"bubbles",new hu(G("#hud"),"drag",()=>Q.lettering));P(this,"feedback",G("#feedback"));P(this,"shift",G("#left"));P(this,"gas",G("#gas"));P(this,"hud",G("#hud"));P(this,"msg",G("#message"));P(this,"lanes",Array.from(document.querySelectorAll(".lane"),t=>({value:t.querySelector("span"),mark:t.querySelector("i")})));P(this,"until",0);P(this,"stage","");P(this,"phase","");P(this,"shiftNow",!1)}reset(t,e){this.bubbles.reset(),this.until=0,this.stage="",this.phase="",ze(G("#pb b"),e?os(e):"--.---"),this.hud.dataset.mode=t;const i=t!=="beginner";ze(G("#leftWord"),i?"CLUTCH":"SHIFT UP"),G("#leftCaption").innerHTML=i?"<kbd>C</kbd> クラッチ ＋ ↕":"<kbd>↑</kbd> シフトアップ",this.shift.setAttribute("aria-label",i?"クラッチと上下スワイプ変速":"シフトアップ"),G("#settings").innerHTML=du,G("#settings").setAttribute("aria-label","メニュー・設定")}flash(t,e=!0){ze(this.feedback,t),this.feedback.className=e?"positive":"negative";for(const i of this.feedback.getAnimations())i.currentTime=0;this.until=performance.now()+740}update(t,e){const i=t.player;this.bubbles.drag(t);const s=Math.max(t.result?.finishTime??t.time,0);if(ze(this.time,os(s)),ze(this.speed,String(Math.round((t.result?.trapSpeed??i.speed)*3.6))),ze(G("#gear em"),"全"+i.spec.gears.length+"速"),ze(this.gear,i.shifting>0?"–":String(i.gear)),ze(this.rpm,md.format(Math.round(i.rpm/10)*10)),this.fill.style.clipPath="inset(0 "+Math.max(0,100-i.rpm/90)+"% 0 0)",this.lanes.forEach(({mark:f,value:u},v)=>{const g=Math.min(400,v===0?i.distance:t.rival.distance);ze(u,Math.floor(g)+" m"),f.style.width=g/4+"%"}),this.phase!==t.phase){this.phase=t.phase,G("#cars").hidden=t.phase!=="staged",G("#modes").hidden=t.phase!=="staged";const f=zn();ze(G("#story"),Kt?"本番へ戻る ›":qt?(f?"第"+(Q.chapter+1)+"章 "+(Es()?f.title:"車を選ぶ"):"全章クリア")+"　¥"+Q.cash.toLocaleString()+" ›":"ストーリーへ ›"),ze(G("#conditions"),fe.venues[t.conditions.venue].name+"  /  "+fe.weather[t.conditions.weather].name+" ›"),ze(G("#mountain"),qt?"峠編 ›":"峠・周回 ›"),G("#hud").classList.toggle("practice",!qt),G("#hud").classList.toggle("testing",Kt),G("#mountain").hidden=Kt,ze(G("#cars b"),Kt?"再調整":"車種選択"),G("#cars").setAttribute("aria-label",Kt?"試走を終えて再調整":"車種選択"),ze(G(".rival b"),f?.driver??"RIVAL"),ze(G("#cars span"),i.spec.name),G("#point").style.left=i.spec.optimalRpm/90+"%",ze(G("#shiftPoint b"),md.format(i.spec.optimalRpm)),document.querySelectorAll(".numbers b").forEach((u,v)=>u.classList.toggle("red",v*1e3>=i.spec.redline)),document.querySelectorAll(".segments").forEach(u=>Array.from(u.children).forEach((v,g)=>v.classList.toggle("red",g*9e3/54>=i.spec.redline))),t.phase==="countdown"&&(G("#settings").innerHTML=fu,G("#settings").setAttribute("aria-label","一時停止"))}const r=this.phase==="staged",a=this.phase==="racing",o=this.phase==="countdown",l=r?"READY":o?String(Math.ceil(-t.time)):t.time<.66?"GO!":"";this.stage!==l&&(this.stage=l,this.signal.hidden=!l,this.signal.className=a?"green":o?"count":"",this.lights.forEach((f,u)=>f.className=a||o&&u<4+Math.floor(t.time)?"on":""),ze(this.status,l));const c=a&&i.gear<i.spec.gears.length&&i.rpm>i.spec.optimalRpm-470&&!i.shifting&&!i.stalled;c!==this.shiftNow&&(this.shiftNow=c,this.hud.classList.toggle("shiftNow",c)),this.hud.classList.toggle("redline",i.rpm>=i.spec.redline),this.gas.classList.toggle("held",e.throttle>0),this.shift.classList.toggle("held",e.clutch>0||i.shifting>0),t.mode!=="beginner"?(ze(G("#leftWord"),e.clutch>0?Math.round(e.clutch*100)+"%":"CLUTCH"),ze(G("#gas strong"),e.throttle>0?Math.round(e.throttle*100)+"%":"GAS")):ze(G("#gas strong"),"GAS");const h=t.mode!=="beginner",d=r?h&&e.clutch<.8?"クラッチを押して発進準備":"アクセル長押しでスタート":t.phase==="finished"?"FINISH":i.stalled?"エンスト　クラッチ ＋ アクセル":o&&h?"青でクラッチを離す":a&&h&&i.speed<1&&e.clutch>.9?"クラッチを離す":c?"SHIFT UP":a&&i.slip>.58&&t.time>.67?"WHEELSPIN":e.throttle===0&&i.speed<1?"アクセルを長押し":"";ze(this.msg,d),this.msg.hidden=!d,this.feedback.hidden=performance.now()>this.until||r||o||t.phase==="finished",this.rush.draw(i.speed,0,i.slip)}}const ar=(n,t=1)=>Math.min(t,Math.max(-t,n)),ir=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),uu=(n,t)=>ar(n-t*.52,.49);class pu{constructor(){P(this,"time",0);P(this,"previousShift",!1);P(this,"reachTime",1);P(this,"lastPreview",!1);P(this,"moving",!1);P(this,"finishTime",0);P(this,"wheel",0);P(this,"torsoRoll",0);P(this,"torsoPitch",0);P(this,"gaze",0);P(this,"nod",0);P(this,"tilt",0);P(this,"lift",0);P(this,"reach",0)}get roadWheel(){return-this.wheel/10.6}reset(){this.time=this.wheel=this.torsoRoll=this.torsoPitch=this.gaze=this.nod=this.tilt=this.lift=this.reach=0,this.previousShift=this.moving=!1,this.finishTime=0,this.reachTime=1}step(t,e){const i=Math.min(.1,Math.max(0,t));(this.lastPreview!==e.preview||this.moving&&e.speed<.05)&&this.reset(),this.lastPreview=e.preview,this.moving=e.speed>.5,this.time+=i;const s=this.time,r=!this.moving&&!e.reduced,a=r?Math.sin(2.18*s):0,o=s%8.6,l=(_,E)=>Math.exp(-(((o-_)/E)**2)),c=r?.47*l(1.72,.52)-.34*l(5.72,.6):0,h=e.preview&&r?-.64*l(3.35,.47)+.49*l(4.3,.44):0,d=ar(e.lateral/9.81),f=ar(e.accel/9.81),u=this.moving?Math.max(ar(e.brake),-f):0;this.finishTime=e.won?this.finishTime+i:0;const v=this.finishTime,g=!e.reduced&&v>0&&v<.7?Math.sin(Math.PI*v/.7)**2:0,m=e.hit&&!e.reduced?1:0,p=e.shifting&&this.moving;p&&!this.previousShift&&e.manual&&(this.reachTime=0),this.previousShift=p,this.reachTime+=i;const M=this.reachTime>=.33?0:Math.sin(Math.PI*this.reachTime/.33);this.reach=M*M;const y=uu(e.steering,e.drift);this.wheel=ir(this.wheel,h-ar(y*10.6,1.08),24,i),this.torsoRoll=ir(this.torsoRoll,.102*d-.045*this.reach,8,i),this.torsoPitch=ir(this.torsoPitch,.065*Math.max(0,f)-.125*u-.053*this.reach+.009*a-.08*m,9,i),this.lift=.004*a,this.gaze=ir(this.gaze,c+h*.23-ar(e.steering*1.4+d*.245-e.drift*.93,.55),10,i),this.nod=ir(this.nod,.069*f-.095*u-(p?.1:0)-.08*this.reach+.017*a-.175*g-.128*m,14,i),this.tilt=ir(this.tilt,-.162*d+c*.12+.042*e.drift,11,i)}}const kh={kagero:{kind:"notch",scale:[.918,1,1.047],cabin:[-.464,.59,1.449,1.339],rims:[6,8752021,.213],aero:"blade",lights:"round",panel:[.315,.218]},hakurei:{kind:"notch",scale:[.903,1,1.04],cabin:[-.376,.483,1.52,1.307],rims:[5,7698305,.197],aero:"blade",lights:"round",panel:[.39,.207]},raijin:{kind:"fastback",scale:[.94,1,1.027],cabin:[-.336,.442,1.659,1.276],rims:[5,12435656,.208],aero:"race",lights:"oval",panel:[.284,.17]},homura:{kind:"fastback",scale:[.914,.99,.993],cabin:[-.271,.391,1.691,1.223],rims:[-5,11909565,.203],aero:"blade",lights:"arc",panel:[.38,.208]},wakaba:{kind:"hatch",scale:[.86,.985,.954],cabin:[-.57,1.19,1.82,1.39],rims:[7,15592940,.184],aero:"roof",lights:"tower",panel:[.655,.34]},shiden:{kind:"notch",scale:[.846,1,1.036],cabin:[-.53,.72,1.34,1.354],rims:[8,11698507,.181],aero:"none",lights:"box",panel:[.267,.196]},fuji:{kind:"sedan",scale:[.857,1.009,1.083],cabin:[-.597,.811,1.274,1.4],rims:[-7,14342608,.178],aero:"none",lights:"slat",panel:[.253,.176]},kiri:{kind:"fastback",scale:[.839,1.003,.949],cabin:[-.541,.466,1.766,1.346],rims:[6,4606549,.187],aero:"deck",lights:"tiles",panel:[.31,.177]},nagi:{kind:"fastback",scale:[.894,1,.979],cabin:[-.239,.343,1.706,1.214],rims:[5,13620691,.198],aero:"blade",lights:"bar",panel:[.241,.141]},anzu:{kind:"hatch",scale:[.826,.975,.849],cabin:[-.739,1.297,1.812,1.421],rims:[5,15658744,.174],aero:"none",lights:"tower",panel:[.673,.24]},yoimi:{kind:"sedan",scale:[.892,1.012,1.091],cabin:[-.492,.794,1.42,1.397],rims:[-5,15069183,.207],aero:"none",lights:"tiles",panel:[.333,.202]},ibuki:{kind:"sedan",scale:[.891,1.007,1.032],cabin:[-.568,.832,1.467,1.423],rims:[10,15119204,.211],aero:"blade",lights:"triple",panel:[.425,.23]},akari:{kind:"open",scale:[.877,.98,.905],cabin:[-.303,.521,1.074,1.297],rims:[-5,12965609,.196],aero:"none",lights:"round",panel:[.398,.205]},seto:{kind:"wagon",scale:[.91,1,1.076],cabin:[-.587,1.432,1.816,1.47],rims:[7,4869983,.212],aero:"none",lights:"tower",panel:[.699,.268]},enrai:{kind:"fastback",scale:[.928,1,1.032],cabin:[-.315,.466,1.642,1.308],rims:[6,4605269,.232],aero:"race",lights:"oval",panel:[.303,.204]},momo:{kind:"hatch",scale:[.865,1.012,.906],cabin:[-.687,1.201,1.807,1.454],rims:[-5,15791612,.202],aero:"roof",lights:"round",panel:[.606,.243]},reika:{kind:"open",scale:[.907,.991,.951],cabin:[-.263,.49,1.1,1.28],rims:[-5,4736857,.217],aero:"none",lights:"arc",panel:[.341,.146]},sora:{kind:"sedan",scale:[.92,1.024,1.091],cabin:[-.456,.809,1.516,1.413],rims:[-6,12898788,.225],aero:"none",lights:"arrow",panel:[.28,.175]},hayate:{kind:"hatch",scale:[.905,1,.972],cabin:[-.61,1.264,1.806,1.449],rims:[-5,4210510,.218],aero:"roof",lights:"matrix",panel:[.499,.21]},tsuki:{kind:"fastback",scale:[.942,1.008,1.071],cabin:[-.213,.44,1.672,1.301],rims:[10,7501697,.241],aero:"lip",lights:"blade",panel:[.244,.14]},guren:{kind:"fastback",scale:[.97,1.019,1.04],cabin:[-.333,.584,1.615,1.321],rims:[-5,3749952,.246],aero:"lip",lights:"sport",panel:[.243,.163]}},po=n=>n.year<1935||kh[n.id]?.kind==="open";function bb(n,t){const e=(i,s,r,a,o,l,c,h)=>({origin:new B(i,s,r),column:new B(a-i,o-s,l-r),radius:c,rake:h});if(n.year<1935){const i=n.id==="t35"?.151:.264;return e(i,1.066,.615,i,1.01,.245,.192,-.582)}return t?.open?e(.365,1.064,.206,.364,.963,-.067,.133,-.298):t?e(.358,t.roof-.377,-.062,.346,.927,-.461,.158,-.346):n.id==="firebird"?e(0,1.051,-.282,0,1,-.58,.119,-.28):n.id==="aerolithe"?e(.298,1.006,.535,.298,.945,.187,.146,-.38):e(.298,.784,-.107,.298,.748,-.403,.129,-.32)}function xb(n,t){const e=new ye;Dt(e,new ni(1,28,18),new Wr({color:16252159})).scale.set(.133,.149,.155);const s=(r,a,o,l,c=Math.PI)=>{at(e,l,36,4,(h,d)=>{const f=(2*h-1)*c,u=r+a*d;return[(.134+o)*Math.sin(f)*Math.cos(u),(.15+o)*Math.sin(u),-(.156+o)*Math.cos(f)*Math.cos(u)]})};s(-.69,.09,.001,n.trim),s(-.59,.05,.001,n.paint),s(.082,.128,.001,n.paint),s(.22,.044,.001,t);for(const[r,a,o]of[[-.23,.3,n.paint],[.105,.059,t]])at(e,o,4,30,(l,c)=>{const h=r+a*l,d=.32+c*3.41;return[.138*Math.sin(h),.154*Math.sin(d)*Math.cos(h),-.16*Math.cos(d)*Math.cos(h)]});s(-.43,.72,.004,n.black,1.43),s(-.371,.596,.006,n.smoke,1.36),s(.13,.045,.008,n.metal,1.23);for(const r of[-1,1])Dt(e,new Ve(.022,.022,.012,12),n.trim,r*.135,-.003,-.03).rotation.z=Math.PI/2,Dt(e,new Ve(.009,.009,.013,10),n.metal,r*.137,-.003,-.03).rotation.z=Math.PI/2;return X(e,n.trim,0,-.082,-.127,.074,.019,.027,.007),ii(e),e.name="helmet",e}const _b=new B(0,1,0);function gd(n,t,e,i,s,r){const a=Dt(n,new Co(.057,.146,4,12),s),o=Dt(n,new Co(.048,.16,4,12),s);for(const g of[a,o]){const m=g.geometry.getAttribute("position"),p=new Float32Array(3*m.count),M=new ie(3426402),y=new ie(13031140);for(let _=0;_<m.count;_++){const E=m.getY(_);((g===a?E<-.085&&E>-.118:E>.072&&E<.103)?y:M).toArray(p,_*3)}g.geometry.setAttribute("color",new ln(p,3))}const l=new ye;l.name=t>0?"right-glove":"left-glove",n.add(l),X(l,i,0,0,0,.081,.09,.088,.027),X(l,e.trim,t*.008,.003,.038,.052,.054,.014,.006),X(l,e.paint,t*.037,.002,0,.015,.054,.056,.006),X(l,e.black,-t*.033,.022,-.017,.041,.042,.069,.016),ii(l);const c=new B,h=new B,d=new B,f=new B,u=new B;function v(g,m,p){u.subVectors(p,m),g.position.lerpVectors(m,p,.5),g.scale.y=(u.length()+.052)/.256,g.quaternion.setFromUnitVectors(_b,u.normalize())}return(g,m,p,M)=>{c.set(t*.16,.236,-.034).applyMatrix4(g.matrix);const y=l.position;y.set(t*p*.977,p*.213,0).applyMatrix4(m.matrix),l.quaternion.copy(m.quaternion),t<0&&M>0&&(y.lerp(r,M),y.z+=.052*Math.sin(Math.PI*M),l.rotateX(.56*M)),d.subVectors(y,c);const _=d.length();d.normalize(),f.set(.41*t,-1,.43),f.addScaledVector(d,-d.dot(f)).normalize(),h.lerpVectors(c,y,.5).addScaledVector(f,Math.sqrt(Math.max(.001,.259**2-_**2*.25))),v(a,c,h),v(o,h,y)}}function Mb(n,t,e,i){const s=new ye,r=new ye,a=new ye,o=new ye;s.name="driver",r.name="torso",o.name="steering-wheel";const{origin:l,column:c,radius:h,rake:d}=bb(e,i);s.position.copy(l),n.add(s),s.add(r,o);const f=new Wr({color:15922943}),u=new Wr({vertexColors:!0}),v=new Wr({color:3426402}),g=new Wr({color:3356489}),m=e.year<1935,p=new B(m?-.196:-.276,m?-.19:-.096,m?-.265:-.121),M=new ye;if(s.add(M),m){X(M,v,0,-.31,.005,.319,.274,.192,.065);for(const x of[-1,1])X(M,v,x*.085,-.361,-.166,.16,.16,.438,.068).rotation.x=.17,X(M,v,x*.085,-.46,-.383,.147,.33,.139,.056).rotation.x=.26}const y=m?.31:.17,_=Dt(M,new Ve(.025,.031,y,12),g);_.position.copy(c),_.rotation.x=Math.PI/2+d,_.translateY(-y*.5),Dt(M,new Ve(.009,.016,.21,8),t.metal,p.x,p.y-.103,p.z),Dt(M,new ni(.032,10,8),g,p.x,p.y,p.z),ii(M),X(r,v,0,.131,-.014,.354,.283,.171,.064),X(r,v,0,.224,-.034,.405,.127,.162,.052),Dt(r,new Ve(.077,.089,.085,14),t.black,0,.291,-.056);for(const x of[-1,1])X(r,t.paint,x*.097,.145,-.107,.043,.23,.016,.006).rotation.z=-x*.22,X(r,f,x*.126,.257,-.087,.049,.031,.05,.01).rotation.x=.55;ii(r),r.add(a),a.position.set(0,.297,-.052);const E=xb(t,f);a.add(E),E.position.set(0,.111,-.043),o.position.copy(c),Dt(o,new Ti(h,.016,7,36),g),Dt(o,new Ve(.036,.038,.048,16),t.trim).rotation.x=Math.PI/2;for(const x of[0,Math.PI,-Math.PI/2])X(o,m?t.metal:v,h*.5*Math.cos(x),h*.5*Math.sin(x),0,h,.022,.017).rotation.z=x;X(o,f,0,h,0,.018,.032,.032,.005),ii(o);const R=gd(s,-1,t,f,u,p),A=gd(s,1,t,f,u,p),S=new pu;return{root:s,pose:S,update(x,b){S.step(x,b),r.position.set(0,-.245+S.lift,.04),r.rotation.set(S.torsoPitch,S.gaze*.145,S.torsoRoll,"YXZ"),a.rotation.set(S.nod,S.gaze,S.tilt,"YXZ"),o.rotation.set(d,0,S.wheel),r.updateMatrix(),o.updateMatrix(),R(r,o,h,S.reach),A(r,o,h,0)}}}const mo=-1,Xc=-2,$c=-3,Zn=[...tf].sort((n,t)=>n.year-t.year).concat(mr,ma,Po),go=n=>mr.some(t=>t.id===n.id)?mo:ma.some(t=>t.id===n.id)?Xc:Po.some(t=>t.id===n.id)?$c:Math.floor(n.year/10)*10,sr=[...new Set(Zn.map(go))];class yb{constructor(t,e,i,s){P(this,"view");P(this,"finish");P(this,"click");P(this,"trial");P(this,"page",document.createElement("section"));P(this,"road",!1);P(this,"swap");P(this,"previewCar",Zn[0]);P(this,"index",0);P(this,"confirmBuy",!1);P(this,"activeEra",0);P(this,"lastSeen",new Map);P(this,"angle",.954);P(this,"elevation",2.225);P(this,"lastY",0);P(this,"spinning",!1);P(this,"lastDraw",0);P(this,"cockpit",!1);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"pointer",-1);P(this,"last",0);P(this,"dirty",!0);P(this,"canvas");P(this,"opened",!1);this.view=t,this.finish=e,this.click=i,this.trial=s,this.page.id="garage",this.page.hidden=!0,this.page.setAttribute("aria-label","車種選択"),this.page.innerHTML=`<header><b>NIGHT <i>RUN</i></b><span>車種選択</span><nav id="eras" aria-label="年代・コンセプトカーを選択"></nav><small id="carCount"></small><button id="exitCars" aria-label="選択を取り消して戻る">×</button></header>
    <div id="spinZone" aria-label="左右ドラッグで回転、上下ドラッグで視点の高さを変更"></div>
    <div id="turn"><button id="turnL" aria-label="左に回す">‹</button><button id="autoSpin" aria-pressed="false">▶ 自動回転</button><button data-angle="180">前</button><button data-angle="90">横</button><button data-angle="0">後</button><button id="seatView" aria-pressed="false" hidden>運転席</button><button id="resetView" aria-label="視点を戻す">↺</button><button id="turnR" aria-label="右に回す">›</button></div>
    <div id="details" aria-live="polite"></div>
    <button id="tryCar" hidden>試走</button>
    <button id="chooseCar">この車で走る <b>»</b></button>
    <div id="lineup"></div><dialog id="photoCredits" aria-labelledby="creditsTitle"></dialog>`,G("#game").append(this.page);const r=G("#photoCredits");G("#details").onclick=a=>{a.target instanceof Element&&a.target.closest("#photoInfo")&&K4(r,this.previewCar.id)},G("#exitCars").onclick=()=>this.close(!1),G("#chooseCar").onclick=()=>this.close(!0),G("#tryCar").onclick=()=>{!qt||!Fi(Zn[this.index].id)||(this.close(!0),this.trial())},G("#turnL").onclick=()=>this.rotate(-Math.PI/4),G("#turnR").onclick=()=>this.rotate(Math.PI/4),G("#autoSpin").onclick=()=>this.spin(!this.spinning),G("#resetView").onclick=()=>this.resetView(),G("#seatView").onclick=()=>{if(this.cockpit)return this.resetView();this.spin(!1),this.angle=-1.31,this.elevation=2.91,this.cockpit=!0,this.page.classList.add("seat-view"),G("#seatView").setAttribute("aria-pressed","true"),this.dirty=!0},G("#turn").querySelectorAll("[data-angle]").forEach(a=>a.onclick=()=>{this.resetView(),this.angle=Number(a.dataset.angle)*Math.PI/180});for(const a of sr){const o=document.createElement("button");o.textContent=a===mo?"SHOW":a===Xc?"CLASSIC":a===$c?"FUTURE":a+"s",o.setAttribute("aria-label",a===mo?"モーターショーのコンセプトカー":a===Xc?"クラシックカー":a===$c?"未来のGTコンセプト":a+"年代"),o.onclick=()=>{this.showEra(a),o.blur()},G("#eras").append(o)}this.canvas=G("#spinZone"),this.canvas.onpointerdown=a=>{this.pointer===-1&&(this.spin(!1),this.lastY=a.clientY,this.pointer=a.pointerId,this.last=a.clientX,this.canvas.setPointerCapture(a.pointerId))},this.canvas.onpointermove=a=>{a.pointerId===this.pointer&&(this.elevation=Math.min(4.75,Math.max(.93,this.elevation+(a.clientY-this.lastY)/this.canvas.clientHeight*5.5)),this.lastY=a.clientY,this.rotate((a.clientX-this.last)/this.canvas.clientWidth*Math.PI*2),this.last=a.clientX)},this.canvas.onlostpointercapture=()=>{this.pointer=-1},window.addEventListener("keydown",a=>{if(this.opened){if(r.open){a.stopImmediatePropagation();return}if(["ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Escape","Enter","Space","KeyQ","KeyE","KeyT","Home","KeyR","KeyP"].includes(a.code)){if(a.stopImmediatePropagation(),a.preventDefault(),a.repeat)return;if(a.code==="KeyQ"&&this.rotate(-Math.PI/4),a.code==="KeyE"&&this.rotate(Math.PI/4),a.code==="KeyT"&&this.spin(!this.spinning),a.code==="Home"&&this.resetView(),a.code==="Escape"&&this.close(!1),(a.code==="Enter"||a.code==="Space")&&(document.activeElement instanceof HTMLButtonElement&&this.page.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")?document.activeElement.click():this.close(!0)),a.code.startsWith("Arrow")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),a.code==="ArrowUp"||a.code==="ArrowDown"){const o=sr.indexOf(this.activeEra)+(a.code==="ArrowDown"?1:-1);this.showEra(sr[(o+sr.length)%sr.length])}(a.code==="ArrowLeft"||a.code==="ArrowRight")&&this.set((this.index+Zn.length+(a.code==="ArrowLeft"?-1:1))%Zn.length)}}},!0),window.addEventListener("probeloaded",()=>{this.dirty=!0}),window.addEventListener("resize",()=>{this.dirty=!0}),G("#track").addEventListener("webglcontextrestored",()=>{this.dirty=!0}),document.addEventListener("visibilitychange",()=>{this.dirty=!0})}spin(t){if(this.spinning===t)return;this.spinning=t;const e=G("#autoSpin");e.setAttribute("aria-pressed",String(t)),e.textContent=t?"Ⅱ 停止":"▶ 自動回転",this.lastDraw=performance.now()}resetView(){this.cockpit=!1,this.page.classList.remove("seat-view"),G("#seatView").setAttribute("aria-pressed","false"),this.spin(!1),this.angle=.815,this.elevation=2.225,this.dirty=!0}rotate(t){this.spin(!1),this.angle+=t,this.dirty=!0}open(t=!1,e,i=!1,s){if(this.swap=s,this.road=i,this.opened=!0,this.page.hidden=!1,G("#hud").hidden=!0,G("#shade").hidden=!0,this.resetView(),this.activeEra=0,this.page.classList.toggle("shop",qt),e)return this.set(Math.max(0,Zn.findIndex(r=>r.id===e)));if(t)return this.showEra(mo);this.set(Math.max(0,Zn.findIndex(r=>Q.car===r.id)))}showEra(t){this.set(this.lastSeen.get(t)??Zn.findIndex(e=>go(e)===t))}tabs(t){this.activeEra=t,Array.from(G("#eras").children).forEach((i,s)=>i.setAttribute("aria-pressed",String(t===sr[s])));const e=G("#lineup");e.classList.toggle("museum",t<0),e.replaceChildren(),Zn.forEach((i,s)=>{if(go(i)!==t)return;const r=document.createElement("button");r.dataset.id=i.id,qt&&r.classList.toggle("eligible",!this.road&&Es(i.id)),r.style.setProperty("--body-color",i.color),r.innerHTML=`<img alt="" draggable="false" src="${this.view.studio.thumbnail(i.id)}"><div><small>${qt?Fi(i.id)?"所有済み":"¥"+rs(i.id).toLocaleString():i.year+" / "+i.drive}</small><strong>${i.name}</strong></div>`,r.onclick=()=>{this.set(s),r.blur()},e.append(r)}),e.style.setProperty("--columns",String(e.childElementCount))}set(t){this.index=t,this.confirmBuy=!1,this.dirty=!0,this.click();const e=Zn[t],i=pi(Mo(e.id),e),s=No(e.id);this.cockpit&&!po(i)&&this.resetView(),G("#seatView").hidden=!po(i),this.previewCar=i;const r=go(e);this.lastSeen.set(r,t),r!==this.activeEra&&this.tabs(r),G("#carCount").textContent=String(t+1).padStart(2,"0")+" / "+Zn.length;const a=rs(e.id),o=G("#chooseCar"),l=Fi(e.id);G("#tryCar").hidden=!qt||!l,o.disabled=!l&&Q.cash<a,o.innerHTML=this.swap?"試走車 0"+(this.swap.index+1)+" に設定 <b>»</b>":l?"この車で走る <b>»</b>":o.disabled?"あと ¥"+(a-Q.cash).toLocaleString()+" 必要":"購入して乗る　¥"+a.toLocaleString(),qt?(G("#carCount").textContent="¥"+Q.cash.toLocaleString(),G("#garage header span").textContent="所有 "+Q.collection.length+" 台"):G("#garage header span").textContent=this.swap?"試走車の入れ替え":"車種選択",Array.from(G("#lineup").children).forEach(c=>c.setAttribute("aria-pressed",String(e.id===c.getAttribute("data-id")))),G("#details").innerHTML=`
      <div class="garage-index"><i style="background:${e.color}"></i>${e.year}　/　${e.body}${Ma[e.id]?'<button id="photoInfo" aria-haspopup="dialog">実写素材 ⓘ</button>':r<0?"<small>ゲーム仕様</small>":""}${Mo(e.id).tireWidth!=="stock"?"<small>幅 "+i.tireGeometry.widthMm+" mm</small>":""}</div>
      <h1>${e.name}</h1>
      <p>${qt&&!this.road&&zn()?"<em>"+(Es(e.id)?"章の対象車":"賞金レースのみ")+"</em> "+(Fi(e.id)?"所有済み":"¥"+rs(e.id).toLocaleString())+"<br>"+zn().goal:e.note}</p>
      <dl>${[["駆動 / 変速",i.drive,"純正"+e.gears.length+"速 / 装着"+i.gears.length+"速"],["排気量",i.displacement.toLocaleString("en-US"),"cc"],["最高出力",Math.round(i.hp),"HP"],["最大トルク",nf(i),"Nm"],["車両重量",i.mass.toLocaleString("en-US"),"kg"],["パワーウェイトレシオ",Io(i).toFixed(2),"kg/HP"],["シフト目安",i.optimalRpm.toLocaleString("en-US"),"RPM"],["自己ベスト",s?os(s):"--.---","s"]].map(([c,h,d])=>`<div><dt>${c}</dt><dd>${h} <small>${d}</small></dd></div>`).join("")}</dl>`}draw(){const t=performance.now(),e=t-this.lastDraw,i=po(this.previewCar)&&!this.reduced.matches;!this.dirty&&(!this.spinning&&!i||e<(this.spinning||this.cockpit?30:65))||(this.spinning&&(this.angle+=Math.min(72,e)*413e-6),this.lastDraw=t,this.view.preview(this.previewCar,this.angle,this.elevation,Math.min(100,e)/1e3,this.cockpit),this.dirty=!1)}close(t){const e=Zn[this.index];if(t&&!Fi(e.id)){if(Q.cash<rs(e.id))return;if(!this.confirmBuy){this.confirmBuy=!0,G("#chooseCar").textContent="¥"+rs(e.id).toLocaleString()+" で購入を確定";return}if(!Ap(e.id))return}else t&&!this.swap&&ch(e.id);this.click(),this.spin(!1),this.page.hidden=!0,this.opened=!1,this.pointer=-1,G("#hud").hidden=!1,G("#shade").hidden=!1;const i=this.swap;this.swap=void 0,i?i.finish(t?e.id:void 0):this.finish()}}const wb="./previews/shiden.webp",Sb="./previews/fuji.webp",Tb="./previews/kiri.webp",Eb="./previews/nagi.webp",Rb="./previews/anzu.webp",Ab="./previews/yoimi.webp",Cb="./previews/hakurei.webp",Lb="./previews/kagero.webp",Pb="./previews/homura.webp",Ib="./previews/wakaba.webp",Db="./previews/ibuki.webp",kb="./previews/akari.webp",Ub="./previews/seto.webp",Nb="./previews/enrai.webp",Fb="./previews/momo.webp",Ob="./previews/reika.webp",zb="./previews/sora.webp",Bb="./previews/hayate.webp",Gb="./previews/tsuki.webp",Hb="./previews/guren.webp",Vb="./previews/aerolithe.webp",Wb="./previews/firebird.webp",Xb="./previews/marzal.webp",$b="./previews/rx500.webp",qb="./previews/hpx.webp",Yb="./previews/blitzen.webp",Zb="./previews/s76.webp",jb="./previews/t35.webp",Kb="./previews/ssk.webp",Jb="./previews/blower.webp",Qb="./previews/lumen.webp",tx="./previews/altair.webp",ex="./previews/astra.webp",nx="./previews/halo.webp",ix="./previews/zenith.webp",mu={shiden:wb,fuji:Sb,kiri:Tb,nagi:Eb,anzu:Rb,yoimi:Ab,hakurei:Cb,kagero:Lb,homura:Pb,wakaba:Ib,ibuki:Db,akari:kb,seto:Ub,enrai:Nb,momo:Fb,reika:Ob,sora:zb,hayate:Bb,tsuki:Gb,guren:Hb,aerolithe:Vb,firebird:Wb,marzal:Xb,rx500:$b,hpx:qb,blitzen:Yb,s76:Zb,t35:jb,ssk:Kb,blower:Jb,lumen:Qb,altair:tx,astra:ex,halo:nx,zenith:ix};class sx{constructor(t,e,i,s){P(this,"host");P(this,"drive");P(this,"back");P(this,"swap");P(this,"panel",document.createElement("section"));this.host=t,this.drive=e,this.back=i,this.swap=s,this.panel.id="practicePicker",this.panel.hidden=!0,this.panel.setAttribute("aria-labelledby","pickHeading"),t.append(this.panel)}get active(){return!this.panel.hidden}setVisible(t){this.panel.hidden=!t,this.host.classList.toggle("choosing",t);for(const e of this.host.querySelectorAll(".opening, .saves"))e.hidden=t}hide(){this.setVisible(!1)}open(t,e){Uo(!1);const i=lh();this.setVisible(!0);const s=i.map((r,a)=>{const o=Ln(r),l=pi(Mo(r),o);return`<article style="--accent:${["#6dd6ff","#ffc265","#72f8d9"][a]}">
        <button class="test-car" data-drive="${r}" ${r===Q.car?'aria-current="true"':""} aria-label="${o.name}で試走">
          <span class="test-top"><b>${l.drive}</b><small>${o.year}　/　${l.gears.length}速</small></span>
          <span class="test-image"><img draggable="false" alt="" src="${mu[r]}"></span>
          <strong>${o.name}</strong>
          <span class="test-stats"><span>${Math.round(l.hp)} <small>HP</small></span><span>${l.mass.toLocaleString("en-US")} <small>kg</small></span><span>${Io(l).toFixed(2)} <small>kg/HP</small></span></span>
          <span class="test-go">この車で試走 <i>›</i></span>
        </button>
        <button class="test-swap" data-swap="${a}" aria-label="${o.name}を入れ替え"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h19l-5-5M22 16H3l5 5"/></svg>入れ替え</button>
      </article>`}).join("");this.panel.innerHTML=`<div class="practice-inner">
      <header><div><small>PRACTICE　 /　${t==="practiceDrag"?"ゼロヨン 400 m":t==="practiceRally"?"ラリー　／　夕凪林道":"峠・サーキット"}</small>
      <h2 id="pickHeading">試走する車を選択</h2></div><button id="backToTitle">‹　タイトル</button></header>
      <div class="test-cars">${s}</div>
      <footer><span>全${Gi.length}台から入れ替え可能</span><span>セーブ 0${qe}　/　練習用</span></footer>
      </div>`,G("#backToTitle").onclick=this.back,this.panel.querySelectorAll(".test-car").forEach((r,a)=>{r.onclick=()=>{ch(i[a]),this.drive(t)}}),this.panel.querySelectorAll(".test-swap").forEach((r,a)=>{r.onclick=()=>this.swap(a,i[a],()=>this.open(t,a))}),this.choices[e??i.indexOf(Q.car)]?.focus({preventScroll:!0})}get choices(){return Array.from(this.panel.querySelectorAll(".test-car"))}key(t){if(t.code==="Escape"&&this.back(),["Digit1","Digit2","Digit3"].includes(t.code)&&this.choices[Number(t.code.slice(-1))-1].click(),t.code==="ArrowLeft"||t.code==="ArrowRight"){t.preventDefault();const e=this.choices.indexOf(document.activeElement);this.choices[(e+(t.code==="ArrowLeft"?2:1))%3].focus()}}}const rx='<path d="M5 32V5m0 2c8-6 14 5 25 0v16c-11 5-17-6-25 0"/><path d="M13 6v16m8-13v15M5 15c8-6 14 5 25 0"/>',ax='<path d="M2 28 14 8l6 10 5-6 10 16H2Zm6-10 5 2 3-3 5 2m-2 9 6-6-5-4"/>',ox='<path d="M5 27 12 10l13 1 6 16M8 18l21 1M8 12 3 5m25 7 5-7M1 23l4-2m27 2 4 3M11 29v4m15-4v4M5 27h26"/><circle cx="14" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',Ol=n=>'<svg viewBox="0 0 37 37" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+n+"</svg>",lx=`
 <div class="opening">
    <h1>NIGHT <i>RUN</i></h1>
    <div class="subtitle"><span></span>ナイトラン<span></span></div>
    <div class="story-label">ストーリー <span>STORY</span><button id="comicLibrary" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q7 1 1 3v14q6-2 11 1 5-3 11-1V3q-6-2-11 2v13"/></svg>漫画を読む</button></div>
    <button class="episode" id="storyDrag">${Ol(rx)}<span><b>ゼロヨン編</b><small id="dragHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRoad">${Ol(ax)}<span><b>峠・サーキット編</b><small id="roadHeadline"></small></span><i>›</i></button>
    <button class="episode" id="storyRally">${Ol(ox)}<span><b>ラリー編</b><small id="rallyHeadline"></small></span><i>›</i></button>
    <div class="training"><div>練習走行 <span>全車・全パーツ無料</span></div><div><button id="practiceDrag">ゼロヨン　›</button><button id="practiceRoad">峠・周回　›</button><button id="practiceRally">ラリー　›</button></div></div>
 </div>
 <section class="saves" aria-label="セーブデータ"><div class="save-label">セーブデータ <span>自動保存</span></div><div id="slotList"></div></section>
`;class cx{constructor(t,e){P(this,"page",document.createElement("section"));P(this,"picker");this.page.id="title",this.page.hidden=!0,this.page.setAttribute("aria-label","タイトル"),this.page.innerHTML=lx,this.page.style.backgroundImage='url("./title.webp")',document.body.append(this.page),this.picker=new sx(this.page,t,()=>this.open(),(i,s,r)=>{e(i,s,()=>{this.open(),r()})}),G("#comicLibrary").onclick=Fp,G("#storyDrag").onclick=()=>t("drag"),G("#storyRoad").onclick=()=>t("road"),G("#storyRally").onclick=()=>t("rally"),G("#practiceRally").onclick=()=>this.picker.open("practiceRally"),G("#practiceDrag").onclick=()=>this.picker.open("practiceDrag"),G("#practiceRoad").onclick=()=>this.picker.open("practiceRoad"),G("#slotList").onclick=i=>{const s=i.target.closest("button[data-slot]");s&&this.select(Number(s.dataset.slot))},window.addEventListener("keydown",i=>{if(!(!this.active||i.ctrlKey||i.metaKey||i.altKey)&&(i.stopImmediatePropagation(),!i.repeat)){if(this.picker.active)return this.picker.key(i);["Digit1","Digit2","Digit3"].includes(i.code)&&this.select(Number(i.code.slice(-1))),(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),this.select(1+(qe-1+(i.code==="ArrowRight"?1:2))%3))}},!0)}get active(){return!this.page.hidden}select(t){Rp(t),this.refresh(),this.page.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}refresh(){const t=a0(qe),e=(i,s)=>i>=s.length?"全章クリア　/　クリア後の世界":(i?"続きから　":"")+"第"+(i+1)+"章　"+s[i].title;G("#dragHeadline").textContent=e(t.chapter,fe.stages),G("#rallyHeadline").textContent=e(ah(),eh),G("#roadHeadline").textContent=e(t.roadChapter,nh),G("#slotList").innerHTML=[1,2,3].map(i=>{const s=a0(i),r=Ln(s.car);return`<button data-slot="${i}" aria-pressed="${i===qe}"><strong>0${i}</strong><span>${s.used?`<b>${r.name}</b><small>所有 ${s.count} 台　¥${s.cash.toLocaleString("ja-JP")}</small>`:"<b>新規データ</b><small>NEW GAME</small>"}</span></button>`}).join("")}open(){this.picker.hide(),this.refresh(),G("#game").hidden=!0,this.page.hidden=!1}close(){this.page.hidden=!0,G("#game").hidden=!1}}const hx="Feature",dx={name:"鈴鹿サーキット 東コース",name_en:"Suzuka Circuit East Course",official_length_m:2243,polyline_length_m:2241.4,direction:"clockwise",purpose:"平面形状の参考資料",license:"ODbL-1.0",license_url:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors",copyright_url:"https://www.openstreetmap.org/copyright",source_url:"https://api.openstreetmap.org/api/0.6/map?bbox=136.532,34.838,136.548,34.849",official_course_guide:"https://www.suzukacircuit.jp/eng/course_s/",retrieved_on:"2026-12-16",osm_start_end_node:311839300,osm_way_ids:[183391665,183391643,183391645,183391644,183391657,183391636,183391635,183391628,183391634,183391629,183391633,183391631,183391632,183391630,183391642,411295346,183391661]},fx={type:"LineString",coordinates:[[136.5373221,34.8459558],[136.5375931,34.8458319],[136.5378166,34.8457008],[136.5379801,34.8455844],[136.5381516,34.8454501],[136.5383728,34.8452452],[136.5386784,34.8449488],[136.5411031,34.8425349],[136.5429413,34.8406874],[136.5431289,34.8404982],[136.5432316,34.8403901],[136.5433158,34.8402661],[136.5433642,34.8401698],[136.5433883,34.8401027],[136.5434021,34.8400493],[136.5434135,34.8399727],[136.543416,34.8399191],[136.5434079,34.8398281],[136.5433894,34.8397415],[136.5433643,34.8396619],[136.5433105,34.8395159],[136.5432043,34.8392618],[136.543145,34.8391773],[136.5430912,34.8391119],[136.5430056,34.8390522],[136.542909,34.8390054],[136.542804,34.8389728],[136.5426938,34.8389554],[136.5425815,34.8389536],[136.5424706,34.8389676],[136.5423642,34.8389969],[136.5422654,34.8390407],[136.5421772,34.8390976],[136.5420866,34.8391762],[136.5419278,34.8393919],[136.5412266,34.8402887],[136.5410898,34.8404465],[136.5410085,34.8405199],[136.5409147,34.8405826],[136.5408106,34.840633],[136.5406984,34.8406699],[136.5405807,34.8406927],[136.5404601,34.8407007],[136.5401689,34.8407053],[136.5400593,34.8407134],[136.539952,34.8407339],[136.5398492,34.8407663],[136.5397528,34.84081],[136.5396647,34.8408642],[136.5395865,34.8409278],[136.5395197,34.8409997],[136.5394656,34.8410784],[136.5394252,34.8411624],[136.5393896,34.841251],[136.5392329,34.8417354],[136.5391988,34.8418281],[136.53915,34.8419162],[136.5390873,34.8419982],[136.5390119,34.8420727],[136.5389251,34.8421382],[136.5388284,34.8421937],[136.5387903,34.8422098],[136.5387235,34.8422381],[136.5386124,34.8422706],[136.538497,34.8422907],[136.5383794,34.842298],[136.5379594,34.8423083],[136.5378914,34.8423121],[136.5378051,34.842317],[136.5376625,34.8423497],[136.5375371,34.8423962],[136.5374126,34.8424579],[136.5373035,34.8425309],[136.537198,34.8426283],[136.537117,34.8427239],[136.537058,34.8428299],[136.5370227,34.8429427],[136.5370124,34.8430589],[136.5370273,34.8431748],[136.5370669,34.8432867],[136.5371097,34.8433764],[136.5373044,34.843801],[136.5373434,34.8439047],[136.5373635,34.844012],[136.5373643,34.8441206],[136.5373458,34.8442282],[136.5373084,34.8443323],[136.5372528,34.8444308],[136.5371803,34.8445217],[136.5370924,34.8446028],[136.536991,34.8446726],[136.5368179,34.8447568],[136.5366143,34.8448406],[136.536454,34.8449],[136.5363999,34.8449279],[136.5363759,34.8449476],[136.5363526,34.8449766],[136.5363265,34.8450221],[136.5362831,34.8451371],[136.5362621,34.8451989],[136.5362143,34.8453478],[136.5361996,34.845405],[136.53619,34.8454634],[136.5361868,34.8455419],[136.5361879,34.8455703],[136.5362024,34.8456388],[136.5362432,34.8457293],[136.5362896,34.8458079],[136.5363485,34.8458696],[136.5364073,34.8459158],[136.5364813,34.8459651],[136.5365631,34.846008],[136.5366327,34.8460334],[136.5367319,34.8460591],[136.5368093,34.846069],[136.5368458,34.8460672],[136.5369554,34.8460536],[136.5370183,34.8460421],[136.5371993,34.8459952],[136.5373221,34.8459558]]},gu={type:hx,properties:dx,geometry:fx},On=2240,zl=Math.PI*2,vd=63710088e-1*Math.PI/180,bd=gu.geometry.coordinates;function ux(n,t){return Math.hypot(t.x-n.x,t.z-n.z)}function xd(n){const t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+ux(n[e-1],n[e]));return t}function _d(n,t,e){let i=0,s=t.length-1;for(;s-i>1;){const l=i+s>>1;t[l]<=e?i=l:s=l}const r=n[i],a=n[s],o=(e-t[i])/(t[s]-t[i]);return{x:r.x+(a.x-r.x)*o,z:r.z+(a.z-r.z)*o}}function px(){const[n,t]=bd[0],e=vd*Math.cos(t*Math.PI/180),i=bd.map(([S,x])=>({x:(S-n)*e,z:(t-x)*vd})),s=xd(i),r=s.at(-1);let a=0,o=0;for(let S=1;S<i.length;S++){const x=s[S]-s[S-1];x>o&&(o=x,a=(s[S]+s[S-1])/2)}const l=Array.from({length:On},(S,x)=>_d(i,s,(a+x*r/On)%r)),c=24,h=Array.from({length:c*2+1},(S,x)=>Math.exp(-.5*((x-c)/8)**2)),d=h.reduce((S,x)=>S+x,0),f=l.map((S,x)=>{let b=0,w=0;for(let L=0;L<h.length;L++){const T=l[(x+L-c+On)%On];b+=T.x*h[L],w+=T.z*h[L]}return{x:b/d,z:w/d}});f.push(f[0]);const u=xd(f),v=u.at(-1),g=On/v,m=Array.from({length:On},(S,x)=>_d(f,u,x/g)),p=m.map((S,x)=>{const b=m[(x+On-1)%On],w=m[(x+1)%On];return Math.atan2(w.x-b.x,b.z-w.z)}),M=p[0],y=p.map((S,x)=>{if(x===0)return 0;const b=S-p[x-1];return Math.atan2(Math.sin(b),Math.cos(b))});for(let S=1;S<y.length;S++)y[S]+=y[S-1];const _=m[0],E=Math.cos(M),R=Math.sin(M),A=m.map(({x:S,z:x},b)=>{const w=b===0?y[On-1]-zl:y[b-1],L=b===On-1?zl:y[b+1],T=g*(S-_.x),C=g*(x-_.z);return{x:T*E+C*R,z:-T*R+C*E,y:0,heading:y[b],grade:0,k:(L-w)/2}});return A.push({...A[0],heading:zl}),A}const Uh=px();function mx(){const n=[];let t=0,e=0,i=0;for(let s=0;s<=On;s++){const r=Uh[s].k,a=Math.abs(r)>=.0014,o=a&&Math.sign(r)===Math.sign(e);e&&(s-i>12||a&&!o)&&(i-t>=8&&Math.abs(e)>=.0022&&n.push({start:t,end:i+1,k:e}),e=0),a&&(e||(t=s),Math.abs(r)>Math.abs(e)&&(e=r),i=s)}return n}const gx=mx(),vu=1800,Md=5.6,Fr=4.8,vx=[[92,104,63],[245,112,-96],[423,115,125],[612,122,-105],[796,94,58],[949,126,-115],[1150,112,70],[1350,103,-58],[1526,116,86],[1670,88,-49]],Kr=vx.map(([n,t,e])=>({start:n,end:n+t,k:e*Math.PI/180/(t-19)}));function yd(n){for(const{start:t,end:e,k:i}of Kr){if(n<=t||n>=e)continue;const s=Math.min(1,Math.min(n-t,e-n)/19);return i*s**2*(3-2*s)}return 0}function wd(n){return .005+.023*Math.sin(n/80)+.014*Math.sin(n/39)+.01*Math.cos(n/21)}function bx(){const n=[];let t=0,e=0,i=0,s=0;for(let r=0;r<=vu;r++){n.push({x:t,y:e,z:i,heading:s,k:yd(r),grade:wd(r)});const a=wd(r+.5),o=1/Math.hypot(1,a),l=yd(r+.5)*o;t+=o*Math.sin(s+l/2),e+=o*a,i-=o*Math.cos(s+l/2),s+=l}return n}const xx=bx(),Wi=1500,Nh=1200,_x=3.9,hn=(n,t,e)=>Math.min(e,Math.max(t,n)),Mx=n=>n*n*(3-2*n),yx=3,Sd=48,Bl=8.5,Td=.0015,Ed=.25,bu=[[32,107,56],[198,135,-126],[420,110,91],[566,84,47],[721,119,-150],[922,124,125],[1112,88,-64],[1255,91,-47],[1371,97,58]],Rd=[[104,126,100],[268,82,-44],[396,164,124]],xu=[...Rd,...Rd.map(([n,t,e])=>[n+Nh/2,t,e])];function Ad(n,t=!1){for(const[e,i,s]of t?xu:bu){const r=Math.min(n-e,e+i-n);if(r<=0)continue;const a=Math.min(23,t?Math.round(i*.2):i*.2);return s*Math.PI/180/(i-a)*Mx(Math.min(r/a,1))}return 0}function Cd(n){return .071+.024*Math.sin(n/121)+.016*Math.cos(n/52)+.007*Math.sin(n/26)}function _u(n=!1){const t=[];let e=0,i=0,s=0,r=0;for(let a=0;a<=(n?Nh:Wi);a++){const o=Ad(a,n),l=n?0:Cd(a);t.push({x:e,y:i,z:s,k:o,grade:l,heading:r});const c=n?0:Cd(a+.5),h=1/Math.hypot(1,c),d=Ad(a+.5,n)*h;e+=h*Math.sin(r+d/2),i+=h*c,s-=h*Math.cos(r+d/2),r+=d}return t}const Fh=_u();function Mu(n){const t=Math.floor(n/100)*100;return t>=100&&t<1400?Math.sign(Fh[t+48].k):0}const wx=_u(!0);function ya(n){return n==="east"?Uh:n==="bay"?wx:n==="rally"?xx:Fh}const Sx=Fh[Wi].y;function _n(n,t){const e=ya(t),i=e.length-1,s=t!=="down",a=t==="bay"||t==="east"?Math.floor(n/i):0,o=s?n-a*i:i-n,l=hn(Math.floor(o),0,i-1),c=o-l,h=e[l],d=e[l+1],f=s?1:-1;return{x:h.x+(d.x-h.x)*c,y:h.y+(d.y-h.y)*c,z:h.z+(d.z-h.z)*c,heading:h.heading+(d.heading-h.heading)*c+(s?0:Math.PI)+a*Math.PI*2,grade:f*(h.grade+(d.grade-h.grade)*c),k:f*(h.k+(d.k-h.k)*c)}}function Tx(n,t=0){const{chassis:e,mass:i}=n,s=Do(n),r=i*e.yawRadius**2,a=hn(.146*(r/1670)**.65*(2.6/e.wheelbase)**.32,.081,.335),o=n.grip*gr(n,pr[t])*e.cornerGrip*(1265/i)**.275*pr[t].grip,l=1-.31*Math.abs(s.rear-.53);return{inertia:r,response:a,mu:o,grip:9.81*o*l,braking:Math.min(9.81*o,e.brakeForce/i)}}class Ex{constructor(t,e,i=0,s=!0){P(this,"spec");P(this,"direction");P(this,"weather");P(this,"assisted");P(this,"loop");P(this,"lapLength");P(this,"length");P(this,"car");P(this,"setup");P(this,"phase","ready");P(this,"time",0);P(this,"progress",0);P(this,"offset",0);P(this,"headingError",0);P(this,"yaw",0);P(this,"lateral",0);P(this,"wheelAngle",0);P(this,"steering",0);P(this,"contact",0);P(this,"hits",0);P(this,"peakG",0);P(this,"vmax",0);P(this,"slide",0);P(this,"gas",0);P(this,"brake",0);P(this,"driftAngle",0);P(this,"drifting",!1);P(this,"driftPoints",0);P(this,"driftBonus",0);P(this,"line");P(this,"lock",0);P(this,"climbThrottle",1);P(this,"impacted",!1);P(this,"driftCornerMetres",0);P(this,"driftCorner",-1);P(this,"pullTime",0);P(this,"driftReady",!1);P(this,"counterTime",0);P(this,"scoring",!1);P(this,"eastSpeedPlan");P(this,"events",[]);P(this,"splits",[]);P(this,"turns");this.spec=t,this.direction=e,this.weather=i,this.assisted=s;const r=pr[i],a=e==="rally"?.91:1;this.car=new Jl(t,e==="rally"?{...r,grip:r.grip*a,spin:r.spin+.09,loss:r.loss+.03}:r),this.setup=Tx(t,i),this.setup.mu*=a,this.setup.grip*=a,this.setup.braking*=a,this.loop=e==="bay"||e==="east",!this.loop&&e!=="rally"&&(this.offset=-1.95),this.lapLength=e==="east"?On:e==="bay"?Nh:e==="rally"?vu:Wi,this.length=this.lapLength*(this.loop?2:1);const l=(e==="east"?gx:e==="rally"?Kr:(e==="bay"?xu:bu).map(([c,h])=>{const d=e==="down"?Wi-c-h:c;return{start:d,end:d+h,k:_n(d+h/2,e).k}})).map(c=>({...c,speed:Math.sqrt(this.setup.grip*(.53+.15*r.grip)/Math.abs(c.k))})).sort((c,h)=>c.start-h.start);this.turns=this.loop?l.concat(l.map(c=>({...c,start:c.start+this.lapLength,end:c.end+this.lapLength}))):l,this.eastSpeedPlan=e==="east"?this.planEastSpeeds(pr[i].grip):[]}planEastSpeeds(t){const e=new Array(this.length+1),i=this.setup.grip*(.53+.15*t),s=Math.min(this.setup.braking*.8,this.setup.grip*.52);let r=1/0;for(let a=this.length;a>=0;a--){const o=Math.abs(Uh[a%this.lapLength].k);r=Math.min(r+2*s,i/Math.max(o,1e-6)),e[a]=Math.sqrt(r)}return e}get position(){return this.loop?this.progress%this.lapLength:this.direction==="down"?Wi-this.progress:this.progress}get lap(){return this.loop&&this.progress>=this.lapLength?2:1}get bend(){return this.turns.find(t=>t.end>this.progress+5)}get at(){return _n(this.progress,this.direction)}get total(){return this.time+this.hits*yx-this.driftBonus}get driftCue(){if(this.direction!=="rally"||this.phase!=="running"||this.contact)return"none";if(this.scoring)return"score";const t=this.bend;return!t||this.progress<t.start||this.car.speed<=Bl||this.driftCornerMetres>=Sd&&Kr[this.driftCorner]?.start===t.start?"none":this.driftReady?this.pullTime&&!this.drifting?"none":this.counterTime?this.gas<=Ed?"power":"none":"counter":this.pullTime||this.brake>.08||this.car.speed>t.speed*1.025?"none":t.end-this.progress>25&&Math.abs(this.at.k)>Td?"pull":"none"}get advice(){const t=this.bend;if(!t)return{brake:!1,limit:0,dist:0};const e=Math.max(0,t.start-this.progress);if(this.eastSpeedPlan.length){const o=Math.floor(this.progress),l=Math.min(this.length,Math.ceil(this.progress+this.car.speed*.66)),c=Math.min(this.eastSpeedPlan[o],this.eastSpeedPlan[l]),h=this.car.speed>c*(this.brake>.08?.96:1.025);return{brake:h,limit:Math.round((h||e<50?Math.min(c,80):t.speed)*3.6),dist:Math.round(e)}}const i=Math.max(2.6,Math.min(this.setup.braking*.8,this.setup.grip*.52)+9.81*this.at.grade),s=(this.car.speed**2-t.speed**2)/(2*i),r=this.brake>.08,a=t.speed*(r?.96:1.025);return{brake:this.car.speed>a&&(e===0||e<s+this.car.speed*(r?.77:.64)),limit:Math.round(t.speed*3.6),dist:Math.round(e)}}start(){this.phase==="ready"&&(this.time=-3,this.phase="countdown")}shift(){const t=this.car,e=t.spec;return t.shifting||this.lock>0?0:t.rpm>=e.optimalRpm&&t.gear<e.gears.length&&this.gas>.08?1:t.gear>1&&t.speed/e.wheelRadius*e.gears[t.gear-2]*e.finalRatio*30/Math.PI<e.optimalRpm*.74?-1:0}updateDrift(t,e,i,s,r,a){const o=Math.sign(i),l=hn(this.steering*2.2,-1,1),c=s&&e>6&&Math.abs(l)>.22,h=e>Bl&&Math.abs(i)>Td&&!this.contact;this.pullTime=s?this.pullTime+t:0,s?this.driftReady=h&&this.pullTime>=.06&&this.pullTime<=.65&&l*o>.22:(!h||this.driftAngle*o<.09)&&(this.driftReady=!1),s||!this.driftReady||r*o>.1?this.counterTime=0:this.steering*o<-.12?this.counterTime=Math.min(.46,this.counterTime+t*2.4):this.counterTime=Math.max(0,this.counterTime-t);const d=this.counterTime>0,f=c?l*(.31+a*.12):d?o*(.19+this.gas*.075):0,u=c?8:d?5:this.driftReady?1.85:4.8;return this.driftAngle+=(f-this.driftAngle)*(1-Math.exp(-t*u)),this.drifting=e>7&&Math.abs(this.driftAngle)>=.145,d}step(t,e){if(this.phase==="ready"||this.phase==="finished"||!Number.isFinite(t)||t<=0)return;const i=this.car,s=this.time;if(this.time+=t,this.phase==="countdown"&&this.time>=-1e-9&&(this.time=Math.max(0,s+t),this.phase="running",t=this.time,t<1e-9))return;this.brake=hn(e.brake,0,1),this.gas=hn(e.gas,0,1)*(1-this.brake),this.steering+=(hn(e.steer,-1,1)-this.steering)*(1-Math.exp(-t*9)),this.events.length=0,this.lock=Math.max(0,this.lock-t);const r=this.at,a=i.speed,o=this.phase==="running",l=this.direction==="rally",c=l&&o&&!!e.handbrake,h=o?this.shift():0;h&&(this.lock=this.spec.shiftTime+.19);const d=this.assisted&&o&&r.grade>.06&&i.speed<11;this.climbThrottle=d?hn(this.climbThrottle+(.15-i.slip)*t*2.8,.16,1):1;const f=Math.min(1,this.setup.grip*.46*this.spec.mass/this.spec.chassis.brakeForce),u=this.assisted&&Math.abs(r.k)>.001?f:1,v=c?.17:0;if(i.update(t,{throttle:Math.min(this.gas*(c?.5:1),this.climbThrottle),clutch:0,shift:h},"beginner",o,this.time,"player",this.events,{grade:o?r.grade:0,brake:Math.max(this.brake*u,v),lateral:this.lateral}),!o)return;if(l&&Math.abs(this.offset)>Fr){const W=hn((Math.abs(this.offset)-Fr)/(Md-Fr),0,1);i.speed*=Math.exp(-t*(.24+.66*W))}const g=(a+i.speed)*.5,m=this.setup,p=this.spec.chassis.wheelbase,M=m.grip/Math.hypot(1,r.grade),y=Do(this.spec),_=l&&this.updateDrift(t,g,r.k,c,e.steer,y.rearTorque),E=hn((i.accel+9.81*r.grade)/M,-1,1),R=E**2*(E<0?.9:.93-.39*y.rearTorque),A=this.drifting&&Math.sign(this.driftAngle)===Math.sign(r.k),S=M*Math.sqrt(Math.max(.085,1-R))*(1-i.slip*.21)*(A&&_?1.1:1),x=_n(this.progress+Math.min(12,g*.24),this.direction),b=Math.min(.42,1.48*p*M/Math.max(145,g**2));let w=Math.tan(b*this.steering+this.driftAngle*.36)/p;if(this.assisted){const W=x.k/(1-x.k*this.offset),Y=Math.max(5.6,g*.58),lt=Math.abs(e.steer)<.055?0:hn(e.steer,-1,1),ut=this.line??this.offset,ft=l&&(c||this.drifting),Ct=Math.min(g*.32,4.5)*lt*t*(ft?.16:1),K=l?Fr+.25:3.05;this.line=hn(ut+Ct,-K,K);const H=(this.line-ut)/Math.max(.001,t*g),et=2.08*(this.line-this.offset)/Y**2+(1.33*H-2.28*this.headingError)/Y;w=W+et}this.assisted&&l&&Math.abs(this.driftAngle)>.035&&(w+=this.driftAngle*.12/Math.max(8,g)),this.wheelAngle=hn(Math.atan(p*w),-.49,.49);const L=g*Math.tan(this.wheelAngle)/p,T=S/Math.max(g,.7),C=m.response*(1+g/99)*(1+Math.max(0,E)*(.24-.2*y.rearTorque));this.yaw+=(hn(L,-T,T)-this.yaw)*(1-Math.exp(-t/C)),this.yaw=hn(this.yaw,-T,T),this.lateral=g*this.yaw,this.slide=hn(Math.max((Math.abs(L)-T)*g/M,Math.abs(this.driftAngle)*2),0,1),this.peakG=Math.max(this.peakG,Math.abs(this.lateral)/9.81),this.vmax=Math.max(this.vmax,i.speed);const I=g*Math.cos(this.headingError)/(1-r.k*this.offset),k=I/Math.hypot(1,r.grade);this.headingError=hn(this.headingError+(this.yaw-r.k*k)*t,-.68,.68),this.offset+=g*Math.sin(this.headingError)*t,this.contact=Math.max(0,this.contact-t);const z=l?Md:_x;if(Math.abs(this.offset)>z){const W=Math.sign(this.offset);this.impacted||(i.speed*=.76-.25*Math.abs(this.headingError),this.hits++,this.impacted=!0,this.contact=.93),i.speed*=Math.exp(-1.15*t),this.offset=W*z,this.headingError=-W*.082,this.yaw=r.k*i.speed,this.driftAngle=0,this.drifting=!1}else Math.abs(this.offset)<z-.46&&(this.impacted=!1);if(this.scoring=!1,l&&A&&_&&!c&&this.gas>Ed&&g>Bl&&this.contact===0&&Math.abs(this.offset)<Fr-.6&&Math.abs(this.headingError)<.19&&Math.abs(r.k)>.007){const W=Kr.findIndex(({start:ut,end:ft})=>this.progress>=ut&&this.progress<ft);this.driftCorner!==W&&(this.driftCorner=W,this.driftCornerMetres=0);const Y=Math.min(I*t,Sd-this.driftCornerMetres);this.scoring=Y>0;const lt=hn((Math.abs(this.driftAngle)-.13)/.16,0,1);this.driftCornerMetres+=Y,this.driftPoints+=Y*(2+5*lt),this.driftBonus+=Y*(.007+.014*lt)}this.progress+=I*t,this.progress>=this.length&&(this.time-=(this.progress-this.length)/Math.max(I,.001),this.progress=this.length,this.phase="finished");const N=(this.splits.length+1)*(this.loop?this.lapLength:this.length/3);this.progress>=N&&this.splits.push(this.time-(this.progress-N)/Math.max(I,.001))}}const Or=n=>{const t=Math.round(Math.max(0,n)*1e3);return Math.floor(t/6e4)+":"+(t/1e3%60).toFixed(3).padStart(6,"0")},$r=n=>[Math.round((n.x*.7-n.z*.714)*.1),Math.round((n.z*.7+n.x*.714)*.1)],Gl={rally:"夕凪林道",up:"霧峰峠",down:"霧峰峠",bay:"湾岸クラブ",east:"鈴鹿東モデル"};function Rx(n){const e=ya(n).filter((a,o)=>o%5===0).map($r),i=e.map(a=>a[0]),s=e.map(a=>a[1]);return`<svg id="passMap" viewBox="${[Math.min(...i)-6,Math.min(...s)-6,Math.max(...i)-Math.min(...i)+12,Math.max(...s)-Math.min(...s)+12].join(" ")}" aria-hidden="true"><polyline fill="none" stroke-linejoin="round" stroke="#050c18" stroke-width="4.1" points="${e.join(" ")}"/><polyline fill="none" stroke-linejoin="round" stroke="#c0d7ef" stroke-width="2" points="${e.join(" ")}"/><polyline id="nextBend" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.6"/><circle id="destination" r="2.8" stroke="#18172c" fill="#ffd778"/><circle id="carDot" r="3.4" stroke="#08202c" stroke-width="1.1" fill="#38ffda"/></svg>`}const yu={sweep:"M3 30V26Q3 14 16 8L13 2H30L24 19L20 14Q10 18 10 26V30Z",turn:"M2 30V19C2 12 7 8 14 8H19V1L31 11L19 22V15H14Q9 15 9 20V30Z",hairpin:"M1 31V13a13 13 0 0 1 26 0v4h5l-8.5 12L15 17H20V13a6 6 0 0 0-12 0V31Z"},Ax=`
  <header class="p-top">
    <div class="p-mountain"><svg viewBox="0 0 42 24"><path fill="currentColor" d="M0 23 15 2l6 8 7-10 14 23H17l6-8 4 4-3-7-6 7H9l7-10-4 2z"/></svg><div><b id="pTitle"></b><small id="pRoute"></small></div></div>
    <div id="pClock">0:00.000</div>
    <div class="p-tools"><button id="pCam"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4.15"/></svg></button><button id="pLight"></button><button id="pSound"></button><button id="pPause" aria-label="一時停止">${fu}</button><button id="pLeave">タイトル</button></div>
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
    <div id="pNavi"><b aria-hidden="true"><svg viewBox="0 0 32 32"><path fill="currentColor" d="${yu.turn}"/></svg></b><span></span><strong></strong><small>km/h</small></div>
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
  <div id="pDialog" hidden><div><div id="pSummary"></div><button id="pResume">再開</button><button id="pAgain">リトライ</button><button id="pSetup">峠の設定</button><button id="pExit">タイトル</button></div></div>`;class Cx{constructor(t,e,i){P(this,"view");P(this,"audio");P(this,"actions");P(this,"active",!1);P(this,"paused",!1);P(this,"page",document.createElement("section"));P(this,"run");P(this,"direction","up");P(this,"weather",0);P(this,"assist",!0);P(this,"budget",0);P(this,"acc",0);P(this,"keys",new Set);P(this,"touches",new Map);P(this,"padState",0);P(this,"padPresent",!1);P(this,"stageIndex",-1);P(this,"rallyBook",!1);P(this,"mappedBend");P(this,"best",0);P(this,"rush");P(this,"bubbles");P(this,"dots");this.view=t,this.audio=e,this.actions=i,this.page.hidden=!0,this.page.id="pass",this.page.innerHTML=Ax,G("#game").append(this.page),this.rush=new cu(G("#pLive")),this.bubbles=new hu(G("#pLive"),"road",()=>Q.lettering),G("#pData").href="data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(gu));const s=(r,a)=>{G("#p"+r).onclick=()=>{this.audio.unlock(),a()}};s("Tune",()=>this.tune()),s("Cars",()=>{this.page.hidden=!0,this.clear(),i.cars()});for(const[r,a]of[["Hill","up"],["Bay","bay"],["East","east"],["Rally","rally"]])s(r,()=>{this.direction=a,this.reset()});s("Direction",()=>{this.direction=this.direction==="up"?"down":"up",this.reset()}),s("Cam",()=>this.cycleView()),s("Light",()=>{this.run.loop||this.run.phase!=="ready"||(Q.night=!Q.night,bn(),this.lightLabel(),this.budget=1)}),s("Weather",()=>{this.weather=(this.weather+1)%3,this.reset()}),s("Assist",()=>{this.assist=!this.assist,this.reset()}),s("Go",()=>this.start()),s("Sound",()=>this.sound()),s("Pause",()=>this.pause()),s("Resume",()=>this.resume()),s("Again",()=>this.retry()),s("Setup",()=>this.setup()),s("Chapter",()=>Kt?this.official():this.brief()),s("Home",()=>this.exit()),s("Read",()=>yo(this.rallyBook?"rally":"road",!0)),s("Continue",()=>{G("#pBrief").hidden=!0});for(const r of["Exit","Leave"])s(r,()=>Kt?this.official():this.exit());for(const r of["Gas","Brake","Left","Right","Hand"]){const a=G("#p"+r);a.onpointerdown=o=>{o.button!==0||this.paused||(o.preventDefault(),a.setPointerCapture(o.pointerId),this.touches.set(o.pointerId,r),r==="Gas"&&this.start())},a.onpointermove=o=>{if(!this.touches.has(o.pointerId))return;const l=a.parentElement.getBoundingClientRect(),c=(o.clientX-l.left)/l.width;if(r==="Hand")return;if(r==="Gas"&&this.direction==="rally"&&o.clientY<l.top+l.height*.09){this.touches.set(o.pointerId,"Slide");return}const h=r==="Left"||r==="Right";this.touches.set(o.pointerId,h?c<.45?"Left":c>.55?"Right":"":c<.46?"Brake":"Gas")},a.onpointercancel=a.onpointerup=a.onlostpointercapture=o=>{this.touches.delete(o.pointerId)}}window.addEventListener("keydown",r=>{if(!this.active||this.page.hidden||r.ctrlKey||r.metaKey||r.altKey)return;r.stopImmediatePropagation();const a=r.code;if(!G("#pBrief").hidden){if(a==="Tab"){r.preventDefault();const o=["#pHome","#pRead","#pContinue"],l=o.findIndex(c=>G(c)===r.target);G(o[(l+(r.shiftKey?2:1))%3]).focus({preventScroll:!0})}a==="Escape"&&this.exit(),a==="Enter"&&!(r.target instanceof HTMLButtonElement)&&(r.preventDefault(),G("#pBrief").hidden=!0);return}if(["Space","KeyW","KeyS","ShiftLeft","ShiftRight","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape","KeyP","KeyM","KeyF","KeyV","KeyR","Enter"].includes(a)&&!(a==="Enter"&&r.target instanceof HTMLButtonElement&&this.page.contains(r.target))&&(r.preventDefault(),!r.repeat)){if(a==="KeyV"||a==="KeyF")return this.cycleView();if(a==="KeyR")return this.retry();if(a==="KeyM")return this.sound();if(a==="KeyP"||a==="Escape")return this.paused?this.resume():this.run.phase==="ready"?Kt?this.official():this.exit():this.run.phase==="finished"?this.setup():this.pause();if(this.paused||this.run.phase==="finished"){a==="Enter"&&(this.paused?this.resume():this.retry());return}this.keys.add(a),["Space","KeyW","ArrowUp","Enter"].includes(a)&&this.start()}},!0),window.addEventListener("keyup",r=>{this.keys.delete(r.code)&&r.code==="Space"&&r.preventDefault()})}get book(){return this.rallyBook?eh:nh}get progress(){return this.rallyBook?ah():hf()}get stage(){return qt?this.book[this.stageIndex]:void 0}bestKey(){return oh(["nr-pass-v1",qt?"story":"free",Q.car,this.direction,this.weather,+this.assist].join("-"))}viewLabel(){const t={chase:"追従",bonnet:"ボンネット",cockpit:"運転席",wide:"ワイド"},e=G("#pCam"),i=t[Q.roadView];e.setAttribute("aria-label","視点切替　現在は"+i),e.title=i+"視点　／　視点切替（V・F）",this.page.dataset.view=Q.roadView}cycleView(){this.paused||this.run.phase==="finished"||!G("#pBrief").hidden||(Q.roadView=Q.roadView==="chase"?"bonnet":Q.roadView==="bonnet"?"cockpit":Q.roadView==="cockpit"?"wide":"chase",this.viewLabel(),this.budget=1,bn())}lightLabel(){const t=G("#pLight");t.hidden=this.run.loop||this.run.phase!=="ready",!t.hidden&&(t.setAttribute("aria-label",Q.night?"深夜から夕景に切り替え":"夕景から深夜に切り替え"),t.innerHTML=Q.night?'<svg viewBox="0 0 24 24"><path d="M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12M17 2l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="currentColor"/></svg><span>深夜</span>':'<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" fill="none" d="M2 17h20M6 21h12M12 2v4m-9 0 3 3m15-3-3 3M6 16a6 6 0 1 1 12 0"/></svg><span>夕景</span>',t.setAttribute("aria-pressed",String(Q.night)))}sound(){this.actions.sound(),G("#pSound").innerHTML=Lo(Q.muted),G("#pSound").setAttribute("aria-label",Q.muted?"音をオン":"音をオフ")}clear(){this.bubbles.reset(),this.keys.clear(),this.touches.clear(),this.page.querySelectorAll(".held").forEach(t=>t.classList.remove("held"))}open(t){this.rallyBook=qt&&t==="rally",this.stageIndex=qt?this.progress:-1,this.direction=this.stage?.direction??t,this.weather=this.stage?.weather??(qt?0:Rs().weather),this.active=!0,this.reset(),qt&&this.brief()}tune(){this.clear(),this.page.hidden=!0,na(!1),this.actions.tune()}official(){na(!1),this.reset()}setup(){if(Kt)return this.tune();if(qt&&this.progress>this.stageIndex){this.open(this.rallyBook?"rally":"up");return}this.reset()}brief(){this.clear();const t=this.stage,e=this.stageIndex,i=this.book.map((s,r)=>'<i class="'+(r<e?"done":r===e?"here":"")+'"></i>').join("");G("#pText").innerHTML=`<small>${this.rallyBook?"ラリー編":"峠・サーキット編"}　/　${t?"CHAPTER 0"+(e+1)+" / 0"+this.book.length:"STORY COMPLETE"}</small>
      <h2>${t?.title??(this.rallyBook?"砂煙の向こうへ":"記録帳の最後のページ")}</h2>
      <div class="chapter-line">${i}</div>
      <b>${t?Gl[t.direction]+(t.direction==="up"?" 上り":t.direction==="down"?" 下り":t.direction==="rally"?" SS":" 2周")+"　/　"+fe.weather[t.weather].name+"　/　"+t.driver:"全"+this.book.length+"章クリア"}</b>
      <p>${t?.script??(this.rallyBook?"「一緒に走ってくれて、ありがと」。ナツが差し出した写真には、雪の上に二本の長い弧が残っていた。林道ではいつでも自己記録に挑戦できる。":"最後の欄に自分の名前を書き込む。記録帳を受け取ったミツが笑った。「次は誰にこの一冊を渡そうか」　これからは好きなコースと天候を選んで走れる。")}</p>
      <div class="road-goal">${t?t.goal+"　初回 ＋¥"+t.bonus.toLocaleString("ja-JP"):"コース・天候を全開放"}</div>
      <div class="road-car">${Ln(Q.car).name}　/　所有 ${Q.collection.length} 台　　所持金 ¥${Q.cash.toLocaleString("ja-JP")}</div>`,G("#pBrief").hidden=!1,G("#pContinue").focus({preventScroll:!0}),yo(this.rallyBook?"rally":"road")}reset(){this.clear(),this.audio.pause(!0),this.page.hidden=!1,this.paused=!1;const t=this.stage;t&&(this.direction=t.direction,this.weather=t.weather),G("#pBrief").hidden=!0,G("#pChapter").hidden=!t,G("#pLeave").textContent=G("#pExit").textContent=Kt?"本番に戻る":"タイトル",G("#pAgain").textContent=Kt?"再試走":"リトライ",G("#pCars").disabled=Kt,G("#pTune").textContent=Kt?"再調整 ›":"チューニング ›";const e=this.direction==="rally";this.page.classList.toggle("rally",e),delete this.page.dataset.cue,delete this.page.dataset.turn,G("#pDrift").hidden=G("#pHand").hidden=!e,G(".p-course").hidden=!!t||this.rallyBook,G("#pWeather").hidden=!!t,t&&(G("#pChapter").textContent="第"+(this.stageIndex+1)+"章　"+t.goal+"　›"),Kt&&t&&(G("#pChapter").textContent="試走中　／　賞金・記録なし"),G("#pSetup").textContent=Kt?"チューニング":t?"走行準備へ":"コース設定",G("#pAgain").hidden=!1,G("#hud").hidden=G("#shade").hidden=G("#rush").hidden=!0,G("#pLive").hidden=G("#pDialog").hidden=G("#pPause").hidden=!0,G("#pLeave").hidden=G("#pStart").hidden=!1,this.acc=0,this.budget=1;const i=this.run=new Ex(pi(Q.tuning,Ln(Q.car)),this.direction,this.weather,this.assist);this.lightLabel(),this.viewLabel(),G("#pTrack").classList.remove("slow"),G("#pMap").innerHTML=Rx(this.direction),this.dots=this.page.querySelector("#carDot"),G("#pTitle").textContent=(Kt?"試走　":"")+Gl[this.direction],G("#pMode").textContent=(Kt?"試走　":qt?"":"練習　")+(e?"RALLY SS　 /　1.80 km":i.loop?"CIRCUIT　 /　"+(i.lapLength/1e3).toFixed(2)+" km × 2":"TIME ATTACK　 /　1.50 km");for(const[a,o]of[["Hill",!i.loop&&!e],["Bay",this.direction==="bay"],["East",this.direction==="east"],["Rally",e]])G("#p"+a).setAttribute("aria-pressed",String(o));G("#pCredit").hidden=this.direction!=="east",G("#pDirection").hidden=i.loop||!!t||e;const s=i.spec,r=this.direction==="up";this.best=0;try{this.best=Number(localStorage.getItem(this.bestKey()))||0}catch{}G("#pSound").innerHTML=Lo(Q.muted),G("#pSound").setAttribute("aria-label",Q.muted?"音をオン":"音をオフ"),G("#pCars").textContent=s.name+(Kt?"":"　›"),G("#pStats").innerHTML=s.drive+"　"+s.gears.length+"速　"+s.mass+" kg<br>"+Io(s).toFixed(2)+" kg/HP　回頭 "+Math.round(i.setup.response*1e3)+" ms<br>タイヤ "+s.tireGeometry.widthMm+" mm　溝 "+s.tireGeometry.treadMm+" mm",G("#pBest").textContent="BEST　"+(this.best?Or(this.best):"—"),G("#pRoute").textContent=(e?"RALLY SS":i.loop?"CIRCUIT":r?"HILL CLIMB":"DOWNHILL")+"   /   "+fe.weather[this.weather].name,G("#pDirection").textContent=(r?"↗ 上り　+":"↘ 下り　−")+Math.round(Sx)+" m",G("#pWeather").textContent="天候　"+fe.weather[this.weather].name+" ›",G("#pAssist").textContent="操舵補助 "+(this.assist?"ON":"OFF"),this.help(),this.page.classList.remove("impact","live"),this.page.classList.toggle("loop",i.loop),G("#pClock").textContent=Or(0),this.pin(this.page.querySelector("#destination"),r||e?i.lapLength:0),this.update()}help(){if(this.direction==="rally"){G("#pHelp").innerHTML=(this.padPresent?"RT 加速　LT 制動　X サイド":"アクセルを上へスライド / Shift")+"<br>逆に切って加速でタイム短縮";return}G("#pHelp").innerHTML=this.padPresent?"左スティックで操舵　RT 加速 / LT 制動":(this.assist?"自動でカーブに追従。赤い表示で減速":"左右で操舵。カーブの手前で減速")+"<br>AT　／　接触 1 回につき ＋3 秒"}exit(){this.page.hidden=!0,this.active=this.paused=!1,this.clear(),G("#hud").hidden=G("#shade").hidden=G("#rush").hidden=!1,this.actions.exit()}start(){this.run.phase!=="ready"||!G("#pBrief").hidden||(this.audio.unlock(),this.audio.pause(!1),this.run.start(),this.update(),this.acc=0,this.audio.beep("count"),G("#pStart").hidden=G("#pLeave").hidden=!0,this.page.classList.add("live"),G("#pLight").hidden=!0,G("#pLive").hidden=G("#pPause").hidden=!1)}retry(){if(this.stage&&this.progress>this.stageIndex)return this.setup();this.reset(),this.start()}pause(){if(this.clear(),this.paused||!this.active||this.page.hidden||this.run.phase==="finished"||this.run.phase==="ready")return;this.paused=!0,this.audio.pause(!0),G("#pDialog").hidden=G("#pResume").hidden=!1,G("#pSummary").innerHTML='<small> NIGHT RUN　/　TIME ATTACK</small><h2>一時停止</h2><button id="pLettering"></button>',this.bubbles.reset(this.run.hits);const t=G("#pLettering"),e=()=>{t.textContent="擬音表示　"+_o[Q.lettering]+"　›"};e(),t.onclick=()=>{Q.lettering=Q.lettering==="ink"?"latin":Q.lettering==="latin"?"off":"ink",bn(),e()}}resume(){this.audio.pause(!1),this.paused=!1,G("#pDialog").hidden=!0}finish(){this.clear(),this.audio.pause(!0);const t=this.run,e=!this.best||t.total<this.best,i=this.stage,s=!!i&&Yd(i,t);this.audio.beep(i&&!s?"lose":"win");const r=!Kt&&s&&this.stageIndex===this.progress;r&&(this.rallyBook?Q.rallyChapter++:Q.roadChapter++);const a=qt&&!Kt?fe.rewards[this.direction]+(t.hits===0?fe.rewards.clean:0)+(r?i.bonus:0):0;i&&this.progress>this.stageIndex&&(G("#pAgain").hidden=!0,G("#pSetup").textContent=this.progress<this.book.length?"次の章へ　›":"エンディング"),Q.cash+=a;const o=Kt?lf(this.bestKey(),t.total):null;let l=Kt||bn();if(e&&!Kt)try{localStorage.setItem(this.bestKey(),String(t.total))}catch{l=!1}G("#pDialog").hidden=!1,G("#pResume").hidden=!0;const c=Kt?o:this.best,h=l?c?(Kt?"前回の試走比　":"前のベスト比　")+(t.total>=c?"+":"−")+Math.abs(t.total-c).toFixed(3)+" 秒":Kt?"初回試走":"初記録":"この環境では記録を保存できません",d=t.direction==="rally",f=t.splits.map((m,p)=>`<span>${t.loop?"L":"S"}${p+1} <b>${(m-(t.splits[p-1]||0)).toFixed(2)}</b></span>`).join(""),u=d&&t.driftPoints<(i?.minDrift??1)?"サイドを一瞬引き、逆に切りながら加速しよう":t.hits?"赤い表示で早めに減速し、接触を減らそう":"接触ゼロ！　次は立ち上がりの加速を試そう",v=Kt?"試走結果　／　賞金・章・本番記録に影響なし":qt?"獲得賞金　＋¥"+a.toLocaleString("ja-JP")+(r?"　初回ボーナス込":""):"練習走行　／　記録のみ",g=i?(s?Kt?"目標達成":"第"+(this.stageIndex+1)+"章クリア":"目標未達")+"　"+i.goal:"";if(G("#pSummary").innerHTML=`<section class="p-result">
      <header><strong>${Kt?"TEST RUN":e?"NEW BEST":"FINISH"}</strong>
      <span>${Gl[this.direction]}　${d?"RALLY SS":t.loop?"2 LAPS":this.direction==="up"?"上り":"下り"}　/　${fe.weather[t.weather].name}</span></header>
      <div class="p-times">
        <div class="p-final"><h2>${Or(t.total)}</h2>
        <b class="${c&&t.total<c?"faster":""}">${h}</b>
        <div>${t.spec.name}　${t.spec.drive}　／　操舵補助 ${this.assist?"ON":"OFF"}</div></div>
        <div class="p-breakdown">
          <div>走行タイム<b>${Or(t.time)}</b></div>
          <div>接触　${t.hits} 回<b>＋${t.hits*3} 秒</b></div>
          ${d?'<div class="drift-reward">DRIFT　'+Math.floor(t.driftPoints)+" pt<b>−"+t.driftBonus.toFixed(3)+" 秒</b></div>":""}
          <div>最高 ${Math.round(t.vmax*3.6)} km/h<span>最大横G ${t.peakG.toFixed(2)}</span></div>
        </div>
      </div>
      <div class="p-splits">${d?"600 m 区間":t.loop?"ラップ":"500 m 区間"}　秒${f}</div>
      <div class="p-achievements">${g?'<span class="road-goal">'+g+"</span>":""}<span class="p-prize">${v}</span></div>
      <div class="p-hint">${u}</div>
    </section>`,i&&!Kt){const m=dp(this.rallyBook?"rally":"road",this.stageIndex,t);bf(G("#pSummary .p-hint"),m,()=>s?this.setup():this.retry())}}pin(t,e){const[i,s]=$r(ya(this.direction)[Math.round(e)]);t.setAttribute("cx",String(i)),t.setAttribute("cy",String(s))}showBend(t){const e=t.bend;if(e===this.mappedBend)return;this.mappedBend=e;const i=G("#pNavi"),s=G("#nextBend");if(!e){s.removeAttribute("points"),i.dataset.turn="end",i.setAttribute("aria-label","ゴール");return}const{start:r,end:a,k:o}=e,l=_n(r,t.direction),c=_n(a,t.direction),h=Math.abs(c.heading-l.heading),d=h<1.13?"sweep":h>1.94?"hairpin":"turn",f=[$r(l)];for(let u=r+5;u<a;u+=5)f.push($r(_n(u,t.direction)));f.push($r(c)),s.setAttribute("points",f.join(" ")),i.dataset.turn=o>0?"right":"left",i.dataset.bend=d,i.setAttribute("aria-label",(o>0?"右":"左")+(d==="hairpin"?"ヘアピン":d==="sweep"?"緩いカーブ":"カーブ")),G("#pNavi path").setAttribute("d",yu[d])}update(){const t=this.run,e=t.at,i=t.car,s=(l,c)=>{const h=G("#p"+l);h.textContent!==c&&(h.textContent=c)};if(this.pin(this.dots,t.position),this.showBend(t),G("#pLine i").style.width=100*t.progress/t.length+"%",s("Alt",t.loop?"LAP　"+t.lap+" / 2":"勾配 "+(e.grade>=0?"+":"")+(e.grade*100).toFixed(1)+" %"),t.phase==="ready")return;this.bubbles.road(t),this.rush.draw(i.speed,t.lateral/Math.max(t.setup.grip,1),Math.max(t.slide,Math.abs(t.driftAngle)),!0);const r=t.bend,a=t.advice,o=a.brake;if(G("#pNavi").classList.toggle("braking",o),G("#pTrack").classList.toggle("slow",o),s("Navi span",r?o?"ブレーキ":a.dist?a.dist+" m":"旋回中":"FINISH"),s("Navi strong",r?String(a.limit):""),s("Clock",Or(t.total)),s("Dist",Math.floor(t.progress)+" / "+t.length.toLocaleString("en-US")+" m"),s("Force","横G　"+(Math.abs(t.lateral)/9.81).toFixed(2)+"　接触 "+t.hits),t.direction==="rally"){const l=t.driftCue,c=l==="counter"?-Math.sign(t.driftAngle):Math.sign(e.k),h=l==="counter"||l==="pull"?c>0?"right":"left":"";this.page.dataset.cue!==l&&(this.page.dataset.cue=l),this.page.dataset.turn!==h&&(this.page.dataset.turn=h);const d=c>0?"右":"左",f=l==="pull"?d+" ＋ サイド":l==="counter"?d+"へ切り返す":l==="power"?"アクセル ON":l==="score"?"加点中":"";s("Drift label",f||"DRIFT"),G("#pDrift").classList.toggle("on",l==="score"),s("Drift b",Math.floor(t.driftPoints).toLocaleString("en-US")+" pt"),s("Drift em","−"+t.driftBonus.toFixed(2)+" s"),G("#pDrift i").style.transform="scaleX("+Math.min(1,Math.abs(t.driftAngle)*2.65)+")"}s("Gear","AT "+i.gear),s("Speed",String(Math.round(i.speed*3.6))),G("#pRev i").style.width=Math.min(100,100*i.rpm/t.spec.redline)+"%",this.page.classList.toggle("impact",t.contact>.48),G("#pAlert").classList.toggle("contact",t.time>=.79&&t.contact>0),s("Alert",t.time<0?String(Math.ceil(-t.time)):t.time<.79?"GO":t.contact>0?"接触 ＋3秒":"")}input(){let t;try{t=Array.from(navigator.getGamepads?.()??[]).find(f=>!!f&&f.connected&&f.mapping==="standard")}catch{}this.padPresent!==!!t&&(this.padPresent=!!t,this.help());const e=f=>t?.buttons[f]?.value||0,i=(e(9)>.5?1:0)|(e(0)>.5?2:0)|(e(1)>.5?4:0)|(e(7)>.21?8:0),s=i&~this.padState;this.padState=i,s&1&&(this.paused?this.resume():this.pause()),s&4&&(this.paused||this.run.phase==="finished")&&this.setup(),(s&2||s&8&&this.run.phase==="ready")&&(this.paused?this.resume():this.run.phase==="finished"?this.retry():this.start());const r=(f,...u)=>u.some(v=>this.keys.has(v))||Array.from(this.touches.values()).includes(f),a=t?.axes[0]||0,o=r("Left","KeyA","ArrowLeft")||e(14)>.5?-1:r("Right","KeyD","ArrowRight")||e(15)>.5?1:Math.sign(a)*Math.max(0,(Math.abs(a)-.12)/.88),l=r("Slide"),c=this.direction==="rally"&&(l||r("Hand","ShiftLeft","ShiftRight")||e(2)>.4),h=l||r("Gas","Space","ArrowUp","KeyW")?1:e(7),d=r("Brake","KeyS","ArrowDown")?1:e(6);for(const[f,u]of[["Left",o<0],["Right",o>0],["Gas",h>.03],["Brake",d>.03],["Hand",c]])G("#p"+f).classList.toggle("held",u);return{gas:h,brake:d,steer:o,handbrake:c}}frame(t){const e=G("#pBrief").hidden?this.input():{steer:0,gas:0,brake:0},i=this.run,s=!this.paused&&(i.phase==="running"||i.phase==="countdown");if(s){this.acc+=t;const c=Math.ceil(-i.time),h=i.hits;for(;this.acc>=1/120;)i.step(1/120,e),this.acc-=1/120;i.hits>h&&this.audio.impact(i.car.speed),c>0&&Math.ceil(-i.time)<c&&this.audio.beep(i.time>=0?"go":"count")}this.budget+=t;const r=s?1/60:this.paused||i.phase==="finished"?1/6:1/20;if(this.budget<r-3e-4&&!(s&&i.progress===i.length))return;const a=Math.min(.18,this.budget);if(this.budget=Math.max(0,Math.min(r,this.budget-r)),this.view.renderPass(i,a,s,!i.loop&&Q.night,Q.roadView),!s)return;if(this.update(),i.progress===i.length)return this.finish();const o=i.car,l=(i.direction==="up"?1:i.direction==="down"?-1:0)*Mu(i.position);this.audio.update({cockpit:Q.roadView==="cockpit",spec:o.spec,rpm:o.rpm,speed:o.speed,throttle:i.gas,slip:o.slip,boost:o.boost,shifting:o.shifting>0,stalled:!1,rivalRpm:0,gap:0,slow:!1,pass:{wall:l?l*5.82-i.offset:0,gravel:i.direction==="rally",drift:Math.abs(i.driftAngle),lateral:i.lateral,brake:i.brake,slide:i.slide,weather:i.weather}})}}const ki=Math.PI,Yn="#ff4138",cn="#f2f8ff",Qa="#07090b",zr=n=>Math.min(1,Math.max(0,n));function es(n,...t){return t.forEach((e,i)=>n.addColorStop(i/(t.length-1),e)),n}function Be(n,t,e,i,s,r,a=0){if(n.fillStyle=t,!a)return n.fillRect(e,i,s,r);n.beginPath(),n.roundRect(e,i,s,r,a),n.fill()}function An(n,t,e,i,s){n.fillStyle=t,n.beginPath(),n.arc(e,i,s,0,2*ki),n.fill()}function Hl(n,t,e,i,s,r,a,o){n.strokeStyle=t,n.lineWidth=r,n.beginPath(),n.arc(e,i,s,a,o),n.stroke()}function ae(n,t,e,i,s,r,a=120,o="700 Arial"){const l=o.lastIndexOf(" ");n.font=o.slice(0,l)+" "+s+"px "+o.slice(l+1),n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i,a)}function Ld(n){const t=parseInt(n.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>150}const Lx=[63,6,91,79,102,109,125,7,127,111];function Ms(n,t,e){const i=new Path2D;for(const[s,r]of[[-10,0],[-7,-2.5],[7,-2.5],[10,0],[7,2.5],[-7,2.5]])i.lineTo(n+(e?r:s),t+(e?s:r));return i.closePath(),i}let Vl;function Pd(n,t,e,i,s,r,a){Vl??(Vl=[Ms(0,-22,!1),Ms(11,-11,!0),Ms(11,11,!0),Ms(0,22,!1),Ms(-11,11,!0),Ms(-11,-11,!0),Ms(0,0,!1)]),n.save(),n.translate(i,s),n.transform(r,0,-r*.077,r,0,0),n.translate((1-e)*17,0);const o=String(t).padStart(e);for(const l of o){const c=l===" "?0:Lx[Number(l)];for(let h=0;h<7;h++)n.fillStyle=c&1<<h?a:a+"18",n.fill(Vl[h]);n.translate(34,0)}n.restore()}const Px=["#1b1e21","#adb0b3","#31373d","#090a0c","#62676b","#131518"],Ix=["#53402c","#fff8c2","#92724c","#281b12","#d4b571","#433220"];class Dx{constructor(t,e){P(this,"car");P(this,"spec");P(this,"plate",document.createElement("canvas"));P(this,"gauges",[]);P(this,"maxRpm");P(this,"maxSpeed");P(this,"lamps",[]);P(this,"light");P(this,"enamel");this.car=t,this.spec=e,this.maxRpm=Math.ceil((t.redline+650)/1e3)*1e3;const i=t.redline*ki/30*t.wheelRadius*3.6/(t.finalRatio*t.gears[t.gears.length-1]);this.maxSpeed=40*Math.ceil(i/40),this.enamel=Ld(e.face),this.light=this.enamel?"#181819":this.classic?"#fff1c0":cn;const s=this.plate;s.width=980,s.height=340;const r=s.getContext("2d");r.setTransform(2,0,0,2,490,170);const{accent:a}=e;switch(this.d){case"classic":case"twin":{const o=this.style%2?1:-1,l=this.classic?119:114,c=this.classic?71+this.style%3*4:77;if(this.round(r,o*l,1,c,"rpm"),this.round(r,-o*l,1,c,"speed"),this.classic)for(const h of[-1,1])this.round(r,h*218,20,23,h===1?"boost":"brake");else for(const h of[-1,1])this.round(r,h*215,10,26,h===1?"boost":"throttle");this.recess(r,0,3,78,117),ae(r,this.name,0,-42,11,this.classic?"#ffe6ac":a,66,this.classic?"bold Georgia":"italic 700 Arial"),ae(r,"km/h",0,8,12,this.classic?"#efd7a0":cn,50),Be(r,"#e4f5ff35",-27,18,54,1),ae(r,"GEAR",-19,35,9,this.classic?"#efd7a0":cn,28),this.ladder(r,0,-65,7,9,2.9);break}case"centre":{this.round(r,0,1,82,"rpm");const o=this.style%2?1:-1;this.round(r,o*192,13,43,"boost"),this.round(r,-o*202,14,32,"throttle"),this.recess(r,-o*122,3,83,86),this.recess(r,o*115,3,64,86),ae(r,"km/h",-o*122,29,13,cn),ae(r,"GEAR",o*115,30,10,a),ae(r,this.name,-o*123,-50,12,cn,78,"italic 700 Arial"),this.ladder(r,o*119,-52,7,9,3);break}case"retro":this.vfd(r);break;case"race":this.tft(r);break;case"arc":this.halo(r);break}if(!this.gauges.length){const o=es(r.createLinearGradient(-155,-72,-70,66),"#a8c0f420","#adc9e810","#cad6f000");Be(r,o,-213,-67,426,134,4),Be(r,"#b9cee026",-196,-70,392,1)}}get d(){return this.spec.dials}get style(){return Math.abs(this.spec.variant)}get layout(){return this.style%3===1?-1:1}get classic(){return this.d==="classic"}get name(){return this.car.name}recess(t,e,i,s,r){const a=e-s/2,o=i-r/2;Be(t,es(t.createLinearGradient(a,o,a,o+r),"#040509","#131b21","#555963"),a,o,s,r,5),Be(t,es(t.createLinearGradient(a,o,a,o+r),Qa,"#111a21",Qa),a+1,o+1,s-2,r-3,4)}ladder(t,e,i,s,r,a){for(let o=0;o<s;o++){const l=o/(s-1),c=l>=.95?Yn:l>=.55?"#ffb235":this.spec.accent,h=e+(o-(s-1)*.5)*r;An(t,"#4c5359",h,i+.4,a+1.1),An(t,Qa,h,i,a+.9),An(t,c+"28",h,i,a),this.lamps.push({x:h,y:i,r:a,color:c,rpm:this.car.optimalRpm*(.66+.34*l)})}}round(t,e,i,s,r){const{accent:a,face:o}=this.spec,l=r==="rpm",c=!(l||r==="speed"),h=this.classic,d=ki*(c?.83:h?.69:this.style%3===1?.5:.743),f=ki*(c?1.34:h?1.62:1.514),u=l?this.maxRpm:c?1:this.maxSpeed;this.gauges.push({x:e,y:i,radius:s,signal:r,limit:u,start:d,sweep:f}),t.save(),t.translate(e,i);const v=this.light,g=h&&this.style%2?Ix:Px;An(t,"#000c",0,2,s+1.5),An(t,es(t.createLinearGradient(-s*.39,-s,s*.21,s),...g),0,0,s),An(t,"#060607",0,0,s*.946),An(t,o,0,0,s*.909),An(t,es(t.createRadialGradient(0,0,0,0,0,s*.91),"#ffffff0b","#00000000","#00000003","#0103056a"),0,0,s*.91);const m=s*.863;Hl(t,this.enamel?"#18181980":a+"96",0,0,m,c?1:1.5,d,d+f),l&&(Hl(t,Yn,0,0,m-3.3,6.5,d+f*this.car.redline/u,d+f),t.save(),t.rotate(d+f*this.car.optimalRpm/u),t.fillStyle=this.enamel?"#127a60":"#60ffad",t.beginPath(),t.moveTo(m+4,-3.8),t.lineTo(m-4,0),t.lineTo(m+4,3.8),t.fill(),t.restore());const p=c?10:l?u/200:u/5,M=c||l?5:u>260?8:4,y=h?"bold Georgia":this.style%3===2?"italic 700 Arial":"700 Arial";for(let E=0;E<=p;E++){const R=E%M===0,A=d+f*E/p,x=l&&E*200>=this.car.redline?Yn:v;t.save(),t.rotate(A);const b=s*(R?.137:E%2?.051:.078);if(Be(t,R?x:x+"bb",m-b,R?-1:-.45,b,R?2.3:1),t.restore(),R){const w=s*(c?.52:.586),L=c?["0","½","1"][E/M]:String(l?E/5:E*5);ae(t,L,Math.cos(A)*w,Math.sin(A)*w+.5,s*(c?.29:l?.187:.145),x,s*.31,y)}}if(ae(t,l?"×1000":r==="speed"?"km/h":r==="boost"?"BOOST":r==="throttle"?"GAS":"BRAKE",0,s*(c?.446:.34),s*(c?.22:h?.117:.124),v,s*.85,y),!c)if(h)ae(t,String(this.car.year),0,-s*.306,9,v,40,"bold Georgia");else for(let E=0;E<3;E++)Be(t,this.enamel?"#373438":a,E*6-8,-s*.32,4,3);Hl(t,"#ffffff80",0,0,s*.985,1,ki*1.1,ki*1.58),t.beginPath(),t.arc(0,0,.9*s,0,2*ki),t.clip(),t.fillStyle=es(t.createLinearGradient(0,-s,0,s*.1),"#a5c7e827","#9bb2e319","#d8e9ff00"),t.beginPath(),t.ellipse(-s*.15,-s*.66,s*1.2,.64*s,-.226,0,ki*2),t.fill(),t.restore()}hand(t,e,i){const{x:s,y:r,radius:a}=e,l=a<55?1.05:1.9,c=.82*a;t.save(),t.translate(s,r),t.rotate(e.start+e.sweep*zr(i/e.limit)),t.fillStyle=this.classic&&this.enamel?"#6e1d12":"#ff3f25",t.beginPath(),t.moveTo(-a*.18,-l),t.lineTo(c,-.52),t.lineTo(c,.52),t.lineTo(-a*.18,l),t.fill(),Be(t,this.classic&&this.enamel?"#a3311b":"#ffc287",0,-.77,c,.93),t.restore();const h=a*.097;An(t,this.classic?"#dbc894":"#72767a",s,r,h+1),An(t,"#101215",s,r,h),An(t,"#3b3c41",s,r-.3,h*.59)}vfd(t){const{accent:e}=this.spec;this.recess(t,0,0,440,146),Be(t,"#050d0c",-216,-69,432,137,4),Be(t,es(t.createLinearGradient(0,-68,0,50),e+"22",e+"09","#0c151600"),-215,-68,430,135,4);for(let s=0;s<=this.maxRpm/1e3;s++){const r=-165+330*s*1e3/this.maxRpm;ae(t,String(s),r,-54,14,s*1e3>=this.car.redline?Yn:e)}const i=-165+330*this.car.optimalRpm/this.maxRpm;ae(t,"▼",i,-42,10,"#ffe587"),this.band(t,0),Be(t,e+"77",-190,-8,380,1),ae(t,"×1000",190,-39,11,e),ae(t,"RPM",190,-25,11,e),ae(t,"km/h",58,44,14,e),ae(t,"GEAR",131*this.layout,8,10,e),ae(t,this.name,-128*this.layout,10,14,e,82,"italic 700 Arial"),ae(t,"BOOST",-126*this.layout,56,11,e),this.ladder(t,61,14,5,7,2)}tft(t){const{accent:e}=this.spec;this.recess(t,0,0,444,155),Be(t,"#06090c",-219,-74,438,148,5),this.ladder(t,0,-63,15,17,4),this.band(t,0);const i=this.maxRpm/1e3;for(let s=0;s<=i;s++){const r=-182+364*s/i;ae(t,String(s),r,-15,13,s*1e3>=this.car.redline?Yn:cn)}Be(t,e,-41,-3,82,72,4),ae(t,"km/h",-110*this.layout,57,14,cn),ae(t,"r/min",116*this.layout,42,12,e),ae(t,this.name,116*this.layout,59,12,cn,100,"italic 700 Arial"),ae(t,"BRK",-188,56,10,Yn),ae(t,"GAS",188,56,10,e)}band(t,e){const i=this.d==="retro",s=this.maxRpm/125,r=i?330:364,a=r/s,o=e>0,l=o?Math.round(s*zr(e)):s;for(let c=0;c<l;c++){const h=c/s,d=h*this.maxRpm,f=d>=this.car.redline?Yn:d>=this.car.optimalRpm?"#ffc551":this.spec.accent,u=i?10+15*(this.style%2?Math.sin(h*1.57):h*h):14+10*h;Be(t,o?f:f+"38",h*r-r/2,(i?-14:-25)-u,a-1,u)}}halo(t){const{accent:e}=this.spec;this.recess(t,0,0,438,148),Be(t,"#060a10",-216,-71,432,142,7);const i=es(t.createRadialGradient(0,63,5,0,45,154),e+"32",e+"14",e+"00");Be(t,i,-214,-70,428,139),this.crown(t,0),ae(t,"km/h",0,50,15,cn),ae(t,"GEAR",116*this.layout,49,11,e),ae(t,"r/min",-117*this.layout,37,12,e),ae(t,this.name,-117*this.layout,55,12,cn,87,"italic 700 Arial"),this.ladder(t,0,-19,9,10,2.9);for(const s of[-1,1])Be(t,e+"66",s*72,9,1,50),ae(t,s<0?"BRK":"GAS",s*190,60,10,s<0?Yn:e)}crown(t,e){t.save(),t.translate(0,32);const i=210,s=90,r=h=>i*Math.cos(h),a=h=>s*Math.sin(h),o=this.maxRpm/200,l=e>0,c=l?Math.round(o*zr(e)):o;for(let h=0;h<c;h++){const d=ki*(1.1+.8*h/o),f=h*200>=this.car.redline?Yn:h*200>=this.car.optimalRpm?"#f9c839":this.spec.accent;t.strokeStyle=l?f:f+"5c",t.lineWidth=h%5===0?5:3.9,t.beginPath(),t.moveTo(r(d),a(d)),t.lineTo(r(d)*.94,a(d)*(h%5===0?.855:.91)),t.stroke(),!l&&h%5===0&&ae(t,String(h/5),r(d)*.84,a(d)*.74,13,cn)}t.restore()}pedals(t,e){const i=this.d==="race"?42:29,s=this.d==="race"?4:18,r=this.d==="race"?188:190;for(const a of[-1,1]){const o=a*r;Be(t,"#222e36",o-8,s,16,i);const l=zr(a<0?e.brake:e.throttle)*i;Be(t,a<0?Yn:this.spec.accent,o-8,s+i-l,16,l)}}draw(t,e){const i=t,{accent:s}=this.spec,r=Math.round(e.speed*3.6),a=String(e.gear||"N"),o=e.rpm>=this.car.redline,l=e.rpm>=this.car.optimalRpm&&e.gear<this.car.gears.length,c=o?Yn:l?"#ffcf48":cn;i.save(),i.drawImage(this.plate,-245,-85,490,170);for(const d of this.gauges)this.hand(i,d,d.signal==="speed"?r:e[d.signal]);for(const d of this.lamps){if(e.rpm<d.rpm||e.shift)continue;const f=o?Yn:d.color;An(i,f+"33",d.x,d.y,d.r*1.65),An(i,f,d.x,d.y,d.r),An(i,"#fff8",d.x,d.y-.4,d.r*.5)}const h=String(Math.round(e.rpm/10)*10);switch(this.d){case"twin":case"classic":{const d=this.classic?"bold Georgia":"700 Arial",f=this.classic?"#ffe7b3":cn;ae(i,String(r),0,-15,41,f,70,d),ae(i,a,13,36,32,o||l?c:this.classic?f:s,36,d);break}case"centre":{const d=this.style%2?1:-1;ae(i,String(r),-d*122,-3,47,cn,78),ae(i,a,d*115,-4,48,o||l?c:s,55);break}case"retro":{this.band(i,e.rpm/this.maxRpm),Pd(i,r,3,-20,28,1.11,s),Pd(i,e.gear,2,131*this.layout-13,36,.76,o||l?c:"#ffbc67");for(let d=0;d<13;d++)Be(i,d<Math.round(zr(e.boost)*13)?s:s+"30",-126*this.layout-38+d*6,25,4,17);break}case"race":this.pedals(i,e),this.band(i,e.rpm/this.maxRpm),ae(i,String(r),-110*this.layout,24,55,cn,112,"italic 700 Arial"),ae(i,h,116*this.layout,17,32,c,107),(l||o)&&Be(i,c,-41,-3,82,72,4),ae(i,a,0,36,72,Ld(l||o?c:s)?Qa:cn,78,"italic 700 Arial");break;case"arc":this.pedals(i,e),this.crown(i,e.rpm/this.maxRpm),ae(i,String(r),0,14,66,cn,126,"italic 700 Arial"),ae(i,h,-117*this.layout,17,28,c,81),ae(i,a,116*this.layout,20,49,o||l?c:s,62);break}i.restore()}}const Bi=Math.PI,hi=318,wa=2*Bi;function Wl(n,t,e,i,s){const r=document.createElement("canvas");r.width=Math.ceil(e*1.5),r.height=Math.ceil(i*1.5);const a=r.getContext("2d");return a.scale(r.width/e,r.height/i),a.translate(-n,-t),a.lineJoin="round",s(a),o=>o.drawImage(r,n,t,e,i)}function Oh(n,t){return t.forEach((e,i)=>n.addColorStop(i/(t.length-1),e)),n}function Ge(n,t,e,i,s,...r){return Oh(n.createLinearGradient(t,e,i,s),r)}function vo(n,t,e,...i){return Oh(n.createRadialGradient(0,0,t,0,0,e),i)}function Sn(n,t,e,i,s=1){const r=new Path2D(t);n.fillStyle=e,n.fill(r),i&&(n.lineWidth=s,n.strokeStyle=i,n.stroke(r))}function pe(n,t,e,i=1){n.lineWidth=i,n.strokeStyle=e,n.stroke(new Path2D(t))}function vn(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,wa),n.fillStyle=s,n.fill()}function Ee(n,t,e,i,s=0,r=wa){n.beginPath(),n.arc(0,0,t,s,r),n.strokeStyle=e,n.lineWidth=i,n.stroke()}function zh(n,t){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d"),s=i.createImageData(128,128);let r=1576;for(let a=0;a<s.data.length;a+=4)r=Math.imul(1664525,r)+1013904223>>>0,s.data[a]=s.data[a+1]=s.data[a+2]=r>>>24,s.data[a+3]=255;i.putImageData(s,0,0),n.save(),n.globalCompositeOperation="source-atop",n.globalAlpha=t,n.fillStyle=n.createPattern(e,"repeat"),n.fillRect(-360,-360,850,850),n.restore()}function wu(n,t,e,i){vn(n,t,e+1,i+1.3,"#030405"),vn(n,t,e,i,Ge(n,t,e-i,t+1,e+i,"#e3edf4","#585e6b","#26292d","#a1a8aa")),vn(n,t,e,i*.47,"#0b0c10")}function kx(n,t){const i=t.variant%2===0;Ee(n,324,"#110803",34),Ee(n,324,vo(n,308,340,"#1c0904","#5f2a11",i?"#793315":"#c2713b","#56260e",i?"#83421f":"#b85d21","#3e1908","#100904"),32),n.save();for(let r=0;r<27;r++)n.rotate(.83),n.translate(Math.sin(3*r)*1.35,.7),Ee(n,311+r*.97,r%3?"#46120865":"#ffd59c52",.4+r%4*.17,.1,Bi+.9),n.translate(-Math.sin(3*r)*1.35,-.7);n.restore(),Ee(n,313,"#e19c60ae",1.5),Ee(n,328,"#ffe8b650",2.3),Ee(n,329,"#fff8e0bd",1,-2.7,-1.86),Ee(n,329,"#fff4dcec",1.4,-1.75,-1.08),Ee(n,326,"#fff0c22e",5,-2.33,-1.47);const s=12+t.variant%3*3;for(let r=0;r<s;r++){const a=wa*(r+.5)/s,o=Math.cos(a)*324,l=Math.sin(a)*324;vn(n,o,l+1,4,"#edb37570"),vn(n,o,l,4,"#351602"),vn(n,o,l,2.4,Ge(n,o,l-3,o,l+3,"#fffcb1","#51341e","#caa664"))}}function Ux(n,t){if(t.wheel==="wood")return kx(n,t);const e=t.wheel==="yoke",i=e||t.wheel==="gt",s=t.wheel==="tour",r=e?-.87:0,a=e?Bi+.87:wa;n.save(),n.lineCap=e?"round":"butt";const o=vo(n,294,342,"#050709","#12151d","#22242b","#292a2f","#3a3c45","#22232a","#17191f","#0b0e16","#070912");Ee(n,hi,"#030405",49,r,a),Ee(n,hi,o,46,r,a);for(const d of[0,Bi]){const f=e?.79:i?.97:.78+t.variant%3*.07,u=d-f,v=d+f;Ee(n,hi,vo(n,294,342,"#08080a","#15171c","#343843","#1b2027","#151720","#0c0e11"),45,u,v);for(let g=0;g<6;g++){const m=304+g*5,p=u+g%2*2.55/m;n.setLineDash([.34,5.2]),n.lineCap="round",Ee(n,m+.66,"#bcc3d436",2.2,p,v),Ee(n,m,"#06070bc6",2.15,p,v)}n.setLineDash([]),n.lineCap="butt";for(const g of[u,v])n.save(),n.rotate(g),pe(n,"M296 1L339 1","#8894a95e",2),pe(n,"M296 0L339 0","#05080f",2.8),n.restore()}Ee(n,302,"#07080d",6,r,a),Ee(n,306,"#79849366",1,r,a),n.save();const l=Math.ceil((a-r)*302/7);n.rotate(r);const c=s?"#80868e":t.accent;n.globalAlpha=.73;for(let d=0;d<l;d++)pe(n,"M299 -1L304 4 M304 -1L299 4",c,1.1),n.rotate((a-r)/l);n.restore();const h=Oh(n.createConicGradient(0,0,0),["#bacaf80b","#03050980","#030507ac","#03040680","#8e9fcb1b","#96bde029","#0c152454","#b8d0f53f","#bacaf80b"]);if(Ee(n,hi,h,44,r,a),Ee(n,337,"#effaff36",1.5,r,a),Ee(n,340,"#b7d7fc66",.9,r,a),e||(Ee(n,334,"#8496ad40",3,-2.47,-1.82),Ee(n,316,"#9eafd322",2,-1.73,-1.2),Ee(n,334,"#d0e6ff53",1,-1.46,-.85)),!s&&!e){const d=-Bi/2,f=i?.049:.035;if(Ee(n,hi,"#03050a",48,d-f-.006,d+f+.006),Ee(n,hi,vo(n,294,342,"#11141d",t.accent,"#fff6df",t.accent,"#292327"),46,d-f,d+f),i)for(const u of[-1,1])Ee(n,hi,t.trim,45,d+.07*u-.006,d+.07*u+.006)}if(e)for(const d of[-.82,Bi+.82])Ee(n,hi,t.accent,45,d-.016,d+.016),Ee(n,hi,"#fffbeca6",43,d-.017,d-.012);n.restore()}function Nx(n,t,e){const i=e.wheel==="wood",r=e.wheel==="gt"||e.wheel==="yoke"||e.wheel==="tour";for(const o of[-1,1,0]){n.save(),o?(n.scale(o,1),n.rotate(.045*(e.variant%3)+.095)):n.rotate(Bi/2);const l=Ge(n,0,-33,0,29,"#677283","#2b313c","#14171b","#05070d"),c=Ge(n,0,-28,0,28,"#d0d7df","#757678","#d7cfbd","#696765","#e5dfd3"),h=i||!r&&e.variant%3===2,d=new Path2D(i?"M12 -27Q88 -19 264 -13Q293 -13 316 -26L316 26Q302 14 258 13L12 25Z":"M8 -38L87 -40Q254 -30 284 -55L315 -58L315 57Q284 34 255 32L8 44Z");if(!r)for(let f=0;f<4;f++){const u=108+f*47,v=(i?11:19)-f*1.5;d.moveTo(u+v,0),d.arc(u,0,v,0,wa)}if(n.lineWidth=5,n.strokeStyle="#05070b",n.stroke(d),n.fillStyle=h?c:l,n.fill(d,"evenodd"),n.strokeStyle=h?"#f6f6e0ae":"#82939a9e",n.lineWidth=1.35,n.stroke(d),r){if(Sn(n,"M80 -27L261 -32Q281 -33 294 -50L288 -18L244 35L72 46Z",Ge(n,136,-36,143,42,"#bdc6ce","#484f5e","#151922","#0c101b","#535965")),Sn(n,"M90 -23L256 -28L226 16L83 32Z","#090c13","#535864"),o)for(let u=0;u<3;u++){const v=142+u*35;vn(n,v,-3,14,"#06080c"),vn(n,v,-4,11.7,Ge(n,v,-16,v,7,"#626873","#161c24","#262932")),n.scale(o,1),n.fillStyle=e.accent,n.font="bold 13px Arial",n.textAlign="center",n.fillText((o===1?["−","+",">"]:["<","•","+"])[u],v*o,0),n.scale(o,1)}pe(n,"M110 29L232 20L264 -10",e.trim,4),pe(n,"M110 32L232 23L264 -7","#f2efe35c",1)}n.restore()}if(r){const o=e.wheel==="tour"?"M-141 -27Q-148 -55 -105 -63Q0 -78 105 -63Q148 -55 141 -27L119 62Q110 95 73 99H-73Q-110 95 -119 62Z":"M-128 -29L-85 -67H85L128 -29L71 91H-71Z";Sn(n,o,Ge(n,0,-65,0,82,"#373a42","#1c1e24","#0a0e14","#1c1d23"),"#06070a",8),pe(n,o,"#a2a7b45e",1.6),pe(n,"M-79 -53Q0 -59 79 -53","#e4ebff44",1.5)}else{vn(n,0,0,74,"#040407"),vn(n,0,0,71,Ge(n,0,-71,0,71,"#b9bbb9","#25292f","#100f10","#55595d")),vn(n,0,0,67,i?"#523925":"#181b22");for(let o=0;o<6;o++)wu(n,56*Math.sin(o*Bi/3),56*Math.cos(o*Bi/3),6.6)}const a=Ge(n,-7,-35,7,22,i?"#ffdf9a":"#f5f9ff","#898a91","#f7f2db","#43444d");r||(vn(n,0,0,45,a),vn(n,0,0,41,Ge(n,-8,-42,6,42,"#484a52","#08090b","#16171a"))),n.textAlign="center",n.font=i?"italic bold 46px Georgia":"italic 900 40px Arial",n.fillStyle="#030407",n.fillText(t.name[0],0,8),n.fillStyle=a,n.fillText(t.name[0],0,5),pe(n,"M-18 14L18 14",e.trim,4)}function Fx(n,t){const e=t.wheel==="wood";Sn(n,"M-55 -29L52 -29Q78 28 65 49Q89 79 72 113L88 425L-85 425L-71 131Q-59 111 -71 91Q-77 71 -64 48Z",Ge(n,-74,0,73,-12,...e?["#25190f","#523c2f","#705442","#45322a","#251c18"]:["#03050b","#131722","#343946","#191d28","#050713"])),pe(n,"M32 -4Q60 54 46 75Q58 94 54 142L68 405",e?"#291707":t.trim,e?3:10),pe(n,"M22 -4Q50 54 36 75Q48 94 44 142L60 405",e?"#ac805d99":"#eeeeea66",2);for(const i of[23,53,102])n.save(),n.translate(0,i),Sn(n,"M-60 6Q-23 -20 31 -4Q-31 -8 -60 17Z","#06081290"),pe(n,"M-53 8Q-20 -11 13 -6","#c3c6d033",2),n.restore();zh(n,.08)}function Ox(n,t){const e=t.wheel==="wood",i=t.wheel==="yoke",s=e?"#7a522e":"#344258",r=e?"#23150f":"#090b12",a=e?"#c89a62":"#d3dae3",o=e?"#b6804e":t.trim,l="M-25 -68C-26 -89 -1 -99 25 -94Q65 -89 67 -66Q86 -54 84 -28Q98 -12 91 8Q105 22 103 43L132 76L39 136L11 96Q-14 82 -30 42Q-45 -4 -25 -68Z";n.save(),n.shadowColor="#0009",n.shadowBlur=12,n.shadowOffsetY=9,Sn(n,l,r),n.restore(),Sn(n,l,Ge(n,-23,16,88,-47,r,s,"#1f2025",s,r),"#05060b",2);for(let f=3;f>=0;f--)n.save(),n.translate(f===0?0:5+f*7,-66+f*32),n.rotate(-.17),Sn(n,"M-23 -8Q-17 -35 16 -28Q49 -28 62 4Q66 19 42 21Q-6 25 -23 -8Z",Ge(n,0,-30,-7,17,a,s,r,"#0e1015"),"#08080d",1.2),pe(n,"M-13 -18Q3 -31 31 -20","#fffcf899",1.7),pe(n,"M-9 -10Q8 -19 35 -10","#06090d85",3),pe(n,"M-13 -12Q3 -21 24 -15","#ffffff45",1),n.restore();if(Sn(n,"M-16 -56Q-4 -84 31 -79Q58 -77 59 -58C72 -56 80 -40 74 -26Q93 -20 85 5Q101 12 95 31L107 48L26 98L-17 52Z",Ge(n,-22,20,96,-37,r,s,a,e?"#9a6640":"#737e90",r),"#151318",2.2),e){Sn(n,"M-9 -58Q4 -84 34 -75L75 42L42 70Z",Ge(n,5,-15,62,-38,s,"#ac7451","#bf9364",s));for(let f=0;f<4;f++){const u=26+f*10,v=-62+f*31;vn(n,u,v+1.5,8.3,"#f3c286"),vn(n,u,v,8.4,"#57341e"),vn(n,u,v,6.6,Ge(n,u,v-6,u,v+6,"#120803","#543928"))}n.setLineDash([3,2]),pe(n,"M6 -64Q8 -15 40 53","#edd3a487",1.6),n.setLineDash([])}else Sn(n,"M-8 -43Q2 -72 26 -71L42 -64L69 15L89 46L34 83L-2 38Z",Ge(n,-23,17,70,-36,r,s,"#15171b",r),"#08080b",2),pe(n,"M2 -42Q16 -57 37 -60L74 45L40 72L22 51","#96989caa",1.4),Sn(n,"M-6 -32Q-2 -58 18 -68L26 -70Q2 -41 15 -9L50 60L36 72L5 29Z",Ge(n,3,-58,43,54,a,o,o,r)),pe(n,"M27 -59L55 34",o,3.2);for(let f=0;f<3;f++){n.save(),n.translate(53+f*13,-55+31*f),n.rotate(-.27),pe(n,"M-4 2L18 7","#050713a6",4),pe(n,"M-3 4L16 9","#edeff4a4",1.5),n.setLineDash([1.4,3.2]);for(let u=0;u<3;u++)pe(n,"M-5 -13L7 -9","#080b11b3",1.55),n.translate(0,3.8);n.restore()}Sn(n,"M31 80Q0 85 -20 54Q-37 29 -39 7Q-45 -2 -47 -14L-53 -31Q-60 -53 -41 -58Q-28 -60 -21 -47L-5 -15Q3 -12 10 4Q9 12 17 18Q30 34 31 80Z",Ge(n,-37,16,18,-6,r,s,e?"#bb865d":"#636a7a",s,r)),pe(n,"M-45 -14L-53 -35Q-58 -50 -40 -57Q-27 -59 -20 -41L-5 -15Q7 -6 9 8","#cecbd287",2),pe(n,"M-35 9L-49 -35Q-48 -54 -34 -50L-18 -17L4 32",r,3.8),n.setLineDash([3,3]),pe(n,"M-35 9L-49 -35Q-48 -54 -34 -50L-18 -17L4 32",a,1.15),n.setLineDash([]);for(const f of[-16,-11,-6,24])pe(n,`M-32 ${f}q11 -7 19 -5`,"#0a0a0db2",2),pe(n,`M-32 ${f+1}q10 -5 18 -4`,"#cacbd044",1);if(pe(n,"M-20 39Q-2 18 14 21M-21 34Q-6 17 9 18","#0007",2),pe(n,"M-18 41Q-1 20 14 23","#c8d3e359",1.7),pe(n,"M-5 -15Q10 4 11 13Q25 23 24 38","#04070b77",4),pe(n,"M-7 -13Q7 4 8 15Q23 25 22 38","#fcf6ef49",1),n.save(),n.translate(63,84),n.rotate(-.56),Sn(n,"M-63 -14Q-23 -26 53 -18L60 41L-60 37Z",Ge(n,-58,0,59,0,r,s,a,s,r),"#06080f",3),Sn(n,"M-60 -6Q-5 -16 56 -9L56 18L-59 24Z",Ge(n,-66,0,51,-17,r,s,r)),pe(n,"M-53 31L51 26",o,6),e)wu(n,12,4,9),n.setLineDash([3,2]),pe(n,"M-45 -2L40 -4M-45 17L40 14","#ffedaf99",1.5),n.setLineDash([]);else for(let f=0;f<3;f++)pe(n,"M-7 -3L-17 10",f===2?o:i?t.accent:a,6),n.translate(10,0);n.restore(),zh(n,.092)}class zx{constructor(t,e){P(this,"hoop");P(this,"glove");P(this,"sleeve");P(this,"grip");this.grip=e.wheel==="yoke"?.24:.32,this.hoop=Wl(-349,-349,698,698,i=>{Nx(i,t,e),Ux(i,e),zh(i,.069)}),this.glove=Wl(-88,-124,245,300,i=>Ox(i,e)),this.sleeve=Wl(-89,-33,178,467,i=>Fx(i,e))}draw(t,e){const i=.65*Math.tanh(e.wheel/.65);t.save(),t.rotate(i),this.hoop(t),t.restore();for(const s of[-1,1]){const r=s===-1?e.reach:0,a=i*s-this.grip,o=Math.cos(a)*hi+r*112,l=Math.sin(a)*hi+r*340,c=a*.77+.13+r*.33;t.save(),t.scale(s,1),t.translate(o,l),t.save(),t.translate(51*Math.cos(c)-76*Math.sin(c),51*Math.sin(c)+76*Math.cos(c)),t.rotate(-Math.atan2(535-o,264-l)),this.sleeve(t),t.restore(),t.rotate(c),this.glove(t),t.restore()}}}function Bx(){const n=document.createElement("canvas");n.width=128,n.height=32;const t=n.getContext("2d");for(let e=0;e<4;e++){const i=e===3;t.save(),t.translate(16+e*32,16),t.rotate([.08,-.25,.36,-.58][e]);const s=t.createLinearGradient(0,-13,0,13);s.addColorStop(0,i?"#f8ffffce":"#060d27bd"),s.addColorStop(.52,i?"#badbff9c":"#0a2d411d"),s.addColorStop(.83,"#a0d5ffbd"),s.addColorStop(1,"#f3faffff"),t.fillStyle=s,t.beginPath(),e===1?(t.moveTo(-2,-15),t.bezierCurveTo(-5,-4,-13,10,0,13),t.bezierCurveTo(12,12,7,-5,-2,-15)):t.ellipse(0,0,e===2?9:12,13,0,0,Math.PI*2),t.closePath(),t.shadowBlur=2.4,t.shadowColor="#01071ed8",t.fill(),t.shadowBlur=0,t.strokeStyle="#a4c8e976",t.lineWidth=1.1,t.stroke(),t.beginPath(),t.ellipse(e===1?-2:-4.5,-6,1.5,3.1,.62,0,Math.PI*2),t.fillStyle="#f9ffffeb",t.fill(),t.restore()}return n}function Id(n,t,e,i,s,r,a){n.save(),n.translate(t,e),n.rotate(s),n.scale(r,r);const o=-i/r,l=(c,h)=>{n.strokeStyle=c,n.lineWidth=h,n.stroke()};n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(0,0),n.lineTo(o*.14,7),n.lineTo(o*.46,10),n.lineTo(o*.55,2),l("#080b11",9),l(a?"#283442":"#475668",5),l("#151e29",2.5),n.beginPath(),n.moveTo(o,1),n.quadraticCurveTo(o*.55,-5,o*.12,1),l("#00071368",10),l("#070a0f",6),n.beginPath(),n.moveTo(o*.96,-1),n.quadraticCurveTo(o*.55,-7,o*.16,-1),l(a?"#52647b":"#8192a0",1.45),n.beginPath(),n.moveTo(o*.59,-2),n.lineTo(o*.51,-2),l("#090f18",12),l("#283345",6),n.restore()}class Gx{constructor(t){P(this,"spec");P(this,"beads",[]);P(this,"atlas");P(this,"phase",0);P(this,"weather",-1);P(this,"single");P(this,"seed");this.spec=t,this.single=t.wheel==="yoke"||t.wheel==="gt"&&t.variant%3===1,this.seed=17+t.variant}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}seedBead(t,e){t.x=this.random(),t.y=this.random(),t.size=3.5+this.random()**3*(e?8:11),t.life=1+this.random()*4,t.kind=e&&this.random()>.42?3:Math.floor(this.random()*3)}draw(t,e,i,s){if(this.spec.open||e.glassBase<=0)return;const r=e.glassBase,a=Math.min(i*.86,s)/900,o=e.weather===2,l=e.weather!==0,c=Math.min(1.4,e.speed/40),h=e.reduced?0:Math.min(e.dt,.18);if(e.weather!==this.weather&&(this.weather=e.weather,this.phase=0,l)){for(this.atlas??(this.atlas=Bx());this.beads.length<290;)this.beads.push({x:0,y:0,size:0,life:0,kind:0});for(const _ of this.beads)this.seedBead(_,o)}const d=r+14*a,f=r*.93,u=i*.5+(this.single?0:f*.68),v=u-f*.89,g=Math.min(.18,38*a/f),m=this.single?Math.PI-g:1.68,p=_=>g+(m-g)*(.5-.5*Math.cos(Math.min(1,_)*Math.PI*2)),M=this.phase;l&&!e.reduced?this.phase=(M+h*(.72+c*.21))%(o?2.1:1.36):this.phase=0;const y=p(this.phase);if(l){const _=p(M),E=(e.reduced||this.phase<M?g:Math.min(_,y))-.008,R=(e.reduced?g:M<.5&&this.phase>=.5?m:Math.max(y,_))+.008,A=(x,b,w)=>{const L=x*x+b*b;if(L>w*w||L<.0144*w*w)return!1;const T=Math.atan2(b,x);return T>=E&&T<=R};t.save();const S=e.reduced?100:o?175:this.beads.length;for(let x=0;x<S;x++){const b=this.beads[x];if(b.life<=0){if(h===0||(b.life+=h,b.life<=0))continue;this.seedBead(b,o)}if(b.life-=h,b.life<=0)continue;const w=h*(b.size/14)**3;if(b.y+=w*(.13-c*.42),b.x+=w*c*(b.x-.5)*.35,b.y<0||b.y>1||b.x<0||b.x>1){b.life=0;continue}const L=b.x*i,T=d-b.y*r;if(A(u-L,T,f)||!this.single&&A(v-L,T,f*.86)){b.life=-.21;continue}const C=b.size*a,I=Math.min(1,Math.abs(b.x-.5)*2.8+Math.abs(b.y-.54));t.globalAlpha=Math.min(1,b.life*5)*(.3+I*.49),t.drawImage(this.atlas,b.kind*32,0,32,32,L-C/2,d-T-C/2,C,C)}t.restore()}this.single||Id(t,v,d,f*.86,y,a,e.night),Id(t,u,d,f,y,a,e.night)}}function he(n,t,e,i,s,r,a,o=.345,l="#11151c",c=!1){return{variant:n,dash:t,dials:e,wheel:i,accent:s,trim:r,face:l,eye:a,side:o,open:c}}const qc={shiden:he(0,"box","twin","sport","#ffb350","#a87747",1.224),fuji:he(1,"box","retro","tour","#a9fba7","#755649",1.285,.37),kiri:he(2,"box","centre","sport","#f8e3a7","#f47439",1.188,.322),nagi:he(3,"wrap","retro","gt","#68fdd1","#59879e",1.118,.31),anzu:he(4,"box","twin","sport","#ffd77e","#bdbabd",1.243,.286,"#e8debd"),yoimi:he(5,"wrap","retro","tour","#95ffc7","#906d4e",1.26,.37),hakurei:he(6,"wrap","twin","gt","#ff8053","#a4afbe",1.19,.351,"#deddd1"),kagero:he(7,"wrap","twin","sport","#e3f5ff","#cc3440",1.203,.357),homura:he(8,"curve","centre","sport","#ff9946","#cc703f",1.168,.354),wakaba:he(9,"box","centre","gt","#ff693d","#d52531",1.242,.309,"#efefdf"),ibuki:he(10,"wrap","twin","gt","#ff5743","#527fb1",1.237,.361),akari:he(11,"curve","retro","sport","#ff8e28","#a7b1bf",1.095,.365,"#151412",!0),seto:he(12,"box","twin","tour","#bce8fc","#7494a4",1.317,.372),enrai:he(13,"alloy","centre","gt","#ffc666","#d9d7c8",1.175,.349),momo:he(14,"curve","twin","sport","#ff763e","#d05e34",1.243,.317,"#d7deda"),reika:he(15,"alloy","centre","sport","#b6efff","#b35240",1.091,.365,"#111720",!0),sora:he(16,"curve","arc","tour","#82c8ff","#ae9175",1.259,.372),hayate:he(17,"wrap","race","gt","#ffd850","#bad84b",1.211,.334),tsuki:he(18,"alloy","arc","tour","#9fedff","#93a8b8",1.154,.355),guren:he(19,"curve","race","gt","#ff5139","#da2423",1.191,.356),aerolithe:he(20,"heritage","classic","wood","#facb71","#9b6d40",1.265,.294,"#e7cf9e"),firebird:he(21,"alloy","classic","gt","#ffd997","#de4337",1.284,0,"#181613"),marzal:he(22,"alloy","twin","wood","#ffd183","#d9c292",1.092,.297),rx500:he(23,"box","centre","sport","#ffa635","#fb9731",1.014,.302),hpx:he(24,"wing","retro","gt","#a0d4fc","#9b4543",1.013,.3),blitzen:he(25,"heritage","classic","wood","#ffde92","#a86038",1.354,.25,"#eddab1",!0),s76:he(26,"heritage","classic","wood","#ffc47b","#b3311c",1.545,.264,"#211c18",!0),t35:he(27,"alloy","classic","wood","#e3eafb","#5793af",1.216,.151,"#eeeada",!0),ssk:he(28,"heritage","classic","wood","#ffd689","#926140",1.328,.264,"#131517",!0),blower:he(29,"heritage","classic","wood","#dfefab","#477161",1.448,.263,"#eae9d0",!0),lumen:he(30,"wing","arc","yoke","#6fffe0","#42bda7",1.134,.217),altair:he(31,"alloy","race","gt","#ff8054","#f73933",1.103,.282),astra:he(32,"wing","race","yoke","#cbf4ff","#9daccc",1.105,.21),halo:he(33,"curve","arc","yoke","#ffaf45","#ff9a21",1.139,.281),zenith:he(34,"wing","arc","yoke","#c7a1ff","#8866da",1.117,0)};function Su(n){return qc[n.id]??qc.kagero}function Tu(n,t){const e=Su(n),i=n.year<1935?.52:.04,s=n.year<1935?.18:n.year>=2027?.64:n.id==="firebird"?1.31:n.id==="homura"?1.15:.12-t;return{seat:e,z:i,near:i+s}}function Ie(n,t,e,i,s,...r){const a=n.createLinearGradient(t,e,i,s);return r.forEach((o,l)=>a.addColorStop(l/(r.length-1),o)),a}function Ze(n,t,e,i,s=1){const r=new Path2D(t);n.fillStyle=e,n.fill(r),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke(r))}function sn(n,t,e,i=1){n.strokeStyle=e,n.lineWidth=i,n.stroke(new Path2D(t))}function Ke(n,t,e,i,s,r,a,o,l=1){n.beginPath(),n.roundRect(t,e,i,s,r),n.fillStyle=a,n.fill(),o&&(n.strokeStyle=o,n.lineWidth=l,n.stroke())}const gn="#07080d",di="#020307",Eu="#737e8e";function Hx(n){const t=document.createElement("canvas");t.width=t.height=96;const e=t.getContext("2d"),i=e.createImageData(96,96);let s=16347;for(let r=0;r<i.data.length;r+=4)s=s*48271%2147483647,i.data[r]=i.data[r+1]=i.data[r+2]=s%2===0?0:255,i.data[r+3]=s%16;return e.putImageData(i,0,0),n.createPattern(t,"repeat")}function fi(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fillStyle=s,n.fill()}function Vx(n,t,e){fi(n,t,e,6,di),fi(n,t,e,5,Ie(n,t-3,e-4,t+4,e+2,"#c9d4e0","#344154","#8f9bad")),sn(n,`M${t-2} ${e-2}l4 4`,gn,2)}function Dd(n,t,e,i,s,r){n.save(),n.translate(t,e);const a=s?155:243;n.transform(1,s?.035:-.04,s?-.2:.16,1,0,0);const o=Ie(n,0,-64,0,64,"#85929e","#303540","#10151c","#454852"),l=i.dash==="alloy"?Eu:"#2f3640",c=h=>{for(let d=-36;d<=36;d+=12)Ke(n,-h/2,d,h,6,1,Ie(n,0,d,0,d+6,"#434b59","#1d222d","#070b11"));Ke(n,-20,-8,40,12,4,Ie(n,0,-7,0,5,l,"#0d1018"),di,2),Ke(n,-14,-5,28,2,1,"#a1b6c8")};if(r)for(const h of s?[0]:[-63,63])n.save(),n.translate(h,0),fi(n,0,0,61,di),fi(n,0,-1,58,o),fi(n,0,0,52,gn),n.beginPath(),n.arc(0,0,46,0,Math.PI*2),n.clip(),n.rotate(s?-.17:.06),c(114),n.restore();else{const h=i.dash==="box"?6:18;Ke(n,-a/2-8,-60,a+16,120,h+5,o,di,3),Ke(n,-a/2,-51,a,102,h,"#04060b","#080a10",3);for(let d=0;d<(s?1:2);d++)n.save(),n.translate(s?0:a*(d-.5)/2,0),c(s?a-9:a/2-10),n.restore();s||Ke(n,-5,-55,10,110,1,Ie(n,-5,0,5,0,l,gn))}n.restore()}function Wx(n,t,e){n.save();const i=t.dash==="heritage",s=i?Ie(n,-400,-270,-360,25,"#33231b","#815033","#44281b","#2e1913","#63361d"):Ie(n,0,-274,16,26,"#9ca1a3","#3e4950","#909794","#5d625f","#232e3c");if(Ke(n,-e,-246,e*2,860,32,s),i)for(let r=0;r<200;r++){const a=r*1.6-248;sn(n,`M-1050 ${a} q270 ${Math.sin(r*.21)*16} 490 0 t510 0 t450 0 t660 0`,r%4?"#2509024d":"#ffb77437",.9+r%5*.21)}else for(let r=0;r<16;r++)for(let a=-38;a<38;a++)n.beginPath(),n.arc(a*27+r%2*13,20*r-231,13,0,4.8),n.strokeStyle="#e8fdff29",n.lineWidth=1.4,n.stroke();for(const r of[-1,1]){for(const a of[0,1]){const o=r*(429+a*140),l=-147+a*24,c=Ie(n,o-46,l-47,o+40,l+50,"#1b1916","#c0b698","#fff1da","#272522","#816547","#ede3c5");fi(n,o,l,61,gn),fi(n,o,l,57,c),fi(n,o,l,51,"#1d1d1c");for(let h=0;h<=24;h++){const d=.81*Math.PI+h*.057*Math.PI;sn(n,`M${o+Math.cos(d)*44} ${l+Math.sin(d)*44}l${-Math.cos(d)*(h%4?4:8)} ${-Math.sin(d)*(h%4?4:8)}`,"#d9cea6",2)}n.font="700 11px Georgia",n.textAlign="center",n.fillStyle="#f0dfc1",n.fillText(r<0?a?"AMPS":"OIL":a?"FUEL":"TEMP",o,l+23),sn(n,`M${o} ${l}l${r*(a?8:-14)} -33`,"#e4b46b",3),fi(n,o,l,6,c)}for(let a=0;a<5;a++)Vx(n,r*(326+a*123),-216);for(let a=0;a<3;a++){const o=(405+a*64)*r;fi(n,o,-23,20,Eu),fi(n,o,-23,15,gn),Ke(n,o-6,-45,12,29,4,"#bea579",di,2)}}n.restore()}function Xx(n,t,e,i,s,r,a,o,l){const{variant:c,trim:h,accent:d}=e,f=t.year<1940,u=e.dash==="box",v=e.dash==="wing",g=e.open&&f,m=o?"#424d60":"#626d79",p=o?"#7988a2":"#9ca4ae",M=Hx(n);if(n.save(),g)sn(n,`M0 ${a-313}Q${r} ${a-344} ${i} ${a-313}`,"#020612a6",7),sn(n,`M0 ${a-316}Q${r} ${a-347} ${i} ${a-316}`,"#eece922e",4);else{const x=e.open?18:v?60:u?28:42,b=i*(e.side>.25?.82:.855),w=i*(e.side>.25?.018:.065);n.fillStyle=Ie(n,0,0,0,Math.min(s*.35,290),"#061029dc","#0c254474","#0d385819","#17436200"),n.fillRect(0,0,i,Math.min(s*.35,290));const L=`M0 -10H${i}V${x+36}Q${i*.5} ${x-35} 0 ${x+28}Z`;Ze(n,L,gn,"#7b8ca279",4),n.save(),n.translate(i,0),n.scale(-1,1);const T=(C,I,k)=>{const z=Math.min(114,i*.058)*(e.open?.67:1),N=`M${C-z*.4} -12 Q${C-z*.42} ${x} ${C-z*.57} ${x+42} L${I} ${a-232} l${z*.95} 30 Q${C+z*.73} ${x+114} ${C+z*.22} -12Z`;Ze(n,N,Ie(n,C-48,0,C+52,(a-270)*(C-I+48)/Math.max(1,a-270),"#090e16","#222a37","#090a10","#02030a"),di,6),Ze(n,N,M),sn(n,`M${C-z*.56} ${x+42} L${I+5} ${a-233}`,m,4),sn(n,`M${C+z*.13} ${x+25} L${I+z*.64} ${a-250}`,"#04060b",6),k&&Ze(n,`M-2 ${a-304} L${I+35} ${a-340} L${I+z} ${a-227}H-2Z`,Ie(n,0,a-340,0,a-226,"#333a48","#0a0d13","#030408"))};T(i-b,i*.021,!0),n.restore(),T(w,-i*.078,!1)}n.translate(r,a);const y=i*.5+2,_=l-a;if(_<-276){const x=`M${-y} ${_+6} Q0 ${_-20} ${y} ${_+6} V0H${-y}Z`;Ze(n,x,Ie(n,0,_-10,0,-220,"#0c121b",m,"#1b2534","#0b0f18"),di,5),Ze(n,x,M);for(const b of[-1,1]){n.save(),n.scale(b,1),n.translate(0,_),Ze(n,"M33 21L424 27L452 74L32 63Z","#070c11",p,2);for(let w=0;w<5;w++)sn(n,`M36 ${26+w*7}L${418+w*5} ${32+w*8}`,"#323f4c",2);for(let w=0;w<10;w++)sn(n,`M${56+w*39} 28l${w*2} 37`,"#121922",4);n.restore()}}const E=v?-245:-268,R=`M${-y} -230 Q-450 ${E-24} 0 ${E} Q454 ${E-8} ${y} -230 V${s} H${-y}Z`;if(Ze(n,R,Ie(n,0,-283,0,10,"#141a22",m,"#202735","#10131c","#08090c","#07080e"),gn,5),Ze(n,R,M),f)Wx(n,e,i);else{const x=u?0:v?70:30,b=`M${-y} -198 Q-604 ${-196-x} -352 -207 L333 -204 Q664 ${-194-x} ${y} -181`;Ze(n,b+` V${s} H${-y}Z`,Ie(n,0,-235,0,0,gn,"#151a25","#090d16","#010205"),p,3),sn(n,b,gn,4),n.setLineDash([7,5]),sn(n,`M${-y} -209 Q-604 ${-207-x} -352 -218 L333 -215 Q664 ${-205-x} ${y} -192`,h,2),n.setLineDash([]);const w=`M${-y} -137L-683 -121 Q-536 -126 -395 -118 L359 -125 Q539 -88 ${y} -136`;sn(n,w,di,22),sn(n,w,Ie(n,-y,0,y,0,"#171f2c",h,m,h,"#131723"),8),(v||e.dials==="arc")&&sn(n,w,d,2);const L=u?"M-701 100L-668 -190Q-661 -214 -646 -214H-400L-338 89Z":"M-721 100Q-694 -221 -611 -219L-379 -221L-306 105Z";Ze(n,L,Ie(n,-702,0,-330,0,"#131820",m,"#1b2029","#171b23","#0b0b0f","#272c35"),gn,6),Ze(n,L,M);const T=e.dash==="curve"||e.dash==="alloy";if(t.year>=2027)for(const C of[-1,1]){n.save(),n.scale(C,1),Ze(n,"M297 -244L622 -219L781 -151L642 -49L339 -32Z",Ie(n,455,-229,471,-48,"#333c4c","#080f18","#010509","#283143"),gn,7),Ze(n,"M370 -195L620 -183L714 -146L598 -94L399 -84Z","#010407","#485565",5),sn(n,"M359 -190L622 -175L689 -147",d,4);for(let k=0;k<6;k++)sn(n,`M390 ${-169+k*13} L${610-k*6} ${-160+k*12} L${673-k*13} ${-144+k*7}`,"#243241",6);Ze(n,"M640 -37L778 -131L1001 -138L1001 0Z","#0a0c12",gn,4),n.restore()}else{Dd(n,-523,-137,e,!1,T),Dd(n,552,-123,e,!0,T||c%3===0),Ke(n,-635,-61,236,75,9,gn,m,3),Ke(n,-625,-52,215,52,6,"#070d14","#232933",1);for(let C=0;C<27;C++)Ke(n,-611+C*6,-42,3,C%5===0?14:7,1,d+"8f");Ke(n,-611+c%17*8,-44,3,19,1,h),Ke(n,-377,-178,39,58,5,gn,m,2),Ze(n,"M-357 -161L-368 -139H-346Z","#9b282b","#e36d65",2);for(let C=0;C<4;C++)Ke(n,462+C*47,-37,37,74,4,Ie(n,0,-39,0,26,m,gn),di,2)}for(const C of[-1,1]){n.save(),n.scale(C,1),Ze(n,"M218 50 L352 -83 L451 -101 L448 -63 L357 -43 L310 60Z",Ie(n,0,-95,0,-31,"#626a73","#191d28","#05080d"),gn,3),Ke(n,407,-104,54,48,10,Ie(n,0,-104,0,-56,m,"#161c24","#070710"));for(let I=0;I<5;I++)sn(n,`M${421+I*6} -102v44`,di,2.4);n.restore()}}const A=u?"M-337 -25L-313 -254Q-311 -291 -274 -296L239 -298Q296 -294 307 -263L347 -32Z":v?"M-372 -76L-288 -254L-221 -280L210 -280L307 -235L360 -77Z":"M-354 -26C-342 -253 -232 -316 -1 -316S335 -253 354 -26Z";Ze(n,A,Ie(n,0,-321,0,-169,p,"#242e3e","#141924","#05060b"),di,5),Ze(n,A,M);const S=u?24:v?12:75;Ke(n,-275,-279,550,229,S,Ie(n,0,-281,0,-54,"#1f262f","#06080f","#11131a"),f?"#9f8058":m,5),Ke(n,-263,-266,526,206,S*.85,"#030408","#050811",6),n.restore()}function $x(n,t,e,i,s){n.save();const r=s*.15;Ke(n,t+i*.42,-8,i*.11,e+7,6,Ie(n,t+i*.41,0,t+i*.53,0,"#171923","#08090e","#1d222c")),n.lineWidth=13,n.strokeStyle="#08090d",n.beginPath(),n.roundRect(t-3,e-3,i+6,s+6,r+3),n.stroke(),n.lineWidth=2.5,n.strokeStyle="#464b56",n.stroke(),Ke(n,t,e,i,s,r,Ie(n,t,e,t+i*.1,e+s,"#a5cdff29","#607db606","#0c14282f")),n.restore()}class qx{constructor(){P(this,"target",new ai(320,80));P(this,"lens",new an(20,4,.24,132));P(this,"layer",new Ho);P(this,"screen",new tu(-1,1,1,-1,0,2));P(this,"countdown",0);P(this,"viewport",new Re);const t=new De({uniforms:{glass:{value:this.target.texture}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
        void main(){st=vec2(1.-uv.x,uv.y);gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;uniform sampler2D glass;
        void main(){
          vec2 q=abs((st-.5)*vec2(4.,1.))-vec2(1.86,.36);
          if(length(max(q,vec2(0.)))>.137)discard;
          vec3 c=texture2D(glass,st).rgb;
          gl_FragColor=vec4(c*vec3(.69,.84,.94)+vec3(.006,.012,.019),1.);
          #include <colorspace_fragment>
        }`}),e=new He(new Yi(2,2),t);e.frustumCulled=!1,this.layer.add(e)}reset(){this.countdown=0}draw(t,e,i,s,r,a,o,l){if(this.countdown-=a,this.countdown<=0){const h=this.lens;h.position.copy(i.position),h.position.y+=.074,h.rotation.set(-Math.atan(r)-.054,Math.PI,0,"YXZ");const d=t.getRenderTarget(),f=s.visible;s.visible=!1;try{l?.(h),t.setRenderTarget(this.target),t.render(e,h)}finally{t.setRenderTarget(d),l?.(i),s.visible=f}this.countdown=1/20-.002}t.getViewport(this.viewport);const c=t.autoClear;t.autoClear=!1,t.setViewport(o.x,innerHeight-o.y-o.h,o.w,o.h),t.render(this.layer,this.screen),t.setViewport(this.viewport),t.autoClear=c}}class kd{constructor(){P(this,"surface",document.createElement("canvas"));P(this,"sheet",document.createElement("canvas"));P(this,"instruments");P(this,"steering");P(this,"windscreen");P(this,"mirror");P(this,"head",new pu);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"car");P(this,"design","");P(this,"lamp",0);this.surface.id="cabin",this.surface.setAttribute("aria-hidden","true"),this.surface.hidden=!0,document.querySelector("#game")?.before(this.surface)}hide(){this.surface.hidden||(this.surface.hidden=!0,this.mirror?.reset(),this.head.reset())}draw(t,e,i,s,r,a,o){const{dt:l,night:c,weather:h,throttle:d,manual:f,lateral:u=0,steering:v=0,brake:g=0,drift:m=0,grade:p=0,hit:M,sky:y}=a,{speed:_,rpm:E,gear:R,boost:A,accel:S,shifting:x,spec:b}=r,w=Su(b);this.car!==r&&(this.car?.spec.id!==b.id&&(this.steering=new zx(b,w),this.windscreen=new Gx(w)),this.instruments=new Dx(b,w),this.car=r,this.head.reset(),this.mirror?.reset(),this.lamp=0);const L=this.sheet,T=this.surface;T.hidden=!1;const C=Math.min(Math.max(t.getPixelRatio(),1),2.25,Math.sqrt(27e5/(innerWidth*innerHeight))),I=Math.round(innerWidth*C),k=Math.round(innerHeight*C),z=I/k,N=Math.max(997,876*z),W=N/z,Y=I/N,lt=N*.5,ut=W-18-Math.min(.14,Math.max(0,(1.14-z)*.3))*W,ft=Math.min(ut-270,W*.596+Math.max(0,z-1)*94),Ct=[I,k,b.id,c].join("/");if(this.design!==Ct){this.design=Ct,T.width=L.width=I,T.height=L.height=k;const O=L.getContext("2d");O.scale(Y,Y),Xx(O,b,w,N,W,lt,ut,c,ft),T.dataset.model=b.id,T.dataset.instruments=w.dials,this.mirror?.reset()}const K=x>0,H=this.reduced.matches;this.head.step(l,{speed:_,accel:S,steering:v,lateral:u,brake:g,drift:m,shifting:K,manual:f,preview:!1,reduced:H,hit:M});const et={dt:l,speed:_,rpm:E,gear:R,boost:A,throttle:d,brake:g,shift:K,wheel:-this.head.wheel,reach:this.head.reach,night:c,reduced:H,weather:h,glassBase:ft},ot=T.getContext("2d");ot.setTransform(1,0,0,1,0,0),ot.clearRect(0,0,I,k),ot.scale(Y,Y);const Et=H?0:92*this.head.torsoRoll,yt=H?0:61*this.head.torsoPitch+38*this.head.nod+340*this.head.lift,kt=H?0:this.head.tilt*.058;if(ot.save(),ot.translate(lt+Et,ut+yt),ot.rotate(kt),ot.translate(-lt,-ut),w.open||this.windscreen.draw(ot,et,N,W),ot.restore(),ot.drawImage(L,0,0,N,W),ot.save(),ot.translate(lt+Et*.4,ut+yt*.45),ot.rotate(kt*.64),ot.save(),ot.translate(0,-172),this.instruments.draw(ot,et),ot.restore(),this.steering.draw(ot,et),ot.restore(),this.lamp+=((a.lamp??0)-this.lamp)*(1-Math.exp(-l*12)),this.lamp>.015){const O=ot.createLinearGradient(0,ft-60,0,W);O.addColorStop(0,"#ffdc9400"),O.addColorStop(.36,"#ffb2681b"),O.addColorStop(1,"#ff964411"),ot.save(),ot.globalAlpha=this.lamp,ot.globalCompositeOperation="screen",ot.fillStyle=O,ot.fillRect(0,ft-60,N,W-ft+60),ot.restore()}if(o&&a.live&&z>=1.48&&!w.open&&w.side>.1){const O=Math.min(N*.188,W*.405),se=O*.25,Yt=.27*N-O*.5,Wt=W*.173,j=innerWidth/N;this.mirror??(this.mirror=new qx),this.mirror.draw(t,e,i,s,p,l,{x:Yt*j,y:Wt*j,w:O*j,h:se*j},y),$x(ot,Yt,Wt,O,se)}else this.mirror?.reset()}}function Ru(){const n=new Float32Array(13800);for(let s=0;s<n.length;s++)n[s]=Math.random();const t=new Se;t.setAttribute("position",new ln(n,3));const e=new De({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},travel:{value:0},snow:{value:!1},size:{value:1},speed:{value:0},night:{value:!1},turn:{value:0}},vertexShader:`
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
    }`}),i=new Sh(t,e);return i.frustumCulled=!1,i.renderOrder=7,i}function Yx(n){const t=ge(1024,256,e=>{const i=e.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#111218"],[.16,"#2c2c31"],[.31,"#333539"],[.64,"#34363a"],[.75,"#292b31"],[.82,"#3a3b40"],[.89,"#27292e"],[1,"#14151a"]])i.addColorStop(a,o);e.fillStyle=i,e.fillRect(0,0,1024,256);const s=(a,o,l,c)=>{e.fillStyle="#101117",e.fillRect(a,o,l,c),e.fillStyle="#54555a",e.fillRect(a,o+c,l,1.15)},r=n==="race"?[87,137]:n==="wet"?[56,84,112,140,168]:n==="snow"?[79,144]:n==="sport"?[64,104,130,163]:[64,94,126,156];for(const a of r)s(0,a,1024,n==="race"?3:n==="wet"?10:6);for(const a of[201,206,239,249])s(0,a,1024,1.7);for(let a=-2;a<66;a++){const o=a*16;if(n!=="race"){if(n==="snow"){for(const l of[0,7]){e.lineWidth=l===0?4:1.2,e.strokeStyle="#0d0e12",e.beginPath();for(let c=0;c<20;c++)e.lineTo(o+l+3*(c%2)+.105*Math.abs(10-c)**2,36+8*c);e.stroke()}continue}for(const l of[-1,1]){if(n==="sport"&&l===-1&&a%2===0)continue;const c=l===1?158:68;e.beginPath(),e.moveTo(o+7,c-l*21),e.lineTo(o+1,c),e.lineTo(o-1,c+l*15),e.lineTo(o+5,c+l*35),e.lineWidth=n==="wet"?6:3.8,e.strokeStyle="#101118",e.stroke(),e.lineWidth=1,e.strokeStyle="#020309",e.stroke()}a%2===0&&(e.beginPath(),e.moveTo(o,94),e.lineTo(o+10,108),e.lineTo(o,126),e.strokeStyle="#191b20",e.lineWidth=3,e.stroke())}}e.textAlign="center",e.font="italic 900 24px Arial";for(let a=0;a<2;a++){const o=124+512*a;for(const[l,c]of[[-1,"#101217"],[1,"#77777a"],[0,"#42444b"]])e.fillStyle=c,e.fillText("AXION",o,232+l),e.fillText(n==="race"?"RACE":n==="wet"?"RAIN":n==="snow"?"SNOW":n==="sport"?"SPORT":"RADIAL",o+256,232+l);for(let l=0;l<2;l++)for(let c=0;c<17;c++)e.fillStyle=c%2?"#24262b":"#4a4c52",e.fillRect(o+97+4*c+l*256,218,2,9)}});return t.flipY=!1,t.wrapS=Hn,t.anisotropy=2,t}function Au(n,t){const e=[0,.08,.151,.228,.66,.752,.814,.917,1],i=n.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,t>0?1-i.getX(s):i.getX(s),e[s%e.length])}const Ud=new Map;function Cu(n){const t=$e.tires.find(i=>i.pattern===n)?.id??"stock";let e=Ud.get(t);return e||(e=Yx(t),Ud.set(t,e)),e}function Lu(n=0,t){return new De({side:fn,uniforms:{rubber:{value:Cu()},radius:{value:n},studio:{value:!1},rain:t?.uniforms.wetness??{value:0},night:t?.uniforms.night??{value:!1}},vertexShader:`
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
    }`})}function Zx(n,t,e){const{id:i,open:s,top:r,tail:a,side:o,snout:l,vintage:c,modern:h,wb:d,front:f,hatch:u}=t,{paint:v,trim:g,metal:m,black:p,smoke:M,light:y}=e,_=-1,E=d+.294;dt(n,g,24,.0029,S=>{const x=S*2*Math.PI,b=w=>c?Math.sign(w)*Math.abs(w)**.48:w;return _t(o(_,E+.099*b(Math.cos(x)),.742+.066*b(Math.sin(x))),-.006)});for(const S of[-1,1]){dt(n,g,12,.003,b=>_t(o(S,tt(-1.836,-1.582,b),.548+b*.053),S*.004));const x=o(S,-.985,.659);h?X(n,m,1.026*S,.91,-.764,.115,.012,.019,.005).rotation.y=S*.245:(X(n,g,...x,.025,.041,.093,.012),X(n,c?Ot(13986069):m,..._t(x,.011*S),.015,.028,.077,.009)),u&&dt(n,g,23,.004,b=>a(S*(.582+.112*b),.569+b*.331,.006))}const A=i==="fuji"||i==="shiden";if(s){at(n,g,28,13,(S,x)=>_t(r((2*S-1)*(.92-.14*x**5),tt(f+.052,.743,x)),0,.009)),X(n,p,0,.914,.184,1.308,.069,.858,.033),X(n,g,0,.941,f+.131,1.25,.067,.139,.024);for(const S of[-1,1])X(n,g,S*.369,.971,.361,.454,.337,.167,.075).rotation.x=.168,X(n,p,S*.369,1.122,.388,.254,.189,.146,.046).rotation.x=.153,X(n,v,S*.369,1.079,.457,.27,.042,.039,.009),dt(n,i==="reika"?g:m,22,.026,b=>[S*.365+.183*Math.cos(b*Math.PI),.927+.312*Math.sin(b*Math.PI),.512]),at(n,M,8,14,(b,w)=>_t(r(S*tt(.991,.804,w),tt(-1.035+.725*w,f+.044,b)),S*.013,.014)),Dt(n,new ni(1,18,8),i==="reika"?v:g,S*.365,.88,.694).scale.set(.238,.149,.323);dt(n,g,24,.024,S=>_t(r((2*S-1)*.802,f+.029),0,.014)),dt(n,y,12,.012,S=>_t(r((2*S-1)*.249,.928),0,.012))}if(c){const S=i==="kiri",x=A?m:g;for(const b of[-1,1]){const w=d-t.archR-.002,L=d+t.archR+.002;for(const[T,C]of[[-1.84,-L],[-w,w],[L,1.84]]){const I=(k,z,N,W)=>at(n,k,21,4,(Y,lt)=>_t(o(b,tt(T,C,Y),tt(z,N,lt)),b*W*(1-.97*Math.pow(Math.abs(tt(T,C,Y))/1.84,40))));S&&I(g,.145,.438,.013),I(g,S?.428:.405,S?.479:.467,.02),I(x,.445,.454,.023),(i==="shiden"||S||i==="anzu")&&I(S?g:m,.49,.508,.012),S&&T===-w&&I(g,.126,.239,.047)}if(i==="shiden"||i==="kiri")for(let T=0;T<4;T++)at(n,g,7,3,(C,I)=>{const k=tt(.63,1.027,C)-.243*I;return _t(r(b*(.97-.032*T-.022*I),k-.07*T),b*.025,.012)})}if(!e.panels)for(const b of[a,l]){const w=(L,T,C,I)=>at(n,L,70,6,(k,z)=>_t(b(k*2-1,tt(T,C,z),I),.003*(k*2-1)));w(g,.411,.479,.012),w(x,.452,.468,.016),S&&w(g,.145,.441,.009)}if(A&&!e.panels){for(let b=0;b<3;b++)at(n,m,12,1,(w,L)=>l((2*w-1)*.232,.546+b*.036+.01*L,.021));dt(n,m,36,.009,b=>a((b*2-1)*.97,.559,.013))}if(i==="nagi"){const b=Ot(15006207);for(const w of[-1,1]){const L=.556*w;X(n,g,L,.813,-1.756,.369,.193,.287,.019).rotation.x=.237,X(n,v,L,.898,-1.699,.387,.049,.412,.015).rotation.x=.378,X(n,m,L,.839,-1.903,.305,.124,.033,.011),X(n,b,L,.839,-1.926,.273,.097,.019,.008)}for(let w=0;w<8;w++){const L=.528+.135*w;at(n,g,22,3,(T,C)=>_t(r((2*T-1)*.733,L+C*.098),0,.028+.009*C))}for(const w of[-1,1])dt(n,g,20,.014,L=>_t(r(.733*w,.528+1.044*L),0,.03))}}if(i==="seto")for(const S of[-1,1]){dt(n,m,28,.021,x=>_t(r(S*.656,tt(-.54,1.348,x)),0,.016+.075*Math.sin(x*Math.PI)**.4));for(const x of[-.491,.453,1.29])X(n,g,...r(S*.656,x),.067,.123,.142,.015)}if(i==="ibuki"){X(n,v,0,.877,-1.483,.679,.116,.456,.046).rotation.x=.148,X(n,g,0,.88,-1.71,.61,.087,.032,.012);for(const S of[-.228,-.075,.075,.228])X(n,p,S,.881,-1.731,.135,.066,.012,.004)}if(i==="enrai"){at(n,g,32,12,(S,x)=>_t(r((2*S-1)*(.667+.077*x),tt(-1.84,-1.142,x)),0,.008));for(const S of[-1,1])for(let x=0;x<4;x++){const b=-1.65+.091*x;at(n,p,8,3,(w,L)=>_t(r(S*(.256+.295*w),b+.051*L-.047*w),0,.017)),at(n,g,8,1,(w,L)=>_t(r(S*(.256+.295*w),b+.026*L-.047*w),0,.026+.015*L))}}if(h||i==="enrai"){for(const S of[-1,1]){if(i==="enrai"){const x=(b,w)=>{const L=.583+.227*b+.103*(1-w),T=.321+.236*w+.075*b-.051*b*(1-w);return _t(o(S,L,T),S*(.011+.046*w*b))};at(n,g,16,8,x),dt(n,v,18,.018,b=>x(b,1)),dt(n,v,12,.015,b=>x(1,b));for(let b=0;b<3;b++)at(n,p,9,3,(w,L)=>_t(x(w,.21+.196*b+.079*L),S*(.005+.013*L)))}else if(i==="guren"||i==="tsuki"){const x=(b,w)=>_t(o(S,-.859+b*(i==="tsuki"?.342:.214)+.026*w,.674+.045*w-.024*b+.01*w*b),S*.016);at(n,g,12,5,x),dt(n,m,13,.006,b=>x(b,.922)),dt(n,M,13,.006,b=>x(b,.415))}t.gt&&at(n,g,20,4,(x,b)=>_t(o(S,(x*2-1)*(d-.391),.113+.068*b+.105*b*x**6),.06*S)),i==="guren"&&at(n,v,16,1,(x,b)=>_t(o(S,(x*2-1)*.89,.119+.012*b),.064*S))}t.gt&&at(n,g,34,5,(S,x)=>l((2*S-1)*.98,.106+.043*x,.048)),!u&&!s&&at(n,g,14,6,(S,x)=>{const b=S*Math.PI*2;return[.037*Math.sin(b)*(1-x),t.roof-.043+.107*x,t.rear-.124+.135*Math.cos(b)*(1-x)+.087*x]}),(i==="guren"||i==="tsuki")&&at(n,y,28,2,(S,x)=>a((2*S-1)*.298,.699+x*.014,.022))}}const xi=(n,t,e)=>Math.max(t,Math.min(n,e));class Xl{constructor(){P(this,"value",0);P(this,"rate",0)}reset(){this.value=this.rate=0}step(t,e,i,s){const r=e*e*(t-this.value)-2*i*e*this.rate;this.rate+=r*s,this.value+=this.rate*s}}class jx{constructor(t){P(this,"nose",new Xl);P(this,"lean",new Xl);P(this,"bump",new Xl);P(this,"shift",!1);P(this,"previous",0);P(this,"response");P(this,"compliance");P(this,"wheelbase");P(this,"pitch",0);P(this,"roll",0);P(this,"lift",0);this.wheelbase=t.chassis.wheelbase,this.response=xi(Math.sqrt(1265/t.mass),.84,1.18),this.compliance=xi((t.year<1990?1.08:.98)*Math.sqrt(t.mass/1265),.84,1.18)}reset(){this.nose.reset(),this.lean.reset(),this.bump.reset(),this.pitch=this.roll=this.lift=this.previous=0,this.shift=!1}step(t,e,i,s,r,a,o,l){(e<this.previous-.05||i<.03&&e<.01)&&this.reset(),this.previous=e;const c=xi(i/12,0,1),h=xi(s/9.81,-1.25,1.3)*this.compliance,d=xi(r/9.81,-1.15,1.15)*this.compliance,f=l?0:c*(o===3?.012:o===1?.005:.0015),u=y=>f*(.66*Math.sin(y*.68)+.38*Math.sin(y*1.27+.14)+.14*Math.sin(y*2.45)),v=u(e),g=u(e-this.wheelbase),m=(.024*h*2.6+v-g)/this.wheelbase;!l&&a&&!this.shift&&i>3&&(this.nose.rate-=.165),this.shift=a;const p=Math.ceil(xi(t,0,.16)*120),M=xi(t,0,.16)/Math.max(1,p);for(let y=0;y<p;y++)this.nose.step(m,13.2*this.response,.67,M),this.lean.step(d*.043,11.8*this.response,.7,M),this.bump.step(.5*(v+g)-Math.abs(d)*.004,17.1*this.response,.62,M);this.pitch=xi(this.nose.value,-.028,.029),this.roll=xi(this.lean.value,-.049,.049),this.lift=xi(this.bump.value,-.017,.017)}}function Kx(n,t,e){const{front:i,rear:s,rearBase:r,roof:a,top:o,glassInset:l,doors:c,hatch:h,vintage:d,touring:f,modern:u}=t,{paint:v,trim:g,metal:m,black:p,window:M,backlight:y}=e,_=l+.012,E=.992,R=(T,C)=>T?r-.025-.065*C*C:-1.111+.078*C*C,A=(T,C)=>T?s-.069*C*C:i+.076*C*C,S=T=>tt(_-.012,_-.046,T),x=f||d,b=(T,C,I=.009)=>dt(n,T,24,I,C);for(const T of[!1,!0]){const C=T?1:-1,I=S(0),k=R(T,1),z=(N,W)=>{const Y=2*N-1;return o(S(W)*Y,tt(R(T,Y),A(T,Y),W))};at(n,v,52,19,(N,W)=>{const Y=2*N-1;return o(Y,tt(C*1.84,R(T,Math.min(1,Math.abs(Y)/I)),W))}),at(n,T?y:M,28,12,z),b(g,N=>z(N,0),.016),b(g,N=>z(N,1),.013);for(const N of[-1,1])at(n,v,5,14,(W,Y)=>o(N*tt(S(Y),_,W),tt(k,A(T,1),Y))),b(g,W=>z((N+1)/2,W),.009),x&&b(m,W=>_t(z((N+1)/2,W),.009*N,.005),.004);if(T)h&&(dt(n,g,12,.012,N=>_t(z(.426+.321*N,.108+.058*N),0,.007,.016)),X(n,g,..._t(z(.45,.064),0,.011,.018),.078,.049,.047,.012));else for(const N of[0,.418])dt(n,g,12,.008,W=>_t(z(.037+N+W*.401,.049+.053*W),0,.008)),dt(n,g,6,.01,W=>_t(z(.095+N+W*.226,.017+.066*W),0,.007))}const w=S(1);at(n,v,38,17,(T,C)=>{const I=_*(2*T-1),k=Math.min(1,Math.abs(I)/w);return o(I,tt(A(!1,k),A(!0,k),C))});for(const T of[-1,1]){const C=R(!1,1),I=R(!0,1),k=Y=>tt(-.946,i+.141,Y)+.063*Y**6,z=Y=>tt(Math.min(I-(c?.127:.2),h?1.58:c?1.26:1.118),s-(h?.066:.142),Y)-.066*Y**6,N=(Y,lt)=>o(T*tt(E,_,lt),Y),W=(Y,lt)=>N(tt(k(lt),z(lt),Y),lt);at(n,M,31,12,W),at(n,v,5,14,(Y,lt)=>N(tt(C,k(lt),Y),lt)),at(n,v,12,14,(Y,lt)=>N(tt(z(lt),I,Y),lt)),at(n,v,33,2,(Y,lt)=>o(T*tt(E,1,lt),tt(C,I,Y)));for(const Y of[0,1])b(g,lt=>W(Y,lt),.014),b(g,lt=>W(lt,Y),.013),x&&b(m,lt=>_t(W(lt,Y),T*.012,.006),.006);for(const Y of c&&h?[.062,.987]:c?[.062]:[.516]){const lt=(ut,ft)=>_t(N(Math.min(z(ft)-.008,Y+ft*(c?.044:-.094))+(ut-.5)*(c?.107:.058),ft),T*.008,.004);(c||h||d||s>.56)&&(at(n,g,2,13,lt),b(p,ut=>_t(lt(.48,ut),.004*T),.004))}b(g,Y=>_t(o(T*tt(.778,.885,Y),tt(r,1.829,Y)),0,.004),.0034),e.panels||b(g,Y=>_t(o(T*tt(.612,.772,Y),tt(-1.84,-1.041,Y)),0,.004),.0038)}const L=a-.414;X(n,p,0,.743,.082,1.449,.108,2.26,.037),X(n,g,0,.814,-.781,1.316,.119,.418,.047),X(n,p,.34,.866,-.649,.435,.092,.152,.044),X(n,g,0,Math.max(.823,Math.min(.897,a-.357)),r*.706,1.297,.054,.559,.023),X(n,p,0,a-.164,i-.038,.243,.068,.045,.014),X(n,p,0,a-.111,i-.042,.021,.11,.023);for(const T of[-1,1]){X(n,g,T*.355,L+.012,.136,.438,.374,.147,.057).rotation.x=.201;for(const C of[-1,1])X(n,g,T*.355+C*.185,L+.013,.074,.089,.339,.157,.036).rotation.x=.181;for(const C of[-1,1])X(n,m,T*.355+C*.067,L+.197,.174,.011,.095,.011);X(n,g,T*.355,a-.168,.202,.256,.156,.131,.046).rotation.x=.163,X(n,p,T*.728,.782,0,.071,.133,1.829),c&&X(n,g,T*.36,a-.327,.897,.227,.178,.122,.041)}(u||f)&&X(n,p,0,.91,-.723,.253,.114,.055,.009)}function Jx(n,t,e){const{paint:i,trim:s,smoke:r,black:a}=e,{id:o,year:l}=t,c=Ma[o],h=kh[o],d=l<1990,f=l>=2010,u=o==="wakaba"||h?.kind==="hatch"||h?.kind==="wagon",v=o==="hakurei"||d&&o!=="nagi"||o==="ibuki"||o==="seto"||o==="yoimi",g=o==="homura"||h?.kind==="open"||h?.kind==="fastback"&&!v,m=o==="raijin",p=h?.kind==="open",M=h?.kind==="sedan"||h?.kind==="wagon"||o==="hayate",y=1.84,_=o==="sora"||o==="yoimi"||o==="fuji"||o==="seto",E=["guren","enrai","hakurei","tsuki","ibuki","kagero"].includes(o),R=o==="nagi"||o==="homura"||o==="reika",A=E||o==="kiri"||o==="hayate"||o==="shiden",S=f&&!p?.032:E?.02:0,x=E?.02:f?.013:A?.008:0,b=h?.scale??(u?[.874,1,.907]:v?[.918,1,1.039]:g?[.917,1,.98]:m?[.911,1,1.018]:[.905,1,1.01]),w=t.chassis.wheelbase/(2*b[2]),L=b[1]/b[2],T=Pe([[-1.84,c?.front??(R?.693:v?.755:f?.729:.708)],[-1.39,f||E?.818:.787],[-.83,.813],[.1,f&&!p?.848:.816],[.72,f?.904:E?.87:.849],[1.34,(f?.929:d?.856:g?.9:.872)+S],[1.84,c?.rear??(u?.907:v?.886:g?.853:.876)+S]]),[C,I,k,z]=h?.cabin??[v?-.54:u?-.58:g?-.286:-.404,u?1.202:v?.7:g?.388:m?.532:.581,u?1.818:v?1.398:g?1.746:m?1.612:1.573,u?1.432:v?1.362:g?1.232:m?1.29:1.313],N=z+(u?.019:R?.014:E?.012:0),W=d?.843:f?.874:.858,Y=Pe([[-1.84,T(-y)+.028],[-1.35,.812],[-1.13,W],[tt(-1.13,C,.192),tt(W,N,.17)],[tt(-1.13,C,.79),tt(W,N,.78)],[C,N-(d?.029:.066)],[tt(C,I,.49),N],[I,N-(d?.022:.039)],[tt(I,k,.216),tt(N,T(k)+.045,.224)],[tt(I,k,.834),tt(N,T(k)+.045,.856)],[k,T(k)+.048],[1.84,T(y)+.032]]),lt=Pe([[-1.84,.872],[-1.34,(d?.929:.945)+x*.82],[-.78,.9],[-.06,.891],[.63,.916+x*.41],[w,(f&&!u?1.008:g?.992:u?.935:.97)+x],[1.84,(v?.927:.894)+x*.95]]),ut=Pe([[.1,-.047],[.2,-.021],[.365,-.018],[.52,-.006],[.611,-.001],[.723,.004],[.835,-.005],[.93,-.022]]),ft=t.wheelRadius/b[1],Ct=ft,K=ft+(_||u||d?.051:.039),H=K*L;function et(j,wt){const ht=Math.abs(Math.abs(j)-w),Ut=T(j),ee=Ut-(f?.132-.042*j:.093),zt=(f?.023:.012)*Math.exp(-(((wt-ee)/.035)**2)),F=(E?.023:f?.018:d?.005:.009)*(1-Oe(.57,1.05,Math.abs(j)))*Math.exp(-(((wt-.377-.057*j)/.133)**2)),D=(f?1.4:d?.52:1)*Oe(.26,.65,wt)*(1-Oe(.29,.655,ht))*(v?.018:.028);return lt(j)+ut(wt)*(d?.58:1)+D+zt-F-(v?.041:.061)*Oe(Ut-.079,Ut,wt)}const ot=(j,wt,ht)=>[j*et(wt,ht),ht,wt],Et=d?.812:u||_?.805:v?.792:E?.745:f?.738:.762,yt=Pe([[0,1],[.43,.983],[Et-.054,.954],[Et,.895],[tt(Et,1,.75),.23],[1,0]]),kt=(j,wt)=>{const ht=T(wt),Ut=Y(wt)-ht,ee=et(wt,ht),zt=Math.abs(j),F=Oe(.045,.204,Ut),D=Oe(.81,1.44,wt)*(E?.058:g?.031:.012),Z=yt(zt);let st=ht+Ut*tt(1-zt*zt,Z,F);const rt=1-Oe(-1.37,-1.085,wt);if(st+=rt*((f?.048:.024)*Math.exp(-(((zt-.736)/.148)**2))-(R?.035:.015)*(1-zt*zt)),d||(st+=.024*(1-Oe(.43,.615,zt))*rt),!u&&E&&(st+=.034*Oe(.52,.821,zt)*(1-Oe(.83,1,zt))*Oe(.404,1.34,wt)),p){const At=1-Oe(C+.055,C+.087,wt),gt=ht+.043*(1-zt*zt);st=tt(st,tt(gt,st,At),1-Oe(.785,1.12,wt))}const J=u?.212*(1-zt**6)*Oe(1.06,1.826,wt):0;return[j*(ee-D*F*Z),st,wt+J]},de=Pe([[.11,2.069],[.184,2.135],[.244,2.169],[.427,2.208],[.51,2.21],[.547,2.193],[.568,2.155],[.62,2.153],[.77,2.128],[.824,2.111],[.864,2.087],[.94,2.01]]),O=Pe([[.1,2.18],[.18,2.19],[.28,2.166],[.45,2.16],[.57,2.135],[.69,2.063],[.78,1.957]]);function se(j,wt,ht){const Ut=Math.abs(wt),ee=j?y:-y;if(c){const J=et(ee,ht),At=et(ee,Math.min(ht,.62)),gt=tt(J,At,.56*(1-Oe(.77,.99,Ut))*(1-Oe(T(ee)-.09,T(ee),ht)));return[wt*gt,ht,ee+(j?1:-1)*q4(c,j,wt,ht)]}const zt=(j?de:O)(ht)-y,F=d?.049:v?.106:p?.47:g?.37:.249,Z=1-F*(wt*wt)-(1-F)*Math.pow(Ut,d?32:v?19:12),st=f||E?(j?.027:.035)*Oe(.48,.812,Ut)*(1-Oe(.89,.997,Ut))*Math.sin(Math.PI*Oe(.24,.59,ht)):0,rt=j?.063*(1-Oe(.218,.317,Ut))*Oe(.243,.325,ht)*(1-Oe(.502,.563,ht)):0;return[wt*et(ee,ht),ht,ee+(j?1:-1)*(zt*Z-rt-st)]}const Yt=(j,wt,ht=0)=>_t(se(!0,j,wt),0,0,ht),Wt=(j,wt,ht=0)=>_t(se(!1,j,wt),0,0,-ht);for(const j of[-1,1]){const wt=rt=>Math.abs(Math.abs(rt)-w),ht=rt=>{const J=wt(rt);return J<H?Ct+Math.sqrt(H*H-J*J)/L:.145},Ut=[-y,-w-H-.008,-w+H+.008,w-H-.008,w+H+.008,y];for(let rt=0;rt<5;rt++){const J=rt%2,At=J?34:rt===2?18:6,gt=xt=>tt(Ut[rt],Ut[rt+1],J?(1-Math.cos(xt*Math.PI))*.5:xt),Nt=rt===2&&e.panels&&o!=="raijin"?e.panels:void 0,Ht=at(n,Nt??i,At,16,(xt,Vt)=>{const V=gt(xt),mt=T(V),Mt=ht(V),Pt=tt(Mt,mt,1-(1-Vt)**1.32);return ot(j,V,Pt)});if(Nt&&dd(Ht,"side",(xt,Vt)=>(1-Vt)**1.32),!J)continue;const pt=rt===1?-w:w,Tt=(xt,Vt)=>{const V=pt-Vt*Math.cos(xt*Math.PI),mt=Ct+Vt/L*Math.sin(xt*Math.PI);return ot(j,V,mt)};at(n,i,34,4,(xt,Vt)=>_t(Tt(xt,H+.047*Vt),j*(.014*(1-Vt*Vt)+.001))),at(n,s,34,1,(xt,Vt)=>_t(Tt(xt,H),j*(.014-.17*Vt)));for(const xt of[-1,1])at(n,s,1,2,(Vt,V)=>_t(ot(j,pt+xt*(H+.003),tt(.143,Ct,V)),-j*Vt*.184));const Zt=new xn(K+.024,36),Bt=Dt(n,Zt,a,j*.691,Ct,pt);Bt.rotation.y=j*Math.PI/2,Bt.scale.x=L}const ee=Pe([[0,-.037],[.24,.012],[.47,.041],[.61,.038],[1,-.006]]);at(n,i,18,6,(rt,J)=>{const At=(2*rt-1)*(w-H-.008);return _t(ot(j,At,.126+J*(.138+.04*rt**5)),j*ee(J))}),at(n,s,15,2,(rt,J)=>{const At=(2*rt-1)*(w-H-.012);return _t(ot(j,At,(d||_?.13:.107)+.037*J),j*(.041-.008*J))});for(const rt of M?[-.91,.066,.914]:[-.897,.645])dt(n,s,17,.0036,At=>{const gt=rt+(rt>0?-.035:.068)*(1-At)**4+(rt>0?.059:.044)*Math.sin(At*Math.PI);return _t(ot(j,gt,tt(.222,T(gt)-.014,At)),j*.0036)});for(const rt of M?[-.082,.754]:[.498]){const J=ot(j,rt,T(rt)-.129);X(n,s,J[0],J[1],J[2],.021,.041,.153,.009),X(n,i,J[0]+j*.011,J[1]+.009,J[2],.012,.019,.129,.005)}dt(n,s,28,.0034,rt=>{const J=tt(-.927,.712,rt);return _t(ot(j,J,T(J)-.044),j*.001)});const zt=o==="fuji",F=zt?-1.54:f?-.713:u?-.786:-.804;if(zt&&X(n,s,j*.853,.816,F,.039,.14,.046,.012),d){zt||X(n,s,j*.819,.846,F,.063,.114,.087,.019),X(n,s,j*.88,.875,F,.21,.038,.048,.012).rotation.z=j*.33,X(n,o==="fuji"?e.metal:s,j*.981,.948,F,.196,.115,.099,.029),X(n,r,j*.981,.948,F+.048,.172,.096,.018,.008);continue}const D=X(n,s,.884*j,.866,F,.226,.047,.077,.021);X(n,s,j*.818,.85,F,.072,.095,.124,.031),D.rotation.z=j*.264;const Z=Dt(n,new ni(1,18,10),i,j*.984,.908,F+.023);Z.scale.set(.119,.069,.097),Z.rotation.y=-j*.31;const st=Dt(n,new ni(1,16,8),r,j*.991,.909,F+.072);st.scale.set(.105,.054,.039),st.rotation.y=-j*.31}for(const j of[!1,!0]){const wt=j?y:-y,ht=T(wt),Ut=j?[.115,.184,.244,.427,.51,.547,.568,.62,.77,.824,ht]:[.113,.18,.27,.45,.568,.656,ht];if(c&&e.panels){const ee=at(n,e.panels,68,j?36:27,(zt,F)=>se(j,zt*2-1,tt(Ut[0],ht,F)));dd(ee,j?"rear":"front",(zt,F)=>1-F)}else{const ee=Ut.slice(0,-1).filter(zt=>zt<ht).concat(ht);for(let zt=0;zt<ee.length-1;zt++)at(n,zt===0?s:i,34,3,(F,D)=>se(j,2*F-1,tt(ee[zt],ee[zt+1],D)))}at(n,i,34,6,(ee,zt)=>{const F=ee*2-1;return _t(ou(se(j,F,ht),kt(F,wt),zt),0,.029*Math.sin(Math.PI*zt)*(1-F*F))})}if(X(n,a,0,.127,0,1.52,.045,4.12),!p)Kx(n,{top:kt,front:C,rear:I,rearBase:k,roof:N,glassInset:Et,doors:M,hatch:u,vintage:d,touring:_,modern:f},e);else{at(n,i,56,78,(wt,ht)=>kt(2*wt-1,tt(-y,y,ht)));const j=(wt,ht,Ut,ee)=>{const zt=wt*2-1,F=1-zt*zt,D=tt(-1.013-.13*F-Ut,C+.048-.077*F+Ut,ht);return _t(kt(zt*(tt(.791,Et-.028,ht)+Ut),D),0,ee)};at(n,s,26,18,(wt,ht)=>j(wt,ht,.022,.006)),at(n,r,26,18,(wt,ht)=>j(wt,ht,0,.011))}return c||dt(n,s,26,.0045,j=>Yt(tt(-.994,.994,j),.558,.004)),{id:o,design:h,vintage:d,modern:f,open:p,front:C,roof:N,rear:I,rearBase:k,tail:Yt,snout:Wt,side:ot,top:kt,wb:w,wheelR:ft,wheelY:Ct,archR:H,gt:E,flared:A,touring:_,shoulderWidth:x,scale:b,zFactor:L,doors:M,hatch:u,square:v,gold:m,low:g}}function Qx(n,t){return new De({uniforms:{studio:t.uniforms.studio,night:t.uniforms.night,pigment:{value:new ie(n?11630617:10949403)}},vertexShader:`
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
      }`})}function Pu(n,t,e){const{metal:i,trim:s,black:r}=e,{wheelR:a,wb:o,hatch:l,square:c,low:h}=t,d=Lu(a,i),f=Qx(l,i),u=[],v=i.clone();v.uniforms.garage.value=i.uniforms.garage.value,v.uniforms.city.value=i.uniforms.city.value,v.uniforms.base.value.setHex(t.design?.rims[1]??(h?12354368:c?14872056:l?3422022:t.gold?6513785:12176606));const g=Ot(16777215,ge(256,256,m=>{const p=m.createRadialGradient(128,128,0,128,128,128);for(const[M,y]of[[0,"#17191f"],[.4,"#323238"],[.43,"#191a1c"],[.46,"#393a3c"],[.48,"#71716e"],[.55,"#494b4f"],[.78,"#676969"],[.94,"#505256"],[.965,"#85827d"],[.985,"#2d2b29"],[1,"#17181a"]])p.addColorStop(M,y);m.fillStyle=p,m.fillRect(0,0,256,256),m.translate(128,128);for(let M=0;M<35;M++)m.beginPath(),m.arc(0,0,55+M*2,0,2*Math.PI),m.strokeStyle=M%3===0?"#12151d91":"#dde0da67",m.lineWidth=.55,m.stroke();for(let M=0;M<22;M++){m.rotate(Math.PI/11);for(const y of[76,91,106])m.fillStyle="#aba79e",m.beginPath(),m.arc(y+.45,y-89.4,3.15,0,Math.PI*2),m.fill(),m.fillStyle="#11131a",m.beginPath(),m.arc(y,y-90,2.9,0,Math.PI*2),m.fill()}}));for(const m of[-1,1]){const p=new ye,M=(w,L,T=36)=>{const C=L.map(([z,N])=>new Lt(N,z*m)),I=new Vo(C,T);w===d&&Au(I,m);const k=Dt(p,I,w);k.rotation.z=-Math.PI*.5},y=t.design?.rims[2]??(l?.188:h?.215:.213);M(d,[[-.127,y],[-.128,a-.032],[-.111,a-.008],[-.079,a],[.088,a],[.109,a-.007],[.119,a-.021],[.125,y+.026],[.118,y]],48),M(s,[[.12,y+.009],[.124,y+.014],[.124,y+.022],[.121,y+.026]]),M(s,[[.042,y-.025],[.101,y-.024],[.11,y-.022]]),M(i,[[.105,y-.021],[.104,y-.021],[.127,y-.012],[.128,y-.004],[.121,y+.004],[.094,y+.007]]),M(s,[[.035,0],[.036,y-.017]]),M(i,[[.125,y-.007],[.131,y-.004],[.127,y+.002]]);const _=Dt(p,new xn(y*.805,32),g,.048*m,0,0);_.rotation.y=m*Math.PI/2;const E=t.design?.rims[0]??(l?6:c?-6:h?8:t.gold?-5:5),R=Math.abs(E),A=t.vintage||t.id==="kagero"||t.id==="hakurei",S=["hakurei","kagero","wakaba","raijin","anzu","ibuki"].includes(t.id),x=["guren","reika","hayate","yoimi"].includes(t.id);for(let w=0;w<R;w++)for(const L of E<0?[-1,1]:[0]){const T=w*Math.PI*2/R,C=(I,k)=>{const z=tt(.038,y-.008,I),N=(tt(S?.034:.029,A?.021:x?.032:.022,I)+.012*I**7-.004*Math.sin(I*Math.PI))*(L?x?.58:.51:R>=8?.63:h?.97:1),W=T+L*(x?.218:.149)*I**1.31+(S?.01:c?.024:h?.05:A?.03:.172)*I+(k*2-1)*N/z;return[m*((A?.078:.09)+(.121-(A?.078:.09))*I+.006*Math.sin(k*Math.PI)-(S||x?.0046*Math.exp(-(((k-.5)*8)**2))*Math.sin(I*Math.PI):0)-.008*Math.abs(2*k-1)**5+(S?.003:.01)*Math.sin(I*Math.PI)-.009*I**8),Math.cos(W)*z,Math.sin(W)*z]};at(p,v,6,6,C),(x||S)&&at(p,i,6,2,(I,k)=>_t(C(I,.08+(x?.285:.089)*k),m*.0016));for(const I of[0,1])at(p,s,5,1,(k,z)=>_t(C(k,I),-m*.023*z))}if(M(v,[[.052,.048],[.085,.06],[.101,.056],[.106,.022]],24),M(r,[[.109,0],[.11,.027]],18),M(i,[[.109,.028],[.113,.026],[.112,.023]],18),A&&t.vintage)for(let w=0;w<16;w++){const L=w*Math.PI/8;Dt(p,new Ve(.004,.005,.013,5),v,.123*m,(y-.013)*Math.cos(L),(y-.013)*Math.sin(L)).rotation.z=Math.PI/2}const b=t.vintage||t.hatch?4:5;for(let w=0;w<b;w++){const L=w*2*Math.PI/b;Dt(p,new Ve(.0115,.0115,.009,9),r,.106*m,Math.cos(L)*.041,Math.sin(L)*.041).rotation.z=Math.PI/2,Dt(p,new Ve(.008,.008,.012,6),i,.113*m,Math.cos(L)*.041,Math.sin(L)*.041).rotation.z=Math.PI/2}ii(p);for(const w of[-o,o]){const L=((w<0?.808:l?.795:h?.844:.827)+t.shoulderWidth*(w<0?.73:1.06))*m,T=p.clone();T.position.set(L,a,w);const C=new ye;C.position.copy(T.position),C.scale.z=t.zFactor,T.position.set(0,0,0),C.add(T),n.add(C),u.push(T);const I=w<0?1:-1,k=X(C,f,.056*m,.032,I*y*.593,.031,.129,.074,.018);k.rotation.x=-.278*I,w>0&&k.scale.set(1,.867,.915)}}return u}function t_(n,t,e){const{paint:i,trim:s,light:r}=e,{hatch:a,square:o,low:l,gold:c}=t,h=t.design?.aero;if(h!=="none"){if(h==="race"||h==="deck"||h==="blade"){const d=h==="race",f=t.id==="ibuki",u=f?i:s,v=f?1.153:t.id==="guren"?1.178:d?1.234:h==="deck"?.964:1.038,g=f?.763:d?.888:.766;at(n,u,26,12,(p,M)=>{const y=p*2-1,_=M*2*Math.PI;return[y*g,v+.025*Math.sin(_)+.023*Math.cos(_)+.034*y*y,2.024+(d?.156:.105)*Math.cos(_)-.081*y*y]});for(const p of[-1,1]){const M=f?.735:d?.496:.659;at(n,u,14,9,(y,_)=>{const E=y*2*Math.PI;return[p*(M+(.032+.015*(1-_))*Math.sin(E)+.011*_),tt(.834,v+.023,_),1.874+_*.125+(.105-.041*Math.sin(_*Math.PI))*Math.cos(E)]}),X(n,s,p*M,.901,1.885,.13,.036,.273,.017),d&&(at(n,u,10,10,(y,_)=>{const E=2*Math.PI*y;return[p*(g+.018*Math.sin(E)),v-.066+_*.183,1.953+_*.041+Math.cos(E)*(.166+.036*Math.sin(_*Math.PI))]}),f||(X(n,i,p*(g+.017),v+.039,1.989,.009,.018,.247,.004).rotation.x=-.131))}f&&X(n,r,0,v+.023,2.182,.394,.019,.021);return}if(a){const d=t.roof-1.432,f=t.rear-1.202;for(const u of[-1,1])X(n,s,u*.55,1.38+d,1.32+f,.103,.082,.235,.034);at(n,i,20,12,(u,v)=>{const g=v*Math.PI*2,m=u*2-1;return[m*.708,1.416+d-.041*m*m+.028*Math.sin(g),1.376+f+.145*Math.cos(g)-.054*m*m]}),X(n,r,0,1.401+d,1.524+f,.361,.021,.014)}else if(c||l||h==="lip")at(n,i,30,12,(d,f)=>{const u=d*2-1,v=f*Math.PI*2;return[u*.84,.924+.045*Math.sin(v)+.043*Math.cos(v)-.041*u**4,2.001+.116*Math.cos(v)-.202*u**4]});else{const d=o?1.047:1.063;for(const u of[-1,1])at(n,i,18,9,(v,g)=>{const m=v*Math.PI*2,p=1.831+g*.092,M=.146-.078*Math.sin(Math.PI*g);return[u*(.701+.054*g+.043*Math.sin(m)),tt(.84,d,g),p+M*Math.cos(m)]});const f=(u,v)=>{const g=u*2-1,m=v*Math.PI*2;return[.774*g,d+.028*Math.sin(m)+.024*Math.cos(m)+.027*(1-g*g),2.019-.094*g*g+.121*Math.cos(m)]};at(n,o?s:i,26,14,f);for(const u of[0,1])at(n,i,14,1,(v,g)=>ou(f(u,v),f(u,0),g));X(n,r,0,d+.043,2.14,.351,.017,.014)}}}function e_(n,t,e,i){const{id:s,wheelRadius:r}=e,{paint:a,trim:o,metal:l,smoke:c,black:h}=i,d=s==="altair",f=s==="zenith",u=s==="astra",v=s==="lumen",g=s==="halo",m=e.chassis.wheelbase/2,p=f?2.414:v?2.046:2.256,M=d?-2.384:v?-2.129:-2.279,y=Ot(u?1632511:g?16756279:16724036),_=Ot(14811135),E=d?.49:g?-.091:f?-.343:u?-.247:0,R=u?1.049:d?1.268:f?1.078:1.146,A=u?.45:d?.753:f?.507:.683,S=Pe([[M,.36],[-1.87,.429],[-1.24,.583],[-.576,.672],[.618,.718],[1.268,.777],[p,g?.849:.671]]),x=Pe([[M,.598],[-1.753,.847],[-m,.916],[-.12,u?.518:.768],[.674,.665],[m,.939],[p,.816]]),b=(N,W)=>[x(W)*N,S(W)-.078*N*N-.124*N**8,W];at(t,a,38,59,(N,W)=>b(2*N-1,tt(M,p,W))),X(t,h,0,.174,0,1.358,.192,p-M-.144,.075);const w=(N,W,Y=0)=>{const lt=W-E,ut=Math.max(0,1-(lt/(lt<0?1.27:1.489))**2),ft=N*1.545;return[(A*Math.sqrt(ut)+Y)*Math.sin(ft),S(W)-.121+((R-.596)*ut+Y)*Math.max(0,Math.cos(ft))**(d?.47:.814),W]};at(t,c,42,48,(N,W)=>w(2*N-1,tt(-1.24,1.478,W)+E)),u||at(t,a,24,23,(N,W)=>w((2*N-1)*(f?.391:.584),E+tt(-.236+.164*(2*N-1)**2,.462,W),.009));const L=S(p),T=Pe([[M,.479],[-1.91,.638],[-m,.837],[-.778,.651],[.053,u?.311:d?.694:.518],[.635,.688],[m,.881],[p,L+.034]]),C=Pe([[M,.811],[-1.992,.953],[-m,1.005],[-.521,.939],[.037,u?.836:.906],[m,1.044],[p,.94]]);for(const N of[-1,1]){const W=(K,H)=>{const et=K*Math.PI*.5,ot=u||f?.228:.35;return[N*(C(H)-ot*(1-Math.sin(et))),T(H)-.077*(1-Math.cos(et))-.082*(1-Math.cos(et))**4,H]};at(t,a,24,78,(K,H)=>W(2*K-1,tt(M,p,H))),at(t,o,34,3,(K,H)=>{const et=tt(M,p,K);return _t(W(-1,et),-N*.069*H,-.335*H)});const Y=r+.043,lt=(K,H)=>[N*(C(K)-.026*(1-H)),H,K];for(const[K,H,et]of[[M,-m-Y,0],[-m-Y,-m+Y,-m],[-m+Y,m-Y,0],[m-Y,m+Y,m],[m+Y,p,0]]){const ot=(Et,yt)=>{const kt=tt(K,H,Et),de=et?r+Math.sqrt(Math.max(0,Y*Y-(kt-et)**2)):.096,O=W(1,kt);return[O[0]-N*(et?0:.12)*(1-yt)*(.42+Math.sin(yt*2.9)),tt(de,O[1],yt),kt]};at(t,et||d?a:o,46,9,ot),et?(dt(t,o,44,.011,Et=>ot(Et,0)),at(t,h,44,2,(Et,yt)=>_t(ot(Et,0),-N*.219*yt))):(at(t,a,25,4,(Et,yt)=>_t(ot(Et,yt*.146),N*.037*(1-yt),.01)),dt(t,u?y:l,22,.008,Et=>_t(ot(Et,.059),N*.044)))}at(t,a,32,12,(K,H)=>{const et=tt(-.928,.953-.417*(1-H),K);return[N*(C(et)-(.035+.207*(1-K)*Math.sin(Math.PI*H))*(1-H*.28)),tt(.168,T(et)-.073,H),et]});for(let K=0;K<(u?2:4);K++)dt(t,o,12,.014,H=>lt(.51+K*.063+.138*H,.222+.287*H));dt(t,a,36,u?.016:.025,K=>w(N*(.621+.251*K),E-.104-.892*K,.009)),dt(t,a,33,.036,K=>w(N*(.476+.412*K),E+.433+.571*K,.021)),u||(dt(t,o,13,.017,K=>[N*(.579+.297*K),.682+.187*K,E-.566-.083*K]),X(t,a,N*.921,.86,E-.658,.174,.064,.131,.026));const ut=(K,H)=>[N*(.143+.781*K),.123+H*(.253+.065*K),M+.163*K**3+.07*H];at(t,o,18,6,ut),dt(t,a,25,.038,K=>ut(K,1)),dt(t,o,25,.038,K=>ut(K,0));for(let K=0;K<(g?3:2);K++){const H=et=>_t(W(tt(-.642,.676,et),M+.072+.072*K+.158*et),0,.012);dt(t,h,14,.032,H),dt(t,_,14,.013,et=>_t(H(et),0,.021,-.015))}Ye(t,8972287,N*.702,.542,M-.017,.901,.226,.591);for(let K=0;K<5;K++)dt(t,o,11,.013,H=>_t(W(tt(-.534,.24,H),-m-.141+K*.07),0,.006));const ft=(K,H)=>[N*K*.947,.122+H*(L-.117-.056*K**7),p-.016*K+.013*Math.sin(H*Math.PI)];at(t,o,24,8,ft),at(t,h,21,6,(K,H)=>_t(ft(K*.91,.083+H*.578),0,0,.008)),dt(t,a,24,.036,K=>ft(K,1));for(let K=0;K<6;K++){const H=N*(.089+K*.151);X(t,o,H,.233,p+.011,.018,.272,.242).rotation.x=.212}const Ct=(K,H)=>{const et=tt(u?.022:d?.273:f?.169:.358,.943,K),ot=g?.071*Math.sin(K*Math.PI*2):d?.06*K:f?.133*Math.abs(K-.58):u?.1*K**6:-.041*K;return[N*et,L-.127+ot-H*.047,p+.056-.022*K]};for(let K=0;K<(v?3:d?2:1);K++)dt(t,h,21,.033,H=>Ct(H,K)),dt(t,i.light,21,.019,H=>_t(Ct(H,K),0,0,.022)),dt(t,Ot(16757908),20,.006,H=>_t(Ct(H,K),0,0,.039));if((u||f)&&dt(t,i.light,13,.016,K=>[N*(.949-.114*K),L-.027-.378*K,p+.048]),Ye(t,16716043,N*.65,L-.112,p+.157,.912,.382,.617),f||v||u){const K=f?1.114:u?.867:.963;X(t,o,N*.59,(L+K)/2,p-.183,.035,K-L+.024,.126).rotation.x=.278,X(t,a,N*.485,K,p-.149,.974,.036,.226,.015).rotation.x=-.093,X(t,o,N*.97,K+.027,p-.138,.024,.148,.297,.009)}else dt(t,a,25,.048,K=>[N*K*.937,L+.036*K*K,p-.027]);for(const K of d||f?[-.062,.062]:[0]){const H=[N*(u?.101:g?.709:.528)+K,u?.463:.324,p+.068];Dt(t,new Ve(.061,.061,.157,20),l,...H).rotation.x=Math.PI/2,Dt(t,new xn(.051,20),h,H[0],H[1],H[2]+.08)}}for(let N=0;N<10;N++)X(t,o,0,.281+N*.022,p+.019,.696,.014,.035);const I=Ot(16777215,ge(512,80,N=>{N.fillStyle="#0a0e16",N.fillRect(0,0,512,80),N.fillStyle="#e7f7ff",N.font="italic bold 64px Arial",N.textAlign="center",N.fillText(e.name,256,65,484)}));return Ne(t,I,0,u?.302:.395,p+.045,.436,.076),{wheels:Pu(n,{id:s,design:{rims:[g?-5:d?12:u?6:f?-8:5,u?3556180:g?12882760:11515841,.257]},wb:m,wheelR:r,shoulderWidth:.035,low:!0,square:!1,hatch:!1,vintage:!1,gold:!1,zFactor:1},i),pipes:{x:u?.101:g?.709:.528,y:u?.463:.324,twin:!0,z:p+.253},indicators:[]}}function n_(n,t,e,i,s){const{paint:r,black:a,metal:o,trim:l}=t,c=e==="t35",h=e==="s76",d=e==="blitzen",f=e==="blower",u=f||e==="ssk",v=Ot(u?7618600:3743259),g=Ot(16772031),m=o,p=u?-2.036:c?-1.754:-1.889,M=u?1.935:c?2.02:2.23,y=h?1.301:c?.877:f?1.212:d?1.047:1.083,_=u?.647:c?.464:.517,E=Pe([[p,.333],[-.483,.404],[-.014,_],[.933,_],[M-.23,u?.529:.242],[M,u?.503:.045]]),R=Pe([[p,y],[-.42,y+.019],[.012,u?1.056:.982],[.798,u?.885:.837],[1.139,.962],[M,u?.869:.642]]),A=(x,b)=>[E(x)*Math.sin(b),.285+(R(x)-.285)*Math.max(0,Math.cos(b))**(h?.32:c?.62:.482),x];for(const[x,b,w]of[[p,.006,0],[.006,.953,1],[.953,M,0]])for(const L of[-1,1])at(n,r,16,32,(T,C)=>A(tt(x,b,C),L*tt(w?1.059:0,Math.PI/2,T))),w&&dt(n,v,16,.022,T=>A(tt(x,b,T),L*1.059));X(n,l,0,.266,.022,_*1.83,.118,3.37,.032);for(const[x,b]of[[p,y],[.007,.963],[.948,.886],[M,R(M)]])at(n,x===p||x===M?r:l,28,3,(w,L)=>{const T=A(x,Math.PI*(w-.5));return[T[0],tt(.285,Math.min(b,T[1]),L),x]});const S=x=>[.31*Math.sin(x),.317+(y-.349)*Math.max(Math.cos(x),0)**(c?.468:.23),p-.061];at(n,a,40,4,(x,b)=>{const w=S(Math.PI*(x-.5));return[w[0],tt(.313,w[1],b),w[2]]}),dt(n,m,44,.032,x=>S(Math.PI*(x-.5)));for(let x=-17;x<=17;x++){const b=S(Math.asin(x*.055))[1]-.316;X(n,m,x*.01705,.317+b/2,p-.068,.004,b,.01)}X(n,m,0,.312,p-.065,.664,.04,.055,.012),X(n,m,0,y+.029,p+.021,.101,.064,.081,.014),X(n,v,0,.519,.536,_*1.56,.174,.657,.044),X(n,v,0,.732,.798,_*1.69,.458,.154,.059).rotation.x=.164;for(let x=-4;x<=4;x++)X(n,v,_*.169*x,.752,.746,_*.159,.413,.081,.034).rotation.x=.164;for(const x of[-1,1]){for(const T of[-s,s]){Dt(n,new Ve(.045,.045,1.536,12),l,0,i,T).rotation.z=Math.PI/2;for(let C=0;C<3;C++)dt(n,o,14,.013,I=>[x*.599,.31+.11*Math.sin(Math.PI*I)+C*.022,T+(.5-I)*.892]);if(u){for(const C of[-1,1])dt(n,o,5,.013,I=>[x*(.437+.333*I),.338+.471*I,T+C*.251*I]);at(n,f?r:l,12,32,(C,I)=>{const k=tt(-.54,3.49,I),z=i+.086+.021*Math.sin(Math.PI*C);return[x*(.593+.278*C),i+z*Math.sin(k),T+z*Math.cos(k)]})}}const b=u?1.299:1.134;!h&&!d&&(X(n,t.window,x*_*.438,1.031+(b-1.031)/2,.017,_*.879,b-1.031,.022).rotation.x=.193,X(n,o,x*_*.438,b,.044,_*.9,.018,.022),X(n,o,x*_*.882,1.031+(b-1.031)/2,.017,.021,b-1.012,.022).rotation.x=.193);for(let T=0;T<21;T++){const C=p+.22+.047*T;dt(n,l,5,.009,I=>{const[k,z,N]=A(C-.053*I,x*(.82+.527*I));return[k+x*.006,z+.005,N]})}for(const T of[p+.124,-.497])dt(n,v,17,.016,C=>A(T,x*C*Math.PI/2));u&&(Dt(n,new Ve(.151,.141,.212,24),o,x*.521,.824,p-.023).rotation.x=Math.PI/2,Dt(n,new xn(.125,24),g,x*.521,.824,p-.131),Ye(n,16768664,x*.521,.824,p-.15,.581,.438,.42),X(n,o,x*.528,.584,p+.016,.024,.473,.025),X(n,r,x*.614,.285,.073,.433,.044,1.92,.022));const w=u?.423:.184,L=M-(u?.009:.116);X(n,o,w*x,.456,L,.104,.118,.171,.034),Dt(n,new Ve(.048,.048,.048,18),t.light,w*x,.456,L+.092).rotation.x=Math.PI/2,Ye(n,16388900,w*x,.455,L+.156,.497,.352,.756)}for(let x=0;x<(c?2:4);x++){const b=-1.026+x*.183;dt(n,m,15,h?.058:.039,w=>[-.321-.323*Math.sin(w*Math.PI/2),tt(y*.77,.331,w*w),b+.292*w*w])}Dt(n,new Ve(.071,.071,2.56,20),m,-.656,.329,.516).rotation.x=Math.PI/2,Dt(n,new xn(.058,20),a,-.656,.329,1.798);for(let x=0;x<19;x++)Dt(n,new Ti(.072,.006,4,16),l,-.656,.329,.046+.043*x);if(u){for(const x of[.291,.345])Dt(n,new Ti(x,.073,8,36),l,0,.766,2.033);Dt(n,new Ti(.241,.026,8,36),o,0,.766,2.061);for(let x=0;x<24;x++)X(n,o,0,.766,2.062,.481,.006,.008).rotation.z=x*Math.PI/24;X(n,v,0,.766,2.11,.082,.841,.02),X(n,o,0,.766,2.121,.128,.084,.03)}else{const x=h?"76":c?"35":"09",b=Ot(16777215,ge(128,128,w=>{w.fillStyle="#efe9d9",w.fillRect(0,0,128,128),w.fillStyle="#171918",w.font="bold 77px Arial",w.textAlign="center",w.fillText(x,64,91)}));for(const w of[-1,1])Dt(n,new xn(.169,32),b,w*(_+.008),.513,.471).rotation.set(0,w*Math.PI*.5,0);dt(n,o,33,.009,w=>A(tt(.958,M,w),0))}if(f){X(n,o,0,.371,-2.19,.572,.238,.337,.044);for(let x=0;x<18;x++)X(n,l,x*.03-.253,.384,-2.361,.009,.186,.012);for(const x of[-1,1])dt(n,o,12,.048,b=>[x*(.196+.267*b),.37+.292*b,-2.251+.417*b*b])}}function i_(n,t){const{paint:e,metal:i,window:s,trim:r,black:a}=t,o=Ot(12596006),l=Pe([[-2.39,.244],[-1.76,.384],[-.461,.47],[.411,.421],[1.013,.453],[1.774,.361],[2.257,.286]]),c=h=>.623+.071*h/2;at(n,e,42,64,(h,d)=>{const f=tt(-2.39,2.257,d),u=l(f),v=2*Math.PI*h;return[u*Math.cos(v),c(f)+u*Math.sin(v)*.922,f]}),Dt(n,new ni(1,36,26),s,0,.922,-.462).scale.set(.373,.456,.796),dt(n,i,48,.014,h=>[.365*Math.cos(2*h*Math.PI),1.012,-.462+.779*Math.sin(2*h*Math.PI)]),X(n,r,0,1.037,-.151,.429,.311,.104,.046);for(const h of[-1,1]){for(const d of[-1.225,1.225]){const f=d+.129;Dt(n,new ni(1,34,18),e,h*.727,.458,f).scale.set(.223,.331,.856),X(n,e,h*.458,.491,f,.65,.118,1.103,.058).rotation.y=h*-.256;const u=f+.776;Dt(n,new Ve(.112,.121,.166,32),i,h*.727,.46,u).rotation.x=Math.PI/2,Dt(n,new xn(.095,32),d>0?t.light:r,h*.727,.46,u+.084),d>0&&Ye(n,16722450,h*.727,.46,u+.142,.739,.56,.84),dt(n,o,26,.014,v=>[h*.727,.458+.33*Math.sin(v*Math.PI),f+.853*Math.cos(v*Math.PI)])}at(n,e,16,5,(d,f)=>[h*tt(.286,1.097,d),.611+.127*d+.058*Math.sin(f*Math.PI),tt(-.074+.619*d,1.319+.015*d,f)]),dt(n,i,23,.016,d=>[h*tt(.286,1.097,d),.611+.127*d,-.074+.619*d]),at(n,e,4,13,(d,f)=>[h*(.048-.039*f)*Math.sin(Math.PI*d),.874+f*.862,tt(.875+f*.957,2.122+.087*f,d)]),at(n,o,8,2,(d,f)=>[h*.022,1.529+.047*f,tt(1.596+.053*f,2.188+.006*f,d)]);for(let d=0;d<12;d++)X(n,r,h*.445,.747,.561+.026*d,.027,.217,.012).rotation.x=-.379}for(const[h,d,f]of[[-2.39,.229,-1],[2.257,.271,1]]){Dt(n,new Ti(d,.026,10,40),i,0,c(h),h),Dt(n,new xn(d,40),a,0,c(h),h);for(let u=0;u<27;u++){const v=u*Math.PI*2/27;X(n,r,.135*Math.cos(v),c(h)+.135*Math.sin(v),h+.009*f,.171,.011,.017).rotation.z=v+.272}Dt(n,new ni(.077,16,10),i,0,c(h),h),f===1&&(Dt(n,new Ti(.213,.014,6,40),o,0,c(h),h+.021),Ye(n,16733978,0,c(h),h+.165,.598,.565,.456))}}function s_(n,t){const{metal:e,paint:i,trim:s,smoke:r,black:a}=t,o=Ot(16772537),l=Ot(16721944);function c(_,E,R,A,S,x,b){const w=Dt(n,new ni(1,24,16),_,E,R,A);return w.scale.set(S,x,b),w}const h=Pe([[-2.19,.277],[-1.42,.351],[-.48,.456],[.125,.657],[.737,.683],[1.33,.609],[1.96,.572],[2.19,.492],[2.32,.296],[2.353,.024]]),d=Pe([[-2.19,.932],[-1.65,.977],[-.076,1.009],[.662,.968],[1.54,.881],[1.913,.749],[2.26,.555],[2.353,.386]]),f=(_,E)=>[h(E)*Math.sin(_),.22+(d(E)-.22)*Math.pow(Math.max(0,Math.cos(_)),.638),E];at(n,i,39,81,(_,E)=>f((_-.5)*Math.PI,tt(-2.19,2.353,E))),at(n,i,32,4,(_,E)=>{const R=f((_-.5)*Math.PI,-2.19);return[R[0]*E,tt(.49,R[1],E),-2.19]}),X(n,a,0,.208,.03,.898,.095,3.88,.039);const u=Pe([[-.27,.974],[-.109,1.205],[.101,1.382],[.35,1.433],[.632,1.435],[1.028,1.331],[1.384,1.127],[1.841,.801],[2.191,.526]]),v=Pe([[-.27,.448],[-.042,.572],[.339,.628],[.779,.625],[1.217,.549],[1.875,.489],[2.191,.332]]),g=(_,E,R=0)=>{const A=_*1.52,S=d(E)-.169;return[(v(E)+R)*Math.sin(A),S+(u(E)-S+R)*Math.max(0,Math.cos(A))**.661,E]};at(n,i,46,52,(_,E)=>g(2*_-1,tt(-.27,2.191,E)));const m=_=>{at(n,r,23,14,_);for(const E of[0,1])dt(n,e,18,.009,R=>_(E,R)),dt(n,e,18,.009,R=>_(R,E))};for(const _ of[-1,1]){m((b,w)=>g(_*(.011+.649*b-.027*b*(2*w-1)**6),tt(-.228+.172*b**2,.058+.15*b**2,w),.011)),m((b,w)=>g(_*(.699+.222*w+.044*(2*b-1)**6*(1-2*w)),tt(.216-.221*w+.039*(1-2*w)**6,.816+.246*w-.066*(1-2*w)**4,b),.011));const E=(b,w)=>g(_*(.258+.175*Math.cos(b)*w),1.393+.215*Math.sin(b)*w-.069*Math.cos(b)*w,.014);at(n,r,35,6,(b,w)=>E(b*Math.PI*2,w)),dt(n,e,34,.011,b=>E(2*Math.PI*b,1));const R=Pe([[-2.29,.396],[-2.19,.666],[-1.95,.834],[-1.55,.903],[-1.22,.846],[-.77,.607],[-.392,.373],[.049,.282],[.502,.329],[.817,.586],[1.136,.808],[1.48,.878],[1.85,.799],[2.138,.568],[2.224,.304]]),A=Pe([[-2.29,.068],[-2.104,.199],[-1.56,.233],[-.94,.207],[-.366,.163],[.334,.144],[1.251,.232],[1.621,.241],[2.098,.22],[2.224,.102]]),S=(b,w)=>[_*(.71+A(w)*Math.sin(b)),.164+(R(w)-.164)*Math.max(0,Math.cos(b))**.696,w];for(const[b,w,L]of[[-2.29,-1.91,0],[-1.91,-1.1,-1.505],[-1.1,2.224,0]])at(n,i,26,L?44:Math.ceil(19*(w-b)),(T,C)=>{const I=tt(b,w,C),k=L?.365+Math.sqrt(Math.max(0,.405**2-(I-L)**2)):.164,z=Math.acos(Math.min(1,((k-.164)/(R(I)-.164))**(1/.696)));return S(tt(-Math.PI/2,z,T),I)});for(const b of[-2.29,2.224])at(n,i,24,3,(w,L)=>{const T=S(Math.PI*(w-.5),b);return[T[0],tt(.17,T[1],L),b]});const x=b=>{const w=-1.505+.405*Math.cos(b*Math.PI),L=.365+.405*Math.sin(b*Math.PI),T=Math.acos(Math.min(1,((L-.164)/(R(w)-.164))**(1/.696)));return S(T,w)};dt(n,e,36,.009,x),at(n,a,36,2,(b,w)=>_t(x(b),-_*.255*w,-.012*w));for(const[b,w]of[[-2.28,-.27],[.628,2.19]])dt(n,i,42,.012,L=>S(0,tt(b,w,L))),dt(n,e,42,.004,L=>_t(S(0,tt(b,w,L)),0,.011));Dt(n,new xn(.405,42),a,_*.594,.365,-1.505).rotation.y=_*Math.PI/2;for(const b of[-1.91,-1.1])at(n,a,3,2,(w,L)=>[_*tt(.526,.923,w),.149+.229*L,b]);dt(n,s,56,.004,b=>{const w=2*Math.PI*b,L=1.454+.416*Math.cos(w),T=.437+.262*Math.sin(w),C=Math.acos(Math.min(1,((T-.164)/(R(L)-.164))**(1/.696)));return _t(S(C,L),_*.004)});for(let b=0;b<25;b++){const w=-1.476+.041*b;dt(n,s,6,.008,L=>_t(f(_*(.648+.603*L),w-.083*L),_*.004,.004))}dt(n,e,28,.01,b=>_t(f(_*.572,tt(-2.18,-.255,b)),_*.005,.004));for(const b of[.056,.94])dt(n,s,14,.005,w=>_t(f(_*tt(.68,1.531,w),b+.081*w),_*.004));X(n,e,.67*_,.759,.859,.034,.026,.132,.012),X(n,e,.718*_,.211,.051,.294,.025,.875,.01),c(e,_*.448,.715,-1.978,.16,.16,.264),c(a,_*.448,.715,-2.121,.15,.15,.081),c(o,_*.448,.715,-2.17,.127,.127,.052),Dt(n,new Ti(.137,.014,8,30),e,_*.448,.715,-2.17);for(let b=-6;b<=6;b++){const w=b*.017,L=Math.sqrt(.122**2-w*w);dt(n,e,8,.0016,T=>[_*.448+w,.715+L*(2*T-1),-2.17-.052*Math.sqrt(1-(w*w+(L*(2*T-1))**2)/.127**2)])}Ye(n,16769706,_*.448,.715,-2.266,.617,.557,.514),c(e,.713*_,.455,2.178,.073,.076,.068),c(l,.713*_,.455,2.223,.056,.058,.048),c(Ot(16750192),.713*_,.455,2.261,.032,.033,.015),Ye(n,16718089,.713*_,.455,2.324,.649,.517,.711),X(n,e,_*.701,.258,2.27,.416,.045,.056,.019),X(n,e,_*.69,.268,-2.32,.491,.042,.061,.019)}const p=_=>[0,(_<-.27||_>2.191?d(_):Math.max(d(_),u(_)))+.004,_],M=_=>.019+.046*Math.exp(-((_-1.59)**2)*2.41);for(const _ of[-1,1])at(n,i,108,3,(E,R)=>{const A=tt(-2.184,2.349,E),S=p(A);return[_*(.012-.007*R),S[1]-.014+R*(M(A)+.014),A]});dt(n,e,108,.006,_=>{const E=tt(-2.184,2.349,_);return _t(p(E),0,M(E))});for(let _=0;_<80;_++){const E=-2.126+.056*_;E>-.25&&E<.1||Dt(n,new Rh(.013),e,0,p(E)[1]+M(E)*.55,E).scale.set(1.37,.71,.71)}const y=_=>[.257*Math.sin(_),.528+.378*Math.cos(_),-2.249];at(n,a,44,3,(_,E)=>{const R=y(2*Math.PI*_);return[R[0]*E,tt(.528,R[1],E),R[2]]}),dt(n,e,48,.024,_=>y(2*_*Math.PI));for(let _=-15;_<=15;_++){const E=_*.016;X(n,e,E,.528,-2.256,.005,.731*Math.sqrt(1-(E/.257)**2),.009)}X(n,e,0,.545,-2.27,.022,.716,.023,.007)}function r_(n,t,e,i,s){const{metal:r,paint:a,trim:o,black:l,smoke:c,window:h}=t,d=Ot(14094631),f=Ot(16774614),u=Ot(15499540),v=o,g=Ot(e?3223610:12340512),m=e?1.126:1.225,p=e?2.055:2.156,M=e?.352:.361,y=Pe(e?[[-p,.664],[-1.877,.82],[-1.173,.886],[-.138,.874],[1.26,.899],[1.949,.874],[p,.804]]:[[-p,.658],[-2.041,.808],[-1.811,.867],[-1.158,.895],[0,.846],[1.21,.912],[2.014,.884],[p,.796]]),_=Pe(e?[[-p,.424],[-1.66,.608],[-1.088,.713],[-.58,.723],[0,.732],[1,.831],[p,.865]]:[[-p,.514],[-1.864,.625],[-1.336,.746],[-.866,.722],[.104,.729],[1.05,.799],[1.72,.829],[p,.816]]),E=T=>_(T)-(e?.092:.099),R=(T,C)=>[y(C)*T,_(C)-.022*T*T-(e?.07:.077)*T**16,C];at(n,a,40,63,(T,C)=>R(T*2-1,tt(-p,p,C))),X(n,l,0,.151,0,1.418,.084,p*1.86,.036);for(const T of[-1,1]){const C=(k,z,N=0)=>[T*(y(k)+N-.223*Math.max(0,E(k)-z)**2),z,k],I=(k,z,N)=>{const W=ut=>N?.311+Math.sqrt(Math.max(0,M**2-(ut-N)**2)):.135+.095*Math.max(0,Math.abs(ut)-1.59),Y=(ut,ft)=>{const Ct=tt(k,z,ut);return C(Ct,tt(W(Ct),E(Ct),ft))},lt=N?50:25;if(at(n,e?v:a,lt,10,Y),N){for(let ut=0;ut<(e?11:3);ut++){const ft=H=>{const et=tt(k,z,H);return C(et,E(et)-ut*(e?.021:.023),.009)},Ct=ut===0?e?d:o:e?a:o;let K=-1;for(let H=0;H<=36;H++){const et=ft((H+.5)/36);if(H<36&&et[1]>W(et[2])+.006)K<0&&(K=H);else if(K>=0){const ot=K;dt(n,Ct,Math.max(2,H-ot),ut===0?.014:e?.007:.01,Et=>ft(tt(ot,H,Et)/36)),K=-1}}}dt(n,a,lt,.014,ut=>_t(Y(ut,0),T*.004)),at(n,l,lt,2,(ut,ft)=>_t(Y(ut,0),-T*.241*ft,-ft*.018));for(const ut of[k,z])dt(n,a,6,.013,ft=>C(ut,.136+.176*ft,.004)),at(n,l,4,1,(ft,Ct)=>_t(C(ut,.133+.178*ft),-T*.212*Ct))}else{for(let ut=0;ut<(e?10:2);ut++)dt(n,e?a:ut?o:l,28,e?.007:.011,Ct=>{const K=tt(k,z,Ct);return C(K,E(K)-.02-ut*(e?.021:.027),.008)});dt(n,e?d:o,30,.014,ut=>{const ft=tt(k,z,ut);return C(ft,E(ft)-.002,.009)}),dt(n,o,23,.018,ut=>_t(Y(ut,0),T*.003))}};if(I(-p,-m-M,0),I(-m-M,-m+M,-m),I(-m+M,m-M,0),I(m-M,m+M,m),I(m+M,p,0),e)for(let k=0;k<6;k++)dt(n,o,13,.008,z=>_t(R(T*(.091+z*.529),-1.862+k*.039+.029*z),0,.005));else{for(const k of[-.789,.487])dt(n,o,12,.005,z=>C(k-.05*Math.sin(Math.PI*z),tt(.165,.65,z),.006));for(let k=0;k<6;k++)dt(n,l,9,.014,z=>C(.531+k*.037+.054*z,.298+.25*z,.006));dt(n,r,6,.013,k=>C(.236+.135*k,.553,.018)),dt(n,o,28,.005,k=>{const z=k*2*Math.PI,N=W=>Math.sign(W)*Math.abs(W)**.31;return _t(R(T*(.696+.154*N(Math.cos(z))),-1.969+.116*N(Math.sin(z))),0,.004)});for(let k=0;k<7;k++)dt(n,o,10,.012,z=>_t(R(T*(.123+.271*z),-1.918+k*.046+.028*z),0,.004));X(n,o,T*.851,.689,-.771,.041,.201,.035,.012).rotation.x=.466,X(n,a,T*.91,.775,-.731,.158,.074,.119,.031),X(n,c,T*.923,.78,-.675,.117,.049,.012,.006)}}X(n,o,0,.732,-.687,1.265,.076,.4,.035);for(const T of[-1,1])X(n,g,T*.328,.824,.153,.418,.292,.103,.046).rotation.x=.271,X(n,g,T*.328,.965,.185,.282,.116,.102,.044);Dt(n,new Ti(.128,.014,6,24),l,.335,.796,-.417).rotation.x=-.297;const A=e?-1.46:-1.317,S=e?1.976:2.055,x=Pe(s?[[A,.711],[-.96,.929],[-.46,1.17],[.162,1.246],[.813,1.246],[1.336,1.119],[S,.81]]:e?[[A,.666],[-1,.827],[-.44,1.06],[.05,1.154],[.427,1.151],[1,.992],[1.56,.885],[S,.832]]:[[A,.689],[-.987,.833],[-.433,1.055],[-.094,1.132],[.35,1.129],[1.083,1.068],[1.69,.97],[S,.81]]),b=Pe(e?[[A,.478],[-1,.686],[-.27,.79],[.461,.777],[1.145,.671],[S,.57]]:[[A,.56],[-.877,.732],[-.012,.796],[.479,.763],[1.42,.692],[S,.649]]),w=(T,C,I=0)=>{const k=_(C)-.05;return[(b(C)+I)*Math.sin(T*1.56),k+(x(C)-k+I)*Math.max(0,Math.cos(T*1.56))**(e?.834:.447),C]};if(at(n,o,32,2,(T,C)=>[tt(-.754,.754,T),.679,tt(-.851,.53,C)]),s)for(const T of[-1,1])at(n,c,27,6,(C,I)=>{const k=tt(-.79+.173*(1-I),.79-.184*(1-I),C);return[T*(y(k)+.015-.027*(1-I)),tt(.273,E(k)-.028,I),k]}),X(n,r,T*.859,.238,0,.054,.033,1.314),X(n,r,T*.353,.921,.789,.418,.356,.166,.066);const L=(T,C,I)=>{at(n,I,42,36,(k,z)=>w(2*k-1,tt(T,C,z)))};L(A,.391,h),L(.391,s?1.032:S,s?h:e?c:a),s&&L(1.032,S,a);for(const T of[-1,1])if(dt(n,l,38,.019,C=>w(T*.892,tt(A,.556,C),.01)),s){at(n,a,18,13,(C,I)=>w(T*C*.71,tt(-.293+.161*C*C,1.074,I),.012));for(const C of[-.17,1.027])dt(n,r,21,.019,I=>w(T*(.701+.249*I),C+(C<0?-.708*I:.392*I),.016));dt(n,r,41,.02,C=>w(T*.701,tt(-.129,1.052,C),.013)),dt(n,r,18,.013,C=>w(T*(.712+.215*C),.28,.016));for(let C=0;C<3;C++)X(n,f,T*(.124+C*.201),.429,-p-.026,.182,.079,.037,.014)}else if(e){dt(n,l,28,.013,C=>w(T*.839*C,.411,.009));for(let C=0;C<7;C++)dt(n,a,22,.014,I=>w(T*tt(.676,.929,I),.621+.089*C+.103*I,.011))}else{at(n,a,34,13,(C,I)=>w(T*.698*C,tt(-.245+.26*C*C,.512,I),.009)),dt(n,o,32,.022,C=>w(T*.719*C,-.252+.271*C*C,.012)),dt(n,o,13,.023,C=>w(T*tt(.716,.901,C),.004-.931*C,.011)),dt(n,a,12,.03,C=>w(T*tt(.651,.972,C),.39-.056*C,.013)),at(n,o,15,12,(C,I)=>w(T*tt(.693,.974,I),tt(.537,1.699-.264*I,C),.008));for(let C=0;C<14;C++)at(n,a,1,8,(I,k)=>w(T*tt(.69,.959,k),.53+(.078*C+.031*I)*(1-.18*k),.021))}if(s){at(n,l,24,14,(T,C)=>w((T-.5)*1.495,1.047+.938*C,.011));for(let T=0;T<5;T++)for(let C=0;C<9;C++)dt(n,r,6,.011,I=>{const k=2*Math.PI*I;return w((C-4)*.148+T%2*.074+.077*Math.sin(k),1.172+T*.169+.107*Math.cos(k),.025)})}else{at(n,o,24,22,(T,C)=>w((T-.5)*(e?1.013:1.176),tt(.538,S-.196,C),.009));for(let T=0;T<13;T++)at(n,e?o:r,24,2,(C,I)=>w((C-.5)*(e?1.026:1.18),.548+(.085*T+.045*I)*(S-.823),.018+.019*I));e||dt(n,a,33,.025,T=>w(0,tt(.489,1.943,T),.035))}for(const T of[-1,1]){const C=T*p;at(n,e?v:a,36,13,(I,k)=>[(2*I-1)*tt(y(C)-.051,y(C),k),tt(.164,R(2*I-1,C)[1],k),C])}X(n,o,0,.275,-p-.009,1.321,.158,.033,.012),X(n,l,0,.264,-p-.028,.696,.103,.026,.008),X(n,l,0,.311,p+.006,1.481,.223,.032,.012);for(let T=-6;T<=6;T++)X(n,o,T*.099,.274,p+.046,.012,.169,.089);for(const T of[-1,1])X(n,f,T*.487,.293,-p-.033,.251,.061,.023,.008),X(n,u,T*.63,.293,-p-.034,.023,.057,.024),Ye(n,16770744,T*.487,.29,-p-.065,.501,.241,.49);if(s){X(n,r,0,.623,p+.024,1.595,.217,.055,.015),X(n,o,0,.631,p+.058,1.544,.177,.035,.009);for(const T of[-1,1])for(let C=0;C<3;C++){const I=T*(.382+C*.147);Dt(n,new Ve(.083,.083,.052,6),r,I,.635,p+.076).rotation.x=Math.PI/2,Dt(n,new xn(.067,6),C===2?u:t.light,I,.635,p+.104),Dt(n,new xn(.032,6),f,I,.635,p+.108)}X(n,r,0,.392,p+.036,1.63,.061,.096,.022)}else if(e){X(n,a,0,.73,p+.008,1.602,.219,.047,.023),X(n,o,0,.596,p+.025,1.576,.144,.053,.019);for(let T=0;T<4;T++){X(n,T===3?f:d,0,.548+T*.031,p+.052,1.51,.018,.009);for(const C of[-1,1])X(n,T===3?u:t.light,C*.565,.548+T*.031,p+.058,.365,.016,.006)}for(let T=0;T<6;T++)X(n,a,0,.692+.022*T,p+.03,1.562,.009,.016);X(n,a,0,.899,1.963,1.605,.042,.189,.016).rotation.x=-.061;for(const T of[-1,1])X(n,o,T*.657,.848,1.926,.066,.077,.153)}else{X(n,o,0,.606,p+.007,1.547,.432,.03,.014),X(n,o,0,.651,p+.021,1.284,.298,.018,.009),X(n,d,0,.554,p+.032,1.276,.105,.021,.009);for(let T=0;T<7;T++)X(n,l,0,.646+.022*T,p+.036,1.205,.014,.013);i.push(Ot(16722454),Ot(6566156),Ot(409385));for(const T of[-1,1]){X(n,r,.739*T,.609,p+.023,.171,.446,.068,.019),X(n,l,.739*T,.609,p+.056,.142,.419,.033,.01);for(let C=0;C<9;C++){const I=i[Math.floor(C/3)];X(n,I,.739*T,.436+.043*C,p+.073,.121,.036,.014,.005)}}}}function a_(n){return n.chassis.wheelbase/2}function Nd(n,t,e){const i=t.year<1935,s=t.year<=1935,r=t.id==="hpx",a=t.wheelRadius,o=s?.085:.113,l=s?.253:r?.213:.19,c=Lu(),h=Ot(10977349),d=t.id==="aerolithe"?-.054:0,f=[d-t.chassis.wheelbase/2,d+t.chassis.wheelbase/2],u=[];for(const v of[-1,1]){const g=new ye,m=(p,M)=>{const y=M.map(([E,R])=>new Lt(R,v*E)),_=new Vo(y,40);p===c&&Au(_,v),Dt(g,_,p).rotation.z=-Math.PI*.5};if(m(c,[[-o,l],[-o,a-.035],[-o*.86,a-.009],[-o*.62,a],[o*.62,a],[o*.86,a-.01],[o,a-.044],[o+.002,l+.012],[o-.008,l]]),m(e.trim,[[o-.005,a-.067],[o+.004,a-.065],[o+.004,l+.025],[o-.005,l+.022]]),m(e.metal,[[0,.031],[.006,.08],[.013,l-.046],[o-.015,l-.019],[o,l-.012],[o,l],[o-.017,l+.002]]),m(e.black,[[.019,0],[.019,l-.021]]),r){m(e.paint,[[o+.005,.03],[o+.006,.12],[o,l-.017],[o-.018,l-.018]]);for(let p=0;p<24;p++){const M=p*Math.PI/12;X(g,e.trim,v*(o+.005),.161*Math.cos(M),.161*Math.sin(M),.004,.036,.015).rotation.x=M+.2}}else{const p=s&&(!i||t.year>1924),M=p?30:i&&t.id!=="t35"?12:8;for(let y=0;y<M;y++){const _=2*Math.PI*y/M;if(p)for(const E of[-1,1])dt(g,e.metal,2,.0031,R=>[v*tt(.068+.019*E,.046,R),tt(.045*Math.cos(_+.9*E),.237*Math.cos(_),R),tt(.045*Math.sin(_+.9*E),.237*Math.sin(_),R)]);else{const E=Math.cos(_),R=Math.sin(_);X(g,i?e.paint:h,(i?.046:.073)*v,.109*E,.109*R,.06,i?.234:.159,i?.029:.039,.009).rotation.x=_,i||(X(g,e.metal,.104*v,.102*E,.102*R,.003,.147,.012).rotation.x=_)}}}if(m(e.metal,[[o-.04,.054],[o,.05],[o+.019,.035],[o+.022,0]]),s)for(let p=0;p<2;p++)X(g,e.metal,v*(o+.018),0,0,.02,.018,.134,.008).rotation.x=p*Math.PI/2+.24;ii(g);for(const p of f){const M=new ye,y=g.clone();M.position.set(v*(s?.733:r?.743:.759),a,p),n.add(M),M.add(y),u.push(y)}}return u}function o_(n,t,e,i){const s=e.id==="aerolithe",r=e.id==="hpx";if(e.year<1935||e.id==="firebird"){const u=e.id==="firebird";return u?i_(t,i):n_(t,i,e.id,e.wheelRadius,a_(e)),{wheels:Nd(n,e,i),pipes:{x:u?0:-.656,y:u?.702:.329,twin:!1,z:u?2.41:1.942},indicators:[]}}const a=Ot(16777215,ge(512,128,u=>{u.fillStyle="#101623",u.fillRect(0,0,512,128),u.fillStyle="#eceee9",u.textAlign="center",u.font=s?"italic bold 79px Georgia":"italic 800 92px Arial",u.fillText(e.name,256,94,454)})),o=[];s?s_(t,i):r_(t,i,r,o,e.id==="marzal");const[l,c,h]=s?[.377,2.374,.432]:r?[.411,2.083,.464]:e.id==="marzal"?[.625,2.24,.447]:[.552,2.21,.414];X(t,i.metal,0,l,c,h+.014,h*.25+.012,.026,.009),Ne(t,a,0,l,c+.015,h,h*.25);const d=s?.39:r?.477:.572,f=s?.24:r?.241:.304;for(const u of[-1,1]){const v=s?2.153:r?2.064:2.228;for(const g of s?[0]:[-.057,.057]){const m=[u*d+g,f,v];Dt(t,new Ve(.049,.049,.29,20),i.metal,...m).rotation.x=Math.PI*.5,Dt(t,new xn(.041,20),i.black,m[0],f,v+.146)}s||Ye(t,16717830,u*(r?.557:.726),r?.641:.621,r?2.197:2.31,.968,.332,.412)}return{wheels:Nd(n,e,i),pipes:{x:d,y:f,twin:!0},indicators:o}}function l_(n){const t=ge(384,192,e=>{const i=e.createLinearGradient(0,0,0,192);i.addColorStop(0,"#90969f"),i.addColorStop(.19,"#fcfff6"),i.addColorStop(1,"#b5c5cb"),e.fillStyle=i,e.fillRect(0,0,384,192),e.strokeStyle="#6f787c",e.lineWidth=3,e.beginPath(),e.roundRect(5,5,374,182,15),e.stroke(),e.textAlign="center",e.fillStyle="#113339",e.font="bold 42px sans-serif",e.fillText(n.drive==="FR"?"品川  330":"横浜  331",192,54),e.font="bold 111px monospace",e.fillText(n.plate,212,164,312),e.font="bold 38px sans-serif",e.fillText("れ",32,142);for(const s of[47,337])e.fillStyle="#444b55",e.beginPath(),e.arc(s,30,9,0,Math.PI*2),e.fill(),e.fillStyle="#d4d6df",e.beginPath(),e.arc(s-2,27,6,0,Math.PI*2),e.fill()});return Ot(16777215,t)}function c_(n){return Ot(16777215,ge(768,256,t=>{const e=t.createLinearGradient(0,0,0,256);["#06050c","#602133","#3a0011","#91000e","#290618","#060512"].forEach((a,o)=>e.addColorStop(o/5,a)),t.fillStyle=e,t.fillRect(0,0,768,256);function i(a,o,l,c,h,d="red"){const f=d==="red"?["#ad000a","#f0000c","#ff1c0a","#ff6b49"]:d==="amber"?["#632b16","#ca5820","#f69330","#ffe660"]:["#494356","#a8a0a5","#c5c6c7","#ffffff"];if(d!=="red"){t.save(),t.beginPath(),t.roundRect(a-l/2,o-c/2,l,c,h),t.clip();const u=t.createLinearGradient(0,o-c*.5,0,o+c*.5);(d==="amber"?["#36160c","#a54b12","#ef8620","#70360d","#3d1a12"]:["#161727","#737981","#e5edf4","#5b626c","#202133"]).forEach((g,m)=>u.addColorStop(m/4,g)),t.fillStyle=u,t.fillRect(a-l/2,o-c/2,l,c);for(let g=0;g<l;g+=9)t.fillStyle="#1612255e",t.fillRect(a-l/2+g,o-c/2,3,c),t.fillStyle="#fff4ac70",t.fillRect(a-l/2+g+3,o-c/2,1.7,c);t.restore();return}for(const[u,v]of[39,23,12,4].entries())t.shadowBlur=v,t.fillStyle=t.shadowColor=f[u],t.beginPath(),t.roundRect(a-l/2+u*3,o-c/2+u*3,l-u*6,c-u*6,h),t.fill();t.shadowBlur=0}const s=kh[n]?.lights;if(s==="box"||s==="slat"||s==="tiles"){const a=s==="box"?2:s==="slat"?1:4;for(let o=0;o<a;o++){const l=553/a;i(52+l*(o+.5),100,l-19,s==="slat"?60:105,9)}i(672,119,103,157,9,"amber"),i(148,199,203,40,8,"white"),i(433,199,317,40,6)}else if(s==="bar"){for(const a of[62,138,205])i(345,a,578,38,9);i(693,111,62,133,6,"amber")}else if(s==="tower"){i(381,51,605,57,8,"amber");for(let a=0;a<3;a++)i(381,106+42*a,615,36,11);i(381,228,574,29,4,"white")}else if(["arrow","arc","blade","matrix","sport"].includes(s)){let a=function(o){t.beginPath();for(const[l,c]of o)t.lineTo(l,c);for(const[l,c]of[[48,"#8c001a"],[30,"#fa0210"],[16,"#ff4a30"],[8,"#fff7c9"]])t.shadowBlur=l*1.48,t.shadowColor="#ff0003",t.strokeStyle=c,t.lineWidth=l,t.stroke();t.shadowBlur=0};if(t.fillStyle="#0b0a16dc",t.fillRect(0,0,768,256),t.lineJoin="round",t.lineCap="round",s==="arrow")for(const o of[0,1])a([[712,49+o*73],[273,49+o*73],[79,94+o*73],[262,135+o*73],[528,135+o*73]]);else if(s==="matrix"){a([[50,64],[626,64],[721,140]]);for(let o=0;o<5;o++)a([[121+o*115,129],[187+o*115,197]])}else if(s==="sport"){a([[15,133],[193,133],[323,52],[716,52]]);for(let o=0;o<3;o++)a([[336+131*o,193],[435+o*131,104]])}else s==="blade"?a([[22,140],[194,140],[446,67],[719,67],[595,170],[267,196]]):(a(Array.from({length:28},(o,l)=>{const c=.49+l*.207;return[407+311*Math.cos(c),128+81*Math.sin(c)]})),i(491,122,243,33,6,"white"))}else if(s==="triple"){for(let a=0;a<3;a++)i(133+241*a,108,186,141,68,a===1?"white":"red");i(373,209,553,34,6,"amber")}else if(s==="round"||s==="oval"||n==="kagero"||n==="homura"){const a=s==="oval"||n==="homura";for(const[o,l,c,h]of a?[[236,127,160,78],[557,119,126,82]]:[[199,125,91,84],[472,122,115,104]]){const d=t.createRadialGradient(o-6,l-4,0,o,l,c*1.24);[[0,"#ffab78"],[.16,"#ff8a51"],[.35,"#ff2418"],[.49,"#b7010e"],[.58,"#ff2327"],[.65,"#ffb293"],[.72,"#ff6754"],[.78,"#ff0716"],[.88,"#870018"],[.95,"#350614"],[1,"#0b0918"]].forEach(([f,u])=>d.addColorStop(+f,String(u))),t.save(),t.translate(o,l),t.scale(1,h/c),t.translate(-o,-l),t.fillStyle=d,t.shadowBlur=36,t.shadowColor="#ff010e",t.beginPath(),t.arc(o,l,c*1.24,0,2*Math.PI),t.fill(),t.shadowBlur=0;for(let f=0;f<44;f++){const u=f*Math.PI/22;t.lineWidth=3,t.strokeStyle="#ffeea657",t.beginPath(),t.moveTo(o+Math.cos(u)*c*.49,l+Math.sin(u)*c*.49),t.lineTo(o+Math.cos(u)*c*.96,l+Math.sin(u)*c*.96),t.stroke()}t.restore()}a||(i(694,85,85,88,16,"amber"),i(694,168,85,55,12,"white"))}else if(n==="hakurei"){for(let a=0;a<3;a++)i(129+a*216,108,183,94,17);i(158,198,196,38,8,"white"),i(643,196,168,41,8,"amber")}else if(n==="wakaba")i(385,47,661,50,16,"amber"),i(385,139,658,90,18),i(408,214,613,37,6,"white");else{for(const a of[68,147])i(350,a,597,47,22);i(697,92,76,115,16,"amber"),i(164,211,205,33,7,"white")}t.fillStyle="#07031542";for(let a=0;a<256;a+=6)t.fillRect(0,a,768,2);for(let a=0;a<768;a+=8)t.fillRect(a,0,1.5,256);const r=t.createLinearGradient(0,0,0,256);for(const[a,o]of[[0,"#040711ad"],[.091,"#ffffff3a"],[.22,"#dbe7ff03"],[.62,"#23000b08"],[1,"#0c020984"]])r.addColorStop(a,o);t.fillStyle=r,t.fillRect(0,0,768,256),t.fillStyle="#ffdccc5e",t.fillRect(0,19,768,2)}))}function h_(n,t,e,i,s){const{hatch:r,low:a,gold:o,square:l,tail:c,snout:h}=e,{metal:d,trim:f,black:u}=i,v=c_(t.id),g=a||o||e.vintage||e.id==="guren"||e.id==="ibuki"||e.id==="hakurei"?f:i.paint,m=r?.695:l?.704:a?.686:.691,p=e.design?e.design.panel[1]/2:r?.131:a?.086:l?.098:.114,M=e.design?.panel[0]??(r?.656:a?.227:l?.333:.315),y=Ot(16777215,ge(512,128,A=>{A.textAlign="center",A.font="italic bold 64px Arial";const S=t.name.split(" ")[0].split("").join(" ");A.fillStyle="#11141e",A.fillText(S,257,86,488),A.fillStyle="#dae5f4",A.fillText(S,256,80,488)}));y.transparent=!0;const _=z4(e),E=B4();r||at(n,g,44,8,(A,S)=>c((2*A-1)*(e.vintage?.91:1),m+tt(-p,p,S),.003)),!e.vintage&&(a||o)&&dt(n,u,34,.005,A=>c((2*A-1)*.982,m-p,.005));for(const A of[-1,1]){const S=(C,I)=>(k,z)=>{const N=2*z-1,W=2*k-1,Y=tt(M-C,(e.vintage?.931:.984)+C,k)-N*N*(e.vintage?.005:.026)*W,lt=m+(e.modern?.084*k-.032:e.id==="homura"?.055*k-.019:.027*k-.012)*(l?0:1)+N*(p+C*.86)*(1-(l?.035:.186)*W**4);return c(A*Y,lt,I+.009*(1-N*N)*(1-W*W))};at(n,u,16,7,S(.014,.009)),at(n,v,23,9,S(0,.017)),dt(n,f,20,.005,C=>S(.007,.02)(C,1)),e.vintage||dt(n,i.smoke,18,.004,C=>S(.007,.02)(C,0));const x=c(A*(M+.944)*.5,m,.107);Ye(n,16713746,...x,r?.551:.991,.346,.471),Ye(n,16718096,...x,1.11,.062,.209);const b=Vc[e.id],w=(C,I)=>(k,z)=>{const N=tt(b?.[0]??(e.modern?e.touring?.327:.381:l?.298:r?.247:a?.443:.359),e.modern?.967:.946,k)-(.009+(z-.5)**2*.1)*(k*2-1)+(e.modern?.085:a?.039:.014)*(1-z)*(1-k);return h(A*N,(b?.[1]??(e.id==="nagi"?.493:e.modern?.574:l?.606:r?.571:a?.61:.591))+(z-.5)*((b?.[2]??(e.id==="nagi"?.062:e.modern?.104:l?.146:r?.154:a?.091:.125))+C-.048*k**3)+(b?.[3]??(e.vintage?0:e.modern?.103:e.open?.082:.051))*k,I)};at(n,f,12,3,w(.029,.009)),at(n,_,18,6,w(0,.017));const L=w(0,.106)(.396,.52);e.id!=="nagi"&&Ye(n,e.vintage?16767636:10149375,...L,.893,.192,.307),e.modern&&dt(n,f,16,.005,C=>w(0,.021)(C,1));const T=c(.283*A,.391,.01);dt(n,f,9,.004,C=>c(A*(.25+.036*C),.289+.227*C,.006)),Ye(n,12184319,...T,.211,.104,.11)}H4(n,e,i,E);const R=a?-.278:r?.197:0;X(n,f,R,.397,-2.181,.372,.199,.037,.01),Ne(n,s,R,.397,-2.202,.34,.173).rotation.y=Math.PI,at(n,y,10,3,(A,S)=>c((A-.5)*.343,.62+.075*S,.019));for(const A of[-1,1])X(n,d,A*.011,.748,c(0,.748)[2]+.025,.018,.054,.011,.004).rotation.z=A*-.44;return X(n,f,0,.406,2.147,.407,.224,.026,.012),X(n,d,0,.408,2.163,.352,.186,.012,.005),Ne(n,s,0,.408,2.171,.344,.176),X(n,d,0,.528,2.16,.293,.012,.014),W4(n,e,i,E)}function to(n,t){const e=new ye,i=new ye;e.add(i);const s={paint:nr(parseInt(n.color.slice(1),16),t,"paint"),smoke:nr(331291,t,"glass"),backlight:nr(264208,t,"windshield"),window:nr(198410,t,"glass"),trim:nr(1317157,t,"trim"),metal:nr(11976139,t,"metal"),black:Ot(329228),light:Ot(15868710)};for(const I of[s.backlight,s.window])I.transparent=!0,I.depthWrite=!1,I.forceSinglePass=!0;const r=[...ma,...mr].some(I=>I.id===n.id),a=Po.some(I=>I.id===n.id);let o;const c=(()=>{if(a)return e_(e,i,n,s);if(r)return o_(e,i,n,s);const I=Ma[n.id];I&&(s.panels=$4(s.paint,I));const k=Jx(i,n,s),z=Pu(e,k,s);(!I||k.hatch)&&t_(i,k,s),o=l_(n);const N=I?j4(i,k,s,o,n.name):h_(i,n,k,s,o);return Zx(i,k,s),e.scale.set(...k.scale),{wheels:z,pipes:N,sh:k,indicators:[]}})(),h="sh"in c?c.sh:void 0,{wheels:d,pipes:f,indicators:u}=c;ii(i);const v=a?void 0:Mb(i,s,n,h),g=po(n),m=matchMedia("(prefers-reduced-motion: reduce)"),p="z"in f&&typeof f.z=="number"?f.z:2.46,M=[f.x,...f.twin?[-f.x]:[]].map(I=>[Ye(e,16741433,I,f.y,p,.47,.417,0),Ye(e,12443391,I,f.y+.009,p-.07,.25,.254,0)]),y=h?h.touring?.017:h.vintage||h.hatch?.008:h.gt?-.007:0:0,_=new Set;e.traverse(I=>{I instanceof He&&I.material instanceof De&&_.add(I.material)});const E=i.children.filter(I=>I instanceof Ao&&I.position.z>1.4&&I.material.color.r>.8).map(I=>({m:I.material,base:I.material.opacity})),R=Array.from(_,I=>I.uniforms).filter(I=>I.wetness);let A=!1,S=n.stockTire.widthMm,x=n.stockTire.pattern;const b=Array.from(_).filter(I=>I.uniforms.rubber),w=d.map(I=>({mount:I.parent,x:I.parent.position.x})),L=new jx(n);let T,C=0;return{root:e,suspension:L,get bonnet(){if(T)return T;const I=-.36*n.chassis.wheelbase;let k=.79;for(const z of i.children){if(!(z instanceof He))continue;const N=z.geometry.getAttribute("position");for(let W=0;W<N.count;W++){const Y=I-N.getZ(W)*e.scale.z;Y<.105||Math.abs(N.getX(W)*e.scale.x)>.77||(k=Math.max(k,N.getY(W)*e.scale.y+Y*.49))}}return T={y:k+.012+y,z:I}},fitTires(I){const{widthMm:k,pattern:z}=I??n.stockTire;if(z!==x){x=z;for(const W of b)W.uniforms.rubber.value=Cu(z)}if(S===k)return;S=k;const N=k/n.stockTire.widthMm;for(const{mount:W,x:Y}of w)W.scale.x=N,W.position.x=Y+Math.sign(Y)*(1-N)*(n.year<1935?.058:.085)},dispose(){e.removeFromParent();const I=new Set,k=new Set;e.traverse(z=>{z instanceof He&&I.add(z.geometry),(z instanceof He||z instanceof Ao)&&k.add(z.material)}),I.forEach(z=>z.dispose()),k.forEach(z=>{z instanceof Go&&z.map?.dispose(),z.dispose()})},tick(I,k,z,N,W,{cedar:Y,bearing:lt=0,verge:ut=0,night:ft=!1,lamp:Ct,panorama:K=t,scenery:H=0,wetness:et=0,preview:ot=!1,thumbnail:Et=!1,steer:yt=0,lateral:kt=0,brake:de=0,drift:O=0,manual:se=!1,hit:Yt=!1,won:Wt=!1}={}){for(const j of R)j.cedar&&(j.cedar.value=Y??K,j.bearing.value=lt,j.verge.value=ut),j.night.value=ft,Ct&&ft?j.lantern.value.copy(Ct):j.lantern.value.set(0,0,0),j.braking.value=de,j.wetness.value=et,j.scenery.value=H,j.city.value=K,j.travel.value=I;if(ot!==A&&(A=ot,_.forEach(j=>{j.uniforms.studio.value=ot})),v&&(v.root.visible=!Et,Et||v.update(W,{speed:k,accel:z,steering:yt,lateral:kt,brake:de,drift:O,shifting:N>0,manual:se,preview:ot,hit:Yt,won:Wt,reduced:m.matches||ot&&!g})),u.length){const j=ot||k<.1||z<-.5?0:z>.5?2:1;u.forEach((wt,ht)=>wt.color.setHex(ht===j?[16722454,16755495,4063107][ht]:[6557724,6566156,409385][ht]))}ot?L.reset():L.step(W,I,k,z,kt,N>0,H,m.matches),i.rotation.x=L.pitch,i.rotation.z=L.roll,i.position.y=y+L.lift;for(const j of d)j.rotation.x=-I/n.wheelRadius,j.parent&&j.parent!==e&&j.parent.position.z<0&&(j.parent.rotation.y=ot&&v&&!Et?-v.pose.roadWheel:-uu(yt,O));o&&(ft?o.color.setRGB(.57+.05*de,.58,.54):o.color.setRGB(1,1,1));for(const{m:j,base:wt}of E)j.opacity=ot&&s.panels?0:wt*(1+de*2.45)*(ft?(s.panels?1.58:1.09)+et*.25:1);for(const[j,wt]of M)N>0&&C===0&&k>8?(j.material.opacity=1.55,wt.material.opacity=2):(j.material.opacity*=Math.exp(-W*16),wt.material.opacity*=Math.exp(-W*14));C=N}}}class d_{constructor(){P(this,"camera",new an);P(this,"target",new ai(384,192,{depthBuffer:!0}));P(this,"normal",new B);P(this,"aim",new B);P(this,"hidden",[]);P(this,"matrix",new Ce);P(this,"texture",this.target.texture)}draw(t,e,i,s,r,a,o,l,c,h){const d=this.camera,f=this.normal;f.set(Math.sin(l)*o,1,Math.cos(l)*o).normalize(),d.copy(i),d.position.reflect(f),d.up.set(0,1,0).applyQuaternion(i.quaternion).reflect(f).negate(),i.getWorldDirection(this.aim).reflect(f).add(d.position),d.lookAt(this.aim),d.far=79,d.fov=i.fov+3,d.updateProjectionMatrix(),d.updateMatrixWorld(),this.matrix.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);const u=t.getRenderTarget(),v=e.background;for(const g of e.children)g.visible&&g!==r&&(!h||g!==a)&&(this.hidden.push(g),g.visible=!1);for(const g of r.children)g.visible&&Math.abs(g.userData.mid-c)>132&&(this.hidden.push(g),g.visible=!1);e.background=null,s.visible=!1;try{t.setRenderTarget(this.target),t.render(e,d)}finally{t.setRenderTarget(u),e.background=v,s.visible=!0;for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}class f_{constructor(t,e){P(this,"map",new wr().load("./midnight.webp"));P(this,"uniforms");P(this,"layer");P(this,"forward",new B);this.map.colorSpace=rn,this.map.wrapS=So,this.uniforms={valley:{value:this.map},grain:{value:e},heading:{value:0},lens:{value:new Lt},weather:{value:0},hour:{value:0}};const i=new De({depthWrite:!1,uniforms:this.uniforms,vertexShader:`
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
        }`});this.layer=new He(new Yi(2,2),i),this.layer.frustumCulled=!1,this.layer.renderOrder=99,t.add(this.layer)}update(t,e,i,s,r){if(this.layer.visible=t,!t)return;e.getWorldDirection(this.forward);const a=Math.tan(wi.degToRad(e.fov*.5)),o=this.uniforms,l=Math.min(1.87,1.42*a/.51);o.lens.value.set(l*e.aspect/6,l),o.heading.value=i+Math.atan2(this.forward.x,-this.forward.z),o.weather.value=s,o.hour.value=r}}const{clamp:Br,damp:eo,smoothstep:Fd,degToRad:u_}=wi;class p_{constructor(){P(this,"load",0);P(this,"thrust",0);P(this,"chaseYaw",0);P(this,"speed",0);P(this,"lastTime",0);P(this,"lastRun");P(this,"impact",0);P(this,"hitCount",0);P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"camera",new an(52,1,.09,260));P(this,"elapsed",0)}get lateral(){return this.load}follow(t,e,i){const s=t.car,r=this.reduced.matches,a=e==="bonnet"||e==="cockpit",o=this.lastRun!==t||t.time<this.lastTime;if(this.elapsed=o?i:Br(t.time-this.lastTime,0,.16),this.lastRun=t,this.lastTime=t.time,o||t.phase!=="running"||r)this.load=this.thrust=this.impact=this.chaseYaw=0,this.hitCount=t.hits,this.speed=r?0:s.speed;else if(this.elapsed>0){const l=this.elapsed;this.load=eo(this.load,Br(t.lateral/9.81,-1,1),6.4,l),this.thrust=eo(this.thrust,Br(s.accel/9.81,-1,1),6.1,l),this.speed=eo(this.speed,s.speed,5,l);const c=Br(.68*t.headingError-.078*this.load+t.driftAngle*.21,-.29,.29);this.chaseYaw=eo(this.chaseYaw,c,8.45,l),this.impact*=Math.exp(-14*l),t.hits>this.hitCount&&(this.impact=Math.sign(t.offset)*Math.min(1,s.speed/19)),this.hitCount=t.hits}return a?t.headingError+t.driftAngle:r?t.headingError*.75:this.chaseYaw}place(t,e,i,s,r){const a=this.camera,o=a.aspect=innerWidth/innerHeight,l=Math.max(0,1-o),c=t.direction==="rally",h=i==="wide",d=Fd(this.speed,3,54),f=Math.atan(s),u=e.suspension,v=this.reduced.matches?0:u.lift,g=this.impact;if(a.near=.09,i==="cockpit"){const{seat:m,z:p,near:M}=Tu(t.car.spec,e.bonnet.z),y=this.reduced.matches?0:u.pitch*.68,_=m.eye+v-.028*this.thrust;a.near=M,a.fov=53+4.4*d+23*l;const E=p+.041*this.thrust;a.position.set(m.side-.048*this.load,_*Math.cos(f)-E*Math.sin(f),E*Math.cos(f)+_*Math.sin(f)),a.rotation.set(f-.152+l*.085+y-.011*this.thrust+g*.016,-.045*this.load,.023*this.load+g*.017,"YXZ")}else if(i==="bonnet"){const m=e.bonnet,p=this.reduced.matches?0:u.pitch,M=m.y-m.z*p+v+Math.abs(g)*.018;a.fov=60+5*d+13*l,a.position.set(-.016*this.load,M+m.z*s,m.z-M*s),a.rotation.set(f-.128+p*.6+g*.009,0,this.load*.016,"YXZ")}else{const m=Math.sign(t.offset)*Fd(Math.abs(t.offset),c?4:2.28,c?5.6:3.9),p=(h?2.69:1.93)+(c?.09:0)+.145*Math.abs(this.load)-this.thrust*.082+v*.56+Math.abs(g)*.074,M=(h?7.13:5.97)+(c?.22:0)+l*4.48+this.thrust*.21+d*.16;a.fov=(h?51:48.5)+d*8.4+l*28;const y=Math.tan(u_(a.fov*.5)),_=-this.load*.335-m*1.05+g*.078,E=p-s*M,R=f-Math.atan2(p-.085,M-2.08)+Math.atan((h?.54:.575)*y)+Br(r-s,-.08,.08)*.6+this.thrust*.014+Math.abs(g)*.008,A=this.load*.39+m*1.28;a.position.set(_,E,M),a.rotation.set(R,-Math.atan2(A-_,M+8),this.load*.018+g*.015,"YXZ")}a.updateProjectionMatrix()}}const m_=[0,0,192,192],g_=[0,208,512,112],Yc=[208,0,64,192],Zc=[287,0,40,192],v_=[343,0,64,84],b_=[424,0,24,24],bo=[462,0,32,24],Iu=[462,46,32,24],jc=n=>[n%4*128,320+Math.floor(n/4)*48,128,48];function x_(){return ge(512,512,n=>{let t=7851;const e=()=>(t=Math.imul(t,48271)>>>0)/4294967296,i=(l,[c,h,d,f])=>{n.fillStyle=l,n.fillRect(c,h,d,f)},s=([l,c,h,d],f)=>{const u=n.createLinearGradient(l,c,l+h,c);f.forEach((v,g)=>u.addColorStop(g/(f.length-1),v)),n.fillStyle=u,n.fillRect(l,c,h,d)},r=(l,c,h,d)=>{n.fillStyle=d,n.beginPath(),n.arc(l,c,h,0,2*Math.PI),n.fill()},a=(l,c)=>{n.strokeStyle=c,n.beginPath();for(let h=0;h<l.length;h+=2)n.lineTo(l[h],l[h+1]);n.stroke()};i("#30374c",[416,0,40,40]),i("#52627e",bo),i("#d0d5cb",Iu),s(Yc,["#36435b","#a8b1bd","#697388","#49516a","#242d43"]),s(Zc,["#a4240b","#ff9f4e","#ff430f","#9a2713"]);for(let l=2;l<192;l+=9)i("#0812251e",[208,l,64,1]);for(let l=162;l<190;l+=12)i("#202636",[208,l,64,6]),i("#ffb739",[208,l+6,64,6]);r(96,96,95,"#682408"),r(96,96,92,"#ff5016"),r(96,94,86,"#ffb654"),r(96,96,84,"#161c28"),n.save(),n.beginPath(),n.arc(96,96,79,0,2*Math.PI),n.clip(),s([16,16,160,160],["#344469","#abcbde","#48607b"]),n.fillStyle="#101e30",n.fillRect(8,83,176,96);for(let l=0;l<180;l++){const c=e()*192;n.fillStyle=l%2?"#273e43":"#15202f",n.fillRect(c,80-Math.abs(74-c)*.36-e()*17,5,68)}n.lineWidth=62,a([68,112,116,128,190,173],"#48516b"),n.lineWidth=4,a([5,146,63,123,88,116,70,104,60,94],"#bdcbce"),n.lineWidth=3,a([58,89,84,102,133,114,192,153],"#deb364"),n.lineWidth=6,a([54,41,83,35,143,51],"#f3fafec2"),n.restore();const o=n.createLinearGradient(0,215,0,320);o.addColorStop(0,"#a49976"),o.addColorStop(.46,"#55623f"),o.addColorStop(1,"#18202a");for(let l=0;l<1300;l++){const c=512*e(),h=318-e()*16,d=Math.sin(Math.PI*c/512)*(.78+.22*Math.sin(c*.067));n.strokeStyle=l%4===0?"#354331":o,n.lineWidth=.6+2*e(),n.beginPath(),n.moveTo(c,320),n.quadraticCurveTo(c-6,h-21,c+54*(e()-.5),h-(29+68*e())*d),n.stroke()}r(375,38,31,"#19243a"),r(375,38,27,"#a1a7af"),r(375,38,23,"#ff8428"),r(375,38,17,"#ffda78"),r(375,38,10,"#fff6ce");for(let l=0;l<16;l++){const c=jc(l),[h,d]=c;i("#17252d",c),i("#ccd8d9",[h+3,d+3,122,42]),i("#045953",[h+6,d+6,116,36]),n.fillStyle="#eefaff",n.textAlign="center",n.font="bold 33px Arial",n.fillText((l*.1).toFixed(1),h+48,d+36),n.font="bold 19px Arial",n.fillText("km",h+96,d+35)}})}function __(n){const t=Ot(16777215,x_());return t.alphaTest=.44,t.customProgramCacheKey=()=>"hill-furniture",t.onBeforeCompile=e=>{e.uniforms.night=n.uniforms.night,e.uniforms.axis=n.uniforms.axis,e.uniforms.weather=n.uniforms.weather,e.vertexShader=`uniform vec2 axis; uniform float night,weather; varying vec3 light;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec3 pos=(modelMatrix*vec4(transformed,1.)).xyz;
      vec2 car=mat2(axis.x,axis.y,-axis.y,axis.x)*pos.xz;
      float lamp=(1.-smoothstep(.24,.51,abs(car.x)/max(1.,-car.y)))*(1.-smoothstep(22.,54.,-car.y));
      bool sign=uv.y<.375;
      bool stud=uv.x>.66&&uv.x<.8&&uv.y>.83;
      float frost=step(1.5,weather);
      vec3 ambient=mix(vec3(.59,.65,.85),vec3(.099,.14,.24),night);
      light=ambient+vec3(.9,.99,1.)*lamp;
      if(sign)light+=.28+lamp;
      if(stud)light+=vec3(.87,.62,.25)+lamp*vec3(1.88,1.23,.83);
      if(uv.y>.375&&uv.y<.61)light*=.81+frost*2.35;
      if(uv.x<.375 && uv.y>.625)light+=.27;
    `),e.fragmentShader=`varying vec3 light;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(vMapUv.y<.375 && !gl_FrontFacing)diffuseColor.rgb=vec3(.044,.052,.067);
      diffuseColor.rgb*=light;
    `)},(e,i,s)=>{const r=[],a=[],o=[],l=(f,u,v)=>{const g=_n(f,"up");return[g.x+Math.cos(g.heading)*u,g.y+v,g.z+Math.sin(g.heading)*u]},c=([f,u,v,g],m,p,M,y)=>{const _=r.length/3;r.push(...m,...p,...M,...y);const E=(f+1)/512,R=(f+v-1)/512,A=1-(u+1)/512,S=1-(u+g-1)/512;a.push(E,S,R,S,E,A,R,A),o.push(_,_+1,_+2,_+2,_+1,_+3)},h=(f,u,v,g,m,p,M=0)=>{const y=Math.cos(M)*m*.5,_=Math.sin(M)*m*.5;c(f,l(u-_,v-y,g),l(u+_,v+y,g),l(u-_,v-y,g+p),l(u+_,v+y,g+p))};for(let f=i;f<s;f+=2){const u=_n(f,"up").k;if((f-18)%40===0){h(Yc,f,5.75,-.15,.234,10.8),h(Yc,f,5.75,-.15,.234,10.8,Math.PI/2),h(bo,f,5.75,10.16,1.95,.112);for(const g of[-.78,.78]){h(Iu,f,5.75+g,10.25,.123,.23);const m=l(f,5.75+g,10.45),p=l(f+40,5.75+g,10.45),M=(y,_)=>[m[0]+y*(p[0]-m[0]),m[1]+y*(p[1]-m[1])-.87*4*y*(1-y)+_,m[2]+y*(p[2]-m[2])];for(let y=0;y<6;y++){const _=y/6,E=(y+1)/6;c(b_,M(_,0),M(E,0),M(_,.044),M(E,.044))}}}if(f>0&&f<Wi&&f%100===0&&(h(bo,f,-5.45,.1,.082,.98),h(jc(f/100),f,-5.45,1.08,.74,.28),h(bo,f,5.45,.1,.082,.98),h(jc(f/100),f,5.45,1.08,-.74,.28)),Math.abs(u)>.009&&(f-14)%76===0){const v=Math.sign(u),g=5.56*v;h(Zc,f,g,-.1,.094,2.19),h(Zc,f,g,-.1,.094,2.19,Math.PI*.5),h(m_,f,g,2.06,.891,.891,-.32*v)}for(const v of[-1,1]){const g=v*5.62;if(f%8===0&&h(v_,f,v*5.3,.772,.148,.192,-.15*v),f%4===0&&Math.cos(f*.224+v*1.6)<.67){const m=.28+1.14*(.5+.5*Math.cos(f*.562+v*1.36)),p=-.15;c(g_,l(f,g,p),l(f+4.12,g,p),l(f,g-v*.147,m),l(f+4.12,g+v*.284,m*.87))}}}const d=new Se;d.setAttribute("position",new Qt(r,3)),d.setAttribute("uv",new Qt(a,2)),d.setIndex(o),Dt(e,d,t)}}const or=36;function M_(n){const t=new Se,e=[],i=[];for(let a=0;a<or;a++)for(const o of[0,2]){const l=a*4+o;i.push(0,a/(or-1),1,a/(or-1)),a&&e.push(l-4,l-3,l,l,l-3,l+1)}t.setIndex(e),t.setAttribute("uv",new Qt(i,2)),t.setAttribute("position",new ln(new Float32Array(or*12),3).setUsage(d0)),t.setAttribute("weight",new ln(new Float32Array(or*4),1).setUsage(d0));const s=new De({uniforms:{grain:{value:n},gravel:{value:!1}},transparent:!0,depthWrite:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`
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
      }`});s.forceSinglePass=!0;const r=new He(t,s);return r.frustumCulled=!1,r}function y_(){const n=[],t=[],e=[];let i=29;const s=()=>(i=i*16807%2147483647)/2147483647;for(let l=0;l<32;l++){const c=4*l,h=[s(),s(),s(),s()];n.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);for(let d=0;d<4;d++)t.push(...h);e.push(c,c+1,c+2,c+2,c+1,c+3)}const r=new Se;r.setIndex(e),r.setAttribute("position",new Qt(n,3)),r.setAttribute("seed",new Qt(t,4));const a=new De({transparent:!0,depthWrite:!1,uniforms:{gravel:{value:!1},side:{value:0},age:{value:0},speed:{value:0},grade:{value:0}},vertexShader:`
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
      }`}),o=new He(r,a);return o.frustumCulled=!1,o.renderOrder=5,o}function w_(n){const t=new Float32Array(288);for(let r=0;r<96;r++)t[r*3]=r,t[r*3+1]=r*.75487766%1,t[r*3+2]=r*.56984029%1;const e=new Se;e.setAttribute("position",new ln(t,3));const i=new De({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},grade:{value:0},wet:{value:0},amount:{value:0},front:{value:!1},grain:{value:n},night:{value:!1},brake:{value:0},height:{value:0},load:{value:0}},vertexShader:`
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
      }`}),s=new Sh(e,i);return s.frustumCulled=!1,s}class S_{constructor(t,e){P(this,"marks");P(this,"cloud");P(this,"burst",y_());P(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));P(this,"previousTime",0);P(this,"samples",0);P(this,"last",-1);P(this,"epoch",0);P(this,"amount",0);P(this,"axle",0);this.marks=M_(e),this.cloud=w_(e),this.cloud.onBeforeRender=i=>{this.cloud.material.uniforms.height.value=i.domElement.height*.87},t.add(this.marks,this.cloud,this.burst)}draw(t,e,i,s,r=!1){const a=t.car,o=t.at,l=t.direction==="rally";this.marks.material.uniforms.gravel.value=l;const c=l||t.weather===2,h=Math.max(t.slide,Math.abs(t.driftAngle)*2.25),d=wi.smoothstep(Math.max(a.slip,h),.14,.74),f=wi.smoothstep(a.speed,1,23),u=(c?.22*f:0)+d*(c?.36:t.weather===1?.32:.77);if(t.phase!=="running"||t.progress<this.last){this.last=-1,this.amount=this.samples=0,this.previousTime=0,this.marks.visible=this.cloud.visible=this.burst.visible=!1;return}const v=a.spec.drive==="FF"&&a.slip>.16&&a.slip>h,g=(v?-1:1)*a.spec.chassis.wheelbase*.5;if((g!==this.axle||t.progress-this.last>6)&&(this.samples=0),this.axle=g,t.progress-this.last>.19&&(u>.01||this.samples)){const M=this.marks.geometry.getAttribute("position"),y=this.marks.geometry.getAttribute("weight"),_=(a.spec.tireGeometry??a.spec.stockTire).widthMm*58e-5,E=o.heading+t.headingError+t.driftAngle,R=Math.cos(E),A=Math.sin(E),S=o.x+t.offset*Math.cos(o.heading)-g*A,x=o.z+t.offset*Math.sin(o.heading)+g*R;M.array.copyWithin(12,0),y.array.copyWithin(4,0);for(let b=0;b<4;b++){const w=(b<2?-.765:.765)+(b%2?_:-_),L=g*Math.cos(E-o.heading)-w*Math.sin(E-o.heading);M.setXYZ(b,S+w*R,o.y+.024-L*o.grade,x+w*A),y.setX(b,u)}this.samples=Math.min(or,this.samples+1),u<.01&&!y.array.some(b=>b>.01)&&(this.samples=0),this.last=t.progress,M.needsUpdate=y.needsUpdate=!0,this.marks.geometry.setDrawRange(0,12*Math.max(0,this.samples-1))}if(this.marks.visible=this.samples>1,this.marks.position.copy(e.position),this.marks.rotation.copy(e.rotation),this.reduced.matches){this.cloud.visible=this.burst.visible=!1;return}if(this.burst.visible=t.contact>.56&&a.speed>1.6,this.burst.visible){const M=this.burst.material.uniforms;M.gravel.value=l,M.speed.value=Math.min(1,a.speed/25),M.age.value=.93-t.contact+.048,M.side.value=Math.sign(t.offset),M.grade.value=o.grade,this.burst.rotation.y=i}const m=l?0:Math.min(1,d*.86+(t.weather?.58*f:0));if(s=Math.max(0,Math.min(s,t.time-this.previousTime)),this.previousTime=t.time,this.amount=l?0:wi.damp(this.amount,m,m>this.amount?14:6,s),this.cloud.visible=this.amount>.02,!this.cloud.visible)return;this.epoch+=s*(1.29+Math.min(2.9,a.speed*.072));const p=this.cloud.material.uniforms;p.time.value=this.epoch,p.amount.value=this.amount,p.grade.value=o.grade,p.wet.value=t.weather,p.front.value=v&&t.weather===0,p.brake.value=t.brake,p.night.value=r,p.load.value=wi.clamp(t.lateral/9.81,-1,1),this.cloud.geometry.setDrawRange(0,t.weather?96:40),this.cloud.rotation.y=i}}const Jr="rally",T_=Ih(),Du=`
  uniform float carYaw;
  uniform bool midnight;
  vec2 headlights(vec3 p){
    float cs=cos(carYaw),sn=sin(carYaw);
    return mat2(cs,-sn,-sn,-cs)*p.xz;
  }
`;function E_(){return new De({side:fn,uniforms:{grain:{value:T_},weather:{value:0},midnight:{value:!1},carYaw:{value:0},brake:{value:0},mist:{value:new ie(13211e3)},density:{value:.007}},vertexShader:"varying vec2 vRoad; varying vec3 vWorld; void main(){vRoad=uv; vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D grain;uniform float weather,density;uniform vec3 mist;varying vec2 vRoad;varying vec3 vWorld;
    ${Du}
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
}`})}function Od(n,t,e=!1){const i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-rally-beam-"+Number(e),n.onBeforeCompile=(r,a)=>{i.call(n,r,a),r.uniforms.midnight=t.uniforms.midnight,r.uniforms.carYaw=t.uniforms.carYaw,r.vertexShader=Du+`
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
#include <opaque_fragment>`)}}function zd(n,t,e,i,s,r,a,o){const l=[],c=[],h=[];for(let f=e,u=0;f<=i;f+=2,u++){const v=_n(f,Jr);for(const[g,m]of[[s,r],[a,o]])l.push(v.x+g*Math.cos(v.heading),v.y+m,v.z+g*Math.sin(v.heading)),c.push(g,f);if(u){const g=u*2;h.push(g-2,g-1,g,g-1,g+1,g)}}const d=new Se;d.setAttribute("position",new Qt(l,3)),d.setAttribute("uv",new Qt(c,2)),d.setIndex(h),Dt(n,d,t)}function ku(n){const t=new wr().load(n);return t.colorSpace=rn,t}let Bd;function Uu(){const n=Ot(16777215,Bd??(Bd=ku("./cedar.webp")));return n.alphaTest=.42,n.onBeforeCompile=t=>{t.vertexShader=`attribute float branchX;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + branchX * vec3(modelViewMatrix[0].x, 0., modelViewMatrix[2].x);")},n}function Nu(n,t){const e=n.geometry.getAttribute("uv"),i=n.geometry.getAttribute("position"),s=new Float32Array(i.count),r=Math.sin(n.position.z*17)>0?-1:1;for(let a=0;a<e.count;a++)e.setX(a,(t+.012+e.getX(a)*.976)/3),s[a]=i.getX(a)*r,i.setX(a,0);n.geometry.setAttribute("branchX",new ln(s,1))}function Gd(n){return Ot(16777215,ge(1024,128,t=>{t.fillStyle="#111927",t.fillRect(0,0,1024,128),t.fillStyle="#ffac38",t.fillRect(0,120,1024,8),t.save(),t.transform(1,0,-.24,1,16,0);for(const e of[0,830]){t.fillStyle="#e8f6fb";for(let i=0;i<6;i++)for(let s=0;s<4;s++)(i+s)%2===0&&t.fillRect(e+i*30,30*s,30,30);t.fillStyle="#40e6cc",t.fillRect(e?808:186,0,13,120)}t.font="1000 73px Arial",t.fillStyle="#fff7e8",t.textAlign="center",t.fillText("NIGHT RUN",402,86,348),t.fillStyle="#ffb735",t.fillText(n,702,86,206),t.restore()}))}function R_(){return Ot(16777215,ge(128,96,n=>{n.fillStyle="#15192a",n.fillRect(0,0,128,96),n.fillStyle="#ffbe38",n.fillRect(3,3,122,90),n.fillStyle="#15192a";for(const t of[9,62]){n.beginPath(),n.moveTo(t,9);for(const[e,i]of[[29,9],[58,48],[29,87],[0,87],[28,48]])n.lineTo(t+e,i);n.fill()}}))}function Hd(n){const t=_n(n,Jr);return(e,i,s,r=0)=>(e.position.set(t.x+i*Math.cos(t.heading),t.y+s,t.z+i*Math.sin(t.heading)),e.rotation.y=-t.heading+r,e)}function A_(){const n=Ot(16777215,ge(128,512,t=>{t.fillStyle="#ffb12a",t.beginPath(),t.moveTo(4,4),t.lineTo(64,4),t.quadraticCurveTo(124,4,124,120),t.lineTo(124,425),t.lineTo(4,482),t.fill(),t.fillStyle="#172133",t.save(),t.rotate(-Math.PI/2),t.font="italic 1000 68px Arial",t.textAlign="center",t.fillText("RALLY",-204,86,280),t.restore();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(4,400+e*28),t.lineTo(124,343+e*28),t.lineTo(124,357+e*28),t.lineTo(4,414+e*28),t.fill()}));return n.alphaTest=.55,n}class C_{constructor(){P(this,"road",E_());P(this,"sky",ku("./dusk.webp"));P(this,"trees",Uu());P(this,"dust");P(this,"clock",0);P(this,"cloud",0);P(this,"grass");const t=ge(64,64,i=>{const s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(255,255,255,.65)"),s.addColorStop(.4,"rgba(255,255,255,.24)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64)}),e=new Se;e.setAttribute("position",new Qt(new Float32Array(162),3)),this.dust=new Sh(e,new qf({map:t,size:1.85,transparent:!0,opacity:.48,depthWrite:!1,color:14396546,sizeAttenuation:!0})),this.dust.frustumCulled=!1}build(t){const e=this.road,i=Ot(14075042),s=Ot(13843758),r=Ot(15653827),a=this.trees,o=this.grass=Ot(9008448,ge(128,64,p=>{p.strokeStyle="#b2b478",p.lineWidth=1.65;for(let M=0;M<120;M++){const y=10+M*43%108,_=Math.abs(y-64)*.83;p.beginPath(),p.moveTo(y*.74+16,64),p.quadraticCurveTo(y,53,y+Math.sin(M*2)*13,Math.min(62,_+5+M%23*1.85)),p.stroke()}}));o.alphaTest=.34;const l=R_(),c=A_(),h=Gd("RALLY"),d=Gd("FINISH"),f=Ot(1450033),u=Ot(16759603);for(const p of[a,o,f,i,s,r,c])Od(p,e);for(const p of[l,h,d,u])Od(p,e,!0);let v=48197;const g=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,m=ya(Jr).length-1;for(let p=-100;p<m+100;p+=100){const M=new ye,y=new ye;M.userData.mid=p+50,t.add(M),M.add(y),zd(M,this.road,p,p+100,-6.5,0,6.5,0);for(const _ of[-1,1]){zd(M,e,p,p+100,_*6.5,0,_*32,2.65);const E=_*7.18;for(let R=p;R<p+100;R+=5){const A=Hd(R),S=Kr.some(L=>R>L.start&&R<L.end&&Math.sign(L.k)===-_);if(S||R<55||R>=1740||Math.abs(R-600)<26||Math.abs(R-1200)<26){A(X(y,i,0,0,0,.085,1.05,.085),E,.54),A(X(y,u,0,0,0,.095,.122,.095),E,1.033);const L=_n(R,Jr),T=_n(R+5,Jr),C=T.x-L.x+E*(Math.cos(T.heading)-Math.cos(L.heading)),I=T.z-L.z+E*(Math.sin(T.heading)-Math.sin(L.heading)),k=Ne(y,Math.abs(R/5)%2===1?s:r,0,0,0,Math.hypot(C,T.y-L.y,I)+.018,.115);k.position.set(L.x+E*Math.cos(L.heading)+C/2,(L.y+T.y)/2+.93,L.z+E*Math.sin(L.heading)+I/2),k.rotation.set(0,Math.atan2(-I,C),Math.atan2(T.y-L.y,Math.hypot(C,I)),"YXZ")}if(S&&R%20===0){A(X(y,f,0,0,0,.11,1.12,.11),_*6.93,.56);const L=A(Ne(y,l,0,0,0,1.86,1.36),_*6.93,1.71,-_*.46);L.scale.x=-_,L.translateZ(.065)}[10,20,40,55,585,600,1185,1200,1760,1775,1790].includes(R)&&(A(X(y,f,0,0,0,.065,3.75,.065),E,1.86),A(Ne(y,c,0,0,0,.88,3.52),E+_*.42,2.06,-_*.28));const b=_===1?R<59||Math.sin(.012*R+1.8)>.55:R<32||Math.sin(.017*R-2.9)>.68,w=(L,T,C,I)=>{_<0&&R<82&&(T*=.29+.71*wi.smoothstep(R,45,82));const k=A(Ne(y,a,0,0,0,T*[.51,.64,.69][C],T),_*L,T*.45+.085*(L-6.5),I);Nu(k,C)};if(!b||R>32&&g()<.12){const L=g()<.25?2:g()<.55?1:0,T=(L===2?6.4:9)+g()*6.6,C=10.2+g()*4;w(C,T,L,-_*(.22+g()*.57)),w(16+g()*7,11+g()*10,g()<.54?0:1,-_*.5)}g()<.86&&w(9+g()*6,1.7+g()*3.4,g()<.32?2:1,-_*.64),b&&w(21+g()*7,1.8+g()*2.7,g()<.22?2:1,-_*.6);for(let L=0;L<3;L++){const T=A(Ne(y,o,0,0,0,1.2+g()*1.3,.28+g()*.65),_*(6.95+g()*1.9),.136,-_*g()*1.7);T.translateX(g()-.5),T.translateZ(g()*1.28)}}}for(const _ of[30,1800]){if(_<p||_>=p+100)continue;const E=Hd(_);for(const R of[-1,1]){E(X(y,f,0,0,0,.54,5.1,.65),R*6.7,2.5),E(X(y,u,0,0,0,.65,1.4,.76),R*6.7,.72);for(const A of[1.7,2.1])E(X(y,u,0,0,0,.55,.16,.67),R*6.7,A)}E(X(y,f,0,0,0,14.06,1.73,.49),0,4.99),E(Ne(y,_===30?h:d,0,0,0,13.92,1.67),0,4.99).translateZ(.252)}ii(y)}}update(t,e,i=!1){this.road.uniforms.midnight.value=i,this.clock+=Math.min(e,.1);const s=t.car;this.grass&&this.grass.color.setHex(t.weather===2?14804463:7889983),this.trees.color.setHex([16774634,11253966,12966399][t.weather]);const r=s.speed>4?Math.max(Math.min(.12,s.speed*.004),Math.min(1,Math.abs(t.driftAngle)*3.5+s.slip*.65)):0;if(this.cloud=t.phase==="ready"?0:wi.damp(this.cloud,r,r>this.cloud?16:5,e),this.dust.visible=this.cloud>.02,!this.dust.visible)return;const a=this.dust.material;a.color.setHex(i?t.brake>.2?12546660:[8877445,7761282,11717101][t.weather]:[14921340,10781803,14411492][t.weather]),a.opacity=this.cloud*(t.weather===1?.28:i?.43:.47);const o=this.dust.geometry.getAttribute("position"),l=t.at.grade;for(let c=0;c<o.count;c++){const h=(this.clock*(1.26+Math.min(s.speed,40)*.041)+c*.371)%1,d=c%2?1:-1,f=h*1.72,u=1.36+h*3.32;o.setXYZ(c,d*(.78+f*(.3+c*17%11/11))-t.driftAngle*(1.48+h*4.1),.1+h*(.48+c%7*.13)-l*u,u)}o.needsUpdate=!0}}const Vd=new B(0,1,0),Kc=4543862;function L_(){return new De({side:fn,uniforms:{puddleMap:{value:null},wetProjection:{value:new Ce},showMirror:{value:!1},loop:{value:0},len:{value:Wi},grain:{value:Ih()},weather:{value:0},night:{value:0},brakes:{value:0},axis:{value:new Lt(1,0)},mist:{value:new ie(Kc)},density:{value:.009}},vertexShader:`
      varying vec2 road;
      varying vec3 world;
      void main(){
        road=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D grain, puddleMap;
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
      }`})}function Ii(n,t,e,i,s,r,a,o,l=!1){const c=[],h=[],d=[];for(let u=e;u<=i;u+=2){const v=_n(u,n.userData.dir);for(const[m,p]of[[s,r],[a,o]])c.push(v.x+m*Math.cos(v.heading),v.y+p,v.z+m*Math.sin(v.heading)),h.push(l?p:m,u);const g=u-e;g&&d.push(g-2,g-1,g,g-1,g+1,g)}const f=new Se;f.setAttribute("position",new Qt(c,3)),f.setAttribute("uv",new Qt(h,2)),f.setIndex(d),Dt(n,f,t)}function P_(){return Ot(16777215,ge(256,192,n=>{n.fillStyle="#172239",n.fillRect(0,0,256,192);const t=n.createLinearGradient(0,0,0,192);t.addColorStop(0,"#8396ab"),t.addColorStop(.43,"#fff9d9"),t.addColorStop(1,"#c4b5a1"),n.fillStyle=t,n.fillRect(5,5,246,182),n.fillStyle="#df3219";for(const e of[-22,99]){n.beginPath();for(const[i,s]of[[0,6],[66,6],[153,96],[66,186],[0,186],[87,96]])n.lineTo(i+e,s);n.fill()}}))}function I_(){const n=ge(512,512,t=>{let e=156;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;t.fillStyle="#1d293c",t.fillRect(0,0,512,512);for(let s=0;s<8;s++)for(let r=-1;r<=8;r++){const a=r*64+s%2*32,o=s*64;if(t.fillStyle=["#495568","#435161","#3a4c5d","#3f4853"][(r+s*s+9)%4],t.fillRect(a,o,62,62),t.fillStyle="#8292a9",t.fillRect(a,o,62,2),t.fillStyle="#1f2c40",t.fillRect(a,o+60,62,2),(s*5+r)%3===0){const l=t.createLinearGradient(a,o+31,a,o+65+i()*115);l.addColorStop(0,"#0f211aca"),l.addColorStop(1,"#14261800"),t.fillStyle=l;for(let c=0;c<13;c++)t.fillRect(a+19+i()*19,o+31,1.8,126*i());for(const[c,h]of[[2,"#91a2a9"],[0,"#0c1622"]])t.beginPath(),t.fillStyle=h,t.arc(a+30,o+32+c,5.1,0,2*Math.PI),t.fill()}}for(let s=0;s<170;s++){const r=i()*512,a=137+i()*(44+Math.sin(r*.041)*34);t.fillStyle="#0d191536",t.fillRect(r-7,110,15,a-110);for(let o=110;o<a;o+=4)t.fillStyle=["#313d21b0","#1a2927c0","#65703b90"][Math.floor(i()*3)],t.fillRect(r+13*i()-7,o,3+i()*5,5)}for(let s=0;s<2e4;s++)t.fillStyle=s%2?"#a4baff16":"#0b102730",t.fillRect(i()*512,i()*512,2,i()*7)});return n.wrapS=n.wrapT=Hn,n}function D_(){const n=ge(512,64,t=>{const e=t.createLinearGradient(0,0,0,64),i=["#e0efff","#8391ae","#43516b","#a7b6c9","#657490","#35435d","#20293d","#8797af","#c2d6e3","#6a7f97","#3f4d64","#7184a0","#202835"];i.forEach((s,r)=>e.addColorStop(r/(i.length-1),s)),t.fillStyle=e,t.fillRect(0,0,512,64),t.fillStyle="#0009189a",t.fillRect(0,0,3,64),t.fillStyle="#e7eeffa6",t.fillRect(3,0,1,64);for(const s of[9,21])for(const r of[16,33,48])t.fillStyle="#0f1524",t.fillRect(s-2,r-2,6,6),t.fillStyle="#a8b6ca",t.fillRect(s-2,r-2,5,3)});return n.wrapS=Hn,n}function Wd(n,t,e,i){const{mist:s,density:r,axis:a,night:o,weather:l}=n.uniforms;return new De({uniforms:{surface:{value:t},mist:s,density:r,axis:a,night:o,weather:l},side:fn,vertexShader:n.vertexShader,fragmentShader:`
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
      }`})}function Gr(n,t,e=!1){n.customProgramCacheKey=()=>"pass-reflector-"+Number(e),n.onBeforeCompile=i=>{i.uniforms.axis=t.uniforms.axis,i.uniforms.night=t.uniforms.night,i.vertexShader=`uniform float night; uniform vec2 axis; varying vec3 bounce;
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
 diffuseColor.rgb*=bounce;`)}}function k_(n,t,e,i){const s=i==="up"?__(t):void 0,r=i!=="up",a=ya(i).length-1,o=ge(256,256,S=>{let x=532;const b=()=>(x=Math.imul(x,48271)>>>0)/4294967296;S.fillStyle="#465158",S.fillRect(0,0,256,256);for(let w=0;w<12e3;w++)S.fillStyle=w%2?"#11173150":"#96876c50",S.fillRect(b()*256,b()*256,1+b()*4,1+b()*7)});o.wrapS=o.wrapT=Hn,o.repeat.set(.27,.25);const l=Ot(r?4691572:4742528,o),c=Ot(1581876),h=ge(128,128,S=>{S.strokeStyle="#3e4859",S.lineWidth=1.4,S.beginPath();for(let x=-128;x<=256;x+=12)S.moveTo(x,0),S.lineTo(x+128,128),S.moveTo(x,0),S.lineTo(x-128,128);S.stroke()});h.wrapS=h.wrapT=Hn,h.repeat.set(.51,.51);const d=Ot(10270422,h);d.transparent=!0,d.depthWrite=!1,d.opacity=.55,d.forceSinglePass=!0;const f=Ot(16777215,ge(1024,128,S=>{S.fillStyle="#172341",S.fillRect(0,0,1024,128),S.fillStyle="#25ffdb",S.fillRect(0,113,1024,15),S.font="italic 900 73px Arial",S.textAlign="center",S.fillText("NIGHT RUN    //    RACING",512,83,940)})),u=Ot(16777215,ge(512,256,S=>{S.fillStyle="#13192b",S.fillRect(0,0,512,256);for(let w=0;w<32;w++)for(let L=0;L<14;L++)S.fillStyle=["#bd503d","#8796c3","#405976","#383954","#363d68","#a8b8e5","#303655"][(w*L+L+w*5)%7],S.fillRect(w*16,18*L,14,15);let x=145;const b=()=>(x=Math.imul(48271,x)>>>0)/4294967296;for(let w=0;w<16;w++)for(let L=0;L<43;L++){const T=L*12+2*b(),C=w*16+Math.floor(5*b());b()<.18||(S.fillStyle="#161a2b",S.fillRect(T,C,11,13),S.fillStyle=["#b4a9aa","#7194bf","#273353","#354c64","#813744","#917a43"][Math.floor(b()*6)],S.fillRect(T+1,C+3,8,8),S.fillStyle="#211727",S.fillRect(T+3,C-1,5,5))}S.fillStyle="#211f2d",S.fillRect(241,0,28,256),S.fillStyle="#9b8f90";for(let w=0;w<20;w++)S.fillRect(241,w*13,28,2);S.fillStyle="#fffdef",S.fillRect(0,0,512,6)})),v=Ot(1845045),g=Wd(t,D_(),!1,r),m=Ot(5398647),p=Ot(14282491),M=Ot(16764517),y=P_(),_=Wd(t,I_(),!0,r),E=Ot(16777215,ge(1024,128,S=>{S.fillStyle="#121b2c",S.fillRect(0,0,1024,128),S.fillStyle="#33fbe6",S.fillRect(0,119,1024,9),S.font="italic 900 63px Arial",S.textAlign="center",S.fillText(r?"N I G H T   R U N    /    G P":"N I G H T   R U N    /    1 5 0 0",512,85,542);for(let x=0;x<8;x++)for(let b=0;b<4;b++)(x+b)%2===0&&(S.fillStyle="#e6efff",S.fillRect(x*30,30*b,30,30),S.fillRect(784+x*30,30*b,30,30))}));r||(Gr(y,t,!0),Gr(E,t,!0),Gr(m,t),Gr(l,t),Gr(c,t));let R=433;const A=()=>(R=Math.imul(48271,R)>>>0)/4294967296;for(let S=r?0:-100;S<(r?a:a+100);S+=100){const x=new ye,b=new ye,w=r?Math.min(a,S+100):S+100;x.userData.dir=i,x.userData.mid=S+50,n.add(x),x.add(b),Ii(x,t,S,w,-5.4,0,5.4,0);const L=r?0:Mu(S);for(const T of[-1,1]){const C=T*5.24;if(Ii(x,l,S,w,T*5.3,-.02,T*27,r?-.24:-5.4),r){const I=x.children.length;Ii(x,d,S,w,T*6.24,.2,T*6.38,2.7);const z=x.children[I].geometry.attributes.uv;for(let N=0;N<z.count;N++)z.setXY(N,z.getY(N),N%2*2.5);Ii(x,m,S,w,T*6.38,2.68,T*6.38,2.74),Ii(x,m,S,w,T*6.3,1.25,T*6.3,1.31)}else Ii(x,c,S,w,T*27,-5.4,T*27,-73),T===L&&Ii(x,l,S,w,T*7.4,4.53,T*23,-2.4);Ii(x,g,S,w,C,r?0:.386,C,r?.94:.686,!0),T===L&&Ii(x,_,S,w,T*5.82,0,T*7.4,4.54,!0)}for(let T=S;T<w;T+=2){const C=_n(T,i),I=(k,z,N,W=0)=>(k.position.set(C.x+z*Math.cos(C.heading),C.y+N,C.z+z*Math.sin(C.heading)),k.rotation.y=-C.heading+W,k);for(const k of[-1,1]){if(r&&T%6===0&&(I(X(b,m,0,0,0,.072,2.81,.072),k*6.31,1.41),T%30===0&&I(X(b,p,0,0,0,.15,.11,.14),k*6.31,2.82)),r&&T%10===0&&Math.abs(C.k)<.006&&(I(Ne(b,f,0,0,0,9.94,.91),k*5.16,.49,Math.PI*.5).scale.x=-k),r&&T%20===0&&(T<132||T>a-100||Math.abs(C.k)>.006&&C.k*k<0&&T%120<80)){const z=I(Ne(b,u,0,0,0,19.96,9),k*14,3.52,Math.PI*.5);z.rotation.order="YXZ",z.rotation.x=k*.81,I(X(b,m,0,0,0,6.2,.32,20),k*15,9.6),I(X(b,p,0,0,0,.29,.15,19.72),k*12.04,9.41),I(X(b,v,0,0,0,.29,9.6,.29),k*16,4.8)}if(T%4===0&&(I(X(b,m,0,0,0,.12,.84,.13),k*5.33,.4),r&&T%8===0&&I(X(b,M,0,0,0,.106,.12,.088),k*5.3,.87)),Math.abs(C.k)>.006&&k*C.k<0&&T%12===0&&(r||T%100!==0)&&(I(X(b,m,0,0,0,.078,.66,.08),k*5.31,.86),I(Ne(b,y,0,0,0,1.19,.88),k*5.29,1.63,-k*.59).scale.x=-k),!r&&(k===L||k*C.k>.001||T%6===0)&&(T>70&&T<1430||k===1)){const z=(Y,lt,ut,ft)=>{const Ct=k===L?4.53-(Y-7.4)*.4442307692307692:-.02-(Y-5.3)*.247926267281106,K=I(Ne(b,e,0,0,0,lt*(ut?.68:.58),lt),k*Y,Ct+lt*.425,ft);Nu(K,ut)},N=A()<.16?2:A()<.34?1:0,W=(N===0?7:5)+A()*(N===0?11:6);z(10.7+A()*10.8,W,N,-k*(.26+.73*A())),z(8.1+A()*2.1,1.6+A()*4.4,A()<.25?2:0,-k*(.2+A()*.86))}!r&&(T===0||T===Wi)&&I(X(b,v,0,0,0,.28,5.64,.32),k*5.06,2.82)}if(T===(r?20:0)||!r&&T===Wi){if(r)for(const k of[-1,1])I(X(b,m,0,0,0,.26,5.64,.32),k*5.29,2.82);I(X(b,v,0,0,0,10.8,1.27,.32),0,5.55);for(const k of[-1,1])I(Ne(b,E,0,0,0,10.32,1.22),0,5.55,k>0?0:Math.PI).translateZ(.17)}if((T-8)%32===0){const k=(T-8)%64===0?-1:1;I(X(b,m,0,0,0,.113,7.8,.113),k*5.51,3.9),I(X(b,m,0,0,0,2.25,.092,.12),k*4.42,7.82),I(X(b,M,0,0,0,1.26,.11,.34),k*3.44,7.73);const z=C.x+k*3.44*Math.cos(C.heading),N=C.z+k*3.44*Math.sin(C.heading);Ye(x,16758352,z,C.y+7.63,N,5.72,4.19,.65),Ye(x,16773081,z,C.y+7.65,N,2.33,.38,1)}}ii(b),s?.(x,S,w)}}class U_{constructor(){P(this,"scene",new Ho);P(this,"tracks",new Map);P(this,"track",new ye);P(this,"cameraRig",new p_);P(this,"mirror");P(this,"road",L_());P(this,"wake",new S_(this.scene,this.road.uniforms.grain.value));P(this,"trees",Uu());P(this,"drops",Ru());P(this,"fog",new ua(Kc,.009));P(this,"rally");P(this,"city",new wr().load(fe.venues[1].image));P(this,"midnight",new f_(this.scene,this.road.uniforms.grain.value));P(this,"lamp",new B);P(this,"sky",new wr().load(fe.venues[3].image));this.city.colorSpace=this.sky.colorSpace=rn,this.scene.background=this.sky,this.scene.fog=this.fog,this.scene.add(this.track,this.drops)}draw(t,e,i,s,r=!1,a="chase",o=!0,l){const c=i.direction==="rally";c&&!this.rally&&(this.rally=new C_,this.scene.add(this.rally.dust));const h=c||i.loop?i.direction:"up";this.tracks.get(h)!==this.track&&(this.track.removeFromParent(),this.track=this.tracks.get(h)??new ye,this.tracks.has(h)||(c?this.rally.build(this.track):k_(this.track,this.road,this.trees,h),this.tracks.set(h,this.track)),this.scene.add(this.track));const{root:d}=e,f=i.car,u=i.at,v=u.heading;d.parent!==this.scene&&this.scene.add(d);const g=this.cameraRig.camera,m=u.x+i.offset*Math.cos(v),p=u.z+i.offset*Math.sin(v),M=_n(i.progress+8,i.direction),y=i.driftAngle,_=v+this.cameraRig.follow(i,a,s);this.track.rotation.y=_,this.track.position.set(-m,-u.y,-p).applyAxisAngle(Vd,_);for(const x of this.track.children){const b=Math.abs(x.userData.mid-i.position);x.visible=b<(c?190:292)||i.loop&&i.lapLength-b<292}d.position.set(0,.012,0),d.rotation.set(Math.atan(u.grade),_-v-i.headingError-y,0,"YXZ"),this.wake.draw(i,this.track,d.rotation.y,s,r),e.fitTires(f.spec.tireGeometry);const E=r?this.midnight.map:c?this.rally.sky:i.loop?this.city:this.sky;if(r&&!c){const x=Math.round((i.position-8)/32),b=_n(8+x*32,"up"),w=x%2===0?-3.44:3.44;this.lamp.set(b.x+w*Math.cos(b.heading)-m,b.y-u.y+7.73,b.z+w*Math.sin(b.heading)-p).applyAxisAngle(Vd,_)}e.tick(f.distance,f.speed,f.accel,f.shifting,this.cameraRig.elapsed,{cedar:this.trees.map??void 0,bearing:_,verge:i.offset,night:r,lamp:r&&!c?this.lamp:void 0,steer:i.wheelAngle,wetness:i.weather===1?1:0,scenery:c?3:i.loop?2:1,panorama:E,lateral:i.lateral,brake:i.brake,drift:i.driftAngle,hit:i.contact>.76}),this.cameraRig.place(i,e,a,u.grade,M.grade);const R=i.weather;if(this.scene.background=r?null:E,this.midnight.update(r,g,_,R,i.time),!r&&c?(E.repeat.set(Math.min(.93,.356*g.aspect),1.05),E.offset.set((1-E.repeat.x)*(.74+.25*Math.sin(_)),1-E.repeat.y-.23)):r||(E.repeat.set(Math.min(.89,.44*g.aspect),i.loop?1.79:1.08),E.offset.set((1-E.repeat.x)*(.5+.47*Math.sin(_)),1-E.repeat.y-(i.loop?.12:.11))),this.scene.backgroundIntensity=c?[1,.76,.88][R]:[1,.53,.9][R],this.fog.density=r?[.01,.016,.02][R]:[.009,.012,.015][R],this.fog.color.setHex(r?[1320777,1716562,4940937][R]:c?[11240832,8814214,10790058][R]:[Kc,5531274,10202060][R]),this.rally&&(this.rally.dust.visible=!1,c)){this.rally.update(i,s,r);const x=this.rally.road.uniforms;x.mist.value.copy(this.fog.color),x.density.value=this.fog.density,x.weather.value=R,x.carYaw.value=d.rotation.y,x.brake.value=i.brake}this.trees.color.setHex(r?[1913439,1519698,5796258][R]:[5465754,4018550,10664674][R]);const A=this.road.uniforms,S=this.drops.material.uniforms;A.mist.value.copy(this.fog.color),A.density.value=this.fog.density,A.loop.value=+i.loop,A.len.value=i.lapLength,A.night.value=+r,A.weather.value=R,A.brakes.value=i.brake,A.axis.value.set(Math.cos(d.rotation.y),Math.sin(d.rotation.y)),this.drops.visible=R!==0,S.snow.value=R===2,S.time.value+=s,S.size.value=Math.min(2.1,t.getPixelRatio()*innerHeight/720),S.travel.value=f.distance,S.speed.value=f.speed/50,S.night.value=r,S.turn.value=this.cameraRig.lateral,A.showMirror.value=R===1&&!c&&!i.loop&&o,A.showMirror.value&&(this.mirror??(this.mirror=new d_),this.mirror.draw(t,this.scene,g,this.road,this.track,d,u.grade,_-v,i.position,a!=="bonnet"&&a!=="cockpit"),A.wetProjection.value=this.mirror.matrix,A.puddleMap.value=this.mirror.texture),t.render(this.scene,g),l?.draw(t,this.scene,g,d,f,{dt:i.phase==="ready"?s:this.cameraRig.elapsed,weather:R,night:r,manual:!1,live:i.phase==="running",throttle:i.gas,steering:i.wheelAngle,lateral:i.lateral,brake:i.brake,drift:y,grade:u.grade,hit:i.contact>.76,lamp:r&&!c?Math.exp(-.056*this.lamp.z**2):0,sky:x=>this.midnight.update(r,x,_,R,i.time)},o)}}class N_{constructor(t,e){P(this,"renderer");P(this,"lookup");P(this,"scene",new Ho);P(this,"camera",new an(32,1,.08,90));P(this,"mirror",new an);P(this,"buffer",new ai(768,432));P(this,"ground");P(this,"model");P(this,"thumbnails",new Map(Object.entries(mu)));P(this,"thumbs",new ai(448,218));P(this,"wall",ge(8,512,t=>{const e=t.createLinearGradient(0,0,0,512);for(const[i,s]of[[0,"#091526"],[.12,"#0d1b2b"],[.35,"#112238"],[.43,"#245477"],[.59,"#234869"],[1,"#020614"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,8,512)}));this.renderer=t,this.lookup=e,this.thumbs.texture.colorSpace=rn,this.scene.background=this.wall,this.ground=new He(new Yi(130,130),new De({uniforms:{image:{value:this.buffer.texture},transform:{value:new Ce},tint:{value:new ie},garage:{value:Dh},axle:{value:1.3},halfWidth:{value:.84}},vertexShader:`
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
       }`})),this.ground.rotation.x=-Math.PI/2,this.scene.add(this.ground)}use(t,e,i=0,s=!0){const r=this.lookup(t);this.model&&r!==this.model&&this.scene.remove(this.model.root),this.model=r,r.root.position.set(0,0,0),r.root.rotation.set(0,0,0),r.fitTires(e),r.tick(0,0,0,0,i,{preview:!0,thumbnail:s}),this.scene.add(r.root)}thumbnail(t){const e=this.thumbnails.get(t);if(e)return e;this.use(t);const i=this.camera;i.clearViewOffset();const{width:s,height:r}=this.thumbs;i.aspect=s/r,i.fov=25,i.position.set(-5.98,2.13,3.8),i.lookAt(0,.618,0),i.updateProjectionMatrix(),this.ground.visible=!1,this.scene.background=null;const a=new Uint8Array(s*r*4),o=this.renderer,l=o.getClearColor(new ie).clone(),c=o.getClearAlpha();o.setClearColor(0,0),o.setRenderTarget(this.thumbs),o.render(this.scene,i),o.readRenderTargetPixels(this.thumbs,0,0,s,r,a),o.setRenderTarget(null),o.setClearColor(l,c);const h=document.createElement("canvas");h.width=s,h.height=r;const d=h.getContext("2d"),f=d.createImageData(s,r),u=s*4;for(let g=0;g<r;g++)f.data.set(a.subarray(g*u,(g+1)*u),(r-g-1)*u);d.putImageData(f,0,0);const v=h.toDataURL("image/webp",.88);return this.thumbnails.set(t,v),this.scene.background=this.wall,this.ground.visible=!0,v}draw(t,e,i,s,r){this.use(t.id,t.tireGeometry,s,!1);const a=window.innerWidth,o=window.innerHeight,l=a/o,c=l<1.1,h=this.renderer,d=this.camera,f=Math.min(c?.707:1.33,l*(c?1.135:.832));d.fov=2*Math.atan(.5/(f*1.17))*180/Math.PI;const u=c?.5:.643,v=c?.325:r?.4:.383,g=r?this.model.root.getObjectByName("driver"):void 0,m=g?g.getWorldPosition(new B):new B(0,.671,0);g&&(m.y+=.09,m.z-=.085);const p=c?0:.27+.49*Math.cos(e)**4,M=(g?2.31:8.38-p)+Math.max(0,i-2.225)*.46;d.position.set(m.x-Math.sin(e)*M,g?m.y+.76+(i-2.225)*.62:i,m.z+Math.cos(e)*M),d.lookAt(m),d.setViewOffset(a,o,(.5-u)*a,(.5-v)*o,a,o),d.updateProjectionMatrix();const y=this.mirror;y.copy(d),y.position.y*=-1,y.lookAt(m.x,-m.y,m.z),y.setViewOffset(a,o,(.5-u)*a,(v-.5)*o,a,o),y.updateProjectionMatrix(),y.updateMatrixWorld();const _=this.ground.material.uniforms,E=this.model.root.children.find(R=>R instanceof ye&&R.position.z>0);_.axle.value=(E?.position.z??1.3)*this.model.root.scale.z,_.halfWidth.value=Math.abs(E?.position.x??.836)*this.model.root.scale.x,_.tint.value.set(t.color),_.transform.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),this.ground.visible=!1,h.setRenderTarget(this.buffer),h.render(this.scene,y),h.setRenderTarget(null),this.ground.visible=!0,h.render(this.scene,d)}close(){this.model&&this.scene.remove(this.model.root),this.model=void 0}}function F_(){const n=ge(1024,128,t=>{const e=t.createLinearGradient(0,0,0,128);["#98c4ef","#315688","#15294c","#35517c","#102037","#28416b","#070f1b"].forEach((i,s)=>e.addColorStop(s/6,i)),t.fillStyle=e,t.fillRect(0,0,1024,128);for(let i=0;i<4;i++){const s=i*256;t.fillStyle="#0b1024",t.fillRect(s,0,3,128),t.fillStyle="#587193",t.fillRect(s+3,0,3,128);for(const r of[28,91])t.fillStyle="#111e33",t.fillRect(s+25,r,6,6)}t.fillStyle="#040e1e",t.fillRect(0,17,1024,21),t.shadowBlur=16,t.fillStyle=t.shadowColor="#54bbff",t.fillRect(0,22,1024,6),t.fillStyle="white",t.fillRect(0,23,1024,2);for(let i=16;i<1024;i+=256)t.fillStyle=t.shadowColor="#ff4526",t.fillRect(i,59,72,16),t.fillStyle="#ffefac",t.fillRect(i+5,64,62,5)});return n.wrapS=Hn,n.repeat.x=60,Ot(16777215,n)}function O_(){const n=ge(512,128,e=>{e.strokeStyle="#35487299",e.lineWidth=1;for(let i=-128;i<646;i+=12)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.moveTo(i,0),e.lineTo(i-128,128),e.stroke();e.fillStyle="#13223a",e.fillRect(0,0,512,5),e.fillRect(0,111,512,5),e.fillRect(10,0,6,128),e.fillRect(266,0,6,128)});n.wrapS=Hn,n.repeat.x=90;const t=Ot(16777215,n);return t.transparent=!0,t.depthWrite=!1,t}function rr(n,t,e){return Ot(16777215,ge(1024,160,i=>{i.fillStyle=e,i.fillRect(0,0,1024,160),i.fillStyle=t,i.fillRect(0,0,1024,7),i.fillRect(0,153,1024,7),i.textAlign="center",i.font="italic 900 102px Arial, sans-serif",i.shadowColor=t,i.shadowBlur=17,i.fillText(n,512,118,905),i.shadowBlur=0;for(let s=0;s<3;s++){i.beginPath();let r=24+s*18;i.moveTo(r,133),i.lineTo(r+31,29),i.lineTo(r+42,29),i.lineTo(r+11,133),i.fill()}}))}function z_(n){const t=new ye;n.add(t);const e=Ot(2175313),i=Ot(7835049),s=F_(),r=O_(),a=Ot(15137535),o=Ot(16723535),l=[rr("夜  走  會","#f4fcff","#2b30aa"),rr("AXION    TIRES","#fafcff","#c51a34"),rr("K  A  I  T  O","#56fff2","#061938"),rr("流  星  工  業","#fff3d3","#b5284f")],c=[100,200,300].map(v=>rr(v+" M","#edffff","#086165")),h=[];for(const v of[-1,1]){const g=5.34*v;Ne(t,s,g,.495,-270,600,1.01).rotation.y=-v*Math.PI*.5,Ne(t,r,g+.05*v,1.528,-270,600,1.11).rotation.y=-v*Math.PI*.5;for(const m of[1,1.95])X(t,e,g,m,-270,.135,.065,600);for(let m=0;m<24;m++){const p=-15-m*24;if(X(t,e,g,.8+2.8,p,.123,7.2,.142),X(t,i,g-.068*v,3.6,p,.035,7.2,.08),X(t,e,g-.85*v,7.315,p,1.86,.096,.136).rotation.z=-v*.19,X(t,i,g-1.91*v,7.48,p,.934,.14,.262),X(t,a,g-1.91*v,7.394,p,.881,.051,.254),h.push(new B(g-1.91*v,7.25,p+.08)),m%3!==1&&(Ne(t,l[(m+(v>0?1:0))%4],g-.09*v,1.496,p+6,6.34,.93).rotation.y=-v*Math.PI*.5),m%4===1)for(let M=0;M<4;M++)X(t,o,g-.081*v,1.12,p+2.1+M*1.55,.052,.15,.48)}c.forEach((m,p)=>{Ne(t,m,g-.5*v,2.24,-100*(p+1),2.15,.528),X(t,e,g,1.665,-100*(p+1)-.026,.094,1.61,.086)});for(const m of[-84,-226,-368]){X(t,e,6.46*v,8,m,1.08,16,1.7),X(t,i,6.46*v,8,m+.88,.675,16,.05),X(t,o,6.46*v,16.12,m,.207,.175,.207),X(t,a,6.46*v,8,m+.926,.088,16,.073);for(const p of[-1,1])for(let M=1;M<6;M++){const y=5.8*M,_=12.85-M*.616;X(t,i,6.47*v,_/2+2,m+y*p/2,.07,Math.hypot(_,y),.07).rotation.x=-p*Math.atan2(y,_)}}}for(const v of[-84,-226,-368])X(t,e,0,13.67,v,13,.667,1.12),X(t,i,0,13.51,v+.56,13,.263,.05);for(const v of[-1,1])X(t,e,v*5.1,3,-402,.35,6,.48);Ne(t,rr("F I N I S H","#ffffff","#1444ab"),0,5.9,-402,10.5,1.32),ii(t);const d=ge(128,128,v=>{const g=v.createRadialGradient(64,64,0,64,64,64);for(const[m,p]of[[0,"#ffffff"],[.035,"#ffffff"],[.104,"#c6edffdc"],[.25,"#6baaff55"],[.63,"#559fff14"],[1,"#4e7afb00"]])g.addColorStop(m,p);v.fillStyle=g,v.fillRect(0,0,128,128)}),f=Ot(16777215,d);f.transparent=!0,f.blending=wo,f.depthWrite=!1,f.forceSinglePass=!0;const u=new ye;n.add(u);for(const v of h)Ne(u,f,v.x,v.y,v.z,5.15,4.6),Ne(u,f,v.x,v.y,v.z,8.715,.525);ii(u)}function B_(n){const t=new De({uniforms:{noiseTex:{value:Ih()},reflectionMap:{value:n},surface:{value:0},mist:{value:new ie},mirror:{value:new Ce},cars:{value:new Re}},vertexShader:`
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
      }`}),e=new He(new Yi(11.34,690),t);return e.rotation.x=-Math.PI/2,e.position.z=-290,e}const $l=(n,t,e)=>Math.min(e,Math.max(t,n)),ns=-1.64,ql=matchMedia("(prefers-reduced-motion: reduce)").matches;class G_{constructor(t,e){P(this,"cabin");P(this,"wasSeated",!1);P(this,"mountain");P(this,"renderer");P(this,"scene",new Ho);P(this,"studio");P(this,"camera",new an(47,1,.14,240));P(this,"rear",new an);P(this,"sky",new on);P(this,"drops",Ru());P(this,"venue",-1);P(this,"rivalId",lr.id);P(this,"player",to(vi,this.sky));P(this,"rival",to(lr,this.sky));P(this,"models",new Map([[vi.id,this.player]]));P(this,"buffer",new ai(512,256,{depthBuffer:!0}));P(this,"road",B_(this.buffer.texture));P(this,"particles",new ye);P(this,"smoke",[]);P(this,"shake",0);P(this,"follow",0);P(this,"fov",0);P(this,"width",0);P(this,"height",0);P(this,"scale",1);P(this,"frame",0);P(this,"fpsTime",0);P(this,"fpsCount",0);P(this,"normalFrames",0);P(this,"quality","auto");P(this,"resized",!0);P(this,"elapsed",0);P(this,"lastPos",0);P(this,"mirrorFrame",-1);P(this,"aim",0);this.renderer=new N4({canvas:t,powerPreference:"high-performance",antialias:!0,alpha:!1}),this.renderer.setClearColor(728384),this.studio=new N_(this.renderer,s=>this.model(s)),this.scene.fog=new ua(4221347,.0082),this.sky.colorSpace=rn,this.sky.wrapT=this.sky.wrapS=ls,this.scene.background=this.sky,this.scene.add(this.drops,this.player.root,this.rival.root,this.road,this.particles),z_(this.scene);const i=ge(128,128,s=>{const r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#c7def9"),r.addColorStop(.44,"#ddefff92"),r.addColorStop(1,"#f2f7ff00"),s.fillStyle=r,s.fillRect(0,0,128,128)});for(let s=0;s<14;s++){const r=new Ao(new wh({map:i,transparent:!0,depthWrite:!1,opacity:0}));this.particles.add(r),this.smoke.push(r)}this.setQuality(e),window.addEventListener("resize",()=>{this.resized=!0}),window.visualViewport?.addEventListener("resize",()=>{this.resized=!0}),t.addEventListener("webglcontextrestored",()=>{this.resized=!0})}hideCabin(){this.cabin?.hide()}model(t){const e=this.models.get(t)??to(Ln(t),this.sky);if(this.models.delete(t),this.models.set(t,e),this.models.size>3){for(const[i,s]of this.models)if(s!==this.player){s.dispose(),this.models.delete(i);break}}return e}preview(t,e,i,s,r){this.hideCabin(),this.resized&&this.resize(),this.studio.draw(t,e,i,s,r)}conditions(t){const{venue:e,weather:i}=t.conditions;this.venue!==e&&(this.venue=e,new Qf().load(fe.venues[e].image,a=>{this.venue===e&&(this.sky.image=a,this.sky.needsUpdate=!0,this.mirrorFrame=-1)})),this.rivalId!==t.rival.spec.id&&(this.rivalId=t.rival.spec.id,this.rival.dispose(),this.rival=to(t.rival.spec,this.sky),this.scene.add(this.rival.root));const s=i===2?"#929ebd":fe.venues[e].fog;this.scene.fog=new ua(s,.0082+i*.0025);const r=this.road.material.uniforms;r.mist.value.set(s),r.surface.value=i,this.drops.visible=i!==0,this.drops.material.uniforms.snow.value=i===2,this.scene.backgroundIntensity=[1,.69,.85][i],this.mirrorFrame=-1}select(t){this.studio.close();const e=this.model(t);this.player.root.removeFromParent(),e.root.rotation.set(0,0,0),this.player=e,this.scene.add(e.root),this.mirrorFrame=-1}setQuality(t){this.quality=t,this.scale=t==="low"?.66:1,this.resized=!0,this.normalFrames=0,this.fpsTime=0,this.fpsCount=0}resize(){const t=this.width=window.innerWidth,e=this.height=window.innerHeight,i=Math.min(devicePixelRatio,2,Math.sqrt((this.quality==="high"?36e5:205e4)/(t*e)))*this.scale;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);const s=$l(Math.round(t*i*.46),240,900);this.buffer.setSize(s,Math.round(s*e/t)),this.camera.aspect=t/e,this.resized=!1}smokeStep(t,e){this.smoke.forEach((i,s)=>{const r=(s/7+this.elapsed*1.54)%1,a=s<7?t.player:t.rival;i.material.opacity=(1-r)*a.slip*.73,i.visible=i.material.opacity>.009,i.visible&&(i.position.set((s<7?ns:-ns)+(s%2===0?1:-1)*(.89+r*.63),.18+r*.45,(a.spec.drive==="FF"||a.spec.drive==="4WD"&&s%4<2?-1.07:1.64)-a.distance+r*1.85),i.material.rotation+=e*(.55+s*.37),i.scale.setScalar(.7+r*1.67))})}renderPass(t,e,i,s=!1,r="chase"){r!=="cockpit"&&this.hideCabin(),this.prepare(e,i),this.mountain??(this.mountain=new U_),this.mountain.draw(this.renderer,this.player,t,e,s,r,this.quality!=="low"&&this.scale>=.85,r==="cockpit"?this.cabin??(this.cabin=new kd):void 0)}prepare(t,e){if(e&&this.quality==="auto"&&t<.25&&(this.fpsTime+=t,this.fpsCount++,this.fpsTime>1.4)){const s=this.fpsCount/this.fpsTime;this.normalFrames=s>57?this.normalFrames+1:0;const r=$l(this.scale+(s<47?-.14:this.normalFrames>=4?.07:0),.55,1);this.scale!==r&&(this.scale=r,this.resized=!0,this.normalFrames=0),this.fpsTime=0,this.fpsCount=0}const i=this.resized;return i&&this.resize(),i}render(t,e,i,s=!1,r=0){s||this.hideCabin(),s!==this.wasSeated&&(this.mirrorFrame=-1,this.wasSeated=s);const a=t.player,o=t.rival,l=this.prepare(e,i);this.elapsed+=e;const c=this.width/this.height<1.02,h=1-Math.exp(-e*4.25),d=Math.min(1,a.speed/54);(a.distance<this.lastPos||t.phase==="staged")&&(this.follow=this.shake=this.aim=this.fov=0),this.lastPos=a.distance,this.follow+=((t.phase==="racing"||t.phase==="finished"?1:0)-this.follow)*h*.54,this.shake+=((a.shifting>0?.055:0)-this.shake)*Math.min(1,h*3),this.fov+=((ql?0:d*.095+Math.max(0,a.accel)*.006)-this.fov)*h,this.aim+=($l((o.distance-a.distance)/8,-1,1)-this.aim)*h;const f=this.follow,u=this.camera,v=u.aspect,g=Math.min(1.16,v*(c?.688:.655))*(1-this.fov);u.fov=2*Math.atan(.5/g)*180/Math.PI;const p=(c?.27:.342)*(1-f)+.012*f,M=c?.31:.374,y=1.586+.238*f+(ql?0:this.shake),_=g/v,E=c?4.85:4.4;u.position.set(ns-(c?1.04:1.66)*(1-f)+(.41+.48*this.aim)*f,y,-a.distance+2.2+E+f*.77),u.rotation.set(0,-p,0);const R=s?.357+.069*Math.max(0,1-v):c?.38:.353,A=s?.5:M+_*.044+(c?.157:.105)*f;if(u.near=.14,s){const{seat:b,z:w,near:L}=Tu(a.spec,this.player.bonnet.z);u.near=L,u.fov=53+this.fov*36+Math.max(0,1-v)*23,u.position.set(ns+b.side,b.eye+(ql?0:this.shake*.36),-a.distance+w),u.rotation.set(0,0,0)}u.setViewOffset(this.width,this.height,(.5-A)*this.width,(.5-R)*this.height,this.width,this.height),u.updateProjectionMatrix(),u.updateMatrixWorld(),this.sky.repeat.set(Math.min(1,.76*v/1.5+.1),1/(R+.032)),this.sky.offset.set((1-this.sky.repeat.x)*(.53-.08*f),1-this.sky.repeat.y),this.player.root.position.set(ns,0,-a.distance),this.rival.root.position.set(-ns,0,-o.distance),this.player.fitTires(a.spec.tireGeometry),this.rival.fitTires(o.spec.tireGeometry),this.player.tick(a.distance,a.speed,a.accel,a.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory}),this.rival.tick(o.distance,o.speed,o.accel,o.shifting,e,{wetness:t.conditions.weather===1?1:0,manual:!0,won:t.result?.victory===!1}),this.smokeStep(t,e);const S=this.road.material.uniforms;S.cars.value.set(ns,-a.distance,-ns,-o.distance);const x=this.drops.material.uniforms;if(x.time.value=this.elapsed,x.speed.value=d,x.travel.value=a.distance,x.size.value=this.height/700,this.drops.geometry.setDrawRange(0,this.scale<.8?2200:4600),this.frame++,l||this.mirrorFrame<0||this.frame-this.mirrorFrame>=(this.scale<.8?3:i?1:4)){this.mirrorFrame=this.frame;const b=this.rear;b.copy(u),b.near=.14,b.position.y*=-1,b.setViewOffset(this.width,this.height,(.5-A)*this.width,(R-.5)*this.height,this.width,this.height),b.updateProjectionMatrix(),b.updateMatrixWorld(),S.mirror.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),this.drops.visible=this.road.visible=this.particles.visible=!1,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.scene,b),this.renderer.setRenderTarget(null),this.drops.visible=t.conditions.weather!==0,this.road.visible=this.particles.visible=!0}this.renderer.render(this.scene,u),s&&(this.cabin??(this.cabin=new kd),this.cabin.draw(this.renderer,this.scene,u,this.player.root,a,{dt:t.result?e*.24:e,night:!0,weather:t.conditions.weather,manual:!0,live:t.phase==="racing",throttle:r,lamp:Math.exp(-.044*((a.distance+12)%24-12)**2)},this.quality!=="low"&&this.scale>=.85))}}const Xd=n=>Math.min(1,Math.max(0,n));class H_{constructor(t){P(this,"b");P(this,"keys",new Set);P(this,"left",-1);P(this,"right",-1);P(this,"gas",0);P(this,"pedal",0);P(this,"change",0);P(this,"shiftClutch",0);P(this,"originX",0);P(this,"originY",0);P(this,"rightY",0);P(this,"moved",!1);P(this,"span",100);P(this,"starting",!1);P(this,"changed",!1);this.b=t;const e=G("#left"),i=G("#gas");e.addEventListener("pointerdown",s=>{this.left!==-1||!this.accept(e,s)||(this.left=s.pointerId,this.originX=s.clientX,this.originY=s.clientY,this.changed=!1,t.race().mode==="beginner"?this.shift(1):this.pedal=1,this.prepare())}),e.addEventListener("pointermove",s=>{if(this.left!==s.pointerId||t.race().mode==="beginner")return;const r=t.race(),a=s.clientX-this.originX,o=s.clientY-this.originY,l=r.phase==="racing"&&r.player.speed>2;!this.changed&&l&&Math.abs(o)>this.span*.21&&Math.abs(o)>Math.abs(a)&&(this.changed=!0,this.shift(o<0?1:-1)),this.pedal=Xd(1-a/(this.span*.86))}),i.addEventListener("pointerdown",s=>{this.right!==-1||!this.accept(i,s)||(this.right=s.pointerId,this.rightY=s.clientY,this.moved=!1,this.starting=t.race().mode!=="beginner"&&t.race().time<0,this.gas=this.starting?.57:1,this.prepare())}),i.addEventListener("pointermove",s=>{if(s.pointerId!==this.right||t.race().mode==="beginner")return;const r=this.rightY-s.clientY;Math.abs(r)>4&&(this.moved=!0),this.moved&&(this.gas=Xd((this.starting?.57:1)+r/this.span*1.45))});for(const s of[i,e]){for(const r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,a=>{this.left===a.pointerId&&(this.left=-1,this.pedal=0),this.right===a.pointerId&&(this.right=-1,this.gas=0)});s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("click",r=>{r.detail===0&&s===e&&!t.blocked()&&this.shift(1)})}window.addEventListener("keydown",s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const r=s.code;if(s.repeat){this.keys.has(r)&&s.preventDefault();return}if(r==="Escape"||r==="KeyP"){s.preventDefault(),t.menu();return}if(r==="KeyR"){s.preventDefault(),t.retry();return}if(r==="KeyM"){t.sound();return}if(r==="KeyF"&&!t.blocked()){s.preventDefault(),t.camera();return}t.blocked()||!["KeyW","KeyX","KeyC","KeyV","Space","ArrowUp","ArrowDown","KeyS","KeyA","ShiftLeft","ShiftRight"].includes(r)||r==="Space"&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.matches(":focus-visible")||(s.preventDefault(),this.keys.add(r),t.unlock(),(r==="ArrowUp"||r==="KeyS")&&this.shift(1),(r==="ArrowDown"||r==="KeyA")&&this.shift(-1),this.prepare())}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)&&s.code==="Space"&&s.preventDefault()})}accept(t,e){return this.b.blocked()||e.button!==0?!1:(e.preventDefault(),this.b.unlock(),this.span=t.clientWidth,t.setPointerCapture(e.pointerId),!0)}prepare(){const t=this.b.race(),e=this.read();t.phase==="staged"&&e.throttle>.05&&(t.mode==="beginner"||e.clutch>=.8)&&this.b.start()}shift(t){const e=this.b.race();e.phase!=="racing"||e.player.shifting>0||(this.change=t,this.shiftClutch=this.read().clutch)}read(){const t=(...s)=>s.some(r=>this.keys.has(r)),e=this.b.race();this.right!==-1&&this.starting&&!this.moved&&e.phase==="racing"&&(this.gas=1,this.starting=!1);const i=t("KeyX")?.57:t("Space","KeyW")?1:0;return{throttle:Math.max(this.gas,i),clutch:Math.max(this.pedal,t("KeyV")?.42:t("KeyC","ShiftLeft","ShiftRight")?1:0),shift:this.change}}sample(){const t=this.read();return t.shift&&(t.clutch=this.shiftClutch),this.change=0,t}clear(){this.left=this.right=-1,this.keys.clear(),this.change=this.pedal=this.gas=0}}const ss=$e.tireWidth.filter(n=>n.id!=="stock"),Yl=n=>{const t=pi({...Q.tuning,tireWidth:n},Ln(Q.car));return t.tireGeometry?.widthMm??t.stockTire.widthMm},$d=()=>$e.tireWidth.some(n=>n.id===Q.tuning.tireWidth)?Q.tuning.tireWidth:"stock";function V_(){return`<section class="width-panel" aria-label="タイヤ幅の調整">
    <div class="width-heading"><div><strong>タイヤ幅</strong><small>4輪共通 / 調整無料</small></div><span>WIDTH / MM</span></div>
    <div class="width-main"><div class="width-controls">
      <div class="width-value"><span>調整後</span><output data-width-value></output><small data-width-kind></small></div>
      <div class="width-adjust"><button type="button" data-width-minus aria-label="タイヤ幅を狭くする">−</button><input data-width-slider type="range" min="0" max="${ss.length-1}" step="1" aria-label="タイヤ幅"><button type="button" data-width-plus aria-label="タイヤ幅を広くする">＋</button></div>
      <div class="width-limits"><span>155 mm</span><span>295 mm</span></div>
      <div class="width-actions"><button type="button" data-width-stock>銘柄標準幅に戻す</button><button type="button" class="width-apply" data-width-apply>無料で適用</button></div>
    </div><div class="width-art" aria-hidden="true"><div class="width-tread"><i></i><i></i><i></i></div></div></div>
    <div class="width-comparison"><span>グリップの変化 <small>装着中の各路面を100として比較</small></span><div data-width-results></div></div>
    <p class="width-hint">幅広は晴れ、細幅は雪に有利。雨は排水性も影響します。</p>
  </section>`}function W_(n){const t=document.querySelector(".width-panel");if(!t)return;let e=$d();const i=Yl("stock"),s=ss.map(({id:o,widthMm:l})=>({id:o,widthMm:l}));s.some(o=>o.widthMm===i)||(s.push({id:"stock",widthMm:i}),s.sort((o,l)=>o.widthMm-l.widthMm));const r=t.querySelector("[data-width-slider]");r.max=String(s.length-1);const a=()=>{const o=Ln(Q.car),l=pi(Q.tuning,o),c=pi({...Q.tuning,tireWidth:e},o),h=Yl(e);r.value=String(s.findIndex(v=>v.widthMm===h)),r.setAttribute("aria-valuetext",`${e==="stock"?"銘柄標準幅 ":""}${h}ミリ`),t.querySelector("[data-width-value]").textContent=`${h} mm`,t.querySelector("[data-width-kind]").textContent=e==="stock"?"銘柄標準幅":"標準 "+i+" mm";const d=t.querySelector(".width-tread");d.style.width=`${55+(Math.max(155,Math.min(295,h))-155)/140*45}%`,t.querySelector("[data-width-results]").innerHTML=pr.map(v=>{const g=gr(l,v),m=gr(c,v),p=g?(m/g-1)*100:0,M=Math.abs(p)<.05?"±0.0%":`${p>0?"+":""}${p.toFixed(1)}%`;return`<div><b>${v.name}</b><span>100 → ${(100+p).toFixed(1)}</span><strong class="${p>.05?"up":p<-.05?"down":""}">${M}</strong></div>`}).join(""),t.querySelector("[data-width-minus]").disabled=h<=ss[0].widthMm,t.querySelector("[data-width-plus]").disabled=h>=ss.at(-1).widthMm;const f=t.querySelector("[data-width-apply]");f.disabled=e===$d(),f.textContent=f.disabled?"装着中":"無料で適用";const u=t.closest("#sheet")?.querySelector('button[value="test"]');u&&(u.textContent=f.disabled?"試走":"適用して試走",u.dataset.width=f.disabled?"":e)};t.addEventListener("click",o=>{o.stopPropagation();const l=o.target.closest("button");if(!l)return;const c=Yl(e);if(l.hasAttribute("data-width-stock")&&(e="stock"),l.hasAttribute("data-width-minus")&&(e=[...ss].reverse().find(h=>h.widthMm<c)?.id??ss[0].id),l.hasAttribute("data-width-plus")&&(e=ss.find(h=>h.widthMm>c)?.id??ss.at(-1).id),l.hasAttribute("data-width-apply")){n(e);return}a()}),r.addEventListener("input",o=>{o.stopPropagation(),e=s[Number(r.value)].id,a()}),r.addEventListener("change",o=>o.stopPropagation()),a()}const is=n=>"¥"+n.toLocaleString("ja-JP"),Fu={PERFECT:"PERFECT",GOOD:"GOOD",POOR:"要改善",OVERREV:"オーバーレブ",EARLY:"早い",MISS:"ミス"},X_=n=>n.length?n.map(t=>Fu[t]).join(" / "):"変速なし",qd={settings:"レース設定",guide:"操作方法",parts:"チューニング",track:"コース"},$_={engine:"ターボ",tires:"タイヤ",tireWidth:"タイヤ幅",gearing:"ファイナル",gearbox:"ギア",transmission:"ギア",weight:"軽量化"};class q_{constructor(t){P(this,"actions");P(this,"bg",G("#overlay"));P(this,"sheet",G("#sheet"));P(this,"tab","settings");P(this,"cat","engine");P(this,"showing","none");this.actions=t,this.sheet.addEventListener("click",e=>{const i=e.target.closest("button");if(!i||i.disabled)return;const[s,r]=i.value.split(":"),a=this.sheet.querySelector(".content")?.scrollTop??0;if(s==="manga")return yo("drag",!0);if(s==="test")return i.dataset.width&&Jo("tireWidth",i.dataset.width),t.trial();if(s==="official")return t.endTrial(!1);if(Kt&&(s==="garage"||s==="tab"&&r==="parts"))return t.endTrial(!0);if(s==="home"){t.home();return}if(s==="story"||s==="free"){Uo(s==="story"),t.restart(),qt&&(t.config(),this.story());return}if(s==="pick"){t.restart(),t.cars(zn()?.pick);return}if(s==="close"){t.close();return}if(s==="retry"){t.restart();return}if(s==="garage"){t.restart(),t.config(),this.open("parts");return}if(s==="cars"){t.restart(),t.cars();return}if(s==="menu"){t.restart(),t.config();return}const o=t.race().phase!=="staged";if(s==="tab"){this.open(r);return}if((s==="venue"||s==="weather")&&!o&&!zn()&&(Q[s]=Number(r),bn(),t.rebuild()),s==="mode"&&!o&&(Q.mode=r,bn(),t.rebuild()),s==="quality"&&(Q.quality=r,bn(),t.rebuild()),s==="lettering"&&Object.hasOwn(_o,r)&&(Q.lettering=r,bn()),s==="sound"&&t.mute(),s==="cat"&&(this.cat=r),s==="part"&&!o&&(Jo(this.cat,r),t.rebuild()),s==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),this.open(this.tab),s==="part"){const l=this.sheet.querySelector(".content");l&&(l.scrollTop=a)}})}hide(){this.showing="none",this.bg.hidden=!0,this.sheet.innerHTML=""}open(t="settings"){this.showing="menu",this.bg.hidden=!1,this.tab=t;const e=this.actions.race(),i=e.phase!=="staged",s=(l,c)=>l===c?'class="selected"':"",r=Object.keys(Hr).map(l=>`<button value="mode:${l}" ${i?"disabled":""} ${s(Q.mode,l)}>${Hr[l].name}</button>`).join(""),a=["auto","high","low"].map((l,c)=>`<button value="quality:${l}" ${s(Q.quality,l)}>${["自動","高画質","軽量"][c]}</button>`).join(""),o={settings:`<div class="pref"><label>操作モード</label><div class="options">${r}</div></div>
        <p class="description">${i?"モード変更はリトライ後にできます。":Hr[Q.mode].description}</p>
        <div class="pref"><label>描画品質</label><div class="options">${a}</div></div>
        <div class="pref"><label>擬音表示</label><div class="options">${Object.entries(_o).map(([l,c])=>`<button value="lettering:${l}" ${s(Q.lettering,l)}>${c}</button>`).join("")}</div></div>
        <div class="pref"><label>サウンド</label><div class="options"><button value="sound">${Q.muted?"OFF":"ON"}</button>
        ${document.fullscreenEnabled?'<button value="full">全画面切替</button>':""}</div></div>`,guide:`<div class="guide">
        <p><b>初級</b>　右のアクセルを押し続けて発進。約 ${e.player.spec.optimalRpm.toLocaleString("en-US")} RPM で左のボタンをタップ。変速中もアクセルはそのまま。</p>
        <p><b>中級・上級</b>　左のクラッチを押しながら右のアクセルを長押し。青信号で左指を離します。発進前はアクセル約57%を保持し、指を動かさなければ青で全開。走行中は左を上へスワイプして変速。</p>
        <p><b>上級</b>　左指を右へ滑らせると半クラッチ。上下スワイプでシフト（上げる／下げる）、離すと接続。右指は上下で開度を調整。エンスト時はクラッチとアクセルを押して再始動。</p>
        <p><b>PC</b>　Space / W で全開、X で57%、C でクラッチ、V で半クラッチ。↑ ↓ で変速。上級では C を押しながら変速。Esc で休止、R でリトライ、M で音切替。</p></div>`,parts:t==="parts"?this.parts():"",track:t==="track"?this.track():""};this.sheet.className="menu",this.sheet.innerHTML=`
      <div class="heading"><strong>${i?"PAUSE":"NIGHT <i>RUN</i>"}</strong><span>${i?"一時停止":"湾岸線　/　400 M"}</span><button value="close" class="close" aria-label="閉じる">×</button></div>
      <nav>${Object.keys(qd).map(l=>`<button value="tab:${l}" ${s(t,l)} ${i&&(l==="parts"||l==="track")?"disabled":""}>${qd[l]}</button>`).join("")}</nav>
      <div class="content">${o[t]}</div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="official">本番に戻る</button><button value="garage">再調整</button>':i?'<button value="retry">リトライ</button>':'<button value="cars">車種選択</button>'}${t==="parts"&&qt&&!i?'<button value="test">試走</button>':""}<button class="primary" value="close">${i?"レース再開":"コースに戻る"}　›</button></footer>`,t==="parts"&&this.cat==="tireWidth"&&!i&&W_(l=>{const h=G("#sheet .content").scrollTop;Jo("tireWidth",l),this.actions.rebuild(),this.open("parts"),G("#sheet .content").scrollTop=h})}story(){const t=cf(),e=fe.stages[t];this.sheet.className="story",this.sheet.innerHTML=`
      <div class="heading"><strong>NIGHT <i>RUN</i></strong><span>ストーリー</span>${qt?'<button value="manga" id="readDrag">漫画を読む</button>':""}<button class="close" value="close" aria-label="閉じる">×</button></div>
      <div class="content">
        <div class="chapter" style="background-image:linear-gradient(90deg,#070e20f7,#060e20be,transparent),url(${fe.venues[e?.venue??0].image})">
          <small>${e?"CHAPTER  0"+(t+1)+"   /   0"+fe.stages.length:"STORY COMPLETE"}</small>
          <h2>${e?.title??"朝を待つガレージ"}</h2>
          <b>${e?fe.venues[e.venue].name+"　/　"+fe.weather[e.weather].name+"　　VS　"+e.driver+"　"+Ln(e.rival).name:"全8章クリア　/　所有 "+Q.collection.length+" 台"}</b>
        </div>
        <div class="chapter-line">${fe.stages.map((i,s)=>'<i class="'+(s<t?"done":s===t?"here":"")+'"></i>').join("")}</div>
        <p>${e?.script??"兄が差し出した鍵を返すと、彼は笑った。「今度は俺が追いかける番だな」　これからはコースも天候も自由に選べる。残りの車を集めよう。"}</p>
        ${qt?'<div class="carName"><b>'+Ln(Q.car).name+"　/　所有 "+Q.collection.length+" 台</b><strong>所持金 "+is(Q.cash)+"</strong></div>":"<p>"+(t?"前回の続きから再開します。":"SHIDEN GT から始めて、賞金で次の車を購入。")+"練習走行と別に進行を保存します。</p>"}
        ${e?'<div class="mission">'+e.goal+"　 <b>初回 ＋"+is(e.bonus)+"</b></div>":""}
        ${qt&&e&&!Es()?"<small>おすすめ　"+Ln(e.pick).name+"　"+(Fi(e.pick)?"所有済み":is(rs(e.pick)))+"　／　対象外の車でも賞金を獲得できます。</small>":""}
      </div>
      <footer><button value="home">タイトル</button>${qt?'<button value="free">練習走行へ</button><button value="pick">車を選ぶ</button><button class="primary" value="close">'+(Es()?"レースへ":"賞金を稼ぐ")+"　›</button>":'<button value="close">戻る</button><button value="story" class="primary">ストーリーへ　›</button>'}</footer>`,qt&&yo("drag")}track(){const{venue:t,weather:e}=this.actions.race().conditions,i=zn()?"disabled":"";return`<div class="venues">${fe.venues.map((s,r)=>'<button style="background-image:linear-gradient(0deg,#040818ed,transparent),url('+s.image+')" value="venue:'+r+'" '+i+' aria-pressed="'+(r===t)+'">'+s.name+"</button>").join("")}</div>
    <div class="options category">${fe.weather.map((s,r)=>"<button "+i+' value="weather:'+r+'" class="'+(e===r?"selected":"")+'">'+s.name+"</button>").join("")}</div>
    <p class="description">${zn()?"この章ではコースと天候が固定されます。 ":""}${fe.weather[e].help}　${fe.drives[this.actions.race().player.spec.drive].help}</p>`}parts(){const t=this.cat,e=this.actions.race().player.spec,i=Ln(Q.car),s=$e.tires.find(c=>c.id===Q.tuning.tires)??$e.tires[0],r=c=>{const h=pi({...Q.tuning,tires:c.id},i).tireGeometry;return h.widthMm+" mm幅 / 溝 "+h.treadMm+" mm / "+h.pattern},a=c=>{const h=pi({...Q.tuning,tires:c},i),d=pi({...Q.tuning,tires:"stock",tireWidth:"stock"},i);return'<small class="tire-scores">純正比　'+fe.weather.map(f=>{const u=Math.round(100*h.grip*gr(h,f)/(d.grip*gr(d,f)));return f.name+' <em class="'+(u>100?"plus":u<100?"minus":"")+'">'+u+"%</em>"}).join("　")+"</small>"},o=s.id==="stock"?i.stockTire.name:s.name,l=`<div class="carName"><b>${e.name}　${Math.round(e.hp)} HP / ${e.mass} kg</b><strong>${qt?is(Q.cash):"練習・全品無料"}</strong></div>
    <div class="figures">${e.displacement.toLocaleString()} cc　${nf(e)} Nm　<strong>${Io(e).toFixed(2)} kg/HP</strong>　${e.drive}</div>
    <div class="setup-summary">純正 ${i.gears.length}速 / 装着 ${e.gears.length}速　｜　${o}（${r(s)}）</div>
    <div class="options category">${sf.map(c=>`<button value="cat:${c}" class="${c===t?"selected":""}">${$_[c]??c}</button>`).join("")}</div>
    `;return t==="tireWidth"?l+V_():l+`<div class="stock">${$e[t].map(c=>{const h=uf(t,c.id),d=Q.tuning[t]===c.id;return`<div><span><b>${c.name}</b><small>${("description"in c?c.description:void 0)??(t==="gearbox"?"1速と最高速段の比を保ち、中間を調整":"")}${t==="tires"&&r(c)?"　/　"+r(c):""}</small>${t==="tires"?a(c.id):""}</span><button value="part:${c.id}" ${d||!h&&Q.cash<c.price?"disabled":""}>${d?"装着中":c.id==="stock"?"純正に戻す":h?"装着":"購入 "+is(c.price)}</button></div>`}).join("")}</div>`}result(t,e,i){this.showing="result",this.bg.hidden=!1;const s=e?t.finishTime-e:0,r=Kt?"試走結果　／　賞金・章・本番の記録は変わりません":qt?(jn?"「"+jn.title+"」クリア　初回ボーナス "+is(jn.bonus)+" 込み":zn()?.goal??"全章クリア")+"　所持金 "+is(Q.cash):"";this.sheet.className="result",this.sheet.innerHTML=`
      <div class="heading"><strong class="${t.victory?"victory":"loss"}">${t.victory?"WIN":"LOSE"}</strong><span>${this.actions.race().player.spec.name}　/　${Hr[Q.mode].name}</span>
       <span class="cash">${Kt?"試走":qt?"＋"+is(t.prize):"練習走行"}</span></div>
      <div class="content">
      <div class="result-time"><strong>${os(t.finishTime)} <small>s</small></strong><div><span>${e?(Kt?"前回の試走比　":s<0?"NEW BEST　":"自己ベスト比　")+(s>0?"+":"")+os(s)+" s":Kt?"初回試走":"初回記録"}</span>
      <span>0–60 km/h　${t.sprint?os(t.sprint)+" s":"—"}</span><span>RIVAL　${t.rivalTime?os(t.rivalTime)+" s":"走行中"}</span></div></div>
      <div class="stats">
        <div>ゴール速度 <b>${(t.trapSpeed*3.6).toFixed(1)} km/h</b></div>
        <div>反応時間 <b>${t.reaction===null?"—":os(t.reaction)+" s"}</b></div>
        <div>スタート <b>${Fu[t.launchGrade]}</b></div>
        <div>シフト <b>${X_(t.shiftGrades)}</b></div>
      </div>
      ${r?'<p class="mission">'+r+"</p>":""}<p class="advice">${t.advice}${i?"":" 保存領域が利用できないため記録は今回のみです。"}</p></div>
      <footer><button value="home">タイトル</button>${Kt?'<button value="official">本番に戻る</button>':'<button value="'+(qt?"pick":"cars")+'">車種選択</button>'}<button value="garage">チューニング</button>${qt&&!Kt?'<button value="story" class="primary">'+(jn?zn()?"次の章へ　›":"エンディング":"ストーリー")+"</button>":""}${Kt?'<button class="primary" value="retry">再試走　↻</button>':!qt||!jn?'<button class="primary" value="retry">リトライ　↻</button>':""}</footer>`;const a=jn??zn();if(qt&&!Kt&&a){const{mode:o,player:l}=this.actions.race(),c=!jn&&!Es(),h=cp(fe.stages.indexOf(a),{...t,mode:o,launchSlip:l.launchSlip,launchRpm:l.launchRpm,optimalRpm:l.spec.optimalRpm},c?{name:Ln(a.pick).name,cost:rs(a.pick),cash:Q.cash,owned:Fi(a.pick)}:void 0),d=h.action==="ending"?"story":h.action;bf(G("#sheet .advice"),h,()=>G("#sheet footer [value="+d+"]").click())}}}const je=(n,t=1)=>Number.isFinite(n)?Math.max(0,Math.min(t,n)):0;function Zl(n){const t=n?.displacement??2e3,e=(n?.redline??7500)<6e3,i=je((t-1200)/4e3),s=n?.id==="shiden"?3:e?2:t>3800?4:t>=2450?3:2,r=!e&&(n?.redline??7500)>7800;return{orders:[1,s,s*2,s*3,s-(s===4?1:.5)],gains:[.16+i*.095,.29-i*.055,r?.118:.089,r?.065:.041,e?.109:.074],cutoff:e?.63:(r?1.09:1)-.22*i,turbo:e?0:1,grit:e?.1:.049+i*.029}}class Y_{constructor(){P(this,"ctx");P(this,"master");P(this,"drive");P(this,"tone");P(this,"engine",[]);P(this,"engineGains",[]);P(this,"rival");P(this,"rivalGain");P(this,"road");P(this,"roadFilter");P(this,"tirePan");P(this,"bank");P(this,"howl");P(this,"howlFilter");P(this,"tire");P(this,"tireFilter");P(this,"gravel");P(this,"grit");P(this,"gravelFilter");P(this,"intake");P(this,"intakeFilter");P(this,"timbre",Zl());P(this,"currentSpec");P(this,"lastThrottle",0);P(this,"lastBoost",0);P(this,"lastVent",-10);P(this,"raceGains",[]);P(this,"turbo");P(this,"turboGain");P(this,"noise");P(this,"muted",!1);P(this,"paused",!1);P(this,"lastShift",!1);P(this,"lastPop",-10);P(this,"persistent",[]);P(this,"transientSources",new Set)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.build(new t)}catch{return}}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(t){this.ctx=t;const e=t.createGain();this.master=e,e.gain.value=this.muted?0:.62;const i=t.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=4,i.attack.value=.006,i.release.value=.18,e.connect(i).connect(t.destination);const s=t.createGain();this.drive=s,s.gain.value=0,s.connect(e);const r=t.createBiquadFilter();this.tone=r,r.type="lowpass",r.frequency.value=850,r.Q.value=.65;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let ft=0;ft<o.length;ft++){const Ct=ft*2/(o.length-1)-1;o[ft]=Math.tanh(Ct*1.8)/Math.tanh(1.8)}a.curve=o,a.oversample="2x",a.connect(r).connect(s);const l=["sine","triangle","sawtooth","sine","triangle"],c=this.timbre.gains;for(let ft=0;ft<l.length;ft++){const Ct=t.createOscillator(),K=t.createGain();Ct.type=l[ft],Ct.frequency.value=30,K.gain.value=c[ft],Ct.detune.value=[0,0,-1.8,1.3,-3.2][ft],Ct.connect(K).connect(a),Ct.start(),this.engine.push(Ct),this.engineGains.push(K)}const h=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=h.getChannelData(0);let f=2463534242;for(let ft=0;ft<d.length;ft++)f^=f<<13,f^=f>>>17,f^=f<<5,d[ft]=(f>>>0)/2147483648-1;this.noise=h;const u=t.createBuffer(1,d.length,t.sampleRate),v=u.getChannelData(0);for(let ft=80;ft<d.length-70;){const Ct=d[ft];for(let K=0;K<70;K++){const H=1-K/70;v[ft+K]=Ct*H*H*(.48*d[ft+K]+.52*Math.sin(K*.29))}ft+=Math.floor((.002+(1+d[ft-2])*.003)*t.sampleRate)}const g=(ft=h,Ct=0)=>{const K=t.createBufferSource();return K.buffer=ft,K.loop=!0,K.start(0,Ct),this.persistent.push(K),K},m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=350,this.roadFilter=m;const p=t.createGain();p.gain.value=0,this.road=p,g().connect(m).connect(p).connect(e);const M=t.createBiquadFilter();M.type="bandpass",M.frequency.value=1750,M.Q.value=1.45,this.tireFilter=M;const y=t.createGain();y.gain.value=0,this.tire=y;const _=g(h,.65),E=t.createStereoPanner?.();E&&(this.tirePan=E,E.connect(e),this.persistent.push(E)),_.connect(M).connect(y).connect(E??e);const R=this.howl=t.createGain();R.gain.value=0;const A=this.howlFilter=t.createBiquadFilter();A.type="bandpass",A.Q.value=13,_.connect(A).connect(R).connect(E??e),this.persistent.push(R,A);const S=this.grit=g(u),x=this.gravel=t.createGain(),b=this.gravelFilter=t.createBiquadFilter();b.type="lowpass",b.Q.value=.5,x.gain.value=0,S.connect(b).connect(x).connect(E??e);const w=this.intake=t.createGain(),L=this.intakeFilter=t.createBiquadFilter();L.type="bandpass",L.Q.value=1.15,w.gain.value=0,g(h,1.32).connect(L).connect(w).connect(e);const T=t.createOscillator();T.type="sine",T.frequency.value=600;const C=t.createGain();C.gain.value=0,T.connect(C).connect(e),T.start(),this.turbo=T,this.turboGain=C;const I=t.createOscillator();I.type="triangle";const k=t.createBiquadFilter();k.type="lowpass",k.frequency.value=700;const z=t.createGain();z.gain.value=0;const N=t.createStereoPanner?.();N&&(N.pan.value=.4,N.connect(e),this.persistent.push(N)),I.connect(k).connect(z).connect(N??e),I.start(),this.rival=I,this.rivalGain=z,this.raceGains=[s,p,y,C,z,w,x,R];const W=t.createDelay(.09),Y=t.createBiquadFilter();Y.type="lowpass",Y.frequency.value=2750,Y.Q.value=-2;const lt=t.createGain();lt.gain.value=0;const ut=t.createStereoPanner?.();for(const ft of[s,y,R])ft.connect(W);W.connect(Y).connect(lt).connect(ut??e),ut&&(ut.connect(e),this.persistent.push(ut)),this.bank={delay:W,pan:ut,level:lt},this.raceGains.push(lt),this.persistent.push(W,Y,lt),this.persistent.push(w,L,x,b,e,i,s,r,a,m,p,M,y,T,C,I,k,z)}target(t,e,i=.055){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,i)}cutRace(){if(this.stopTransients(),this.lastShift=!1,this.lastBoost=this.lastThrottle=0,this.lastVent=this.lastPop=-10,!this.ctx)return;const t=this.ctx.currentTime;for(const{gain:e}of this.raceGains)e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.003)}mute(t){this.muted=t,t&&this.cutRace(),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(t?0:.62,this.ctx.currentTime))}pause(t){this.paused=t,t&&this.cutRace()}update(t){if(!this.ctx||!this.drive||!this.tone||this.paused||this.muted)return;this.currentSpec!==t.spec&&(this.currentSpec=t.spec,this.timbre=Zl(t.spec),this.engineGains.forEach(({gain:I},k)=>this.target(I,this.timbre.gains[k],.018)));const e=je(t.rpm,1e4),i=je(t.speed,120),s=t.stalled?0:je(t.throttle),r=this.timbre.turbo*je(t.boost),a=je(t.slip),o=t.slow?.72:1,l=Math.max(12,e/60)*o;for(let I=0;I<this.engine.length;I++)this.target(this.engine[I].frequency,l*this.timbre.orders[I],.032);const c=t.shifting?.06:s;this.target(this.drive.gain,t.stalled?0:(t.shifting?.085:.2+c*.5)*(t.slow?.8:1),t.shifting?.02:.045);const h=t.cockpit&&t.spec&&qc[t.spec.id]?.open,d=t.cockpit&&!h;this.target(this.tone.frequency,340+(e*.2+c*740)*this.timbre.cutoff*(d?.57:1),.055),this.target(this.intakeFilter.frequency,(310+e*.083+r*200)*o),this.target(this.intake.gain,this.timbre.grit*c*(.36+je(e/6600)*.64));const f=t.pass,u=je(f?.weather??t.weather??0,2),v=u===1,g=u===2,m=je(f?.brake??0),p=je(Math.abs(f?.lateral??0)/10),M=je(f?.slide??0),y=je(Math.abs(f?.drift??0)/.3),_=!!f?.gravel,E=je(i/22);if(this.bank){const{delay:I,pan:k,level:z}=this.bank,N=f?.wall??0,W=je(Math.abs(N),11);W&&(this.target(I.delayTime,2*W/343,.082),k&&this.target(k.pan,Math.sign(N)*.74,.091)),this.target(z.gain,W?E*.41/(1+.18*W):0,.084)}const R=i*.0023*(1+m*.16)*(v?1.36:g?.75:1)*(h?1+.65*je(i/45):d?.76:1);this.target(this.road.gain,Math.min(.22,R)*(t.slow?.7:1),.14),this.target(this.roadFilter.frequency,Math.max(130,245+i*(h?21:d?8:13)+m*150+(v?850:g?-140:0)),.12);const A=Math.max(a,Math.max(0,p-.22)*.46+M*.87);this.target(this.tireFilter.frequency,(_?740:1120)+E*330+A*235,.065),this.target(this.tire.gain,Math.min(1,A)*(_?.075:g?.094:.155),.04),this.tirePan&&this.target(this.tirePan.pan,-Math.sign(f?.lateral??0)*p*.59,.074);const S=je((A-.052)*1.43),x=26*Math.sin(this.ctx.currentTime*42)*S;this.target(this.howlFilter.frequency,(715+E*190+S*224+x)*o,.021),this.target(this.howl.gain,S*(_?.009:g?.022:v?.062:.137),.033),_&&(this.target(this.grit.playbackRate,o*(.48+je(i/38)*.88),.12),this.target(this.gravelFilter.frequency,(g?1250:v?1710:2230)+E*565+y*510,.09));const b=Math.min(.31,E*.125+a*.07+y*.16+M*.055);this.target(this.gravel.gain,_?b*(g?.69:v?.83:1):0,.04),this.target(this.turbo.frequency,(430+e*.105+r*840)*o,.1),this.target(this.turboGain.gain,r*c*.016,.07);const w=Math.abs(Number.isFinite(t.gap)?t.gap:0);this.target(this.rival.frequency,Math.max(24,je(t.rivalRpm,1e4)/30)*o,.09),this.target(this.rivalGain.gain,f||t.stalled?0:.12/(1+w*.075),.12);const L=t.shifting&&!this.lastShift,T=!t.shifting&&!this.lastShift&&this.lastThrottle>.42&&s<.32,C=Math.max(this.lastBoost,r);(L||T)&&!t.stalled&&!t.slow&&this.ctx.currentTime-this.lastVent>.18&&(C>.18&&(this.lastVent=this.ctx.currentTime,this.hiss(.105+C*.155,.052+.145*C,1720+C*1150,620+C*210)),(L||e>4600)&&this.pop(L?.087:.047)),this.lastBoost=r,this.lastThrottle=s,this.lastShift=t.shifting}impact(t){if(!this.ctx||this.paused||this.muted)return;const e=je(t/31);this.hiss(.14,.28+e*.56,275,67),this.hiss(.22,.053+e*.128,3460,540)}hiss(t,e,i,s){const r=this.ctx;if(!r||!this.noise||!this.master)return;const a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=r.createGain();c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(e,a+.012),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.master),this.transientSources.add(o),o.onended=()=>{this.transientSources.delete(o),o.disconnect(),l.disconnect(),c.disconnect()},o.start(a),o.stop(a+t+.02)}pop(t){const e=this.ctx;!e||e.currentTime-this.lastPop<.12||(this.lastPop=e.currentTime,this.hiss(.065,t,650,150))}stopTransients(){for(const t of this.transientSources)try{t.stop()}catch{}this.transientSources.clear()}beep(t){const e=this.ctx,i=t==="win"||t==="lose";if(!e||!this.master||this.muted||this.paused&&!i)return;const s={count:[440],go:[660,880],win:[523.25,659.25,783.99,1046.5],lose:[392,329.63,261.63],click:[720]},r=t==="click"?.045:t==="count"?.13:.16;s[t].forEach((a,o)=>{const l=e.currentTime+o*r*.78,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.value=a,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(t==="click"?.035:i?.088:.14,l+.008),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(h).connect(this.master),this.transientSources.add(c),c.onended=()=>{this.transientSources.delete(c),c.disconnect(),h.disconnect()},c.start(l),c.stop(l+r+.01)})}dispose(){this.stopTransients();for(const t of this.engine)try{t.stop()}catch{}for(const t of this.persistent)try{t.disconnect()}catch{}this.ctx&&this.ctx.close().catch(()=>{}),this.ctx=void 0,this.master=void 0,this.drive=void 0,this.bank=void 0,this.tone=void 0,this.engine=[],this.engineGains=[],this.persistent=[],this.lastShift=!1,this.raceGains=[],this.noise=void 0,this.grit=void 0,this.currentSpec=void 0,this.timbre=Zl(),this.lastThrottle=this.lastBoost=0,this.lastVent=-10,this.lastPop=-10,this.paused=!1}}function Z_(){location.protocol==="file:"||!window.isSecureContext||!("serviceWorker"in navigator)||window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&n.update().catch(()=>{})})}).catch(n=>console.warn("Offline support could not be registered:",n))})}Z_();gb();const Bh=G("#track"),Ae=new Y_;let oe=new sh(Q.mode,Q.tuning,Q.car,Rs());const Mi=new vb;function j_(){try{return new G_(Bh,Q.quality)}catch(n){throw G("#game").innerHTML='<div style="padding:8vw">描画を開始できません。WebGL 2 が利用できるブラウザで開き、ハードウェアアクセラレーションを有効にしてください。</div>',n}}const si=j_();let Jc=0,pa=performance.now(),Qr=0,xo=0,Qc=3,ur=null,Xo=!1,no=0;const gi=new yb(si,()=>{ks(),En.active&&En.reset()},()=>Ae.beep("click"),zu);function Gh(n){oe.phase!=="staged"||gi.opened||(Dn.clear(),Ae.unlock(),Ae.pause(!0),gi.open(!1,n,En.active))}G("#cars").onclick=()=>Kt?Vh(!0):Gh();const Ds=new cx(Ui,(n,t,e)=>{Ds.close(),Dn.clear(),Ae.unlock(),Ae.pause(!0),gi.open(!1,t,!1,{index:n,finish:i=>{i&&Lp(n,i),e()}})}),un=new q_({trial:zu,endTrial:Vh,home:$o,cars:Gh,race:()=>oe,restart:ks,close:Xh,mute:qo,config:Us,rebuild:Bu});G("#story").onclick=()=>{if(Kt)return Vh(!1);Us(),un.story()};G("#conditions").onclick=()=>{Us(),un.open("track")};const Dn=new H_({race:()=>oe,blocked:()=>Ds.active||Xo||En.active||gi.opened||un.showing!=="none"||oe.phase==="finished",unlock:()=>Ae.unlock(),start:()=>{Qc=3,oe.start(),Ae.beep("count")},menu:()=>{un.showing==="none"?Us():un.showing==="menu"&&Xh()},retry:ks,sound:qo,camera:Ou}),En=new Cx(si,Ae,{tune:()=>{G("#overlay").classList.add("pass-parts"),Ae.pause(!0),un.open("parts")},cars:()=>Gh(),exit:$o,sound:qo});function th(n){gi.opened||En.active||un.showing!=="none"||oe.phase!=="staged"||(Dn.clear(),En.open(n))}G("#home").onclick=$o;const ta=G("#dCam");function Hh(){G("#hud").classList.toggle("in-car",Q.dragCabin),ta.title=(Q.dragCabin?"後方視点":"運転席")+"に切り替え（F）",ta.setAttribute("aria-label",ta.title)}function Ou(){oe.phase!=="finished"&&(Q.dragCabin=!Q.dragCabin,Hh(),ta.blur(),Qr=0,bn())}ta.onclick=Ou;G("#mountain").onclick=()=>th("up");function zu(){if(!qt||Kt)return;na(!0);const n=G("#overlay").classList.contains("pass-parts");ks(),En.active&&!n&&En.reset()}function Vh(n){Kt&&(na(!1),ks(),n&&(Ae.pause(!0),un.open("parts")))}function $o(){si.hideCabin(),na(!1),ks(),Dn.clear(),Ae.pause(!0),Ds.open()}function Ui(n,t="up"){Ds.close(),Uo(n==="drag"||n==="road"||n==="rally"),qt&&bn(),si.setQuality(Q.quality),Wh(),ks(),n==="rally"||n==="practiceRally"?th("rally"):n==="road"||n==="practiceRoad"?th(t):n==="drag"&&(si.render(oe,0,!1,Q.dragCabin),Us(),un.story())}function Wh(){Ae.mute(Q.muted),G("#sound").innerHTML=Lo(Q.muted),G("#sound").setAttribute("aria-label",Q.muted?"音をオン":"音をオフ")}function qo(){Ae.unlock(),Q.muted=!Q.muted,bn(),Wh(),Q.muted||Ae.beep("click"),G("#sound").blur()}function Bu(){Hh(),si.select(Q.car),si.setQuality(Q.quality),oe.phase==="staged"&&(oe=new sh(Q.mode,Q.tuning,Q.car,Rs()),si.conditions(oe),Mi.reset(Q.mode,No()),Mi.update(oe,Dn.read()))}function ks(){Hh(),Dn.clear(),oe=new sh(Q.mode,Q.tuning,Q.car,Rs()),si.select(Q.car),si.conditions(oe),Jc=0,ur=null,xo=0,Mi.reset(Q.mode,No()),Xh(),Mi.update(oe,Dn.read())}function Us(){oe.phase==="finished"||un.showing!=="none"||(Dn.clear(),Ae.pause(!0),un.open())}function Xh(){Dn.clear(),un.hide(),Ae.pause(!1),G("#overlay").classList.contains("pass-parts")&&(G("#overlay").classList.remove("pass-parts"),En.reset()),G("#settings").blur(),pa=performance.now(),Qr=0}G("#settings").onclick=()=>{Ae.unlock(),Ae.beep("click"),Us()};G("#sound").onclick=qo;Wh();Bu();Ds.open();function Gu(){if(_f()||En.active||gi.opened||un.showing!=="none"||oe.phase!=="staged")return;const n=location.hash;if(["#rally","#rallystory","#pass","#cockpit","#downhill","#circuit","#east","#roadstory","#story","#drag","#title"].includes(n)){n==="#title"?$o():n==="#story"?Ui("drag"):n==="#roadstory"?Ui("road"):n==="#rally"?Ui("practiceRally"):n==="#rallystory"?Ui("rally"):n==="#drag"?Ui("practiceDrag"):n==="#cockpit"?(Uo(!1),Q.roadView="cockpit",Ui("practiceRoad")):Ui("practiceRoad",n==="#east"?"east":n==="#circuit"?"bay":n==="#downhill"?"down":"up"),history.replaceState(null,"",location.pathname+location.search);return}!["#cars","#show","#classic","#future"].includes(location.hash)||gi.opened||un.showing!=="none"||oe.phase!=="staged"||(Ui("practiceDrag"),Dn.clear(),Ae.pause(!0),gi.open(location.hash==="#show",location.hash==="#classic"?"blitzen":location.hash==="#future"?"lumen":void 0),history.replaceState(null,"",location.pathname+location.search))}window.addEventListener("load",Gu);window.addEventListener("hashchange",Gu);function Yo(){if(En.active){En.pause();return}Dn.clear(),(oe.phase==="racing"||oe.phase==="countdown")&&Us()}document.addEventListener("visibilitychange",()=>{document.hidden?(Yo(),Ae.pause(!0)):(pa=performance.now(),Ae.pause(Ds.active||En.paused||gi.opened||un.showing!=="none"))});window.addEventListener("blur",Yo);window.matchMedia("(orientation: portrait)").addEventListener("change",Yo);Bh.addEventListener("webglcontextlost",n=>{n.preventDefault(),Xo=!0,Yo()});Bh.addEventListener("webglcontextrestored",()=>{Xo=!1,pa=performance.now(),si.setQuality(Q.quality)});function K_(n){if(n.car!=="rival")switch(n.type){case"green":Ae.beep("go");break;case"shift":Mi.flash(n.grade==="OVERREV"?"OVER REV":n.grade==="EARLY"?"EARLY SHIFT":n.grade+" SHIFT",n.grade==="PERFECT"||n.grade==="GOOD");break;case"miss":Mi.flash("SHIFT MISS",!1);break;case"stall":Mi.flash("STALL",!1);break;case"restart":Mi.flash("RESTART");break;case"overrev":oe.phase==="racing"&&Mi.flash("OVER REV",!1);break;case"finish":oe.result&&!ur&&(ur=Pp(oe.result));break}}const io=1/120;function Hu(n){requestAnimationFrame(Hu);const t=Math.min(.25,Math.max(0,(n-pa)/1e3));if(pa=n,_f()||Ds.active||Xo||document.hidden||un.showing!=="none")return;if(gi.opened){gi.draw();return}if(En.active){En.frame(t);return}const e=!!oe.result,i=oe.phase!=="staged";for(xo+=t*(e?.24:1);xo>=io;){oe.step(io,Dn.sample());for(const l of oe.events)K_(l);oe.phase==="countdown"&&Math.ceil(-oe.time)<Qc&&(Qc--,Ae.beep("count")),xo-=io}if(oe.result&&ur&&(Jc+=t,Jc>=1.25)){Dn.clear(),Ae.pause(!0),Ae.beep(oe.result.victory?"win":"lose");for(let l=0;l<1200&&oe.result.rivalTime===null;l++)oe.step(io);un.result(oe.result,ur.best,ur.saved);return}const s=Dn.read(),r=oe.player,a=oe.rival;no+=t;const o=i||s.clutch>0||s.throttle>0?1/60:1/20;(no>=o-3e-4||Qr===0)&&(no=Math.min(o,Math.max(0,no-o)),Mi.update(oe,s),si.render(oe,Math.min(.12,(n-Qr)*.001),i,Q.dragCabin,s.throttle),Qr=n,Ae.update({cockpit:Q.dragCabin,spec:r.spec,weather:oe.conditions.weather,rpm:r.rpm,speed:r.speed,throttle:s.throttle,slip:r.slip,boost:r.boost,shifting:r.shifting>0,stalled:r.stalled,rivalRpm:a.rpm,gap:a.distance-r.distance,slow:e}))}requestAnimationFrame(Hu);
