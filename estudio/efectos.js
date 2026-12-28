'use strict';
/* Efectos del juego. Cada uno se simula con las mismas funciones del motor, en un mundo chiquito propio, a 60 pasos por segundo
   y con un azar fijo: si se vuelve atrás, se repite igual desde el comienzo. */
(() => {
  const PASO = 1 / 60, ANCHO = 1067;
  const EF = ED.EFECTOS = {};
  const pon = (ref, n, grupo, d, f, o = {}) => EF['ef:' + ref] = { ref: 'ef:' + ref, n, grupo, d, f, ...o };
  const mago = (w, hid, x = 0) => { const p = mkPlayer(0, hid, x); p.z = 126; p.f = w.f; p.pw = 100; w.ps = []; return p };
  const elem = id => HEROES.find(h => h.el === id);
  const conEl = (w, id) => { const p = mago(w, (elem(id) || HEROES[0]).id); p.el = EL[id]; p.H = { ...p.H, el: id }; return p };

  /* golpes y explosiones */
  pon('explosion', 'Explosión', 'golpes', 1.4, w => boom({ pl: 1 }, 0, 126, 150, 0));
  pon('explosiones', 'Muchas explosiones', 'golpes', 2.4, w => { for (let i = 0; i < 9; i++) w.later(i * .16, () => boom({ pl: 1 }, rnd(-260, 260), rnd(60, 190), 130, 0)) });
  pon('bomba', 'Bomba que cae', 'golpes', 2.2, w => throwBomb({ pl: 1 }, -160, 126, -120, 240 * w.f, 0));
  pon('golpe', '¡Pum!', 'golpes', .6, w => { gx('hit2'); fxSpark(0, 126, -90, '#ffe95a', 9); fxRing(0, 126, 90, '#fff') });
  pon('humo', 'Nube de humo', 'golpes', 1.6, w => { gx('plop'); nubes(0, 126, -50, 22, ['#fff', '#d8dce8', '#b8bcc8'], 260, 30) });
  pon('polvo', 'Polvo', 'golpes', 1, w => { fxDust(0, 126, 16, 340) });
  pon('rayo', 'Rayo del cielo', 'golpes', .8, w => { gx('trueno'); fxBolt(0, 126, '#ffe95a'); w.flash = .2; w.shake = 14; fxRing(0, 126, 120, '#ffe95a') });
  pon('estrellas', 'Estrellitas', 'golpes', 1.2, w => { for (let i = 0; i < 8; i++) w.later(i * .1, () => { fxSpark(rnd(-70, 70), 127, -rnd(40, 180), pick(['#ffe95a', '#ff7ab0', '#5ad0ff']), 5) }) });
  /* magias por elemento */
  const area = { veneno: 'Nube tóxica', electricidad: 'Lluvia de rayos', hielo: 'Puntas de hielo', fuego: 'Puntas de fuego', viento: 'Remolino', arena: 'Remolino de arena', naturaleza: 'Brotes', colmena: 'Enjambre', amor: 'Nube de amor', cuentos: 'Rayos de cuento', oscuridad: 'Sombras', rayo: 'Rayos cósmicos', flechas: 'Lluvia de flechas' };
  for (const k in area) if (EL[k]) pon('area_' + k, area[k], 'magia', 2, w => castArea(conEl(w, k)));
  const proy = { veneno: 'Burbujas', hielo: 'Camino de hielo', fuego: 'Bola de fuego', viento: 'Tornado', rayo: 'Rayo láser', batalla: 'Hacha que vuelve', cuentos: 'Páginas mágicas', amor: 'Corazones voladores' };
  for (const k in proy) if (EL[k]) pon('proy_' + k, proy[k], 'magia', k === 'rayo' || k === 'hielo' ? .8 : 2.2, w => castProj(conEl(w, k)));
  /* poderes chistosos */
  const cual = { peo: 'veneno', karaoke: 'electricidad', helado: 'hielo', sopaipillas: 'fuego', quiltros: 'flechas', completo: 'batalla', eructo: 'viento' };
  const dura = { peo: 3.4, karaoke: 3.6, helado: 3.4, sopaipillas: 3.4, quiltros: 3.6, completo: 3.6, eructo: 1.8 };
  for (const k in cual) pon('sup_' + k, PODN[k][0], 'chistosos', dura[k], w => { const p = conEl(w, cual[k]); if (k !== 'helado' && k !== 'karaoke') p.x = -200 * w.f; SUP[k](p, 1) });
  /* cosas que vuelan */
  const vuela = (ref, n, k, o = {}, m = {}) => pon('tiro_' + ref, n, 'vuelan', o.d || 2.4, w => { for (let i = 0; i < (o.n || 1); i++) w.later(i * (o.cada || .3), () => { if (o.son) gx(o.son); w.shots.push({ k, own: 'z', src: null, x: -560 * w.f, z: 126 + (o.n > 1 ? rnd(-70, 70) : 0), y: -70, vx: w.f * 620, vz: 0, vy: 0, gr: 0, r: 30, d: 0, life: 4, c: ['#ff9a3a', '#c0401f'], v: i % 4, ...m }) }) });
  vuela('flecha', 'Flecha', 'flecha', { son: 'bow' }); vuela('barril', 'Barril rodando', 'barril', {}, { y: 0, vx: undefined }); vuela('tronco', 'Tronco rodando', 'tronco', {}, { y: 0 });
  vuela('piedra', 'Piedrazo', 'piedra', { son: 'swing' }, { vy: -420, gr: 700 }); vuela('nieve', 'Bolas de nieve', 'nieve', { n: 4 }); vuela('ovejas', 'Ovejas voladoras', 'ovejas', { n: 3, cada: .5, son: 'balido' }); vuela('pez', 'Pez saltarín', 'pez', {}, { y: -10, vy: -560, gr: 1000, bnc: 1 });
  vuela('zzz', 'Bostezos', 'zzz', { n: 3, son: 'yawn' }); vuela('satelite', 'Satélite', 'satelite', {}, { y: -260 }); vuela('queso', 'Quesos', 'quesor', { n: 3 }); vuela('maleta', 'Maletas', 'maleta', { n: 3 }, { y: 0 });
  pon('meteoritos', 'Lluvia de meteoritos', 'vuelan', 4, w => { for (let i = 0; i < 14; i++) w.later(i * .24, () => w.shots.push({ k: 'meteorito', own: 'z', x: rnd(-520, 420), z: rnd(40, 210), y: -620, vx: 160, vz: 0, vy: 520, gr: 500, r: 34, d: 0, life: 3, land(s) { boomFx(s.x, s.z, -10); fxRing(s.x, s.z, 110, '#ffb84a'); w.shake = 9 } })) }, { cielo: 1 });
  /* desastres de los jefes: cubren toda la pantalla */
  const des = (k, n, d = 6) => pon('des_' + k, n, 'desastres', d, w => { w.est = { k, a: k, t: 0, sp: .3, cal: 0, fin: 0, x: ANCHO / 2, L: [], n: 0, w: 0, loco: 1 }; w.ps = [Object.assign(mago(w, 'chile'), { x: 9999, st: 'dead', inv: 9 })]; w.ps[0].x = 0; w.ps[0].fantasma = 1 }, { pantalla: 1 });
  des('agua', 'Inundación con olas'); des('viento', 'Vendaval'); des('grietas', 'Grietas en el suelo'); des('hielo', 'Todo se congela'); des('escombros', 'Se cae el techo'); des('flota', 'Todo flota'); des('oscuro', 'Se apaga la luz');
  /* alegres: dibujados aquí con las piezas del motor */
  const lluvia = (n, f) => (X, t, d, o) => { for (let i = 0; i < n; i++) { const a = ED.azar(o.id + i), b = ED.azar(o.id + 'b' + i), q = ED.azar(o.id + 'c' + i); f(X, t, d, a, b, q, i) } };
  const suelto = (ref, n, d, dib, o = {}) => pon(ref, n, 'alegres', d, () => { if (o.son) gx(o.son) }, { dib, ...o });
  suelto('confeti', 'Confeti', 4, lluvia(130, (X, t, d, a, b, q, i) => { const s = t - a * d * .5; if (s < 0) return; const y = -560 + s * (150 + b * 120); if (y > 60) return; X.save(); X.translate((q - .5) * 900 + Math.sin(s * 3 + i) * 26, y); X.rotate(s * 4 + i); X.scale(1, Math.cos(s * 7 + i)); X.fillStyle = ARCO[i % 7]; X.fillRect(-9, -6, 18, 12); X.restore() }), { son: 'yupi', cielo: 1 });
  suelto('corazones', 'Corazones', 2.6, lluvia(14, (X, t, d, a, b, q, i) => { const s = t - a * d * .6, u = s / 1.4; if (u < 0 || u > 1) return; X.save(); X.translate((b - .5) * 150 + Math.sin(s * 5 + i) * 12, -110 - s * 120); const k = (.5 + q * .7) * Math.min(1, u * 6); X.scale(k, k); X.globalAlpha = Math.min(1, (1 - u) * 3); const p = sm([[0, 20, 1], [-24, -4], [-16, -22], [0, -10, 1], [16, -22], [24, -4]]); line(X, p, 7, INK); X.fillStyle = i % 2 ? '#ff7ab0' : '#ff4a6a'; X.fill(p); X.restore() }));
  suelto('notas', 'Notas musicales', 3, lluvia(10, (X, t, d, a, b, q, i) => { const s = t - a * d * .6, u = s / 1.6; if (u < 0 || u > 1) return; X.save(); X.globalAlpha = Math.min(1, (1 - u) * 3); note(X, (b - .5) * 160 + Math.sin(s * 4) * 16, -120 - s * 95, Math.sin(s * 6) * .3, ARCO[i % 7]); X.restore() }));
  suelto('burbujas', 'Burbujas', 4, lluvia(22, (X, t, d, a, b, q, i) => { const s = t - a * d * .5, r = 8 + q * 22; if (s < 0) return; const y = 40 - s * (70 + b * 60); if (y < -520) return; X.save(); X.translate((b - .5) * 620 + Math.sin(s * 2 + i) * 22, y); X.globalAlpha = .75 * Math.min(1, s * 3); X.fillStyle = '#c8f0ff55'; X.beginPath(); X.arc(0, 0, r, 0, 7); X.fill(); X.lineWidth = 3; X.strokeStyle = '#fff'; X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-r * .35, -r * .35, r * .2, 0, 7); X.fill(); X.restore() }), { cielo: 1 });
  suelto('petalos', 'Lluvia de pétalos', 5, lluvia(40, (X, t, d, a, b, q, i) => { const s = t - a * d * .6 + .8; if (s < 0) return; const y = -560 + s * (90 + b * 70); if (y > 50) return; X.save(); X.translate((q - .5) * 1000 + Math.sin(s * 1.6 + i) * 60, y); leaf(X, 0, 0, 15, 6, s * 2 + i); X.fillStyle = ['#ff9ec0', '#ffd0e0', '#fff'][i % 3]; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#0005'; X.stroke(); X.restore() }), { cielo: 1 });
  suelto('luciernagas', 'Luciérnagas', 6, lluvia(24, (X, t, d, a, b, q, i) => { const x = (a - .5) * 800 + Math.sin(t * .8 + i) * 50, y = -30 - b * 260 + Math.sin(t * 1.3 + i * 2) * 30, k = Math.max(0, Math.sin(t * 2.4 + i * 1.7)) * Math.min(1, t * 2, (d - t) * 2); if (k <= 0) return; brillo(X, x, y, 34 * k, '#d8ff6a', .9); X.fillStyle = '#fbffd0'; X.beginPath(); X.arc(x, y, 3.4 * k, 0, 7); X.fill() }), { cielo: 1 });
  suelto('brillos', 'Brillos mágicos', 2.4, lluvia(20, (X, t, d, a, b, q, i) => { const s = t - a * d * .7, u = s / .7; if (u < 0 || u > 1) return; X.save(); X.translate((b - .5) * 200, -20 - q * 190); X.rotate(s * 2); const r = 20 * Math.sin(u * PI); X.fillStyle = ['#fff', '#ffe95a', '#bfeeff'][i % 3]; const p = []; for (let j = 0; j < 8; j++) { const w = j * PI / 4, l = j % 2 ? r * .25 : r; p.push([Math.cos(w) * l, Math.sin(w) * l]) } X.fill(poly(...p)); X.restore() }), { son: 'magic' });
  suelto('fuegos', 'Fuegos artificiales', 5, (X, t, d, o) => { for (let i = 0; i < 9; i++) { const s = t - i * .5, x = (ED.azar(o.id + i) - .5) * 800, y = -270 - ED.azar(o.id + 'y' + i) * 150; if (s < 0 || s > 1.6) continue; if (s < .5) { X.strokeStyle = '#ffe9a0'; X.lineWidth = 4; X.globalAlpha = .9; const k = s / .5, yy = y * (1 - (1 - k) ** 2); X.beginPath(); X.moveTo(x, yy + 40 * (1 - k)); X.lineTo(x, yy); X.stroke(); X.globalAlpha = 1 } else { const u = (s - .5) / 1.1, col = ARCO[i % 7]; brillo(X, x, y, 190 * (1 - u), col, .5); for (let j = 0; j < 26; j++) { const w = j / 26 * PI * 2, r = 170 * (1 - (1 - u) ** 3) * (j % 2 ? 1 : .62); X.globalAlpha = 1 - u * u; X.fillStyle = j % 3 ? col : '#fff'; X.beginPath(); X.arc(x + Math.cos(w) * r, y + Math.sin(w) * r + u * u * 90, 6 * (1 - u * .6), 0, 7); X.fill() } X.globalAlpha = 1 } } }, { son: 'yupi', cielo: 1 });
  suelto('lluvia_oro', 'Lluvia de monedas', 3.6, lluvia(34, (X, t, d, a, b, q, i) => { const s = t - a * d * .5; if (s < 0) return; const c0 = Math.sqrt(2 * 640 / 900), z = (q - .5) * 120; let y; if (s < c0) y = -640 + 450 * s * s; else { const v = s - c0; y = -Math.max(0, 260 * v - 450 * v * v); if (v > 1.4) return } X.save(); X.translate((b - .5) * 820, y + z); X.scale(Math.cos(s * 8 + i) || .1, 1); icon(X, 'oro', 0, -12, 1); X.restore() }), { son: 'monedas', cielo: 1 });
  ED.GRUPOS_EFECTO = { alegres: 'Alegres', golpes: 'Golpes y humo', magia: 'Magia', chistosos: 'Chistosos', vuelan: 'Cosas que vuelan', desastres: 'Desastres' };

  /* ---------- simular ---------- */
  const sims = new Map();
  const nueva = o => {
    const w = ED.mundo('bosque'); w.f = o.f || 1; w.cam = -ANCHO / 2; w.maxX = 0;
    const s = { w, n: -1, r: rng((ED.azar(o.id + (o.semilla || 0)) * 2 ** 31) | 0), son: [], clave: '' };
    return s;
  };
  const conMundo = (s, t, f) => {
    const g0 = g, t0 = time, r0 = Math.random, w0 = W, d0 = DT, su = Snd.play, c0 = Snd.ctx, md = Game.mode; g = s.w; time = 40 + t; Math.random = s.r; W = ANCHO; DT = PASO; Game.mode = 'play'; Snd.ctx = null;
    Snd.play = k => s.son.push([Math.round(t * 1000) / 1000, k]);
    try { return f() } finally { g = g0; time = t0; Math.random = r0; W = w0; DT = d0; Snd.play = su; Snd.ctx = c0; Game.mode = md }
  };
  const avanza = (s, E, hasta) => {
    while (s.n < hasta) {
      s.n++; const t = s.n * PASO;
      conMundo(s, t, () => {
        const w = s.w;
        if (!s.n) { E.f(w); return }
        w.t += PASO; w.time += PASO; w.shake *= Math.exp(-PASO * 11); w.flash = Math.max(0, (w.flash || 0) - PASO); w.dark = Math.max(0, (w.dark || 0) - PASO);
        for (const l of w.lat) l.t -= PASO; const ya = w.lat.filter(l => l.t <= 0); w.lat = w.lat.filter(l => l.t > 0); for (const l of ya) l.f();
        for (const o of w.eff) { o.t += PASO; o.upd && o.upd(o, PASO) } w.eff = w.eff.filter(o => o.t < o.life);
        stepShots(PASO); w.shots = w.shots.filter(q => q.life > 0); pasaFx(PASO); if (w.est) stepEstrago(PASO);
        w.pick.length = 0;
      });
    }
  };
  ED.simula = (o, t) => { // deja listo el mundo del efecto o en su segundo t
    const E = EF[o.ref]; if (!E) return null;
    const clave = o.ref + '|' + o.f + '|' + (o.semilla || 0), n = Math.floor(t / PASO + .001);
    let s = sims.get(o.id);
    if (!s || s.clave !== clave || s.n > n) { s = nueva(o); s.clave = clave; sims.set(o.id, s); if (sims.size > 40) sims.delete(sims.keys().next().value) }
    avanza(s, E, n); return s;
  };
  ED.limpiaEfectos = () => sims.clear();
  const sonidos = new Map();
  ED.sonidosDeEfecto = o => { // [segundo, sonido] que hace el efecto por sí solo
    const E = EF[o.ref]; if (!E) return []; const k = o.ref + '|' + (o.semilla || 0);
    if (!sonidos.has(k)) { const s = nueva(o); try { avanza(s, E, Math.floor(Math.min(E.d, 6) / PASO)) } catch (e) { } sonidos.set(k, s.son) }
    return sonidos.get(k);
  };

  /* ---------- dibujar (el origen ya está puesto en el lugar del efecto) ---------- */
  ED.dibujaEfecto = (X, o, t, d) => {
    const E = EF[o.ref]; if (!E) return;
    if (E.dib) { X.save(); E.dib(X, t, d, o); X.restore(); return }
    const s = ED.simula(o, t);
    const r0 = s.r; s.r = rng((ED.azar(o.id + Math.floor(t * 30)) * 2 ** 31) | 0); // el dibujo no gasta el azar de la simulación
    const nf = s.w.fx.length;
    conMundo(s, t, () => {
      const L = []; for (const q of s.w.eff) L.push([q.z, q, 0]); for (const q of s.w.shots) L.push([q.z, q, 1]); for (const q of s.w.fx) L.push([q.z, q, 2]); for (const q of s.w.props) L.push([q.z, q, 3]);
      L.sort((a, b) => a[0] - b[0]); X.save(); X.translate(0, -126);
      for (const [, q, k] of L) { X.save(); if (k === 0) { const f = DIB[q.dib]; if (f) f(X, q, q.dv || {}) } else if (k === 1) drawShot(X, q); else if (k === 2) drawFx(X, q); else drawProp(X, q); X.restore() }
      X.restore();
    });
    s.w.fx.length = Math.min(nf, s.w.fx.length); s.r = r0;
  };
  /* lo que cubre toda la pantalla: destellos, oscuridad y los desastres. cual: 'suelo' o 'frente' */
  ED.efectoPantalla = (X, o, t, cual, A, camx, k = 1) => {
    const E = EF[o.ref]; if (!E || E.dib) return 0;
    const s = ED.simula(o, t), w = s.w;
    if (E.pantalla) conMundo(s, t, () => {
      W = A; const c0 = w.cam, ps = w.ps; w.cam = camx - o.x - A / 2; w.ps = []; w.est.x = A / 2;
      X.save(); X.globalAlpha = k; try { cual === 'suelo' ? estSuelo(X) : estFrente(X) } finally { X.restore(); w.cam = c0; w.ps = ps }
    });
    if (cual === 'suelo' && w.dark > 0) { X.globalAlpha = Math.min(.5, w.dark); X.fillStyle = '#1b1030'; X.fillRect(-20, -20, A + 40, 640); X.globalAlpha = 1 }
    if (cual === 'frente' && w.flash > 0) { X.globalAlpha = Math.min(.7, w.flash * 4); X.fillStyle = '#fff'; X.fillRect(-20, -20, A + 40, 640); X.globalAlpha = 1 }
    return w.shake || 0;
  };
})();
