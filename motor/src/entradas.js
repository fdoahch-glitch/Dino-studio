'use strict';
/* Entradas de los jefes: los secuaces huyen, el jefe llega rompiendo sus propias cosas y los animales se mueren de miedo.
   La escena es una rutina que corre antes que la rutina de pelea del jefe; mientras dura, nadie se puede mover ni recibir daño. */
/* m: cómo llega, fin: dónde termina, o: qué cosa suya rompe, l: lo que gritan los secuaces, b: lo que dice él, r: remate de un secuaz */
const ENTRA={
 canonero:{m:'muro',o:'carpa',l:['¡Ya viene el jefe!','¡Y no sabe frenar!'],b:'¡Abran paaaso!',r:'Esa era mi carpa…'},
 bostezo:{m:'cielo',o:'cama',l:['¿Quién despertó al Capitán?','¡Yo no fui!'],b:'¿Quién… uaaah… hace ruido?',r:'Cayó sobre su propia cama'},
 veloci:{m:'corre',o:'carreta',l:['¿Sintieron un viento?','¡Mi billetera!'],b:'¡Demasiado lento, compadre!',r:'También me robó a mí'},
 mosasaurio:{m:'agua',o:'bote',l:['¿Y esas burbujas?','Perdón, fui yo'],b:'¡BLUUURP! Faltó limón',r:'¡Traigan otro bote!'},
 megaterio:{m:'cielo',o:'fogata',l:['¡Va a bailar de nuevo!','¡Sálvese quien pueda!'],b:'¡A mover ese fósil!',r:'Me pisó el dedo chico'},
 pterodactilo:{m:'aire',o:'carpa',l:['¿Se nubló?','Las nubes no gruñen…'],b:'¡Dejen de mirar mi nido!',r:'¡Tengo vértigo!'},
 novio:{m:'cielo',o:'torta',l:['¡Que no vea la torta!','¡La torta no!'],b:'¡Me dejaron con la torta lista!',r:'Yo quería un pedazo'},
 carnotauro:{m:'muro',o:'carreta',l:['¡Va sin frenos!','¡Y sin licencia!'],b:'¡Yo estacioné bien!',r:'Anoten la patente'},
 golemfuego:{m:'cielo',o:'fogata',l:['Hace calorcito, ¿no?','¡No es el sol!'],b:'¿Quién tiene bloqueador?',r:'Estoy a punto…'},
 giga:{m:'corre',o:'carpa',l:['¡No te ve de ese lado!','¡Me vio de este!'],b:'¿Dónde están? ¡Ah, ahí!',r:'Pisó a los suyos'},
 volcan:{m:'suelo',o:'fogata',l:['Tiembla un poquito','¡Tiembla caleta!'],b:'¡BRRRUUUM!',r:'Se me quemó el poncho'},
 espino:{m:'muro',o:'baul',l:['¡Habla solo otra vez!','El títere da más susto'],b:'Titirín: ¡Llegué yo!',r:'¡El títere me mordió!'},
 golemambar:{m:'suelo',o:'maquina',l:['¡Falló la máquina!','¡Colación, colación!'],b:'MARQUEN… TARJETA',r:'No me pagan para esto'},
 nodriza:{m:'aire',o:'antena',l:['¡Mamá, vinieron los malos!','¡Nos vio el desorden!'],b:'*bip* ¿QUIÉN PEGÓ A MIS NIÑOS?',r:'¡Bájame, mamá!'},
 amonite:{m:'suelo',o:'bote',l:['¿Esa roca respiró?','Las rocas no… ¡AAAH!'],b:'¡Se estaban parando en mi techo!',r:'Era una roca con dientes'},
 titanoboa:{m:'suelo',o:'columna',l:['No la mires a los ojos','¿Cuáles ojos? ¡Esos ojos!'],b:'¿Ssse nota que me peiné?',r:'¡Me dejó como alfombra!'},
 mamut:{m:'hielo',o:'trineo',l:['Bajó la… tem… pera…','¡…tura!'],b:'¡AAACHÍS! Cierren la puerta',r:'Brrr…'},
 pintor:{m:'aire',o:'cuadro',l:['¡Escondan los lápices!','¡Me va a retratar!'],b:'¡Quietos! Son naturaleza muerta',r:'¡Me pintó bizco!'},
 trifosil:{m:'suelo',o:'columna',l:['¿Quién dejó huesos aquí?','¡Se están armando solos!'],b:'¡Cinco minutitos más!',r:'¡Me falta una costilla!'},
 plesio:{m:'magia',o:'columna',l:['Se apagó la luz','¿Pagaron la cuenta?'],b:'Que pasen… los que siguen',r:'Buu…'},
 brujo:{m:'gala',o:'trono',l:['¡Aplaudan todos!','¡Con ganas, que nos mira!'],b:'¡Denme un aplauso! Yo… no alcanzo',r:'Yo sí aplaudí, jefe'},
};
/* objeto con todo lo que piden los dibujos de los jefes */
const cuerpoJefe=(id,m=1)=>{const D0=BOSS[id];return{boss:1,id,cnt:D0.cnt,cz:D0.cz,n:D0.n,look:LOOKS[id]||{},x:0,z:126,y:0,vx:0,vy:0,vz:0,f:-1,hp:D0.hp*m,max:D0.hp*m,dmg:10,sc:D0.sc*.86,w0:D0.w0||38*D0.sc,h:D0.h||142*D0.sc,h0:0,st:'boss',poi:0,stag:D0.stag,arm:D0.arm,only:D0.only,draw:D0.draw,po:pose({}),p:pose({}),ph:0,tl:0,fire:0,whip:0,bite:0,leg:0,flash:0,evT:0,stagT:0}};
/* ---------- secuaces de la escena ---------- */
function extra(t,x,z,o={}){const T=FOES[t],s=T.s*.83,q={k:'extra',type:t,T,look:LOOKS[T.look||t],x,z,y:0,vx:0,vy:0,vz:0,f:-1,sc:s,h:150*s,ph:rnd(6),st:'walk',t:0,fl:0,frz:0,stn:0,psn:0,brn:0,lol:0,mie:0,...o};g.props.push(q);return q}
function stepExtra(q,dt){if(q.dice&&(q.dice[1]-=dt)<=0)q.dice=null;if(q.preso)return;q.x+=q.vx*dt;q.ph+=Math.abs(q.vx)*dt*.05;if(q.y<0||q.vy<0){q.vy+=1500*dt;q.y+=q.vy*dt;if(q.y>=0){q.y=0;q.vy=0;if(q.st=='air'){q.st='down';q.vx*=.2;q.t=1.2;fxDust(q.x,q.z,6,200);gx('land')}}}
  if(q.st=='down'){q.vx*=.9;if(q.huye&&(q.t-=dt)<=0){q.st='walk';q.vx=q.x<g.cam+W/2?-430:430;q.f=sgn(q.vx)}}if(q.x<g.cam-260||q.x>g.cam+W+320)q.fuera=1}
