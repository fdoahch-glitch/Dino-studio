'use strict';
/* Combate del jugador: caminar, correr, voltereta, combos en tierra y aire, contra y festejos.
   Las ideas de malabar, contraataque y ritmo de ataque vienen de estudiar OpenBOR (ver licencias/CODIGO.md); el código es propio. */
Object.assign(ATK,{
 air2:A0(.32,[.05,.17],[[.05,{sx:40,sy:-50,sa:70,tr:18,lx:-26,ly:-20,rx:30,ry:-24,jaw:8,...G4}],[.16,{sx:52,sy:-150,sa:-70,tr:-10,hr:-10,hx:18,lx:-34,ly:-8,rx:26,ry:-34,jaw:34,...G4}],[.32,{lx:-20,ly:-10,rx:24,ry:-14}]],{d:1.05,vy:-250,c:.17,air:1}),
 air3:A0(.38,[.07,.24],[[.07,{sx:-50,sy:-84,sa:-10,tr:-14,lx:-20,ly:-26,rx:20,ry:-30}],[.18,{sx:90,sy:-86,sa:0,tr:26,hx:28,lx:-54,ly:-24,rx:34,ry:-20,jaw:36,...G4}],[.38,{lx:-20,ly:-10,rx:24,ry:-14}]],{d:1.25,vy:-300,kb:60,c:.22,air:1,rch:200,thr:1}),
 remate:A0(.44,[.12,.26],[[.11,{sx:-14,sy:-160,sa:-210,tr:-26,hr:-18,lx:-28,ly:-30,rx:28,ry:-36,jaw:14}],[.22,{sx:64,sy:-40,sa:80,tr:36,hr:12,hx:22,lx:-40,ly:-22,rx:30,ry:-12,jaw:40,fx:14,fs:.4}],[.44,{lx:-20,ly:-10,rx:24,ry:-14}]],{d:2.2,vy:1150,kb:170,hv:1,air:1,c:.3,spike:1}),
 barrida:A0(.46,[.04,.3],[[.06,{hy:26,tr:-34,hx:-10,sx:-50,sy:-60,sa:-160,lx:-26,rx:60,ry:-6,ra:-40,jaw:20}],[.3,{hy:28,tr:-38,hx:-12,sx:-54,sy:-64,sa:-160,lx:-26,rx:76,ry:-4,ra:-50,jaw:26}],[.46,{}]],{d:1.3,vy:-470,kb:120,lunge:680,rch:130,hv:1,c:.3,nt:1}),
 festin:A0(.8,[9,9],[[.14,{hy:20,sq:.7,sx:-30,sy:-60,fx:40,fy:-60,jaw:2}],[.4,{sx:-20,sy:-160,sa:-90,fx:46,fy:-160,hy:-18,ly:-8,ry:-8,hr:-18,jaw:42,sq:-.5}],[.8,{sx:-20,sy:-150,sa:-90,fx:46,fy:-150,hy:-8,jaw:36}]],{c:.75,keep:1}),
});
ATK.gancho.up=ATK.h2.up=1;
const MOVES={L:'l1',LL:'l2',LLL:'l3',H:'h',HH:'h2',LH:'gancho',LHL:'sierra',LLH:'cabeza',LLLH:'infus',LLLHH:'taladro'};
/* niveles bajos: el combate entretiene desde el primer minuto */
const MLV={gancho:1,sierra:3,run:1,spin:1,cabeza:5,taladro:25};
const gem=n=>gemas()>=n;
function slowmo(t){g.slow=Math.max(g.slow||0,t)}
function fest(p,k,t=1.5){if(p&&p.st=='free'&&!(p.fest&&p.fest.t>.3))p.fest={k,t,t0:t}}
function addPw(p,v){p.pw=Math.min(100,p.pw+v*(g.lk?locoPw():1)*(gem(9)?1.6:1)*(gem(7)?1.25:1))}
function hurtP(p,d,o={}){if(p.ally)return hurtAliado(p,d);if(RED.rol)d*=RED.alivio(p);
  if(p.st=='dead'||p.inv>0||g.over||g.cut>0)return false;
  if(p.roll){if(!p.roll.pf){p.roll.pf=1;addPw(p,12);p.mp=Math.min(p.s.mp,p.mp+6);slowmo(.3);gx('magic');fxText(p.x,p.z,p.y-190,pick(['¡Olé!','¡Ni me tocas!','¡Uy, casi!']),'#9af0ff');fxRing(p.x,p.z,80,'#9af0ff')}return false}
  if(g.lk&&locoDuele(p,o))return false;
  const sx=o.x===undefined?p.x+p.f:o.x,face=sgn(sx-p.x)==p.f||Math.abs(sx-p.x)<14;
  if(p.block&&face&&!o.unb){
    if(p.blT<.17){gx('block');gx('gong');addPw(p,18);slowmo(.38);g.shake=8;fxText(p.x,p.z,p.y-200,'¡CONTRA!','#ffe95a',1);fxRing(p.x+p.f*40,p.z,150,'#ffe95a');for(const e of g.foes)if(!e.boss&&(e.x-p.x)*p.f>-30&&Math.abs(e.x-p.x)<(gem(4)?340:170)&&Math.abs(e.z-p.z)<80){e.stn=1.4;e.st='hurt';e.t=.2;if(gem(4))hurtF(e,p.s.dmg*1.6,{src:p,vy:-420,kb:260,hv:1})}p.inv=.35;return false}
    gx('block');fxSpark(p.x+p.f*50,p.z,p.y-90,'#fff',6);p.vx=-p.f*(o.kb||120)*.6;p.bt=.2;if(o.st=='gaze')return false;d*=.04;p.hp=Math.max(1,p.hp-d);return false}
  if(p.mon)return montaGolpe(p,sx);
  if(o.st=='gaze'){if(!face)return false;o={...o,st:'pet'}}
  d=Math.max(1,Math.round(d*p.s.res*(p.big>0||p.don&&p.don.k=='lana'?.5:1)*g.dm*rnd(.9,1.1)));p.hp-=d;gx('hurt');vibra(p.i,.65,150);fxNum(p.x,p.z,p.y-170,d,'#ff6a5a');fxSpark(p.x,p.z,p.y-80,'#ffb0a0',5);g.shake=Math.max(g.shake,5);p.combo=0;p.grab=null;p.fest=null;addPw(p,3);g.ay=.8;
  const kf=sgn(p.x-sx);
  if(p.hp<=0&&!sieteVidas(p)&&!(g.lk&&locoHuevo(p))){p.hp=0;p.st='dead';p.vy=-420;p.y-=1;p.vx=kf*240;p.atk=null;p.rev=0;gx('die');fxText(p.x,p.z,p.y-200,pick(['¡CHUTA!','¡ME CAIGO!','¡NOOO!']),'#ff6a5a');burla(p);return true}
  if((o.st=='frz'&&p.y==0&&!p.s.fx.warm&&!(g.t<p.nofrz))||o.st=='pet'){if(o.st=='frz')p.nofrz=g.t+5;setHurt(p,o.st,o.st=='pet'?1.8:.85);p.vx=0;gx('ice');return true}
  if(p.big>0||(p.atk&&p.atk.def.keep))return true;
  if(o.vy||p.y<0){setHurt(p,'fly',9);p.vy=o.vy||-300;p.y=Math.min(p.y,-1);p.vx=kf*(o.kb||220);burla(p)}
  else{setHurt(p,o.st=='stn'?'stn':'hurt',o.st=='stn'?.75:.22);p.vx=kf*(o.kb||160);if(o.st!='stn')p.inv=.18}
  if(o.st=='psn'){p.dot=4;p.dotD=Math.max(1,d*.12)}if(o.st=='brn'){p.dot=2.5;p.dotD=Math.max(1,d*.16)}
  return true}
