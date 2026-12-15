(() => {
  'use strict';
  const library=document.getElementById('topic-library');
  if(!library)return;
  const select=library.querySelector('select');
  const list=library.querySelector('.topic-library-list');
  const entries=[...list.children];
  const status=library.querySelector('.topic-sort-status');
  const valid=value=>value==='asc'||value==='desc';
  const apply=(order,remember)=>{
    const direction=order==='asc'?1:-1;
    const sorted=[...entries].sort((a,b)=>direction*(Number(a.dataset.time)-Number(b.dataset.time)||Number(a.dataset.rank)-Number(b.dataset.rank)));
    const fragment=document.createDocumentFragment();
    sorted.forEach((entry,index)=>{entry.querySelector('.topic-entry-number').textContent=String(index+1).padStart(2,'0');fragment.append(entry);});
    list.append(fragment);select.value=order;
    status.textContent=`共 ${entries.length} 篇，按时间${order==='asc'?'早到晚':'晚到早'}排列`;
    if(remember){
      try{localStorage.setItem('charge-topic-order',order);}catch{}
      const url=new URL(location.href);url.searchParams.set('order',order);
      history.replaceState(history.state,'',url);
    }
  };
  const requested=new URL(location.href).searchParams.get('order');
  let saved;try{saved=localStorage.getItem('charge-topic-order');}catch{}
  apply(valid(requested)?requested:valid(saved)?saved:'desc',false);
  select.addEventListener('change',()=>{if(valid(select.value))apply(select.value,true);});
})();