function vuela(q,x,k=1){if(q.preso||q.st=='air')return;q.st='air';q.f=-(sgn(q.x-x)||1);q.vx=(sgn(q.x-x)||1)*rnd(260,620)*k;q.y=Math.min(q.y,-1);q.vy=-rnd(560,900)*k;q.huye=1;q.mie=0;fxSpark(q.x,q.z,-70,'#fff3b0',7)}
function pipi(x,z){g.props.push({k:'charco',x,z:z-2,t:0});gx('plop')}
/* ---------- cosas que se rompen ---------- */
const TRASTE={
 carpa(){part(sm([[-110,6,1],[-20,-150,1],[10,-150,1],[116,6,1]]),'#d8483a','#8f2627',()=>{c.fillStyle='#fff3d2';for(const x of[-70,0,70])c.fill(poly([x-16,10],[-4,-160],[x+16,10]))});part(poly([-24,6],[-2,-86],[26,6]),'#43281a','#2b1a10');part(limb([[-4,-146],[-4,-196]],[4,3]),C.le,C.ld,null,0,0,3);part(poly([-2,-196],[44,-184],[-2,-168]),'#f6bf3c','#b9781f',null,0,0,3)},
 carreta(){part(sm([[-104,-30,1],[-112,-84,1],[104,-84,1],[98,-30,1]]),'#b98a5a','#7b5134');wheel(-62,-28,32,0);wheel(62,-28,32,1);for(const x of[-50,0,46])part(ell(x,-96,30,24),'#f3e6c4','#c9a878')},
 cama(){for(const x of[-100,96])part(limb([[x,4],[x,-90]],[8,8]),C.le,C.ld);part(sm([[-108,-22,1],[-108,-54],[100,-54],[104,-22,1]]),'#fff6e0','#d3c5a4');part(sm([[-40,-20,1],[-46,-66],[104,-66],[106,-20,1]]),'#5a7ad8','#3a4f9c',()=>{c.fillStyle='#ffe95a';for(const x of[-10,30,70])c.fillRect(x,-60,10,10)});part(sm([[-104,-54],[-92,-78],[-52,-76],[-46,-54]]),'#fff','#dfe6ea')},
 fogata(){for(const[a,b]of[[-50,44],[-40,52]])part(limb([[a,2],[b,-22]],[9,9]),C.le,C.ld);part(sm([[-38,-10,1],[-30,-60],[-12,-46],[2,-112,1],[20,-58],[32,-70],[38,-10,1]]),'#ff8a2a','#d8431f',()=>{c.fillStyle='#ffe07a';c.fill(sm([[-18,-8],[-6,-44],[4,-70,1],[16,-36],[20,-8]]))})},
 torta(){[[92,46,'#fff6fb'],[68,42,'#ffb8d2'],[44,38,'#fff6fb']].reduce((y,[w,h,a])=>{part(sm([[-w,y,1],[-w,y-h,1],[w,y-h,1],[w,y,1]]),a,'#e08ab0',()=>{c.fillStyle='#ff7ab0';for(let x=-w;x<w;x+=22){c.beginPath();c.arc(x+10,y-h,12,0,PI);c.fill()}});return y-h},4);part(ell(0,-136,12,14),'#d8403a','#962430')},
 bote(){part(sm([[-124,-50,1],[-90,2],[90,2],[128,-54,1]]),'#b98a5a','#7b5134',()=>{c.fillStyle='#d8483a';c.fillRect(-140,-40,290,10)});part(limb([[0,-46],[0,-170]],[6,5]),C.le,C.ld);part(poly([6,-166],[82,-76],[6,-70]),'#fff6e0','#d3c5a4')},
 baul(){part(sm([[-70,4,1],[-74,-60,1],[74,-60,1],[70,4,1]]),'#7a3b9a','#4d2468');part(sm([[-76,-58,1],[-60,-96],[60,-96],[76,-58,1]]),'#9a5ac0','#5d3a8a');part(ell(0,-54,14,16),C.go,C.gd)},
 maquina(){part(sm([[-90,4,1],[-90,-120,1],[90,-120,1],[90,4,1]]),'#8593a8','#5c6980',()=>{c.fillStyle='#2b303a';c.fillRect(-64,-96,60,44);c.fillStyle='#9be26a';c.fillRect(-58,-80,44,5)});part(limb([[40,-116],[40,-176]],[14,12]),'#5d6673','#3c434f');part(ell(44,-70,22,22),'#ffcf5a','#e0901f')},
 antena(){part(limb([[-50,6],[0,-130]],[6,5]),'#8d97a6','#5b6473');part(limb([[50,6],[0,-130]],[6,5]),'#8d97a6','#5b6473');part(sm([[-70,-190],[-30,-132],[40,-118],[70,-150]]),'#cfd8e2','#8593a8');part(ell(20,-176,10,10),'#ff5a4a','#a82a2a')},
 columna(){part(sm([[-40,4,1],[-34,-170,1],[34,-170,1],[40,4,1]]),'#c8bfa8','#8f8672',()=>{c.fillStyle='#8f8672';for(const x of[-18,0,18])c.fillRect(x,-170,4,176)});part(poly([-54,-168],[-54,-194],[54,-194],[54,-168]),'#ddd4bc','#9f967f')},
 trineo(){part(sm([[-110,-34,1],[-116,-80],[-80,-60],[90,-60],[110,-34,1]]),'#d8403a','#962430');for(const y of[0])part(limb([[-110,y],[90,y],[124,-20],[116,-44]],[6,6,6,5]),C.go,C.gd);for(const x of[-60,50])part(limb([[x,-32],[x,0]],[5,5]),C.le,C.ld)},
 cuadro(){for(const x of[-46,46])part(limb([[x,6],[x*.3,-170]],[6,5]),C.le,C.ld);part(poly([-72,-40],[-72,-150],[72,-150],[72,-40]),C.go,C.gd);part(poly([-58,-52],[-58,-138],[58,-138],[58,-52]),'#c8c4d0','#a8a4b4',()=>{dot(-16,-104,8,INK);dot(18,-98,8,INK);c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.arc(0,-66,16,PI*1.1,PI*1.9);c.stroke()})},
 trono(){part(sm([[-66,4,1],[-72,-150],[-40,-200,1],[0,-176],[40,-200,1],[72,-150],[66,4,1]]),'#7a3b9a','#4d2468');part(sm([[-44,-44,1],[-44,-140],[44,-140],[44,-44,1]]),'#d8403a','#962430');part(sm([[-76,0,1],[-76,-46],[76,-46],[76,0,1]]),C.go,C.gd)},
};
const PEDAZO={fogata:'#ff8a2a',torta:'#ffb8d2',cama:'#5a7ad8',maquina:'#8593a8',antena:'#cfd8e2',columna:'#c8bfa8',trineo:'#d8403a',carpa:'#d8483a'};
function destroza(q,x){if(!q||q.roto)return;q.roto=1;q.fuera=1;gx('madera');gx('boom');g.shake=16;for(let i=0;i<22;i++)g.fx.push({k:'bit',x:q.x+rnd(-80,80),z:q.z+2,y:-rnd(150),vx:(sgn(q.x-x)||1)*rnd(-60,560),vy:-rnd(200,760),l:rnd(.7,1.3),m:1.3,r:rnd(8,19),c:pick([PEDAZO[q.o]||'#b98a5a','#8a5231','#fff3d2'])})}
/* ---------- escena ---------- */
function*pausa(t){while(t>0)t-=yield}
function finEntrada(e){const D0=e.finE;e.x=D0.x;e.z=D0.z;e.y=BOSS[e.id].fly?-200:0;e.vx=e.vy=e.vz=0;e.hid=0;e.sub=0;e.inv=0;e.ent=0;e.f=-1;e.rot0=0;e.walk=0;g.ent=null;g.cut=0;g.dark=0;for(const q of g.props)if(q.k=='extra'&&!q.fuera){q.preso=0;if(q.frz)q.frz=0;if(q.st!='air'){q.st='walk';q.vx=q.x<g.cam+W/2?-460:460;q.f=sgn(q.vx)}}for(const q of g.props)if(q.k=='traste')q.fuera=1;setPo(e,'idle')}
function*entrada(e,id){const D0=ENTRA[id],cx=g.cam+W/2,fin={x:{canonero:g.cam+W-240,mosasaurio:g.cam+W-150,volcan:g.cam+W-190,espino:g.cam+W-210,golemambar:cx,plesio:g.cam+W-200}[id]||g.cam+W*.72,z:{mosasaurio:100,volcan:90,golemambar:74,plesio:74}[id]||126},M=g.S.mix.length?g.S.mix.filter(t=>FOES[t].ai!='fly'):['ladron','compi'],mk=M.length?M:['ladron'];
  e.finE=fin;e.ent=1;e.inv=1;e.hid=1;e.x=fin.x;e.z=fin.z;g.ent={t:0,e,m:D0.m,zx:.5,z:1,visto:(save.ent||{})[id]};if(id=='mosasaurio')g.maxX=W-300;
  // los héroes se hacen a un lado y miran
  g.ps.forEach((p,i)=>{p.atk=p.roll=null;p.f=1;p.irA=g.cam+W*.2-i*50});
  const ob={k:'traste',o:D0.o,x:fin.x-(D0.m=='muro'?90:0),z:fin.z-30};g.props.push(ob);
  const gato=bicho(g.S.th=='nieve'||g.S.th=='hielo'?'pinguino':'gato',g.cam+W*.36,170),ov=bicho(pick(['oveja','gallina','perro']),g.cam+W*.46,62);for(const b of[gato,ov]){b.es=99;b.act=1;b.f=1;g.props.push(b)}
  const S=[0,1,2,3].map(i=>extra(mk[i%mk.length],g.cam+W+70+i*70,[70,176,110,196][i],{vx:-520,ir:g.cam+W*[.5,.6,.68,.82][i]}));
  // 1. algo viene: tiembla, los secuaces llegan corriendo
  g.dark=0;let t=0,k=0;Snd.music(null);
  while(t<1.5){const d=yield;t+=d;if(t>k*.42){k++;g.shake=Math.max(g.shake,2+k*1.8);gx(k%2?'boom':'paso');for(let i=0;i<4;i++)fxDust(g.cam+rnd(W),rz(),1,60)}for(const q of S)if(q.x<=q.ir){q.vx=0;q.f=1;q.mie=1}}
  for(const q of S){q.vx=0;q.f=1;q.mie=1}
  dice(S[0],D0.l[0],1.5);gx('ooh');yield*pausa(.75);dice(S[1],D0.l[1],1.6);pipi(S[1].x,S[1].z);yield*pausa(.75);
  const susto=()=>{gx('miau');for(const b of[gato,ov]){b.y=-1;b.vy=-BICHOS[b.b].sal*1.25;b.f=-1;dice(b,b.b=='gato'?'¡ÑAUUU!':pick(BICHOS[b.b].ay),1.3);caca(b.x,b.z)}for(const o of g.props)if(o.ald){o.eno=0;dice(o,pick(SUSTO),1.4)}},
   golpe=(fz=22)=>{g.shake=fz;g.flash=.12;gx('boom');gx('trueno');fxRing(e.x,e.z,320,'#ffe0a0');fxDust(e.x,e.z,18,700);susto()};
  // 2. la llegada, según el estilo de cada uno
  yield*LLEGA[D0.m](e,{S,ob,fin,golpe,susto,id});
  e.hid=0;e.sub=0;e.x=fin.x;e.z=fin.z;e.vx=e.vz=0;
  // 3. primer plano, rugido y polvo
  g.ent.fx=e.x;g.ent.fy=e.z+e.y-e.h*.95;g.ent.zx={plesio:1.1,mamut:1.12,trifosil:1.18,espino:1.16,brujo:1.18}[id]||1.26;setPo(e,'wind');yield*pausa(.3);setPo(e,'roar');sayB(e,D0.b,1.8);gx('roar');Game.vs={n:e.n,id,t:0};
  t=0;let r=0;while(t<1.5){const d=yield;t+=d;g.shake=Math.max(g.shake,6*(1-t/1.5));if(t>r*.2&&t<1){r++;fxRing(e.x,e.z,200+r*60,'#fff');for(let i=0;i<5;i++)g.fx.push({k:'puff',x:e.x-60,z:e.z+rnd(-60,60),y:-rnd(40,160),vx:-rnd(300,900),vy:-rnd(0,60),l:.5,m:.5,r:rnd(6,16),c:'#fff'})}for(const p of g.ps)p.sop=.1}
  const v=S.find(q=>!q.fuera&&q.x>g.cam+30&&q.x<g.cam+W-30);if(v){dice(v,D0.r,1.6)}g.ent.zx=1;yield*pausa(.55);
  for(const b of[gato,ov]){b.act=0;b.es=0;asusta(b,e.x)}save.ent=save.ent||{};save.ent[id]=1;RED.marca('ent',id);store();finEntrada(e)}
