'use strict';
/* Vida del mundo: aldeanos que responden si les pegas, animales que se asustan o se hacen amigos, y los regalos que dan. */
const CHICHON=['¡Oye, soy de los buenos!','¡Auch! ¡Al otro lado!','¡Más respeto, cabro!','¡Ay, mi cresta!','¡Eso dolió, ah!'],AVISO=['¡Una más y verás!','¡Me estoy enojando!','¡Le voy a contar a Marite!','¡Tengo una chancla y sé usarla!'],PUNTERIA=['¡Cuidado con la puntería!','¡Los malos están allá!','¡Uy, casi!'];
const REGALO={sopaipilla:'Toma, está calentita',empanada:'De pino, con aceituna',fruta:'De mi huerto, para ti',pocion:'Un motecito, para la sed',oro:'Para el pasaje de la micro'};
/* golpe de chiste: empuja y da risa, pero nunca bota del todo a un héroe */
function golpeChiste(p,x,d=.03,o={}){if(p.st=='dead')return false;const h=p.hp;p.hp=99999;const r=hurtP(p,p.s.hp*d/(p.s.res*g.dm),{x,vy:-380,kb:260,...o});p.hp=Math.max(1,h-(99999-p.hp));if(r){gx('hit2');gx('risa');p.inv=Math.max(p.inv,.4)}return r}
const dice=(q,s,t=1.8)=>{q.dice=[s,t]};
const peleaCerca=x=>g.foes.some(e=>e.hp>0&&!e.hid&&Math.abs(e.x-x)<330);
/* ---------- aldeanos y vecinos ---------- */
function golpeVecino(q,p,D0){if(q.car||q.tira>0)return;q.vy=-300;q.y=-1;q.ouch=1.8;q.mim=0;
  if(peleaCerca(q.x)){if(q.ald)dice(q,pick(PUNTERIA),1.4);return} // en plena pelea fue sin querer
  gx('hit');fxSpark(q.x,q.z,-80,'#fff3b0',5);q.pk=(q.pk||0)+1;q.pkT=9;if(q.id&&RARO[q.id]&&!(q.rt>0)){q.rt=8;RARO[q.id](q,p)}
  if(q.N.prop=='moai'||!q.N.look)return;
  if(q.pk==1){gx('auch');if(q.ald)dice(q,pick(CHICHON))}
  else if(q.pk==2){q.eno=3;gx('no');dice(q,pick(AVISO))}
  else{q.pk=0;q.eno=4;q.ouch=0;const k=q.ald?['chancla','panza','llanto','perro'][(q.ven=q.ven===undefined?Math.abs(q.x|0)%4:q.ven+1)%4]:'chancla';VENGA[k](q,p)}}
const VENGA={
 chancla(q,p){dice(q,'¡CHANCLA VOLADORA!',1.6);q.tira=.5;gx('swing2');g.later(.28,()=>chancla(q,p))},
 panza(q,p){dice(q,'¡Ahora verás, ven para acá!',1.8);q.car={p,t:2.6,x:q.x,z:q.z};q.vel=470;gx('grito')},
 llanto(q,p){dice(q,'¡Buaaaaa! ¡Me pegó!',3);q.llora=3;gx('ooh');for(const o of g.props)if(o.ald&&o!==q&&Math.abs(o.x-q.x)<700){o.eno=3;dice(o,pick(['¡Qué feo lo tuyo!','¡Pídele perdón!','¡Buuuu!']),2.4)}g.later(1,()=>fxText(p.x,p.z,p.y-200,'Qué vergüenza…','#9ad0ff',1.4));g.later(3,()=>{if(g.props.includes(q)){dice(q,'Ya, te perdono. Toma');drop(q.x,q.z+40,'sopaipilla')}})},
 perro(q,p){dice(q,'¡Fiu fiiiu! ¡Sultán, a él!',1.8);g.later(.5,()=>{const s=p.x>g.cam+W/2?-1:1,b=bicho('perro',s>0?g.cam-60:g.cam+W+60,p.z);b.s='muerde';b.pr=p;b.t=3;g.props.push(b);gx('ladrido')})},
};
function chancla(q,p){const o={x:q.x+20*(q.f||1),z:q.z+2,y:-90,t:0,life:1.5,upd(o,dt){const k=1-Math.exp(-dt*3),dx=p.x-o.x,dz=p.z-o.z,l=Math.hypot(dx,dz)||1,v=430+o.t*500;o.x+=dx/l*v*dt;o.z+=dz/l*v*dt;o.y=lerp(o.y,p.y-90,k*2);if(!o.b&&l<34){o.b=1;const rodo=!!p.roll;if(golpeChiste(p,q.x))fxText(p.x,p.z,p.y-210,'¡CHANCLAZO!','#ff9ac8',1.2);else if(rodo||p.block)dice(q,'¡Buenos reflejos!');o.t=o.life}},
  dib:'chancla'};g.eff.push(o)}
