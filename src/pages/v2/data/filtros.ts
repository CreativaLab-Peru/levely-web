import type { ComponentType } from "react"
import {
  IconoArtes,
  IconoCiencias,
  IconoEconomia,
  IconoIngenieria,
  IconoSalud,
  IconoSociales,
} from "../home/iconos-area"

export type Cobertura = "full-funded" | "parcial"
export type Tipo = "beca" | "fellowship" | "voluntariado" | "concurso"
export type Nivel = "pregrado" | "maestria" | "doctorado" | "profesional"
export type Desde = "peru" | "latam" | "mundo"
export type Idioma = "ninguno" | "ingles" | "otro"
export type Area =
  | "artes-humanidades"
  | "ciencias-naturales"
  | "ciencias-sociales"
  | "ciencias-salud"
  | "economia-negocios"
  | "ingenieria-tecnologia"

/** Facetas del explorador. "cobertura" es excluyente; el resto se activa y desactiva. */
export type Faceta =
  "cobertura" | "area" | "pais" | "tipo" | "nivel" | "desde" | "idioma"

export type Opcion = {
  valor: string
  etiqueta: string
  /** Chip de color a la izquierda de la etiqueta (solo en Área). */
  icono?: ComponentType
  colorIcono?: string
}

export type Grupo = {
  faceta: Faceta
  etiqueta: string
  opciones: Opcion[]
  /** Los grupos secundarios viven dentro del acordeón "Más filtros". */
  secundario?: boolean
  /** Con muchas opciones, en móvil se deslizan en horizontal. */
  desliza?: boolean
}

export const grupos: Grupo[] = [
  {
    faceta: "cobertura",
    etiqueta: "Cobertura",
    opciones: [
      { valor: "full-funded", etiqueta: "Full funded" },
      { valor: "parcial", etiqueta: "Parcial" },
      { valor: "todas", etiqueta: "Todas" },
    ],
  },
  {
    faceta: "area",
    etiqueta: "Área",
    desliza: true,
    opciones: [
      {
        valor: "artes-humanidades",
        etiqueta: "Artes y Humanidades",
        icono: IconoArtes,
        colorIcono: "var(--color-conecta)",
      },
      {
        valor: "ciencias-naturales",
        etiqueta: "Ciencias Naturales",
        icono: IconoCiencias,
        colorIcono: "var(--color-optimiza)",
      },
      {
        valor: "ciencias-sociales",
        etiqueta: "Ciencias Sociales",
        icono: IconoSociales,
        colorIcono: "var(--color-azul)",
      },
      {
        valor: "ciencias-salud",
        etiqueta: "Ciencias de la Salud",
        icono: IconoSalud,
        colorIcono: "var(--color-crece)",
      },
      {
        valor: "economia-negocios",
        etiqueta: "Economía y Negocios",
        icono: IconoEconomia,
        colorIcono: "var(--color-optimiza)",
      },
      {
        valor: "ingenieria-tecnologia",
        etiqueta: "Ingeniería y Tecnología",
        icono: IconoIngenieria,
        colorIcono: "var(--color-azul)",
      },
    ],
  },
  {
    faceta: "pais",
    etiqueta: "País de destino",
    desliza: true,
    opciones: [
      "Perú",
      "Brasil",
      "Estados Unidos",
      "Reino Unido",
      "Europa",
      "Alemania",
      "España",
      "Japón",
      "China",
    ].map((pais) => ({ valor: pais, etiqueta: pais })),
  },
  {
    faceta: "tipo",
    etiqueta: "Tipo",
    secundario: true,
    opciones: [
      { valor: "beca", etiqueta: "Beca" },
      { valor: "fellowship", etiqueta: "Fellowship" },
      { valor: "voluntariado", etiqueta: "Voluntariado" },
      { valor: "concurso", etiqueta: "Concurso" },
    ],
  },
  {
    faceta: "nivel",
    etiqueta: "Nivel",
    secundario: true,
    opciones: [
      { valor: "pregrado", etiqueta: "Pregrado" },
      { valor: "maestria", etiqueta: "Maestría" },
      { valor: "doctorado", etiqueta: "Doctorado" },
      { valor: "profesional", etiqueta: "Profesional" },
    ],
  },
  {
    faceta: "desde",
    etiqueta: "Pueden postular desde",
    secundario: true,
    opciones: [
      { valor: "peru", etiqueta: "Perú" },
      { valor: "latam", etiqueta: "Latinoamérica" },
      { valor: "mundo", etiqueta: "Todo el mundo" },
    ],
  },
  {
    faceta: "idioma",
    etiqueta: "Idioma requerido",
    secundario: true,
    opciones: [
      { valor: "ninguno", etiqueta: "Sin idioma extra" },
      { valor: "ingles", etiqueta: "Inglés" },
      { valor: "otro", etiqueta: "Otro idioma" },
    ],
  },
]

const etiquetas = new Map(
  grupos.flatMap((g) =>
    g.opciones.map((o) => [`${g.faceta}:${o.valor}`, o.etiqueta])
  )
)

/** Etiqueta visible de un valor de faceta, para las tarjetas. */
export const etiquetaDe = (faceta: Faceta, valor: string) =>
  etiquetas.get(`${faceta}:${valor}`) ?? valor
