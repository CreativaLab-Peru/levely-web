import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { SiteHeader } from "./site-header"
import { SiteFooter } from "./site-footer"

/** Lleva al ancla cuando se navega con hash, que react-router no resuelve. */
function useAnclaDeHash() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) return
    const destino = document.getElementById(hash.slice(1))
    destino?.scrollIntoView()
  }, [hash, pathname])
}

export default function LayoutV2() {
  useAnclaDeHash()

  return (
    <div className="levely-v2 antialiased">
      <SiteHeader />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