/* los enemigos se ríen cuando te caes */
function burla(p){let n=0;for(const e of g.foes)if(!e.boss&&e.st=='walk'&&Math.abs(e.x-p.x)<460&&n<3&&rnd()<.7){e.lol=rnd(.7,1.2);n++}if(n&&rnd()<.6)gx('risa')}
function objetivo(p,R=250){const wx=Math.abs(p.pad.x)>.35?sgn(p.pad.x):0;let b=null,bd=1e9;for(const e of g.foes){if(e.hp<=0||e.hid)continue;const dx=e.x-p.x,az=Math.abs(e.z-p.z),ax=Math.abs(dx)-e.w0;if(ax>R||az>84||(e.y<-170&&p.y==0))continue;if(wx&&sgn(dx)!=wx&&ax>30)continue;const s=ax+az*1.3+(sgn(dx)==p.f?0:70);if(s<bd){bd=s;b=e}}return b}
function atkStart(p,n,seq){const def=ATK[n];p.atk={n,def,t:0,from:p.p,hs:new Map(),fired:0};p.trail=[];p.idle=0;p.fest=null;p.seq=seq||'';if(def.on[0]<9){g.noAtk=false;const e=objetivo(p,def.air?170:def.lunge?120:230);if(e){if(Math.abs(e.x-p.x)>14)p.f=sgn(e.x-p.x);p.atk.tg=e}}gx(def.hv?'swing2':'swing')}
function resolveMove(p,seq){const lv=p.cd.lv;let n=MOVES[seq];if(!n)return null;
  if(n=='sierra'&&lv<MLV.sierra)n=null;if(n=='cabeza'&&lv<MLV.cabeza)n='gancho';if(n=='infus'){if(p.mp<14)n='gancho';else p.mp-=14}if(n=='taladro'){if(lv<MLV.taladro||p.mp<25)n='h2';else p.mp-=25}return n}
