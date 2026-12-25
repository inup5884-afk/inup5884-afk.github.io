// Stage, prize cabinet and preview use the same four-cell expression atlas.
window.createQuizHosts=({getPlayer,node,button,page,panel,home,profiles,save,study})=>{
  const {hosts}=window.quizPrizes;
  const $=id=>document.getElementById(id);
  const find=id=>hosts.find(h=>h.id===id)||hosts[0];
  const owned=h=>h===hosts[0]||getPlayer()?.owned.includes(h.id);
  const current=()=>{
    const h=find(getPlayer()?.eq.出題役);
    return owned(h)?h:hosts[0];
  };
  const poses=['ready','correct','incorrect','result'];
  const captions=['出題','正解','不正解','結果'];
  function paint(el,h,pose){
    if(el.dataset.host!==h.id){
      el.dataset.host=h.id;
      el.style.backgroundImage='url("'+(window.quizImages?.[h.id]||'home/prizes/'+h.id+'.webp')+'")';
    }
    el.dataset.expression=pose;
    el.setAttribute('role','img');
    el.setAttribute('aria-label',h.name+' ・ '+captions[poses.indexOf(pose)]);
  }
  function art(id,pose='ready'){
    const el=node('div','','mc-art');
    paint(el,find(id),pose);
    return el;
  }
  function stage(pose){
    const h=current(),slot=$('presenter');
    paint(slot,h,pose);
    if(!slot.hidden)$('speaker-name').textContent=h.name;
    $('choose-host').textContent='出題役を選ぶ ›';
    $('choose-host').setAttribute('aria-label','出題役を選ぶ　現在は'+h.name);
    $('host-final').hidden=slot.hidden||pose!=='result';
    if(!$('host-final').hidden)$('host-final').textContent=h.name+'「'+h.lines[3]+'」';
  }
  function comment(correct,count,explained=true){
    const h=current(),line=$('host-comment');
    line.hidden=$('presenter').hidden||(count!==1&&count%5!==0);
    if(!line.hidden)line.textContent=h.name+'「'+(!correct&&!explained&&h.missWithoutNote||h.lines[correct?1:2])+'」';
  }
  function open(id=current().id,back=home){
    page('出題役を選ぶ',back);
    let selected=find(id),pose=0;
    const person=getPlayer();
    const bar=node('div','','mc-lineup');
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label','司会者一覧');
    const stage=node('section','','mc-preview');
    const hero=art(id);
    const bio=node('div','','mc-bio');
    const line=node('p','','mc-line');
    line.setAttribute('aria-live','polite');
    stage.append(hero,bio,line);
    const moods=node('div','','mc-moods');
    moods.setAttribute('role','group');
    moods.setAttribute('aria-label','表情を試す');
    const unlock=node('div','','mc-unlock');
    const notice=node('p','','mc-notice');
    notice.setAttribute('role','status');
    function expression(i){
      pose=i;
      paint(hero,selected,poses[i]);
      line.textContent='「'+selected.lines[i]+'」';
      [...moods.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
    }
    function refresh(){
      const h=selected,active=h===current();
      panel.style.setProperty('--host-light',h.accent);
      bar.querySelectorAll('button').forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(hosts[i]===h));
        b.dataset.active=String(hosts[i]===current());
        b.lastChild.textContent=hosts[i]===current()?'司会中':owned(hosts[i])?'獲得済み':'未獲得';
      });
      bio.replaceChildren(node('small',h.role),node('h3',h.name),node('span',h.age+'歳'));
      expression(pose);
      unlock.replaceChildren();
      if(!person){
        unlock.append(node('span',h.goal||'最初から選べます'),
          button('名前を選んで確認',()=>profiles(()=>open(h.id,back)),'primary mc-login'));
      }else if(!owned(h)){
        const amount=Math.min(h.target,h.progress(person));
        const meter=node('progress','');
        meter.max=h.target;meter.value=amount;
        meter.setAttribute('aria-label',h.goal);
        const detail=node('div','');
        detail.append(node('small','勉強限定プライズ　'+amount+' / '+h.target),node('strong',h.goal),meter);
        unlock.append(detail,button(h.id==='mcGo'?'早押しへ ›':'勉強へ ›',()=>study(h.id),'mc-study'));
      }else{
        const action=button(active?'司会中':h.name+'にお願いする',()=>{
          if(!owned(h))return;
          if(h===hosts[0])delete person.eq.出題役;
          else person.eq.出題役=h.id;
          save();
          refresh();
          notice.textContent=h.name+'が次の対決を担当します。';
        },'primary mc-equip');
        action.disabled=active;
        unlock.append(node('span',person.name+' の出題役'),action);
      }
    }
    for(const h of hosts){
      const b=button('',()=>{selected=h;pose=0;notice.textContent='';refresh();},'mc-option');
      b.dataset.id=h.id;
      b.append(art(h.id),node('b',h.name),node('small',''));
      bar.append(b);
    }
    captions.forEach((label,i)=>moods.append(button(label,()=>expression(i))));
    panel.append(bar,stage,moods,unlock,notice,node('small','早押しとボス戦では、対戦相手がステージに登場します。'));
    refresh();
  }
  $('choose-host').onclick=()=>open();
  return {open,stage,art,comment,current};
};
