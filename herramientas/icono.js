/* Dibuja el icono del programa con el motor y arma pc/icono.ico. Uso: node herramientas/icono.js */
const fs = require('fs'), path = require('path'), { abre } = require('../tests/ojo.js');
(async () => {
  const a = await abre(); await a.p.waitForFunction(() => typeof ED !== 'undefined' && ED.listo);
  const L = await a.p.evaluate(() => [16, 24, 32, 48, 64, 128, 256].map(n => {
    const c = document.createElement('canvas'); c.width = c.height = n; const X = c.getContext('2d'), k = n / 256; X.scale(k, k); X.lineJoin = 'round'; X.imageSmoothingQuality = 'high';
    const caja = (x, y, w, a, r) => { X.beginPath(); X.roundRect(x, y, w, a, r) };
    caja(8, 8, 240, 240, 54); X.fillStyle = '#ffb52e'; X.fill(); X.save(); X.clip(); X.fillStyle = '#ffcf5c'; X.beginPath(); X.arc(70, 40, 150, 0, 7); X.fill(); X.save(); X.translate(104, 356); X.scale(1.32, 1.32); rig(X, { ...SK.verde, head: 'chile', wear: 'none', tail: 'none', eye: 'kid', nino: 1 }, pose({ an: 0, jaw: 20 }), 40); X.restore();
    X.save(); X.translate(0, 196); X.fillStyle = '#241a33'; X.fillRect(0, 0, 256, 70); X.fillStyle = '#fff6e3'; for (let i = -1; i < 6; i++) { X.beginPath(); X.moveTo(i * 54, 0); X.lineTo(i * 54 + 27, 0); X.lineTo(i * 54 + 5, 30); X.lineTo(i * 54 - 22, 30); X.fill() } X.restore(); X.restore();
    caja(8, 8, 240, 240, 54); X.lineWidth = 12; X.strokeStyle = '#241a33'; X.stroke(); return c.toDataURL('image/png').split(',')[1];
  })); await a.cierra();
  const P = L.map(s => Buffer.from(s, 'base64')), T = [16, 24, 32, 48, 64, 128, 256], cab = Buffer.alloc(6 + 16 * P.length); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(P.length, 4); let o = cab.length;
  P.forEach((b, i) => { const q = 6 + i * 16; cab[q] = cab[q + 1] = T[i] % 256; cab.writeUInt16LE(1, q + 4); cab.writeUInt16LE(32, q + 6); cab.writeUInt32LE(b.length, q + 8); cab.writeUInt32LE(o, q + 12); o += b.length });
  fs.writeFileSync(path.join(__dirname, '../pc/icono.ico'), Buffer.concat([cab, ...P])); fs.writeFileSync(path.join(__dirname, '../pc/icono.png'), P[6]);
})();
