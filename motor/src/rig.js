'use strict';
/* Muñeco humanoide configurable: héroes, enemigos, jefes y vecinos comparten este esqueleto. */
const C={me:'#cfd8e2',md:'#8593a8',ml:'#ffffff',go:'#f6bf3c',gd:'#b9781f',le:'#8a5231',ld:'#5b3222',bo:'#fff3d2',bs:'#d8bd8c',stn:'#a9b3ae',std:'#74807f',stl:'#ccd4cb'};
const P={
 helm:sm([[-44,8,1],[-62,-36],[-54,-84],[-16,-113],[26,-107],[56,-80,1],[28,-84],[6,-73],[-4,-46],[-5,4,1]]),
 trim:limb([[60,-79],[28,-85],[5,-74],[-5,-46],[-6,6]],[5,6,6,6,5]),
 body:sm([[-34,2],[-42,-28],[-34,-60],[-8,-74],[20,-70],[40,-46],[48,-18],[36,8],[4,16],[-22,14]]),
 belly:sm([[6,20],[4,-30],[30,-50],[60,-30],[60,10],[30,24]]),
 plate:sm([[-44,-24,1],[-40,-60],[-12,-78],[22,-74],[44,-52],[51,-27,1],[22,-15],[-14,-14]]),
 ptrim:limb([[-44,-24],[-14,-15],[22,-16],[51,-28]],[4,5.5,5.5,4]),
 belt:limb([[-37,-2],[-6,6],[24,5],[47,-6]],[6,7,7,6]),
 foot:sm([[-17,-1],[-16,-16],[0,-24],[18,-16],[34,-7],[35,1],[8,3]]),
 boot:sm([[-17,1,1],[-17,-26],[10,-28],[14,-14],[34,-8],[36,2,1]]),
 paul:sm([[-25,10,1],[-27,-10],[-10,-27],[12,-25],[26,-8],[24,12,1],[0,17]]),
 poncho:sm([[-34,-74,1],[26,-74,1],[56,-20],[58,2,1],[4,14],[-48,4,1],[-46,-26]]),
 robe:sm([[-34,-72,1],[24,-74,1],[48,-24],[58,40,1],[34,34],[6,44],[-22,34],[-54,42,1],[-44,-20]]),
 vest:sm([[-34,-66,1],[2,-75,1],[14,-34],[10,10,1],[-40,8,1],[-46,-30]]),
 shirt:sm([[-41,-26,1],[-34,-66],[-6,-76],[22,-72],[44,-46],[50,-14],[36,6],[2,12],[-38,4,1]]),
 hood:sm([[-40,14,1],[-66,-30],[-58,-88],[-20,-122],[20,-112],[58,-82,1],[34,-86],[12,-72],[4,-40],[6,10,1]]),
};
let c=null,ps=1,OW=13,DE_PIEDRA=0;
const GRIS=['#a9b3ae','#74807f'];
// cada pieza: primera pasada contorno grueso, segunda pasada color + sombra plana
function part(p,base,shade,det,dx=-5,dy=-6,lw=4){
  if(!ps){if(OW)line(c,p,OW,INK);return}
  if(DE_PIEDRA){base=GRIS[0];shade=GRIS[1]}
  c.fillStyle=shade;c.fill(p);c.save();c.clip(p);c.save();c.translate(dx,dy);c.fillStyle=base;c.fill(p);c.restore();if(det)det();c.restore();if(lw)line(c,p,lw,INK);
}
const REST={hx:0,hy:0,tr:0,hr:0,jaw:4,sx:-40,sy:-62,sa:-122,fx:52,fy:-70,fs:.66,fa:4,lx:-18,ly:0,la:0,rx:22,ry:0,ra:0,an:1,hel:0,sq:0,rot:0,blink:0};
const RK=Object.keys(REST);
const mix=(a,b,t)=>{const o={};for(const k of RK)o[k]=lerp(a[k],b[k],t);return o};
const pose=o=>({...REST,...o});
function ik(ax,ay,bx,by,l,s){let d=Math.hypot(bx-ax,by-ay)||1;if(d>l*2-1){const k=(l*2-1)/d;bx=ax+(bx-ax)*k;by=ay+(by-ay)*k;d=l*2-1}
  const h=Math.sqrt(l*l-d*d/4),mx=(ax+bx)/2,my=(ay+by)/2;return[mx-(by-ay)/d*h*s,my+(bx-ax)/d*h*s,bx,by]}
