/* Ayuda para las pruebas: levanta un servidor local y abre el estudio en Chromium. */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const RAIZ = path.join(__dirname, '..');
const TIPOS = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', wasm: 'application/wasm', png: 'image/png', jpg: 'image/jpeg', wav: 'audio/wav' };
exports.servidor = () => new Promise(ok => {
  const s = http.createServer((q, r) => {
    const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html'));
    if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() }
    r.writeHead(200, { 'content-type': TIPOS[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(f).pipe(r);
  }).listen(0, '127.0.0.1', () => ok({ url: 'http://127.0.0.1:' + s.address().port + '/', cierra: () => s.close() }));
});
exports.abre = async (o = {}) => {
  const s = await exports.servidor();
  const n = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', ...(o.args || [])] });
  const c = await n.newContext({ viewport: o.viewport || { width: 1440, height: 860 }, deviceScaleFactor: o.dsf || 1, permissions: o.permisos || [] });
  const p = await c.newPage(), fallas = [];
  p.on('pageerror', e => fallas.push(e.message + '\n' + (e.stack || '').split('\n').slice(1, 4).join('\n')));
  p.on('console', m => { if (m.type() === 'error') fallas.push('consola: ' + m.text()) });
  await p.goto(s.url + (o.ruta || ''));
  return { p, n, c, fallas, cierra: async () => { await n.close(); s.cierra() } };
};
