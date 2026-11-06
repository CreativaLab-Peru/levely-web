/**
 * Genera un index.html por ruta con sus propios metadatos.
 *
 * El sitio es una SPA: los metadatos los pone react-helmet-async en el
 * cliente, así que todo bot que no ejecuta JS — incluidas las vistas previas
 * de WhatsApp y LinkedIn — veía el título del boletín de becas en cualquier
 * ruta. Para una página que se comparte por enlace, eso costaba leads.
 *
 * Los archivos se escriben como `<ruta>.html` y nginx los sirve con
 * `try_files $uri $uri.html $uri/ /index.html`: así la URL se mantiene sin
 * barra final (sin el 301 que haría un directorio) y coincide con la canónica.
 * React Router sigue hidratando normal.
 *
 * Para agregar una ruta, basta sumarla a RUTAS.
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const DIST = join(RAIZ, "dist")
const SITIO = "https://joinlevely.com"

/** TODO: reemplazar por una imagen propia de CreativaLab (1200×630) y
 *  dejarla en public/. Mientras no exista, se usa la de Levely. */
const OG_CREATIVALAB = "/og-creativalab.png"

/** Icono propio del estudio. Se escribe en el HTML servido para que la
 *  pestaña ya salga bien en la primera pintada, sin esperar a React.
 *  En la navegación del lado del cliente lo cambia useFavicon, en
 *  src/components/layout/creativalab/layout-creativalab.tsx. */
const ICONO_CREATIVALAB = "/favicon_creativalab.png"

const RUTAS = [
  {
    ruta: "consultoria",
    titulo: "CreativaLab · Estudio de diseño y tecnología | Levely",
    descripcion:
      "Diseño web, contenido y edición con IA, automatización y lanzamientos para empresas, instituciones y startups. Desde Cusco, construimos contigo.",
    imagen: OG_CREATIVALAB,
    icono: ICONO_CREATIVALAB,
  },
  {
    ruta: "consultoria-startup",
    titulo:
      "Pack Impulso Digital · Para startups con financiamiento de ProInnóvate | Levely",
    descripcion:
      "Conseguiste el financiamiento de Startup Perú o ProInnóvate. Convertimos tus actividades aprobadas en entregables: web o MVP, contenido de lanzamiento, automatizaciones e integraciones.",
    imagen: OG_CREATIVALAB,
    icono: ICONO_CREATIVALAB,
  },
]

function escapar(texto) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

async function existe(ruta) {
  try {
    await access(ruta)
    return true
  } catch {
    return false
  }
}

/** Reemplaza el valor de una etiqueta <meta> ya presente en el HTML. */
function reemplazarMeta(html, atributo, nombre, valor) {
  const patron = new RegExp(
    `(<meta\\s+${atributo}="${nombre}"\\s+content=")[^"]*(")`,
    "i"
  )
  return html.replace(patron, `$1${escapar(valor)}$2`)
}

/** Reemplaza el href del <link rel="icon"> ya presente en el HTML. */
function reemplazarIcono(html, href) {
  return html.replace(
    /(<link\s+rel="icon"[^>]*\shref=")[^"]*(")/i,
    `$1${escapar(href)}$2`
  )
}

const plantilla = await readFile(join(DIST, "index.html"), "utf8")
const hayOgPropio = await existe(join(DIST, OG_CREATIVALAB.replace(/^\//, "")))

if (!hayOgPropio) {
  console.warn(
    `prerender: falta public${OG_CREATIVALAB}; las vistas previas usarán la imagen de Levely.`
  )
}

for (const { ruta, titulo, descripcion, imagen, icono } of RUTAS) {
  const url = `${SITIO}/${ruta}`
  const og = hayOgPropio ? `${SITIO}${imagen}` : `${SITIO}/og-image.png`

  let html = plantilla
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapar(titulo)}</title>`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${url}$2`)

  html = reemplazarIcono(html, icono)
  html = reemplazarMeta(html, "name", "description", descripcion)
  html = reemplazarMeta(html, "property", "og:title", titulo)
  html = reemplazarMeta(html, "property", "og:description", descripcion)
  html = reemplazarMeta(html, "property", "og:url", url)
  html = reemplazarMeta(html, "property", "og:image", og)
  html = reemplazarMeta(html, "name", "twitter:title", titulo)
  html = reemplazarMeta(html, "name", "twitter:description", descripcion)
  html = reemplazarMeta(html, "name", "twitter:image", og)

  const destino = join(DIST, `${ruta}.html`)
  await mkdir(dirname(destino), { recursive: true })
  await writeFile(destino, html, "utf8")
  console.log(`prerender: /${ruta}`)
}
