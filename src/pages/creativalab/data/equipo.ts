/** El equipo del estudio, en una línea cada uno.
 *
 * `foto` vacía = la tarjeta se arma sin imagen, que se ve mejor que un
 * recuadro de relleno. TODO: sesión de retratos en B/N, 1200×1500, misma luz
 * y mismo fondo para los tres.
 */
export type Persona = {
  nombre: string
  rol: string
  bio: string
  foto?: string
  linkedin?: string
}

export const equipo: Persona[] = [
  {
    nombre: "Dara",
    rol: "Estrategia y programas",
    bio: "Diseña programas y conecta lo que necesita cada organización con una propuesta digital.",
  },
  {
    nombre: "Edward",
    rol: "Desarrollo y tecnología",
    bio: "Ingeniero de sistemas: desarrollo web, integraciones e implementación técnica.",
  },
  {
    nombre: "Andy",
    rol: "IA y automatización",
    bio: "Agentes de IA y flujos para automatizar tareas y conectar herramientas.",
  },
]

/** Fotos del proceso de trabajo. Vacío = la galería no se muestra. */
export const galeria: { src: string; alt: string }[] = []
