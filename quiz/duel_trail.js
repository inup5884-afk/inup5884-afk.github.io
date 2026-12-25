// One spare history entry keeps the phone's back button inside the game:
// every press acts like the back button on the screen until the title is reached.
window.createQuizTrail=({screen,back,arrive,view=window})=>{
  const history=view.history;
  let popping=false;
  const inside=()=>!!history.state?.quiz;
  function sync(){
    if(!history?.pushState)return;
    if(screen()==='title'){
      if(inside()&&!popping){popping=true;history.back()}
    }else if(!inside())history.pushState({quiz:true},'');
  }
  if(history?.pushState)view.addEventListener('popstate',()=>{
    const ours=popping;
    popping=false;
    // Opening an invitation or a shared result in a tab that already shows the title is not a step back.
    if(/^#(join=\d{6}|daily)$/.test(view.location.hash)){
      if(screen()==='title')arrive();
    }else if(!ours&&!inside()&&screen()!=='title')back();
    sync();
  });
  return {sync};
};
