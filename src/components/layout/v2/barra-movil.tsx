import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * CTA fija en móvil. Aparece cuando el formulario del hero ya pasó y se
 * esconde al llegar al cierre, que tiene su propio formulario.
 */
export function BarraMovil() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("hero-form")
    const cierre = document.getElementById("cierre")
    if (!hero || !cierre) return

    let heroPasado = false
    let cierreALaVista = false

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.target === hero)
          heroPasado = entrada.boundingClientRect.bottom < 0
        else cierreALaVista = entrada.isIntersecting
      }
      setVisible(heroPasado && !cierreALaVista)
    })

    observador.observe(hero)
    observador.observe(cierre)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-linea bg-offwhite/95 p-3 backdrop-blur-md transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      )}
    >
      <a
        href="#suscribete"
        tabIndex={visible ? undefined : -1}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-azul font-bold text-oscuro shadow-[0_2px_0_0_var(--color-oscuro)]"
      >
        Suscríbete gratis <span aria-hidden="true">→</span>
      </a>
    </div>
  )
}