/* vecinos con gracia propia */
const RARO={
 radio(q){Snd.jolgorio&&Snd.jolgorio(4);g.fiesta=Math.max(g.fiesta||0,3.5);for(const e of g.foes)if(!e.boss&&e.hp>0)e.dance=3;for(const p of g.ps)g.later(.8,()=>fest(p,'baile',2.4));fxText(q.x,q.z,-230,'♪ ¡Todos a bailar! ♪','#ffe95a',1.6)},
 guanaco(q,p){g.later(.4,()=>{gx('plop');fxText(q.x,q.z,-200,'¡PTUUU!','#d8ff9a');nubes(p.x,p.z,p.y-110,7,['#d8ff9a','#fff'],140,11);golpeChiste(p,q.x,.015,{vy:0})})},
 alergia(q){g.later(.45,()=>{gx('boom');g.shake=12;fxText(q.x,q.z,-230,'¡AAACHÚ!','#ffb0d8',1.3);nubes(q.x,q.z,-90,16,['#fff','#ffe0f0'],420,20);for(const p of g.ps)if(Math.abs(p.x-q.x)<420&&p.st=='free'){setHurt(p,'fly',9);p.vy=-320;p.y=-1;p.vx=sgn(p.x-q.x)*420}for(const o of g.props)if(o.k=='bicho')asusta(o,q.x)})},
 asado:q=>convida(q,'empanada'),completo:q=>convida(q,'empanada'),helado:q=>convida(q,'fruta'),
};
function convida(q,k){if(q.dio)return;q.dio=1;drop(q.x,q.z+44,k)}
function stepVecino(q,dt){if(q.ald)rumorVecino(q);for(const k of['eno','tira','llora','rt'])if(q[k]>0)q[k]-=dt;if(q.pkT>0&&(q.pkT-=dt)<=0)q.pk=0;if(!q.ald&&q.dice&&(q.dice[1]-=dt)<=0)q.dice=null;
  if(q.llora>0&&rnd()<dt*22)g.fx.push({k:'puff',x:q.x+rnd(-14,14),z:q.z+1,y:q.y-104,vx:rnd(-150,150),vy:-rnd(60,150),l:.45,m:.45,r:rnd(5,9),c:'#8fd8ff'});
  if(q.car){const C1=q.car,p=C1.p;C1.t-=dt;q.mv=[p.x,p.z];if(Math.abs(q.x-p.x)<56&&Math.abs(q.z-p.z)<34&&p.y>-70){fxText(p.x,p.z,-210,golpeChiste(p,q.x)?'¡PANZAZO!':'¡Olé!','#ffd24a',1.2);g.shake=8;C1.t=0}if(C1.t<=0){q.car=null;q.vel=0;q.mv=[C1.x,C1.z]}return}
  // si te quedas tranquilo a su lado, conversa y a veces convida algo
  if(!q.N.look||q.dio||q.eno>0||q.enj||Math.abs(q.x-g.cam-W/2)>W*.6||vivos()||g.won)return;const p=g.ps.find(p=>quieto(p)&&Math.abs(p.x-q.x)<95&&Math.abs(p.z-q.z)<62);
  if(!p){q.mim=0;return}q.mim=(q.mim||0)+dt;if(q.mim>.9){q.dio=1;const k=['sopaipilla','oro','fruta','empanada','oro','pocion'][Math.abs((q.x*7|0)+g.parte)%6];dice(q,REGALO[k],2.4);gx('item');for(let i=0;i<(k=='oro'?5:1);i++)drop(q.x,q.z+40,k,3+(g.S.i/4|0))}}
