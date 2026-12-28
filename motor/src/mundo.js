'use strict';
/* Mundo: jugadores, enemigos, proyectiles, grupos y reglas de combate. */
let g=null;const DIB={};const ATACA=new Set(['wind','str','grab','pre','leap','carga']);const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],sgn=v=>v<0?-1:1;
const A0=(len,on,k,o)=>({len,on,k:k.map(([t,q])=>[t,pose({an:1,...q})]),d:1,rch:165,...o});
const G4={fx:26,fs:.45};
const ATK={
 l1:A0(.36,[.09,.19],[[.09,{sx:-34,sy:-116,sa:-165,tr:-10,hr:-6,hx:-6,lx:-26,jaw:2}],[.16,{sx:58,sy:-86,sa:28,tr:14,hr:4,hx:16,lx:-22,rx:42,jaw:24,...G4}],[.24,{sx:44,sy:-52,sa:62,tr:16,hr:2,hx:18,lx:-22,rx:42,jaw:16,...G4}],[.36,{}]],{c:.2}),
 l2:A0(.36,[.07,.18],[[.07,{sx:34,sy:-56,sa:58,tr:14,hx:14,rx:40,jaw:4,...G4}],[.15,{sx:56,sy:-118,sa:-48,tr:-6,hr:-8,hx:22,hy:-8,rx:46,lx:-14,jaw:26,...G4}],[.24,{sx:26,sy:-140,sa:-112,tr:-12,hr:-10,hx:20,hy:-6,rx:46,lx:-14,jaw:18,...G4}],[.36,{}]],{c:.2}),
 l3:A0(.46,[.12,.24],[[.11,{sx:-52,sy:-84,sa:-8,tr:-14,hr:4,hx:-14,hy:6,lx:-34,jaw:2}],[.19,{sx:88,sy:-88,sa:0,tr:18,hr:-10,hx:34,hy:10,lx:-40,rx:66,jaw:32,fx:8,fs:.4}],[.31,{sx:84,sy:-86,sa:3,tr:17,hr:-10,hx:34,hy:10,lx:-40,rx:66,jaw:26,fx:8,fs:.4}],[.46,{}]],{d:1.35,kb:330,rch:205,lunge:300,c:.27,thr:1}),
 h:A0(.66,[.24,.34],[[.13,{sx:-22,sy:-128,sa:-190,tr:-16,hr:-12,hy:10,sq:.5,jaw:2}],[.23,{sx:-10,sy:-150,sa:-196,tr:-20,hr:-14,hy:-34,ly:-26,ry:-30,la:14,ra:14,jaw:30,sq:-.5}],[.32,{sx:60,sy:-52,sa:42,tr:26,hr:4,hx:24,hy:12,lx:-34,rx:56,jaw:36,fx:14,fs:.4,sq:.7}],[.48,{sx:58,sy:-50,sa:43,tr:24,hr:4,hx:24,hy:10,lx:-34,rx:56,jaw:20,fx:14,fs:.4,sq:.1}],[.66,{}]],{d:1.9,vy:-540,kb:150,hv:1,c:.4}),
 h2:A0(.6,[.18,.3],[[.15,{sx:30,sy:-44,sa:70,tr:18,hy:12,sq:.5,jaw:2,...G4}],[.27,{sx:44,sy:-150,sa:-70,tr:-14,hr:-12,hx:20,hy:-26,ry:-16,ly:-10,jaw:34,sq:-.5,...G4}],[.42,{sx:10,sy:-160,sa:-120,tr:-14,hr:-8,hx:16,hy:-10,jaw:22,...G4}],[.6,{}]],{d:2.1,vy:-620,kb:80,hv:1,c:.4}),
 gancho:A0(.52,[.12,.24],[[.1,{sx:20,sy:-40,sa:95,tr:22,hy:16,sq:.7,jaw:2,...G4}],[.22,{sx:46,sy:-156,sa:-84,tr:-12,hr:-16,hx:24,hy:-34,ly:-20,ry:-28,jaw:36,sq:-.6,...G4}],[.36,{sx:18,sy:-160,sa:-124,tr:-10,hx:20,hy:-14,jaw:20,...G4}],[.52,{}]],{d:1.8,vy:-740,kb:40,hv:1,c:.32}),
 sierra:A0(.62,[.08,.5],[[.08,{sx:-30,sy:-70,sa:-180,tr:-6}],[.5,{sx:-30,sy:-70,sa:-900,tr:6,jaw:34,hx:30}],[.62,{}]],{d:.55,multi:.09,kb:60,vy:-120,lunge:380,c:.5,all:1}),
 cabeza:A0(.5,[.14,.24],[[.13,{tr:-24,hr:-26,hx:-12,sx:-44,jaw:2,hy:6}],[.2,{tr:30,hr:26,hx:44,hy:6,sx:-50,sa:-160,jaw:6,rx:60,lx:-30,fx:20,fs:.4}],[.32,{tr:26,hr:20,hx:42,hy:8,sx:-50,sa:-160,rx:60,lx:-30,fx:20,fs:.4}],[.5,{}]],{d:1.5,st:'stn',kb:220,rch:120,hv:1,c:.34,nt:1}),
 run:A0(.5,[.05,.24],[[.05,{sx:-40,sy:-90,sa:-170,tr:16,hx:10}],[.16,{sx:80,sy:-84,sa:14,tr:24,hx:36,hy:8,lx:-46,rx:64,jaw:36,fx:10,fs:.4}],[.32,{sx:70,sy:-60,sa:40,tr:22,hx:34,hy:10,lx:-44,rx:64,jaw:28,fx:10,fs:.4}],[.5,{}]],{d:1.6,kb:460,vy:-260,lunge:520,rch:185,hv:1,c:.36}),
 air:A0(.32,[.06,.18],[[.06,{sx:-24,sy:-130,sa:-175,tr:-14,lx:-20,ly:-20,rx:22,ry:-26,jaw:4}],[.17,{sx:56,sy:-66,sa:62,tr:20,hr:6,lx:-32,ly:-10,la:24,rx:30,ry:-20,jaw:30,fx:20,fs:.4}],[.32,{lx:-20,ly:-10,rx:24,ry:-14}]],{d:1,vy:-230,c:.17,air:1}),
 airH:A0(.5,[.12,.4],[[.12,{sx:-10,sy:-150,sa:-200,tr:-18,ly:-24,ry:-28,jaw:20}],[.2,{sx:50,sy:-50,sa:70,tr:30,ly:-20,ry:-14,jaw:36,fx:14,fs:.4}],[.5,{sx:50,sy:-50,sa:70,tr:26,ly:-14,ry:-10,jaw:30,fx:14,fs:.4}]],{d:1.8,vy:420,kb:160,hv:1,air:1,c:.4,down:1}),
 spin:A0(.42,[.02,.38],[[.42,{sx:40,sy:-80,sa:10,ly:-26,ry:-26,jaw:30}]],{d:.7,multi:.14,vy:-300,air:1,rot:720,c:.3,all:1}),
 infus:A0(.7,[.26,.36],[[.2,{sx:-10,sy:-160,sa:-150,tr:-18,hr:-14,hy:-20,ly:-10,ry:-16,jaw:34}],[.32,{sx:64,sy:-50,sa:40,tr:28,hx:28,hy:12,lx:-34,rx:58,jaw:38,fx:14,fs:.4,sq:.7}],[.5,{sx:60,sy:-50,sa:42,tr:24,hx:26,hy:10,lx:-34,rx:58,jaw:26,fx:14,fs:.4}],[.7,{}]],{d:2.4,vy:-680,kb:260,hv:1,el:1,c:.45,rch:200}),
 taladro:A0(1,[.12,.86],[[.12,{sx:-30,sy:-80,sa:0,tr:10}],[.2,{sx:92,sy:-84,sa:0,tr:40,hx:30,hy:6,lx:-60,ly:-14,rx:-30,ry:-10,jaw:38,fx:10,fs:.3}],[.86,{sx:92,sy:-84,sa:0,tr:40,hx:30,hy:6,lx:-60,ly:-14,rx:-30,ry:-10,jaw:38,fx:10,fs:.3}],[1,{}]],{d:.75,multi:.07,kb:120,vy:-90,lunge:560,hv:1,el:1,c:.95,rch:215,keep:1,thr:1}),
 cast:A0(.42,[9,9],[[.12,{fx:20,fy:-60,sx:-50,tr:-10,hr:-6,jaw:4}],[.2,{fx:84,fy:-96,fs:.9,tr:12,hx:8,jaw:36,sx:-54,sa:-150}],[.42,{}]],{c:.3}),
 area:A0(.75,[9,9],[[.16,{hy:14,sq:.6,sx:-30,sy:-60,fx:40,fy:-60}],[.3,{sx:-20,sy:-150,sa:-90,fx:40,fy:-150,hy:-16,ly:-6,ry:-6,hr:-20,jaw:40,sq:-.4}],[.6,{sx:-20,sy:-150,sa:-90,fx:40,fy:-150,hy:-10,hr:-20,jaw:36}],[.75,{}]],{c:.7}),
 arco:A0(.34,[9,9],[[.12,{sx:-20,sy:-86,sa:0,fx:70,fy:-88,fs:.3,tr:-4}],[.2,{sx:-34,sy:-86,sa:0,fx:72,fy:-88,fs:.3,tr:-6,jaw:10}],[.34,{}]],{c:.22}),
};
function poseAt(a,t){let pt=0,pp=a.from;for(const[u,q]of a.def.k){if(t<=u){const f=(t-pt)/(u-pt);return mix(pp,q,f*f*(3-2*f))}pt=u;pp=q}return mix(pp,pp,1)}
/* ---------- progreso ---------- */
const XPK=.2;const need=l=>Math.round(40*Math.pow(l,1.55));
function stats(cd,hid){let w=WEAPONS[cd.w]||WEAPONS.delgada;if(w.id=='cetro'){const n=cd.ge===undefined?gemas():cd.ge;w={...w,F:n*.7|0,M:n,D:n*.6|0,A:n*.6|0}}const pt=PETS[cd.pet]||{fx:{}},s={};for(const k of['F','M','D','A'])s[k]=Math.max(0,cd.at[k]+w[k]+(pt.fx[k]||0));
  s.w=w;s.fx=pt.fx;s.dmg=5+s.F*1.3+cd.lv*.5;s.hp=Math.round((90+cd.lv*6+s.D*12)*(1+Math.min(.3,(cd.li===undefined?libresTot():cd.li)*.0015)));s.mp=40+s.M*6;s.rg=3+s.M*.55;s.sp=285*(1+s.A*.014);s.mg=7+s.M*1.9+cd.lv*.5;s.bow=4+s.A*1.4+cd.lv*.4;s.res=1-Math.min(.4,s.D*.011);return s}
