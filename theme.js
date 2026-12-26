(function(){
  const tb=document.getElementById('theme'),root=document.documentElement;
  function set(t){
    root.dataset.theme=t;tb.textContent=t==='dark'?'Light mode':'Dark mode';
    window.dispatchEvent(new Event('themechange'));
  }
  tb.onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';set(t);try{localStorage.setItem('mathophilic-theme',t)}catch(e){}};
  let s=null;try{s=localStorage.getItem('mathophilic-theme')}catch(e){}
  set(s==='light'?'light':'dark');
})();
