'use strict';
/* Lo que abre la portada: Mi Perfil, Historia, y los dibujos de sus botones. */
const punto=(X,x,y)=>{X.beginPath();X.arc(x,y,13,0,7);X.fillStyle='#e8413a';X.fill();X.lineWidth=4;X.strokeStyle=INK;X.stroke();txt(X,'!',x,y+1,19,'#fff','center',{flat:1})};
const rec=(x,y,w,h,r=4)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const DIBU={
 /* carrito de feria */
 tienda(){for(const x of[-30,30])part(rec(x-3,-22,6,34,1),'#a8703c','#6d4329',null,-2,0,3);
  part(rec(-38,2,76,15,3),'#c98a4a','#8a5a34',()=>{c.fillStyle='#8a5a34';for(const x of[-14,12])c.fillRect(x,2,3,16)},-2,-3,3.5);
  for(const[x,k]of[[-22,'#e8604a'],[-8,'#ffcf4a'],[8,'#8fd052'],[22,'#e8604a']])part(ell(x,-4,8,7),k,'#0003',null,-2,-2,3);
  part(poly([-40,-22],[-32,-42],[32,-42],[40,-22]),'#f4ead8','#cdb99a',()=>{c.fillStyle='#d8403a';for(let i=0;i<3;i++){const a=-32+i*25.6;c.fill(poly([a,-44],[a+12.8,-44],[a*1.25+16,-20],[a*1.25,-20]))}},0,-2,3.5);
  for(let i=0;i<5;i++)part(ell(-32+i*16,-21,8,7),i%2?'#f4ead8':'#d8403a',i%2?'#cdb99a':'#962430',null,-1,-2,3);
  for(const x of[-22,24])part(ell(x,22,10,10),'#8a5a34','#5b3222',()=>{c.lineWidth=2.5;c.strokeStyle='#e3b57a';for(let a=0;a<3;a++){c.beginPath();c.moveTo(x-Math.cos(a*1.05)*8,22-Math.sin(a*1.05)*8);c.lineTo(x+Math.cos(a*1.05)*8,22+Math.sin(a*1.05)*8);c.stroke()}},-1,-1,3.5)},
 yelmo(){part(sm([[-8,-34],[-24,-46],[-42,-34],[-46,-8],[-36,4],[-32,-12],[-20,-24]]),'#e8413a','#a03228',null,-3,-4,3.5);
  part(sm([[-26,20,1],[-28,-12],[-10,-34],[14,-32],[30,-12],[34,4,1],[26,24,1],[4,30]]),'#c9d3de','#8d9aac',()=>{c.fillStyle='#fff8';c.fill(ell(-8,-20,9,5,-.6))},-4,-5,4);
  part(sm([[-2,-12,1],[30,-10,1],[40,6,1],[22,24,1],[2,16,1]]),'#dfe6ee','#9aa7b8',()=>{c.fillStyle=INK;c.fill(poly([4,-5],[32,-3],[34,2],[4,1]));c.lineWidth=2.5;c.strokeStyle='#6a778a';for(let i=0;i<4;i++){c.beginPath();c.moveTo(10+i*6,8);c.lineTo(9+i*6,16);c.stroke()}},-3,-3,3.5);
  part(ell(-4,-4,5,5),'#ffcf4a','#c88a1f',null,-1,-1,3);part(sm([[-30,20,1],[4,32],[30,24,1],[30,32,1],[4,40],[-32,30,1]]),'#ffcf4a','#c88a1f',null,-2,-2,3)},
 libro(){part(sm([[-48,-24,1],[0,-16,1],[48,-24,1],[50,24,1],[0,32,1],[-50,24,1]]),'#8a4a2a','#5b3222',null,-2,-3,4);
  for(const s of[-1,1])part(sm([[0,-16,1],[s*20,-30],[s*44,-26,1],[s*45,18,1],[s*22,14],[0,26,1]]),'#fdf0cf','#d9bf94',()=>{if(s<0){c.fillStyle='#a88a5e';for(let i=0;i<5;i++)c.fillRect(-37,-17+i*7,i==4?16:28,2.6)}},s>0?4:-3,-3,3.5);
  part(sm([[22,-20],[32,-6],[31,6],[22,11],[13,6],[12,-6],[18,-8]]),'#ff8a3a','#d8403a',()=>{c.fillStyle='#ffe95a';c.fill(sm([[22,-6],[27,3],[22,9],[17,3]]))},-1,0,2.5);
  part(limb([[12,13],[32,8]],[2.4,2.4]),'#8a5a34','#5b3222',null,0,0,2);part(limb([[12,8],[32,13]],[2.4,2.4]),'#8a5a34','#5b3222',null,0,0,2)},
 rollo(){if(ps){c.save();c.globalAlpha=.55+.25*Math.sin(time*3);c.fillStyle='#b56bff';c.filter='none';for(const r of[52,44,36]){c.globalAlpha*=.6;c.beginPath();c.ellipse(0,-4,r,r*.86,0,0,7);c.fill()}c.restore()}
  part(sm([[-28,-30,1],[28,-30,1],[25,0],[29,24,1],[-29,24,1],[-25,0]]),'#f0d9a8','#c9a368',()=>{c.strokeStyle='#8a4a2a';c.lineWidth=2.8;c.beginPath();c.moveTo(-14,12);c.lineTo(-14,-2);c.lineTo(-4,-6);c.lineTo(6,-4);c.lineTo(10,-14);c.moveTo(6,-4);c.lineTo(8,12);c.moveTo(-6,-5);c.lineTo(-6,10);c.moveTo(14,2);c.arc(15,4,4,0,7);c.moveTo(-18,-14);c.arc(-16,-16,4,0,7);c.stroke()},-3,-2,3.5);
  for(const y of[-33,27]){part(rec(-34,y-6,68,12,6),'#e3b57a','#a8703c',null,0,-3,3.5);for(const s of[-1,1])part(ell(s*38,y,5,7),'#c98a4a','#8a5a34',null,-1,-2,3)}},
};
const dibu=(X,k,x,y,s=1)=>{X.save();X.translate(x,y);X.scale(s,s);duo(X,9,DIBU[k]);X.restore()};
/* ondas de Wi-Fi */
const ondas=(X,x,y,s=1)=>{X.save();X.translate(x,y);X.scale(s,s);X.lineCap='round';for(const[col,l]of[[INK,12],['#fff',6]]){X.strokeStyle=X.fillStyle=col;X.lineWidth=l;for(const r of[13,25]){X.beginPath();X.arc(0,12,r,-2.35,-.79);X.stroke()}X.beginPath();X.arc(0,11,l/2+1,0,7);X.fill()}X.restore()};
/* piedra morada para el botón de Mitos */
const losa=(X,w,h)=>{X.save();X.beginPath();X.roundRect(-w/2+3,-h/2+3,w-6,h-6,16);X.clip();X.strokeStyle='#4a4358';X.lineWidth=3;X.beginPath();for(const L of[[-1,-.4,-.62,-.25,-.5,-.7,-.2,-1],[-1,.5,-.7,.3,-.62,-.25],[1,-.5,.66,-.35,.5,-1],[1,.3,.7,.42,.62,1],[.66,-.35,.7,.42],[-.7,.3,-.5,1]])for(let i=0;i<L.length;i+=2)X[i?'lineTo':'moveTo'](L[i]*w/2,L[i+1]*h/2);X.stroke();X.restore()};
const mio=()=>{Game.hid=save.hid;return charData(save.hid)};
const nuevas=()=>Object.keys(save.nw||{}).length;

