'use strict';
/* Enemigos: papeles dentro del grupo (líder, flancos y ronda), esquivas, saltos, ataques en patota y reacciones.
   La probabilidad de atacar según distancia, grupo y lo que haces tú sigue la idea de OpenBOR; el código es propio. */
const rz=()=>g?rnd(g.zr[0]+8,g.zr[1]-8):rnd(40,200),zc=z=>clamp(z,g.zr[0],g.zr[1]);
/* vida según la fuerza del dino: por fuerte que venga, nadie cae de un golpe; igual se nota tener mejor arma */
const fuerzaDino=()=>Math.max(1,...g.ps.map(p=>p.s.dmg));
function aguante(hp,n){if(!n||g.lk)return hp;const r=fuerzaDino()*n/hp;return r>1?hp*Math.pow(r,.85):hp}
function mkFoe(type,x,z,o={}){const T=FOES[type],i=g.S.i,m=(24+i*10)*(g.hpm)*(g.S.hpk||1),look=LOOKS[T.look||type],s=T.s*.83;
  const e={type,T,n:T.n,look,x,z,y:0,vx:0,vy:0,vz:0,f:x>g.cam+W/2?-1:1,hp:Math.max(2,aguante(m*T.hp,DIFS[g.dif].ag*Math.pow(T.hp,.65))),dmg:(4.6+i*1.05)*T.dm,sp:T.sp*1.42*(1+i*.004),w:T.w,ai:T.ai,sc:s,w0:26*s,h:150*s,h0:0,st:'walk',t:0,cd:rnd(.3,1.2),ph:rnd(6),sd:rnd()<.5?-1:1,ox:rnd(-20,20),oz:rnd(-16,16),an:rnd(6.28),poi:0,ice:0,psn:0,brn:0,frz:0,stn:0,lol:0,rol:'ronda',...o};
  e.max=e.hp;e.hk=o.hp?0:e.hp/((24+i*10)*(g.S.hpk||1)*T.hp);if(e.ai=='fly'){e.y=-90;e.fly=1}if(g.lk||g.tw)locoFoe(e);g.foes.push(e);return e}
