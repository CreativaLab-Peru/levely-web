/** Navegación del estudio.
 *
 * Los href son absolutos porque la cabecera también vive en
 * /consultoria-startup: desde ahí "El estudio" tiene que volver a la home.
 * `soloConContenido` marca los ítems que se esconden mientras su sección no
 * tenga nada que mostrar (hoy, el portafolio).
 *
 * La landing del Pack no se enlaza desde acá: es una página para compartir
 * directo con beneficiarios de ProInnóvate, no una oferta de la home.
 */
export type Enlace = {
  num: string
  etiqueta: string
  href: string
  soloConContenido?: "portafolio"
}

export const ESTUDIO = "/consultoria"

export const navegacion: Enlace[] = [
  { num: "01", etiqueta: "El estudio", href: `${ESTUDIO}#estudio` },
  { num: "02", etiqueta: "Servicios", href: `${ESTUDIO}#servicios` },
  {
    num: "03",
    etiqueta: "Portafolio",
    href: `${ESTUDIO}#portafolio`,
    soloConContenido: "portafolio",
  },
  { num: "04", etiqueta: "Metodología", href: `${ESTUDIO}#metodologia` },
  { num: "05", etiqueta: "Equipo", href: `${ESTUDIO}#equipo` },
]
