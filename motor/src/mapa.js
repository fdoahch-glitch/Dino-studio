'use strict';
/* Mapa con dos vistas: de cerca (solo las etapas vecinas, el dino camina entre ellas) y Chile completo desde arriba, por regiones. */
const NORTE_SUR=['Arica y Parinacota','Tarapacá','Antofagasta','Atacama','Coquimbo','Valparaíso','Metropolitana',"O'Higgins",'Maule','Ñuble','Biobío','La Araucanía','Los Ríos','Los Lagos','Aysén','Magallanes','Antártica'];
const ALTO_R=[30,31,44,41,36,29,28,26,29,25,28,28,26,38,46,53,46],FIN=538;
/* paisaje del mapa de cerca, según la región: 1 pradera, 2 bosque, 3 campo, 4 flores, 5 volcán, 6 desierto, 7 humedal, 8 nieve */
const PAIS={'Arica y Parinacota':6,'Tarapacá':6,Antofagasta:6,Atacama:6,Coquimbo:4,'Valparaíso':4,Metropolitana:3,"O'Higgins":3,Maule:1,'Ñuble':5,'Biobío':1,'La Araucanía':2,'Los Ríos':2,'Los Lagos':7,'Aysén':8,Magallanes:8,'Antártica':8};
const COL_R=['#e8b45a','#e0a040','#d88a3a','#e09a6a','#c8a85a','#6ab8a0','#f0c84a','#d8705a','#a8c85a','#8ab84a','#5aa85a','#4a9a6a','#3a9a8a','#5ab0b8','#7ac0d8','#a8d8f0','#eef8ff'];
const estrellaCop=(X,x,y,s,on)=>{X.save();X.translate(x,y);X.scale(s,s);duo(X,8,()=>{for(const a of[-.5,.5,0])  {c.save();c.rotate(a);part(sm([[-7,-12],[-9,4],[0,20,1],[9,4],[7,-12]]),on?'#e8406a':'#8f8a94',on?'#a82048':'#66616c',null,-1,-1,3);c.restore()}part(ell(0,-13,9,5),on?'#66b344':'#a9a4ae',on?'#3f7f35':'#7a7580',null,0,0,3)});X.restore()};
/* la Antártica, aparte y más abajo */
const ANTAR=sm([[30,566,1],[60,552],[104,556],[134,546],[190,550],[236,556],[262,574,1],[250,588],[40,588]]);
const MINIA=new Map();let miniT=0;
function miniatura(th){let q=MINIA.get(th);if(q||miniT)return q;miniT=1;const s=document.createElement('canvas');s.width=300;s.height=190;const X=s.getContext('2d');buildBg(th);scBg=null;X.save();X.scale(.44,.44);X.translate(-60,-60);drawBg(X,260,0);X.restore();MINIA.set(th,s);return s}
const MAP={sel:0,cx:0,hx:0,vista:'c',ch:new Map(),
 P:310,
 pos(i){return[330+i*this.P,318+Math.sin(i*1.7)*58+Math.sin(i*.6)*24]},
 len(){return 330+35*this.P+420},
 init(){const d=charData(Game.hid),k=Game.ins?'pt':'pr';this.sel=clamp(d.sel===undefined?d[k]:Math.min(d.sel,d[k]),0,35);this.hx=this.sel;this.cx=this.pos(this.sel)[0]-W/2;this.vista='c'},
 /* terreno por tramos: cordillera arriba, tierra al medio y mar abajo, con Chile acostado */
 tramo(n){const id=n+':'+PX.toFixed(2);let q=this.ch.get(id);if(q)return q;if(this.ch.size>5)this.ch.delete(this.ch.keys().next().value);const TW=700,s=Math.min(1.25,PX);q=document.createElement('canvas');q.width=(TW+4)*s;q.height=H*s;const X=q.getContext('2d');X.scale(s,s);X.translate(-n*TW,0);const x0=n*TW,R=rng(n*41+9),wAt=x=>PAIS[REGION[clamp(Math.round((x-330)/this.P),0,35)]];
  const Z=['','#a8cc6a','#5fa84a','#d8c06a','#e8a0b8','#8a5a4c','#f0c070','#7aa86a','#eef6fc','#77748a'],Z2=['','#8cb450','#4a8f3c','#bfa650','#d0809c','#6d443a','#d9a552','#5f8c54','#cfe2f0','#5f5c70'];
  const sky=X.createLinearGradient(0,0,0,200);sky.addColorStop(0,'#8fd0f0');sky.addColorStop(1,'#e8f6e0');X.fillStyle=sky;X.fillRect(x0,0,TW+4,H);
  const peak=(x,h,a,b,w,y=226)=>{const p=poly([x-w,y],[x-w*.2,y-h],[x+w*.16,y-h*.96],[x+w,y]);paint(X,p,a,b,5,INK);X.save();X.clip(p);X.fillStyle='#fff';X.fill(poly([x-w,y-h*.5],[x-w*.42,y-h*.62],[x-w*.1,y-h*.44],[x+w*.22,y-h*.66],[x+w,y-h*.45],[x+w,y-h*1.2],[x-w,y-h*1.2]));X.restore()};
  for(let m=n-1;m<n+2;m++)for(let i=0;i<8;i++){const x=m*TW+i*87+((Math.abs(m)*37+i*53)%40),w=wAt(x);peak(x,96+((Math.abs(m)*71+i*47)%60),w==9?'#6a6780':w==5?'#7a4a48':w==6||w==7?'#c89060':'#a08a9a',w==9?'#4a4760':w==5?'#54302f':w==6||w==7?'#9a6a44':'#74607a',72)}
  // franjas de tierra por mundo
  for(let x=x0-20;x<x0+TW+30;x+=20){const w=wAt(x);X.fillStyle=Z[w];X.fillRect(x,196,21,292)}
  X.fillStyle='#0001';for(let i=0;i<30;i++){X.beginPath();X.ellipse(x0+R()*TW,230+R()*230,30+R()*50,6+R()*8,0,0,7);X.fill()}
  for(let x=x0-20;x<x0+TW+30;x+=20){const w=wAt(x);X.fillStyle=Z2[w];X.beginPath();X.ellipse(x,200,26,14+Math.sin(x*.05)*5,0,0,7);X.fill()}
  // playa y mar
  const pl=(o,col)=>{X.fillStyle=col;X.beginPath();X.moveTo(x0-4,H);for(let x=x0-4;x<=x0+TW+8;x+=12)X.lineTo(x,470+o+Math.sin(x*.011)*16+Math.sin(x*.037)*6);X.lineTo(x0+TW+8,H);X.fill()};pl(-6,INK);pl(0,'#f3dfa8');pl(24,'#e8fbff');pl(32,'#4ab0d8');pl(70,'#3a94c4');
  // camino
  X.lineCap='round';X.lineJoin='round';for(const[lw,co]of[[34,INK],[25,'#e8cf94'],[17,'#f6e6bd']]){X.lineWidth=lw;X.strokeStyle=co;X.beginPath();for(let k=0;k<=35*12;k++){const p=this.via(k/12);if(p[0]<x0-80||p[0]>x0+TW+80)continue;X.lineTo(...p)}X.stroke()}
  // adornos
  const dec=[];for(let i=0;i<26;i++){const x=x0+R()*TW,y=232+R()*215,k=(x-330)/this.P,c0=this.via(clamp(k,0,35));if(Math.abs(y-c0[1])<46||(Math.abs(k-Math.round(k))<.3&&y<c0[1]+80&&y>c0[1]-150))continue;dec.push([x,y,wAt(x)])}
  dec.sort((a,b)=>a[1]-b[1]);for(const[x,y,w]of dec){if(w==2||w==1)arauc(X,x,y,56+R()*26,R,'#2f6a3a','#4e8a3a');else if(w==6)B.cactus(X,x,y,44,'#7aa85a','#4f7a3a',4);else if(w==8)B.crystal(X,x,y,48,'#d8f4ff','#8ac8ee','#fff',R()*.4-.2);else if(w==5)B.rock(X,x,y,22,'#5a3a40','#38242a',4);else if(w==9)B.rock(X,x,y,24,'#8a8796','#5f5c6c',4);else if(w==7){R()<.4?B.moai(X,x,y,52,'#a9b3ae','#74807f',4):arauc(X,x,y,46,R,'#3a7a50','#5a9a5a')}else for(let q=0;q<5;q++){X.fillStyle=['#ff6fa0','#fff','#ffcf4a'][q%3];X.beginPath();X.arc(x+R()*46,y+R()*18,6,0,7);X.fill();X.lineWidth=2.5;X.strokeStyle=INK;X.stroke()}}
  this.ch.set(id,q);return q},
 via(k){const i=Math.floor(k),f=k-i,a=this.pos(i),b=this.pos(Math.min(35,i+1)),e=f*f*(3-2*f);return[lerp(a[0],b[0],f),lerp(a[1],b[1],e)+Math.sin(f*PI)*(i%2?20:-20)]},
 draw(X){miniT=0;if(this.vista=='a')return this.arriba(X);const d=charData(Game.hid),k=Game.ins?'pt':'pr',pr=d[k],P=this.P;
  // cámara: sigue al elegido o al dedo
  if(ptr.down&&ptr.y>86&&ptr.y<H-116&&ptr.moved){this.cx-=ptr.dx||0;this.lib=1}if(UI.wh){this.cx+=UI.wh;this.lib=1}if(!this.lib)this.cx=lerp(this.cx,this.via(this.hx)[0]-W/2,.12);this.cx=clamp(this.cx,0,this.len()-W);const ox=-this.cx;
  const dh=this.sel-this.hx,ca=Math.abs(dh)>.01;this.hx=ca?this.hx+sgn(dh)*Math.min(Math.abs(dh),DT*(1.6+Math.abs(dh)*1.5)):this.sel;
  for(let n=Math.floor(this.cx/700);n<=Math.floor((this.cx+W)/700);n++)X.drawImage(this.tramo(n),n*700+ox,0,704,H);
  X.strokeStyle='#ffffff88';X.lineWidth=4;for(let i=0;i<9;i++){const x=((i*170+time*14+ox*1)%(W+200)+W+200)%(W+200)-100,y=535+i%3*22+Math.sin(time+i)*3;X.beginPath();X.moveTo(x,y);X.quadraticCurveTo(x+16,y-9,x+32,y);X.quadraticCurveTo(x+48,y-9,x+64,y);X.stroke()}
  // lo que aún no se rescata está sin color
  const fx=this.via(Math.min(35,pr+.5))[0]+ox+(pr>=36?9999:0);if(fx<W+30){const e=[];for(let y=0;y<=H;y+=50)e.push([Math.max(-20,fx)+Math.sin(y*.02+time*2)*12,y]);const p=new Path2D();p.moveTo(W+20,-5);p.lineTo(W+20,H+5);for(const q of[...e].reverse())p.lineTo(...q);p.closePath();X.save();X.globalCompositeOperation='saturation';X.globalAlpha=.92;X.fillStyle='#888';X.fill(p);X.restore();if(fx>-10){X.lineWidth=5;ARCO.forEach((c0,i)=>{X.strokeStyle=c0;X.beginPath();for(const[a,y]of e)X.lineTo(a-i*5,y);X.stroke()})}}
  const L=[];let act=null;
  for(let i=0;i<36;i++){const[x0,y]=this.pos(i),x=x0+ox;if(x<-240||x>W+240)continue;L.push([y-1,()=>this.nodo(X,i,x,y,pr)]);
   if(i<pr)for(let v=0;v<Math.min(3,Math.ceil(libresDe(i)/3));v++){const R=rng(i*7+v*3+1),A=aldeano(R,x+(v-1)*62+(v==1?96:0),y+58+v%2*14,0);A.sc=.42;A.hum=['fiesta','calma','viva'][(i+v+(time/5|0))%3];A.f=v%2?-1:1;L.push([A.z,()=>drawAld(X,A)])}}
  const[hx,hy]=this.via(clamp(this.hx,0,35));L.push([hy+22,()=>{const w=time*17,f=dh<0?-1:1;dino(X,HERO[Game.hid].look,hx+ox+(ca?0:92),hy+30,.52,{f,p:ca?{tr:20,lx:-4+Math.cos(w)*46,ly:-Math.max(0,-Math.sin(w))*32,rx:6-Math.cos(w)*46,ry:-Math.max(0,Math.sin(w))*32,hy:-Math.abs(Math.sin(w))*14,jaw:18}:(time%9>7?FEST.baile(time):{hy:Math.sin(time*3)*2,jaw:8})})}]);
  L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
  for(const[i,S]of SHOPS.entries()){if(i==6?!(d.pr>=36):Math.max(d.pr,top0('pr'))<S.at)continue;const v=this.via(i==6?.5:Math.min(35,S.at-1+.36)),x=v[0]+ox,y=v[1]+64;if(x<-60||x>W+60)continue;if(btn(X,'sh'+i,x-34,y-34,68,68,'',{c:'a',r:34,draw(X){icon(X,'pocion',0,20,.85)}})){UI.shop=S;UI.msg=null;go2('shop');return}txt(X,'Marite',x,y+46,19,'#fff','center')}
  for(const[i,A]of ARENAS.entries()){if(d.pr<A.at)continue;const v=this.via(Math.min(35,A.at-1+.68)),x=v[0]+ox,y=v[1]+66;if(x<-60||x>W+60)continue;if(btn(X,'ar'+i,x-32,y-32,64,64,'',{c:save.ar[i]?'v':'r',r:32,draw(X){for(const s of[1,-1]){X.save();X.scale(.36*s,.36);X.rotate(-.7);X.translate(-70,0);duo(X,13,()=>weapon({s:'broad'}));X.restore()}}}))act={i:clamp(A.lv,0,35),w:1,n:A.n,th:A.th,arena:A,ai:i,mix:[],wv:0};txt(X,'Arena',x,y+44,18,'#fff','center')}
  if(locoAbre()&&d.pr>=1){const v=this.via(Math.min(35,Math.max(3,d.pr)-.45)),x=v[0]+ox,y=v[1]+70;if(x>-80&&x<W+80){if(btn(X,'loco',x-40,y-38,80,76,'',{c:'l',r:26,draw(X){dibu(X,'libro',0,2+Math.sin(time*4)*3,.86)}})&&!act){locoNuevo();return}txt(X,'Cuento Loco',x,y+52,19,'#ffe95a','center')}}
  if(act){Game.go(act,false);return}
  this.barra(X,d);if(UI.scr!='map')return;
  if(!UI.foc&&lastIn!='touch')UI.foc='go';if(UI.dir&&(UI.dir=='l'||UI.dir=='r')&&(!UI.foc||UI.foc=='go'||UI.foc=='cero'||/^n\d/.test(UI.foc))){this.sel=clamp(this.sel+(UI.dir=='l'?-1:1),0,Math.min(35,pr));UI.foc='go';this.lib=0}
  this.ficha(X,d,pr)},
 nodo(X,i,x,y,pr){const S=STAGES[i],ab=i<=pr,on=this.sel==i,r=on?74:62,yy=y-66;const m=miniatura(S.th);X.save();if(on){X.shadowColor='#fff6a0';X.shadowBlur=26*PX}X.beginPath();X.ellipse(x,y+4,34,11,0,0,7);X.fillStyle='#0005';X.fill();X.beginPath();X.arc(x,yy,r+6,0,7);X.fillStyle=INK;X.fill();X.shadowBlur=0;X.beginPath();X.arc(x,yy,r,0,7);X.fillStyle='#9a96a4';X.fill();X.save();X.clip();if(m)X.drawImage(m,x-r*1.5,yy-r,r*3.1,r*2);if(!ab){X.fillStyle='#1b1030aa';X.fillRect(x-r,yy-r,r*2,r*2)}X.restore();X.lineWidth=7;X.strokeStyle=i<pr?'#8fd052':ab?'#ffcf4a':'#8f8a94';X.stroke();
  if(S.boss&&ab){const L=LOOKS[S.boss];if(L){X.save();X.translate(x+r*.62,yy-r*.5);X.beginPath();X.arc(0,0,25,0,7);X.fillStyle='#a03228';X.fill();X.lineWidth=4;X.strokeStyle=INK;X.stroke();X.clip();X.drawImage(portrait('j_'+S.boss,L,i>=pr),-27,-27,54,54);X.restore()}}
  txt(X,ab?''+(i+1):'?',x-r*.66,yy-r*.6,on?38:32,ab?'#fff':'#d8d4dc','center');if(i<pr){const e=(save.est||{})[i]||1;for(let k=0;k<3;k++)estrellaCop(X,x-26+k*26,yy+r-4,.52,e>>k&1);if(save.dur&&save.dur[i])txt(X,'¡Bravo!',x+r*.72,yy-r*.72,17,'#ff7a5a','center')}
  if(on||W>1200)txt(X,ab?S.n:'¿?',x,yy-r-20,on?25:20,'#fff','center',{max:P2});X.restore();
  UI.list.push({id:'n'+i,x:x-r,y:yy-r,w:r*2,h:r*2,off:!ab});if(click&&Math.hypot(click.x-x,click.y-yy)<r+4){click=null;gx(ab?'ui':'no');if(ab){if(this.sel==i&&lastIn!='touch')UI.jug=1;this.sel=i;this.lib=0}}if(UI.ok=='n'+i){UI.ok=null;if(ab){this.sel=i;this.lib=0}}},
 barra(X,d){plank(X,-20,-20,W+40,98,'#5a4a6a','#3a2e4a',14);if(btn(X,'back',14,12,104,54,'Dinos',{c:'g',n:23})||(UI.back&&this.vista=='c')){go2('sel');return}X.drawImage(portrait(HERO[Game.hid].id,HERO[Game.hid].look),122,2,70,70);txt(X,HERO[Game.hid].n,196,24,22,'#ffcf4a','left',{max:150});txt(X,'Nivel '+d.lv,196,52,20,'#fff');if(btn(X,'hoja',352,12,150,54,'Mi dino'+(d.pts?' (+'+d.pts+')':''),{c:d.pts?'v':'z',n:23})){UI.tab='at';go2('hoja');return}
  if(btn(X,'vista',512,12,170,54,this.vista=='c'?'Ver Chile':'Ver de cerca',{c:'v',n:23})){this.vista=this.vista=='c'?'a':'c';this.lib=0;this.reg=null;gx('pagina')}
  const D1=DIFS[Game.ins?3:save.opt.dif],nar=W<1120;if(btn(X,'dif',nar?14:692,nar?88:12,nar?190:170,54,'Nivel: '+D1.n,{c:D1.c,n:22})){go2('dif');return}
  const n=gemas();if(n)for(let i=0;i<n;i++)gema(X,W>1290?884+i*24:(nar?226:24)+i*24,W>1290?39:nar?116:104,GEMAS[i][1],.6);
  if(btn(X,'tit',W-128,12,112,54,'Inicio',{c:'g',n:22})){store();go2('title');return}txt(X,''+d.oro,W-144,40,30,'#ffe95a','right');X.font=FT(30);icon(X,'oro',W-162-X.measureText(''+d.oro).width,52,1.05)},
 ficha(X,d,pr){const S=STAGES[this.sel],pw=Math.min(W-30,960),px=W/2-pw/2,ck=d.ck&&d.ck.i==this.sel&&d.ck.t==(Game.ins?1:0)&&d.ck.n>0?d.ck:null;plank(X,px,H-110,pw,100,'#fff3d6','#d9bf94',18);const m=pw-(ck?450:260);txt(X,(this.sel+1)+'. '+S.n,px+22,H-84,29,'#ffcf4a','left',{max:m});txt(X,'Región '+REG_DE(this.sel)+' · '+nPartes(this.sel)+' partes'+(S.boss?' · Jefe: '+(this.sel<pr?BOSS[S.boss].n:'¿?'):''),px+22,H-52,19,'#7b4a34','left',{b:1,flat:1,max:m});txt(X,'Jaulas abiertas: '+libresDe(this.sel)+' de '+jaulasDe(this.sel)+(this.sel<pr?' · Superada':''),px+22,H-28,18,'#4e8a3a','left',{b:1,flat:1,max:m});
  UI.def='go';if(ck&&btn(X,'cero',px+pw-420,H-98,184,76,'Desde el inicio',{c:'g',n:22})){Game.play(this.sel,1);return}if(btn(X,'go',px+pw-226,H-100,210,80,ck?'Seguir':'¡Pelear!',{c:'v',n:36,sub:ck?'Parte '+(ck.n+1)+' de '+nPartes(this.sel):null,dy:ck?-10:0})||UI.jug){UI.jug=0;Game.play(this.sel)}},
 /* ---------- Chile completo ---------- */
 orilla(y){const t=y/584;const cx=150-26*Math.sin(t*2.6)+(t>.86?(t-.86)*330:0),w=34+8*Math.sin(t*9)+(t>.62?14:0)+(t>.9?20:0);return[cx-w+Math.sin(y*.21)*3+Math.sin(y*.53)*(t>.68?9:2),cx+w*.8+Math.sin(y*.17)*4]},
 arriba(X){const d=charData(Game.hid),pr=d[Game.ins?'pt':'pr'],x0=Math.max(30,W*.17),k=(H-84)/584;const sea=X.createLinearGradient(0,0,W,0);sea.addColorStop(0,'#2f7fb0');sea.addColorStop(1,'#5ac0e0');X.fillStyle=sea;X.fillRect(0,0,W,H);
  X.strokeStyle='#ffffff55';X.lineWidth=3;for(let i=0;i<26;i++){const x=(i*137+time*9)%(W*.5+60)-30,y=90+(i*71)%500;X.beginPath();X.moveTo(x,y);X.quadraticCurveTo(x+11,y-7,x+22,y);X.quadraticCurveTo(x+33,y-7,x+44,y);X.stroke()}
  X.save();X.translate(x0,80);X.scale(k,k);
  // vecinos y cordillera
  const lim=[];for(let y=0;y<=FIN;y+=8)lim.push([this.orilla(y)[1]+30,y]);const ve=poly([700,-10],...lim.map((p,i)=>i?p:[p[0],-10]),[700,FIN+14]);X.fillStyle='#d8c49a';X.fill(ve);X.lineWidth=5;X.strokeStyle='#b09a6a';X.stroke(ve);
  const Y=[];let y=0;for(const a of ALTO_R){Y.push([y,y+a]);y+=a}
  const full=new Path2D();{const A=[],Bb=[];for(let y=0;y<=FIN;y+=6){const o=this.orilla(y);A.push([o[0],y]);Bb.unshift([o[1],y])}[...A,...Bb].forEach((p,i)=>i?full.lineTo(...p):full.moveTo(...p));full.closePath()}
  full.addPath(ANTAR);line(X,full,16,INK);X.save();X.clip(full);NORTE_SUR.forEach((n,i)=>{const E=STAGES.filter(s=>REGION[s.i]==n),h=E.filter(s=>s.i<pr).length/Math.max(1,E.length),[a,b]=Y[i];X.fillStyle='#aaa6b4';X.fillRect(0,a,500,b-a+1);if(h>0){X.globalAlpha=.35+.65*h;X.fillStyle=COL_R[i];X.fillRect(0,a,500,b-a+1);X.globalAlpha=1}X.lineWidth=2.5;X.strokeStyle=INK;X.beginPath();for(let x=0;x<500;x+=10)X.lineTo(x,b+Math.sin(x*.3+i)*2);X.stroke();if(this.reg==n){X.fillStyle='#fff6';X.fillRect(0,a,500,b-a)}});X.restore();
  // islas del sur, Chiloé, Rapa Nui y Juan Fernández
  const isla=(x,y,a,b,on)=>{X.beginPath();X.ellipse(x,y,a,b,.2,0,7);X.lineWidth=5;X.strokeStyle=INK;X.stroke();X.fillStyle=on?COL_R[on-1]:'#aaa6b4';X.fill()};const hay=n=>STAGES.some(s=>REGION[s.i]==n&&s.i<pr);isla(84,418,10,18,hay('Los Lagos')?14:0);for(const[x,y]of[[92,452],[86,470],[104,482],[112,508],[132,526]])isla(x,y,9,7,y>490?hay('Magallanes')&&16:hay('Aysén')&&15);
  for(let i=0;i<30;i++){const y=i*17.6+8,x=this.orilla(y)[1]+10;const p=poly([x-15,y+10],[x,y-14],[x+16,y+10]);X.fillStyle='#8a7a92';line(X,p,4,INK);X.fill(p);X.fillStyle='#fff';X.fill(poly([x-6,y-4],[x,y-14],[x+7,y-4]))}
  X.save();X.translate(-60,196);isla(0,16,30,11,hay('Valparaíso')?6:0);X.scale(.3,.3);X.translate(0,30);B.moai(X,0,0,130,'#a9b3ae','#74807f',6);X.restore();
  // recorrido entre regiones y dino
  const cen=n=>{if(n=='Antártica')return[150,568];const i=NORTE_SUR.indexOf(n),m=(Y[i][0]+Y[i][1])/2,o=this.orilla(m);return[(o[0]+o[1])/2,m]};X.setLineDash([7,8]);X.lineWidth=4;X.strokeStyle='#c0392b';X.beginPath();for(let i=0;i<=Math.min(35,pr);i++)X.lineTo(...cen(REGION[i]));X.stroke();X.setLineDash([]);
  const c1=cen(REGION[this.sel]);
  NORTE_SUR.forEach((n,i)=>{const[a,b]=Y[i],m=(a+b)/2,o=this.orilla(m),E=STAGES.filter(s=>REGION[s.i]==n),h=E.filter(s=>s.i<pr).length;txt(X,n,i==16?18:o[0]-14,i==16?568:m,17,h==E.length?'#ffe95a':h?'#fff':'#d8e8f0','right',{b:1,lw:4});});
  X.restore();
  NORTE_SUR.forEach((n,i)=>{const[a,b]=Y[i],id='r'+i,yy=80+a*k,hh=(b-a)*k,xx=x0-90*k,ww=330*k;UI.list.push({id,x:xx,y:yy,w:ww,h:hh});if((click&&click.x>xx&&click.x<xx+ww&&click.y>yy&&click.y<yy+hh)||UI.ok==id){click=null;UI.ok=null;this.reg=n;gx('ui')}if(UI.foc==id)this.reg=n});
  dino(X,HERO[Game.hid].look,x0+c1[0]*k,80+c1[1]*k+8,.26,{p:{hy:-Math.abs(Math.sin(time*4))*10}});
  // panel de la región
  this.reg=this.reg||REGION[this.sel];const px=x0+330*k,pw=W-px-20,E=STAGES.filter(s=>REGION[s.i]==this.reg);plank(X,px,96,pw,H-116,'#fff3d6','#d9bf94',22);const hh=E.filter(s=>s.i<pr).length;txt(X,this.reg,px+pw/2,134,38,'#ffcf4a','center',{max:pw-40});txt(X,E.reduce((s,q)=>s+libresDe(q.i),0)+' de '+E.reduce((s,q)=>s+jaulasDe(q.i),0)+' jaulas abiertas'+(hh==E.length?' · ¡Región a todo color!':''),px+pw/2,170,20,'#4e8a3a','center',{b:1,flat:1,max:pw-40});
  const c2=E.length>4?2:1,w=(pw-40-(c2-1)*10)/c2,bh=66;E.forEach((s,i)=>{const ab=s.i<=pr,x=px+20+(i%c2)*(w+10),y=194+(i/c2|0)*(bh+8);if(btn(X,'e'+s.i,x,y,w,bh,'',{c:s.i<pr?'v':ab?'a':'g',off:!ab,draw(X,w,h){txt(X,ab?(s.i+1)+'. '+s.n:'Etapa '+(s.i+1),-w/2+16,-10,23,'#fff','left',{max:w-30});txt(X,ab?'Jaulas '+libresDe(s.i)+' de '+jaulasDe(s.i):'Aún sin color',-w/2+16,17,17,'#fffbe0','left',{b:1,lw:4,max:w-120});if(s.i<pr)for(let k=0;k<3;k++)estrellaCop(X,w/2-76+k*24,14,.45,((save.est||{})[s.i]||1)>>k&1)}})){this.sel=s.i;this.hx=clamp(this.hx,0,35);this.vista='c';this.lib=0;gx('pagina')}});
  txt(X,'Chile: '+Math.round(Math.min(36,pr)/36*100)+' % con color · '+libresTot()+' de '+TOTAL_ALD+' jaulas',px+pw/2,H-44,21,'#7b4a34','center',{b:1,flat:1,max:pw-40});
  if(UI.back){this.vista='c';return}this.barra(X,d)},
};
const P2=300;
function gema(X,x,y,col,s=1){X.save();X.translate(x,y);X.scale(s,s);duo(X,8,()=>part(poly([-14,-10],[0,-20],[14,-10],[10,10],[0,20],[-10,10]),col,'#0002',()=>{c.fillStyle='#fffb';c.fill(poly([-9,-9],[0,-16],[2,-4],[-6,0]))},-2,-2,3));X.restore()}
