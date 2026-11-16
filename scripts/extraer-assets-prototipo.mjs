// Extrae las imágenes embebidas en base64 del prototipo estático a public/v2/.
// Uso: node scripts/extraer-assets-prototipo.mjs docs/Prototipo_Levely.html
import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const entrada = process.argv[2] ?? "docs/Prototipo_Levely.html"
const salida = "public/v2"
const html = readFileSync(entrada, "utf8")

// Nombre de archivo a partir del alt; los que llegan sin alt son duplicados
// decorativos del marquee y se resuelven por hash de contenido.
const slug = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .split("-")
    .slice(0, 5)
    .join("-")

const nombres = {
  levely: "logo-levely",
  "celular-con-el-boletin-de": "hero-boletin",
  "notificacion-del-correo-semanal-de": "boletin-notificacion",
  "edicion-del-boletin-de-levely": "boletin-celular",
  "dos-celulares-con-el-boletin": "universidades-cobranded",
}

/** Imágenes distintas que comparten el mismo alt. El orden es el de aparición
 *  en el prototipo: el wordmark oscuro va en la cabecera (fondo claro) y el
 *  claro en el pie (fondo oscuro). Antes el segundo pisaba al primero y la
 *  cabecera quedaba con el logo blanco sobre blanco: invisible. */
const variantes = {
  "logo-levely": ["logo-levely", "logo-levely-claro"],
}

mkdirSync(salida, { recursive: true })

const re = /<img\b[^>]*?>/g
const porHash = new Map()
const porBase = new Map()
const escritos = []

/** Nombre libre para `base`, respetando las variantes declaradas arriba. */
const nombreLibre = (base) => {
  const vistas = porBase.get(base) ?? 0
  porBase.set(base, vistas + 1)
  if (vistas === 0) return base
  const declarada = variantes[base]?.[vistas]
  if (declarada) return declarada
  throw new Error(
    `Dos imágenes distintas quieren llamarse "${base}". Declara la variante ` +
      `en el mapa \`variantes\` de este script.`
  )
}

for (const tag of html.match(re) ?? []) {
  const src = tag.match(/src="(data:image\/(\w+);base64,([^"]+))"/)
  if (!src) continue
  const [, , ext, b64] = src
  const bytes = Buffer.from(b64, "base64")
  const hash = createHash("sha1").update(bytes).digest("hex").slice(0, 8)
  if (porHash.has(hash)) continue

  const alt = (tag.match(/alt="([^"]*)"/) ?? [, ""])[1]
  const base = alt ? (nombres[slug(alt)] ?? `aliado-${slug(alt)}`) : `imagen-${hash}`
  const archivo = `${nombreLibre(base)}.${ext}`
  porHash.set(hash, archivo)
  writeFileSync(join(salida, archivo), bytes)
  escritos.push({ archivo, kb: Math.round(bytes.length / 1024), alt })
}

for (const { archivo, kb, alt } of escritos) {
  console.log(`${archivo.padEnd(42)} ${String(kb).padStart(5)} KB  ${alt.slice(0, 50)}`)
}
console.log(`\n${escritos.length} archivos en ${salida}/`)
