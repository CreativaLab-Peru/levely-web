/** Los cinco servicios del estudio.
 *
 * Versión corta a propósito: en la home va lo mínimo para que alguien se
 * reconozca y escriba. El detalle largo es conversación de WhatsApp, no de
 * página.
 *
 * `plazo` queda vacío: tiene que salir de proyectos reales, no de una
 * estimación nuestra. Vacío se oculta solo.
 */
export type Servicio = {
  num: string
  slug: string
  nombre: string
  /** Promesa en una línea, va en serif. */
  lead: string
  texto: string
  /** Plazo típico de entrega. TODO: completar con datos de proyectos reales. */
  plazo?: string
  /** Cuatro ejemplos, no el catálogo completo. */
  incluye: string[]
  /** Nota de alcance: solo donde evita un malentendido de verdad. */
  nota?: string
}

export const servicios: Servicio[] = [
  {
    num: "01",
    slug: "diseno-y-desarrollo-web",
    nombre: "Diseño y desarrollo web",
    lead: "Una presencia digital lista para tu próxima etapa.",
    texto:
      "Webs que comunican tu propuesta con claridad y facilitan que las personas conozcan, consulten o soliciten tus servicios.",
    incluye: [
      "Webs corporativas y de servicios.",
      "Landing pages de productos y campañas.",
      "Prototipos funcionales y MVP.",
      "Formularios e integraciones.",
    ],
  },
  {
    num: "02",
    slug: "contenido-y-edicion-con-ia",
    nombre: "Contenido y edición con IA",
    lead: "Dale nuevas posibilidades a tu contenido.",
    texto:
      "Criterio creativo y herramientas de IA para editar imágenes, desarrollar piezas visuales y adaptar contenido a los formatos de tu campaña.",
    incluye: [
      "Edición y retoque de fotografía.",
      "Piezas gráficas y recursos visuales con IA.",
      "Edición de video corto y subtítulos.",
      "Adaptaciones para redes, web y anuncios.",
    ],
    nota: "Todas las piezas pasan por revisión humana para cuidar coherencia visual y fidelidad a la marca.",
  },
  {
    num: "03",
    slug: "lanzamientos-y-campanas",
    nombre: "Lanzamientos y campañas",
    lead: "Tu proyecto está listo para salir al mundo.",
    texto:
      "El mensaje, las piezas y los recursos digitales para presentar una marca, lanzar un producto o activar una campaña.",
    incluye: [
      "Concepto creativo y mensajes principales.",
      "Dirección visual del lanzamiento.",
      "Landing page y formularios.",
      "Secuencia de contenido por canal.",
    ],
    nota: "La pauta pagada y la gestión permanente de redes se cotizan por separado.",
  },
  {
    num: "04",
    slug: "ia-y-automatizacion",
    nombre: "IA y automatización",
    lead: "Conecta tus herramientas. Recupera tiempo para tu equipo.",
    texto:
      "Flujos para organizar información, responder consultas y sacar el trabajo repetitivo de las manos de tu equipo. Es lo que hacemos para nuestro propio producto.",
    incluye: [
      "Agentes de IA para consultas y captura de datos.",
      "Formularios conectados a tus bases y CRM.",
      "Automatización de correos, avisos y tareas.",
      "Capacitación en las herramientas implementadas.",
    ],
  },
  {
    num: "05",
    slug: "programas-de-innovacion",
    nombre: "Programas de innovación",
    lead: "Un desafío compartido. Un proceso para construir soluciones.",
    texto:
      "Diseñamos y facilitamos programas para que los equipos identifiquen problemas, desarrollen propuestas y las pongan a prueba.",
    incluye: [
      "Hackathons, ideathons y retos de innovación.",
      "Programas de preincubación.",
      "Talleres de validación y prototipado.",
      "Articulación de mentorías y evaluación.",
    ],
  },
]
