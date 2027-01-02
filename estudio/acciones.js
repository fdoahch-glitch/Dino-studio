'use strict';
/* Lo que pueden hacer los personajes, los animales y los objetos.
   Cada acción es una cuenta que depende solo del tiempo: por eso se puede ir a cualquier segundo y siempre se ve igual. */
(() => {
  const S = Math.sin, C = Math.cos, ab = Math.abs, { lim, mez, suave } = ED;
  const onda = (t, v) => S(t * v);

  /* ---------- acciones del cuerpo, sin moverse del lugar ---------- */
  /* f(t, u, o): t segundos dentro de la acción, u de 0 a 1. Devuelve una pose del motor (lo que falte queda en reposo).
     Además puede traer: eye (ojos), alto (se levanta del suelo), hueso solo-arriba (combina con caminar). */
  const G = {};
  const ge = (id, n, cat, d, f, o = {}) => G[id] = { id, n, cat, d, f, ...o };
  const respira = t => { const b = S(t * 2.6); return { hy: b * 2.2, sy: -62 + b * 3, sa: -122 + b * 3, fy: -70 + b * 3, hr: b * 1.8, jaw: 5 + b * 1.5, an: 0 } };
  ED.reposo = respira;

  ge('hablar', 'Hablar con las manos', 'hablar', 2.5, t => ({ jaw: 9 + ab(S(t * 9)) * 16, hr: S(t * 3.1) * 5, tr: S(t * 1.7) * 3, sx: -34 + S(t * 2.6) * 14, sy: -84 - ab(S(t * 2.6)) * 24, fx: 58 + S(t * 3.3) * 12, fy: -88 - ab(C(t * 2.3)) * 26, an: 0 }), { arriba: 1 });
  ge('explicar', 'Explicar', 'hablar', 2.5, t => ({ jaw: 8 + ab(S(t * 8)) * 14, hr: S(t * 2.4) * 4, fx: 70 + S(t * 2.2) * 16, fy: -96 + S(t * 4.4) * 14, sx: -30, sy: -70, an: 0 }), { arriba: 1 });
  ge('saludar', 'Saludar', 'hablar', 2, t => ({ sx: -56 + S(t * 11) * 18, sy: -138 + C(t * 11) * 5, sa: -100, hr: -5 + S(t * 5.5) * 4, tr: 3 + S(t * 5.5) * 2, jaw: 16, fx: 60, fy: -80, an: 0 }), { arriba: 1, eye: 'happy' });
  ge('si', 'Decir que sí', 'hablar', 1.2, t => ({ hr: 6 + S(t * 13) * 13, jaw: 8, an: 0 }), { arriba: 1 });
  ge('no', 'Decir que no', 'hablar', 1.4, t => ({ hr: -4 + S(t * 15) * 5, tr: S(t * 15 + .6) * 6, hx: S(t * 15) * 4, fx: 60 + S(t * 15) * 14, fy: -98, jaw: 6, an: 0 }), { arriba: 1 });
  ge('apuntar', 'Apuntar', 'hablar', 1.8, t => ({ fx: 94, fy: -98 + S(t * 9) * 3, tr: 6, hr: -4, jaw: 18, sx: -46, sy: -50, an: 0 }), { arriba: 1 });
  ge('cantar', 'Cantar', 'hablar', 3, t => ({ jaw: 18 + ab(S(t * 4)) * 24, hr: -14 + S(t * 2) * 5, tr: -6 + S(t * 2) * 5, sx: -40, sy: -112 + S(t * 2) * 16, fx: 66, fy: -118 - S(t * 2) * 16, hy: -ab(S(t * 4)) * 5, an: 0 }), { arriba: 1, eye: 'happy' });
  ge('susurrar', 'Contar un secreto', 'hablar', 2, t => ({ tr: 16, hr: 8, hx: 10, fx: 74, fy: -110, jaw: 5 + ab(S(t * 10)) * 7, an: 0 }), { arriba: 1 });
  ge('gritar', 'Gritar', 'hablar', 1.6, t => ({ jaw: 46, tr: 8, hr: -14 + S(t * 40) * 2, sx: -56, sy: -112, sa: -150, fx: 70, fy: -112, hx: 6, an: 0 }), { eye: 'angry' });

  ge('reir', 'Reír', 'sentir', 2, t => FEST.risa(t), { eye: 'happy' });
  ge('carcajada', 'Reír a carcajadas', 'sentir', 2.4, t => ({ rot: -80 + S(t * 14) * 5, hy: -4, jaw: 38 + S(t * 28) * 8, sx: -10, sy: -44, fx: 22, fy: -50, lx: -20, ly: -30 - ab(S(t * 12)) * 26, rx: 26, ry: -40 - ab(C(t * 12)) * 26, an: 0 }), { eye: 'happy', suelo: 1 });
  ge('llorar', 'Llorar', 'sentir', 2.6, t => ({ hy: 6, sx: 22, sy: -118 + S(t * 9) * 4, fx: 40, fy: -118 - S(t * 9) * 4, jaw: 28 + S(t * 12) * 10, tr: -4, hr: -14 + S(t * 6) * 6, an: 0 }), { eye: 'sleep', lagrimas: 1 });
  ge('triste', 'Ponerse triste', 'sentir', 2.4, t => ({ tr: 14, hr: 20 + S(t * 1.6) * 3, hy: 8, sx: -22, sy: -30, sa: -70, fx: 30, fy: -34, jaw: 2, an: 0 }), { eye: 'sleep' });
  ge('enojarse', 'Enojarse', 'sentir', 2, t => ({ sx: -40, sy: -54, sa: -150, fx: 50, fy: -56, tr: 9, hr: S(t * 28) * 2, hy: ab(S(t * 10)) * -5, jaw: 16 + S(t * 14) * 6, lx: -18, ly: S(t * 10) > 0 ? -12 : 0, an: 0 }), { eye: 'angry' });
  ge('asustarse', 'Asustarse', 'sentir', 1.8, t => ({ sx: -34, sy: -124 + S(t * 34) * 4, sa: -150, fx: 60, fy: -124 - S(t * 34) * 4, jaw: 36, tr: -12, hr: -10 + S(t * 34) * 3, hx: -8 + S(t * 40) * 2, lx: -24, rx: 26, an: 0 }), { eye: 'susto' });
  ge('sorpresa', 'Sorprenderse', 'sentir', 1.4, (t, u) => { const k = suave(Math.min(1, t * 6)); return { jaw: 34 * k, hr: -12 * k, tr: -8 * k, hy: -12 * S(Math.min(1, t * 4) * PI), sx: -52, sy: -96 * k - 40, fx: 60, fy: -96 * k - 40, sq: -.4 * (1 - k), an: 0 } }, { eye: 'wide' });
  ge('pensar', 'Pensar', 'sentir', 2.6, t => ({ fx: 46, fy: -100, hr: 6 + S(t * 1.8) * 4, tr: 3, sx: 10, sy: -48, sa: 40, jaw: 2, an: 0 }), { arriba: 1 });
  ge('enamorado', 'Enamorarse', 'sentir', 2.4, t => ({ sx: 16, sy: -72 + S(t * 6) * 3, sa: 60, fx: 32, fy: -76 + S(t * 6) * 3, hr: -10 + S(t * 2) * 5, tr: S(t * 2) * 6, jaw: 14, hy: S(t * 6) * 2, an: 0 }), { eye: 'happy', corazones: 1 });
  ge('verguenza', 'Tener vergüenza', 'sentir', 2, t => ({ hr: 16, tr: 4 + S(t * 3) * 3, sx: 20, sy: -46, sa: 60, fx: 30, fy: -46, lx: -8, rx: 14, ra: 10 * S(t * 3), jaw: 3, an: 0 }), { eye: 'happy' });
  ge('cansado', 'Estar cansado', 'sentir', 2.6, t => ({ tr: 24 + S(t * 4) * 3, hr: 16, hy: 12 + S(t * 4) * 2, sx: 20, sy: -34, sa: 60, fx: 42, fy: -34, jaw: 22 + S(t * 4) * 6, an: .2 }), { eye: 'sleep' });
  ge('frio', 'Tener frío', 'sentir', 2, t => ({ sx: 14 + S(t * 46) * 2, sy: -66, sa: 60, fx: 28, fy: -72, hy: 5, hx: S(t * 46) * 2, hr: 6 + S(t * 46) * 2, jaw: 5 + ab(S(t * 30)) * 6, lx: -7, rx: 9, an: 0 }), { eye: 'wide' });

  ge('celebrar', 'Celebrar', 'jugar', 2, t => FEST.brazo(t), { eye: 'happy' });
  ge('bailar', 'Bailar cumbia', 'jugar', 3, t => FEST.baile(t), { eye: 'happy' });
  ge('cueca', 'Bailar cueca', 'jugar', 4, t => { const s = S(t * 6.6), k = S(t * 3.3); return { hx: k * 14, hy: -ab(s) * 8, tr: k * 9, hr: -k * 9, sx: -56 + S(t * 13) * 14, sy: -134 + C(t * 13) * 8, sa: -100, fx: 60, fy: -56, lx: -16 + s * 10, ly: s > 0 ? -12 : 0, rx: 20 + s * 10, ry: s < 0 ? -12 : 0, jaw: 18, an: 0 } }, { eye: 'happy', panuelo: 1 });
  ge('robot', 'Baile del robot', 'jugar', 3, t => { const k = Math.floor(t * 3) % 4, q = [[-50, -120, 60, -50], [-50, -50, 70, -120], [20, -100, 60, -90], [-54, -84, 84, -84]][k]; return { sx: q[0], sy: q[1], sa: q[1] - 30, fx: q[2], fy: q[3], tr: [6, -6, 0, 8][k], hr: [-10, 8, 0, 12][k], hy: k % 2 ? 4 : 0, jaw: 4, an: 0 } });
  ge('aplaudir', 'Aplaudir', 'jugar', 2, t => { const k = ab(S(t * 13)); return { sx: 34 - k * 30, sy: -84, sa: -80, fx: 50 + k * 22, fy: -84, jaw: 20, hy: -k * 3, an: 0 } }, { arriba: 1, eye: 'happy' });
  ge('brincar', 'Brincar de alegría', 'jugar', 2, t => { const k = ab(S(t * 7)); return { sx: -40, sy: -136 - k * 16, sa: -100, fx: 62, fy: -136 - k * 16, jaw: 28, ly: -k * 12, ry: -k * 20, sq: k < .25 ? .6 : -.3, an: 0 } }, { eye: 'happy', alto: t => ab(S(t * 7)) * 46 });
  ge('girar', 'Dar una vuelta', 'jugar', 1, () => ({ sx: -56, sy: -96, sa: -170, fx: 72, fy: -96, jaw: 22, an: 0 }), { giro: (t, u) => C(u * PI * 2), eye: 'happy' });
  ge('voltereta', 'Voltereta en el lugar', 'jugar', .8, (t, u) => ({ rot: 360 * suave(u), hy: 26, sq: .5, tr: 44, hr: 30, sx: 10, sy: -44, sa: 40, fx: 36, fy: -46, lx: -6, ly: -34, la: 50, rx: 22, ry: -36, ra: 40, jaw: 14 }), { alto: (t, u) => S(u * PI) * 70 });
  ge('guitarra', 'Tocar guitarra', 'jugar', 3, t => ({ sx: 10, sy: -62 + S(t * 16) * 8, sa: -40, fx: 62, fy: -92, hr: -6 + S(t * 4) * 6, tr: -4 + S(t * 4) * 3, jaw: 12, hy: -ab(S(t * 4)) * 4, an: 0 }), { eye: 'happy', enMano: 'guitarra' });

  ge('agacharse', 'Agacharse', 'cuerpo', 1.6, t => ({ hy: 22, sq: .8, tr: 14, sx: -36, sy: -40, sa: -120, fx: 46, fy: -44, jaw: 4, an: 0, hr: S(t * 2.6) * 2 }));
  ge('sentarse', 'Sentarse', 'cuerpo', 3, t => ({ hy: 40 + S(t * 2.6) * 1.5, lx: 34, ly: -2, la: -14, rx: 56, ry: -2, ra: -14, sx: -34, sy: -18, sa: -100, fx: 40, fy: -44, tr: -4, hr: S(t * 2.6) * 2, jaw: 5, an: 0 }), { suelo: 1 });
  ge('recoger', 'Recoger algo del suelo', 'cuerpo', 1.4, (t, u) => { const k = S(u * PI); return { tr: 44 * k, hr: 8 * k, hy: 18 * k, fx: 46 + 26 * k, fy: -70 + 62 * k, sx: -44, sy: -62, jaw: 4, an: 0 } });
  ge('dormir', 'Dormir', 'cuerpo', 4, t => ({ rot: -88, hy: 0, jaw: 6 + ab(S(t * 1.4)) * 12, sx: -20, sy: -60, fx: 20, fy: -70, lx: -8, rx: 16, hr: S(t * 1.4) * 3, an: 0, blink: 1 }), { eye: 'sleep', suelo: 1, zzz: 1 });
  ge('caerse', 'Caerse', 'cuerpo', 1.6, (t, u) => { const k = lim(t / .4, 0, 1); return { rot: -88 * k * k + (k >= 1 ? S((t - .4) * 14) * 7 * Math.exp(-(t - .4) * 5) : 0), jaw: 32, sx: -56, sy: -100, sa: -160, fx: 54, fy: -110, lx: -14, rx: 30, ry: -14, an: 0 } }, { eye: 'susto', queda: 1, polvo: .4 });
  ge('levantarse', 'Levantarse', 'cuerpo', .9, (t, u) => ({ rot: -88 * (1 - suave(u)), hy: 14 * S(u * PI), sx: -46, sy: -40, fx: 50, fy: -50, jaw: 8, an: 0 }));
  ge('bostezar', 'Bostezar', 'cuerpo', 2.2, (t, u) => { const k = S(u * PI); return { jaw: 5 + 42 * k, hr: -30 * k, tr: -12 * k, sx: -44 - 8 * k, sy: -62 - 60 * k, fx: 46 + 12 * k, fy: -70 - 70 * k, an: 0 } }, { eye: 'sleep' });
  ge('estornudar', 'Estornudar', 'cuerpo', 1.6, (t, u) => { const k = u < .6 ? suave(u / .6) : 0, g0 = u >= .6 ? Math.exp(-(u - .6) * 9) : 0; return { hr: -26 * k + 34 * g0, tr: -12 * k + 26 * g0, jaw: 10 + 20 * k + 30 * g0, hx: 14 * g0, fx: 46, fy: -84, an: 0 } }, { eye: 'sleep', polvoBoca: .6 });
  ge('comer', 'Comer', 'cuerpo', 2.4, t => ({ fx: 58 + S(t * 5) * 4, fy: -104, jaw: 6 + ab(S(t * 9)) * 18, hr: 4 + S(t * 9) * 3, an: 0 }), { arriba: 1, eye: 'happy' });
  ge('leer', 'Leer', 'cuerpo', 3, t => ({ sx: 26, sy: -72, sa: -30, fx: 56, fy: -76, hr: 14 + S(t * 1.2) * 3, tr: 4, jaw: 3, an: 0 }), { arriba: 1, libro: 1 });
  ge('empujar', 'Empujar', 'cuerpo', 2, t => ({ tr: 30, hx: 10, sx: 62, sy: -82, sa: -10, fx: 82, fy: -84, lx: -46 + S(t * 6) * 6, rx: 20, hr: -8, jaw: 14, hy: 6, an: 0 }), { arriba: 1 });
  ge('tirar', 'Tirar de una cuerda', 'cuerpo', 2, t => ({ tr: -24 + S(t * 5) * 5, hx: -10, sx: 48, sy: -70, sa: 0, fx: 72, fy: -72, lx: -40, rx: 34, hr: 6, jaw: 16, hy: 8, an: 0 }));
  ge('volar_', 'Quedar flotando', 'cuerpo', 3, t => ({ tr: 12, lx: -20, ly: -14, rx: 10, ry: -20, sx: -52, sy: -96 + S(t * 3) * 10, fx: 58, fy: -96 - S(t * 3) * 10, jaw: 14, an: 0 }), { alto: (t, u) => 120 * suave(Math.min(1, t * 1.4)) * suave(Math.min(1, (1 - u) * 4)) + S(t * 3) * 10 });

  ge('golpe1', 'Espadazo', 'pelea', .5, 0, { atk: 'l1', espada: 1 }); ge('golpe2', 'Espadazo hacia arriba', 'pelea', .5, 0, { atk: 'l2', espada: 1 }); ge('golpe3', 'Estocada', 'pelea', .6, 0, { atk: 'l3', espada: 1 });
  ge('golpef', 'Golpe fuerte', 'pelea', .8, 0, { atk: 'h', espada: 1 }); ge('gancho', 'Gancho', 'pelea', .7, 0, { atk: 'gancho', espada: 1 }); ge('cabezazo', 'Cabezazo', 'pelea', .6, 0, { atk: 'cabeza' });
  ge('molino', 'Molinete', 'pelea', .8, 0, { atk: 'sierra', espada: 1 }); ge('conjuro', 'Lanzar magia', 'pelea', .6, 0, { atk: 'cast' }); ge('magia', 'Gran magia', 'pelea', 1, 0, { atk: 'area' }); ge('flecha', 'Tirar una flecha', 'pelea', .5, 0, { atk: 'arco', arco: 1 });
  ge('cubrirse', 'Cubrirse', 'pelea', 1.6, () => ({ sx: -52, sy: -60, sa: -160, fx: 56, fy: -78, fs: 1, tr: -4, hr: -6, hy: 10, lx: -32, rx: 34, jaw: 2, hx: -8, an: 0 }));
  ge('golpeado', 'Recibir un golpe', 'pelea', .7, t => ({ tr: -20, hr: -16 + S(t * 24) * 6, jaw: 30, sx: -54, sy: -90, sa: -150, fx: 56, fy: -96, hx: -8, lx: -24, rx: 30, an: 0 }), { eye: 'susto' });
  ge('rugir', 'Rugir', 'pelea', 1.6, t => ({ ...PO.roar, hr: -14 + S(t * 40) * 2, an: 0 }), { eye: 'angry' });
  ge('mareado', 'Quedar mareado', 'pelea', 2.2, t => ({ tr: S(t * 4) * 10, hr: C(t * 4) * 14, hx: S(t * 4) * 8, sx: -30, sy: -44, fx: 40, fy: -46, jaw: 20, an: 0 }), { eye: 'x', estrellas: 1 });
  for (const k in G) if (G[k].atk) {
    const def = ATK[G[k].atk], fin = def.k[def.k.length - 1][0];
    if (!fin) delete G[k]; else G[k].f = (t, u) => poseAt({ def, from: pose(respira(0)) }, u * fin);
  }
  ED.GESTOS = G;
  ED.GRUPOS_GESTO = { hablar: 'Hablar', sentir: 'Sentir', jugar: 'Jugar y bailar', cuerpo: 'Con el cuerpo', pelea: 'Pelea y magia' };

  /* ---------- moverse de un lugar a otro ---------- */
  const paso = (w, R, A = 1) => { // paso del juego: R va de caminar (0) a correr (1)
    const L = mez(33, 54, R) * A, U = mez(22, 38, R) * A;
    return {
      tr: mez(5, 24, R) * A, hr: -mez(2, 14, R) * A + S(w * 2) * 3, hy: -ab(S(w)) * mez(8, 18, R) * A + 2, lx: -4 + C(w) * L, ly: -Math.max(0, -S(w)) * U, la: Math.max(0, -S(w)) * mez(22, 46, R),
      rx: 6 - C(w) * L, ry: -Math.max(0, S(w)) * U, ra: Math.max(0, S(w)) * mez(22, 46, R), sx: mez(-44, -62, R) - C(w) * mez(18, 14, R), sy: mez(-60, -84, R) - S(w * 2) * 4, sa: mez(-146, -172, R) + C(w) * 8,
      fx: mez(46, 34, R) + C(w) * mez(10, 22, R), fy: -72, jaw: mez(5, 18, R),
    };
  };
  const sube = pose({ sx: -46, sy: -110, sa: -150, fx: 50, fy: -104, tr: 8, hr: -14, lx: -26, ly: -10, la: 30, rx: 26, ry: -34, ra: -6, jaw: 18, sq: -.5 });
  const baja = pose({ sx: -50, sy: -126, sa: -120, fx: 58, fy: -112, tr: -4, hr: 6, lx: -18, ly: -6, la: -8, rx: 28, ry: -16, ra: -12, jaw: 28, an: 0, sq: -.25 });
  /* pose(w, t, u): w es la distancia ya recorrida (así los pies no patinan). ritmo: cómo avanza. alto: cuánto se levanta del suelo. */
  const M = {};
  const mo = (id, n, v, o) => M[id] = { id, n, v, ritmo: u => u, ...o };
  const parejo = u => { const a = .1; return u < a ? u * u / (2 * a) / (1 - a) : u > 1 - a ? 1 - (1 - u) ** 2 / (2 * a) / (1 - a) : (u - a / 2) / (1 - a) };
  mo('caminar', 'Caminar', 190, { ritmo: parejo, pose: w => paso(w * .05, 0) });
  mo('correr', 'Correr', 430, { ritmo: parejo, pose: w => paso(w * .036, 1), polvo: 1 });
  mo('puntillas', 'En puntillas', 90, { ritmo: parejo, pose: w => { const a = w * .06; return { ...paso(a, 0, .8), hy: -8 - ab(S(a)) * 5, tr: 16, hr: -8, sx: 6, sy: -86, sa: 40, fx: 34, fy: -90, jaw: 3, ly: -Math.max(0, -S(a)) * 38, ry: -Math.max(0, S(a)) * 38 } } });
  mo('marchar', 'Marchar', 170, { ritmo: parejo, pose: w => { const a = w * .05; return { ...paso(a, 0), ly: -Math.max(0, -S(a)) * 44, ry: -Math.max(0, S(a)) * 44, sy: -76 - S(a) * 40, fy: -76 + S(a) * 40, tr: -2, hr: -6 } } });
  mo('saltar', 'Saltar', 330, { salto: 150, pose: 0 });
  mo('saltitos', 'A saltitos', 210, { ritmo: parejo, pose: w => { const k = ab(S(w * .025)); return { ...(k > .5 ? { sx: -46, sy: -96, fx: 52, fy: -96, lx: -18, rx: 22, ry: -10 } : { hy: 8, sq: .5 }), jaw: 16, an: 0 } }, alto: w => ab(S(w * .025)) * 44 });
  mo('rodar', 'Rodar', 380, { pose: w => ({ rot: w * .95 % 360, hy: 26, sq: .5, tr: 44, hr: 30, sx: 10, sy: -44, sa: 40, fx: 36, fy: -46, fs: .8, lx: -6, ly: -34, la: 50, rx: 22, ry: -36, ra: 40, jaw: 14 }), polvo: 1 });
  mo('gatear', 'Gatear', 90, { ritmo: parejo, pose: w => { const a = w * .07; return { hy: 34, tr: 62, hr: -46, sx: 58 + C(a) * 12, sy: -8, sa: 60, fx: 84 - C(a) * 12, fy: -8, lx: -44 + C(a) * 12, rx: -20 - C(a) * 12, jaw: 6, an: 0 } } });
  mo('nadar', 'Nadar', 160, { ritmo: parejo, pose: (w, t) => ({ rot: 62, hy: 0, sx: -40 + C(t * 6) * 40, sy: -120 + S(t * 6) * 40, fx: 40 - C(t * 6) * 40, fy: -120 - S(t * 6) * 40, lx: -10, ly: -6 + S(t * 12) * 10, rx: 14, ry: -6 - S(t * 12) * 10, hr: -50, jaw: 10, an: 0 }), alto: (w, t) => 26 + S(t * 3) * 6 });
  mo('volar', 'Volar', 300, { ritmo: suave, pose: (w, t) => ({ ...PO.fly, sx: -50, sy: -90 + S(t * 9) * 26, fx: 60, fy: -96 - S(t * 9) * 26, jaw: 16, an: 0 }), alto: (w, t, u) => 170 * suave(Math.min(1, u * 4)) * suave(Math.min(1, (1 - u) * 4)) + S(t * 4) * 8 });
  mo('deslizar', 'Deslizarse', 330, { ritmo: u => 1 - (1 - u) ** 2, pose: (w, t) => ({ tr: -18, hr: 8, hx: -8, lx: -30, rx: 40, sx: -56, sy: -100 + S(t * 9) * 8, sa: -150, fx: 64, fy: -100, jaw: 26, an: 0 }), polvo: 1 });
  mo('retroceder', 'Caminar hacia atrás', 130, { ritmo: parejo, atras: 1, pose: w => paso(-w * .05, 0) });
  mo('girado', 'Moverse sin caminar', 240, { ritmo: suave, quieto: 1 });
  ED.MOVES = M;
  /* pose de un salto: se agacha, sube, baja y cae */
  ED.poseSalto = u => u < .14 ? mix(pose({}), pose({ hy: 22, sq: .8, tr: 18, sx: -50, sy: -40, sa: -160, fx: 40, fy: -44, jaw: 3 }), suave(u / .14))
    : u < .5 ? mix(pose({ hy: 12, sq: .4, tr: 16 }), sube, suave((u - .14) / .12)) : u < .88 ? mix(sube, baja, suave((u - .5) / .16)) : mix(pose({ hy: 20, sq: .9, tr: 10, sx: -54, sy: -60, fx: 56, fy: -60, jaw: 8 }), pose({}), suave((u - .88) / .12));
  ED.altoSalto = (u, h) => { const v = lim((u - .14) / .74, 0, 1); return 4 * h * v * (1 - v) };

  /* ---------- entradas y salidas ya hechas ---------- */
  ED.ENTRADAS = {
    izq: { n: 'Caminando desde la izquierda', d: 2.6, lado: -1, m: 'caminar' }, der: { n: 'Caminando desde la derecha', d: 2.6, lado: 1, m: 'caminar' },
    izqc: { n: 'Corriendo desde la izquierda', d: 1.5, lado: -1, m: 'correr' }, derc: { n: 'Corriendo desde la derecha', d: 1.5, lado: 1, m: 'correr' },
    rueda: { n: 'Rodando', d: 1.7, lado: -1, m: 'rodar' }, saltitos: { n: 'A saltitos', d: 2.4, lado: -1, m: 'saltitos' },
    cielo: { n: 'Cae del cielo', d: 1.3, cae: 1 }, paracaidas: { n: 'Baja flotando', d: 3, flota: 1 }, asoma: { n: 'Se asoma desde abajo', d: .9, asoma: 1 }, brinco: { n: 'Salta adentro', d: 1.1, brinco: 1 },
    humo: { n: 'Aparece con humo', d: .8, humo: 1 }, crece: { n: 'Crece como globo', d: .7, crece: 1 }, fundido: { n: 'Aparece de a poco', d: 1, fundido: 1 },
    hondo: { n: 'Viene desde lejos', d: 3, hondo: 1, m: 'caminar', vista: 'frente' }, hondoc: { n: 'Viene corriendo desde lejos', d: 1.8, hondo: 1, m: 'correr', vista: 'frente' },
  };
  ED.SALIDAS = {
    izq: { n: 'Se va por la izquierda', d: 2.6, lado: -1, m: 'caminar' }, der: { n: 'Se va por la derecha', d: 2.6, lado: 1, m: 'caminar' },
    izqc: { n: 'Arranca por la izquierda', d: 1.4, lado: -1, m: 'correr' }, derc: { n: 'Arranca por la derecha', d: 1.4, lado: 1, m: 'correr' },
    vuela: { n: 'Sale volando', d: 1.6, vuela: 1 }, hunde: { n: 'Se hunde en el suelo', d: .9, asoma: 1 }, humo: { n: 'Desaparece con humo', d: .8, humo: 1 }, achica: { n: 'Se achica', d: .7, crece: 1 }, fundido: { n: 'Desaparece de a poco', d: 1, fundido: 1 },
    hondo: { n: 'Se aleja de espalda', d: 3, hondo: 1, m: 'caminar', vista: 'espalda' }, hondoc: { n: 'Arranca hacia el fondo', d: 1.8, hondo: 1, m: 'correr', vista: 'espalda' },
  };

  /* ---------- caras ---------- */
  ED.CARAS = {
    kid: { n: 'Normal', e: '🙂' }, happy: { n: 'Feliz', e: '😄' }, triste: { n: 'Triste', e: '😢', eye: 'sleep', hr: 8 }, angry: { n: 'Enojado', e: '😠' }, susto: { n: 'Asustado', e: '😱' }, wide: { n: 'Sorprendido', e: '😮' },
    sleep: { n: 'Con sueño', e: '😴' }, x: { n: 'Mareado', e: '😵' }, estrella: { n: 'Emocionado', e: '🤩' },
  };

  /* ---------- comportamiento de los objetos ---------- */
  /* f(t, u, h): cambia el dibujo. dx, dy: corrimiento; r: giro en radianes; sx, sy: estirar; k: inclinar; al: transparencia */
  ED.QUIETUD = { // lo que hacen todo el tiempo
    quieto: { n: 'Quieto', f: () => ({}) },
    viento: { n: 'Moverse con el viento', f: (t, h, v = 1) => ({ k: (S(t * 1.3 + h * 6) * .035 + S(t * 3.1 + h * 9) * .012) * v }) },
    ventarron: { n: 'Viento fuerte', f: (t, h) => ({ k: .1 + S(t * 4 + h * 6) * .06 + S(t * 9 + h * 3) * .02 }) },
    temblar: { n: 'Temblar', f: (t, h) => ({ dx: S(t * 52 + h * 9) * 3, r: S(t * 47) * .012 }) },
    flotar: { n: 'Flotar', f: (t, h) => ({ dy: -26 + S(t * 1.8 + h * 6) * 14, r: S(t * 1.1 + h * 6) * .05 }) },
    rebotar: { n: 'Rebotar', f: (t, h) => { const k = ab(S(t * 4 + h * 3)); return { dy: -k * 50, sy: k < .2 ? .82 + k * .9 : 1, sx: k < .2 ? 1.16 - k * .8 : 1 } } },
    latir: { n: 'Latir', f: (t, h) => { const k = 1 + S(t * 5 + h * 6) * .06; return { sx: k, sy: k } } },
    bailar: { n: 'Bailar', f: (t, h) => { const s = S(t * 7 + h); return { k: s * .16, sy: 1 - ab(s) * .1, sx: 1 + ab(s) * .06 } } },
    girar: { n: 'Dar vueltas', f: t => ({ sx: C(t * 2.4) || .01 }) },
    columpio: { n: 'Balancearse', f: (t, h) => ({ r: S(t * 2 + h * 6) * .16 }) },
  };
  const rebote = x => x < 1 ? x * x : 1 - ab(S((x - 1) * 7)) * .09 * Math.exp(-(x - 1) * 4);
  ED.SUCESOS = { // lo que les pasa en un momento. queda: así siguen después
    caerder: { n: 'Caer hacia la derecha', d: 1.3, f: (t, u) => ({ r: rebote(t / .8) * 1.5 }), queda: 1, hojas: .8, polvo: .8, son: 'madera' },
    caerizq: { n: 'Caer hacia la izquierda', d: 1.3, f: (t, u) => ({ r: -rebote(t / .8) * 1.5 }), queda: 1, hojas: .8, polvo: .8, son: 'madera' },
    pararse: { n: 'Volver a pararse', d: .9, f: () => ({}), queda: 1, vuelve: 1 },
    sacudir: { n: 'Sacudirse', d: 1.1, f: (t, u) => ({ k: S(t * 34) * .09 * (1 - u) }), hojas: .05, son: 'swing' },
    soltar: { n: 'Soltar hojas o frutas', d: 1.8, f: (t, u) => ({ k: S(t * 26) * .04 * (1 - u) }), hojas: .05, frutas: 1, son: 'plop' },
    romperse: { n: 'Romperse', d: 1, f: (t, u) => ({ al: t < .06 ? 1 : 0 }), queda: 1, trozos: .06, polvo: .06, son: 'madera' },
    saltar: { n: 'Dar un salto', d: .8, f: (t, u) => ({ dy: -4 * 90 * u * (1 - u), sy: u < .1 || u > .92 ? .8 : 1.06 }), polvo: .78, son: 'resorte' },
    crecer: { n: 'Crecer', d: .8, f: (t, u) => { const k = 1 + .6 * suave(u) + S(u * PI * 3) * .08 * (1 - u); return { sx: k, sy: k } }, queda: 1, son: 'lvl' },
    achicar: { n: 'Achicarse', d: .8, f: (t, u) => { const k = 1 - .5 * suave(u); return { sx: k, sy: k } }, queda: 1, son: 'drop' },
    aplastar: { n: 'Aplastarse', d: 1, f: (t, u) => { const k = Math.exp(-t * 5) * C(t * 18); return { sy: 1 - .6 * k, sx: 1 + .5 * k } }, son: 'plop' },
    aparecer: { n: 'Aparecer', d: .6, f: (t, u) => { const k = u < 1 ? 1 - Math.exp(-u * 6) * C(u * 14) : 1; return { sx: k, sy: k, al: Math.min(1, u * 6) } }, antes: 1, humo: .02, son: 'magic' },
    desaparecer: { n: 'Desaparecer', d: .5, f: (t, u) => ({ sx: 1 - suave(u), sy: 1 - suave(u), al: 1 - u * u }), queda: 1, humo: .1, son: 'magic' },
    volar: { n: 'Salir volando', d: 1.6, f: (t, u) => ({ dx: 900 * u * u, dy: -760 * u * u - 40 * u, r: t * 7, al: u < .98 ? 1 : 0 }), queda: 1, son: 'swing2' },
    quemarse: { n: 'Quemarse', d: 3, f: (t, u) => ({ k: S(t * 22) * .012, osc: suave(u) }), queda: 1, fuego: 1, son: 'fire' },
    caercielo: { n: 'Caer del cielo', d: .9, f: (t, u) => { const k = Math.min(1, t / .5); return { dy: -700 * (1 - k * k), sy: k >= 1 ? 1 - .35 * Math.exp(-(t - .5) * 9) * C((t - .5) * 26) : 1.05 } }, antes: 1, polvo: .5, son: 'boom' },
  };
  ED.CUANDO = { cerca: 'Cuando alguien pasa cerca', golpe: 'Cuando alguien le pega', salto: 'Cuando alguien cae cerca de un salto' };

  /* ---------- animales ---------- */
  ED.GESTOS_ANIMAL = {
    contento: { n: 'Contento', d: 2, m: 'm', dy: t => -ab(S(t * 9)) * 22 }, comer: { n: 'Comer', d: 2.4, m: 's', r: t => .16 + S(t * 9) * .05 }, dormir: { n: 'Dormir', d: 4, m: 's', sy: t => .74 + S(t * 1.6) * .04, zzz: 1 },
    susto: { n: 'Asustarse', d: 1.2, m: 'a', dy: (t, u) => -4 * 60 * u * (1 - u) }, saltar: { n: 'Saltar', d: .8, m: 'a', dy: (t, u) => -4 * 110 * u * (1 - u) }, temblar: { n: 'Temblar', d: 1.6, m: 's', dx: t => S(t * 50) * 3 },
    ataque: { n: 'Atacar', d: 1.2, m: 'x', jefe: 'ataque' }, rugir: { n: 'Rugir', d: 1.6, m: 'x', jefe: 'rugir' }, caerse: { n: 'Caer derrotado', d: 2.4, m: 'x', jefe: 'cae', queda: 1 },
  };
})();
