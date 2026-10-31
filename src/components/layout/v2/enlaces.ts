/** Navegación del sitio nuevo.
 *
 * De momento solo está portada la home del prototipo
 * (docs/Prototipo Levely.html), así que la navegación apunta a sus secciones.
 * Cuando existan las vistas propias, basta cambiar el href:
 *   Oportunidades    -> /oportunidades
 *   Levely Pro       -> /pro
 *   Cómo verificamos -> /como-verificamos
 * y volver a añadir Universidades, Patrocinios y las páginas legales.
 */
export type Enlace = {
  etiqueta: string
  href: string
}

export const navegacion: Enlace[] = [
  { etiqueta: "Oportunidades", href: "/#explorador" },
  { etiqueta: "Levely Pro", href: "/#pro" },
  { etiqueta: "Cómo verificamos", href: "/#como" },
]