/* ---------- jugador ---------- */
function mkPlayer(i,hid,x,cd=charData(hid),j=null){const H=HERO[hid],s=stats(cd,hid),L=H.look;
  const p={pl:1,i,hid,u:j?j.u:0,nm:j?j.n:'',H,cd,s,el:EL[H.el],look:{...L,weap:s.w.look,scarf:L.cloth&&L.hat=='helm'?L.cloth:null,shield:L.shield||null},x,z:110+i*24,y:0,vx:0,vy:0,vz:0,f:1,hp:s.hp,mp:s.mp,st:'free',t:0,p:pose({}),atk:null,seq:'',buf:null,ph:0,idle:0,land:0,inv:0,pad:pads[i],q:[],tl:0,plu:0,trail:[],item:'arco',big:0,combo:0,ct:0,sc:(L.scale||1)*.72,rcd:0,hang:0,pw:cd.pw||0,tapD:0,tapL:0,tapT:-9,rn:0,ad:1,airN:0,blT:0,fest:null,roll:null,mc:0,bufT:0,seqT:0,eye:'kid',magUsed:0,dj:0,runT:0,xpG:0,goldG:0,bl:0,pet:cd.pet?{id:cd.pet,x:x-60,z:90,y:0,t:0,cd:2}:null};
  return p}