/* ---------- animales ---------- */
const quieto=p=>p.st=='free'&&p.y==0&&!p.atk&&!p.roll&&Math.hypot(p.vx,p.vz)<60;
/* n: nombre, v: velocidad al huir, sal: salto del susto, son: sonido, ay: qué dice asustado, don: regalo al hacerse amigo */
const BICHOS={
 gato:{n:'Gato',v:520,sal:720,son:'miau',ay:['¡MIAAAU!','¡FFFSSS!','¡Miau, qué susto!'],don:'vidas',dt:60,dn:'Siete vidas',dd:'Si caes, te levantas una vez'},
 gallina:{n:'Gallina',v:400,sal:520,son:'cacareo',ay:['¡CO CO COOO!','¡Cocorocó!','¡Mis plumas!'],don:'huevos',dt:0,dn:'Huevos de oro',dd:'¡Puso harta plata!'},
 perro:{n:'Quiltro',v:460,sal:420,son:'quejido',ay:['¡Cai, cai, cai!','¡Guau!'],don:'perro',dt:22,dn:'Quiltro fiel',dd:'Pelea a tu lado un rato'},
 pudu:{n:'Pudú',v:600,sal:560,son:'balido',ay:['¡Iiiik!','¡Me vieron!'],don:'patas',dt:15,dn:'Patitas veloces',dd:'Corres mucho más rápido'},
 oveja:{n:'Oveja',v:330,sal:400,son:'balido',ay:['¡BEEEEE!','¡Mi peinado!'],don:'lana',dt:20,dn:'Chaleco de lana',dd:'Los golpes duelen la mitad'},
 pinguino:{n:'Pingüino',v:480,sal:380,son:'cacareo',ay:['¡Cuac, permiso!','¡Me resbalo!'],don:'fresco',dt:0,dn:'Cabeza fresca',dd:'Magia llena y más humor'},
};
const BTEMA={nieve:['pinguino','perro','gato'],mar:['gato','pinguino','gallina'],otro:['gato','gallina','perro','oveja','pudu']};
const bicho=(b,x,z)=>({k:'bicho',b,x,z,y:0,vy:0,f:rnd()<.5?-1:1,s:'calma',t:0,ph:rnd(6),hit:1,golpe:golpeBicho,mim:0,ir:null,es:rnd(1,3),v:rnd()*3|0});
/* reparte animales, esconde gatos en los arbustos y hace que los letreros respondan */
function ponerVida(R){const L=BTEMA[['hielo','nieve'].includes(g.Q.th)?'nieve':['muelle','barco','playa'].includes(g.Q.th)?'mar':'otro'];const n=g.parte;
  for(let i=0;i<3;i++)g.props.push(bicho(L[(g.S.i*2+n+i*(L.length>3?2:1))%L.length],420+(g.len-800)*(i+.2+R()*.6)/3,60+R()*130));
  for(const q of g.props){if(q.k=='arbusto'&&R()<.4)q.gato=1;if(q.k=='cartel'){q.hit=1;q.golpe=q=>{q.sh=.5;gx('madera');if(!q.y1){q.y1=1;fxText(q.x,q.z,-170,'¡Sin rayar los letreros!','#fff',1.2)}}}}}
function asusta(q,x,fuerte){if(q.s=='huye'||q.s=='muerde'||q.s=='amigo')return;const B=BICHOS[q.b];q.s='huye';q.t=rnd(.9,1.3);q.f=sgn(q.x-x)||1;q.y=-1;q.vy=-B.sal*(fuerte?1.15:1);q.mim=0;q.dz=rnd(-90,90);if(rnd()<.16)caca(q.x,q.z);gx(B.son);dice(q,pick(B.ay),1.1);
  if(q.b=='gallina'||q.b=='pinguino')plumas(q,8,q.b=='gallina'?'#fff':'#5a6b8a');if(q.b=='gallina'&&!q.huevo){q.huevo=1;drop(q.x,q.z,'huevo')}
  // un gato asustado cae en la cara del enemigo más cercano
  if(q.b=='gato'){const e=g.foes.filter(e=>e.hp>0&&!e.hid&&!e.boss&&Math.abs(e.x-q.x)<230&&Math.abs(e.z-q.z)<90)[0];if(e){q.f=sgn(e.x-q.x);g.later(.32,()=>{if(e.hp>0){e.stn=1.6;fxText(e.x,e.z,e.y-e.h-30,'¡Mi cara!','#fff',1.1);hurtF(e,g.ps[0].s.dmg*.6,{src:g.ps[0],pet:1});gx('swing2')}})}}}