/* minijefe: un enemigo común, enorme y con más mañas */
function mkMini(type,n,x,z,k=1){const T=FOES[type],s=(type=='compi'?.95:1.24)*(type=='bruto'?1.12:1);const e=mkFoe(type,x,z,{n,sc:s,w0:36*s,h:150*s,mini:1,w:2,cd:.8});e.hp=e.max=(24+g.S.i*10)*(g.hpm)*(T.hp>2?11:9)*(1+g.ps.length*.35)*k/Math.max(.8,T.hp)*Math.max(1,T.hp*.7);{const h0=e.hp/g.hpm;e.hp=e.max=aguante(e.hp,DIFS[g.dif].ag*5.5*k);e.hk=e.hp/h0}e.dmg*=1.25;e.sp*=1.12;return e}
function hurtF(e,d,o={}){
  if(e.hp<=0||e.hid||e.esq>0)return false;
  if(e.inv||(e.only=='mag'&&!o.mag)||(e.only=='fis'&&o.mag)||(e.only=='big'&&!o.big)){if(time-(e.ct||0)>.25){e.ct=time;gx('block');fxText(e.x,e.z,e.y-e.h-20,e.only=='mag'?'¡La espada me da risa!':e.only=='fis'?'¡La magia me da risa!':e.only=='big'?'¡Te falta tamaño!':'¡CLANC!','#fff',.7);if((e.only=='mag'||e.only=='fis')&&o.src&&o.src.pl&&!o.pet)hurtP(o.src,e.dmg*.5,{x:e.x,vy:-260,unb:1})}return false}
  const sx=o.x!==undefined?o.x:o.src?o.src.x:e.x,front=sgn(sx-e.x)==e.f;
  if(e.T&&!o.mag&&!o.hv&&front&&e.st=='walk'&&Math.random()<Math.max(e.T.blk||0,g.S.i>3?.1:0)){e.st='blk';e.t=.4;gx('block');fxSpark(e.x+e.f*40,e.z,e.y-90,'#fff',6);return false}
  if(e.st=='blk'&&front&&!o.hv&&!o.mag){gx('block');return false}
  if(e.st=='blk'&&o.hv){fxText(e.x,e.z,e.y-e.h-20,'¡Guardia rota!','#ffe95a',.7);e.stn=.9}
  if(e.boss&&!e.cnt)d/=(1+(g.ins?.01:.045)*((o.src&&o.src.pl?o.src:g.ps[0]).cd.lv))*(g.ins?1:e.cz||1); // coraza de jefe: la vida del informe rinde lo mismo a cualquier nivel
  d=Math.max(1,d*rnd(.92,1.08));if(e.frz>0)d*=1.15;if(e.cnt)d=o.big?(o.hv?.35:.2):.12; /* al volcán se le gana de a poco: antes caía de un solo golpe */const real=Math.min(d,e.hp);e.hp-=d;e.fl=.1;const p=o.src&&o.src.pl?o.src:null;
  gx(o.hv||o.vy<-500?'hit2':'hit');fxNum(e.x+rnd(-14,14),e.z,e.y-e.h-10,Math.max(1,Math.round(d)),o.crit?'#ffe95a':'#fff',o.crit?1.4:1);fxSpark(e.x-sgn(e.x-sx)*18,e.z,e.y-e.h*.55,o.mag&&p?p.el.c[0]:'#fff3b0',o.hv?10:6);
  if(o.hv&&Math.random()<.24)fxText(e.x,e.z,e.y-e.h-40,pick(['¡PAF!','¡PUM!','¡TOMA!','¡CATAPLÚN!','¡ZAS!','¡CHARCHAZO!','¡PLOP!','¡COSCACHO!']),'#ffe95a');
  g.pinta=Math.min(1,(g.pinta||0)+.012);if(rnd()<.35)colorGota(e.x,e.z,e.y-e.h*.5);
  if(p){gainXP(p,real/(g.ins?3:1.15*(e.hk||g.hpm)/DIFS[g.dif].xp));g.last=e;g.lastT=2.5}if(o.auto)g.selfHit=1;
  const st=o.st;if(st&&!e.boss){if(st=='frz'&&(e.mini?rnd()<.15:Math.random()<.6)&&!e.fly)e.frz=e.mini?1:2.2;if(st=='stn')e.stn=e.mini?.4:1.1;if(st=='psn'){e.psn=4;e.psd=d*.14}if(st=='brn'){e.brn=2.4;e.psd=d*.2}}else if(st&&(st=='psn'||st=='brn')){e.psn=3;e.psd=Math.min(d*.1,e.max*.003)}
  if(g.lk)locoPega(e,d,o,p);else if(g.tw&&p)rebota(e,o,g.tw.tw);e.psrc=p;if(quimica(e,d,o,p,sx)&&e.cau>0)return true;
  if(e.hp<=0){die(e,o,sx);return true}
  if(e.boss){e.poi+=d;e.hc=(g.t-(e.hcT||0)<.7?e.hc:0)+1;e.hcT=g.t;
    if(e.poi>e.max*.09&&e.stag&&!e.arm){e.poi=0;e.stagT=.5;e.hc=0;e.vx=sgn(e.x-sx)*180;fxText(e.x,e.z,e.y-e.h-30,'¡AY!','#fff')}
    else if(e.hc>9&&e.stag&&!e.inv&&e.y>-20&&!e.hover){e.hc=0;e.evT=.42;e.evD=e.x<g.cam+190?1:e.x>g.cam+W-190?-1:sgn(e.x-sx);e.vy=-420;e.y=-1;gx('swing2');sayB(e,pick(['¡Permiso!','¡A mí no!','¡Ya, ya, ya!']),1)}
    return true}
  // en los niveles altos, a veces aguanta el golpe y termina el suyo: ahí toca cubrirse, rodar o pegar fuerte
  if((e.st=='wind'||e.st=='str')&&e.y==0&&!o.hv&&!o.mag&&!(o.vy<-300)&&rnd()<.55*g.mn){fxSpark(e.x,e.z,-90,'#ff9a5a',5);return true}
  // si lo tienes pegado al piso mucho rato, se enoja y contraataca
  if(e.y==0&&!e.stn&&!e.frz){e.hc=(g.t-(e.hcT||0)<.6?(e.hc||0):0)+1;e.hcT=g.t;if(e.hc>(e.mini?6:10)-Math.round(4*g.mn)&&e.w<3){e.hc=0;e.st='hop';e.t=.3;e.esq=.28;e.vx=sgn(e.x-sx)*460;e.vy=-300;e.y=-1;e.cd=.05;e.mad=1;fxText(e.x,e.z,e.y-e.h-30,'¡Ya basta!','#ff7a5a',.8);return true}}
  if(e.w==2){e.poi+=d;if(e.poi<e.max*(e.mini?.1:.2)&&!(o.vy<-500&&Math.random()<(e.mini?.1:.45)))return true;e.poi=0}
  const k=e.mini?.55:e.w==1?.86:e.w==2?.62:1;
  if(o.vy&&(e.w==0||o.hv||e.y<0)){e.st='air';e.jug=(e.jug||0)+1;const c0=Math.max(.45,1-e.jug*.035*(1+e.w));e.vy=o.vy*(o.vy<0?k*c0:1);if(e.y<-20&&o.vy<0&&o.vy>-420)e.vy=Math.max(-300,e.vy);e.hang=e.y<-20&&o.vy<0?.34*c0:0;e.vx=sgn(e.x-sx)*(e.hang?26:o.kb||80)*k;if(e.y==0)e.y=-1;e.fly=0;e.spk=o.spike?o.src:null}
  else{e.st='hurt';e.t=.36;e.vx=sgn(e.x-sx)*(o.kb||90)*k}
  return true}
