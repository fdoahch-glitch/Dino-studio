'use strict';
/* Sonido: la música y los ruidos del juego se convierten en grabaciones, y una sola mesa de mezcla sirve
   para escuchar en vivo y para el video, así suenan igual. */
(() => {
  const HZ = 48000, A = ED.audio = { ctx: null, hz: HZ };
  const { lim } = ED;
  A.abre = () => { if (!A.ctx) { A.ctx = new AudioContext({ sampleRate: HZ, latencyHint: 'interactive' }); A.sal = salida(A.ctx) } if (A.ctx.state === 'suspended') A.ctx.resume(); return A.ctx };
  /* limitador suave: nada se satura. La misma curva en vivo y en el video */
  const curva = (() => { const n = 4097, c0 = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 4, a = Math.abs(x); c0[i] = Math.sign(x) * (a < .7 ? a : .7 + .29 * Math.tanh((a - .7) / .5)) } return c0 })();
  const salida = ctx => { const g0 = ctx.createGain(), w = ctx.createWaveShaper(); g0.gain.value = .25; w.curve = curva; g0.connect(w); w.connect(ctx.destination); return g0 };

  /* ---------- música y ruidos del motor ---------- */
  const guardado = new Map();
  let crudos = null;
  const decodifica = b64 => { const u = Uint8Array.from(atob(b64), q => q.charCodeAt(0)).buffer; return new OfflineAudioContext(1, 1, HZ).decodeAudioData(u) };
  A.crudos = () => crudos = crudos || (async () => { const r = {}; for (const k in SONIDOS) r[k] = await Promise.all(SONIDOS[k].map(b => decodifica(b).catch(() => null))).then(L => L.filter(Boolean)); return r })();
  const conMotor = async (d, f, canales = 1) => { // el motor cree que toca en vivo, pero el reloj lo movemos nosotros
    const off = new OfflineAudioContext(canales, Math.ceil(d * HZ), HZ); let ahora = 0;
    const falso = new Proxy(off, { get(o, p) { if (p === 'currentTime') return ahora; const v = o[p]; return typeof v === 'function' ? v.bind(o) : v } });
    const S = Object.create(Snd); S.ctx = falso; S.on = S.mus = true; S.buf = {}; S.last = {}; S.step = 0; S.next = 0; S.song = null;
    S.mg = off.createGain(); S.mg.connect(off.destination); S.sg = off.createGain(); S.sg.connect(off.destination);
    const n = off.createBuffer(1, HZ, HZ), q = n.getChannelData(0), r = rng(9); for (let i = 0; i < q.length; i++) q[i] = r() * 2 - 1; S.nz = n;
    const m0 = Math.random, md = Game.mode; Math.random = r; Game.mode = 'menu'; try { f(S, t => { ahora = t }) } finally { Math.random = m0; Game.mode = md }
    return off.startRendering();
  };
  A.cancion = k => { // una vuelta completa, con la cola pegada al comienzo para que se repita sin corte
    if (!guardado.has('m:' + k)) guardado.set('m:' + k, (async () => {
      const C = Snd.songs[k] || Snd.songs.menu, sd = 60 / C.b / (C.st === 12 ? 3 : 4) * (C.p === 'vals' ? 1.2 : 1), vuelta = C.m.length * 4 * sd, cola = 1.2;
      const b = await conMotor(vuelta + cola, (S, reloj) => { S.mg.gain.value = .3; S.song = Snd.songs[k] ? k : 'menu'; for (let t = 0; t < vuelta - .001; t += .05) { reloj(t); const n0 = S.next; S.tick(); if (n0 >= vuelta) break } });
      const n = Math.round(vuelta * HZ), r = new AudioBuffer({ length: n, sampleRate: HZ, numberOfChannels: 1 }), a = b.getChannelData(0), z = r.getChannelData(0); z.set(a.subarray(0, n)); for (let i = n; i < a.length; i++) z[(i - n) % n] += a[i]; return r;
    })());
    return guardado.get('m:' + k);
  };
  const FUERTE = { hit: .75, hit2: 1, swing: .35, swing2: .5, paso: .3, aplauso: .6, risa: .7 };
  A.ruido = (k, n = 0) => {
    const c0 = 'r:' + k + ':' + (n % 3);
    if (!guardado.has(c0)) guardado.set(c0, (async () => {
      const R = await A.crudos(), L = R[k]; if (L && L.length) { const b = L[n % L.length], r = new AudioBuffer({ length: b.length, sampleRate: b.sampleRate, numberOfChannels: 1 }), g0 = (FUERTE[k] || .8) * .6, d = r.getChannelData(0), o = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = o[i] * g0; return r }
      return conMotor(2.6, (S, reloj) => { S.sg.gain.value = .4; reloj(.05); S.play(k) });
    })());
    return guardado.get(c0);
  };

  /* ---------- grabaciones del proyecto ---------- */
  const voces = ED.voz = {}, listos = new Map(); // id -> {buf, env}
  const envolvente = buf => { // volumen 60 veces por segundo, para la boca y para dibujar la onda
    const d = buf.getChannelData(0), paso = buf.sampleRate / 60, n = Math.ceil(d.length / paso), e = new Float32Array(n); let mx = .02;
    for (let i = 0; i < n; i++) { let s = 0, q = 0; for (let j = Math.floor(i * paso); j < Math.min(d.length, (i + 1) * paso); j += 2) { s += d[j] * d[j]; q++ } e[i] = Math.sqrt(s / Math.max(1, q)); if (e[i] > mx) mx = e[i] }
    const o = [...e].sort((a, b) => a - b), piso = o[Math.floor(n * .15)] || 0, alto = Math.max(o[Math.floor(n * .97)] || mx, piso + .01); for (let i = 0; i < n; i++) e[i] = lim((e[i] - piso * 1.3) / (alto - piso * 1.3), 0, 1); return e;
  };
  voces.pon = async (id, blob) => { const b = await new OfflineAudioContext(1, 1, HZ).decodeAudioData(await blob.arrayBuffer()); const r = { buf: mono(b), env: null }; r.env = envolvente(r.buf); listos.set(id, r); ED.avisa('audio'); return r };
  const mono = b => { if (b.numberOfChannels === 1) return b; const r = new AudioBuffer({ length: b.length, sampleRate: b.sampleRate, numberOfChannels: 1 }), z = r.getChannelData(0); for (let k = 0; k < b.numberOfChannels; k++) { const d = b.getChannelData(k); for (let i = 0; i < z.length; i++) z[i] += d[i] / b.numberOfChannels } return r };
  voces.ponBuffer = (id, buf) => { const r = { buf, env: envolvente(buf) }; listos.set(id, r); ED.avisa('audio'); return r };
  voces.saca = id => listos.get(id);
  voces.vacia = () => { listos.clear(); fx.clear() };
  voces.boca = (v, t) => { const r = v.audio && listos.get(v.audio.id); if (!r) return null; const s = (t - v.t + (v.audio.ini || 0)) * 60, i = Math.floor(s), a = r.env[i] || 0, b = r.env[i + 1] || 0, p = r.env[i - 1] || 0; const k = Math.max(a * .6 + b * .25 + p * .15, 0); return Math.min(1, Math.pow(k, .7) * 1.05) * (t < v.t + v.d ? 1 : 0) };
  voces.onda = v => { const r = v.audio && listos.get(v.audio.id); return r ? r.env.subarray(Math.floor((v.audio.ini || 0) * 60), Math.ceil(((v.audio.ini || 0) + v.d) * 60)) : null };

  /* voces graciosas: una sola persona puede hacer a todo el elenco */
  ED.EFECTOS_VOZ = { normal: 'Normal', ardilla: 'Ardilla (aguda)', nino: 'Niño', gigante: 'Gigante (grave)', ogro: 'Ogro (muy grave)', robot: 'Robot', radio: 'Radio vieja', cueva: 'Con eco' };
  const TONO = { ardilla: 1.5, nino: 1.22, gigante: .8, ogro: .66 };
  /* cambia el tono sin cambiar la duración: busca trozos que calcen y los superpone */
  const tono = (x, k) => {
    const n = x.length, y0 = new Float32Array(Math.ceil(n / k)); for (let i = 0; i < y0.length; i++) { const s = i * k, a = Math.floor(s), f = s - a; y0[i] = (x[a] || 0) * (1 - f) + (x[a + 1] || 0) * f }
    const V = 1440, P = V / 2, B = 480, y = new Float32Array(n + V), est = y0.length / n; let prev = 0; const ven = new Float32Array(V); for (let i = 0; i < V; i++) ven[i] = .5 - .5 * Math.cos(2 * Math.PI * i / V);
    for (let o = 0; o < n; o += P) {
      let a = Math.floor(o * est); if (o) { let mejor = -1e9, el = a; const ref = prev + P; for (let d = -B; d <= B; d += 8) { let s = 0; for (let i = 0; i < P; i += 8) s += (y0[a + d + i] || 0) * (y0[ref + i] || 0); if (s > mejor) { mejor = s; el = a + d } } a = el }
      for (let i = 0; i < V; i++) y[o + i] += (y0[a + i] || 0) * ven[i]; prev = a;
    }
    return y.subarray(0, n);
  };
  const fx = new Map();
  A.vozCon = (id, k = 'normal') => {
    const r = listos.get(id); if (!r) return null; if (!k || k === 'normal') return r.buf; const q = id + '|' + k; if (fx.has(q)) return fx.get(q);
    const x = r.buf.getChannelData(0); let y = x, extra = 0;
    if (TONO[k]) y = tono(x, TONO[k]);
    if (k === 'robot') { y = new Float32Array(x.length); for (let i = 0; i < y.length; i++) y[i] = x[i] * (.35 + .9 * Math.sin(2 * Math.PI * 62 * i / HZ)) + (x[i - 420] || 0) * .4 }
    if (k === 'radio') { y = new Float32Array(x.length); let a = 0, b = 0; for (let i = 0; i < y.length; i++) { a += (x[i] - a) * .28; b += (a - b) * .06; y[i] = lim((a - b) * 3.4, -.55, .55) } }
    if (k === 'cueva') { extra = HZ * 1.1 | 0; y = new Float32Array(x.length + extra); y.set(x); for (const [d, v] of [[.13, .42], [.29, .26], [.47, .16], [.71, .09]]) { const D = d * HZ | 0; for (let i = 0; i < x.length; i++) y[i + D] += x[i] * v } }
    const b = new AudioBuffer({ length: y.length, sampleRate: HZ, numberOfChannels: 1 }); b.copyToChannel(y, 0); fx.set(q, b); return b;
  };

  /* ---------- todo lo que suena ---------- */
  /* sonidos que las acciones hacen solas */
  const SONMOV = { saltar: [['jump', .14], ['land', .88]], saltitos: [['jump', .1]] }, SONGES = { caerse: [['land', .25]], aplaudir: [['aplauso', 0]], reir: [['risa', 0]], carcajada: [['risa', 0]], rugir: [['roar', 0]], bostezar: [['yawn', .1]], brincar: [['yupi', 0]], celebrar: [['yupi', 0]], golpeado: [['hit', 0], ['auch', .1]], sorpresa: [['ooh', 0]], voltereta: [['swing', .1]], girar: [['swing', .1]], conjuro: [['magic', .2]], magia: [['magic', .2]], flecha: [['bow', .4]], cabezazo: [['hit2', .4]], levantarse: [], volar_: [['magic', 0]] };
  A.sonidosAuto = e => {
    const L = []; if (e.sinAuto) return L;
    for (const o of e.obj) {
      if (o.oculto) continue;
      if (o.tipo === 'efecto') { let n = 0; for (const [t, k] of ED.sonidosDeEfecto(o)) if (t < (o.d || 2) && n++ < 40) L.push([(o.t0 || 0) + t, k, .8]); continue }
      for (const k of o.clips) {
        const E = k.a === 'entra' ? ED.ENTRADAS[k.como] : k.a === 'sale' ? ED.SALIDAS[k.como] : null, m = E ? E.m : k.a;
        if (k.p === 'mov') { for (const [s, u] of SONMOV[m] || []) L.push([k.t + k.d * u, s, .7]); if (E && E.humo) L.push([k.t, 'magic', .7]); if (E && E.cae) L.push([k.t + k.d * .55, 'boom', .6]); if (E && E.crece) L.push([k.t, 'resorte', .7]); if (E && E.brinco) L.push([k.t, 'jump', .7]) }
        if (k.p === 'ges' && o.tipo === 'actor') { const G = ED.GESTOS[k.a]; if (G && G.atk && G.espada) L.push([k.t + k.d * .25, 'swing', .8]); for (const [s, u] of SONGES[k.a] || []) L.push([k.t + k.d * u, s, .7]) }
        if (k.p === 'ges' && o.tipo === 'bicho' && k.a === 'contento') L.push([k.t, { perro: 'ladrido', gato: 'miau', gallina: 'cacareo', oveja: 'balido' }[o.ref.slice(3)] || 'yupi', .7]);
        if (k.p === 'comp') { const Z = ED.SUCESOS[k.a]; if (Z && Z.son) L.push([k.t + (Z.polvo || 0), Z.son, .7]) }
      }
      const r = o.tipo === 'cosa' && ED.reaccion(e, o); if (r) { const Z = ED.SUCESOS[o.reac.que === 'caer' ? 'caerder' : o.reac.que]; if (Z && Z.son) L.push([r.t + (Z.polvo || 0), Z.son, .7]) }
    }
    for (const t of ED.truenos(e)) L.push([t, 'lejos', 1]);
    return L.filter(q => q[0] < e.dur);
  };
  ED.voceroDe = (o, doc = ED.doc) => o ? ((doc.vocesfx || {})[o.id_voz || o.ref] || 'normal') : 'normal';
  /* lista de sonidos con su lugar en el capítulo: {b, t, off, d, v, loop, tipo} */
  A.lista = async (solo = null, op = {}) => {
    const L = [], doc = ED.doc; let t0 = 0; const espera = [];
    const suma = (p, o) => espera.push(Promise.resolve(p).then(b => { if (b) L.push({ off: 0, d: b.duration, ...o, b }) }));
    let mus = null; const cierra = () => { if (mus) { const m = mus; suma(m.audio ? (listos.get(m.audio) || {}).buf : A.cancion(m.k), { t: m.t, d: m.d, v: m.v * .55, loop: true, tipo: 'musica' }); mus = null } };
    for (const e of doc.escenas) {
      if (solo && e.id !== solo) { if (!solo) t0 += e.dur; continue }
      const M = e.musica, base = t0;
      if (M && (M.k || M.audio)) { if (mus && mus.k === M.k && mus.audio === M.audio && Math.abs(mus.v - (M.vol === undefined ? 1 : M.vol)) < .01) mus.d += e.dur; else { cierra(); mus = { k: M.k, audio: M.audio, t: base, d: e.dur, v: M.vol === undefined ? 1 : M.vol } } } else cierra();
      let n = 0; for (const [t, k, v] of A.sonidosAuto(e)) suma(A.ruido(k, n++), { t: base + t, v, tipo: 'auto' });
      for (const s of e.son) if (s.audio) { const r = listos.get(s.audio); if (r) suma(r.buf, { t: base + s.t, d: Math.min(s.d || r.buf.duration, e.dur - s.t), v: s.vol === undefined ? 1 : s.vol, tipo: 'son' }) } else suma(A.ruido(s.k, 0), { t: base + s.t, v: s.vol === undefined ? 1 : s.vol, tipo: 'son' });
      if (!op.sinVoces) for (const v of e.voces) if (v.audio && v.id !== op.salta) { const o = e.obj.find(q => q.id === v.quien), b = A.vozCon(v.audio.id, v.fx || ED.voceroDe(o)); if (b) suma(b, { t: base + v.t, off: v.audio.ini || 0, d: v.d + (b.duration > (listos.get(v.audio.id).buf.duration + .5) ? 1 : .03), v: (v.vol === undefined ? 1 : v.vol) * (listos.get(v.audio.id).gan = listos.get(v.audio.id).gan || ganancia(listos.get(v.audio.id).buf)), tipo: 'voz' }) }
      t0 += e.dur;
    }
    cierra(); await Promise.all(espera); return L.sort((a, b) => a.t - b.t);
  };
  const ganancia = b => { const d = b.getChannelData(0); let s = 0, n = 0; for (let i = 0; i < d.length; i += 7) { const a = Math.abs(d[i]); if (a > .012) { s += a * a; n++ } } return n < 50 ? 1 : lim(.16 / Math.sqrt(s / n), .5, 6) }; // todas las voces quedan a un volumen parecido

  /* conecta la lista a una salida, desde un segundo del capítulo. t = reloj del contexto donde parte */
  A.arma = (ctx, dest, L, desde, t, hasta = 1e9) => {
    const nodos = [], voz = L.filter(q => q.tipo === 'voz');
    for (const q of L) {
      const fin = q.t + q.d; if (fin <= desde || q.t >= hasta) continue;
      const s = ctx.createBufferSource(), g0 = ctx.createGain(), entra = Math.max(0, desde - q.t), ini = t + Math.max(0, q.t - desde); s.buffer = q.b; s.connect(g0); g0.connect(dest); g0.gain.value = q.v;
      if (q.loop) {
        s.loop = true; const P = g0.gain, a = x => t + (x - desde), pon = (x, v) => { if (x >= desde) P.linearRampToValueAtTime(v, a(x)) };
        // la música parte y termina suave, y baja cuando alguien habla
        const nivel = x => { let v = Math.min(1, (x - q.t) / .35 + .001, (fin - x) / .8 + .001); for (const h of voz) if (x > h.t - .25 && x < h.t + h.d + .35) v *= 1 - .62 * Math.min(1, (x - h.t + .25) / .25, (h.t + h.d + .35 - x) / .35); return Math.max(0, v) * q.v };
        const pts = new Set([q.t, q.t + .35, fin - .8, fin]); for (const h of voz) for (const x of [h.t - .25, h.t, h.t + h.d, h.t + h.d + .35]) if (x > q.t && x < fin) pts.add(x);
        P.setValueAtTime(nivel(Math.max(desde, q.t)), Math.max(ctx.currentTime, ini)); for (const x of [...pts].sort((m, n) => m - n)) if (x > desde && x < hasta + 2) pon(x, nivel(x));
        s.start(ini, entra % q.b.duration); s.stop(t + Math.min(fin, hasta + .01) - desde);
      } else { const o = q.off + entra, d = Math.min(q.b.duration - o, q.d - entra); if (d <= 0) { continue } if (q.tipo === 'voz') { g0.gain.setValueAtTime(entra ? q.v : 0, ini); if (!entra) g0.gain.linearRampToValueAtTime(q.v, ini + .012); g0.gain.setValueAtTime(q.v, ini + Math.max(.013, d - .02)); g0.gain.linearRampToValueAtTime(0, ini + Math.max(.014, d)) } s.start(ini, o, d) }
      nodos.push(s);
    }
    return nodos;
  };
  A.calla = N => { for (const s of N || []) try { s.stop() } catch (e) { } };
  /* un pedazo del capítulo, listo para el video */
  A.pedazo = async (L, desde, d) => { const off = new OfflineAudioContext(2, Math.max(1, Math.round(d * HZ)), HZ); A.arma(off, salida(off), L, desde, 0, desde + d); return off.startRendering() };
  A.prueba = async (k, tipo = 'ruido') => { const c0 = A.abre(), b = await (tipo === 'musica' ? A.cancion(k) : A.ruido(k)); A.calla(A.prob); const s = c0.createBufferSource(), g0 = c0.createGain(); g0.gain.value = tipo === 'musica' ? .55 : .9; s.buffer = b; s.connect(g0); g0.connect(A.sal); s.start(); if (tipo === 'musica') s.stop(c0.currentTime + 8); A.prob = [s] };
  /* graba en WAV de 16 bits: se guarda en la carpeta del proyecto y lo abre cualquier programa */
  A.wav = (d, hz = HZ) => { const b = new ArrayBuffer(44 + d.length * 2), v = new DataView(b), s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)) }; s(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, hz, true); v.setUint32(28, hz * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, d.length * 2, true); for (let i = 0; i < d.length; i++) v.setInt16(44 + i * 2, lim(d[i], -1, 1) * 32767, true); return new Blob([b], { type: 'audio/wav' }) };
})();