function plumas(q,n,c0){for(let i=0;i<n;i++)g.fx.push({k:'puff',x:q.x+rnd(-20,20),z:q.z+1,y:q.y-rnd(20,60),vx:rnd(-190,190),vy:-rnd(40,200),l:rnd(.5,.9),m:.9,r:rnd(4,9),c:c0})}
function golpeBicho(q,p){if(q.s=='amigo'||q.s=='muerde'||peleaCerca(q.x)&&q.s=='huye')return;q.n=(q.n||0)+1;const lejos=q.s=='huye';if(lejos)q.s='calma';asusta(q,p.x,1);fxSpark(q.x,q.z,-40,'#fff',4);
  if(q.b=='gallina'&&q.n>=4&&!q.ej){q.ej=1;estampida(q,p)}else if(q.n==1&&!peleaCerca(q.x))g.later(.5,()=>fxText(p.x,p.z,p.y-200,pick(['¡Pobrecito!','Mejor le hago cariño','¡Perdón, perdón!']),'#9ad0ff',1.2));
  if(q.b=='oveja'){gx('resorte');q.vy=-900;plumas(q,9,'#fff')}}
/* molestar mucho a una gallina tiene consecuencias */
function estampida(q,p){fxBanner('¡La venganza de las gallinas!','Eso te pasa por molestar');gx('cacareo');const f=p.x>g.cam+W/2?-1:1;for(let i=0;i<14;i++)g.later(.4+i*.11,()=>{if(i%3==0)gx('cacareo');g.shots.push({k:'gallinaza',own:'p',src:p,x:f>0?g.cam-70:g.cam+W+70,z:zc(g.zr[0]+(i*61%(g.zr[1]-g.zr[0]))),y:0,vx:f*rnd(620,800),vz:0,vy:-rnd(150,320),gr:900,bnc:1,r:30,d:p.s.dmg*.5,life:2.6,kb:260,vy0:-360,pierce:1,upd(s){if(!s.pico&&Math.abs(s.x-p.x)<44&&Math.abs(s.z-p.z)<34&&p.y>-80&&p.inv<=0&&p.st=='free'){s.pico=1;golpeChiste(p,s.x,.012)}}})})}
function amistad(q,p){const B=BICHOS[q.b];q.s='amigo';q.t=B.don=='perro'?B.dt:2.6;q.pr=p;q.y=-1;q.vy=-340;q.cd=.6;gx('item');gx('yupi');fxRing(q.x,q.z,90,'#ff7ab0');for(let i=0;i<8;i++)colorGota(q.x,q.z,-50);
  if(B.don=='huevos'){for(let i=0;i<7;i++)drop(q.x,q.z,'oro',3+(g.S.i/4|0));drop(q.x,q.z,'huevo')}else if(B.don=='fresco'){p.mp=p.s.mp;addPw(p,45)}else if(B.don!='perro')p.don={k:B.don,b:q.b,t:B.dt,m:B.dt};
  fxText(p.x,p.z,p.y-225,'¡'+B.dn+'!','#ffe95a',1.8);save.bich=save.bich||{};
  if(!save.bich[q.b]){save.bich[q.b]=1;RED.marca('bich',q.b);const n=Object.keys(save.bich).length,T=Object.keys(BICHOS).length;toast('Amigo nuevo: '+B.n+' ('+n+' de '+T+')',B.dd);if(n==T){for(const r of g.ps)r.cd.pts+=2;toast('¡Amigo de todos los animales!','Ganaste 2 puntos para repartir')}store()}}
