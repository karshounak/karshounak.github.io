const $=id=>document.getElementById(id);
// epsilon-delta demo
const cv=$('cv'),ctx=cv.getContext('2d'),eps=$('eps'),root=document.documentElement;
function draw(){
  const d=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
  if(!W)return;
  cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  const px=x=>30+x/2.2*(W-44),py=y=>H-24-y/3*(H-40);
  const e=+eps.value,dl=Math.sqrt(1+e)-1,cs=getComputedStyle(root),C=n=>cs.getPropertyValue(n).trim();
  ctx.fillStyle='rgba(138,180,255,.16)';
  ctx.fillRect(px(0),py(1+e),W-px(0)-14,py(Math.max(0,1-e))-py(1+e));
  ctx.fillStyle='rgba(111,207,151,.22)';
  ctx.fillRect(px(1-dl),py(3),px(1+dl)-px(1-dl),py(0)-py(3));
  ctx.strokeStyle=C('--muted');ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(30,10);ctx.lineTo(30,H-24);ctx.lineTo(W-14,H-24);ctx.stroke();
  ctx.strokeStyle=C('--ink');ctx.lineWidth=2.5;ctx.beginPath();
  for(let x=0;x<=Math.sqrt(3);x+=.01)x?ctx.lineTo(px(x),py(x*x)):ctx.moveTo(px(x),py(x*x));
  ctx.stroke();
  ctx.fillStyle=C('--accent');ctx.beginPath();ctx.arc(px(1),py(1),6,0,7);ctx.fill();
  ctx.fillStyle=C('--muted');ctx.font='13px "Familjen Grotesk",sans-serif';
  ctx.fillText('1',px(1)-3,H-8);ctx.fillText('L = 1',34,py(1)-6);
  $('dl').textContent=dl.toFixed(4);
}
eps.addEventListener('input',draw);window.addEventListener('resize',draw);

window.addEventListener("themechange",draw);
draw();