function voltereta(p,mx,my){if(p.rcd>0||p.grab||(p.atk&&p.atk.def.keep))return;let dx=Math.abs(mx)>.3?sgn(mx):0;const dy=Math.abs(my)>.35?sgn(my):0;if(!dx&&!dy)dx=p.f;const air=p.y<0;if(air){if(p.ad<=0)return;p.ad--;p.vy=-190}
  if(dx)p.f=dx;p.roll={t:0,len:air?.27:.36,dx,dy:dy*(dx?.75:1),air,hs:new Set()};p.atk=null;p.buf=null;p.seq='';p.block=0;p.fest=null;p.rcd=air?.3:.44;gx('swing2');if(!air)fxDust(p.x,p.z,7,240)}
function magic(p,k){const C0={area:22,proj:10,jump:8}[k];if(p.mp<C0){gx('no');fxText(p.x,p.z,p.y-195,'Falta magia','#9ad0ff');return}
  if(k=='jump'){if(p.atk&&!p.atk.def.air)return;p.mp-=C0;p.atk=null;p.vy=-940*(p.s.fx.jump?1.12:1);p.y=Math.min(p.y,-1);p.dj=1;p.ad=1+gem(2);g.usedMag=1;gx('magic');fxRing(p.x,p.z,170,p.el.c[0]);
    for(let i=0;i<18;i++)g.fx.push({k:'puff',x:p.x+rnd(-50,50),z:p.z,y:p.y-rnd(30),vx:rnd(-280,280),vy:-rnd(20,160),l:.5,m:.5,r:rnd(10,28),c:p.el.c[i%2]});for(const e of g.foes)if(Math.abs(e.x-p.x)<170+e.w0&&Math.abs(e.z-p.z)<76&&e.y>-160)hurtF(e,p.s.mg*1.2,{src:p,mag:1,st:p.el.s,vy:-760,kb:40});return}
  if(p.y<0&&k=='area')return;p.mp-=C0;g.usedMag=1;atkStart(p,k=='area'?'area':'cast');p.atk.shot=k}
