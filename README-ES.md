<div align="center">
  <img src="marca/logo/icono.svg" alt="Copal" width="96">
  <h1>Copal</h1>
  <p><strong>Quédate con el original.</strong></p>
  <p>Una extensión de Chrome que guarda las fotos, los GIF y los vídeos de cualquier página en su mejor calidad, de uno en uno o la página entera en un ZIP. Sin cuenta, sin servidor propio y sin analítica.</p>
  <p>Copal antes se llamaba Keepit.</p>

  <p>
    <a href="https://github.com/eyvercc/copal/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/copal?style=flat-square&color=f5b21a" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plataformas">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/copal?style=flat-square&color=333" alt="Licencia: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/copal/">Web</a> ·
    <a href="https://github.com/eyvercc/copal/releases/latest/download/copal.zip">Descargar</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="#uso">Uso</a> ·
    <a href="#compilar-desde-el-código">Compilar</a> ·
    <a href="https://github.com/eyvercc/copal/issues">Problemas</a>
  </p>

  <p><sub><a href="README.md">English</a> · Español · <a href="README-ZH.md">中文</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-es.png" alt="Copal" width="100%">
</p>

## Por qué Copal

Las páginas suelen mostrar una copia reducida de la foto, y los vídeos en streaming no tienen un archivo que guardar. Copal pide el original, reúne todo lo de la página en un panel y descarga lo que marques.

| | Copal | Clic derecho y guardar | yt-dlp por su cuenta |
| --- | --- | --- | --- |
| La foto original cuando la página muestra una copia reducida | **Sí** | No, guarda la copia | Está hecho para vídeo |
| Todo lo de una página, en un ZIP | **Sí** | Archivo por archivo | No |
| Vídeo en streaming (HLS y DASH) | **Sí** | No | Sí |
| Ordenar un perfil por vistas o me gusta | **Sí** | No | Solo filtra |
| Cómo se usa | Un panel junto a la página | Un menú en cada archivo | Órdenes en una terminal |

<sub>Copal no sustituye a yt-dlp: es el motor que usa para el vídeo. En una prueba real, diez originales de Wikimedia Commons, 122 MB, llegaron en un solo ZIP.</sub>

## Contenido

