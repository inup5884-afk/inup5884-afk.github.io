// A checkpoint describes one unfinished solo round. Keep the questions, answers,
// sources and illustrations in the course data, storing only references here.
window.quizCheckpoint=(()=>{
  const key=q=>window.quizLearning.key(q);
  function check(ok){if(!ok)throw new Error('保存した問題と教材が一致しません')}
  const signature=q=>key({prompt:JSON.stringify([q.prompt,q.picture?.alt,q.choices.map(c=>[c.value,c.display])]),answer:q.answer});
  function encode(quiz,round,answers,used){
    const questions=round.map(q=>{
      if(!quiz)return [key(q),signature(q)];
      const list=q.wrong||q.candidates;
      return [q.deckIndex,signature(q),...q.choices.slice(1).map(c=>list.indexOf(c.value))];
    });
    const history=answers.map(({question,chosen,race})=>{
      const me=question.choices.indexOf(chosen);
      if(!race)return [me];
      const cpu=question.choices.findIndex(c=>c.display===race.answer);
      return [me,cpu,race.first,race.letter,race.ms??null];
    });
    return {version:1,questions,history,used};
  }
  function decode(data,quiz,pool){
    const {version,questions,history,used,slot}=data;
    check(version===1&&Array.isArray(questions)&&questions.length===20&&Array.isArray(history)&&history.length>=1&&history.length<=20);
    check(Array.isArray(used)&&used.every(n=>[0,1,2].includes(n)));
    const source=quiz?Object.values(window.quizDeck.byGenre).flat():new Map(pool.map(q=>[key(q),q]));
    const round=questions.map(([id,stamp,...indices])=>{
      let q=quiz?source[id]:source.get(id);
      check(q);
      if(quiz){
        const list=q.wrong||q.candidates;
        check(indices.length===3&&indices.every(i=>Number.isInteger(i)&&list[i]!==undefined));
        const choices=[q.answer,...indices.map(i=>list[i])].map(value=>({value,display:value}));
        q={...q,choices};
      }
      if(signature(q)!==stamp){
        // Saved before this question received its own fourth choice.
        q={...q,choices:q.choices.map(c=>c.value==='__extra__'?{...c,display:'どれにも当てはまらない'}:c)};
        check(signature(q)===stamp);
      }
      return q;
    });
    const answers=history.map(([me,cpu,first,letter,ms],i)=>{
      const question=round[i],chosen=question.choices[me];
      const expected=question.choices.find(c=>c.value===question.answer);
      check(chosen&&expected);
      const correct=chosen===expected;
      let race;
      if(slot){
        const npc=question.choices[cpu];
        check(npc&&typeof first==='boolean'&&/^[ABCD]$/.test(letter));
        race={first,point:window.quizSprint.outcome(first,correct,npc===expected),letter,answer:npc.display,ms};
      }
      return {question,chosen,expected,correct,race};
    });
    return {round,answers,used};
  }
  return {encode,decode};
})();
