import { useLocation } from "react-router-dom"
import { Seo } from "@/components/seo"
import { IconoWhatsApp } from "@/components/v2/icono-whatsapp"
import { urlWhatsApp } from "../config"

/** Lo que deja el formulario de /pro al redirigir aquí. */
export type DatosPro = {
  nombre?: string
  mensaje?: string
}

export default function GraciasProPage() {
  const { state } = useLocation() as { state: DatosPro | null }
  const nombre = state?.nombre?.trim().split(/\s+/)[0]
  const mensaje =
    state?.mensaje ??
    "Hola, llené el formulario de Levely Pro y quiero coordinar una videollamada."

  return (
    <>
      <Seo
        title="Escríbenos por WhatsApp para coordinar"
        description="Recibimos tu solicitud de Levely Pro. El siguiente paso es WhatsApp, donde elegimos el día de tu videollamada."
        path="/gracias-pro"
      />
      <section className="contenedor max-w-3xl py-16 lg:py-24">
        <h1 className="text-titulo">
          Listo{nombre ? `, ${nombre}` : ""}, ahora escríbenos por WhatsApp para
          coordinar
        </h1>

        <a
          href={urlWhatsApp(mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-xl bg-[#25D366] px-6 text-lg font-bold text-oscuro shadow-[0_2px_0_0_var(--color-oscuro)] transition-transform hover:-translate-y-0.5"
        >
          <IconoWhatsApp />
          Continuar por WhatsApp
          <span className="sr-only">(se abre en otra pestaña)</span>
        </a>

        <p className="mt-6 max-w-xl text-lg text-oscuro/85">
          Por WhatsApp elegimos el día de tu videollamada.
        </p>
      </section>
    </>
  )
}
