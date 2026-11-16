/** Contenido de /pro, portado de docs/Prototipo_Levely.html. */

export const usos = [
  {
    publico: "Incubadoras, aceleradoras y startups",
    color: "var(--color-optimiza)",
    titulo: "Fondos y financiamiento",
    texto: "Capital semilla, aceleradoras y convocatorias públicas en LatAm.",
  },
  {
    publico: "Universidades, ONG y áreas de talento",
    color: "var(--color-azul)",
    titulo: "Becas y programas",
    texto:
      "Becas, fellowships y programas para tus estudiantes o tu comunidad.",
  },
  {
    publico: "Empresas que venden al Estado",
    color: "var(--color-crece)",
    titulo: "Licitaciones públicas",
    texto: "Nuevos procesos de tu rubro, con plazos y requisitos.",
  },
  {
    publico: "Equipos de RR. HH. y bolsas de trabajo",
    color: "var(--color-conecta)",
    titulo: "Vacantes y talento",
    texto: "Prácticas, vacantes y programas de formación en tu sector.",
  },
  {
    publico: "Áreas legales y de cumplimiento",
    borde: true,
    titulo: "Alertas regulatorias",
    texto: "Normas, consultas públicas y cambios que afectan a tu sector.",
  },
  {
    publico: "Centros de investigación y laboratorios",
    color: "var(--color-optimiza)",
    titulo: "Salud e investigación",
    texto: "Fondos de investigación y convocatorias científicas.",
  },
]

export const pasosRadar = [
  {
    titulo: "Rastrea",
    texto:
      "Revisa de forma continua las fuentes que definimos contigo: sitios oficiales, portales y redes de convocatorias.",
  },
  {
    titulo: "Filtra",
    texto:
      "La IA lee cada hallazgo y descarta lo vencido, lo que es de otra región o lo que no encaja con tu perfil.",
  },
  {
    titulo: "Verifica",
    texto:
      "Comprueba que cada enlace funcione y lleve a la página real de la institución, no a una noticia.",
  },
  {
    titulo: "Te avisa",
    texto:
      "Si hay algo nuevo, te llega el aviso y tu base de datos se actualiza. Si no, no te escribimos.",
  },
]

export const planes = [
  {
    etiqueta: "Para empezar",
    color: "var(--color-optimiza)",
    nombre: "Piloto",
    para: "Para probar el radar en un tema",
    destacado: false,
    incluye: [
      "Revisión semanal",
      "La IA filtra por tema y región",
      "Sin repetidos y enlaces verificados",
      "Aviso por correo + Google Sheet",
    ],
  },
  {
    etiqueta: "El más elegido",
    color: "var(--color-azul)",
    nombre: "Estándar",
    para: "Para equipos que lo usan cada semana",
    destacado: true,
    incluye: [
      "Todo lo del Piloto",
      "La IA filtra según tu perfil exacto: etapa, sector y requisitos",
      "Panel de datos con diseño propio",
      "Soporte activo",
    ],
  },
  {
    etiqueta: "Cobertura amplia",
    color: "var(--color-crece)",
    nombre: "Avanzado",
    para: "Para cubrir varios temas o regiones",
    destacado: false,
    incluye: [
      "Todo lo del Estándar",
      "Revisión hasta diaria",
      "Panel con exportación",
      "Soporte prioritario en menos de 24 h",
      "Ajustamos los criterios cada trimestre",
    ],
  },
]

export const beneficiosPersonas = [
  {
    etiqueta: "Optimiza",
    color: "var(--color-optimiza)",
    titulo: "Tu radar de becas",
    texto:
      "Solo las becas a las que sí puedes postular según tu edad, carrera, nivel, idiomas y metas. Con requisitos y fecha de cierre.",
  },
  {
    etiqueta: "Conecta",
    color: "var(--color-conecta)",
    titulo: "Mentorías 1:1",
    texto:
      "Cuando eliges a qué postular, revisamos contigo tu plan y tus documentos.",
  },
  {
    etiqueta: "Crece",
    color: "var(--color-crece)",
    titulo: "Comunidad",
    texto:
      "Personas que postulan a las mismas convocatorias que tú, para avanzar juntas.",
  },
]

