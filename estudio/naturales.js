'use strict';
/* Los cinco dinos chilenos con su cuerpo natural: Atacamatitán, Arackar, Stegouros, Gonkoken y Chilesaurio.
   Cada uno es un cuerpo con volumen que se arma de nuevo en cada cuadro según la pose, y se pinta plano, con una sola sombra.
   Por eso se puede ver desde cualquier ángulo (lado, 3/4, frente, espalda, arriba) en cualquier gesto.
   Medidas: x hacia adelante, y hacia arriba, z hacia quien mira (cuando está de lado). Pies en 0,0. */
(() => {
  const RAD = Math.PI / 180, S = Math.sin, Co = Math.cos, lim = (v, a, b) => Math.max(a, Math.min(b, v)), mez = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2;
  const suma = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], uni = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] };
  /* zonas de la hoja de pintura: x, y, ancho, alto (de 2048) */
  const Z = { cuerpo: [0, 0, 2048, 640], cabeza: [0, 648, 1024, 512], mandibula: [1032, 648, 512, 256], boca: [1552, 648, 240, 256], pata: [1032, 912, 512, 256], brazo: [1552, 912, 480, 256], liso: [0, 1168, 1024, 64], ojos: [0, 1240, 2048, 512], placa: [0, 1760, 512, 256] };
  const TAM = 2048, OJOS = ['kid', 'happy', 'cierra', 'triste', 'angry', 'susto', 'wide', 'sleep', 'x', 'estrella'];

  /* ---------- malla ---------- */
  let V = new Float32Array(9 * 24000), nv = 0, I = new Uint16Array(3 * 40000), ni = 0;
  const vert = (p, n, u, v, id) => { V.set([p[0], p[1], p[2], n[0], n[1], n[2], u / TAM, v / TAM, id], nv * 9); return nv++ };
  const tri = (a, b, c) => { I[ni++] = a; I[ni++] = b; I[ni++] = c };
  /* curva suave por puntos [x, y, z, arriba, abajo, ancho] */
  const curva = (P, n) => { const R = [], m = P.length - 1; for (let i = 0; i <= n; i++) { const q = i / n * m, k = Math.min(m - 1, Math.floor(q)), t = q - k, a = P[Math.max(0, k - 1)], b = P[k], c = P[k + 1], d = P[Math.min(m, k + 2)], r = []; for (let j = 0; j < b.length; j++) { const m1 = (c[j] - a[j]) * .5, m2 = (d[j] - b[j]) * .5, t2 = t * t, t3 = t2 * t; let v = (2 * t3 - 3 * t2 + 1) * b[j] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c[j] + (t3 - t2) * m2; if (j > 2) v = lim(v, Math.min(b[j], c[j]) * .9, Math.max(b[j], c[j]) * 1.06); r.push(v) } R.push(r) } return R };
  /* tubo: anillos a lo largo de la curva. Guarda los anillos para poner cosas encima */
  const tubo = (P, o) => {
    const n = o.n || 24, m = o.m || 20, zo = Z[o.zona], R = curva(P, n), A = []; let arr = o.arriba || [0, 1, 0];
    for (let i = 0; i <= n; i++) { const a = R[Math.max(0, i - 1)], b = R[Math.min(n, i + 1)], T = uni([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); let L = o.lado ? uni(suma(o.lado, T, -(o.lado[0] * T[0] + o.lado[1] * T[1] + o.lado[2] * T[2]))) : uni(cruz(T, arr)); if (!o.fijo && !o.lado && i && L[0] * A[i - 1].L[0] + L[1] * A[i - 1].L[1] + L[2] * A[i - 1].L[2] < 0) L = L.map(v => -v); const U = uni(cruz(L, T)); A.push({ c: R[i].slice(0, 3), T, L, U, hu: R[i][3], hd: R[i][4], w: R[i][5] }) }
    // puntas redondas
    const punta = (q, s, r) => { const E = [], h = Math.min(q.w, (q.hu + q.hd) / 2) * r; for (const a of [25, 50, 70, 84, 90]) { const k = Co(a * RAD), d = S(a * RAD) * h * s; E.push({ ...q, c: suma(q.c, q.T, d), hu: q.hu * k, hd: q.hd * k, w: q.w * k }) } return E };
    const r0 = o.r0 === undefined ? .9 : o.r0, r1 = o.r1 === undefined ? .9 : o.r1, B = [...(r0 === null ? [] : punta(A[0], -1, r0).reverse()), ...A, ...(r1 === null ? [] : punta(A[n], 1, r1))], N = B.length, pos = [];
    const e = o.cuadrado || 2; for (const q of B) { const f = []; for (let j = 0; j <= m; j++) { const a = j / m * TAU, ca = Co(a), sa = S(a), y = Math.sign(ca) * Math.abs(ca) ** (2 / e) * (ca > 0 ? q.hu : q.hd), z = Math.sign(sa) * Math.abs(sa) ** (2 / e) * q.w; f.push([q.c[0] + q.U[0] * y + q.L[0] * z, q.c[1] + q.U[1] * y + q.L[1] * z, q.c[2] + q.U[2] * y + q.L[2] * z]) } pos.push(f) }
    let largo = [0]; for (let i = 1; i < N; i++) largo.push(largo[i - 1] + Math.hypot(...B[i].c.map((v, k) => v - B[i - 1].c[k]))); const tot = largo[N - 1] || 1, b0 = nv, n0 = (r0 === null ? 0 : 5);
    for (let i = 0; i < N; i++) for (let j = 0; j <= m; j++) {
      const i0 = Math.max(0, i - 1), i1 = Math.min(N - 1, i + 1), j0 = (j - 1 + m) % m, j1 = (j + 1) % m, a = pos[i1][j], b = pos[i0][j], c = pos[i][j1], d = pos[i][j0]; let g = cruz([c[0] - d[0], c[1] - d[1], c[2] - d[2]], [a[0] - b[0], a[1] - b[1], a[2] - b[2]]); if (Math.hypot(...g) < 1e-4) g = B[i].T.map(v => v * (i < N / 2 ? -1 : 1)); else { g = uni(g); const q = pos[i][j], r = [q[0] - B[i].c[0], q[1] - B[i].c[1], q[2] - B[i].c[2]]; if (g[0] * r[0] + g[1] * r[1] + g[2] * r[2] + (i < n0 ? -1 : i >= N - 5 ? 1 : 0) * (g[0] * B[i].T[0] + g[1] * B[i].T[1] + g[2] * B[i].T[2]) * .01 < 0) g = g.map(v => -v) }
      const u = lim((i - n0) / n, 0, 1), v = 1 - Math.abs(1 - 2 * j / m); vert(pos[i][j], g, zo[0] + 2 + u * (zo[2] - 4), zo[1] + 2 + v * (zo[3] - 4), o.id);
    }
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < m; j++) { const a = b0 + i * (m + 1) + j, b = a + m + 1; tri(a, b, a + 1); tri(a + 1, b, b + 1) }
    /* punto de la piel: u a lo largo (0 a 1), a ángulo desde el lomo en grados (positivo hacia z) */
    return { A, en: (u, a) => { const q = u * n, k = Math.min(n - 1, Math.floor(q)), f = q - k, b = A[k], c = A[k + 1], X = {}; for (const w of ['c', 'T', 'L', 'U']) X[w] = [0, 1, 2].map(i => mez(b[w][i], c[w][i], f)); const hu = mez(b.hu, c.hu, f), hd = mez(b.hd, c.hd, f), w = mez(b.w, c.w, f), s = S(a * RAD), co = Co(a * RAD), sg = X.L[2] < 0 ? -1 : 1, h = co > 0 ? hu : hd; return { p: suma(suma(X.c, X.U, co * h), X.L, s * w * sg), n: uni(suma(X.U.map(v => v * co / h), X.L, s * sg / w)), T: uni(X.T), r: Math.min(hu, w) } } };
  };
  /* bulto: elipsoide. ejes: adelante F, arriba N; medidas a (F), b (N), c (lado). color: zona lisa k (0 a 15) */
  const bulto = (p, F, N, a, b, c, k, id, m = 10) => { const L = uni(cruz(F, N)), b0 = nv, h = m >> 1; N = uni(cruz(L, F)); for (let i = 0; i <= h; i++) for (let j = 0; j <= m; j++) { const t = i / h * Math.PI, f = j / m * TAU, x = Co(t), y = S(t) * Co(f), z = S(t) * S(f); vert([0, 1, 2].map(i => p[i] + F[i] * x * a + N[i] * y * b + L[i] * z * c), uni([0, 1, 2].map(i => F[i] * x / a + N[i] * y / b + L[i] * z / c)), Z.liso[0] + 32 + k * 64, Z.liso[1] + 32, id) } for (let i = 0; i < h; i++) for (let j = 0; j < m; j++) { const q = b0 + i * (m + 1) + j, r = q + m + 1; tri(q, r, q + 1); tri(q + 1, r, r + 1) } };
  /* placa: pirámide achatada con base, para espinas, púas y crestas */
  const placa = (p, F, N, a, h, g, k, id, ini = 0) => { const L = uni(cruz(F, N)), P = [[-a, 0], [-a * .72, h * .5], [-a * .2 + ini * h, h * .96], [ini * h + a * .12, h], [a * .5, h * .62], [a, 0]], b0 = nv, q = (x, y, z) => [0, 1, 2].map(i => p[i] + F[i] * x + N[i] * y + L[i] * z); for (const s of [1, -1]) { P.forEach(([x, y]) => vert(q(x, y, s * .6), L.map(v => v * s), Z.liso[0] + 32 + k * 64, Z.liso[1] + 32, id)); vert(q(0, h * .3, s * g), L.map(v => v * s), Z.liso[0] + 32 + k * 64, Z.liso[1] + 32, id) } for (const o of [0, 7]) for (let i = 0; i < 5; i++) tri(b0 + o + 6, b0 + o + i, b0 + o + i + 1); tri(b0 + 6, b0 + 5, b0); tri(b0 + 13, b0 + 12, b0 + 7) };
  /* ojo: un casquete pintado con la expresión del momento */
  const ojoM = (p, N, U, r, modo, lado, id) => { const L = uni(cruz(U, N)), Zk = Z.ojos, k = OJOS.indexOf(modo), cx = Zk[0] + (k % 8) * 256 + 128, cy = Zk[1] + (k >> 3) * 256 + 128, b0 = nv, m = 20, h = 5; U = uni(cruz(N, L)); for (let i = 0; i <= h; i++) for (let j = 0; j <= m; j++) { const t = i / h * 1.25, f = j / m * TAU, s = S(t) / S(1.25), x = Co(f) * s, y = S(f) * s, z = (Co(t) - Co(1.25)) / (1 - Co(1.25)); vert([0, 1, 2].map(i => p[i] + L[i] * x * r + U[i] * y * r * 1.1 + N[i] * (z * r * .42 - r * .12)), uni([0, 1, 2].map(i => N[i] * (.5 + z) + L[i] * x + U[i] * y)), cx + x * 122 * lado, cy - y * 122, id) } for (let i = 0; i < h; i++) for (let j = 0; j < m; j++) { const q = b0 + i * (m + 1) + j, s = q + m + 1; tri(q, s, q + 1); tri(q + 1, s, s + 1) } };

  /* ---------- las especies ---------- */
  /* lomo: de la punta de la cola a los hombros [x, y, arriba, abajo, ancho]. cuello: pasos [largo, ángulo, radio]. caja: cabeza de atrás a la nariz [x, arriba, abajo, ancho] */
  const E = ED.ESPECIES = {
    ataca: {
      n: 'Atacamatitán', esc: .98, alto: 250, ancho: 520, sombra: [.9, .74, .66], ojo: { x: 17, y: 12, r: 10.5, a: 40 },
      lomo: [[-306, 74, 2.5, 2.5, 2.5], [-258, 94, 7, 7, 7], [-205, 103, 11, 11, 11], [-150, 106, 17, 17, 16], [-103, 106, 27, 29, 26], [-58, 106, 38, 42, 37], [0, 107, 42, 47, 43], [48, 113, 38, 45, 39]],
      cuello: [[40, 32, 31], [34, 44, 24], [34, 50, 20], [30, 47, 17.5], [24, 38, 16.5]],
      caja: [[-10, 13, 13, 12], [2, 23, 14, 18.5], [16, 27, 12, 21], [31, 23, 10, 19], [45, 16, 9, 16.5], [57, 12.5, 8.5, 15], [66, 7, 8, 11]], mand: [[4, 2, 11, 15], [18, 2, 13, 17], [34, 2, 11.5, 15.5], [49, 2, 9.5, 13], [59, 1.5, 7, 9.5]], bisagra: [0, -9],
      patas: { del: [58, 86, 23, 25, 19, 17, 20], tras: [-62, 88, 29, 27, 18, 16, 20], unas: 4, una: [5.2, 6.6, 4.4] },
      c: { a: '#f9a11f', b: '#b9532c', b2: '#d2702c', cr: '#fde2b0', lengua: '#ef6b73', boca: '#8a2a30', una: '#fff0d4', iris: '#4a2413', mejilla: '#ff8f5a55', suela: '#c9602a' },
      pinta(X, C) { // dedos de color que bajan del lomo
        for (let i = 0; i < 25; i++) { const u = 60 + i * 76 + (i > 13 ? (i - 13) * 2 : 0), g = i < 5 ? 120 : i < 15 ? 150 + S(i * 2.1) * 34 : 128, w = i < 5 ? 20 : 27; X.fillStyle = C.b2; gota(X, u + 8, g + 24, w, 10); X.fillStyle = C.b; gota(X, u, g, w - 1, 14) } X.fillStyle = C.b; X.fillRect(0, 0, 2048, 44);
      },
      panza: [.62, .6, .58, .56], cabezaP(X, C) { X.fillStyle = C.b; X.beginPath(); X.moveTo(0, 0); X.lineTo(560, 0); X.quadraticCurveTo(500, 70, 360, 84); X.quadraticCurveTo(200, 96, 130, 190); X.quadraticCurveTo(80, 240, 0, 220); X.fill() }, rodilla: 1,
    },
    arackar: {
      n: 'Arackar', esc: .9, alto: 262, ancho: 430, sombra: [.76, .8, .9], ojo: { x: 16, y: 13, r: 10.5, a: 42 },
      lomo: [[-214, 196, 3, 3, 3], [-222, 172, 7, 7, 7], [-212, 142, 11, 11, 11], [-180, 116, 16, 16, 15], [-132, 106, 24, 24, 23], [-84, 108, 36, 38, 35], [-34, 114, 46, 49, 44], [12, 114, 48, 50, 46], [54, 112, 40, 45, 40]],
      cuello: [[38, 30, 33], [34, 62, 25], [34, 84, 21], [32, 88, 19], [26, 70, 18]],
      caja: [[-12, 15, 14, 13], [1, 27, 15, 21], [15, 31, 13, 24], [31, 26, 11, 22], [45, 20, 10, 19.5], [57, 17, 9.5, 18], [67, 9, 9, 13]], mand: [[4, 2, 11, 17], [18, 2, 13, 19], [34, 2, 12, 18], [49, 2, 10, 15.5], [60, 1.5, 7, 11]], bisagra: [0, -10],
      patas: { del: [56, 84, 24, 26, 20, 18, 22], tras: [-58, 86, 30, 29, 20, 17, 22], unas: 3, una: [6, 7.2, 5] },
      c: { a: '#86a0bd', b: '#ad633f', b2: '#97553a', cr: '#f4ead2', lengua: '#ef7f86', boca: '#a3323c', una: '#cfae90', iris: '#3a2a20', mejilla: '#ff8f8fcc', suela: '#6d88a6' },
      pinta(X, C) { X.fillStyle = C.b; for (let i = 0; i < 30; i++) { const u = 30 + i * 68 + S(i * 3.3) * 10, lo = i > 4 && i < 17, g = lo ? 150 + S(i * 2.3) * 70 : 92 + S(i * 1.7) * 18, w = lo ? 21 : 15; gota(X, u, g, w + (i % 3) * 3, 3); if (lo && i % 2) { X.beginPath(); X.ellipse(u + 34, g * .74 + 90, 9, 15, .2, 0, 7); X.fill(); X.beginPath(); X.ellipse(u + 6, g + 52, 8, 13, 0, 0, 7); X.fill() } } },
      panza: [.66, .66, .62, .56], cabezaP(X, C) { X.fillStyle = C.b; for (const [x, y, r] of [[40, 90, 20], [110, 60, 15], [60, 200, 13], [170, 110, 10]]) { X.beginPath(); X.ellipse(x, y, r, r * 1.7, .3, 0, 7); X.fill() } },
    },
    stego: {
      n: 'Stegouros', esc: .78, alto: 190, ancho: 400, sombra: [.88, .76, .62], ojo: { x: 19, y: 13, r: 9.5, a: 42 },
      lomo: [[-236, 52, 12, 10, 13], [-196, 56, 13, 12, 14], [-152, 74, 16, 16, 17], [-112, 98, 27, 28, 27], [-66, 110, 42, 46, 46], [-10, 112, 47, 52, 52], [40, 106, 40, 46, 44]],
      cuello: [[34, 8, 31], [30, 12, 26], [26, 16, 23.5]],
      caja: [[-10, 17, 15, 17], [4, 26, 15, 23], [19, 29, 13, 25], [34, 25, 11, 22], [48, 20, 9, 18], [60, 15, 9, 14.5], [70, 5, 11, 8]], mand: [[4, 2, 12, 19], [19, 2, 14, 20], [36, 2, 13, 18], [52, 2, 11, 14], [62, 1.5, 8, 9.5]], bisagra: [0, -9],
      patas: { del: [46, 74, 23, 23, 17, 15, 18], tras: [-58, 78, 29, 27, 18, 16, 19], unas: 3, una: [7.5, 6.4, 5] },
      c: { a: '#e09b2c', b: '#8f2b2e', b2: '#b4462f', cr: '#f8e0a0', lengua: '#f07a82', boca: '#8a2430', una: '#4d4750', iris: '#4a2413', mejilla: '#ff8f82dd', suela: '#b97a22', pico: '#655c58' },
      pinta(X, C) { X.fillStyle = '#c8701f'; for (let i = 0; i < 26; i++) { X.beginPath(); X.ellipse(420 + i * 60, 110 + (i * 173 % 250), 17, 12, i, 0, 7); X.fill() } },
      panza: [.74, .72, .7, .62], pico: 1, puas: [[.2, 24, 11], [.28, 24, 12], [.36, 22, 12.5], [.45, 22, 13], [.54, 22, 13], [.63, 22, 12], [.72, 22, 11], [.8, 24, 9.5], [.88, 24, 8], [.95, 24, 7]], filas: [[52, 9], [80, 8.4], [104, 7]], hacha: 1,
      cabezaP(X, C) { X.fillStyle = '#c8701f'; for (const [x, y] of [[200, 60], [330, 90], [250, 160]]) { X.beginPath(); X.ellipse(x, y, 22, 12, 0, 0, 7); X.fill() } },
    },
    gonko: {
      n: 'Gonkoken', esc: .84, alto: 205, ancho: 440, sombra: [.78, .8, .93], ojo: { x: 17, y: 12, r: 10, a: 40 },
      lomo: [[-262, 92, 3, 3, 3], [-216, 92, 8, 8, 7], [-166, 95, 15, 15, 12], [-116, 101, 25, 25, 21], [-66, 108, 37, 40, 34], [-10, 110, 43, 46, 40], [40, 104, 37, 42, 35]],
      cuello: [[34, 14, 27], [32, 36, 21], [30, 52, 18.5], [22, 44, 17.5]],
      caja: [[-12, 15, 14, 13], [0, 26, 14, 19.5], [15, 29, 12, 21.5], [31, 24, 10, 18.5], [46, 18, 9, 15.5], [60, 14, 9, 17], [74, 7, 9, 17]], mand: [[4, 2, 11, 15.5], [18, 2, 13, 17], [35, 2, 11, 15], [52, 2, 8, 14], [66, 1.5, 5, 13.5]], bisagra: [0, -9], chato: 1,
      patas: { del: [44, 76, 19, 19, 14, 12.5, 16], tras: [-60, 82, 30, 27, 17, 14, 19], unas: 3, una: [7.5, 6.2, 5.2] },
      c: { a: '#a9bae6', b: '#6e8bcb', b2: '#89a2da', cr: '#f6f2de', lengua: '#f0707a', boca: '#a3323c', una: '#7c4837', iris: '#3a2a20', mejilla: '#ff9f9fbb', suela: '#8499cc', pico: '#e8bd90', cresta: '#1f708c' },
      pinta(X, C) { X.fillStyle = C.b2; for (let i = 0; i < 29; i++) { const u = 110 + i * 66, g = 190 + S(i * 2.4) * 70 - (i < 7 ? 60 : 0); gota(X, u, g + 14, 21, 6) } X.fillStyle = C.b; X.fillRect(0, 0, 2048, 74); for (let i = 0; i < 29; i++) { const u = 110 + i * 66, g = 168 + S(i * 2.4) * 70 - (i < 7 ? 60 : 0); gota(X, u, g, 18, 4) } for (let i = 0; i < 26; i++) { X.beginPath(); X.ellipse(620 + i * 46, 286 + (i * 97 % 130), 7, 9, 0, 0, 7); X.fill() } },
      panza: [.7, .7, .66, .6], pico: 1, cresta: 1, cabezaP(X, C) { X.fillStyle = C.b; X.beginPath(); X.moveTo(0, 0); X.lineTo(720, 0); X.quadraticCurveTo(600, 110, 420, 96); X.quadraticCurveTo(230, 90, 150, 200); X.quadraticCurveTo(90, 300, 0, 290); X.fill() },
    },
    chile: {
      n: 'Chilesaurio', esc: .78, alto: 230, ancho: 360, sombra: [.9, .74, .6], ojo: { x: 19, y: 12, r: 10.5, a: 40 }, dos: 1,
      lomo: [[-196, 196, 3, 3, 3], [-208, 166, 8, 8, 7], [-196, 132, 13, 13, 11], [-158, 110, 19, 19, 16], [-112, 104, 27, 28, 23], [-62, 110, 35, 38, 31], [-14, 120, 36, 42, 33], [26, 128, 31, 36, 29]],
      cuello: [[32, 36, 25], [30, 62, 20], [28, 74, 18], [22, 62, 17.5]],
      caja: [[-12, 18, 14, 13], [0, 32, 14, 19], [14, 36, 12, 21], [28, 31, 10, 18], [42, 22, 9, 14.5], [54, 15, 9, 12], [64, 5, 11, 7]], mand: [[4, 2, 11, 15], [18, 2, 13, 16], [33, 2, 11, 14], [47, 2, 9, 11], [57, 1.5, 6, 8]], bisagra: [0, -9],
      patas: { tras: [-46, 92, 30, 27, 15, 12, 17], unas: 3, una: [10.5, 6, 5] }, brazo: [24, 110, 10.5],
      c: { a: '#f59a2b', b: '#b73c28', b2: '#d6602a', cr: '#f8d162', lengua: '#ef7f86', boca: '#8a2430', una: '#3f5c4e', iris: '#d22f2b', mejilla: '#3db6ea', suela: '#cf7422', pico: '#6b6159', anillo: '#3db6ea' },
      pinta(X, C) { X.fillStyle = C.b2; for (let i = 0; i < 34; i++) gota(X, 40 + i * 58, 118 + S(i * 1.9) * 22, 17, 5); X.fillStyle = C.b; X.fillRect(0, 0, 2048, 52); for (let i = 0; i < 34; i++) gota(X, 40 + i * 58, 84 + S(i * 1.9) * 20, 15, 5) },
      panza: [.66, .66, .62, .58], pico: 1, papada: 1, cabezaP(X, C) { X.fillStyle = C.b; X.beginPath(); X.moveTo(0, 0); X.lineTo(600, 0); X.quadraticCurveTo(470, 54, 340, 54); X.quadraticCurveTo(200, 60, 120, 120); X.quadraticCurveTo(60, 170, 0, 150); X.fill(); X.fillStyle = C.b2; for (const [x, y] of [[420, 96], [500, 84], [350, 112]]) { X.beginPath(); X.ellipse(x, y, 20, 8, -.2, 0, 7); X.fill() } },
    },
  };
  for (const k in E) { const e = E[k], g = e.cab || 1.3; e.id = k; for (const L of [e.caja, e.mand]) L.forEach(q => { const x = q[0] * g; q[0] = x > 24 ? 24 + (x - 24) * .72 : x; for (let i = 1; i < 4; i++) q[i] *= g }); e.bisagra = e.bisagra.map(v => v * g); e.ojo = { x: e.ojo.x * g * .95, y: e.ojo.y * g, r: e.ojo.r * g * 1.12, a: 30 } }
  const gota = (X, x, g, w, e) => { X.beginPath(); X.moveTo(x - w - e, 0); X.quadraticCurveTo(x - w, 20, x - w, g - w); X.arc(x, g - w, w, Math.PI, 0, true); X.quadraticCurveTo(x + w, 20, x + w + e, 0); X.fill() };

  /* ---------- la hoja de pintura de cada especie ---------- */
  const pinta = e => {
    const L = document.createElement('canvas'); L.width = L.height = TAM; const X = L.getContext('2d'), C = e.c; X.fillStyle = C.a; X.fillRect(0, 0, TAM, TAM);
    const en = (z, f) => { const q = Z[z]; X.save(); X.beginPath(); X.rect(...q); X.clip(); X.translate(q[0], q[1]); f(q[2], q[3]); X.restore() };
    en('cuerpo', (w, h) => { e.pinta(X, C); const P = e.panza; X.fillStyle = C.cr; X.beginPath(); X.moveTo(0, h); X.lineTo(0, h * .8); X.bezierCurveTo(w * .1, h * P[0], w * .2, h * P[0], w * .32, h * (P[1] + .06)); X.bezierCurveTo(w * .42, h * (P[1] + .1), w * .5, h * (P[2] + .1), w * .6, h * P[2]); X.bezierCurveTo(w * .7, h * P[3], w * .85, h * P[3], w, h * (P[3] + .04)); X.lineTo(w, h); X.fill() });
    en('cabeza', (w, h) => { e.cabezaP(X, C); X.fillStyle = C.cr; X.beginPath(); X.moveTo(0, h); X.lineTo(0, h * .66); X.quadraticCurveTo(w * .2, h * .74, w * .34, h * .8); X.quadraticCurveTo(w * .6, h * .9, w * .96, h * .93); X.lineTo(w, h); X.fill();
      if (e.id === 'chile') { X.fillStyle = C.mejilla; X.beginPath(); X.moveTo(w * .16, h * .7); X.quadraticCurveTo(w * .36, h * .56, w * .66, h * .78); X.quadraticCurveTo(w * .4, h * .92, w * .16, h * .7); X.fill() } else { X.fillStyle = C.mejilla; X.beginPath(); X.ellipse(w * .26, h * .53, w * .06, h * .055, 0, 0, 7); X.fill() }
      if (C.pico) { X.fillStyle = C.pico; X.beginPath(); X.moveTo(w, 0); X.lineTo(w * .84, 0); X.quadraticCurveTo(w * .74, h * .3, w * .8, h * .62); X.quadraticCurveTo(w * .78, h * .85, w * .7, h); X.lineTo(w, h); X.fill() }
      X.lineWidth = 11; X.lineCap = 'round'; X.strokeStyle = ED.oscuro(C.a, .62); X.beginPath(); X.moveTo(w * .225, h * .76); X.quadraticCurveTo(w * .17, h * .7, w * .165, h * .58); X.stroke();
      X.fillStyle = '#2a1a20'; X.beginPath(); X.ellipse(w * (e.chato ? .8 : C.pico ? .74 : .87), h * .3, w * .016, h * .04, .5, 0, 7); X.fill() });
    en('mandibula', (w, h) => { X.fillStyle = C.cr; X.fillRect(0, 0, w, h); X.fillStyle = C.a; X.fillRect(0, 0, w, h * .36); X.fillStyle = C.boca; X.fillRect(0, 0, w, h * .21); X.fillStyle = C.lengua; X.beginPath(); X.moveTo(w * .1, 0); X.lineTo(w * .1, h * .1); X.quadraticCurveTo(w * .8, h * .2, w * .86, 0); X.fill(); if (C.pico) { X.fillStyle = C.pico; X.beginPath(); X.moveTo(w, h * .2); X.lineTo(w * .8, h * .2); X.quadraticCurveTo(w * .72, h * .7, w * .8, h); X.lineTo(w, h); X.fill() } });
    en('boca', (w, h) => { X.fillStyle = C.boca; X.fillRect(0, 0, w, h) });
    en('pata', (w, h) => { X.fillStyle = C.suela; X.fillRect(w * .965, 0, w, h); if (e.rodilla) { X.fillStyle = C.b; X.beginPath(); X.ellipse(w * .58, h * .5, w * .075, h * .3, 0, 0, 7); X.fill(); X.beginPath(); X.moveTo(w, 0); X.lineTo(w * .9, 0); X.bezierCurveTo(w * .86, h * .3, w * .95, h * .5, w * .88, h); X.lineTo(w, h); X.fill() } if (e.id === 'gonko') { X.fillStyle = C.b2; for (let i = 0; i < 6; i++) { X.beginPath(); X.ellipse(w * (.56 + i * .05), h * (.5 + (i % 2 ? .2 : -.2)), 5, 22, 0, 0, 7); X.fill() } } if (e.id === 'chile') { X.fillStyle = C.b2; for (let i = 0; i < 4; i++) X.fillRect(w * (.68 + i * .06), 0, 7, h * .5) } });
    en('brazo', (w, h) => { if (e.id === 'chile') { X.fillStyle = C.b2; for (let i = 0; i < 4; i++) X.fillRect(w * (.3 + i * .14), 0, 9, h * .45) } });
    const LI = [C.a, C.b, C.b2, C.cr, C.una, C.pico || C.una, C.cresta || C.b, C.suela, C.lengua, '#e8843a', '#2a1a20', C.mejilla.slice(0, 7)]; en('liso', () => LI.forEach((k, i) => { X.fillStyle = k; X.fillRect(i * 64, 0, 64, 64) }));
    OJOS.forEach((m, i) => { const q = Z.ojos; X.save(); X.translate(q[0] + (i % 8) * 256, q[1] + (i >> 3) * 256); X.beginPath(); X.rect(0, 0, 256, 256); X.clip(); ojo(X, m, C); X.restore() });
    return L;
  };
  const ojo = (X, m, C) => { // cada expresión en un cuadro de 256. La nariz queda a la derecha
    const T = '#2a171c', R = 128, arco = (y, r, a, b, w = 20) => { X.lineWidth = w; X.lineCap = 'round'; X.strokeStyle = T; X.beginPath(); X.arc(128, y, r, a, b); X.stroke() }, oval = (x, y, a, b, c) => { X.fillStyle = c; X.beginPath(); X.ellipse(x, y, a, b, 0, 0, 7); X.fill() };
    X.fillStyle = C.a; X.fillRect(0, 0, 256, 256); if (C.anillo && m !== 'happy' && m !== 'cierra') oval(128, 128, 126, 126, C.anillo);
    if (m === 'happy') return arco(160, 72, Math.PI * 1.12, Math.PI * 1.88, 24); if (m === 'cierra') return arco(70, 92, Math.PI * .22, Math.PI * .78, 20);
    if (m === 'x') { X.lineWidth = 24; X.lineCap = 'round'; X.strokeStyle = T; for (const s of [1, -1]) { X.beginPath(); X.moveTo(128 - 52, 128 - 52 * s); X.lineTo(128 + 52, 128 + 52 * s); X.stroke() } return }
    if (m === 'estrella') { oval(128, 128, 112, 112, '#fff'); X.fillStyle = '#ffc81f'; X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 46 : 98; X.lineTo(128 + Co(a) * r, 132 + S(a) * r) } X.fill(); return }
    oval(128, 128, 112, 112, T); oval(128, 128, 102, 102, '#fff'); const g = m === 'susto' ? 34 : m === 'wide' ? 62 : 82, x = m === 'susto' ? 132 : 143; oval(x, 130, g, g * 1.06, C.iris); oval(x, 130, g * .74, g * .78, T); if (m !== 'susto') { oval(x - g * .36, 130 - g * .42, g * .32, g * .36, '#fff'); oval(x + g * .34, 130 + g * .42, g * .16, g * .18, '#fff') }
    const tapa = (a, b) => { X.fillStyle = C.a; X.beginPath(); X.moveTo(-4, -4); X.lineTo(260, -4); X.lineTo(260, b); X.lineTo(-4, a); X.fill(); X.lineWidth = 17; X.strokeStyle = T; X.beginPath(); X.moveTo(10, a + (b - a) * .04); X.lineTo(246, b - (b - a) * .04); X.stroke() };
    if (m === 'angry') tapa(22, 112); if (m === 'triste') tapa(112, 42); if (m === 'sleep') tapa(118, 118);
  };

  /* ---------- la pose ---------- */
  /* p: la pose de siempre de los personajes (brazos, piernas, tronco, cabeza). Se traduce a cuatro patas, cuello y cola */
  const arma = (e, p, o) => {
    nv = ni = 0; const t = o.t || 0, C = e.c, echa = lim(o.echa || 0, 0, 1), dos = e.dos, G = (a, b, w) => mez(a, b, w); let hr = p.hr || 0, tr = p.tr || 0, rot = (p.rot || 0) * (1 - echa); const sienta = (o.sienta || 0) * (dos ? 0 : 1), manos = o.anda ? 0 : ((p.fx - 52) - (p.sx + 40)) * .16 - ((p.sy + 62) + (p.fy + 70)) * .07; if (o.anda && rot > 0 && rot < 70) rot = 0; const jaw = lim(((p.jaw === undefined ? 4 : p.jaw) - 4.5) / 40, 0, 1.1);
    const H = e.patas.tras[1], F = dos ? null : e.patas.del, sq = 1 - (p.sq || 0) * .12, um = o.anda ? 112 : 86, alzaA = dos ? 0 : lim((-um - p.sy) / 42, 0, 1) * (1 - echa), alzaB = dos ? 0 : lim((-um - p.fy) / 42, 0, 1) * (1 - echa), para = lim(Math.min(alzaA, alzaB) * 1.6 - .6, 0, 1); // las dos manos arriba: se para en las patas de atrás
    if (echa) { hr = mez(hr, 4, echa); tr *= 1 - echa }
    const baja = lim((p.hy || 0) * .55, -30, H * .42) * (1 - echa) + echa * (H * .62) + sienta * H * .5, giro = (-tr * (dos ? .55 : .32) * (1 - sienta) + para * 24 + sienta * 24) * RAD, pv = [e.patas.tras[0], H], cs = Co(giro), sn = S(giro), hx = (p.hx || 0) * .8;
    const cuerpo = (x, y, z = 0) => { const a = x - pv[0], b = (y - pv[1]) * sq; return [pv[0] + a * cs - b * sn + hx, pv[1] + a * sn + b * cs - baja, z] };
    // cola: se mueve sola, hacia los lados y un poco hacia arriba
    const n = e.lomo.length, cadera = e.lomo.findIndex(q => q[0] >= e.patas.tras[0] - 6), W = [];
    const anda = o.anda ? 1 : 0, vaiven = k => (S(t * (anda ? 5 : 1.7) - k * 1.1) * (anda ? 12 : 9)) * k * k * .7, sube = k => S(t * 1.3 - k) * 3 * k * k + (p.tl ? -p.tl * 10 * k : 0) + (jaw > .6 ? 6 * k : 0);
    e.lomo.forEach((q, i) => { const k = i < cadera ? (cadera - i) / cadera : 0; let b = cuerpo(q[0], q[1], vaiven(k * 1.6)); b[1] += sube(k * 1.4); if (k) { b[1] = mez(b[1], Math.max(q[3] + 1, b[1] - giro * 40), k) ; if (b[1] < q[3] + 1) b[1] = q[3] + 1 } W.push([...b, q[2], q[3], q[4]]) });
    // cuello: cada tramo suma su ángulo. Baja al agacharse, se levanta al rugir o cantar
    const baja2 = lim((tr - 13) / 30, 0, 1) * 62 * (o.anda ? .45 : 1) + (echa + (o.duerme || 0)) * (e.cuello.length > 3 ? 42 : 12) - manos * .6, nc = e.cuello.length, yw = (p.yaw || 0) + (o.miraZ || 0); let q = W[n - 1].slice(0, 3); const giroG = giro / RAD;
    e.cuello.forEach(([l, a, r], i) => { const k = (i + 1) / nc, an = (a + giroG * .55 - hr * .42 * k - baja2 * (.5 + k * .9) + S(t * 1.9 + i * .5) * 1.1) * RAD, z = S(yw * .55 * k) * l; q = [q[0] + Co(an) * l, Math.max(i === nc - 1 ? 25 : r * .9, q[1] + S(an) * l), q[2] + z]; W.push([...q, r, r, r * (e.id === 'stego' ? 1 : .92)]) });
    const cue = tubo(W, { n: 64, m: 28, zona: 'cuerpo', id: 1, r0: 1.2, r1: null, lado: [0, 0, 1] }), LA = cue.A[64];
    // cabeza
    const ca = (-hr * .62 + giroG * .25 - baja2 * .55 - 4 + echa * 2) * RAD, ya = yw * .95, Fh = [Co(ca) * Co(ya), S(ca), Co(ca) * S(ya)], Uo = uni([-S(ca) * Co(ya), Co(ca), -S(ca) * S(ya)]), Lo = uni(cruz(Fh, Uo)), rc = rot < 0 ? rot * .8 * RAD : 0, Uh = rc ? uni(suma(Uo.map(v => v * Co(rc)), Lo, -S(rc))) : Uo, Lh = uni(cruz(Fh, Uh)), b0 = suma(q, Fh, -1), cab = (x, y, z = 0, A = 0) => { let d = x, h = y; if (A) { const bx = e.bisagra[0], by = e.bisagra[1], a = x - bx, b = y - by; d = bx + a * Co(A) + b * S(A); h = by - a * S(A) + b * Co(A) } return [0, 1, 2].map(i => b0[i] + Fh[i] * d + Uh[i] * h + Lh[i] * z) };
    const sube2 = jaw * .2, cabU = (x, y, z) => cab(x, y, z, -sube2); const caja = e.caja.map(([x, a, b, w]) => [...cabU(x, 0), a, b, w]); tubo(caja, { n: 26, m: 28, zona: 'cabeza', id: 2, arriba: Uh, fijo: 1, r0: .8, r1: e.chato ? .35 : .75, cuadrado: 2.15 });
    const ab = .04 + jaw * .36, mm = e.mand.map(([x, a, b, w]) => [...cab(x, e.bisagra[1] + 1, 0, ab), a, b, w]); tubo(mm, { n: 16, m: 22, zona: 'mandibula', id: 3, arriba: suma(Uh, Fh, -S(ab)).map((v, i) => v), fijo: 1, r0: .6, r1: e.chato ? .35 : .7 });
    { const N1 = uni(suma(suma(Lh.map(v => v * Co(e.ojo.a * RAD)), Fh, S(e.ojo.a * RAD)), Uh, .16)), N2 = uni(suma(suma(Lh.map(v => -v * Co(e.ojo.a * RAD)), Fh, S(e.ojo.a * RAD)), Uh, .16)), an = e.caja.reduce((m, c) => Math.abs(c[0] - e.ojo.x) < Math.abs(m[0] - e.ojo.x) ? c : m)[3], m = o.ojos && OJOS.includes(o.ojos) ? o.ojos : 'kid', cierra = o.cierra && m !== 'happy' && m !== 'x'; const sz = Lh[2] >= 0 ? 1 : -1;
      for (const [N, s] of [[N1, 1], [N2, -1]]) ojoM(cabU(e.ojo.x, e.ojo.y, s * an * .93), N, Uh, e.ojo.r * (m === 'susto' ? 1.12 : 1), cierra ? 'cierra' : m, -s, cierra || m === 'happy' ? 21 : 20) }
    if (jaw > .04) { const x1 = e.mand[e.mand.length - 2][0], f = e.bisagra[1], P = [0, .3, .6, .86].map((u, i) => { const x = 4 + u * (x1 - 4), a = cabU(x, f + 1, 0), b = cab(x, f - 1, 0, ab), c = suma(a, b).map(v => v / 2), h = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 2 * (i === 3 ? .5 : 1) + 1.5, w = e.mand[Math.min(3, i)][3] * (i === 3 ? .6 : .8); return [...(i === 3 ? suma(b, a).map((v, k) => v / 2 * .6 + b[k] * .4) : c), h, h, w] }); tubo(P, { n: 10, m: 16, zona: 'boca', id: 3, arriba: Uh, fijo: 1, r0: .3, r1: .2 }); const Fj = uni(suma(Fh, Uh, -Math.tan(ab))), Uj = uni(suma(Uh, Fh, Math.tan(ab))); bulto(cab(x1 * .6, f + 1 + jaw * 3, 0, ab), Fj, Uj, x1 * .34, 3 + jaw * 4.5, e.mand[2][3] * .68, 8, 3, 14) }
    if (e.papada) for (const [x, y, r] of [[8, -25, 5], [13, -28, 4]]) bulto(cab(x, y, 0, ab * .5), Fh, Uh, r * .8, r * 1.8, r * .7, 1, 3, 8);
    // patas
    const pata = (D, lado, px, py, pa, hind, al) => {
      const [x0, y0, r1, r2, r3, r4, r5] = D, an = cue.en(hind ? (cadera / (n - 1 + nc)) : ((n - 1.3) / (n - 1 + nc)), 90), z = lado * ((dos ? .62 : .66) * (hind ? e.lomo[cadera][4] : e.lomo[n - 1][4]) + 3), hp = cuerpo(x0, y0 + (hind ? 8 : 4), z), l = y0 * .56; let pie = [x0 + px * y0 / 105 + hx * .2, Math.max(0, -py) * y0 / 105, z * (1.04 + echa * .5)];
      if (sienta && hind) pie = [0, 1, 2].map(i => mez(pie[i], [x0 + 44, 0, z * 1.35][i], sienta)); if (echa) pie = [0, 1, 2].map(i => mez(pie[i], [x0 + (hind ? 36 : 44), 0, z * 1.5][i], echa)); if (al) { const m = [hp[0] + y0 * .5 + S(t * 9) * 5 * (para ? .4 : 1), hp[1] - y0 * .2 + S(t * 9 + lado) * 7, z * 1.1]; pie = [0, 1, 2].map(i => mez(pie[i], m[i], al)) }
      const alt = 12, tb = [pie[0] - 1, pie[1] + alt, pie[2]]; let dx = tb[0] - hp[0], dy = tb[1] - hp[1], dz = tb[2] - hp[2], d = Math.hypot(dx, dy, dz) || 1, l1 = l, l2 = y0 * 1.02 - alt - l + 10; if (d > l1 + l2) { const k = d / (l1 + l2); l1 *= k * 1.001; l2 *= k * 1.001 } d = Math.max(d, Math.abs(l1 - l2) + 1);
      const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.min(y0 * .42, Math.sqrt(Math.max(0, l1 * l1 - k * k))) * (hind ? 1 : -1), ux = dx / d, uy = dy / d, ro = [hp[0] + ux * k - uy * h, hp[1] + uy * k + ux * h, hp[2] + dz * k / d + lado * echa * 10], id = (hind ? 6 : 4) + (lado > 0 ? 0 : 1), gi = (al ? .9 * al : 0) + (pa || 0) * RAD * .8 * (1 - echa), fx = Co(gi), fy = -S(gi);
      const su = [pie[0] + 1, pie[1] + .5, pie[2]], tob = [pie[0] - 1 - S(gi) * 5, pie[1] + alt + 2, pie[2]];
      tubo([[...hp, r1, r1, r1 * .62], [mez(hp[0], ro[0], .5), mez(hp[1], ro[1], .5), mez(hp[2], ro[2], .5), r2, r2, r2 * .7], [...ro, r3 * 1.06, r3 * 1.06, r3 * .84], [mez(ro[0], tob[0], .55), mez(ro[1], tob[1], .55), mez(ro[2], tob[2], .55), r4, r4, r4 * .88], [...tob, r4 * 1.06, r4 * 1.06, r4], [...su, r5, r5, r5 * .92]], { n: 20, m: 18, zona: 'pata', id, arriba: [1, 0, 0], r0: .8, r1: .04 });
      const N = e.patas.unas, [ul, uh, uw] = e.patas.una; if (dos || (hind && e.pico)) { const Q = suma(su, [fx * r5 * .7, 5 + fy * r5 * .7, 0]); bulto(Q, [fx, fy, 0], [-fy, fx, 0], r5 * 1.05, 7, r5 * .86, 0, id, 12) }
      for (let i = 0; i < N; i++) { const a = (i - (N - 1) / 2) * (N > 3 ? .5 : .62), R = r5 * (dos || (hind && e.pico) ? 1.62 : .93), c = [su[0] + Co(a) * R * fx, su[1] + uh * .62 + fy * Co(a) * R, su[2] + S(a) * r5 * .92]; bulto(c, uni([Co(a) * fx, fy - .12, S(a) * .6]), [0, 1, 0], ul, uh * .8, uw, 4, id + 10) }
    };
    const A = [p.lx + 18, p.ly, p.la], B = [p.rx - 22, p.ry, p.ra];
    pata(e.patas.tras, 1, ...(dos ? A : B), 1, 0); pata(e.patas.tras, -1, ...(dos ? B : A), 1, 0);
    if (!dos) { pata(F, 1, ...A, 0, alzaA); pata(F, -1, ...B, 0, alzaB) }
    else for (const [s, mx, my] of [[1, p.sx + 22, p.sy + 104], [-1, p.fx - 30, p.fy + 104]]) {
      const [x0, y0, r] = e.brazo, h = cuerpo(x0, y0, s * 23), l = 29, g = giro, ax = (mx * .62 + 9) * 1, ay = -my * .8, sep = lim(-my / 60, 0, 1); let m = [h[0] + ax * Co(g * .4), h[1] + ay, h[2] + s * (4 + sep * 10)]; let d = Math.hypot(m[0] - h[0], m[1] - h[1]); if (d > l * 2 - 1) { const k = (l * 2 - 1) / d; m = [h[0] + (m[0] - h[0]) * k, h[1] + (m[1] - h[1]) * k, m[2]]; d = l * 2 - 1 } d = Math.max(d, 8);
      const j = Math.sqrt(Math.max(0, l * l - d * d / 4)) * .9, ux = (m[0] - h[0]) / d, uy = (m[1] - h[1]) / d, cod = [(h[0] + m[0]) / 2 + uy * j, (h[1] + m[1]) / 2 - ux * j, h[2] + s * 6], Dm = uni([m[0] - cod[0], m[1] - cod[1], m[2] - cod[2]]), id = s > 0 ? 8 : 9;
      tubo([[...h, r * 1.25, r * 1.25, r], [...cod, r * .9, r * .9, r * .85], [...m, r * .68, r * .68, r * .68]], { n: 14, m: 14, zona: 'brazo', id, arriba: [.3, .95, 0], r0: .8, r1: .8 }); for (const a of [-.45, .45]) { const V1 = uni(suma(Dm, [0, 0, 1], a)); bulto(suma(m, V1, 8), V1, [0, 1, .1], 9, 4.2, 4.2, 0, id, 8); bulto(suma(m, V1, 17), V1, [0, 1, .1], 7, 3, 3, 4, id + 10, 8) }
    }
    // adornos
    if (e.puas) { const T = cue, nn = n - 1 + nc; for (const [u, a, r] of e.puas) for (const s of [1, -1]) { const q = T.en(u, a * s); placa(suma(q.p, q.n, -2), q.T, q.n, r, r * 1.15, r * .7, 1, 12, -.25) } for (const [a, r] of e.filas) for (let i = 0; i < 11; i++) { const u = .25 + i * .066 + (a === 80 ? .033 : 0); if (a > 90 && (u < .4 || u > .82)) continue; for (const s of [1, -1]) { const q = T.en(u, a * s); bulto(suma(q.p, q.n, .5), q.T, q.n, r * (u > .8 ? .8 : 1), r * .5, r * .66, 1, 12, 8) } } }
    if (e.hacha) { const T = cue; for (let i = 0; i < 6; i++) for (const s of [1, -1]) { const u = .002 + i * .031, q = T.en(u, 90 * s), g = [11, 15, 18, 19, 18, 15][i], D1 = uni(suma(q.n, q.T, -.35)); const Nn = uni(cruz(q.T, D1)); bulto(suma(q.p, D1, g * .5), D1, Nn, g * 1.15, 6.5, g * .62, i % 2 ? 1 : 1, 13 + (i & 1), 12); bulto(suma(suma(q.p, D1, g * 1.15), [0, 1, 0], .6), D1, Nn, g * .5, 6, g * .42, 2, 13 + (i & 1), 10) } }
    if (e.cresta) for (let i = 0; i < 30; i++) { const u = .06 + i * .0315, q = cue.en(u, 0), r = 5 + 6.5 * S(lim((u - .02) / .98, 0, 1) * Math.PI) ** .7 * (u > .78 ? .8 : 1); placa(suma(q.p, q.n, -2.5), q.T, q.n, r * 1.05, r * 1.35, 2.6, 6, 12, -.3) }
    if (e.cresta) for (let i = 0; i < 3; i++) { const x = -8 + i * 9, y = [17, 24, 28][i]; placa(cabU(x, y, 0), Fh, uni(suma(Uh, Fh, -.35)), 6.5, 8.5, 2.6, 6, 12, -.3) }
    // vuelta completa del cuerpo
    if (rot) { const lado = rot < 0, a = -rot * RAD, k = Co(a), s = S(a), cy = H * .95, gira = (i, f) => { const q = lado ? i + 2 : i, y0 = f ? 0 : cy, x = V[q], y = V[i + 1] - y0; V[q] = x * k - y * s; V[i + 1] = y0 + x * s + y * k }; for (let i = 0; i < nv; i++) { gira(i * 9); gira(i * 9 + 3, 1) } let m2 = 1e9; for (let i = 0; i < nv; i++) m2 = Math.min(m2, V[i * 9 + 1]); const sube = lado ? -m2 * lim(Math.abs(rot) / 60, 0, 1) : Math.max(0, -m2); for (let i = 0; i < nv; i++) V[i * 9 + 1] += sube }
    return { cabeza: cabU(e.ojo.x + 8, e.ojo.y, 0), alto: cabU(e.ojo.x, 34, 0) };
  };

  /* ---------- pintar ---------- */
  let GL = null, falla = 0; const hojas = new Map();
  const VS = `#version 300 es
in vec3 p;in vec3 n;in vec2 u;in float d;uniform vec4 r;uniform vec4 m;uniform float fz;out vec2 U;out vec3 N;flat out float I;
vec3 g(vec3 v){float x=v.x*r.x-v.z*r.y,z=v.x*r.y+v.z*r.x;return vec3(x,v.y*r.z-z*r.w,v.y*r.w+z*r.z);}
void main(){vec3 q=g(p);N=g(n);U=u;I=d;float b=d>19.5&&N.z>-.15?7.:0.;gl_Position=vec4(q.x*m.x+m.z,q.y*m.y+m.w,-(q.z+b)/900.,1.);}`;
  const FS = `#version 300 es
precision highp float;in vec2 U;in vec3 N;flat in float I;uniform sampler2D t;uniform vec3 s;uniform vec4 far;uniform float viv;layout(location=0)out vec4 a;layout(location=1)out vec4 b;
void main(){vec3 k=texture(t,U).rgb;vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.42,.72,.5)));float w=fwidth(l)*.8+.004;bool ojo=I>19.5;
vec3 q=k;if(!ojo){float e=1.-smoothstep(-.14-w,-.14+w,l);q=mix(k,k*s,e);float h=int(I)>=4&&int(I)<=19?far[int(mod(I-4.,10.))<4?int(mod(I-4.,10.)):3]:1.;if(int(I)==12||int(I)==13||int(I)==14)h=1.;q*=mix(vec3(1.),s*.98+.02,1.-h);}
a=vec4(q,1.);b=vec4(I/32.,0.,0.,1.);}`;
  const VP = `#version 300 es
in vec2 p;out vec2 U;void main(){U=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  /* bordes: silueta con tinta (o sin ella en el estilo plano) y líneas donde una parte tapa a otra */
  const FP = `#version 300 es
