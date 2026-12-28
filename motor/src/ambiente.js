'use strict';
/* Luz de ambiente: cada escenario tiene su propio tono, sus rayos y sus reflejos.
   El tono se pinta una sola vez, dentro de las capas del fondo, así que no cuesta nada al jugar.
   Los rayos y los reflejos solo aparecen con efectos (calidad Media o más). */
/* a: tono de arriba, b: tono de abajo, k: cuánto tiñe, o: cuánto oscurece; r: color del rayo, x: de dónde viene, f: su fuerza */
const AMB={
 fiesta:{a:'#ffd890',b:'#a04a5a',k:.4,r:'255,226,150',x:.8,f:.3},torre:{a:'#ffc070',b:'#7a3a6a',k:.45,r:'255,206,130',x:.88,f:.36},
 guerra:{a:'#ffa860',b:'#6a2a5a',k:.45,r:'255,180,110',x:.85,f:.36},bosque:{a:'#ffec90',b:'#0f5a5c',k:.45,r:'255,240,140',x:.8,f:.5},
 lenga:{a:'#ffd070',b:'#8a2a3a',k:.45,r:'255,214,130',x:.82,f:.46},rio:{a:'#fff0b0',b:'#1f5f9a',k:.45,r:'255,238,160',x:.86,f:.36},
 pampa:{a:'#fff0a8',b:'#9a6a2a',k:.42,r:'255,234,160',x:.85,f:.27},cueva:{a:'#7ab0ff',b:'#3a1f7a',k:.5,r:'150,190,255',x:.62,f:.42},
 flores:{a:'#fff4b0',b:'#3a9a5a',k:.4,r:'255,246,180',x:.84,f:.23},boda:{a:'#ffe0c0',b:'#d0609a',k:.35,r:'255,226,214',x:.84,f:.2},
 huesos:{a:'#ffa07a',b:'#4a1f7a',k:.45,r:'255,170,130',x:.86,f:.34},lava:{a:'#ff9a4a',b:'#7a1020',k:.45,r:'255,130,50',x:.75,f:.32,ab:1},
 fabrica:{a:'#ffd070',b:'#7a3a1f',k:.42,r:'255,206,110',x:.78,f:.42},muelle:{a:'#ffe8b0',b:'#2a5a8a',k:.4,r:'255,236,176',x:.86,f:.28},
 barco:{a:'#ffd090',b:'#a03a4a',k:.42,r:'255,216,140',x:.84,f:.34},desierto:{a:'#ffd880',b:'#a0405a',k:.45,r:'255,216,130',x:.85,f:.36},
 noche:{a:'#8a90ff',b:'#3a1f6a',k:.42,r:'170,180,255',x:.82,f:.3},nave:{a:'#b0ff80',b:'#3a1f9a',k:.32,r:'170,255,130',x:.6,f:.3},
 arena:{a:'#ffe090',b:'#a0502a',k:.4,r:'255,226,150',x:.8,f:.38},techo:{a:'#ffc080',b:'#8a2a6a',k:.42,r:'255,200,130',x:.8,f:.4},
 humedal:{a:'#f0f0a0',b:'#1f5a4a',k:.45,r:'236,240,160',x:.82,f:.44},templo:{a:'#c8ffd0',b:'#0f5a6a',k:.42,r:'200,255,210',x:.76,f:.4},
 luna:{a:'#a0c0ff',b:'#2a2a7a',k:.42,r:'190,210,255',x:.82,f:.24},nieve:{a:'#fff4d8',b:'#4a80c8',k:.42,r:'255,248,220',x:.85,f:.17},
 hielo:{a:'#e0f8ff',b:'#2a5ab0',k:.4,r:'220,246,255',x:.78,f:.24},fome:{a:'#b0a8d8',b:'#3a2a5a',k:.4,r:'200,190,236',x:.78,f:.26},
 fomenoche:{a:'#b090ff',b:'#2a1a5a',k:.42,r:'186,160,250',x:.82,f:.28}};
for(const k in AMB)THEMES[k].am=AMB[k];
/* tiñe un lienzo recién pintado, sin tocar lo transparente (nubes y resplandores quedan igual). d: cuánto, según la lejanía de la capa */
function tine(cn,w,h,d,am){
  const s=lienzo(w,h),x=s.getContext('2d'),q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,am.a);q.addColorStop(1,am.b);x.drawImage(cn,0,0);
  x.globalCompositeOperation='soft-light';x.globalAlpha=am.k*d;x.fillStyle=q;x.fillRect(0,0,w,h);if(am.o){x.globalCompositeOperation='multiply';x.globalAlpha=am.o;x.fillStyle=am.a;x.fillRect(0,0,w,h)}const g=cn.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-atop';g.drawImage(s,0,0);return cn}