const LLEGA={
 // revienta sus propias cosas y aparece frenando
 *muro(e,{S,ob,fin,golpe}){dice(S[2],'¡VIENE PARA ACÁ!',1);gx('grito');e.hid=0;e.x=g.cam+W+320;setPo(e,'charge');let roto=0;while(e.x>fin.x){const d=yield;e.vx=-(fin.x<e.x-260?1500:700);e.x+=e.vx*d;e.vx=0;fxDust(e.x+90,e.z,2,200);if(!roto&&e.x<ob.x+190){roto=1;destroza(ob,e.x+200);golpe();for(const q of S)vuela(q,e.x+300)}}if(!roto){destroza(ob,e.x);golpe();for(const q of S)vuela(q,e.x+300)}yield*pausa(.35)},
 // una sombra crece y cae del cielo encima de todo
 *cielo(e,{S,ob,fin,golpe}){for(const q of S){q.f=-q.f}dice(S[2],'¿Por qué está oscuro?',1.1);g.eff.push({z:-800,t:0,life:1.2,dib:'sombraCielo',dv:{fin}});gx('drop');yield*pausa(.95);S[2].preso=1;S[2].aplas=1;S[2].x=fin.x-150;S[2].z=fin.z+10;e.hid=0;e.cae=1;e.x=fin.x;e.y=-900;setPo(e,'up');while(e.y<0){const d=yield;e.y=Math.min(0,e.y+2100*d)}e.cae=0;setPo(e,'hit');destroza(ob,e.x+1);golpe(28);grieta(e.x,e.z);for(const q of S)if(!q.aplas)vuela(q,e.x);yield*pausa(.55);setPo(e,'idle')},
 // pasa tan rápido que nadie lo ve
 *corre(e,{S,ob,fin,golpe,susto}){e.hid=0;setPo(e,'charge');for(let i=0;i<4;i++){const s=i%2?1:-1;e.f=s;e.x=s<0?g.cam+W+260:g.cam-260;e.z=[120,70,180,110][i];gx('swing2');while(s<0?e.x>g.cam-260:e.x<g.cam+W+260){const d=yield;e.x+=s*3000*d;fxDust(e.x,e.z,1,200);const q=S[i];if(q.st!='air'&&Math.abs(q.x-e.x)<120)vuela(q,e.x-s*200,.8);if(i==2&&Math.abs(ob.x-e.x)<130)destroza(ob,e.x-s)}if(!i)susto();yield*pausa(.12)}e.z=fin.z;e.f=-1;e.x=g.cam+W+240;while(e.x>fin.x){const d=yield;e.x-=1300*d;fxDust(e.x,e.z,2,220)}golpe(14);yield*pausa(.3)},
 // burbujas, un bote con secuaces y un solo mordisco
 *agua(e,{S,ob,fin,golpe}){S[2].x=ob.x-40;S[3].x=ob.x+40;for(const q of[S[2],S[3]]){q.z=ob.z-4;q.y=-14;q.preso=1}let t=0;while(t<1.1){const d=yield;t+=d;ob.y=Math.sin(t*20)*4;if(rnd()<.6)g.fx.push({k:'puff',x:ob.x+rnd(-90,90),z:ob.z+20,y:0,vx:0,vy:-rnd(40,120),l:.4,m:.4,r:rnd(6,15),c:'#d8f6ff'});if(rnd()<.1)gx('plop')}dice(S[2],'¡MAMÁÁÁ!',.7);yield*pausa(.3);e.hid=0;e.sub=1;e.open=1;gx('splash');nubes(fin.x,fin.z,-20,24,'#d8f6ff',600,26);while(e.sub>0){const d=yield;e.sub=Math.max(0,e.sub-d*5)}destroza(ob,e.x);for(const q of[S[2],S[3]])q.fuera=1;golpe();vuela(S[0],e.x);vuela(S[1],e.x);e.open=0;fxText(e.x-90,e.z,-300,'¡ÑOM!','#fff',1);yield*pausa(.5);gx('eructo');g.fx.push({k:'bit',x:e.x-150,z:e.z,y:-190,vx:-420,vy:-420,l:1.4,m:1.4,r:16,c:'#8a5231'});yield*pausa(.35)},
 // la sombra pasa, se lleva a uno volando y lo suelta
 *aire(e,{S,ob,fin,golpe,susto}){const hy=-200;for(let i=0;i<2;i++){const s=i?-1:1;g.eff.push({z:-800,t:0,life:.55,dib:'sombraVuela',dv:{s}});gx('swing2');yield*pausa(.6)}susto();e.hid=0;e.f=-1;setPo(e,'fly');e.x=g.cam+W+260;e.y=-420;const q=S[1];q.mie=1;while(e.x>q.x+20){const d=yield;const k=(e.x-q.x)/W;e.x-=1500*d;e.y=-60-380*clamp(k,0,1)}q.preso=1;q.st='air';q.vy=0;dice(q,'¡BÁJENMEEE!',1.6);gx('grito');vuela(S[0],e.x+200);while(e.x>g.cam-200){const d=yield;e.x-=1400*d;e.y-=900*d;q.x=e.x;q.y=e.y+40}yield*pausa(.25);q.x=fin.x-40;q.z=fin.z;q.y=-760;q.preso=0;q.vy=300;q.vx=0;while(q.y<0)yield;destroza(ob,q.x+1);golpe(20);vuela(S[2],fin.x);vuela(S[3],fin.x);e.x=fin.x;e.y=-760;while(e.y<hy){const d=yield;e.y=Math.min(hy,e.y+1200*d)}yield*pausa(.2)},
 // el piso se parte y sale desde abajo
 *suelo(e,{S,ob,fin,golpe}){let t=0;dice(S[3],'Se mueve el… ¡PISO!',1);while(t<1){const d=yield;t+=d;g.shake=4+t*9;for(const q of S)if(q.y==0&&rnd()<.12){q.y=-1;q.vy=-rnd(180,360)}if(rnd()<.5)fxDust(fin.x+rnd(-130,130),fin.z+rnd(-30,30),2,200);ob.y=-Math.abs(Math.sin(t*22))*16}grieta(fin.x,fin.z);e.hid=0;e.sub=1;setPo(e,'up');destroza(ob,fin.x+1);golpe(26);for(const q of S)vuela(q,fin.x);while(e.sub>0){const d=yield;e.sub=Math.max(0,e.sub-d*2.6);fxDust(fin.x+rnd(-110,110),fin.z+4,2,300)}yield*pausa(.25)},
 // todo se congela con cada paso
 *hielo(e,{S,ob,fin,golpe}){e.x=g.cam+W+240;e.hid=0;e.walk=1;let k=0;const x0=e.x;for(const q of S)q.mie=1;while(e.x>fin.x){const d=yield;e.x-=230*d;e.vx=0;e.ph+=d*7;const n=Math.floor((x0-e.x)/((x0-fin.x)/4));if(n>k&&k<4){const q=S[3-k];k=n;g.shake=12;gx('ice');gx('boom');q.frz=1;q.mie=0;q.preso=1;nubes(q.x,q.z,-60,8,['#d8f4ff','#fff'],200,14)}}e.walk=0;setPo(e,'yawn');sayB(e,'Aaa… aaa…',.8);yield*pausa(.75);setPo(e,'hit');destroza(ob,e.x+1);golpe(26);for(const q of S){q.frz=0;q.preso=0;q.st='walk';vuela(q,e.x,1.1);nubes(q.x,q.z,-60,8,['#d8f4ff','#fff'],420,12)}yield*pausa(.4)},
 // se apaga la luz y aparecen dos ojos
 *magia(e,{S,ob,fin,golpe}){let t=0;gx('gong');while(t<1.5){const d=yield;t+=d;g.dark=.75}for(const q of S){g.later(S.indexOf(q)*.09,()=>{fxBolt(q.x,q.z,'#c06bff');gx('zap');vuela(q,fin.x)})}yield*pausa(.45);e.hid=0;destroza(ob,fin.x+1);golpe(20);for(let i=0;i<4;i++)hands(fin.x-260+i*130,fin.z+40);g.dark=.4;yield*pausa(.5)},
 // gran gala del Brujo: alfombra, aplausos obligatorios y un tropezón
 *gala(e,{S,ob,fin,golpe}){g.dark=.6;const al=g.eff.push({z:-850,t:0,life:4.6,dib:'alfombra'});gx('gong');for(const q of S){q.mie=0;q.st='walk';q.taunt=1}yield*pausa(.7);gx('aplauso');for(let i=0;i<40;i++)g.fx.push({k:'puff',x:g.cam+rnd(W*.4,W),z:rnd(40,200),y:-rnd(320,460),vx:rnd(-30,30),vy:rnd(60,160),l:rnd(1,1.8),m:1.8,r:rnd(4,8),c:pick(ARCO)});e.hid=0;e.walk=1;e.x=g.cam+W+220;const m=fin.x+90;while(e.x>m){const d=yield;e.x-=210*d;e.ph+=d*8}e.walk=0;e.y=0;fxText(e.x,e.z,-e.h-40,'¡Ups!','#fff',.8);setPo(e,'reach');gx('swing2');let t=0;while(t<.45){const d=yield;t+=d;e.x-=200*d}golpe(18);dice(S[0],'¡Pfff… jajaja!',1);gx('risa');yield*pausa(.75);setPo(e,'cast');e.f=-1;for(const q of S){q.taunt=0;q.mie=1}gx('trueno');g.flash=.2;for(const q of S){fxBolt(q.x,q.z,'#c06bff');vuela(q,e.x)}destroza(ob,e.x+1);g.shake=20;yield*pausa(.45)},
};
function grieta(x,z){g.eff.push({z:-860,t:0,life:26,dib:'grieta',dv:{x,z}})}
/* saltar la escena, solo si ya la viste */
function stepEntrada(dt){const E0=g.ent;if(!E0)return;E0.t+=dt;g.cut=Math.max(g.cut||0,.12);E0.z=lerp(E0.z,E0.zx>1?E0.zx:1,1-Math.exp(-dt*7));for(const p of g.ps)if(p.irA&&p.st!='dead'){const d=p.irA-p.x;if(Math.abs(d)>12&&p.y==0)p.x+=clamp(d*4,-520,520)*dt;else p.irA=0;p.f=1}
  for(const p of pads)p.q.length=0}
