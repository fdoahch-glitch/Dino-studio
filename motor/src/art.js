'use strict';
/* Utilidades de dibujo: tinta gruesa, color plano y una sombra. Todo el arte del juego sale de aquí. */
const INK='#1b1420', PI=Math.PI, D=PI/180;
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// curva suave por puntos; un tercer valor 1 marca esquina
function sm(p,closed=true){
  const q=new Path2D(),n=p.length,g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];
  q.moveTo(p[0][0],p[0][1]);
  for(let i=0;i<(closed?n:n-1);i++){
    const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=.175,u=b[2]?0:k,v=c[2]?0:k;
    q.bezierCurveTo(b[0]+(c[0]-a[0])*u,b[1]+(c[1]-a[1])*u,c[0]-(d[0]-b[0])*v,c[1]-(d[1]-b[1])*v,c[0],c[1]);
  }
  if(closed)q.closePath();return q;
}
// miembro con grosor variable
function limb(p,w){
  const L=[],R=[],n=p.length;
  for(let i=0;i<n;i++){
    const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
    L.push([p[i][0]+nx*w[i],p[i][1]+ny*w[i]]);R.unshift([p[i][0]-nx*w[i],p[i][1]-ny*w[i]]);
  }
  return sm([...L,...R]);
}
const ell=(x,y,a,b,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
const poly=(...p)=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();return q};
function line(c,p,w,col){c.lineWidth=w;c.strokeStyle=col;c.stroke(p)}
function leaf(c,x,y,l,w,a){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.4,-w,l,0);c.quadraticCurveTo(l*.4,w,0,0);c.restore()}

