'use strict';
/* Entrada: táctil, teclado y hasta 4 mandos. Cada jugador lee un "pad" con la misma forma. */
/* L golpe, H fuerte, J salto, S escudo, M magia, R voltereta, E poder, V correr, I usar, N cambiar, T burla, P pausa, Z agarrar, lanzar o usar la fuerza de la zona */
const BOT='LHJSMINPREVTZ';const mkPad=()=>{const p={x:0,y:0,q:[],on:false};for(const k of BOT)p[k]=0;return p};
const pads=[mkPad(),mkPad(),mkPad(),mkPad(),mkPad()]; // hasta 4 en el mismo equipo y hasta 5 en la misma Wi-Fi
const KM0={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d',Space:'J',KeyJ:'L',KeyK:'H',KeyL:'S',KeyI:'M',KeyU:'I',KeyO:'N',Enter:'P',Escape:'P',ShiftLeft:'V',ShiftRight:'V',KeyE:'R',KeyH:'R',KeyQ:'E',KeyY:'E',KeyT:'T',KeyG:'Z'};
let KM={...KM0};
/* ---------- cambiar botones ---------- */
/* save.opt.tec guarda {acción: tecla} y save.opt.man {acción: botón}; lo que no está ahí queda como viene */
const ACC=[['L','Golpe'],['H','Fuerte'],['J','Salto'],['S','Escudo'],['M','Magia'],['R','Voltereta'],['V','Correr'],['E','Poder'],['I','Usar objeto'],['N','Cambiar objeto'],['T','Burla'],['Z','Agarrar o zona']];
const PB0={J:0,R:1,L:2,H:3,E:4,V:5,S:6,M:7,Z:11};
const botonDe=a=>{const m=save&&save.opt.man;return m&&m[a]!==undefined?m[a]:PB0[a]};
const teclaDe=a=>{const m=save&&save.opt.tec;return m&&m[a]||Object.keys(KM0).find(c=>KM0[c]==a)};
function armaTeclas(){KM={...KM0};const m=save.opt.tec;for(const a in m)for(const c in KM)if(KM[c]==a)delete KM[c];for(const a in m)KM[m[a]]=a}
let oye=null;const FIJAS=['Enter','Escape','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
/* si la tecla o el botón ya lo usaba otra acción, se intercambian */
function asigna(a,v,tec){const o=save.opt,m=tec?o.tec:o.man,de=tec?teclaDe:botonDe,viejo=de(a);for(const[b]of ACC)if(b!=a&&(tec?KM[v]==b:de(b)===v))m[b]=viejo;m[a]=v;if(tec)armaTeclas();oye=null;store();gx('ok')}
/* ---------- qué mando es ---------- */
let MANDO='xb';const MANDOS={xb:'Xbox',ps:'PlayStation',nin:'Nintendo Switch',gen:'genérico'};
const tipoMando=q=>{const s=(q.id||'').toLowerCase();return/xbox|x-box|xinput|045e/.test(s)?'xb':/054c|sony|dualshock|dualsense|playstation|wireless controller/.test(s)?'ps':/057e|nintendo|switch|joy-?con|pro controller/.test(s)?'nin':'gen'};
const BN={xb:['A','B','X','Y','LB','RB','LT','RT','Ver','Menú','L3','R3','↑','↓','←','→'],ps:['✕','○','□','△','L1','R1','L2','R2','Share','Options','L3','R3','↑','↓','←','→'],nin:['B','A','Y','X','L','R','ZL','ZR','−','+','L3','R3','↑','↓','←','→']};BN.gen=BN.xb;
const TN={Space:'Espacio',ShiftLeft:'Shift',ShiftRight:'Shift der.',ControlLeft:'Ctrl',ControlRight:'Ctrl der.',AltLeft:'Alt',Tab:'Tab',Backspace:'Borrar',Semicolon:'Ñ',Comma:',',Period:'.',Slash:'-',Minus:"'",CapsLock:'Mayús'};
const nomTecla=c=>TN[c]||(c||'?').replace(/^(Key|Digit)/,'').replace('Numpad','Núm ');
/* nombre del botón de una acción según lo que se esté usando */
const nomBoton=a=>lastIn=='pad'?BN[MANDO][{I:12,N:14,T:13}[a]||botonDe(a)]:nomTecla(teclaDe(a));
/* ---------- vibración ---------- */
const mandoDe=[];
function vibra(i,f,ms){if(!save||!save.opt.vib)return;if(i==0&&lastIn=='touch'){try{navigator.vibrate&&navigator.vibrate(Math.round(ms*.35*f))}catch(e){}return}
  const m=mandoDe[i],v=m&&m.vibrationActuator;if(!v)return;try{const r=v.playEffect?v.playEffect('dual-rumble',{duration:ms,strongMagnitude:f,weakMagnitude:Math.min(1,f*.8)}):v.pulse&&v.pulse(f,ms);r&&r.catch&&r.catch(()=>{})}catch(e){}}
/* los remezones de la pantalla también se sienten en la mano */
let sacA=0;function sacude(){const s=g.shake;if(s>sacA+3&&s>=6)for(let i=0;i<4;i++)if(i==0||mandoDe[i])vibra(i,clamp(s/26,.2,1),90+s*8);sacA=s}
const held={};let hasTouch=false,lastIn='key',nav=null;
const press=(p,k)=>{p[k]=1;p.q.push(k);if(p.q.length>5)p.q.shift()};
addEventListener('keydown',e=>{if(oye&&oye.tec){e.preventDefault();if(e.repeat)return;if(e.code=='Escape'){oye=null;return}if(!FIJAS.includes(e.code)&&!/^F\d|Meta|^$/.test(e.code))asigna(oye.a,e.code,1);return}const k=KM[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(e.repeat)return;Snd.init();lastIn='key';held[k]=1;if(k=='V')pads[0].V=1;else if(k.length==1&&k>='A'&&k<='Z')press(pads[0],k);const n={l:'l',r:'r',u:'u',d:'d',J:'ok',L:'ok',P:e.code=='Escape'?'back':'ok',H:'back'}[k];if(n)nav=n});
addEventListener('keyup',e=>{const k=KM[e.code];if(!k)return;held[k]=0;if(k.length==1&&k>='A'&&k<='Z')pads[0][k]=0});
addEventListener('blur',()=>{for(const k in held)held[k]=0;for(const p of pads)for(const k of BOT)p[k]=0;touch.clear()});
/* punteros convertidos al sistema del juego, también cuando la pantalla está girada */
const ptr={x:0,y:0,down:false,hit:false,up:false,drag:0};const touch=new Map();let toGame=(x,y)=>[x,y];
const TB=()=>{const r=46,R=W-62,b=H-62;return{L:[R-104,b-4,r],H:[R-6,b-46,r],J:[R-196,b-24,r-4],S:[R-22,b-150,r-8],M:[R-122,b-108,r-6],I:[R-214,b-122,r-12],N:[R-278,b-92,22],E:[R-118,b-206,36],Z:[R-212,b-206,36]}};
const STK={x:118,y:H-112,r:72,x0:118,y0:H-112};
function pDown(e){Snd.init();const[x,y]=toGame(e.clientX,e.clientY);ptr.x=x;ptr.y=y;ptr.down=ptr.hit=true;ptr.sx=x;ptr.sy=y;ptr.drag=0;if(e.pointerType!='mouse')hasTouch=true;lastIn=e.pointerType=='mouse'?'mouse':'touch';
  if((Game.mode=='play'&&!Game.paused&&!Game.pag)||(Game.mode=='mini'&&MINI.k=='voley'&&!MINI.end)){let k=null,bd=1e9;if(showTouch()&&Game.mode=='play'&&x>W-96&&y<86)k='P';if(showTouch()&&!k){for(const[n,q]of Object.entries(TB())){if(n=='Z'&&!(Game.mode=='play'&&zonaHace(yo())))continue;const d=Math.hypot(x-q[0],y-q[1]);if(d<q[2]+14&&d<bd){bd=d;k=n}}if(!k&&x<W*.42&&y>H*.3)k='stick'}
    if(k){touch.set(e.pointerId,{k,x,y});if(k=='stick'){STK.x=clamp(x,96,W*.4);STK.y=clamp(y,H*.42,H-90)}else if(k=='S'&&Math.hypot(pads[0].x,pads[0].y)>.4)press(pads[0],'R');else press(pads[0],k);if(Game.mode=='play'||k!='P')ptr.hit=Game.mode=='mini'?ptr.hit:false}}}
function pMove(e){const[x,y]=toGame(e.clientX,e.clientY);const t=touch.get(e.pointerId);if(t){t.x=x;t.y=y;return}if(ptr.down)ptr.drag+=Math.abs(x-ptr.x)+Math.abs(y-ptr.y);ptr.dx=(ptr.dx||0)+(ptr.down?x-ptr.x:0);ptr.x=x;ptr.y=y}
function pUp(e){const t=touch.get(e.pointerId);if(t){if(t.k!='stick')pads[0][t.k]=0;touch.delete(e.pointerId)}if(ptr.down)ptr.up=true;ptr.down=false}
/* mouse en la pelea: izquierdo golpea, derecho es fuerte, la rueda apretada hace magia y girarla cambia el objeto */
const MB=['L','M','H','S','R'],raton=()=>!showTouch()&&Game.mode=='play'&&!Game.paused&&!Game.pag;let rueda=0;
function mDown(e){if(!raton())return;const[x,y]=toGame(e.clientX,e.clientY);if(x>W-90&&y<80)return;const k=MB[e.button];if(k){lastIn='mouse';press(pads[0],k)}}
function mUp(e){const k=MB[e.button];if(k&&!hasTouch)pads[0][k]=0}
function mRueda(){if(!raton()||performance.now()-rueda<180)return;rueda=performance.now();press(pads[0],'N')}
const showTouch=()=>hasTouch||matchMedia('(pointer:coarse)').matches;
const gpPrev=[];
function readInput(){
  const p=pads[0];let x=(held.r|0)-(held.l|0),y=(held.d|0)-(held.u|0),tv=false;p.V=held.V|0;
  for(const t of touch.values())if(t.k=='stick'){let a=(t.x-STK.x)/50,b=(t.y-STK.y)/50;const l=Math.hypot(a,b);tv=l>1.42;if(l>1){a/=l;b/=l}if(Math.abs(a)>.2)x=a;if(Math.abs(b)>.25)y=b;STK.kx=a;STK.ky=b}
  if(![...touch.values()].some(t=>t.k=='stick')){STK.kx=STK.ky=0;STK.x=lerp(STK.x,STK.x0,.2);STK.y=lerp(STK.y,STK.y0,.2)}if(tv)p.V=1;
  p.x=x;p.y=y;p.on=true;
  let gs=[];try{gs=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean)}catch(e){}
  const of=!RED.rol&&Game.n>gs.length?1:0;mandoDe.length=0;gs.slice(0,RED.rol?1:4-of).forEach((g,j0)=>{const i=j0+of,q=pads[i],b=n=>g.buttons[n]&&(g.buttons[n].pressed||g.buttons[n].value>.4)?1:0,pr=gpPrev[i]||{};q.on=true;mandoDe[i]=g;const B=a=>b(botonDe(a));
    const cr=g.buttons.map((_,n)=>b(n)),nuevo=cr.findIndex((v,n)=>v&&!(pr.cr||[])[n]);if(nuevo>=0){lastIn='pad';MANDO=tipoMando(g);if(oye&&!oye.tec){if(nuevo==9)oye=null;else if(nuevo<9||nuevo==10||nuevo==11){asigna(oye.a,nuevo);vibra(i,.5,120)}gpPrev[i]={...pr,cr,J:1,R:1,ok:1,no:1};return}}
    const usa=n=>Object.keys(PB0).some(a=>botonDe(a)==n);
    // la cruceta mueve al dino solo si la palanca nunca se ha usado; si no, sirve para los objetos
    if(Math.abs(g.axes[0])>.5||Math.abs(g.axes[1])>.5)q.ana=1;const cz=!q.ana||Game.mode!='play';
    const ax=Math.abs(g.axes[0])>.22?g.axes[0]:cz?b(15)-b(14):0,ay=Math.abs(g.axes[1])>.22?g.axes[1]:cz?b(13)-b(12):0;if(ax||i)q.x=ax;if(ay||i)q.y=ay;
    const m={J:B('J'),R:B('R'),L:B('L'),H:B('H'),S:B('S'),M:B('M'),E:B('E')|(usa(11)?0:b(11)),Z:B('Z'),P:b(9)};if(q.ana){m.N=b(14)|b(15);m.I=b(12);m.T=b(13)}else{m.N=usa(8)?0:b(8);m.I=0}m.cr=cr;
    const c3=usa(10)?0:b(10);if(c3&&!pr.c3)q.trot=!q.trot;m.c3=c3;if(Math.hypot(ax,ay)<.2)q.trot=false;const rv=B('V')|(q.trot?1:0);if(rv||i)q.V=rv;
    // palanca derecha: voltereta hacia donde apuntes
    const rx=g.axes[2]||0,ry=g.axes[3]||0,rs=Math.hypot(rx,ry)>.65?1:0;if(rs&&!pr.rs){q.x=rx;q.y=ry;press(q,'R');lastIn='pad'}m.rs=rs;
    for(const k in m){if(k.length>1)continue;if(m[k]&&!pr[k]){press(q,k);lastIn='pad';Snd.init()}if(!m[k]&&pr[k])q[k]=0}
    // en los menús, aceptar y volver no cambian aunque se cambien los botones; en Nintendo aceptar es la A, a la derecha
    const nn=tipoMando(g)=='nin';m.ok=b(nn?1:0);m.no=b(nn?0:1);
    const nv=[ax<-.5,ax>.5,ay<-.5,ay>.5];['l','r','u','d'].forEach((n,j)=>{if(nv[j]&&!(pr.nv||[])[j]){nav=n;lastIn='pad'}});if(m.ok&&!pr.ok)nav='ok';if(m.no&&!pr.no)nav='back';m.nv=nv;gpPrev[i]=m});
  return gs.length;
}
/* ---------- dibujo de los botones ---------- */
/* botón de mando con sus colores; b es el número del botón */
function dibBoton(X,b,x,y,r=17,t=MANDO){const s=BN[t][b]||'?';X.save();X.translate(x,y);X.lineJoin='round';const redondo=b<4;X.beginPath();if(redondo)X.arc(0,0,r,0,7);else X.roundRect(-r*1.45,-r*.82,r*2.9,r*1.64,r*(b<8?.5:.8));X.fillStyle=t=='nin'&&redondo?'#4a4650':'#2b2733';X.fill();X.lineWidth=4;X.strokeStyle=INK;X.stroke();X.fillStyle='#ffffff22';X.beginPath();redondo?X.ellipse(0,-r*.4,r*.65,r*.35,0,0,7):X.roundRect(-r*1.25,-r*.66,r*2.5,r*.5,r*.25);X.fill();
  const co=t=='ps'?['#8ab4ff','#ff7a7a','#ff9ad8','#6ee0b0']:t=='nin'?['#fff','#fff','#fff','#fff']:['#8fe04a','#ff6a5a','#5ab4ff','#ffd24a'];
  if(t=='ps'&&redondo){const u=r*.46;X.strokeStyle=co[b];X.lineWidth=r*.2;X.beginPath();if(b==0){X.moveTo(-u,-u);X.lineTo(u,u);X.moveTo(u,-u);X.lineTo(-u,u)}else if(b==1)X.arc(0,0,u*1.1,0,7);else if(b==2)X.rect(-u,-u,u*2,u*2);else{X.moveTo(0,-u*1.1);X.lineTo(u*1.1,u*.8);X.lineTo(-u*1.1,u*.8);X.closePath()}X.stroke()}
  else txt(X,s,0,1,redondo?r*1.15:r*.95,redondo?co[b]:'#fff','center',{b:1,flat:1,max:r*2.6});X.restore()}
function dibTecla(X,s,x,y,h=32,al='center'){X.font=FT(h*.56,1);const w=Math.max(h,X.measureText(s).width+h*.6),x0=al=='center'?x-w/2:al=='right'?x-w:x;plank(X,x0,y-h/2,w,h,'#fffdf2','#cfc6b4',8,4);txt(X,s,x0+w/2,y,h*.56,INK,'center',{b:1,flat:1});return w}
