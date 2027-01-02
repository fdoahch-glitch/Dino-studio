'use strict';
/* Crea los videos con FFmpeg, que corre como un programa aparte. Recibe los cuadros ya dibujados y elige la tarjeta de video que funcione. */
const fs = require('fs'), fsp = fs.promises, path = require('path'), { spawn } = require('child_process');
const FF = process.env.DINO_FFMPEG || [path.join(process.resourcesPath || '', 'ffmpeg', 'ffmpeg.exe'), path.join(process.resourcesPath || '', 'ffmpeg', 'ffmpeg')].find(f => fs.existsSync(f)) || 'ffmpeg';
const NOMBRE = { nvenc: 'la tarjeta NVIDIA', amf: 'la tarjeta AMD', qsv: 'la tarjeta Intel', mf: 'el codificador de Windows', cpu: 'el procesador' };
/* qué codificador usa cada motor y con qué calidad. n: 0 la mejor, 1 buena, 2 liviana */
const CODIFICA = {
  h264: {
    nvenc: n => ['h264_nvenc', '-preset', 'p5', '-tune', 'hq', '-rc', 'vbr', '-cq', [17, 21, 26][n], '-b:v', '0', '-profile:v', 'high', '-spatial-aq', '1', '-bf', '2'],
    amf: n => ['h264_amf', '-usage', 'transcoding', '-quality', 'quality', '-rc', 'cqp', '-qp_i', [16, 20, 25][n], '-qp_p', [18, 22, 27][n], '-qp_b', [20, 24, 29][n], '-profile:v', 'high'],
    qsv: n => ['h264_qsv', '-preset', 'slow', '-global_quality', [17, 21, 26][n], '-profile:v', 'high'],
    mf: (n, b) => ['h264_mf', '-hw_encoding', '1', '-rate_control', 'u_vbr', '-b:v', Math.round(b * [1.5, 1, .6][n])],
    cpu: n => ['libx264', '-preset', 'medium', '-crf', [16, 20, 25][n], '-profile:v', 'high', '-tune', 'animation'],
  },
  hevc: {
    nvenc: n => ['hevc_nvenc', '-preset', 'p5', '-tune', 'hq', '-rc', 'vbr', '-cq', [19, 23, 28][n], '-b:v', '0', '-tag:v', 'hvc1'],
    amf: n => ['hevc_amf', '-usage', 'transcoding', '-quality', 'quality', '-rc', 'cqp', '-qp_i', [18, 22, 27][n], '-qp_p', [20, 24, 29][n], '-tag:v', 'hvc1'],
    qsv: n => ['hevc_qsv', '-preset', 'slow', '-global_quality', [19, 23, 28][n], '-tag:v', 'hvc1'],
    mf: (n, b) => ['hevc_mf', '-hw_encoding', '1', '-rate_control', 'u_vbr', '-b:v', Math.round(b * [1.1, .7, .45][n]), '-tag:v', 'hvc1'],
    cpu: n => ['libx265', '-preset', 'fast', '-crf', [18, 22, 27][n], '-tag:v', 'hvc1', '-x265-params', 'log-level=error'],
  },
  av1: {
    nvenc: n => ['av1_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', [24, 30, 37][n], '-b:v', '0'],
    amf: n => ['av1_amf', '-usage', 'transcoding', '-quality', 'quality', '-rc', 'cqp', '-qp_i', [60, 85, 120][n], '-qp_p', [70, 95, 130][n]],
    qsv: n => ['av1_qsv', '-preset', 'slow', '-global_quality', [24, 30, 37][n]],
    cpu: n => ['libaom-av1', '-cpu-used', '7', '-row-mt', '1', '-tiles', '2x2', '-b:v', '0', '-crf', [22, 28, 36][n]],
  },
  prores: { cpu: n => ['prores_ks', '-profile:v', [3, 2, 1][n], '-vendor', 'apl0', '-pix_fmt', 'yuv422p10le'] },
  vp9: { cpu: n => ['libvpx-vp9', '-b:v', '0', '-crf', [24, 30, 37][n], '-deadline', 'good', '-cpu-used', '4', '-row-mt', '1'] },
};
const ORDEN = ['nvenc', 'amf', 'qsv', 'mf', 'cpu'];
const corre = (args, ms = 20000) => new Promise(ok => { let e = ''; const p = spawn(FF, args.map(String), { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] }), t = setTimeout(() => p.kill(), ms); p.stderr.on('data', d => { e = (e + d).slice(-4000) }); p.on('error', x => { clearTimeout(t); ok({ c: -1, e: x.message }) }); p.on('close', c => { clearTimeout(t); ok({ c, e }) }) });
const formato = (m, cod) => cod === 'prores' ? 'yuv422p10le' : m === 'cpu' ? 'yuv420p' : 'nv12';
const color = (m, cod) => ['-vf', `scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=${formato(m, cod)}`, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];