/* tiros que agregan los cuentos */
const TIRO={};
function foeShot(e,k,o={}){const c={flecha:{vx:560,r:16},abeja:{vx:240,r:20,home:1,life:3},llave:{vx:450,vy:-260,gr:760,r:20},estrella:{vx:680,r:14},rayoalien:{vx:460,r:18},nieve:{vx:480,vy:-150,gr:480,r:20,st:'frz'},zzz:{vx:260,r:26,st:'stn',life:3}}[k]||TIRO[k];gx(k=='flecha'?'bow':'swing');g.shots.push({k,own:'f',src:e,x:e.x+e.f*50*e.sc,z:e.z,y:e.y-88*e.sc,vz:0,vy:0,gr:0,d:e.dmg*.85,life:2.2,...c,vx:e.f*c.vx,...o})}
/* reparte papeles: uno persigue, dos rodean y el resto ronda; a ratos atacan todos juntos */
function patota(dt){g.brT=(g.brT||0)-dt;if(g.brT>0)return;g.brT=.28;const L=g.foes.filter(e=>!e.boss&&e.hp>0&&!e.mini&&e.st!='dying');if(!L.length)return;const np=g.ps.length,du=g.mn>.8?1:0,lead=1+(L.length>5)+(np>1)+du;
  L.sort((a,b)=>{const p=near(a),q=near(b);return Math.abs(a.x-p.x)+Math.abs(a.z-p.z)-Math.abs(b.x-q.x)-Math.abs(b.z-q.z)});let fl=1;L.forEach((e,i)=>{if(e.rol=='todos'&&e.cd>-1.6)return;if(i<lead)e.rol='lider';else if(i<lead+2+du){e.rol='flanco';e.sd=fl;fl=-fl}else e.rol='ronda'});
  g.gang=(g.gang===undefined?7:g.gang)-.28;if(g.gang<=0&&L.length>=(g.mn<=.8?4:3)){g.gang=rnd(7,11)*(1-.45*g.mn);const M=L.filter(e=>e.st=='walk'&&e.ai=='melee').slice(0,3+(g.S.i>12));if(M.length>2){M.forEach((e,i)=>{e.rol='todos';e.cd=.05+i*.12;e.sd=i%2?1:-1});fxText(M[0].x,M[0].z,-190,pick(['¡Ahora, todos!','¡A la patota!','¡En montón!']),'#ff9a5a',1.1);gx('grito')}}}