/* ---------- Mi Perfil: todo lo del jugador en un solo lugar ---------- */
SCR.perfil=X=>{UI.casa='perfil';scene('fiesta');drawBg(X,700,time);dim(X,.45);title(X,'Mi Perfil');if(backBtn(X,'title'))return;const d=mio(),Q=HERO[save.hid],s=stats(d,save.hid);oro(X,d.oro);
 const pw=clamp(W*.27,250,330);plank(X,20,90,pw,H-110,'#5a4a6a','#3a2e4a',20);const cx=20+pw/2;dino(X,{...Q.look,weap:s.w.look},cx+14,404,.86*Math.min(1.1,Q.look.scale||1));txt(X,Q.n,cx,120,32,'#ffcf4a','center',{max:pw-30});
 if(d.pet){X.save();X.translate(66,408);X.scale(1.3,1.3);duo(X,9,()=>petArt(d.pet,time));X.restore()}
 txt(X,'Nivel '+d.lv,cx,438,28,'#fff','center');bar(X,46,460,pw-52,16,d.xp/need(d.lv),'#b8ff7a');txt(X,'Etapa '+Math.min(36,d.pr+1)+' de 36',cx,502,21,'#ffe3a0','center');txt(X,s.w.n,cx,534,19,'#fff','center',{b:1,max:pw-30});txt(X,d.pet?PETS[d.pet].n:'Sin mascota',cx,560,19,'#d8ffb0','center',{b:1,max:pw-30});
 const n=o=>Object.keys(o).length,ficha=t=>()=>{UI.off=0;UI.tab=t;go2('hoja');UI.tab=t},x0=36+pw,cw=(W-x0-20-24)/3,h=(H-110-12)/2,B=[
  ['pj','Personajes',ROSTER.filter(unlocked).length+' de '+ROSTER.length,'z',X=>['chile','arackar','stego'].forEach((k,i)=>X.drawImage(portrait(k,HERO[k].look),-74+i*42,-46-(i==1?10:0),72,72)),()=>{UI.pk=save.hid;go2('sel')}],
  ['atr','Atributos',d.pts?'Tienes '+d.pts+' por repartir':'Fuerza, magia y más','v',X=>[['#e8604a',.9],['#5a9ae0',.6],['#ffcf4a',.75]].forEach(([k,v],i)=>bar(X,-52,-42+i*24,104,15,v,k)),ficha('at'),d.pts],
  ['arm','Armas',nuevas()?(nuevas()==1?'1 nueva':nuevas()+' nuevas'):n(save.weaps)+' de '+n(WEAPONS),'r',X=>weapIcon(X,d.w,0,-10,.62),ficha('w'),nuevas()],
  ['mas','Mascotas',n(save.pets)+' de '+n(PETS),'m',X=>{X.translate(0,12);X.scale(1.7,1.7);duo(X,9,()=>petArt(d.pet||'monito',time))},ficha('p')],
  ['ach','Logros',Object.keys(ACH).filter(k=>save.ach[k]).length+' de '+n(ACH),'a',X=>txt(X,'★',0,-10,84,'#ffe95a','center'),()=>go2('ach')],
  ['mini','Minijuegos','Gana oro jugando','p',X=>icon(X,'completo',0,14,2),()=>go2('mini')]];
 UI.def='pj';for(const[i,[id,t,sub,co,dib,va,av]]of B.entries()){if(btn(X,id,x0+i%3*(cw+12),90+(i/3|0)*(h+12),cw,h,'',{c:co,draw(X,w,h){X.save();X.translate(0,-h*.1);dib(X);X.restore();txt(X,t,0,h/2-56,28,'#fff','center',{max:w-20});txt(X,sub,0,h/2-26,18,'#fffbe0','center',{b:1,lw:4,max:w-20});if(av)punto(X,w/2-18,-h/2+18)}})){va();return}}};

