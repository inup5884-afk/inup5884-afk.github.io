// Bell's diary is an optional collection, independent of the ten letter seals.
const goldBell=`<svg class="goldBell" viewBox="0 0 72 78" aria-hidden="true">
 <g stroke="#542043" stroke-width="3.2" stroke-linejoin="round">
 <path fill="#fb4870" d="M34 10Q10-6 14 13L10 24Q21 30 36 18Q48 28 61 24L57 12Q57-5 36 10Z"/>
 <path fill="#9f2749" d="M21 12 35 17 22 19M52 12 37 17 51 19" stroke="none"/>
 <path fill="#fff5ae" d="M28 20C23 4 50 4 44 20Z"/>
 <path fill="#f09a21" d="M9 46C9 10 62 9 63 46L67 51 63 57Q57 73 36 74 16 74 9 57L5 51Z"/>
 <path fill="#ffe566" stroke="none" d="M12 46Q13 22 35 21C63 26 60 64 34 69Q18 67 12 56Z"/>
 <path fill="#ffc13d" d="M9 46 62 46Q72 50 63 55H9Q0 50 9 46Z"/>
 <path stroke="#fff6ac" stroke-linecap="round" d="M13 49H56M18 38Q20 30 31 27" stroke-width="5" fill="none"/>
 <circle fill="#72243b" cx="36" cy="62" r="4"/><path d="M36 65V74" stroke-width="4"/>
 </g></svg>`
// goal, target, art, diary title, text
const bellGoals=[
 ['フィーバーを起こそう',1,'kitFriends0','赤い封筒','ソルのサンドイッチ、ひとくちだけほしかった。でも、口を開けたら大事な手紙が落ちちゃう。だから、しっぽで「あとでね」って言った。'],
 ['ヒントもミスもなしで１問完成',1,'bellCase20','もう一匹のぼく','噴水の中のぼくが、先にぺろりと鼻をなめた。口のまわり、パンくずだらけ！　いつの間に食べたのかな。'],
 ['１問をチャンス満タンで解こう',1,'kitFriends2','ぼくだけの鍵','あの鍵、ほんとうは冷たいんだ。ふたりが暗号を解いてくれるまで、両方の前足でぎゅっとあっためてた。'],
 ['跳んで鈴を１個取ろう',1,'kitFriends3','雲のにおい','いちばん高い雲を、少しかじってみた。わたあめじゃなかった。朝、セレナが干す毛布とおんなじにおいがしたよ。'],
 ['５文字続けて正解しよう',5,'evening','しっぽの指揮者','楽譜のすみっこに、小さな魚がたくさん！　しっぽを振ると泳ぎだした。セレナは「それ、音符よ」って笑った。'],
 ['チャンスを８個以上残して２問正解',2,'rainScenes1','雨の伴奏','屋根に落ちる雨はトトトト。バケツの雨はポコポコ。ぼくのひげから落ちる雨は、三拍目にぽつん。'],
 ['跳んで鈴を２個取ろう',2,'bellCase43','針のひみつ','ぼくが右へ行くと、針も右をさす。左へ行くと、左をさす。……待って。針のほうが、ぼくを道案内だと思ってる？'],
 ['ヒントもミスもなしで２問完成',2,'kitTales4','配達日誌の余白','はんこを押すとき、くしゃみが出ちゃった。肉球がふたつ重なって、日誌のすみっこに花が咲いた。'],
 ['３問とも解いて招待状をそろえよう',3,'bellCase24','百一人目','ラッパの奥に、かすかにゴロゴロって聞こえた。去年のぼくの声だ。ひざの上で、太鼓を聞いてたんだっけ。'],
 ['ダッシュで雷をはね返そう',1,'encore','ぼくの特等席','大王の肩に乗せてもらった。耳もとでそっと「にゃあ」って言ったら、「もう一度！」だって。何度でも歌ってあげる。']
]
function bellProgress(m){
 const clean=m.history.filter(h=>!h.review).length
 switch(m.episode){
  case 0:return m.powers[0].count
  case 1:case 2:case 7:return clean
  case 3:case 6:return m.bells
  case 4:return m.bestChain||0
  case 5:return m.history.filter(h=>h.solved&&h.miss<=2).length
  case 8:return m.score[0]
  case 9:return m.king?.parries||0
 }
}
function bellMission(i,live=null){
 const [task,target]=bellGoals[i]
 const progress=live?'<b>'+Math.min(target,bellProgress(live))+' / '+target+'</b>':''
 return '<div class="bellMission">'+goldBell+'<span>'+task+'</span>'+progress+'</div>'
}
function diaryButton(i,label='ベルの日記'){
 return '<button class="diaryLink" data-do="taleDiary">'+goldBell+label+icon('right')+'</button>'
}
function awardBell(m,win){
 const i=m.episode,rec=storyRecord(),got=win&&bellProgress(m)>=bellGoals[i][1]
 if(got)rec.bells[i]=true
 if(got)return diaryButton(i,'金の鈴をゲット！　日記を読む')
 return bellMission(i,m)+(rec.bells[i]?diaryButton(i):'')
}
function bellDiary(i){
 if(!storyRecord().bells[i])return
 const [,,art,heading,body]=bellGoals[i]
 openModal('diary',xButton+'<div class="diaryPage"><h2 id="popupHeading">'+goldBell+'ベルの日記</h2>'+
 '<div class="diaryPicture">'+artPanel(art)+'</div><div class="diaryPaper"><b>'+chapterNumber(i)+'　'+heading+'</b><p>'+body+'</p>'+icon('paw')+
 '</div><button class="soft" data-do="close">とじる</button></div>')
 fx('bell')
}
