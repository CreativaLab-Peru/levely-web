import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { useFavicon } from "@/lib/use-favicon"
import { Cabecera } from "./cabecera"
import { Pie } from "./pie"

/** Lleva al ancla cuando se navega con hash, que react-router no resuelve.
 *  Sin hash, vuelve arriba: es una vista nueva. */
function useScrollDeRuta() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, pathname])
}

/** El estudio es otra marca: también cambia el icono de la pestaña.
 *  Si cambia el archivo, hay que cambiarlo igual en
 *  scripts/prerender-consultoria.mjs, que lo escribe en el HTML servido. */
const ICONO = "/favicon_creativalab.png"

/** Cáscara propia del estudio: no comparte cabecera, pie ni tema con el sitio
 *  de Levely. Los estilos viven acotados a `.creativalab`. */
export default function LayoutCreativaLab() {
  useScrollDeRuta()
  useFavicon(ICONO)

  return (
    <div className="creativalab">
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <Pie />
    </div>
  )
}