function stepPlayer(p,dt){if(enBrazos(p,dt))return;
  const P0=p.pad,q=P0.q;p.idleT=time;p.inv=Math.max(0,p.inv-dt);p.ct-=dt;if(p.ct<=0)p.combo=0;p.bt=Math.max(0,(p.bt||0)-dt);p.rcd=Math.max(0,p.rcd-dt);p.hang=Math.max(0,p.hang-dt);if(p.fest&&(p.fest.t-=dt)<=0)p.fest=null;
  p.mp=Math.min(p.s.mp,p.mp+p.s.rg*dt);if(p.st!='dead')addPw(p,dt*1.2);if(p.big>0)p.big-=dt;p.bl=time%3.4<.1?1:0;if(p.s.fx.regen&&p.hp>0&&p.st!='dead')p.hp=Math.min(p.s.hp,p.hp+p.s.fx.regen*dt*(1+p.cd.lv*.03));
  if(p.dot>0){const a=Math.floor(p.dot*2);p.dot-=dt;if(Math.floor(p.dot*2)!=a&&p.hp>1){p.hp=Math.max(1,p.hp-p.dotD*g.dm*.2-1);g.fx.push({k:'puff',x:p.x+rnd(-20,20),z:p.z,y:p.y-100,vx:0,vy:-60,l:.4,m:.4,r:9,c:'#8fe04a'})}}
  const free=p.st=='free',cut=g.cut>0;let mx=P0.x,my=P0.y;if(cut)mx=my=0;
  // correr: doble toque hacia el mismo lado, botón de correr o palanca táctil a fondo
  const dr=Math.abs(mx)>.55?sgn(mx):0;if(dr!=p.tapD){if(dr){if(dr==p.tapL&&g.t-p.tapT<.3)p.rn=1;p.tapL=dr;p.tapT=g.t}p.tapD=dr}if(!dr&&Math.abs(my)<.4)p.rn=0;
  const run=(p.rn||P0.V)&&!p.block;
  if(P0.S&&free&&p.y==0&&!P0.M&&!p.roll&&!cut&&p.atk&&p.atk.t>p.atk.def.on[1]&&!p.atk.def.keep)p.atk=null;
  p.block=free&&!cut&&P0.S&&p.y==0&&!p.atk&&!P0.M&&!p.roll;p.blT=p.block?p.blT+dt:0;
  if(P0.M){p.mT=(p.mT||0)+dt}else if(p.mT){if(p.mT<.3&&!p.magUsed&&free&&!cut&&(!p.atk||p.atk.t>=p.atk.def.c)&&!p.roll)magic(p,'proj');p.mT=0;p.magUsed=0}
  /* si a quien te agarró lo pararon (tu mascota, un barril, un amigo), te suelta: antes te quedabas pegado */if(p.grab&&(p.grab.st!='grab'||p.grab.hp<=0||p.grab.gone)){p.grab=null;p.wig=0}
  while(q.length){const k=q.shift();if(cut)continue;if(k=='Z'||p.car&&(k=='L'||k=='H')||k=='L'&&p.block){zona(p);continue}if(p.vol||p.cae||p.bala){if(p.vol&&'LHJ'.includes(k))picada(p);continue}
    if(k=='N'){const ks=['arco',...['pocion','bomba','completo'].filter(n=>p.cd.it[n]>0)];p.item=ks[(ks.indexOf(p.item)+1)%ks.length];gx('ui');continue}
    if(k=='I'&&free&&!p.roll){useItem(p);continue}
    if(k=='T'&&free&&p.y==0&&!p.atk){p.fest=null;fest(p,pick(['baile','brazo','risa']),1.8);gx('yupi');continue}
    if(p.lleva&&(k=='L'||k=='H')&&free){lanza(p);continue}
    if(p.mon&&montaKey(p,k,free))continue;
    if(k=='E'&&free&&!p.roll){superPoder(p);continue}
    if(P0.M&&(k=='L'||k=='H'||k=='J')&&free&&!p.roll){p.magUsed=1;if(k=='J')magic(p,'jump');else if(!p.atk||p.atk.t>=p.atk.def.c)magic(p,k=='L'?'area':'proj');continue}
    if(!free){if((k=='J'||k=='R'||k=='S')&&(p.st=='down'||(p.st=='fly'&&p.vy>120&&p.y>-90))){p.st='free';p.inv=.6;p.y=Math.min(p.y,-1);if(k=='J'){p.vy=-520;gx('jump')}else{p.y=0;p.vy=0;p.rcd=0;voltereta(p,mx,my)}fxText(p.x,p.z,-190,'¡Arriba!','#8fe04a',.6)}continue}
    if(p.grab)continue;
    if(k=='R'){voltereta(p,mx,my);continue}
    if(k=='J'){if(p.y==0&&!(p.atk&&p.atk.def.keep)){if(p.roll)p.vx=p.roll.dx*760;p.roll=null;p.atk=null;p.seq='';p.fest=null;p.vy=-800*(p.s.fx.jump?1.16:1);p.y=-1;p.dj=1;p.airN=0;gx('jump');fxDust(p.x,p.z,5,170)}
      else if(p.y<0&&p.dj&&!(p.atk&&p.atk.def.keep)){p.dj=0;p.roll=null;p.vy=Math.min(p.vy,-600);atkStart(p,'spin')}continue}
    if(k=='L'||k=='H'){if(p.block)continue;p.fest=null;
      if(p.atk||p.roll){p.buf=k;p.bufT=.4;continue}
      if(p.y<0)airAtk(p,k);
      else if(run&&Math.abs(p.vx)>p.s.sp*1.25)atkStart(p,k=='L'?'run':'barrida');
      else atkStart(p,resolveMove(p,k),k)}}
  if(p.buf&&(p.bufT-=dt)<=0&&!p.atk)p.buf=null;
  if(p.roll){const r=p.roll;r.t+=dt;const k=r.t/r.len;p.vx=r.dx*(r.air?900:840)*(1-.25*k);p.vz=r.dy*470;if(r.air)p.vy=Math.min(p.vy,60);if(rnd()<.4&&!r.air)fxDust(p.x-r.dx*20,p.z,1,80);
    if(gem(1))for(const e of g.foes)if(!r.hs.has(e)&&e.hp>0&&Math.abs(e.x-p.x)<54+e.w0&&Math.abs(e.z-p.z)<44&&Math.abs(e.y-p.y)<110){r.hs.add(e);hurtF(e,p.s.dmg*.9,{src:p,vy:-360,kb:140,x:p.x-r.dx*30})}
    if(r.t>=r.len){p.roll=null;if(p.buf){const b=p.buf;p.buf=null;p.y<0?airAtk(p,b):atkStart(p,b=='L'?'run':'barrida')}}}
  if(p.atk){const a=p.atk,D0=a.def,sp=(D0.keep||a.shot?1.1:1.32)+p.s.A*.007,on=a.t>=D0.on[0]&&a.t<=D0.on[1];
    for(let k=0;k<8;k++){a.t+=dt*sp/8;const u=poseAt(a,Math.min(a.t,D0.len));if(a.t>D0.on[0]&&a.t<D0.on[1]&&!D0.nt&&!D0.rot){const e=u.sa*D,x=u.hx+u.sx,y=u.sy+u.hy;p.trail.push({x0:x+Math.cos(e)*84,y0:y+Math.sin(e)*84,x1:x+Math.cos(e)*162,y1:y+Math.sin(e)*162,t:time+dt*k/8})}}
    p.p=poseAt(a,Math.min(a.t,D0.len));if(D0.rot)p.p.rot=D0.rot*Math.min(1,a.t/D0.len);
    if(D0.lunge&&on)p.vx=p.f*D0.lunge;
    // se acerca solo al enemigo que vas a golpear
    if(a.tg&&a.t<D0.on[1]&&a.tg.hp>0){const e=a.tg,dx=(e.x-p.x)*p.f,gap=dx-(74+e.w0*.8);p.z=lerp(p.z,e.z,1-Math.exp(-dt*13));if(gap>0&&!D0.lunge)p.vx=p.f*Math.min(700,gap/.07);else if(dx<20&&dx>-30&&!D0.lunge)p.vx=-p.f*60;if(D0.air&&e.y<-20)p.y=lerp(p.y,Math.min(-1,e.y+10),1-Math.exp(-dt*8))}
    if(a.t>=D0.on[0]&&a.t<=D0.on[1]+dt*2)hitArc(p,a);
    if(a.shot&&!a.fired&&a.t>.15){a.fired=1;if(a.shot=='area')castArea(p);else if(a.shot=='proj')castProj(p);else{gx('bow');const n=1+(p.cd.lv>=10)+(p.cd.lv>=30);for(let i=0;i<n;i++)g.shots.push({k:'flecha',own:'p',src:p,x:p.x+p.f*70,z:p.z,y:p.y-78,vx:p.f*1050,vz:(i-(n-1)/2)*70,vy:0,gr:0,r:20,d:p.s.bow,life:1.1,kb:80})}}
    if(D0.down&&p.y<0)p.vy=Math.max(p.vy,1050);
    if(p.buf&&a.t>=D0.c&&p.atk===a){const b=p.buf;p.buf=null;if(p.y<0){if(!D0.down)airAtk(p,b)}else{if(Math.abs(P0.x)>.4)p.f=sgn(P0.x);const s=p.seq+b,n=resolveMove(p,s);if(n)atkStart(p,n,s);else atkStart(p,b=='L'?'l1':'h',b)}}
    if(p.atk===a&&a.t>=D0.len){p.atk=null;if(p.y<0)p.seq=''}p.seqT=.26}
  else if(p.seq&&(p.seqT-=dt)<=0)p.seq='';
  if(p.st!='free'){p.roll=null;p.t-=dt;if(p.st=='fly'){if(p.y>=0&&p.vy>=0){p.st='down';p.t=.42;gx('land');fxDust(p.x,p.z,8,220)}}else if(p.st!='dead'&&p.t<=0){if(p.st=='down')p.inv=.7;else if(p.st=='stn')p.inv=.9;p.st='free'}
    p.vx=lerp(p.vx,0,1-Math.exp(-dt*(p.y<0?1:8)));p.vz=0;
    if(p.st=='dead'&&g.ps.length>1)for(const o of g.ps)if(o!==p&&o.st=='free'&&Math.abs(o.x-p.x)<70&&Math.abs(o.z-p.z)<40&&o.pad.L){p.rev+=dt;if(p.rev>1.3){p.st='free';p.hp=p.s.hp*.4;p.inv=2;p.rev=0;gx('lvl');award('medico')}}
  }else if(!p.roll){const slow=p.atk&&p.y==0?.4:p.block?.25:p.grab?0:p.car&&!p.car.pl&&p.car.w==2?.6:1,s=p.s.sp*(p.don&&p.don.k=='patas'?1.35:1)*(p.mon?MONT[p.mon.k].v:1)*(run?1.95:1.06)*(g.S.wat&&!p.s.fx.swim?.78:g.S.wat?1.15:1)*(g.hielo&&p.y==0?1.08:1),ac=p.y<0?6:g.hielo?6:run?11:18;if(!(p.atk&&p.atk.tg&&p.atk.t<p.atk.def.on[1]))p.vx=lerp(p.vx,mx*s*slow,1-Math.exp(-dt*ac));p.vz=lerp(p.vz,my*p.s.sp*(run?1.25:.86)*slow,1-Math.exp(-dt*(g.hielo?8:16)));if(Math.abs(mx)>.15&&!p.atk&&!p.block)p.f=sgn(mx);if(Math.abs(mx)+Math.abs(my)>.3)p.fest=null}
  if(p.mon)stepMonta(p,dt);
  p.running=run&&Math.abs(p.vx)>p.s.sp*1.25&&p.y==0;if(p.running&&(p.dst=(p.dst||0)-dt)<0){p.dst=.09;fxDust(p.x-p.f*24,p.z,1,70)}
  if(p.empX){p.x+=p.empX*dt;p.empX=0}
  p.x+=p.vx*dt;p.z+=p.vz*dt;const zr=g.zr;p.z=clamp(p.z,zr[0],zr[1]);p.x=clamp(p.x,g.cam+46,g.cam+(g.maxX||W)-46);
  if(p.y<0||p.vy<0){const gl=gem(6)&&P0.J&&p.vy>0&&!p.atk;p.vy+=2300*(g.grav||1)*(p.hang>0&&p.vy>-200?.34:1)*dt;if(gl)p.vy=Math.min(p.vy,150);p.y+=p.vy*dt;if(p.y>=0){p.y=0;p.vy=0;p.ad=1+gem(2);p.airN=0;if(p.st=='free'){p.land=.1;gx('land');fxDust(p.x,p.z,6,200);if(p.atk&&p.atk.def.down){g.shake=10;fxDust(p.x+p.f*50,p.z,12,420);fxRing(p.x+p.f*30,p.z,130,gem(8)?'#bfeeff':'#fff');for(const e of g.foes)if(e.hp>0&&Math.abs(e.x-p.x)<130+e.w0&&Math.abs(e.z-p.z)<64&&e.y>-60)hurtF(e,p.s.dmg*1.1,{src:p,vy:-430,kb:120,hv:1,st:gem(8)?'frz':null})}if(p.atk&&p.atk.def.air){p.atk=null;p.buf=null}}}}else p.ad=1+gem(2);
  posePlayer(p,dt);if(p.mon)p.p=sentado(p,p.p);if(p.lleva){if((p.lleva.t-=dt)<=0||p.st=='dead'||!jefeVivo())p.lleva=null;else if(!p.atk&&p.st=='free'&&!p.roll)p.p=llevando(p.p)}stepZona(p,dt);if(g.lk)locoPaso(p,dt);if(p.pet)stepPet(p,dt)}