/* ---------- rayos de luz ---------- */
let RAYO=null,rayoK='';
function armaRayos(am){const w=W/2|0,h=H/2;const A=[[.45,.045],[.78,.03],[.98,.07],[1.32,.04],[1.52,.03],[1.74,.08],[2.15,.05]],c=lienzo(w,h),x=c.getContext('2d'),sx=W*am.x,sy=am.ab?H+90:-120,s=am.ab?-1:1,L=1100;x.scale(.5,.5);
  x.filter='blur(7px)';for(const[a,d]of A){const u=s*(PI/2+(a-.75)*.62),q=x.createRadialGradient(sx,sy,60,sx,sy,L*.82);[[0,.75],[.5,.4],[1,0]].forEach(([p,v])=>q.addColorStop(p,`rgba(${am.r},${v})`));x.fillStyle=q;x.fill(poly([sx-20,sy],[sx+20,sy],[sx+Math.cos(u-d)*L,sy+Math.sin(u-d)*L],[sx+Math.cos(u+d)*L,sy+Math.sin(u+d)*L]))}
  x.filter='none';const y=am.ab?H:-20,q=x.createRadialGradient(sx,y,0,sx,y,420);[[0,.8],[.35,.28],[1,0]].forEach(([p,v])=>q.addColorStop(p,`rgba(${am.r},${v})`));x.fillStyle=q;x.fillRect(0,0,W,H);RAYO=foto(c)}
function rayos(X,t,am){const id=am.r+am.x+W;if(rayoK!=id){rayoK=id;armaRayos(am)}
  const c0=Game.mode=='play'&&g?solClima():1;if(!c0)return;
  const a=X.globalAlpha*c0,a0=X.globalAlpha;X.globalCompositeOperation='lighter';
  X.globalAlpha=a*am.f*1.25*(.8+Math.sin(t*.6)*.2);X.drawImage(RAYO,Math.sin(t*.21)*14-20,0,W+40,H);X.globalAlpha=a0;X.globalCompositeOperation='source-over'}
/* ---------- reflejos ---------- */
/* da vuelta lo que ya está pintado sobre la orilla y lo ondula. v: cuánto se nota, on: cuánto se mueve (0 es piso pulido) */
let ESPEJO=null;
function reflejo(X,t,v,on,am){const w=W/2|0,h=GY/2|0,D=H-GY,m=X.getTransform();if(m.b||m.c)return;if(!ESPEJO||ESPEJO.width!=w||ESPEJO.height!=h)ESPEJO=lienzo(w,h);
  const f=ESPEJO.getContext('2d');f.globalCompositeOperation='copy';f.setTransform(1,0,0,-1,0,h);f.drawImage(X.canvas,m.e,m.f,W*m.a,GY*m.d,0,0,w,h);
  const dv=y=>Math.round(m.f+y*m.d),a=X.globalAlpha;X.setTransform(m.a,0,0,1,m.e,0);
  for(let y=0;y<D;){const p=y/D,l=on?(FX>1?5:9)+y*.05:10,y0=dv(GY+y),y1=dv(GY+Math.min(D,y+l)),o=on*(Math.sin(y*.19-t*2.3)*(1.5+p*9)+Math.sin(y*.07+t*1.4)*(1+p*6)),sy=y*.62;X.globalAlpha=a*v*(1-p*.75);X.drawImage(ESPEJO,0,sy,w,Math.min(l*.5,h-sy),o-14,y0,W+28,y1-y0);y+=l}
  X.setTransform(m);X.globalAlpha=a;if(!on)return;
  X.fillStyle='#143c4630';X.fillRect(-20,GY-2,W+40,5);X.fillStyle='#143c4618';X.fillRect(-20,GY+3,W+40,7);
  // chispas de sol sobre el agua
  X.fillStyle=`rgb(${am.r})`;const cx=W*am.x;for(let i=0;i<FX*18;i++){const u=(i*.618)%1,b=Math.sin(t*2.6+i*1.9);if(b<=0)continue;const an=(16+u*60)*b;X.globalAlpha=a*.6*b;X.beginPath();X.ellipse(cx+Math.sin(i*7.3)*(60+u*210)-an/2,GY+14+u*u*(D-20),an,1.2+u*2.4,0,0,7);X.fill()}X.globalAlpha=a}
