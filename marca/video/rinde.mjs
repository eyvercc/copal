// Render por tramos en paralelo: node rinde.mjs es salida.mp4 [fps] [procesos] [desde hasta]
import { spawn, spawnSync } from 'node:child_process'; import { once } from 'node:events'; import { mkdtempSync, writeFileSync } from 'node:fs'; import { homedir, tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url'
const { abrir } = await import(pathToFileURL(join(homedir(), '.claude/skills/videos/navegador.mjs')).href)
const [lang, out, fps = 60, n = 5, a = 0, z = 25] = process.argv.slice(2).map((v, i) => i > 1 ? Number(v) : v), dir = mkdtempSync(join(tmpdir(), 'rinde-')), I = Math.round(a * fps), F = Math.round(z * fps), paso = Math.ceil((F - I) / n)
const V = 'scale=in_range=pc:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int+bicubic,format=yuv420p,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709'
const partes = await Promise.all(Array.from({ length: n }, async (_, k) => {
  const f = join(dir, k + '.mp4'), b = await abrir({ ancho: 1920, alto: 1080 }); await b.ir(`${pathToFileURL(resolve('pelicula.html'))}?lang=${lang}`); await b.evaluar('window.listo')
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-threads', '2', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-vf', V, '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', f], { stdio: ['pipe', 'inherit', 'inherit'] }), fin = once(ff, 'close')
  for (let i = I + k * paso; i < Math.min(F, I + (k + 1) * paso); i++) { await b.evaluar(`window.render(${i / fps})`); if (!ff.stdin.write(await b.foto('jpeg', 95))) await once(ff.stdin, 'drain') }
  ff.stdin.end(); const c = (await fin)[0]; if (b.errores.length || c) throw new Error('tramo ' + k + ': ' + c + ' ' + b.errores.join('\n')); await b.cerrar(); return f
}))
writeFileSync(join(dir, 'l.txt'), partes.map((p) => `file '${p}'`).join('\n')); const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(dir, 'l.txt'), '-c', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' }); console.log(r.status ? 'fallo al unir' : 'ok ' + out); process.exit(r.status)
