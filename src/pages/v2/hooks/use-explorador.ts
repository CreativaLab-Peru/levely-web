import { useCallback, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import type { Faceta } from "../data/filtros"
import {
  oportunidades,
  textoBusqueda,
  type Oportunidad,
} from "../data/oportunidades"

/** "todas" desactiva el filtro de cobertura sin desactivar la faceta. */
export const COBERTURA_INICIAL = "full-funded"

const FACETAS: Faceta[] = [
  "cobertura",
  "area",
  "pais",
  "tipo",
  "nivel",
  "desde",
  "idioma",
]

type Estado = Partial<Record<Faceta, string>> & { q?: string }

const sinTildes = (texto: string) =>
  texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

const incluye = (valores: readonly string[], valor: string) =>
  valores.includes(valor)

/** "Pueden postular desde" es jerárquico: Perú incluye LatAm y el mundo. */
const alcanza = (oportunidad: Oportunidad, desde: string) => {
  const tiene = (valor: string) => incluye(oportunidad.desde, valor)
  if (desde === "peru") return tiene("peru") || tiene("latam") || tiene("mundo")
  if (desde === "latam") return tiene("latam") || tiene("mundo")
  return tiene("mundo")
}

const coincide = (oportunidad: Oportunidad, filtros: Estado) => {
  if (
    filtros.cobertura !== "todas" &&
    oportunidad.cobertura !== filtros.cobertura
  )
    return false
  if (filtros.tipo && oportunidad.tipo !== filtros.tipo) return false
  if (filtros.pais && oportunidad.pais !== filtros.pais) return false
  if (filtros.idioma && oportunidad.idioma !== filtros.idioma) return false
  if (filtros.nivel && !incluye(oportunidad.nivel, filtros.nivel)) return false
  if (filtros.area && !incluye(oportunidad.area, filtros.area)) return false
  if (filtros.desde && !alcanza(oportunidad, filtros.desde)) return false
  if (filtros.q) {
    const texto = sinTildes(textoBusqueda(oportunidad))
    if (
      !sinTildes(filtros.q)
        .split(/\s+/)
        .every((palabra) => texto.includes(palabra))
    )
      return false
  }
  return true
}

/**
 * Estado del explorador en la URL, para que el mapa y los enlaces externos
 * puedan apuntar a una selección concreta (?pais=Japón&cobertura=todas).
 */
export function useExplorador(limite = 0) {
  const [params, setParams] = useSearchParams()

  const filtros = useMemo<Estado>(() => {
    const estado: Estado = {
      cobertura: params.get("cobertura") ?? COBERTURA_INICIAL,
    }
    for (const faceta of FACETAS) {
      if (faceta === "cobertura") continue
      const valor = params.get(faceta)
      if (valor) estado[faceta] = valor
    }
    const q = params.get("q")?.trim()
    if (q) estado.q = q
    return estado
  }, [params])

  const alternar = useCallback(
    (faceta: Faceta | "q", valor: string) => {
      const siguientes = new URLSearchParams(params)
      // La cobertura siempre tiene un valor (su defecto no viaja en la URL);
      // el resto de facetas se activa y desactiva con el mismo botón.
      const quita =
        faceta === "cobertura"
          ? valor === COBERTURA_INICIAL
          : !valor || siguientes.get(faceta) === valor
      if (quita) siguientes.delete(faceta)
      else siguientes.set(faceta, valor)
      setParams(siguientes, { replace: true, preventScrollReset: true })
    },
    [params, setParams]
  )

  const limpiar = useCallback(() => {
    const siguientes = new URLSearchParams(params)
    for (const faceta of [...FACETAS, "q"]) siguientes.delete(faceta)
    setParams(siguientes, { replace: true, preventScrollReset: true })
  }, [params, setParams])

  const coincidencias = useMemo(
    () => oportunidades.filter((oportunidad) => coincide(oportunidad, filtros)),
    [filtros]
  )

  const activos =
    FACETAS.filter((faceta) => faceta !== "cobertura" && filtros[faceta])
      .length +
    (filtros.q ? 1 : 0) +
    (filtros.cobertura !== "todas" ? 1 : 0)

  const hayFiltros =
    filtros.cobertura !== COBERTURA_INICIAL ||
    Boolean(filtros.q) ||
    FACETAS.some((faceta) => faceta !== "cobertura" && filtros[faceta])

  return {
    filtros,
    alternar,
    limpiar,
    activos,
    hayFiltros,
    total: coincidencias.length,
    visibles: limite ? coincidencias.slice(0, limite) : coincidencias,
  }
}
