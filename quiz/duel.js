(() => {
  'use strict';

  const ROUND_SIZE = 20;
  const LETTERS = 'ABCD';
  const byId = id => document.getElementById(id);
  const root = document.querySelector('.duel');
  for(const key of ['studyMenu','quizGenres']){
    const src=window.quizImages?.[key]||'home/prizes/'+key+'.webp';
    root.style.setProperty('--'+key,'url("'+src+'")');
  }
  const subject = byId('subject');
  const pack = byId('pack');
  const start = byId('start');
  const confirm = byId('confirm');
  const next = byId('next');
  const choices = byId('choices');
  const status = byId('load-status');
  let catalog = [];
  let round = [];
  let answers = [];
  // Keep the original score and review rows intact while practicing missed questions.
  let practice=null;
  let unresolved=[];
  const practiceStart=byId('practice-start');
  let selected = null;
  let currentChoices = [];
  let loading = false;
  const portraits = document.querySelectorAll('.player [data-pose]');

  const hub=window.createQuizHub({setScreen,openCatalog,react,deal:dealOnline,launch(file,entry){
    currentFile=file;
    void beginRound(entry);
  }});

  const show=window.createQuizShow(hub);
  const trail=window.createQuizTrail({screen:()=>root.dataset.screen,arrive:()=>hub.arrive(),back(){
    const album=byId('lookback');
    if(album.open)album.close();
    else ({question:leave,catalog:hub.catalogBack,hub:()=>byId('hub-back').click(),result:hub.another})[root.dataset.screen]?.();
  }});
  const lookback=window.quizLookback.create({retry:index=>startPractice(index)});
  let pending=false;
  let kept=false;
  function react(event,silent=false) {
    const result=event==='result'&&hub.buzz.active()?window.quizSprint.tally(answers).result:null;
    if(!silent)window.duelAudio?.play(result==='loss'?'incorrect':event);
    const pose = result==='loss'?'incorrect':result==='draw'?'ready':
      ['correct', 'incorrect', 'result'].includes(event) ? event : 'ready';
    const original=hub.portrait(pose,answers.length);
    for (const portrait of portraits) portrait.hidden = !original || portrait.dataset.pose !== pose;
  }

  async function readJson(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`教材を読み込めませんでした (${response.status})`);
    return response.json();
  }

  function shuffle(rows) {
    const copy = [...rows];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  function setScreen(screen) {
    root.dataset.screen = screen;
    if(screen==='title'||screen==='hub')show.reset();
    for (const name of ['title', 'hub', 'catalog', 'question', 'result']) {
      byId(`${name}-screen`).hidden = name !== screen;
    }
    byId('profile').hidden = screen !== 'title';
    byId('counter').hidden = screen !== 'question';
    byId('lab-link').hidden = screen === 'question';
    byId('leave').hidden = screen !== 'question';
    trail.sync();
  }

  const search = byId('search');
  const shelves = byId('shelves');
  let shelf = '';
  let libraryOwner;
  let activeSubject;
  let currentFile;
  const normalize = text => text.normalize('NFKC').toLowerCase().trim();

  const wide = window.matchMedia?.('(min-width: 42rem)');
  const tall = window.matchMedia?.('(min-height: 47rem)');
  const pageSize = () => wide?.matches || tall?.matches ? 12 : 8;
  let shownSize = pageSize();
  let page = 0;
  function showPacks(requestedPage = 0) {
    const query = normalize(search.value);
    for (const button of subject.children) {
      button.setAttribute('aria-pressed', !query && !shelf && button.value === activeSubject);
    }
    for (const button of shelves.children) button.setAttribute('aria-pressed', button.value === shelf);
    const favorites=hub.favorites();
    const files=shelf==='favorites'?favorites:shelf==='recent'?hub.recent():null;
    const rows = shelf ? files.map(file=>catalog.find(row=>row.file===file)).filter(Boolean) : catalog.filter(row => query
      ? query.split(/\s+/).every(word => normalize(row.subject + ' ' + row.title).includes(word))
      : row.subject === activeSubject);
    const size = shownSize = pageSize();
    const count = Math.ceil(rows.length / size);
    page = Math.max(0, Math.min(requestedPage, count - 1));
    byId('pages').hidden = count <= 1;
    byId('prev-page').disabled = page === 0;
    byId('next-page').disabled = page + 1 >= count;
    byId('page-number').textContent = (page + 1) + ' / ' + count;
    const heading = shelf==='favorites'?'お気に入り':shelf==='recent'?'最近の教材':query?'検索結果':activeSubject;
    byId('matches').textContent = rows.length ? heading + '  ' + rows.length + '件'
      : shelf==='favorites'?'教材の ☆ を押して、ここに追加しよう。'
      : shelf==='recent'?'勉強を終えると、ここに教材が並びます。'
      : '見つかりませんでした。別の言葉で探してみよう。';
    pack.replaceChildren(...rows.slice(page * size, (page + 1) * size).map(row => {
      const tile = document.createElement('div');
      tile.className='pack-tile';
      tile.dataset.file = row.file;
      const button = document.createElement('button');
      const label = document.createElement('small');
      label.textContent = query || shelf ? row.subject : '';
      button.append(label, row.title);
      button.onclick = () => {
        if (loading) return;
        currentFile = row.file;
        void beginRound();
      };
      const pin=document.createElement('button');
      pin.className='pin-pack';
      pin.setAttribute('aria-label',row.title+'のお気に入り');
      const mark=()=>{
        const active=hub.favorites().includes(row.file);
        pin.textContent=active?'★':'☆';
        pin.setAttribute('aria-pressed',active);
      };
      mark();
      pin.onclick=()=>{
        hub.toggleFavorite(row.file);
        if(shelf!=='favorites')return mark();
        const index=Array.from(pack.children).indexOf(tile);
        showPacks(page);
        const focusTile=pack.children[index]||pack.lastElementChild;
        (focusTile?.querySelector('.pin-pack')||shelves.firstElementChild).focus({preventScroll:true});
      };
      tile.append(button,pin);
      return tile;
    }));
  }

  function openCatalog() {
    status.textContent = '';
    if(libraryOwner!==hub.turn(0)){
      libraryOwner=hub.turn(0);
      shelf='';
      search.value='';
      page=0;
      activeSubject=catalog.some(row=>row.subject==='理科')?'理科':catalog[0]?.subject;
    }
    showPacks(page);
    setScreen('catalog');
    react('title');
    byId('catalog-title').textContent=hub.buzz.active()?'早押し対決 ・ '+hub.buzz.actor().name:'教材を選ぶ';
    byId('catalog-title').focus();
    root.scrollIntoView?.();
  }

  async function loadCatalog() {
    byId('retry-catalog').hidden = true;
    status.textContent = '教材を読み込み中…';
    try {
      const index = await readJson('packs/index.json');
      catalog = index.packs.filter(row => row.mode === 'single' && /^[\w-]+\.json$/.test(row.file));
      if (!catalog.length) throw new Error('問題パックがありません');
      hub.catalog(catalog);
      const subjects = [...new Set(catalog.map(row => row.subject))];
      activeSubject = subjects.includes('理科') ? '理科' : subjects[0];
      subject.replaceChildren(...subjects.map(name => {
        const button = document.createElement('button');
        button.value = name;
        button.textContent = name;
        button.onclick = () => {
          activeSubject = name;
          shelf = '';
          search.value = '';
          showPacks();
        };
        return button;
      }));
      showPacks();
      start.disabled = false;
      status.textContent = '';
    } catch (error) {
      status.textContent = '教材を読み込めませんでした。もう一度お試しください。';
      byId('retry-catalog').hidden = false;
      console.error(error);
    }
  }

  function canUseQuestion(item) {
    if (typeof item?.prompt !== 'string' || !item.prompt.trim() || !Array.isArray(item.choices)) return false;
    return item.choices.length >= 2 && item.choices.length <= LETTERS.length &&
      item.choices.every(choice => typeof choice?.display === 'string' && choice.display.trim()) &&
      new Set(item.choices.map(choice => choice.display.normalize('NFKC').trim())).size === item.choices.length &&
      new Set(item.choices.map(choice => choice.value)).size === item.choices.length &&
      item.choices.some(choice => choice.value === item.answer);
  }

  function sourceLink(target,question) {
    // Study packs keep a provenance object here; only news items carry an article URL.
    if(typeof question.source!=='string'||!question.source.startsWith('https://'))return;
    const link=document.createElement('a');
    link.className='news-source';
    link.href=question.source;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.textContent='出典を読む　nippon.com ↗';
    target.append(link);
  }

  function studyRound(pool,file) {
    const unique=new Map();
    for(const item of shuffle(pool))if(!unique.has(item.prompt))unique.set(item.prompt,item);
    const items=[...unique.values()];
    if(!file.endsWith('_steps.json'))return items.slice(0,ROUND_SIZE);
    // Each calculation set contains twenty topics. Mix operations, not just numbers.
    const topics=new Map();
    for(const item of items)if(!topics.has(item.category))topics.set(item.category,item);
    return [...topics.values(),...items.filter(q=>topics.get(q.category)!==q)].slice(0,ROUND_SIZE);
  }

  function fourChoices(items,file) {
    const additions=window.studyChoices[file];
    return items.filter(canUseQuestion).map(item => {
      if (item.choices.length===4) return item;
      const distractor=additions?.[window.quizLearning.key(item)];
      const extra={display:distractor||'どれにも当てはまらない',value:'__extra__'};
      // Keep the original prompt for saved review keys and checkpoint signatures.
      const quizPrompt=item.prompt.replace(/^次の[3３三](?=県のうち|つの政令指定都市のうち)/,'次の4');
      return {...item,quizPrompt,choices:[...item.choices,extra]};
    }).filter(item=>item.choices.length===4 && canUseQuestion(item));
  }

  // Plain text questions for a match on two phones: no figures, and the answer as an index.
  async function dealOnline(file,size) {
    const study=catalog.some(row=>row.file===file);
    const items=study?studyRound(fourChoices((await readJson(`packs/${file}`)).items,file),file):
      fourChoices(window.quizDeck.deal(file,shuffle),file);
    return items.filter(q=>!q.picture).slice(0,size).map(q=>{
      const options=shuffle(q.choices);
      return {prompt:q.quizPrompt??q.prompt,choices:options.map(c=>c.display),
        answer:options.findIndex(c=>c.value===q.answer),note:q.explanation||''};
    });
  }

  async function beginRound(entry) {
    const file=currentFile;
    const isQuiz=hub.isQuiz();
    if(loading)return;
    if(!isQuiz&&!catalog.some(row=>row.file===file)){
      status.textContent='以前の教材が見つかりません。別の教材を選んでください。';
      status.scrollIntoView?.({block:'center'});
      return;
    }
    window.duelAudio?.unlock();
    loading=true;
    root.inert=true;
    status.textContent='問題を読み込み中…';
    try {
      const custom=hub.custom();
      const data=custom || (isQuiz ? {pack:{title:'雑学4択 ・ '+file},items:entry?[]:window.quizDeck.deal(file,shuffle)} : await readJson(`packs/${file}`));
      const pool=fourChoices(data.items,file);
      const restored=entry&&window.quizCheckpoint.decode(entry,isQuiz,pool);
      if(restored){
        if(!hub.restore(entry))throw Error('続きが見つかりません');
        round=restored.round;
      }else if(hub.isReview())round=window.quizLearning.reviewPool(pool,hub.reviewTargets(file,pool),file,shuffle);
      else if(custom)round=shuffle(pool).slice(0,ROUND_SIZE);
      else round=isQuiz?pool:studyRound(pool,file);
      if(custom?.mix&&round.length<ROUND_SIZE){
        const extras=shuffle(window.quizDeck.deal('ミックス',shuffle)).slice(0,ROUND_SIZE-round.length);
        round=shuffle([...round,...extras]);
      }
      show.reset();
      if(!round.length||(!custom&&round.length!==ROUND_SIZE))throw new Error('問題が足りません');
      root.inert=false;
      answers = restored?.answers||[];
      kept=!!restored;
      if(restored)show.restore(restored.used);
      practice=null;
      unresolved=[];
      byId('result-pack').textContent = (hub.isRecall()?'記憶チェック ・ ':'')+data.pack.title;
      status.textContent = '';
      setScreen('question');
      root.scrollIntoView?.();
      if(answers.length===round.length)showResults();
      else showQuestion(!!restored);
    } catch (error) {
      if(entry){
        hub.modes();
        status.textContent='途中の対決を開けません。教材を確認してもう一度お試しください。';
        status.scrollIntoView?.({block:'center'});
        return;
      }
      status.textContent = '問題を読み込めませんでした。パックを選び直すか、もう一度お試しください。';
      status.scrollIntoView?.({block: 'center'});
      console.error(error);
    } finally {
      loading = false;
      root.inert = false;
    }
  }

  function paintProgress() {
    const progress = byId('round-progress');
    progress.replaceChildren(...round.map((_, index) => {
      const item = document.createElement('li');
      const answer = answers[index];
      if (answer) item.dataset.state = answer.correct ? 'correct' : 'incorrect';
      else if (index === answers.length) item.setAttribute('aria-current', 'step');
      item.setAttribute('aria-label', `第${index + 1}問${answer ? (answer.correct ? ' 正解' : ' 不正解') : ''}`);
      return item;
    }));
  }

  function renderPrompt(target, prompt) {
    const chunks = prompt.split(/【([^】]+)】/);
    target.replaceChildren(...chunks.map((text, index) => {
      if (index % 2 === 0) return document.createTextNode(text);
      const emphasis = document.createElement('mark');
      emphasis.textContent = text;
      return emphasis;
    }));
  }

  function showQuestion(resuming=false) {
    byId('save-break').hidden=true;
    const question = round[answers.length];
    react('question');
    selected = null;
    currentChoices = shuffle(question.choices);
    const total=document.createElement('span');
    total.textContent=` / 全${round.length}問`;
    byId('counter').replaceChildren(`第${answers.length + 1}問`,total);
    byId('feedback').hidden = true;
    next.hidden = true;
    confirm.hidden = false;
    confirm.disabled = true;
    delete root.dataset.judgement;
    if(question.author)byId('question').textContent=question.prompt;
    else renderPrompt(byId('question'), question.quizPrompt??question.prompt);
    if(question.picture)byId('question').append(window.drawQuizFigure(question.picture));
    choices.replaceChildren(...currentChoices.map((choice, index) => {
      const button = document.createElement('button');
      const letter = document.createElement('span');
      const label = document.createElement('span');
      button.type = 'button';
      button.className = 'choice';
      button.setAttribute('aria-pressed', 'false');
      letter.className = 'letter';
      letter.textContent = LETTERS[index];
      label.textContent = choice.display;
      button.append(letter, label);
      button.addEventListener('click', () => choose(index));
      return button;
    }));
    show.question(answers,currentChoices,question.answer,round.length,i=>{
      const option=choices.children[i];
      option.disabled=true;
      option.classList.add('removed');
      option.setAttribute('aria-pressed','false');
      if(selected===i){selected=null;confirm.disabled=true;}
    },!!practice);
    paintProgress();
    if(hub.buzz.active()&&!practice)hub.buzz.begin(answers,!!question.picture,resuming,currentChoices,question.answer);
    else byId('question').focus({preventScroll:true});
    root.scrollIntoView?.();
  }

  function choose(index) {
    if(hub.buzz.active()&&!practice){
      if(root.dataset.screen!=='question'||!currentChoices[index]||choices.children[index].disabled)return;
      const race=hub.buzz.answer(index,currentChoices,round[answers.length].answer);
      if(!race)return;
      selected=index;
      revealAnswer(race);
      return;
    }
    if (root.dataset.screen !== 'question' || confirm.hidden || pending || !currentChoices[index] || choices.children[index].disabled) return;
    window.duelAudio?.play('selected');
    selected = index;
    [...choices.children].forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === index));
    });
    confirm.disabled = false;
  }

  function checkAnswer() {
    if (pending || confirm.hidden || selected === null || root.dataset.screen !== 'question') return;
    pending=true;
    confirm.disabled=true;
    for(const b of choices.children)b.disabled=true;
    show.suspense(()=>{
      pending=false;
      revealAnswer();
    });
  }

  function revealAnswer(race) {
    const question = round[answers.length];
    const chosen = currentChoices[selected];
    const expected = currentChoices.find(choice => choice.value === question.answer);
    const correct = chosen.value === question.answer;
    react(correct ? 'correct' : 'incorrect');
    answers.push({question, chosen, expected, correct,race});
    root.dataset.judgement = correct ? 'correct' : 'incorrect';
    [...choices.children].forEach((button, index) => {
      button.disabled = true;
      if (currentChoices[index] === expected) button.dataset.state = 'correct';
      else if (index === selected) button.dataset.state = 'incorrect';
    });
    byId('verdict').textContent = correct ? '○ 正解！' : `× 正解は「${expected.display}」`;
    show.reveal(correct,answers);
    hub.hostComment(correct,answers.length,!!question.explanation);
    if(race)hub.buzz.reveal(answers);
    byId('explanation').textContent = [question.author?'出題者　'+question.author:'',question.explanation,window.quizDeck.about(question,chosen.value)].filter(Boolean).join('\n');
    sourceLink(byId('explanation'),question);
    byId('feedback').hidden = false;
    confirm.hidden = true;
    next.textContent = answers.length === round.length ? (practice?'本番の結果に戻る':'結果を見る') : '次の問題へ';
    next.hidden = false;
    if(!practice){
      kept=hub.checkpoint(currentFile,byId('result-pack').textContent,round,answers,show.used());
      byId('save-break').hidden=!kept||answers.length===round.length;
    }
    paintProgress();
    next.focus();
  }

  function paintPractice(){
    const panel=byId('practice');
    const count=answers.filter(a=>!a.correct).length;
    panel.hidden=!count||!!hub.team()||!!hub.custom();
    if(panel.hidden)return;
    const cleared=count-unresolved.length;
    const done=cleared===count;
    panel.classList.toggle('all-clear',done);
    byId('practice-label').textContent=done?'✦ '+count+'問すべて解き直せた！':cleared?
      count+'問中 '+cleared+'問クリア！':'まちがえた '+count+' 問に再挑戦';
    byId('practice-info').textContent=cleared&&!hub.isQuiz()?'解けた問題は明日またチェック':'得点・賞金はそのまま';
    const meter=byId('practice-meter');
    meter.max=count;
    meter.value=cleared;
    meter.hidden=!cleared;
    practiceStart.hidden=done;
    practiceStart.textContent=cleared?'残り'+unresolved.length+'問':'解き直す';
  }

  practiceStart.onclick=()=>startPractice();
  function startPractice(index){
    if(practice||!unresolved.length||hub.team()||hub.custom()||root.dataset.screen!=='result')return;
    if(index!=null&&!unresolved.includes(answers[index]?.question))return;
    practice={round,answers,index};
    round=index==null?shuffle(unresolved):[answers[index].question];
    answers=[];
    show.reset();
    setScreen('question');
    showQuestion();
  }

  // Stop at any moment. A solo round continues later from its last answer; other rounds ask first.
  function leave(){
    if(root.dataset.screen!=='question'||pending)return;
    if(practice)return finishPractice();
    if(answers.length&&!kept&&!window.confirm('ここでやめますか？ この対決の答えは記録されません。'))return;
    const resume=kept&&answers.length>0;
    show.reset();
    delete root.dataset.judgement;
    if(!resume)return hub.another();
    hub.modes();
    document.querySelector('.resume-game')?.focus({preventScroll:true});
  }
  byId('leave').onclick=leave;

  function finishPractice(){
    hub.practiceFinished(answers,currentFile);
    const fixed=new Set(answers.filter(a=>a.correct).map(a=>a.question));
    unresolved=unresolved.filter(q=>!fixed.has(q));
    const {index}=practice;
    ({round,answers}=practice);
    practice=null;
    for(const [i,a] of answers.entries()){
      if(!fixed.has(a.question))continue;
      const tag=document.createElement('span');
      tag.className='fixed-tag';
      tag.textContent='✓ 解き直し正解';
      byId('review-list').children[i].querySelector('.review-one')?.replaceWith(tag);
    }
    if(index==null)byId('review').open=false;
    show.reset();
    delete root.dataset.judgement;
    setScreen('result');
    paintPractice();
    lookback.update(unresolved);
    react('result',index!=null);
    if(hub.buzz.active())hub.buzz.resultPose(answers);
    if(index!=null){
      document.querySelector('.open-lookback').focus({preventScroll:true});
      lookback.open(index);
      return;
    }
    byId('result-title').focus();
    root.scrollIntoView?.();
  }

  function showResults() {
    if(root.dataset.screen!=='question'||!round.length||answers.length!==round.length)return;
    if(practice)return finishPractice();
    unresolved=answers.filter(a=>!a.correct).map(a=>a.question);
    paintPractice();
    const correct = answers.filter(answer => answer.correct).length;
    const canRetry=!hub.team()&&!hub.custom();
    byId('duel-recap').replaceChildren();
    byId('duel-recap').hidden=true;
    byId('result-title').textContent='対決の結果';
    byId('result-score').textContent = `${correct} / ${answers.length} 問正解`;
    byId('review').open = false;
    const filter=byId('misses-only');
    const misses=answers.length-correct;
    filter.hidden=misses===0||correct===0;
    filter.setAttribute('aria-pressed','false');
    filter.textContent='まちがいだけ見る（'+misses+'問）';
    filter.onclick=()=>{
      const only=filter.getAttribute('aria-pressed')==='false';
      filter.setAttribute('aria-pressed',String(only));
      filter.textContent=only?'全問を見る':'まちがいだけ見る（'+misses+'問）';
      for(const [i,li] of [...byId('review-list').children].entries())li.hidden=only&&answers[i].correct;
    };
    byId('review-list').replaceChildren(...answers.map(({question, chosen, expected, correct,race},index) => {
      const row = document.createElement('li');
      row.value=index+1;
      const prompt = document.createElement('p');
      const result = document.createElement('p');
      if(question.author)prompt.textContent=question.prompt;
      else renderPrompt(prompt, question.quizPrompt??question.prompt);
      result.textContent = correct ? `○ ${expected.display}` : `× あなたの答え：${chosen.display} ／ 正解：${expected.display}`;
      if(question.picture)prompt.append(window.drawQuizFigure(question.picture));
      row.append(prompt, result);
      if(race){
        const other=hub.buzz.actor().name;
        const info=document.createElement('small');
        info.textContent=(race.first?'あなた':other)+'が先攻'+(race.ms==null?'':'（'+(race.ms/1000).toFixed(2)+'秒）')+'　'+other+'の答え '+race.answer+'　'+
          (race.point==='none'?'両者得点なし':(race.point==='player'?'あなた':other)+'に1点');
        row.append(info);
      }
      const note=[question.explanation,window.quizDeck.about(question,chosen.value)].filter(Boolean).join('\n');
      if (note) {
        const explanation = document.createElement('p');
        explanation.className = 'answer-note';
        explanation.textContent = note;
        row.append(explanation);
      }
      sourceLink(row,question);
      if(!correct&&canRetry){
        const one=document.createElement('button');
        one.className='review-one';
        one.textContent='この1問を解き直す';
        one.onclick=()=>startPractice(index);
        row.append(one);
      }
      return row;
    }));
    setScreen('result');
    show.reset();
    hub.finish(correct,catalog.find(row=>row.file===currentFile)?.subject,answers,currentFile);
    lookback.attach(canRetry?answers:null,hub.buzz.actor(),unresolved);
    if(hub.buzz.active())hub.buzz.resultPose(answers);
    delete root.dataset.judgement;
    react('result');
    byId('result-title').focus();
    root.scrollIntoView?.();
  }

  for(const button of shelves.children)button.onclick=()=>{
    shelf=shelf===button.value?'':button.value;
    search.value='';
    showPacks();
  };
  search.addEventListener('input', () => { shelf='';showPacks(); });
  byId('prev-page').onclick = () => showPacks(page - 1);
  byId('next-page').onclick = () => showPacks(page + 1);
  for (const query of [wide, tall]) query?.addEventListener('change', () => {
    if (pageSize() !== shownSize) showPacks(Math.floor(page * shownSize / pageSize()));
  });

  byId('another').addEventListener('click', hub.another);
  byId('home').addEventListener('click', hub.catalogBack);
  byId('retry-catalog').addEventListener('click', loadCatalog);
  confirm.addEventListener('click', checkAnswer);
  next.addEventListener('click', () => {
    if (next.hidden || root.dataset.screen !== 'question') return;
    if (answers.length < round.length) showQuestion();
    else showResults();
  });
  byId('replay').addEventListener('click',()=>beginRound());
  byId('save-break').onclick=leave;
  byId('back').addEventListener('click', () => {
    status.textContent = '';
    hub.home();
    start.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || root.dataset.screen !== 'question') return;
    if(hub.buzz.key(event)||event.repeat)return;
    if(hub.buzz.active()&&!practice&&/^[1-4]$/.test(event.key)){
      event.preventDefault();
      choose(Number(event.key)-1);
      return;
    }
    if (/^[1-4]$/.test(event.key) && !confirm.hidden) {
      event.preventDefault();
      const index = Number(event.key) - 1;
      choose(index);
      choices.children[index]?.focus();
    }
  });
  // Pre-decode the sheets already bundled in the family edition before a rival enters.
  if(window.quizImages){
    for(const file of ['boys','friends','cat-outfit','girl-outfit']){
      const sheet=new Image();
      sheet.src=window.quizImages[file];
      sheet.decode?.().catch(()=>{});
    }
  }
  void loadCatalog();
  hub.arrive();
})();
