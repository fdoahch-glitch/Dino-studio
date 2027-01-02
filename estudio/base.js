'use strict';
/* Base del estudio: utilidades y el puente con el motor de Mocha Dinos.
   Todo lo del estudio vive dentro de ED, para no chocar con los nombres cortos del motor. */
const ED = {
  version: '1.0.0',
  /* ---------- utilidades ---------- */
  id: (() => { let n = 0; return (p = 'x') => p + Date.now().toString(36) + (n++).toString(36) + Math.floor(Math.random() * 1296).toString(36) })(),
  lim: (v, a, b) => Math.max(a, Math.min(b, v)),
  mez: (a, b, t) => a + (b - a) * t,
  suave: t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t) },
  frac: x => x - Math.floor(x),
  copia: o => o === undefined ? undefined : JSON.parse(JSON.stringify(o)),
  azar(txt) { // número fijo entre 0 y 1 a partir de un texto
    let h = 2166136261; txt = '' + txt;
    for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619) }
    h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  },
  reloj(s) { s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60; return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1) },
  /* ---------- avisos entre partes ---------- */
  oyentes: {},
  cuando(que, f) { (ED.oyentes[que] = ED.oyentes[que] || []).push(f) },
  avisa(que, dato) { for (const f of ED.oyentes[que] || []) f(dato) },
};

/* ---------- lienzos ---------- */
ED.FORMATOS = {
  '16:9': { n: 'YouTube', d: 'Horizontal', a: 16 / 9, w: 1920, h: 1080 },
  '9:16': { n: 'Shorts, TikTok, Reels', d: 'Vertical', a: 9 / 16, w: 1080, h: 1920 },
  '1:1': { n: 'Instagram', d: 'Cuadrado', a: 1, w: 1080, h: 1080 },
  '4:5': { n: 'Instagram y Facebook', d: 'Vertical corto', a: 4 / 5, w: 1080, h: 1350 },
};
ED.ALTO = H;        // el mundo mide siempre 600 de alto
ED.PISO = GY;       // altura del horizonte
ED.anchoDe = fmt => ED.ALTO * (ED.FORMATOS[fmt] || ED.FORMATOS['16:9']).a;

/* ---------- mundo de mentira para el motor ---------- */
/* Muchas funciones del juego miran la variable g (la etapa en curso). El estudio les pasa una vacía y tranquila. */
ED.mundo = (tema = 'bosque', clima = '') => ({
  S: { i: 0, w: 1, th: tema, n: '', cl: clima, wat: 0 }, cl: clima, parte: 0,
  ps: [], foes: [], shots: [], fx: [], eff: [], pick: [], props: [], lat: [],
  cam: 0, scroll: 0, shake: 0, stop: 0, flash: 0, dark: 0, att: 0, maxAtt: 3, zr: [30, 222], t: 0, time: 0, w: 0, waves: [], lock: null, len: 1e6,
  phase: 'go', boss: null, cut: 0, won: 0, over: 0, noAtk: true, opt: {}, hpm: 1, hpk: 1, dif: 1, cf: 1e6, cfT: 1e6,
  later(t, f) { this.lat.push({ t, f }) },
});
g = ED.mundo();
save.opt.shake = 1;
FX = 2;

/* azar repetible: el mismo segundo de la escena se dibuja siempre igual, en pantalla y en el video */
ED.conAzar = (semilla, f) => {
  const orig = Math.random, r = rng((ED.azar(semilla) * 2 ** 31) | 0);
  Math.random = r;
  try { return f() } finally { Math.random = orig }
};

/* imágenes guardadas del motor, separadas por nitidez */
const mapasSpr = new Map();
ED.conNitidez = (q, f) => {
  const k = Math.round(q * 100) + (ED.plano ? 'p' : ''), m0 = SPR.m, p0 = SPR.px, px0 = PX;
  let s = mapasSpr.get(k);
  if (!s) { mapasSpr.set(k, s = { m: new Map(), px: 0 }); if (mapasSpr.size > 6) { const v = mapasSpr.keys().next().value; if (v !== k) mapasSpr.delete(v) } }
  SPR.m = s.m; SPR.px = s.px; PX = q;
  try { return f() } finally { s.px = SPR.px; SPR.m = m0; SPR.px = p0; PX = px0 }
};
ED.limpiaImagenes = () => { mapasSpr.clear(); SPR.clear() };

/* ---------- fondos guardados ---------- */
const fondos = new Map();
ED.fondo = (tema, q, W1) => {
  if (!THEMES[tema]) tema = 'bosque';
  const k = tema + '|' + q.toFixed(3) + '|' + Math.round(W1) + (ED.plano ? 'p' : '');
  let f = fondos.get(k);
  if (!f) {
    const px0 = PX, w0 = W; PX = q; W = W1; SUELO = null;
    buildBg(tema); f = { T: bgT, L: bgL, r: rayC }; PX = px0; W = w0;
    fondos.set(k, f);
    // los fondos en 4K ocupan mucha memoria: se guardan pocos
    const tope = q > 2 ? 2 : 5;
    while (fondos.size > tope) fondos.delete(fondos.keys().next().value);
  } else { fondos.delete(k); fondos.set(k, f) }
  return f;
};

/* dibuja algo del motor suelto (miniaturas, creador): X con el origen ya puesto en los pies */
ED.suelto = (t, f) => {
  const g0 = g, t0 = time, th = bgT, l = bgL; g = ED.mundo(); time = t; if (!bgT) bgT = THEMES.bosque;
  try { return ED.conAzar('suelto', f) } finally { g = g0; time = t0; bgT = th; bgL = l }
};
