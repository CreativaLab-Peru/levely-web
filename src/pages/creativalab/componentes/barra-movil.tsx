import { useEffect, useState } from "react"
import { WHATSAPP } from "@/pages/creativalab/config"
import { IconoWhatsApp } from "./iconos"

/**
 * CTA fija en móvil, con un solo camino: WhatsApp. En Perú la mayoría del
 * primer contacto llega desde un celular y por ahí.
 *
 * Aparece cuando el hero ya pasó y se esconde al llegar al cierre, que tiene
 * el mismo llamado.
 */
export function BarraMovil({
  idInicio = "cl-hero-cta",
  idCierre = "contacto",
  etiqueta = "Escríbenos por WhatsApp",
}: {
  idInicio?: string
  idCierre?: string
  etiqueta?: string
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const inicio = document.getElementById(idInicio)
    const cierre = document.getElementById(idCierre)
    if (!inicio || !cierre) return

    let inicioPasado = false
    let cierreALaVista = false

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.target === inicio)
          inicioPasado = entrada.boundingClientRect.bottom < 0
        else cierreALaVista = entrada.isIntersecting
      }
      setVisible(inicioPasado && !cierreALaVista)
    })

    observador.observe(inicio)
    observador.observe(cierre)
    return () => observador.disconnect()
  }, [idInicio, idCierre])

  if (!WHATSAPP) return null

  return (
    <div className="barra-movil" aria-hidden={!visible}>
      <a
        className="btn btn--primary"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? undefined : -1}
      >
        <IconoWhatsApp />
        {etiqueta}
      </a>
    </div>
  )
}