module.exports = ({ alCrear = () => { }, temporal }) => {
  let pistas = null, pr = null, A = null; const WAV = path.join(temporal, 'sonido.f32');
  const bits = (w, a, fps) => w * a * fps * .11, prueba = (cod, m, w, a, fps) => corre(['-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', `testsrc2=s=${w}x${a}:r=${fps}`, '-frames:v', 8, ...color(m, cod), '-c:v', ...CODIFICA[cod][m](1, bits(w, a, fps)), '-f', 'null', '-'], 25000).then(r => r.c === 0);
  const V = {
    /* prueba de verdad cada codificador con un video chico */
    revisa() { return pr = pr || (async () => { const r = {}, T = []; for (const cod of ['h264', 'hevc', 'av1']) { r[cod] = []; for (const m of ORDEN) if (CODIFICA[cod][m]) T.push([cod, m]) } const uno = async () => { for (let q; (q = T.shift());) if (await prueba(q[0], q[1], 640, 360, 30)) r[q[0]].push(q[1]) }; await Promise.all([uno(), uno(), uno()]); for (const k in r) r[k].sort((a, b) => ORDEN.indexOf(a) - ORDEN.indexOf(b)); r.prores = r.vp9 = ['cpu']; return r })() },
    async prepara() { await V.cancela(); await fsp.mkdir(temporal, { recursive: true }); pistas = await fsp.open(WAV, 'w'); alCrear(true) },
    async sonido(d) { await pistas.write(Buffer.from(d.buffer, d.byteOffset, d.byteLength)) },
    async wav(ruta) { await pistas.close(); pistas = null; try { const r = await corre(['-y', '-hide_banner', '-loglevel', 'error', '-f', 'f32le', '-ar', 48000, '-ac', 2, '-i', WAV, '-c:a', 'pcm_s24le', ruta], 6e5); if (r.c) throw Error(r.e || 'No se pudo guardar') } finally { await V.limpia() } },
    async empieza({ w, a, fps, cod, motor, cal, ruta, titulo }) {
      if (pistas) { await pistas.close(); pistas = null } const n = ['alta', 'buena', 'liviana'].indexOf(cal), C = CODIFICA[cod]; if (!C || n < 0) throw Error('Formato desconocido');
      /* se prueba con el tamaño real: no todas las tarjetas aceptan 4K vertical o 60 cuadros */
      let m = 'cpu'; if (C.nvenc) { const hay = (await V.revisa())[cod], L = motor === 'auto' ? hay : hay.includes(motor) ? [motor, 'cpu'] : ['cpu']; for (const k of L) if (k === 'cpu' || await prueba(cod, k, w, a, fps)) { m = k; break } }
      const tmp = ruta.replace(/(\.\w+)$/, '.a medias$1'), web = cod === 'vp9', son = web ? ['-c:a', 'libopus', '-b:a', '192k'] : cod === 'prores' ? ['-c:a', 'pcm_s16le'] : ['-c:a', 'aac', '-b:a', '320k'];
      const args = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${a}`, '-r', fps, '-i', 'pipe:0', '-f', 'f32le', '-ar', 48000, '-ac', 2, '-i', WAV, '-map', '0:v', '-map', '1:a', ...color(m, cod), '-c:v', ...C[m](n, bits(w, a, fps)), ...(cod === 'prores' ? [] : ['-g', fps * 2]), ...son, '-shortest', '-metadata', 'title=' + String(titulo || '').slice(0, 120), ...(web ? [] : ['-movflags', '+faststart']), tmp];
      const p = spawn(FF, args.map(String), { windowsHide: true, stdio: ['pipe', 'ignore', 'pipe'] }); A = { p, e: '', ruta, tmp, n: 0, fin: null, mal: null }; const yo = A; p.stderr.on('data', d => { yo.e = (yo.e + d).slice(-4000) }); p.stdin.on('error', () => { }); yo.fin = new Promise(ok => { p.on('error', e => { yo.mal = e.message; ok(-1) }); p.on('close', c => { yo.cerrado = true; ok(c) }) }); return NOMBRE[m];
    },
    cuadro(d) { const q = A; return new Promise((ok, mal) => { if (!q) return mal(Error('cancelado')); const falla = () => mal(Error('El codificador se detuvo.\n' + (q.mal || q.e || 'Sin detalle'))); if (q.cerrado || q.mal) return falla(); q.n++; const b = Buffer.from(d.buffer, d.byteOffset, d.byteLength); let listo = 0; q.p.stdin.write(b, e => { if (listo++) return; e ? q.fin.then(falla) : ok() }) }) },
    async termina() { const q = A; q.p.stdin.end(); const c = await q.fin; if (c !== 0) { const e = Error('El codificador no pudo cerrar el video.\n' + (q.mal || q.e)); throw e } await fsp.rm(q.ruta, { force: true }); await fsp.rename(q.tmp, q.ruta); A = null; await V.limpia() },
    async cancela() { const q = A; A = null; if (q) { q.p.kill(); await Promise.race([q.fin, new Promise(r => setTimeout(r, 3000))]); await fsp.rm(q.tmp, { force: true }).catch(() => { }) } await V.limpia() },
    async limpia() { if (pistas) { await pistas.close().catch(() => { }); pistas = null } await fsp.rm(temporal, { recursive: true, force: true }).catch(() => { }); alCrear(false) },
  };
  return V;
};
module.exports.CODIFICA = CODIFICA;