export const pasosPersonas = [
  {
    titulo: "Llenas el formulario",
    texto: "Un minuto: quién eres y qué buscas.",
  },
  {
    titulo: "Nos escribes por WhatsApp",
    texto: "Elegimos el día de tu videollamada.",
  },
  {
    titulo: "Conocemos tu perfil",
    texto: "Edad, carrera, nivel, idiomas y metas.",
  },
  { titulo: "Empieza tu radar", texto: "Cada semana, solo lo que te aplica." },
]

export const preguntas = [
  {
    pregunta: "¿Qué es una fuente?",
    respuesta:
      "Cada sitio que el radar revisa: el portal de una institución, una página de convocatorias o un buscador oficial. A más fuentes, más completo es lo que recibes.",
  },
  {
    pregunta: "¿Cada cuánto me llega?",
    respuesta:
      "Lo defines tú: diario, semanal o solo cuando aparece algo nuevo. Si no hay novedades, no te escribimos.",
  },
  {
    pregunta: "¿Dónde lo recibo?",
    respuesta:
      "Por correo y WhatsApp para los avisos, y en Google Sheets o Notion para el historial. También podemos conectarlo con Slack o tu CRM.",
  },
  {
    pregunta: "¿Qué pasa si una fuente cambia o deja de funcionar?",
    respuesta:
      "Con el mantenimiento activo, la corregimos nosotros. El primer mes de mantenimiento es gratis.",
  },
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "Depende de cuántas fuentes vigilemos y qué tan complejas sean. Cuéntanos qué necesitas y te enviamos una cotización exacta en 48 horas.",
  },
  {
    pregunta: "¿Levely Pro me asegura una beca o un fondo?",
    respuesta:
      "No. Te ayudamos a encontrar a tiempo las oportunidades que sí te aplican; la decisión es de cada institución.",
  },
]

/** Los dos casos de ejemplo. Los datos son ficticios, como en el prototipo. */
export const ejemplos = [
  {
    titulo: "A una incubadora de startups",
    texto:
      "Vigilamos fondos y convocatorias en Latinoamérica para sus startups.",
    canal: "Por correo, solo cuando hay algo nuevo.",
    aviso: "3 fondos nuevos para tus startups",
    destino: "En Google Sheets, listo para filtrar.",
    columna: "Monto",
    filas: [
      {
        nombre: "Fondo semilla regional",
        cierre: "Cierra 30 nov",
        dato: "US$ 30k",
      },
      {
        nombre: "Programa de aceleración andino",
        cierre: "Cierra 12 dic",
        dato: "US$ 50k",
      },
      {
        nombre: "Reto de innovación abierta",
        cierre: "Cierra 20 ene",
        dato: "S/ 100k",
      },
    ],
  },
  {
    titulo: "A una consultora que busca fondos para sus clientes",
    texto:
      "Vigilamos fondos para empresas y le decimos a qué cliente le encaja cada uno.",
    canal: "Por WhatsApp, al grupo del equipo.",
    aviso: "3 fondos nuevos que encajan con tus clientes",
    destino: "En Notion, con cada fondo asignado a un cliente.",
    columna: "Cliente",
    filas: [
      {
        nombre: "Fondo de innovación agroindustrial",
        cierre: "Cierra 5 dic",
        dato: "Agroexportadora",
      },
      {
        nombre: "Concurso para pymes exportadoras",
        cierre: "Cierra 18 dic",
        dato: "Empresa textil",
      },
      {
        nombre: "Fondo de eficiencia energética",
        cierre: "Cierra 15 ene",
        dato: "Planta industrial",
      },
    ],
  },
]