const gx=(k,...a)=>Snd.play(k,...a);
function setHurt(p,st,t){p.st=st;p.t=t;p.atk=null;p.seq='';p.buf=null}
function useItem(p){const k=p.item,it=p.cd.it;
  if(k=='arco'){if(p.y<0||p.atk)return;atkStart(p,'arco');p.atk.shot='arco';return}
  if(!(it[k]>0)){gx('no');fxText(p.x,p.z,p.y-200,'¡No queda!','#fff');return}
  if(k=='pocion'){it[k]--;p.hp=p.s.hp;p.dot=0;gx('item');fxText(p.x,p.z,p.y-210,'¡Mote con huesillo!','#ffd27a')}
  if(k=='completo'){it[k]--;p.big=14;gx('item');fxText(p.x,p.z,p.y-220,'¡COMPLETO!','#8fe04a')}
  if(k=='bomba'){it[k]--;throwBomb(p,p.x+p.f*50,p.z,p.y-110,p.f*330,p.s.mg*2.6+p.s.dmg*2)}}
function throwBomb(src,x,z,y,vx,d,own='p'){g.shots.push({k:'bomba',own,src,x,z,y,vx,vz:0,vy:-330,gr:1100,r:26,d:0,life:4,land(s){boom(src,s.x,s.z,150,d,own)}})}
function boom(src,x,z,r,d,own='p',o={}){gx('boom');g.shake=Math.max(g.shake,12);fxRing(x,z,r,'#ffb84a');for(let i=0;i<12;i++)g.fx.push({k:'puff',x:x+rnd(-r*.5,r*.5),z,y:-rnd(80),vx:rnd(-90,90),vy:-rnd(40,170),l:.6+rnd(.4),m:1,r:rnd(18,40),c:pick(['#ffb84a','#ff7a2a','#5d5a66','#fff0c0'])});
  if(own=='p')for(const e of g.foes)if(Math.abs(e.x-x)<r+e.w0&&Math.abs(e.z-z)<r*.5)hurtF(e,d,{src,kb:260,vy:-520,x,mag:o.mag,fire:1,...o});
  if(own=='f'||o.all)for(const p of g.ps)if(Math.abs(p.x-x)<r&&Math.abs(p.z-z)<r*.45&&p.y>-120)hurtP(p,d,{x,kb:240,vy:-380,...o});
  for(const q of g.props)if(q.k=='roca'&&own=='p'&&Math.abs(q.x-x)<r+50&&Math.abs(q.z-z)<150)breakProp(q)}
function gainXP(p,v){v*=XPK*(p.s.fx.xp||1);p.xpG+=v;const cd=p.cd;cd.xp+=v;while(cd.lv<99&&cd.xp>=need(cd.lv)){cd.xp-=need(cd.lv);cd.lv++;cd.pts+=cd.lv<=20?2:1;const o=p.s.hp;p.s=stats(cd,p.hid);if(g.lk)locoStats(p);p.hp=Math.min(p.s.hp,p.hp+p.s.hp-o+p.s.hp*.25);gx('lvl');fxText(p.x,p.z,p.y-230,'¡NIVEL '+cd.lv+'!','#ffe95a',1.6);fxRing(p.x,p.z,130,'#ffe95a');g.lvlFx=2;gx('yupi');fest(p,'brazo',1.1);const un={3:'Sierra: Golpe, Fuerte, Golpe',5:'Cabezazo: Golpe, Golpe, Fuerte',25:'Taladro: Golpe ×3, Fuerte ×2'}[cd.lv];if(un)toast('Nuevo ataque',un);if(cd.lv>=99)award('nivel99')}}
/* ---------- mascotas ---------- */
function stepPet(p,dt){const q=p.pet,F=p.s.fx,tx=p.x-p.f*72,tz=p.z+14;q.t+=dt;const d=Math.hypot(tx-q.x,tz-q.z);if(!q.go){q.x=lerp(q.x,tx,1-Math.exp(-dt*4));q.z=lerp(q.z,tz,1-Math.exp(-dt*4));q.y=-Math.abs(Math.sin(q.t*(d>30?12:4)))*(d>30?16:5);if(Math.abs(tx-q.x)>6)q.f=sgn(tx-q.x)}
  if(F.magnet||1)for(const k of g.pick){const dd=Math.hypot(k.x-q.x,k.z-q.z);if(F.magnet&&dd<420&&k.y>-30){k.x+=(q.x-k.x)/dd*520*dt;k.z+=(q.z-k.z)/dd*520*dt;if(dd<26)takePick(k,p)}}
  if(F.bite||F.boom){q.cd-=dt;if(q.go){const e=q.go;if(e.hp<=0||e.hid){q.go=null}else{const dx=e.x-q.x,dz=e.z-q.z,l=Math.hypot(dx,dz)||1;q.x+=dx/l*560*dt;q.z+=dz/l*560*dt;q.y=lerp(q.y,e.y-60,.2);q.f=sgn(dx);if(l<30){if(F.boom)boom(p,q.x,q.z,95,p.s.dmg*1.6);else{hurtF(e,p.s.dmg*.5+F.bite,{src:p,kb:120,vy:e.y<0?-250:-120,pet:1});fxText(q.x,q.z,-120,'¡ÑAC!','#fff')}q.go=null;q.cd=F.boom?5:2.6}}}
    else if(q.cd<=0){q.go=g.foes.filter(e=>!e.hid&&!e.inv&&Math.abs(e.x-p.x)<360).sort((a,b)=>a.hp-b.hp)[0]||null;if(!q.go)q.cd=.5}}}
