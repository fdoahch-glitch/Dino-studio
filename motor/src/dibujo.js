'use strict';
/* Pinta el mundo: objetos, vecinos, mascotas, proyectiles, efectos y personajes ordenados por profundidad. */
const NP={box:sm([[-52,0,1],[-56,-28],[-50,-60,1],[0,-64],[51,-59,1],[55,-30],[52,0,1],[0,3]]),
 tv:sm([[-66,0,1],[-70,-50],[-64,-98,1],[0,-104],[66,-97,1],[70,-48],[65,0,1],[0,4]]),
 scr:sm([[-54,-18],[-56,-52],[-50,-84],[-4,-89],[28,-85],[34,-52],[31,-17],[-8,-13]])};
function bone(x0,y0,x1,y1,w){const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0);c.save();c.translate(x0,y0);c.rotate(a);
  part(sm([[0,-w*.5],[l-w,-w*.5],[l,-w*1.200],[l+w*.8,-w*.4],[l+w*.4,0],[l+w*.8,w*.4],[l,w*1.200],[l-w,w*.5],[0,w*.5]]),C.bo,C.bs,null,-1,-2,3);c.restore()}
function ammo(x,y,r,k){part(ell(x,y,r*k,r*k),'#e3c48f','#b08a56',()=>{c.beginPath();for(let a=0;a<14;a+=.3){const q=r*k*(1-a/14.5);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.lineWidth=2.500;c.strokeStyle='#6d4b2a';c.stroke()},-2,-3,3.500)}
function radio(t,x){c.save();c.translate(x,0);
  part(sm([[-44,4,1],[-40,-20],[-44,-38,1],[0,-43],[44,-38,1],[40,-18],[46,4,1],[0,9]]),'#9c6a41','#6d4329',()=>{c.lineWidth=2.500;c.strokeStyle='#6d4329';for(const u of[-24,-4,18]){c.beginPath();c.moveTo(u,-34);c.lineTo(u+3,2);c.stroke()}});
  c.translate(0,-40-Math.abs(Math.sin(t*6))*3);c.rotate(Math.sin(t*6)*.03);
  bone(36,-58,62,-116,5);bone(-38,-74,30,-74,7);
  part(NP.bar||(NP.bar=poly([-40,-74],[-32,-74],[-32,-56],[-40,-56])),C.stn,C.std);
  part(NP.box,C.stn,C.std,()=>{c.fillStyle=C.stl;c.fill(sm([[-46,-54],[-8,-59],[-14,-53],[-46,-48]]));c.fillStyle='#6fa04a';c.beginPath();c.ellipse(44,-58,20,7,0,0,7);c.fill()});
  const k=1+Math.max(0,Math.sin(t*12))*.12;ammo(-30,-26,17,k);ammo(30,-26,17,k);
  if(ps){c.fillStyle=INK;c.fillRect(-11,-52,22,10);c.fillStyle='#ffb347';for(let i=0;i<4;i++){const h=2+Math.abs(Math.sin(t*9+i*1.700))*6;c.fillRect(-9+i*5,-43-h,3.500,h)}c.fillStyle='#d8483a';for(const u of[-7,1,9]){c.beginPath();c.arc(u-1,-14,3,0,7);c.fill()}}
  c.restore()}
function tele(t,x){c.save();c.translate(x,0);
  part(sm([[-52,6,1],[-44,-26,1],[44,-26,1],[52,6,1],[0,10]]),C.std,'#56625f');
  c.translate(0,-24);bone(-6,-98,-40,-146,5);bone(4,-98,34,-150,5);
  part(NP.tv,C.stn,C.std,()=>{c.fillStyle=C.stl;c.fill(sm([[-60,-92],[10,-98],[0,-92],[-58,-84]]));c.fillStyle='#6fa04a';c.beginPath();c.ellipse(-58,-2,26,10,0,0,7);c.ellipse(58,-98,18,8,0,0,7);c.fill()});
  part(NP.scr,'#b9e6d2','#7fc0b4',()=>{const st=t%5>4.500;
    if(st){for(let i=0;i<50;i++){c.fillStyle=i%2?'#fff':'#41585a';c.fillRect(-56+Math.random()*92,-90+Math.random()*76,9,4)}return}
    // el Brujo Fome contando un cuento
    const m=Math.abs(Math.sin(t*5))*5;c.fillStyle='#6b3f97';c.beginPath();c.ellipse(-14,-10,26,17,0,0,7);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
    c.fillStyle='#7a1526';c.fillRect(-14,-38,32,12+m);
    let q=sm([[-18,-32+m],[8,-32+m],[22,-31+m],[18,-22+m],[-10,-20+m]]);c.fillStyle='#5b8f3a';c.fill(q);line(c,q,3,INK);
    q=sm([[-30,-28],[-32,-50],[-14,-60],[4,-54],[24,-50],[28,-38],[8,-36],[-14,-34]]);c.fillStyle='#79b445';c.fill(q);line(c,q,3,INK);
    c.fillStyle='#fff';for(const u of[4,12,20])c.fill(poly([u-3,-37],[u+3,-37],[u,-31]));
    c.beginPath();c.arc(-6,-49,5,0,7);c.fill();c.lineWidth=2;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(-5,-47,2,0,7);c.fill();c.fillRect(-12,-54,12,4);
    q=poly([-36,-54],[4,-60],[-8,-66],[-22,-88],[-26,-64]);c.fillStyle='#6b3f97';c.fill(q);line(c,q,3,INK);
    c.fillStyle='#ffffff33';for(let y=-90;y<-10;y+=7)c.fillRect(-60,y,100,2.500);c.fillStyle='#ffffff55';c.fill(poly([-50,-90],[-30,-90],[-52,-50],[-60,-50]))},-2,-2,4.500);
  ammo(50,-74,9,1);ammo(50,-48,9,1);
  if(ps){c.lineWidth=3;c.strokeStyle='#56625f';for(const y of[-30,-24,-18]){c.beginPath();c.moveTo(43,y);c.lineTo(57,y);c.stroke()}}
  c.restore()}
const FT=(n,w=0)=>`${w?'700 ':''}${n}px ${w?'"Baloo 2"':'"Lilita One"'},"Trebuchet MS",sans-serif`;
/* letras con borde: en el juego se guardan ya dibujadas (TXR es la nitidez; 0 las dibuja directo) */
let TXR=0;
function txt(X,s,x,y,n,col='#fff',al='left',o={}){if(TXR&&!o.base&&!o.max){const q=PX*TXR,k='txt'+s+'|'+n+col+(o.b||'')+(o.flat||'')+(o.lw||'')+(o.ink||'')+TXR;let t=SPR.get(k);
  if(!t){X.font=FT(n,o.b);const m=Math.ceil(n*.35+6),w=X.measureText(s).width,h=n*1.7,cn=lienzo(Math.ceil((w+m*2)*q),Math.ceil(h*q)),Y=cn.getContext('2d');Y.scale(q,q);Y.lineCap='round';const r=TXR;TXR=0;txt(Y,s,m,h/2,n,col,'left',o);TXR=r;const cw=cn.width,ch=cn.height;t={c:foto(cn),x:-m,y:-h/2,w:cw/q,h:ch/q,n:cw*ch,an:w};SPR.set(k,t)}
  const dx=al=='center'?-t.an/2:al=='right'?-t.an:0;X.drawImage(t.c,x+t.x+dx,y+t.y,t.w,t.h);return}
  X.font=FT(n,o.b);X.textAlign=al;X.textBaseline=o.base||'middle';if(o.max){let w=X.measureText(s).width;if(w>o.max){n*=o.max/w;X.font=FT(n,o.b)}}if(!o.flat){X.lineJoin='round';X.lineWidth=o.lw||Math.max(4,n*.2);X.strokeStyle=o.ink||INK;X.strokeText(s,x,y)}X.fillStyle=col;X.fillText(s,x,y)}
function wrap(X,s,max){const L=[];let l='';for(const w of s.split(' ')){const q=l?l+' '+w:w;if(X.measureText(q).width>max&&l){L.push(l);l=w}else l=q}if(l)L.push(l);return L}
function para(X,s,x,y,n,max,col,al='left',o={}){X.font=FT(n,o.b);const L=wrap(X,s,max);L.forEach((l,i)=>txt(X,l,x,y+i*n*1.2,n,col,al,o));return L.length*n*1.2}
const shadow=(X,x,z,r,y=0)=>{const k=clamp(1+y/500,.35,1);if(FX){X.drawImage(SOMBRA||sombraSuave(),x-r*k*1.22,z+2-r*k*.26,r*k*2.44,r*k*.52);return}X.fillStyle='rgba(40,18,30,.34)';X.beginPath();X.ellipse(x,z+2,r*k,r*.2*k,0,0,7);X.fill()};
const duo=(X,w,f)=>{c=X;c.lineJoin='round';c.lineCap='round';const o=OW;OW=w;for(ps=0;ps<2;ps++)f();ps=1;OW=o};
function note(X,x,y,a,col){X.save();X.translate(x,y);X.rotate(a);for(const w of[1,0]){X.fillStyle=X.strokeStyle=w?INK:col;X.lineWidth=w?9:4;X.beginPath();X.ellipse(0,0,w?9.5:6.5,w?7.5:4.8,-.4,0,7);X.fill();X.beginPath();X.moveTo(5,-2);X.lineTo(5,-24);X.quadraticCurveTo(10,-14,17,-14);X.stroke()}X.restore()}
/* globo de diálogo. (x,y) es la punta. o.max: ancho antes de cortar en líneas; o.a: punta distinta de la base; o.T: borde de arriba */
function bubble(X,s,x,y,L=0,R=W,o={}){X.font=FT(22,1);const ln=wrap(X,s,Math.min(o.max||999,R-L-54)),w=Math.max(...ln.map(l=>X.measureText(l).width))+34,h=18+ln.length*24,u=clamp(x,L+w/2+8,Math.max(L+w/2+8,R-w/2-8));if(GLOBOS){for(let n=0;n<4;n++){const c=GLOBOS.find(b=>Math.abs(b[0]-u)<(b[2]+w)/2+6&&y>b[1]-b[3]-6&&y-h<b[1]+10);if(!c)break;y=c[1]-c[3]-20}if(o.T!==undefined)y=Math.max(y,o.T+h);GLOBOS.push([u,y,w,h])}
  const A=o.a||[x,y+17],p=new Path2D();p.roundRect(u-w/2,y-h,w,h,16);let t;if(A[1]>y-6){const q=clamp(A[0],u-w/2+26,u+w/2-26);t=poly([q-9,y-3],[q+11,y-3],[clamp(A[0],q-46,q+46),A[1]])}else{const d=A[0]<u?-1:1,q=clamp(A[1],y-h+20,y-20),e=u+d*(w/2-3);t=poly([e,q-9],[e,q+11],[A[0],A[1]])}
  X.lineJoin='round';line(X,p,8,INK);line(X,t,8,INK);X.fillStyle='#fffdf2';X.fill(p);X.fill(t);ln.forEach((l,i)=>txt(X,l,u,y-h+23+i*24,22,INK,'center',{b:1,flat:1}))}
let GLOBOS=null,VL=0,VR=1100,VT=-250;
/* lo que se ve del mundo, contando el acercamiento de las entradas */
function vista(){const z=g.ent?g.ent.z:1,fx=clamp(((g.ent&&g.ent.fx)||g.cam+W/2)-g.cam,0,W),fy=clamp(GY+((g.ent&&g.ent.fy)||0),0,H);VL=g.cam+fx-fx/z;VR=g.cam+fx+(W-fx)/z;VT=fy+((g.ent?44:140)-fy)/z-GY}
/* alto real del jefe con gorro y todo */
const ALTO={canonero:340,bostezo:330,veloci:230,mosasaurio:286,megaterio:310,pterodactilo:270,novio:318,carnotauro:290,golemfuego:310,giga:341,volcan:297,espino:320,golemambar:332,nodriza:175,amonite:207,titanoboa:304,mamut:390,pintor:300,trifosil:375,plesio:400,brujo:385},CARA={mosasaurio:70,titanoboa:46,canonero:-34,volcan:0,nodriza:0,amonite:30};
const techo=e=>e.fz>2&&e.fz<6?(e.fz==4?420:390):e.cart?320:ALTO[e.id]||200*e.sc;
/* el jefe habla: el globo va sobre la cabeza y, si no cabe, al lado de la cara; nunca encima */
function globoJefe(X,e){const T=techo(e),top=e.z+e.y-T-22,hw=Math.max(e.w0||60,96*e.sc),hx=e.x+e.f*(e.id in CARA?CARA[e.id]:26*e.sc);X.font=FT(22,1);const a=[320,230,170].find(n=>top-18-wrap(X,e.say,n).length*24>VT);if(a&&(a>200||e.say.length<26))return bubble(X,e.say,hx,top,VL,VR,{max:a,T:VT});
  const l=hx-hw-VL,r=VR-hx-hw,d=l>r?-1:1,av=Math.max(l,r),mx=clamp(av-60,120,300),ln=wrap(X,e.say,mx),w=Math.max(...ln.map(q=>X.measureText(q).width))+34,h=18+ln.length*24,by=Math.max(VT+h,e.z+e.y-T*.78+h/2);bubble(X,e.say,hx+d*(hw+22+w/2),by,VL,VR,{max:mx,a:[hx+d*(hw-4),e.z+e.y-T*.62]})}
/* ---------- objetos de los vecinos ---------- */
const PROP={
 radio(t){radio(t,118)},tele(t){tele(t,186)},
 fono(t){c.save();c.translate(-26,-128);c.rotate(-.16+Math.sin(t*9)*.02);bone(-6,-34,-14,-92,4.5);part(sm([[-17,-36,1],[14,-38,1],[17,0],[15,38,1],[-16,40,1],[-19,2]]),C.stn,C.std,()=>{c.fillStyle='#41585a';c.fillRect(-10,-30,18,14);c.fillStyle='#9be26a';c.fillRect(-8,-24,10,3);c.fillRect(-1,-27,3,6);c.fillStyle='#f4f0dc';for(let i=0;i<9;i++)c.fillRect(-10+i%3*7,-9+(i/3|0)*9,4.5,5.5)},-4,-4);c.restore()},
 paradero(){part(limb([[120,4],[120,-190]],[6,6]),C.stn,C.std);part(ell(120,-206,34,34),'#3b74d8','#26489c',()=>{c.fillStyle='#fff';c.fill(sm([[98,-198,1],[98,-216],[112,-222],[140,-216],[142,-198,1]]));c.fillStyle='#26489c';for(const x of[103,115,127])c.fillRect(x,-214,9,7);dot(108,-197,5,INK);dot(132,-197,5,INK)});part(sm([[70,-26,1],[72,-40,1],[176,-40,1],[178,-26,1]]),C.stn,C.std);for(const x of[84,164])part(poly([x-8,-28],[x+8,-28],[x+10,4],[x-10,4]),C.std,'#56625f')},
 volantin(t){const a=Math.sin(t*1.6)*30,b=Math.cos(t*1.3)*20,x=150+a,y=-290+b;if(ps){c.lineWidth=2;c.strokeStyle='#fff';c.beginPath();c.moveTo(54,-80);c.quadraticCurveTo(110,-150,x,y+30);c.stroke()}c.save();c.translate(x,y);c.rotate(.3+a*.006);part(poly([-34,0],[0,-40],[34,0],[0,40]),'#fff','#d8dde8',()=>{c.fillStyle='#3b74d8';c.fill(poly([-34,0],[0,-40],[0,0]));c.fillStyle='#d8403a';c.fillRect(-40,0,80,44);c.fillStyle='#fff';c.save();c.translate(-10,-14);c.beginPath();for(let i=0;i<10;i++){const q=-PI/2+i*PI/5,r=i%2?3:7;c.lineTo(Math.cos(q)*r,Math.sin(q)*r)}c.fill();c.restore()},0,0);part(limb([[0,40],[8+a*.2,62],[-4,84]],[3,3,2]),'#ffd24a','#e0901f',null,0,0,2);c.restore()},
 moai(){part(sm([[-44,6,1],[-40,-90],[-38,-150],[-24,-186,1],[26,-186,1],[36,-140],[60,-96,1],[34,-84],[40,-66],[32,-44],[46,6,1]]),C.stn,C.std,()=>{c.fillStyle=C.std;c.fill(sm([[-2,-146],[36,-146],[32,-116],[4,-116]]));c.fillStyle='#6fa04a';c.beginPath();c.ellipse(-16,-184,34,12,0,0,7);c.fill()});part(ell(22,-128,8,9),'#fff','#dfe6ea',()=>dot(25+Math.sin(time)*3,-127,4,INK),0,0,3);part(sm([[-26,-186,1],[-24,-214,1],[28,-214,1],[30,-186,1]]),'#c9503f','#8a2f2a')},
 estufa(t){const x=120;part(limb([[x,-96],[x,-250]],[11,11]),'#5d6673','#3c434f');part(sm([[x-46,-6,1],[x-50,-92,1],[x+50,-92,1],[x+46,-6,1]]),'#5d6673','#3c434f',()=>{c.fillStyle='#2b1c1c';c.fillRect(x-30,-72,60,42);c.fillStyle='#ff8a2a';c.fill(sm([[x-24,-32],[x-16,-54-Math.sin(t*9)*6],[x-4,-44],[x+4,-66-Math.sin(t*11)*5],[x+14,-46],[x+24,-32]]));c.strokeStyle='#8593a8';c.lineWidth=4;c.strokeRect(x-30,-72,60,42)});for(const d of[-36,36])part(poly([x+d-7,-8],[x+d+7,-8],[x+d+5,6],[x+d-5,6]),'#3c434f','#2b303a');part(sm([[x-26,-92,1],[x-28,-110],[x+10,-114],[x+22,-92,1]]),'#d8403a','#962430')},
};
/* objetos que no cambian: se dibujan una sola vez */
const fijo=(X,k,f)=>pinta(X,estampa('fijo'+k,-170,-260,340,340,PX,f));
function sign(s){part(limb([[-34,4],[-34,-70]],[6,6]),C.le,C.ld);part(limb([[34,4],[34,-70]],[6,6]),C.le,C.ld);part(sm([[-104,-62,1],[-108,-138,1],[0,-146],[106,-136,1],[104,-64,1],[0,-58]]),'#c99a62','#9a6a3c',()=>{c.lineWidth=2;c.strokeStyle='#a97b4a';for(const y of[-86,-112]){c.beginPath();c.moveTo(-110,y);c.quadraticCurveTo(0,y-8,110,y);c.stroke()}});if(ps){c.font=FT(19,1);const L=wrap(c,s,190);L.forEach((l,i)=>txt(c,l,0,-101+(i-(L.length-1)/2)*20,19,'#43281a','center',{b:1,flat:1,max:196}))}}
function drawProp(X,q){if(q.k=='bicho')return drawBicho(X,q);if(q.ald)return drawAld(X,q);if(PROPX[q.k]){if(!q.broken)PROPX[q.k](X,q);return}
  if(q.k=='npc'){const N=q.N,t=time+q.x*.01;shadow(X,q.x,q.z,62,q.y);if(N.prop&&['radio','tele','paradero','estufa'].includes(N.prop))shadow(X,q.x+(N.prop=='tele'?158:104),q.z,56);X.save();X.translate(q.x,q.z+q.y);X.scale(.74,.74);const P0=PROP[N.prop];
    if(P0&&N.prop!='fono')duo(X,12,()=>P0(t));
    if(N.look){const w0=N.dance?6:2.4,CF=N.dance?16:18,cu=Math.floor(t*w0/(2*PI)*CF)%CF,fa=cu/CF*2*PI,b=Math.sin(fa),o=q.ouch>0;X.save();if(N.flip)X.scale(1,1);{const po=pose(o?{jaw:36,an:0,sx:-56,sy:-110,fx:60,fy:-110,tr:-12}:{hy:N.dance?-Math.abs(b)*8:b*1.6,tr:N.dance?b*6:0,hr:N.dance?b*10:b*2,jaw:N.prop=='fono'||N.dance?8+Math.abs(Math.sin(fa*(N.dance?1.5:3)))*14:5+b*2,sx:N.prop=='fono'?-20:N.dance?-46:-34,sy:N.prop=='fono'?-84:N.dance?-80-b*16:-58+b*2,sa:N.look.weap?-60:-122,fx:N.prop=='volantin'?54:46+b*3,fy:N.dance?-86+b*16:N.prop=='volantin'?-80:-62+b*3,an:o?0:.4});pinta(X,posea(q,'npc'+idLook(N.look),N.look,o?'!':cu,po,fa/(N.dance?6:2.6),.74))}X.restore()}
    if(N.prop=='fono')duo(X,12,()=>P0(t));if(N.dance)for(let i=0;i<3;i++){const f=(t*.45+i/3)%1;X.globalAlpha=Math.min(1,(1-f)*3,f*6);note(X,112+i*22+Math.sin(f*7+i)*13,-130-f*85,Math.sin(f*8)*.3,['#ffd24a','#ff7a5c','#fff'][i]);X.globalAlpha=1}X.restore();return}
  if(q.broken){if(q.k=='x'){X.fillStyle='#0004';X.beginPath();X.ellipse(q.x,q.z,34,11,0,0,7);X.fill()}return}
  if(q.k!='x')shadow(X,q.x,q.z,q.k=='cartel'?80:54);X.save();X.translate(q.x+(q.sh>0?Math.sin(q.sh*60)*5:0),q.z);
  if(q.k=='arbusto'){const n=nz();fijo(X,'arb'+n,X=>duo(X,12,()=>{part(sm([[-62,4,1],[-70,-30],[-48,-62],[-16,-82],[22,-80],[52,-58],[70,-26],[60,4,1]]),n?'#d8ecf6':'#66b344',n?'#a8cce0':'#3f7f35',()=>{for(let i=0;i<9;i++){c.fillStyle=n?'#fff':'#8fd052';leaf(c,-50+i*12,-20-(i*37%46),22,8,-1.9+i*.2);c.fill()}if(!n)for(const[x,y]of[[-30,-40],[14,-56],[36,-26]])dot(x,y,6,'#d8403a')})}))}
  if(q.k=='cofre')fijo(X,'cofre',X=>duo(X,12,()=>{part(sm([[-50,2,1],[-52,-44,1],[52,-44,1],[50,2,1]]),'#a96a3a','#6d4329');part(sm([[-54,-42,1],[-48,-72],[0,-82],[48,-72],[54,-42,1]]),'#c07a44','#7b4a2c');for(const x of[-34,34])part(limb([[x,2],[x,-44],[x*.92,-76]],[6,6,6]),C.go,C.gd);part(ell(0,-42,12,13),C.go,C.gd,()=>dot(1,-40,4,INK))}));
  if(q.k=='roca')fijo(X,'roca',X=>duo(X,13,()=>part(sm([[-76,6,1],[-82,-50],[-44,-104],[20,-112],[70,-76],[80,-20],[70,6,1]]),'#a9b3ae','#74807f',()=>{c.lineWidth=5;c.strokeStyle='#4c5755';for(const L of[[[-10,-112],[4,-74],[-16,-50],[8,-20]],[[4,-74],[34,-62]]]){c.beginPath();L.forEach(a=>c.lineTo(...a));c.stroke()}c.fillStyle='#6fa04a';c.beginPath();c.ellipse(-24,-100,46,14,-.2,0,7);c.fill()})));
  if(q.k=='x'){X.scale(1,.42);for(const[w,col]of[[20,INK],[12,'#e0503a']]){X.lineWidth=w;X.strokeStyle=col;X.lineCap='round';X.beginPath();X.moveTo(-26,-26);X.lineTo(26,26);X.moveTo(26,-26);X.lineTo(-26,26);X.stroke()}}
  if(q.k=='cartel')fijo(X,'sg'+q.s,X=>duo(X,12,()=>sign(q.s)));X.restore()}
const nz=()=>bgT&&bgT.part=='nieve';
function propTalk(X,q){if(q.k=='jaula'&&!q.broken){if((time*.4+q.x)%1<.55&&q.x>g.cam-60&&q.x<g.cam+W)bubble(X,ALD_J[((time*.4+q.x)|0)%ALD_J.length],q.x,q.z-214,VL,VR);return}if(q.k=='bicho'){if(q.dice&&q.x>g.cam-60&&q.x<g.cam+W+60)bubble(X,q.dice[0],q.x+8,q.z+q.y-86,VL,VR);return}if(q.k=='grua'){if(q.al&&q.al.dice)bubble(X,q.al.dice[0],q.x-150,q.z-212+130*clamp(1-q.a.tm/q.a.dur,0,1)-116,VL,VR);else if(q.dice)bubble(X,q.dice[0],q.x-150,q.z-120,VL,VR);return}if(q.k=='montura'||q.k=='preso'){if(q.dice)bubble(X,q.dice[0],q.x,q.z-232,VL,VR);return}if(q.k=='extra'){if(q.dice&&!q.fuera)bubble(X,q.dice[0],q.x+8,q.z+q.y-208*q.sc-16,VL,VR);return}if(q.ald){if(q.dice&&q.x>g.cam-60&&q.x<g.cam+W+60)bubble(X,q.dice[0],q.x+8,q.z+q.y-206*(q.sc||.7)-14,VL,VR);return}if(q.k!='npc'||q.x<g.cam-60||q.x>g.cam+W+60)return;const N=q.N;if(!N.say.length)return;const u=(time*.5+q.x*.01)%N.say.length,i=u|0,v=u-i,h=q.z-(N.look&&N.look.neck?176:160);if(q.dice)bubble(X,q.dice[0],q.x+10,h+q.y,VL,VR);else if(q.ouch>0)bubble(X,N.hit,q.x+10,h+q.y,VL,VR);else if(v<.72){const tv=N.tv&&!i;bubble(X,N.say[i],q.x+(tv?158:N.prop=='moai'?0:14),tv?q.z-150:h,VL,VR)}}
/* ---------- mascotas y objetos ---------- */
function petArt(id,t,go){const P0=PETS[id];if(!P0)return;const[a,b]=P0.c,k=P0.k,f=Math.sin(t*(go?26:10));
  if(k=='concha')part(ell(-10,-26,24,22),'#c9a06a','#7b5134',()=>{c.lineWidth=4;c.strokeStyle='#7b5134';c.beginPath();for(let u=0;u<12;u+=.3){const r=18*(1-u/12);c.lineTo(-10+Math.cos(u)*r,-26+Math.sin(u)*r)}c.stroke()});
  if(k=='ala'){c.save();c.translate(-6,-26);c.rotate(-.5+f*.6);part(sm([[0,0],[-22,-18],[-36,-10,1],[-30,2],[-34,10,1],[-14,10]]),b,b,null,0,0,3);c.restore()}
  part(ell(0,-20,21,19),a,b);if(k=='concha')part(ell(12,-16,12,10),a,b);
  for(const x of[-9,8])part(ell(x,-1+Math.max(0,f*(x<0?1:-1))*-5,8,5),b,b,null,0,0,3);
  if(k=='oreja')for(const x of[-6,12])part(sm([[x-6,-34,1],[x-4,-54],[x+5,-52],[x+7,-34,1]]),a,b,null,-1,-1,3);
  if(k=='cuerno')for(const x of[0,14])part(sm([[x-5,-34,1],[x+2,-54,1],[x+6,-33,1]]),C.bo,C.bs,null,-1,-1,3);
  const e=k=='ojo'?12:8;part(ell(10,-25,e,e),'#fff','#dfe6ea',()=>dot(13,-25,e*.45,INK),0,0,3);
  if(k=='ala'||id=='pinguino')part(sm([[18,-22,1],[33,-15],[18,-11,1]]),'#f6bf3c','#b9781f',null,0,-1,3);else if(ps){c.lineWidth=3;c.strokeStyle=INK;c.beginPath();c.arc(14,-13,5,0,PI);c.stroke()}}
function drawPet(X,q){shadow(X,q.x,q.z,24,q.y);X.save();X.translate(q.x,q.z+q.y);X.scale((q.f||1)*1.05,1.05);duo(X,9,()=>petArt(q.id,time,q.go));X.restore()}
const ICO={
 llavecita(){c.save();c.translate(-22,-18);weapon({s:'key',a:'#ffd24a',b:'#b9781f'});c.restore()},
 ingre(){part(ell(0,-15,15,14),'#f0903a','#c05a1f',()=>{c.lineWidth=2.5;c.strokeStyle='#c05a1f';for(const x of[-6,0,6]){c.beginPath();c.ellipse(x,-15,3,13,0,0,7);c.stroke()}});part(sm([[-3,-27,1],[-6,-38],[4,-38],[4,-27,1]]),'#5a9636','#35652f',null,0,0,3)},
 oro(){part(ell(0,-12,13*Math.abs(Math.cos(time*4))+3,14),'#ffd24a','#d8901f',()=>{c.fillStyle='#fff3b0';c.fillRect(-3,-19,4,14)},-2,-2,3)},
 sopaipilla(){part(ell(0,-12,20,13),'#f0a83a','#c0701f',()=>{for(const[x,y]of[[-7,-14],[5,-9],[6,-17]])dot(x,y,2.4,'#a85a1a')})},
 empanada(){part(sm([[-24,-6,1],[-18,-24],[0,-31],[18,-24],[24,-6,1],[0,-2]]),'#f2c069','#c98a3a',()=>{c.lineWidth=3;c.strokeStyle='#c98a3a';for(let i=-3;i<4;i++){c.beginPath();c.moveTo(i*7,-2);c.lineTo(i*7,-9);c.stroke()}})},
 huevo(){part(sm([[0,-34],[13,-16],[10,-2],[0,1],[-10,-2],[-13,-16]]),'#fff8ea','#d8c8a8')},
 fruta(){part(ell(0,-13,13,14),'#d8403a','#962430');part(sm([[0,-26,1],[10,-36],[16,-28,1]]),'#66b344','#3f7f35',null,0,0,3)},
 pocion(){part(sm([[-15,-2,1],[-19,-36,1],[19,-36,1],[15,-2,1]]),'#e8923a','#b0601a',()=>{for(const[x,y]of[[-7,-8],[3,-6],[10,-10],[-2,-13]])dot(x,y,4,'#ffe3a0');dot(2,-24,8,'#c0501f');c.fillStyle='#fff6';c.fillRect(-14,-34,5,28)});part(limb([[6,-34],[14,-54]],[2.5,2.5]),'#d8dce8','#8f98ac',null,0,0,2)},
 bomba(){part(ell(0,-18,18,18),'#4a4650','#2c2932',()=>{c.fillStyle='#8a8494';c.beginPath();c.ellipse(-6,-25,5,4,0,0,7);c.fill()});part(limb([[6,-34],[12,-44],[18,-42]],[3,3,2]),'#c9a06a','#8a5a34',null,0,0,2);if(ps)dot(18,-43,4+Math.random()*4,'#ffb84a')},
 completo(){c.save();c.translate(0,-16);c.rotate(-.15);part(limb([[-30,5],[0,9],[30,5]],[10,12,10]),'#e8b062','#b97a38');part(limb([[-36,-2],[36,-2]],[7,7]),'#d8503a','#9e2a2a',null,-1,-3,3);part(limb([[-28,-8],[-8,-7],[10,-9],[28,-7]],[6,8,6,7]),'#8cc84b','#5a9636',()=>{c.fillStyle='#e33d2e';for(const u of[-20,-4,12,24])c.fillRect(u,-9,5,5);c.beginPath();for(let i=0;i<9;i++)c.lineTo(-28+i*7,i%2?-13:-7);c.lineWidth=3.5;c.strokeStyle='#fffbe8';c.stroke()},-1,-2,3);c.restore()},
 arco(){c.save();c.translate(0,-18);part(limb([[-14,-20],[8,-14],[14,0],[8,14],[-14,20]],[3,4,5,4,3]),'#a97b4a','#6d4329');if(ps){c.lineWidth=2;c.strokeStyle='#fff';c.beginPath();c.moveTo(-14,-20);c.lineTo(-14,20);c.stroke();c.lineWidth=4;c.strokeStyle='#ffd24a';c.beginPath();c.moveTo(-20,0);c.lineTo(16,0);c.stroke()}c.restore()},
};
function icon(X,k,x,y,s=1){X.save();X.translate(x,y);X.scale(s,s);if(k=='bomba')duo(X,9,()=>ICO[k]());else pinta(X,estampa('ico'+k+'@'+Math.round(s*20),-70,-100,140,140,PX*s,X=>duo(X,9,()=>ICO[k]())));X.restore()}
function weapIcon(X,id,x,y,s=1,a=-.6){const w=WEAPONS[id];X.save();X.translate(x,y);X.scale(s,s);pinta(X,estampa('arm'+id+a.toFixed(2)+'@'+Math.round(s*20),-200,-200,400,400,PX*s,X=>{X.rotate(a);X.translate(-70,0);duo(X,13,()=>weapon(w.look))}));X.restore()}
function drawPick(X,k){if(k.k=='fuerza'){shadow(X,k.x,k.z,30,k.y);if(k.t<11||time*10%2>1)dibFuerza(X,k);return}if(k.t>11&&k.k!='arma'&&k.k!='mascota'&&time*10%2<1)return;shadow(X,k.x,k.z,18,k.y);const b=k.y==0?Math.sin(time*4+k.x)*3-3:0;if(k.k=='arma'){X.save();X.globalAlpha=.5;X.fillStyle='#ffe95a';X.beginPath();X.ellipse(k.x,k.z-30,50+b,40,0,0,7);X.fill();X.restore();weapIcon(X,k.v,k.x,k.z+k.y+b-30,.62)}else if(k.k=='mascota')drawPet(X,{id:k.v,x:k.x,z:k.z,y:k.y+b-Math.abs(b)});else icon(X,k.k,k.x,k.z+k.y+b,1.1)}
/* ---------- proyectiles ---------- */
const orb=(r,a,b)=>{part(ell(0,0,r,r),a,b,()=>{c.fillStyle='#fff9';c.beginPath();c.ellipse(-r*.3,-r*.35,r*.3,r*.22,-.5,0,7);c.fill()},-r*.16,-r*.2)};
const SHOT={
 bomba(s){c.rotate(s.t*8);c.translate(0,18);ICO.bomba()},flecha(){part(limb([[-36,0],[26,0]],[3,3]),'#c9a06a','#8a5a34',null,0,0,2.5);part(poly([24,-8],[42,0],[24,8]),'#e6edf4','#9fb0c6',null,0,0,3);part(poly([-40,-9],[-26,0],[-40,9]),'#d8403a','#962430',null,0,0,2.5)},
 bola(s){const[a,b]=s.c||['#ffb84a','#e8501f'];if(ps){c.globalAlpha=.45;c.fillStyle=b;for(let i=1;i<4;i++){c.beginPath();c.arc(-i*s.r*.7,Math.sin(time*30+i)*4,s.r*(1-i*.24),0,7);c.fill()}c.globalAlpha=1}orb(s.r*(1+Math.sin(time*30)*.05),a,b)},
 fuego(s){c.scale(s.r/24,s.r/24);part(sm([[24,0],[8,-20],[-20,-16],[-46,-4+Math.sin(time*40)*7,1],[-22,16],[8,20]]),'#ff8a2a','#d8431f',()=>{c.fillStyle='#ffe07a';c.beginPath();c.ellipse(4,0,14,10,0,0,7);c.fill()})},
 abeja(){const f=Math.sin(time*50)*8;part(ell(-2,-13,8,10+f*.4,-.5),'#e8f6ff','#bcd8ea',null,0,0,2.5);part(ell(0,0,16,12),'#ffd24a','#d8901f',()=>{c.fillStyle=INK;c.fillRect(-7,-14,5,28);c.fillRect(3,-14,4,28)});part(poly([-16,-3],[-26,0],[-16,3]),INK,INK,null,0,0,2);if(ps){dot(10,-4,4,'#fff');dot(11,-4,2,INK)}},
 llave(s){c.rotate(s.t*14);c.translate(-30,0);weapon({s:'hammer',a:'#a8b0ba',b:'#6d7684'})},estrella(s){c.rotate(s.t*22);const p=[];for(let i=0;i<8;i++)p.push([Math.cos(i*PI/4)*(i%2?7:18),Math.sin(i*PI/4)*(i%2?7:18)]);part(poly(...p),'#cfd8e2','#5c6980',()=>dot(0,0,3.5,INK))},
 rayoalien(){part(limb([[-26,0],[26,0]],[6,6]),'#d8ffb0','#7ac04a',null,0,-2,3)},nieve(){orb(17,'#fff','#bcdcf0')},zzz(){if(ps)for(let i=0;i<3;i++)txt(c,'Z',-22+i*20,14-i*13+Math.sin(time*8+i)*5,26+i*8,'#c8d0ff','center')},
 guano(){part(sm([[0,-26,1],[14,-4],[10,14],[-10,14],[-14,-4]]),'#eef6c0','#b8c46a')},piedra(s){c.rotate(s.t*4);part(sm([[-28,4],[-20,-20],[4,-28],[26,-12],[24,14],[0,26],[-20,20]]),'#8a7a86','#5a4c5c')},pintura(s){orb(24,s.c[0],s.c[1]);part(ell(-26,10,8,8),s.c[1],s.c[1])},
 pelusa(s){c.rotate(s.t*-4);const p=[];for(let i=0;i<22;i++){const a=i/22*2*PI,r=i%2?50:40;p.push([Math.cos(a)*r,Math.sin(a)*r])}part(sm(p),'#9a8a6a','#6a5c44',()=>{c.lineWidth=3;c.strokeStyle='#6a5c44';for(let i=0;i<5;i++){c.beginPath();c.arc(i*6-12,i*5-10,24,i,i+3);c.stroke()}});part(sm([[-20,-10,1],[10,-20],[30,-10,1],[10,2]]),'#8fc4d8','#5a93ab',()=>dot(18,-12,3,INK),0,0,3)},
 pez(s){c.rotate(Math.atan2(s.vy*.3,s.vx));part(sm([[34,0],[10,-20],[-20,-12],[-42,-20,1],[-36,0],[-42,18,1],[-20,12],[10,18]]),'#e8705a','#b04438',()=>{dot(16,-5,6,'#fff');dot(18,-5,3,INK)});for(let i=0;i<3;i++)part(poly([22+i*5,5],[27+i*5,5],[24+i*5,12]),C.bo,C.bs,null,0,0,2)},
 tronco(s){part(sm([[-40,8,1],[-44,-46],[-36,-56,1],[34,-56,1],[44,-44],[40,8,1]]),'#a9764a','#6d4b2a',()=>{c.lineWidth=3;c.strokeStyle='#6d4b2a';for(const y of[-14,-32]){c.beginPath();c.moveTo(-44,y);c.lineTo(44,y+4);c.stroke()}});part(ell(0,-52,38,12),'#e0b880','#b98a5a',()=>{c.lineWidth=3;c.strokeStyle='#a9764a';c.beginPath();c.ellipse(0,-52,20,6,0,0,7);c.stroke()});part(poly([-22,-60],[-14,-84],[-6,-60]),C.bo,C.bs);part(poly([8,-60],[16,-82],[24,-60]),C.bo,C.bs)},
 barril(s){c.translate(0,-32);c.rotate(s.t*-9);part(ell(0,0,36,34),'#b98a5a','#7b5134',()=>{c.lineWidth=6;c.strokeStyle='#5d6673';c.beginPath();c.arc(0,0,26,0,7);c.stroke();c.lineWidth=3;c.strokeStyle='#7b5134';for(const x of[-10,10]){c.beginPath();c.moveTo(x,-40);c.lineTo(x,40);c.stroke()}})},
 meteorito(){part(sm([[-30,6,1],[-42,-24],[-24,-54],[10,-60],[38,-40],[40,-8],[28,6,1]]),'#7a6a9a','#4f4370',()=>{c.fillStyle='#4f4370';for(const[x,y,r]of[[-14,-34,9],[14,-18,7],[12,-44,5]]){c.beginPath();c.ellipse(x,y,r,r*.8,0,0,7);c.fill()}dot(-26,-12,4,'#9be26a')})},
};
function drawShot(X,s){shadow(X,s.x,s.z,s.r,s.y);luzTiro(X,s);X.save();X.translate(s.x,s.z+s.y);if(s.vx<0&&!['zzz','barril','tronco','pez'].includes(s.k))X.scale(-1,1);if(s.fall)X.rotate(1.35);const f=SHOT[s.k]||SHOT.bola;c=X;const base=X.getTransform();c.lineJoin='round';c.lineCap='round';const o=OW;OW=10;for(ps=0;ps<2;ps++){X.setTransform(base);f(s)}ps=1;OW=o;X.restore()}
/* ---------- efectos ---------- */
function drawFx(X,b){const f=b.l/b.m;X.save();X.translate(b.x,b.z);if(FX)luzFx(X,b,f);
  if(b.k=='puff'){X.globalAlpha=Math.min(1,f*2);X.fillStyle=b.c;X.beginPath();X.arc(0,b.y,b.r*(1.3-f*.5),0,7);X.fill();X.lineWidth=2.5;X.strokeStyle='#0004';X.stroke()}
  else if(b.k=='spk'){X.strokeStyle=b.c;X.lineWidth=b.r*f;X.lineCap='round';X.beginPath();X.moveTo(0,b.y);X.lineTo(-b.vx*.05,b.y-b.vy*.05);X.stroke()}
  else if(b.k=='bit'){X.translate(0,b.y);X.rotate(b.l*9);X.fillStyle=b.c;X.fillRect(-b.r/2,-b.r/2,b.r,b.r);X.lineWidth=2.5;X.strokeStyle=INK;X.strokeRect(-b.r/2,-b.r/2,b.r,b.r)}
  else if(b.k=='hoja'){X.globalAlpha=Math.min(1,f*3);leaf(X,0,Math.min(b.y,-2),b.r*1.5,b.r*.6,b.g0+b.l*7);X.fillStyle=b.c;X.fill();X.lineWidth=1.5;X.strokeStyle='#0006';X.stroke()}
  else if(b.k=='star'){X.translate(0,b.y);X.rotate(b.x);const p=[];for(let i=0;i<16;i++){const a=i*PI/8,r=i%2?b.r*.42:b.r*(1.15-f*.3);p.push([Math.cos(a)*r,Math.sin(a)*r])}const q=poly(...p);X.fillStyle=b.c;X.fill(q);line(X,q,4,INK);X.scale(.5,.5);X.fillStyle='#fff';X.fill(q)}
  else if(b.k=='ring'){X.scale(1,.36);X.globalAlpha=f;X.lineWidth=16*f+3;X.strokeStyle=b.c;X.beginPath();X.arc(0,0,b.r*(1-f*f*.7),0,7);X.stroke()}
  else if(b.k=='bolt'){X.setTransform(X.getTransform().translate(-b.x,-b.z));for(const[w,q]of[[18,INK],[11,b.c],[4,'#fff']]){X.lineWidth=w;X.strokeStyle=q;X.lineJoin='miter';X.beginPath();b.p.forEach(p=>X.lineTo(...p));X.stroke()}}
  else if(b.k=='txt'||b.k=='num'){X.translate(b.k=='txt'?clamp(b.x,g.cam+150,g.cam+W-150)-b.x:0,(b.oz-b.z)+b.y);const k=b.k=='txt'?Math.min(1,(1-f)*9)*(1+Math.max(0,f-.86)*3):(1+Math.max(0,f-.75)*2)*(b.r||1);X.scale(k,k);X.globalAlpha=Math.min(1,f*3);if(b.k=='txt')X.rotate(-.05);TXR=1.3;txt(X,b.s,0,0,b.k=='txt'?32:27,b.c,'center');TXR=1}
  X.restore()}
/* ---------- personajes ---------- */
function drawTrail(X,p){const T=p.trail,n=T.length;if(n<3)return;const o=[],m=[];T.forEach((s,i)=>{const f=i/(n-1);o.push([s.x1,s.y1]);const q=1-Math.pow(f,1.3)*.92;m.unshift([lerp(s.x0,s.x1,q),lerp(s.y0,s.y1,q)])});
  if(p.atk&&p.atk.def.thr){const e=T[n-1];for(const[dy,l]of[[-26,120],[0,170],[26,110]]){const q=poly([e.x1-l,e.y1+dy],[e.x1-10,e.y1+dy-6],[e.x1+16,e.y1+dy*.8],[e.x1-10,e.y1+dy+6]);line(X,q,4,INK);X.fillStyle='#fff';X.fill(q)}return}
  const q=poly(...o,...m);X.globalAlpha=.9;line(X,q,5,INK);X.fillStyle=p.atk&&p.atk.def.el?p.el.c[0]:'#fff';X.fill(q);X.globalAlpha=1}
const JC=['#ffe95a','#5ad0ff','#ff7ab0','#9be26a','#ffa04a'];
function drawPlayer(X,p){if(g.lk)locoDib(X,p,true);const k=p.sc*(p.big>0?1.65:1);shadow(X,p.x,p.z,58*k,p.y);luzMagia(X,p);if(p.inv>0&&!p.roll&&!g.won&&time*18%2<1)X.globalAlpha=.45;X.save();X.translate(p.x,p.z+p.y);X.scale(p.f*k,k);if(p.mon){X.save();X.scale(1/k*(p.big>0?1.4:1),1/k*(p.big>0?1.4:1));montaDib(X,p);X.restore();X.translate(-8,-MONT[p.mon.k].seat/k)}const q=p.p;q.tl=p.tl;q.pl=p.plu;q.blink=q.blink||p.bl;let L=p.look;if(p.st=='frz')L={...L,...SK.hielo};if(p.st=='pet')L={...L,sk:'#a9b3ae',sd:'#74807f',st:'#5a6663',cr:'#c4cbc6',cd:'#98a19c'};if(p.atk&&p.atk.shot=='arco')L={...L,weap:{s:'bow',a:'#a97b4a',b:'#6d4329'}};
  const zz=p.sc;rig(X,{...L,eye:p.eye,nino:1},q,time);if(!q.rot)drawTrail(X,p);if(p.st=='frz'){X.globalAlpha=.5;X.fillStyle='#d8f4ff';X.beginPath();X.roundRect(-74,-226,150,232,18);X.fill();X.lineWidth=5;X.strokeStyle='#fff';X.stroke()}X.restore();X.globalAlpha=1;
  dibZona(X,p);if(g.lk)locoDib(X,p,false);if(p.lleva)drawLleva(X,p);if(p.mon)drawMonHud(X,p);if(g.ps.length>1&&p.st!='dead')txt(X,p.nm||'J'+(p.i+1),p.x,p.z+p.y-(p.nm?252:236)*k,24,JC[p.i],'center');
  if(p.st=='dead'&&g.ps.length>1&&p.y==0){txt(X,'¡Ayúdame!',p.x,p.z-90,24,'#fff','center');X.fillStyle=INK;X.fillRect(p.x-42,p.z-72,84,12);X.fillStyle='#8fe04a';X.fillRect(p.x-39,p.z-69,78*Math.min(1,p.rev/1.3),6)}
  if(p.mT>.1){X.globalAlpha=.6;X.strokeStyle=p.el.c[0];X.lineWidth=6;X.beginPath();X.ellipse(p.x,p.z,66+Math.sin(time*20)*6,18,0,0,7);X.stroke();X.globalAlpha=1}}
function drawFoe(X,e){if(e.em)return dibEmb(X,e);if(e.hid||e.x<g.cam-300||e.x>g.cam+W+320)return;
  if(e.boss){shadow(X,e.x,e.z,(e.w0||60)*1.5,e.y);X.save();X.translate(e.x+(e.fl>0?Math.sin(time*90)*3:0)+(e.susto>0?Math.sin(time*46)*5:0),e.z+e.y);if(e.sub>0){X.beginPath();X.rect(-600,-900,1200,908);X.clip();X.translate(0,e.sub*(e.h+60))}const dr=e.draw||(BOSS[e.id]&&BOSS[e.id].draw);if(e.fl>0)X.filter='none';if(e.spin){const s=Math.cos(time*22);X.save();X.scale(s,1);bigRig(X,{...e,f:1});X.restore();X.globalAlpha=.55;X.lineWidth=9;X.strokeStyle='#e8fbff';for(let i=0;i<5;i++){X.beginPath();X.ellipse(Math.sin(time*9+i)*12,-20-i*52,60+i*18,14+i*4,0,time*12+i,time*12+i+4.4);X.stroke()}X.globalAlpha=1}
    else if(dr&&e.dying&&!caeEntero(e)){const k=clamp((e.t-.35)/.8,0,1);X.save();X.beginPath();X.rect(-600,-900,1200,912);X.clip();X.translate(Math.sin(e.t*50)*6*(1-k),k*k*e.h*.55);X.rotate(-e.f*k*k*.5);X.scale(1+.12*Math.sin(k*9)*(1-k),1-.35*k*k);dr(X,e);X.restore()}else if(dr)dr(X,e);else bigRig(X,e);
    if(e.box)duo(X,14,()=>part(poly([-90,6],[-110,-150],[0,-260],[110,-150],[90,6]),'#6d4329','#43281a',()=>{c.fillStyle=C.bo;c.fillRect(-10,-210,20,120);c.fillRect(-40,-180,80,20)}));
    if(e.inv&&!e.ent&&!e.spin&&!e.box&&!e.nodo&&e.id!='amonite'){X.globalAlpha=.3+.15*Math.sin(time*12);X.strokeStyle='#ffe95a';X.lineWidth=8;X.beginPath();X.ellipse(0,-e.h*.5,e.h*.5,e.h*.62,0,0,7);X.stroke();X.globalAlpha=1}
    X.restore();if(e.enr>0)dibEstado(X,e);if((e.nodo||e.cris)&&e.hp<e.max)bar(X,e.x-40,e.z+e.y-e.h-30,80,10,e.hp/e.max,'#ffcf5a');return}
  shadow(X,e.x,e.z,56*e.sc,e.y);const[k,q,t]=foePose(e);const id=e.type+(e.fan?'f':'');const s=posea(e,id,e.look,k,q,t,e.sc);X.save();X.translate(e.x,e.z+e.y);if(e.fan)X.globalAlpha=.75;if(e.st=='dying'){X.globalAlpha=Math.min(1,.2+e.t*2+(e.y<0?1:0))}X.scale(e.f*e.sc,e.sc);pinta(X,s);
  if(e.fl>0){X.globalCompositeOperation='lighter';X.globalAlpha=.55;pinta(X,s);X.globalCompositeOperation='source-over';X.globalAlpha=1}
  if(e.frz>0){X.globalAlpha=.55;X.fillStyle='#d8f4ff';X.beginPath();X.roundRect(-74,-206,150,212,16);X.fill();X.lineWidth=5;X.strokeStyle='#fff';X.stroke()}X.restore();X.globalAlpha=1;
  if(e.stn>0)for(let i=0;i<3;i++){const a=time*6+i*2.1;txt(X,'★',e.x+Math.cos(a)*30,e.z+e.y-e.h-18+Math.sin(a)*8,20,'#ffe95a','center')}
  if((e.psn>0||e.brn>0)&&time*8%1<.3)g.fx.push({k:'puff',x:e.x+rnd(-20,20),z:e.z+1,y:e.y-rnd(40,110),vx:0,vy:-60,l:.3,m:.3,r:8,c:e.brn>0?'#ff9a3a':'#8fe04a'});
  dibEstado(X,e);if(e.lol>0)txt(X,'¡Ja, ja!',e.x+20,e.z+e.y-e.h-22+Math.sin(time*20)*4,22,'#ffe95a','center');if(e.mini)miniBar(X,e);if(e.st=='wind'||e.st=='pre'){txt(X,e.gr?'✋':'!',e.x,e.z+e.y-e.h-26,34,e.gr?'#ffb84a':'#ff5a4a','center')}}
const miniBar=(X,e)=>{bar(X,e.x-46,e.z+e.y-e.h-16,92,10,e.hp/e.max,'#ff9a4a');txt(X,e.n,e.x,e.z+e.y-e.h-36,20,'#ffe95a','center')};
function bar(X,x,y,w,h,k,col,bg='#3a2430'){X.fillStyle=INK;X.beginPath();X.roundRect(x-4,y-4,w+8,h+8,h*.5+4);X.fill();X.fillStyle=bg;X.beginPath();X.roundRect(x,y,w,h,h*.5);X.fill();if(k>0){X.save();X.beginPath();X.roundRect(x,y,w,h,h*.5);X.clip();X.fillStyle=col;X.fillRect(x,y,w*clamp(k,0,1),h);X.fillStyle='#fff5';X.fillRect(x,y,w*clamp(k,0,1),h*.35);X.restore()}}
function drawRaft(X,x0,x1){X.save();X.translate(0,Math.sin(time*2)*4);duo(X,14,()=>{for(let i=0;i<11;i++)part(limb([[x0,40+i*17],[x1,40+i*17]],[10,10]),i%2?'#b98a5a':'#a97b4a','#6d4b2a',null,0,-4,3);for(const x of[x0+70,(x0+x1)/2,x1-70])part(limb([[x,28],[x,224]],[7,7]),'#e0c890','#a88a54')});X.restore()}
/* cuadro completo del mundo */
/* dibujos de efectos por nombre; cada archivo agrega los suyos */
function pintaMundo(X){const sh=save.opt.shake?g.shake:0,cam=g.cam+g.scroll;X.save();if(sh>.5)X.translate(rnd(-sh,sh)*.6,rnd(-sh,sh)*.5);if(g.ent&&g.ent.z>1.004){const z=g.ent.z,fx=clamp((g.ent.fx||g.cam+W/2)-g.cam,0,W),fy=clamp(GY+(g.ent.fy||0),0,H);X.translate(fx*(1-z),fy*(1-z));X.scale(z,z)}if(g.S.arena)drawBg(X,cam,time);else drawGris(X,cam);climaSuelo(X);estSuelo(X);if(g.dark>0){g.dark-=DT;dim(X,Math.min(.5,g.dark))}if(g.plat&&g.plat.P.liq)drawLiquido(X,g.plat.P.liq);X.save();X.translate(-g.cam,GY);if(g.plat){const P=g.plat,s=P.gen||P.k!='carreta'?1:1;X.translate(camR()+W/2,120+P.y+Math.sin(time*(P.P.liq?2:7))*(P.P.liq?5:3));X.rotate(P.r);X.translate(-camR()-W/2,-120);drawPlat(X)}
  else if(g.raft)drawRaft(X,camR()+10,camR()+(g.maxX||W-20));
  if(g.haz)0;const L=[];if(g.aliado)L.push([g.aliado.z,g.aliado,8]);for(const o of g.eff)L.push([o.z,o,2]);for(const q of g.props)if(q.x>g.cam-260&&q.x<g.cam+W+200)L.push([q.k=='x'?-500:q.z,q,0]);for(const k of g.pick)L.push([k.z,k,1]);for(const e of g.foes)L.push([e.z,e,3]);for(const p of g.ps){L.push([p.z+.5,p,4]);if(p.don)L.push([p.z+.6,p,9]);if(p.pet)L.push([p.pet.z,p.pet,5])}for(const s of g.shots)L.push([s.z,s,6]);for(const b of g.fx)L.push([b.z,b,7]);
  cupo=2;if(porHacer.length&&g.foes.length<3)adelanta(2);TXR=1;L.sort((a,b)=>a[0]-b[0]);for(const[,o,t]of L)[drawProp,drawPick,(X,o)=>{X.save();const f=DIB[o.dib];if(f)f(X,o,o.dv||{});X.restore()},drawFoe,drawPlayer,drawPet,drawShot,drawFx,drawAliado,drawDon][t](X,o);TXR=0;
  vista();GLOBOS=[];for(const e of g.foes)if(e.boss&&e.sayT>0&&!e.hid)globoJefe(X,e);for(const q of g.props)propTalk(X,q);if(g.plat&&g.plat.jefe.y<.4)bubble(X,g.plat.jefe.tx,camR()+W*g.plat.jefe.x,-232,VL,VR);GLOBOS=null;
  X.restore();drawFront(X,cam,time);if(!g.S.arena)drawClima(X);estFrente(X);if(g.S.wat){X.fillStyle='rgba(120,220,220,.12)';X.fillRect(0,GY+20,W,H)}X.restore()}
/* retratos en caché */
const POR=new Map();
function portrait(id,look,dark){const k=id+(dark?'d':'')+PX.toFixed(2);let s=POR.get(k);if(!s){s=document.createElement('canvas');const q=Math.max(1.4,PX);s.width=s.height=130*q;const x=s.getContext('2d');x.scale(q*.72,q*.72);x.translate(74,226-(look.neck||0)*-.6);rig(x,{...look,weap:null,shield:null},pose({jaw:8}),0);if(dark){x.globalCompositeOperation='source-in';x.fillStyle='#2b2233';x.fillRect(-500,-600,1400,1400)}POR.set(k,s)}return s}