function stepBicho(q,dt){if(q.dice&&(q.dice[1]-=dt)<=0)q.dice=null;if(q.x<g.cam-500||q.x>g.cam+W+500){if(q.s=='muerde'||q.s=='amigo')q.fuera=1;return}
  if(q.y<0||q.vy<0){q.vy+=1900*dt;q.y+=q.vy*dt;if(q.y>=0){q.y=0;q.vy=0;fxDust(q.x,q.z,2,80)}}
  if(q.act){q.an=0;return}
  const B=BICHOS[q.b],mueve=(x,z,v)=>{const dx=x-q.x,dz=z-q.z,l=Math.hypot(dx,dz);if(l<6)return true;q.x+=dx/l*Math.min(l,v*dt);q.z+=dz/l*Math.min(l,v*dt);if(Math.abs(dx)>4)q.f=sgn(dx);q.ph+=v*dt*.045;q.an=.1;return false};q.an-=dt;
  if(q.s=='huye'){q.t-=dt;q.x+=q.f*B.v*dt;q.z+=q.dz*dt;q.ph+=dt*22;q.an=.1;if(q.x<40||q.x>g.len-40)q.f*=-1;q.x=clamp(q.x,40,g.len-40);q.z=clamp(q.z,g.zr[0],g.zr[1]-10);if(q.t<=0&&q.y==0){q.s='calma';q.es=rnd(1,2)}return}
  if(q.s=='muerde'){q.t-=dt;const p=q.pr;if(q.t<=0){q.x+=q.f*560*dt;q.ph+=dt*24;q.an=.1;if(q.x<g.cam-120||q.x>g.cam+W+120)q.fuera=1;return}if(!mueve(p.x-q.f*30,p.z+2,620)&&Math.abs(q.x-p.x)>50)return;if(p.y>-60){fxText(p.x,p.z,-210,golpeChiste(p,q.x)?'¡ÑAC! ¡Mi cola!':'¡Ni me alcanzó!','#ffd24a',1.2);gx('ladrido');q.t=0}return}
  if(q.s=='amigo'){q.t-=dt;const p=q.pr;if(q.t<=0){q.s='calma';q.hecho=1;q.es=2;return}if(B.don!='perro')return;q.cd-=dt;
    if(q.go){const e=q.go;if(e.hp<=0||e.hid)q.go=null;else if(mueve(e.x,e.z+1,640)||Math.abs(e.x-q.x)<e.w0+26){hurtF(e,p.s.dmg*1.1,{src:p,kb:170,vy:-240,pet:1,x:q.x});fxText(q.x,q.z,-90,'¡GUAU!','#fff',.6);gx('ladrido');q.y=-1;q.vy=-260;q.go=null;q.cd=1.1}return}
    if(q.cd<=0)q.go=g.foes.filter(e=>e.hp>0&&!e.hid&&!e.inv&&Math.abs(e.x-p.x)<460).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0]||null;if(!q.go)mueve(p.x-p.f*88,clamp(p.z+20,g.zr[0],g.zr[1]),Math.hypot(p.x-q.x,p.z-q.z)>200?620:330);return}
  // tranquilo: pasea, se asusta de carreras y golpes, y se deja querer si te acercas con calma
  let cerca0=null;for(const p of g.ps){if(p.st=='dead')continue;const dx=Math.abs(p.x-q.x),dz=Math.abs(p.z-q.z);if(dx<170&&dz<85&&(p.running||p.roll||p.atk&&p.atk.t>.06)||dx<44&&dz<30&&!quieto(p)&&Math.hypot(p.vx,p.vz)>120){asusta(q,p.x);return}if(dx<92&&dz<58&&quieto(p))cerca0=p}
  const e=g.foes.find(e=>e.hp>0&&!e.hid&&Math.abs(e.x-q.x)<80&&Math.abs(e.z-q.z)<50);if(e){asusta(q,e.x);return}
  if(cerca0&&!q.hecho&&!vivos()){q.f=sgn(cerca0.x-q.x)||1;q.ir=null;const a=q.mim*3|0;q.mim+=dt;if((q.mim*3|0)>a)fxText(q.x+rnd(-20,20),q.z,-70,'♥','#ff7ab0',.7);if(q.mim>.95)amistad(q,cerca0);return}q.mim=0;
  if(q.ir){if(mueve(...q.ir,70)){q.ir=null;q.es=rnd(1.2,3.6)}}else if((q.es-=dt)<=0)q.ir=[clamp(q.x+rnd(-130,130),60,g.len-60),clamp(q.z+rnd(-40,40),g.zr[0]+10,g.zr[1]-20)]}
function stepVida(dt){for(const q of g.props){if(q.k=='bicho')stepBicho(q,dt);else if(q.k=='extra')stepExtra(q,dt);else if(q.k=='caca')stepCaca(q,dt);else if(q.k=='montura')stepMontura(q,dt);else if(q.k=='preso')stepPreso(q,dt);else if(q.k=='barrilx')stepBarrilx(q,dt);else if(q.k=='hongo')stepHongo(q,dt);else if(q.k=='miedo')stepMiedo(q,dt);else if(q.k=='npc')stepVecino(q,dt);
    else if(q.k=='arbusto'&&!q.broken){q.ru=(q.ru||0)-dt;if(q.ru<=0)for(const p of g.ps)if(Math.abs(p.x-q.x)<58&&p.z<92&&Math.abs(p.vx)>90){q.ru=1.6;q.sh=.3;gx('paso');nubes(q.x,q.z+1,-50,4,bgT&&bgT.part=='nieve'?'#fff':['#66b344','#8fd052'],130,8);if(q.gato){q.gato=0;const b=bicho('gato',q.x,q.z+14);nace.push(b);asusta(b,p.x)}}}}
  if(nace.length){g.props.push(...nace);nace.length=0}if(g.props.some(q=>q.fuera))g.props=g.props.filter(q=>!q.fuera);
  for(const p of g.ps)if(p.don&&(p.don.t-=dt)<=0)p.don=null}