function airAtk(p,k){if(k=='L'){const n=['air','air2','air3'][p.airN%3];p.airN++;atkStart(p,n)}else{const e=objetivo(p,180);atkStart(p,e&&e.y<-30?'remate':'airH')}}
/* ---------- poses ---------- */
const FEST={
 brazo:(t,b)=>({sx:-46,sy:-168,sa:-100,fx:66,fy:-84,jaw:34,hy:-Math.abs(Math.sin(t*8))*26,hr:-10,an:0,lx:-22,ly:-Math.abs(Math.sin(t*8))*22,ry:-Math.abs(Math.sin(t*8))*26}),
 baile:t=>{const s=Math.sin(t*9),k=Math.sin(t*4.5)>0;return{hx:s*12,hy:-Math.abs(s)*9,tr:s*13,hr:-s*14,sx:k?-44:-56,sy:k?-150:-84,sa:k?-100:-150,fx:k?48:74,fy:k?-66:-84,lx:-20+s*8,ly:s>0?-14:0,rx:22+s*8,ry:s<0?-14:0,jaw:24,an:0}},
 risa:t=>{const s=Math.sin(t*26);return{tr:-13+s*3,hr:-20+s*5,hy:s*3,jaw:30+s*8,sx:18,sy:-34,sa:70,fx:26,fy:-44,fs:.5,an:0}},
 apunta:t=>({sx:84,sy:-96,sa:0,tr:-8,hr:-10+Math.sin(t*22)*5,fx:20,fy:-44,jaw:28+Math.sin(t*22)*8,an:0}),
};
function posePlayer(p,dt){
  const v=Math.hypot(p.vx,p.vz),auto=g.auto=='run'&&p.y==0&&p.st=='free',sp=auto?480:v;p.land=Math.max(0,p.land-dt);
  p.eye=p.st=='dead'?'x':g.ent?'susto':p.st=='fly'||p.st=='hurt'||p.st=='stn'||p.st=='down'?'susto':p.fest||P0win(p)?'happy':g.lvlFx>0?'estrella':'kid';
  if(!p.atk){let q;const b=Math.sin(time*2.8+p.i);
    if(p.roll){const k=p.roll.t/p.roll.len,d=p.roll.dx?1:1;q=pose({rot:360*k*d,hy:26,sq:.5,tr:44,hr:30,sx:10,sy:-44,sa:40,fx:36,fy:-46,fs:.8,lx:-6,ly:-34,la:50,rx:22,ry:-36,ra:40,jaw:14});p.p=q;p.idle=0;return tailP(p,dt)}
    if(p.st=='dead'||p.st=='down')q=pose({rot:p.y<0?-60:-88,jaw:30,an:0,sx:-60,sy:-90,sa:-170,fx:50,fy:-110,lx:-12,rx:30,ry:-14,hy:0,hel:p.st=='dead'?-.7:0});
    else if(p.st=='fly')q=pose({rot:-50+p.vy*.02,jaw:34,an:0,sx:-60,sy:-120,sa:-150,fx:60,fy:-120,lx:-26,ly:-16,rx:34,ry:-24});
    else if(p.st=='hurt'||p.st=='stn')q=pose({tr:-20,hr:-16+(p.st=='stn'?Math.sin(time*14)*10:0),jaw:30,an:0,sx:-54,sy:-90,sa:-150,fx:56,fy:-96,hx:-8,lx:-24,rx:30});
    else if(p.st=='frz'||p.st=='pet')q=p.p;
    else if(p.y<0)q=p.vy<0?pose({sx:-46,sy:-110,sa:-150,fx:50,fy:-104,tr:8,hr:-14,lx:-26,ly:-10,la:30,rx:26,ry:-34,ra:-6,jaw:18,sq:-.5}):pose({sx:-50,sy:-126,sa:-120,fx:58,fy:-112,tr:-4,hr:6,lx:-18,ly:-6,la:-8,rx:28,ry:-16,ra:-12,jaw:28,an:0,sq:-.25});
    else if(p.block)q=pose({sx:-52,sy:-60,sa:-160,fx:p.bt>0?40:52,fy:-86,fs:1,tr:p.bt>0?-6:8,hr:10,hy:10,lx:-32,rx:34,jaw:2,hx:-8});
    else if(p.fest)q=pose(FEST[p.fest.k](time,b));
    else if(sp>40){const R=clamp((sp-360)/170,0,1),A=Math.min(1,sp/240);p.ph+=sp*dt*lerp(.05,.036,R);const w=p.ph,S=lerp(33,54,R)*A,U=lerp(22,38,R)*A;
      q=pose({tr:lerp(5,24,R)*A,hr:-lerp(2,14,R)*A+Math.sin(w*2)*3,hy:-Math.abs(Math.sin(w))*lerp(8,18,R)*A+2,lx:-4+Math.cos(w)*S,ly:-Math.max(0,-Math.sin(w))*U,la:Math.max(0,-Math.sin(w))*lerp(22,46,R),rx:6-Math.cos(w)*S,ry:-Math.max(0,Math.sin(w))*U,ra:Math.max(0,Math.sin(w))*lerp(22,46,R),sx:lerp(-44,-62,R)-Math.cos(w)*lerp(18,14,R),sy:lerp(-60,-84,R)-Math.sin(w*2)*4,sa:lerp(-146,-172,R)+Math.cos(w)*8,fx:lerp(46,34,R)+Math.cos(w)*lerp(10,22,R),fy:-72,jaw:lerp(7,20,R)});p.idle=0}
    else{p.idle+=dt;const u=p.idle%9;let hel=0,hr=b*2;if(p.idle>4&&u>5&&u<7&&p.look.hat=='helm'){const v=u-5;hel=-Math.min(1,v/.12,(2-v)/.2)*(.3+.3*Math.abs(Math.sin(v*13)));hr=-10+Math.sin(v*26)*5}
      if(p.idle>12&&u>7.4)q=pose(FEST.baile(time,b));else q=pose({hy:b*2.4,sy:-62+b*3.5,sa:-122+b*3,fy:-70+b*3,hr,jaw:hel?26+Math.sin(u*26)*8:7+b*2,hel,an:0})}
    if(p.land>0){q.sq=.8;q.hy+=8}if(P0win(p))q=pose(FEST[['brazo','baile','risa','brazo'][(p.i+(time/2.2|0))%4]](time,b));
    p.p=mix(p.p,q,1-Math.exp(-dt*(sp>40&&p.y==0?30:24)))}
  tailP(p,dt)}