function die(e,o={},sx=e.x){if(e.dead)return;e.hp=0;if(e.boss){e.dead=1;bossDead(e);return}
  e.st='dying';e.t=.9;e.vy=-430;e.y=Math.min(e.y,-1);e.vx=sgn(e.x-sx)*(260+rnd(140));e.frz=0;e.fly=0;fxDust(e.x,e.z,4,160);
  for(let i=0;i<5;i++)colorGota(e.x,e.z,-60);if(e.llave)drop(e.x,e.z,'llavecita');if(g.ac&&g.ac.ing&&rnd()<.62)drop(e.x,e.z,'ingre');if(e.mini){g.fiesta=2;gx('aplauso');for(let i=0;i<10;i++)drop(e.x,e.z,'oro',2+(g.S.i/5|0));drop(e.x,e.z,'empanada')}
  const p=o.src&&o.src.pl?o.src:g.ps[0],F=p.s.fx,n=(rnd()<.6?1:0)+(e.T.coin||0)+(e.w>1?3:0)+(rnd()<.4?1:0);for(let i=0;i<n;i++)drop(e.x,e.z,'oro',1+(g.S.i/7|0)+(rnd()<.12?5:0));
  const lk=F.luck?2:1;if(rnd()<.06*lk||(F.food&&rnd()<.12))drop(e.x,e.z,pick(['sopaipilla','empanada','fruta']));if(rnd()<.012*lk)drop(e.x,e.z,'pocion');if(rnd()<.014*lk)drop(e.x,e.z,'bomba');if(F.treasure&&rnd()<.12)drop(e.x,e.z,'oro',10+g.S.i)}
function drop(x,z,k,v){g.pick.push({k,v,x,z:zc(z+rnd(-14,18)),y:-60,vy:-rnd(200,430),vx:rnd(-120,120),t:0})}
function takePick(k,p){if(k.got)return;k.got=1;const it=p.cd.it,H=p.s.fx.heal||1;if(k.k=='oro'){gx('coin');k.v=Math.max(1,Math.round(k.v*.4*DIFS[g.dif].oro));p.cd.oro+=k.v;p.goldG+=k.v;g.goldFx=.3}
  else if(k.k=='huevo'){const h=Math.round(p.s.hp*.1*H);p.hp=Math.min(p.s.hp,p.hp+h);gx('item');fxNum(p.x,p.z,p.y-200,'+'+h,'#8fe04a',1.3);fxText(p.x,p.z,p.y-230,'¡Huevito fresco!','#ffd27a')}
  else if(['sopaipilla','empanada','fruta'].includes(k.k)){const h=Math.round(p.s.hp*({sopaipilla:.18,empanada:.35,fruta:.12}[k.k])*H);p.hp=Math.min(p.s.hp,p.hp+h);gx('item');fxNum(p.x,p.z,p.y-200,'+'+h,'#8fe04a',1.3);fxText(p.x,p.z,p.y-230,{sopaipilla:'¡Sopaipilla!',empanada:'¡Empanada de pino!',fruta:'¡Fruta!'}[k.k],'#ffd27a')}
  else if(ITEMS[k.k]){if((it[k.k]||0)<ITEMS[k.k].max)it[k.k]=(it[k.k]||0)+1;gx('item');fxText(p.x,p.z,p.y-215,ITEMS[k.k].n,'#fff')}
  else if(k.k=='fuerza')tomaFuerza(k,p);
  else if(k.k=='ingre'){gx('plop');if(g.ac&&g.ac.ing){g.ac.n++;fxText(p.x,p.z,p.y-200,pick(['¡Cebolla!','¡Zapallo!','¡Choclo!','¡Papa!','¡Cilantro!','¡Longaniza!']),'#ffd27a',.8)}}
  else if(k.k=='llavecita'){gx('lvl');if(g.ac)g.ac.ll=1;fxText(p.x,p.z,p.y-215,'¡La llave!','#ffe95a',1.2)}
  else if(k.k=='arma'){const w=WEAPONS[k.v],nw=!save.weaps[k.v];save.weaps[k.v]=1;if(nw)(save.nw=save.nw||{})[k.v]=1;RED.marca('weaps',k.v);gx('lvl');toast(nw?'¡Arma nueva! '+w.n:'Ya la tenías',nw?w.lv>p.cd.lv?'Guardada en Mi Perfil. Pide nivel '+w.lv:'Guardada en Mi Perfil, Armas':w.n);}
  else if(k.k=='mascota'){save.pets[k.v]=1;RED.marca('pets',k.v);gx('lvl');toast('¡Mascota nueva!',PETS[k.v].n+': '+PETS[k.v].d);if(!p.cd.pet){p.cd.pet=k.v;p.pet={id:k.v,x:p.x,z:p.z,y:0,t:0,cd:2};p.s=stats(p.cd,p.hid)}if(Object.keys(PETS).every(n=>save.pets[n]))award('mascotas')}}