precision highp float;in vec2 U;uniform sampler2D c,i,z;uniform vec2 px;uniform float fuera,den;uniform vec4 tin;uniform vec2 rec;out vec4 o;
float Z(vec2 u){return (texture(z,u*rec).r*2.-1.)*-900.;}
void main(){vec4 k=texture(c,U*rec);float d=Z(U),id=texture(i,U*rec).r*32.;if(id>20.5){o=vec4(k.rgb,1.);return;}
if(k.a<.5){float h=0.;if(fuera>0.)for(int j=0;j<20;j++){float a=float(j)*.314159;vec2 e=vec2(cos(a),sin(a))*px;vec2 v=U+e*fuera,w=U+e*fuera*.5;if(v==clamp(v,px,1.-px))h=max(h,texture(c,v*rec).a);if(w==clamp(w,px,1.-px))h=max(h,texture(c,w*rec).a);}o=vec4(tin.rgb*h,h);return;}
float l=0.;bool ojo=id>19.5;for(int j=0;j<12;j++){float a=float(j)*.5236;vec2 e=(U+vec2(cos(a),sin(a))*px*den);if(e!=clamp(e,px,1.-px))continue;float q=texture(c,e*rec).a,y=Z(e),n=texture(i,e*rec).r*32.;if(q<.5||n>20.5)continue;float dif=y-d;if(dif>(abs(n-id)>.5?5.:13.)&&n<19.5)l=1.;if(!ojo&&n>19.5&&tin.a>.5)l=0.;if(abs(n-id)>.5&&((id>9.5&&id<20.)||(n>9.5&&n<20.))&&dif>1.)l=max(l,.85);if((id>2.5&&id<3.5&&n>1.5&&n<2.5))l=1.;}
vec3 b=tin.a>.5?tin.rgb:k.rgb*vec3(.66,.56,.58);o=vec4(mix(k.rgb,b,l),1.);}`;
  const inicia = () => {
    if (GL || falla) return GL; const L = document.createElement('canvas'), g = L.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' }); if (!g) { falla = 1; console.warn('sin WebGL'); return null }
    const prog = (a, b, at) => { const P = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, a], [g.FRAGMENT_SHADER, b]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(h)); g.attachShader(P, h) } at.forEach((n, i) => g.bindAttribLocation(P, i, n)); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P)); const u = {}; for (let i = 0; i < g.getProgramParameter(P, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(P, i).name; u[n] = g.getUniformLocation(P, n) } return { P, u } };
    GL = { L, g, A: prog(VS, FS, ['p', 'n', 'u', 'd']), B: prog(VP, FP, ['p']), w: 0, h: 0 }; const va = GL.va = g.createVertexArray(); g.bindVertexArray(va); GL.vb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, GL.vb); [[3, 0], [3, 12], [2, 24], [1, 32]].forEach(([n, o], i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 36, o) }); GL.ib = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, GL.ib);
    GL.vq = g.createVertexArray(); g.bindVertexArray(GL.vq); const q = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, q); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    GL.max = Math.min(8192, g.getParameter(g.MAX_TEXTURE_SIZE)); L.addEventListener('webglcontextlost', () => { GL = null; hojas.clear() }); return GL;
  };
  const talla = (w, h) => { const g = GL.g; if (w <= GL.w && h <= GL.h) return; GL.w = Math.min(GL.max, Math.max(w, GL.w, 256)); GL.h = Math.min(GL.max, Math.max(h, GL.h, 256)); GL.L.width = GL.w; GL.L.height = GL.h; for (const k of ['tc', 'ti', 'tz']) if (GL[k]) g.deleteTexture(GL[k]); if (GL.fb) g.deleteFramebuffer(GL.fb); GL.fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, GL.fb);
    const T = (f, a, b, at) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, f, GL.w, GL.h, 0, a, b, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); g.framebufferTexture2D(g.FRAMEBUFFER, at, g.TEXTURE_2D, t, 0); return t };
    g.activeTexture(g.TEXTURE0); GL.tc = T(g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, g.COLOR_ATTACHMENT0); GL.ti = T(g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, g.COLOR_ATTACHMENT1); GL.tz = T(g.DEPTH_COMPONENT24, g.DEPTH_COMPONENT, g.UNSIGNED_INT, g.DEPTH_ATTACHMENT) };
  const hoja = e => { let t = hojas.get(e.id); if (t) return t; const g = GL.g; t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, pinta(e)); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); const x = g.getExtension('EXT_texture_filter_anisotropic'); if (x) g.texParameterf(g.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); hojas.set(e.id, t); return t };

  /* X: lienzo con los pies en 0,0 y mirando a la derecha. o: giro (grados: 0 de lado, 90 de frente, -90 de espalda), altura (grados: 0 a la altura de los ojos, 90 desde arriba) */
  ED.dibujaNatural = (X, id, p, t, o = {}) => {
    const e = E[id]; if (!e) return null; const M = X.getTransform(), k = Math.hypot(M.a, M.b) || 1, gi = (o.giro || 0) * RAD, al = (o.altura === undefined ? 5 : o.altura) * RAD, r = [Co(gi), S(gi), Co(al), S(al)], inf = arma(e, p, { t, ...o });
    const pr = v => { const x = v[0] * r[0] - v[2] * r[1], z = v[0] * r[1] + v[2] * r[0]; return [x, -(v[1] * r[2] - z * r[3])] }; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, q; for (let i = 0; i < nv; i++) { const a = V[i * 9], b = V[i * 9 + 1], c = V[i * 9 + 2], x = a * r[0] - c * r[1], y = -(b * r[2] - (a * r[1] + c * r[0]) * r[3]); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    const sal = { cabeza: pr(inf.cabeza), alto: pr(inf.alto), caja: [x0, y0, x1, y1] }; if (o.solo) return sal; if (!inicia()) return sal;
    const plano = ED.plano, mg = plano ? 2 : 9; x0 -= mg; y0 -= mg; x1 += mg; y1 += mg;
    // solo la parte que se ve en el lienzo
    const Q = M.inverse(), W = X.canvas.width, H = X.canvas.height, es = [[0, 0], [W, 0], [0, H], [W, H]].map(([a, b]) => [Q.a * a + Q.c * b + Q.e, Q.b * a + Q.d * b + Q.f]); x0 = Math.max(x0, Math.min(...es.map(v => v[0])) - 2); x1 = Math.min(x1, Math.max(...es.map(v => v[0])) + 2); y0 = Math.max(y0, Math.min(...es.map(v => v[1])) - 2); y1 = Math.min(y1, Math.max(...es.map(v => v[1])) + 2); if (x1 <= x0 || y1 <= y0) return sal;
    let f = k * (k < 3 ? 2 : 1.6), w = Math.ceil((x1 - x0) * f), h = Math.ceil((y1 - y0) * f); const tope = Math.min(1, GL.max / w, GL.max / h); if (tope < 1) { f *= tope; w = Math.floor(w * tope); h = Math.floor(h * tope) } if (w < 1 || h < 1) return sal;
    const g = GL.g; talla(w, h); g.bindFramebuffer(g.FRAMEBUFFER, GL.fb); g.drawBuffers([g.COLOR_ATTACHMENT0, g.COLOR_ATTACHMENT1]); g.viewport(0, 0, w, h); g.enable(g.SCISSOR_TEST); g.scissor(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.disable(g.BLEND); g.disable(g.CULL_FACE);
    const tx = hoja(e), A = GL.A, B = GL.B; g.useProgram(A.P); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tx); g.uniform1i(A.u.t, 0); g.uniform4f(A.u.r, ...r); const sx = 2 / (x1 - x0), sy = 2 / (y1 - y0); g.uniform4f(A.u.m, sx, sy, -1 - x0 * sx, -1 + y1 * sy); g.uniform3f(A.u.s, ...e.sombra);
    // las patas del otro lado van en sombra
    const lejos = S(gi), ll = Co(gi) * Co(al), fz = s => lim(1 + Math.min(0, s * ll) * 1, 0, 1), fa = [fz(1), fz(-1)]; g.uniform4f(A.u.far, fa[0], fa[1], fa[0], fa[1]);
    g.bindVertexArray(GL.va); g.bindBuffer(g.ARRAY_BUFFER, GL.vb); g.bufferData(g.ARRAY_BUFFER, V.subarray(0, nv * 9), g.DYNAMIC_DRAW); g.bufferData(g.ELEMENT_ARRAY_BUFFER, I.subarray(0, ni), g.DYNAMIC_DRAW); g.drawElements(g.TRIANGLES, ni, g.UNSIGNED_SHORT, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, w, h); g.scissor(0, 0, w + 24, h + 24); g.clear(g.COLOR_BUFFER_BIT); g.disable(g.DEPTH_TEST); g.useProgram(B.P); [GL.tc, GL.ti, GL.tz].forEach((t, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t) }); g.uniform1i(B.u.c, 0); g.uniform1i(B.u.i, 1); g.uniform1i(B.u.z, 2); g.uniform2f(B.u.px, 1 / w, 1 / h); g.uniform2f(B.u.rec, w / GL.w, h / GL.h); g.uniform1f(B.u.fuera, plano ? 0 : 5.6 * f); g.uniform1f(B.u.den, (plano ? .8 : 1.5) * f); g.uniform4f(B.u.tin, .106, .078, .125, plano ? 0 : 1); g.bindVertexArray(GL.vq); g.drawArrays(g.TRIANGLES, 0, 3); g.disable(g.SCISSOR_TEST); g.activeTexture(g.TEXTURE0);
    const sm = X.imageSmoothingQuality; X.imageSmoothingEnabled = true; X.imageSmoothingQuality = 'high'; X.drawImage(GL.L, 0, GL.h - h, w, h, x0, y0, x1 - x0, y1 - y0); X.imageSmoothingQuality = sm; return sal;
  };
  ED.hayNaturales = () => !!inicia();

  /* ---------- en el estudio ---------- */
  ED.GRUPOS_PERSONAJE = { chilenos: 'Dinos chilenos', ...ED.GRUPOS_PERSONAJE };
  for (const k in E) ED.PERSONAJES['d:' + k] = { ref: 'd:' + k, n: E[k].n, grupo: 'chilenos', esc: E[k].esc, natural: k, look: { head: 'natural', nino: 1, eye: 'kid' } };
  ED.VISTAS_NAT = { lado: { n: 'De lado', g: 0 }, tres: { n: 'En 3/4', g: 42 }, frente: { n: 'De frente', g: 90 }, tras: { n: '3/4 de espalda', g: -42 }, espalda: { n: 'De espalda', g: -90 }, arriba: { n: 'Desde arriba', g: 0, a: 74 } };
  ED.esNatural = o => !!(o && o.tipo === 'actor' && ED.personaje(o.ref, ED.doc).natural);
  ED.vistasDe = o => ED.esNatural(o) ? ED.VISTAS_NAT : ED.VISTAS;
  /* desde qué ángulo se ve en el segundo t. Gira de verdad: pasa por todos los ángulos intermedios */
  ED.anguloEn = (o, t) => {
    const N = ED.VISTAS_NAT, de = k => { const q = N[k] || N.lado; return [q.g, q.a === undefined ? 5 : q.a] }; let v = de(o.vista || 'lado'); const L = o.clips.filter(k => k.p === 'vista' && k.t <= t).sort((a, b) => a.t - b.t);
    for (const k of L) { const u = ED.suave(lim((t - k.t) / Math.max(.05, k.d * 1.6), 0, 1)), b = de(k.a); v = [mez(v[0], b[0], u), mez(v[1], b[1], u)] }
    const q = ED.vistaEn(o, t).v, M = o.clips.find(k => k.p === 'mov' && k.t <= t && t < k.t + k.d), En = M && (M.a === 'entra' ? ED.ENTRADAS[M.como] : M.a === 'sale' ? ED.SALIDAS[M.como] : null); return En && En.vista ? de(q) : [v[0] + (o.ang || 0), v[1]];
  };
  /* dónde le queda la cabeza, para las cámaras: [x hacia adelante, y] */
  const cabezas = new Map(); ED.cabezaNat = (o, t) => { const P = ED.personaje(o.ref, ED.doc), [g, a] = ED.anguloEn(o, t), al = ED.enArriba || a, k = P.natural + Math.round(g / 5) + '|' + Math.round(al / 5); let r = cabezas.get(k); if (!r) { const c0 = document.createElement('canvas').getContext('2d'); r = ED.dibujaNatural(c0, P.natural, pose({ an: 0 }), 0, { giro: g, altura: al, solo: 1 }); cabezas.set(k, r) } const e = P.esc * (o.s || 1); return { x: r.cabeza[0] * e, y: r.cabeza[1] * e, caja: r.caja.map(v => v * e) } };
})();
