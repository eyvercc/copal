// Genera docs/imagenes/ (portada, pantallas, paleta y anuncios), docs/assets/og.png, tienda/ y marca/manual/copal-guia.pdf con las capturas reales de docs/fuente/capturas/.
// Uso: PLAYWRIGHT_DIR=<carpeta con playwright> node docs/fuente/generar.mjs [filtro]   (la letra china se pide a Google Fonts)
import { writeFile, rm, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const AQUI = dirname(fileURLToPath(import.meta.url)), DOCS = join(AQUI, '..'), RAIZ = join(DOCS, '..')
const { chromium } = createRequire(process.env.PLAYWRIGHT_DIR.replace(/[\\/]?$/, '/') + 'x.js')('playwright')
const filtro = process.argv[2] || ''
const RESINA = '#F5B21A', TINTA = '#0E1110', GRIS = '#5B6461', BRUMA = '#F3F5F4'

const T = {
  es: { h: ['Quédate con', 'el original.'], sub: 'Las fotos, los GIF y los vídeos de cualquier página, en su mejor calidad.', pie: 'Extensión de Chrome. Gratis, sin cuenta y sin anuncios.',
    casos: [['La página entera', 'Baja sola y guarda el lote en un ZIP.'], ['Lo más visto, primero', 'Ordena por vistas, likes, fecha o duración.'], ['Lo que está abierto', 'La foto o el vídeo que miras sale primero.']],
    pal: ['Resina', 'Tinta', 'Ámbar hondo', 'Gris', 'Línea', 'Bruma', 'Blanco'] },
  en: { h: ['Keep the', 'original.'], sub: 'The photos, GIFs and videos on any page, in their best quality.', pie: 'Chrome extension. Free, no account, no ads.',
    casos: [['The whole page', 'It scrolls for you and saves the lot in one ZIP.'], ['Most viewed first', 'Sort by views, likes, date or length.'], ['What is open', 'The photo or video in front of you comes first.']],
    pal: ['Resin', 'Ink', 'Deep amber', 'Grey', 'Line', 'Mist', 'White'] },
  zh: { h: ['留住', '原件。'], sub: '任何网页上的照片、GIF 和视频，以最佳画质保存。', pie: 'Chrome 扩展。免费，无需账号，没有广告。',
    casos: [['整个页面', '自动滚动，把整批文件存成一个 ZIP。'], ['播放最多的在前', '按播放量、点赞、日期或时长排序。'], ['正在打开的内容', '眼前的照片或视频排在最前。']],
    pal: ['树脂', '墨', '深琥珀', '灰', '线', '雾', '白'] },
}
const COLORES = [[RESINA, TINTA, 3], [TINTA, '#F4F6F5', 2], ['#855400', '#FFF', 1], [GRIS, '#FFF', 1], ['#E3E7E5', TINTA, 1], [BRUMA, TINTA, 1], ['#FFFFFF', TINTA, 1]]
const CSS = `@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=block");
@font-face{font-family:"Instrument Sans";src:url(../../fonts/instrument-sans.woff2);font-weight:400 700}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:100%;height:100%;overflow:hidden}
body{position:relative;background:#fff;color:${TINTA};font:400 32px/1.4 "Instrument Sans","Noto Sans SC",sans-serif;word-spacing:.05em;-webkit-font-smoothing:antialiased}
h1,h2{font-weight:600;letter-spacing:-.05em;line-height:1}:lang(zh) h1,:lang(zh) h2{letter-spacing:0;line-height:1.14}
.a{position:absolute}.p{position:absolute;overflow:hidden;box-shadow:0 0 0 1px rgb(14 17 16/.08),0 50px 100px -10px rgb(14 17 16/.4)}.p img{display:block;width:100%}`
const pagina = (l, css, cuerpo) => `<!doctype html><html lang="${l}"><meta charset="utf-8"><style>${CSS}${css}</style><body>${cuerpo}</body></html>`
// Sobre resina el punto no se vería: ahí va a una tinta.
const logo = (alto, cual = 'copal') => `<img src="../../marca/logo/${cual}.svg" style="height:${alto}px;display:block" alt="">`
const panel = (n, x, y, w) => `<div class="p" style="left:${x}px;top:${y}px;width:${w}px;border-radius:${w * .05}px"><img src="capturas/${n}.webp"></div>`
// El símbolo enorme es el único decorado: la C que guarda.
const ce = (x, y, w, c) => `<svg class="a" style="left:${x}px;top:${y}px;width:${w}px" viewBox="0 0 100 100"><path fill="${c}" d="M34 0H72A24 24 0 0 1 96 24H42A18 18 0 0 0 24 42V58A18 18 0 0 0 42 76H96A24 24 0 0 1 72 100H34A34 34 0 0 1 0 66V34A34 34 0 0 1 34 0Z"/></svg>`

const portada = (l) => pagina(l, `h1{font-size:${l === 'zh' ? 190 : 176}px;white-space:nowrap}`, `<div class="a" style="left:1240px;top:0;right:0;bottom:0;background:${RESINA};overflow:hidden">${ce(-130, -60, 1500, '#FFC23D')}</div>
${panel('orden-panel', 1320, 250, 460)}${panel('youtube-panel', 1840, 110, 480)}
<div class="a" style="left:110px;top:110px">${logo(96)}</div><div class="a" style="left:110px;bottom:110px;width:1080px"><h1>${T[l].h.join('<br>')}</h1><p style="margin-top:48px;font-size:42px;max-width:900px">${T[l].sub}</p><p style="margin-top:32px;font-size:30px;color:${GRIS}">${T[l].pie}</p></div>`)
const pantallas = (l) => pagina(l, 'h2{font-size:58px;margin-bottom:16px}', T[l].casos.map(([h, p], i) => `<div class="a" style="left:${60 + i * 770}px;top:60px;width:740px;height:1120px;border-radius:44px;overflow:hidden;background:${[BRUMA, RESINA, BRUMA][i]}"><div style="padding:56px 56px 0"><h2>${h}</h2><p style="font-size:30px">${p}</p></div>${panel(['lote-panel', 'orden-panel', 'wikipedia-panel'][i], 120, 320, 500)}</div>`).join(''))
const paleta = (l) => pagina(l, 'body{display:flex}.k{display:flex;flex-direction:column;justify-content:flex-end;padding:26px 22px}.k b{font-size:27px;font-weight:600;letter-spacing:-.02em;white-space:nowrap}.k span{font-size:20px}', COLORES.map(([c, f, n], i) => `<div class="k" style="flex:${n};background:${c};color:${f}"><b>${T[l].pal[i]}</b><span>${c}</span></div>`).join(''))
const anuncio = (w, h, t) => pagina('es', `body{background:${RESINA}}h1{font-size:${t}px;margin:56px 0 28px}`, `${ce(w * .1, h * .3, w * 1.5, '#FFC23D')}${panel('youtube-panel', w * .3, h * .56, w * .62)}<div class="a" style="left:72px;top:72px">${logo(72, 'una-tinta')}<h1>${T.es.h.join('<br>')}</h1><p style="font-size:34px;max-width:${w - 200}px">${T.es.sub}</p></div>`)
const og = (l, w = 1200, h = 630) => pagina(l, 'h1{font-size:104px;margin:44px 0 24px;white-space:nowrap}', `<div class="a" style="left:${w * .62}px;top:0;right:0;bottom:0;background:${RESINA};overflow:hidden">${ce(-60, -40, 760, '#FFC23D')}</div>${panel('youtube-panel', w * .7, 56, 310)}<div class="a" style="left:64px;top:76px">${logo(58)}<h1>${T[l].h.join('<br>')}</h1><p style="font-size:29px;max-width:600px">${T[l].sub}</p></div>`)
// La tienda no admite YouTube: solo capturas de Wikimedia y Wikipedia.
const promo = pagina('es', '', `<div class="a" style="inset:0;background:${RESINA}">${ce(170, -40, 380, '#FFC23D')}</div><div class="a" style="left:36px;top:92px">${logo(70, 'una-tinta')}<p style="margin-top:12px;font-size:23px;font-weight:600">${T.es.h.join(' ')}</p></div>`)
const ficha = (i) => pagina('es', 'h2{font-size:70px;margin:40px 0 18px}', `<div class="a" style="left:700px;top:0;right:0;bottom:0;background:${RESINA}"></div>${panel(['wikipedia-panel', 'lote-panel', 'lote-listo'][i], 790, 60, 400)}<div class="a" style="left:72px;top:72px;width:580px">${logo(50)}<h2 style="margin-top:150px">${[T.es.casos[2], T.es.casos[0], ['Listo en un ZIP', '']][i][0]}</h2><p>${[T.es.casos[2], T.es.casos[0], ['', 'Diez originales, con su nombre, en Descargas.']][i][1]}</p></div>`)

// Guía de marca: hojas de 1600 × 900
const hoja = (t, cuerpo, fondo = '#fff', color = TINTA) => `<section style="position:relative;width:1600px;height:900px;overflow:hidden;background:${fondo};color:${color};break-after:page"><h2 class="a" style="left:90px;top:80px;font-size:30px;letter-spacing:-.02em">${t}</h2>${cuerpo}</section>`
const guia = pagina('es', 'html,body{height:auto;overflow:visible}@page{size:1600px 900px;margin:0}body{-webkit-print-color-adjust:exact}li{margin:0 0 14px 1em}', [
  hoja('', `${ce(560, -160, 1400, '#FFC23D')}<div class="a" style="left:90px;top:330px">${logo(180, 'una-tinta')}<p style="margin-top:36px;font-size:40px">Guía de marca</p></div>`, RESINA),
  hoja('La idea', `<h1 class="a" style="left:90px;top:300px;font-size:120px">La resina guarda<br>lo que atrapa.</h1><p class="a" style="left:90px;top:600px;width:1000px">El copal es una resina que conserva intacto lo que queda dentro. La extensión hace lo mismo con lo que ves: guarda el original, no la copia reducida.</p>`),
  hoja('Símbolo', `${ce(120, 220, 480, TINTA)}<div class="a" style="left:${120 + 480 * .46}px;top:${220 + 480 * .34}px;width:${480 * .32}px;aspect-ratio:1;border-radius:50%;background:${RESINA}"></div><ul class="a" style="left:800px;top:260px;width:680px"><li>Una C abierta y, dentro, lo que se queda.</li><li>El punto es el mismo que marca cada archivo elegido en el panel.</li><li>Alrededor, un margen igual al grosor de la C.</li><li>Mínimo: 16 px el icono, 60 px de ancho el logotipo.</li><li>No se gira, no se cierra la C ni se saca el punto.</li></ul>`),
  hoja('Versiones', `<div class="a" style="left:90px;top:200px;width:690px;height:270px;background:${BRUMA};display:grid;place-items:center">${logo(110)}</div><div class="a" style="left:810px;top:200px;width:690px;height:270px;background:${TINTA};display:grid;place-items:center">${logo(110, 'copal-oscuro')}</div><div class="a" style="left:90px;top:500px;width:690px;height:270px;background:${RESINA};display:grid;place-items:center">${logo(110, 'una-tinta')}</div><div class="a" style="left:810px;top:500px;width:690px;height:270px;background:${BRUMA};display:flex;align-items:center;justify-content:center;gap:40px">${[128, 64, 32, 16].map((n) => `<img src="../../iconos/copal.svg" width="${n}">`).join('')}</div>`),
  hoja('Color', `<div class="a" style="left:90px;top:200px;right:90px;height:400px;display:flex">${COLORES.map(([c, f, n], i) => `<div style="flex:${n};background:${c};color:${f};padding:20px;display:flex;flex-direction:column;justify-content:flex-end;box-shadow:inset 0 0 0 1px rgb(14 17 16/.08)"><b style="font-size:20px">${T.es.pal[i]}</b><span style="font-size:17px">${c}</span></div>`).join('')}</div><p class="a" style="left:90px;top:650px;width:1300px;font-size:28px">Un solo acento por pantalla: la resina, siempre con tinta encima. Como texto sobre claro se usa el ámbar hondo.</p>`),
  hoja('Letra', `<h1 class="a" style="left:90px;top:230px;font-size:180px;white-space:nowrap">Instrument Sans</h1><p class="a" style="left:90px;top:530px;font-size:56px;font-weight:600;letter-spacing:-.03em">Titulares en 600, muy juntos.</p><p class="a" style="left:90px;top:620px;width:1000px">Texto en 400, con interlínea de 1,45. Las cifras que cambian, tabulares. Licencia SIL OFL.</p>`),
  hoja('En uso', `${panel('youtube-panel', 480, 90, 420)}${panel('lote-panel', 960, 90, 420)}`, RESINA),
].join(''))

const PIEZAS = [
  ...['en', 'es', 'zh'].flatMap((l) => [[`docs/imagenes/portada-${l}.png`, 2400, 1200, portada(l)], [`docs/imagenes/pantallas-${l}.png`, 2400, 1240, pantallas(l)], [`docs/imagenes/paleta-${l}.png`, 1520, 220, paleta(l)]]),
  ['docs/imagenes/anuncios/cuadrado-1080.png', 1080, 1080, anuncio(1080, 1080, 118)], ['docs/imagenes/anuncios/vertical-1080x1350.png', 1080, 1350, anuncio(1080, 1350, 136)], ['docs/imagenes/anuncios/historia-1080x1920.png', 1080, 1920, anuncio(1080, 1920, 150)],
  ['docs/assets/og.png', 1200, 630, og('en')], ['tienda/promo-440x280.png', 440, 280, promo],
  ...[0, 1, 2].map((i) => [`tienda/capturas/${i + 1}.png`, 1280, 800, ficha(i)]),
]
const b = await chromium.launch(), p = await b.newPage(), tmp = join(AQUI, '_tmp.html')
const abrir = async (html) => { await writeFile(tmp, html); await p.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready) }
try {
  for (const [salida, w, h, html] of PIEZAS.filter(([s]) => s.includes(filtro))) {
    await p.setViewportSize({ width: w, height: h }); await abrir(html)
    await mkdir(dirname(join(RAIZ, salida)), { recursive: true })
    await p.screenshot({ path: join(RAIZ, salida) })
  }
  if ('guia'.includes(filtro)) { await abrir(guia); await p.pdf({ path: join(RAIZ, 'marca/manual/copal-guia.pdf'), width: '1600px', height: '900px', printBackground: true }) }
} finally { await b.close(); await rm(tmp, { force: true }) }