const near=(e)=>{if(g.aliado&&!e.boss&&(e.al===undefined?e.al=rnd()<.5:e.al))return g.aliado;let b=null,bd=1e9;for(const p of g.ps)if(p.st!='dead'){const d=Math.abs(p.x-e.x)+Math.abs(p.z-e.z)*1.5;if(d<bd){bd=d;b=p}}return b||g.ps[0]};
/* Dibujos en caché. Cada pose se dibuja una vez, a la resolución exacta de la pantalla, y se recorta a su tamaño real:
   ocupa menos memoria y al celular le cuesta mucho menos pintarla que volver a trazar todas sus piezas. */
const SPR={m:new Map(),px:0,get(k){const s=this.m.get(k);if(s){this.m.delete(k);this.m.set(k,s)}return s},clear(){this.m.clear();this.px=0},get size(){return this.m.size},
 set(k,s){this.m.set(k,s);this.px+=s.n;for(const[q,v]of this.m){if(this.px<24e6*clamp(PX*PX/2.56,1,3.6)||q==k)break;this.m.delete(q);this.px-=v.n}}};
const MED={s:null,k:.14};
/* recorta: caja [x,y,ancho,alto] donde podría caer el dibujo; f lo pinta con el origen en 0,0; q es la escala final */
function estampa(k,x,y,w,h,q,f){let s=SPR.get(k);if(s)return s;const m=MED.k;if(!MED.s){MED.s=document.createElement('canvas');MED.s.width=112;MED.s.height=112;MED.x=MED.s.getContext('2d',{willReadFrequently:true})}
 const X=MED.x,mw=Math.min(112,Math.ceil(w*m)),mh=Math.min(112,Math.ceil(h*m));X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,112,112);X.save();X.scale(m,m);X.translate(-x,-y);f(X);X.restore();
 const d=new Uint32Array(X.getImageData(0,0,mw,mh).data.buffer);let a=mw,b=mh,c1=-1,d1=-1;for(let v=0,i=0;v<mh;v++)for(let u=0;u<mw;u++,i++)if(d[i]>>>24){if(u<a)a=u;if(u>c1)c1=u;if(v<b)b=v;d1=v}
 if(c1<0){a=b=0;c1=d1=0}const x0=x+(a-1)/m,y0=y+(b-1)/m,cw=Math.ceil((c1-a+3)/m*q),ch=Math.ceil((d1-b+3)/m*q),o=lienzo(cw,ch),Y=o.getContext('2d');Y.scale(q,q);Y.translate(-x0,-y0);f(Y);
 s={c:foto(o),x:x0,y:y0,w:cw/q,h:ch/q,n:cw*ch};SPR.set(k,s);return s}
const pinta=(X,s)=>X.drawImage(s.c,s.x,s.y,s.w,s.h);
const IDL=new WeakMap();let idl=0;const idLook=l=>{let k=IDL.get(l);if(!k)IDL.set(l,k='L'+(++idl));return k};
/* personaje con esqueleto; e es el tamaño con que se verá */
const sprite=(id,look,key,po,t,e)=>estampa(id+key+'@'+Math.round(e*20),-330,-330,660,440,PX*Math.min(1.5,e),X=>rig(X,look,po,t||0));
/* si faltan varias poses en el mismo cuadro, se reparten en los siguientes: el enemigo mantiene la anterior un instante */
let cupo=0;
function posea(e,id,look,key,po,t,sc){const K=id+key+'@'+Math.round(sc*20);let s=SPR.get(K);if(!s){if(e.spr&&cupo<=0&&SPR.m.get(e.sprK)===e.spr)return e.spr;cupo--;s=sprite(id,look,key,po,t,sc)}e.spr=s;e.sprK=K;return s}
/* ---------- efectos ---------- */
const fxDust=(x,z,n,sp)=>{for(let i=0;i<n;i++)g.fx.push({k:'puff',x:x+rnd(-12,12),z,y:-3,vx:rnd(-sp,sp)*.5,vy:-rnd(20,80),l:rnd(.3,.6),m:.6,r:rnd(9,20),c:g.S.wat||g.raft?'#d8f6ff':bgT&&bgT.part=='nieve'?'#fff':'#f3d9a6'})};
const fxSpark=(x,z,y,c,n)=>{for(let i=0;i<n;i++){const a=rnd(7),s=rnd(140,430);g.fx.push({k:'spk',x,z,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.14,.3),m:.3,r:rnd(4,9),c})}if(n>3)g.fx.push({k:'star',x,z,y,vx:0,vy:0,l:.12,m:.12,r:n>7?64:42,c})};
const fxRing=(x,z,r,c)=>g.fx.push({k:'ring',x,z:z+1,y:0,vx:0,vy:0,l:.36,m:.36,r,c});
const fxText=(x,z,y,s,c,l=.9)=>g.fx.push({k:'txt',x,z:z+300,oz:z,y,vx:0,vy:-46,l,m:l,s,c});
const fxNum=(x,z,y,s,c,r=1)=>{if(g.fx.length<170)g.fx.push({k:'num',x,z:z+300,oz:z,y,vx:rnd(-50,50),vy:-190,l:.62,m:.62,s:''+s,c,r})};
const fxBolt=(x,z,c)=>{const p=[];for(let i=0;i<8;i++)p.push([x+rnd(-24,24)*(i<7),z-470+i*67]);p[7]=[x,z];g.fx.push({k:'bolt',x,z:z+2,y:0,vx:0,vy:0,l:.2,m:.2,p,c})};
const toast=(a,b)=>{RED.anota('t',a,b);Game.toasts.push({a,b,t:0})};
/* ---------- objetos del escenario ---------- */
function breakProp(q){if(q.broken)return;q.broken=1;gx('boom');g.shake=6;for(let i=0;i<10;i++)g.fx.push({k:'bit',x:q.x+rnd(-30,30),z:q.z+2,y:-rnd(70),vx:rnd(-260,260),vy:-rnd(150,420),l:rnd(.5,.9),m:.9,r:rnd(5,11),c:q.k=='roca'?'#9fb0ab':q.k=='x'?'#8c5a3c':'#66b344'});loot(q)}
function loot(q){const v=q.v;if(!v){for(let i=0;i<4;i++)drop(q.x,q.z+40,'oro',2+(g.S.i/5|0));if(rnd()<.5)drop(q.x,q.z+40,'sopaipilla');return}
  if(v.startsWith('pet:'))drop(q.x,q.z+40,'mascota',v.slice(4));else drop(q.x,q.z+40,'arma',v)}
