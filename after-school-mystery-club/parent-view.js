(function (window) {
  'use strict';
  function mount(root, api) {
    let slot = 'all', days = 7, stats, shown, day = null;
    const el = (tag, cls, value) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (value !== undefined) node.textContent = value;
      return node;
    };
    const add = (parent, tag, cls, value) => { const n = el(tag, cls, value); parent.appendChild(n); return n; };
    const button = (parent, label, fn, cls) => {
      const b = add(parent, 'button', cls || 'pv-button', label); b.type = 'button'; b.addEventListener('click', fn); return b;
    };
    const duration = ms => {
      const minutes = Math.floor(Math.max(0, ms || 0) / 60000);
      if (!minutes && ms > 0) return ms < 1000 ? '1秒未満' : `${Math.floor(ms / 1000)}秒`;
      const h = Math.floor(minutes / 60), m = minutes % 60, s = Math.floor(ms / 1000) % 60;
      return h ? `${h}時間${m ? m + '分' : ''}` : `${m}分${s ? s + '秒' : ''}`;
    };
    const dateTime = at => at == null ? '記録なし' : new Date(at).toLocaleString('ja-JP', {year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    const areaOrder=['story','campus','cellar','garden','cats','club','practice','mentor','chamber','another','oldMain','oldYard'];
    const localClock=at=>new Date(at).toTimeString().slice(0,8);
    const labelFor=r=>{
      const area=api.areaName(r.area),slotLabel=api.slotName(r.slot),chapter=api.chapterName(r.chapter,r.slot);
      if(r.slot==='yard')return area;
      if(/^[123]$/.test(r.slot))return `${slotLabel} · ${area} · ${chapter}${r.round?' · '+r.round+'周目':''}`;
      return slotLabel===chapter?slotLabel:slotLabel+' · '+chapter;
    };
    const shortDate=d=>d.replaceAll('-','/');
    function breakdown(parent,stats,day){
      const box=add(parent,'section','pv-section pv-areas');
      const heading=add(box,'div','pv-section-head');
      add(heading,'h2','','遊び方ごとの時間');
      add(heading,'strong','pv-sum',duration(stats.totalMs));
      if(!stats.areas.length){
       add(box,'p','pv-empty','この範囲で計測した時間はありません。');
       return;
      }
      const strip=add(box,'div','pv-strip');
      strip.setAttribute('aria-hidden','true');
      const legend=add(box,'ul','pv-legend');
      for(const a of stats.areas){
       const color='pv-col'+areaOrder.indexOf(a.area);
       const piece=add(strip,'span',color);
       piece.style.width=(100*a.ms/stats.totalMs)+'%';
       const row=add(legend,'li');
       add(row,'i',color);add(row,'span','',api.areaName(a.area));add(row,'b','',duration(a.ms));
      }
      if(stats.areas.some(a=>a.area==='oldMain'||a.area==='oldYard')){
       add(box,'p','pv-hint','旧記録の時間は、当時まとめて記録していた遊び方の合計です。');
      }
      const details=add(box,'details','pv-times');
      details.open=!!day;
      add(details,'summary','',`プレイした時間帯　${stats.intervals.length}件`);
      add(details,'p','pv-hint','端末の現地時刻で表示します。遊び方や話の切り替え、日付の変更、中断で行を分けています。');
      const list=add(details,'ol','pv-ranges');
      list.tabIndex=0;list.setAttribute('aria-label','プレイした時間帯');
      let pos=0;
      function more(){
       const end=Math.min(stats.intervals.length,pos+30);
       while(pos<end){
         const r=stats.intervals[stats.intervals.length-1-pos++];
         const row=add(list,'li','pv-range');
         const time=localClock(r.end)==='00:00:00'&&new Date(r.end).getMilliseconds()===0?'24:00:00':localClock(r.end);
         const span=add(row,'span','pv-when');
         if(!day)add(span,'small','',shortDate(r.date));
         add(span,'span','',localClock(r.start)+' – '+time);
         add(row,'span','pv-range-label',labelFor(r));
         add(row,'strong','',duration(r.end-r.start));
       }
       if(pos<stats.intervals.length)button(details,'次の時間帯を表示',e=>{e.currentTarget.remove();more();list.focus({preventScroll:true});list.children[end].scrollIntoView({block:'nearest'});});
      }
      more();
    }
    function activityList(parent,stats,day){
      const activity=add(parent,'section','pv-section pv-activity');
      const activityHead=add(activity,'div','pv-section-head');
      add(activityHead,'h2','',day?'この日の活動ログ':'活動ログ');
      add(activityHead,'span','pv-count',`${stats.events.length}件`);
      if(!stats.events.length){
       add(activity,'p','pv-empty','この範囲の活動記録はありません。');
       return;
      }
      const {clues,statements,solved}=stats.counts;
      const totals=add(activity,'div','pv-totals');
      for(const [label,value] of [['手がかり',clues+'件'],['証言',statements+'件'],['本編の解決',solved+'回']]){
       const item=add(totals,'div');add(item,'span','',label);add(item,'strong','',value);
      }
      add(activity,'p','pv-hint','保存されている最新2,000件のうち、表示中の記録が対象です。再挑戦も含みます。プレイ時間は別に計測します。');
      const list=add(activity,'ol','pv-events');
      let pos=0;
      function more(){
       const start=pos,end=Math.min(stats.events.length,pos+10);
       while(pos<end){
        const e=stats.events[pos++];
        const row=add(list,'li','pv-event');
        const time=add(row,'time','pv-event-time',day?localClock(e.at):dateTime(e.at));
        time.dateTime=new Date(e.at).toISOString();
        const body=add(row,'div','pv-event-body');add(body,'strong','',e.action);
        add(body,'span','pv-event-meta',labelFor(e));
       }
       if(start){
        const item=list.children[start];
        item.tabIndex=-1;item.focus({preventScroll:true});
       }
       if(pos<stats.events.length)button(activity,'続きを読み込む',e=>{e.currentTarget.remove();more();},'pv-button pv-more');
      }
      more();
    }
    function render() {
      root.replaceChildren();
      const page = add(root, 'div', 'pv');
      const head = add(page, 'header', 'pv-head');
      const title = add(head, 'div');
      add(title, 'p', 'pv-eyebrow', '保護者の手帳');
      add(title, 'h1', 'pv-title', 'プレイの記録');
      add(title, 'p', 'pv-subtitle', 'ミステリークラブで過ごした時間をふり返ります。');
      const headActions = add(head, 'div', 'pv-head-actions');
      button(headActions, '更新', render);
      button(headActions, 'ロック', api.lock);
      button(headActions, 'ゲームへ戻る', api.leave, 'pv-button pv-primary');
      const csvInfo=el('p','pv-hint pv-csv-scope');
      let data, now;
      shown=null;
      try { data = api.read(); now=Date.now(); stats = api.summarize(data, {slot, days, now}); }
      catch (_) { data = {available:false}; stats = null; }
      if (!data || data.available === false || !stats) {
        add(page, 'p', 'pv-warning', '記録を読み込めませんでした。保存先を利用できない可能性があります。');
      }
      const filters = add(page, 'section', 'pv-filters');
      filters.setAttribute('aria-label', '表示する記録');
      const selectField = (label, options, value, onChange) => {
        const wrap = add(filters, 'label', 'pv-field'); add(wrap, 'span', '', label);
        const select = add(wrap, 'select', 'pv-select');
        options.forEach(([v, text]) => { const o = add(select, 'option', '', text); o.value = v; });
        select.value = String(value); select.addEventListener('change', () => { const i = [...filters.querySelectorAll('select')].indexOf(select); onChange(select.value); render(); root.querySelectorAll('select')[i].focus({preventScroll:true}); });
      };
      selectField('記録', [['all','すべての記録'], ...['1','2','3','side0','side1','side2','practice','focus','yard',...Chamber.slots,...Mentor.slots].map(s => [s, api.slotName(s)])], slot, v => { slot = v; });
      selectField('期間', [['1','今日'],['7','過去7日'],['30','過去30日'],['90','過去90日']], days, v => { days = Number(v); day=null; });
      if (stats) {
        const cards = add(page, 'section', 'pv-cards'); cards.setAttribute('aria-label', '集計');
        [['今日', duration(stats.todayMs)],['期間の合計', duration(stats.totalMs)],['プレイ回数', `${stats.sessionCount}回`],['最終記録', dateTime(stats.lastAt)]].forEach(([label,value]) => {
          const card = add(cards, 'div', 'pv-card'); add(card, 'span', 'pv-card-label', label); add(card, 'strong', 'pv-card-value', value);
        });
        add(page, 'p', 'pv-caption', `期間中に遊んだ日は${stats.activeDays}日。画面を離れた時間や、最後の操作から2分を過ぎた時間は含みません。タブの重複は除いています。`);
        const columns=add(page,'div','pv-columns');
        const chart=add(columns,'section','pv-section');
        add(chart,'h2','','日別の時間');
        add(chart,'p','pv-hint',days===1?'今日の時間帯と活動ログを下に表示しています。':'日付を選ぶと、その日の時間帯や活動ログを確認できます。');
        const chartScroll=add(chart,'div','pv-chart-scroll');
        const chartInner=add(chartScroll,'div','pv-chart');
        const max=Math.max(1,...stats.daily.map(d=>d.ms));
        const bars=stats.daily.map((d,i)=>{
          const col=add(chartInner,'div','pv-day');
          const b=button(col,'',()=>showDay(d.date),'pv-bar-button');
          const label=shortDate(d.date)+' '+duration(d.ms);
          b.title=label;b.setAttribute('aria-label',label);
          const bar=add(b,'span','pv-bar');
          bar.style.height=(d.ms?Math.max(3,d.ms/max*100):0)+'%';
          add(b,'span','pv-day-label',d.date.slice(5).replace('-','/'));
          b.addEventListener('keydown',e=>{
           const j=({ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:stats.daily.length-1})[e.key];
           if(bars[j]){e.preventDefault();bars[j].focus()}
          });
          return b;
        });
        const detail=add(chart,'div','pv-chart-detail');
        detail.setAttribute('aria-live','polite');
        const chapters=add(columns,'section','pv-section');
        const items=add(page,'div','pv-records');
        const scope=add(items,'div','pv-scope');
        const content=add(items,'div');
        const filter=slot==='all'?'すべての記録':api.slotName(slot);
        function showDay(date){
          day=days===1?stats.daily[0].date:date;
          const n=stats.daily.findIndex(d=>d.date===day);
          if(n<0)day=null;
          shown=day?api.summarize(data,{slot,days,day,now}):stats;
          bars.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
          if(n>=0){
           const col=bars[n].parentElement;
           chartScroll.scrollLeft=col.offsetLeft+(col.offsetWidth-chartScroll.clientWidth)/2;
          }else chartScroll.scrollLeft=chartScroll.scrollWidth;
          const period=day?shortDate(day):shortDate(stats.daily[0].date)+' ～ '+shortDate(stats.daily.at(-1).date);
          detail.replaceChildren();
          function navigate(index,direction){
            showDay(stats.daily[index].date);
            const repeat=detail.querySelectorAll('button')[direction];
            (repeat&&!repeat.disabled?repeat:bars[index]).focus({preventScroll:true});
          }
          const prev=button(detail,'前日',()=>navigate(n-1,0));prev.disabled=n<1;
          add(detail,'strong','',day?shortDate(day)+'　'+duration(shown.totalMs):'期間全体');
          const next=button(detail,'翌日',()=>navigate(n+1,1));next.disabled=n<0||n+1>=bars.length;
          if(!day){
           prev.remove();next.remove();
           const recent=stats.daily.slice().reverse().find(d=>d.ms);
           if(recent)button(detail,'直近のプレイ日',()=>{showDay(recent.date);bars[stats.daily.indexOf(recent)].focus({preventScroll:true});});
          }
          if(days===1){prev.remove();next.remove()}
          chapters.replaceChildren();
          add(chapters,'h2','',day?'この日のお話ごとの時間':'お話ごとの時間');
          if(!shown.chapters.length)add(chapters,'p','pv-empty','時間記録はありません。');
          else{
           const list=add(chapters,'ul','pv-chapters');
           shown.chapters.forEach(c=>{
             const row=add(list,'li','pv-chapter');add(row,'span','',api.chapterName(c.chapter,c.slot));add(row,'strong','',duration(c.ms));
           });
           if(shown.chapters.some(c=>c.slot==='main'))add(chapters,'p','pv-hint','本編の部室で過ごした時間は次の話に含まれます。');
          }
          scope.replaceChildren();
          const heading=add(scope,'div');
          add(heading,'strong','',period+'　／　'+shown.sessionCount+'回');
          add(heading,'span','',filter);
          if(day&&days>1)button(scope,'期間全体に戻す',()=>{showDay(null);bars[n].focus({preventScroll:true});});
          content.replaceChildren();
          breakdown(content,shown,day);
          activityList(content,shown,day);
          csvInfo.textContent=`保存範囲　${period}　／　${filter}`;
        }
        showDay(day);
      }
      const footer = add(page, 'footer', 'pv-footer');
      add(footer, 'h2', '', '設定と記録');
      const tools = add(footer, 'div', 'pv-tools');
      button(tools, 'PINを変更', api.changePin);
      button(tools, '全期間の記録を削除', api.clear, 'pv-button pv-danger');
      const csv = button(tools, 'CSVを保存', () => api.exportCsv(shown,slot)); csv.disabled = !shown;
      footer.appendChild(csvInfo);
      add(footer, 'p', 'pv-hint', 'このブラウザの直近90日が対象です。保存枠を上書きしても以前の記録は残ります。全期間の記録を削除しても、ゲームのセーブとPINは残ります。');
    }
    const latest=()=>{
      const chart=root.querySelector('.pv-chart-scroll');
      if(!chart)return;
      const col=chart.querySelector('[aria-pressed="true"]')?.parentElement;
      chart.scrollLeft=col?col.offsetLeft+(col.offsetWidth-chart.clientWidth)/2:chart.scrollWidth;
    };
    window.addEventListener('resize',latest);
    render();
    return () => { window.removeEventListener('resize',latest); root.replaceChildren(); };
  }
  window.ParentView = { mount };
})(window);