- [Por qué Copal](#por-qué-copal)
- [Funciones](#funciones)
- [Capturas](#capturas)
- [Guardados](#guardados)
- [Instalación](#instalación)
- [Uso](#uso)
- [Compilar desde el código](#compilar-desde-el-código)
- [Marca](#marca)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Historial de estrellas](#historial-de-estrellas)

## Funciones

Copal es una extensión de Chrome con **panel lateral**. Se abre con el icono o con `Alt+Shift+A` y lista las imágenes, GIF y vídeos de la pestaña en la que estás, **empezando por lo que está abierto y a la vista ahora mismo**. Los descarga con un clic. Funciona en tu navegador, sin servidor propio, sin cuenta y sin analítica. La interfaz está en español.

**Encontrar lo que quieres**
- **En pantalla (por defecto)**: **Lo que estás viendo** muestra lo que tapa el centro de la página: la vista previa de un reel o carrusel de Instagram, el visor de fotos de Wikipedia, el reproductor de YouTube. Llega ya marcado. **También en pantalla** lista el resto de lo visible.
- **Cargar más → Toda la página**: Copal baja hasta el final por ti, o recuerda lo que va pasando mientras bajas tú, aunque la web lo quite del documento. Después, **Descargar** guarda el lote.
- **Reels, Shorts y vídeos** (*Cargar más*): en un perfil, en su pestaña de reels o en la sección de reels de la red, carga los últimos 50, 100, 200 o 500, o la página entera. Después ordena por vistas, likes, fecha o duración, y quédate con un tramo en *Duración*. En Instagram, TikTok, YouTube, X, Facebook, Threads y Pinterest.
- **Filtros**: En pantalla · Todo · Imágenes · GIF · Vídeo. **Filtrar** abre el orden, la fecha, las vistas, la duración y un botón por cada formato que haya en la página (JPG, PNG, WebP, SVG, MP4…). Elige uno o varios. Lo oculto solo sale en *Todo*.
- **Orden**: más vistas, likes, comentarios, compartidos o guardados, por encima de lo normal en ese autor, recientes, antiguos o más grandes. **Fecha** deja solo un periodo. Solo se pueden elegir los órdenes de los que la página da datos. Con un orden puesto, los archivos se numeran por su puesto.
- **Vista previa en grande**: pasa el cursor por una miniatura, aquí o en **Guardados**, para verla entera y en grande. Si lleva a un vídeo, se reproduce ese vídeo, sin sonido y hasta 720p. El vídeo que tienes abierto se ve en el propio panel. Si un sitio no lo permite, queda la miniatura. Cuando el enlace es una página y no el archivo, hace falta el motor.
- **Selección**: marca el círculo de las miniaturas que quieras y pulsa **Descargar (N)**; la **↓** de una miniatura baja solo esa. **Elegir** marca de un clic lo abierto, todo, solo los vídeos, solo las imágenes o nada. **Mayús + clic** en otro círculo hace lo mismo con todo lo que hay en medio.
- **Lo elegido**: **Ver elegidos** deja a la vista solo lo marcado para que quites lo que sobra, **Quitar todos** lo vacía y **Guardar en** lo lleva a una carpeta, nueva o existente, para descargarlo después por temas. Lo que ya descargaste o guardaste lleva un icono, también en otras visitas.
- **Encontrarlo en la página**: pulsa una miniatura y la página va hasta ese archivo y lo señala, aunque la web ya lo hubiera quitado. El botón de la flecha vuelve al inicio.
- **Actualizar**: el panel se relee solo al cambiar de pestaña, al cambiar la URL y cuando el ratón vuelve al panel. **↻** lo fuerza.
- **Atajo**: `Alt+Shift+A` (cámbialo en `chrome://extensions/shortcuts`).

**Descargar**
- **Originales**: si la página enseña una copia reducida, como `foto?format=webp&w=400`, Copal pide el original (`foto`). Si el original no responde, baja la copia de la página. La miniatura muestra el formato real.
- **Imágenes, GIF y vídeos directos** se guardan en `Descargas/Copal/<sitio>/`. Varios archivos a la vez llegan en un solo ZIP. En las imágenes se usa el candidato más grande del `srcset`. Entre los GIF van los mp4 que X usa como GIF.
- **Pegar enlaces** (el icono de la cadena): pega todos los que quieras, de cualquier web. Bajan hasta ocho vídeos a la vez en la calidad elegida y el resto espera su turno. Los repetidos cuentan una vez y los que fallan se quedan en el cuadro para reintentarlos. En Instagram, las fotos y las cuentas privadas necesitan tu sesión abierta.
- **Vídeos** de cualquier web, sea o no una red social: van al motor incluido (yt-dlp + ffmpeg), que el navegador arranca y cierra solo. Sirve para archivos directos, streaming HLS y DASH, reproductores incrustados de otra web y páginas de YouTube, Instagram, TikTok, X, Facebook, Vimeo, Twitch, Reddit, Pinterest, Threads, Dailymotion y las demás que conoce yt-dlp. Cada vídeo baja en hasta 16 trozos a la vez, que se reparten cuando bajan varios (ocho como mucho), y se une al final. El motor lee por adelantado el vídeo abierto y los que marcas, así que **Descargar** empieza al momento. **Instagram** llega a 1080p sin iniciar sesión; lo que el motor no pueda leer sale de la sesión abierta en tu navegador.
- **Calidad**: 1080p de partida, que baja mucho más rápido que 4K, o la que elijas: la mejor disponible o un límite de 4K a 360p. Se recuerda. Si el sitio ofrece AV1, con un límite se usa ese: la misma resolución con la mitad de peso o menos. *Máxima* prefiere H.264, que también se abre en equipos antiguos.
- **Solo audio**: si el vídeo abierto tiene sonido, un segundo botón guarda solo el audio, copiado tal cual (casi siempre M4A) y sin bajar la imagen cuando el sitio los sirve aparte. Elige *Solo audio* en el menú de calidad para hacerlo con varios vídeos o con enlaces pegados.
- **Bajar ya el vídeo abierto** (activado de serie; apagado en la edición de la Chrome Web Store): con el panel abierto, el motor va bajando el vídeo que estás viendo, con pocas conexiones para que la página siga reproduciéndolo. Al pulsar **Descargar** solo esperas lo que falte. Se tira si abres otro vídeo, descargas otra cosa o cierras el panel, y se corta a los 400 MB si nadie lo pide. Gasta datos aunque luego no guardes el vídeo; se apaga en *Ajustes → Velocidad*.

**Páginas y sitios enteros**
- **Capturar**: la página abierta de arriba abajo en PNG, JPG o PDF, también cuando se desplaza dentro de una caja.
- **Sitio entero, con sus archivos**: das una dirección y Copal abre hasta 50 de sus páginas en una ventana, baja cada una hasta el final y guarda un ZIP por página: captura completa, imágenes y vídeos originales por secciones, fuentes, código y un índice con el origen de cada archivo. Las escenas de scroll van aparte: doce paradas, qué se mueve en cada una, las secuencias de fotogramas completas y una página que las reproduce.

**Carpetas y nombres**
- **Una carpeta por autor** (activada de serie): lo de un perfil o un canal va a su propia subcarpeta, como `Descargas/Copal/instagram.com/ana/`. Un ZIP con varios autores lleva dentro una carpeta para cada uno. Se desactiva en *Ajustes → Carpetas*.
- **Nombres**: los ZIP y las capturas se llaman como la dirección de la página o como el título de la ventana (*Ajustes*).
- **Bloquear sitios +18** (apagado de serie): con *Ajustes → Contenido*, Copal no muestra ni descarga nada en páginas para adultos. Se guía por la dirección y por la etiqueta que esas páginas llevan para los filtros parentales.

## Capturas

<p align="center">
  <img src="docs/imagenes/portada-es.png" alt="Copal: quédate con el original. El panel con los vídeos de un canal por vistas y un vídeo abierto en YouTube" width="100%">
</p>

<p align="center">
  <img src="docs/imagenes/demo.gif" alt="El panel de Copal en una galería de Wikimedia Commons: filtra por JPG, elige diez y los guarda en un ZIP" width="400">
  <br><sub>Grabación real: diez originales de Wikimedia Commons, 122 MB, en un ZIP.</sub>
</p>

<p align="center">
  <img src="docs/imagenes/pantallas-es.png" alt="Tres casos reales: una página entera de Wikimedia Commons, un canal de YouTube por vistas y la foto abierta en Wikipedia" width="100%">
</p>

<p align="center">
  <a href="https://eyver.top/p/copal/"><img src="marca/video/copal-es.webp" alt="Ver el vídeo" width="100%"></a>
  <br><a href="https://eyver.top/p/copal/">▶ Ver el vídeo</a>
</p>

## Guardados

Pasa el cursor sobre una imagen, GIF, vídeo o audio para añadir un marcador a una carpeta, transcribir el audio a un TXT con el nombre del medio o descargarlo. En vídeos puedes elegir entre el original y solo el audio en MP3. Abre **Guardados** desde el panel lateral para crear carpetas, buscar y localizar tus archivos. Para guardar texto, selecciónalo y elige **Guardar selección en Copal** con el clic derecho. Se guarda en la carpeta activa.

Los iconos sobre la página se controlan con el botón de ajustes del panel: **en todas las páginas**, **solo en perfiles**, que es lo que viene puesto (la cuenta y sus pestañas de reels, vídeos o fotos en Instagram, TikTok, YouTube, X, Facebook, Threads y Pinterest) o **en ninguna**. También puedes apagar por separado guardar, transcribir y descargar. El cambio llega a las pestañas abiertas sin recargar.

Guardados conserva marcadores y textos seleccionados. Las transcripciones y lo que bajes desde ahí quedan en `Descargas/Copal/Biblioteca`. Al terminar una descarga se abre su carpeta. El motor convierte a MP3 y transcribe. Cada modelo se descarga la primera vez que lo usas. La transcripción se ejecuta en tu equipo.

En **Guardados** puedes seleccionar toda una carpeta, descargarla, mover o quitar varias entradas y eliminar una carpeta conservando su contenido en otra. Quitar entradas conserva los archivos descargados.

Cada archivo guardado conserva su autor, vistas, likes, comentarios y fecha de publicación cuando la página los da, y puedes ordenar por cualquiera de ellos. Desde **Acciones** se añaden etiquetas y una nota; también puedes etiquetar toda una selección y filtrar por etiqueta.

**Exportar a CSV** pasa lo que ves, o la selección, a una tabla para Excel o Google Sheets. **Hacer copia** guarda todo, con sus vistas previas, en un ZIP dentro de `Descargas/Copal`; **Restaurar copia** lo devuelve sin tocar lo que ya tengas. Si quitas la extensión se borra lo guardado: haz antes una copia.

### Investigar un perfil

- **Vistas** deja solo lo que pasa de un número de vistas, de la lista o el que escribas, o lo que rinde 2, 3 o 10 veces lo normal en esa cuenta.
- **Seguir** recuerda un perfil. Al volver, **Solo nuevas** enseña lo publicado desde tu última visita. Los perfiles que sigues están en Guardados.
- **Transcribir**, en Guardados, recorre los vídeos elegidos uno a uno y deja el texto en cada uno: el buscador encuentra lo que se dice.
- **Comparar ganchos** pone en lista lo que dicen esos vídeos en sus tres primeros segundos, ordenados por vistas.

En YouTube, el botón de voz ofrece las pistas del creador, automáticas y las traducciones disponibles. Guarda TXT o SRT sin bajar el vídeo. La transcripción local ofrece un modo rápido (Whisper Tiny) y otro más preciso (Whisper Base).

## Instalación

<details open>
<summary><b>Chrome, Edge, Brave y Chromium</b></summary>

1. Descarga [**copal.zip**](https://github.com/eyvercc/copal/releases/latest/download/copal.zip), siempre la última versión, y descomprímelo en una carpeta que vayas a conservar (o clona este repositorio).
2. Abre `chrome://extensions` y activa **Modo de desarrollador**.
3. **Cargar descomprimida** → elige la carpeta descomprimida (`extension/` si clonaste).
4. Se abre sola una pestaña con el instalador del motor ya descargado. Ejecútalo una vez: en Linux y macOS, pega la orden que te enseña; en Windows, doble clic. Tarda cerca de un minuto y la extensión sigue sola al terminar.
5. Pulsa el icono de Copal o `Alt+Shift+A` para abrir el panel.

</details>

<details>
<summary><b>Si vienes de Keepit</b></summary>

Si vienes de Keepit (el nombre anterior): carga la carpeta nueva. Conserva el identificador, así que Chrome sustituye a la anterior y mantiene tus Guardados y tus ajustes. Las descargas nuevas van a `Descargas/Copal/`; `Descargas/Keepit/` se queda donde está. Recarga las pestañas que ya tenías abiertas.

</details>

<details>
<summary><b>Reinstalar el motor de vídeo</b></summary>

Para reinstalar el motor: *Ajustes → Motor de vídeo → Instalar o reparar*, o `sh motor/instalar.sh` (en Windows, `motor\instalar.bat`).

</details>

Todas las versiones, con las novedades de cada una, están en [Releases](https://github.com/eyvercc/copal/releases). Para comprobar una descarga, compárala con `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

Para actualizar, cambia los archivos de la carpeta por los del ZIP nuevo y pulsa recargar en `chrome://extensions`. Lo que tengas guardado se queda.

## Uso

| Para… | Haz esto |
| --- | --- |
| **Guardar lo que está abierto** | Pulsa `Alt+Shift+A`. La foto o el vídeo abierto ya está marcado: pulsa **Descargar**. |
| **Guardar una página entera** | **Cargar más → Toda la página** y después **Descargar**. |
| **Sacar los mejores reels de un perfil** | Abre su pestaña de reels, carga entre 50 y 500 en **Cargar más** y ordena por vistas en **Orden**. |
| **Descargar una lista de enlaces** | El icono de la cadena, **Pegar enlaces**, y pégalos todos. |
| **Guardar solo el sonido** | **Solo audio**, junto al botón de descarga o en el menú de calidad. |
| **Capturar una página de arriba abajo** | **Capturar**, en PNG, JPG o PDF. |
| **Copiar un sitio entero** | **Sitio entero, con sus archivos** y su dirección. |
| **Dejar algo para después** | Pasa el ratón por encima y guárdalo en una carpeta. Te espera en **Guardados**. |
| **Pasar la voz a texto** | El botón de voz sobre el vídeo, o **Transcribir** en Guardados. |

## Compilar desde el código

Copal no se compila: clona el repositorio y carga su carpeta `extension` con **Cargar descomprimida**.

```sh
git clone https://github.com/eyvercc/copal.git
cd copal
node --test test/
```

No hay claves ni cuentas en este repositorio: la extensión no usa servidor propio.

| Capa | Elección |
| --- | --- |
| Extensión | Chrome Manifest V3, JavaScript sin framework ni build |
| Interfaz | Panel lateral, CSS sin framework, claro y oscuro; Instrument Sans |
| Descargas | `chrome.downloads` y un motor en Python (yt-dlp, ffmpeg) por Native Messaging, en `Descargas/Copal/<sitio>/` |
| Pruebas unitarias | `node --test test/`, sin dependencias |
| De punta a punta | Playwright con la extensión real cargada en Chromium |

<details>
<summary><b>Pruebas</b></summary>

Pruebas de las funciones puras: `node --test test/`. Motor: `python test/test_motor.py`. De punta a punta, con la extensión real en Chromium y descargas reales: `PLAYWRIGHT_DIR=<carpeta con playwright> node test/e2e.mjs` y `node test/e2e-lote.mjs`. En diez webs reales: `PLAYWRIGHT_DIR=<carpeta con playwright> node test/sitios.mjs`. Capturas: `PLAYWRIGHT_DIR=<carpeta con playwright> node test/capturas.mjs`. Las imágenes del README se regeneran con `node docs/fuente/generar.mjs`.

</details>

<details>
<summary><b>Cómo funciona</b></summary>

- **Lectura**: en cada lectura, `panel.js` inyecta `medios.js` y `recolector.js` en la pestaña activa. El recolector reúne `<img>` (con `srcset` y `<picture>`), `<video>` y su póster, reproductores incrustados, fondos CSS, enlaces a archivos de medios y las etiquetas `og:image`/`og:video`. Descarta iconos y avatares de menos de 64 px y las URL repetidas.
- **Lo abierto**: un diálogo visible que tapa el centro de la pantalla (vista previa de Instagram, lightbox) o, si no, el bloque con medios que está en el centro. Dentro de él solo cuenta como visible lo que cae en su recuadro, así que las otras fotos de un carrusel quedan fuera. Un aviso de cookies no cuenta como abierto.
- **Orden de la página**: primero lo abierto, luego lo visible, después lo más cercano al centro y lo más grande. Hasta 5.000 elementos por página.
- **Cifras**: `cosecha.js` las lee del texto de cada tarjeta. En Instagram, Threads, TikTok, X, Facebook y Pinterest, `interceptor.js` copia además las respuestas que la web ya pidió, sin hacer ninguna petición propia. Se quedan en la pestaña y se borran al cerrarla.
- **Nombres de archivo**: salen de la URL, sin caracteres especiales ni de control. Solo se respeta una extensión de medio (`jpg`, `png`, `gif`, `webp`, `avif`, `bmp`, `mp4`, `webm`, `mov`, `m4v`, `ogv`); cualquier otra, como `.exe`, recibe la extensión de su tipo.
- **Streaming**: `background.js` anota en memoria las listas HLS/DASH que pide cada pestaña, y el motor las baja cuando yt-dlp no conoce la web. El motor habla por Native Messaging: no abre ningún puerto y solo lo puede usar esta extensión.
- **Seguridad**: el recolector descarta las URL que apuntan a la red interna (`localhost`, `127.*`, `10.*`, `192.168.*`, `172.16-31.*`, `169.254.*` y hosts sin punto) salvo que sean el mismo host de la página, y las URL enormes (más de 8.192 caracteres, 2 MB en imágenes `data:`). Una web no puede hacer que Copal pida cosas a tu router o a un servicio de metadatos en la nube. Solo se aceptan URL `http`, `https` y `data:image`.
- **Permisos**:
  - `sidePanel`: el panel.
  - `scripting`: inyectar el recolector en la pestaña activa.
  - `downloads`: guardar los archivos en `Descargas/Copal/`.
  - `nativeMessaging`: hablar con el motor de tu equipo.
  - `webRequest`: ver qué listas de vídeo pide la página. Solo observa; no cambia ni bloquea nada.
  - `storage`: guardar esas listas en memoria hasta que cambia la página o se cierra el navegador.
  - `<all_urls>` (acceso a sitios): hace falta para releer la pestaña activa cuando cambia, sin que hagas clic. El precio es que Copal puede leer cualquier página que visites mientras esté instalado; solo lista medios y vídeos en streaming, y no envía nada a ningún sitio salvo al motor de tu propio equipo y, para un vídeo de Instagram, su número al propio Instagram. Con el panel abierto, el motor lee por adelantado la página del vídeo abierto, así que contacta con ese sitio antes del clic; no guarda nada hasta que pulsas el botón.
  - El permiso `tabs` no se pide.

</details>

<details>
<summary><b>Archivos</b></summary>

| Archivo | Qué hace |
| --- | --- |
| `extension/manifest.json` | Manifest V3: panel lateral, atajo `Alt+Shift+A` y permisos |
| `extension/background.js` | hace que el icono abra el panel lateral y anota las listas de vídeo de cada pestaña |
| `extension/motor/` | el motor de vídeo (`motor.py`) y su instalador |
| `extension/instalar.html/css/js`, `extension/instalador.js`, `extension/motor-listo.js` | la página que activa los vídeos, el instalador que genera y la comprobación de que el motor responde |
| `extension/tokens.css` | colores, letra y sombras de todas las páginas |
| `extension/panel.html/css/js` | el panel: filtros, miniaturas, selección, descargas y llamadas al motor |
| `extension/medios.js` | funciones puras: plataformas, mejor `srcset`, tipo, streaming, red interna, orden y nombres de archivo |
| `extension/cosecha.js` | vive en cada página: recuerda lo que se carga al bajar y lee las cifras de cada tarjeta |
| `extension/interceptor.js`, `extension/cifras.js` | en seis redes, leen vistas, likes, fechas y archivos originales de las respuestas que la web ya recibió |
| `extension/zip.js` | junta varias descargas en un solo ZIP, sin librerías |
| `extension/recolector.js` | se inyecta en la página: localiza lo abierto y reúne todos los medios |
| `extension/fonts/` | Instrument Sans, con su licencia |
| `extension/iconos/` | `copal.svg` y los iconos PNG |
| `marca/` | logo, tokens, guía de marca y vídeo |
| `test/` | pruebas unitarias, de punta a punta, en webs reales y capturas |
| `docs/` | la [web](https://eyver.top/p/copal/), las imágenes del README (`docs/imagenes/`) y lo que las genera (`docs/fuente/`) |

</details>

## Marca

El símbolo es una **C** abierta que guarda algo dentro. El copal es una resina que conserva intacto lo que atrapa; la extensión hace lo mismo con el archivo original. El punto es la misma marca que pone el panel sobre cada archivo elegido.

<p align="center">
  <img src="docs/imagenes/paleta-es.png" alt="Paleta de Copal: Resina, Tinta, Ámbar hondo, Gris, Línea, Bruma y Blanco" width="760">
</p>

- **Archivos**: [logo y símbolo](./marca/logo) (SVG y PNG, en claro, oscuro y una tinta), [tokens](./marca/tokens) (CSS y DTCG), [guía de marca en PDF](./marca/manual/copal-guia.pdf) y [anuncios](./docs/imagenes/anuncios) en tres tamaños.
- **Color**: **resina** `#F5B21A` para el botón principal y lo elegido, siempre con tinta encima. Como texto se oscurece a `#855400`. Tinta `#0E1110`, gris `#5B6461`, línea `#E3E7E5`, bruma `#F3F5F4` y blanco.
- **Modo oscuro**: el panel sigue al navegador: fondo `#0E1110`, superficies `#151918` y `#1E2322`, texto `#F1F4F3`.
- **Tipografía**: Instrument Sans. Titulares en 600 y muy juntos; el logotipo va en minúsculas. Incluida en [`fonts/`](extension/fonts/).

## Notas

- El motor de vídeo se instala una vez, en tu carpeta de usuario, en Linux, macOS o Windows. Chrome no deja que una extensión ejecute programas, así que ese paso lo das tú: la extensión descarga el instalador y abre la página que lo explica. Mientras falte, las imágenes y los GIF bajan igual y los vídeos que pidas esperan a que esté. Probado en Linux; en macOS y Windows, aún no.
- No se pueden bajar vídeos con DRM (Netflix, Disney+…), emisiones en directo ni vídeos que exigen iniciar sesión en el sitio (salvo Instagram). Vimeo ya pide cuenta en muchos vídeos.
- Chrome no deja leer algunas páginas: ajustes, la tienda, PDF y la pestaña nueva. El panel lo dice.
- Copal no puede listar lo que la página nunca carga: si un muro se corta y pide iniciar sesión, acaba ahí. Los likes ocultos no se conocen y van al final.
- Las cifras de Instagram, TikTok, X, Facebook y Pinterest se probaron con páginas simuladas, no con una cuenta abierta. YouTube, Cosmos, Dribbble, las imágenes de Pinterest y Wikimedia Commons se comprobaron en vivo en diciembre de 2026.
- Instagram no dice cuánto dura un reel en la pestaña de reels de un perfil: carga antes la de publicaciones, o ordena ahí por vistas. Las páginas sin fin se capturan hasta 200.000 px, y las muy altas salen en varias imágenes. Si Chrome no logra leer una parte (vídeo o 3D pesado), la captura sigue y esa parte lleva el rótulo «Aquí va el scrollytelling».
- Un sitio entero es lo que ve cualquier visitante: sin código del servidor, sin páginas tras un formulario de acceso y sin vídeo con DRM. La ventana debe quedar a la vista mientras trabaja, porque Chrome admite dos capturas por segundo. Lo que descargas sigue siendo de su dueño.
- Un ZIP admite hasta 4 GB. Para lotes mayores, elige menos archivos.
- En Instagram, los vídeos públicos bajan sin iniciar sesión. Las fotos y las cuentas privadas necesitan tu sesión abierta: sin ella responde 401. La prueba automática usa una página simulada; el sitio real se comprobó con cinco reels públicos a 1080p y puede cambiar sin aviso.
- Panel lateral: las pruebas de punta a punta y las capturas se hicieron con la extensión cargada en Chromium.

## Contribuir

¿Hay una página donde a Copal se le escapa algo? [Abre un issue](https://github.com/eyvercc/copal/issues) con su dirección. Los pull requests son bienvenidos; pasa antes las pruebas unitarias. Cómo hacerlo está en [Contributing](CONTRIBUTING.md) (en inglés). Para avisar de una vulnerabilidad, sigue la [política de seguridad](SECURITY.md): en privado, nunca en un issue.

## Licencia

Copal tiene licencia [MIT](LICENSE).

## Agradecimientos

- [yt-dlp](https://github.com/yt-dlp/yt-dlp) y [ffmpeg](https://ffmpeg.org/) para el vídeo. Los descarga el instalador; no están en este repositorio.
- Instrument Sans es una fuente abierta ([SIL OFL](extension/fonts/OFL-instrument-sans.txt)).
- La barra de vidrio de la web usa `svgGlass` de Liquid Glass ([MIT](docs/licencias/liquid-glass-MIT.txt)).
- Las capturas son reales, de páginas públicas: Wikipedia (foto de un pavo real de Wilfredo Rodríguez, CC0), el canal de Blender en YouTube y fotos de Islandia de [commons.wikimedia.org](https://commons.wikimedia.org/wiki/Commons:Featured_pictures/Places/Natural/Iceland), de Chmee2 (CC BY 3.0), Ira Goldstein (CC BY-SA 3.0), Jakub Hałun (CC BY 4.0), Martin Falbisoner (CC BY-SA 4.0), Roger McLassus (CC BY-SA 3.0), ThibautRe (CC BY-SA 4.0), Bar Harel (CC BY-SA 4.0), Villy Fink Isaksen (CC BY-SA 4.0). Las demás fotos de la web y del vídeo son de dominio público o CC0.
- Música del vídeo: [Magnitude](https://freemusicarchive.org/music/beat-mekanik/single/magnitude-1/), de Beat Mekanik ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), editada y mezclada. La voz está generada con IA.

## Historial de estrellas

<a href="https://www.star-history.com/?repos=eyvercc%2Fcopal&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/copal&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/copal&type=date&legend=bottom-right" />
   <img alt="Historial de estrellas" src="https://api.star-history.com/chart?repos=eyvercc/copal&type=date&legend=bottom-right" />
 </picture>
</a>
