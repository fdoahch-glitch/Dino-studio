'use strict';
/* La cámara: x es qué parte del mundo queda al centro, z es el acercamiento, y la altura que queda al centro (negativa hacia arriba). */
(() => {
  const { lim, mez, suave } = ED;
  /* tomas ya hechas. quien: la toma mira a un personaje */
  ED.CAMARAS = {
    general: { n: 'Plano general', d: 2, z: 1, g: 'fijas', txt: 'Se ve toda la escena' },
    lejos: { n: 'Muy lejos', d: 2, z: .66, g: 'fijas', txt: 'Todo se ve chiquito' },
    medio: { n: 'Plano medio', d: 2, z: 1.75, quien: 1, alto: -92, g: 'fijas', txt: 'De la cintura para arriba' },
    cara: { n: 'Primer plano', d: 2, z: 2.9, quien: 1, alto: -118, g: 'fijas', txt: 'La cara bien grande' },
    dos: { n: 'Dos personajes', d: 2, z: 1.5, quien: 2, alto: -80, g: 'fijas', txt: 'Encuadra a los dos' },
    todos: { n: 'Todos juntos', d: 2, z: 1, quien: 9, alto: -70, g: 'fijas', txt: 'Encuadra a todos' },
    seguir: { n: 'Seguir al personaje', d: 4, z: 1.25, quien: 1, sigue: 1, alto: -74, g: 'mueven', txt: 'La cámara va con él' },
    acercar: { n: 'Acercarse', d: 3, z: 1.9, desde: 1, quien: 1, alto: -98, g: 'mueven', txt: 'Zoom lento hacia la cara' },
    alejar: { n: 'Alejarse', d: 3, z: 1, desdeZ: 2.2, quien: 1, alto: -98, g: 'mueven', txt: 'Muestra dónde está' },
    panoder: { n: 'Paseo a la derecha', d: 4, z: 1, paseo: 460, g: 'mueven', txt: 'Recorre el lugar' },
    panoizq: { n: 'Paseo a la izquierda', d: 4, z: 1, paseo: -460, g: 'mueven', txt: 'Recorre el lugar' },
    baja: { n: 'Bajar del cielo', d: 3, z: 1.15, cielo: 1, g: 'mueven', txt: 'Del cielo al suelo' },
    arriba: { n: 'Desde arriba', d: 3, z: .92, arr: 62, quien: 9, g: 'arriba', txt: 'Todo el lugar visto desde el aire' },
    arribacerca: { n: 'Desde arriba, cerca', d: 3, z: 1.6, arr: 62, quien: 1, g: 'arriba', txt: 'Mira a un personaje desde el aire' },
    arribasigue: { n: 'Dron que lo sigue', d: 4, z: 1.2, arr: 62, quien: 1, sigue: 1, g: 'arriba', txt: 'Vuela sobre él mientras camina' },
    arribabaja: { n: 'Dron que baja', d: 3, z: 1.7, desdeZ: .7, arr: 62, quien: 1, g: 'arriba', txt: 'Parte alto y se acerca' },
    susto: { n: 'Zoom de susto', d: .8, z: 3, desde: 1, quien: 1, alto: -118, rapido: 1, g: 'efecto', txt: '¡De golpe a la cara!' },
    temblor: { n: 'Terremoto', d: 1.5, tiembla: 14, g: 'efecto', txt: 'Todo tiembla' },
    golpe: { n: 'Golpe', d: .4, tiembla: 22, g: 'efecto', txt: 'Un remezón corto' },
    respira: { n: 'Cámara en mano', d: 4, mano: 1, g: 'efecto', txt: 'Se mueve apenas' },
  };
  ED.GRUPOS_CAMARA = { fijas: 'Quietas', arriba: 'Desde arriba', mueven: 'Que se mueven', efecto: 'Con efecto' };
  const POSAN = new Set(['actor', 'bicho', 'montura', 'mascota', 'jefe', 'piezas']);

  /* a dónde apunta una toma en el segundo t */
  const blanco = (e, k, t) => {
    const T = ED.CAMARAS[k.a], A = ED.anchoDe(ED.doc.formato), vert = A < 600;
    let z = k.z || T.z || 1, x = k.x === undefined ? 0 : k.x, y = null; if (T.arr) return ED.blancoArriba(e, k, t, T, A);
    const vivos = e.obj.filter(o => POSAN.has(o.tipo) && o.plano !== 'lejos');
    if (T.quien) {
      const el = k.quien && e.obj.find(o => o.id === k.quien) || vivos[0], tq = T.sigue ? t : Math.max(k.t, Math.min(t, k.t + k.d)); // las fijas también acompañan un poco
      if (T.quien === 1 && el) {
        const p = ED.posicion(el, tq), h = ED.altoDe(el); x = p.x + p.f * (T.z > 1.5 ? 14 : 40) * (ED.conVistas(el) ? { lado: 1, tres: 1, frente: 0, espalda: 0, tras: .5 }[ED.vistaEn(el, tq).v] : 1);
        const prop = lim(h / 150, .45, 2.6); if (T.z > 1.2 || T.sigue) z = z / Math.max(.8, prop);
        if (ED.esNatural(el)) { const b = ED.cabezaNat(el, tq), es = ED.escalaZ(p.z), c = T.sigue ? .35 : T.z > 2 ? .96 : .8, an = b.caja[2] - b.caja[0]; x = p.x + p.f * b.x * es * c; z = T.z > 1.2 ? (k.z || T.z) * (T.sigue ? Math.min(1, 560 / an) : (T.z > 2 ? 1.02 : .9) * Math.pow(.92 / ED.personaje(el.ref, ED.doc).esc / (el.s || 1), .8)) : z; y = p.z + p.y * (T.sigue ? .7 : 1) + (T.sigue ? T.alto : b.y * es * (T.z > 2 ? .97 : .84) + (T.z > 2 ? 0 : 6)); return { x, y: y + (k.dy || 0), z } }
        y = p.z + p.y * (T.sigue ? .7 : 1) + (k.alto === undefined ? T.alto : k.alto) * prop * ED.escalaZ(p.z);
      } else if (T.quien > 1 && vivos.length) {
        let L = vivos; if (T.quien === 2) { const b = k.quien2 && e.obj.find(o => o.id === k.quien2) || vivos.find(o => o !== el); L = b ? [el, b] : [el] }
        const P = L.map(o => ED.posicion(o, tq)), an = L.map((o, i) => { if (!ED.esNatural(o)) return [0, 0]; const b = ED.cabezaNat(o, tq).caja, e = ED.escalaZ(P[i].z), a = P[i].f < 0 ? [-b[2], -b[0]] : [b[0], b[2]]; return [Math.min(0, a[0] * e * .7 + 60), Math.max(0, a[1] * e - 60)] }), x0 = Math.min(...P.map((p, i) => p.x + an[i][0])), x1 = Math.max(...P.map((p, i) => p.x + an[i][1])); x = (x0 + x1) / 2;
        z = lim((A - 40) / (x1 - x0 + 230), vert ? .55 : .6, T.quien === 2 ? 2 : 1.35); y = P.reduce((s, p) => s + p.z, 0) / P.length + T.alto;
      }
      if (vert && T.sigue) z *= .9;
    } else if (vert && z >= 1 && !k.z) z = .9;
    if (T.paseo) { const u = suave(lim((t - k.t) / k.d, 0, 1)); x += T.paseo * (A / 1067) * (u - .5) * 1.2 }
    if (y === null) y = 120 - 170 / Math.max(z, 1);
    if (T.cielo) { const u = suave(lim((t - k.t) / k.d, 0, 1)); y = mez(-420, y, u) }
    if (k.dy) y += k.dy;
    return { x, y, z };
  };
  const mezclaCam = (a, b, u) => a.arr !== b.arr ? b : ({ arr: b.arr, x: mez(a.x, b.x, u), y: mez(a.y, b.y, u), z: a.z * Math.pow(b.z / a.z, u) });

  /* las tomas van una tras otra; cada una dura hasta que empieza la siguiente. paso: cómo se llega (corte o suave) */
  ED.camaraEn = (e, t) => {
    const A = ED.anchoDe(ED.doc.formato), base = { x: e.camX || 0, y: -50, z: A < 600 ? .9 : 1 };
    const L = e.cam.filter(k => !ED.CAMARAS[k.a] || !(ED.CAMARAS[k.a].tiembla || ED.CAMARAS[k.a].mano)).sort((a, b) => a.t - b.t);
    let r = base, i = -1; for (let j = 0; j < L.length; j++) if (L[j].t <= t + 1e-6) i = j;
    if (i >= 0) {
      const k = L[i], T = ED.CAMARAS[k.a] || ED.CAMARAS.general; r = blanco(e, k, t);
      const previa = () => { if (!i) return base; const q = L[i - 1]; return blanco(e, q, Math.min(t, q.t + q.d)) };
      if (T.desde || T.desdeZ) { const u = T.rapido ? 1 - (1 - lim((t - k.t) / Math.min(k.d, .25), 0, 1)) ** 3 : suave(lim((t - k.t) / k.d, 0, 1)); const a = T.desdeZ ? { ...r, x: r.x, z: T.desdeZ, y: r.y } : previa(); const fin = T.desdeZ && !T.arr ? base : r; r = mezclaCam(a, fin, u) }
      else if (k.paso !== 'corte' && (i || k.t > .05)) { const dp = Math.min(k.paso_d || .9, k.d); if (t < k.t + dp) r = mezclaCam(previa(), r, suave((t - k.t) / dp)) }
    }
    let sx = 0, sy = 0;
    for (const k of e.cam) {
      const T = ED.CAMARAS[k.a]; if (!T || t < k.t || t > k.t + k.d) continue; const u = (t - k.t) / k.d, s = t - k.t;
      if (T.tiembla) { const f = T.tiembla * (k.fuerza || 1) * (k.a === 'golpe' ? (1 - u) ** 2 : Math.min(1, u * 6, (1 - u) * 5)); sx += Math.sin(s * 71) * f + Math.sin(s * 43) * f * .5; sy += Math.cos(s * 63) * f * .7 }
      if (T.mano) { const f = Math.min(1, u * 4, (1 - u) * 4); sx += (Math.sin(s * 1.3) * 7 + Math.sin(s * 2.9) * 3) * f; sy += (Math.sin(s * 1.7) * 5 + Math.sin(s * 3.7) * 2) * f }
    }
    return { ...r, sx, sy };
  };

  /* ---------- de la cámara a la pantalla ---------- */
  ED.escalaZ = z => 1 + (z - 126) * .0013;
  /* hy: altura del horizonte en pantalla; s: agrandado del suelo. Se corrige para que el fondo tape siempre todo el cuadro */
  ED.encuadre = (cam, A) => {
    if (cam.arr) { const z = lim(cam.z, .4, 6); return { x: cam.x, z, s: z, hy: 300 - cam.y * ED.HONDO * z + (cam.sy || 0), dx: cam.sx || 0, A, arr: cam.arr } }
    const z = lim(cam.z, .4, 6), s = Math.max(z, 1); let hy = 300 - cam.y * z;
    hy = z <= 1 ? lim(hy, 346, cam.y < -120 ? 900 : 360) : lim(hy, 600 - 250 * s, 360 * s + 500);
    return { x: cam.x, z, s, hy: hy + (cam.sy || 0), dx: cam.sx || 0, A };
  };
  const PAR = { lejos: .3, atras: .62, normal: 1, delante: 1.35 };
  ED.PLANOS = { normal: 'Normal', atras: 'Atrás', lejos: 'Muy lejos', delante: 'Adelante de todo' };
  ED.capa = (E, plano) => { // escala y corrimiento de cada plano
    if (E.arr) return { z: E.z, k: E.x, hy: E.hy, ky: ED.HONDO }; const p = PAR[plano] || 1; if (p === 1) return { z: E.z, k: E.x, hy: E.hy };
    const z = 1 + (E.z - 1) * mez(.35, 1, Math.min(p, 1.2)); return { z, k: E.x * p, hy: E.hy };
  };
  ED.aPantalla = (E, plano, x, y) => { const c = ED.capa(E, plano); return [E.A / 2 + E.dx + (x - c.k) * c.z, c.hy + y * c.z * (c.ky || 1)] };
  ED.aMundo = (E, plano, sx, sy) => { const c = ED.capa(E, plano); return [(sx - E.A / 2 - E.dx) / c.z + c.k, (sy - c.hy) / c.z / (c.ky || 1)] };
})();