/* va antes que los jugadores, para que nadie se coma el botón */
function saltaEntrada(){const E0=g.ent;if(E0&&E0.visto&&E0.t>.5&&(ptr.hit||pads.some(p=>p.q.length))){const e=E0.e;finEntrada(e);for(const q of g.props)if(q.k=='extra')q.fuera=1;e.gen=BOSS[e.id].ai(e);e.gen.next();if(!Game.vs){Game.vs={n:e.n,id:e.id,t:0};RED.anota('v',e.n,e.id)};Snd.music(e.id=='brujo'?'final':'jefe')}}
/* ---------- huellas graciosas ---------- */
function caca(x,z){if(g.props.filter(q=>q.k=='caca').length<5)g.props.push({k:'caca',x,z,t:0})}
function stepCaca(q,dt){q.t+=dt;if(q.t<.8||g.ent)return;const cae=(o,pl)=>{q.fuera=1;gx('peo');nubes(o.x,o.z,-10,4,'#8a5a34',150,7);if(pl){setHurt(o,'fly',9);o.vy=-300;o.y=-1;o.vx=o.f*260;fxText(o.x,o.z,-200,'¡Pisé caca!','#d8a86a',1.3);gx('risa')}else{hurtF(o,g.ps[0].s.dmg,{src:g.ps[0],vy:-420,kb:200,x:o.x-o.f*20,pet:1});fxText(o.x,o.z,-170,pick(['¡Puaj!','¡Mis botas nuevas!','¡Quién fue!']),'#d8a86a',1.2)}};
  for(const p of g.ps)if(p.st=='free'&&p.y==0&&!p.roll&&!p.mon&&Math.hypot(p.vx,p.vz)>140&&Math.abs(p.x-q.x)<26&&Math.abs(p.z-q.z)<14)return cae(p,1);for(const e of g.foes)if(!e.boss&&e.hp>0&&!e.fly&&e.y==0&&!e.hid&&Math.hypot(e.vx,e.vz)>40&&Math.abs(e.x-q.x)<26&&Math.abs(e.z-q.z)<14)return cae(e)}
