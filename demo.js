// times tables on a circle: chord from point n to point k*n
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d'),slider=$('k'),btn=$('play'),N=220;
let k=2,last=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!playing)k=34; // a still, detailed pattern

function draw(){
  const d=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
  if(!W)return;
  if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=W*d;cv.height=H*d}
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);
  const light=document.documentElement.dataset.theme==='light';
  const R=Math.min(W,H)/2-14;
  const pt=t=>{const a=Math.PI+2*Math.PI*t/N;return [W/2+R*Math.cos(a),H/2+R*Math.sin(a)]};
  ctx.lineWidth=.8;
  for(let n=1;n<N;n++){
    ctx.strokeStyle=`hsla(${(n/N*360+k*14)%360},80%,${light?42:68}%,.55)`;
    ctx.beginPath();ctx.moveTo(...pt(n));ctx.lineTo(...pt(n*k%N));ctx.stroke();
  }
  slider.value=k;$('kv').textContent=k.toFixed(2);
}
function frame(t){
  if(last!==null&&playing){
    k+=Math.min(t-last,50)*.00025; // speed: raise for faster
    if(k>51)k=2;
    draw();
  }
  last=t;requestAnimationFrame(frame);
}
function setPlaying(p){playing=p;btn.textContent=p?'Pause':'Play'}
btn.onclick=()=>setPlaying(!playing);
slider.addEventListener('input',()=>{k=+slider.value;setPlaying(false);draw()});
window.addEventListener('resize',draw);
window.addEventListener('themechange',draw);
setPlaying(playing);draw();requestAnimationFrame(frame);
