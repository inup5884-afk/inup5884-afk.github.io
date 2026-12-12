// User questions stay on this device, outside the packaged quiz and study data.
window.createFamilyStudio=({panel,node,button,page,player,partner,versus,launch})=>{
  const key='hidamari.quiz.studio.v1';
  let back,group='',offset=0;
  const normalized=value=>value.trim().normalize('NFKC').toLowerCase();
  function read(){
    const data=JSON.parse(localStorage.getItem(key)||'[]');
    if(!Array.isArray(data)||data.some(q=>typeof q.prompt!=='string'||!Array.isArray(q.choices)||q.choices.length!==4))
      throw Error('Invalid question bank');
    return data;
  }
  const field=(label,limit,value='',area=false)=>{
    const el=node(area?'textarea':'input','');
    Object.assign(el,{maxLength:limit,placeholder:label,value,autocomplete:'off'});
    el.setAttribute('aria-label',label);
    if(area)el.rows=2;
    return el;
  };
  function edit(original){
    const owner=player().name;
    const chosen=original?.group||group||'みんなの問題';
    page(original?'問題を編集':'問題を作る',()=>{
      if(!changed||window.confirm('保存していない変更を破棄しますか？'))library();
    });
    const form=node('form','','studio-editor');
    const category=field('問題集の名前',24,chosen);
    const prompt=field('問題文',240,original?.prompt,true);
    const explanation=field('答えの解説（任意）',320,original?.explanation,true);
    const inputs=[],radios=[];
    function labeled(name,el){
      const label=node('label',name);
      label.append(el);
      form.append(label);
    }
    labeled('問題集',category);
    labeled('問題文',prompt);
    const choices=node('fieldset','');
    choices.append(node('legend','4つの答えを入力して、正解にチェック'));
    for(let i=0;i<4;i++){
      const letter='ABCD'[i];
      const row=node('div','','edit-choice');
      const option=field('選択肢 '+letter,100,original?.choices[i]);
      const radio=node('input','');
      Object.assign(radio,{type:'radio',name:'correct',value:String(i),checked:original?.answer===i});
      radio.setAttribute('aria-label',letter+'を正解にする');
      const label=node('label','');
      label.append(radio,letter);
      row.append(label,option);
      choices.append(row);
      inputs.push(option);
      radios.push(radio);
    }
    form.append(choices);
    labeled('解説（任意）',explanation);
    const message=node('p','','studio-message');
    message.setAttribute('role','status');
    const submit=node('button',original?'変更を保存':'問題を保存','primary');
    const preview=button('出題イメージ',()=>{
      const view=node('div','','preview-question');
      view.append(node('strong',prompt.value.trim()||'ここに問題文が入ります'));
      const grid=node('div','','choices');
      inputs.forEach((input,i)=>grid.append(node('span','ABCD'[i]+'　'+(input.value.trim()||'選択肢'),'choice')));
      view.append(grid);
      sample.replaceChildren(view);
      sample.scrollIntoView?.({block:'nearest'});
    },'preview-button');
    const sample=node('div','');
    const actions=node('div','','actions');
    actions.append(preview,submit);
    form.append(node('small','出題時に答えの順番を入れ替えます。個人情報は書かないでね。'),message,actions,sample);
    let changed=false;
    form.oninput=()=>{changed=true;message.textContent='';sample.replaceChildren();};
    function write(remove){
      try{
        const data=read();
        const index=original?data.findIndex(q=>q.id===original.id):-1;
        if(original&&(index===-1||JSON.stringify(data[index])!==JSON.stringify(original)||original.author!==owner)){
          message.textContent='ほかの画面で変更されました。一覧に戻って確認してください。';
          return;
        }
        if(remove)data.splice(index,1);
        else {
          const names=inputs.map(el=>el.value.trim());
          const answer=radios.findIndex(el=>el.checked);
          if(!category.value.trim()||!prompt.value.trim()||names.some(x=>!x)){
            message.textContent='問題集、問題文、4つの選択肢を入力してください。';return;
          }
          if(new Set(names.map(normalized)).size!==4){message.textContent='同じ選択肢があります。4つとも別の答えにしてください。';return;}
          if(answer<0){message.textContent='正解を1つ選んでください。';return;}
          const groupName=category.value.trim();
          if(data.some((q,i)=>index!==i&&q.group===groupName&&normalized(q.prompt)===normalized(prompt.value))){
            message.textContent='同じ問題集にこの問題文がすでにあります。';return;
          }
          const item={id:original?.id||crypto.randomUUID(),author:owner,group:groupName,
            prompt:prompt.value.trim(),choices:names,answer,explanation:explanation.value.trim()};
          if(original)data[index]=item;
          else data.unshift(item);
        }
        localStorage.setItem(key,JSON.stringify(data));
        if(!remove)group=category.value.trim();
        offset=0;
        library(remove?'削除しました。':'保存しました。');
      }catch{message.textContent='保存できませんでした。このブラウザの空き容量と保存設定を確認してください。';}
    }
    form.onsubmit=e=>{e.preventDefault();write(false);};
    if(original)form.append(button('この問題を削除',()=>{
      if(window.confirm('「'+original.prompt+'」を削除しますか？'))write(true);
    },'quiet delete-question'));
    panel.append(form);
  }
  function library(message=''){
    page('家族クイズ',back);
    let all;
    try{all=read();}catch{
      panel.append(node('p','このブラウザの問題集を読み込めません。保存設定を確認してください。'));return;
    }
    const groups=new Set(all.map(q=>q.group));
    if(!groups.has(group))group='';
    const selected=all.filter(q=>!group||q.group===group);
    const count=Math.min(selected.length,20);
    const team=partner();
    const banner=node('div','','studio-hero');
    const people=player().name+(team?' ＆ '+team.name:'');
    banner.append(node('small',people+'　・　'+(team?versus()?'対戦':'協力':'ひとりで挑戦')),
      node('h2',count?'みんなの4択　'+selected.length+'問':'最初の1問を作ろう'),
      button('＋ 問題を作る',()=>edit(),'primary create-question'));
    panel.append(banner);
    if(message){
      const note=node('p',message,'gold');
      note.setAttribute('role','status');
      panel.append(note);
    }
    if(!count){
      panel.append(node('p','家族の好きな食べ物や、最近覚えた言葉を4択で出してみよう。1問から遊べます。'));
    }else{
      const tags=node('div','','filters deck-tabs');
      for(const name of ['',...groups]){
        const b=button(name||'すべて',()=>{offset=0;group=name;library();});
        b.setAttribute('aria-pressed',String(group===name));
        tags.append(b);
      }
      const start=mix=>{
        const items=selected.map(q=>({
          prompt:q.prompt,answer:q.answer,explanation:q.explanation,
          choices:q.choices.map((display,value)=>({display,value})),author:q.author
        }));
        launch({items,mix,pack:{title:'家族クイズ ・ '+(group||'すべて')+(mix?' ＋ 雑学':'')}});
      };
      const buttons=node('div','','tiles');
      const solo=button('自作だけで '+count+'問',()=>start(false),'custom-only');
      const uneven=team&&versus()&&count%2===1;
      solo.disabled=!!uneven;
      buttons.append(solo);
      if(count<20)buttons.append(button('雑学を足して20問',()=>start(true),'custom-mix'));
      panel.append(tags,buttons);
      if(uneven)panel.append(node('small','対戦は同じ問題数になるよう、偶数問か雑学ミックスで遊んでね。'));
      if(team&&!versus())panel.append(node('p','協力は2人で7割以上正解すると成功！'));
      const own=selected.filter(q=>q.author===player().name);
      if(own.length){
        panel.append(node('h3',player().name+' の作った問題　'+own.length+'問'));
        const list=node('div','','studio-list');
        for(const q of own.slice(offset,offset+5)){
          const b=button('',()=>edit(q),'edit-question');
          b.append(node('small',q.group+'　・　編集 ›'),node('span',q.prompt));
          list.append(b);
        }
        panel.append(list);
        if(own.length>5){
          const pager=node('nav','','prize-pages');
          const prev=button('‹ 前',()=>{offset-=5;library();});
          const next=button('次 ›',()=>{offset+=5;library();});
          prev.disabled=!offset;
          next.disabled=offset+5>=own.length;
          pager.append(prev,node('span',(1+offset/5)+' / '+Math.ceil(own.length/5)),next);
          panel.append(pager);
        }
      }
    }
    panel.append(node('small','このブラウザで家族共通の問題集です。作った名前を選ぶと編集できます。学習の記録や景品には影響しません。'));
  }
  return {open(returnTo){back=returnTo;group='';offset=0;library();},library};
};
