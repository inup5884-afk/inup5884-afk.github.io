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
 ['パワーを３つ集めてフィーバー！',1,'kitFriends0','赤い封筒','ソルのサンドイッチ、ひとくちだけほしかった。でも、口を開けたら大事な手紙が落ちちゃう。だから、しっぽで「あとでね」って言った。'],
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
function bellHelp(m){
 const [n,total]=bellMeter(m)
 return '<div class="bellHelp"><div class="bellMission">'+goldBell+'<span>'+bellGoals[m.episode][0]+'</span><b>'+n+' / '+total+'</b></div><p>'+bellAdvice(m)+'</p></div>'
}
// Show the live streak until the best streak locks in the goal. Only awardBell writes the diary.
function bellMeter(m){
 const i=m.episode,goal=bellGoals[i][1],best=bellProgress(m)
 if(i===0)return [best?3:m.powers[0].fuel,3]
 return [i===4&&best<goal?m.chain||0:Math.min(goal,best),goal]
}
function bellAdvice(m){
 const i=m.episode,[n,goal]=bellMeter(m),c=chapters[i],left=c.count-m.history.length
 const toClear=chapterGoal(c)-m.score[0]
 if(n===goal)return toClear<=0?'お題達成！　結果で日記を読もう':'お題達成！　クリアで金の鈴'
 if(!left)return 'もう一度あそんで、金の鈴に挑戦！'
 const playing=m.phase==='running'||m.phase==='ready'
 const nextTry=toClear<=0?'クリア確定！　鈴はもう一度挑戦しよう':left<toClear?'最後まで練習して、もう一度！':'今回はステージクリアを目指そう！'
 if([1,2,5,7,8].includes(i)&&left<goal-n)return nextTry
 switch(i){
  case 0:return '文字で＋1、雲を倒すと＋2。パワー3で発動！'
  case 1:case 7:{
   const missed=playing&&(m.heard||m.players.some(p=>p.errors||p.helped))
   if(missed)return left>goal-n?'次の問題でノーミスに挑戦！':nextTry
   return jp()?'読みもヒントも使わず、あと'+(goal-n)+'問ノーミス！':'あと'+(goal-n)+'問、ヒントもミスもなしで完成！'
  }
  case 2:return playing&&m.miss?(left===1?nextTry:'次は電球も使わずに解いてみよう！'):'チャンスを10個残して1問正解！'
  case 3:case 6:return '鈴が正解に重なったらジャンプ！'
  case 4:{
   const remaining=m.deck.slice(m.history.length).reduce((len,w)=>len+w.en.length,0)-(playing?m.progress:0)
   if(remaining<goal-n)return nextTry
   if(!m.bestChain)return 'ふたりでつなごう！　問題をまたいでもOK'
   return (n?'いま'+n+'連続':'最高'+m.bestChain+'連続')+'　あと'+(goal-n)+'文字続けて正解！'
  }
  case 5:return playing&&m.miss>2?(left===goal-n?nextTry:'電球とミスは1問で合わせて2回まで'):'残りチャンス8以上であと'+(goal-n)+'問！'
  case 8:return '電球を使ってもOK！　あと'+(goal-n)+'問'
  case 9:return m.king?'赤い帯の中でダッシュして雷を返そう！':'4語完成で大王が登場。雷をダッシュで返そう！'
 }
}
function bellAnswer(m,art){
 const [n,goal]=bellMeter(m)
 return '<div class="bellPicture">'+art+'<div class="bellReport'+(n===goal?' lit':'')+'">'+goldBell+'<b>'+n+' / '+goal+'</b><span>'+bellAdvice(m)+'</span></div></div>'
}
function mountBell(m){
 if(m.episode==null)return
 const gauge=document.createElement('button')
 gauge.className='bellGauge'
 gauge.dataset.do='taleGoal'
 const total=bellMeter(m)[1]
 gauge.innerHTML=goldBell+'<span><strong></strong><i>'+'<em></em>'.repeat(total)+'</i></span>'
 const pause=$('#playfield [data-do="pause"]')
 pause.parentElement.classList.add('tracksBell')
 if(mode==='coop')$('.timer').append(gauge)
 else pause.before(gauge)
 m.bellGauge=gauge
 updateBell(m)
}
function updateBell(m){
 const el=m.bellGauge
 if(!el)return
 const [n,total]=bellMeter(m),old=el.dataset.value
 if(old===String(n))return
 const lit=n===total
 el.dataset.value=n
 el.classList.toggle('lit',lit)
 el.setAttribute('aria-label','金の鈴　'+bellGoals[m.episode][0]+'　'+n+' / '+total+'　お題を確認')
 el.querySelector('strong').textContent=lit?'達成！':n+' / '+total
 el.querySelectorAll('em').forEach((pip,k)=>pip.classList.toggle('on',k<n))
 if(old===undefined)return
 if(lit)fx('bell')
 if(!reduced.matches){
  const frames=+old>n?[0,-12,12,0]:[0,19,-22,16,-8,0]
  el.querySelector('svg').animate(frames.map(deg=>({transform:'rotate('+deg+'deg)'})),{duration:lit?640:330})
 }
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