Object.assign(PROPX,{
 extra(X,q){const m=q.mie?Math.sin(time*46+q.ph)*3:0;if(q.aplas){X.save();X.translate(q.x,q.z);X.scale(1.5,.16);const b={...q,x:0,z:0,y:0,st:'down'};X.translate(0,0);const cam=g.cam;g.cam=-200;drawFoe(X,b);g.cam=cam;X.restore();return}q.x+=m;drawFoe(X,q);q.x-=m;if(q.mie&&time*3%1<.5)for(const s of[-1,1]){X.fillStyle='#8fd8ff';X.beginPath();X.ellipse(q.x+s*34,q.z+q.y-q.h+4-(time*60%16),4,7,0,0,7);X.fill()}},
 traste(X,q){shadow(X,q.x,q.z,110);X.save();X.translate(q.x,q.z+(q.y||0));fijo2(X,'tr'+q.o,-170,-230,340,260,TRASTE[q.o]);X.restore()},
 charco(X,q){X.globalAlpha=.7;X.fillStyle='#ffe07a';X.beginPath();X.ellipse(q.x,q.z,38,11,0,0,7);X.fill();X.lineWidth=3;X.strokeStyle='#d8a83a';X.stroke();X.globalAlpha=1},
 caca(X,q){X.save();X.translate(q.x,q.z);fijo2(X,'caca',-40,-60,80,80,()=>{part(sm([[-22,0],[-24,-12],[-14,-18],[-14,-28],[-4,-32],[2,-44,1],[8,-30],[14,-26],[14,-17],[24,-11],[22,0]]),'#8a5a34','#5b3820');ojoB(-5,-14,5,'s');ojoB(8,-14,5,'s')});X.restore()},
});
const fijo2=(X,k,x,y,w,h,f)=>pinta(X,estampa('f2'+k,x,y,w,h,PX,X=>duo(X,11,f)));
/* franjas de cine y aviso para saltar */
function drawEntrada(X){const E0=g&&g.ent;if(!E0)return;const h=52*Math.min(1,E0.t*4);X.fillStyle='#120c18';X.fillRect(0,0,W,h);X.fillRect(0,H-h,W,h);if(E0.visto&&E0.t>.5)txt(X,'Toca para saltar',W-24,H-25,20,'#fff','right')}
/* cartel de «se busca» con el jefe que viene */
const jefeDe=i=>{for(let k=i;k<36;k++)if(STAGES[k].boss)return STAGES[k].boss;return'brujo'};
const BUSCA={canonero:'No toca la bocina',bostezo:'Recompensa: una siesta',veloci:'Se llevó este cartel',mosasaurio:'Come botes con todo',megaterio:'Baila sin permiso',pterodactilo:'No mirar el nido',novio:'Debe la torta',carnotauro:'Tiene 300 multas',golemfuego:'Mal genio, buen asado',giga:'No lo ve venir',volcan:'Ronca lava',espino:'El títere es peor',golemambar:'Hace marcar tarjeta',nodriza:'Mamá muy enojada',amonite:'Parece piedra',titanoboa:'Muy presumida',mamut:'Cierra la puerta',pintor:'Dibuja pésimo',trifosil:'Le faltan huesos',plesio:'Paga poco la luz',brujo:'No sabe abrazar'};
function miniJefe(X,id,k){const e=cuerpoJefe(id);e.f=1;const s=k/Math.max(e.h,150);X.save();X.scale(s,s);if(e.draw)e.draw(X,e);else bigRig(X,e);X.restore()}
PROPX.afiche=(X,q)=>{shadow(X,q.x,q.z,56);X.save();X.translate(q.x+(q.sh>0?Math.sin(q.sh*60)*6:0),q.z);pinta(X,estampa('af'+q.id+(q.n||0),-120,-240,240,260,PX,X=>{duo(X,12,()=>{part(limb([[0,6],[0,-70]],[8,8]),C.le,C.ld);part(q.n?poly([-70,-60],[-74,-214],[78,-220],[40,-150],[74,-130],[66,-56]):poly([-72,-56],[-76,-216],[76,-220],[72,-56]),'#f6e6bd','#cdb07a')});txt(X,'SE BUSCA',0,-196,25,'#c0392b','center',{flat:1,max:130});if(q.n<2){X.save();X.beginPath();X.rect(-58,-182,116,92);X.clip();X.translate(0,-92);const f=g.fx.length;miniJefe(X,q.id,84);g.fx.length=f;X.restore()}txt(X,q.n?'¡Oye!':BUSCA[q.id]||'',0,-74,15,INK,'center',{b:1,flat:1,max:132})}));X.restore()};
const afiche=(id,x)=>({k:'afiche',id,x,z:20,hit:1,n:0,golpe(q){q.sh=.3;if(q.n)return;q.n=1;gx('pagina');drop(q.x,q.z+44,'oro',4+(g.S.i/4|0));fxText(q.x,q.z,-230,pick(['Le rompiste la nariz','Quedó más bonito','¡Toma, feo!']),'#fff',1.3)}});
/* dibujos de los efectos de este archivo: van aparte y por nombre para que también se vean en los otros aparatos de la sala */
DIB.sombraCielo=(X,o,{fin})=>{X.fillStyle='#000';X.globalAlpha=.42;X.beginPath();X.ellipse(fin.x,fin.z,40+o.t*170,(40+o.t*170)*.34,0,0,7);X.fill()};
DIB.sombraVuela=(X,o,{s})=>{const x=s>0?g.cam-200+o.t*(W+400)/.55:g.cam+W+200-o.t*(W+400)/.55;X.fillStyle='#000';X.globalAlpha=.36;X.beginPath();X.ellipse(x,130,190,44,0,0,7);X.fill()};
DIB.alfombra=(X,o)=>{const w=Math.min(1,o.t*1.6)*(W*.62);X.fillStyle=INK;X.fillRect(g.cam+W+10-w,96,w,64);X.fillStyle='#c9302f';X.fillRect(g.cam+W+16-w,102,w,52);X.fillStyle='#f6bf3c';X.fillRect(g.cam+W+16-w,106,w,5);X.fillRect(g.cam+W+16-w,145,w,5)};
DIB.grieta=(X,o,{x,z})=>{X.save();X.translate(x,z);X.scale(1,.42);X.globalAlpha=Math.min(1,(o.life-o.t));X.strokeStyle=INK;X.lineCap='round';for(let i=0;i<11;i++){const a=i/11*2*PI,r=(110+(i*47%70))*Math.min(1,o.t*7);X.lineWidth=9-(i%3)*2;X.beginPath();X.moveTo(Math.cos(a)*26,Math.sin(a)*26);X.lineTo(Math.cos(a+.16)*r*.55,Math.sin(a+.16)*r*.55);X.lineTo(Math.cos(a-.05)*r,Math.sin(a-.05)*r);X.stroke()}X.restore()};