/* ---------- Historia: las escenas ya vividas, para verlas cuando quieras ---------- */
const CAPS=[[0,'Cómo empezó todo'],[4,'Vuelve la risa'],[9,'Sopaipillas y la Gema del Río'],[11,'La rabieta del Brujo'],[17,'El Tuerto se rinde'],[19,'Ámbar por el suelo'],[20,'El mate del volcán'],[26,'Una carta de Fernando'],[30,'El Capítulo del Cariño'],[33,'Hielo derretido'],[35,'Frente al Brujo'],[36,'Colorín colorado']];
SCR.hist=X=>{scene('fome');drawBg(X,300,time);dim(X,.35);title(X,'Historia');if(backBtn(X,'title'))return;if(pestanas(X,0))return;const pr=top0('pr'),va=CAPS.filter(q=>q[0]<=pr).length;txt(X,va+' de '+CAPS.length,W-30,46,30,'#fff','right');
 const cols=W>1150?4:3,filas=Math.ceil(CAPS.length/cols),w=(W-48-(cols-1)*12)/cols,h=(H-162-(filas-1)*12)/filas-4;UI.def='c'+CAPS[va-1][0];
 for(const[i,[n,t]]of CAPS.entries()){const ab=n<=pr,L=STORY[n==36?'fin':n]||[],cara=n?[...new Set(L.map(q=>q[1]))].slice(0,3):['fernando','brujo'];
  if(btn(X,'c'+n,24+i%cols*(w+12),146+(i/cols|0)*(h+12),w,h,'',{c:ab?'m':'g',draw(X,w,h){if(!ab){txt(X,'?',0,-12,h*.4,'#fff','center');txt(X,'Supera la etapa '+n,0,h/2-24,19,'#fffbe0','center',{b:1,lw:4});return}
    const q=h*.54;cara.forEach((k,j)=>{const x=(j-(cara.length-1)/2)*q*.86;X.drawImage(portrait('h_'+k,WHO[k][1]),x-q/2,-h/2+6,q,q)});txt(X,t,0,h/2-44,23,'#fff','center',{max:w-22});txt(X,n?'Etapa '+n:'El principio',0,h/2-19,17,'#ffe95a','center',{b:1,lw:4})}})){
   if(!ab){toast('Todavía no llegas ahí','Supera la etapa '+n+' para verla');return}
   if(!n)pelicula(()=>go2('hist'));else story(L.map(q=>q.slice()),()=>go2('hist'));return}}};