/* ---------- vegetación ---------- */
function fern(c,x,y,len,a,bend,col,lit,ink,lw=2.5){
  const n=Math.round(len/8),pts=[];let px=x,py=y,an=a;
  for(let i=0;i<=n;i++){pts.push([px,py,an]);an+=bend/n;px+=Math.cos(an)*len/n;py+=Math.sin(an)*len/n}
  for(let pass=ink?0:1;pass<2;pass++){
    for(let i=1;i<=n;i++){const[u,v,r]=pts[i],k=i/n,l=len*.3*Math.sin(PI*(.18+.8*k))+3;
      for(const s of[-1,1]){leaf(c,u,v,l,Math.max(3,l*.17),r+s*(1.15-.4*k));
        if(!pass){c.lineWidth=lw*2;c.strokeStyle=ink;c.stroke()}else{c.fillStyle=(s<0)===(Math.cos(a)>=0)?lit:col;c.fill()}}}
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));
    c.lineWidth=pass?3:3+lw*2;c.strokeStyle=pass?lit:ink;c.stroke();
  }
}
function nalca(c,x,y,r,a,R,col,lit,ink){ // hoja gigante chilena
  c.save();c.translate(x,y);c.rotate(a);c.scale(1,.78);
  const p=[],n=11;
  for(let i=0;i<=n*2;i++){const t=-PI*.93+i/(n*2)*PI*1.86,k=i%2?.8+R()*.05:1+R()*.1;p.push([Math.cos(t)*r*k+r*.35,Math.sin(t)*r*k,i%2])}
  p.push([r*.05,0,1]);const q=sm(p);
  c.fillStyle=col;c.fill(q);c.save();c.clip(q);c.fillStyle=lit;c.translate(-r*.08,-r*.2);c.fill(q);c.restore();
  c.save();c.clip(q);for(let i=0;i<7;i++){const t=(-.75+i*.25)*PI*.95;c.beginPath();c.moveTo(r*.05,0);c.quadraticCurveTo(r*.35+Math.cos(t)*r*.4,Math.sin(t)*r*.55,r*.35+Math.cos(t)*r,Math.sin(t)*r);c.lineWidth=r*.035;c.strokeStyle=col;c.stroke()}c.restore();
  line(c,q,3.5,ink);c.restore();
}
function mass(c,x,y,w,h,R,cols,ls,ink){ // follaje pintado hoja por hoja
  const n=Math.round(w*h/(ls*ls)*1.1);
  if(ink){c.fillStyle=ink;for(let i=0;i<n*.5;i++){const t=R()*7;leaf(c,x+Math.cos(t)*w*.5,y+Math.sin(t)*h*.5,ls*1.3,ls*.5,t+(R()-.5));c.fill()}}
  c.fillStyle=cols[0];c.beginPath();c.ellipse(x,y,w*.52,h*.52,0,0,7);c.fill();
  cols.forEach((col,k)=>{c.fillStyle=col;const m=k?n*.42:n*.7;
    for(let i=0;i<m;i++){const t=R()*7,d=Math.sqrt(R())*(k?.44:.52),u=Math.cos(t)*w*d-k*w*.035,v=Math.sin(t)*h*d-k*h*.09;
      leaf(c,x+u,y+v,ls*(1.1-k*.14),ls*.36,Math.atan2(v+h*.25,u)+(R()-.5)*1.2);c.fill()}});
}
function arauc(c,x,y,h,R,col,lit){
  c.fillStyle=col;c.fill(limb([[x,y],[x+3,y-h*.5],[x,y-h]],[h*.035,h*.022,h*.012]));
  for(let i=0;i<7;i++){const k=i/6,yy=y-h*(.66+.36*k),l=h*.27*(1-k*.62);
    for(const s of[-1,1])for(let j=0;j<3;j++){const e=l*(1-j*.27),yo=j*h*.014;
      c.beginPath();c.moveTo(x,yy+yo);c.quadraticCurveTo(x+s*e*.6,yy+yo+h*.035,x+s*e,yy+yo-h*.035);c.lineWidth=h*.026;c.lineCap='round';c.strokeStyle=j||s>0?col:lit;c.stroke()}}
}
function copihue(c,x,y,s,ink){
  for(const a of[-.38,.38,0]){c.save();c.translate(x,y);c.rotate(a);const p=sm([[0,0,1],[-5*s,8*s],[-4*s,20*s],[0,27*s,1],[4*s,20*s],[5*s,8*s]]);
    c.fillStyle=a?'#c21f3f':'#ee3f58';c.fill(p);if(ink)line(c,p,2,ink);c.restore()}
}
function trunk(c,R,x,y,h,w,o){
  const b=(R()-.5)*w,p=sm([[x-w*1.25,y+6,1],[x-w*.7,y-w*.35],[x-w*.5,y-h*.25],[x-w*.42+b,y-h*.6],[x-w*.45+b,y-h,1],[x+w*.45+b,y-h,1],[x+w*.42+b,y-h*.6],[x+w*.52,y-h*.25],[x+w*.75,y-w*.3],[x+w*1.35,y+6,1],[x+w*.45,y-w*.02],[x,y+10],[x-w*.5,y-w*.02]]);
  c.fillStyle=o.sh;c.fill(p);c.save();c.clip(p);
  c.fillStyle=o.c;c.save();c.translate(-w*.3,0);c.fill(p);c.restore();
  c.fillStyle=o.l;c.save();c.translate(-w*.78,0);c.fill(p);c.restore();
  c.lineCap='round';
  for(let i=0;i<h/16;i++){const u=x+(R()-.5)*w+b*.5,v=y-R()*h,l=20+R()*50;c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(u+(R()-.5)*9,v+l*.5,u+(R()-.5)*7,v+l);c.lineWidth=1.500+R()*2.500;c.strokeStyle=o.sh;c.stroke()}
  // musgo
  for(let i=0;i<o.moss;i++){const v=y-R()*h*.95,sd=R()<.7?-1:1;for(let j=0;j<12;j++){c.fillStyle=j<6?o.m1:o.m2;leaf(c,x+sd*w*.5+b*.5+(R()-.5)*w*.55,v+(R()-.5)*60-(j<6?0:6),20,7,PI/2+(R()-.5));c.fill()}}
  c.restore();if(o.ink)line(c,p,o.lw,o.ink);
}
