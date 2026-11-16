/** Navegación del sitio, igual que en el prototipo. */
export type Enlace = {
  etiqueta: string
  href: string
}

/** Cabecera y menú móvil. */
export const navegacion: Enlace[] = [
  { etiqueta: "Oportunidades", href: "/oportunidades" },
  { etiqueta: "Levely Pro", href: "/pro" },
  { etiqueta: "Cómo verificamos", href: "/como-verificamos" },
]

/** El pie suma las dos vistas para instituciones. */
export const navegacionPie: Enlace[] = [
  ...navegacion,
  { etiqueta: "Universidades", href: "/universidades" },
  { etiqueta: "Patrocinios", href: "/patrocinios" },
]

export const legales: Enlace[] = [
  { etiqueta: "Política de privacidad", href: "/politica-de-privacidad" },
  { etiqueta: "Términos y condiciones", href: "/terminos-y-condiciones" },
]
