// Simson lines of a fixed triangle envelope Steiner's deltoid
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),TAU=Math.PI*2;
const V=[1.75,3.75,5.85]; // triangle vertices, as angles on the circle
const sum=V[0]+V[1]+V[2];
const on=a=>[Math.cos(a),-Math.sin(a)];
const H=V.map(on).reduce((s,p)=>[s[0]+p[0],s[1]+p[1]]);
const C=[H[0]/2,H[1]/2]; // nine-point centre = centre of the deltoid
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// bounding box of circle and deltoid
const pts=[[-1,-1],[1,1]];
for(let t=0;t<TAU;t+=.05)for(const s of[-1,1]){const l=line(t);pts.push([l.m[0]+s*l.d[0],l.m[1]+s*l.d[1]])}
const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);

// Simson line of P: centre m on the nine-point circle, unit direction d
function line(t){
  const P=on(t),a=(sum-t)/2;
  return {P,m:[(P[0]+H[0])/2,(P[1]+H[1])/2],d:on(a)};
}
function draw(T,drawn){
  const d=window.devicePixelRatio||1,W=cv.clientWidth,h=cv.clientHeight;
  if(!W)return;
  if(cv.width!==Math.round(W*d)||cv.height!==Math.round(h*d)){cv.width=W*d;cv.height=h*d}
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,h);
  const S=Math.max(Math.min(W,h),Math.max(W,h)*.7)/(x1-x0)*0.75; // size of the figure
  const X=p=>[W/2+(p[0]-(x0+x1)/2)*S,h/2+(p[1]-(y0+y1)/2)*S];
  const light=document.documentElement.dataset.theme==='light';
  const css=getComputedStyle(document.documentElement),col=n=>css.getPropertyValue(n).trim();
  const seg=(a,b,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...X(a));ctx.lineTo(...X(b));ctx.stroke()};
  const dot=(p,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(...X(p),r,0,TAU);ctx.fill()};
  const ring=(c,r)=>{ctx.strokeStyle=col('--line');ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(...X(c),r*S,0,TAU);ctx.stroke()};
  const ends=l=>[[l.m[0]-l.d[0],l.m[1]-l.d[1]],[l.m[0]+l.d[0],l.m[1]+l.d[1]]];
  // trail: newest lines brightest, hue turns with P
  const step=TAU/240,n=Math.min(240,Math.floor(drawn/step));
  for(let i=n;i>0;i--){
    const t=Math.floor(T/step-i+1)*step;
    seg(...ends(line(t)),`hsla(${200+80*Math.sin(t)},85%,${light?45:70}%,${.08+.5*(1-i/240)**2})`,1);
  }
  ring([0,0],1);ring(C,.5);
  const tri=V.map(on);
  tri.forEach((p,i)=>seg(p,tri[(i+1)%3],col('--muted'),1.4));
  const l=line(T);
  tri.forEach((A,i)=>{ // feet of the perpendiculars from P
    const B=tri[(i+1)%3],u=[B[0]-A[0],B[1]-A[1]];
    const k=((l.P[0]-A[0])*u[0]+(l.P[1]-A[1])*u[1])/(u[0]**2+u[1]**2),F=[A[0]+k*u[0],A[1]+k*u[1]];
    ctx.setLineDash([3,4]);seg(l.P,F,col('--muted'),1);ctx.setLineDash([]);
    dot(F,3.5,col('--ink'));
  });
  seg(...ends(l),col('--accent'),2.5);
  dot(l.P,6,col('--accent'));
}
let T=0,drawn=still?TAU:0,last=null;
const redraw=()=>draw(T,drawn);
function frame(t){
  if(last!==null){const s=Math.min(t-last,50)*.00035;T+=s;drawn+=s;redraw()} // .00035 sets the speed
  last=t;requestAnimationFrame(frame);
}
window.addEventListener('resize',redraw);
window.addEventListener('themechange',redraw);
redraw();if(!still)requestAnimationFrame(frame);
