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
 * Para agregar una ruta, basta sumarla a RUTAS. Con `noindex: true` la
 * página se sirve con <meta name="robots" content="noindex, follow">: es
 * lo que corresponde a las vistas transaccionales, que no deben salir en
 * Google ni competir con la home por la misma búsqueda.
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const DIST = join(RAIZ, "dist")
const SITIO = "https://joinlevely.com"

const RUTAS = [
  {
    ruta: "pro",
    titulo:
      "Levely Pro: un radar con IA para las oportunidades que te importan | Levely",
    descripcion:
      "Un radar con inteligencia artificial que vigila las fuentes que te importan, filtra lo que de verdad aplica y te avisa por correo, WhatsApp, Google Sheets o Notion.",
  },
  {
    ruta: "oportunidades",
    titulo: "Todas las oportunidades | Levely",
    descripcion:
      "Becas, fellowships, voluntariados y concursos internacionales, con lo esencial: qué cubren, quién puede postular y cuándo cierran.",
  },
  {
    ruta: "como-verificamos",
    titulo: "Cómo verificamos cada oportunidad | Levely",
    descripcion:
      "Cada ficha de Levely dice de dónde sale la información y cuándo la revisamos: fuente oficial, fechas en hora de Lima y qué cubre cada beca.",
  },
  {
    ruta: "universidades",
    titulo: "Un boletín de becas con la marca de tu institución | Levely",
    descripcion:
      "Levely arma un boletín co-branded de becas, fellowships y concursos internacionales para los estudiantes y egresados de tu universidad.",
  },
  {
    ruta: "confirmacion",
    titulo: "¡Ya eres parte de Levely! | Levely",
    descripcion:
      "Tu suscripción quedó confirmada. Cada semana recibirás becas, fellowships y oportunidades internacionales seleccionadas y explicadas en español.",
    noindex: true,
  },
  {
    ruta: "patrocinios",
    titulo: "Patrocina el boletín de becas de Levely | Levely",
    descripcion:
      "Cada domingo, miles de jóvenes de Perú y Latinoamérica abren Levely para decidir a qué beca o concurso postular. Menciones, oportunidades destacadas y alianzas a medida.",
  },
  {
    ruta: "becas",
    titulo: "Becas internacionales, full funded y parciales | Levely",
    descripcion:
      "Becas full funded y parciales para estudiar en el extranjero, verificadas y explicadas en español. Filtra por nivel, país o idioma.",
  },
  {
    ruta: "becas/pregrado",
    titulo: "Becas de pregrado | Levely",
    descripcion:
      "Becas de pregrado, nacionales e internacionales, verificadas y explicadas en español: qué cubren, quién puede postular y cuándo cierran.",
  },
  {
    ruta: "becas/posgrado",
    titulo: "Becas de posgrado: maestría y doctorado en el extranjero | Levely",
    descripcion:
      "Becas de posgrado para maestría y doctorado en el extranjero, full funded y parciales, verificadas y explicadas en español.",
  },
  {
    ruta: "maestrias-en-el-extranjero",
    titulo: "Maestrías en el extranjero: becas full funded y parciales | Levely",
    descripcion:
      "Maestrías en el extranjero con beca full funded o parcial, verificadas y explicadas en español: qué cubren, requisitos y cuándo cierran.",
  },
  {
    ruta: "intercambios",
    titulo: "Intercambios académicos | Levely",
    descripcion:
      "Intercambios académicos internacionales: qué son, cómo se financian y cómo saber cuándo Levely verifica una convocatoria nueva.",
  },
  {
    ruta: "oportunidades/chevening",
    titulo: "Becas Chevening: requisitos y cómo postular | Levely",
    descripcion:
      "Programa de becas del gobierno británico para estudiar una maestría de un año en el Reino Unido. Revisa en la web oficial la convocatoria vigente, qué cubre y los requisitos.",
  },
  {
    ruta: "oportunidades/fulbright-peru",
    titulo: "Becas Fulbright: requisitos y cómo postular | Levely",
    descripcion:
      "Programa del gobierno de Estados Unidos para estudios de posgrado e intercambio. La comisión en Perú publica sus convocatorias; confirma ahí fechas, modalidades y cobertura.",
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

const plantilla = await readFile(join(DIST, "index.html"), "utf8")
const og = `${SITIO}/og-image.png`

if (!(await existe(join(DIST, "og-image.png")))) {
  console.warn(
    "prerender: falta public/og-image.png; las vistas previas saldrán sin imagen."
  )
}

for (const { ruta, titulo, descripcion, noindex = false } of RUTAS) {
  const url = `${SITIO}/${ruta}`

  let html = plantilla
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapar(titulo)}</title>`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${url}$2`)

  html = reemplazarMeta(html, "name", "description", descripcion)
  if (noindex) {
    html = reemplazarMeta(html, "name", "robots", "noindex, follow")
  }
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