function stepFoe(e,dt){
  e.fl=Math.max(0,(e.fl||0)-dt);e.esq=Math.max(0,(e.esq||0)-dt);if(e.psn>0||e.brn>0){const q=Math.floor((e.psn+e.brn)*2.5);e.psn=Math.max(0,e.psn-dt);e.brn=Math.max(0,e.brn-dt);if(Math.floor((e.psn+e.brn)*2.5)!=q){e.hp-=e.psd;if(e.psrc)gainXP(e.psrc,Math.min(e.psd,Math.max(0,e.hp)));fxNum(e.x,e.z,e.y-e.h,Math.max(1,Math.round(e.psd)),e.brn>0?'#ff9a3a':'#8fe04a',.8);if(e.hp<=0){die(e,{src:e.psrc});if(e.boss)return}}}
  if(atrapado(e,dt))return;if(e.boss)return stepBoss(e,dt);
  if(e.em){stepEmb(e,dt);return}if(e.st=='sale'||e.st=='cae'){stepSale(e,dt);return}
  if(e.frz>0){e.frz-=dt;if(e.y<0){e.vy+=1900*dt;e.y=Math.min(0,e.y+e.vy*dt)}return}
  // quien se queda sin vida deja de bailar y cae: antes el fin del baile lo ponía de pie otra vez
  if(e.hp<=0){e.dance=0;if(e.st!='dying')die(e,{src:e.psrc})}
  if(e.dance>0){e.dance-=dt;e.st='hurt';e.t=.1;e.vx*=.9;e.ph+=dt*9;if(e.dance<=0)e.st='walk';return}
  if(e.stn>0&&e.st!='air'&&e.st!='down'&&e.st!='dying'){e.stn-=dt;e.st='hurt';e.t=.1;e.vx*=.9;e.x+=e.vx*dt;if(e.y<0)e.y=Math.min(0,e.y+300*dt);return}
  const p=near(e),dx=p.x-e.x,dz=p.z-e.z,ad=Math.abs(dx),S0=e.sc,i=g.S.i,lis=Math.min(1,Math.max(.35+i*.02+(g.ins?.2:0),g.mn*.85));e.t-=dt;let tx=0,tz=0;
  switch(e.st){
   case'walk':{e.cd-=dt;e.vy=0;if(e.huye){const q=g.ps[0],d=e.x-q.x;e.cd=9;const lx=g.cam+70,rx=g.cam+W-70;if(!e.hx||Math.abs(e.x-e.hx)<40||(e.hT=(e.hT||0)-dt)<0){e.hx=Math.abs(d)<330?(e.x<g.cam+W/2?(q.x<e.x&&e.x<g.cam+W*.4?rx:q.x>e.x?lx:rx):(q.x>e.x?lx:q.x<e.x&&e.x>g.cam+W*.75?lx:rx)):rnd(lx,rx);e.hz=q.z>126?rnd(34,90):rnd(160,218);e.hT=1.1}const l=Math.hypot(e.hx-e.x,e.hz-e.z)||1,v=e.sp*(Math.abs(d)<300?1.15:.6);e.vx=lerp(e.vx,(e.hx-e.x)/l*v,.12);e.vz=lerp(e.vz,(e.hz-e.z)/l*v,.12);e.f=sgn(e.vx);e.ph+=v*dt*.05;if(rnd()<dt*.4)fxText(e.x,e.z,-150,pick(['¡No me pillan!','¡Mi llave!','¡Ja!']),'#fff',.7);break}if(p.st=='dead'){e.vx=lerp(e.vx,0,.1);e.vz=0;e.taunt=1;break}e.taunt=0;if(e.lol>0){e.lol-=dt;e.taunt=2;e.vx*=.85;e.vz=0;break}if(ad>12)e.f=sgn(dx);
    // apura el ataque si te cubres, y aprovecha cuando estás ocupado (idea de OpenBOR)
    if(p.block)e.cd-=dt*1.2;else if(p.atk&&p.atk.tg!==e)e.cd-=dt*(.6+1.2*g.mn);
    const rng=e.ai=='ranged'||(e.T.mixed&&e.mx),R=rng?330:e.ai=='beefy'?112:80*S0+34,inz=Math.abs(dz)<22,sid=sgn(dx||1);
    // esquiva: salta hacia atrás o de lado cuando ve venir el golpe
    if(e.ai!='beefy'&&e.ai!='fly'&&p.atk&&p.atk.t<.1&&p.atk.tg===e&&!e.vio&&ad<240){e.vio=1;if(rnd()<(e.type=='ninja'?.42:.05+lis*.17)){e.st='hop';e.t=.32;e.esq=.2;const at=rnd()<.6;e.vx=at?-sid*430:0;e.vz=at?0:(rnd()<.5?-1:1)*420;e.vy=-260;e.y=-1;gx('jump');break}}if(!p.atk)e.vio=0;
    let X0,Z0,go=1;const rol=e.mini?'lider':e.rol;
    if(e.ai=='fly'){X0=p.x-sid*(e.cd>.3?230:120);Z0=p.z+(e.cd>.3?e.sd*50:0);e.y=lerp(e.y,-96+Math.sin(time*5+e.ph)*16,.1)}
    else if(rng){X0=p.x-sid*(R+e.ox*4);Z0=p.z+(e.cd>.7?e.sd*70:0);if(ad<R)go=.5;if(rnd()<dt*.5)e.sd=-e.sd}
    else if(rol=='lider'||rol=='todos'){const w=e.cd>.3&&rol=='lider';X0=p.x-sid*(w?R+46:R*.78);Z0=p.z+(w?e.oz*2.2:0)}
    else if(rol=='flanco'){const w=e.cd>.25;X0=p.x-e.sd*(w?R+76+Math.abs(e.ox)*2:R*.8);Z0=p.z+(w?e.sd*46+e.oz:0);if(sgn(p.x-e.x)!=e.sd&&Math.abs(dz)<44)Z0=e.z+(e.z>(g.zr[0]+g.zr[1])/2?-90:90)}
    else{e.an+=dt*(.5+.3*lis)*e.sd;X0=p.x+Math.cos(e.an)*(270+e.ox*3);Z0=p.z+Math.sin(e.an)*120;go=.8}
    X0=clamp(X0,g.cam+50,g.cam+W-50);Z0=zc(Z0);tx=X0-e.x;tz=Z0-e.z;const vis=e.x>g.cam+16&&e.x<g.cam+W-16;
    if(vis&&e.cd<=0&&!p.grab&&p.inv<.4&&(g.att<g.maxAtt||rol=='todos')){
      if(rng&&ad<600&&ad>110&&Math.abs(dz)<24&&p.y>-170){e.st='wind';e.t=.36*(1-.22*g.mn);e.sh=1;g.att++;break}
      if(e.ai=='fly'&&ad<260&&Math.abs(dz)<30){e.st='wind';e.t=.3;g.att++;break}
      if(!rng&&ad<R+18&&inz&&p.y>-160){e.st='wind';e.t=(e.ai=='beefy'?.52:.34)*(1-.22*g.mn)*(e.mad?.6:1);e.mad=0;e.sh=0;e.gr=e.ai=='beefy'&&!e.mini&&Math.random()<.4;e.cb=rnd()<lis*.6?1:0;g.att++;break}
      if(rng&&ad<=110){e.st='wind';e.t=.34;e.sh=0;e.cb=0;g.att++;break}
      if(!rng&&e.ai!='fly'&&ad>150&&ad<330&&Math.abs(dz)<70&&rnd()<(rol=='todos'?.2:.035)*(e.mini?1.8:1)){e.st='pre';e.t=.3;e.mv=e.ai=='beefy'||rnd()<.35?'carga':'salto';g.att++;break}}
    if(rol=='todos'&&e.cd<-2)e.rol='ronda';
    const l=Math.hypot(tx,tz)||1,far=ad>380?1.55:1,s=l<8?0:Math.min(1,l/36)*e.sp*(e.ai=='fly'?1.2:1)*far*go;e.vx=lerp(e.vx,tx/l*s,1-Math.exp(-dt*9));e.vz=lerp(e.vz,tz/l*s*.8,1-Math.exp(-dt*9));e.ph+=Math.hypot(e.vx,e.vz)*dt*.05/S0;break}
   case'pre':e.vx*=.8;e.vz*=.8;if(e.t<=0){e.hs=0;gx('swing');if(e.mv=='salto'){e.st='leap';e.y=-1;e.vy=-560;const T=.62;e.vx=clamp((p.x+p.vx*.2-e.x)/T,-560,560);e.vz=clamp(dz/T,-200,200)}else{e.st='carga';e.t=.55;e.vx=e.f*(e.mini?620:520);e.vz=clamp(dz*2,-110,110)}}break;
   case'leap':e.vy+=1800*dt;e.y+=e.vy*dt;if(e.vy>0&&!e.hs&&ad<70*S0+20&&Math.abs(dz)<36&&Math.abs(e.y-p.y)<110){e.hs=1;hurtP(p,e.dmg*1.15,{x:e.x,kb:240,vy:-340})}if(e.y>=0){e.y=0;e.vx*=.2;e.vz=0;e.st='rec';e.t=.38;fxDust(e.x,e.z,5,180);if(e.mini){g.shake=9;gx('boom');fxRing(e.x,e.z,120,'#ffe0a0');if(Math.abs(p.x-e.x)<120&&Math.abs(p.z-e.z)<60&&p.y>-40)hurtP(p,e.dmg,{x:e.x,vy:-380})}}break;
   case'carga':if(rnd()<.5)fxDust(e.x-e.f*20,e.z,1,90);if(!e.hs&&(p.x-e.x)*e.f>-30&&ad<64*S0+20&&Math.abs(dz)<34&&p.y>-90){e.hs=1;hurtP(p,e.dmg*1.2,{x:e.x,kb:380,vy:-380})}if(e.t<=0||e.x<g.cam+40||e.x>g.cam+W-40){e.st='rec';e.t=.5;e.vx*=.3}break;
   case'hop':e.vy+=1500*dt;e.y+=e.vy*dt;if(e.y>=0){e.y=0;e.vy=0}if(e.t<=0&&e.y==0){e.st='walk';e.vz=0;e.cd=Math.min(e.cd,e.mad?.02:.35)}break;
   case'wind':e.vx*=.8;e.vz*=.8;if(e.t<=0){if(e.sh){foeShot(e,e.T.shot);if(e.mini)for(const v of[-90,90])foeShot(e,e.T.shot,{vz:v});e.st='rec';e.t=.4}else{e.st='str';e.t=.17;e.hs=0;gx('swing');e.vx=e.f*(e.ai=='fly'?520:e.ai=='beefy'?170:270);if(e.ai=='fly')e.vy=0}}break;
   case'str':{if(e.ai=='fly')e.y=lerp(e.y,p.y-40,.2);const R=(e.ai=='beefy'?146:112*S0+40);if(!e.hs&&(p.x-e.x)*e.f>-24&&(p.x-e.x)*e.f<R&&Math.abs(dz)<38&&p.y>-130*S0-20+Math.min(0,e.y)){e.hs=1;
      if(e.gr&&!p.ally&&p.st=='free'&&p.inv<=0&&p.y==0&&!p.roll){p.grab=e;e.st='grab';e.t=1;setHurt(p,'free',0);fxText(p.x,p.z,-210,'¡Te agarró! Mueve la palanca','#fff',1);break}
      hurtP(p,e.dmg,{x:e.x,kb:e.ai=='beefy'?380:150,vy:e.ai=='beefy'?-420:0,st:e.T.st&&Math.random()<.3?e.T.st:null})}
     if(e.t<=0){if(e.cb>0&&e.st=='str'){e.cb--;e.st='wind';e.t=.16;e.f=sgn(dx||1);break}e.st='rec';e.t=.24}break}
   case'grab':{const q=p.grab===e?p:g.ps.find(k=>k.grab===e);e.vx=0;if(!q){e.st='rec';e.t=.6;break}q.x=e.x+e.f*58;q.z=e.z;q.vx=0;q.wig=(q.wig||0)+Math.abs(q.pad.x-(q.lpx||0));q.lpx=q.pad.x;if(q.pad.q.length){q.wig+=1;q.pad.q.length=0}if(q.wig>5){q.grab=null;q.wig=0;e.st='hurt';e.t=.8;break}if(e.t<=0){q.grab=null;q.wig=0;hurtP(q,e.dmg*1.5,{x:e.x,vy:-520,kb:420,unb:1});e.st='rec';e.t=.7}break}
   case'rec':e.vx*=.88;if(e.y<0&&e.ai!='fly')e.y=Math.min(0,e.y+400*dt);if(e.t<=0){e.st='walk';e.cd=g.cdm*rnd(.6,1.7)*(1.15-lis*.5)*(e.mini?.55:1);e.mx=rnd()<.5}break;
   case'blk':e.vx*=.9;if(e.t<=0){e.st='walk';e.cd=.05}break;
   case'hurt':e.vx*=Math.exp(-dt*6);if(e.y<0&&!e.fly)e.y=Math.min(0,e.y+500*dt);if(e.t<=0){e.st='walk';e.cd=rnd(.15,.7)*(1-.6*g.mn);if(e.ai=='fly')e.fly=1}break;
   case'air':case'dying':e.hang=Math.max(0,(e.hang||0)-dt);e.vy+=1850*(e.hang>0&&e.vy>-160?.34:1)*(1+(e.jug||0)*.03*e.w)*dt;e.y+=e.vy*dt;if(e.y>=0){e.y=0;if(e.spk&&e.st!='dying'){const s=e.spk;e.spk=null;g.shake=12;gx('boom');fxRing(e.x,e.z,130,'#ffe0a0');fxDust(e.x,e.z,10,360);for(const q of g.foes)if(q!==e&&!q.boss&&q.hp>0&&Math.abs(q.x-e.x)<130&&Math.abs(q.z-e.z)<60&&q.y>-60)hurtF(q,s.s.dmg*.9,{src:s,x:e.x,vy:-400,kb:140,hv:1})}
     if(e.st=='dying'){e.vy=0;e.vx*=.9;if(e.t<=0)e.gone=1}else if(e.vy>520){e.vy=-e.vy*.36;e.y=-1;fxDust(e.x,e.z,4,150)}else{e.vy=0;e.st='down';e.t=.4;e.jug=0;fxDust(e.x,e.z,4,150)}}break;
   case'down':e.vx*=.86;if(e.t<=0){e.st='walk';e.esq=.15;e.cd=rnd(.2,.8)*(1-.6*g.mn);if(e.ai=='fly'){e.fly=1}}break}
  e.x+=e.vx*dt;e.z=clamp(e.z+(e.vz||0)*dt,g.zr[0]-4,g.zr[1]+4);if(e.st!='walk'&&e.st!='air'&&e.st!='leap'&&e.st!='hop'&&e.st!='carga')e.vz=0;
  const L=g.cam-90,R=g.cam+W+90;if(['air','hurt','dying','hop','leap','carga'].includes(e.st)){const a=e.x;e.x=clamp(e.x,g.cam+20,g.cam+W-20);if(e.st=='air'&&a!=e.x&&Math.abs(e.vx)>200){e.vx*=-.55;g.shake=Math.max(g.shake,5);gx('hit2');fxSpark(e.x,e.z,e.y-60,'#fff',6)}}else e.x=clamp(e.x,L-260,R+260)}
