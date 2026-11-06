import { useEffect } from "react"

/**
 * Cambia el favicon mientras el componente está montado y restaura el
 * anterior al desmontarse.
 *
 * El sitio es una SPA con un solo `index.html`, así que el icono declarado
 * ahí rige para todas las rutas. CreativaLab es otra marca y necesita el
 * suyo. Las rutas prerenderizadas ya llegan con el icono correcto desde el
 * servidor (ver scripts/prerender-consultoria.mjs); esto cubre la navegación
 * del lado del cliente, donde no hay documento nuevo que leer.
 *
 * Se muta el href del <link> que ya existe en vez de añadir otro: con dos
 * iconos declarados el navegador elige cuál usa, y volver atrás dejaría de
 * ser predecible.
 */
export function useFavicon(href: string) {
  useEffect(() => {
    const enlace = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (!enlace) return

    const anterior = enlace.getAttribute("href")
    // En las rutas prerenderizadas el icono ya es el correcto: nada que hacer
    // (y nada que restaurar, o al salir volveríamos al icono de Levely).
    if (anterior === href) return

    enlace.setAttribute("href", href)

    return () => {
      if (anterior !== null) enlace.setAttribute("href", anterior)
    }
  }, [href])
}
