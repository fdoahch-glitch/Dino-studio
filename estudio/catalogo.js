'use strict';
/* Todo lo que trae el juego, ordenado por secciones para la biblioteca del estudio. */
(() => {
  /* ---------- personajes con cuerpo (caminan, hablan y bailan) ---------- */
  const N = {
    alan: 'Rey Alan', marite: 'Marite', fernando: 'Fernando', brujo: 'Brujo Fome', sabio: 'Don Gliptodón', gonko2: 'Gonkoken soldado',
    giga: 'Giganotosaurio Tuerto', espino: 'Espinosaurio', carnotauro: 'Carnotauro', dragon: 'Dragón', pudu: 'Dragón Terrible', despertador: 'Don Despertador',
    inspector: 'Inspector Estelar', cultista: 'Bostezador', nortino: 'Raptor del Desierto',
  };
  const nombre = k => N[k] || (FOES[k] && FOES[k].n) || (BOSS[k] && BOSS[k].n) || k;
  const VECINOS = {
    radio: 'Pato de la cumbia', telefono: 'Paqui del teléfono', tele: 'Trice teleadicto', completo: 'Anqui completero', micro: 'Oficinista en espera', siesta: 'El de la siesta',
    guanaco: 'Cuellilargo andino', alergia: 'La alérgica', suegra: 'La suegra', asado: 'Rey del asado', jefe: 'Jefe de obra', pescador: 'Pescador', mareado: 'El mareado',
    sinagua: 'Sediento del norte', turista: 'Turista', volantin: 'Encumbrador', zancudo: 'El picado', estatua: 'Estatua viviente', helado: 'Heladero', estufita: 'Friolento',
    oficina: 'Funcionario', dormidos: 'Dormilón',
  };
  const jefesConCuerpo = ['brujo', 'giga', 'bostezo', 'veloci', 'megaterio', 'pterodactilo', 'novio', 'carnotauro', 'golemfuego', 'espino', 'golemambar', 'mamut', 'pintor', 'trifosil', 'plesio', 'canonero', 'inspector', 'dragon'];
  const humanos = ['alan', 'marite', 'fernando'];
  const buenos = ['sabio', 'gonko2'];
  const pandilla = Object.keys(LOOKS).filter(k => !jefesConCuerpo.includes(k) && !humanos.includes(k) && !buenos.includes(k) && !['pudu', 'despertador'].includes(k));
  const P = {};
  const suma = (ref, n, look, grupo, o = {}) => P[ref] = { ref, n, look, grupo, esc: .72 * (look.scale || 1), ...o };
  for (const H of HEROES) suma('h:' + H.id, H.n, { ...H.look, nino: 1, eye: 'kid' }, 'heroes', { esc: .72 * (H.look.scale || 1) });
  for (const k of humanos) suma('l:' + k, nombre(k), LOOKS[k], 'humanos', { esc: .8 });
  for (const k of buenos) suma('l:' + k, nombre(k), LOOKS[k], 'heroes');
  for (const k in NPCS) if (NPCS[k].look && k !== 'alan0') suma('n:' + k, VECINOS[k] || k, { nino: 1, ...NPCS[k].look }, 'vecinos', { prop: NPCS[k].prop });
  { // aldeanos hechos con el mismo sorteo del juego
    const R = rng(77);
    for (let i = 0; i < 8; i++) { const q = aldeano(R, 0, 0); suma('a:' + i, 'Aldeano ' + (i + 1), q.N.look, 'vecinos', { esc: .66 }) }
  }
  for (const k of pandilla) suma('l:' + k, nombre(k), { nino: 0, ...LOOKS[k] }, 'pandilla', { esc: .72 * ((FOES[k] && FOES[k].sc) || 1) });
  for (const k of jefesConCuerpo) if (LOOKS[k]) suma('l:' + k, nombre(k), LOOKS[k], 'jefes', { esc: ED.lim((BOSS[k] ? BOSS[k].sc : 1.2) * .86, .8, 1.5) });
  ED.PERSONAJES = P;
  ED.GRUPOS_PERSONAJE = { heroes: 'Héroes', humanos: 'Humanos', vecinos: 'Vecinos', pandilla: 'Pandilla', jefes: 'Jefes' };

  /* ---------- animales ---------- */
  const A = {};
  const an = (ref, n, tipo, grupo, o = {}) => A[ref] = { ref, n, tipo, grupo, ...o };
  for (const [k, n] of Object.entries({ gato: 'Gato', gallina: 'Gallina', perro: 'Perro', pudu: 'Pudú', oveja: 'Oveja', pinguino: 'Pingüino' })) if (BARTE[k]) an('bi:' + k, n, 'bicho', 'granja', { w: 60, h: 90 });
  for (const k in MART) an('mo:' + k, (MONT[k] || {}).n || k, 'montura', 'monturas', { w: 100, h: 200 });
  for (const k in PETS) an('pe:' + k, PETS[k].n, 'mascota', 'mascotas', { w: 34, h: 60 });
  for (const k of ['mosasaurio', 'amonite', 'titanoboa', 'volcan', 'nodriza', 'carnotauro', 'canonero', 'espino', 'brujo', 'cristal', 'nodo', 'pudu', 'despertador'])
    if (BOSS[k] && BOSS[k].draw) an('je:' + k, { cristal: 'Cristal vivo', nodo: 'Nodo de ámbar', carnotauro: 'Carnotauro en carreta', brujo: 'Brujo Fome gigante', espino: 'Espinosaurio y Titirín' }[k] || nombre(k), 'jefe', 'gigantes', { w: BOSS[k].w0 || 80, h: BOSS[k].h || 200 });
  ED.ANIMALES = A;
  ED.GRUPOS_ANIMAL = { granja: 'De la casa', mascotas: 'Mascotas', monturas: 'Para montar', gigantes: 'Gigantes' };

  /* ---------- escenarios ---------- */
  const F = {
    bosque: ['Bosque de araucarias', 'bosques'], lenga: ['Bosque de lengas', 'bosques'], bosquen: ['Bosque de noche', 'bosques'], humedal: ['Humedal del sur', 'bosques'], flores: ['Campo florido', 'bosques'], pampa: ['Pampa', 'bosques'],
    rio: ['Río', 'agua'], muelle: ['Muelle de palafitos', 'agua'], barco: ['Barco pirata', 'agua'], lagoqueso: ['Lago de queso', 'agua'], lagoleche: ['Lago de leche', 'agua'], quebrada: ['Quebrada del Loa', 'agua'],
    desierto: ['Desierto florido', 'desierto'], tamarugal: ['Pampa del Tamarugal', 'desierto'], salar: ['Salar', 'desierto'], altiplano: ['Altiplano', 'desierto'], noche: ['Desierto de noche', 'desierto'], guerra: ['Campo de batalla', 'desierto'], molino: ['Molino viejo', 'desierto'],
    nieve: ['Campos de hielo', 'frio'], luna: ['Luna llena', 'frio'], hielo: ['Castillo de hielo', 'frio'],
    cueva: ['Cueva de las pinturas', 'cuevas'], cuevaqueso: ['Cueva de queso', 'cuevas'], lava: ['Mundo de lava', 'cuevas'], huesos: ['Tierra de huesos', 'cuevas'], templo: ['Templo inundado', 'cuevas'],
    fiesta: ['Salón del rey', 'interiores'], arena: ['Castillo de arena', 'interiores'], fabrica: ['Fábrica de ámbar', 'interiores'], pieza: ['Dormitorio', 'interiores'], fome: ['Castillo Fome', 'interiores'], nave: ['Nave meteorito', 'interiores'],
    boda: ['Fiesta de boda', 'pueblo'], barrio: ['Barrio', 'pueblo'], torre: ['Torre del castillo', 'pueblo'], techo: ['Techo del castillo', 'pueblo'], fomenoche: ['Castillo Fome de noche', 'pueblo'],
    espacio: ['Espacio', 'fantasia'], sueno: ['Mundo de los sueños', 'fantasia'], queso: ['Mundo de queso', 'fantasia'],
  };
  ED.FONDOS = {};
  for (const k in THEMES) ED.FONDOS[k] = { ref: k, n: (F[k] || [k])[0], grupo: (F[k] || [0, 'fantasia'])[1] };
  ED.GRUPOS_FONDO = { bosques: 'Bosques y campos', agua: 'Con agua', desierto: 'Desierto', frio: 'Nieve y hielo', cuevas: 'Cuevas y volcán', pueblo: 'Pueblo y castillo', interiores: 'Interiores', fantasia: 'Fantasía' };
  // dónde el viento mueve los árboles y dónde pasan nubes
  ED.BAJO_TECHO = new Set([...TECHADO, 'pieza', 'cuevaqueso']);
  ED.CON_PLANTAS = new Set(['bosque', 'lenga', 'bosquen', 'humedal', 'flores', 'pampa', 'rio', 'tamarugal', 'luna', 'boda', 'molino', 'altiplano', 'barrio', 'quebrada']);
  ED.CLIMAS = {
    '': ['Normal', 'sol'], c: ['Calor', 'calor'], a: ['Amanecer', 'amanecer'], t: ['Atardecer', 'atardecer'], n: ['Noche', 'noche'], b: ['Neblina', 'neblina'], k: ['Camanchaca', 'camanchaca'],
    y: ['Llovizna', 'llovizna'], l: ['Lluvia', 'lluvia'], T: ['Tormenta', 'tormenta'], w: ['Nieve', 'nieve'], v: ['Viento', 'viento'], h: ['Hielo', 'hielo'],
  };

  /* ---------- naturaleza y objetos ---------- */
  /* f(X, R, t, o): dibuja con los pies en 0,0. duo: usa el pincel de dos pasadas del motor.
     quieto: no cambia con el tiempo, así que se guarda como imagen. caja: [x, y, ancho, alto] para guardar la imagen. */
  const O = {};
  const pon = (ref, n, grupo, w, h, f, o = {}) => O[ref] = { ref, n, grupo, w, h, f, quieto: 1, ...o };
  const VERDE = ['#1f5b45', '#2d7a48', '#4a9c4a', '#74bb4e'];
  const copa = (X, R, y, r, cols, n = 5, x0 = 0) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .4; mass(X, x0 + Math.cos(a) * r * .55, y + Math.sin(a) * r * .34 + r * .45, r * 1.15, r * .95, R, cols, 24, INK2) } mass(X, x0, y + r * .3, r * 1.25, r * 1.05, R, cols, 26, INK2) };
  const arbol = (ref, n, alto, tronco, cols, o = {}) => pon('ar:' + ref, n, 'arboles', o.w || 90, alto + 70, (X, R) => {
    trunk(X, R, 0, 0, alto, o.g || 24, { ...tronco, ink: INK2, lw: 5 }); copa(X, R, -alto, o.r || 92, cols, o.n || 5);
    if (o.fruta) for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = 20 + R() * 66; X.beginPath(); X.arc(Math.cos(a) * d, -alto + Math.sin(a) * d * .6, 9, 0, 7); X.fillStyle = o.fruta; X.fill(); X.lineWidth = 3; X.strokeStyle = INK2; X.stroke() }
  }, { vivo: 'arbol', hoja: [cols[2], cols[3]], fruta: o.fruta, caja: [-230, -alto - 190, 460, alto + 230] });
  pon('ar:araucaria', 'Araucaria', 'arboles', 60, 330, (X, R) => {
    const s = R() * 1e6 | 0; // primero el contorno y encima el árbol, siempre con el mismo sorteo
    for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4], [-3, -3], [3, 3]]) arauc(X, dx, 4 + dy, 330, rng(s), INK2, INK2);
    arauc(X, 0, 4, 330, rng(s), '#2d7a48', '#5fae55');
  }, { vivo: 'arbol', hoja: ['#2d7a48', '#4a9c4a'], caja: [-200, -400, 400, 420] });
  arbol('coihue', 'Coihue', 230, COIHUE, VERDE);
  arbol('arrayan', 'Arrayán', 190, ARRAYAN, ['#2a5a30', '#3f7f3b', '#5f9f45', '#8cc450'], { g: 18 });
  arbol('lenga', 'Lenga roja', 200, { c: '#8a5a45', sh: '#5b3a34', l: '#b07a58', m1: '#a8502f', m2: '#e08a3a', moss: 6 }, ['#8a2a2a', '#c2452a', '#e8763a', '#f6a94a']);
  arbol('manzano', 'Manzano', 150, COIHUE, ['#2d6a38', '#3f8a40', '#62ac48', '#92cc58'], { fruta: '#e8403a', r: 84 });
  arbol('cerezo', 'Cerezo en flor', 160, { c: '#7a4a4a', sh: '#4f2f38', l: '#a06a62', m1: '#d86a9a', m2: '#ffb8d2', moss: 4 }, ['#c2608a', '#e88ab0', '#ffb0cc', '#ffdce8'], { r: 88 });
  arbol('seco', 'Árbol triste', 200, { c: '#6a6078', sh: '#463f58', l: '#8a8098', m1: '#6a6078', m2: '#8a8098', moss: 0 }, ['#4a4460', '#5f5878', '#787090', '#948cac'], { r: 70, n: 3 });
  if (typeof tamarugo === 'function') pon('ar:tamarugo', 'Tamarugo', 'arboles', 80, 200, (X, R) => tamarugo(X, R, 0, 4, 250, ['#3f6a3a', '#5f8f45', '#86b05a', '#aece78']), { vivo: 'arbol', hoja: ['#7a9a48', '#a0b85a'], caja: [-280, -420, 560, 440] });
  pon('ar:palma', 'Palma chilena', 'arboles', 40, 300, (X, R) => { trunk(X, R, 0, 0, 240, 20, { c: '#a08058', sh: '#6f543c', l: '#c4a478', m1: '#a08058', m2: '#c4a478', moss: 0, ink: INK2, lw: 5 }); for (const [a, b, l] of [[-2.9, -.9, 130], [-.25, .9, 130], [-2.4, -.8, 150], [-.75, .8, 150], [-1.9, -.5, 140], [-1.2, .5, 140], [-1.57, .1, 130]]) fern(X, 0, -238, l, a, b, '#2d7a48', '#6ab04a', INK2) }, { vivo: 'arbol', hoja: ['#2d7a48', '#6ab04a'], caja: [-200, -420, 400, 440] });
  pon('ar:cactus', 'Cactus', 'arboles', 40, 170, X => B.cactus(X, 0, 4, 170, '#5a9a4a', '#33662f', 5), { vivo: 'planta', caja: [-90, -200, 180, 220] });
  pon('pl:arbusto', 'Arbusto', 'plantas', 80, 90, (X, R) => mass(X, 0, -34, 170, 84, R, VERDE, 27, INK2), { vivo: 'planta', hoja: ['#4a9c4a', '#74bb4e'], caja: [-130, -140, 260, 170] });
  pon('pl:arbustoflor', 'Arbusto con flores', 'plantas', 80, 90, (X, R) => { mass(X, 0, -34, 170, 84, R, VERDE, 27, INK2); for (let i = 0; i < 9; i++) copihue(X, -66 + i * 16, -84 + R() * 54, .34, INK2) }, { vivo: 'planta', hoja: ['#e8506a', '#74bb4e'], caja: [-130, -140, 260, 170] });
  pon('pl:helecho', 'Helecho', 'plantas', 70, 120, (X, R) => { for (const [a, b, l] of [[-2.6, -.9, 95], [-.5, .9, 95], [-2.05, -.9, 115], [-1.05, .9, 118], [-1.55, .4, 120]]) fern(X, 0, 6, l, a, b, '#1f6b45', '#4a9c4a', INK2) }, { vivo: 'planta', hoja: ['#1f6b45', '#4a9c4a'], caja: [-150, -170, 300, 190] });
  pon('pl:nalca', 'Nalca', 'plantas', 100, 190, (X, R) => { for (const [dx, dy, r, a] of [[-62, -96, 56, -2.3], [58, -108, 60, -.75], [-4, -150, 64, -1.5]]) { X.lineWidth = 11; X.strokeStyle = INK2; X.beginPath(); X.moveTo(0, 8); X.quadraticCurveTo(dx * .3, dy * .5, dx, dy); X.stroke(); X.lineWidth = 6; X.strokeStyle = '#8a4a3a'; X.stroke(); nalca(X, dx, dy, r, a, R, '#2f7a42', '#6ab04a', INK2) } }, { vivo: 'planta', caja: [-180, -260, 360, 280] });
  pon('pl:juncos', 'Juncos', 'plantas', 40, 150, (X, R) => B.reed(X, R, 0, 6, 140), { vivo: 'planta', caja: [-80, -210, 160, 230] });
  pon('pl:flor', 'Flor', 'plantas', 20, 60, X => B.flor(X, 0, 0, 1.6, '#ff7ab0', 34), { vivo: 'planta', caja: [-40, -100, 80, 110] });
  pon('pl:flores', 'Flores del desierto', 'plantas', 90, 60, (X, R) => { for (let i = 0; i < 9; i++) B.flor(X, -84 + i * 21, R() * 10 - 4, 1 + R() * .5, ['#ff7ab0', '#d85ac8', '#ffd24a', '#fff'][i % 4], 30 + R() * 16) }, { vivo: 'planta', caja: [-130, -110, 260, 130] });
  pon('ro:roca', 'Roca', 'rocas', 70, 80, X => B.rock(X, 0, 8, 74, '#a9b3ae', '#74807f', 5), { caja: [-110, -110, 220, 130] });
  pon('ro:rocas', 'Montón de rocas', 'rocas', 110, 90, X => { B.rock(X, -60, 6, 46, '#98a19c', '#6a746f', 5); B.rock(X, 58, 6, 52, '#a9b3ae', '#74807f', 5); B.rock(X, 0, 12, 70, '#b5beb9', '#7f8a88', 5) }, { caja: [-150, -110, 300, 130] });
  pon('ro:cristal', 'Cristales de hielo', 'rocas', 70, 150, X => { for (let i = 0; i < 4; i++) B.crystal(X, -50 + i * 32, 6, 80 + (i * 53) % 80, '#e2f4ff', '#9acbe8', '#fff', (i - 1.5) * .14) }, { caja: [-120, -210, 240, 230] });
  pon('ro:ambar', 'Cristales de ámbar', 'rocas', 70, 150, X => { for (let i = 0; i < 4; i++) B.crystal(X, -50 + i * 32, 6, 70 + (i * 53) % 80, '#ffd24a', '#d8821f', '#fff3b0', (i - 1.5) * .14) }, { caja: [-120, -210, 240, 230] });
  pon('ro:costillas', 'Costillas gigantes', 'rocas', 130, 190, X => B.rib(X, -100, 6, 180, '#f3e6c4', '#cbb58a'), { caja: [-190, -260, 460, 290] });
  pon('ro:moai', 'Moái', 'rocas', 60, 210, X => B.moai(X, 0, 4, 210, '#a9b3ae', '#74807f'), { caja: [-90, -240, 180, 260] });
  pon('ro:volcan', 'Volcán lejano', 'rocas', 200, 240, X => { if (typeof volcan === 'function') try { volcan(X, 0, 0, 220, '#8a6a7a', '#5b4458', '#fff') } catch (e) { } }, { caja: [-380, -330, 760, 350] });
  /* cielo */
  const nube = (X, col) => { X.fillStyle = col; X.beginPath(); for (const [x, y, r] of [[-60, 0, 34], [-22, -18, 44], [26, -14, 40], [62, 2, 30], [0, 8, 40]]) { X.moveTo(x + r, y); X.arc(x, y, r, 0, 7) } X.fill() };
  pon('ci:nube', 'Nube', 'cielo', 100, 80, X => { X.save(); X.translate(0, -30); nube(X, '#c8dcea'); X.translate(-3, -8); nube(X, '#fff'); X.restore() }, { caja: [-120, -120, 240, 140], aire: 1 });
  pon('ci:nubegris', 'Nube de lluvia', 'cielo', 100, 80, X => { X.save(); X.translate(0, -30); nube(X, '#5a6478'); X.translate(-3, -8); nube(X, '#8a94a8'); X.restore() }, { caja: [-120, -120, 240, 140], aire: 1 });
  pon('ci:sol', 'Sol', 'cielo', 80, 160, (X, R, t) => { X.save(); X.translate(0, -80); X.rotate(t * .3); X.fillStyle = '#ffb03a'; for (let i = 0; i < 12; i++) { X.rotate(Math.PI / 6); X.beginPath(); X.moveTo(-11, -58); X.lineTo(0, -88 - Math.sin(t * 3 + i) * 5); X.lineTo(11, -58); X.fill() } X.restore(); X.beginPath(); X.arc(0, -80, 54, 0, 7); X.fillStyle = '#ffd84a'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#d8821f'; X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(-17, -86, 5, 0, 7); X.arc(17, -86, 5, 0, 7); X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.beginPath(); X.arc(0, -78, 20, .4, 2.74); X.stroke() }, { quieto: 0, aire: 1 });
  pon('ci:luna', 'Luna', 'cielo', 80, 150, X => { X.beginPath(); X.arc(0, -76, 66, 0, 7); X.fillStyle = '#fff6d0'; X.fill(); X.fillStyle = '#e4d8a8'; for (const [x, y, r] of [[-24, -96, 15], [22, -64, 20], [4, -112, 8], [-18, -46, 10]]) { X.beginPath(); X.arc(x, y, r, 0, 7); X.fill() } }, { caja: [-80, -150, 160, 150], aire: 1 });
  pon('ci:estrella', 'Estrella', 'cielo', 30, 60, (X, R, t) => { const p = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2 + Math.sin(t * 2) * .1, r = i % 2 ? 13 : 30 + Math.sin(t * 5) * 2; p.push([Math.cos(a) * r, -30 + Math.sin(a) * r]) } const q = poly(...p); X.fillStyle = '#ffe95a'; X.fill(q); line(X, q, 4, INK) }, { quieto: 0, aire: 1 });
  pon('ci:meteorito', 'Meteorito', 'cielo', 50, 90, (X, R, t) => duo(X, 10, () => { c.save(); c.translate(0, -45); SHOT.meteorito({ r: 40, t, x: 0, z: 0, vx: -1, vy: 1, c: ['#a070ff', '#5a3a9a'] }); c.restore() }), { quieto: 0, aire: 1 });
  /* casas y construcciones */
  for (const [k, n, a, b] of [['roja', 'Casa roja', '#d8483a', '#8f2627'], ['azul', 'Casa azul', '#4a90d8', '#2a5a9a'], ['amarilla', 'Casa amarilla', '#f6bf3c', '#b9781f']]) pon('ca:casa' + k, n, 'casas', 100, 200, (X, R) => B.casa(X, R, 0, 0, a, b), { caja: [-170, -300, 340, 330] });
  pon('ca:carpa', 'Carpa', 'casas', 90, 150, X => B.tent(X, 0, 0, 1.15, '#d8483a', '#8f2627'), { caja: [-140, -200, 280, 220] });
  pon('ca:antorcha', 'Antorcha', 'casas', 20, 90, (X, R, t) => { X.save(); X.translate(0, 0); B.torch(X, 0, 0); X.restore(); brillo(X, 0, -58, 70 + Math.sin(t * 11) * 6, '#ffb84a', .5) }, { quieto: 0 });
  pon('ca:estandarte', 'Estandarte', 'casas', 30, 160, X => { X.lineWidth = 9; X.strokeStyle = INK2; X.beginPath(); X.moveTo(-34, 4); X.lineTo(-34, -190); X.stroke(); X.lineWidth = 5; X.strokeStyle = '#a97b4a'; X.stroke(); B.banner(X, 0, -184, 130, '#3b74d8', '#26489c') }, { vivo: 'planta', caja: [-60, -210, 120, 230] });
  pon('ca:pilar', 'Pilar', 'casas', 40, 260, X => B.pillar(X, 0, 6, 250, 64, '#f0c880', '#c0904a'), { caja: [-60, -270, 120, 290] });
  pon('ca:estante', 'Estante de libros', 'casas', 100, 210, (X, R) => B.libros(X, R, -95, 6, 190, 210), { caja: [-110, -220, 220, 240] });
  pon('ca:cuadro', 'Cuadro', 'casas', 45, 110, X => B.cuadro(X, 0, -54, '#b0a08a'), { caja: [-60, -120, 120, 130], aire: 1 });
  pon('ca:ventana', 'Ventana', 'casas', 60, 200, X => B.windowArc(X, 0, 0, 110, 190, '#4a9ad8', '#ffe3b0', '#7b5134'), { caja: [-90, -230, 180, 250] });
  pon('ca:engranaje', 'Engranaje', 'casas', 60, 120, (X, R, t) => { X.save(); X.translate(0, -60); X.rotate(t * .8); B.gear(X, 0, 0, 58, '#d8a03a', '#8a5a1a'); X.restore() }, { quieto: 0 });
  pon('ca:estaca', 'Cerco de estacas', 'casas', 60, 100, X => B.stake(X, -33, 0, 80), { caja: [-70, -130, 140, 150] });
  /* cosas del juego */
  const D = (ref, n, grupo, w, h, f, o) => pon(ref, n, grupo, w, h, (X, R, t, q) => duo(X, 12, () => f(t, q)), { caja: [-190, -330, 380, 350], ...o });
  for (const [k, n, dx, q] of [['radio', 'Radio de piedra', 118, 0], ['tele', 'Tele de piedra', 186, 0], ['paradero', 'Paradero', 120, 1], ['estufa', 'Estufa', 120, 0]])
    D('pr:' + k, n, 'cosas', 60, 130, t => { c.save(); c.translate(-dx, 0); PROP[k](t); c.restore() }, { quieto: q });
  D('pr:moai', 'Moái chico', 'cosas', 50, 190, () => PROP.moai(), {});
  D('pr:volantin', 'Volantín', 'cosas', 40, 60, t => { c.save(); c.translate(-150, 262); PROP.volantin(t); c.restore() }, { quieto: 0, aire: 1 });
  for (const [k, n] of Object.entries({ carpa: 'Carpa de circo', carreta: 'Carreta', cama: 'Cama', fogata: 'Fogata', torta: 'Torta gigante', bote: 'Bote', baul: 'Baúl', maquina: 'Máquina', antena: 'Antena', columna: 'Columna', trineo: 'Trineo', cuadro: 'Atril con cuadro', trono: 'Trono', queso: 'Queso gigante', paradero: 'Paradero de micro' }))
    if (TRASTE[k]) D('tr:' + k, n, 'muebles', 110, 150, () => TRASTE[k](), { quieto: k !== 'fogata', caja: [-220, -330, 440, 350] });
  for (const [k, n] of Object.entries({ raton: 'Ratón', reloj: 'Despertador', platano: 'Cáscara de plátano', peineta: 'Peineta', almohada: 'Almohada', ramo: 'Ramo de flores', parte: 'Parte de multa', balde: 'Balde de agua', cucaracha: 'Cucaracha', leche: 'Botella de leche', calcetin: 'Calcetín', taza: 'Taza', iman: 'Imán', timbre: 'Timbre', espejo: 'Espejo', aji: 'Ají', goma: 'Goma de borrar', pluma: 'Pluma' }))
    if (COSA[k]) D('co:' + k, n, 'cosas', 40, 70, t => COSA[k](Math.sin(t * 6)), { quieto: 0 });
  for (const [k, n] of Object.entries({ oro: 'Moneda', sopaipilla: 'Sopaipilla', empanada: 'Empanada', huevo: 'Huevo', fruta: 'Fruta', pocion: 'Mote con huesillo', bomba: 'Bomba', completo: 'Completo', llavecita: 'Llave dorada', ingre: 'Verduras', arco: 'Arco' }))
    if (ICO[k]) pon('ic:' + k, n, 'comida', 30, 56, X => icon(X, k, 0, -28, 2), { caja: [-70, -110, 140, 130] });
  const px = (ref, n, w, h, q, o = {}) => pon(ref, n, 'cosas', w, h, (X, R, t) => PROPX[q.k](X, { x: 0, z: 0, y: 0, f: 1, sh: 0, t, hp: 5, mx: 5, sw: 0, al: [], ...q }), { quieto: 0, sinSombra: 1, ...o });
  px('px:totem', 'Tótem', 46, 150, { k: 'totem', hp: 0 }); px('px:pinata', 'Piñata', 90, 200, { k: 'pinata' }); px('px:cofrex', 'Cofre mágico', 80, 120, { k: 'cofrex' }); px('px:jaula', 'Jaula', 95, 190, { k: 'jaula' });
  px('px:farol', 'Farol', 30, 160, { k: 'farol', on: 1 }); px('px:bandera', 'Bandera de Chile', 50, 140, { k: 'bandera', t0: -9 });
  pon('px:cofre', 'Cofre', 'cosas', 54, 84, X => drawProp(X, { k: 'cofre', x: 0, z: 0 }), { quieto: 0, sinSombra: 1 });
  pon('px:letrero', 'Letrero', 'cosas', 110, 146, (X, R, t, o) => duo(X, 12, () => sign(o && o.texto || 'Bienvenidos')), { quieto: 0, texto: 1 });
  for (const k in WEAPONS) pon('ar_:' + k, WEAPONS[k].n, 'armas', 60, 60, X => { X.save(); X.translate(-20, -20); X.rotate(-.35); weapIcon(X, k, 20, 0, .62); X.restore() }, { caja: [-120, -120, 240, 170] });
  ED.COSAS = O;
  ED.GRUPOS_NATURA = { arboles: 'Árboles', plantas: 'Plantas', rocas: 'Rocas y cristales', cielo: 'Cielo' };
  ED.GRUPOS_COSA = { cosas: 'Cosas', muebles: 'Muebles y vehículos', casas: 'Casas y castillos', comida: 'Comida y tesoros', armas: 'Espadas y graciosas' };

  /* ---------- sonidos y música ---------- */
  ED.CANCIONES = { menu: 'Alegre', cueca: 'Cueca', cumbia: 'Cumbia', andino: 'Andina', sirilla: 'Sirilla chilota', playa: 'Playa', misterio: 'Misterio', hielo: 'Frío y dulce', batalla: 'Acción', jefe: 'Peligro', tormenta: 'Tormenta', final: 'Gran final' };
  ED.SONIDOS = {
    voces: ['Voces y risas', { risa: 'Risa', yupi: '¡Yupi!', ooh: '¡Ooh!', auch: '¡Auch!', grito: 'Grito', roar: 'Rugido', yawn: 'Bostezo', eructo: 'Eructo', peo: 'Peo', quejido: 'Quejido', talk: 'Bla bla', aplauso: 'Aplausos' }],
    animales: ['Animales', { ladrido: 'Ladrido', miau: 'Miau', cacareo: 'Gallina', balido: 'Oveja' }],
    golpes: ['Golpes', { hit: 'Golpe', hit2: 'Golpe fuerte', swing: 'Espadazo', swing2: 'Espadazo grande', block: 'Escudo', boom: 'Explosión', vidrio: 'Vidrio roto', madera: 'Madera rota', jaula: 'Metal', gong: 'Gong' }],
    ambiente: ['Ambiente', { trueno: 'Trueno', lejos: 'Trueno lejano', splash: 'Chapuzón', plop: 'Gota', fire: 'Fuego', ice: 'Hielo', paso: 'Paso', pagina: 'Página', dig: 'Excavar' }],
    magia: ['Magia y juego', { magic: 'Magia', zap: 'Rayo', lvl: '¡Logro!', item: 'Premio', coin: 'Moneda', monedas: 'Muchas monedas', resorte: 'Resorte', jump: 'Salto', land: 'Caída', drop: 'Bajada', bow: 'Flecha', win: 'Victoria', die: 'Derrota', ok: 'Botón', no: 'Error' }],
  };

  /* busca el dibujo de un personaje; los propios viven en el proyecto */
  ED.personaje = (ref, doc) => {
    if (ref === 'c:_p' && ED.prueba) return { ref, n: ED.prueba.nombre, look: ED.prueba.look, esc: ED.prueba.esc || .72, grupo: 'mios', piezas: ED.prueba.piezas };
    if (ref.startsWith('g:')) { const q = ED.coleccion.get(ref.slice(2)); if (q) return { ref, n: q.nombre, look: q.look, esc: q.esc || .72, grupo: 'mios', piezas: q.piezas } }
    if (ref.startsWith('c:')) { const q = doc && doc.elenco && doc.elenco[ref.slice(2)]; return q ? { ref, n: q.nombre, look: q.look, esc: q.esc || .72, grupo: 'mios', piezas: q.piezas } : P['h:chile'] }
    return P[ref] || P['h:chile'];
  };
  ED.nombreDe = (o, doc) => o.nombre || (o.tipo === 'actor' ? ED.personaje(o.ref, doc).n : (A[o.ref] || O[o.ref] || {}).n) || 'Objeto';
})();