const nace=[];
/* el gato regala una segunda oportunidad */
function sieteVidas(p){if(!p.don||p.don.k!='vidas')return false;p.don=null;p.hp=Math.round(p.s.hp*.35);p.inv=1.6;gx('miau');gx('lvl');fxRing(p.x,p.z,160,'#ffe95a');fxText(p.x,p.z,p.y-220,'¡Me quedaban seis vidas!','#ffe95a',1.8);return true}
/* ---------- dibujo ---------- */
function ojoB(x,y,r,m){if(m=='m'){if(ps){c.lineWidth=3.5;c.strokeStyle=INK;c.beginPath();c.arc(x,y+2,r*.7,PI,0);c.stroke()}return}const R=m=='a'?r*1.3:r;part(ell(x,y,R,R*1.1),'#fff','#dfe6ea',()=>dot(x+(m=='a'?0:R*.25),y,m=='a'?R*.3:R*.55,INK),0,0,3)}
function patasB(X0,y,l,m,u,a,b,w=6){X0.forEach((x,i)=>{const s=m=='w'?Math.sin(u+(i%2?PI:0)+(i>1?.6:0))*11:m=='a'?(i<X0.length/2?-13:13):0,k=m=='w'?Math.max(0,Math.cos(u+(i%2?PI:0)))*5:0;part(limb([[x,y],[x+s,y+l-k]],[w,w*.8]),a,b,null,-1,-1,3)})}
const BARTE={
 gato(m,u,v){const[a,b]=[['#f0a03a','#b86a1f'],['#6a6773','#45424d'],['#f3e6c4','#c9a878']][v],A=m=='a',h=A?-46:-34,t=Math.sin(u)*6;
  part(limb(A?[[-26,h],[-44,h-24],[-40,h-56]]:[[-28,h+4],[-48,h-6+t],[-46,h-34],[-34,h-46-t]],A?[11,13,8]:[7,6,5]),a,b);patasB([-24,-14,16,25],h+8,-h-8,m,u,a,b,6);
  part(sm(A?[[-34,-34],[-30,-62,1],[-22,-60],[-14,-74,1],[-6,-66],[2,-76,1],[10,-64],[20,-66,1],[30,-42],[20,-32],[0,-44],[-22,-30]]:[[-34,-32],[-20,-46],[10,-44],[30,-36],[28,-20],[0,-17],[-30,-19]]),a,b,()=>{c.fillStyle=b;for(let i=0;i<4;i++)c.fillRect(-26+i*13,-80,5,A?38:46)});
  const y=h-16,x=34;for(const d of[-13,11])part(poly([x+d-9,y-12],[x+d+(d<0?-3:4),y-34],[x+d+10,y-12]),a,b,null,0,0,3);part(ell(x,y,24,20),a,b,()=>{c.fillStyle=b;c.fillRect(x-3,y-22,5,9)});ojoB(x-6,y-3,7,m);ojoB(x+12,y-3,7,m);if(ps){dot(x+5,y+5,3,'#ff7ab0');c.lineWidth=2.5;c.strokeStyle=INK;c.beginPath();for(const s of[-1,1])for(const d of[4,9]){c.moveTo(x+4+s*13,y+d);c.lineTo(x+4+s*30,y+d+(A?-7:1))}c.stroke()}if(A)part(ell(x+5,y+12,6,6),'#7a2a3a','#5a1a2a',null,0,0,3)},
 gallina(m,u,v){const[a,b]=[['#fff8ea','#d8c8a8'],['#c9703a','#8f4a22'],['#4a4650','#2c2932']][v],A=m=='a',f=A?-30:m=='w'?Math.sin(u)*4:0;
  if(ps){c.lineWidth=5;c.strokeStyle='#e8922a';c.beginPath();for(const[i,x]of[[0,-7],[1,9]]){const s=m=='w'?Math.sin(u+i*PI)*10:A?(i?9:-9):0;c.moveTo(x,-18);c.lineTo(x+s,0);c.lineTo(x+s+9,0)}c.stroke()}
  part(sm([[-26,-34],[-50,-62,1],[-34,-58],[-34,-72,1],[-18,-50]]),a,b);part(sm([[-32,-36],[-16,-50],[8,-48],[24,-66],[36,-60],[34,-34],[14,-14],[-16,-15]]),a,b);
  part(sm([[-16,-38],[4,-40],[8,-28],[-6,-20+f],[-26,-26+f*1.6,1]]),b,b,null,0,0,3);const x=28,y=-66;part(sm([[x-12,y-12,1],[x-13,y-28],[x-3,y-19],[x+2,y-32],[x+8,y-18],[x+16,y-25],[x+12,y-9,1]]),'#e33d2e','#9f2420',null,0,0,3);part(ell(x,y,16,16),a,b);part(sm([[x+13,y-5,1],[x+34,y+1],[x+13,y+7,1]]),'#f6bf3c','#b9781f',null,0,-1,3);part(ell(x+13,y+14,5,8),'#e33d2e','#9f2420',null,0,0,3);ojoB(x+4,y-4,6,m)},
 perro(m,u,v){const[a,b]=[['#c98f5a','#7b4a34'],['#4a4650','#2c2932'],['#e0a03a','#a8701f']][v],A=m=='a',t=Math.sin(u*2)*9;
  part(limb([[-30,-40],[-46,-52],[-52+t,-70]],A?[6,5,4]:[7,6,4]),a,b);patasB([-26,-16,16,26],-28,28,m,u,a,b,7);part(sm([[-36,-38],[-20,-50],[14,-48],[34,-42],[32,-20],[0,-18],[-32,-20]]),a,b,()=>{c.fillStyle='#fff6e0';c.beginPath();c.ellipse(6,-16,24,10,0,0,7);c.fill()});
  const x=36,y=-58;part(sm([[x-20,y-6],[x-12,y-24],[x+8,y-24],[x+20,y-8],[x+36,y-2],[x+36,y+12],[x+8,y+16],[x-16,y+12]]),a,b);part(sm([[x-16,y-22,1],[x-32,y-12],[x-30,y+12],[x-16,y+6],[x-8,y-16,1]]),b,b,null,0,0,3);ojoB(x+3,y-7,7,m);if(ps)dot(x+34,y-1,6,INK);part(sm([[x+14,y+13],[x+26,y+12],[x+25,y+(m=='s'||A?22:28)],[x+16,y+(m=='s'||A?21:27)]]),'#ff8aa8','#c2506e',null,0,0,3);part(sm([[x-24,y+14],[x+4,y+19],[x+2,y+27],[x-24,y+22]]),'#d8403a','#962430',null,0,0,3)},
 pudu(m,u){const a='#b0693a',b='#7a4424',A=m=='a';part(ell(-32,-46,9,8),'#fff3d2','#d8bd8c',null,0,0,3);patasB([-24,-15,14,23],-32,32,m,u,a,b,5);part(sm([[-34,-44],[-14,-56],[12,-54],[30,-46],[26,-26],[0,-22],[-28,-26]]),a,b,()=>{c.fillStyle='#f3d9a6';for(const[x,y]of[[-22,-44],[-10,-48],[2,-44],[-16,-36],[12,-46]]){c.beginPath();c.arc(x,y,3,0,7);c.fill()}});
  part(limb([[24,-44],[34,-66]],[11,9]),a,b);const x=40,y=-78;for(const d of[-12,8])part(sm([[x+d-5,y-10,1],[x+d-12,y-32],[x+d+3,y-26],[x+d+6,y-10,1]]),a,b,null,0,0,3);for(const d of[-5,5])part(limb([[x+d,y-14],[x+d*1.4,y-32]],[4,2]),C.bo,C.bs,null,0,0,3);part(sm([[x-17,y-6],[x-6,y-19],[x+10,y-16],[x+28,y+4],[x+22,y+13],[x-4,y+14],[x-16,y+7]]),a,b);ojoB(x+4,y-4,7,m);if(ps)dot(x+25,y+4,4,INK);if(A)part(ell(x+14,y+12,5,5),'#7a2a3a','#5a1a2a',null,0,0,3)},
 oveja(m,u){patasB([-22,-12,14,23],-24,24,m,u,'#4a4650','#2c2932',6);const L=[];for(let i=0;i<22;i++){const w=i/22*2*PI,r=i%2?1.04:.88;L.push([-2+Math.cos(w)*42*r,-44+Math.sin(w)*27*r])}part(sm(L),'#fffaf0','#d8cdb8',()=>{c.lineWidth=3;c.strokeStyle='#cbbd9f';for(const[x,y]of[[-22,-50],[-4,-38],[12,-54],[-14,-32]]){c.beginPath();c.arc(x,y,7,0,4);c.stroke()}});
  const x=42,y=-54;part(limb([[x-12,y-6],[x-26,y+2]],[6,4]),'#4a4650','#2c2932',null,0,0,3);part(sm([[x-15,y-10],[x,y-18],[x+16,y-8],[x+20,y+12],[x+6,y+20],[x-10,y+12]]),'#5a5662','#35323d');part(ell(x-2,y-17,16,10),'#fffaf0','#d8cdb8');for(const d of[-7,9])part(sm([[x+d-5,y-18,1],[x+d+3,y-36,1],[x+d+7,y-17,1]]),C.bo,C.bs,null,0,0,3);ojoB(x+1,y-1,6,m);ojoB(x+14,y-1,6,m);if(m=='a')part(ell(x+9,y+13,5,6),'#7a2a3a','#5a1a2a',null,0,0,3)},
 pinguino(m,u){const A=m=='a',s=m=='w'?Math.sin(u):0;for(const[i,x]of[[0,-9],[1,11]])part(ell(x+(i?s:-s)*6,-3-Math.max(0,(i?s:-s))*6,11,6),'#f6a03c','#b9681f',null,0,0,3);c.save();c.rotate(s*.09);const w=A?-34:s*6;part(sm([[-22,-50],[-34,-34],[A?-52:-40,-24+w,1],[-22,-28]]),'#33405c','#1f283d',null,0,0,3);part(sm([[-24,-20],[-26,-56],[-14,-84],[10,-88],[26,-70],[26,-24],[14,-6],[-14,-6]]),'#3f4e6e','#28324a',()=>{c.fillStyle='#fff8ea';c.beginPath();c.ellipse(10,-32,18,28,0,0,7);c.ellipse(12,-68,15,12,0,0,7);c.fill()});part(sm([[14,-50],[28,-34],[A?48:32,-20+w,1],[14,-30]]),'#33405c','#1f283d',null,0,0,3);part(sm([[22,-70,1],[42,-62],[22,-57,1]]),'#f6bf3c','#b9781f',null,0,-1,3);ojoB(12,-72,6,m);part(sm([[-22,-54],[24,-52],[24,-43],[-24,-45]]),'#d8403a','#962430',null,0,0,3);c.restore()},
};
function drawBicho(X,q){const m=q.y<-6&&q.s!='amigo'||q.s=='huye'&&q.y<0?'a':q.an>0?'w':q.mim>0||q.s=='amigo'?'m':'s',n=m=='w'?8:m=='a'?1:6,i=m=='w'?((q.ph/(2*PI)*8|0)%8+8)%8:m=='a'?0:(time*4+q.v|0)%6,v=q.b=='pudu'||q.b=='oveja'||q.b=='pinguino'?0:q.v;shadow(X,q.x,q.z,38,q.y);X.save();X.translate(q.x,q.z+q.y);X.scale(q.f*(m=='m'?1+Math.sin(time*16)*.02:1),1);
  pinta(X,estampa('bi'+q.b+v+m+i,-90,-140,180,160,PX,X=>duo(X,10,()=>BARTE[q.b](m,i/n*2*PI,v))));X.restore()}
