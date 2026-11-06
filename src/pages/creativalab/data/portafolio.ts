/** Trabajo seleccionado.
 *
 * Vacío = la sección no se renderiza, incluidos sus filtros. Con un proyecto
 * ya vale la pena publicarla: es la pieza de prueba que más falta.
 *
 * `tamano` controla el lugar en la retícula de 12 columnas: xl ocupa casi
 * todo el ancho, m dos tercios, s un tercio.
 */
export type Proyecto = {
  slug: string
  nombre: string
  cliente: string
  categoria: string
  /** Una línea: qué se construyó. */
  resumen: string
  /** Portada a color — es la única imagen del sitio que no va en B/N. */
  portada?: string
  tamano: "xl" | "m" | "s"
  /** Ficha de detalle, cuando exista. Sin enlace la tarjeta no es clicable:
   *  preferimos eso antes que mandar a una ruta que todavía no existe. */
  enlace?: string
}

export const proyectos: Proyecto[] = []

/** Categorías con proyectos, para los filtros. */
export function categoriasConProyectos(lista: Proyecto[] = proyectos) {
  return [...new Set(lista.map((proyecto) => proyecto.categoria))]
}
