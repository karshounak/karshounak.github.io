const $=id=>document.getElementById(id);
let solved={},flt='all';
try{solved=JSON.parse(localStorage.getItem('mathophilic-solved'))||{}}catch(e){}

// problem list
const list=$('list'),q=$('q');
// one list on the page; each problem keeps the key it had on the old separate pages
const PROBLEMS=[...LIMITS,...CONTINUITY];
const KEYS=[...LIMITS.map((_,i)=>'limits:'+i),...CONTINUITY.map((_,i)=>'continuity:'+i)];
// keep ticks saved by the earliest version (numbered 0 to 15)
KEYS.forEach(k=>{const [t,n]=k.split(':'),i=+n,old=t==='limits'?(i<5?i:-1):(i<11?5+i:-1);if(!(k in solved)&&solved[old])solved[k]=true});
PROBLEMS.forEach(([html,hint],i)=>{
  const key=KEYS[i];
  const d=document.createElement('article');
  d.className='p';
  d.innerHTML='<div class="n">'+(i+1)+'</div><div class="txt">'+html+'</div><div class="row"><label><input type="checkbox"> Solved</label><button class="hintbtn" type="button" aria-expanded="false">Show hint</button></div><div class="hint" hidden><strong>Hint.</strong> '+hint+'</div>';
  const hb=d.querySelector('.hintbtn'),hd=d.querySelector('.hint'),cb=d.querySelector('input');
  hb.onclick=()=>{const o=hd.hidden;hd.hidden=!o;hb.setAttribute('aria-expanded',o);hb.textContent=o?'Hide hint':'Show hint'};
  cb.checked=!!solved[key];d.classList.toggle('done',cb.checked);
  cb.onchange=()=>{solved[key]=cb.checked;d.classList.toggle('done',cb.checked);try{localStorage.setItem('mathophilic-solved',JSON.stringify(solved))}catch(e){}apply()};
  list.appendChild(d);
});

function apply(){
  const s=q.value.trim().toLowerCase();let shown=0,done=0;
  [...list.children].forEach((d,i)=>{
    const isDone=!!solved[KEYS[i]];if(isDone)done++;
    const ok=(flt!=='todo'||!isDone)&&PROBLEMS[i][0].toLowerCase().includes(s);
    d.hidden=!ok;if(ok)shown++;
  });
  $('empty').hidden=shown>0;
  $('count').textContent=done+' of '+PROBLEMS.length+' solved';
}
function setFilter(f){
  flt=f;document.querySelectorAll('.bar button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));apply();
}
document.querySelectorAll('.bar button').forEach(b=>b.onclick=()=>setFilter(b.dataset.f));
q.addEventListener('input',apply);

// math rendering
window.addEventListener('load',()=>{
  if(window.renderMathInElement)renderMathInElement(list,{
    delimiters:[{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false}],throwOnError:false});
});

apply();
