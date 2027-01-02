'use strict';
/* Los personajes vistos desde otros ángulos: de frente, 3/4, de espalda y 3/4 de espalda.
   El motor los dibuja de lado (rig.js, sin tocar). Aquí se dibujan las otras vistas con las mismas piezas, colores y poses,
   así todos los gestos, caras y voces sirven igual en cualquier vista. También van aquí las poleras. */
(() => {
  const { mez, lim } = ED, S_ = Math.sin;
  ED.VISTAS = {
    lado: { n: 'De lado' }, tres: { n: 'En 3/4', co: .78, si: .46, k: 1 }, frente: { n: 'De frente', co: 1, si: 0, k: 0 },
    tras: { n: '3/4 de espalda', co: -.78, si: .46, k: 1, at: 1 }, espalda: { n: 'De espalda', co: -1, si: 0, k: 0, at: 1 },
  };
  const entre = (a, b, k) => a.map((q, i) => [mez(q[0], b[i][0], k), mez(q[1], b[i][1], k), q[2]]);
  const baja = (L, d) => L.map(q => [q[0], q[1] + d, q[2]]);

  /* ---------- cabezas: cada forma tiene su versión de frente (0) y en 3/4 (1) ---------- */
  const CRANEO = [[[-32, 2], [-51, -24], [-54, -58], [-38, -88], [0, -101], [38, -88], [54, -58], [51, -24], [32, 2], [0, 9]],
    [[-26, 4], [-49, -20], [-56, -56], [-42, -88], [-4, -101], [36, -92], [57, -66], [54, -30], [38, 0], [6, 9]]];
  /* morro: hocico; pico: la parte de otro color; na: nariz */
  const MORRO = {
    sauro: { m: [[[-28, -43], [0, -50], [28, -43], [43, -26], [31, -9], [0, -4], [-31, -9], [-43, -26]], [[8, -42], [38, -55], [66, -54], [83, -37], [73, -17], [42, -10], [10, -10], [-4, -24]]], na: [[[-11, -38], [11, -38]], [[56, -48], [73, -44]]] },
    chile: { m: [[[-25, -45], [0, -52], [25, -45], [37, -26], [27, -8], [0, -3], [-27, -8], [-37, -26]], [[8, -42], [38, -56], [70, -54], [88, -34], [80, -12], [46, -9], [10, -10], [-4, -24]]], na: [[[-8, -34], [8, -34]], [[70, -44], [83, -39]]],
      p: [[[-17, -41], [0, -48], [17, -41], [24, -27], [14, -9], [0, 2], [-14, -9], [-24, -27]], [[56, -60], [70, -60], [84, -50], [94, -32], [88, -4], [74, -4], [60, -8], [53, -32]]], c: ['#4c4a3a', '#2f2d25'] },
    duck: { m: [[[-25, -41], [0, -49], [25, -41], [52, -24], [37, -12], [0, -9], [-37, -12], [-52, -24]], [[8, -40], [36, -52], [68, -44], [97, -32], [88, -14], [46, -10], [10, -10], [-4, -24]]], na: [[[-9, -31], [9, -31]], [[72, -38], [86, -34]]],
      p: [[[-24, -37], [0, -44], [24, -37], [50, -19], [35, -4], [0, -1], [-35, -4], [-50, -19]], [[58, -49], [78, -47], [99, -39], [112, -25], [101, -10], [80, -6], [60, -8], [56, -28]]], c: ['#f3cf9a', '#c79a5c'] },
    anky: { m: [[[-31, -43], [0, -50], [31, -43], [43, -24], [36, -8], [0, -4], [-36, -8], [-43, -24]], [[8, -42], [38, -56], [68, -54], [84, -36], [80, -11], [44, -9], [8, -10], [-4, -24]]], na: [[[-10, -33], [10, -33]], [[68, -44], [80, -40]]],
      p: [[[-25, -39], [0, -44], [25, -39], [35, -22], [28, -5], [0, 0], [-28, -5], [-35, -22]], [[54, -60], [68, -60], [82, -50], [92, -32], [88, -4], [74, -4], [60, -8], [51, -32]]], c: ['#4b4450', '#312b36'],
      cuernos: [[-46, -72, -2.45], [-54, -36, -2.95], [46, -72, -.7], [54, -36, -.2], [-22, -94, -1.95], [22, -94, -1.2]] },
  };
  const ROPA_ = new Set(['plate', 'shirt', undefined, null, '']);
  ED.tieneVistas = L => !!(L && MORRO[L.head] && (!L.hat || L.hat === 'helm') && ROPA_.has(L.wear) && !L.wings && !L.cape);

  /* ojo. den: hacia qué lado queda la nariz (1 derecha, -1 izquierda); mx: hacia dónde mira */
  const ojo = (x, y, rx, ry, p, S, den, mx) => {
    if (!ps) return; const E = ell(x, y, rx, ry), m = S.eye || 'kid';
    if (m === 'x') { strokeP([[x - 10, y - 10], [x + 10, y + 10]], 6, INK); strokeP([[x + 10, y - 10], [x - 10, y + 10]], 6, INK); return }
    if (m === 'estrella') { const q = []; for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5 + S_(p.t * 5) * .2, r = i % 2 ? rx * .55 : rx * 1.25; q.push([x + Math.cos(a) * r, y + S_(a) * r]) } const s = poly(...q); line(c, s, 5, INK); c.fillStyle = '#ffe95a'; c.fill(s); return }
    if (p.blink || m === 'happy') { c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); if (m === 'happy') c.arc(x, y + 5, rx * .82, PI * 1.08, PI * 1.92); else { c.moveTo(x - rx, y + 2); c.quadraticCurveTo(x, y + 7, x + rx, y + 2) } c.stroke(); return }
    const k = m === 'susto' ? 1.14 : 1, E2 = ell(x, y, rx * k, ry * k); c.fillStyle = '#fff'; c.fill(E2); c.save(); c.clip(E2);
    if (m === 'susto') dot(x + mx * .4, y, 4.5, INK);
    else if (m === 'kid' || m === 'triste') { c.save(); c.translate(x + mx, y + 1); c.scale(Math.min(1, rx / 14), 1); dot(0, 0, 11.4, S.iris || '#6a3d1c'); dot(0, 0, 7.8, INK); dot(-4, -6, 4.4, '#fff'); dot(5, 5, 2.3, '#fff'); c.restore() }
    else { dot(x + mx, y + 2, 8.5, S.iris || '#f6c945'); dot(x + mx, y + 2, 4.2, INK); dot(x + mx - 2, y - 1, 2, '#fff') }
    if (m === 'angry' || m === 'sleep') { const z = m === 'sleep', a = z ? y + 1 : y - 13, b = z ? y + 1 : y - 1, l = den > 0 ? a : b, r = den > 0 ? b : a; c.fillStyle = S.sd; c.fill(poly([x - 26, y - 40], [x + 26, y - 40], [x + 26, r], [x - 26, l])); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(x - 26, l); c.lineTo(x + 26, r); c.stroke() }
    c.restore(); line(c, E2, 4, INK);
    if (m === 'kid' || m === 'susto') { const u = m === 'susto' ? -8 : -1; strokeP([[x - 11 * rx / 15, y - ry * 1.32 + u + (den < 0 ? -1 : 2)], [x, y - ry * 1.6 + u], [x + 11 * rx / 15, y - ry * 1.32 + u + (den < 0 ? 2 : -1)]], 5, INK) }
  };
  const manchas = (S, L) => { for (const [x, y, r, a] of L) { c.fillStyle = S.st; c.beginPath(); if (S.spots) c.ellipse(x, y, r * 1.2, r, .4, 0, 7); else { leaf(c, x - Math.cos(a || PI / 2) * r * 1.4, y - S_(a || PI / 2) * r * 1.4, r * 2.8, r * .7, a || PI / 2) } c.fill() } };

  const penacho = (S, p, t, k, at) => {
    const v = lim(p.pl || 0, -14, 14), w = i => S_(t * 4 - i * .7) * .05;
    if (at) { for (let i = 0; i < 5; i++) feather(mez(0, 2 - i * 7, k), -112 + i * 18, 44 - i * 2, -PI / 2 + (i % 2 ? .22 : -.22) * (i ? 1 : 0) * (1 - k) - k * (.12 + i * .2) + w(i), S.cloth[0], S.cloth[1]); return }
    for (let i = 5; i >= 0; i--) { const s = i % 2 ? 1 : -1, n = Math.ceil(i / 2), a = -PI / 2 + s * n * .27; feather(mez(s * n * 7, 17 - i * 12, k), mez(-104 + n * 3, -110 + i * i * 1.6, k), 46 - n * 4 * (1 - k) - Math.abs(i - 1.5) * 2 * k, mez(a, -1.68 - i * .2, k) - v * .02 + w(i), S.cloth[0], S.cloth[1]) }
  };
  const YELMO = [[[-55, 7, 1], [-65, -42], [-48, -94], [0, -117], [48, -94], [65, -42], [55, 7, 1], [42, 4, 1], [49, -42], [32, -76], [0, -85], [-32, -76], [-49, -42], [-42, 4, 1]],
    [[-50, 9, 1], [-66, -38], [-54, -90], [-6, -117], [42, -102], [66, -72], [66, -30, 1], [58, -18, 1], [61, -50], [46, -79], [16, -84], [-12, -73], [-23, -44], [-16, 7, 1]]];
  const RIBETE = [[[42, 4], [49, -42], [32, -76], [0, -85], [-32, -76], [-49, -42], [-42, 4]], [[58, -18], [61, -50], [46, -79], [16, -84], [-12, -73], [-23, -44], [-16, 7]]];
  const yelmo = (S, k) => {
    const M = S.metal || [C.me, C.md];
    part(sm(entre(...YELMO, k)), M[0], M[1], () => { c.fillStyle = '#ffffffcc'; c.fill(sm(entre([[-40, -84], [-22, -102], [-6, -107], [-16, -96], [-34, -78]], [[-44, -66], [-34, -90], [-12, -105], [0, -105], [-22, -88]], k))); for (const [x, y] of entre([[-54, -22], [-50, -6], [54, -22], [50, -6]], [[-46, -28], [-38, -8], [-28, -32], [-26, -12]], k)) { dot(x, y, 4.5, INK); dot(x, y, 3, C.go) } }, -6, -5);
    part(limb(entre(...RIBETE, k), [5, 5.5, 6, 6, 6, 5.5, 5]), C.go, C.gd, null, -2, -3, 3.5);
  };
  const nuca = (S, p, t, k) => { // la cabeza por detrás
    const M = MORRO[S.head];
    if (k > .3) { const sh = L => L.map(q => [q[0] + 4, q[1] - 2, q[2]]), a = (p.jaw - 4) * .5; part(sm([[30, -18], [56, -8 + a], [74, -6 + a], [80, -18 + a * .6], [60, -24]]), S.cr, S.cd, null, -2, -3); part(sm(sh(M.m[1])), S.sk, S.sd); if (M.p) part(sm(sh(M.p[1])), (S.bc || M.c)[0], (S.bc || M.c)[1]) }
    if (S.hat === 'helm') {
      if (M.cuernos) for (const [x, y, a] of M.cuernos.slice(0, k > .5 ? 3 : 4)) cuerno(S, x, y, a);
      const Q = S.metal || [C.me, C.md], B = entre([[-54, 8, 1], [-65, -40], [-48, -94], [0, -117], [48, -94], [65, -40], [54, 8, 1], [0, 16]], [[-50, 12, 1], [-65, -36], [-52, -92], [-4, -117], [42, -98], [60, -50], [44, 2, 1], [0, 16]], k);
      part(sm(B), Q[0], Q[1], () => { c.fillStyle = '#ffffffcc'; c.fill(sm([[-46, -62], [-36, -88], [-16, -104], [-8, -102], [-28, -84], [-38, -56]])); c.lineWidth = 3; c.strokeStyle = Q[1]; c.beginPath(); c.moveTo(-70, -34); c.quadraticCurveTo(0, -18, 70, -38); c.stroke(); for (const x of [-46, -26, 26, 46]) { dot(x, -12, 4.5, INK); dot(x, -12, 3, C.go) } }, -6, -5);
      part(limb([[-52, 8], [0, 15], [mez(52, 42, k), mez(8, 2, k)]], [5, 6, 5]), C.go, C.gd, null, -1, -3, 3.5); penacho(S, p, t, k, 1); return;
    }
    if (M.cuernos) for (const [x, y, a] of M.cuernos.slice(0, k > .5 ? 3 : 4)) cuerno(S, x, y, a);
    part(sm(entre(...CRANEO, k)), S.sk, S.sd, () => manchas(S, S.spots ? [[-22, -66, 9], [18, -78, 7], [26, -44, 9], [-12, -34, 7], [2, -56, 5]] : [[0, -88, 8], [0, -66, 8], [0, -44, 8], [0, -22, 7]]));
    if (M.cuernos) for (const [x, y, a] of [[-18, -84, -1.9], [18, -84, -1.2], [0, -58, -1.57]]) cuerno(S, x, y, a, .8);
  };
  const cuerno = (S, x, y, a, e = 1) => part(sm([[x - S_(a) * 12 * e, y + Math.cos(a) * 12 * e, 1], [x + Math.cos(a) * 34 * e, y + S_(a) * 34 * e, 1], [x + S_(a) * 12 * e, y - Math.cos(a) * 12 * e, 1]]), S.st, S.st2 || '#4a1720', null, -2, -2, 3.5);
  const cara = (S, p, t, k, pit) => { // la cabeza por delante. pit: cuánto mira hacia abajo
    const M = MORRO[S.head], d = lim(pit * .42, -11, 12), ab = Math.max(0, p.jaw - 4) * .78, Z = (a, b) => mez(a, b, k);
    if (M.cuernos) for (const [x, y, a] of M.cuernos.filter((q, i) => k < .5 || i !== 3)) cuerno(S, x - (x > 0 ? 8 * k : 0), y, a);
    part(sm(entre(...CRANEO, k)), S.sk, S.sd, () => {
      manchas(S, S.spots ? baja(entre([[-20, -88, 5], [4, -84, 4], [22, -90, 5], [-44, -38, 4], [44, -38, 4]], [[4, -88, 5], [24, -86, 4], [40, -86, 4], [-36, -52, 7], [-32, -26, 6]], k), d * .6).map((q, i) => [q[0], q[1], [5, 4, 5, 4, 4][i]]) : baja(entre([[-11, -86], [0, -84], [11, -86]], [[22, -88], [33, -86], [43, -84]], k), d * .6).map((q, i) => [q[0], q[1], [5.5, 7, 5.5][i], PI / 2 + (1 - i) * -.12]));
    });
    if (S.hat === 'helm') { c.save(); c.translate(p.hel * 4, p.hel * 20); penacho(S, p, t, k); yelmo(S, k); c.restore() }
    const ma = k * 4.5 + (p.mx || 0) * 5; ojo(Z(27, 47), -63 + d + Z(0, -6), Z(15, 11), Z(17, 15), p, S, -1, Z(-2, 2) + ma * .7); ojo(Z(-27, 7), -63 + d, Z(15, 16), Z(17, 18), p, S, 1, Z(2, 0) + ma);
    if (ps) { c.fillStyle = '#ff8a7a66'; for (const [x, y] of entre([[-40, -36], [40, -36]], [[-8, -30], [-8, -30]], k)) { c.beginPath(); c.ellipse(x, y + d, 9, 5.5, 0, 0, 7); c.fill() } c.fillStyle = S.sd; if (!S.spots) for (const [x, y] of entre([[-46, -27], [-39, -24], [39, -24], [46, -27]], [[-16, -22], [-9, -19], [-13, -15], [-9, -19]], k)) { c.beginPath(); c.arc(x, y + d, 2.3, 0, 7); c.fill() } }
    // mandíbula, boca y lengua
    const w = Z(32, 36), cx = Z(0, 40), j0 = Z(-22, -18) + d, j1 = d + 6 + ab;
    part(sm([[cx - w, j0], [cx - w + 2, j1 - 12 - ab * .25], [cx - w * .5, j1], [cx + w * .5, j1 - Z(0, 3)], [cx + w - 2, j1 - 12 - ab * .25 - Z(0, 5)], [cx + w, j0 - Z(0, 6)]]), S.sk, S.sd, () => { c.fillStyle = S.cd; c.beginPath(); c.ellipse(cx, j1 + 2, w * .86, 13, 0, 0, 7); c.fill(); c.fillStyle = S.cr; c.beginPath(); c.ellipse(cx - 2, j1 - 1, w * .8, 11, 0, 0, 7); c.fill() }, -2, -5);
    if (ab > 2) { const q = w - 6, y = j1 - 11, B = sm([[cx - q, j0 + 4], [cx - q + 2, y - 8 - ab * .15], [cx - q * .5, y], [cx + q * .5, y - Z(0, 3)], [cx + q - 2, y - 8 - ab * .15 - Z(0, 5)], [cx + q, j0 - Z(0, 5)]]); part(B, '#7a1526', '#7a1526', () => { c.fillStyle = '#f0707a'; c.beginPath(); c.ellipse(cx + 2, y + 3, q * .62, 4 + ab * .34, 0, 0, 7); c.fill() }, 0, 0, 3.5) }
    // hocico: sin línea arriba, para que nazca de la cara
    const H = baja(entre(M.m[0], M.m[1], k), d), F = sm(H), R = H.slice(3).concat([H[0]]);
    if (!ps) line(c, F, OW, INK);
    else { c.fillStyle = S.sd; c.fill(F); c.save(); c.clip(F); c.translate(-3, -5); c.fillStyle = S.sk; c.fill(F); c.restore(); if (!M.p) { c.save(); c.clip(F); if (S.spots) manchas(S, baja(entre([[-24, -26, 3.5], [22, -20, 3], [26, -30, 3]], [[30, -34, 4], [44, -24, 3], [22, -22, 3]], k), d).map(q => [q[0], q[1], 3.4])); c.restore() } c.lineWidth = ED.plano ? 2.6 : 4; c.strokeStyle = ED.plano ? S.sd : INK; c.stroke(sm(k > .5 ? H.slice(2).concat(H.slice(0, 1)) : R, false)) }
    if (M.p) { const b = S.bc || M.c; part(sm(baja(entre(M.p[0], M.p[1], k), d)), b[0], b[1], null, -3, -5) }
    if (ps) { c.fillStyle = INK; for (const [x, y] of entre(M.na[0], M.na[1], k)) { c.beginPath(); c.ellipse(x, y + d, Z(3.6, 4), 2.9, Z(x < 0 ? .5 : -.5, -.5), 0, 7); c.fill() } if (!M.p && ab < 2) strokeP(k < .5 ? [[-9, -13 + d], [0, -10 + d], [9, -13 + d]] : [[58, -20 + d], [70, -22 + d], [78, -30 + d]], 3, S.sd) }
  };

  /* ---------- cuerpo ---------- */
  const TRONCO = [[[-38, 2], [-45, -28], [-38, -58], [-14, -74], [14, -74], [38, -58], [45, -28], [38, 2], [19, 14], [-19, 14]], [[-36, 2], [-43, -28], [-36, -58], [-10, -74], [18, -72], [40, -52], [48, -22], [38, 5], [16, 15], [-18, 14]]];
  const PANZA = [[[-26, 18], [-33, -16], [-20, -46], [0, -54], [20, -46], [33, -16], [26, 18], [0, 22]], [[-8, 20], [-14, -18], [2, -46], [26, -54], [48, -44], [56, -16], [50, 16], [20, 22]]];
  const PETO = [[[-47, -25, 1], [-43, -60], [-16, -78], [16, -78], [43, -60], [47, -25, 1], [17, -13], [-17, -13]], [[-46, -25, 1], [-42, -60], [-12, -78], [20, -76], [44, -54], [51, -27, 1], [24, -14], [-14, -13]]];
  const POLERA = [[[-45, -24], [-41, -60], [-17, -77], [17, -77], [41, -60], [45, -24], [45, 5, 1], [0, 15], [-45, 5, 1]], [[-43, -24], [-39, -60], [-12, -77], [20, -75], [43, -54], [49, -22], [45, 7, 1], [6, 16], [-43, 5, 1]]];
  const pie = (S, x, y, a, V, lado, far) => {
    const b = far ? S.sd : S.sk, s = far ? S.st : S.sd, M = S.metal || [C.me, C.md], gre = S.wear === 'plate';
    c.save(); c.translate(x, y); c.rotate(a * D);
    if (V.k) { c.scale(.88, 1); part(P.foot, b, s); if (V.at) { part(sm([[32, -6], [40, -3], [37, 3]]), C.bo, C.bs, null, -2, -2, 3) } else for (const u of [8, 19, 30]) part(sm([[u - 6, -5], [u + 1, -8], [u + 10, 2, 1], [u - 4, 3]]), C.bo, C.bs, null, -2, -2, 3) }
    else { part(sm([[-19, 0], [-19, -11], [-11, -23], [11, -23], [19, -11], [19, 0], [0, 5]]), b, s); if (!V.at) for (const u of [-11, 0, 11]) part(sm([[u - 6, -3], [u, -8], [u + 6, -3], [u, 6, 1]]), C.bo, C.bs, null, -1, -2, 3) }
    if (gre) { part(limb([[V.k ? 3 : 0, -40], [V.k ? -1 : 0, -15]], [14, 16]), M[0], M[1], () => { c.fillStyle = '#ffffffaa'; c.fillRect(-9, -46, 5, 34) }); part(limb([[-16, -13], [16, -13]], [4.5, 4.5]), C.go, C.gd, null, -1, -2, 3) }
    c.restore();
  };
  const cola = (S, p, t, V, x0, y0) => {
    if (S.tail === 'none') return; const tl = p.tl || 0, n = S.tail === 'short' ? 6 : 9, tp = [], tw = [], F = V.at ? (V.k ? [-10, -8, .8, .075, 13.5, 1] : [-2, -10, .6, .12, 13, 1]) : V.k ? [-18, -8, .9, .13, 13, 1] : [14, 0, .09, -.11, 12, -1];
    let ax = x0 + F[0], ay = y0 + F[1], an = PI * F[2] + tl * .02 * F[5]; const g0 = V.k || V.at ? 1 : .85;
    for (let i = 0; i < n; i++) { tp.push([ax, Math.min(ay, 2 - tw.length)]); tw.push((22 * (1 - i / (n - .4)) + (S.tail === 'club' ? 5 : 1)) * g0 * (V.at ? [.42, .86][i] || 1 : 1)); an += F[3] + S_(t * 2.6 - i * .55) * .07 + tl * .006 * i / 4; ax += Math.cos(an) * F[4]; ay += S_(an) * F[4] }
    const centro = V.at && !V.k, KD = S.sd;
    const puas = () => { if (S.tail === 'smooth' || S.tail === 'short') return; for (let i = 1; i < n - 1; i++) { const [u, v] = tp[i], q = Math.atan2(tp[i + 1][1] - v, tp[i + 1][0] - u) + PI / 2 * F[5], w = centro ? -3 : tw[i], n0 = Math.cos(q), n1 = S_(q), h = (S.tail === 'plates' ? 20 : 13) + (centro ? 4 : 0), b = S.tail === 'plates' ? 13 : 9; part(poly([u + n0 * w * .6 - n1 * b, v + n1 * w * .6 + n0 * b], [u + n0 * (w + h), v + n1 * (w + h)], [u + n0 * w * .6 + n1 * b, v + n1 * w * .6 - n0 * b]), S.st, S.st2 || KD, null, -3, -2, 3.5) } };
    if (!centro) puas();
    if (S.tail === 'club') { const [u, v] = tp[n - 1], e = F[5]; part(sm([[u + 12 * e, v - 22], [u - 18 * e, v - 28], [u - 38 * e, v - 4], [u - 22 * e, v + 20], [u + 8 * e, v + 16]]), S.st, S.st2 || KD) }
    part(limb(tp, tw), S.sk, KD, () => { c.fillStyle = S.st; for (let i = 1; i < n - 1; i++) { const [u, v] = tp[i]; if (S.spots) { c.beginPath(); c.ellipse(u, v - tw[i] * .3, 5, 4, 0, 0, 7) } else { const a = Math.atan2(tp[i + 1][1] - v, tp[i + 1][0] - u) + PI / 2; leaf(c, u - Math.cos(a) * tw[i], v - S_(a) * tw[i], tw[i] * 1.6, 6 - i * .35, a) } c.fill() } });
    if (centro) puas();
  };
  /* dibujo estampado en la polera */
  const estampado = (e, x, y, k) => { if (!ps || !e) return; c.save(); c.translate(x, y); c.scale(k, .95); c.scale(.62, .62); if (e === 'corazon' || e === 'estrella') { c.fillStyle = C.bo; c.strokeStyle = INK; c.lineWidth = 5; const f = new Path2D(); if (e === 'corazon') { f.moveTo(0, 26); f.bezierCurveTo(-46, -6, -22, -36, 0, -14); f.bezierCurveTo(22, -36, 46, -6, 0, 26) } else { for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 13 : 30; f.lineTo(Math.cos(a) * r, S_(a) * r) } f.closePath() } c.stroke(f); c.fill(f) } else emblem(e); c.restore() };
  const rayas = S => { if (S.raya) { c.fillStyle = S.raya; for (const y of [-62, -42, -22, -2]) c.fillRect(-70, y, 150, 9) } };
  const manga = (S, q, e) => { const u = .78, x = mez(q[0], e[0], u), y = mez(q[1], e[1], u), a = Math.atan2(y - q[1], x - q[0]), A = S.shirt; part(limb([[q[0], q[1] - 2], [x, y]], [18, 18]), A[0], A[1], () => { if (S.raya) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = S.raya; c.fillRect(-4, -30, 8, 60); c.restore() } }, -3, -4) };

  const pasada = (S, p, t, V) => {
    const { co, si, k, at } = V, K = S.sk, KD = S.sd, M = S.metal || [C.me, C.md], Q = S.cloth || ['#8a5231', '#5b3222'], plate = S.wear === 'plate', A = S.arm || 1, Z = (a, b) => mez(a, b, k);
    const gira = ((p.ly - p.ry) * .07 + (p.anda ? p.tr * .5 * k : p.tr * Z(.28, .6))) * D, HX = p.hx * .8, HY = -50 + p.hy + Math.max(0, p.tr) * .12 * (1 - k), cs = Math.cos(gira), sn = S_(gira), T = (x, y) => [HX + x * cs - y * sn, HY + x * sn + y * cs];
    const sentado = lim((p.hy - 24) / 14, 0, 1);
    // piernas
    const pierna = (lat, fw, ly, a, far) => { lat *= 1 + sentado * .5; const x = HX * .3 + lat * co + fw * si * 1.3 + Z(0, 2), z = -lat * si + fw * co, y = Math.min(6, ly + lim(z, -60, 60) * .13), [hx, hy] = T(lat * co * .92, 3), kx = (hx + x) / 2 + (k ? 9 : Math.sign(lat * co) * 4), ky = (hy + y) / 2 - 5; part(limb([[hx, hy], [kx, ky], [x, y - 12]], [21, 19, 13]), far ? KD : K, far ? S.st : KD); pie(S, x, y, k ? a : lim(a, -12, 12) * .3, V, Math.sign(lat), far) };
    const pN = () => pierna(-20, p.lx + 18, p.ly, p.la, 0), pF = () => pierna(20, p.rx - 22, p.ry, p.ra, k);
    // brazos
    const fuera = (x, y) => { const a = lim((-82 - y) / 22, 0, 1), l = x < 0 ? -1 : 1; return mez(x, l * Math.max(Math.abs(x), S.hat ? 84 : 74), a) };
    const lN = -lim(52 + (-40 - p.sx) * .55, -28, 92), lF = lim(50 + (p.fx - 52) * .75, 4, 96), hN = [HX + fuera(lN * co + p.sx * si * .8, p.sy), p.sy + p.hy], hF = [HX + fuera(lF * co + p.fx * si * .8, p.fy), (S.shield ? Math.max(p.fy, -86) : p.fy) + p.hy], sN = T(-(plate ? 35 : 31) * co - 6 * si, -57), sF = T((plate ? 35 : 31) * co + 6 * si, -57);
    const codo = (a, b, l) => { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; if (d > l * 2 - 1) { const q = (l * 2 - 1) / d; dx *= q; dy *= q; d = l * 2 - 1 } const s = -(a[0] < HX ? -1 : 1) * lim(dy / 18, -1, 1), h = Math.min(k || at ? 13 : 16, Math.sqrt(Math.max(0, l * l - d * d / 4))); return [a[0] + dx / 2 - dy / d * h * s, a[1] + dy / 2 + dx / d * h * s, a[0] + dx, a[1] + dy] };
    const brazo = (q, h, far, arma) => {
      const e = codo(q, h, (far && k ? 30 : 33) * A), b = S.sleeve ? S.sleeve[0] : far && k ? KD : K, s = S.sleeve ? S.sleeve[1] : far && k ? S.st : KD;
      if (arma && S.weap) { c.save(); c.translate(e[2], e[3]); if (co < 0) c.scale(-1, 1); c.rotate(p.sa * D); if (S.ws) c.scale(S.ws, S.ws); weapon(S.weap); c.restore() }
      part(limb([[q[0], q[1]], [e[0], e[1]], [e[2], e[3]]], plate ? [15, 14, 11] : [13.5, 12.5, 10.5]), b, s);
      if (S.wear === 'shirt') manga(S, q, e);
      c.save(); c.translate(e[2], e[3]); if (plate) { c.rotate(Math.atan2(e[3] - e[1], e[2] - e[0])); part(sm([[-14, -12], [8, -13], [13, 0], [8, 13], [-14, 12], [-16, 0]]), M[0], M[1], null, -3, -4) } else part(ell(0, 0, 12.5, 12.5), b, s, null, -3, -4); c.restore();
      if (plate) { const l = q[0] < HX ? -1 : 1; c.save(); c.translate(q[0] + l * 2, q[1] - 2); if (l > 0) c.scale(-1, 1); const z = far && k ? .8 : 1; c.scale(z, z); for (const [a, l2] of [[-2.6, 17], [-1.95, 20], [-1.3, 15]]) { c.save(); c.rotate(a); part(poly([18, -8], [25 + l2, 0], [18, 8]), C.bo, C.bs, null, -1, -3, 3.5); c.restore() } part(P.paul, M[0], M[1], () => { c.fillStyle = '#ffffffcc'; c.fill(sm([[-19, -6], [-8, -20], [6, -20], [-8, -10], [-14, 2]])) }); part(limb([[-26, 11], [0, 17], [25, 12]], [4, 5, 4]), C.go, C.gd, null, -1, -2, 3); c.restore() }
      return e;
    };
    const escudo = () => { if (!S.shield) return; const E = S.shield; c.save(); c.translate(hF[0], hF[1]); c.rotate((p.fa - 4) * D); c.scale(Z(Math.max(.92, p.fs), Math.max(.8, p.fs)), 1); part(ell(Z(0, 4), 1, 47, 47), C.md, '#5c6980', null, -2, -2); if (at) { part(ell(0, 0, 45, 45), C.le, C.ld, () => { c.lineWidth = 3; c.strokeStyle = C.ld; for (const x of [-22, 0, 22]) { c.beginPath(); c.moveTo(x, -50); c.lineTo(x, 50); c.stroke() } }); part(limb([[-6, -26], [-6, 26]], [6, 6]), C.go, C.gd, null, -1, -2, 3) } else { part(ell(0, 0, 46, 46), M[0], M[1]); if (ps) { part(ell(0, 0, 35, 35), E[0], E[1], null, -4, -5, 3.5); emblem(S.emblem, E); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .4; dot(Math.cos(a) * 40.5, S_(a) * 40.5, 4.5, INK); dot(Math.cos(a) * 40.5, S_(a) * 40.5, 3, C.go) } } } c.restore() };

    const torso = () => {
      if (S.neck) part(limb([T(0, -50), T(Z(0, 3), -72 - S.neck * .5), T(Z(0, 5), -87 - S.neck)], [27, 23, 21]), K, KD);
      c.save(); c.translate(HX, HY); c.rotate(gira); if (S.fat) c.scale(S.fat, 1);
      part(sm(entre(...TRONCO, k)), K, KD, () => {
        if (at) { manchas(S, S.spots ? [[-22, -44, 7], [16, -50, 6], [24, -22, 7], [-14, -18, 6]] : [[0, -56, 8], [0, -36, 8], [0, -16, 7]]); return }
        const B = entre(...PANZA, k); c.fillStyle = S.cd; c.fill(sm(B)); c.save(); c.translate(-2, -4); c.fillStyle = S.cr; c.fill(sm(B)); c.restore(); c.lineWidth = 2.5; c.strokeStyle = S.cd; for (const y of [-12, 0, 11]) { c.beginPath(); c.moveTo(Z(-20, 2), y); c.quadraticCurveTo(Z(0, 26), y + 5, Z(20, 50), y); c.stroke() } if (S.spots) manchas(S, [[-36, -40, 5], [-34, -12, 5], ...(k ? [] : [[37, -36, 5]])]);
      });
      if (plate) {
        part(sm(entre(...PETO, k)), M[0], M[1], () => { c.fillStyle = '#ffffffcc'; c.fill(sm([[-28, -64], [-16, -70], [-20, -50], [-24, -30], [-32, -34], [-31, -50]])); c.lineWidth = 3; c.strokeStyle = M[1]; c.beginPath(); c.moveTo(Z(0, 22), -80); c.quadraticCurveTo(Z(0, 30), -44, Z(0, 25), -12); c.stroke(); if (at) { c.beginPath(); c.moveTo(-50, -48); c.lineTo(50, -48); c.stroke() } });
        part(limb(entre([[-47, -25], [-17, -14], [17, -14], [47, -25]], [[-46, -25], [-14, -14], [24, -15], [51, -28]], k), [4, 5.5, 5.5, 4]), C.go, C.gd, null, -1, -3, 3.5);
      }
      if (S.wear === 'shirt') { part(sm(entre(...POLERA, k)), S.shirt[0], S.shirt[1], () => { rayas(S); if (!at) estampado(S.estampa, Z(0, 15), -34, Z(1, .88)) }); if (!at) part(limb(entre([[-17, -74], [0, -68], [17, -74]], [[-8, -75], [12, -68], [26, -73]], k), [4, 4.5, 4]), S.shirt[1], S.shirt[1], null, 0, 0, 3) }
      c.restore();
    };
    const falda = () => {
      c.save(); c.translate(HX, HY); c.rotate(gira); if (S.fat) c.scale(S.fat, 1); const sw = S_(t * 3) * 2;
      if (plate) {
        part(sm([[-42, -5, 1], [42, -5, 1], [47 + sw, 14, 1], [38 + sw, 28, 1], [28 + sw * .6, 18, 1], [17 + sw, 34, 1], [7 + sw * .6, 20, 1], [-4 + sw, 35, 1], [-14 + sw * .6, 20, 1], [-25 + sw, 32, 1], [-34 + sw * .6, 18, 1], [-45 + sw, 24, 1]]), Q[0], Q[1], () => { c.lineWidth = 3; c.strokeStyle = Q[1]; for (const x of [-24, -3, 20]) { c.beginPath(); c.moveTo(x, 4); c.lineTo(x + sw * .5, 24); c.stroke() } }, -4, -5);
        part(limb([[-41, -4], [-14, 4], [Z(14, 18), 4], [Z(41, 44), -5]], [6, 7, 7, 6]), C.le, C.ld, null, -1, -3, 3.5);
        if (!at) { c.translate(Z(0, 14), 4); c.scale(Z(1, .9), 1); part(ell(0, 0, 12.5, 12.5), C.go, C.gd, () => { c.beginPath(); for (let a = 0; a < 13; a += .4) { const r = 11 * (1 - a / 13); c.lineTo(Math.cos(a) * r, S_(a) * r) } c.lineWidth = 2.5; c.strokeStyle = '#7a4714'; c.stroke() }, -2, -3, 3.5) }
      }
      c.restore();
    };
    const cabeza = () => {
      const nk = S.neck || 0, pit = p.hr + Math.max(-20, p.tr) * (p.anda ? .1 : .35), [nx, ny] = T(Z(0, 5), -73 - nk);
      const hs = S.hs || 1; let yaw = p.yaw || 0, kk = lim(k + yaw, -1, 1); c.save(); c.translate(nx, ny + lim(pit, -20, 26) * .2 * (1 - k)); c.rotate((pit * Z(.1, .55) + S_(gira) * 20 * (1 - k)) * D); c.scale(hs * (kk < 0 && !at ? -1 : 1), hs); if (at) nuca(S, p, t, k); else cara(S, p, t, Math.abs(kk), pit); c.restore();
    };

    const colaYa = () => cola(S, p, t, V, ...T(0, 0));
    if (!at) {
      colaYa(); if (k) brazo(sF, hF, 1); if (!sentado) { pF(); pN() } torso(); falda(); if (sentado) { pF(); pN() }
      if (!k) brazo(sF, hF, 0); brazo(sN, hN, 0, 1); cabeza(); escudo();
    } else {
      escudo(); brazo(sF, hF, k); if (!k) brazo(sN, hN, 0, 1); pF(); pN(); torso(); falda(); colaYa(); if (k) brazo(sN, hN, 0, 1); cabeza();
    }
  };
  ED.rigVista = (X, S, p, t, vista) => {
    const V = ED.VISTAS[vista]; c = X; c.lineJoin = 'round'; c.lineCap = 'round'; p.t = t; c.save(); if (p.rot) { c.translate(0, -80); c.rotate(p.rot * D); c.translate(0, 80) } c.scale(1 + p.sq * .16, 1 - p.sq * .18);
    const o = OW; OW = 13; try { for (ps = 0; ps < 2; ps++) pasada(S, p, t, V) } finally { ps = 1; OW = o; c.restore() }
  };

  /* de lado, con polera: el motor dibuja el cuerpo y aquí se agregan la manga corta y el estampado */
  ED.rigLado = (X, S, p, t) => {
    if (S.wear !== 'shirt' || !S.polera) return rig(X, S, p, t);
    const L = { ...S }; Object.defineProperty(L, 'stripe', { get() { rayas(S); estampado(S.estampa, 20, -34, .8); return 0 } });
    c = X; c.lineJoin = 'round'; c.lineCap = 'round'; p.t = t; c.save(); if (p.rot) { c.translate(0, -80); c.rotate(p.rot * D); c.translate(0, 80) } c.scale(1 + p.sq * .16, 1 - p.sq * .18);
    const o = OW; OW = 13; try { for (ps = 0; ps < 2; ps++) { rigPass(L, p, t); const co = Math.cos(p.tr * D), si = S_(p.tr * D), HX = p.hx, HY = -50 + p.hy, q = [HX - 16 * co + 58 * si, HY - 16 * si - 58 * co]; let sx = p.sx, sy = p.sy; if (!L.weap && !L.shield) { const k = clamp((-76 - sy) / 24, 0, 1); if (sx < 26) sx = lerp(sx, Math.min(sx, -62), k); else sy = lerp(sy, -70, k) } const e = ik(q[0], q[1], HX + sx, sy + p.hy, 33 * (S.arm || 1), 1); manga(S, q, e) } } finally { ps = 1; OW = o; c.restore() }
  };
  ED.POLERAS = { '': 'Lisa', rayas: 'Con rayas', huella: 'Huella', hoja: 'Hoja', rayo: 'Rayo', fuego: 'Fuego', estrella: 'Estrella', corazon: 'Corazón' };
  ED.oscuro = (h, k = .68) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  /* la vista en el segundo t, y cuánto falta para terminar de girar (0 a 1) */
  ED.vistaEn = (o, t) => {
    let v = o.vista || 'lado', g = 1; const de = [v];
    for (const k of o.clips) if (k.p === 'vista' && k.t <= t) { if (k.a !== v) { de.push(k.a); g = lim((t - k.t) / Math.max(.05, k.d), 0, 1); if (g < .5) return { v, g }; } v = k.a }
    const M = o.clips.filter(k => k.p === 'mov' && k.t <= t && t < k.t + k.d).pop(), E = M && (M.a === 'entra' ? ED.ENTRADAS[M.como] : M.a === 'sale' ? ED.SALIDAS[M.como] : null);
    return { v: E && E.vista || v, g };
  };
  ED.conVistas = o => { if (!o || o.tipo !== 'actor') return false; const P = ED.personaje(o.ref, ED.doc); return !P.piezas && ED.tieneVistas(ED.lookDe(o, P)) };
  /* gira al personaje en el segundo t. Al comienzo de la escena cambia su vista de siempre */
  ED.ponVista = (o, k, t = ED.t) => ED.haz('vista', () => {
    const e = ED.escena(); if (t < .05) { o.vista = k === 'lado' ? undefined : k; o.clips = o.clips.filter(c => c.p !== 'vista' || c.t > .05); return }
    o.clips = o.clips.filter(c => c.p !== 'vista' || Math.abs(c.t - t) > .32); if (ED.vistaEn(o, t).v !== k) { ED.ponClip(o, 'vista', k, t, { d: .3 }); ED.alargaEscena(e, t + .5) }
  });
  ED.dibujaCuerpo = (X, L, p, t, vista) => vista && vista !== 'lado' && ED.tieneVistas(L) ? ED.rigVista(X, L, p, t, vista) : ED.rigLado(X, L, p, t);
})();
