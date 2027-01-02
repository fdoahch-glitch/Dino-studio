'use strict';
/* Personajes armados con piezas de dibujos propios (PNG). Usan las mismas poses del motor: caminar, saltar, hablar y todos los gestos. */
(() => {
  const { lim, mez } = ED, S = Math.sin, RAD = Math.PI / 180;
  /* cada lugar del cuerpo: nombre, de quién cuelga y qué tan adelante se dibuja */
  const R = ED.LUGARES = {};
  const pon = (k, n, g, pa, z) => { R[k] = { n, g, pa, z } };
  pon('cuerpo', 'Cuerpo', 'cuerpo', [], 50); pon('cuello', 'Cuello', 'cuerpo', ['cuerpo'], 54); pon('cola', 'Cola', 'cuerpo', ['cuerpo'], 40); pon('adorno', 'Adorno del cuerpo', 'cuerpo', ['cuerpo'], 56); pon('ala', 'Ala', 'cuerpo', ['cuerpo'], 57); pon('ala2', 'Ala de atrás', 'cuerpo', ['cuerpo'], 20);
  pon('cabeza', 'Cabeza', 'cara', ['cuello', 'cuerpo'], 70); pon('mandibula', 'Mandíbula', 'cara', ['cabeza', 'cuerpo'], 64); pon('ojo', 'Ojo abierto', 'cara', ['cabeza', 'cuerpo'], 74); pon('ojoCerrado', 'Ojo cerrado', 'cara', ['cabeza', 'cuerpo'], 75); pon('ojoFeliz', 'Ojo feliz', 'cara', ['cabeza', 'cuerpo'], 75); pon('ceja', 'Ceja', 'cara', ['cabeza', 'cuerpo'], 76); pon('boca', 'Boca cerrada', 'cara', ['cabeza', 'cuerpo'], 72); pon('bocaMedia', 'Boca a medio abrir', 'cara', ['cabeza', 'cuerpo'], 72); pon('bocaAbierta', 'Boca abierta', 'cara', ['cabeza', 'cuerpo'], 72); pon('pelo', 'Sombrero, pelo o cuernos', 'cara', ['cabeza', 'cuerpo'], 78);
  const cadena = (n, a, b, d, z) => { pon(a + n, a === 'brazo' ? 'Brazo' : 'Muslo', 'l' + n, ['cuerpo'], z); pon(b + n, a === 'brazo' ? 'Antebrazo' : 'Canilla', 'l' + n, [a + n, 'cuerpo'], z + (a === 'brazo' ? 1 : -1)); pon(d + n, a === 'brazo' ? 'Mano' : 'Pie', 'l' + n, [b + n, a + n, 'cuerpo'], z + (a === 'brazo' ? 2 : -2)) };
  cadena('A', 'brazo', 'antebrazo', 'mano', 80); cadena('B', 'brazo', 'antebrazo', 'mano', 24); cadena('1', 'muslo', 'canilla', 'pie', 60); cadena('2', 'muslo', 'canilla', 'pie', 34); cadena('3', 'muslo', 'canilla', 'pie', 62); cadena('4', 'muslo', 'canilla', 'pie', 30);
  ED.GRUPOS_LUGAR = { dos: { cuerpo: 'Cuerpo', cara: 'Cara', lA: 'Brazo de adelante', lB: 'Brazo de atrás', l1: 'Pierna de adelante', l2: 'Pierna de atrás' }, cuatro: { cuerpo: 'Cuerpo', cara: 'Cara', l1: 'Pata delantera cercana', l2: 'Pata delantera lejana', l3: 'Pata trasera cercana', l4: 'Pata trasera lejana' } };

  /* cuentas con matrices [a,b,c,d,e,f] */
  const ID = [1, 0, 0, 1, 0, 0], por = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]], ap = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
  const gira = (p, g, a = p) => { const c = Math.cos(g), s = S(g); return [c, s, -s, c, a[0] - c * p[0] + s * p[1], a[1] - s * p[0] - c * p[1]] };
  /* matriz que pone el dibujo de la pieza en su lugar, y sus puntos útiles */
  const lugarDe = q => { const c = Math.cos(q.g || 0), s = S(q.g || 0), ex = q.e * (q.v ? -1 : 1); return [c * ex, s * ex, -s * q.e, c * q.e, q.px - (c * ex * q.ax - s * q.e * q.ay), q.py - (s * ex * q.ax + c * q.e * q.ay)] };
  const caja = q => { const m = lugarDe(q), P = [[0, 0], [q.r[2], 0], [q.r[2], q.r[3]], [0, q.r[3]]].map(p => ap(m, p)), x = P.map(p => p[0]), y = P.map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)] };
  ED.piezaEn = lugarDe; ED.piezaCaja = caja; ED.puntoEn = ap; ED.matrizPor = por;
  /* medidas del personaje entero: suelo, alto y centro */
  ED.mideePiezas = K => { const B = K.lista.map(caja); if (!B.length) return; const pies = K.lista.filter(q => /^(pie|canilla|muslo)/.test(q.l)), y1 = Math.max(...(pies.length ? pies : K.lista).map(q => caja(q)[3])), y0 = Math.min(...B.map(b => b[1])), cu = K.lista.find(q => q.l === 'cuerpo'), b = cu ? caja(cu) : null; K.suelo = y1; K.alto = Math.max(20, y1 - y0); K.ancho = Math.max(...B.map(b => b[2])) - Math.min(...B.map(b => b[0])); K.cx = b ? (b[0] + b[2]) / 2 : (Math.min(...B.map(b => b[0])) + Math.max(...B.map(b => b[2]))) / 2 };

  /* ---------- huesos ---------- */
  const HOMBRO = [[-22, -104], [30, -104]], MANO0 = [[-40, -62], [52, -70]];
  ED.huesosPiezas = (K, p, t, o = {}) => {
    const B = {}, D = {}; for (const q of K.lista) if (!D[q.l]) D[q.l] = q; const m = K.mira || 1, k = 230 / K.alto, u = 1 / k, cu = D.cuerpo, C = cu ? [cu.px, cu.py] : [K.cx, K.suelo - K.alto * .4], voz = o.voz || 0, cuatro = K.tipo === 'cuatro'; if (cuatro && o.echa) p = { ...p, rot: p.rot * (1 - o.echa), hy: 74 * o.echa, hr: mez(p.hr, 30, o.echa), tr: p.tr * (1 - o.echa), sy: -62, fy: -70, lx: 30, rx: -30, ly: 0, ry: 0 };
    const sq = 1 - (p.sq || 0) * .16, baja = (p.hy || 0) * (cuatro && !o.echa ? .62 : 1) * u, est = [1 + (1 - sq) * .6, 0, 0, sq, C[0] * -(1 - sq) * .6, K.suelo * (1 - sq)], todo = p.rot ? gira([K.cx, K.suelo - K.alto * .45], p.rot * RAD * m) : ID, giraC = (p.tr || 0) * RAD * m * (cuatro ? .45 : .8);
    B._ = todo; B.cuerpo = por(todo, por(est, gira(C, giraC, [C[0] + (p.hx || 0) * u * m, C[1] + baja]))); const cab = ((p.hr || 0) + (p.jaw > 6 ? -(p.jaw - 6) * .12 : 0)) * RAD * m;
    const cuelga = l => { for (const pa of R[l].pa) if (D[pa] && B[pa]) return B[pa]; return B.cuerpo };
    if (D.cuello) { const g = cab * .45 + (cuatro ? -giraC * .4 : 0) + S(t * 2.1) * .012; B.cuello = por(B.cuerpo, gira([D.cuello.px, D.cuello.py], g)) }
    if (D.cabeza) { const q = D.cabeza; B.cabeza = por(cuelga('cabeza'), gira([q.px, q.py], cab * (D.cuello ? .7 : 1) + S(t * 1.7 + 1) * .014)) } const cb = B.cabeza || B.cuello && !cu ? B.cabeza || B.cuello : B.cabeza || B.cuerpo;
    const ab = lim(((p.jaw === undefined ? 4 : p.jaw) - 4) / 40, 0, 1.15); if (D.mandibula) B.mandibula = por(cb, gira([D.mandibula.px, D.mandibula.py], ab * .44 * m)); for (const l of ['ojo', 'ojoCerrado', 'ojoFeliz', 'boca', 'bocaMedia', 'bocaAbierta']) B[l] = cb; B.pelo = D.pelo ? por(cb, gira([D.pelo.px, D.pelo.py], S(t * 2.6) * .02)) : cb;
    if (D.ceja) { const en = o.ojos === 'angry', su = o.ojos === 'wide' || o.ojos === 'susto', q = D.ceja; B.ceja = por(cb, gira([q.px, q.py], en ? .32 * m : su ? -.14 * m : 0, [q.px, q.py + K.alto * (en ? .012 : su ? -.028 : -voz * .012)])) }
    B.adorno = B.cuerpo; for (const l of ['ala', 'ala2']) if (D[l]) B[l] = por(B.cuerpo, gira([D[l].px, D[l].py], (S(t * (o.vuela ? 15 : 3)) * (o.vuela ? .55 : .1) + (o.vuela ? -.25 : 0)) * m)); B.cola = B.cuerpo; B.colaG = (-(p.tl || 0) * .2 + S(t * 2.1) * .07) * m; B.colaF = t * 2.1;
    /* brazos y patas: dos huesos que alcanzan su destino */
    const alcanza = (a, b, d, H, F, l1, l2, dobla, gf) => { let dx = F[0] - H[0], dy = F[1] - H[1], L = Math.hypot(dx, dy) || 1; const mx = (l1 + l2) * .999, mn = Math.abs(l1 - l2) * 1.02 + .5; if (L > mx) { const j = Math.min(1.12, L / mx); l1 *= j; l2 *= j; if (L > l1 + l2) { F = [H[0] + dx / L * (l1 + l2) * .999, H[1] + dy / L * (l1 + l2) * .999]; dx = F[0] - H[0]; dy = F[1] - H[1]; L = Math.hypot(dx, dy) } } else if (L < mn) { F = [H[0] + dx / L * mn, H[1] + dy / L * mn]; dx = F[0] - H[0]; dy = F[1] - H[1]; L = mn } const q = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - q * q)) * dobla; return [[H[0] + dx / L * q + dy / L * h, H[1] + dy / L * q - dx / L * h], F] };
    const an = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), lado = (a, b, c) => Math.sign((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) || 1;
    const punta = q => { const m0 = lugarDe(q), v = [q.r[2] / 2 - q.ax, q.r[3] / 2 - q.ay], P = Math.abs(v[0]) > Math.abs(v[1]) * 1.4 ? [q.r[2] / 2 + v[0] * .92, q.r[3] / 2 + v[1]] : [q.r[2] / 2 + v[0], q.r[3] / 2 + v[1] * .92]; return ap(m0, P) };
    const miembro = (L, meta, pata) => { // L: piezas en orden desde el cuerpo
      const Q = L.map(l => D[l]).filter(Boolean); if (!Q.length) return; const p0 = [Q[0].px, Q[0].py], H = ap(B.cuerpo, p0); if (Q.length === 1) { const F0 = punta(Q[0]), F = meta(F0, H, p0), l0 = Math.hypot(F0[0] - p0[0], F0[1] - p0[1]) || 1, l1 = Math.hypot(F.p[0] - H[0], F.p[1] - H[1]), e = lim(l1 / l0, .8, 1.12), G = gira(p0, an(H, F.p) - an(p0, F0), H); B[Q[0].l] = pata ? por(G, [1, 0, 0, e, 0, p0[1] * (1 - e)]) : G; return }
      const r = [Q[1].px, Q[1].py], F0 = Q[2] ? [Q[2].px, Q[2].py] : punta(Q[1]), F = meta(F0, H, p0), l1 = Math.hypot(r[0] - p0[0], r[1] - p0[1]) || 1, l2 = Math.hypot(F0[0] - r[0], F0[1] - r[1]) || 1, recto = Math.abs((r[0] - p0[0]) * (F0[1] - p0[1]) - (r[1] - p0[1]) * (F0[0] - p0[0])) < l1 * l2 * .06, [Z, E] = alcanza(0, 0, 0, H, F.p, l1, l2, recto ? (pata ? m : -m) * (/[34]$/.test(Q[0].l) && cuatro ? -1 : 1) * 1 : lado(p0, F0, r));
      B[Q[0].l] = gira(p0, an(H, Z) - an(p0, r), H); B[Q[1].l] = gira(r, an(Z, E) - an(r, F0), Z); if (Q[2]) B[Q[2].l] = gira(F0, F.g, E);
    };
    const mano = i => (F0, H, p0) => { const h = i ? [p.fx, p.fy] : [p.sx, p.sy], z = HOMBRO[i], n0 = MANO0[i], d = Math.atan2(h[1] - z[1], h[0] - z[0]) - Math.atan2(n0[1] - z[1], n0[0] - z[0]), e = lim(Math.hypot(h[0] - z[0], h[1] - z[1]) / Math.hypot(n0[0] - z[0], n0[1] - z[1]), .55, 1.6), c = Math.cos(d * m), s = S(d * m), vx = (F0[0] - p0[0]) * e, vy = (F0[1] - p0[1]) * e; return { p: [H[0] + vx * c - vy * s, H[1] + vx * s + vy * c], g: d * m + giraC } };
    const enSuelo = (i, alza = 0) => (F0, H) => { const x = i ? p.lx + 18 : p.rx - 22, y = i ? p.ly : p.ry, a = (i ? p.la : p.ra) || 0, e = cuatro ? .62 : .85; let q = [F0[0] + x * e * u * m, F0[1] + y * (cuatro ? .8 : 1) * u], g = a * RAD * m + y * -.006 * m * (x > 0 ? 1 : -1); if (alza) { q = [mez(q[0], H[0] + m * K.alto * .34, alza), mez(q[1], H[1] - K.alto * .1 + S(t * 9) * K.alto * .05, alza)]; g -= alza * 1.1 * m } if (p.rot) { q = ap(todo, q); g += p.rot * RAD * m } return { p: q, g } };
    miembro(['brazoB', 'antebrazoB', 'manoB'], mano(1)); miembro(['brazoA', 'antebrazoA', 'manoA'], mano(0));
    const alza = cuatro ? lim((-112 - Math.min(p.sy, p.fy)) / 40, 0, 1) : 0; miembro(['muslo1', 'canilla1', 'pie1'], enSuelo(0, alza), 1); miembro(['muslo2', 'canilla2', 'pie2'], enSuelo(1), 1); if (cuatro) { miembro(['muslo3', 'canilla3', 'pie3'], enSuelo(1), 1); miembro(['muslo4', 'canilla4', 'pie4'], enSuelo(0), 1) }
    return B;
  };

  const orden = K => K.orden && K.orden.n === K.lista.length ? K.orden.L : (Object.defineProperty(K, 'orden', { value: { n: K.lista.length, L: [...K.lista].sort((a, b) => a.z - b.z) }, configurable: true, enumerable: false, writable: true }), K.orden.L); ED.ordenPiezas = K => { delete K.orden; return orden(K) };
  const cuadro = (X, m, q, f) => { X.save(); X.transform(...m); X.transform(...lugarDe(q)); X.drawImage(f, q.r[0], q.r[1], q.r[2], q.r[3], 0, 0, q.r[2], q.r[3]); X.restore() };
  /* la cola se dobla de a poco: se dibuja en tajadas */
  const cola = (X, B, q, f) => {
    const n = 14, h = q.r[2] >= q.r[3], L = h ? q.r[2] : q.r[3], a = h ? q.ax : q.ay, ida = a < L / 2 ? 1 : -1, base = ida > 0 ? a : L - a, M = lugarDe(q); let m = B.cola, prev = 0; X.save(); X.transform(...m); X.restore();
    for (let i = 0; i < n; i++) { const s0 = i / n * L, s1 = (i + 1) / n * L, c = ida > 0 ? s0 : L - s0, w = lim((s0 - base) / (L - base), 0, 1), eje = h ? [c, mez(q.ay, q.r[3] / 2, w)] : [mez(q.ax, q.r[2] / 2, w), c], P = ap(M, eje), g = i === 0 || s0 < base ? (i === 0 ? B.colaG * .5 : 0) : B.colaG * .16 + S(B.colaF - w * 2.4) * .016 * (1 + w); m = por(m, gira(P, g)); const x0 = Math.max(0, (ida > 0 ? s0 : L - s1) - 2), x1 = Math.min(L, (ida > 0 ? s1 : L - s0) + 2); X.save(); X.transform(...m); X.transform(...M); h ? X.drawImage(f, q.r[0] + x0, q.r[1], x1 - x0, q.r[3], x0, 0, x1 - x0, q.r[3]) : X.drawImage(f, q.r[0], q.r[1] + x0, q.r[2], x1 - x0, 0, x0, q.r[2], x1 - x0); X.restore() }
  };
  /* dibuja en las medidas del motor: pies en 0,0, mirando a la derecha y unos 230 de alto */
  ED.dibujaPiezas = (X, K, p, t, o = {}) => {
    if (!K.lista.length) return; const k = 230 / K.alto, m = K.mira || 1, B = ED.huesosPiezas(K, p, t, o), voz = Math.max(o.voz || 0, lim((p.jaw - 5) / 40, 0, 1)), hay = l => K.lista.some(q => q.l === l), cierra = p.blink || o.ojos === 'cerrado', feliz = o.ojos === 'happy';
    X.save(); X.scale(k * m, k); X.translate(-K.cx, -K.suelo); X.imageSmoothingQuality = 'high'; const cb = B.cabeza || B.cuerpo;
    for (const q of orden(K)) {
      const f = ED.foto(q.i); if (!f || !B[q.l]) continue;
      if (q.l === 'ojo' && (cierra && hay('ojoCerrado') || feliz && hay('ojoFeliz'))) continue; if (q.l === 'ojoCerrado' && (!cierra || feliz && hay('ojoFeliz'))) continue; if (q.l === 'ojoFeliz' && !feliz) continue;
      if (q.l === 'boca' && voz > .18 && (hay('bocaAbierta') || hay('bocaMedia'))) continue; if (q.l === 'bocaMedia' && (voz <= .18 || voz > .5 && hay('bocaAbierta'))) continue; if (q.l === 'bocaAbierta' && voz <= (hay('bocaMedia') ? .5 : .18)) continue;
      if (q.l === 'cola') cola(X, B, q, f); else if (q.l === 'ojo' && cierra && !K.parpado) { const n = por(B.ojo, [1, 0, 0, .12, 0, (caja(q)[1] + caja(q)[3]) / 2 * .88]); cuadro(X, n, q, f) } else cuadro(X, B[q.l], q, f);
    }
    X.transform(...cb); const Q = K.parpado; if (Q && !hay('ojoCerrado') && (cierra || feliz)) { X.beginPath(); X.ellipse(Q.x, Q.y, Q.r, Q.r * 1.1, 0, 0, 7); X.fillStyle = Q.c; X.fill(); X.beginPath(); feliz ? X.arc(Q.x, Q.y + Q.r * .35, Q.r * .75, Math.PI * 1.15, Math.PI * 1.85) : X.arc(Q.x, Q.y - Q.r * .35, Q.r * .8, Math.PI * .15, Math.PI * .85); X.lineWidth = Q.r * .2; X.lineCap = 'round'; X.strokeStyle = '#241a33'; X.stroke() }
    const M = K.bocaSola; if (M && !hay('bocaAbierta') && !hay('mandibula')) { X.beginPath(); X.lineWidth = M.r * .16; X.lineCap = 'round'; X.strokeStyle = '#241a33'; if (voz < .08) { X.arc(M.x, M.y - M.r * .5, M.r * .8, Math.PI * .22, Math.PI * .78); X.stroke() } else { X.ellipse(M.x, M.y + M.r * .1, M.r * (.62 + voz * .1), M.r * (.14 + voz * .6), 0, 0, 7); X.fillStyle = '#6d1f2c'; X.fill(); X.save(); X.clip(); X.beginPath(); X.ellipse(M.x, M.y + M.r * (.35 + voz * .55), M.r * .5, M.r * .38, 0, 0, 7); X.fillStyle = '#ff7c86'; X.fill(); X.restore(); X.beginPath(); X.ellipse(M.x, M.y + M.r * .1, M.r * (.62 + voz * .1), M.r * (.14 + voz * .6), 0, 0, 7); X.stroke() } }
    X.restore();
  };

  /* ---------- separar las piezas de una lámina ---------- */
  ED.cortaLamina = async (blob, entera) => {
    const b = await createImageBitmap(blob), e = Math.min(1, 4096 / Math.max(b.width, b.height)), w = Math.round(b.width * e), a = Math.round(b.height * e), n = w * a, l = new OffscreenCanvas(w, a), X = l.getContext('2d', { willReadFrequently: true }); X.drawImage(b, 0, 0, w, a); const I = X.getImageData(0, 0, w, a), d = I.data; let limpio = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 40) limpio++;
    if (limpio < n * .03) { // sin transparencia: se borra el color de la orilla hacia adentro
      const bor = []; for (let x = 0; x < w; x += 3) bor.push(x, (a - 1) * w + x); for (let y = 0; y < a; y += 3) bor.push(y * w, y * w + w - 1); const med = [0, 1, 2].map(c => { const v = bor.map(i => d[i * 4 + c]).sort((p, q) => p - q); return v[v.length >> 1] }), lejos = i => Math.abs(d[i * 4] - med[0]) + Math.abs(d[i * 4 + 1] - med[1]) + Math.abs(d[i * 4 + 2] - med[2]), vis = new Uint8Array(n), pila = []; for (const i of bor) if (!vis[i] && lejos(i) < 66) { vis[i] = 1; pila.push(i) }
      while (pila.length) { const i = pila.pop(), x = i % w; d[i * 4 + 3] = 0; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < n && !vis[j]) { vis[j] = 1; if (lejos(j) < 66) pila.push(j); else d[j * 4 + 3] = Math.min(d[j * 4 + 3], lejos(j) < 130 ? 120 : 255) } }
    }
    const E = new Int32Array(n), cajas = [], pila = new Int32Array(n);
    if (entera) { let x0 = w, y0 = a, x1 = 0, y1 = 0; for (let i = 0; i < n; i++) if (d[i * 4 + 3] > 24) { const x = i % w, y = i / w | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; E[i] = 1 } if (x1 >= x0) cajas.push({ id: 1, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, n: 1e9 }) }
    else for (let s = 0, id = 0; s < n; s++) { if (E[s] || d[s * 4 + 3] <= 40) continue; id++; let c = 0, m = 0, x0 = w, y0 = a, x1 = 0, y1 = 0; pila[c++] = s; E[s] = id; while (c) { const i = pila[--c], x = i % w, y = i / w | 0; m++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < n && !E[j] && d[j * 4 + 3] > 40) { E[j] = id; pila[c++] = j } } cajas.push({ id, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, n: m }) }
    const min = Math.max(60, n * .00025), L = cajas.filter(c => c.n >= min).sort((p, q) => q.n - p.n).slice(0, 60); if (!L.length) throw Error('No hay piezas'); return { l, I, E, w, a, L };
  };
  /* junta las piezas cortadas en una sola imagen ordenada */
  ED.guardaLaminas = async (T, nombre) => {
    const todas = T.flatMap(q => q.L.map(c => ({ q, c }))).sort((p, q) => q.c.h - p.c.h), W0 = Math.min(4096, Math.max(...todas.map(p => p.c.w + 6), Math.ceil(Math.sqrt(todas.reduce((s, p) => s + (p.c.w + 6) * (p.c.h + 6), 0)) * 1.15))); let x = 3, y = 3, f = 0; for (const p of todas) { if (x + p.c.w + 3 > W0) { x = 3; y += f + 6; f = 0 } p.u = x; p.v = y; x += p.c.w + 6; f = Math.max(f, p.c.h) }
    const S0 = new OffscreenCanvas(W0, y + f + 3), X = S0.getContext('2d'); for (const { q, c, u, v } of todas) { const o = new ImageData(c.w, c.h), d = q.I.data, r = o.data; for (let j = 0; j < c.h; j++) for (let i = 0; i < c.w; i++) { const s = (c.y + j) * q.w + c.x + i; let mia = q.E[s] === c.id; if (!mia && !q.E[s] && d[s * 4 + 3]) for (const k of [s - 1, s + 1, s - q.w, s + q.w, s - 2, s + 2]) if (q.E[k] === c.id) { mia = true; break } if (mia) { const z = (j * c.w + i) * 4; r[z] = d[s * 4]; r[z + 1] = d[s * 4 + 1]; r[z + 2] = d[s * 4 + 2]; r[z + 3] = d[s * 4 + 3] } } X.putImageData(o, u, v) }
    const id = await ED.disco.medio('imagenes', await S0.convertToBlob({ type: 'image/png' }), nombre, { uso: 'piezas' }); return todas.map(({ q, c, u, v }) => ({ i: id, r: [u, v, c.w, c.h], x: c.x, y: c.y, n: q.nombre || '', area: c.n }));
  };
})();
