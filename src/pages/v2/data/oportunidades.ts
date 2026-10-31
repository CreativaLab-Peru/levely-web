import type { Area, Cobertura, Desde, Idioma, Nivel, Tipo } from "./filtros"

export type Oportunidad = {
  id: string
  titulo: string
  org: string
  /** País o región de destino. */
  pais: string
  /** Sitio oficial de la convocatoria. */
  url: string
  resumen: string
  cobertura: Cobertura
  tipo: Tipo
  nivel: Nivel[]
  desde: Desde[]
  area: Area[]
  idioma: Idioma
  /** Etiquetas cortas: idioma, país de postulación, cierre. */
  condiciones: string[]
  /** Resumen de lo que cubre, visible en la hoja de la carpeta. */
  cubre: string
}

/** Datos del prototipo (docs/Prototipo Levely.html). Pendiente conectar a la fuente real. */
export const oportunidades: Oportunidad[] = [
  {
    id: "beca-18",
    titulo: "Beca 18",
    org: "Pronabec (Ministerio de Educación del Perú)",
    pais: "Perú",
    url: "https://www.pronabec.gob.pe/",
    resumen:
      "Programa del Estado peruano para que jóvenes con alto rendimiento y bajos recursos estudien una carrera en universidades e institutos del Perú. Revisa en Pronabec la convocatoria vigente.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["pregrado"],
    desde: ["peru"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "ninguno",
    condiciones: ["Sin IELTS/TOEFL", "Aplica Perú", "Cierre por confirmar"],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "chevening",
    titulo: "Becas Chevening",
    org: "Gobierno del Reino Unido (FCDO)",
    pais: "Reino Unido",
    url: "https://www.chevening.org/",
    resumen:
      "Programa de becas del gobierno británico para estudiar una maestría de un año en el Reino Unido. Revisa en la web oficial la convocatoria vigente, qué cubre y los requisitos.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["maestria"],
    desde: ["peru", "latam"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "ingles",
    condiciones: [
      "Requisito: IELTS/TOEFL",
      "Aplica Perú/LatAm",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "daad-posgrado",
    titulo: "Becas DAAD de posgrado",
    org: "DAAD (Servicio Alemán de Intercambio Académico)",
    pais: "Alemania",
    url: "https://www.daad.de/",
    resumen:
      "El DAAD ofrece varios programas de becas para estudiar o investigar en Alemania. Cada programa tiene su propia cobertura y requisitos: búscalos en su base de datos oficial.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["maestria", "doctorado"],
    desde: ["peru", "latam"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "otro",
    condiciones: [
      "Requisito: otro idioma",
      "Aplica Perú/LatAm",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "beca-gobierno-china-csc",
    titulo: "Becas del Gobierno Chino (CSC)",
    org: "China Scholarship Council",
    pais: "China",
    url: "https://www.campuschina.org/",
    resumen:
      "Becas del gobierno de China para estudiar en universidades chinas. Las vías de postulación cambian según el país: revisa la convocatoria vigente en la fuente oficial.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["pregrado", "maestria", "doctorado"],
    desde: ["mundo"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "otro",
    condiciones: [
      "Requisito: otro idioma",
      "Aplica Perú/LatAm",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "fulbright-peru",
    titulo: "Becas Fulbright",
    org: "Comisión Fulbright del Perú",
    pais: "Estados Unidos",
    url: "https://www.fulbright.pe/",
    resumen:
      "Programa del gobierno de Estados Unidos para estudios de posgrado e intercambio. La comisión en Perú publica sus convocatorias; confirma ahí fechas, modalidades y cobertura.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["maestria", "doctorado"],
    desde: ["peru"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "ingles",
    condiciones: [
      "Requisito: IELTS/TOEFL",
      "Aplica Perú",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "fundacion-carolina",
    titulo: "Becas Fundación Carolina",
    org: "Fundación Carolina",
    pais: "España",
    url: "https://www.fundacioncarolina.es/",
    resumen:
      "Becas para que latinoamericanos estudien posgrados y estancias en España. Cada programa tiene su propia cobertura: revísala en la convocatoria oficial.",
    cobertura: "parcial",
    tipo: "beca",
    nivel: ["maestria", "doctorado", "profesional"],
    desde: ["peru", "latam"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "ninguno",
    condiciones: [
      "Sin IELTS/TOEFL",
      "Aplica Perú/LatAm",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "mext-japon",
    titulo: "Becas MEXT del Gobierno de Japón",
    org: "Ministerio de Educación de Japón (MEXT)",
    pais: "Japón",
    url: "https://www.pe.emb-japan.go.jp/",
    resumen:
      "Becas del gobierno japonés para estudiar en Japón. En Perú la convocatoria se difunde a través de la Embajada de Japón; confirma ahí categorías y fechas.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["pregrado", "maestria", "doctorado"],
    desde: ["peru"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "otro",
    condiciones: [
      "Requisito: otro idioma",
      "Aplica Perú",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "erasmus-mundus",
    titulo: "Maestrías Erasmus Mundus",
    org: "Unión Europea",
    pais: "Europa",
    url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
    resumen:
      "Maestrías conjuntas en varias universidades europeas, con becas para estudiantes de todo el mundo. Cada consorcio tiene su propia convocatoria y fechas.",
    cobertura: "full-funded",
    tipo: "beca",
    nivel: ["maestria"],
    desde: ["mundo"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "ingles",
    condiciones: [
      "Requisito: IELTS/TOEFL",
      "Aplica Perú/LatAm",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
  {
    id: "paec-oea-gcub-brasil",
    titulo:
      "Programa de Alianzas para la Educación y la Capacitación (PAEC OEA-GCUB)",
    org: "OEA y Grupo Coimbra de Universidades Brasileñas",
    pais: "Brasil",
    url: "https://www.oas.org/es/becas/",
    resumen:
      "Becas para estudiar posgrados en universidades brasileñas, dirigidas a ciudadanos de países de las Américas. Confirma en la OEA qué cubre la convocatoria vigente.",
    cobertura: "parcial",
    tipo: "beca",
    nivel: ["maestria", "doctorado"],
    desde: ["peru", "latam"],
    area: [
      "artes-humanidades",
      "ciencias-naturales",
      "ciencias-sociales",
      "ciencias-salud",
      "economia-negocios",
      "ingenieria-tecnologia",
    ],
    idioma: "otro",
    condiciones: [
      "Requisito: otro idioma",
      "Aplica Perú/LatAm",
      "Cierre por confirmar",
    ],
    cubre: "Qué cubre: por confirmar",
  },
]

/** Texto plano sobre el que corre la búsqueda libre del explorador. */
export const textoBusqueda = (o: Oportunidad) =>
  [o.titulo, o.org, o.pais, o.resumen].join(" ")
