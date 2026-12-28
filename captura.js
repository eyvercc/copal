// Fotografía una página entera: la baja por tramos, captura cada uno y los une. Lo usan el panel y sitio.html.
var CAPTURA = (() => {
  const RITMO = 520 // Chrome admite dos capturas por segundo
  const ALTO_MAX = 30000 // más alta, sale en varias piezas: un lienzo mayor no cabe en la memoria de muchos equipos
  const pausa = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms))) // un negativo enorme se recorta a 32 bits y podría esperar días
  const enPagina = async (tabId, func, ...args) => (await chrome.scripting.executeScript({ target: { tabId }, func, args }))[0]?.result

  // ── Dentro de la página ──
  async function preparar() {
    await COSECHA.parar() // «Cargar más» en marcha movería la página durante la captura
    const caja = COSECHA.caja(), doc = caja === (document.scrollingElement || document.documentElement)
    const estilo = document.createElement('style')
    estilo.textContent = '*{scroll-behavior:auto!important;scroll-snap-type:none!important;scrollbar-width:none!important}::-webkit-scrollbar{display:none!important}'
    document.documentElement.append(estilo)
    performance.setResourceTimingBufferSize?.(10000)
    globalThis.__copal = { caja, doc, estilo, inicio: caja.scrollTop, tocados: new Map(), escenas: [] }
    const r = doc ? { left: 0, top: 0 } : caja.getBoundingClientRect()
    return { alto: caja.scrollHeight, vista: caja.clientHeight, ancho: innerWidth, ventana: innerHeight, x: r.left, y: r.top, cajaAncho: caja.clientWidth, doc, dpr: devicePixelRatio, pagina: location.href, titulo: document.title }
  }
  /** Las escenas ancladas al bajar: un bloque que se queda quieto mientras su contenedor, más alto, pasa por detrás. */
  function escenas() {
    const k = globalThis.__copal, vh = innerHeight, hechos = []
    for (const el of document.querySelectorAll('body *')) {
      const e = getComputedStyle(el), spacer = el.parentElement?.classList.contains('pin-spacer') // GSAP ScrollTrigger
      if (e.position !== 'sticky' && !spacer) continue
      const r = el.getBoundingClientRect(), padre = el.parentElement.getBoundingClientRect()
      if (r.height < vh * 0.5 || r.width < innerWidth * 0.4 || padre.height - r.height < vh * 0.5 || hechos.some((h) => h.el.contains(el))) continue
      const inicio = COSECHA.altura(padre), nombre = el.id || el.querySelector('h1,h2,h3')?.textContent.trim() || ''
      hechos.push({ el, datos: { nombre, tipo: spacer ? 'gsap-pin' : 'sticky', inicio: Math.round(inicio), fin: Math.round(inicio + padre.height - r.height), altoVisible: Math.round(r.height), clases: String(el.className).slice(0, 200),
        lienzos: el.querySelectorAll('canvas').length, videos: [...el.querySelectorAll('video')].map((v) => v.currentSrc || v.src).filter((u) => /^https?:/.test(u)) } })
    }
    k.escenas = hechos.map((h) => h.el)
    return hechos.map((h) => h.datos)
  }
  /** Va a una altura, quita lo que se repetiría en cada tramo y espera a que se vea lo de este. Devuelve dónde quedó. */
  async function situar(y) {
    const { caja, tocados, escenas } = globalThis.__copal
    caja.scrollTo({ top: y, behavior: 'instant' })
    const poner = (el, props) => {
      if (!tocados.has(el)) tocados.set(el, el.getAttribute('style'))
      for (const [p, v] of props) el.style.setProperty(p, v, 'important')
    }
    for (const el of document.querySelectorAll('body *')) {
      if (tocados.has(el) || escenas.includes(el) || el.contains(caja)) continue
      const pos = getComputedStyle(el).position
      if (pos !== 'fixed' && pos !== 'sticky') continue
      const r = el.getBoundingClientRect()
      if (r.height > innerHeight * 0.5) continue // un fondo o un escenario, no una barra
      if (pos === 'sticky') poner(el, [['position', 'relative'], ['top', 'auto'], ['bottom', 'auto']])
      else if (y > 0 || r.top > innerHeight / 2) poner(el, [['opacity', '0']]) // la cabecera sale una vez, arriba
    }
    const enVista = (el) => { const r = el.getBoundingClientRect(); return r.width > 1 && r.bottom > 0 && r.top < innerHeight }
    const falta = () => [...document.images].some((i) => !i.complete && enVista(i)) || [...document.querySelectorAll('video')].some((v) => v.readyState < 2 && v.networkState === 2 && enVista(v))
    // Un vídeo corto que se reproduce una vez es la entrada de lo que enseña: a medias saldría una silueta.
    const entrando = () => [...document.querySelectorAll('video')].some((v) => !v.loop && !v.paused && v.duration <= 6 && enVista(v))
    await new Promise((r) => setTimeout(r, 220))
    for (let t = Date.now(); falta() && Date.now() - t < 1500;) await new Promise((r) => setTimeout(r, 60))
    for (let t = Date.now(); entrando() && Date.now() - t < 6500;) await new Promise((r) => setTimeout(r, 60))
    return caja.scrollTop
  }
  /** Cómo está cada elemento de esas escenas en esta altura: comparando las paradas sale su movimiento. */
  function medir(ns) {
    return ns.map((n) => {
      const el = globalThis.__copal.escenas[n]
      // shortcut: los primeros 400 elementos; una escena con más pierde los del final.
      const elementos = [el, ...el.querySelectorAll('*')].slice(0, 400).map((e) => {
        const s = getComputedStyle(e), clases = [...e.classList].slice(0, 2).map((c) => `.${c}`).join('')
        return { ruta: e.id ? `#${e.id}` : `${e.tagName.toLowerCase()}${clases}`, transform: s.transform, opacity: s.opacity, clipPath: s.clipPath, filter: s.filter }
      })
      return { elementos, videos: [...el.querySelectorAll('video')].map((v) => ({ src: v.currentSrc || v.src, tiempo: +v.currentTime.toFixed(2), parado: v.paused, dura: v.duration || 0 })) }
    })
  }
  /** Una pasada rápida para que se cargue todo lo perezoso y corran las animaciones de entrada. */
  async function repasar(tope) {
    const { caja } = globalThis.__copal
    for (let y = 0; y < Math.min(caja.scrollHeight, tope); y += caja.clientHeight * 0.8) { caja.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 90)) }
    caja.scrollTo({ top: 0, behavior: 'instant' })
    await new Promise((r) => setTimeout(r, 200))
    return caja.scrollHeight
  }
  /** Oculta (o devuelve) los vídeos y lienzos a la vista: a veces son lo que impide a Chrome leer la imagen. */
  async function apagar(si) {
    const k = globalThis.__copal
    if (si) k.apagados = [...document.querySelectorAll('video,canvas,model-viewer,iframe')].filter((el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight }).map((el) => [el, el.getAttribute('style')])
    for (const [el, s] of k.apagados || []) if (si) el.style.setProperty('visibility', 'hidden', 'important'); else { el.setAttribute('style', s ?? ''); if (s == null) el.removeAttribute('style') }
    if (si) await new Promise((r) => setTimeout(r, 200)); else k.apagados = null
  }
  function restaurar() {
    const k = globalThis.__copal
    if (!k) return
    // Los apagados van antes: si algo está en los dos, lo que vale es cómo estaba antes de tocarlo.
    for (const [el, s] of [...(k.apagados || []), ...k.tocados]) { el.setAttribute('style', s ?? ''); if (s == null) el.removeAttribute('style') } // Chromium no quita uno que solo se tocó por script
    k.caja.scrollTo({ top: k.inicio, behavior: 'instant' })
    k.estilo.remove()
    delete globalThis.__copal
  }

  // ── En la extensión ──
  let anterior = 0
  /** La pestaña tal como se ve, o null si Chrome no logra leerla tras varios intentos («image readback failed»). */
  async function foto(tab, intentos = 4) {
    for (let n = 1; ; n++) {
      await pausa(anterior + RITMO - Date.now())
      const t = await chrome.tabs.get(tab.id)
      if (!t.active) throw new Error('se cambió de pestaña durante la captura')
      anterior = Date.now()
      try { return await createImageBitmap(await (await fetch(await chrome.tabs.captureVisibleTab(t.windowId, { format: 'png' }))).blob()) } catch (e) {
        if (!/quota|MAX_CAPTURE|readback|failed to capture/i.test(e.message)) throw e
        if (n >= intentos) return null
      }
    }
  }
  const lienzo = (w, h) => { const c = new OffscreenCanvas(Math.max(1, Math.round(w)), Math.max(1, Math.round(h))), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); return x }
  const aBlob = (x, formato) => x.canvas.convertToBlob(formato === 'png' ? { type: 'image/png' } : { type: 'image/jpeg', quality: 0.92 })

  /** Rótulo sobre un tramo que no se pudo fotografiar entero: dice qué va ahí. */
  function rotular(x, [cx, cy, w, h], escena, d, entero) {
    x.save(); x.beginPath(); x.rect(cx, cy, w, h); x.clip()
    if (entero) { x.fillStyle = '#eef1f0'; x.fillRect(cx, cy, w, h); x.strokeStyle = '#cfd5d2'; x.lineWidth = 2 * d; x.beginPath(); for (let i = -h; i < w; i += 28 * d) { x.moveTo(cx + i, cy + h); x.lineTo(cx + i + h, cy) } x.stroke() }
    const a = 76 * d, y = entero ? cy + (h - a) / 2 : cy + 16 * d, ancho = Math.min(w - 32 * d, 620 * d), izq = cx + (w - ancho) / 2
    x.fillStyle = '#0e1110'; x.fillRect(izq, y, ancho, a)
    x.textAlign = 'center'; x.fillStyle = '#f5b21a'; x.font = `600 ${22 * d}px system-ui, sans-serif`
    x.fillText(escena ? 'Aquí va el scrollytelling' : 'Aquí falta un tramo', cx + w / 2, y + 32 * d, ancho - 24 * d)
    x.fillStyle = '#f4f6f5'; x.font = `400 ${15 * d}px system-ui, sans-serif`
    x.fillText([escena?.nombre?.replace(/\s+/g, ' ').slice(0, 60), entero ? 'Chrome no pudo fotografiarlo' : 'sin su vídeo o animación'].filter(Boolean).join(' · '), cx + w / 2, y + 58 * d, ancho - 24 * d)
    x.restore()
  }

  /** Alturas en las que se para: las que cubren la página y, en cada escena, doce repartidas por su recorrido. */
  function paradas(alto, vista, escenas = [], porEscena = 12) {
    const ultima = Math.max(0, alto - vista), ys = new Map()
    for (let y = 0; y < ultima; y += vista) ys.set(Math.round(y), [])
    ys.set(Math.round(ultima), [])
    escenas.forEach((e, n) => {
      for (let k = 0; k < porEscena; k++) {
        const y = Math.round(Math.min(ultima, Math.max(0, e.inicio + ((e.fin - e.inicio) * k) / (porEscena - 1))))
        ys.set(y, [...(ys.get(y) || []), [n, k + 1]])
      }
    })
    return [...ys].sort((a, b) => a[0] - b[0]).map(([y, de]) => ({ y, une: y % vista === 0 || y === Math.round(ultima), de }))
  }

  /** Qué cambia en una escena al bajar: por elemento y propiedad, su valor en cada parada; y si cada vídeo lo mueve el scroll. */
  function movimiento(tomas) {
    const es = tomas.map((t) => t.estado).filter(Boolean), elementos = [], videos = []
    es[0]?.elementos.forEach((e, i) => {
      const suyos = es.map((x) => x.elementos[i])
      if (suyos.some((s) => s?.ruta !== e.ruta)) return // la escena cambió de elementos
      const cambia = ['transform', 'opacity', 'clipPath', 'filter'].filter((p) => new Set(suyos.map((s) => s[p])).size > 1)
      if (cambia.length) elementos.push({ elemento: e.ruta, ...Object.fromEntries(cambia.map((p) => [p, suyos.map((s) => s[p])])) })
    })
    es[0]?.videos.forEach((v, i) => {
      const suyos = es.map((x) => x.videos[i]).filter(Boolean), tiempos = suyos.map((s) => s.tiempo)
      videos.push({ src: v.src, conScroll: suyos.every((s) => s.parado) && new Set(tiempos).size > 1, dura: Math.max(...suyos.map((s) => s.dura)), tiempos })
    })
    return { alturas: tomas.map((t) => t.y), elementos, videos }
  }

  /** PDF con una imagen JPEG por página, a tamaño real (96 ppp → 72). */
  async function pdf(hojas) {
    const enc = new TextEncoder(), partes = [], sitios = []
    let largo = 0
    const poner = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; partes.push(b); largo += b.length ?? b.size }
    const objeto = (n, ...xs) => { sitios[n] = largo; poner(`${n} 0 obj\n`); xs.forEach(poner); poner('\nendobj\n') }
    poner('%PDF-1.4\n')
    objeto(1, '<</Type/Catalog/Pages 2 0 R>>')
    objeto(2, `<</Type/Pages/Count ${hojas.length}/Kids[${hojas.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`)
    hojas.forEach((h, i) => {
      const n = 3 + i * 3, w = (h.ancho * 0.75 / h.dpr).toFixed(2), a = (h.alto * 0.75 / h.dpr).toFixed(2), dibujo = `q ${w} 0 0 ${a} 0 0 cm /I Do Q`
      objeto(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${a}]/Resources<</XObject<</I ${n + 1} 0 R>>>>/Contents ${n + 2} 0 R>>`)
      objeto(n + 1, `<</Type/XObject/Subtype/Image/Width ${h.ancho}/Height ${h.alto}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${h.jpeg.size ?? h.jpeg.length}>>stream\n`, h.jpeg, '\nendstream')
      objeto(n + 2, `<</Length ${dibujo.length}>>stream\n${dibujo}\nendstream`)
    })
    const xref = largo
    poner(`xref\n0 ${sitios.length}\n0000000000 65535 f \n${sitios.slice(1).map((s) => `${String(s).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<</Size ${sitios.length}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`)
    return new Blob(partes, { type: 'application/pdf' })
  }

  /** Captura la pestaña entera. alPreparar(medidas) puede devolver { escenas, trozos }: bloques que además salen recortados.
   *  Devuelve { huecos: [{ y, escena, parcial }], fotos: [Blob], recortes: [{ trozo, blob }], tomas: [{ escena, n, y, estado, blob o null }], medidas }. */
  async function pagina(tab, { formato = 'png', avisar = () => {}, sigue = () => true, alPreparar } = {}) {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['medios.js', 'cifras.js', 'cosecha.js'] })
    const m = await enPagina(tab.id, preparar)
    try {
      // shortcut: hasta 200 000 px; una página sin fin seguiría cargando para siempre.
      m.alto = Math.min(2e5, await enPagina(tab.id, repasar, 2e5))
      const { escenas: es = [], trozos = [] } = (await alPreparar?.(m)) || {}, conocidas = es.length ? es : await enPagina(tab.id, escenas)
      const total = m.y + m.alto + (m.doc ? 0 : m.ventana - m.y - m.vista), pasos = paradas(m.alto, m.vista, es)
      const fotos = [], hojas = [], recortes = [], tomas = [], huecos = []
      let bien = 0, x = null, desde = 0, d = 1, W = 0
      const abrir = (y) => { desde = y; x = lienzo(W, Math.min(ALTO_MAX, total * d - y)) }
      const cerrar = async () => {
        if (formato === 'pdf') {
          const h = Math.round(W * 1.4142)
          for (let y = 0; y < x.canvas.height; y += h) { const p = lienzo(W, Math.min(h, x.canvas.height - y)); p.drawImage(x.canvas, 0, -y); hojas.push({ jpeg: await aBlob(p, 'jpg'), ancho: W, alto: p.canvas.height, dpr: d }) }
        } else fotos.push(await aBlob(x, formato))
        for (const t of trozos) {
          const a = Math.max(0, t.arriba * d - desde), b = Math.min(x.canvas.height, t.abajo * d - desde)
          if (b - a < 40) continue
          const p = lienzo(W, b - a); p.drawImage(x.canvas, 0, -Math.round(a)); recortes.push({ trozo: t, blob: await aBlob(p, 'jpg') })
        }
      }
      for (const [n, paso] of pasos.entries()) {
        if (!sigue()) throw new Error('cancelada')
        avisar(n, pasos.length)
        const y = await enPagina(tab.id, situar, paso.y)
        // Tras un tramo perdido ya no se insiste tanto en los siguientes.
        let b = await foto(tab, huecos.length ? 2 : 4), parcial = false
        if (!b) {
          await enPagina(tab.id, apagar, true)
          b = await foto(tab, 2); parcial = !!b
          await enPagina(tab.id, apagar, false)
        }
        if (b) bien++
        const escenaAqui = conocidas.find((e) => y + m.vista > e.inicio && y < e.fin + e.altoVisible)
        if ((!b || parcial) && paso.une) huecos.push({ y, escena: escenaAqui?.nombre || '', parcial })
        if (!W) { W = b?.width || Math.round(m.ancho * m.dpr); d = W / m.ancho; abrir(0) }
        if (paso.une) {
          // De la primera se aprovecha también lo que rodea a la caja que se desplaza.
          const [sx, sy, sw, sh, top] = n ? [m.x * d, m.y * d, m.cajaAncho * d, m.vista * d, (m.y + y) * d] : [0, 0, W, m.ventana * d, 0]
          for (;;) {
            if (b) x.drawImage(b, sx, sy, sw, sh, sx, top - desde, sw, sh)
            if (!b || parcial) rotular(x, [sx, top - desde, sw, sh], escenaAqui, d, !b)
            if (top + sh <= desde + x.canvas.height + 1 || desde + x.canvas.height >= Math.floor(total * d)) break
            await cerrar(); abrir(desde + x.canvas.height)
          }
        }
        const estados = paso.de.length ? await enPagina(tab.id, medir, paso.de.map(([e]) => e)) : []
        for (const [i, [escena, k]] of paso.de.entries()) {
          let blob = null
          if (b && !parcial) { const p = lienzo(b.width, b.height); p.drawImage(b, 0, 0); blob = await aBlob(p, 'jpg') }
          tomas.push({ escena, n: k, y, estado: estados[i], blob }) // sin foto queda igual su movimiento
        }
        b?.close()
      }
      if (!bien) throw new Error('Chrome no pudo leer la imagen de la ventana: déjala a la vista, sin minimizar, y repite')
      await cerrar()
      return { huecos, fotos: formato === 'pdf' ? [await pdf(hojas)] : fotos, recortes, tomas, medidas: m }
    } finally { await enPagina(tab.id, restaurar).catch(() => {}) }
  }
  return { pagina, pdf, paradas, movimiento, enPagina, escenas, pausa }
})()
if (typeof module !== 'undefined') module.exports = CAPTURA