function foePose(e){const w=e.ph,z=poseZona(e);if(z)return z;
  if(e.dance>0){const f=Math.floor((time*8+e.x*.01)%6),s=Math.sin(f/6*2*PI);return['da'+f,pose({hx:s*12,hy:-Math.abs(s)*10,tr:s*14,hr:-s*16,sx:f<3?10:-50,sy:f<3?-150:-80,sa:f<3?-90:-150,fx:f<3?40:70,fy:f<3?-70:-140,lx:-20+s*8,ly:s>0?-14:0,rx:22+s*8,ry:s<0?-14:0,jaw:26,an:0})]}
  switch(e.st){
  case'walk':{if(e.taunt){const f=Math.floor(time*(e.taunt==2?14:8)+e.ph)%4;if(e.taunt==2)return['lo'+f,pose({tr:-14+f*2,hr:-20+f*4,hy:f%2*4,jaw:30+f%2*8,sx:20,sy:-36,sa:70,fx:26,fy:-44,an:0,blink:1})];return['ta'+f,pose({sx:-10,sy:-150,sa:-90,jaw:30,hy:-Math.abs(Math.sin(f/4*PI))*14,an:.2,blink:1})]}
   if(e.fly){const f=Math.floor((time*16+e.ph*3)%8);return['fl'+f,pose({tr:20,lx:-30,ly:-30,rx:-6,ry:-30,sx:-20,sy:-50,jaw:14}),f/8*2*PI/(e.look.flap||9)]}
   const v=Math.hypot(e.vx,e.vz);if(v<26){const f=Math.floor(time*6+e.ph)%4,b=Math.sin(f*PI/2);return['id'+f,pose({hy:b*4,sy:-70+b*4,sa:-118+b*4,jaw:6+b*3,tr:6}),f*.5]}
   const f=Math.floor(w/(2*PI)*8)&7,a=f/8*2*PI,r=v>230;return[(r?'rn':'wk')+f,pose({tr:r?20:10,hy:-Math.abs(Math.sin(a))*(r?14:8)+2,lx:-4+Math.cos(a)*(r?46:32),ly:-Math.max(0,-Math.sin(a))*(r?30:20),la:r?Math.max(0,-Math.sin(a))*34:0,rx:6-Math.cos(a)*(r?46:32),ry:-Math.max(0,Math.sin(a))*(r?30:20),ra:r?Math.max(0,Math.sin(a))*34:0,sx:-42-Math.cos(a)*12,sy:r?-86:-66,sa:r?-160:-128,jaw:r?18:9,fx:46+Math.cos(a)*8}),f*.4]}
  case'pre':return['pr',pose({hy:18,sq:.8,sx:-46,sy:-50,sa:-160,tr:14,fx:44,fy:-50,jaw:20})];
  case'leap':return e.vy<0?['l0',pose({sx:-14,sy:-156,sa:-190,tr:-10,lx:-26,ly:-20,rx:26,ry:-34,fx:56,fy:-120,jaw:34})]:['l1',pose({sx:60,sy:-54,sa:60,tr:26,lx:-34,ly:-16,rx:34,ry:-16,jaw:36})];
  case'carga':return['ca'+(Math.floor(time*14)%2),pose({tr:32,hx:18,sx:60,sy:-84,sa:0,fx:66,fy:-84,fs:1,lx:Math.floor(time*14)%2?-46:-10,rx:Math.floor(time*14)%2?20:52,jaw:32})];
  case'hop':return['ho',pose({tr:-14,lx:-22,ly:-22,rx:28,ry:-26,sx:-40,sy:-96,sa:-140,fx:58,fy:-110,jaw:14,an:0})];
  case'wind':return e.sh?['ws',pose({sx:-46,sy:-96,sa:e.T.shot=='flecha'?0:-150,tr:-12,fx:64,fy:-90,jaw:20})]:e.gr?['wg',pose({sx:-10,sy:-150,sa:-60,fx:50,fy:-150,tr:-14,jaw:34,hy:-6})]:['wi',pose({sx:-30,sy:-128,sa:-170,tr:-16,hr:-8,jaw:22,hy:4})];
  case'str':return['st'+(e.t>.09?0:1),e.t>.09?pose({sx:46,sy:-110,sa:-30,tr:12,hx:12,rx:44,lx:-26,jaw:32}):pose({sx:58,sy:-62,sa:40,tr:20,hx:18,rx:46,lx:-30,jaw:28})];
  case'grab':return['gr',pose({sx:70,sy:-120,sa:-20,fx:76,fy:-120,tr:8,jaw:36,hx:8})];
  case'rec':return e.sh?['rs',pose({sx:40,sy:-92,sa:0,tr:8,fx:60,fy:-88,jaw:12})]:['rc',pose({sx:50,sy:-50,sa:60,tr:14,hx:10,rx:38,jaw:10})];
  case'blk':return['bk',pose({sx:30,sy:-90,sa:-80,fx:46,fy:-90,fs:1,tr:-4,hy:8,jaw:2})];
  case'hurt':{const s=e.stn>0?Math.floor(time*10)%2:0;return['hu'+s,pose({tr:-22,hr:-16+s*14,jaw:32,an:0,sx:-56,sy:-96,sa:-150,fx:50,fy:-100,lx:-22,rx:30})]}
  case'air':case'dying':{const f=Math.floor(clamp((e.vy+500)/250,0,3));return['ai'+f,pose({rot:[-30,-60,-95,-120][f],jaw:34,an:0,sx:-60,sy:-120,sa:-150,fx:60,fy:-120,lx:-28,ly:-14,rx:34,ry:-24,blink:e.st=='dying'})]}
  default:return['dn',pose({rot:-88,jaw:26,an:0,blink:1,sx:-60,sy:-90,sa:-170,fx:50,fy:-110,lx:-12,rx:30,ry:-10})]}}
