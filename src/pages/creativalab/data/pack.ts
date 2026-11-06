/** Pack Impulso Digital: la oferta para startups que ya ganaron financiamiento
 *  de Startup Perú u otros concursos de ProInnóvate.
 *
 * Las respuestas de `preguntas` son compromisos con el cliente.
 * TODO: revisar una por una antes de publicar — sobre todo las de facturación
 * y plazos, que dependen de cómo opera el estudio.
 */
export type Componente = {
  nombre: string
  entregable: string
  /** TODO: completar con plazos reales. Vacío = no se muestra. */
  plazo?: string
}

export const componentes: Componente[] = [
  {
    nombre: "Diagnóstico y definición del alcance",
    entregable: "Alcance escrito, cronograma y criterios de aceptación.",
  },
  {
    nombre: "Diseño y desarrollo web o MVP",
    entregable: "El producto funcionando, en tu propio repositorio.",
  },
  {
    nombre: "Contenido y piezas para el lanzamiento",
    entregable: "Piezas por canal, listas para publicar.",
  },
  {
    nombre: "IA, automatización e integraciones",
    entregable: "Flujos conectados a las herramientas que ya usas.",
  },
  {
    nombre: "Pruebas y puesta en marcha",
    entregable: "Producto en producción, con las correcciones acordadas.",
  },
  {
    nombre: "Documentación y capacitación",
    entregable: "Manual de uso y una sesión con tu equipo.",
  },
]

/** Las tres urgencias de un proyecto con fondo aprobado. */
export const urgencias = [
  {
    titulo: "El cronograma ya está comprometido",
    texto:
      "Las actividades y los hitos se aprobaron con fechas. Trabajamos contra ese cronograma, no contra uno nuevo.",
  },
  {
    titulo: "Hay que rendir lo que se ejecuta",
    texto:
      "Entregamos documentación y comprobantes del trabajo para que puedas sustentar el avance ante el programa.",
  },
  {
    titulo: "El equipo no siempre tiene perfil técnico",
    texto:
      "Traducimos lo que tu proyecto necesita a entregables concretos, y dejamos a tu equipo capacitado para operarlos.",
  },
]

/** Cómo encaja el trabajo con las reglas del fondo. */
export const encaje = [
  {
    titulo: "Qué te pedimos",
    texto:
      "Las bases del concurso, el presupuesto aprobado, las actividades comprometidas y sus fechas.",
  },
  {
    titulo: "Qué recibes",
    texto:
      "Una propuesta que detalla qué construimos, cuándo lo entregamos y qué herramientas o servicios adicionales se necesitan.",
  },
  {
    titulo: "Cómo entregamos",
    texto:
      "Por hitos alineados a tu cronograma, con avances revisables en cada etapa.",
  },
  {
    titulo: "A nombre de quién queda",
    texto:
      "El código, los diseños y los accesos quedan a nombre de la startup al cerrar el proyecto.",
  },
]

export const preguntas = [
  {
    pregunta: "¿Emiten comprobantes para rendir el gasto?",
    respuesta:
      "Sí. Entregamos comprobantes y contrato de servicios con el detalle del alcance, para que puedas sustentar la ejecución ante el programa.",
  },
  {
    pregunta: "¿Pueden ajustarse a los plazos de rendición?",
    respuesta:
      "Trabajamos por hitos alineados a tu cronograma aprobado. Antes de empezar revisamos tus fechas de rendición y armamos el plan alrededor de ellas.",
  },
  {
    pregunta: "¿Qué pasa si el desembolso del fondo se retrasa?",
    respuesta:
      "Lo conversamos al definir el alcance: acordamos por escrito qué se ejecuta en cada etapa y cómo se ajusta el cronograma si el desembolso se mueve.",
  },
  {
    pregunta: "¿El código queda a nombre de la startup?",
    respuesta:
      "Sí. Trabajamos en tu propio repositorio y los accesos quedan a tu nombre. Si decides seguir con otro proveedor, te entregamos todo documentado.",
  },
  {
    pregunta: "¿Entregan documentación para el informe técnico?",
    respuesta:
      "Sí. Documentamos qué se construyó, cómo funciona y cómo operarlo, en un formato que puedes anexar a tus informes.",
  },
  {
    pregunta: "¿Pueden trabajar con el presupuesto que ya está aprobado?",
    respuesta:
      "El pack es modular: revisamos tus objetivos y las actividades previstas, y definimos qué componentes entran en el alcance. Si no alcanza para todo, priorizamos.",
  },
]

export const notaLegal =
  "La contratación con recursos del fondo está sujeta a las bases, el presupuesto aprobado y las condiciones de cada proyecto. CreativaLab brinda servicios independientes."
