'use strict';
/* Estilo plano: todo el capítulo sin contorno negro, con colores más vivos y sombras simples.
   No cambia el motor: mientras el estilo está puesto, sus funciones de dibujo pasan por aquí. */
(() => {
  ED.ESTILOS = { '': 'Con contorno', plano: 'Plano, sin contorno' };
  Object.defineProperty(ED, 'plano', { get: () => ED.planoFijo !== undefined ? ED.planoFijo : !!(ED.doc && ED.doc.estilo === 'plano') });
  const memo = new Map();
  /* color más vivo */
  const vivo = ED.vivoColor = h => {
    if (typeof h !== 'string' || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(h)) return h; let r = memo.get(h); if (r) return r;
    const [a, b, d] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(a, b, d), m = Math.min(a, b, d), l = (M + m) / 2, x = M - m; if (x < .1) { memo.set(h, h); return h }
    let s = x / (1 - Math.abs(2 * l - 1)), H = M === a ? ((b - d) / x + 6) % 6 : M === b ? (d - a) / x + 2 : (a - b) / x + 4; s = Math.min(1, s * 1.22 + .1); const L = l + (.56 - l) * .12, k = (1 - Math.abs(2 * L - 1)) * s, y = k * (1 - Math.abs(H % 2 - 1)), n = L - k / 2;
    const q = [[k, y, 0], [y, k, 0], [0, k, y], [0, y, k], [y, 0, k], [k, 0, y]][Math.floor(H) % 6].map(v => Math.round((v + n) * 255).toString(16).padStart(2, '0')); r = '#' + q.join('') + h.slice(7); memo.set(h, r); return r;
  };
  const oscuro = new Map(), esTinta = col => { if (typeof col !== 'string' || col[0] !== '#') return false; let r = oscuro.get(col); if (r === undefined) { const v = col.length < 7 ? [1, 2, 3].map(i => parseInt(col[i], 16) * 17) : [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16)); r = Math.max(...v) < 76; oscuro.set(col, r) } return r };
  const part0 = part, line0 = line, mass0 = mass, fern0 = fern, nalca0 = nalca;
  part = function (p, base, shade, det, dx = -5, dy = -6, lw = 4) {
    if (!ED.plano) return part0(p, base, shade, det, dx, dy, lw); if (!ps) return;
    if (DE_PIEDRA) { base = GRIS[0]; shade = GRIS[1] } else { base = vivo(base); shade = vivo(shade) }
    c.fillStyle = shade; c.fill(p); c.save(); c.clip(p); c.save(); c.translate(dx * 1.35, dy * 1.25); c.fillStyle = base; c.fill(p); c.restore(); if (det) det(); c.restore(); if (lw) line0(c, p, 1.8, shade);
  };
  line = function (X, p, w, col) { if (ED.plano && esTinta(col)) return; line0(X, p, w, col) };
  mass = function (X, x, y, w, h, R, cols, ls, ink) { ED.plano ? mass0(X, x, y, w, h, R, cols.map(vivo), ls, null) : mass0(X, x, y, w, h, R, cols, ls, ink) };
  fern = function (X, x, y, len, a, bend, col, lit, ink, lw) { ED.plano ? fern0(X, x, y, len, a, bend, vivo(col), vivo(lit), null, lw) : fern0(X, x, y, len, a, bend, col, lit, ink, lw) };
  nalca = function (X, x, y, r, a, R, col, lit, ink) { ED.plano ? nalca0(X, x, y, r, a, R, vivo(col), vivo(lit), ink) : nalca0(X, x, y, r, a, R, col, lit, ink) };
  const arauc0 = arauc; arauc = function (X, x, y, h, R, col, lit) { if (ED.plano && col === INK2) return; arauc0(X, x, y, h, R, col, lit) };
  const buildBg0 = buildBg; buildBg = function (tema) { // el pasto del suelo, sin borde oscuro
    const G = ED.plano && THEMES[tema] && THEMES[tema].g; if (!G) return buildBg0(tema); const tenia = 'gi' in G, gi = G.gi; G.gi = ED.oscuro(G.f || '#4a9a3c', .8); try { return buildBg0(tema) } finally { if (tenia) G.gi = gi; else delete G.gi }
  };
  /* al cambiar de estilo se repintan todas las miniaturas */
  let antes = false; const revisa = () => { if (ED.plano !== antes) { antes = ED.plano; for (const m of document.querySelectorAll('canvas.mini')) m.otra && m.otra() } };
  ED.cuando('cambio', revisa); ED.cuando('proyecto', revisa);
  /* los contornos que el motor traza directo sobre el lienzo. ps en 0 es la pasada del contorno */
  const sobra = (X, st) => st === INK2 || st === INK && ps === 0;
  for (const K of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) if (K) { const t0 = K.prototype.stroke, f0 = K.prototype.fill; K.prototype.stroke = function (...q) { if (ED.plano && sobra(this, this.strokeStyle)) return; return t0.apply(this, q) }; K.prototype.fill = function (...q) { if (ED.plano && ps === 0 && this.fillStyle === INK) return; return f0.apply(this, q) } }
  /* dos muestras para elegir el estilo */
  ED.muestrasEstilo = (valor, f) => { const c = ED.h('div.estilos', Object.entries(ED.ESTILOS).map(([k, n]) => { const e = { ...ED.escenaNueva('bosque'), id: 'est' + k, obj: [{ ...ED.objetoNuevo('actor', 'h:chile', -78, 150), id: 'e1', vista: 'frente', sinSombrero: true, ropa: 'polera' }, { ...ED.objetoNuevo('actor', 'h:arackar', 80, 150), id: 'e2', f: -1, vista: 'tres', sinSombrero: true, ropa: 'nada' }] }; return ED.h('button', { type: 'button', 'aria-pressed': valor() === k, onclick: ev => { f(k); for (const b of c.children) b.setAttribute('aria-pressed', b === ev.currentTarget) } }, ED.mini({ esc: e, plano: !!k, cam: { x: 0, y: -18, z: 1.9 } }, 128, 74, { t0: 1 }), ED.h('b', n)) })); return c };
})();
