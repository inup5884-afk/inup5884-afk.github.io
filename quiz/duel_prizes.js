// Stable item IDs are saved in each player's local profile.
(() => {
  const subjects = ['英語','国語','数学','理科','社会','そのほか'];
  const items = [];
  function prize(kind,id,name,icon,price,rarity,condition) {
    items.push({kind,id,name,icon,price,rarity,condition});
  }
  const roster = [['cat','ソル'],['girl','セレナ'],['luna','ルナ'],...window.FriendRoster.map(f=>[f.id,f.name])];
  roster.forEach(([id,name],i) => prize('キャラ',id,name,'',i===0?0:i*100,Math.min(3,Math.floor(i/6))));
  const outfits = ['黒パーカー','スポーツ／桜ドレス','ニット／セーラー','制服／デニム','デニム／スポーツ','スタジャン／森カフェ','冒険家／花の浴衣','浴衣／雪のコート','白の王族','星の魔法使い','星とリボン'];
  outfits.forEach((name,i) => prize('衣装','wear'+i,name,'',i*150,Math.min(3,Math.floor(i/3)),
    i===9?['勉強編をクリア',p=>p.study>=6]:null));
  prize('小物','hat','ショータイム','🎩',200,0);
  prize('小物','glasses','名探偵の眼鏡','👓',300,1);
  prize('小物','crown','ひだまりの王冠','👑',0,4,['勉強で20問全問正解',p=>p.best===20]);
  prize('ステージ','sea','深海のホール','🪼',300,1);
  prize('ステージ','space','銀河劇場','🪐',800,2);
  prize('ステージ','palace','黄金宮殿','🏰',1500,3);
  prize('BGM','moon','月夜のハープ','🌙',400,1);
  prize('BGM','rush','追跡のビート','🥁',800,2);
  prize('演出','fire','夜空の花火','🎆',300,1);
  prize('演出','bolt','青い稲妻','⚡',600,2);
  prize('演出','shine','黄金の光','✨',1200,3);
  prize('記念','first','はじめの一歩','🥉',0,0,['勉強で初の20問完走',p=>p.rounds>0]);
  subjects.forEach((s,i)=>prize('記念','medal'+i,s+'の星','🏅',0,2,[s+'で15問以上正解',p=>p.marks[s]>=15]));
  prize('記念','all','六つの星の杯','🏆',0,4,['全6教科で15問以上正解',p=>subjects.every(s=>p.marks[s]>=15)]);
  for (const [index,n] of [3,7,30].entries()){
    prize('衣装','wear'+(11+index),['夜明けのマント','月影のマント','太陽の礼装'][index],'',0,index+2,
      [n+'日連続で勉強',p=>p.journey.longest>=n]);
  }
  prize('衣装','wear14','絆のケープ','',0,3,['だれかと親密度5',p=>Object.values(p.journey.bond).some(n=>n>=100)]);
  ['春の花便り','夏のソーダ','秋の紅葉','冬の結晶'].forEach((s,i)=>prize('衣装','wear'+(15+i),s,'',0,2,
    [['3〜5月','6〜8月','9〜11月','12〜2月'][i]+'に勉強20問',p=>p.journey.season.includes(i)]));
  prize('衣装','wear19','星祭りの正装','',0,4,['誕生月のキャラと勉強20問',p=>p.journey.birthday]);
  for(const [kind,id,name,icon,cost,grade] of [
    ['家具','lamp','月のランプ','🏮',200,0],['家具','piano','小さなピアノ','🎹',450,1],['家具','shelf','魔法の本棚','📚',650,2],
    ['ペット','bunny','みみ','🐇',250,1],['ペット','pup','ポチ','🐕',500,2],['ペット','dragon','りゅう','🐉',1300,3],
    ['フレーム','ocean','アクア','🌊',300,1],['フレーム','blossom','花だより','🌸',500,2],
    ['背景','sky','空中庭園','🌤',400,1],['背景','dusk','夕映えの丘','🌄',500,2],['背景','night','星の展望台','🌌',900,3]
  ])prize(kind,id,name,icon,cost,grade);
  prize('称号','reader','復習の達人','🎓',0,2,['苦手を10問克服',p=>p.journey.cleared>=10]);
  prize('称号','hero','星空の勇者','🌠',0,4,['勉強編の隠しボスに勝つ',p=>p.journey.wins['study-6']]);
  prize('称号','captain','みんなの隊長','🎖',0,2,['家族と勉強で遊ぶ',p=>p.journey.family]);
  for(const [id,name] of roster)prize('カード','card-'+id,name+'の絆','',0,3,
    [name+'と親密度3',p=>p.journey.bond[id]>=60]);
  prize('フレーム','rainbow','星の虹','🌈',0,4,['絆カード22枚を集める',p=>roster.every(([id])=>p.owned.includes('card-'+id))]);
  prize('称号','pioneer','旅の案内人','🧭',0,1,['勉強で初めてボスに勝つ',p=>Object.keys(p.journey.wins).some(key=>key.startsWith('study-'))||Object.values(p.journey.adventures?.study?.done||{}).some(x=>x.won)]);
  prize('背景','sakura','桜の並木道','🌸',700,2);
  prize('背景','lagoon','珊瑚の入り江','🐠',850,2);
  prize('背景','aurora','オーロラの森','🏔',0,4,['苦手を20問克服',p=>p.journey.cleared>=20]);
  for(const [id,name,icon,price,grade] of [
    ['mint','ミントソーダ','🟢',100,0],['rose','いちごミルク','🌷',150,0],
    ['blue','ブルーサファイア','💎',300,1],['amber','ハニーゴールド','🍯',500,2],
    ['lavender','月のラベンダー','🪻',600,2],['ruby','ルビーレッド','❤️',800,3]
  ])prize('カラー',id,name,icon,price,grade);
  prize('カラー','prism','プリズム','🌈',0,4,['勉強で15問以上正解を全6教科で達成',p=>subjects.every(s=>p.marks[s]>=15)]);
  for(const [id,name,price,rank] of [
    ['jade','翡翠',100,0],['berry','ベリー',200,0],['marine','マリン',300,1],
    ['sun','ひまわり',400,1],['violet','すみれ',500,2],['snow','淡雪',800,3]
  ])prize('服の色',id,name,'',price,rank);
  const delivery=p=>p.journey.adventures?.study;
  [['rail','夜行列車の車掌','🚂'],['tide','海底の郵便屋','🐋'],['grove','森の弁護士','🌲'],['orbit','星を縫う人','🪡']].forEach(([id,title,icon],i)=>
    prize('称号','post-'+id,title,icon,0,2+Math.floor(i/2),
      ['明日への配達人 第'+(i+1)+'巻を完走',p=>!!delivery(p)?.done[id+'-end']]));
  prize('背景','dawnRail','夜明けの線路','🚞',0,4,['明日への配達人 終章を完走',p=>!!delivery(p)?.done.epilogue]);
  prize('背景','postStars','星の降る郵便局','💫',0,4,['明日への配達人 全12ルートと終章を完走',p=>!!delivery(p)?.bonus]);
  prize('称号','firstBell','早押しの新星','⚡',0,2,['勉強の早押しで初勝利',p=>Object.values(p.journey.sprints?.study||{}).some(s=>s.wins>0)]);
  prize('称号','railCrew','時を渡る四人組','🚞',0,4,['勉強編の共闘エンドを見る',p=>!!delivery(p)&&
    window.quizRoutes.reunion(delivery(p),window.quizRoutes.books.study,p.journey.sprints?.study)]);
  prize('背景','moonLibrary','月夜の図書館','📚',0,4,['5問をそれぞれ3回の記憶チェックでクリア',p=>p.journey.mastered?.length>=5]);
  // Rui is always available. Only the four unlockable hosts count as prizes.
  const hosts=[
    {id:'mcRui',name:'ルイ',age:22,role:'星空の司会者',accent:'#ffcf71',
      missWithoutNote:'惜しい！ 次の問題で取り返そう！',
      lines:['ようこそ！ 今日の挑戦者は君だね。','その通り、見事な答えです！','惜しい！ 解説にヒントがあるよ。','最後までお見事！ 大きな拍手を！']},
    {id:'mcHina',name:'ヒナ',age:15,role:'放送部のエース',accent:'#ff9f9a',
      goal:'ひとりで勉強を20問完走',target:1,progress:p=>p.rounds||0,
      lines:['マイク、オン！ 一緒に楽しもう！','やったね！ ハイタッチ！','ドンマイ！ 次はきっといけるよ。','最後まで走りきったね！ 最高！']},
    {id:'mcMiyabi',name:'ミヤビ',age:38,role:'月の語り部',accent:'#dfa7ff',
      goal:'3教科でそれぞれ20問勉強',target:3,progress:p=>Object.values(p.journey.skills||{}).filter(s=>s.total>=20).length,
      lines:['今宵はどんな謎に出会えるでしょう。','お見事。よく気づきましたね。','焦らず、もう一度読み解きましょう。','あなたの物語に、新しい一頁が加わりました。']},
    {id:'mcGo',name:'ゴウ',age:46,role:'熱血実況アナ',accent:'#62e6fb',
      goal:'勉強の早押しで1勝',target:1,progress:p=>Object.values(p.journey.sprints?.study||{}).reduce((n,r)=>n+r.wins,0),
      lines:['さあ、会場の視線は君に集まっているぞ！','決まった！ 鮮やかな一問だ！','おっと、ここは次に生かそう！','最後まで攻め抜いた！ いい勝負だったぞ！']},
    {id:'mcGen',name:'ゲン',age:70,role:'ひだまり博士',accent:'#a3edb8',
      goal:'勉強のまちがいを10問克服',target:10,progress:p=>p.journey.cleared||0,
      lines:['わしと一緒に、答えを探してみよう。','うむ、そのひらめきは宝物じゃ。','なぜだろう？ そこが学びの始まりじゃ。','今日の発見をひとつ、覚えて帰るのじゃよ。']}
  ];
  for(const [i,h] of hosts.slice(1).entries()){
    prize('出題役',h.id,h.name,'🎙',0,i+1,[h.goal,p=>h.progress(p)>=h.target]);
  }
  prize('記念','complete','ひだまりの殿堂','🏆',0,4,['ほかの景品をすべて集める',p=>items.every(x=>x.id==='complete'||p.owned.includes(x.id))]);
  window.quizPrizes={items,hosts,rarities:['ノーマル','レア','スーパーレア','レジェンド','シークレット']};
})();