function tailP(p,dt){const r=p.vx*p.f/33+p.vy/90;p.tl=lerp(p.tl,-r*1.1,1-Math.exp(-dt*7));p.plu=lerp(p.plu,r,1-Math.exp(-dt*8));p.trail=p.trail.filter(s=>time-s.t<.13)}
const P0win=p=>g.won&&p.st=='free'&&p.y==0;
/* ---------- golpes que conectan ---------- */
function hitArc(p,a){const D0=a.def,bg=p.big>0?1.6:1,s=p.s;
  for(const e of g.foes){if(e.hp<=0||e.hid)continue;const dx=(e.x-p.x)*p.f,last=a.hs.get(e);if(last!==undefined&&(!D0.multi||a.t-last<D0.multi))continue;
    if((D0.all?Math.abs(dx)<150*bg+e.w0:dx>-40-e.w0*.6&&dx<D0.rch*bg*.94+e.w0)&&Math.abs(e.z-p.z)<(e.boss?70:50)*bg&&e.y+e.h>-10+p.y-50&&e.y<p.y+60&&e.y>p.y-210*bg-(e.boss?120:0)){a.hs.set(e,a.t);
      const crit=Math.random()<.06+s.A*.003,d=s.dmg*D0.d*(p.big>0?2:1)*(crit?1.7:1)*(1+Math.min(.5,p.combo*.01)),was=e.y;let vy=D0.vy?D0.vy:(e.y<0?-250:0);
      if(hurtF(e,d,{src:p,kb:(D0.kb||90)*(s.fx.knock?1.5:1),vy,st:D0.st||(D0.el?p.el.s:null)||(s.w.st&&Math.random()<.14?s.w.st:null),x:p.x,mag:D0.el,hv:D0.hv,big:p.big>0,crit,seq:p.seq,spike:D0.spike&&was<-20})){p.combo++;p.mc=Math.max(p.mc||0,p.combo);p.ct=2.4;addPw(p,D0.hv?2.6:1.7);if(p.combo>=50)award('combo');if(D0.el)fxRing(e.x,e.z,90,p.el.c[0]);
        if(gem(5)&&p.combo%12==0)boom(p,e.x,e.z,120,s.dmg*1.4);
        g.stop=Math.max(g.stop,D0.spike?.09:D0.hv?.065:.03);if(D0.hv)g.shake=Math.max(g.shake,4);
        if(D0.up&&!e.boss&&e.w<2&&p.y==0){p.vy=-650;p.y=-1;p.dj=1;p.airN=0;p.up=1;p.hang=.1}
        if(p.y<0&&!D0.down&&p.airH0!==a){p.airH0=a;p.hang=.34;if(p.vy>-90)p.vy=-110}
        if(p.combo%25==0){fxText(p.x,p.z,p.y-240,pick(['¡BACÁN!','¡FILETE!','¡TREMENDO!','¡A TODO CHANCHO!']),'#ff7ab0',1.2);gx('yupi')}}}}
  for(const q of g.props){if(q.broken||!q.hit)continue;const dx=(q.x-p.x)*p.f,l=a.hs.get(q);if(l!==undefined)continue;if(dx>-50&&dx<180&&p.y>-120&&(q.k=='npc'||q.k=='bicho'?Math.abs(q.z-p.z)<58:q.z<56&&q.k!='jaula'||Math.abs(q.z-p.z)<76)){a.hs.set(q,a.t);hitProp(q,p,D0)}}
  for(const q of g.shots)if(q.own=='f'&&(q.x-p.x)*p.f>-20&&(q.x-p.x)*p.f<180&&Math.abs(q.z-p.z)<74&&(q.refl||(!q.ob&&['flecha','nieve','llave','piedra','bomba'].includes(q.k)))){q.own='p';q.src=p;q.vx=p.f*Math.max(620,Math.abs(q.vx));q.vz=0;q.vy=-60;q.d=(q.d||p.s.dmg)*2;q.back=1;gx('block');fxText(p.x,p.z,p.y-190,'¡Devuelto!','#ffe95a',.6)}}