function hitProp(q,p,D0){if(q.golpe){q.golpe(q,p,D0);return}if(q.k=='npc'){golpeVecino(q,p,D0);return}
  if(q.k=='roca'){gx('block');if(!q.said){q.said=1;fxText(q.x,q.z,-150,'Dura como suegra. ¿Y una bomba?','#fff',1.6)}return}
  if(q.k=='x'){if(!D0.hv){fxText(q.x,q.z,-60,'Golpe Fuerte para cavar','#fff',.8);return}q.hp-=p.s.fx.dig?9:1;gx('dig');fxDust(q.x,q.z,7,240);if(q.hp<=0){breakProp(q);save.digs=(save.digs||0)+1;if(save.digs>=10)award('tesoros')}return}
  q.hp--;q.sh=.3;gx('hit');if(q.hp<=0)breakProp(q)}
/* ---------- armado de la etapa ---------- */
/* en Difícil el castigo se suaviza hacia el final, donde los jefes ya pegan muy fuerte solos */
function ponDif(){const i=g.ins?3:save.opt.dif,d=DIFS[i];g.dif=i;g.mn=i==1?d.mn*(1-g.S.i/40):i==2?1-g.S.i*.01:d.mn;/* en Difícil, quien llega con mucho nivel de ventaja encuentra enemigos más duros */const nv=Math.max(...(g.ps.length?g.ps.map(p=>p.cd.lv):[charData(Game.hid).lv])),ex=i>1&&!g.S.arena?clamp(nv-3-g.S.i*2.6,0,40):0;g.dm=(i==2?d.dm-g.S.i*.084:i==1?d.dm-g.S.i*.009:d.dm)*(1+ex*.05);g.hpm=(i==2?d.hp-g.S.i*.006:d.hp)*(RED.rol?1+.3*(RED.jug.length-1):1);g.cdm=d.cd+(i==2?g.S.i*.007:i==1?g.S.i*.0045:0);g.maxAtt=Math.max(2,3+(g.S.i>3)+(g.S.i>12)+(g.S.i>24)+(i==2&&g.S.i>24?1:d.at));g.dmin=Math.min(g.dmin===undefined?9:g.dmin,i)}
function startStage(S,opt={}){SPR.clear();const R=rng(S.i*97+13);
  g={S,ins:!!opt.ins,ps:[],foes:[],shots:[],fx:[],eff:[],pick:[],props:[],lat:[],cam:0,scroll:0,shake:0,stop:0,att:0,maxAtt:3+(S.i>3)+(S.i>12)+(S.i>24),zr:[30,222],t:0,w:0,waves:[],lock:null,phase:'go',boss:null,cut:0,won:0,over:0,noAtk:true,usedMag:0,hits0:0,last:null,lastT:0,dir:1,opt,time:0,
    later(t,f){this.lat.push({t,f})}};{const k=charData(opt.ids?opt.ids[0]:Game.hid).ck;if(opt.parte&&k&&k.i==S.i&&!S.cu)g.dmin=k.d===undefined?1:k.d}ponDif();
  buildBg(S.th);if(opt.jug)opt.jug.forEach((j,k)=>g.ps.push(mkPlayer(j.i,j.h,170-k*50,j.cd,j)));else (opt.ids||[Game.hid]).forEach((h,i)=>g.ps.push(mkPlayer(i,h,170-i*50)));
  if(S.arena){g.len=W;g.waves=S.arena.w.map(w=>({x:0,l:w}));g.end=0}
  else if(0){g.len=W;g.auto=S.mode=='run'?'run':S.mode=='raft'?'raft':null;g.dur=S.mode=='arena'?0:52;if(S.mode!='run'){g.raft=1;g.zr=[46,200]}g.ob=2;g.sp=5;g.hit=0}
  else{g.S0=S;g.parte0=opt.parte||0;for(const p of g.ps)p.hp=p.s.hp;cargaParte(g.parte0);Game.mode='play';Game.paused=false;const Q=g.Q;fxBanner(S.n,(g.parte0?'Parte '+(g.parte0+1)+' · ':'')+Q.n);return}
  g.bosses=[S.boss,S.boss2].filter(Boolean);Snd.music(S.i>=33?'misterio':['cueca','cueca','batalla','cumbia','misterio','cueca','misterio','hielo','final'][S.w-1]);Game.mode='play';Game.paused=false;fxBanner(S.arena?S.arena.n:S.n,S.arena?'Aguanta 4 rondas':'Mundo '+S.w+' · '+WORLDS[S.w]);}