SHOT.gallinaza=s=>{if(s.vx<0){c.scale(-1,1)}BARTE.gallina(s.vy<0?'a':'w',time*24,(s.x|0)*0+(Math.abs(s.z|0)%3))};
/* regalo activo: carita del animal y tiempo que queda, sobre la cabeza */
function drawDon(X,p){const d=p.don;if(!d||p.st=='dead')return;const y=p.z+p.y-(p.big>0?300:196),v=0;X.save();X.translate(p.x-14,y);if(d.t>4||time*5%2<1.3){X.save();X.scale(.5,.5);pinta(X,estampa('bi'+d.b+v+'m0',-90,-140,180,160,PX,X=>duo(X,10,()=>BARTE[d.b]('m',0,v))));X.restore();bar(X,-10,6,48,5,d.t/d.m,'#ff9ac8')}X.restore()}
/* dibujos de los efectos de este archivo: van aparte y por nombre para que también se vean en los otros aparatos de la sala */
DIB.chancla=(X,o)=>{shadow(X,o.x,o.z,20,o.y);X.translate(o.x,o.z+o.y);X.rotate(o.t*20);duo(X,10,()=>{part(sm([[-34,-8],[-10,-13],[16,-15],[34,-4],[30,12],[4,12],[-28,11]]),'#ff7ab0','#c2407a');part(sm([[-2,-13,1],[10,-24],[24,-9,1],[16,-5],[10,-13],[4,-8,1]]),'#5ad0ff','#2f8ab0',null,0,0,3)})};