function tooth(x,y,w,h){part(sm([[x-w,y,1],[x+w*.2,y+h,1],[x+w,y,1]]),C.bo,C.bs,null,-1.5,0,2.8)}
function dot(x,y,r,col){if(!ps)return;if(DE_PIEDRA)col=GRIS[1];c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function strokeP(pts,w,col,closed){if(!ps)return;c.lineWidth=w;c.strokeStyle=col;c.stroke(sm(pts,!!closed))}

/* ---------- cabezas (todas con el ojo en 34,-60 para compartir cascos) ---------- */
const BACK=[[-44,-8],[-54,-42],[-42,-80],[-8,-98],[26,-90]], NECK=[[10,0],[-18,8]];
const skull=(...m)=>sm([...BACK,...m,...NECK]);
const HEADS={
 rex:{L:100,teeth:1,far:1,p:skull([50,-74],[80,-74],[106,-64],[116,-44],[108,-25],[88,-27],[66,-19],[34,-16]),n:[104,-52]},
 raptor:{L:104,teeth:1,far:1,p:skull([48,-78],[74,-64],[108,-54],[122,-38],[112,-26],[88,-27],[60,-20],[34,-16]),n:[110,-44],back:S=>{for(let i=0;i<4;i++)feather(-34+i*12,-78-i*7,38-i*3,-2.5+i*.22,S.cloth?S.cloth[0]:S.st,S.cloth?S.cloth[1]:S.sd)}},
 sauro:{L:78,far:1,smile:1,p:skull([50,-82],[74,-76],[92,-58],[94,-38],[82,-24],[60,-18],[34,-15]),n:[84,-58]},
 duck:{L:104,far:1,p:skull([48,-76],[64,-58],[92,-50],[116,-46],[122,-32],[108,-22],[72,-19],[34,-15]),n:[92,-44],bill:sm([[88,-60],[126,-56],[134,-28],[106,-12],[86,-16]])},
 chile:{L:84,far:1,p:skull([50,-80],[78,-70],[98,-50],[104,-30],[94,-20],[66,-18],[34,-15]),n:[88,-52],bill:sm([[84,-70],[120,-50],[114,-8],[84,-10],[80,-34]]),bc:['#4c4a3a','#2f2d25']},
 anky:{L:80,p:skull([52,-80],[78,-68],[94,-48],[94,-28],[76,-19],[34,-15]),n:[84,-46],bill:sm([[78,-66],[110,-54],[106,-8],[78,-12]]),bc:['#4b4450','#312b36'],front:S=>{for(const[x,y,a]of[[-46,-70,-2.4],[-56,-34,-2.9],[-30,-92,-1.95]])part(sm([[x+9,y-9,1],[x+Math.cos(a)*34,y+Math.sin(a)*34,1],[x+4,y+12,1]]),S.st,S.st2||'#4a1720',null,-2,-2,3.5)}},
 tri:{L:78,p:skull([48,-78],[72,-60],[92,-38],[98,-14],[84,-10],[60,-15],[34,-14]),n:[76,-42],bill:sm([[76,-58],[110,-44],[108,0],[76,-6]]),bc:['#5b3f2c','#3a2619'],
   back:S=>{const q=[];for(let i=0;i<=18;i++){const a=PI*.6+i/18*PI*1.22,r=i%2?56:69;q.push([-22+Math.cos(a)*r,-54+Math.sin(a)*r,i%2])}part(sm(q),S.sd,S.st,()=>{c.fillStyle=S.cr;for(let i=1;i<18;i+=2){const a=PI*.6+i/18*PI*1.22;dot(-22+Math.cos(a)*47,-54+Math.sin(a)*47,5.5,S.cr)}})},
   front:S=>{part(sm([[60,-60,1],[78,-92,1],[80,-52,1]]),C.bo,C.bs,null,-2,-1,3.5);part(sm([[14,-84,1],[52,-138,1],[38,-80,1]]),C.bo,C.bs,null,-3,-1,3.5)}},
 pachy:{L:74,far:1,p:skull([50,-74],[70,-56],[86,-38],[82,-22],[62,-16],[34,-14]),n:[76,-38],front:S=>{part(sm([[-48,-66],[-42,-100],[-6,-122],[30,-110],[46,-78],[4,-84]]),S.dome||'#e7b77c','#b9804c',()=>{c.fillStyle='#ffffff66';c.beginPath();c.ellipse(-8,-106,13,5,-.4,0,7);c.fill()});for(const[u,v]of[[-48,-66],[-34,-72],[44,-78]])part(ell(u,v,7,7),S.dome||'#e7b77c','#b9804c',null,-1,-2,3)}},
 spino:{L:128,teeth:1,far:1,p:skull([48,-80],[72,-62],[116,-54],[144,-48],[148,-32],[134,-25],[96,-26],[62,-19],[34,-16]),n:[134,-44],back:S=>part(sm([[-20,-84,1],[-10,-126],[24,-124],[40,-84,1]]),S.st,S.sd)},
 ptero:{L:150,p:skull([44,-80],[80,-58],[130,-46],[176,-30,1],[120,-26],[70,-20],[34,-15]),n:[90,-48],bill:sm([[74,-70],[180,-44],[186,-20],[74,-14]]),back:S=>part(sm([[10,-88,1],[-54,-128],[-104,-134,1],[-70,-96],[-34,-62,1]]),S.st,S.sd)},
 archeo:{L:70,far:1,p:skull([48,-78],[70,-60],[96,-42,1],[80,-28],[56,-18],[34,-14]),n:[74,-46],bill:sm([[62,-68],[108,-44],[66,-10]]),bc:['#f0a62e','#b9781f'],back:S=>{for(let i=0;i<5;i++)feather(-40+i*13,-72-i*8,46-i*3,-2.6+i*.25,i%2?S.cloth[0]:S.st,S.sd)}},
 snake:{L:92,far:1,fang:1,p:skull([50,-78],[80,-66],[104,-48],[106,-30],[92,-22],[60,-18],[34,-15]),n:[96,-46]},
 sloth:{L:66,fur:1,p:skull([52,-80],[70,-64],[84,-44],[80,-24],[60,-16],[34,-12]),n:[80,-46],nose:1,front:S=>{for(const[x,y,a]of[[-50,-50,-2.8],[-46,-78,-2.3],[-14,-96,-1.8],[14,-94,-1.4],[-44,-16,2.9]])part(poly([x+8,y-10],[x+Math.cos(a)*22,y+Math.sin(a)*22],[x+4,y+12]),S.sk,S.sd,null,-1,-2,3.5)}},
 mammoth:{L:60,fur:1,p:sm([[-44,-4],[-56,-42],[-46,-84],[-14,-112],[20,-106],[48,-78],[62,-52],[60,-26],[40,-10],[10,2],[-18,8]]),front:S=>{
   part(sm([[-22,-84],[-60,-92],[-76,-50],[-54,-14],[-28,-34]]),S.sk,S.sd,()=>{c.fillStyle=S.cr;c.beginPath();c.ellipse(-52,-52,12,22,.1,0,7);c.fill()});
   for(const[x,y]of[[-20,-104],[0,-110],[18,-106]])part(poly([x-12,y+12],[x-6,y-22],[x+12,y+10]),S.st,S.sd,null,-1,-2,3.5);
   part(limb([[56,-46],[82,-30],[88,2],[76,26],[88,40]],[20,17,14,11,9]),S.sk,S.sd,()=>{c.lineWidth=3;c.strokeStyle=S.sd;for(const y of[-20,-6,8,22]){c.beginPath();c.moveTo(64,y);c.lineTo(104,y-4);c.stroke()}});
   part(limb([[44,-20],[62,10],[96,16],[122,-12]],[10,9,7,2]),C.bo,C.bs,null,-2,-3)}},
 golem:{L:86,sq:1,p:sm([[-46,0,1],[-58,-44,1],[-44,-92,1],[0,-106,1],[52,-92,1],[74,-60,1],[92,-50,1],[94,-26,1],[60,-16,1],[14,2,1]]),glow:1},
 human:{L:0,p:sm([[-34,2],[-44,-38],[-34,-80],[0,-94],[32,-84],[44,-60],[60,-46],[46,-36],[42,-14],[24,2],[0,8]])},
};
function feather(x,y,l,a,c1,c2){c.save();c.translate(x,y);c.rotate(a);part(sm([[-8,-9],[l*.5,-12],[l,-2,1],[l*.6,10],[-8,9]]),c1,c2,null,-2,-4,3.5);c.restore()}
function eyeball(x,y,rx,ry,p,S){
  if(!ps)return;const E=ell(x,y,rx,ry),m=S.eye||'angry';
  if(m=='socket'){c.fillStyle=INK;c.fill(E);dot(x+3,y+2,5+Math.sin(p.t*6),S.glow||'#7ef0ff');return}
  if(m=='glow'){c.fillStyle=S.glow||'#ffb347';c.fill(E);line(c,E,4,INK);dot(x+3,y,rx*.4,'#fff');c.fillStyle=S.sd;c.fill(poly([x-22,y-24],[x+24,y-24],[x+22,y-2],[x-20,y-12]));line(c,poly([x-20,y-12],[x+22,y-2],[x+20,y-5]),4,INK);return}
  if(m=='x'){strokeP([[x-10,y-10],[x+10,y+10]],6,INK);strokeP([[x+10,y-10],[x-10,y+10]],6,INK);return}
  if(m=='estrella'){const q=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5+Math.sin(p.t*5)*.2,r=i%2?rx*.55:rx*1.25;q.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}const s=poly(...q);line(c,s,5,INK);c.fillStyle='#ffe95a';c.fill(s);return}
  if((m=='kid'||m=='susto')&&!p.blink){const k=m=='susto'?1.2:1.12,E2=ell(x+1,y-1,rx*k,ry*k);c.fillStyle='#ff8a7a66';c.beginPath();c.ellipse(x+4,y+ry*1.75,11,6,0,0,7);c.fill();c.fillStyle='#fff';c.fill(E2);c.save();c.clip(E2);if(m=='susto')dot(x+6,y,4.5,INK);else{dot(x+6,y+1,rx*.68,S.iris||'#6a3d1c');dot(x+7,y+1,rx*.46,INK);dot(x+2,y-5,4.6,'#fff');dot(x+11,y+6,2.4,'#fff')}c.restore();line(c,E2,4,INK);const u=m=='susto'?-9:-2;strokeP([[x-13,y-ry*1.35+u],[x+3,y-ry*1.72+u],[x+17,y-ry*1.4+u]],5,INK);return}
  if(p.blink||m=='happy'){c.lineWidth=5;c.strokeStyle=INK;c.beginPath();if(m=='happy')c.arc(x,y+4,rx*.8,PI*1.08,PI*1.92);else{c.moveTo(x-rx,y);c.lineTo(x+rx,y+3)}c.stroke();return}
  c.fillStyle='#fff';c.fill(E);c.save();c.clip(E);dot(x+7,y+2,rx*.5,S.iris||'#f6c945');dot(x+8.5,y+2,p.an>.4?4.8:3,INK);dot(x+6.5,y-1,2,'#fff');
  if(m!='wide'){const zz=m=='sleep',l=zz?y+1:lerp(y-26,y-11,p.an),r=zz?y+1:lerp(y-24,y+2,p.an);c.fillStyle=S.sd;c.fill(poly([x-24,y-40],[x+26,y-40],[x+26,r],[x-24,l]));c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.moveTo(x-24,l);c.lineTo(x+26,r);c.stroke()}
  c.restore();line(c,E,4,INK);
}
function head(S,p,t){
  const H=HEADS[S.head],j=p.jaw*D,jx=2,jy=-12,L=H.L,J=(x,y)=>[jx+x*Math.cos(j)-y*Math.sin(j),jy+x*Math.sin(j)+y*Math.cos(j)];
  if(S.head=='human')return humanHead(S,p,t);
  if(H.back)H.back(S);
  if(H.far&&S.eye!='socket')part(ell(63,-80,11,13),'#fff','#cfd8e2',()=>dot(68,-82,4,INK),-2,-2);
  if(S.head!='mammoth'){
    const a=J(L*.94,-8),b=J(L*.4,2);
    part(poly([0,-14],[L+2,-26],a,b),'#7a1526','#7a1526',()=>{c.fillStyle='#f0707a';const u=J(L*.62,-6);c.beginPath();c.ellipse(u[0]-10,u[1]-1,L*.34,9,j,0,7);c.fill()},0,0);
    c.save();c.translate(jx,jy);c.rotate(j);
    if(H.teeth)for(const x of[.34,.5,.66])tooth(x*L,-4,6,-11);
    part(sm([[-20,-14],[16,-5],[L*.56,-7],[L*.88,-13],[L*.99,-4],[L*.88,13],[L*.48,23],[4,24],[-20,10]]),S.sk,S.sd,()=>{c.fillStyle=S.cd;c.beginPath();c.ellipse(L*.44,26,L*.62,15,-.1,0,7);c.fill();c.fillStyle=S.cr;c.beginPath();c.ellipse(L*.4,22,L*.58,11,-.1,0,7);c.fill()},-2,-6);
    c.restore();
  }
  if(H.teeth)for(let i=0;i<5;i++)tooth(42+i*(L-44)/4,-19-i*2.2,7,[11,13,11,17,12][i]);
  if(H.fang)for(const x of[72,88])tooth(x,-26,5,24);
  part(H.p,S.sk,S.sd,()=>{
    c.fillStyle=S.st;if(!H.fur&&!H.sq)for(const[x,y,l]of[[60,-80,19],[73,-80,16],[86,-78,13]]){leaf(c,x,y,l,5,PI*.42);c.fill()}
    if(H.sq){c.lineWidth=3;c.strokeStyle=S.st;for(const q of[[-30,-90,-14,-60,-26,-34],[62,-60,52,-40,66,-22]]){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.lineTo(q[4],q[5]);c.stroke()}if(S.moss){c.fillStyle=S.moss;for(const[x,y,r]of[[-10,-104,26],[40,-94,18]]){c.beginPath();c.ellipse(x,y,r,9,0,0,7);c.fill()}}}
    if(S.spots){c.fillStyle=S.st;for(const[x,y,r]of[[14,-30,5],[24,-24,4],[60,-40,4],[-20,-60,7],[-30,-30,8]]){c.beginPath();c.ellipse(x,y,r*1.3,r,.4,0,7);c.fill()}}
    else{c.fillStyle=S.sd;for(const[x,y]of[[22,-28],[31,-32],[26,-37]]){c.beginPath();c.arc(x,y,2.6,0,7);c.fill()}}
    if(S.paint){c.fillStyle=S.paint;c.fill(poly([10,-48],[64,-40],[62,-32],[8,-38]))}
    if(H.bill){c.fillStyle=(H.bc||S.bc||['#f3cf9a'])[0];c.fill(H.bill)}
    if(H.nose){c.fillStyle=INK;c.beginPath();c.ellipse(80,-50,9,7,0,0,7);c.fill()}
    if(H.n&&!H.nose){c.fillStyle=INK;c.beginPath();c.ellipse(H.n[0],H.n[1],5,3.5,-.6,0,7);c.fill()}
    if(S.scar){c.lineWidth=3;c.strokeStyle=S.st;c.beginPath();c.moveTo(60,-42);c.lineTo(74,-34);c.moveTo(64,-34);c.lineTo(70,-43);c.stroke()}
    if(H.smile){c.lineWidth=3;c.strokeStyle=S.sd;c.beginPath();c.arc(30,-26,9,.2,1.8);c.stroke()}});
  if(S.head=='rex'){c.save();c.translate(jx,jy);c.rotate(j);part(sm([[74,-9,1],[82,-31,1],[89,-10,1]]),C.bo,C.bs,null,-2,0,3);c.restore()}
  if(S.patch){part(ell(34,-60,18,18),'#2b2330',INK);strokeP([[-40,-84],[34,-62],[70,-44]],5,INK)}else eyeball(34,-60,17,18,p,S);
  if(S.eye=='kid'||S.eye=='happy'&&S.nino)strokeP([[L*.52,-15],[L*.72,-9+(j>.2?-2:0)],[L*.93,-22]],3.5,INK);
  if(S.brow)strokeP([[14,-84],[34,-86],[54,-74]],8,INK);
  if(S.mustache)part(sm([[60,-22,1],[40,-10],[20,0,1],[44,4],[66,-8],[90,2],[108,-4,1],[90,-14]]),S.mustache,INK,null,-1,-2,3);
  if(H.front)H.front(S);
  if(S.hat&&HATS[S.hat]){c.save();c.translate(p.hel*8,p.hel*26);c.rotate(p.hel*.16);gorro(S,p,t);c.restore()}
}
function humanHead(S,p,t){
  if(S.hairBack)part(sm(S.hairBack),S.hair[0],S.hair[1]);
  part(HEADS.human.p,S.sk,S.sd,()=>{c.fillStyle='#f08a7a66';c.beginPath();c.ellipse(24,-32,9,6,0,0,7);c.fill()});
  if(ps){const o=p.jaw*.7;c.fillStyle='#7a1526';c.beginPath();c.ellipse(34,-22,9,2+o*.35,0,0,7);c.fill();c.lineWidth=3.5;c.strokeStyle=INK;c.stroke()}
  if(S.beard)part(sm(S.beard),S.hair[0],S.hair[1],null,-3,-4,3.5);
  eyeball(28,-58,10,12,p,{...S,eye:S.eye||'wide',iris:'#7a4a2a'});eyeball(48,-60,7,10,p,{...S,eye:S.eye||'wide',iris:'#7a4a2a'});
  strokeP([[14,-76],[28,-80],[40,-74]],6,S.hair[1]);
  if(S.hairTop)part(sm(S.hairTop),S.hair[0],S.hair[1]);
  if(S.hat)gorro(S,p,t);
}
/* en los personajes de piedra, hasta el gorro es de piedra */
function gorro(S,p,t){DE_PIEDRA=S.piedra;HATS[S.hat](S,p,t);DE_PIEDRA=0}
/* ---------- gorros ---------- */
const HATS={
 helm(S,p,t){const v=clamp(p.pl||0,-14,14);
  for(let i=5;i>=0;i--){const x=22-i*13,y=-108+i*i*1.7,l=45-Math.abs(i-1.5)*3,q=-1.75-i*.2-v*.02+Math.sin(t*4-i*.7)*.05;feather(x,y,l,q,S.cloth[0],S.cloth[1])}
  const M=S.metal||[C.me,C.md];
  part(P.helm,M[0],M[1],()=>{c.fillStyle='#ffffffcc';c.fill(sm([[-46,-60],[-34,-90],[-12,-103],[2,-103],[-16,-92],[-30,-74],[-36,-50]]));c.lineWidth=3;c.strokeStyle=M[1];c.beginPath();c.moveTo(-60,-40);c.quadraticCurveTo(-34,-52,-6,-46);c.stroke();
   for(const[x,y]of[[-46,-30],[-24,-34],[-40,-10],[-20,-12]]){dot(x,y,4.5,INK);dot(x,y,3,C.go)}},-7,-6);
  part(P.trim,C.go,C.gd,null,-2,-3,3.5)},
 olla(S){part(limb([[-56,-72],[-88,-76],[-94,-70]],[5,5,6]),'#5d6673','#3c434f',null,-1,-2,3.5);part(sm([[-56,-66,1],[-54,-116,1],[0,-124],[46,-114,1],[50,-72,1],[0,-62]]),'#7d8896','#535c69',()=>{c.fillStyle='#b9c3cf';c.fillRect(-44,-112,12,40)});part(limb([[-60,-68],[0,-61],[56,-74]],[5,6,5]),'#97a2b0','#5d6673',null,-1,-2,3.5)},
 chupalla(S){part(ell(-4,-84,76,15,-.06),'#e9c66f','#b98f3c');part(sm([[-38,-86,1],[-32,-118,1],[0,-122],[28,-120,1],[34,-90,1],[0,-82]]),'#f0d283','#c29a48');part(limb([[-37,-92],[0,-88],[33,-95]],[5,5,5]),S.cloth?S.cloth[0]:'#c9402f','#7b2323',null,0,-2,3)},
 hood(S,p){part(P.hood,S.cloth[0],S.cloth[1],()=>{c.lineWidth=4;c.strokeStyle=S.cloth[1];c.beginPath();c.moveTo(-40,-90);c.quadraticCurveTo(-30,-50,-34,0);c.stroke()});part(sm([[-20,-120,1],[-66,-140],[-84,-112,1],[-56,-92,1]]),S.cloth[0],S.cloth[1])},
 bandana(S,p,t){part(sm([[-52,-70,1],[-86,-60+Math.sin(t*6)*5,1],[-76,-74,1],[-88,-86+Math.sin(t*5)*5,1],[-50,-82,1]]),S.cloth[0],S.cloth[1],null,-2,-3,3.5);part(limb([[-52,-74],[-20,-88],[20,-86],[52,-78]],[11,12,12,9]),S.cloth[0],S.cloth[1],null,-2,-5)},
 ninja(S,p,t){part(sm([[-46,10,1],[-60,-40],[-46,-86],[-8,-104],[30,-94],[56,-80,1],[14,-74],[12,-44],[64,-38,1],[60,0],[10,10]]),S.cloth[0],S.cloth[1]);part(sm([[-50,-60,1],[-86,-46+Math.sin(t*6)*6,1],[-80,-66,1],[-92,-78,1],[-50,-72,1]]),S.cloth[0],S.cloth[1],null,-2,-3,3.5)},
 hard(S){part(sm([[-56,-70,1],[-48,-108],[0,-126],[44,-106],[52,-78,1],[0,-68]]),'#f6bf3c','#b9781f',()=>{c.fillStyle='#fff3';c.fillRect(-10,-130,16,64)});part(limb([[-60,-70],[0,-66],[72,-76]],[5,6,6]),'#ffd76a','#b9781f',null,-1,-2,3.5)},
 chullo(S){part(sm([[-58,-20,1],[-60,-70],[-34,-110],[6,-122],[40,-100],[54,-76,1],[6,-74],[-20,-60],[-30,-10,1]]),S.cloth[0],S.cloth[1],()=>{c.lineWidth=7;c.strokeStyle='#fff3d2';c.beginPath();for(let i=0;i<12;i++)c.lineTo(-64+i*11,-84+(i%2?-9:3)-i*.6);c.stroke()});part(ell(4,-126,11,11),'#fff3d2','#d3c5a4',null,-2,-3)},
 crown(S){part(poly([-46,-76],[-54,-124],[-28,-102],[-4,-134],[18,-102],[46,-122],[44,-78]),C.go,C.gd,()=>{dot(-4,-92,6,'#e33d2e');dot(-28,-88,4,'#3b74d8');dot(22,-90,4,'#3b74d8')});part(limb([[-48,-76],[0,-70],[46,-78]],[5,6,5]),'#ffdf80',C.gd,null,-1,-2,3.5)},
 mago(S,p,t){part(sm([[-44,-86,1],[-30,-140],[-60,-176],[-86,-168+Math.sin(t*3)*5,1],[-40,-196],[2,-160],[44,-92,1]]),S.cloth[0],S.cloth[1],()=>{c.fillStyle='#ffe07a';for(const[x,y,r]of[[-14,-120,8],[-20,-160,6],[16,-108,5]]){c.beginPath();for(let i=0;i<10;i++){const a=i*PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}c.fill()}});part(ell(0,-84,74,14,-.05),S.cloth[0],S.cloth[1])},
 copa(S){part(ell(-2,-86,60,11,-.04),'#2b2733','#17141d');part(sm([[-36,-88,1],[-42,-150,1],[0,-156],[38,-150,1],[32,-90,1],[0,-82]]),'#3a3545','#211d2a',()=>{c.fillStyle=S.cloth[0];c.fillRect(-60,-104,120,12)})},
 turban(S){part(sm([[-56,-64,1],[-60,-100],[-10,-126],[42,-106],[52,-78,1],[0,-72]]),S.cloth[0],S.cloth[1],()=>{c.lineWidth=4;c.strokeStyle=S.cloth[1];for(const y of[-70,-86,-102]){c.beginPath();c.moveTo(-64,y);c.quadraticCurveTo(0,y-26,60,y-4);c.stroke()}});part(ell(26,-98,8,9),'#38c7b6','#1d7f78',null,-2,-2,3.5)},
 estufa(S,p,t){part(sm([[-58,8,1],[-62,-96,1],[0,-104],[60,-98,1],[62,-6,1],[0,8]]),'#4a4650','#2c2932',()=>{c.fillStyle='#6b6672';c.fillRect(-60,-96,130,10)});part(poly([-34,-104],[-34,-150],[-10,-150],[-10,-104]),'#4a4650','#2c2932');part(sm([[-20,-70,1],[56,-74,1],[56,-22,1],[-20,-18,1]]),'#ff8a2a','#d8431f',()=>{c.fillStyle='#ffe07a';for(const x of[-8,14,38])c.fill(sm([[x-9,-18,1],[x-4,-44-Math.sin(t*9+x)*6],[x,-56-Math.sin(t*9+x)*6,1],[x+10,-18,1]]))});for(const x of[4,30])part(limb([[x,-72],[x,-20]],[3,3]),'#4a4650','#2c2932',null,0,0,2.5)},
 pirata(S){part(sm([[-70,-78,1],[-44,-122],[0,-108],[44,-124],[74,-86,1],[0,-72]]),'#2b2733','#17141d',()=>{dot(4,-98,8,C.bo);c.lineWidth=4;c.strokeStyle=C.bo;c.beginPath();c.moveTo(-10,-86);c.lineTo(18,-88);c.stroke()})},
 abeja(S){part(sm([[-62,0,1],[-66,-60],[-40,-104],[4,-116],[48,-98],[74,-60],[72,2,1],[0,12]]),'#ffffff55','#ffffff33',()=>{c.lineWidth=2;c.strokeStyle='#1b142066';for(let i=-70;i<80;i+=12){c.beginPath();c.moveTo(i,-120);c.lineTo(i,20);c.moveTo(-80,i-50);c.lineTo(90,i-50);c.stroke()}});part(ell(0,-96,72,13,0),'#e9c66f','#b98f3c')},
 boina(S){part(sm([[-50,-78,1],[-62,-104],[-6,-122],[52,-104],[50,-80,1],[0,-76]]),S.cloth[0],S.cloth[1]);part(ell(-6,-120,5,5),S.cloth[1],S.cloth[1],null,0,0,3)},
 velo(S,p,t){part(sm([[-40,-100,1],[-70,-50],[-84,20+Math.sin(t*3)*4,1],[-40,14],[-34,-60]]),'#ffffffcc','#d9e4f2cc');for(const x of[-30,-8,14])part(ell(x,-102,9,9),'#ff9ec0','#d8557f',null,-2,-2,3)},
 pintor(S){HATS.boina(S)},
 casco(S){part(sm([[-56,-60,1],[-54,-98],[-6,-120],[40,-104],[56,-78,1],[8,-78]]),S.metal?S.metal[0]:'#9c6a41',S.metal?S.metal[1]:'#6d4329',()=>{});for(const s of[-1,1])part(sm([[-20+s*26,-100,1],[-20+s*52,-142,1],[-6+s*36,-92,1]]),C.bo,C.bs,null,-2,-2,3.5)},
};
/* ---------- armas: dibujadas desde la empuñadura hacia +x ---------- */
const WS={
 broad(a,b){part(poly([14,-13],[62,-15],[70,-10],[78,-15.5],[122,-17],[158,0],[124,17],[14,13]),a,a,()=>{c.fillStyle=b;c.fill(poly([14,1],[158,0],[124,17],[14,13]));c.fillStyle='#ffffffcc';c.fill(poly([24,-10],[60,-11],[56,-6],[24,-5]));c.fill(poly([84,-11],[120,-12],[138,-4],[84,-6]))},0,0);guard()},
 thin(a,b){part(poly([12,-6],[140,-6],[160,0],[140,6],[12,6]),a,a,()=>{c.fillStyle=b;c.fillRect(10,1,160,8)},0,0);guard(.8)},
 curve(a,b){part(sm([[12,-9,1],[70,-12],[120,-34],[152,-62,1],[140,-20],[90,12],[12,10,1]]),a,b,null,-3,-6);guard(.8)},
 jag(a,b){part(poly([12,-12],[40,-12],[46,-20],[62,-12],[70,-20],[86,-12],[94,-20],[112,-12],[156,0],[112,14],[12,12]),a,b,null,0,-8);guard()},
 club(a,b){part(sm([[-4,-7],[60,-12],[110,-24],[150,-18],[158,0],[150,18],[110,24],[60,12],[-4,7]]),a,b,()=>{c.lineWidth=3;c.strokeStyle=b;c.beginPath();c.moveTo(40,-4);c.lineTo(76,-7);c.moveTo(80,9);c.lineTo(120,12);c.stroke()});for(const[x,y]of[[112,-24],[136,-22],[120,24],[146,18]])part(poly([x-6,y],[x+2,y+Math.sign(y)*15],[x+8,y]),C.bo,C.bs,null,0,0,3)},
 mace(a,b){pole(110);for(let i=0;i<8;i++){const q=i*PI/4;part(poly([128+Math.cos(q-.25)*20,Math.sin(q-.25)*20],[128+Math.cos(q)*40,Math.sin(q)*40],[128+Math.cos(q+.25)*20,Math.sin(q+.25)*20]),C.bo,C.bs,null,0,0,3)}part(ell(128,0,25,25),a,b)},
 axe(a,b){pole(140);part(sm([[92,-10,1],[100,-50],[142,-52,1],[136,0],[142,38,1],[104,34],[92,8,1]]),a,b,null,-4,-6)},
 fork(a,b){pole(104);part(sm([[100,-6,1],[104,-24],[154,-22,1],[118,-14],[118,-4],[158,0,1],[118,5],[118,14],[154,22,1],[104,24],[100,6,1]]),a,b,null,-1,-3)},
 spoon(a,b){pole(100);part(ell(128,0,32,21),a,b,()=>{c.fillStyle=b;c.beginPath();c.ellipse(130,2,21,12,0,0,7);c.fill()},-3,-4)},
 spear(a,b){pole(128,-60);part(poly([120,-13],[172,0],[120,13],[128,0]),a,b,null,0,-6)},
 hammer(a,b){pole(112);part(sm([[96,-42,1],[140,-44,1],[146,0],[140,42,1],[96,40,1],[90,0]]),a,b)},
 bone(a,b){part(sm([[-4,-8],[110,-9],[126,-28],[148,-20],[144,0],[150,18],[128,28],[110,9],[-4,8]]),a,b)},
 fish(a,b){part(sm([[0,0,1],[24,-10],[70,-26],[120,-20],[152,-2],[120,18],[70,24],[24,8]]),a,b,()=>{c.fillStyle='#fff8';c.beginPath();c.ellipse(86,12,44,8,0,0,7);c.fill()});part(poly([10,0],[-18,-20],[-12,0],[-18,20]),a,b,null,0,-4);if(ps){dot(132,-6,6,'#fff');dot(134,-6,3,INK)}},
 leaf(a,b){pole(40,0,'#a65b4a');part(sm([[34,0,1],[60,-34],[112,-34],[158,0,1],[112,32],[60,32]]),a,b,()=>{c.lineWidth=3;c.strokeStyle=b;c.beginPath();c.moveTo(34,0);c.lineTo(150,0);for(const x of[64,90,116]){c.moveTo(x,0);c.lineTo(x+18,-22);c.moveTo(x,0);c.lineTo(x+18,20)}c.stroke()})},
 saber(a,b){if(ps){c.globalAlpha=.4;c.lineCap='round';c.lineWidth=30;c.strokeStyle=a;c.beginPath();c.moveTo(24,0);c.lineTo(146,0);c.stroke();c.globalAlpha=1}part(limb([[18,0],[150,0]],[8,8]),'#fff',a,null,0,-3);part(limb([[-12,0],[18,0]],[8,8]),C.me,C.md)},
 stick(a,b){part(limb([[-14,0],[60,-4],[110,5],[152,-6]],[6,6,5,3]),a,b);part(limb([[80,0],[104,-24]],[4,2]),a,b)},
 pan(a,b){part(limb([[-14,0],[80,0]],[6,6]),'#5b3222','#3a1f15');part(ell(118,0,42,38),a,b,()=>{c.fillStyle='#f0b14a';c.beginPath();c.ellipse(118,0,25,22,0,0,7);c.fill()})},
 completo(a,b){part(limb([[10,6],[80,12],[150,6]],[15,18,15]),'#e8b062','#b97a38');part(limb([[4,-4],[80,0],[158,-4]],[10,10,10]),'#d8503a','#9e2a2a');part(limb([[14,-12],[50,-11],[100,-13],[146,-11]],[8,11,9,8]),'#8cc84b','#5a9636',()=>{c.lineWidth=5;c.strokeStyle='#fffbe8';c.beginPath();for(let i=0;i<13;i++)c.lineTo(14+i*11,i%2?-18:-8);c.stroke()})},
 umbrella(a,b){pole(150);part(sm([[40,-6,1],[80,-30],[140,-10],[158,0,1],[140,12],[80,30],[40,8,1]]),a,b)},
 bow(a,b){if(ps){c.lineWidth=2.5;c.strokeStyle='#fff8e0';c.beginPath();c.moveTo(-14,-62);c.lineTo(-14,62);c.stroke()}part(limb([[-14,-64],[10,-36],[18,0],[10,36],[-14,64]],[3,6,7,6,3]),a,b)},
 key(a,b){part(limb([[0,0],[130,0]],[6,6]),a,b);part(ell(0,0,18,18),a,b);part(poly([104,4],[104,32],[118,32],[118,18],[126,18],[126,34],[140,34],[140,4]),a,b,null,-2,-4)},
 saw(a,b){part(poly([18,-16],[150,-8],[150,8],[144,18],[134,8],[124,20],[114,9],[104,22],[94,10],[84,24],[74,11],[64,26],[54,12],[18,16]),a,b,null,0,-6);part(sm([[-26,-14],[18,-18],[24,0],[18,18],[-26,14]]),'#c9402f','#7b2323')},
 guitar(a,b){part(limb([[0,0],[96,0]],[7,7]),'#5b3222','#3a1f15');part(sm([[86,-20],[106,-30],[122,-20],[148,-34],[170,0],[148,34],[122,20],[106,30],[86,20]]),a,b,()=>{dot(132,0,11,INK)})},
 claw(a,b){for(const y of[-14,0,14])part(sm([[10,y-5,1],[60,y-10],[92,y,1],[56,y+4],[10,y+5,1]]),a,b,null,0,-3)},
 none(){},
};
function guard(k=1){part(sm([[8,-28*k],[20,-24*k],[15,-8],[19,0],[15,8],[20,24*k],[8,28*k],[4,12],[4,-12]]),C.go,C.gd,null,-3,-3)}
function pole(l,b=-24,col){part(limb([[b,0],[l,0]],[5.5,5.5]),col||C.le,col?'#6b3a30':C.ld,null,-1,-3,3.5)}
function weapon(w){if(!w||w.s=='none')return;if(['broad','thin','curve','jag'].includes(w.s)){part(limb([[-22,0],[8,0]],[5.5,5.5]),C.le,C.ld,null,-1,-3,3.5);part(ell(-25,0,8,8),C.go,C.gd,null,-2,-3,3.5)}WS[w.s](w.a||'#e6edf4',w.b||'#9fb0c6')}

