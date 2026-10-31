import { useCallback, useEffect, useRef, useState } from "react"

const INTERVALO = 5500

const reduceMovimiento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Carrusel por scroll-snap: la pista es scrolleable y el índice se deduce de
 * su posición. Avanza solo, y se detiene mientras el usuario está encima.
 */
export function useCarrusel(total: number) {
  const pista = useRef<HTMLDivElement>(null)
  const pausado = useRef(false)
  const [indice, setIndice] = useState(0)

  const mover = useCallback(
    (k: number) => {
      const elemento = pista.current
      if (!elemento) return
      elemento.scrollTo({
        left: (((k % total) + total) % total) * elemento.clientWidth,
        behavior: reduceMovimiento() ? "auto" : "smooth",
      })
    },
    [total]
  )

  useEffect(() => {
    const elemento = pista.current
    if (!elemento) return
    const alScrollear = () =>
      setIndice(
        Math.round(elemento.scrollLeft / Math.max(1, elemento.clientWidth))
      )
    elemento.addEventListener("scroll", alScrollear, { passive: true })
    return () => elemento.removeEventListener("scroll", alScrollear)
  }, [])

  useEffect(() => {
    if (total < 2 || reduceMovimiento()) return
    const id = window.setInterval(() => {
      if (!pausado.current) mover(indice + 1)
    }, INTERVALO)
    return () => window.clearInterval(id)
  }, [indice, mover, total])

  const pausa = {
    onMouseEnter: () => (pausado.current = true),
    onMouseLeave: () => (pausado.current = false),
    onFocus: () => (pausado.current = true),
    onBlur: () => (pausado.current = false),
    onTouchStart: () => (pausado.current = true),
  }

  return { pista, indice, mover, pausa }
}
