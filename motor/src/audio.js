'use strict';
/* Música y parte de los sonidos sintetizados; los golpes y voces son grabaciones CC0 (sonidos.js). */
const Snd={ctx:null,on:true,mus:true,song:null,step:0,next:0,
 init(){if(this.ctx)return this.ctx.resume&&this.ctx.resume();try{const A=window.AudioContext||window.webkitAudioContext;this.ctx=new A();this.out=this.ctx.createDynamicsCompressor();this.out.connect(this.ctx.destination);this.mg=this.ctx.createGain();this.mg.gain.value=.22;this.mg.connect(this.out);this.sg=this.ctx.createGain();this.sg.gain.value=.4;this.sg.connect(this.out);
  const n=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nz=n;this.buf={};for(const k in SONIDOS)this.buf[k]=[];for(const k in SONIDOS)SONIDOS[k].forEach(b=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;this.ctx.decodeAudioData(u,q=>this.buf[k].push(q),()=>{})})}catch(e){this.ctx=null}},
 vol:{hit:.75,hit2:1,swing:.35,swing2:.5,paso:.3,aplauso:.6,risa:.7},
 real(k,t){const L=this.buf&&this.buf[k];if(!L||!L.length)return false;const c=this.ctx,s=c.createBufferSource(),a=c.createGain();s.buffer=L[Math.random()*L.length|0];s.playbackRate.value=.92+Math.random()*.18;a.gain.value=(this.vol[k]||.8)*1.5;s.connect(a);a.connect(this.sg);s.start(t);return true},
 // baja la música un momento para que se luzca un poder
 duck(){RED.anota('d');if(!this.ctx)return;const v=this.mg.gain,t=this.ctx.currentTime;v.cancelScheduledValues(t);v.setValueAtTime(.05,t);v.linearRampToValueAtTime(.22,t+1.6)},
 jolgorio(d){RED.anota('j',d);const o=this.song;this.music('cumbia');clearTimeout(this.jt);this.jt=setTimeout(()=>{if(this.song=='cumbia')this.music(o)},d*1000)},
 tone(f,t,d,type,v,to,g){const c=this.ctx,o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(g||this.sg);o.start(t);o.stop(t+d+.02)},
 noise(t,d,f,v,q=1,g,type='bandpass'){const c=this.ctx,s=c.createBufferSource(),b=c.createBiquadFilter(),a=c.createGain();s.buffer=this.nz;b.type=type;b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(a);a.connect(g||this.sg);s.start(t,Math.random()*.5,d+.02)},
 last:{},
 play(k){RED.suena(k);const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime;if(t-(this.last[k]||0)<.035)return;this.last[k]=t;if(this.real(k,t)&&!['hurt','win'].includes(k))return;const T=(...a)=>this.tone(...a),N=(...a)=>this.noise(...a);if(k=='lejos'){N(t,1.9,95,.55,.7,0,'lowpass');N(t+.35,1.5,60,.5,.7,0,'lowpass');return}
  ({swing(){N(t,.13,1500,.35,.8)},swing2(){N(t,.22,700,.5,.8)},hit(){N(t,.09,900,.8,.7);T(190,t,.1,'square',.25,70)},hit2(){N(t,.18,420,1,.6);T(130,t,.2,'square',.4,40)},ooh(){T(300,t,.4,'triangle',.2,200)},block(){T(1200,t,.09,'square',.18,800);N(t,.06,3500,.4,2)},
   jump(){T(260,t,.14,'square',.16,560)},land(){N(t,.09,260,.5,.7)},coin(){T(1050,t,.07,'square',.14);T(1570,t+.06,.13,'square',.14)},item(){[523,659,784].forEach((f,i)=>T(f,t+i*.06,.13,'triangle',.3))},lvl(){[523,659,784,1046,1318].forEach((f,i)=>T(f,t+i*.08,.24,'square',.18))},
   hurt(){Snd.real('auch',t);T(240,t,.2,'sawtooth',.26,90)},die(){T(420,t,.7,'sawtooth',.28,50)},boom(){N(t,.55,130,1.4,.5,0,'lowpass');T(95,t,.5,'sine',.8,28)},zap(){for(let i=0;i<5;i++)T(900+Math.random()*1500,t+i*.03,.05,'sawtooth',.14)},ice(){[1800,2300,2900].forEach((f,i)=>T(f,t+i*.04,.18,'triangle',.18))},fire(){N(t,.4,520,.7,.6);T(120,t,.35,'sawtooth',.14,60)},
   magic(){T(400,t,.3,'triangle',.3,1300)},bow(){T(700,t,.09,'triangle',.3,240);N(t,.08,2600,.2)},roar(){T(110,t,.85,'sawtooth',.45,46);N(t,.85,330,.6,.7)},yawn(){T(210,t,.55,'sawtooth',.2,330);T(330,t+.5,.8,'sawtooth',.2,90)},ui(){T(620,t,.05,'square',.11)},ok(){T(620,t,.05,'square',.12);T(930,t+.05,.09,'square',.12)},no(){T(200,t,.16,'square',.16,130)},
   talk(){T(180+Math.random()*160,t,.05,'square',.09)},win(){[523,523,523,698,880,784,698,1046].forEach((f,i)=>T(f,t+[0,.12,.24,.36,.56,.72,.86,1][i],.22,'square',.2))},drop(){T(600,t,.18,'triangle',.25,200)},dig(){N(t,.12,600,.6,1)},miau(){T(480,t,.16,'sawtooth',.12,980);T(980,t+.15,.34,'sawtooth',.13,430);N(t,.1,3200,.12,2)},cacareo(){for(let i=0;i<4;i++)T(620+i*30,t+i*.09,.07,'square',.1,420);T(700,t+.38,.24,'square',.12,1150)},balido(){for(let i=0;i<7;i++)T(430+(i%2)*60,t+i*.06,.07,'sawtooth',.11,390)},quejido(){for(let i=0;i<3;i++)T(1150,t+i*.17,.14,'triangle',.2,560)}}[k]||(()=>{}))()},
 // canciones: compás, tempo, bajo por compás, melodía por pasos
 songs:{
  menu:{b:112,st:12,p:'cueca',ch:[[0,4,7],[7,11,14],[0,4,7],[5,9,12]],rt:48,m:[12,0,16,19,0,16,17,0,14,12,0,0,14,0,17,23,0,17,16,0,14,12,0,0],s:'square'},
  cueca:{b:126,st:12,p:'cueca',ch:[[0,4,7],[0,4,7],[7,11,14],[0,4,7]],rt:50,m:[12,12,16,19,0,16,12,0,16,19,0,24,23,0,21,19,0,17,16,0,14,12,0,0],s:'square'},
  cumbia:{b:98,st:16,p:'cumbia',ch:[[0,3,7],[5,8,12],[7,11,14],[0,3,7]],rt:45,m:[12,0,0,15,0,12,0,19,0,17,15,0,12,0,0,0,15,0,0,17,0,20,0,19,0,17,15,0,14,0,0,0],s:'triangle'},
  batalla:{b:138,st:16,p:'rock',ch:[[0,3,7],[0,3,7],[8,12,15],[10,14,17]],rt:45,m:[12,0,12,15,0,12,17,0,19,0,17,15,0,12,10,0,12,0,12,15,0,19,20,0,19,0,17,15,17,0,15,0],s:'sawtooth'},
  jefe:{b:152,st:16,p:'rock',ch:[[0,3,7],[1,5,8],[0,3,7],[6,10,13]],rt:40,m:[12,12,0,13,0,12,0,18,0,17,13,0,12,0,10,0,12,12,0,15,0,18,0,19,0,18,15,13,12,0,0,0],s:'sawtooth'},
  misterio:{b:88,st:16,p:'lento',ch:[[0,3,7],[8,12,15],[5,8,12],[7,11,14]],rt:43,m:[12,0,0,0,19,0,18,0,15,0,0,0,14,0,0,0,12,0,0,0,20,0,19,0,17,0,14,0,12,0,0,0],s:'triangle'},
  hielo:{b:104,st:12,p:'vals',ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],rt:48,m:[24,0,0,19,0,16,21,0,0,16,0,12,17,0,0,21,0,24,23,0,19,14,0,0],s:'sine'},
  andino:{b:116,st:16,p:'andino',ch:[[0,3,7],[3,7,10],[10,14,17],[0,3,7]],rt:45,m:[12,0,15,17,19,0,22,19,17,0,15,0,12,0,0,0,22,0,24,22,19,0,17,15,17,0,19,0,15,0,12,0],s:'triangle'},
  sirilla:{b:108,st:12,p:'vals',ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],rt:50,m:[12,0,16,19,0,19,21,0,19,17,0,16,14,0,17,19,0,17,16,0,14,12,0,0],s:'square'},
  playa:{b:112,st:16,p:'cumbia',ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],rt:48,m:[12,0,16,0,19,0,16,19,21,0,19,0,16,0,0,0,17,0,16,17,19,0,14,0,16,0,14,0,12,0,0,0],s:'square'},
  tormenta:{b:148,st:16,p:'rock',ch:[[0,3,7],[5,8,12],[8,12,15],[7,11,14]],rt:42,m:[12,0,15,12,19,0,18,0,17,0,20,17,15,0,14,0,12,15,19,24,0,22,20,0,19,0,17,0,14,15,17,0],s:'sawtooth'},
  final:{b:160,st:16,p:'rock',ch:[[0,3,7],[8,12,15],[3,7,10],[7,11,14]],rt:38,m:[24,0,22,24,0,19,0,15,20,0,19,20,0,15,0,12,22,0,19,22,0,15,0,10,23,0,19,23,26,0,23,19],s:'square'},
 },
 music(n){if(this.song==n)return;this.song=n;this.step=0;this.next=0},
 tick(){const c=this.ctx;if(!c||!this.mus||!this.on||!this.song)return;const S=this.songs[this.song],sd=60/S.b/(S.st==12?3:4)*(S.p=='vals'?1.2:1);if(this.next<c.currentTime-.3)this.next=c.currentTime+.05;const G0=this.mg,mf=n=>440*2**((n-69)/12);
  while(this.next<c.currentTime+.16){const t=this.next,s=this.step,bar=(s/S.st|0)%4,k=s%S.st,ch=S.ch[bar],R=S.rt;
   const K=()=>{this.tone(130,t,.14,'sine',.9,42,G0)},SN=v=>this.noise(t,.12,1700,v||.5,.6,G0),HH=v=>this.noise(t,.035,7500,v||.22,1,G0,'highpass'),BS=(n,d)=>this.tone(mf(R+n),t,d||.22,'triangle',.75,0,G0),CH=(d,v)=>ch.forEach(n=>this.tone(mf(R+12+n),t,d||.1,'square',v||.07,0,G0));
   // la música se calienta con tus combos
   const cal=Game.mode=='play'&&!Game.paused&&g&&yo().combo>14;if(cal){if(k%2)HH(.2);if(k%4==0)this.noise(t,.05,420,.4,1,G0)}
   if(S.p=='andino'){if(k%4==0)K();if(k%4==2)this.noise(t,.09,210,.55,1,G0);if([0,3,4,7,8,11,12,14].includes(k))CH(.07,.06);if(k%8==0)BS(ch[0],.3);if(k%8==6)BS(ch[2]-12,.2);if(k%2==0)HH(.16)}
   else if(S.p=='cueca'){if(k==0||k==6)K();if([0,3,6,9].includes(k))BS(ch[k%6?2:0]-(k==9?12:0));if([2,4,5,8,10,11].includes(k))CH(.07);if(k%2==0)HH(.3);if(k==4||k==10)SN(.35)}
   else if(S.p=='cumbia'){if(k%8==0)K();if([0,6,8,14].includes(k))BS(ch[k==6?1:k==14?2:0]);if(k%8==4)CH(.12,.09);if(k%4!=1)this.noise(t,.05,5200,k%4==0?.4:.22,2,G0);if(k==12)SN(.3)}
   else if(S.p=='rock'){if([0,6,8].includes(k))K();if(k%8==4)SN(.7);if(k%2==0){HH();BS(ch[0],.12)}if(k%8==0)CH(.22,.06)}
   else if(S.p=='vals'){if(k%6==0){BS(ch[0],.5)}if(k%6==2||k%6==4)CH(.2,.05);if(k%6==3)HH(.12)}
   else{if(k%8==0)BS(ch[0],.7);if(k%8==4)CH(.5,.045);if(k%16==10)HH(.15)}
   const mi=(s+((s/(S.m.length*2)|0)%2?0:0))%S.m.length,m=S.m[mi],rest=(s/S.m.length|0)%4==3&&S.p!='rock';if(m&&!rest)this.tone(mf(R+12+m),t,sd*2.1,S.s,S.s=='sine'?.3:S.s=='triangle'?.26:.1,0,G0);
   this.step++;this.next+=sd}}
};
setInterval(()=>Snd.tick(),40);
