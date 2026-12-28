'use strict';
/* Jugar en la misma Wi-Fi, hasta 5 jugadores. El equipo que crea la sala lleva la pelea; los demás le mandan sus botones
   y reciben lo que cambió en el mundo unas 30 veces por segundo. Cada uno guarda en su propio equipo su dino, su nivel y su avance. */
const NET=PC&&PC.red?PC:DROID&&DROID.redLee?DROID:null;
const RED_V=1,CUPO=5;
const APODOS=['Chucao','Huemul','Pudú','Choroy','Loica','Monito','Queltehue','Peuco','Tenca','Coipo','Ñandú','Zorrito','Güiña','Pidén'];
/* ---------- mundo compartido: qué se manda ---------- */
/* Los datos fijos del juego son iguales en todos los equipos: se nombran por su número. El resto viaja una vez y después solo lo que cambia. */
const FIJO=new Map(),FIJOL=[];
{const mete=v=>{if(v===null||typeof v!='object'&&typeof v!='function'||FIJO.has(v))return;if(typeof v=='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)!==Object.prototype)return;FIJO.set(v,FIJOL.length);FIJOL.push(v);if(typeof v=='object')for(const k in v)mete(v[k])};
 for(const L of[HERO,LOOKS,SK,EL,FOES,BOSS,STAGES,WEAPONS,PETS,ITEMS,NPCS,ATK,PLAT,TRAMOS,DIFS,MONT,ANIMAL,ENC,MIEDO_J,COSA,EV,BICHOS,GEI,LIQ,REGALO,VENGA,RARO,MART,TROZO,FZA,FZI,FZU,ESC,EST_J])mete(L)}
/* cosas propias de cada equipo o que solo usa quien lleva la pelea */
const NOVA=new Set(['spr','sprK','an_','po_','pad','gen','hs','later','upd','land','from','hpS','hs1','yA_','lv_','v_']),NOVAG=new Set(['lat','fx','opt','ev','waves','S0','bosses','res']);
const REFE='\u0001',CONS='\u0002',RARN='\u0003',POSE='\u0004',NADA='\u0005';
const red0=v=>{const a=Math.abs(v);return a<10?Math.round(v*1000)/1000:a<1e5?Math.round(v*10)/10:Math.round(v)};
const llano=v=>{const p=Object.getPrototypeOf(v);return p===Object.prototype||p===null};
const esPose=v=>v!==null&&typeof v=='object'&&'jaw'in v&&'hr'in v&&'sa'in v;
class Codifica{
 constructor(){this.n=0;this.vivos=new Map()}
 valor(v){switch(typeof v){case'number':return Number.isFinite(v)?red0(v):RARN+v;case'string':case'boolean':return v;case'undefined':return NADA;case'function':{const i=FIJO.get(v);return i===undefined?undefined:CONS+i}}
  if(v===null)return null;const i=FIJO.get(v);if(i!==undefined)return CONS+i;if(Array.isArray(v))return v.map(e=>{const q=this.valor(e);return q===undefined?null:q});if(!llano(v))return undefined;return REFE+this.ve(v)}
 ve(o){let r=this.vivos.get(o);if(!r)this.vivos.set(o,r={id:++this.n,l:{},s:0});if(r.s!=this.s){r.s=this.s;this.cola.push(o,r)}return r.id}
 cambios(o,r){const l=r.l,d={};let hay=0;for(const k in o){if(NOVA.has(k)||o===g&&NOVAG.has(k))continue;let v=o[k];
   if((k=='p'||k=='po')&&esPose(v)){const a=l[k]&&typeof l[k]=='object'?l[k]:null,b={},c={};let h=0;for(const j in v){const e=this.valor(v[j]);if(e===undefined)continue;b[j]=e;if(!a||a[j]!==e){c[j]=e;h=1}}if(a)for(const j in a)if(!(j in b)){c[j]=NADA;h=1}l[k]=b;if(h){d[k]=[POSE,a?1:0,c];hay=1}continue}
   if(k=='props'&&o===g)v=v.filter(q=>Math.abs(q.x-g.cam-W/2)<W*1.1);
   const e=this.valor(v);if(e===undefined)continue;const c=e!==null&&typeof e=='object'?JSON.stringify(e):e;if(l[k]!==c||!(k in l)){l[k]=c;d[k]=e;hay=1}}
  for(const k in l)if(!(k in o)){delete l[k];d[k]=NADA;hay=1}return hay?d:null}
 foto(){this.s=(this.s||0)+1;this.cola=[];const id=this.ve(g),o=[];for(let i=0;i<this.cola.length;i+=2){const r=this.cola[i+1],d=this.cambios(this.cola[i],r);if(d)o.push(r.id,d)}
  const m=[];for(const[k,r]of this.vivos)if(r.s!=this.s){m.push(r.id);this.vivos.delete(k)}return{r:id,o,m}}}
class Arma{
 constructor(){this.t=new Map()}
 valor(e){if(typeof e=='string'){const c=e.charCodeAt(0);if(c==1)return this.t.get(+e.slice(1));if(c==2)return FIJOL[+e.slice(1)];if(c==3)return Number(e.slice(1));if(c==5)return undefined;return e}return Array.isArray(e)?e.map(v=>this.valor(v)):e}
 pon(f){const o=f.o;for(let i=0;i<o.length;i+=2)if(!this.t.has(o[i]))this.t.set(o[i],{});
  for(let i=0;i<o.length;i+=2){const t=this.t.get(o[i]),d=o[i+1];for(const k in d){if(k=='__proto__')continue;const e=d[k];if(Array.isArray(e)&&e[0]===POSE){if(!e[1]||!t[k])t[k]={};for(const j in e[2])if(j!='__proto__')t[k][j]=this.valor(e[2][j])}else t[k]=this.valor(e)}}
  for(const i of f.m)this.t.delete(i);return this.t.get(f.r)}}
/* ---------- la sala ---------- */
const limpio=(v,a,b,d=a)=>{v=+v;return Number.isFinite(v)?clamp(v,a,b):d};
/* lo que manda otro equipo se revisa siempre: nada fuera de los límites del juego */
function limpiaDino(d,h){d=d&&typeof d=='object'?d:{};const a=d.at||{},i=d.it||{},at={},it={};for(const k of'FMDA')at[k]=limpio(a[k],0,40,2)|0;for(const k in ITEMS)it[k]=limpio(i[k],0,ITEMS[k].max,0)|0;
  return{lv:limpio(d.lv,1,99)|0,xp:limpio(d.xp,0,1e6),pts:limpio(d.pts,0,400)|0,at,it,w:Object.hasOwn(WEAPONS,d.w)?d.w:HERO[h].w,pet:Object.hasOwn(PETS,d.pet)?d.pet:null,oro:limpio(d.oro,0,1e7)|0,pr:limpio(d.pr,0,36)|0,pt:limpio(d.pt,0,36)|0,ge:limpio(d.ge,0,9)|0,li:limpio(d.li,0,999)|0}}
const nombreOk=(s,d='Dino')=>{s=String(s||'').replace(/[\u0000-\u001f]/g,'').trim().slice(0,14);return s||d};
const RED={rol:null,fase:'sala',sala:null,jug:[],vistas:new Map(),pide:[],son:[],ev:[],fx:[],graba:0,W:0,
 /* identidad de este equipo y salas recordadas */
 mi(){const r=save.red=save.red||{};if(!r.u){r.u=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');r.n=pick(APODOS);r.s=[];store()}return r},
 ultima(){return this.mi().s[0]||null},
 recuerda(){const S=this.sala,r=this.mi();if(!S||!S.emp)return;r.s=[JSON.parse(JSON.stringify(S)),...r.s.filter(q=>q.id!=S.id)].slice(0,4);store()},
 net(o){NET.red(JSON.stringify(o))},di(c,m){NET.redDi(c,JSON.stringify(m))},
 /* a todos los que ya están adentro; quien espera permiso no recibe nada */
 todos(m){const s=JSON.stringify(m);for(const j of this.jug)if(j.c)NET.redDi(j.c,s)},
 busca(){if(!NET||this.rol)return;this.net({o:'busca'})},
 yoMismo(){const r=this.mi(),h=save.hid,d=charData(h);return{u:r.u,n:r.n,h,cd:{lv:d.lv,xp:d.xp,pts:d.pts,at:d.at,it:d.it,w:d.w,pet:d.pet,oro:d.oro,pr:d.pr,pt:d.pt,ge:gemas(),li:libresTot()}}},
 ficha(){const S=this.sala;return JSON.stringify({id:S.id,n:this.mi().n,c:this.jug.length,e:S.emp?1:0,f:this.fase,et:S.et,m:S.mi.map(q=>q.u),v:VERSION,rv:RED_V})},
 /* crear una sala nueva o levantar una anterior con su avance */
 crea(rec){this.limpia();this.rol='jefe';const y=this.yoMismo();this.jug=[{u:y.u,n:y.n,h:y.h,cd:charData(y.h),i:0,c:0}];
  if(rec){this.sala=JSON.parse(JSON.stringify(rec));if(!this.sala.mi.some(q=>q.u==y.u))this.sala.mi.push({u:y.u,n:y.n})}else this.sala={id:y.u.slice(0,6)+Date.now().toString(36),pr:0,et:0,ck:null,emp:0,mi:[{u:y.u,n:y.n}]};
  this.mide(1);this.net({o:'para'});this.net({o:'abre',i:this.ficha()});this.fase='sala';go2('sala')},
 entra(v){this.limpia();this.rol='invitado';this.est='conecta';this.lugar=v;this.net({o:'para'});this.net({o:'une',ip:v.ip,p:v.p});go2('sala')},
 limpia(){this.jug=[];this.pide=[];this.son=[];this.ev=[];this.fx=[];this.sala=null;this.fase='sala';this.cod=null;this.arma=null;this.fila=[];this.W=0;this.est='';this.vuelve=0;this.mia='';this.calla=0},
 /* salir: cada uno ya tiene guardado lo suyo */
 sale(aviso){if(!this.rol)return;const era=this.rol,ancho=this.W;this.guarda(1);this.recuerda();if(era=='jefe'){this.todos({t:'fin'});this.net({o:'cierra'})}else{this.di(-1,{t:'chau'});this.net({o:'sale'})}this.rol=null;this.limpia();this.vistas.clear();
  Game.mode='menu';Game.paused=false;Game.pag=null;Game.banner=null;Snd.music('menu');if(ancho)resize();go2('lan');if(aviso)toast(...aviso)},
 /* sala nueva: se parte donde todos ya llegaron. Cuando empieza, el avance es de la sala */
 mide(ini){const S=this.sala;if(!S.emp){const p=Math.min(35,...this.jug.map(j=>j.cd.pr));if(S.pr!=p||ini)S.et=S.pr=p}S.et=clamp(S.et,0,S.pr)},
 lista(){return this.jug.map(j=>({u:j.u,n:j.n,h:j.h,i:j.i,lv:j.cd.lv,au:j.au?1:0}))},
 avisaSala(){if(this.rol!='jefe')return;this.net({o:'info',i:this.ficha()});this.todos({t:'sala',s:this.sala,j:this.lista(),f:this.fase,p:this.pide.map(q=>({u:q.u,n:q.n,h:q.h,lv:q.cd.lv}))})},
 /* ---------- mensajes ---------- */
 lee(){if(!NET)return;const s=NET.redLee();if(s)for(const l of s.split('\n')){if(!l)continue;const a=l.indexOf('\t'),b=l.indexOf('\t',a+1),t=l[0],c=+l.slice(a+1,b),x=l.slice(b+1);try{this.llega(t,c,x)}catch(e){console.error(e)}}
  const h=performance.now();for(const[k,v]of this.vistas)if(h-v.t>4500)this.vistas.delete(k);
  if(this.rol=='invitado'&&this.vuelve&&h>this.vuelve){if(this.van++>9){this.sale(['Se perdió la sala','Tu avance quedó guardado']);return}this.vuelve=h+5000;this.net({o:'une',ip:this.lugar.ip,p:this.lugar.p})}
  if(this.rol=='jefe'){for(const j of[...this.jug])if(j.c){const q=h-j.t;const au=q>2500;if(au!=!!j.au){j.au=au;const p=pads[j.i];p.x=p.y=0;for(const k of BOT)p[k]=0;this.avisaSala()}if(q>90000)this.saca(j)}}},
 llega(t,c,x){if(t=='s'){const a=x.indexOf(' '),b=x.indexOf(' ',a+1),f=JSON.parse(x.slice(b+1));if(f&&typeof f.id=='string')this.vistas.set(f.id,{ip:x.slice(0,a),p:+x.slice(a+1,b),id:f.id,n:nombreOk(f.n),c:f.c|0,e:f.e|0,f:f.f,et:clamp(f.et|0,0,35),m:Array.isArray(f.m)?f.m:[],v:String(f.v||''),rv:f.rv|0,t:performance.now()});return}
  if(t=='n'){this.sale(['No se pudo crear la sala','Revisa que estés conectado al Wi-Fi']);return}
  if(this.rol=='jefe'){if(t=='x'){const j=this.jug.find(j=>j.c==c);if(j)this.saca(j);const n=this.pide.length;this.pide=this.pide.filter(q=>q.c!=c);if(n!=this.pide.length)this.avisaSala()}else if(t=='m')this.deInvitado(c,JSON.parse(x));return}
  if(this.rol!='invitado')return;
  if(t=='c'){const y=this.yoMismo();this.mia=JSON.stringify([y.h,y.cd]);this.di(-1,{t:'hola',rv:RED_V,v:VERSION,...y})}
  else if(t=='f'){if(this.est=='conecta'&&!this.vuelve){this.sale(['No se pudo entrar','Revisen que estén en la misma Wi-Fi']);return}if(this.est=='no')return;if(!this.vuelve){this.van=0;this.guarda(1)}this.vuelve=performance.now()+1200}
  else if(t=='m')this.deJefe(JSON.parse(x))},
 deInvitado(c,m){const j=this.jug.find(j=>j.c==c);if(j)j.t=performance.now();
  if(m.t=='hola'){if(j)return;const h=typeof m.h=='string'&&Object.hasOwn(HERO,m.h)?m.h:'chile',q={u:String(m.u).slice(0,32),n:nombreOk(m.n),h,cd:limpiaDino(m.cd,h),c,t:performance.now()},no=s=>{this.di(c,{t:'no',s});setTimeout(()=>NET&&this.net({o:'echa',c}),400)};
   if(m.rv!=RED_V||String(m.v)!=VERSION){no('La sala tiene la versión '+(VERSION||'de la página')+' y tú la '+(m.v||'de la página')+'. Actualicen los dos');return}
   const viejo=this.jug.find(j=>j.u==q.u);if(viejo){if(!viejo.c){no('Ya estás en esta sala');return}const era=viejo.c;this.saca(viejo);this.net({o:'echa',c:era})}
   if(this.jug.length>=CUPO){no('La sala está llena: ya son '+CUPO);return}
   if(!this.sala.emp||this.sala.mi.some(k=>k.u==q.u)){this.suma(q);return}
   this.pide=this.pide.filter(p=>p.u!=q.u);this.pide.push(q);this.di(c,{t:'espera'});gx('ok');this.avisaSala();return}
  if(!j)return;
  if(m.t=='in'){const p=pads[j.i],b=m.b|0;p.x=limpio(m.x,-1,1,0);p.y=limpio(m.y,-1,1,0);for(let i=0;i<BOT.length;i++)p[BOT[i]]=b>>i&1;if(typeof m.q=='string')for(const k of m.q.slice(0,6))if(k!='P'&&BOT.includes(k)){p[k]=p[k]||1;p.q.push(k);if(p.q.length>5)p.q.shift()}}
  else if(m.t=='dino'){if(this.fase=='sala'&&Object.hasOwn(HERO,m.h)){j.h=m.h;j.cd=limpiaDino(m.cd,m.h);j.n=nombreOk(m.n);this.mide();this.avisaSala()}}
  else if(m.t=='voto')this.vota(String(m.u),m.si);
  else if(m.t=='pausa'){if(Game.mode=='play'){this.pa=Game.paused=!!m.v;this.quien=m.v?j.n:''}}
  else if(m.t=='chau')this.saca(j)},
 deJefe(m){this.oido=performance.now();
  if(m.t=='f'){if(this.fila)this.fila.push(m);return}
  if(m.t=='si'){this.est='dentro';this.vuelve=0;return}
  if(m.t=='espera'){this.est='espera';this.vuelve=0;return}
  if(m.t=='no'){this.est='no';this.sale(['No se pudo entrar',String(m.s).slice(0,120)]);return}
  if(m.t=='fin'){this.recuerda();this.sale([nombreOk(this.lugar.n)+' cerró la sala','Cualquiera de ustedes puede recuperarla']);return}
  if(m.t=='sala'){const f=this.fase;this.sala=m.s;this.jug=m.j.map(j=>({...j,cd:{lv:j.lv}}));this.pide=m.p;this.fase=m.f;this.recuerda();if(f=='juego'&&m.f=='sala'&&Game.mode=='play'){this.guarda(1);this.alMenu();go2('sala')}return}
  if(m.t=='va'){this.arma=new Arma();this.fila=[];this.tj=0;this.W=limpio(m.W,900,1440,1067);this.fase='juego';Game.mode='menu';Game.paused=false;Game.pag=null;Game.banner=null;Game.vs=null;resize();UI.scr='sala';this.cargando=1;for(const p of pads)p.q.length=0;touch.clear();return}
  if(m.t=='gana'){this.ponTodo();if(Game.mode!='play')return;const p=yo(),d=charData(p.hid);this.guarda(1);p.cd=d;Game.stageDone();return}
  if(m.t=='pierde'){this.ponTodo();this.guarda(1);if(Game.mode=='play')Game.lose()}},
 /* alguien entra: a la sala o directo a la pelea que está en curso */
 suma(q){const S=this.sala;let i=1;while(this.jug.some(j=>j.i==i))i++;if(i>=CUPO)return;q.i=i;q.au=0;this.jug.push(q);const k=S.mi.find(k=>k.u==q.u);if(k)k.n=q.n;else S.mi.push({u:q.u,n:q.n});if(S.mi.length>30)S.mi.splice(1,1);Object.assign(pads[i],mkPad());this.mide();this.recuerda();this.di(q.c,{t:'si'});
  if(this.fase=='juego'&&g&&Game.mode=='play'){const p=mkPlayer(i,q.h,g.cam+W*.3,q.cd,q);p.y=-420;p.inv=3;g.ps.push(p);ponDif();this.di(q.c,{t:'va',W});this.cod=null}
  this.avisaSala();toast(q.n+' entró a la sala',HERO[q.h].n+', nivel '+q.cd.lv);gx('yupi')},
 saca(j){this.jug=this.jug.filter(k=>k!==j);if(this.fase=='juego'&&g){g.ps=g.ps.filter(p=>p.u!=j.u);if(this.rol=='jefe'&&g.ps.length)ponDif()}Object.assign(pads[j.i],mkPad());this.mide();this.avisaSala();toast(j.n+' salió de la sala','Puede volver a entrar cuando quiera')},
 vota(u,si){if(this.rol!='jefe'){this.di(-1,{t:'voto',u,si:si?1:0});this.pide=this.pide.filter(q=>q.u!=u);return}const q=this.pide.find(q=>q.u==u);if(!q)return;this.pide=this.pide.filter(p=>p!==q);if(si&&this.jug.length<CUPO)this.suma(q);else{this.di(q.c,{t:'no',s:si?'La sala se llenó':'Esta vez no te aceptaron en la sala'});setTimeout(()=>this.net({o:'echa',c:q.c}),400);this.avisaSala()}},
 /* ---------- etapas ---------- */
 empieza(n=0){const S=this.sala,E=STAGES[S.et];S.emp=1;this.fase='juego';Game.ins=false;Game.last=[E,false];this.cod=null;this.todos({t:'va',W});scBg=null;UI.scr='play';UI.t=0;Game.vs=null;Game.pag=null;for(const p of pads){p.q.length=0;for(const k of BOT)p[k]=0}touch.clear();this.antes();startStage(E,{parte:n,jug:this.jug});this.graba=0;this.recuerda();this.avisaSala()},
 parte(){const k=this.sala&&this.sala.ck;return k&&k.i==this.sala.et?k.n:0},
 punto(n){if(this.rol!='jefe')return;const S=this.sala;S.ck={i:g.S0.i,n};this.recuerda();this.avisaSala()},
 /* la sala avanza de a una etapa */
 gano(i){if(this.rol!='jefe')return;const S=this.sala;if(i==S.pr)S.pr=Math.min(35,i+1);S.et=Math.min(S.pr,i+1);S.ck=null;this.recuerda()},
 alMenu(){Game.mode='menu';Game.paused=false;Game.pag=null;Game.banner=null;Snd.music('menu')},
 aSala(){this.alMenu();if(this.rol=='jefe'){this.fase='sala';this.net({o:'info',i:this.ficha()});this.avisaSala()}go2('sala')},
 /* quien tiene menos nivel recibe golpes más suaves: juega con su propio dino y no estorba ni se aburre */
 alivio(p){const m=Math.max(...g.ps.map(q=>q.cd.lv));return clamp((p.cd.lv+6)/(m+6),.35,1)},
 /* ---------- quien lleva la pelea ---------- */
 antes(){if(this.rol!='jefe')return;this.graba=1;if(g)for(const b of g.fx)b.v_=1},
 despues(){this.graba=0;if(this.rol!='jefe'||!g)return;for(const b of g.fx)if(!b.v_){b.v_=1;if(this.fx.length<160)this.fx.push(b)}this.pasos=(this.pasos||0)+1},
 anota(...a){if(this.graba&&this.rol=='jefe'&&this.ev.length<20)this.ev.push(a)},
 suena(k){if(this.graba&&this.son.length<14&&!this.son.includes(k))this.son.push(k)},
 emite(ya){if(this.rol!='jefe'||!g||this.jug.length<2){this.fx.length=this.son.length=this.ev.length=0;this.cod=null;this.pasos=0;return}const h=performance.now();if(!ya&&(this.pasos|0)<2&&h-(this.te||0)<90)return;this.te=h;
  const f={t:'f',n:this.pasos||0};if(!this.cod){this.cod=new Codifica();f.z=1}Object.assign(f,this.cod.foto());f.fx=this.fx.map(b=>{const q={};for(const k in b)if(k!='v_'&&k!='an_')q[k]=typeof b[k]=='number'?red0(b[k]):b[k];return q});f.s=this.son;f.e=this.ev;f.tm=red0(time*10)/10;f.mu=Snd.song;f.pa=Game.paused?1:0;if(f.pa&&this.quien)f.qp=this.quien;
  const P=Game.pag;if(P)f.pg=[P.n,red0(P.t),red0(P.dur||1e6)];this.todos(f);this.fx=[];this.son=[];this.ev=[];this.pasos=0},
 /* ---------- quien juega de invitado ---------- */
 botones(){const p=pads[0],h=performance.now(),q=p.q.splice(0).filter(k=>k!='P').join('');let b=0;for(let i=0;i<BOT.length;i++)if(p[BOT[i]])b|=1<<i;const x=red0(p.x),y=red0(p.y),k=x+','+y+','+b;if(!q&&k==this.ub&&h-this.uh<(this.quieto=x||y||b?60:250))return;this.ub=k;this.uh=h;const m={t:'in',x,y,b};if(q)m.q=q;this.di(-1,m)},
 aplica(f){if(f.z||!this.arma)this.arma=new Arma();const nuevo=f.z||!g;if(g&&!nuevo){const F=g.fx;g.fx=[];recuerda();g.fx=F}
  const F=g&&!f.z?g.fx:[],G=this.arma.pon(f);if(!G||!G.S)return;const pt=this.th;g=G;g.fx=F;if(!g.lat)g.lat=[];if(f.z)g.an_=null;for(const b of f.fx)F.push(b);
  const y=this.mi().u;g.ps.forEach(p=>{p.pad=p.u==y?pads[0]:p.pad&&p.pad!==pads[0]?p.pad:mkPad()});
  const th=g.S.th+'|'+g.S.i+'|'+g.parte;if(th!=pt||f.z){this.th=th;if(f.z)SPR.clear();buildBg(g.S.th);preparar()}
  if(Math.abs(time-f.tm)>.2)time=f.tm;for(const k of f.s)gx(k);for(const[k,a,b,c0]of f.e){if(k=='t')toast(a,b);else if(k=='b')Game.banner={a,b,t:0};else if(k=='v')Game.vs={n:a,id:b,t:0};else if(k=='logro')award(a);else if(k=='j')Snd.jolgorio(a);else if(k=='d')Snd.duck();else if(k=='m')this.apunta(a,b,c0)}
  if(Snd.song!=f.mu&&!(Snd.song=='cumbia'&&f.mu==null))Snd.music(f.mu);
  if(performance.now()>(this.calla||0)){Game.paused=!!f.pa;this.pa=Game.paused;this.quien=f.qp||''}
  if(f.pg){const P=Game.pag;if(!P||P.n!=f.pg[0])Game.pag={t:f.pg[1],n:f.pg[0],Q:parteDe(STAGES[g.S.i],f.pg[0]),N:nPartes(g.S.i),S:STAGES[g.S.i],done:0,dur:f.pg[2]};else{P.dur=f.pg[2];if(Math.abs(P.t-f.pg[1])>.25)P.t=f.pg[1]}}else Game.pag=null},
 ponTodo(){while(this.fila&&this.fila.length)this.aplica(this.fila.shift())},
 /* avanza lo recibido al mismo ritmo en que ocurrió; si se junta mucho, se pone al día */
 reproduce(dt){const Q=this.fila;this.tj+=dt;let n=0;while(Q.length&&(this.tj>=(this.per||0)||Q.length>3)&&n++<30){this.tj=Math.max(0,Math.min(this.tj-(this.per||0),.02));const f=Q.shift();this.aplica(f);this.per=clamp((f.n||2)/60,1/60,.1);this.cargando=0;if(g&&g.S&&Game.mode!='play'&&this.fase=='juego'){Game.mode='play';UI.scr='play';UI.t=0}}return clamp(this.tj/(this.per||1/30),0,1)},
 /* lo ganado en la pelea queda guardado en el equipo de cada uno */
 guarda(ya){if(this.rol!='invitado'||!g||!this.arma)return;const h=performance.now();if(!ya&&h-(this.tg||0)<2500)return;this.tg=h;const p=yo();if(!p||p.u!=this.mi().u||p.hid!=save.hid)return;const d=charData(p.hid),n=limpiaDino(p.cd,p.hid);if(n.lv<d.lv||n.lv==d.lv&&n.xp<d.xp)return;
  for(const k of['lv','xp','pts','at','it','oro'])d[k]=n[k];if(n.pet&&!d.pet&&save.pets[n.pet])d.pet=n.pet;store()},
 /* descubrimientos: valen para todos los de la sala */
 marca(k,a,b){this.anota('m',k,a,b)},
 apunta(k,a,b){if(!['weaps','pets','miedos','mont','bich','ent','lib'].includes(k)||typeof a=='object')return;const L=save[k]=save[k]||{};if(k=='weaps'&&Object.hasOwn(WEAPONS,a)&&!L[a])(save.nw=save.nw||{})[a]=1;if(k=='lib'){if(!(a>=0&&a<36))return;(L[a|0]=L[a|0]||{})[String(b).slice(0,8)]=1}else if(k=='weaps'?Object.hasOwn(WEAPONS,a):k=='pets'?Object.hasOwn(PETS,a):/^\w{1,16}$/.test(a)&&a!='__proto__')L[a]=1;store()},
 /* pausa: quien la pone, la pone para todos; cualquiera puede seguir */
 pausa(){if(!this.rol||Game.mode!='play'){this.pa=false;return}if(Game.paused!=!!this.pa){this.pa=Game.paused;if(this.rol=='invitado'){this.di(-1,{t:'pausa',v:Game.paused?1:0});this.calla=performance.now()+500}else this.quien=Game.paused?this.mi().n:''}},
 /* un cuadro del invitado durante la pelea */
 cuadro(X,dt){this.botones();const k=this.reproduce(Game.paused?1:dt);if(Game.mode!='play'){return}this.guarda();
  if(Game.paused){uiBegin();drawWorld(X);drawPause(X)}
  else{nav=null;uiBegin();UI.foc=null;pasaFx(dt);levanta(dt);sacude();
   if(Game.pag){if(Game.pag.t<.5||Game.pag.t>Game.pag.dur-.46)drawWorld(X);drawPagina(X)}
   else{const F=g.fx;entreMedio(k,()=>drawWorld(X));TXR=1;try{g.ent?drawEntrada(X):drawHud(X)}finally{TXR=0}drawBanner(X);drawCine(X)}}
  const q=performance.now()-(this.oido||0);if(this.vuelve||q>2500){const s=this.vuelve?'Volviendo a conectar…':'Esperando a '+nombreOk(this.lugar.n)+'…';plank(X,W/2-190,H/2-34,380,68,'#5a4a6a','#3a2e4a',16);txt(X,s,W/2,H/2+2,28,'#ffe95a','center',{max:350});if(q>6000&&btn(X,'reds',W/2-110,H/2+44,220,52,'Salir de la sala',{c:'r',n:23}))this.sale()}},
 /* solicitud para entrar: la puede responder cualquiera de los que ya están */
 solicitud(X){const q=this.pide[0];if(!q||Game.pag)return;const w=Math.min(620,W-40),x=W/2-w/2,y=Game.mode=='play'?136:Math.round(H*.36),h=108;plank(X,x,y,w,h,'#fff3d6','#d9bf94',18);txt(X,q.n+' quiere entrar',x+22,y+30,28,'#ffcf4a','left',{max:w-330});txt(X,(HERO[q.h]||HERO.chile).n+' · Nivel '+(q.lv||q.cd&&q.cd.lv||1),x+22,y+60,20,'#7b4a34','left',{b:1,flat:1,max:w-330});txt(X,'Jugará con su propio dino',x+22,y+86,17,'#7b4a34','left',{b:1,flat:1,max:w-330});
  if(btn(X,'pi_si',x+w-300,y+22,150,64,'Aceptar',{c:'v',n:28}))this.vota(q.u,1);else if(btn(X,'pi_no',x+w-140,y+22,120,64,'Ahora no',{c:'r',n:23}))this.vota(q.u,0)}};
/* mi jugador: en la sala no siempre es el primero */
const yo=()=>RED.rol&&g.ps.find(p=>p.u==RED.mi().u)||g.ps[0];
const aMapa=()=>RED.rol?'sala':UI.casa||'map';
/* ---------- escribir el nombre ---------- */
function pideNombre(){const r=RED.mi(),d=document.createElement('div'),i=document.createElement('input'),b=document.createElement('button');d.className='nombre';i.maxLength=14;i.value=r.n;i.setAttribute('aria-label','Tu nombre');i.autocomplete='off';b.textContent='Listo';const fin=()=>{if(!d.isConnected)return;r.n=nombreOk(i.value,r.n);store();d.remove();cv.focus()};
  for(const e of['keydown','keyup'])i.addEventListener(e,q=>{q.stopPropagation();if(e=='keydown'&&(q.key=='Enter'||q.key=='Escape'))fin()});b.onclick=fin;d.append(i,b);document.body.append(d);if(rot)d.style.transform='rotate(90deg)';i.focus();i.select()}
/* ---------- pantallas ---------- */
const enPalabras=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' y '+L[L.length-1];
SCR.lan=X=>{scene('muelle');drawBg(X,300+time*6,time);dim(X,.4);title(X,'Jugar en la misma Wi-Fi');if(backBtn(X,()=>{NET&&RED.net({o:'fin'});go2('title')}))return;
 if(!NET){const w=Math.min(760,W-60);plank(X,W/2-w/2,150,w,250,'#fff3d6','#d9bf94',20);txt(X,'Funciona en la app y en el programa',W/2,200,34,'#ffcf4a','center',{max:w-40});para(X,'En la página web no se puede. Instala la app de Android o el programa de Windows en cada equipo, conéctalos a la misma Wi-Fi y vuelve a tocar este botón.',W/2,250,24,w-80,INK,'center',{b:1,flat:1});return}
 const r=RED.mi(),h=performance.now();if(h-(RED.tb||0)>3000){RED.tb=h;RED.busca()}
 const lw=Math.min(420,W*.42),x=26,U=RED.ultima();UI.def='crear';
 if(btn(X,'crear',x,96,lw,96,'Crear sala',{c:'v',n:42,dy:-12,sub:'Sin código: los demás la ven y entran'}))return RED.crea();
 if(U){const o=U.mi.filter(q=>q.u!=r.u).map(q=>q.n);if(btn(X,'recu',x,208,lw,96,'Recuperar sala anterior',{c:'a',n:32,dy:-12,sub:(o.length?'Con '+enPalabras(o.slice(0,3))+' · ':'')+'Etapa '+(U.et+1)+': '+STAGES[U.et].n})){const v=RED.vistas.get(U.id);return v?RED.entra(v):RED.crea(U)}}
 else{plank(X,x,208,lw,96,'#8f8a94','#66616c',18);txt(X,'Recuperar sala anterior',x+lw/2,244,28,'#d8d4dc','center',{max:lw-24});txt(X,'Aparecerá cuando jueguen su primera etapa',x+lw/2,280,17,'#fffbe0','center',{b:1,max:lw-24,lw:4})}
 if(btn(X,'nom',x,320,lw,60,'Tu nombre: '+r.n,{c:'z',n:27}))pideNombre();
 para(X,'Todos en la misma Wi-Fi, o conectados a la zona Wi-Fi de uno de los celulares. Hasta '+CUPO+' jugadores, cada uno con su dino y su nivel.',x+6,412,20,lw-12,'#fff','left',{b:1,lw:4});
 const x1=x+lw+22,w1=W-x1-26;plank(X,x1,96,w1,H-126,'#fff3d6','#d9bf94',20);txt(X,'Salas cerca de ti',x1+w1/2,126,30,'#ffcf4a','center');const L=[...RED.vistas.values()].sort((a,b)=>a.n<b.n?-1:1).slice(0,5);
 if(!L.length){txt(X,'Buscando'+'.'.repeat(1+(time*2|0)%3),x1+w1/2,250,30,'#7b4a34','center',{b:1,flat:1});para(X,'Pide a alguien que toque «Crear sala». Aparecerá aquí sola.',x1+w1/2,292,20,w1-60,'#7b4a34','center',{b:1,flat:1})}
 L.forEach((v,i)=>{const y=152+i*78,mio=v.m.includes(r.u),ll=v.c>=CUPO,ot=v.rv!=RED_V||v.v!=VERSION;plank(X,x1+14,y,w1-28,68,'#fffbe8','#e0cfa4',14,5);txt(X,'Sala de '+v.n,x1+32,y+24,25,'#ffcf4a','left',{max:w1-230});txt(X,ot?'Tiene otra versión del juego: actualicen':v.c+' de '+CUPO+' · '+(v.e?'Van en «'+STAGES[v.et].n+'»':'Recién creada'),x1+32,y+51,17,'#7b4a34','left',{b:1,flat:1,max:w1-230});if(btn(X,'v'+i,x1+w1-180,y+8,150,52,ll?'Llena':!v.e?'Entrar':mio?'Volver':'Pedir entrar',{c:v.e&&!mio?'a':'v',n:23,off:ll||ot}))RED.entra(v)})};
SCR.sala=X=>{scene('fiesta');drawBg(X,300,time);dim(X,.45);const jefe=RED.rol=='jefe',S=RED.sala,r=RED.mi();if(!RED.rol){go2('lan');return}
 if(!jefe&&(RED.est!='dentro'||!S||RED.cargando)){const nm=nombreOk(RED.lugar.n);title(X,'Sala de '+nm);if(backBtn(X,()=>RED.sale()))return;RED.fase=='juego'&&RED.cuadroCarga();dino(X,HERO[save.hid].look,W/2,430,1.1);txt(X,RED.est=='espera'?'Esperando que te acepten…':RED.cargando?'Entrando a la pelea…':'Entrando…',W/2,500,34,'#ffe95a','center',{max:W-60});if(RED.est=='espera')txt(X,'Ya van jugando. Cualquiera de la sala puede decir que sí',W/2,540,21,'#fff','center',{b:1,max:W-60});return}
 title(X,jefe?'Tu sala':'Sala de '+nombreOk((RED.jug.find(j=>j.i==0)||RED.lugar).n));if(backBtn(X,()=>RED.sale(),'Salir'))return;
 if(!jefe){const y=RED.yoMismo(),k=JSON.stringify([y.h,y.cd]);if(k!=RED.mia){RED.mia=k;RED.di(-1,{t:'dino',...y})}}
 else{const j=RED.jug[0];if(j.h!=save.hid||RED.mia!=r.n+j.cd.lv+j.cd.pr){j.h=save.hid;j.cd=charData(save.hid);j.n=r.n;RED.mia=r.n+j.cd.lv+j.cd.pr;RED.mide();RED.avisaSala()}}
 const w=(W-52)/CUPO-8,y=92,h=302;for(let i=0;i<CUPO;i++){const x=26+i*(w+8),j=RED.jug.find(j=>j.i==i),mio=j&&j.u==r.u;plank(X,x,y,w,h,j?mio?'#fffbe8':'#fff3d6':'#8d8396',j?mio?JC[i]:'#d9bf94':'#655c70',18,mio?9:6);
  if(!j){txt(X,'?',x+w/2,y+130,80,'#ffffff66','center',{flat:1});txt(X,'Esperando',x+w/2,y+210,21,'#fff','center',{b:1,max:w-16});continue}
  const Q=HERO[j.h]||HERO.chile;X.save();X.beginPath();X.rect(x+4,y+4,w-8,h-8);X.clip();if(j.au)X.globalAlpha=.5;dino(X,Q.look,x+w/2-6,y+214,Math.min(.62,w/280)*(Q.look.scale||1));X.restore();txt(X,j.n+(mio?' (tú)':''),x+w/2,y+24,23,JC[i],'center',{max:w-14});txt(X,Q.n,x+w/2,y+232,20,'#fff','center',{max:w-14});txt(X,j.au?'Se alejó un momento':'Nivel '+j.cd.lv,x+w/2,y+256,19,'#ffe95a','center',{max:w-14});
  if(mio){const L=ROSTER.filter(unlocked),k=L.findIndex(q=>q.id==save.hid),va=d=>{Game.hid=save.hid=L[(k+d+L.length)%L.length].id;save.co[0]=save.hid;charData(save.hid);store()};if(L.length>1){if(btn(X,'dl',x+8,y+h-38,Math.min(66,w*.4),44,'<',{n:26,c:'a'}))va(-1);if(btn(X,'dr',x+w-8-Math.min(66,w*.4),y+h-38,Math.min(66,w*.4),44,'>',{n:26,c:'a'}))va(1)}}}
 const E=STAGES[S.et],yb=412;plank(X,26,yb,W-52,72,'#5a4a6a','#3a2e4a',18);txt(X,'Mundo '+E.w+' · Etapa '+(S.et+1)+' de 36',W/2,yb+22,19,'#ffe3a0','center',{b:1,lw:4});txt(X,E.n+(RED.parte()?' · Parte '+(RED.parte()+1):''),W/2,yb+48,29,'#fff','center',{max:W-420});
 if(jefe){const va=d=>{S.et=clamp(S.et+d,0,S.pr);RED.avisaSala()};if(btn(X,'el',40,yb+9,130,54,'< Anterior',{n:21,off:S.et<1}))va(-1);if(btn(X,'er',W-170,yb+9,130,54,'Siguiente >',{n:21,off:S.et>=S.pr}))va(1)}
 UI.def='ok';const D0=RED.jug.find(j=>j.u==r.u),ti=SHOPS.filter(q=>q.at<=charData(save.hid).pr);
 if(btn(X,'mio',26,502,190,62,'Mi dino',{c:'z',n:26})){UI.tab='at';go2('hoja');UI.tab='at';return}
 if(ti.length&&btn(X,'tie',226,502,170,62,'Tienda',{c:'m',n:26})){UI.shop=ti[ti.length-1];UI.msg=null;go2('shop');return}
 if(jefe){if(btn(X,'ok',W-306,496,280,74,RED.parte()?'¡Seguir!':'¡Jugar!',{c:'v',n:40})){RED.empieza(RED.parte());return}const D1=DIFS[save.opt.dif];if(btn(X,'dif',W-486,502,170,62,'Nivel: '+D1.n,{c:D1.c,n:22})){save.opt.dif=(save.opt.dif+1)%3;store()}}
 else txt(X,nombreOk((RED.jug.find(j=>j.i==0)||RED.lugar).n)+' elige la etapa y empieza',W-40,534,23,'#ffe95a','right',{max:W-460});
 txt(X,RED.jug.length<2?'Los demás tocan «Jugar en Wi-Fi» y verán tu sala':S.emp?'Etapas en orden: ganen una para abrir la siguiente':'Empiezan en la etapa que todos ya abrieron',W/2,586,16,'#fffbe0','center',{b:1,lw:4,max:W-60})};
RED.cuadroCarga=()=>{RED.reproduce(1/60)};