const fxBanner=(a,b)=>{RED.anota('b',a,b);Game.banner={a,b,t:0}};
function spawnWave(l){const list=[];for(let i=0;i<l.length;i++)if(typeof l[i+1]=='number'){for(let k=0;k<l[i+1];k++)list.push(l[i]);i++}else list.push(l[i]);const a=list.slice(0,Math.ceil(list.length*.6)),b=list.slice(a.length);const put=(L,o)=>L.forEach((t,i)=>{const s=(i+o)%3==2?-1:1;mkFoe(t,s>0?g.cam+W+60+i*46:g.cam-60-i*46,rz())});put(a,0);g.res=b}
function pasaFx(dt){for(const b of g.fx){b.l-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.k=='num')b.vy+=420*dt;if(b.k=='bit')b.vy+=1200*dt;if(b.k=='hoja'){b.vy+=330*dt;b.vx*=1-2*dt}if(b.k=='puff')b.vx*=1-3*dt}g.fx=g.fx.filter(b=>b.l>0);}
function stepWorld(dt){
  if(g.stop>0){g.stop-=dt;return}if(g.lk)stepLoco(dt);if(g.cu)stepCuento(dt);
  g.time+=dt;if(g.slow>0){g.slow-=dt;dt*=.35}g.t+=dt;g.lvlFx=Math.max(0,(g.lvlFx||0)-dt);g.ay=Math.max(0,(g.ay||0)-dt);g.shake*=Math.exp(-dt*11);g.lastT-=dt;if(g.cut>0)g.cut-=dt;
  for(const l of g.lat)l.t-=dt;const due=g.lat.filter(l=>l.t<=0);g.lat=g.lat.filter(l=>l.t>0);for(const l of due)l.f();
  saltaEntrada();g.att=0;for(const e of g.foes)if(ATACA.has(e.st))g.att++;patota(dt);
  for(const p of g.ps)stepPlayer(p,dt);for(const e of [...g.foes])stepFoe(e,dt);g.foes=g.foes.filter(e=>!e.gone);
  for(const o of g.eff){o.t+=dt;o.upd&&o.upd(o,dt)}g.eff=g.eff.filter(o=>o.t<o.life);
  stepShots(dt);
  for(const k of g.pick){k.t+=dt;if(k.y<0||k.vy<0){k.vy+=1300*dt;k.y+=k.vy*dt;k.x+=k.vx*dt;if(k.y>=0){k.y=0;k.vy=k.vy>240?-k.vy*.4:0}}k.x=clamp(k.x,g.cam+30,g.cam+W-30);if(k.t>.35)for(const p of g.ps)if(p.st!='dead'&&Math.abs(p.x-k.x)<50&&Math.abs(p.z-k.z)<34&&p.y>-90&&(k.k!='fuerza'||!p.fz))takePick(k,p)}g.pick=g.pick.filter(k=>!k.got&&(k.t<14||['arma','llavecita','ingre'].includes(k.k)||k.k=='mascota'));
  pasaFx(dt);
  if(g.fiesta>0)g.fiesta-=dt;for(const q of g.props){if(q.sh>0)q.sh-=dt;if(q.ald)stepAld(q,dt);if(q.k=='npc'){q.ouch-=dt;if(q.y<0){q.vy+=1700*dt;q.y=Math.min(0,q.y+q.vy*dt)}}}stepVida(dt);stepEntrada(dt);stepPlat(dt);stepFz(dt);stepEstrago(dt);
  if(g.tips&&g.tips.length&&g.t>g.tips[0][0])fxBanner('',g.tips.shift()[1]);
  director(dt);
  // cámara
  const al=g.ps.filter(p=>p.st!='dead'),mx=(al.length?al:g.ps).reduce((s,p)=>s+p.x+p.f*30+p.vx*.16,0)/(al.length||g.ps.length);if(!g.S.mode&&!g.S.arena){for(const p of g.ps)if(g.cl.includes('v')&&p.y==0&&!p.roll)p.empX=-46;let c0=mx-W*.45;c0=Math.max(c0,g.minCam||0);c0=Math.min(c0,g.lock!==null?g.lock:g.len-W);g.cam=lerp(g.cam,Math.max(0,c0),1-Math.exp(-dt*7))}
  if(g.auto)g.scroll+=dt*(g.auto=='run'?430:220);
  if(!g.over&&!g.won&&g.ps.every(p=>p.st=='dead')){g.over=1;g.later(2,()=>{Game.lose()})}}
