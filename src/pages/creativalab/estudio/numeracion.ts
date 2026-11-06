import { proyectos } from "../data/portafolio"

/** Orden de las secciones numeradas de la home. */
const SECCIONES = [
  "estudio",
  "servicios",
  "portafolio",
  "metodologia",
  "equipo",
  "contacto",
] as const

export type ClaveSeccion = (typeof SECCIONES)[number]

const visibles = SECCIONES.filter(
  (clave) => clave !== "portafolio" || proyectos.length > 0
)

/** La numeración se calcula sobre las secciones que de verdad se renderizan:
 *  con el portafolio vacío no puede saltar del 02 al 04. */
export function numero(clave: ClaveSeccion) {
  return String(visibles.indexOf(clave) + 1).padStart(2, "0")
}