/* ---------- cuerpo ---------- */
function foot(x,y,a,b,s,S){c.save();c.translate(x,y);c.rotate(a*D);
  if(S.boots)part(P.boot,S.boots[0],S.boots[1]);
  else{part(P.foot,b,s);for(const u of[14,24,33])part(sm([[u-6,-5],[u+1,-8],[u+10,2,1],[u-4,3]]),C.bo,C.bs,null,-2,-2,3)}
  if(S.wear=='plate'){const M=S.metal||[C.me,C.md];part(limb([[4,-40],[-2,-14]],[14,16]),M[0],M[1],()=>{c.fillStyle='#ffffffaa';c.fillRect(-10,-46,5,34)});part(limb([[-17,-13],[15,-13]],[4.5,4.5]),C.go,C.gd,null,-1,-2,3)}
  c.restore()}
function leg(hx,hy,x,y,a,far,S){const kx=(hx+x)/2+13,ky=(hy+y)/2-6,b=far?S.sd:S.sk,s=far?S.st:S.sd;
  part(limb([[hx,hy],[kx,ky],[x-2,y-12]],[21,19,12]),S.pants?S.pants[far?1:0]:b,S.pants?S.pants[1]:s);foot(x,y,a,b,s,S)}
function rig(g,S,p,t){c=g;c.lineJoin='round';c.lineCap='round';p.t=t;c.save();if(p.rot){c.translate(0,-80);c.rotate(p.rot*D);c.translate(0,80)}c.scale(1+p.sq*.16,1-p.sq*.18);const o=OW;OW=13;for(ps=0;ps<2;ps++)rigPass(S,p,t);ps=1;OW=o;c.restore()}
function rigPass(S,p,t){
  const HX=p.hx,HY=-50+p.hy,co=Math.cos(p.tr*D),si=Math.sin(p.tr*D),T=(x,y)=>[HX+x*co-y*si,HY+x*si+y*co],tl=p.tl||0,K=S.sk,KD=S.sd,A=S.arm||1;
  if(S.wings)wing(S,p,t,1,T);
  // cola
  if(S.tail!='none'){const tp=[],tw=[],n=S.tail=='short'?6:9;let[ax,ay]=T(-20,-8),an=PI*.93+tl*.02;
  for(let i=0;i<n;i++){tp.push([ax,ay]);tw.push(22*(1-i/(n-.4))+(S.tail=='club'?5:1));an+=.13+Math.sin(t*2.6-i*.55)*.07+tl*.006*i/4;ax+=Math.cos(an)*15;ay+=Math.sin(an)*15}
  if(S.tail!='smooth'&&S.tail!='short')for(let i=1;i<n-1;i++){const[u,v]=tp[i],q=Math.atan2(tp[i+1][1]-v,tp[i+1][0]-u)+PI/2,w=tw[i],n0=Math.cos(q),n1=Math.sin(q),h=S.tail=='plates'?20:13,b=S.tail=='plates'?13:9;
    part(poly([u+n0*w*.6-n1*b,v+n1*w*.6+n0*b],[u+n0*(w+h),v+n1*(w+h)],[u+n0*w*.6+n1*b,v+n1*w*.6-n0*b]),S.st,S.st2||KD,null,-3,-2,3.5)}
  if(S.tail=='club'){const[u,v]=tp[n-1];part(sm([[u+12,v-22],[u-18,v-28],[u-38,v-4],[u-22,v+22],[u+8,v+18]]),S.st,S.st2||KD)}
  part(limb(tp,tw),K,KD,()=>{c.fillStyle=S.st;if(S.spots)for(let i=1;i<n-1;i++){const[u,v]=tp[i];c.beginPath();c.ellipse(u,v-tw[i]*.4,5,4,0,0,7);c.fill()}else for(let i=1;i<n-1;i++){const[u,v]=tp[i];leaf(c,u,v-tw[i]-4,tw[i]*1.7,6-i*.35,PI/2);c.fill()}
    c.beginPath();tp.forEach((q,i)=>c.lineTo(q[0]+3,q[1]+tw[i]*.95));c.lineWidth=9;c.strokeStyle=S.cd;c.stroke()});}
  if(S.cape)part(sm([[...T(-24,-70),1],[...T(20,-72),1],[...T(-30,-10),1],[HX-54-tl*.8+Math.sin(t*3)*4,-14+p.hy,1],[HX-84-tl+Math.sin(t*3)*6,-26+p.hy,1]]),S.cape[0],S.cape[1]);
  leg(...T(16,2),p.rx,p.ry,p.ra,1,S);
  // la cara siempre se ve: la mano sin arma pasa por detrás de la cabeza y el escudo no sube más allá del pecho
  const alza=S.shield?0:clamp((-80-p.fy)/24,0,1),fy=S.shield?Math.max(p.fy,-86):lerp(p.fy,Math.max(p.fy,-104),alza),fx=lerp(p.fx,Math.max(p.fx,104),alza);let sx=p.sx,sy=p.sy;
  if(!S.weap&&!S.shield){const k=clamp((-76-sy)/24,0,1);if(sx<26)sx=lerp(sx,Math.min(sx,-62),k);else sy=lerp(sy,-70,k)}
  // brazo lejano
  const arm=(q,h,far)=>{const l=(far?30:33)*A,e=ik(q[0],q[1],h[0],h[1],l,1),b=S.sleeve?S.sleeve[far?1:0]:far?KD:K,s=S.sleeve?S.sleeve[1]:far?S.st:KD,k=A<.7?.72:1;part(limb([[q[0],q[1]],[e[0],e[1]],[e[2],e[3]]],far?[13*k,12*k,11*k]:[15*k,14*k,11*k]),b,s,()=>{if(!far&&!S.sleeve){c.fillStyle=S.st;leaf(c,e[0]-12,e[1]-8,20,4,.6);c.fill()}});return e};
  {const e=arm(T(26,-56),[HX+fx-8,fy+p.hy],1);if(!S.shield){part(ell(e[2],e[3],A<.7?8:12,A<.7?8:12),KD,S.st,null,-2,-3);if(S.off){c.save();c.translate(e[2],e[3]);S.off(S,p,t);c.restore()}}}
  // torso
  c.save();c.translate(HX,HY);c.rotate(p.tr*D);if(S.fat)c.scale(S.fat,1);
  part(P.body,K,KD,()=>{
    if(S.wear=='bones'){c.fillStyle=INK;c.globalAlpha=.85;c.fill(P.body);c.globalAlpha=1;c.lineWidth=8;c.strokeStyle=C.bo;for(const y of[-58,-42,-26,-10]){c.beginPath();c.moveTo(-34,y+4);c.quadraticCurveTo(6,y+16,46,y-2);c.stroke()}c.lineWidth=10;c.beginPath();c.moveTo(-20,-74);c.lineTo(-14,14);c.stroke();return}
    if(S.wear=='rock'){c.lineWidth=3.5;c.strokeStyle=S.st;for(const q of[[-30,-50,0,-40,-10,-10],[20,-70,14,-40,44,-26],[0,-10,24,-6,20,12]]){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.lineTo(q[4],q[5]);c.stroke()}if(S.glow){c.strokeStyle=S.glow;c.lineWidth=4;c.beginPath();c.moveTo(-20,-30);c.lineTo(0,-24);c.lineTo(10,-44);c.lineTo(34,-36);c.stroke()}return}
    c.fillStyle=S.cd;c.fill(P.belly);c.save();c.translate(-4,-5);c.fillStyle=S.cr;c.fill(P.belly);c.restore();
    c.lineWidth=2.5;c.strokeStyle=S.cd;for(const y of[-10,0,10]){c.beginPath();c.moveTo(12,y);c.quadraticCurveTo(30,y+5,50,y-4);c.stroke()}
    if(S.spots){c.fillStyle=S.st;for(const[x,y,r]of[[-26,-40,7],[-14,-20,6],[-30,-14,5],[-10,-56,6]]){c.beginPath();c.ellipse(x,y,r*1.2,r,.4,0,7);c.fill()}}});
  const M=S.metal||[C.me,C.md],Q=S.cloth||['#8a5231','#5b3222'];
  if(S.wear=='plate'){part(P.plate,M[0],M[1],()=>{c.fillStyle='#ffffffcc';c.fill(sm([[-2,-70],[14,-68],[8,-50],[4,-30],[-6,-32],[-4,-52]]));c.fill(sm([[20,-66],[25,-63],[18,-34],[14,-34]]));c.lineWidth=3;c.strokeStyle=M[1];c.beginPath();c.moveTo(27,-76);c.quadraticCurveTo(36,-44,30,-14);c.stroke()});part(P.ptrim,C.go,C.gd,null,-1,-3,3.5)}
  if(S.wear=='shirt')part(P.shirt,S.shirt?S.shirt[0]:'#fff6e0',S.shirt?S.shirt[1]:'#d3c5a4',()=>{if(S.stripe){c.fillStyle=S.stripe;for(const y of[-60,-40,-20])c.fillRect(-60,y,130,8)}});
  if(S.wear=='suit'){part(P.shirt,'#fff6e0','#d3c5a4');part(poly([20,-68],[30,-66],[37,-22],[30,-12],[22,-22]),'#d8483a','#9e2a2a',null,-2,-2,3.5);part(P.vest,Q[0],Q[1])}
  if(S.wear=='vest')part(P.vest,Q[0],Q[1],()=>{c.lineWidth=3;c.strokeStyle=Q[1];c.setLineDash([6,5]);c.beginPath();c.moveTo(4,-70);c.lineTo(4,6);c.stroke();c.setLineDash([])});
  c.restore();
  leg(...T(-12,4),p.lx,p.ly,p.la,0,S);
  c.save();c.translate(HX,HY);c.rotate(p.tr*D);if(S.fat)c.scale(S.fat,1);
  const sw=Math.sin(t*3)*2-tl*.25;
  if(S.wear=='plate'||S.wear=='vest'||S.skirt)part(sm([[-38,-3,1],[46,-8,1],[50+sw*.3,12,1],[40+sw,28,1],[31+sw*.6,17,1],[20+sw,34,1],[9+sw*.6,20,1],[-3+sw,35,1],[-13+sw*.6,20,1],[-25+sw,31,1],[-34+sw*.6,17,1],[-44+sw,22,1]]),Q[0],Q[1],()=>{c.lineWidth=3;c.strokeStyle=Q[1];for(const x of[-22,-2,20]){c.beginPath();c.moveTo(x,4);c.lineTo(x+sw*.5+2,22);c.stroke()}},-4,-5);
  if(S.wear=='poncho')part(P.poncho,Q[0],Q[1],()=>{for(const[y,col,w]of[[-10,S.stripe||'#1f2a4a',9],[-21,'#fff3d2',3.5],[-30,'#f6bf3c',5]]){c.beginPath();c.moveTo(-60,y-2);c.quadraticCurveTo(4,y+15,64,y-6);c.lineWidth=w;c.strokeStyle=col;c.stroke()}},-4,-5);
  if(S.wear=='lana')for(const[x,y,r]of[[-30,-58,19],[30,-60,18],[0,-66,20],[-40,-30,20],[42,-32,18],[-30,-4,20],[30,-6,20],[0,2,20],[0,-32,30]])part(ell(x,y,r,r),Q[0],Q[1],null,-2,-4,3.5);
  if(S.wear=='robe')part(P.robe,Q[0],Q[1],()=>{c.lineWidth=4;c.strokeStyle=Q[1];for(const x of[-24,0,24]){c.beginPath();c.moveTo(x*.5,-40);c.lineTo(x*1.3,44);c.stroke()}c.fillStyle='#ffe07a';if(S.stars)for(const[x,y]of[[-24,-10],[14,4],[-6,24],[36,20],[8,-36]]){c.beginPath();for(let i=0;i<10;i++){const a=i*PI/5,q=i%2?3.5:8;c.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}c.fill()}});
  if(S.wear=='apron'){part(P.shirt,Q[0],Q[1]);part(sm([[-6,-60,1],[34,-62,1],[52,10,1],[46,34,1],[-8,36,1],[-10,0]]),'#fff6e0','#d3c5a4')}
  if(S.wear=='plate'||S.wear=='vest'||S.belt){part(P.belt,C.le,C.ld,null,-1,-3,3.5);if(S.wear=='plate')part(ell(26,4,12.5,12.5),C.go,C.gd,()=>{c.beginPath();for(let a=0;a<13;a+=.4){const r=11*(1-a/13);c.lineTo(26+Math.cos(a)*r,4+Math.sin(a)*r)}c.lineWidth=2.5;c.strokeStyle='#7a4714';c.stroke()},-2,-3,3.5)}
  if(S.bag)part(ell(-30,10,16,14),C.le,C.ld);
  c.restore();
  // cuello largo y cabeza
  {const nk=S.neck||0,[nx,ny]=T(4+nk*.25,-72-nk);
   if(nk)part(limb([T(2,-56),T(4,-72-nk*.5),[nx-4,ny-14]],[27,22,20]),K,KD,()=>{c.fillStyle=S.st;for(let i=0;i<4;i++){const y=-70-nk*i/3;const q=T(-14,y);if(S.spots){c.beginPath();c.ellipse(q[0],q[1],6,4,0,0,7)}else leaf(c,q[0]-8,q[1],18,4,.3);c.fill()}});
   const hs=S.hs||1;c.save();c.translate(nx,ny);c.rotate((p.hr+p.tr*.35)*D);c.scale(hs,hs);head(S,p,t);c.restore();
   if(S.scarf){const[ux,uy]=T(4,-72);c.save();c.translate(ux,uy);c.rotate(p.tr*D);const f=-26-Math.abs(p.pl||0)*1.2,wv=Math.sin(t*5)*4;
   part(sm([[-28,4,1],[f-26,8+wv,1],[f-20,18+wv*.6,1],[f-30,28+wv,1],[-26,18,1]]),S.scarf[0],S.scarf[1],null,-3,-4,3.5);part(limb([[-31,8],[-8,16],[20,14],[38,2]],[8,10,10,7]),S.scarf[0],S.scarf[1],null,-2,-5);c.restore()}}
  // escudo
  if(S.shield){c.save();c.translate(HX+p.fx,fy+p.hy);c.rotate(p.fa*D);c.scale(p.fs,1);const E=S.shield;
   part(ell(6,1,47,47),C.md,'#5c6980',null,-2,-2);part(ell(0,0,46,46),M[0],M[1]);
   if(ps){part(ell(0,0,35,35),E[0],E[1],null,-4,-5,3.5);emblem(S.emblem,E);for(let i=0;i<8;i++){const a=i*PI/4+.4;dot(Math.cos(a)*40.5,Math.sin(a)*40.5,4.5,INK);dot(Math.cos(a)*40.5,Math.sin(a)*40.5,3,C.go)}}c.restore()}
  // brazo cercano + arma
  const q=T(-16,-58),l=33*A,e=ik(q[0],q[1],HX+sx,sy+p.hy,l,1);
  if(S.weap){c.save();c.translate(e[2],e[3]);c.rotate(p.sa*D);if(S.ws)c.scale(S.ws,S.ws);weapon(S.weap);c.restore()}
  arm(q,[HX+sx,sy+p.hy]);
  c.save();c.translate(e[2],e[3]);c.rotate(p.sa*D);if(A<.7)c.scale(.65,.65);if(S.wear=='plate')part(sm([[-12,-13],[10,-13],[13,0],[10,13],[-12,13],[-14,0]]),M[0],M[1],null,-3,-4);else part(ell(0,0,13,13),K,KD,null,-3,-4);c.restore();
  if(S.wear=='plate'||S.paul){c.save();c.translate(q[0],q[1]-3);c.rotate(p.tr*D);for(const[a,l]of[[-2.5,17],[-1.85,21],[-1.15,17]]){c.save();c.rotate(a);part(poly([18,-8],[25+l,0],[18,8]),C.bo,C.bs,null,-1,-3,3.5);c.restore()}part(P.paul,M[0],M[1],()=>{c.fillStyle='#ffffffcc';c.fill(sm([[-19,-6],[-8,-20],[6,-20],[-8,-10],[-14,2]]))});part(limb([[-26,11],[0,17],[25,12]],[4,5,4]),C.go,C.gd,null,-1,-2,3);c.restore()}
  if(S.wings)wing(S,p,t,0,T);
}
function wing(S,p,t,far,T){const f=Math.sin(t*(S.flap||9))*(p.glide?.15:1),[x,y]=T(far?6:-14,-58),b=S.wings;
  c.save();c.translate(x,y);c.rotate(-.5-f*.6);part(sm([[0,-8,1],[-60,-54],[-128,-66],[-196,-34,1],[-150,-24],[-128,8,1],[-96,2],[-70,30,1],[-40,14],[-6,24,1]]),far?b[1]:b[0],b[1],()=>{c.lineWidth=3;c.strokeStyle=b[1];for(const q of[[-128,8],[-70,30]]){c.beginPath();c.moveTo(-20,-10);c.lineTo(q[0],q[1]);c.stroke()}});part(limb([[4,0],[-60,-48],[-128,-62],[-196,-34]],[10,8,6,2]),far?S.sd:S.sk,S.sd);c.restore()}
function emblem(k,E){c.fillStyle=C.bo;c.strokeStyle=INK;c.lineWidth=5;const f=new Path2D();
  if(k=='hoja')f.addPath(sm([[0,-26,1],[18,-6],[10,20],[0,26,1],[-10,20],[-18,-6]]));
  else if(k=='rayo')f.addPath(poly([6,-28],[-16,4],[-2,4],[-8,28],[16,-6],[2,-6]));
  else if(k=='hielo')for(let i=0;i<3;i++)f.addPath(poly([-4,-26],[4,-26],[4,26],[-4,26]),new DOMMatrix().rotate(i*60));
  else if(k=='fuego')f.addPath(sm([[0,-28,1],[8,-12],[18,6],[8,24],[-10,24],[-18,6],[-8,-4],[-4,-14]]));
  else{for(const a of[-.95,0,.95])f.addPath(sm([[0,-5],[16,-6],[a?29:34,0,1],[16,6],[0,5]]),new DOMMatrix().translate(0,8).rotate(a/D-90));f.moveTo(10,12);f.ellipse(0,12,10,9,0,0,7)}
  c.stroke(f);c.fill(f)}