function director(dt){const S=g.S;if(g.won||g.over)return;const alive=g.foes.filter(e=>e.hp>0&&!e.free).length;
  if(g.plat&&g.dur>0)return;
  if(g.auto&&g.dur>0){g.dur-=dt;g.cfT=W*(1-g.dur/62);g.ob-=dt;g.sp-=dt;if(g.ob<=0){g.ob=rnd(.95,1.7);const z=g.ps[0].z+rnd(-20,20),k=S.ob=='roca'?'pez':S.ob;g.shots.push({k,own:'f',src:null,x:g.cam+W+60,z:zc(z),y:k=='pez'?-10:0,vx:k=='barril'?-600:k=='pez'?-520:-430,vz:0,vy:k=='pez'?-520:0,gr:k=='pez'?900:0,r:34,d:7+S.i,life:5,ob:1,vyk:-260,bnc:k=='pez'||k=='barril'?1:0})}
    if(g.sp<=0&&g.dur>6){g.sp=7.5;const n=Math.min(4,2+(S.i/8|0));for(let i=0;i<n;i++)mkFoe(mezcla(1)[0],i%2?g.cam+W+80+i*30:g.cam-80,rz())}return}
  if(!S.arena){dirParte(dt);return}
  if(1){
    if(g.lock===null){const w=g.waves[g.w];if(w){const lead=Math.max(...g.ps.map(p=>p.x));if(S.arena||lead>w.x){g.lock=S.arena?0:Math.max(g.minCam||0,w.x-W*.5);g.minCam=g.lock;spawnWave(w.l);g.w++;if(S.arena&&!g.lk)fxBanner('Ronda '+g.w,'')}return}}
    else{if(alive<=1&&g.res&&g.res.length){const r=g.res;g.res=null;r.forEach((t,i)=>mkFoe(t,i%2?g.cam-70-i*40:g.cam+W+70+i*40,rz()))}else if(alive==0&&!(g.res&&g.res.length)&&!g.boss){g.lock=null;if(!S.arena){g.goT=2.4;gx('ok')}}return}}
  if(alive>0||g.boss)return;
  if(g.bosses.length){const lead=Math.max(...g.ps.map(p=>p.x));if(!S.mode&&!S.arena&&!g.b1&&lead<g.len-W*.75)return;g.b1=1;if(!S.mode&&!S.arena){g.lock=g.len-W;g.minCam=g.cam;if(g.cam<g.len-W-6)return}spawnBoss(g.bosses.shift());return}
  if(!S.mode&&!S.arena&&!S.boss){const lead=Math.max(...g.ps.map(p=>p.x));if(lead<g.len-150)return}
  win()}
function win(){if(g.won)return;g.won=1;gx('aplauso');gx('yupi');g.cfT=g.len+W;Snd.music(null);gx('win');for(const p of g.ps){p.inv=9;if(p.st!='dead')p.st='free'}if(([1,3,16,20,33].includes(g.S.i)||g.S.cu)&&!g.S.arena){const p=g.ps.find(p=>p.st!='dead')||g.ps[0];g.props.push({k:'bandera',x:clamp(p.x+p.f*70,g.cam+80,g.cam+W-80),z:p.z-6,t0:g.t+.35})}fxBanner('¡BACÁN!',g.lk?'Página ordenada':g.S.cu?'Fin del cuento':g.S.arena?'Ganaste la arena':'Etapa superada');g.later(2.8,()=>Game.stageDone())}
function stepShots(dt){for(const s of g.shots){s.life-=dt;s.vy+=(s.gr||0)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=(s.vz||0)*dt;s.t=(s.t||0)+dt;if(s.upd)s.upd(s,dt);
    if(s.home){const p=near(s);s.vx=lerp(s.vx,sgn(p.x-s.x)*(s.hv||230),dt*1.5);s.z=lerp(s.z,p.z,dt*1.4);s.y=lerp(s.y,p.y-80,dt*2)}
    if(s.y>=0&&(s.gr||s.fall)){if(s.bnc){s.y=0;s.vy=-Math.abs(s.vy)*(s.k=='pez'?1:.8)}else{s.y=0;s.life=0;if(s.land)s.land(s);else fxDust(s.x,s.z,2,90);continue}}
    if(s.own=='p'){for(const e of g.foes){if(e.hp<=0||e.hid||(s.hs&&s.hs.has(e)))continue;if(Math.abs(e.x-s.x)<s.r+e.w0&&Math.abs(e.z-s.z)<(s.zrp||(e.boss?62:38))&&s.y>e.y-e.h-20&&s.y<e.y+24){if(s.k=='bomba'||s.imp){s.life=0;s.land(s);break}hurtF(e,s.d,{src:s.src,mag:s.mag,st:s.st,kb:s.kb||100,vy:s.vy0||(e.y<0?-220:0),x:s.x-s.vx*.05,auto:s.back});if(s.pierce){(s.hs=s.hs||new Set()).add(e)}else{s.life=0;break}}}}
    else if(s.own!='x')for(const p of g.ps){if(p.st=='dead'||(s.hs&&s.hs.has(p)))continue;if(Math.abs(p.x-s.x)<s.r+20&&Math.abs(p.z-s.z)<(s.zr||26)&&s.y>p.y-(s.ob&&!s.bnc?60:165)&&s.y<p.y+30){if(p.inv>0)continue;const h=hurtP(p,s.d,{x:s.x,st:s.st,kb:s.kb||150,vy:s.ob?-360:s.vyk||0,unb:s.ob||s.unb});if(s.ob){(s.hs=s.hs||new Set()).add(p);g.hit++}else if(!s.pierce){s.life=0}else(s.hs=s.hs||new Set()).add(p);break}}
    if(s.x<g.cam-200||s.x>g.cam+W+300)s.life=0}
  g.shots=g.shots.filter(s=>s.life>0)}
